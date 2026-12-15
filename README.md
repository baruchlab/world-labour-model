# World Labour-Time Reproduction and Claims Model

An empirically anchored, dynamic counter-model of the world economy built around **actual living labour, previous/stored labour, material and planetary conditions, human needs, and financial claims**.

The project's long-term aim is a real-time visual instrument for investigating how economic activity reproduces itself through labour—and how money, debt, property, and asset valuations reorganise claims over labour and its products. It provides a direct contrast to prevailing economic orthodoxy.

## Project status

**Foundations stage. The first interactive correspondence prototype is available; there is no executable economic simulation yet.**

The repository contains normative modelling documents, the first labour-ledger implementation, and a synthetic correspondence interface under `packages/web`. The first empirical case is the UK food-reproduction and claims account for 2019. Observed and inferred historical values will remain distinguishable; synthetic closures will be used only for declared gaps and hypothetical branches. The model represents economic reproduction; it does not observe the world economy live.

## Project purpose

The opening diagram places the monetary account beside the lived activity that makes economic life possible. Its organising figure is a socially reproduced human life-day: work, care, rest, consumption, natural conditions, and other people's labour. **The project connects monetary claims to the labour, reproduction, and natural conditions on which economic life depends.**

[![Seeing the whole economy: the monetary account and the lived reproduction account](docs/assets/diagrams/project-purpose-life-day.svg)](docs/assets/diagrams/project-purpose-life-day.svg)

[Editable purpose-diagram source](docs/diagrams/project-purpose/project-purpose.kanva.pptd)

## Central commitments

- **Labour before monetary aggregation.** Wages, prices, profits, and asset values are not treated as substitutes for labour hours.
- **Actual history is conserved.** Current reproduction-time assessments never rewrite actual labour genealogies.
- **Living and stored labour remain distinguishable.** Stored labour is tracked through production, transfer, final consumption, scrapping, and remaining capital vintages.
- **Natural conditions enter the labour account.** The model records labour mixed with them, enabling and maintenance labour, labour saved, and future labour required by depletion or restoration.
- **Claims are not production.** Legal and financial claims establish enforceable rights over labour, output, assets, and future surplus; they do not themselves constitute embodied labour. Their administration and enforcement require legal, bureaucratic, policing, security, and military labour, together with the material and institutional means that sustain that enforcement. This labour belongs in the account.
- **National final demand can require a global genealogy.** Offshore direct, stored, and reproductive labour remain visible across territorial boundaries.
- **Structural advantage requires mechanisms and incidence.** Historical and institutional claims identify beneficiaries, cost-bearing groups, evidence, and unresolved causal links rather than manufacturing a generic colonialism score.
- **Every visual number is inspectable.** Aggregates must resolve to ledger events, named derivations, assumptions, or explicit data gaps.
- **Assumptions are reproducible.** Historical inference, synthetic closures, and hypothetical branches use versioned assumptions, deterministic event ordering, snapshots, and replay.

## Foundational documents

1. [Labour-Time Glossary and Event Taxonomy](docs/glossary.md)  
   Defines labour-time categories, the event grammar, aggregation rules, and fourteen accounting invariants.

2. [ADR 0001: Actual Labour Hours and Current Reproduction Time](docs/decisions/0001-actual-hours-and-reproduction-time.md)  
   Records the dual-ledger decision, implementation constraints, alternatives considered, and ten validation scenarios.

3. [Project Charter and Prototype Success Criterion](docs/charter.md)  
   Defines the explanatory mission, binding commitments, prototype deliverables, acceptance tests, and reader-facing standard.

4. [UK Food Reproduction and Claims, 2019](docs/scenarios/uk-food-2019.md)  
   Specifies the first narrow empirical case, its accounting boundary, source contract, labour genealogy, natural-condition treatment, claims overlay, and planned outputs.

5. [Conventional Accounting Comparison and Discrepancy Explanation](docs/conventional-comparison.md)  
   Distinguishes commensurable reconciliation from non-commensurable contrast and defines how differences from conventional accounts must be explained.

6. [ADR 0002: Transnational Reproduction, Labour–Nature Metabolism, and Structural Advantage](docs/decisions/0002-transnational-reproduction-and-structural-advantage.md)  
   Extends the case beyond territorial production and defines mechanism-specific, evidence-bearing assessments of inherited institutional advantage.

7. [ADR 0003: Price–Labour Correspondence and Media Comparison](docs/decisions/0003-price-labour-correspondence-and-media-comparison.md)  
   Defines observed prices, production-price models, monetary labour equivalents, correspondence deviations, and claims as separate objects with named theoretical lenses.

