# Labour-Time Glossary and Event Taxonomy

**Status:** Normative for prototype development  
**Version:** 0.2  
**Date:** 2026-12-12  
**Scope:** Synthetic labour-time simulation, transnational reproduction, labour–nature metabolism, structural advantage, financial-claims overlay, drill-down visualisation, and scenario comparison

## 1. Purpose

This document defines the vocabulary and event grammar used by the World Labour-Time Reproduction and Claims Model. It is a modelling contract, not a claim that the listed categories settle every dispute in Marxian political economy.

The prototype must make its assumptions inspectable. Where theoretical classifications are configurable, the active configuration must be named in the scenario and visible in the interface.

## 2. Normative rules

1. **Actual labour time is foundational.** Monetary values, wages, prices, and asset valuations are not substitutes for recorded labour hours.
2. **No bare labour-hour quantity is valid.** Every quantity must declare its basis, state, provenance, and accounting boundary.
3. **Actual and analytical hours are not interchangeable.** Actual, reproduction, required, avoided, and claimed hours may be compared but never silently added.
4. **Allocation does not create labour.** Allocating existing hours to a product, asset, institution, or natural condition must conserve the source hours.
5. **Natural conditions have labour-time significance without invented histories.** Labour mixed with, expended on, saved by, or required because of a natural condition must be recorded without fabricating historical labour in nature itself.
6. **Claims are not embodied labour.** Legal and financial claims can absorb actual administrative labour and can place future labour under claim; neither is the labour content of the claim instrument itself.
7. **Revaluation is not production.** Asset-price changes cannot create actual labour hours, stored labour, or new value.
8. **The event log is append-only.** Corrections are new events, not silent edits to economic history.
9. **Speculation is explicit.** Synthetic assumptions and simulated outcomes must remain distinguishable from observations and estimates.
10. **Every visual number must be traceable.** A displayed aggregate must resolve to events, an explicit derivation, or a declared data gap.
11. **Territorial boundaries do not erase transnational reproduction.** Offshore direct, stored, and reproductive labour must be resolved, estimated, or carried as visible gaps within the declared global genealogy.
12. **Structural advantage is not a labour quantity.** Institutional inheritance and distributive advantage require mechanism-specific assessments with named beneficiary and reference groups; they cannot create labour, output, or value.

## 3. Required dimensions of a labour quantity

A labour quantity is not described by a scalar alone.

| Dimension | Allowed values | Meaning |
|---|---|---|
| `basis` | `actual`, `reproduction`, `required`, `avoided`, `claimed` | What kind of labour-time statement is being made |
| `state` | `living`, `stored_remaining`, `stored_transferred`, `consumed`, `scrapped`, `not_applicable` | Where the labour stands in the reproduction account |
| `activity_role` | `direct_production`, `enabling`, `maintenance`, `care_reproduction`, `administration_enforcement`, `circulation`, `other` | The activity's role in the model |
| `value_status` | `productive`, `unproductive`, `reproductive_extended`, `undetermined` | Classification under the active theoretical configuration |
| `source_status` | `observed`, `estimated`, `synthetic`, `derived` | How the quantity entered the model |
| `boundary` | `complete`, `partial`, `open` | Whether the stated genealogy covers its declared boundary |

Not every combination is meaningful. The implementation schema should reject invalid combinations rather than relying on interface conventions.

### 3.1 Basis values

- **Actual:** hours actually expended in historical or simulated time, including hours subsequently allocated to output or other entities.
- **Reproduction:** hours currently required to reproduce an entity under a stated technical and social configuration.
- **Required:** prospective hours needed to access, maintain, restore, replace, or continue using something.
- **Avoided:** hours saved relative to an explicit counterfactual baseline.
- **Claimed:** hours representing prospective appropriation or command through a legal or financial relationship.

### 3.2 Source status

