import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildCoverageMap, validateOutlet, SPECTRUM_CATEGORIES } from '../src/lib/sourceSpectrum.mjs';

const issue = { id: 'synthetic-issue', title: 'Synthetic issue' };
const outlets = [
  { id: 'rec', name: 'Official register', category: 'primary-record', funding: 'government-record' },
  { id: 'wire', name: 'Wire A', category: 'wire', funding: 'cooperative' },
  { id: 'intl', name: 'Broadcaster B', category: 'international', funding: 'state', fundingNote: 'Funded by a national government' },
];
const item = (outletId, extra = {}) => ({ outletId, url: 'https://example.org/a', date: '2026-12-01', ...extra });

test('every category appears and uncovered categories are reported as gaps', () => {
  const map = buildCoverageMap({ issue, outlets, coverage: [item('rec'), item('wire')] });
  assert.equal(map.categories.length, SPECTRUM_CATEGORIES.length);
  assert.ok(map.gaps.includes('international'));
  assert.ok(map.gaps.includes('independent'));
  assert.ok(!map.gaps.includes('wire'));
});

test('no rating or score can enter through outlets or coverage', () => {
  assert.ok(validateOutlet({ ...outlets[1], trustScore: 9 }).includes('RATING_FIELD:trustScore'));
  assert.throws(() => buildCoverageMap({ issue, outlets: [{ ...outlets[1], biasScore: 1 }], coverage: [] }));
  const map = buildCoverageMap({ issue, outlets, coverage: [item('wire', { rating: 5 })] });
  assert.equal(map.rejected.length, 1);
  assert.ok(!JSON.stringify(map).match(/"(score|rank|grade)"/));
});

test('state funding must be labelled', () => {
  assert.ok(validateOutlet({ id: 'x', name: 'X', category: 'international', funding: 'state' }).includes('STATE_FUNDING_UNLABELLED'));
});

test('coverage without a primary record cannot leave draft', () => {
  const map = buildCoverageMap({ issue, outlets, coverage: [item('wire')] });
  assert.equal(map.anchoredInPrimaryRecord, false);
  assert.match(map.publicationStatus, /blocked/);
});

test('claims are marked as reported, and single-category claims are surfaced', () => {
  const map = buildCoverageMap({ issue, outlets, coverage: [
    item('rec', { claims: ['Vote held'] }), item('wire', { claims: ['vote held', 'Costs will rise'] }),
  ] });
  const shared = map.claims.find((c) => c.claim === 'Vote held');
  const single = map.claims.find((c) => c.claim === 'Costs will rise');
  assert.equal(shared.raisedByOneCategoryOnly, false);
  assert.equal(shared.status, 'In the primary record');
  assert.equal(single.raisedByOneCategoryOnly, true);
  assert.equal(single.status, 'Reported, not established');
});

test('undated, insecure or unknown-outlet coverage is rejected, not silently kept', () => {
  const map = buildCoverageMap({ issue, outlets, coverage: [
    item('rec', { date: 'soon' }), item('rec', { url: 'http://example.org' }), item('nobody'),
  ] });
  assert.equal(map.rejected.length, 3);
});

test('primary-record-only claims are anchored, not flagged as one-sided', () => {
  const map = buildCoverageMap({ issue, outlets, coverage: [item('rec', { claims: ['Vote held'] })] });
  assert.equal(map.claims[0].raisedByOneCategoryOnly, false);
  assert.equal(map.claims[0].status, 'In the primary record');
});