These documents are contracts for subsequent implementation. Changes to their meaning should be reviewed explicitly rather than made incidentally while building visual components.

## Schema diagrams

The diagrams are explanatory maps, not additional sources of accounting authority. Where a simplification is necessary, the glossary and decision record remain normative.

### 1. Labour ledger and event schema

Shows the common event envelope, typed labour quantities, event families, validation pipeline, and cross-event invariants.

[![Labour ledger and event schema](docs/assets/diagrams/labour-ledger-event-schema.svg)](docs/assets/diagrams/labour-ledger-event-schema.svg)

### 2. Reproduction circuit and claims overlay

Separates the circulation of living and stored labour from natural-condition relations, analytical ledgers, legal and financial claims, and the future SRT assessment layer.

[![Reproduction circuit and claims overlay](docs/assets/diagrams/reproduction-circuit-claims-overlay.svg)](docs/assets/diagrams/reproduction-circuit-claims-overlay.svg)

The [editable two-page diagram source](docs/diagrams/world-labour-schemata/world-labour-schemata.kanva.pptd) is included for subsequent revision.

### 3. UK 2019 eight-slide comparative narrative

Develops the comparison through global scope, labour genealogy, capital and historical time, transnational social reproduction, labour–nature metabolism, financial claims, and inherited structural position.

[![UK 2019 eight-slide comparative narrative](docs/assets/diagrams/uk-food-2019-narrative/01-headline-and-question.svg)](docs/assets/diagrams/uk-food-2019-narrative/01-headline-and-question.svg)

[Narrative notes and all eight slides](docs/scenarios/uk-food-2019-narrative.md) · [Editable eight-slide deck](docs/diagrams/uk-food-2019-narrative/uk-food-2019-narrative.kanva.pptd)

### 4. Compact UK 2019 comparison overview

Places the proposed food-chain labour genealogy and claims overlay beside real BBC-reported forecast and ONS whole-economy comparators. All case-study labour values remain pending source ingestion.

[![UK 2019 conventional account and labour-time counter-model](docs/assets/diagrams/uk-food-2019-speculative-overview.svg)](docs/assets/diagrams/uk-food-2019-speculative-overview.svg)

[Reading notes and sources](docs/scenarios/uk-food-2019-overview.md) · [Editable one-slide source](docs/diagrams/uk-food-2019-overview/uk-food-2019-overview.kanva.pptd)

### 5. Speculative money–labour correspondence series

Five synthetic experiments hold labour history fixed while changing monetary correspondence, expand the labour boundary, compare actual and reproduction time, construct a market-price bridge, and expand claims without new production. All quantities are synthetic and reconcile to machine-readable scenario inputs.

[![Speculative money–labour correspondence series](docs/assets/diagrams/uk-food-2019-correspondence/01-same-labour-different-money.svg)](docs/assets/diagrams/uk-food-2019-correspondence/01-same-labour-different-money.svg)

[Reading notes, parameters, and all five plates](docs/scenarios/uk-food-2019-correspondence.md) · [Editable five-page deck](docs/diagrams/uk-food-2019-correspondence/uk-food-2019-correspondence.kanva.pptd)

## Interactive correspondence prototype

The [prototype source and deployment instructions](packages/web/README.md) implement labour-boundary and correspondence controls, component-level provenance inspection, exact live formulas, account export, actual/reproduction comparison, a price bridge, and a separate claims overlay. All displayed values derive from the validated synthetic scenario; no empirical dataset or historical time axis has been added.

**Public access:** the included GitHub Actions workflow deploys the complete interactive application to GitHub Pages. After enabling **Settings → Pages → GitHub Actions**, the published address is **https://baruchlab.github.io/world-labour-model/**. Visitors only need a browser.

For local development:

```bash
cd packages/web
npm install
npm run dev
```

## Ledger implementation

The TypeScript source under `packages/ledger` currently provides:

- runtime-validated labour quantities and core economic events;
- exact decimal-string hour arithmetic;
- basis-safe addition that rejects mixed labour meanings;
- event-log ordering and cross-reference checks;
- allocation-conservation and double-counting checks;
- output-genealogy reconciliation;
- stored-labour stock projection for opening stocks, production, transfer, consumption, and scrapping;
- claim and natural-condition neutrality checks;
- actual-labour summaries for future visual queries.

