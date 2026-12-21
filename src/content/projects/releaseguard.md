---
title: "The API says success. Can dispatch ship the order?"
accent: "Can dispatch ship the order?"
projectName: "ReleaseGuard"
kind: "simulated"
status: "completed"
category: "Software testing"
tags: ["API", "regression testing"]
technologies: ["API regression checks"]
evidenceBasis: "Independent project · Simulated dispatch · Fictional API responses"
decisionOwner: "Release lead"
summary: "A retailer schedules pickup from the delivery date in its order response. I’d hold this release. The request still succeeds, but the new response has no date for the dispatcher to use."
homeOrder: 3
homeTeaser: "A missing date would stop dispatch. In a separate local test, I caught a permissions change that let buyers approve orders."
linkLabel: "Review the change"
figures:
  - filename: "release-contract.svg"
    caption: "Fictional responses for a confirmed order. No test run is shown."
---

## What I built

I built a review workflow for API tests. A proposed test starts as a draft. A reviewer checks the expected behavior and approves a specific version before a separate worker can run it. ReleaseGuard saves the results as JSON and JUnit so a build can stop on a failed requirement.

I also added an optional model for drafting test suggestions and a way to compare saved language model answers. The permission check above uses a fixed rule. It needs no model to decide who can approve an order.

## Which orders need a date?

I’d ask dispatch and the API owner to confirm the rule for each state. A pending order might legitimately lack a date. A check on every response could block a safe change while teaching reviewers to ignore alerts.

For this pilot I’d keep one small response fixture per order state. A deterministic assertion can check a known requirement. A model could suggest edge cases for a reviewer to accept or discard. I’d attach the failing response and build version to the result so the API owner can reproduce the problem.

## When to make the check mandatory

I’d run the checks alongside manual QA on one endpoint. Compare false alarms per 100 alerts, escaped contract failures per release and median minutes to diagnose against the manual process. Keep manual sign-off if noisy alerts increase the burden or failures still slip through.

The release lead should require a complete dispatch retest after the date is restored or the teams agree on a safe fallback. If a broken version is already live, follow the team’s rollback process. Can a dispatcher schedule a pickup from the retested order?
