---
title: "Fraud ML Engine"
kind: "archive"
status: "completed"
category: "Investigation and review"
tags: ["Investigation and review"]
technologies: ["Python", "FastAPI", "SHAP", "LIME"]
summary: "Inspect which transaction features contributed to a risk score."
repository: "https://github.com/alazkiyai09/fraud-ml-engine"
---

## What should the reviewer check?

A short burst of payments can change a velocity feature. I’d check that the timestamps share a timezone, that duplicates have been handled and that the account history covers the whole window.

## Why compare models?

The project brings tree models, sequence models and anomaly scoring together with SHAP and LIME explanations. Holding the example fixed lets a reviewer see how the features influence a score. FastAPI separates scoring from requesting an explanation.

A contribution to a prediction is an association. It cannot establish intent. I’d compare a simple velocity rule before asking a team to maintain a more complex model.
