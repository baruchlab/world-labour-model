# ADR 0002: Transnational Reproduction, Labour–Nature Metabolism, and Structural Advantage

**Status:** Accepted for prototype development; implementation pending  
**Date:** 2026-12-12  
**Related documents:** [`../glossary.md`](../glossary.md), [`../charter.md`](../charter.md), [`../scenarios/uk-food-2019.md`](../scenarios/uk-food-2019.md)  
**Supplements:** [`0001-actual-hours-and-reproduction-time.md`](0001-actual-hours-and-reproduction-time.md)

## 1. Decision

The model will treat a national final-demand object as potentially dependent on a **global production, social-reproduction, natural-condition, and institutional genealogy**. A territorial production boundary is no longer allowed to define the full explanatory boundary implicitly.

For the UK 2019 food case, the model will support:

1. offshore direct, enabling, maintenance, and stored labour;
2. offshore and transnational reproductive labour sustaining labour capacity;
3. linked labour and biophysical transformations rather than a one-way “nature as input” representation;
4. institutional and historical mechanisms through which persistent structural advantages may be reproduced;
5. disaggregated assessments of who benefits, who bears costs, and which evidence supports each claimed mechanism.

Structural advantage is an **analytical and distributive assessment**, not a new labour basis, a monetary value, or an all-purpose causal residual.

## 2. Why this is necessary

A UK household food bundle can embody labour performed outside UK economic territory. Its apparent cost and availability can also depend on reproductive work, property relations, financial conditions, trade rules, and ecological transformations outside that territory.

A purely domestic account can therefore make foreign labour and reproductive costs visible only at the point of import, or omit them entirely. Likewise, a monetary financial account can record claims without explaining how historically inherited institutional positions affect their terms and distribution.

The model must be capable of investigating the proposition that the UK economy, particular UK businesses, and particular groups of UK residents obtain persistent advantages from historically inherited and institutionally reproduced international relations. It must not assume that every UK citizen benefits equally, that every institution has one invariant effect, or that all international price and income differences are explained by colonial history.

## 3. Nested accounting boundaries

Every scenario may distinguish:

| Boundary | Question answered |
|---|---|
| Territorial production | Which labour and output occurred within a declared economic territory? |
| Final-demand production genealogy | Which global direct, allocated, and stored labour contributed to a declared final bundle? |
| Social-reproduction genealogy | Which paid and unpaid activities sustained the labour capacity implicated in that bundle? |
| Material–ecological genealogy | Which natural conditions, material transformations, waste flows, and future requirements were involved? |
| Institutional and claims genealogy | Which property relations, rules, financial claims, and organisational powers governed distribution and adjustment? |

The boundaries may be complete, partial, or open independently. An unresolved offshore reproductive genealogy does not make the associated labour zero. An unresolved institutional mechanism must not be presented as an empirically established advantage.

## 4. Offshore and transnational reproductive labour

Actual labour may be recorded wherever it occurs. Geography and social position do not create new labour bases.

The model distinguishes:

- **direct offshore production labour** in agriculture, manufacturing, logistics, and other processes;
- **allocated offshore labour** in enabling, maintenance, administration, circulation, and related activities;
- **offshore stored labour** transferred through produced inputs and capital vintages;
- **reproductive labour** in households and communities, including unpaid care, subsistence work, and daily or generational reproduction;
- **transnational reproductive arrangements**, including migration-separated care, remittance-supported households, and cross-border labour supply.

Reproductive hours remain `actual/living` when actually performed. Their commodity-value classification remains separately configured as `productive`, `unproductive`, `reproductive_extended`, or `undetermined`.

### 4.1 Subordination and visibility

“Implicit”, “subordinated”, and “offshore” are not synonyms.

- **Offshore** identifies location relative to the declared territorial boundary.
- **Implicit or hidden** describes visibility in a source or account, not whether labour occurred.
- **Subordinated** describes an evidenced social relation involving property, contract, wages, citizenship, migration, debt, coercion, organisational dependence, or another declared power relation.

Subordination must not be inferred solely from low wages, low import prices, gender, nationality, or location. Relevant relations and their evidence must be recorded explicitly.

## 5. Labour–nature metabolism

The model represents labour as a purposeful transformation of the material world, not merely as an input applied to an external natural stock.

A material transformation may link:

```text
natural material and processes
+ living labour and labouring bodies
+ stored labour in produced instruments and infrastructure
→ produced use-values
+ transformed natural conditions
+ waste and emissions
+ remaining or transferred stored labour
+ reproduced or exhausted labouring capacity
```

Labour and nature are both indispensable to material wealth and use-value. Under the initial strict Marxian value configuration, nature is not assigned an independent historical labour-time value. Assigning no labour hours to nature itself does not imply that nature has no material or economic significance.

Natural processes may transform material without expending labour. Labour may maintain current output while depleting future conditions. Biophysical quantities, actual labour hours, reproduction assessments, required labour, and avoided labour remain separate dimensions.

## 6. Structural position and institutional inheritance

### 6.1 Definitions

A **structural position** is a reproducible position within relations of production, reproduction, property, finance, trade, governance, and ecological use.

A **structural advantage assessment** evaluates whether a specified group can repeatedly obtain a favourable outcome relative to a specified reference group through identified mechanisms. Outcomes may include:

