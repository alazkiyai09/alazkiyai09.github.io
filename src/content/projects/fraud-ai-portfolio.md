---
title: "Fraud AI project directory"
kind: "archive"
status: "completed"
category: "Investigation and review"
tags: ["Investigation and review"]
technologies: ["Python", "FastAPI"]
summary: "Choose an example by the question you want to check."
repository: "https://github.com/alazkiyai09/fraud-ai-portfolio"
---

## Which input do you have?

- **A transaction note.** [FraudShield](/projects/fraudshield-rag/) returns source excerpts. My manual CSV review found two matching transfers 27 minutes apart.
- **A batch of synthetic claims.** [MedicaidGuard](/projects/medicaidguard-deploy/) separates a responding process from a loaded predictor. Readiness says little about model quality.
- **A risk assessment.** [Fraud Agent Monitor](/projects/fraud-agent-monitor/) routes medium, high and critical cases to a draft. I’d ask an analyst to check it before filing.
- **A short narrative.** [Fraud LLM Finetune](/projects/fraud-llm-finetune/) maps text to a label. A label alone is insufficient to establish fraud.

## Why separate projects?

The Python components take different inputs. Keeping the examples separate lets a reviewer inspect one decision without starting the other services. Each case describes the scope of its evidence.
