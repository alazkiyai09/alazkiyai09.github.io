import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const data = JSON.parse(read('src/data/case-data.json'));
const figures = JSON.parse(read('src/data/figures.json'));
const dir = 'public/images/cases/';
const svg = key => read(dir + key + '.svg');
assert.equal(Object.keys(figures).length, 11);
assert.equal(readdirSync(new URL('../' + dir, import.meta.url)).filter(f => f.endsWith('.svg')).length, 11);
for (const [key, meta] of Object.entries(figures)) {
  const file = svg(key);
  assert(file.includes(`viewBox="0 0 ${meta.width} ${meta.height}"`), key);
  assert(file.includes('<title ') && file.includes('<desc ') && meta.description.length > 30, key);
  assert.doesNotMatch(file, /<script|<foreignObject|href=|onload=|onclick=/i);
}
for (const key of ['monitoring-refresh', 'reporting-workflow']) {
  assert(svg(key).includes('>' + figures[key].description + '</desc>'), key);
}
for (const id of [...data.bank.inputs, data.bank.output]) assert(svg('bank-mapping').includes(id));

const { quotes, lowerCost, difference, pilot } = data.procureFlow;
const totals = quotes.map(q => {
  assert(q.freightIncluded || q.additionalFreight > 0);
  assert.equal(q.quoted + q.additionalFreight, q.delivered);
  assert(svg('delivered-cost').includes('>' + (q.delivered / 1e6).toFixed(1) + '</text>'));
  assert(svg('supplier-quotes').includes('Rp' + q.quoted.toLocaleString('en-US')));
  return q.delivered;
});
assert.deepEqual(totals, [12900000, 12400000]);
assert.equal(lowerCost, 'B');
assert.equal(totals[0] - totals[1], difference);
assert(svg('delivered-cost').includes('Rp' + difference.toLocaleString('en-US')));
assert.deepEqual(pilot.points.map(p => p.netHours), [-2, 0, 6, 14]);
for (const p of pilot.points) {
  assert.equal(p.netHours, p.pairsPerMonth * (pilot.manualMinutes - pilot.assistedMinutes) / 60 - pilot.upkeepHoursPerMonth);
  for (const value of [p.netHours, p.pairsPerMonth]) assert(svg('review-capacity').includes('>' + value + '</text>'));
}
const { baseline, candidate } = data.releaseGuard;
assert.equal(baseline.status, 200);
assert.equal(candidate.status, 200);
assert.equal(candidate.deliveryDate, null);
assert(svg('release-contract').includes(baseline.deliveryDate) && svg('release-contract').includes('null'));
const { outgoing, spacingMinutes } = data.fraudShield;
assert.deepEqual(outgoing.map(tx => tx.id), ['TX-1001', 'TX-1002']);
assert.equal((Date.parse(outgoing[1].timestamp) - Date.parse(outgoing[0].timestamp)) / 60000, 27);
assert.equal(spacingMinutes, 27);
for (const tx of outgoing) {
  for (const value of [tx.id, tx.timestamp.slice(11, 16), tx.usd.toLocaleString('en-US')]) {
    assert(svg('transfer-timeline').includes(value) && figures['transfer-timeline'].description.includes(value));
  }
}
console.log('Verified 11 local figures, the mapping, delivered costs, capacity, release example and transfer interval.');

