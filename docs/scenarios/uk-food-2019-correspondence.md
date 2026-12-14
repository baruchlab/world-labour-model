# UK 2019 Speculative Money–Labour Correspondences

**Scenario ID:** `uk-food-2019-correspondence-synthetic-v1`  
**Status:** Synthetic demonstration; no empirical labour or price dataset imported  
**Version:** 0.1  
**Date:** 2026-12-14  
**Parent scenario:** [`uk-food-2019.md`](uk-food-2019.md)  
**Governing decision:** [`../decisions/0003-price-labour-correspondence-and-media-comparison.md`](../decisions/0003-price-labour-correspondence-and-media-comparison.md)

## 1. Purpose

This series demonstrates how the UK 2019 food-reproduction case can support different monetary interpretations without altering actual labour history.

> **UK 2019 observed monetary anchors are not yet combined with empirical labour results. Every labour quantity, monetary coefficient, price, and claim in this release is synthetic.**

The reference object is one synthetic food basket. “Synthetic £” denotes calculated money inside the scenario, not an observed UK price.

Machine-readable sources:

- [Scenario inputs](../../packages/scenarios/uk-food-2019/correspondence-scenarios.json)
- [Validated display results](../../packages/scenarios/uk-food-2019/correspondence-results.csv)
- [Validation and export program](../../packages/scenarios/uk-food-2019/validate_correspondence.py)
- [Editable five-page visualisation](../diagrams/uk-food-2019-correspondence/uk-food-2019-correspondence.kanva.pptd)

## 2. Shared synthetic labour account

| Component | Hours | Basis / state | Value classification |
|---|---:|---|---|
| UK direct labour | 2 h | actual / living | productive |
| Stored labour transferred | 3 h | actual / stored transferred | productive |
| Offshore direct labour | 4 h | actual / living | productive |
| Reproductive labour | 5 h | actual / living | reproductive extended |

The first three components form the synthetic global-production genealogy: **9 actual hours**. All four form the extended account: **14 actual hours**. The two totals serve different boundaries and are not combined into a third basis.

## 3. Same labour, different money values

Two uniform coefficients and one component-specific rule act on the same 14-hour extended account.

| Rule | Calculation | Derived synthetic money |
|---|---|---:|
| Uniform A | 14 h × £8/h | £112 |
| Uniform B | 14 h × £14/h | £196 |
| Differentiated C | 2×£18 + 3×£10 + 4×£6 + 5×£0 | £90 |

The zero reproductive coefficient in rule C is an exclusion rule within that scenario. It does not deny that the five reproductive hours occurred.

![Same labour, different money values](../assets/diagrams/uk-food-2019-correspondence/01-same-labour-different-money.svg)

## 4. What counts as the economy?

A uniform synthetic coefficient of £12/h is held constant while the boundary expands.

| Boundary | Actual hours | Derived synthetic money |
|---|---:|---:|
| UK direct | 2 h | £24 |
| + stored labour | 5 h | £60 |
| + offshore labour | 9 h | £108 |
| + reproductive labour | 14 h | £168 |

Each boundary is cumulative and contains each component once. The reproductive total belongs to the extended account; it is not automatically a strict commodity-value total.

![What counts as the economy?](../assets/diagrams/uk-food-2019-correspondence/02-accounting-boundaries.svg)

## 5. Actual history and current reproduction

The actual global-production genealogy remains **9 hours**. Two synthetic reproduction techniques require **6 hours** and **4 hours** respectively. Applying the same £12/h correspondence produces £108, £72, and £48, but the three quantities do not share one historical basis and are never added.

![Actual history and current reproduction](../assets/diagrams/uk-food-2019-correspondence/03-actual-and-reproduction.svg)

## 6. Market-price bridge

The synthetic purchasers' price is £160:

```text
£112 basic price + £16 transport + £24 retail margin + £8 taxes = £160
```

The actual global-production genealogy independently produces a synthetic monetary labour equivalent:

```text
9 actual hours × £12/h = £108
```

Because both are synthetic monetary quantities for the same reference basket, the scenario can calculate a £52 correspondence gap. That gap is an explanatory indicator: it makes the discrepancy between monetary price and the labour-derived monetary equivalent visible. With an explicit labour boundary, monetary correspondence, and evidenced transfer mechanism, it can support estimates of labour transfer, exploitation, and unequal exchange. This is central to analysing the discrepancy between what people contribute and what they receive. The gap alone is not the quantity transferred or a self-sufficient identification of the mechanism.

![Market-price bridge](../assets/diagrams/uk-food-2019-correspondence/04-market-price-bridge.svg)

## 7. Claims expansion with production fixed

| Position | Labour | Production equivalent | Debt claim | Asset valuation |
|---|---:|---:|---:|---:|
| T0 | 9 h | £108 | £60 | £200 |
| T1 | 9 h | £108 | £85 | £260 |
| Change | 0 h | £0 | +£25 | +£60 |

Debt and asset valuation are separate claim objects and are not added to production. Their administration and enforcement may involve labour, but that labour requires independent labour events.

![Claims expansion with production fixed](../assets/diagrams/uk-food-2019-correspondence/05-claims-without-production.svg)

## 8. Validation

Run from the repository root:

```bash
python3 packages/scenarios/uk-food-2019/validate_correspondence.py
```

The validator uses decimal arithmetic and checks:

- unique component and rule identifiers;
- complete labour classifications and synthetic provenance;
- all uniform, component-specific, and boundary calculations;
- cumulative boundaries without duplicated components;
- immutable actual hours across reproduction and claims scenarios;
- the purchasers'-price decomposition and £52 correspondence gap;
- fixed production across the two claims snapshots;
- all displayed results against `expected_results`.

It exports 19 display rows to `correspondence-results.csv`.

## 9. Interactive prototype

The first interactive prototype is implemented under [`packages/web`](../../packages/web/README.md). It exposes nested labour-boundary controls, preset and adjustable correspondence coefficients, component-level classifications and provenance, exact live formulas, and JSON account export. Separate views compare actual and reproduction labour, calculate the compatible monetary price gap under the active account, and inspect claims without changing production.

All outputs derive from the validated synthetic scenario. Monetary and labour units remain separate, actual hours remain immutable, and no historical time axis has been added. The production build and browser interaction checks pass at 375, 768, 1024, and 1440 pixels, with no console errors, failed responses, or horizontal overflow.

The prototype currently demonstrates correspondence mechanics rather than implementing every theoretical lens in ADR 0003. The next interface iteration should connect these controls to ledger-event queries and source manifests, add explicitly named interpretation lenses and scenario branches, and introduce playback only when adjacent-year evidence or an actual simulation drives it.
