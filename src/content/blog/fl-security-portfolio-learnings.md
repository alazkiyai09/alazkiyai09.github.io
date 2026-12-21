---
title: "What makes a federated learning experiment repeatable?"
description: "How I separate the training reference, the review rule and the evidence a reader needs to compare them."
date: "2026-02-10"
tags: ["research", "evaluation"]
---

A result from a different split of the data can look like an improvement in the review rule. I’d record the participating groups, examples per group, starting model and random seed beside each experiment.

## One change per comparison

I separated the [training reference and related experiments](/projects/fl-security-ecosystem/) so a reader can see which component owns each choice. For a comparison I’d replay the same sequence of participants and change a single rule. Then I’d inspect individual disagreements alongside the aggregate.

## Include an ordinary exception

A legitimate contributor may see data that other participants rarely encounter. A review process that rejects every unusual update could discard that contributor’s signal. I’d include such an example and ask a second reviewer to explain which evidence justified keeping or rejecting it.

[SignGuard](/projects/signguard/) is the educational example I use to explain that distinction. These are proposed checks. They establish no benchmark result.
