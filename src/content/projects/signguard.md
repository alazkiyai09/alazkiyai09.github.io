---
title: "What does a signature prove?"
accent: "a signature prove?"
projectName: "SignGuard"
kind: "research"
status: "completed"
category: "Research"
tags: ["federated learning"]
technologies: ["Python"]
repository: "https://github.com/alazkiyai09/signguard"
evidenceBasis: "Educational project · Research"
decisionOwner: "Research reviewer"
summary: "I explored how to verify who signed a model update and how to review unusual behavior. Each check answers a different question."
linkLabel: "Examine both checks"
figures:
  - filename: "research-checks.svg"
    caption: "Educational example. A signed update can still warrant scrutiny."
---

## Two questions for the reviewer

In the [educational implementation](https://github.com/alazkiyai09/signguard), signature verification checks the update against a registered key. An anomaly check considers whether the update looks unusual alongside other contributions. A valid signature alone cannot establish that an update will improve a model.

## What I would compare

Separate checks let the reviewer see why an update was flagged. I’d start with a small table of expected examples, including an unusual update signed by a registered participant. A reviewer should examine legitimate differences in the underlying data before rejecting a contribution.

This exercise does not establish a detection rate or demonstrate suitability for deployment. [Return to research](/research/).
