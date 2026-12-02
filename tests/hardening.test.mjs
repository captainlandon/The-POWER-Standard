import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveEvidence } from '../src/lib/evidenceLookup.mjs';
import { parseRoute, formatRoute } from '../src/lib/routes.mjs';

const a = [{ id: 'ev-a', title: 'A' }];
const b = [{ id: 'ev-b', title: 'B' }];

test('missing evidence resolves to null, never to another record', () => {
  assert.equal(resolveEvidence('ev-missing', a, b), null);
  assert.equal(resolveEvidence('', a), null);
  assert.equal(resolveEvidence(undefined, a), null);
});

test('evidence resolves from any store in order', () => {
  assert.equal(resolveEvidence('ev-b', a, b).title, 'B');
  assert.equal(resolveEvidence('ev-a', a, b).title, 'A');
});

const views = new Set(['home', 'case-baaja', 'commitment-detail', 'civic-wire']);

test('routes round-trip for views and ids', () => {
  assert.deepEqual(parseRoute(formatRoute('case-baaja'), views), { view: 'case-baaja' });
  assert.deepEqual(parseRoute(formatRoute('commitment-detail', 'comm-1'), views), { view: 'commitment-detail', id: 'comm-1' });
  assert.equal(formatRoute('home'), '#/');
});

test('unknown, malformed or hostile hashes fall back safely', () => {
  for (const h of ['', '#/', '#/nope', '#/case-baaja/x/y', '#/<script>', '#/case-baaja/../../etc', '#javascript:alert(1)']) {
    const r = parseRoute(h, views);
    assert.ok(views.has(r.view));
    if (r.id) assert.match(r.id, /^[a-z0-9-]+$/);
  }
  assert.deepEqual(parseRoute('#/case-baaja/..%2F', views), { view: 'case-baaja' });
});

import { addPeriod, scheduleObligations } from '../src/lib/obligations.mjs';

test('periods add correctly across month ends and leap years', () => {
  assert.equal(addPeriod('2026-12-10', 1, 'years'), '2027-12-10');
  assert.equal(addPeriod('2026-12-10', 180, 'days'), '2027-06-08');
  assert.throws(() => addPeriod('soon', 1, 'years'));
  assert.throws(() => addPeriod('2026-12-10', -1, 'days'));
});

const obligations = [
  { id: 'study', due: { afterEnactment: { amount: 1, unit: 'years' } } },
  { id: 'fixed', due: { fixedDate: '2027-12-31' } },
  { id: 'annual', due: { recurring: 'Annually' } },
  { id: 'claimed', due: { afterEnactment: { amount: 1, unit: 'years' } }, evidence: { status: 'Met' } },
];

test('nothing is dated or judged before enactment', () => {
  const r = scheduleObligations(obligations, null, '2026-12-02');
  assert.equal(r[0].status, 'Awaiting enactment');
  assert.equal(r[0].dueDate, null);
  assert.equal(r[1].status, 'Upcoming');
  assert.equal(r[2].status, 'Recurring');
});

test('a deadline passing is not proof of failure, and Met needs a source link', () => {
  const r = scheduleObligations(obligations, '2026-12-10', '2028-01-15');
  assert.equal(r[0].dueDate, '2027-12-10');
  assert.equal(r[0].status, 'Past due: evidence needed');
  assert.equal(r[3].status, 'Past due: evidence needed', 'Met without a url is ignored');
});
