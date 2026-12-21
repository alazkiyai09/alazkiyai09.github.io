---
title: "Three transfers in the note. Two I can verify."
accent: "Two I can verify."
projectName: "FraudShield"
kind: "simulated"
status: "completed"
category: "Investigation"
tags: ["retrieval", "evidence"]
technologies: ["FastAPI", "Qdrant"]
repository: "https://github.com/alazkiyai09/fraudshield-rag"
evidenceBasis: "Independent project · Simulated analyst review · Public sample"
decisionOwner: "Investigating analyst"
summary: "An analyst needs to decide how many transfers to include in a case summary. I’d qualify the count until the underlying rows support the note."
homeOrder: 4
homeTeaser: "Check a separate AI answer against two public records, 27 minutes apart."
linkLabel: "Review the answer"
figures:
  - filename: "transfer-timeline.svg"
    caption: "Manual source check. The sample rows are 27 minutes apart."
---

## What FraudShield retrieves

I built a retrieval tool with LangChain and Qdrant to help analysts check answers against transaction reports, compliance documents and case files. For the comparison above, I read the CSV directly. The [Streamlit sample](https://github.com/alazkiyai09/fraudshield-rag/blob/main/demo/sample_data/sample_transactions.csv) uses different IDs. Neither sample can establish whether fraud occurred.

The [FastAPI query route](https://github.com/alazkiyai09/fraudshield-rag/blob/main/app/routers/query.py) can return retrieved text alongside an answer. Qdrant finds similar passages. [Optional reranking](https://github.com/alazkiyai09/fraudshield-rag/blob/main/app/services/retriever.py) can change which passages appear first, and the [generation fallback](https://github.com/alazkiyai09/fraudshield-rag/blob/main/app/services/chain.py) can return excerpts.

A search for rapid transfers could surface exactly the right note and still leave the count unresolved. Quoting that note twice adds no transaction. I’d filter the source rows by sending account and UTC date, then compare distinct transaction IDs. For a small, clean CSV, that filter alone may be enough.

## How I’d evaluate assisted lookup

I’d give analysts synthetic questions with reviewed source IDs. I’d compare minutes to locate evidence and unsupported statements per 100 answers against manual lookup. Reviewers would flag contradictions, record the IDs they used and escalate missing records.

I’d keep the original document workflow if analysts cannot reproduce an answer. Before adding a third transfer to this summary, which additional row can the reviewer point to?
