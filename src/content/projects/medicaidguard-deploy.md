---
title: "The API responds. Can it score a request?"
accent: "Can it score a request?"
projectName: "MedicaidGuard Deploy"
kind: "simulated"
status: "completed"
category: "Claims operations"
tags: ["readiness"]
technologies: ["FastAPI"]
repository: "https://github.com/alazkiyai09/medicaidguard-deploy"
evidenceBasis: "Simulated claims operations · Code walkthrough"
decisionOwner: "Operations lead"
summary: "I’d hold a batch until the expected model is loaded and one approved synthetic request succeeds. A running web process alone tells the operator too little."
linkLabel: "Check batch readiness"
figures:
  - filename: "batch-readiness.svg"
    caption: "Proposed readiness check before sending the batch."
---

## What I deployed

I packaged the FastAPI service with Docker and deployed it to Google Cloud Run using GitHub Actions. I added single and batch scoring, model health, version information and inference metrics. The walkthrough below uses the source code and a hypothetical batch.

## Two paths through the code

The [health route](https://github.com/alazkiyai09/medicaidguard-deploy/blob/main/app/routers/health.py) can report `status="degraded"` and `model_loaded=false`. The [predictor dependency](https://github.com/alazkiyai09/medicaidguard-deploy/blob/main/app/dependencies.py) raises HTTP 503 when there is no predictor. Hold the queue and inspect the configured artifact and startup logs.

With a model loaded, check the version, source and feature count. Hold on a mismatch. Otherwise run the single synthetic request first. This walkthrough covers the FastAPI service. The [separate model project](/projects/medicaid-guard/) has its own evaluation.

## When to automate

FastAPI exposes readiness separately from scoring, so a low-volume team can start with a checklist. I’d pilot an automated preflight check on synthetic batches only. Compare stalled batches per 100 attempts and minutes to recover against manual checks. The operations lead should keep manual review if the check can pass with the wrong artifact.
