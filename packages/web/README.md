# World Labour Model — Labour & Price

Interactive micro-example for the World Labour Model's synthetic UK 2019 food-basket scenario.

## Purpose

Orthodox economic accounts summarise growth, productivity, and wealth through money. The World Labour Model reconstructs the living labour, stored labour, social reproduction, material conditions, coercion, and financial claims behind those summaries.

Labour correspondences connect the two accounts. A labour boundary determines whose activity enters the account. A declared £/hour coefficient produces a monetary equivalent for comparison with prices, incomes, and claims. Their gaps support investigations of unequal exchange, surplus distribution, work intensification, and claims on future labour.

The UK 2019 food basket demonstrates this method at micro scale. Its detailed components, provenance, and formulas sit behind an expandable inspection panel so the project narrative and accounting experiment remain distinct.

## Host on GitHub Pages

The prototype is a static browser application hosted through GitHub Pages. Visitors open the published URL and run the complete visualisation in their browser. Scenario data and calculations are bundled with the application.

The repository includes `.github/workflows/deploy-web.yml`, which checks and builds the application and deploys `packages/web/dist` to GitHub Pages.

One-time repository setup:

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push a change under `packages/web/` to `master`, or open **Actions → Deploy web prototype to GitHub Pages → Run workflow**.
4. Open **https://baruchlab.github.io/world-labour-model/** after the deployment finishes.

Later pushes to `master` that change the web application redeploy it automatically. Relative asset, manifest, icon, and service-worker paths support the `/world-labour-model/` project-page URL. Publishing requires the repository Pages setting and a successful deployment.

## Run locally for development

```bash
cd packages/web
npm install
npm run dev
```

Create a production build with `npm run build`; serve `dist/` with any static HTTP server. Local installation supports development and separate local previews.

## Instrument views

- **Labour ↔ money:** select a nested labour boundary, choose a uniform or component-specific monetary coefficient, inspect component provenance, and export the current account.
- **Actual / current labour:** compare actual global-production hours with reproduction techniques R1 and R2 while preserving their distinct labour bases.
- **Price gap:** reconcile compatible monetary quantities and inspect the correspondence gap under the active labour boundary and coefficient.
- **Financial claims:** compare debt and asset valuations across two synthetic positions while actual labour and production remain fixed.

The scenario uses declared synthetic values and a single UK 2019 reference basket. T0 and T1 label synthetic balance-sheet positions. The canonical scenario is `src/data/correspondence-scenarios.json`, copied from `packages/scenarios/uk-food-2019/correspondence-scenarios.json` in the World Labour Model repository.

Calculations use decimal arithmetic. The interface includes keyboard-operable controls, responsive layouts, reduced-motion support, and installable PWA metadata. Browser state lasts for the current session; account export downloads the selected result as JSON.
