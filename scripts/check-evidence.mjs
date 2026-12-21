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
