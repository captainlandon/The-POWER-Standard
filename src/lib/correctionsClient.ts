/**
 * Corrections client: submissions go to the server review queue and are also
 * kept in this browser so a submitter can see their own pending corrections
 * after a reload, even if the server is unreachable.
 */
import type { CorrectionSubmission } from '../types/power';

const STORAGE_KEY = 'power.corrections.v1';
const MAX_LOCAL = 50;

function safeStorage(): Storage | undefined {
  try {
    return typeof window !== 'undefined' ? window.localStorage : undefined;
  } catch {
    return undefined;
  }
}

export function loadLocalCorrections(): CorrectionSubmission[] {
  const s = safeStorage();
  if (!s) return [];
  try {
    const parsed = JSON.parse(s.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(parsed) ? (parsed as CorrectionSubmission[]) : [];
  } catch {
    return [];
  }
}

function saveLocal(c: CorrectionSubmission) {
  const s = safeStorage();
  if (!s) return;
  try {
    // Never keep uploaded file contents or contact details in local storage.
    const { documentDataUrl: _d, submitterEmail: _e, ...rest } = c;
    const list = [rest as CorrectionSubmission, ...loadLocalCorrections().filter((x) => x.id !== c.id)].slice(0, MAX_LOCAL);
    s.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* storage full or blocked — server copy still applies */
  }
}

/** Submit to the server queue. Returns the stored record, or undefined if the server is unavailable. */
export async function submitCorrection(c: CorrectionSubmission): Promise<CorrectionSubmission | undefined> {
  const { documentDataUrl: _omit, ...payload } = c; // file contents are not uploaded in this release
  let saved: CorrectionSubmission | undefined;
  try {
    const res = await fetch('/api/corrections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const body = (await res.json()) as { correction?: CorrectionSubmission };
      saved = body.correction;
    }
  } catch {
    /* offline or server unavailable */
  }
  saveLocal(saved ?? c);
  return saved;
}