- **Observed:** directly reported using a documented measurement process.
- **Estimated:** inferred from incomplete evidence using a disclosed method.
- **Synthetic:** assumed or generated for a speculative scenario.
- **Derived:** calculated entirely from other recorded quantities and an explicit rule.

A quantity may be both actual in basis and synthetic in source status. These dimensions answer different questions.

## 4. Core glossary

### Actual labour time

Elapsed labour hours recorded as actually performed. Actual hours are not inferred from wages and are not reweighted by income. The treatment of heterogeneous labour in the reproduction ledger is a separate modelling decision.

### Living labour

Actual labour expended during the current simulation period. Living labour includes paid and unpaid activity. Its value classification does not determine whether the hours exist.

### Past labour

Labour expended before the current period. Past labour becomes stored labour only while it remains attributed to a produced input, capital asset, inventory, structure, or other produced entity.

### Stored labour

Past labour embodied in a produced entity and not yet transferred, scrapped, destroyed, or otherwise removed from the labour stock. Stored labour is a stock.

### Remaining stored labour

The labour still attributed to a produced entity after prior transfers and removals. Historical and reproduction-basis remaining stocks are maintained separately.

### Transferred stored labour

The portion of stored labour attributed to current output through intermediate-input consumption, capital use, depreciation, or another explicit transfer rule. It is a flow, not the entire labour stock of the contributing asset.

### Consumed stored labour

Stored labour removed from the active produced stock when its containing output is finally consumed. Final consumption is distinct from transfer into new output and from scrapping or destruction. The labour's historical expenditure remains immutable.

### Scrapped labour

Stored labour removed because an asset or inventory is abandoned, destroyed, or scrapped without that labour being transferred into new output. Scrapping does not erase historical expenditure.

### Labour embodiment

The attribution of actual or reproduction-basis labour to a produced entity through direct labour, allocated enabling or maintenance labour, consumed inputs, and capital transfers.

### Labour genealogy

The recursive account of an entity's labour inputs, including their origins, vintages, transfer rules, allocations, boundaries, and unresolved gaps.

### Labour content

A basis-specific labour quantity attributed to an entity. Labour content is not a single context-free number: actual historical content and current reproduction content may differ.

### Direct labour

Labour performed in the process immediately producing an output or maintaining an economically relevant entity.

### Indirect labour

Labour attributed through produced inputs, capital transfers, enabling activity, maintenance, or other upstream processes. Indirect labour must reference an allocation or transfer rule.

### Enabling labour

Labour that makes an entity or activity economically usable, including discovery, surveying, research, design, construction, legal administration, and access work. Enabling labour can be living or stored depending on when it occurred and how it is allocated.

### Maintenance labour

Labour required to sustain usability, capacity, access, fertility, infrastructure, or institutional operation. Maintenance is an activity role, not automatically a separate value classification.

### Reproductive labour

Labour involved in sustaining and reproducing people and labour capacity, including unpaid care and domestic work. All such actual hours can be recorded. Their treatment in strict commodity-value accounting must be declared separately.

### Productive labour

Labour classified as producing new value under the active Marxian configuration. This is a configurable theoretical classification, not a judgement about social usefulness.

### Unproductive labour

Labour that does not produce new commodity value under the active configuration, including specified circulation or supervisory activities. Its actual hours remain fully recorded.

### New value

Under a strict Marxian closure, new value is derived from current productive living labour. Stored labour transfers existing value; financial revaluation creates none.

### Necessary labour

The labour attributed to reproducing the working population at a stated socially necessary consumption and reproduction standard.

### Surplus labour

Productive living labour remaining after the model's necessary-labour account, under the active accounting configuration.

### Capital vintage

A produced capital asset or cohort whose origin period, labour genealogy, transfer history, remaining stock, and retirement history are tracked together.

### Current reproduction time

The labour time required to reproduce an entity using current input requirements, labour processes, and social assumptions. It is calculated in the reproduction ledger and does not rewrite actual historical hours.

