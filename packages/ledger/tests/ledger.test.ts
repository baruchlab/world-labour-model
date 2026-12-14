import { describe, expect, it } from "vitest";
import {
  addCompatibleLabourHours,
  LabourLedgerValidationError,
  labourQuantitySchema,
  parseAndValidateLabourEventLog,
  parseLabourEventLog,
  summariseActualLabour,
  validateLabourLedger,
} from "../src/index.js";

type LabourOverrides = Record<string, unknown>;

function makeLabour(hours: string, overrides: LabourOverrides = {}) {
  return {
    hours,
    unit: "hour",
    basis: "actual",
    state: "living",
    activity_role: "direct_production",
    value_status: "productive",
    source_status: "synthetic",
    boundary: "complete",
    method_or_source_reference: "test_fixture_v1",
    ...overrides,
  };
}

class Fixture {
  private sequence = 0;

  event(event_type: string, payload: object = {}, labour?: object) {
    this.sequence += 1;
    return {
      event_id: `evt_${String(this.sequence).padStart(4, "0")}`,
      event_type,
      scenario_id: "test_world",
      sequence: this.sequence,
      tick: this.sequence,
      caused_by: [],
      entities: {},
      labour,
      assumptions: [],
      payload,
    };
  }
}

function issuesFor(events: unknown[]): string[] {
  return validateLabourLedger(parseLabourEventLog(events)).map((issue) => issue.code);
}

function derived(hours: string, state: string, basis = "actual") {
  return makeLabour(hours, {
    basis,
    state,
    source_status: "derived",
  });
}

function simpleOutputWorld() {
  const fixture = new Fixture();
  const labour = fixture.event("labour.expended", {}, makeLabour("2"));
  const output = fixture.event(
    "output.produced",
    {
      output_id: "widget_1",
      product_id: "widget",
      quantity: "1",
      quantity_unit: "item",
      direct_labour_event_ids: [labour.event_id],
      allocated_labour_event_ids: [],
      stored_transfer_event_ids: [],
      accounting_boundary: "complete",
    },
    derived("2", "stored_remaining"),
  );
  return { fixture, labour, output };
}

describe("labour quantity schema and basis-safe arithmetic", () => {
  it("rejects untyped labour hours", () => {
    const fixture = new Fixture();
    const event = fixture.event("labour.expended", {}, { hours: "8" });
    expect(() => parseAndValidateLabourEventLog([event])).toThrow();
  });

  it("rejects zero actual labour expenditure", () => {
    const fixture = new Fixture();
    const event = fixture.event("labour.expended", {}, makeLabour("0"));
    expect(() => parseAndValidateLabourEventLog([event])).toThrow();
  });

  it("rejects mixed-basis addition", () => {
    const actual = labourQuantitySchema.parse(
      makeLabour("1", { state: "stored_remaining" }),
    );
    const avoided = labourQuantitySchema.parse(
      makeLabour("1", {
        basis: "avoided",
        state: "not_applicable",
        source_status: "derived",
      }),
    );
    expect(() => addCompatibleLabourHours(actual, avoided)).toThrow(/Incompatible/);
  });

  it("uses exact decimal arithmetic in output genealogies", () => {
    const fixture = new Fixture();
    const first = fixture.event("labour.expended", {}, makeLabour("0.1"));
    const second = fixture.event("labour.expended", {}, makeLabour("0.2"));
    const output = fixture.event(
      "output.produced",
      {
        output_id: "decimal_output",
        product_id: "decimal_product",
        quantity: "1",
        quantity_unit: "batch",
        direct_labour_event_ids: [first.event_id, second.event_id],
        allocated_labour_event_ids: [],
        stored_transfer_event_ids: [],
        accounting_boundary: "complete",
      },
      derived("0.3", "stored_remaining"),
    );
    const events = parseAndValidateLabourEventLog([first, second, output]);
    expect(summariseActualLabour(events).stored_remaining_hours).toBe("0.3");
  });
});

