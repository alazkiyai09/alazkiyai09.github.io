---
title: "Document search for fraud analysts"
question: "Three transfers in the note. Two I can verify."
accent: "for fraud analysts"
projectName: "FraudShield"
kind: "simulated"
status: "completed"
category: "Investigation"
tags: ["retrieval", "evidence"]
technologies: ["FastAPI", "LangChain", "Qdrant"]
repository: "https://github.com/alazkiyai09/fraudshield-rag"
evidenceBasis: "Independent project · Simulated analyst review · Public sample"
decisionOwner: "Investigating analyst"
summary: "I built a FastAPI search tool that returns source excerpts so analysts can check answers against reports and case files. In a separate manual review of the public CSV, I verified two transfers 27 minutes apart. Retrieval accuracy remains unmeasured."
homeOrder: 4
proposalLabel: "Proposed retrieval evaluation"
shortLabel: "Built · Manual CSV review"
homeTeaser: "I built a search tool that returns source excerpts. In a separate manual review of the sample CSV, I verified two transfers 27 minutes apart."
linkLabel: "Check the transfer records"
figures:
  - filename: "transfer-timeline.svg"
    caption: "Manual source check. The sample rows are 27 minutes apart."
---

## How I’d evaluate assisted lookup

I’d run the [local evaluation](https://github.com/alazkiyai09/fraudshield-rag/tree/main/eval/local) against a fresh collection containing only the five-row public sample.

**Proposed query** · Which outgoing transfers from AC-77821 on 3 July 2025 UTC can you verify? Give distinct IDs with sources, the time between them and any uncertainty about another transfer.

**Expected evidence** · The two IDs are TX-1001 and TX-1002. I’d compare those IDs with the passages actually returned, record any missing evidence and check whether the answer claims a third transfer.

Several rows can share one passage. For a broader test, I’d use a separate collection with one record per file, keep the answer key outside the index and track source coverage, unsupported claims and lookup time. I’d score excerpt-based responses separately from generated answers.