### Natural condition

A non-produced material or ecological condition entering economic activity, such as soil fertility, an ore body, a watershed, climate, or a naturally navigable route.

### Labour mixed with a natural condition

Actual labour expended to discover, access, cultivate, extract, protect, restore, administer, or otherwise make a natural condition economically effective.

### Labour–nature metabolism

The linked transformation of natural material, labouring bodies, produced instruments, and social relations through purposeful labour. It produces use-values and transformed material conditions while conserving separate labour-time and biophysical accounts. Nature's indispensable contribution to material wealth does not assign historical labour hours to nature itself.

### Labour-time significance

The complete way an entity affects labour: labour absorbed, embodied, maintained, transferred, saved, required, or placed under claim. Lack of intrinsic historical embodiment does not imply lack of labour-time significance.

### Required future labour

Prospective hours needed to maintain, replace, restore, or continue obtaining a result. Required hours are scenario-dependent and are not actual expenditure until a corresponding labour-expenditure event occurs.

### Avoided labour

Hours saved relative to a stated baseline without the entity or condition. Avoided labour is counterfactual and cannot be added to actual labour expenditure.

### Labour-time liability

An increase in future labour required because of depletion, degradation, deterioration, or another change. It is a prospective assessment, not a stored-labour stock.

### Legal or financial claim

An enforceable or socially recognised right or obligation concerning income, output, assets, ownership, or future payments.

### Claimed labour

The prospective labour or surplus-labour equivalent that a claim is expected to appropriate or command. It is not labour already expended and not stored labour in the claim.

### Labour-command equivalent

A monetary amount converted into a labour-time-equivalent measure using an explicit conversion coefficient. It describes command over income or labour, not labour embodiment.

### Monetary expression of labour time

A stated conversion between monetary net output and current productive living labour hours. Its definition, population, period, and calculation method must be disclosed.

### Transnational reproductive labour

Paid or unpaid labour sustaining labour capacity across territorial boundaries, including offshore household and community care, subsistence work, migration-separated reproduction, and remittance-supported arrangements. Actual hours remain actual regardless of location or visibility; commodity-value treatment remains separately configured.

### Subordination relation

An evidenced relation of property, contract, wages, citizenship, migration, debt, coercion, or organisational dependence through which one agent's choices or reproduction are constrained by another. It is not inferred from offshore location, low prices, or invisibility alone and is not a labour-time unit.

### Structural position

A reproducible position within relations of production, reproduction, property, finance, trade, governance, and ecological use. A position may be introduced at the scenario boundary with historical provenance and unresolved links.

### Structural advantage assessment

A mechanism-specific assessment of whether a named subject group repeatedly obtains a favourable cost, income, liquidity, command, autonomy, security, or risk position relative to a named reference group. It must identify institutions, distribution incidence, evidence, and any counterfactual baseline. Different outcomes are not summed into a generic advantage score by default.

### Institutional inheritance

A traceable relation between a historical institution, appropriation, capability, asset, legal form, or rule and a current structural position. Institutional age or colonial origin alone does not establish present effect; the causal chain may contain documented continuities, modifications, ruptures, and gaps.

### Allocation rule

A deterministic method for assigning existing labour hours to one or more entities. Allocation conserves hours and never introduces new actual labour.

### Accounting boundary

The declared limits of a genealogy or scenario. A boundary identifies excluded upstream stages, opening stocks, and unresolved labour quantities.

### Data gap

An identified absence of required information. A gap is preferable to an invented value and must remain visible in drill-down views.

### Scenario

A versioned collection of initial conditions, assumptions, behavioural rules, interventions, and seeds used to generate a reproducible speculative world.

### Simulation tick

The atomic economic accounting step. Visual frames interpolate state but do not independently create economic events.

### Snapshot

A complete restorable model state at a tick. Snapshots support pause, rewind, replay, and scenario branching without altering prior event history.

