# Labour–Price Correspondence Instrument

Interactive prototype for the World Labour Model's synthetic UK 2019 food-basket scenario.

## Host on GitHub Pages

The prototype is a static browser application: GitHub Pages can host the complete interactive visualisation. Visitors open the published URL; they do not install Node.js or build anything locally. Scenario data and calculations are bundled with the application, and no backend is required.

The repository includes `.github/workflows/deploy-web.yml`, which checks and builds the application and deploys `packages/web/dist` to GitHub Pages.

One-time repository setup:

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push a change under `packages/web/` to `master`, or open **Actions → Deploy web prototype to GitHub Pages → Run workflow**.
4. Open **https://baruchlab.github.io/world-labour-model/** after the deployment finishes.

Later pushes to `master` that change the web application redeploy it automatically. Relative asset, manifest, icon, and service-worker paths support the `/world-labour-model/` project-page URL. Saving a repository or preview elsewhere does not enable Pages; the repository setting and successful deployment are required.

## Run locally for development

```bash
cd packages/web
npm install
npm run dev
```

Create a production build with `npm run build`; serve `dist/` with any static HTTP server. Local installation is needed only for development or a separate local preview.

## Instrument views

- **Correspondence:** select a nested labour boundary, choose a uniform or component-specific monetary coefficient, inspect component provenance, and export the current account.
- **Actual / reproduction:** compare actual global-production hours with reproduction techniques R1 and R2 without adding different labour bases or rewriting actual hours.
- **Price bridge:** reconcile compatible monetary quantities and inspect the correspondence gap under the active labour boundary and coefficient.
- **Claims overlay:** compare debt and asset valuations across two synthetic positions while actual labour and production remain fixed.

All inputs and outputs are synthetic. No empirical dataset is imported and no historical time axis is presented. The canonical scenario is `src/data/correspondence-scenarios.json`, copied from `packages/scenarios/uk-food-2019/correspondence-scenarios.json` in the World Labour Model repository.

Calculations use decimal arithmetic. The interface includes keyboard-operable controls, responsive layouts, reduced-motion support, and installable PWA metadata. Browser state is not persisted or synced.
