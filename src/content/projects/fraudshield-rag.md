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
shortLabel: "Public sample"
homeTeaser: "I built a search tool that returns source excerpts for review. In this manual CSV check, I could verify two transfers, 27 minutes apart."
linkLabel: "Check the records"
figures:
  - filename: "transfer-timeline.svg"
    caption: "Manual source check. The sample rows are 27 minutes apart."
---

## What FraudShield retrieves

I built FraudShield to help analysts search reports, case files and compliance documents using LangChain and Qdrant. For this example I read the CSV myself. A search could find the right note twice and still leave the third transfer unverified.

<details>
<summary>How the search works</summary>

The [FastAPI query route](https://github.com/alazkiyai09/fraudshield-rag/blob/main/app/routers/query.py) can return passages alongside an answer. Qdrant finds similar text, [reranking](https://github.com/alazkiyai09/fraudshield-rag/blob/main/app/services/retriever.py) can change the order and a [fallback](https://github.com/alazkiyai09/fraudshield-rag/blob/main/app/services/chain.py) can return excerpts. The [Streamlit sample](https://github.com/alazkiyai09/fraudshield-rag/blob/main/demo/sample_data/sample_transactions.csv) uses different IDs.

</details>

## How I’d evaluate assisted lookup

I’d compare manual lookup with FraudShield on questions with known source IDs. I’d track time to find each record and flag unsupported statements. For a small CSV, filtering by sender and UTC date and counting distinct IDs may be enough. These records alone can’t establish whether fraud occurred.
