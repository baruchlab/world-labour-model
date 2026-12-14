import {
  parseLabourEventLog,
  type LabourEvent,
  type LabourEventLog,
} from "./events.js";
import {
  compareDecimalStrings,
  isDecimalGreaterThan,
  subtractDecimalStrings,
  sumDecimalStrings,
  type LabourBasis,
} from "./quantities.js";

export interface LedgerValidationIssue {
  code: string;
  message: string;
  event_id?: string;
}

export interface ActualLabourSummary {
  living_expended_hours: string;
  allocated_hours: string;
  stored_transferred_hours: string;
  consumed_hours: string;
  scrapped_hours: string;
  stored_remaining_hours: string;
  stocks: Readonly<Record<string, string>>;
}

export class LabourLedgerValidationError extends Error {
  readonly issues: readonly LedgerValidationIssue[];

  constructor(issues: readonly LedgerValidationIssue[]) {
    super(
      `Labour ledger validation failed:\n${issues
        .map((issue) => `- [${issue.code}] ${issue.event_id ?? "log"}: ${issue.message}`)
        .join("\n")}`,
    );
    this.name = "LabourLedgerValidationError";
    this.issues = issues;
  }
}

function makeIssue(
  code: string,
  message: string,
  event?: LabourEvent,
): LedgerValidationIssue {
  return event ? { code, message, event_id: event.event_id } : { code, message };
}

function stockKey(entityId: string, basis: LabourBasis): string {
  return `${basis}:${entityId}`;
}

function hoursOf(event: LabourEvent): string {
  if (!event.labour) {
    throw new Error(`${event.event_type} ${event.event_id} has no labour quantity`);
  }
  return event.labour.hours;
}

function addToMap(map: Map<string, string>, key: string, hours: string): void {
  map.set(key, sumDecimalStrings([map.get(key) ?? "0", hours]));
}

