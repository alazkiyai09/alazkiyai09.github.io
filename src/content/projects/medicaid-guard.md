---
title: "MedicaidGuard model project"
kind: "archive"
status: "completed"
category: "Investigation and review"
tags: ["Investigation and review"]
technologies: ["Python", "XGBoost"]
summary: "Inspect how provider-level features inform a claims review queue."
repository: "https://github.com/alazkiyai09/medicaid-guard"
---

## What belongs in a queue?

A high score is a reason to look at a provider’s record. A reviewer should first check billing volume, provider type and whether the comparison group makes sense.

## Why a tabular model?

Aggregated claim counts and payment amounts can be compared in a table. Boosted trees can model interactions, while a simple threshold provides a useful reference. I’d check for overlap between training labels and evaluation records before interpreting any ranking.

The [service walkthrough](/projects/medicaidguard-deploy/) deals with predictor availability. That question is separate from the performance of this research model.
