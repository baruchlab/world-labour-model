# ADR 0003: Price–Labour Correspondence and Media Comparison

**Status:** Accepted for static speculative visualisation; runtime implementation pending  
**Date:** 2026-12-14  
**Related documents:** [`../glossary.md`](../glossary.md), [`../conventional-comparison.md`](../conventional-comparison.md), [`../scenarios/uk-food-2019.md`](../scenarios/uk-food-2019.md)  
**Supplements:** [`0001-actual-hours-and-reproduction-time.md`](0001-actual-hours-and-reproduction-time.md), [`0002-transnational-reproduction-and-structural-advantage.md`](0002-transnational-reproduction-and-structural-advantage.md)

## 1. Decision

The model will treat **price–labour correspondence as a derived, versioned analytical relation**. It will not treat price as a direct reading of labour, or labour hours as a monetary price waiting for one universal conversion factor.

The correspondence layer will connect:

1. observed or estimated monetary quantities;
2. actual living and stored labour genealogies;
3. current reproduction-time assessments;
4. modelled prices of production or other distribution rules;
5. monetary labour equivalents produced by a named correspondence rule;
6. financial claims, capitalisation, and revaluation as separate objects.

A correspondence scenario may change monetary representation without changing actual labour history. It may also widen the labour boundary while holding the monetary correspondence fixed. Both operations must leave their inputs unchanged and reproducible.

## 2. Objects that must remain distinct

### 2.1 Actual labour genealogy

Actual hours record historical expenditure and attribution. They may be observed, estimated, or synthetic, but their actual basis is not created by a monetary calculation. Actual hours are never inferred from price, wages, profit, debt, depreciation, or asset valuation.

### 2.2 Reproduction-time assessment

Reproduction hours express the labour required under a declared technical and social configuration. They are a separate basis and never rewrite the actual genealogy. A reproduction assessment may change when technology, input requirements, or social assumptions change.

### 2.3 Observed market price

A market-price record identifies its object, currency, period, unit, tax treatment, price basis, source status, and territorial boundary. Basic, producers', and purchasers' prices are not interchangeable.

### 2.4 Modelled production price

A production-price assessment applies a named production and distribution model. It is not the observed market price and is not identical to a labour genealogy. Its coefficients, profit or markup rule, wage treatment, and boundary must be published.

### 2.5 Monetary labour equivalent

A monetary labour equivalent is the result of applying an explicit monetary correspondence to a compatible labour quantity. It is denominated in money and marked `derived`. It does not create a new labour quantity and does not turn the scenario into an empirical price observation.

### 2.6 Claims and capitalisation

Debt, property rights, asset values, and capitalised income streams are claims or valuations. They may reorganise income, expenditure capacity, enforcement, and future command without constituting current production. Claims are not added to output merely because they are denominated in the same currency.

## 3. Theoretical lenses

The interface must name the active lens rather than combining incompatible operations.

| Lens | Permitted operation | Result |
|---|---|---|
| Actual genealogy | Sum compatible living and transferred stored hours within one declared output account | Basis-specific labour hours |
| Reproduction assessment | Apply declared current technical and social coefficients | Reproduction-basis hours |
| Production-price model | Apply explicit cost, wage, profit, rent, or markup relations | Modelled monetary price |
| Monetary expression of labour time | Relate a declared monetary aggregate to a compatible labour aggregate | Derived monetary coefficient |
| Monetary labour equivalent | Multiply compatible labour hours by a named monetary coefficient | Derived monetary amount |
| Temporal interpretation | Apply a separately versioned sequential valuation method | Temporal assessment, not a simultaneous-IO result |
| Conventional statistical comparison | Reconstruct the official measure's definition, price basis, scope, and source | Reconciliation where commensurable; otherwise structured contrast |

No result from one lens may be relabelled as the result of another. A high correlation between monetary and labour series does not by itself settle the theoretical interpretation.

## 4. Correspondence record

Every correspondence assessment must contain:

```text
correspondence_id
base_scenario_id
interpretation_lens
object_and_unit
period
currency
price_basis
territorial_and_social_boundary
labour_basis
labour_state_and_activity_roles
value_configuration
monetary_anchor_ids
labour_input_ids
coefficient_rule_and_parameters
rounding_rule
source_status
assumption_ids
data_gap_ids
derivation
```

`source_status` applies to each input separately. Arithmetic on synthetic inputs produces a derived result within a synthetic scenario; it does not transform those inputs into observations.

## 5. Core operations

For scenario `s`, object `i`, and declared labour basis `b`:

\[
M_{isb}=\mu_s H_{ib}
\]

where `H` is a compatible labour quantity and `μ` has an explicit monetary-unit-per-hour definition.

Component-specific rules may use:

\[
M_{is}=\sum_c \mu_{sc}H_{ic}
\]

provided that every component belongs to the declared boundary and no source hour enters twice.

A price–labour deviation may be calculated only after both sides are monetary quantities for the same object and unit:

\[
D_{is}=P^{observed}_i-M_{is}
\]

The deviation is an explanatory indicator. It is decomposed through price formation, distribution, boundary, coverage, classification, timing, and data evidence. With declared labour boundaries, monetary correspondence rules, and evidenced mechanisms, it can support estimates of surplus distribution, exploitation, unequal exchange, and labour transfer. No single deviation is itself the quantity transferred or a self-sufficient identification of the mechanism.

## 6. Event and assessment extensions

The normative taxonomy is extended with:

