---
title: "Which supplier costs less once we include freight?"
accent: "once we include freight?"
projectName: "ProcureFlow"
kind: "simulated"
status: "completed"
category: "Purchasing"
tags: ["quotations", "document review"]
technologies: ["React", "TypeScript", "FastAPI", "PostgreSQL"]
evidenceBasis: "Independent project · Simulated purchase · Fictional prices"
decisionOwner: "Purchasing manager"
summary: "Supplier A quotes Rp400,000 less for the same order. Only B includes delivery. Which offer should the buyer take to the purchasing manager?"
homeOrder: 2
shortLabel: "Simulated purchase"
homeTeaser: "Freight makes Supplier B cheaper. In a separate ERPNext sandbox test, I retried a failed export and verified that only one draft order remained."
linkLabel: "Compare the quotes"
figures:
  - filename: "supplier-quotes.svg"
    caption: "Fictional quotations for one order. Only B includes delivery."
  - filename: "delivered-cost.svg"
    caption: "The extra freight charge reverses the ranking."
  - filename: "review-capacity.svg"
    caption: "Hypothetical monthly capacity after upkeep. Break-even is 15 pairs."
---

## What I built

I built a React and TypeScript workspace where a buyer can check extracted terms against the original quote. A second reviewer approves a specific revision. If the buyer changes the price, the old approval covers only the original revision.

FastAPI records the decision in PostgreSQL. Once the buyer confirms, a worker sends a draft order to ERPNext. The export keeps its original reference so a reviewer can trace an interrupted request.

## What I’d pilot

I’d start with one product category. The buyer would check the suggested fields against both quotes and record any corrections. The manager would approve the comparison or return it for another look. The pilot would be read-only, with the existing spreadsheet and sign-off still governing orders.

For a team comparing only a few quotes, a required freight column in the spreadsheet might be enough.

<details>
<summary>Proposed acceptance checks</summary>

- With equivalent terms, recommend B and require manager approval.
- With no freight clause or amount, stop and request confirmation. Never assume zero.
- If a lower price covers half the quantity, request comparable quotes. Check units, currency and tax basis too.
- After a correction, preserve the original value, recalculate and require fresh approval. Reject stale or unauthorized approvals.
- On a processing timeout, allow manual review and prevent duplicate approval.

The ERP owner would control any later connection. Keep one approval reference across retries and check for an existing entry after an unclear response.

</details>
