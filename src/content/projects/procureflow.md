---
title: "Purchase approvals and ERPNext integration"
question: "Which supplier costs less once we include freight?"
accent: "ERPNext integration"
projectName: "ProcureFlow"
kind: "simulated"
status: "completed"
category: "Purchasing"
tags: ["quotations", "document review"]
technologies: ["React", "FastAPI", "ERPNext"]
evidenceBasis: "Independent project · Simulated purchase · Fictional prices"
decisionOwner: "Purchasing manager"
summary: "I built a React and FastAPI workflow for reviewing quotes and exporting approved purchases to ERPNext. After an export failed in a local ERPNext sandbox, I retried it. Two attempts produced one export job and one unsubmitted draft order."
homeOrder: 2
proposalLabel: "Proposed pilot"
shortLabel: "Tested in a sandbox"
homeTeaser: "I built a workflow for reviewing quotes and approving orders. After retrying a failed export, I verified that only one draft order remained in the ERPNext sandbox."
linkLabel: "Follow the export retry"
figures:
  - filename: "supplier-quotes.svg"
    caption: "Fictional quotations for one order. Only B includes delivery."
  - filename: "delivered-cost.svg"
    caption: "The extra freight charge reverses the ranking."
  - filename: "review-capacity.svg"
    caption: "Hypothetical monthly capacity after upkeep. Break-even is 15 pairs."
---

## What I’d pilot

I’d start with a read-only trial in one product category. Buyers would verify extracted fields against the quotes and record corrections. Managers would review comparisons while the existing spreadsheet and sign-off process continued to govern orders.

For a team comparing only a few quotes, a required freight column in the spreadsheet might be enough.

<details>
<summary>Proposed acceptance checks for a pilot</summary>

- Compare units, currency, tax and delivery terms. Ask for clarification if freight is missing or quantities differ.
- Preserve the original value after a correction, recalculate and require fresh approval.
- On a timeout, allow manual review and prevent duplicate approval.
- Before connecting the pilot to an ERP, agree with the system owner on a reference that survives retries. Look for an existing order after an unclear response.

</details>
