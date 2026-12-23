# Azka Al Azkiyai — Solutions & Implementation Engineer

An Astro portfolio about investigating integration failures, checking business decisions and reviewing evidence. The bank investigation is professional work. Procurement, release and analyst scenarios use illustrative inputs from independent projects.

[Read the investigation](src/content/projects/missing-transactions.md) · [Check the sample evidence](src/data/case-data.json)

## Local development

Use Node 20, matching the GitHub Actions workflows, and the checked-in npm lockfile.

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1
```

In another terminal run the browser checks with the local URL printed by Astro. Substitute the actual port when necessary.

```sh
node scripts/check-site.mjs http://127.0.0.1:4321/
```

The build runs the evidence check first. To run it on its own, use `node scripts/check-evidence.mjs` with Node only. The site check uses Puppeteer, a local Chromium installation and the built pages in `dist/`. It blocks external requests, checks links and accessibility basics and captures desktop, tablet and mobile screenshots under `.astro/screenshots/`. These checks run independently of deployment. Run `node scripts/check-site.mjs --static-only` after a build to check sharing metadata, the banking time measurements and dated comparison results without starting a browser.

For development use `npm run dev`. The activity tools remain available through `npm run update-activity` and `npm run generate-stats`.

## Editing a case

Use the Markdown collection in `src/content/projects/`. The status describes the write-up. Drafts are excluded. Assign the four featured stories unique positions 1 through 4 using `homeOrder`. Each case gives its evidence basis, decision owner and local figure captions. Label proposals and simulated decisions before the first recommendation.

Keep synthetic data in `src/data/case-data.json`, accessible descriptions in `src/data/figures.json` and diagrams in `public/images/cases/`. Update the table, description, chart and checks together when the inputs change. Only the reviewed public résumé belongs at `public/resume.pdf`.

The [CSV fixture](scripts/fixtures/sample_transactions.csv) is a copy of the [public synthetic sample](https://github.com/alazkiyai09/fraudshield-rag/blob/93bb4fac74291a33b13d80bb3d1365a7f3421a50/data/sample/sample_transactions.csv). The check compares the selected rows with the timeline and the prompt supplied to Codex. This was a separate answer review. No FraudShield inference or retrieval metrics were collected.

The original verification sections link to three reviewed JSON records. [ProcureFlow](src/data/evidence/procureflow.json) summarizes a local ERPNext recovery test. [ReleaseGuard](src/data/evidence/releaseguard.json) compares two local runs on a synthetic inventory API. [The answer review](src/data/evidence/fraudshield-rag.json) includes the prompt and limitations. The build checks the saved records for consistency. It does not rerun those projects. Keep raw run logs, database exports, personal application documents and generated PDFs out of version control.

The additional [quote checks](src/data/checks/procureflow.json) and [date comparisons](src/data/checks/releaseguard.json) are separate observations from local application runs. The [ProcureFlow retest](src/data/checks/procureflow-retest.json) and [ReleaseGuard retest](src/data/checks/releaseguard-retest.json) retain the original case IDs. The project pages link to both runs under `/checks/`. Keep their limitations and unexpected outcomes visible. Use `public/images/products/` for reviewed, metadata-free screen crops and `ProductCapture.astro` for the corresponding dimensions and alternative text. Keep the originals and private handoffs outside this repository.

The site uses TypeScript, Tailwind, Markdown and React for the archive diagram. Fraunces and IBM Plex Sans Latin subsets are distributed by [Fontsource](https://github.com/fontsource/font-files) under the [Fraunces license](public/fonts/fraunces-LICENSE.txt) and [IBM Plex Sans license](public/fonts/ibm-plex-sans-LICENSE.txt).

## Deployment

The existing [PR checks](.github/workflows/pr-checks.yml) run the build. The [Pages workflow](.github/workflows/deploy.yml) publishes the built site on pushes to main or manual dispatch. Keep generated output and review screenshots out of source changes.

[GitHub](https://github.com/alazkiyai09) · [LinkedIn](https://www.linkedin.com/in/azka-alazkiyai/) · [Email](mailto:azka.alazkiyai@outlook.com)