The ledger implementation does **not** yet provide a mutable append-only store, simulation engine, or capital-transfer algorithms. Corrections have an event schema, but reversal and supersession semantics remain to be implemented. The visual prototype reads the synthetic scenario directly; it is not yet connected to ledger-event queries.

```bash
npm install
npm run typecheck
npm test
npm run build
```

## Intended experience

The first interactive prototype should let a user:

1. select and run a synthetic scenario;
2. pause, rewind, and change simulation speed;
3. observe living and stored labour circulating through a small world;
4. overlay debt, obligations, and financial revaluations;
5. compare productive-credit and asset-credit interventions;
6. select an output or asset and inspect its labour genealogy;
7. ask why an outcome occurred and inspect the relevant events and assumptions.

The economic engine advances in discrete accounting ticks. Visual interpolation must not create economic events independently.

## Development approach

Development is **scenario-driven and ledger-first**:

1. State the explanatory question.
2. Specify the initial world and intervention.
3. Write accounting tests before visual behaviour.
4. Implement the required ledger and engine events.
5. Derive visual state from ledger queries.
6. Verify that captions, visuals, and formal accounts agree.
7. Record the scenario, limitations, and reproducible evidence.

A chart must never become an independent source of economic truth.

## Planned architecture

```text
packages/
├── ledger/       Labour quantities, events, vintages, and invariants
├── engine/       Deterministic ticks, snapshots, replay, and branching
├── scenarios/    Versioned synthetic worlds and empirical historical cases
└── web/          Labour metabolism, claims overlay, and drill-down views
```

The first implementation uses TypeScript across the ledger and test suite. The same language is planned for the deterministic engine and visual application, subject to later architecture decisions.

## Roadmap

- **M0 — Foundations**
  - [x] Labour-time glossary and event taxonomy
  - [x] Actual-hours/reproduction-time decision record
  - [x] Project charter and prototype success criterion
  - [x] UK 2019 empirical scenario contract
  - [x] Conventional-accounting comparison framework
  - [x] Transnational reproduction, labour–nature metabolism, and structural-advantage decision record
  - [x] Price–labour correspondence and media-comparison decision record
- **M1 — Labour ledger**
  - [x] Minimal labour-quantity and core-event schema
  - [ ] Append-only event store and correction semantics
  - [ ] Stored-labour vintage transfer algorithms
  - [x] Initial conservation, genealogy, and analytical-separation tests
- **M2 — Simulation engine**
  - [ ] Deterministic ticks, snapshots, replay, and scenario branches
- **M3 — Visual vertical slice**
  - [x] Static synthetic price–labour correspondence series
  - [x] Interactive correspondence and boundary controls
  - [ ] Labour metabolism
  - [x] Synthetic financial-claims overlay
  - [x] Synthetic component-level labour-genealogy and provenance inspection
  - [ ] Event-level genealogy queries connected to the persistent ledger
- **M4 — Empirical historical accounting and conventional comparison**
  - [ ] UK 2019 source manifests, frozen extracts, and event importers
  - [ ] UK 2019 static labour, natural-condition, and claims outputs
  - [ ] Conventional-accounting reconciliation and discrepancy report
  - [ ] Direct labour versus total consumed labour
  - [ ] Natural depletion and future labour requirements
  - [ ] Offshore direct and reproductive labour genealogy
  - [ ] Structural-position register and mechanism-specific advantage assessments
- **M5 — Explicit hypothetical interventions**
  - [ ] Productive credit versus asset credit applied to a common baseline
  - [ ] Alternative reproduction techniques and avoided-labour baselines
- **M6 — Explanatory prototype**
  - [ ] Guided scenario, accessible controls, scenario export, and verification

## Contributing

Open an issue before changing a foundational modelling category or event invariant. For scenario and implementation work, include:

- the user insight or explanatory question;
- assumptions and accounting consequences;
- tests or other verification evidence;
- documentation updates;
- known limitations and unresolved theoretical choices.

Observed, estimated, synthetic, and derived values must remain distinguishable in code, scenarios, and visual outputs.

## Licence

Copyright 2026 World Labour Model contributors.

Original project documentation and code are licensed under the **Peer Production License (PPL)** unless otherwise stated. See [LICENSE](LICENSE) for the authoritative terms.

In brief, the PPL's commercial-use exception applies to worker-owned businesses or collectives where all financial gain, surplus, profits, and benefits are distributed among worker-owners. The licence also contains attribution, distribution, adaptation, and other conditions; this summary is not a substitute for the full text.

Third-party dependencies and separately identified materials retain their respective licences.