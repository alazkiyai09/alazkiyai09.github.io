---
title: "The API responds. Can it score a request?"
accent: "Can it score a request?"
projectName: "MedicaidGuard"
kind: "simulated"
status: "completed"
category: "Claims operations"
tags: ["readiness"]
technologies: ["FastAPI", "Docker", "Google Cloud Run", "GitHub Actions"]
repository: "https://github.com/alazkiyai09/medicaidguard-deploy"
evidenceBasis: "Independent deployment · Hypothetical claims workflow"
decisionOwner: "Operations lead"
summary: "I deployed a Dockerized FastAPI service to Google Cloud Run using GitHub Actions. It supports single and batch scoring and exposes model status, version and inference metrics."
linkLabel: "Check batch readiness"
figures:
  - filename: "batch-readiness.svg"
    caption: "Proposed readiness check before sending the batch."
---

## What I deployed

The service reports whether a model loaded at startup. In this hypothetical claims workflow, I’d hold the batch until the expected model is loaded and one approved synthetic request succeeds. The walkthrough follows the code and makes no assumption about current uptime.

## Two paths through the code

The [health route](https://github.com/alazkiyai09/medicaidguard-deploy/blob/main/app/routers/health.py) can report `status="degraded"` and `model_loaded=false`. The [predictor dependency](https://github.com/alazkiyai09/medicaidguard-deploy/blob/main/app/dependencies.py) raises HTTP 503 when there is no predictor. Hold the queue and inspect the configured artifact and startup logs.

With a model loaded, check the version, source and feature count. Hold on a mismatch. Otherwise run the single synthetic request first. This walkthrough covers the FastAPI service. The [separate model project](/projects/medicaid-guard/) has its own evaluation.

## When to automate

FastAPI exposes readiness separately from scoring, so a low-volume team can start with a checklist. I’d pilot an automated preflight check on synthetic batches only. Compare stalled batches per 100 attempts and minutes to recover against manual checks. The operations lead should keep manual review if the check can pass with the wrong artifact.
