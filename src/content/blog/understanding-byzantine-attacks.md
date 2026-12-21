---
title: "Understanding Byzantine behavior in federated learning"
description: "A thought experiment about conflicting contributions and the limits of an aggregate."
date: "2026-01-22"
tags: ["research", "federated learning"]
---

A training coordinator receives updates from several participants. Most point in one direction. One points elsewhere. A Byzantine participant can behave arbitrarily, but an honest participant with a different population can also disagree.

## What an average hides

In a toy example, take the scalar updates 1, 1, 2 and 12. Their average is 4. Their median is 1.5. Choosing the median changes the influence of the largest value. That calculation alone tells us nothing about why a participant sent 12.

A reviewer should ask which populations the updates represent and whether the result changes on a held-out group. The same disagreement could signal a processing error, a different data distribution or a contribution that deserves further investigation.

## Keep the checks separate

A registered participant can submit an unusual update. An unusual update can still be useful. I’d record each check separately and examine the examples a proposed rule excludes.

The [SignGuard design note](/blog/signguard-design/) discusses the review record. The [training experiments](/projects/fl-security-ecosystem/) provide a separate route into the source.
