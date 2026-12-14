# Project Charter and Prototype Success Criterion

**Status:** Accepted for prototype development  
**Version:** 0.3  
**Date:** 2026-12-12  
**First empirical case:** [`scenarios/uk-food-2019.md`](scenarios/uk-food-2019.md)  
**Comparison contract:** [`conventional-comparison.md`](conventional-comparison.md)

## 1. Mission

The World Labour-Time Reproduction and Claims Model is an empirically anchored, inspectable counter-model of economic reproduction. Its purpose is to help people investigate economic activity through living labour, stored labour, natural conditions, and legal or financial claims rather than treating monetary expenditure, asset inflation, or debt-financed expansion as sufficient evidence of productive development.

The project will produce explanatory accounts and dynamic visualisations whose visible quantities can be traced to events, explicit derivations, assumptions, source observations, or declared data gaps.

The model is not a claim that conventional accounts measure nothing useful. It reconstructs selected economic objects on a different basis and must explain where and why the accounts differ.

## 2. Explanatory problem

Conventional monetary accounts and the proposed labour-time account answer different questions. Monetary output, gross value added, household expenditure, capital consumption, productivity statistics, debt stocks, and asset revaluations cannot simply be relabelled as labour time.

The project addresses that difference by asking:

1. Where was living labour actually expended?
2. Which existing activities and produced inputs enabled current production?
3. How much previous labour remained stored, was transferred, was finally consumed, or was scrapped?
4. How did labour interact with economically relevant natural conditions?
5. Which legal and financial claims reorganised income, output, assets, or prospective labour without themselves constituting production?
6. How would current labour requirements differ under a stated reproduction configuration?
7. Which differences from conventional accounts arise from boundaries, valuation, classification, stock-flow treatment, missing data, or theoretical interpretation?
8. Which offshore direct, stored, and reproductive labour relations sustain a national final-demand object?
9. Through which historical and institutional mechanisms are favourable costs, command, liquidity, income, autonomy, or risk positions reproduced for particular groups?

## 3. First prototype

The first empirical prototype will examine:

> **UK, 2019: agriculture → food manufacturing → household food consumption, extended through its global production and reproductive genealogy, with separate financial-claims and structural-position overlays.**

It will be a frozen historical accounting scenario, not a live monitor or forecast. Its initial outputs will be static tables, source manifests, machine-readable exports, and explanatory diagrams. Dynamic playback will follow only after those outputs pass accounting and provenance checks.

The prototype will support comparison with specified conventional national-accounting, input–output, productivity, and financial-accounting objects. It will not compare its results with an unnamed or homogeneous “mainstream economics”.

## 4. Questions the first prototype must answer

Within its declared boundary, a reader should be able to ask:

- How many actual hours are directly observed or estimated in each included industry?
- How are enabling, maintenance, administration, and circulation activities allocated without counting source hours twice?
- Which parts of the output genealogy are observed, estimated, synthetic, derived, or unresolved?
- How do imported inputs and unknown opening capital vintages limit the genealogy?
- How does stored-labour transfer differ from monetary depreciation?
- How does final household consumption differ from productive transfer and scrapping?
- Which natural-condition effects are recorded as actual labour, required labour, avoided labour, or declared gaps?
- Which claim quantities are monetary stocks, monetary flows, actual administrative labour, or prospective claimed-labour assessments?
- Which conventional quantities can be reconciled arithmetically with model quantities, and which can only be contrasted because their units and meanings differ?
- Which conclusions survive alternative disclosed allocation and capital-transfer assumptions?
- Which offshore direct, stored, and reproductive labour relations remain observed, estimated, or unresolved?
- Which institutions and rules connect inherited positions to present distributions of labour, income, liquidity, risk, and ecological cost?
- Which beneficiary and cost-bearing groups can be distinguished within the UK and offshore, rather than treating national populations as homogeneous?

## 5. Binding commitments

1. **Actual hours remain historically immutable.** Reproduction assessments and later data revisions do not silently alter prior actual events.
2. **No untyped hours.** Every labour quantity declares its basis, state, activity role, value status, provenance, and accounting boundary.
3. **Conservation before visualisation.** Allocations, output genealogies, and stored-labour removals must satisfy the ledger invariants.
4. **No monetary shortcut to embodiment.** Prices, wages, depreciation, interest, and asset values do not directly determine actual labour hours.
5. **Natural conditions are not assigned invented histories.** Their labour-time significance is recorded through actual labour, associated produced infrastructure, and separate analytical assessments.
6. **Claims remain distinguishable from production.** Administrative labour and prospective labour command are recorded separately from claim instruments and revaluations.
7. **Unknown remains visible.** Missing imported genealogies, opening vintages, unpaid activity, or source coverage cannot be silently replaced with zero.
8. **Inference and hypothetical branches are reproducible.** Versioned assumptions, deterministic ordering, frozen inputs, and declared transformations support exact replay.
9. **Conventional accounts are represented fairly.** Comparisons identify the conventional object, its purpose, its source definition, and its accounting boundary before criticising it.
10. **Visuals derive from queries.** A chart or animation never becomes an independent source of economic truth.
11. **National final demand may require a global genealogy.** Offshore direct, stored, and reproductive labour cannot be erased by a territorial production boundary.
12. **Structural advantage requires traceable mechanisms.** Institutional and historical claims must identify beneficiaries, reference groups, distribution incidence, evidence, and unresolved links; no unexplained residual becomes colonial or imperial advantage by declaration.

The normative category definitions remain in [`glossary.md`](glossary.md). Actual/reproduction separation remains governed by [ADR 0001](decisions/0001-actual-hours-and-reproduction-time.md). Transnational reproduction, labour–nature metabolism, and structural advantage are governed by [ADR 0002](decisions/0002-transnational-reproduction-and-structural-advantage.md).

