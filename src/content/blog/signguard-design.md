---
title: "Why SignGuard separates two review decisions"
description: "A signed model update can still be unusual. The educational project keeps the two observations separate."
date: "2026-01-28"
tags: ["research", "signguard"]
---

Imagine a participant that sees a rare category much more often than its peers. Its contribution may look surprising even when it comes from the expected participant.

## What the reviewer can establish

The first check verifies a signature against a registered key. The second considers whether the update differs enough from the others to warrant examination. Combining the two into a single pass or fail can hide the reason a reviewer was asked to intervene.

## What I’d put in a review record

I’d save the verification result, the reason for any anomaly flag and the reviewer’s decision separately. A changing distribution could make an old comparison group a poor reference. A reviewer should be able to ask for another example before excluding a participant.

The [SignGuard walkthrough](/projects/signguard/) links to the implementation. A useful evaluation would need labeled cases, a comparison method and enough detail to reproduce each decision.
