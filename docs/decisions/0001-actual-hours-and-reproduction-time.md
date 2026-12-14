# ADR 0001: Actual Labour Hours and Current Reproduction Time

**Status:** Accepted for the prototype  
**Date:** 2026-12-11  
**Related document:** [`../glossary.md`](../glossary.md)

## 1. Decision

The model will maintain **actual labour hours and current reproduction time as separate ledgers with different rules**.

The actual labour ledger is primary for the project's counter-model purpose. It records living labour actually expended and past labour actually attributed to produced entities. The reproduction ledger records the labour currently required to reproduce those entities under a versioned technical and social configuration.

Neither ledger is allowed to rewrite or silently balance the other.

## 2. Context

The project requires every economically relevant aggregate to drill down into:

- current living labour;
- previous labour stored in produced entities;
- stored labour transferred into current production;
- labour mixed with natural conditions;
- enabling and maintenance labour;
- prospective labour requirements;
- counterfactual labour savings;
- and labour placed under legal or financial claim.

Actual historical hours and Marxian socially necessary reproduction time answer different questions.

For example, a machine constructed ten years ago retains its actual labour genealogy even if current methods could reproduce it using fewer hours. Its current reproduction time may change with technology, input requirements, or social assumptions. Replacing its historical hours with the new estimate would destroy the requested historical account. Treating historical hours as its current reproduction value would suppress technical change and moral depreciation.

The model also includes required, avoided, and claimed labour-time quantities. These are meaningful labour-time measures, but none is actual labour expenditure.

## 3. Problem

A single `labour_hours` field would create several failures:

1. Historical hours could be overwritten when productivity changes.
2. Actual and socially necessary labour could be treated as interchangeable.
3. Future requirements could be counted as work already performed.
4. Counterfactual labour savings could be counted as stored labour.
5. Financial claims could be mistaken for labour already embodied.
6. Capital stocks could be double counted when their labour is transferred into output.
7. Visual aggregates could combine incompatible meanings into an apparently precise scalar.

The data model and event system must prevent these failures by construction.

## 4. Detailed decision

### 4.1 Actual labour ledger

The actual ledger records:

- living labour expenditure;
- allocation of existing hours;
- labour embodied in new output;
- stored-labour opening stocks at declared boundaries;
- stored-labour transfer;
- final consumption of produced stocks;
- scrapping and destruction;
- remaining stored labour by entity and vintage.

Historical events are immutable. Corrections are appended and linked to their targets.

For output batch \(b\), actual labour attribution is:

\[
L^{actual}_b
=
H^{direct}_b
+H^{allocated}_b
+\sum_u T^{actual}_{ub}
+\sum_k T^{actual}_{kb}
\]

where:

- \(H^{direct}_b\) is direct current labour;
- \(H^{allocated}_b\) is enabling, maintenance, or other existing labour allocated to the batch;
- \(T^{actual}_{ub}\) is actual labour transferred by intermediate input \(u\);
- \(T^{actual}_{kb}\) is actual labour transferred by capital vintage \(k\).

Every term references source events or a declared opening boundary. Within one genealogy, a source hour cannot be counted simultaneously as direct labour and allocated labour, or through multiple allocations. Final consumption, productive transfer, and scrapping are distinct stock-removal categories and cannot consume the same stored hours twice.

### 4.2 Reproduction ledger

Current reproduction time is assessed under a named configuration. For a vector of products:

\[
\lambda^{reproduction}_t
=
h^{reproduction}_t
+\lambda^{reproduction}_t A_t
+\lambda^{reproduction}_t D_t
\]

where:

- \(h^{reproduction}_t\) is current direct reproduction labour per unit under the active configuration;
- \(A_t\) represents current intermediate-input requirements;
- \(D_t\) represents current fixed-capital use or consumption requirements.

The assessment must identify:

- assessment version;
- technology and input coefficients;
- treatment of heterogeneous labour;
- productive-labour configuration;
- capital-transfer assumptions;
- accounting boundary;
- source status of all inputs.

A new assessment may change current reproduction hours without changing actual historical hours.

### 4.3 Capital vintages

Each capital vintage maintains separate actual and reproduction views.

The actual view records:

- actual labour originally embodied;
- cumulative actual labour transferred;
- actual labour scrapped;
- actual labour remaining.

The reproduction view records:

