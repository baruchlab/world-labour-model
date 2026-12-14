import { z } from "zod";
import {
  accountingBoundarySchema,
  decimalStringSchema,
  labourQuantitySchema,
  labourBasisSchema,
  labourStateSchema,
  monetaryQuantitySchema,
  positiveDecimalStringSchema,
  sourceStatusSchema,
  type LabourBasis,
  type LabourState,
} from "./quantities.js";

export const eventIdSchema = z
  .string()
  .regex(/^evt_[A-Za-z0-9_-]+$/, "Event IDs must begin with evt_");

export const entityIdSchema = z.string().min(1).max(160);
export const nonEmptyStringArraySchema = z.array(z.string().min(1)).min(1);

const baseEventSchema = z
  .object({
    event_id: eventIdSchema,
    event_type: z.string(),
    scenario_id: z.string().min(1),
    sequence: z.number().int().positive(),
    tick: z.number().int().nonnegative(),
    time_label: z.string().min(1).optional(),
    caused_by: z.array(eventIdSchema).default([]),
    entities: z.record(z.string(), z.string()).default({}),
    labour: labourQuantitySchema.optional(),
    assumptions: z.array(z.string().min(1)).default([]),
  })
  .strict();

interface LabourRule {
  readonly required: boolean;
  readonly bases?: readonly LabourBasis[];
  readonly states?: readonly LabourState[];
  readonly sourceStatuses?: readonly ("observed" | "estimated" | "synthetic" | "derived")[];
  readonly positive?: boolean;
}

function makeEvent<EventType extends string, Payload extends z.ZodTypeAny>(
  eventType: EventType,
  payload: Payload,
  labourRule: LabourRule,
) {
  return baseEventSchema
    .extend({
      event_type: z.literal(eventType),
      payload,
    })
    .strict()
    .superRefine((event, context) => {
      if (labourRule.required && !event.labour) {
        context.addIssue({
          code: "custom",
          path: ["labour"],
          message: `${eventType} requires a labour quantity`,
        });
      }
      if (!labourRule.required && event.labour) {
        context.addIssue({
          code: "custom",
          path: ["labour"],
          message: `${eventType} cannot introduce or carry a labour quantity`,
        });
      }
      if (!event.labour) return;

      const { labour } = event;
      if (labourRule.bases && !labourRule.bases.includes(labour.basis)) {
        context.addIssue({
          code: "custom",
          path: ["labour", "basis"],
          message: `${eventType} does not allow basis ${labour.basis}`,
        });
      }
      if (labourRule.states && !labourRule.states.includes(labour.state)) {
        context.addIssue({
          code: "custom",
          path: ["labour", "state"],
          message: `${eventType} does not allow state ${labour.state}`,
        });
      }
      if (
        labourRule.sourceStatuses &&
        !labourRule.sourceStatuses.includes(labour.source_status)
      ) {
        context.addIssue({
          code: "custom",
          path: ["labour", "source_status"],
          message: `${eventType} does not allow source status ${labour.source_status}`,
        });
      }
      if (labourRule.positive && Number(labour.hours) <= 0) {
        context.addIssue({
          code: "custom",
          path: ["labour", "hours"],
          message: `${eventType} requires labour hours greater than zero`,
        });
      }
    });
}

const actualLiving = {
  required: true,
  bases: [labourBasisSchema.enum.actual],
  states: [labourStateSchema.enum.living],
  positive: true,
} satisfies LabourRule;

const derivedActualLiving = {
  ...actualLiving,
  sourceStatuses: [sourceStatusSchema.enum.derived],
} satisfies LabourRule;

const derivedStored = {
  required: true,
  bases: [labourBasisSchema.enum.actual, labourBasisSchema.enum.reproduction],
  sourceStatuses: [sourceStatusSchema.enum.derived],
  positive: true,
} satisfies LabourRule;

const noLabour = { required: false } satisfies LabourRule;

const emptyPayloadSchema = z.object({}).strict();
const genericPayloadSchema = z.record(z.string(), z.unknown());

const sourceAllocationSchema = z
  .object({
    source_event_id: eventIdSchema,
    hours: positiveDecimalStringSchema,
  })
  .strict();

const entityAssessmentPayloadSchema = z
  .object({
    entity_id: entityIdSchema,
    assessment_version: z.string().min(1),
    source_event_ids: z.array(eventIdSchema),
    baseline_id: z.string().min(1).optional(),
  })
  .strict();

export const worldInitialisedEventSchema = makeEvent(
  "world.initialised",
  z
    .object({
      boundary_id: z.string().min(1),
      description: z.string().min(1).optional(),
    })
    .strict(),
  noLabour,
);

