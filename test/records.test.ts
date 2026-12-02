import { test } from 'node:test';
import assert from 'node:assert/strict';
import { citationJson, findRecord, formatCitation, parsePowerId, recordExists, toPowerId } from '../src/lib/records';
import { COMMITMENTS } from '../src/data/mockData';

test('global ids round-trip', () => {
  const g = toPowerId('commitment', 'comm-housing-36k');
  assert.equal(g, 'power:commitment:comm-housing-36k');
  assert.deepEqual(parsePowerId(g), { type: 'commitment', id: 'comm-housing-36k' });
  assert.equal(parsePowerId('power:unknown:x'), undefined);
  assert.equal(parsePowerId('power:commitment:<bad>'), undefined);
});

test('every commitment resolves to a record with a permalink', () => {
  for (const c of COMMITMENTS) {
    const r = findRecord('commitment', c.id);
    assert.ok(r, c.id);
    assert.equal(r!.path, `/commitments/${encodeURIComponent(c.id)}`);
  }
  assert.equal(recordExists('commitment', 'does-not-exist'), false);
});

test('citations always carry data status and global id', () => {
  const first = COMMITMENTS[0]!;
  const r = findRecord('commitment', first.id)!;
  const text = formatCitation(r, 'https://power.example/', new Date('2026-12-02T00:00:00Z'));
  assert.ok(text.includes(`Data status: ${r.dataStatus}`));
  assert.ok(text.includes(r.globalId));
  assert.ok(text.includes('Accessed 2026-12-02'));
  assert.ok(text.endsWith(`https://power.example${r.path}`));
  const j = citationJson(r, 'https://power.example');
  assert.equal(j.id, r.globalId);
  assert.ok(j.note.startsWith('Data status:'));
});