describe("actual labour and stored-labour conservation", () => {
  it("conserves living and stored labour through production and final consumption", () => {
    const fixture = new Fixture();
    const opening = fixture.event(
      "stored_labour.opened",
      { entity_id: "machine_1" },
      makeLabour("100", { state: "stored_remaining" }),
    );
    const direct = fixture.event("labour.expended", {}, makeLabour("8"));
    const transfer = fixture.event(
      "stored_labour.transferred",
      {
        source_output_id: "machine_1",
        target_output_id: "widget_1",
        transfer_rule_ref: "physical_wear_v1",
      },
      derived("10", "stored_transferred"),
    );
    const output = fixture.event(
      "output.produced",
      {
        output_id: "widget_1",
        product_id: "widget",
        quantity: "1",
        quantity_unit: "item",
        direct_labour_event_ids: [direct.event_id],
        allocated_labour_event_ids: [],
        stored_transfer_event_ids: [transfer.event_id],
        accounting_boundary: "complete",
      },
      derived("18", "stored_remaining"),
    );
    const consumed = fixture.event(
      "output.consumed",
      { output_id: "widget_1", use: "final_consumption" },
      derived("18", "consumed"),
    );

    const events = parseAndValidateLabourEventLog([opening, direct, transfer, output, consumed]);
    const summary = summariseActualLabour(events);
    expect(summary.living_expended_hours).toBe("8");
    expect(summary.stored_transferred_hours).toBe("10");
    expect(summary.consumed_hours).toBe("18");
    expect(summary.stored_remaining_hours).toBe("90");
    expect(summary.stocks).toEqual({ machine_1: "90", widget_1: "0" });
  });

  it("conserves partial enabling-labour allocations", () => {
    const fixture = new Fixture();
    const source = fixture.event("labour.expended", {}, makeLabour("10"));
    const allocation = fixture.event(
      "labour.allocated",
      {
        allocations: [{ source_event_id: source.event_id, hours: "4" }],
        target_entity_id: "widget_1",
      },
      derived("4", "living"),
    );
    const output = fixture.event(
      "output.produced",
      {
        output_id: "widget_1",
        product_id: "widget",
        quantity: "1",
        quantity_unit: "item",
        direct_labour_event_ids: [],
        allocated_labour_event_ids: [allocation.event_id],
        stored_transfer_event_ids: [],
        accounting_boundary: "complete",
      },
      derived("4", "stored_remaining"),
    );
    const events = parseAndValidateLabourEventLog([source, allocation, output]);
    expect(summariseActualLabour(events).allocated_hours).toBe("4");
    expect(summariseActualLabour(events).living_expended_hours).toBe("10");
  });

  it("rejects allocations exceeding source hours", () => {
    const fixture = new Fixture();
    const source = fixture.event("labour.expended", {}, makeLabour("10"));
    const allocation = fixture.event(
      "labour.allocated",
      {
        allocations: [{ source_event_id: source.event_id, hours: "11" }],
        target_entity_id: "widget_1",
      },
      derived("11", "living"),
    );
    expect(issuesFor([source, allocation])).toContain("allocation_exceeds_source");
  });

  it("rejects direct and allocated double counting of the same hours", () => {
    const fixture = new Fixture();
    const source = fixture.event("labour.expended", {}, makeLabour("10"));
    const allocation = fixture.event(
      "labour.allocated",
      {
        allocations: [{ source_event_id: source.event_id, hours: "4" }],
        target_entity_id: "widget_1",
      },
      derived("4", "living"),
    );
    const output = fixture.event(
      "output.produced",
      {
        output_id: "widget_1",
        product_id: "widget",
        quantity: "1",
        quantity_unit: "item",
        direct_labour_event_ids: [source.event_id],
        allocated_labour_event_ids: [allocation.event_id],
        stored_transfer_event_ids: [],
        accounting_boundary: "complete",
      },
      derived("14", "stored_remaining"),
    );
    expect(issuesFor([source, allocation, output])).toContain("double_counted_source_hours");
  });

  it("rejects an allocation introduced after the same source was used directly", () => {
    const fixture = new Fixture();
    const source = fixture.event("labour.expended", {}, makeLabour("10"));
    const firstOutput = fixture.event(
      "output.produced",
      {
        output_id: "widget_1",
        product_id: "widget",
        quantity: "1",
        quantity_unit: "item",
        direct_labour_event_ids: [source.event_id],
        allocated_labour_event_ids: [],
        stored_transfer_event_ids: [],
        accounting_boundary: "complete",
      },
      derived("10", "stored_remaining"),
    );
    const allocation = fixture.event(
      "labour.allocated",
      {
        allocations: [{ source_event_id: source.event_id, hours: "4" }],
        target_entity_id: "widget_2",
      },
      derived("4", "living"),
    );
    const secondOutput = fixture.event(
      "output.produced",
      {
        output_id: "widget_2",
        product_id: "widget",
        quantity: "1",
        quantity_unit: "item",
        direct_labour_event_ids: [],
        allocated_labour_event_ids: [allocation.event_id],
        stored_transfer_event_ids: [],
        accounting_boundary: "complete",
      },
      derived("4", "stored_remaining"),
    );
    expect(issuesFor([source, firstOutput, allocation, secondOutput])).toContain(
      "double_counted_source_hours",
    );
  });

  it("rejects stored-labour removal beyond the available stock", () => {
    const fixture = new Fixture();
    const opening = fixture.event(
      "stored_labour.opened",
      { entity_id: "machine_1" },
      makeLabour("5", { state: "stored_remaining" }),
    );
    const scrapped = fixture.event(
      "stored_labour.scrapped",
      { source_output_id: "machine_1", reason: "destroyed" },
      derived("6", "scrapped"),
    );
    expect(issuesFor([opening, scrapped])).toContain("insufficient_stored_labour");
  });

  it("distinguishes final consumption from scrapping", () => {
    const fixture = new Fixture();
    const opening = fixture.event(
      "stored_labour.opened",
      { entity_id: "stock_1" },
      makeLabour("100", { state: "stored_remaining" }),
    );
    const consumed = fixture.event(
      "output.consumed",
      { output_id: "stock_1", use: "household_consumption" },
      derived("20", "consumed"),
    );
    const scrapped = fixture.event(
      "stored_labour.scrapped",
      { source_output_id: "stock_1", reason: "fire" },
      derived("5", "scrapped"),
    );
    const summary = summariseActualLabour(
      parseAndValidateLabourEventLog([opening, consumed, scrapped]),
    );
    expect(summary.consumed_hours).toBe("20");
    expect(summary.scrapped_hours).toBe("5");
    expect(summary.stored_remaining_hours).toBe("75");
  });
});