export const assumptionDeclaredEventSchema = makeEvent(
  "assumption.declared",
  z
    .object({
      assumption_id: z.string().min(1),
      text: z.string().min(1),
      parameters: genericPayloadSchema.optional(),
    })
    .strict(),
  noLabour,
);

export const storedLabourOpenedEventSchema = makeEvent(
  "stored_labour.opened",
  z.object({ entity_id: entityIdSchema }).strict(),
  {
    required: true,
    bases: [labourBasisSchema.enum.actual, labourBasisSchema.enum.reproduction],
    states: [labourStateSchema.enum.stored_remaining],
    positive: true,
  },
);

export const labourExpendedEventSchema = makeEvent(
  "labour.expended",
  emptyPayloadSchema,
  actualLiving,
);

export const labourAllocatedEventSchema = makeEvent(
  "labour.allocated",
  z
    .object({
      allocations: z.array(sourceAllocationSchema).min(1),
      target_entity_id: entityIdSchema,
    })
    .strict(),
  derivedActualLiving,
);

export const outputProducedEventSchema = makeEvent(
  "output.produced",
  z
    .object({
      output_id: entityIdSchema,
      product_id: entityIdSchema,
      quantity: positiveDecimalStringSchema,
      quantity_unit: z.string().min(1),
      direct_labour_event_ids: z.array(eventIdSchema),
      allocated_labour_event_ids: z.array(eventIdSchema),
      stored_transfer_event_ids: z.array(eventIdSchema),
      accounting_boundary: accountingBoundarySchema,
    })
    .strict(),
  {
    required: true,
    bases: [labourBasisSchema.enum.actual],
    states: [labourStateSchema.enum.stored_remaining],
    sourceStatuses: [sourceStatusSchema.enum.derived],
  },
);

export const outputTransferredEventSchema = makeEvent(
  "output.transferred",
  z
    .object({
      output_id: entityIdSchema,
      origin_id: entityIdSchema,
      destination_id: entityIdSchema,
    })
    .strict(),
  noLabour,
);

export const outputConsumedEventSchema = makeEvent(
  "output.consumed",
  z
    .object({
      output_id: entityIdSchema,
      use: z.string().min(1),
    })
    .strict(),
  {
    ...derivedStored,
    states: [labourStateSchema.enum.consumed],
  },
);

export const capitalVintageCreatedEventSchema = makeEvent(
  "capital_vintage.created",
  z
    .object({
      vintage_id: entityIdSchema,
      output_id: entityIdSchema,
      transfer_rule_ref: z.string().min(1),
    })
    .strict(),
  noLabour,
);

export const storedLabourTransferredEventSchema = makeEvent(
  "stored_labour.transferred",
  z
    .object({
      source_output_id: entityIdSchema,
      target_output_id: entityIdSchema,
      transfer_rule_ref: z.string().min(1),
    })
    .strict(),
  {
    ...derivedStored,
    states: [labourStateSchema.enum.stored_transferred],
  },
);

export const storedLabourScrappedEventSchema = makeEvent(
  "stored_labour.scrapped",
  z
    .object({
      source_output_id: entityIdSchema,
      reason: z.string().min(1),
    })
    .strict(),
  {
    ...derivedStored,
    states: [labourStateSchema.enum.scrapped],
  },
);

export const naturalConditionChangedEventSchema = makeEvent(
  "natural_condition.changed",
  z
    .object({
      condition_id: entityIdSchema,
      physical_delta: z
        .object({
          amount: decimalStringSchema,
          unit: z.string().min(1),
          direction: z.enum(["increase", "decrease"]),
        })
        .strict(),
    })
    .strict(),
  noLabour,
);

export const requiredLabourAssessedEventSchema = makeEvent(
  "analysis.required_labour_assessed",
  entityAssessmentPayloadSchema,
  {
    required: true,
    bases: [labourBasisSchema.enum.required],
    states: [labourStateSchema.enum.not_applicable],
    sourceStatuses: [sourceStatusSchema.enum.derived],
  },
);

export const avoidedLabourAssessedEventSchema = makeEvent(
  "analysis.avoided_labour_assessed",
  entityAssessmentPayloadSchema,
  {
    required: true,
    bases: [labourBasisSchema.enum.avoided],
    states: [labourStateSchema.enum.not_applicable],
    sourceStatuses: [sourceStatusSchema.enum.derived],
  },
);

