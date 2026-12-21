---
title: "When transaction counts disagree"
description: "How I’d help an operator distinguish a missing record from a change in how records are counted."
date: "2026-03-01"
tags: ["integration", "operations"]
---

At ITSEC Asia, I worked alongside a bank’s fraud team as a Fraud Management Consultant (Resident Engineer). I used Postman and SAS testing tools to trace a mismatch between incoming transactions and records in SAS Fraud Management. A converter mapped several transactions into one record.

## Agree on the unit first

A counter at the interface may describe individual transactions. A counter downstream describes the records that survived conversion. Before opening a fraud rule, I’d ask the operator what each counter is supposed to represent. An extract that includes a header or a retry can also make two totals look different.

The [investigation](/projects/missing-transactions/) shows the mapping with invented records. The names and numbers in that diagram illustrate the diagnosis.

## Leave a check someone else can repeat

I’d put an expected result beside each test input. Include a repeated identifier that is valid under the specification. If the operator sees a mismatch, they can point to the first boundary where it appears. If only the total is available, it is too early to say where a transaction went.

The same distinction matters in [monthly reporting](/about/#reporting). Preparing a workbook and reviewing the numbers are separate tasks. A successful script run tells the reviewer that an output exists. They still need to check what it contains.

## A small SQL check for an unexpected repeat

<details id="reconcile">
<summary>Show the query and expected results</summary>

Consider a test where each input should keep its identifier during conversion. Create two temporary tables, one for expected records and one for actual output. Give both a non-null `record_id` column and retain repeated rows.

```sql
WITH occurrences AS (
  SELECT record_id, 1 AS delta FROM expected
  UNION ALL
  SELECT record_id, -1 AS delta FROM actual
)
SELECT record_id, SUM(delta) AS missing_copies
FROM occurrences
GROUP BY record_id
HAVING SUM(delta) <> 0
ORDER BY record_id;
```

For expected A-01, A-02, A-03 and actual A-01, A-01, A-03, the check returns −1 for A-01 and +1 for A-02. Using `UNION ALL` preserves each occurrence. A positive balance points to a missing copy and a negative balance to an extra one.

This example assumes the two tables cover the same time window and use comparable keys. If conversion changes the key, derive the expected output key from the mapping specification first. A match still leaves the field values to check.

</details>
