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
evidenceBasis: "Simulated fraud operations · Code walkthrough"
decisionOwner: "Fraud team lead"
summary: "The risk level determines whether the workflow writes a draft. I’d have an analyst verify the draft before it leaves the team."
linkLabel: "Trace the decision"
figures:
  - filename: "investigation-routing.svg"
    caption: "The code routes cases. Analyst approval is a proposed handoff."
---

## What I built

I connected four LangGraph agents through shared state. They analyze a transaction, look for patterns, score the risk and, when the risk warrants it, prepare a draft report.

## Follow the low-risk branch

After analysis and pattern detection, the [routing function](https://github.com/alazkiyai09/fraud-agent-monitor/blob/main/app/agents/graph.py) sends medium, high and critical risk to report generation. A low-risk case ends before drafting. A missing risk assessment also falls through. An empty draft queue alone cannot establish that the team reviewed every risk.

## What the team lead should check

LangGraph makes the branch explicit. A simple function can handle a fixed workflow. I’d have a reviewer verify every draft against the input, flag incomplete assessments and audit a sample of low-risk cases. A draft always needs human review before filing.

Compare missed escalations per 100 reviewed cases and edits per draft with manual triage. Retain manual triage if the review burden grows or an important case bypasses review.