### 5.1 Empirical, analytical, and counterfactual statements

The model's empirical referent is real material and reproductive activity. This does not mean every numerical input is directly observed. The following statement types remain distinct:

- **Empirical historical statements** concern what happened in a specified real period and place. They may use `observed`, `estimated`, or `derived` provenance. An inferred historical quantity is not counterfactual merely because data are incomplete; its inference method and uncertainty must be disclosed.
- **Analytical and prospective statements** concern reproduction time, required labour, avoided labour, claimed labour, or other explicitly defined assessments. They answer questions beyond recorded expenditure and must retain their separate bases.
- **Synthetic closures** fill an unresolved boundary for an illustrative or sensitivity branch. They are not promoted to observations merely because they help balance an account.
- **Counterfactual statements** concern a deliberately hypothetical condition contrasted with a recorded or declared baseline. The term does not mean empirically inferred, interpretatively heterodox, or theoretically contested.

A conventional account is not counterfactual merely because this project rejects its interpretation. The critique that conventional categories obscure material production or reproductive labour must be demonstrated through specified comparisons. A particular conventional model may itself contain counterfactual assumptions, but that must be established from its actual assumptions rather than its political label.

## 6. Scope exclusions for the first prototype

The first case does not attempt to:

- estimate the labour content of the whole UK or world economy;
- infer heterogeneous-labour reductions from wage differentials;
- equate Marxian value with observed market price;
- provide a complete theory of profit, rent, interest, crisis, or business cycles;
- close unknown foreign and historical labour genealogies with invented precision;
- measure unpaid household care as zero merely because it lies outside the initial commodity boundary;
- implement the future SRT proto-value assessment;
- make causal claims from a single annual cross-section;
- assign a uniform structural benefit to all UK citizens or businesses;
- compress colonial inheritance or structural advantage into an uninspectable scalar;
- infer labour or value transfer directly from price differentials or institutional labels;
- provide investment advice, empirical forecasts, or live economic monitoring.

Extensions may address these questions only through explicit new contracts and configurations.

## 7. Prototype deliverables

The first empirical vertical slice is complete when it provides:

1. a versioned scenario configuration and source manifest;
2. frozen source extracts with checksums and licence or reuse metadata;
3. import rules that generate validated ledger events;
4. an actual-labour genealogy for the declared household food-output bundle, including unresolved boundary quantities;
5. a stored-labour stock and flow table;
6. a separate natural-condition assessment table;
7. a separate financial-claims overlay;
8. a conventional-accounting reconciliation and contrast report;
9. provenance, assumption, and data-gap registers;
10. machine-readable results and a reader-facing static report;
11. automated tests demonstrating conservation, neutrality, reproducibility, and traceability;
12. a transnational reproduction map and a mechanism-specific structural-position register, including beneficiary/cost-bearing groups and unresolved causal links.

## 8. Prototype success criterion

> **A reader can reproduce the scenario with one command, select any displayed quantity, identify its provenance and supporting events, distinguish observations from estimates, synthetic closures, analytical assessments, and data gaps, and inspect an explanation of every reported difference from the conventional comparison object.**

### Acceptance tests

The criterion is met only if all of the following hold:

- Clean installation and scenario generation succeed from documented commands.
- Repeated generation from identical inputs produces identical event ordering and numerical outputs.
- Every displayed aggregate resolves to events, a named derivation, or a declared gap.
- Source releases, transformations, units, and rounding rules are inspectable.
- No source hour appears more than once within a genealogy.
- Stored labour cannot become negative or be removed through multiple categories.
- Actual, reproduction, required, avoided, and claimed hours cannot be silently added.
- Imported or opening-stock genealogies with unknown labour content remain open rather than being set to zero.
- Claim creation, servicing, default, extinguishment, and revaluation do not independently create labour or output.
- Reproduction-time recalculation leaves actual historical events unchanged.
- Alternative material assumptions produce separately identified scenario branches.
- Every conventional comparison states whether it is a commensurable reconciliation or a non-commensurable contrast.
- Unexplained residuals and data limitations remain visible rather than being forced into a theoretical interpretation.
- Offshore reproductive labour can be recorded without automatic commodity-value inclusion.
- Material transformations retain separate labour-time and biophysical units.
- Every structural-advantage assessment names mechanisms, subject and reference groups, distribution incidence, evidence, and gaps.
- Causal attribution to colonial inheritance or an institution requires a traceable chain and, where counterfactual, a named baseline.

## 9. Reader-facing standard

A successful output should allow a non-specialist reader to move through four levels:

1. **Claim:** what the scenario appears to show.
2. **Account:** which labour, natural-condition, and claim categories compose the result.
3. **Evidence:** which published sources, estimates, assumptions, and derivations support it.
4. **Contrast:** how the result relates to the specified conventional measure and why the measures differ.

A visually compelling result that fails these levels is not a successful prototype.

## 10. Future SRT revision

A later social reproduction theory revision may introduce a versioned value configuration and a project-defined proto-value assessment. It must not retroactively rewrite actual hours or silently change the commodity-value closure.

The first case therefore records boundary exclusions and unpaid reproductive activity as visible issues even where it does not yet quantify them. Proto-value remains undefined in unit and accounting behaviour and cannot be added automatically to labour hours or commodity value.

## 11. Governance

Changes to labour bases, value classifications, conservation rules, correction semantics, or the definition of a conventional comparison require explicit documentation and tests. Scenario-specific assumptions must not become hidden universal rules.

A discrepancy may reveal a defect in this model, a limitation in its data, a difference in accounting purpose, or a substantive theoretical disagreement. The charter does not predetermine which explanation must win.
