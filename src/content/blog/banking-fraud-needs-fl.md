---
title: "When would shared training help a fraud team?"
description: "A research proposal for comparing patterns across separate datasets, starting with a local baseline."
date: "2026-02-05"
tags: ["research", "federated learning"]
---

Consider two synthetic datasets. In one, frequent small payments are ordinary. In the other, the same pattern is rare. A shared classifier could learn a wider range of behavior, yet make one group harder to review. This is an independent research question.

## Start with the local result

I’d first ask what a reviewer could do with each dataset alone. Count how often an ordinary payment reaches the queue and how often a known example is missed. Keep the test examples separate from training.

## Compare the same decisions

Federated learning allows participants to train locally and share model updates. I’d compare that approach with the separate models on the same held-out examples. A pooled average could improve while one group receives many more false alarms.

The [claims simulation](/projects/fed-medicaid/) illustrates why data partitions matter. Sharing an update still requires an assessment of privacy, governance and who can stop training. If reviewers cannot explain a change in their own queue, I’d keep the simpler local process.
