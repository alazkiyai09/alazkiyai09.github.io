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
summary: "A distributor has two quotes for the same order. A buyer sees a lower price from Supplier A and is ready to recommend it. I would ask one question before approving the purchase. Does that price get the goods to the warehouse?"
homeOrder: 2
homeTeaser: "Freight makes Supplier B Rp500,000 cheaper. See how I checked the quotes and tested a failed export in an ERPNext sandbox."
linkLabel: "Compare the quotes"
figures:
  - filename: "supplier-quotes.svg"
    caption: "Fictional quotations for one order. Only B includes delivery."
  - filename: "delivered-cost.svg"
    caption: "The extra freight charge reverses the ranking."
  - filename: "review-capacity.svg"
    caption: "Hypothetical monthly capacity after upkeep. Break-even is 15 pairs."
---

## My recommendation

I’d shortlist B if quantities, specifications, tax treatment, payment terms and delivery dates are equivalent. A starts Rp400,000 lower. Freight leaves B Rp500,000 lower on this fictional order.

## What I built

I built a React and TypeScript workspace that puts extracted terms beside the source document. A second reviewer approves a specific revision. If the buyer changes the price, the old approval no longer covers the order.

FastAPI records the decision in PostgreSQL. A background worker exports a draft through the authenticated ERPNext API after the buyer confirms it. Keeping the job and its original reference lets a reviewer investigate an interrupted export before trying again.

## What I’d pilot

Today the simulated buyer copies totals into a spreadsheet. I’d try one product category with read-only access. Python extraction would suggest fields beside the original clauses. Explicit arithmetic would check the sums. A buyer would verify the revision and freight, correct fields and log why. **Missing freight stops ranking.** Ask the supplier before proceeding.

The manager would see both sources and approve or return the comparison. The spreadsheet and existing sign-off would still govern real orders. For low volume, a common template with a required freight column may be enough.

<details>
<summary>Proposed acceptance checks</summary>

- With equivalent terms, recommend B and require manager approval.
- With no freight clause or amount, stop and request confirmation. Never assume zero.
- If a lower price covers half the quantity, request comparable quotes. Check units, currency and tax basis too.
- After a correction, preserve the original value, recalculate and require fresh approval. Reject stale or unauthorized approvals.
- On a processing timeout, allow manual review and prevent duplicate approval.

The ERP owner would control any later connection. Keep one approval reference across retries and check for an existing entry after an unclear response.

</details>