## 5. Event model

### 5.1 Event principles

- Events are immutable and ordered deterministically within a scenario.
- Economic events change stocks, flows, ownership, location, obligations, or physical conditions.
- Analytical assessments record derived labour-time interpretations without changing actual labour stocks.
- Simulation-control events support reproducibility and branching but are not economic activity.
- Every derived event references its inputs and method.
- Every event carries provenance and assumption references.
- Monetary and physical payloads may accompany labour information, but their units must remain explicit.

### 5.2 Common event envelope

The following is illustrative rather than a final serialisation schema:

```json
{
  "event_id": "evt_000042",
  "event_type": "labour.expended",
  "scenario_id": "baseline_world_v1",
  "sequence": 42,
  "tick": 15,
  "time_label": "Year 2, Month 3",
  "caused_by": ["evt_000039"],
  "entities": {
    "region": "region_a",
    "process": "process_milling",
    "agent": "worker_group_1"
  },
  "labour": {
    "hours": "12.500",
    "basis": "actual",
    "state": "living",
    "activity_role": "direct_production",
    "value_status": "productive",
    "source_status": "synthetic",
    "boundary": "complete"
  },
  "assumptions": ["value_configuration_v1"],
  "payload": {}
}
```

Hours are represented as decimal strings in this example to make precision and rounding policy explicit. Monetary, physical, and labour quantities must use separate fields.

## 6. Event taxonomy

Names use lowercase dot-separated namespaces. Implementations may add events, but may not weaken the conservation rules.

### 6.1 World, assumptions, and boundaries

| Event | Purpose | Essential references |
|---|---|---|
| `world.initialised` | Establishes entities, units, starting tick, and accounting boundary | Scenario and boundary definitions |
| `assumption.declared` | Registers a versioned theoretical, behavioural, or allocation assumption | Assumption text and parameters |
| `stored_labour.opened` | Introduces an inherited stored-labour stock at the model boundary | Entity, basis, opening hours, provenance, and boundary |
| `ledger.correction_appended` | Reverses or corrects a prior event without editing history | Target event and correction reason |

`stored_labour.opened` is only an opening-boundary operation. New produced labour embodiment normally arises through `output.produced`.

### 6.2 Actual labour expenditure and allocation

| Event | Purpose | Conservation rule |
|---|---|---|
| `labour.expended` | Introduces current actual living labour hours | Creates hours only in the actual-labour flow account |
| `labour.allocated` | Assigns existing hours to products, assets, natural conditions, institutions, or activities | References source hours; allocated total cannot exceed unallocated source hours |

Enabling, maintenance, care, administration, and circulation are represented through `activity_role`, not by duplicating hours in separate labour-expenditure events.

Unsuccessful or wasted labour is still recorded through `labour.expended`. Its disposition must be shown through allocation or a declared unallocated/waste account.

### 6.3 Production, use, and stored labour

| Event | Purpose | Essential references |
|---|---|---|
| `output.produced` | Records produced quantity and its labour genealogy | Direct labour, allocated labour, input transfers, capital transfers, boundary |
| `output.transferred` | Changes location or ownership of an existing output | Output, origin, destination, parties; labour content is unchanged |
| `output.consumed` | Records final consumption and removes the output from the active produced stock | Output, use, and consumed stored labour; does not create labour or transfer it into new output |
| `capital_vintage.created` | Registers produced output as a tracked capital vintage | Source output, vintage, transfer rule, lifetime assumptions |
| `stored_labour.transferred` | Moves a basis-specific labour quantity from stored stock into current output | Source stock, receiving output, hours, transfer rule |
| `stored_labour.scrapped` | Removes stored labour through scrapping or destruction | Source stock, hours, reason; historical expenditure remains immutable |

