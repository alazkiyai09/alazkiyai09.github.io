---
title: "Enterprise AI platform"
kind: "archive"
status: "completed"
category: "Software delivery"
tags: ["Software delivery"]
technologies: ["Python", "FastAPI", "LangGraph"]
summary: "Separate document retrieval from the workflow that uses an answer."
repository: "https://github.com/alazkiyai09/enterprise-agents"
---

## Where did the answer change?

If a support reply cites the wrong document, I’d first look for that document in the retrieved passages. A missing passage points toward indexing or retrieval. A correct passage followed by a contradictory reply needs a different investigation.

## Why separate the components?

- [Ingestion and infrastructure](https://github.com/alazkiyai09/enterprise-ai-infra) cover queues, processing and service checks.
- [Document retrieval](https://github.com/alazkiyai09/enterprise-rag) handles indexing, ranking and evidence selection.
- The agents project uses explicit workflow states for support, fraud triage and evaluation.

FastAPI gives these components defined request boundaries. A single Python process would be easier to maintain for a small collection. I’d keep a human reviewer in charge of any response that conflicts with a source.
