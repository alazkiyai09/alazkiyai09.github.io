---
title: "API tests for safer releases"
question: "The API says success. Can dispatch ship the order?"
accent: "safer releases"
projectName: "ReleaseGuard"
kind: "simulated"
status: "completed"
category: "Software testing"
tags: ["API", "regression testing"]
technologies: ["Python", "FastAPI", "SQLite", "JUnit"]
evidenceBasis: "Independent project · Simulated dispatch · Local API tests"
decisionOwner: "Release lead"
summary: "I changed ReleaseGuard’s Python rule to check order status and calendar validity. Correct decisions rose from 4/6 to 6/6 on the same six local examples, including a confirmed order dated 30 February."
homeOrder: 3
proposalLabel: "Proposed rollout"
shortLabel: "Tested locally"
homeTeaser: "I built a tool that runs API tests after reviewer approval. A local permissions test blocked a change that would have let a buyer approve an order."
linkLabel: "Review the API tests"
figures:
  - filename: "release-contract.svg"
    caption: "Illustration of two possible responses for a confirmed order."
---

## When to make the check mandatory

I’d agree on date requirements with dispatch and the API owner, then try one endpoint alongside manual testing. For each failure I’d attach the response and build version. I’d track false alarms, missed changes and time to diagnose, keeping manual sign-off until dispatch could complete a pickup retest.
