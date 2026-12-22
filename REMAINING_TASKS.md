# Remaining verification tasks

[ProcureFlow](src/data/checks/procureflow-retest.json) matched 5 of 5 expected decisions. [ReleaseGuard](src/data/checks/releaseguard-retest.json) matched 6 of 6. These checks used local synthetic data. The original results remain available alongside each retest.

## FraudShield

- [ ] Install the isolated Python runtime and cache the embedding model. Record the model revision and whether a reranker was available.
- [ ] Ingest the five-row public sample separately from the 58 synthetic records. Verify both collection sizes before querying.
- [ ] Run all 12 synthetic questions. Keep the answer key outside the retrieval collection. Record the number of sources returned, ID recall, complete evidence coverage and latency.
- [ ] Review each answer against the retrieved passages and source records. Count correct answers and unsupported claims separately. Distinguish excerpts from generated answers.
- [ ] Add a reviewed summary to the case study only after the run is complete. Keep raw answers, logs and model files out of the site.

## Application checks

- [ ] Run the ProcureFlow PostgreSQL suite and restore drill on a machine with Docker. The local run skipped 22 database checks.
- [ ] Run both applications' Playwright suites with loopback access. Check the clarification messages, independent approval and the delivery-date report in the browser.
- [ ] Run the ReleaseGuard container and loopback submission checks. Compare the resulting decisions with the six saved cases.

## Portfolio checks

- [ ] Run the HTTP preview and full Chromium checks on a machine that can start local servers. Verify keyboard navigation, mobile layouts, image links and the résumé download.
- [ ] Check the published case-study links and both original and revised JSON records after deployment.