`output.transferred` covers trade and ownership movements without implying production. Intermediate consumption contributes to new output through `stored_labour.transferred` referenced by `output.produced`. Final consumption uses `output.consumed`; abandonment or destruction uses `stored_labour.scrapped`.

Within one genealogy, a source labour hour may be referenced as direct labour or through an allocation, but not both. The output genealogy must preserve the identities of its source hours so that repeated references can be detected.

### 6.4 Natural conditions

| Event | Purpose | Essential references |
|---|---|---|
| `natural_condition.changed` | Records a physical or access-related change in a natural condition | Condition, physical delta, causes, and scenario assumptions |
| `material_transformation.recorded` | Links labour, natural conditions, material flows, and outputs in a labour–nature transformation | Separate labour and biophysical units; does not create labour or assign embodiment to nature |
| `analysis.required_labour_assessed` | Evaluates future labour needed to sustain or replace a result | Condition or entity, baseline, prospective hours, assumptions |
| `analysis.avoided_labour_assessed` | Evaluates labour saved relative to a counterfactual | Condition or entity, baseline, avoided hours, assumptions |

A natural-condition change does not itself create or destroy actual labour. Any labour expended on restoration or adaptation requires separate `labour.expended` events.

### 6.5 Claims and obligations

| Event | Purpose | Labour-time restriction |
|---|---|---|
| `claim.created` | Establishes a legal or financial right and corresponding obligation where applicable | No labour content is created; related administrative labour must be referenced separately |
| `claim.transferred` | Changes the holder or beneficiary of a claim | Changes ownership, not labour stocks |
| `claim.serviced` | Records interest, principal, rent, dividend, or other settlement components | Records distribution or payment; does not create new value |
| `claim.revalued` | Records a change in monetary valuation or terms | Cannot change actual or reproduction labour stocks |
| `claim.defaulted` | Records failure to meet an obligation | Does not automatically extinguish the claim |
| `claim.extinguished` | Records repayment completion, write-off, cancellation, or other termination | Must reconcile the remaining obligation |
| `analysis.labour_command_assessed` | Converts a claim or payment into a labour-command equivalent | Analytical only; conversion method and population are mandatory |
| `analysis.claimed_labour_assessed` | Evaluates prospective labour or surplus appropriation | Prospective and scenario-dependent; never actual expenditure |

### 6.6 Value, reproduction, and distribution assessments

| Event | Purpose | Essential references |
|---|---|---|
| `analysis.reproduction_time_assessed` | Calculates current reproduction hours for an entity | Technology, labour configuration, inputs, capital use, and method version |
| `analysis.distribution_assessed` | Derives necessary labour, surplus labour, or class distribution | Value configuration, necessary-consumption assumptions, and source events |
| `structural_position.opened` | Introduces an inherited institutional or distributive position at the scenario boundary | Historical provenance, period, agents, and unresolved links; creates no labour or output |
| `institutional_rule.applied` | Records an operative rule, condition, governance relation, or organisational practice | Institution, scope, period, mechanism, and source; naming a rule does not prove an outcome |
| `analysis.structural_advantage_assessed` | Evaluates mechanism-specific distributive advantage and incidence | Subject and reference groups, outcome dimension, mechanisms, evidence, gaps, and optional counterfactual baseline |

Analytical events may be recalculated under a new assumption version. They never rewrite actual labour history. Structural-position and institutional-rule records cannot independently create labour, output, monetary claims, or value transfers.

### 6.7 Simulation control

| Event | Purpose |
|---|---|
| `simulation.snapshot_recorded` | Associates a restorable state with a tick and event sequence |
| `simulation.branch_created` | Creates a scenario branch from an identified snapshot and changed assumptions |
| `simulation.intervention_applied` | Records a scenario intervention separately from its resulting economic events |

## 7. Accounting invariants

### I1 — Append-only history

No existing event may be edited or deleted. Corrections reference the original event.

### I2 — Explicit basis

