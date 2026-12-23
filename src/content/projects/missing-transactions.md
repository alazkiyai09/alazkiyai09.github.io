---
title: "Investigating missing bank transactions"
question: "Where did the missing transactions go?"
accent: "bank transactions"
projectName: "ITSEC Asia"
kind: "client"
status: "completed"
category: "Client work"
tags: ["integration", "banking"]
technologies: ["Postman", "SAS Fraud Management"]
evidenceBasis: "Client work · ITSEC Asia · 2021–2024"
decisionOwner: "Bank fraud operations team"
summary: "I traced the bank’s missing transactions to a converter mapping defect that merged distinct transactions. I used Postman and SAS testing tools to follow the records from the bank’s interface into SAS Fraud Management."
homeOrder: 1
proposalLabel: "Proposed retest · Synthetic records"
shortLabel: "Client work · 2021–2024"
homeTeaser: "I found a mapping error in the converter. It merged distinct transactions before they reached the fraud rules engine."
linkLabel: "Read the bank investigation"
figures:
  - filename: "bank-mapping.svg"
    caption: "Synthetic IDs and counts illustrate the mapping error."
---

## How I’d check a fix

I’d replay distinct transactions in a test environment, then repeat the test with a valid repeated identifier. I’d compare each output with the mapping specification and ask the bank’s team to review mismatches before approving a release.

<details>
<summary>Why a matching count can still fail a retest</summary>

Suppose the mapping calls for three distinct records. The test sends A-01, A-02 and A-03. The output contains two copies of A-01 and one A-03. Both totals are three, yet A-02 is missing.

I’d pair each expected output with its input and compare occurrences per identifier. If the specification permits a repeated identifier, I’d include the field that distinguishes the events. Removing all duplicates could erase a valid transaction.

[See the proposed SQL check and expected results for these synthetic records](/blog/production-fraud-detection-lessons/#reconcile).

</details>

## More from my time at ITSEC Asia

- [How I tested releases and planned rollbacks](/experience/#releases)
- [How the team prepared monthly reports](/about/#reporting)
- [How operators saw updates sooner](/about/#monitoring)
- [How I trained users to investigate incidents](/experience/#training)

[See all my responsibilities at ITSEC Asia](/experience/)