| Event | Purpose | Restriction |
|---|---|---|
| `monetary_valuation.recorded` | Records a price, monetary flow, or valuation with its basis and provenance | Does not create labour or output |
| `analysis.monetary_expression_assessed` | Derives a monetary-expression coefficient from declared aggregates | Requires population, period, numerator, denominator, and method |
| `analysis.production_price_assessed` | Applies a production and distribution model | Remains distinct from observed market price |
| `analysis.price_labour_correspondence_assessed` | Produces monetary labour equivalents and compatible deviations | Cannot modify actual hours or prove a distributive mechanism |

These events are not implemented in the runtime ledger by this ADR. They must obey the existing provenance, replay, claim-neutrality, and assessment-separation invariants when implemented.

## 7. Speculative scenario contract

A speculative correspondence visualisation must state:

- the base case and reference object;
- whether any empirical anchors have been imported;
- labour basis, components, provenance, and boundary;
- monetary correspondence rule and every parameter;
- whether displayed money is observed, estimated, or derived within a synthetic world;
- which quantities remain fixed when a parameter changes;
- the derivation behind every displayed result.

A synthetic reference basket may demonstrate exact arithmetic without claiming that its hours or prices describe the actual UK food system. The title, caption, legend, and downloadable scenario must all carry that status.

Changing a monetary coefficient must leave actual hours unchanged. Changing a reproductive or offshore boundary must not retroactively alter events in the narrower account. A reproductive-labour inclusion rule is an extended accounting choice, not a declaration that those hours automatically enter strict commodity value.

## 8. Media-comparison interface

Each media-facing view must identify:

1. **Headline:** the reported GDP, inflation, productivity, wage, profit, debt, or wealth claim.
2. **Conventional object:** its exact definition, unit, period, source, price basis, and coverage.
3. **Monetary account:** the relevant output, expenditure, income, distribution, or claim quantities.
4. **Labour account:** actual genealogy and any separate reproduction or extended-reproduction assessment.
5. **Correspondence:** the active theoretical lens, coefficient rule, derivation, and scenario status.
6. **Explanation:** boundary, valuation, distribution, timing, classification, evidence, and unresolved components.

Monetary and labour charts use separate units. A monetary equivalent may be subtracted from a compatible monetary price; raw currency and hours may not be subtracted. Aligned panels are preferred to dual-axis overlays that visually suggest an identity.

## 9. Visual grammar

- Solid blue identifies observed or conventionally published monetary quantities.
- Solid rust identifies labour-time quantities.
- Green identifies material and natural conditions.
- Violet identifies legal and financial claims.
- Gold identifies assumptions, synthetic parameters, and derived scenario results.
- Hatching or dashed borders identify synthetic correspondence outputs.
- Open boundaries and unknown quantities remain visible and are never rendered as zero.

Every scenario view exposes its machine-readable source. A visual transition may interpolate between calculated states but cannot introduce a new economic quantity between them.

## 10. Initial UK 2019 static series

The first series uses one synthetic reference food basket and no imported empirical labour dataset. It contains five experiments:

1. **Same labour, different money values:** two uniform coefficients and one component-specific rule applied to an unchanged extended labour account.
2. **What counts as the economy?:** UK direct, stored, offshore, and reproductive boundaries added cumulatively under one coefficient.
3. **Actual history versus reproduction:** an immutable actual global-production genealogy beside two reproduction techniques.
4. **Market-price bridge:** a synthetic purchasers' price decomposed into monetary components and compared with a derived monetary labour equivalent.
5. **Claims expansion:** debt and asset valuations change while labour and the production equivalent remain fixed.

The series demonstrates the operations and their visual consequences. It does not estimate UK labour values, establish a UK monetary expression of labour time, or identify an empirical price–value gap.

## 11. Acceptance tests

The correspondence layer is accepted for static demonstration only when:

- every labour input has basis, state, activity role, value status, and provenance;
- all synthetic inputs and derived scenario outputs are labelled;
- uniform and component-specific calculations reconcile exactly;
- cumulative boundaries contain each source hour once;
- actual and reproduction bases are never added together;
- changing reproduction technique leaves actual hours unchanged;
- observed, modelled, and derived monetary prices remain distinct;
- price decomposition and correspondence deviation reconcile only in compatible monetary units;
- claims snapshots do not add debt or asset valuations to production;
- no deviation is labelled exploitation, unequal exchange, or value transfer without a separate evidenced assessment;
- every visible result matches the machine-readable scenario;
- all diagrams and documentation links validate.

## 12. Decisions deferred

Empirical implementation must separately settle:

- source releases and product/industry mappings;
- the empirical monetary numerator and labour denominator for any MELT estimate;
- treatment of productive and unproductive labour;
- import, tax, subsidy, margin, and household-consumption boundaries;
- heterogeneous labour and skill treatment;
- production-price and temporal valuation specifications;
- sensitivity ranges and uncertainty presentation;
- the first media headline to receive a complete source-level reconciliation.

## 13. Reference points

- [Karl Marx, *Capital*, Volume I, Chapter 1](https://www.marxists.org/archive/marx/works/1867-c1/ch01.htm) — commodity, use-value, value, and socially necessary labour time.
- [Karl Marx, *Capital*, Volume III](https://www.marxists.org/archive/marx/works/1894-c3/) — cost price, profit, prices of production, and market-price analysis.
- [United Nations, *System of National Accounts 2008*](https://unstats.un.org/unsd/nationalaccount/sna2008.asp) — official production, valuation, price-basis, and holding-gain definitions.
- [Andrew Trigg, *Quantitative Marxism: A Review of the Literature*](https://mpra.ub.uni-muenchen.de/58558/) — survey of empirical Marxian approaches, including input–output, New Interpretation, and temporal methods.
