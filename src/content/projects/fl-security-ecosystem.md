---
title: "Federated learning experiments"
kind: "archive"
status: "completed"
category: "Learning experiments"
tags: ["Learning experiments"]
technologies: ["Python", "federated learning"]
summary: "Compare training behavior with a fixed reference before introducing anomalies."
repository: "https://github.com/alazkiyai09/federated-learning-core"
---

## What changed between runs?

I’d start with the same initial model, data partitions and participation schedule. Changing several of these at once makes it hard to interpret a difference between two runs.

## Why separate experiments?

The core implementation supplies a training reference. The [evaluation examples](https://github.com/alazkiyai09/fl-adversarial-security) and [privacy experiments](https://github.com/alazkiyai09/privacy-preserving-ml) examine separate questions. This division makes it easier for another reader to identify which settings changed.

A benchmark only describes the conditions it covers. [SignGuard](/projects/signguard/) shows why an unusual update can still come from a registered participant.