export function validateLabourLedger(
  events: readonly LabourEvent[],
): LedgerValidationIssue[] {
  const issues: LedgerValidationIssue[] = [];
  const eventById = new Map<string, LabourEvent>();
  const outputOwners = new Map<string, LabourEvent>();
  const openingStocks = new Set<string>();
  const allocationsBySource = new Map<string, string>();
  const allocatedSourceIds = new Set<string>();
  const directUseBySource = new Map<string, string>();
  const claimOwners = new Map<string, LabourEvent>();
  const stocks = new Map<string, string>();
  let previousTick = 0;
  let scenarioId: string | undefined;

  const subtractStock = (
    entityId: string,
    basis: LabourBasis,
    hours: string,
    event: LabourEvent,
  ): void => {
    const key = stockKey(entityId, basis);
    const remaining = stocks.get(key) ?? "0";
    if (isDecimalGreaterThan(hours, remaining)) {
      issues.push(
        makeIssue(
          "insufficient_stored_labour",
          `${entityId} has ${remaining} ${basis} hours available but ${hours} were requested`,
          event,
        ),
      );
      return;
    }
    stocks.set(key, subtractDecimalStrings(remaining, hours));
  };

  events.forEach((event, index) => {
    const expectedSequence = index + 1;
    if (event.sequence !== expectedSequence) {
      issues.push(
        makeIssue(
          "non_contiguous_sequence",
          `Expected sequence ${expectedSequence}, received ${event.sequence}`,
          event,
        ),
      );
    }
    if (scenarioId === undefined) scenarioId = event.scenario_id;
    if (event.scenario_id !== scenarioId) {
      issues.push(makeIssue("mixed_scenarios", "One log cannot contain multiple scenario IDs", event));
    }
    if (index > 0 && event.tick < previousTick) {
      issues.push(makeIssue("non_monotonic_tick", "Ticks cannot move backwards within a log", event));
    }
    previousTick = event.tick;

    if (eventById.has(event.event_id)) {
      issues.push(makeIssue("duplicate_event_id", "Event IDs must be unique", event));
    } else {
      eventById.set(event.event_id, event);
    }

    for (const causeId of event.caused_by) {
      const cause = eventById.get(causeId);
      if (!cause || cause.sequence >= event.sequence) {
        issues.push(
          makeIssue("invalid_cause", `Cause ${causeId} must reference an earlier event`, event),
        );
      }
    }

    if (event.event_type === "stored_labour.opened") {
      const key = stockKey(event.payload.entity_id, hoursBasis(event));
      if (openingStocks.has(key)) {
        issues.push(makeIssue("duplicate_opening_stock", `Opening stock already exists for ${key}`, event));
      }
      openingStocks.add(key);
      addToMap(stocks, key, hoursOf(event));
    }

    if (event.event_type === "labour.allocated") {
      const sourceIds = new Set<string>();
      const allocationTotal = sumDecimalStrings(
        event.payload.allocations.map((allocation) => allocation.hours),
      );
      if (compareDecimalStrings(allocationTotal, hoursOf(event)) !== 0) {
        issues.push(
          makeIssue(
            "allocation_total_mismatch",
            `Allocation payload totals ${allocationTotal} but the event carries ${hoursOf(event)} hours`,
            event,
          ),
        );
      }
      for (const allocation of event.payload.allocations) {
        if (sourceIds.has(allocation.source_event_id)) {
          issues.push(
            makeIssue(
              "duplicate_allocation_source",
              `Source ${allocation.source_event_id} appears more than once in one allocation event`,
              event,
            ),
          );
        }
        sourceIds.add(allocation.source_event_id);
        allocatedSourceIds.add(allocation.source_event_id);
        addToMap(allocationsBySource, allocation.source_event_id, allocation.hours);
        const source = eventById.get(allocation.source_event_id);
        if (!source || source.event_type !== "labour.expended" || source.sequence >= event.sequence) {
          issues.push(
            makeIssue(
              "invalid_allocation_source",
              `Allocation source ${allocation.source_event_id} must be an earlier labour.expended event`,
              event,
            ),
          );
        }
      }
    }

    if (event.event_type === "output.produced") {
      const outputId = event.payload.output_id;
      if (outputOwners.has(outputId)) {
        issues.push(makeIssue("duplicate_output_id", `Output ${outputId} already exists`, event));
      } else {
        outputOwners.set(outputId, event);
        addToMap(stocks, stockKey(outputId, "actual"), hoursOf(event));
      }
      if (event.payload.accounting_boundary !== event.labour?.boundary) {
        issues.push(
          makeIssue(
            "boundary_mismatch",
            "The output payload and labour quantity must declare the same accounting boundary",
            event,
          ),
        );
      }

      const directEvents: LabourEvent[] = [];
      const allocationEvents: LabourEvent[] = [];
      const transferEvents: LabourEvent[] = [];
      const collectReferences = (
        ids: readonly string[],
        expectedType: LabourEvent["event_type"],
        target: LabourEvent[],
      ): void => {
        for (const id of ids) {
          const referenced = eventById.get(id);
          if (!referenced || referenced.event_type !== expectedType || referenced.sequence >= event.sequence) {
            issues.push(
              makeIssue(
                "invalid_genealogy_reference",
                `${id} must reference an earlier ${expectedType} event`,
                event,
              ),
            );
          } else {
            target.push(referenced);
          }
        }
      };

      collectReferences(event.payload.direct_labour_event_ids, "labour.expended", directEvents);
      collectReferences(event.payload.allocated_labour_event_ids, "labour.allocated", allocationEvents);
      collectReferences(
        event.payload.stored_transfer_event_ids,
        "stored_labour.transferred",
        transferEvents,
      );

      const directIds = new Set(event.payload.direct_labour_event_ids);
      for (const allocation of allocationEvents) {
        if (allocation.event_type !== "labour.allocated") continue;
        if (allocation.payload.target_entity_id !== outputId) {
          issues.push(
            makeIssue(
              "allocation_target_mismatch",
              `${allocation.event_id} targets ${allocation.payload.target_entity_id}, not ${outputId}`,
              event,
            ),
          );
        }
        if (directIds.has(allocation.event_id)) {
          issues.push(makeIssue("duplicate_genealogy_role", "An allocation cannot also be direct labour", event));
        }
        for (const source of allocation.payload.allocations) {
          if (directIds.has(source.source_event_id)) {
            issues.push(
              makeIssue(
                "double_counted_source_hours",
                `${source.source_event_id} cannot be used directly and through allocation in one genealogy`,
                event,
              ),
            );
          }
        }
      }

      for (const direct of directEvents) {
        const priorOutput = directUseBySource.get(direct.event_id);
        if (priorOutput) {
          issues.push(
            makeIssue(
              "duplicate_direct_labour_use",
              `${direct.event_id} was already used by output ${priorOutput}`,
              event,
            ),
          );
        } else {
          directUseBySource.set(direct.event_id, outputId);
        }
      }

      for (const transfer of transferEvents) {
        if (
          transfer.event_type === "stored_labour.transferred" &&
          transfer.payload.target_output_id !== outputId
        ) {
          issues.push(
            makeIssue(
              "transfer_target_mismatch",
              `${transfer.event_id} targets ${transfer.payload.target_output_id}, not ${outputId}`,
              event,
            ),
          );
        }
      }

      const genealogyTotal = sumDecimalStrings(
        [...directEvents, ...allocationEvents, ...transferEvents].map(hoursOf),
      );
      if (compareDecimalStrings(genealogyTotal, hoursOf(event)) !== 0) {
        issues.push(
          makeIssue(
            "genealogy_total_mismatch",
            `Genealogy totals ${genealogyTotal} hours but output ${outputId} carries ${hoursOf(event)}`,
            event,
          ),
        );
      }
    }

    if (event.event_type === "stored_labour.transferred") {
      subtractStock(event.payload.source_output_id, hoursBasis(event), hoursOf(event), event);
    }

    if (event.event_type === "output.consumed") {
      subtractStock(event.payload.output_id, hoursBasis(event), hoursOf(event), event);
    }

    if (event.event_type === "stored_labour.scrapped") {
      subtractStock(event.payload.source_output_id, hoursBasis(event), hoursOf(event), event);
    }

    if (event.event_type === "capital_vintage.created" || event.event_type === "output.transferred") {
      const outputId = event.payload.output_id;
      const output = outputOwners.get(outputId);
      if (!output || output.sequence >= event.sequence) {
        issues.push(makeIssue("unknown_output", `Output ${outputId} must exist before this event`, event));
      }
    }

    if (event.event_type === "claim.created") {
      if (claimOwners.has(event.payload.claim_id)) {
        issues.push(makeIssue("duplicate_claim", `Claim ${event.payload.claim_id} already exists`, event));
      } else {
        claimOwners.set(event.payload.claim_id, event);
      }
    }

    if (
      event.event_type === "claim.transferred" ||
      event.event_type === "claim.serviced" ||
      event.event_type === "claim.revalued" ||
      event.event_type === "claim.defaulted" ||
      event.event_type === "claim.extinguished"
    ) {
      const claim = claimOwners.get(event.payload.claim_id);
      if (!claim || claim.sequence >= event.sequence) {
        issues.push(makeIssue("unknown_claim", `Claim ${event.payload.claim_id} must exist before this event`, event));
      }
    }

    if (event.event_type === "ledger.correction_appended") {
      const target = eventById.get(event.payload.target_event_id);
      if (!target || target.sequence >= event.sequence) {
        issues.push(makeIssue("invalid_correction_target", "Corrections must target an earlier event", event));
      }
    }

    if (
      event.event_type === "analysis.required_labour_assessed" ||
      event.event_type === "analysis.avoided_labour_assessed" ||
      event.event_type === "analysis.reproduction_time_assessed" ||
      event.event_type === "analysis.labour_command_assessed" ||
      event.event_type === "analysis.claimed_labour_assessed"
    ) {
      for (const sourceId of event.payload.source_event_ids) {
        const source = eventById.get(sourceId);
        if (!source || source.sequence >= event.sequence) {
          issues.push(makeIssue("invalid_assessment_source", `Assessment source ${sourceId} must be earlier`, event));
        }
      }
    }
  });

  for (const [sourceId, outputId] of directUseBySource) {
    if (allocatedSourceIds.has(sourceId)) {
      const source = eventById.get(sourceId);
      issues.push(
        makeIssue(
          "double_counted_source_hours",
          `${sourceId} is used directly by ${outputId} and also has allocated hours`,
          source,
        ),
      );
    }
  }

  for (const [sourceId, allocatedHours] of allocationsBySource) {
    const source = eventById.get(sourceId);
    if (source?.event_type === "labour.expended" && isDecimalGreaterThan(allocatedHours, hoursOf(source))) {
      issues.push(
        makeIssue(
          "allocation_exceeds_source",
          `${allocatedHours} allocated hours exceed ${hoursOf(source)} source hours`,
          source,
        ),
      );
    }
  }

  return issues;
}