describe("analytical separation and claim neutrality", () => {
  it("changes reproduction assessments without rewriting actual hours", () => {
    const { fixture, labour, output } = simpleOutputWorld();
    const assessment = fixture.event(
      "analysis.reproduction_time_assessed",
      {
        entity_id: "widget_1",
        assessment_version: "technology_v2",
        source_event_ids: [labour.event_id, output.event_id],
      },
      derived("1.5", "not_applicable", "reproduction"),
    );
    const events = parseAndValidateLabourEventLog([labour, output, assessment]);
    expect(summariseActualLabour(events).stored_remaining_hours).toBe("2");
  });

  it("records natural depletion and required labour without creating actual labour", () => {
    const fixture = new Fixture();
    const depletion = fixture.event("natural_condition.changed", {
      condition_id: "soil_1",
      physical_delta: { amount: "10", unit: "percent", direction: "decrease" },
    });
    const assessment = fixture.event(
      "analysis.required_labour_assessed",
      {
        entity_id: "soil_1",
        assessment_version: "depletion_v1",
        source_event_ids: [depletion.event_id],
        baseline_id: "undepleted_soil",
      },
      derived("20", "not_applicable", "required"),
    );
    const events = parseAndValidateLabourEventLog([depletion, assessment]);
    expect(summariseActualLabour(events).living_expended_hours).toBe("0");
  });

  it("keeps avoided labour out of actual labour totals", () => {
    const fixture = new Fixture();
    const assumption = fixture.event("assumption.declared", {
      assumption_id: "river_baseline",
      text: "Compare a navigable river with an overland route",
    });
    const avoided = fixture.event(
      "analysis.avoided_labour_assessed",
      {
        entity_id: "river_1",
        assessment_version: "route_v1",
        source_event_ids: [assumption.event_id],
        baseline_id: "overland_route",
      },
      derived("12", "not_applicable", "avoided"),
    );
    const summary = summariseActualLabour(
      parseAndValidateLabourEventLog([assumption, avoided]),
    );
    expect(summary.living_expended_hours).toBe("0");
    expect(summary.stored_remaining_hours).toBe("0");
  });

  it("keeps claim creation and revaluation labour-neutral", () => {
    const fixture = new Fixture();
    const claim = fixture.event("claim.created", {
      claim_id: "loan_1",
      holder_id: "bank_1",
      obligor_id: "firm_1",
      principal: { amount: "1000", currency: "USD" },
    });
    const revaluation = fixture.event("claim.revalued", {
      claim_id: "loan_1",
      valuation: { amount: "1500", currency: "USD" },
    });
    const summary = summariseActualLabour(
      parseAndValidateLabourEventLog([claim, revaluation]),
    );
    expect(summary.living_expended_hours).toBe("0");
    expect(summary.stored_remaining_hours).toBe("0");
  });

  it("requires claim events to reference an existing claim", () => {
    const fixture = new Fixture();
    const revaluation = fixture.event("claim.revalued", {
      claim_id: "missing_loan",
      valuation: { amount: "1500", currency: "USD" },
    });
    expect(issuesFor([revaluation])).toContain("unknown_claim");
  });
});

describe("event-log integrity", () => {
  it("rejects non-contiguous event sequences", () => {
    const fixture = new Fixture();
    const first = fixture.event("assumption.declared", {
      assumption_id: "a1",
      text: "First assumption",
    });
    const second = fixture.event("assumption.declared", {
      assumption_id: "a2",
      text: "Second assumption",
    });
    second.sequence = 3;
    expect(issuesFor([first, second])).toContain("non_contiguous_sequence");
  });

  it("requires append-only corrections to target an earlier event", () => {
    const fixture = new Fixture();
    const correction = fixture.event("ledger.correction_appended", {
      target_event_id: "evt_9999",
      reason: "Correct an entry",
      correction_mode: "reverse",
    });
    expect(() => parseAndValidateLabourEventLog([correction])).toThrow(
      LabourLedgerValidationError,
    );
  });
});
