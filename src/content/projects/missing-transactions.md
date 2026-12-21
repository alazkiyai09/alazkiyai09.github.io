---
title: "Where did the missing transactions go?"
accent: "transactions go?"
projectName: "ITSEC Asia"
kind: "client"
status: "completed"
category: "Client work"
tags: ["integration", "banking"]
technologies: ["Postman", "SAS Fraud Management"]
evidenceBasis: "Client work · ITSEC Asia · 2021–2024"
decisionOwner: "Bank fraud operations team"
summary: "Some transactions appeared to be missing from a bank’s fraud monitoring system. I wanted to find the first point where the records stopped matching."
homeOrder: 1
homeTeaser: "I traced the bank’s records into SAS Fraud Management. A converter had merged several transactions into one."
linkLabel: "Read the investigation"
figures:
  - filename: "bank-mapping.svg"
    caption: "A mapping change can reduce the downstream count. IDs are illustrative."
---

## How I’d explain it to an operator

Start by comparing the records on either side of the converter. If several inputs share a single output, check the mapping before changing a fraud rule. In the illustration, A-01, A-02 and A-03 converge into B-01.

**Example customer update**

I traced the lower count to the converter. It combined several transactions into one record. We can check the affected records by hand today. I’d replay a small sample first and share any mismatches before your team decides whether to change a fraud rule.

## How I’d check a fix

I’d replay a small set of distinct transactions in a test environment, then repeat the test with a valid repeated identifier. I’d compare the expected and actual records under the mapping specification. Matching totals alone could hide two different errors, so I’d check each output against its input.

For a handful of records, a side-by-side list would be enough. For repeat checks, I’d use the same test inputs and save the expected mappings. I’d ask the bank’s team to review any mismatch before approving a release.

<details>
<summary>Why a matching count can still fail a retest</summary>

Suppose the mapping calls for three distinct records. The test sends A-01, A-02 and A-03. The output contains two copies of A-01 and one A-03. Both totals are three, yet A-02 is missing.

I’d pair each expected output with its input and compare the number of occurrences per identifier. If the specification permits a repeated identifier, I’d include the field that distinguishes the events. A blanket rule to remove duplicates could erase a valid transaction.

This is a proposed test with invented records. [See the SQL check and expected results](/blog/production-fraud-detection-lessons/#reconcile).

</details>

## More from my time at ITSEC Asia

- [How I tested releases and planned rollbacks](/experience/#releases)
- [How the team prepared monthly reports](/about/#reporting)
- [How operators saw updates sooner](/about/#monitoring)
- [How I trained users to investigate incidents](/experience/#training)

[See all my responsibilities at ITSEC Asia](/experience/)