// Fixed, unquoted CSV snapshot from fraudShield.source. Reject schema changes and
// quoted fields instead of guessing how to interpret a future export.
const [header, ...transactions] = read('scripts/fixtures/sample_transactions.csv').trim().split(/\r?\n/);
assert.equal(header, 'transaction_id,account_id,counterparty_account,amount,currency,timestamp,country,channel,risk_flag,notes');
const selected = transactions.filter(line => {
  assert(!line.includes('"') && line.split(',').length === 10);
  const [, sender, , , , stamp] = line.split(',');
  return sender === 'AC-77821' && stamp.startsWith('2025-07-03T');
});
assert.deepEqual(selected.map(line => {
  const [id, account, to, amount, currency, timestamp,,,, note] = line.split(',');
  assert.equal(currency, 'USD');
  return { id, account, to, usd: Number(amount), timestamp, note };
}), outgoing);
const record = slug => JSON.parse(read('src/data/evidence/' + slug + '.json'));
const review = record('fraudshield-rag');
assert.equal(review.source, data.fraudShield.source);
assert.equal(review.prompt.split('\n\n')[1], [header, ...selected].join('\n'));
assert.match(review.scope, /Codex/);
assert.match(review.scope, /No FraudShield query/);
for (const tx of outgoing) assert(review.answer.includes(tx.id));
assert(review.answer.includes(spacingMinutes + ' minutes'));

const proc = record('procureflow');
assert.equal(proc.initialResponse, 500);
assert.equal(proc.matchingOrdersBeforeRecovery, 0);
assert.equal(proc.workerAttempts, 2);
assert.equal(proc.exportJobs, 1);
assert.equal(proc.finalStatus, 'EXPORTED');
assert.equal(proc.draftCreatedEvents, 1);
assert.equal(proc.matchingDraftsAfterReplay, 1);
assert.equal(proc.submitted, false);
const { good, permission } = record('releaseguard');
for (const run of [good, permission]) {
  assert.deepEqual(Object.keys(run.checks).sort(), ['approveReview', 'buyerReview', 'health']);
  assert.equal(run.required, Object.keys(run.checks).length);
  assert.equal(run.passed, Object.values(run.checks).filter(v => v === 'PASSED').length);
  assert.equal(run.status, run.passed === run.required ? 'PASS' : 'FAIL');
  assert.equal(run.exit_code, run.status === 'PASS' ? 0 : 1);
}
assert.equal(good.passed, 3);
assert.deepEqual(permission.checks, { ...good.checks, buyerReview: 'FAILED' });
console.log('Verified the sample CSV selection, Codex context and consistency of two saved local test summaries.');

// These are separate observations from the historical ERP and permissions runs.
const purchasing = JSON.parse(read('src/data/checks/procureflow.json'));
const { rows: offers, extraction } = purchasing;
assert.deepEqual(offers.map(row => row.id), ['P1', 'P2', 'P3', 'P4', 'P5']);
assert.equal(purchasing.cases, offers.length);
assert.equal(purchasing.excludedOffers, offers.filter(row => !row.eligibleA).length);
assert.deepEqual(offers.filter(row => !row.eligibleA).map(row => row.id), ['P2', 'P4']);
assert.deepEqual(extraction, { case: 'P1', source: 'Quote!B6', freight: 900000, statedTotal: 12900000 });
assert.equal(extraction.freight, offers[0].freightA);
assert.equal(extraction.statedTotal, offers[0].deliveredA);
for (const row of offers) {
  const unknown = row.freightA === null;
  assert.equal(row.eligibleA, !unknown && row.unitsA === purchasing.requestedUnits);
  assert.equal(row.deliveredA, unknown ? null : purchasing.subtotalA + row.freightA);
  assert.equal(row.deliveredB, 12400000);
  assert.equal(row.submitted, row.eligibleA && row.deliveredA < row.deliveredB ? 'A' : 'B');
  if (!row.eligibleA) assert.equal(row.submitAHttp, 422);
  assert.equal(row.selfApprovalHttp, 403);
  assert.equal(row.reviewerDecision, 'APPROVED');
}
assert.equal(offers[0].deliveredA - offers[0].deliveredB, 500000);
assert.equal(offers[1].freightA, null);
assert.equal(offers[2].freightA, 0);
assert.equal(offers[2].deliveredB - offers[2].deliveredA, 400000);
assert.equal(offers[3].unitsA, 50);
assert.equal(offers[4].revisedB, 12500000);
assert.equal(offers[4].stateAfterEdit, 'REVIEW');
assert.equal(offers[4].oldApprovalHttp, 409);
assert.equal(offers[4].exportJobCreated, false);

