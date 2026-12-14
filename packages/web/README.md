# Labour–Price Correspondence Instrument

Interactive prototype for the World Labour Model's synthetic UK 2019 food-basket scenario.

## Run

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; serve `dist/` with any static HTTP server.

## Instrument views

- **Correspondence:** select a nested labour boundary, choose a uniform or component-specific monetary coefficient, inspect component provenance, and export the current account.
- **Actual / reproduction:** compare actual global-production hours with reproduction techniques R1 and R2 without adding different labour bases or rewriting actual hours.
- **Price bridge:** reconcile compatible monetary quantities and inspect the correspondence gap under the active labour boundary and coefficient.
- **Claims overlay:** compare debt and asset valuations across two synthetic positions while actual labour and production remain fixed.

All inputs and outputs are synthetic. No empirical dataset is imported and no historical time axis is presented. The canonical scenario is `src/data/correspondence-scenarios.json`, copied from `packages/scenarios/uk-food-2019/correspondence-scenarios.json` in the World Labour Model repository.

Calculations use decimal arithmetic. The interface includes keyboard-operable controls, responsive layouts, reduced-motion support, and installable PWA metadata. Browser state is not persisted or synced.
