# Conventional Accounting Comparison and Discrepancy Explanation

**Status:** Normative for empirical comparisons  
**Version:** 0.2  
**Date:** 2026-12-11  
**Related documents:** [`charter.md`](charter.md), [`scenarios/uk-food-2019.md`](scenarios/uk-food-2019.md)

## 1. Purpose

The project will eventually contrast its analysis with conventional economic accounts and explain the discrepancy. That comparison is part of the modelling work, not a rhetorical appendix added after the results are known.

The conventional side must be identified precisely. National accounts, input–output analysis, productivity statistics, financial accounts, and particular textbook theories are related but not interchangeable. The project must not attribute one undifferentiated doctrine to “all economics books”.

A comparison should help a reader understand:

1. what the conventional measure is designed to represent;
2. what the labour-time measure is designed to represent;
3. which source observations and boundaries they share;
4. whether their relationship can be reconciled arithmetically;
5. which differences arise from valuation, classification, stock-flow treatment, missing data, or theoretical interpretation;
6. what remains uncertain or unexplained.

## 2. Two different operations

### 2.1 Commensurable reconciliation

A reconciliation is possible when both sides express the same underlying object in compatible units and scopes.

Example: comparing a published industry-hours total with the sum of scenario labour-expenditure events before any output allocation.

A numerical bridge may then take the form:

\[
Q_{model}-Q_{conventional}
=
D_{coverage}
+D_{classification}
+D_{timing}
+D_{revision}
+D_{transformation}
+D_{rounding}
+D_{unexplained}
\]

Each term must be calculated from an explicit rule. The unexplained residual cannot be relabelled as a theoretical effect merely to close the bridge.

### 2.2 Non-commensurable contrast

A contrast is required when measures differ in unit or meaning, such as:

- household food expenditure in currency versus attributed labour hours;
- monetary capital consumption versus stored labour transferred;
- asset revaluation versus current reproduction time;
- gross value added versus productive living labour.

These quantities can be displayed alongside one another and connected through shared events or assumptions. They cannot be subtracted, forced into equality, or divided without defining an additional conversion object.

Any conversion—such as a monetary expression of labour time—is a separate derived measure with its own population, period, unit, assumptions, and sensitivity.

## 3. Fair representation of the conventional account

Every comparison must cite an authoritative definition appropriate to the comparison object. Depending on the question, this may include:

- the relevant national-accounting manual or framework;
- the applicable European or UK accounting implementation;
- official input–output and productivity documentation;
- financial-account and balance-sheet definitions;
- a named textbook, edition, and passage for a theoretical claim.

The comparison must state the conventional measure's purpose before identifying its limits. A monetary production account is not made erroneous merely because it does not answer a labour-genealogy question.

Likewise, the labour-time account must disclose its own speculative closures and cannot claim superiority by hiding a larger data-gap register.

Neither “orthodox”, “neoclassical”, nor “neoliberal” automatically makes an account counterfactual. A conventional statistical account may record monetary transactions accurately within its definitions while still giving an inadequate explanation of material production or reproductive labour. A particular conventional theoretical model may also rely on explicitly hypothetical assumptions. These are different criticisms, and each must be established from the specified account or model rather than inferred from its label.

## 4. Comparison procedure

Each comparison follows the same sequence:

1. **Name the conventional object.** Record its definition, unit, reference period, population, valuation basis, and source release.
2. **Name the model object.** Record its labour basis, state, activity roles, value configuration, provenance, and boundary.
3. **Establish shared observations.** Identify source tables and transformations used by both accounts.
4. **Align or declare scope.** Reconcile geography, institutional units, products, industries, time coverage, imports, and household boundaries where possible.
5. **Choose the comparison type.** Declare reconciliation or contrast before presenting results.
6. **Deconstruct the difference.** Separate mechanical accounting differences from data limitations and theoretical interpretation.
7. **Run sensitivity cases.** Show whether alternative material assumptions change the explanation.
8. **State the result.** Include residuals, open boundaries, and any defect discovered in the model or its importer.

No comparison begins with a required conclusion that the conventional result must be misleading.

## 5. Discrepancy taxonomy

### 5.1 Boundary differences

Examples include:

- economic territory versus residence;
- an industry total versus one product bundle;
- household consumption versus total final consumption;
- domestic labour versus imported upstream labour;
- included paid work versus unpaid or informal work outside the declared boundary.

These differences are often reconcilable through coverage tables, but only where data permit.

### 5.2 Valuation and unit differences

Monetary measures depend on prices, valuation conventions, taxes, subsidies, margins, and exchange rates. Labour-time measures depend on recorded hours and attribution rules.

A price change need not imply a change in actual historical hours. A labour-hour change need not produce a proportional monetary-output change.

### 5.3 Aggregation and intermediate-flow differences

Gross output, intermediate consumption, value added, and a recursive labour genealogy organise production differently. Apparent double counting or omission must be analysed against the declared identity rather than inferred from the size of a total.

### 5.4 Temporal and stock-flow differences