Every labour quantity has exactly one basis. Cross-basis arithmetic requires a named analytical operation and a derived result.

### I3 — Actual labour enters once

Only `labour.expended` introduces current actual living labour. Allocation and visual aggregation cannot introduce additional hours.

### I4 — Allocation conservation

For each source labour quantity:

\[
\sum_a L^{allocated}_a \leq L^{source}
\]

Unallocated hours remain explicit. Reallocating hours requires reversing or superseding allocations, not duplicating expenditure. Within one genealogy, the same source hour cannot appear both as direct labour and as allocated labour, or through multiple allocations.

### I5 — Stored-labour balance

For each entity and basis separately:

\[
L^{stored}_{t+1}
=
L^{stored}_t
+L^{opened}_t
+L^{embodied\ new}_t
-L^{transferred}_t
-L^{consumed}_t
-L^{scrapped}_t
\]

Actual and reproduction stocks are never used to balance one another.

### I6 — Output genealogy

The labour attributed to output must reconcile with referenced direct labour, allocated labour, intermediate transfers, capital transfers, and declared gaps.

### I7 — Transfer limit

Cumulative stored labour transferred, consumed, or scrapped cannot exceed the available stock in the same basis and vintage. Different removal categories cannot spend the same hours twice.

### I8 — Revaluation neutrality

`claim.revalued` cannot directly change labour stocks, output quantities, or productive capacity. Behavioural consequences require subsequent events.

### I9 — Natural-condition neutrality

A physical change in a natural condition does not itself alter actual hours. Required and avoided labour are separate assessments.

### I10 — Claim neutrality

Creating, transferring, servicing, or extinguishing a claim does not itself record labour expenditure. Actual administrative or enforcement labour requires explicit labour events.

### I11 — Assessment separation

`analysis.*` events do not directly change actual stocks or flows.

### I12 — Provenance

Observed, estimated, synthetic, and derived quantities retain their source status through aggregation. Mixed aggregates disclose their composition.

### I13 — Deterministic replay

A world definition, event sequence, assumptions, and seed must reproduce the same state and derived assessments.

### I14 — Visual reconciliation

Every displayed labour total resolves to a ledger query or named derivation. Animation sampling may simplify appearance but cannot change totals.

## 8. Aggregation rules

A general labour-time display is a labelled vector, not an undifferentiated sum:

\[
\mathcal L_e=
\left(
L^{actual}_e,
L^{reproduction}_e,
L^{required}_e,
L^{avoided}_e,
L^{claimed}_e
\right)
\]

Within the actual basis, living and stored quantities may be combined only where their flow or stock meanings are compatible. For example, current output genealogy can combine current living labour with stored labour transferred during the same production process. It cannot add the entire remaining capital stock to each period's output.

Any composite indicator must publish its formula and rationale. The default interface should preserve distinctions rather than manufacture a single labour-value score.

## 9. Implementation checklist

- [ ] Labour quantities require basis and source status.
- [ ] Actual and reproduction stocks use separate identifiers and balances.
- [ ] Allocation events reference their source labour events.
- [ ] Output events expose genealogy and accounting boundary.
- [ ] Capital vintages retain both actual and reproduction assessments where applicable.
- [ ] Natural and financial entities support labour attribution without fabricated embodiment.
- [ ] Analytical events carry method and baseline references.
- [ ] Corrections are append-only.
- [ ] Scenario replay is deterministic.
- [ ] Visual aggregates are traceable to ledger queries.
- [ ] Incomplete genealogies display gaps rather than implied zeros.
- [ ] Domestic and final-demand/global genealogies remain distinguishable.
- [ ] Offshore reproductive labour retains actual hours and separate value classification.
- [ ] Material transformations preserve separate labour and biophysical units.
- [ ] Structural-position and institutional-rule events are labour- and output-neutral.
- [ ] Advantage assessments identify mechanisms, subject/reference groups, incidence, evidence, and gaps.
