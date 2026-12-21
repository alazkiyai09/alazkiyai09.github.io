---
title: "Federated learning with claims data"
kind: "archive"
status: "completed"
category: "Learning experiments"
tags: ["Learning experiments"]
technologies: ["Python", "federated learning"]
summary: "Explore how differences between data partitions affect a shared model."
repository: "https://github.com/alazkiyai09/fed-medicaid"
---

## A research question

Suppose two groups record different mixes of services. Their local updates may disagree even if both inputs are valid. I’d ask how a reviewer can tell a rare but legitimate pattern from an input that needs investigation.

## Why a simulation?

Partitioning an example dataset makes it possible to compare local and combined behavior without recruiting institutions. I’d record sample counts and compare each partition with a pooled baseline. Synthetic partitions alone cannot establish privacy, adoption or clinical suitability.

[SignGuard](/projects/signguard/) explores how a reviewer might separate update origin from anomaly review.