- command over foreign labour, output, or assets;
- favourable financing, liquidity, insurance, or adjustment conditions;
- profit, interest, rent, dividend, or other property-income receipts;
- greater policy autonomy or capacity to shift adjustment costs;
- lower apparent monetary reproduction costs through unpaid or under-rewarded work elsewhere;
- displacement of ecological depletion, waste, volatility, or other risks.

These outcomes have different units and meanings. They must not be summed into a generic advantage score without an explicit composite-indicator contract.

### 6.2 Mechanism classes

The model may investigate mechanisms including:

1. historically accumulated assets, infrastructure, territorial rights, and corporate positions;
2. monetary hierarchy, reserve-currency use, funding access, and financial-centre effects;
3. creditor–debtor relations, conditionality, restructuring, and the allocation of adjustment costs;
4. governance and voting arrangements in international financial institutions;
5. trade, investment, intellectual-property, contract, shipping, insurance, and dispute-settlement rules;
6. corporate value-chain governance, buyer power, sourcing standards, and payment terms;
7. migration, citizenship, labour-market segmentation, and remittance relations;
8. offshore financial, secrecy, tax, and corporate-registration arrangements;
9. ecological and reproductive cost displacement across territories and households.

The IMF, World Bank, and other institutions may therefore be modelled as institutional carriers of rules, resources, constraints, and governance relations. Naming an institution does not establish that it produced a particular UK benefit. Each mechanism and outcome requires its own evidence.

### 6.3 Historical provenance and colonial inheritance

Colonial inheritance is represented as a historical-provenance claim within a traceable chain:

```text
historical relation or appropriation
→ inherited asset, institution, legal form, capability, or position
→ current rule, claim, organisational practice, or financial relation
→ present price, cash flow, labour allocation, risk allocation, or policy capacity
→ distributive outcome for specified groups
```

A break or unresolved link in that chain remains visible. Institutions may reproduce, modify, redistribute, or counteract inherited positions; continuity cannot be presumed from institutional age or origin alone.

## 7. Evidence and causal discipline

A structural-advantage record must identify:

```text
subject_group
reference_group
mechanism_ids
institution_and_agent_ids
period
outcome_dimension
monetary_labour_biophysical_or_qualitative_measure
distribution_incidence
historical_provenance
source_and_assumption_ids
boundary_and_data_gaps
counterfactual_baseline_id, if causal attribution is attempted
```

The following remain distinct:

- an observed monetary flow or institutional rule;
- an estimated historical labour or distributive quantity;
- an analytical assessment of command, advantage, or incidence;
- a synthetic closure of missing history;
- a counterfactual claim about what would have happened without a mechanism.

A price differential cannot be converted automatically into labour transferred, value transferred, or colonial advantage. An unequal monetary exchange is not by itself proof of an equal magnitude of unequal labour exchange. Any such assessment requires a separate theory, coefficients, boundary, and sensitivity analysis.

## 8. Event and assessment extensions

The normative event taxonomy is extended with:

| Event | Purpose | Restriction |
|---|---|---|
| `material_transformation.recorded` | Links labour events, natural-condition changes, material flows, and produced outputs | Does not convert nature into labour or create additional hours |
| `structural_position.opened` | Introduces an evidenced inherited institutional or distributive position at the scenario boundary | Does not create labour, output, or a monetary claim |
| `institutional_rule.applied` | Records an operative rule, condition, governance relation, or organisational practice | Requires institution, scope, period, and source; does not prove an outcome |
| `analysis.structural_advantage_assessed` | Evaluates mechanism-specific distributive advantage and incidence | Analytical only; no automatic labour or value transfer |

These events are not yet implemented in the runtime ledger. When implemented, they must obey the existing neutrality, provenance, replay, and assessment-separation invariants.

## 9. UK 2019 application

The first case will not attempt a comprehensive measure of Britain's historical colonial advantage. It will establish a narrow, inspectable vertical slice:

1. define the UK household food bundle as the final-demand object;
2. distinguish domestic production from the global labour genealogy;
3. identify selected offshore direct and reproductive labour relations, with gaps where evidence is unavailable;
4. record linked material transformations and natural-condition effects;
5. select a small number of traceable institutional or financial mechanisms relevant to the chain;
6. identify beneficiary and cost-bearing groups rather than treating “the UK” as one undifferentiated agent;
7. publish mechanism records and unresolved causal links before making any aggregate advantage claim.

The initial structural-position output may be qualitative and relational. Quantification is not required where evidence supports only a documented rule, relationship, or gap.

## 10. Acceptance tests

The design is accepted only when:

- domestic and global genealogies can be distinguished without double counting;
- offshore reproductive hours can be recorded without automatic commodity-value inclusion;
- unknown offshore labour remains open rather than zero;
- material transformations preserve separate labour and biophysical units;
- no natural process is assigned invented historical labour;
- structural-position and institutional-rule events cannot create labour or output;
- every advantage assessment names subject and reference groups, mechanisms, outcomes, and evidence;
- beneficiary and cost-bearing groups can be disaggregated within the UK and offshore;
- causal claims require a named baseline and remain separate from observed history;
- no unexplained residual is labelled colonialism, imperialism, exploitation, or unequal exchange;
- alternative institutional and historical interpretations can be compared as versioned branches.
