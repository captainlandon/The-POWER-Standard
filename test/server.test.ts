import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { FixedWindowLimiter, AiAuditLog, sha256 } from '../src/server/hardening';
import { CorrectionsStore, validateCorrection } from '../src/server/corrections';

test('rate limiter blocks after max and resets after the window', () => {
  let now = 0;
  const l = new FixedWindowLimiter({ windowMs: 1000, max: 2, now: () => now });
  assert.equal(l.take('a').allowed, true);
  assert.equal(l.take('a').allowed, true);
  const blocked = l.take('a');
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.retryAfterMs, 1000);
  assert.equal(l.take('b').allowed, true, 'keys are independent');
  now = 1000;
  assert.equal(l.take('a').allowed, true, 'window reset');
});

test('correction validation', () => {
  assert.equal(validateCorrection(null).ok, false);
  assert.equal(validateCorrection({ recordType: 'Commitment', issueType: 'Incorrect fact', explanation: 'short' }).ok, false);
  assert.equal(validateCorrection({ recordType: 'Bogus', issueType: 'Incorrect fact', explanation: 'long enough text' }).ok, false);
  assert.equal(
    validateCorrection({ recordType: 'Commitment', issueType: 'Incorrect fact', explanation: 'long enough text', submitterEmail: 'nope' }).ok,
    false,
  );
  const v = validateCorrection({
    recordType: 'Commitment',
    issueType: 'Missing source',
    explanation: 'The cited table does not contain this figure.',
    recordId: 'comm-housing-36k',
    submitterEmail: 'a@b.org',
    documentDataUrl: 'data:...should be dropped',
  });
  assert.ok(v.ok);
  if (v.ok) assert.equal((v.value as Record<string, unknown>).documentDataUrl, undefined);
});

test('corrections store is append-only, hash-chained, and hides email publicly', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'power-'));
  const file = path.join(dir, 'corrections.jsonl');
  const store = new CorrectionsStore(file);
  const input = (n: number) => {
    const v = validateCorrection({
      recordType: 'Commitment',
      issueType: 'Incorrect fact',
      explanation: `Explanation number ${n} with enough detail.`,
      submitterEmail: 'reviewer-only@example.org',
    });
    assert.ok(v.ok);
    return (v as { ok: true; value: Parameters<CorrectionsStore['add']>[0] }).value;
  };
  store.add(input(1));
  store.add(input(2));
  assert.deepEqual(store.verify(), { ok: true });
  const pub = store.listPublic();
  assert.equal(pub.length, 2);
  assert.ok(!JSON.stringify(pub).includes('reviewer-only@example.org'));

  const lines = fs.readFileSync(file, 'utf8').trim().split('\n');
  const tampered = JSON.parse(lines[0]!);
  tampered.explanation = 'rewritten history';
  fs.writeFileSync(file, [JSON.stringify(tampered), lines[1]].join('\n') + '\n');
  assert.deepEqual(store.verify(), { ok: false, brokenAt: 0 });
});

test('AI audit log appends provenance lines', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'power-'));
  const file = path.join(dir, 'nested', 'ai.jsonl');
  const log = new AiAuditLog(file);
  log.record({
    endpoint: 'audit-plan',
    modelRequested: 'm',
    promptSha256: sha256('p'),
    inputSha256: sha256('i'),
    outcome: 'fallback',
    at: '2026-12-02T00:00:00Z',
  });
  const line = JSON.parse(fs.readFileSync(file, 'utf8').trim());
  assert.equal(line.endpoint, 'audit-plan');
  assert.equal(line.promptSha256.length, 64);
});
