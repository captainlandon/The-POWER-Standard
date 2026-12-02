/**
 * Corrections review queue (interim storage).
 *
 * Append-only JSONL so nothing is silently overwritten; each entry is hash-
 * chained to the previous one so edits or deletions are detectable. This is a
 * bridge until the versioned record store lands (ROADMAP Phase B); the file
 * format maps 1:1 onto the future `corrections` table.
 *
 * Privacy: submitter email is stored for reviewer follow-up only and is never
 * returned by the public listing.
 */
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { sha256 } from './hardening';

export const RECORD_TYPES = ['Problem', 'Institution', 'Actor', 'Commitment', 'Evidence'] as const;
export const ISSUE_TYPES = [
  'Incorrect fact',
  'Missing source',
  'Outdated information',
  'Misclassified authority',
  'Missing implementation evidence',
  'Unwarranted causal claim',
  'Other',
] as const;

export interface StoredCorrection {
  id: string;
  timestamp: string;
  recordType: (typeof RECORD_TYPES)[number];
  recordId: string;
  recordTitle: string;
  issueType: (typeof ISSUE_TYPES)[number];
  explanation: string;
  supportingSourceUrlOrDoc: string;
  submitterEmail?: string;
  documentName?: string;
  status: 'Pending review' | 'Under investigation' | 'Resolved';
  prevHash: string;
  hash: string;
}

export type PublicCorrection = Omit<StoredCorrection, 'submitterEmail' | 'prevHash' | 'hash'>;

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export function validateCorrection(body: unknown): { ok: true; value: Omit<StoredCorrection, 'id' | 'timestamp' | 'status' | 'prevHash' | 'hash'> } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') return { ok: false, error: 'Body must be a JSON object.' };
  const b = body as Record<string, unknown>;
  const recordType = str(b.recordType, 20) as StoredCorrection['recordType'];
  const issueType = str(b.issueType, 60) as StoredCorrection['issueType'];
  const explanation = str(b.explanation, 5000);
  if (!RECORD_TYPES.includes(recordType)) return { ok: false, error: 'Unknown recordType.' };
  if (!ISSUE_TYPES.includes(issueType)) return { ok: false, error: 'Unknown issueType.' };
  if (explanation.length < 10) return { ok: false, error: 'Explanation must be at least 10 characters.' };
  const email = str(b.submitterEmail, 254);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: 'Invalid email.' };
  return {
    ok: true,
    value: {
      recordType,
      recordId: str(b.recordId, 160) || 'general',
      recordTitle: str(b.recordTitle, 300) || 'General Public Record Challenge',
      issueType,
      explanation,
      supportingSourceUrlOrDoc: str(b.supportingSourceUrlOrDoc, 2000) || 'Not provided',
      submitterEmail: email || undefined,
      documentName: str(b.documentName, 300) || undefined,
    },
  };
}

export class CorrectionsStore {
  constructor(private filePath: string) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
  }

  private readAll(): StoredCorrection[] {
    if (!fs.existsSync(this.filePath)) return [];
    return fs
      .readFileSync(this.filePath, 'utf8')
      .split('\n')
      .filter(Boolean)
      .map((l) => JSON.parse(l) as StoredCorrection);
  }

  add(input: Omit<StoredCorrection, 'id' | 'timestamp' | 'status' | 'prevHash' | 'hash'>, now = new Date()): StoredCorrection {
    const all = this.readAll();
    const prevHash = all.length ? all[all.length - 1]!.hash : '0'.repeat(64);
    const base = {
      id: `corr-${randomUUID()}`,
      timestamp: now.toISOString(),
      status: 'Pending review' as const,
      ...input,
      prevHash,
    };
    const entry: StoredCorrection = { ...base, hash: sha256(JSON.stringify(base)) };
    fs.appendFileSync(this.filePath, JSON.stringify(entry) + '\n');
    return entry;
  }

  /** Public listing — never includes submitter contact details. */
  listPublic(): PublicCorrection[] {
    return this.readAll()
      .map(({ submitterEmail: _e, prevHash: _p, hash: _h, ...pub }) => pub)
      .reverse();
  }

  /** Verify the hash chain end to end. */
  verify(): { ok: boolean; brokenAt?: number } {
    const all = this.readAll();
    let prev = '0'.repeat(64);
    for (let i = 0; i < all.length; i++) {
      const { hash, ...base } = all[i]!;
      if (base.prevHash !== prev || sha256(JSON.stringify(base)) !== hash) return { ok: false, brokenAt: i };
      prev = hash;
    }
    return { ok: true };
  }
}