export const reproductionTimeAssessedEventSchema = makeEvent(
  "analysis.reproduction_time_assessed",
  entityAssessmentPayloadSchema,
  {
    required: true,
    bases: [labourBasisSchema.enum.reproduction],
    states: [labourStateSchema.enum.not_applicable, labourStateSchema.enum.stored_remaining],
    sourceStatuses: [sourceStatusSchema.enum.derived],
  },
);

export const claimCreatedEventSchema = makeEvent(
  "claim.created",
  z
    .object({
      claim_id: entityIdSchema,
      holder_id: entityIdSchema,
      obligor_id: entityIdSchema,
      principal: monetaryQuantitySchema.optional(),
    })
    .strict(),
  noLabour,
);

export const claimTransferredEventSchema = makeEvent(
  "claim.transferred",
  z
    .object({
      claim_id: entityIdSchema,
      from_holder_id: entityIdSchema,
      to_holder_id: entityIdSchema,
    })
    .strict(),
  noLabour,
);

export const claimServicedEventSchema = makeEvent(
  "claim.serviced",
  z
    .object({
      claim_id: entityIdSchema,
      payment: monetaryQuantitySchema,
      interest_amount: decimalStringSchema.optional(),
      principal_amount: decimalStringSchema.optional(),
    })
    .strict(),
  noLabour,
);

export const claimRevaluedEventSchema = makeEvent(
  "claim.revalued",
  z
    .object({
      claim_id: entityIdSchema,
      valuation: monetaryQuantitySchema,
    })
    .strict(),
  noLabour,
);

export const claimDefaultedEventSchema = makeEvent(
  "claim.defaulted",
  z
    .object({
      claim_id: entityIdSchema,
      reason: z.string().min(1),
    })
    .strict(),
  noLabour,
);

export const claimExtinguishedEventSchema = makeEvent(
  "claim.extinguished",
  z
    .object({
      claim_id: entityIdSchema,
      reason: z.string().min(1),
    })
    .strict(),
  noLabour,
);

export const labourCommandAssessedEventSchema = makeEvent(
  "analysis.labour_command_assessed",
  entityAssessmentPayloadSchema,
  {
    required: true,
    bases: [labourBasisSchema.enum.claimed],
    states: [labourStateSchema.enum.not_applicable],
    sourceStatuses: [sourceStatusSchema.enum.derived],
  },
);

export const claimedLabourAssessedEventSchema = makeEvent(
  "analysis.claimed_labour_assessed",
  entityAssessmentPayloadSchema,
  {
    required: true,
    bases: [labourBasisSchema.enum.claimed],
    states: [labourStateSchema.enum.not_applicable],
    sourceStatuses: [sourceStatusSchema.enum.derived],
  },
);

export const distributionAssessedEventSchema = makeEvent(
  "analysis.distribution_assessed",
  z
    .object({
      configuration_ref: z.string().min(1),
      source_event_ids: z.array(eventIdSchema),
      results: z.array(labourQuantitySchema),
    })
    .strict(),
  noLabour,
);

export const correctionAppendedEventSchema = makeEvent(
  "ledger.correction_appended",
  z
    .object({
      target_event_id: eventIdSchema,
      reason: z.string().min(1),
      correction_mode: z.enum(["reverse", "supersede"]),
    })
    .strict(),
  noLabour,
);

export const labourEventSchema = z.union([
  worldInitialisedEventSchema,
  assumptionDeclaredEventSchema,
  storedLabourOpenedEventSchema,
  labourExpendedEventSchema,
  labourAllocatedEventSchema,
  outputProducedEventSchema,
  outputTransferredEventSchema,
  outputConsumedEventSchema,
  capitalVintageCreatedEventSchema,
  storedLabourTransferredEventSchema,
  storedLabourScrappedEventSchema,
  naturalConditionChangedEventSchema,
  requiredLabourAssessedEventSchema,
  avoidedLabourAssessedEventSchema,
  reproductionTimeAssessedEventSchema,
  claimCreatedEventSchema,
  claimTransferredEventSchema,
  claimServicedEventSchema,
  claimRevaluedEventSchema,
  claimDefaultedEventSchema,
  claimExtinguishedEventSchema,
  labourCommandAssessedEventSchema,
  claimedLabourAssessedEventSchema,
  distributionAssessedEventSchema,
  correctionAppendedEventSchema,
]);

export const labourEventLogSchema = z.array(labourEventSchema);

export type LabourEvent = z.infer<typeof labourEventSchema>;
export type LabourEventLog = z.infer<typeof labourEventLogSchema>;

export function parseLabourEvent(input: unknown): LabourEvent {
  return labourEventSchema.parse(input);
}

export function parseLabourEventLog(input: unknown): LabourEventLog {
  return labourEventLogSchema.parse(input);
}