function hoursBasis(event: LabourEvent): LabourBasis {
  if (!event.labour) throw new Error(`${event.event_type} ${event.event_id} has no labour basis`);
  return event.labour.basis;
}

export function parseAndValidateLabourEventLog(input: unknown): LabourEventLog {
  const events = parseLabourEventLog(input);
  const issues = validateLabourLedger(events);
  if (issues.length > 0) throw new LabourLedgerValidationError(issues);
  return events;
}

export function summariseActualLabour(events: readonly LabourEvent[]): ActualLabourSummary {
  const issues = validateLabourLedger(events);
  if (issues.length > 0) throw new LabourLedgerValidationError(issues);

  const living: string[] = [];
  const allocated: string[] = [];
  const transferred: string[] = [];
  const consumed: string[] = [];
  const scrapped: string[] = [];
  const stocks = new Map<string, string>();

  for (const event of events) {
    if (!event.labour || event.labour.basis !== "actual") continue;
    if (event.event_type === "labour.expended") living.push(hoursOf(event));
    if (event.event_type === "labour.allocated") allocated.push(hoursOf(event));
    if (event.event_type === "stored_labour.transferred") transferred.push(hoursOf(event));
    if (event.event_type === "output.consumed") consumed.push(hoursOf(event));
    if (event.event_type === "stored_labour.scrapped") scrapped.push(hoursOf(event));

    if (event.event_type === "stored_labour.opened") {
      addToMap(stocks, event.payload.entity_id, hoursOf(event));
    }
    if (event.event_type === "output.produced") {
      addToMap(stocks, event.payload.output_id, hoursOf(event));
    }
    if (event.event_type === "stored_labour.transferred") {
      stocks.set(
        event.payload.source_output_id,
        subtractDecimalStrings(stocks.get(event.payload.source_output_id) ?? "0", hoursOf(event)),
      );
    }
    if (event.event_type === "output.consumed") {
      stocks.set(
        event.payload.output_id,
        subtractDecimalStrings(stocks.get(event.payload.output_id) ?? "0", hoursOf(event)),
      );
    }
    if (event.event_type === "stored_labour.scrapped") {
      stocks.set(
        event.payload.source_output_id,
        subtractDecimalStrings(stocks.get(event.payload.source_output_id) ?? "0", hoursOf(event)),
      );
    }
  }

  return {
    living_expended_hours: sumDecimalStrings(living),
    allocated_hours: sumDecimalStrings(allocated),
    stored_transferred_hours: sumDecimalStrings(transferred),
    consumed_hours: sumDecimalStrings(consumed),
    scrapped_hours: sumDecimalStrings(scrapped),
    stored_remaining_hours: sumDecimalStrings([...stocks.values()]),
    stocks: Object.fromEntries(stocks),
  };
}
