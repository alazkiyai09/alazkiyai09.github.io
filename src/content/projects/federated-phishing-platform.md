---
title: "Federated phishing detection platform"
kind: "archive"
status: "completed"
category: "Learning experiments"
tags: ["Learning experiments"]
technologies: ["Python", "federated learning"]
summary: "Separate a message classification decision from the training workflow."
repository: "https://github.com/alazkiyai09/fedphish-platform"
---

## Where should a reviewer start?

A questionable classification can come from a missing input, a rule or a learned pattern. I’d retain a benign example and compare how the same fields are interpreted across versions.

## Why two components?

The platform coordinates training. The [classification component](https://github.com/alazkiyai09/phishing-detection-engine) handles individual examples. Separating them lets a reviewer check a fixed example without repeating training. A local classifier is a simpler reference for a single dataset.

A simulated distribution of training data cannot establish how the system would perform for a particular organization.
