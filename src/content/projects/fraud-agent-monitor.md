---
title: "Which cases get a draft?"
accent: "a draft?"
projectName: "Fraud Agent Monitor"
kind: "simulated"
status: "completed"
category: "Fraud operations"
tags: ["triage"]
technologies: ["LangGraph"]
repository: "https://github.com/alazkiyai09/fraud-agent-monitor"
evidenceBasis: "Independent project · Simulated fraud operations"
decisionOwner: "Fraud team lead"
summary: "I connected four LangGraph agents through shared state. Medium, high and critical cases reach report drafting. Low-risk cases end after scoring."
linkLabel: "Trace the decision"
figures:
  - filename: "investigation-routing.svg"
    caption: "The code routes cases. Analyst approval is a proposed handoff."
---

## What I built

The first three agents analyze the transaction, look for patterns and score the risk. The fourth reads that shared assessment to prepare a draft when the routing rule calls for one.

## Follow the low-risk branch

After analysis and pattern detection, the [routing function](https://github.com/alazkiyai09/fraud-agent-monitor/blob/main/app/agents/graph.py) sends medium, high and critical risk to report generation. A low-risk case ends before drafting. A missing risk assessment also falls through. An empty draft queue alone cannot establish that the team reviewed every risk.

## What the team lead should check

LangGraph makes the branch explicit. A simple function can handle a fixed workflow. I’d have a reviewer verify every draft against the input, flag incomplete assessments and audit a sample of low-risk cases. I’d require human approval before filing. This step is a proposal.

Compare missed escalations per 100 reviewed cases and edits per draft with manual triage. Retain manual triage if the review burden grows or an important case bypasses review.