const dispatch = JSON.parse(read('src/data/checks/releaseguard.json'));
assert.deepEqual(dispatch.rows.map(row => row.id), ['R1', 'R2', 'R3', 'R4', 'R5', 'R6']);
assert.equal(dispatch.cases, dispatch.rows.length);
assert.deepEqual(dispatch.rows.map(row => row.date), ['2026-12-21', null, 'absent', null, '2026-02-30', '2028-02-29']);
assert.equal(dispatch.baseline, dispatch.rows[0].id);
for (const row of dispatch.rows) {
  assert.equal(row.http, 200);
  assert.equal(row.state, row.id === 'R4' ? 'pending' : 'confirmed');
  const present = row.date !== null && row.date !== 'absent';
  const valid = present && new Date(row.date).toISOString().slice(0, 10) === row.date;
  assert.equal(row.expected, valid || row.state === 'pending' ? 'allow' : 'hold');
  assert.equal(row.schema, present ? 'PASS' : 'SCHEMA_MISMATCH');
  assert.equal(row.actual, row.schema === 'PASS' ? 'allow' : 'hold');
  assert.equal(row.exitCode, row.actual === 'allow' ? 0 : 1);
  assert.equal(row.comparison, row.id === dispatch.baseline ? 'BASELINE' : row.actual === 'hold' ? 'REGRESSION' : 'UNCHANGED');
}
const misses = dispatch.rows.filter(row => row.actual !== row.expected);
assert.deepEqual(misses.map(row => row.id), ['R4', 'R5']);
assert.equal(dispatch.matched, dispatch.rows.length - misses.length);
console.log('Verified five quote cases and six date decisions, including both mismatches.');

// Replay the original acceptance criteria without treating an expected hold as a worker failure.
const quoteReplay = JSON.parse(read('src/data/checks/procureflow-retest.json'));
const dateReplay = JSON.parse(read('src/data/checks/releaseguard-retest.json'));
for (const [replay, original] of [[quoteReplay, purchasing], [dateReplay, dispatch]]) {
  assert.deepEqual(replay.rows.map(row => row.id), original.rows.map(row => row.id));
  assert.equal(replay.cases, replay.rows.length);
}
for (const phase of ['before', 'after']) {
  const matched = quoteReplay.rows.filter(({ id, [phase]: result }, index) => {
    const offer = offers[index];
    if (!offer.eligibleA) {
      assert.equal(result.submitA, offer.submitAHttp);
      assert.equal(result.submitB, phase === 'before' ? 200 : 422);
      assert.equal(result.decisions, phase === 'before' ? 1 : 0);
      assert.equal(result.state, phase === 'before' ? 'SUBMITTED' : 'REVIEW');
      return result.submitB === 422 && result.decisions === 0;
    }
    assert.equal(result.selected, offer.submitted);
    assert.equal(result.buyerSelfApproval, 403);
    assert.equal(result.reviewer, 'APPROVED');
    if (id === 'P5') {
      assert.equal(result.revisedB, offer.revisedB);
      assert.equal(result.staleApproval, 409);
      assert.equal(result.exportJob, false);
    }
    return true;
  });
  assert.equal(quoteReplay[phase + 'Matched'], matched.length);
}
for (const [i, row] of dateReplay.rows.entries()) {
  const initial = dispatch.rows[i];
  assert.equal(row.http, initial.http);
  assert.equal(row.before, initial.actual);
  assert.equal(row.expected, initial.expected);
  assert.equal(row.after, initial.expected);
  const missing = initial.date === null || initial.date === 'absent';
  assert.equal(row.reason, row.after === 'allow' ? null : missing ? 'DELIVERY_DATE_REQUIRED' : 'INVALID_DELIVERY_DATE');
}
for (const phase of ['before', 'after']) {
  assert.equal(dateReplay[phase + 'Matched'], dateReplay.rows.filter(row => row[phase] === row.expected).length);
}
console.log('Verified quote and date reruns against both original records.');