- current reproduction-time assessment;
- basis-specific transfer assumptions;
- current reproduction-basis remaining quantity where applicable;
- revaluations caused by changed reproduction conditions.

The two views need not be equal. Their difference is an analytical result, not an imbalance requiring correction.

### 4.4 Stored-labour transfer

Actual transfer must use an explicit rule based on factors such as:

- physical consumption;
- measured wear;
- service units;
- output allocation;
- asset-life assumptions;
- retirement or scrapping.

Monetary depreciation and market valuation cannot determine actual labour-hours transferred.

A transfer rule is an attribution method, not an assertion that every real-world capital asset must depreciate in one universal pattern. Alternative rules may be compared as scenarios.

### 4.5 New value and stored labour

Under the active strict Marxian configuration:

- new value derives from current productive living labour;
- stored labour transfers existing labour time or value;
- stored labour does not create additional new value merely by being used;
- financial revaluation creates neither living labour nor stored labour.

Alternative classifications of productive and reproductive labour must be versioned rather than hard-coded invisibly.

### 4.6 Natural conditions

Natural conditions receive no invented historical labour hours.

Their economic labour-time significance is represented through:

- actual labour mixed with or expended upon them;
- stored labour in associated produced infrastructure;
- maintenance labour;
- current reproduction assessments where relevant;
- required future labour;
- avoided labour against a stated baseline.

Required and avoided hours cannot alter actual labour stocks. When additional labour is actually performed because of depletion or degradation, it enters the actual ledger through new labour-expenditure events.

### 4.7 Financial and legal claims

Claims receive separate accounts for:

1. actual labour absorbed in drafting, administration, enforcement, servicing, and related activity;
2. labour-command equivalents derived from monetary values;
3. prospective labour or surplus appropriation assessed under a scenario.

A labour-command equivalent is not labour embodiment. Claimed labour is not actual expenditure. Administrative labour is actual labour performed by workers, not labour contained in the legal instrument itself.

## 5. Required data-model constraints

### 5.1 No untyped hours

Every labour quantity must include at least:

```text
hours
unit = "hour"
basis = actual | reproduction | required | avoided | claimed
state
activity_role
value_status
source_status
boundary
method_or_source_reference
```

A bare numeric labour-hours field is invalid.

### 5.2 Basis-safe operations

The implementation must distinguish:

- addition within a compatible basis and accounting state;
- transfer within one basis;
- comparison between bases;
- derivation of required, avoided, or claimed hours;
- monetary-to-labour-command conversion.

Generic addition across all labour quantities is forbidden.

### 5.3 Assessment versioning

Reproduction and other analytical assessments must be reproducible from:

- source event identifiers;
- assumption identifiers;
- method version;
- scenario and tick;
- precision and rounding policy.

Recalculation creates a new assessment; it does not edit actual labour events.

## 6. Interface consequences

### Default view

The default visualisation uses actual labour time:

- current living labour;
- actual stored labour transferred;
- actual stored labour remaining;
- actual labour scrapped;
- explicit gaps and opening boundaries.

### Alternative analytical layers

Users may switch to or compare:

- current reproduction time;
- required future labour;
- avoided labour;
- claimed labour or labour-command equivalents.

The selected basis must always be visible. A toggle cannot merely replace numbers while leaving the label “labour hours” unchanged.

### Difference views

The interface may show:

\[
\Delta L_e
=
L^{reproduction}_e-L^{actual}_e
\]

as a declared comparison. It must not write this difference back into either stock account.

### Drill-down

Every labour-time display must identify:

- what basis is shown;
- whether the quantity is a stock or flow;
- which events or assessments produced it;
- what allocation or reproduction method was used;
- which upstream stages remain outside the boundary;
- whether values are observed, estimated, synthetic, or derived.

## 7. Consequences

### Positive

- Actual labour genealogies remain historically stable and auditable.
- Technical change and moral depreciation can be analysed without falsifying history.
- Financial claims can be visualised without attributing fictitious labour embodiment.
- Natural conditions can receive labour-time significance without invented natural histories.
- Scenario comparisons can distinguish accounting necessities from behavioural assumptions.
- The interface can expose productivity changes that direct labour figures alone would conceal.

### Costs and difficulties