Actual historical labour, current reproduction time, capital services, monetary depreciation, inventories, final consumption, and scrapping describe different temporal objects.

Current reproduction conditions can change while historical labour genealogies remain fixed. Monetary capital consumption does not determine actual stored-labour transfer.

### 5.5 Classification differences

Industry classifications, product classifications, institutional sectors, activity roles, and productive-labour configurations need not align one-to-one.

A classification bridge must preserve source identities. Reclassifying an hour does not create a new hour.

### 5.6 Financial-claim and revaluation differences

Debt creation, servicing, default, extinguishment, and asset revaluation can change obligations, distribution, net worth, and expenditure capacity without constituting current production.

Conventional accounts also distinguish several of these operations. The comparison must identify exactly where the frameworks differ rather than claiming that all conventional measures treat every financial flow as output.

### 5.7 Measurement, imputation, and revision differences

Differences may result from:

- survey coverage;
- published imputation;
- project-created estimates;
- classification mappings;
- annualisation;
- rounding;
- source revisions;
- synthetic opening stocks;
- unresolved foreign genealogies.

These are evidence issues before they are theoretical conclusions.

### 5.8 Theoretical interpretation

After mechanical and evidentiary differences are disclosed, genuine theoretical disagreements may remain concerning value, productive labour, reproduction, heterogeneous labour, natural conditions, or claims.

Such disagreement must be argued explicitly. It cannot be demonstrated merely by displaying two differently defined totals.

## 6. Initial comparison objects for `uk-food-2019`

| Comparison | Conventional definition required | Model definition required | Expected mode |
|---|---|---|---|
| Industry labour totals | Published employment or hours concept and industry coverage | Actual living labour events before bundle allocation | Reconciliation where coverage aligns |
| Industry output and value added | Output and GVA valuation and boundary | Actual labour attributed to the corresponding activity | Contrast with shared-source checks |
| Labour productivity | Published numerator, denominator, and industry scope | Direct labour and total attributed labour for the declared bundle | Partial reconciliation plus contrast |
| Household food expenditure | Consumption concept, valuation, product coverage, and residence basis | Actual labour genealogy and final consumption for the declared bundle | Contrast |
| Capital consumption | Monetary consumption-of-fixed-capital definition | Stored labour transferred under a vintage rule | Contrast |
| Capital stocks | Monetary asset valuation and asset classification | Actual remaining stored labour and separate reproduction assessment | Contrast |
| Debt and financial revaluation | Instrument, sector, consolidation, stock-flow, and valuation definitions | Claims events and optional prospective claimed-labour assessment | Reconciliation within the overlay; contrast with labour accounts |

The table defines comparison obligations, not predetermined findings.

## 7. Comparison record

Every published comparison must have a machine-readable record containing at least:

```text
comparison_id
scenario_id
configuration_version
source_release_ids
conventional_measure_id
conventional_definition_reference
model_measure_id
model_derivation_id
shared_scope
scope_differences
comparison_type
source_transformations
reconciliation_components
sensitivity_case_ids
unexplained_residual
data_gap_ids
interpretation
limitations
```

A `comparison_type` of `contrast` must not contain a fabricated arithmetic residual between incompatible units.

## 8. Reader-facing explanation template

Each comparison should be explainable in seven short parts:

1. **Conventional account:** “This measure represents … under … boundary.”
2. **Labour-time account:** “Our measure represents … under … configuration.”
3. **Shared evidence:** “Both use …, transformed by ….”
4. **Mechanical bridge:** “The following coverage, classification, timing, or identity differences reconcile the quantities …” or “No arithmetic bridge is valid because the units differ.”
5. **Substantive contrast:** “The remaining conceptual difference concerns ….”
6. **Sensitivity:** “These assumptions change the result ….”
7. **Limits:** “These gaps and residuals remain unresolved ….”

This structure should eventually appear directly in the visual drill-down, not only in documentation.

## 9. Anti-misrepresentation rules

A comparison must not:

- subtract currency from hours;
- call every monetary increase growth in real production;
- call every financial transaction conventional output;
- infer embodied labour from debt, interest, depreciation, or asset prices;
- treat output per hour and total labour genealogy per bundle as the same productivity measure;
- conceal imported or opening-stock gaps to obtain a closed total;
- convert an unexplained residual into surplus, exploitation, proto-value, or another theoretical category;
- selectively cite a textbook claim without its definition and context;
- suppress a result that exposes an error or weakness in this model.

## 10. Later explanatory development

Once the 2019 accounting case is stable, the comparison framework can support:

- adjacent-year decompositions of monetary change, labour change, and revaluation;
- productive-credit and asset-credit counterfactuals;
- direct-labour versus total-consumed-labour productivity comparisons;
- alternative Marxian productive-labour configurations;
- SRT and proto-value assessments under a future versioned configuration;
- region-to-region comparisons using explicit trade and labour boundaries.

The explanatory objective is not merely to show that totals differ. It is to make the mechanism and meaning of the difference inspectable.
