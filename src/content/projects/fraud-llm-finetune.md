---
title: "Fraud LLM Finetune"
kind: "archive"
status: "completed"
category: "Investigation and review"
tags: ["Investigation and review"]
technologies: ["Python", "QLoRA", "Transformers"]
summary: "Classify a short narrative and inspect what the assigned label leaves out."
repository: "https://github.com/alazkiyai09/fraud-llm-finetune"
---

## What would a reviewer need?

Consider a fictional report of an unusually large payment to a new recipient. The classification task assigns one of three labels — `LEGITIMATE`, `SUSPICIOUS` or `FRAUDULENT`. I’d ask what account history or authorization evidence would justify the label before using it for triage.

## Why an adapter?

The pipeline prepares JSONL examples, trains a QLoRA adapter and supports evaluation and export. A small adapter lets an experiment vary the training examples while keeping the base model fixed. For a narrow set of phrases, a reviewer-maintained rule list could be a simpler baseline.

I’d inspect disagreements on held-out narratives before choosing either approach. This example has no measured classification result.