- Two ledgers require more storage, queries, tests, and explanation.
- Actual labour transfer schedules are contestable and may be data-intensive.
- Reproduction calculations require explicit treatment of heterogeneous labour and joint production.
- Opening stocks require documented boundaries rather than complete histories back to the beginning of production.
- Users must learn that “labour hours” has several valid but non-interchangeable meanings.
- Visual comparisons must resist the temptation to collapse every result into one score.

These costs are accepted because a single labour-hours field would undermine the project's central purpose.

## 8. Alternatives considered

### 8.1 Actual hours only

**Rejected as the complete solution.** It preserves genealogy but cannot by itself represent current socially necessary reproduction time, technical revaluation, or differences between historical and current labour requirements.

Actual hours remain the default and primary account.

### 8.2 Reproduction time only

**Rejected.** It would replace actual previous labour with current estimates and violate the requirement to drill down into labour actually performed and stored.

### 8.3 One continuously updated labour ledger

**Rejected.** It would give the same field incompatible historical and current meanings and make conservation tests ambiguous.

### 8.4 Monetary proxies

**Rejected.** Wages, costs, prices, and asset values cannot serve as universal proxies for actual labour time. Monetary conversion is permitted only as an explicitly labelled labour-command or distribution analysis.

### 8.5 One composite labour-time index

**Rejected.** Actual, required, avoided, and claimed hours have different ontological and causal meanings. Adding them would produce false precision.

## 9. Validation scenarios

The implementation must pass the following tests.

### Test 1 — Technical change

1. Create a capital vintage with recorded actual construction hours.
2. Assess its current reproduction time.
3. Change the assumed production technology and reassess.

**Expected:** actual embodied and remaining hours remain unchanged; reproduction assessment changes; the difference is visible.

### Test 2 — Asset revaluation

1. Create a produced asset and a financial claim on it.
2. Increase the claim's monetary valuation.

**Expected:** no actual or reproduction labour quantity changes unless a separate behavioural event causes subsequent real activity.

### Test 3 — Stored-labour transfer

1. Transfer part of a capital vintage's actual stored labour into output.
2. Repeat according to the active transfer rule.

**Expected:** source remaining stock falls by the transferred amount; output genealogy gains the same amount; total transfer never exceeds remaining stock.

### Test 4 — Natural depletion

1. Degrade a natural condition.
2. Assess increased labour required to obtain the same output.
3. Advance without performing additional labour.

**Expected:** required future labour changes; actual hours remain unchanged. Actual hours increase only when subsequent labour-expenditure events occur.

### Test 5 — Avoided labour

1. Assess labour saved by a favourable natural condition against a baseline.

**Expected:** avoided hours are available for comparison but cannot be added to actual embodied or expended hours.

### Test 6 — Claim administration

1. Create a debt instrument.
2. Record labour performed to draft and administer it.

**Expected:** the claim itself has no newly created labour stock; the workers' actual hours exist in the actual ledger and may be allocated to the activity.

### Test 7 — Claimed labour

1. Estimate future surplus appropriation associated with a claim.

**Expected:** claimed hours are prospective and scenario-dependent; no actual labour event is created.

### Test 8 — Invalid mixed addition

Attempt to add actual stored labour to avoided labour using the ordinary stock or flow operation.

**Expected:** the operation is rejected or requires an explicit composite analytical function whose result is not treated as an actual stock or flow.

### Test 9 — Reproduction recalculation

Recalculate reproduction time under a new assumption version.

**Expected:** actual events and stocks remain identical; the new assessment references its method and assumptions; prior assessments remain reproducible.

### Test 10 — Visual reconciliation

Select any displayed actual labour aggregate.

**Expected:** the drill-down reproduces the total from source events, opening stocks, and declared derivations without an unexplained residual.

## 10. Deferred decisions

The following require separate decision records and do not weaken this decision:

- heterogeneous and internationally comparable labour in the reproduction ledger;
- joint-product labour allocation;
- actual capital-transfer schedules;
- treatment of unsuccessful and wasted labour in output attribution;
- necessary labour and unpaid reproductive labour;
- opening-stock estimation and incomplete genealogies;
- precision, rounding, and residual tolerances;
- methods for estimating claimed labour.

## 11. Summary

The project adopts a simple rule with substantial implementation consequences:

> **Actual labour history is conserved. Current reproduction time is assessed. Future requirements, avoided labour, and claims are derived separately. Money never silently substitutes for labour time.**
