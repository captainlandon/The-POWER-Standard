/**
 * Record identity and citation.
 *
 * Global IDs (`power:<type>:<id>`) let other hub spokes — Prism, Panoptica,
 * Standing, the Witness Ledger, Disco, and the Civic Ledger Core — refer to a
 * POWER record unambiguously. Citations always carry the record's data status
 * so demonstration material can never be cited as verified fact.
 */
import { COMMITMENTS, EVIDENCE_STORE, INSTITUTIONS, PUBLIC_ACTORS, PUBLIC_PROBLEMS } from '../data/mockData';
import { DC_HOUSING_CASE_SOURCES } from '../data/cases';
import { routeToPath, type ViewName } from './routes';

export type PowerRecordType = 'problem' | 'institution' | 'actor' | 'commitment' | 'evidence';

export const VIEW_TO_RECORD_TYPE: Partial<Record<ViewName, PowerRecordType>> = {
  'problem-detail': 'problem',
  'institution-detail': 'institution',
  'actor-detail': 'actor',
  'commitment-detail': 'commitment',
  evidence: 'evidence',
};

export function toPowerId(type: PowerRecordType, id: string): string {
  return `power:${type}:${id}`;
}

export function parsePowerId(globalId: string): { type: PowerRecordType; id: string } | undefined {
  const m = /^power:(problem|institution|actor|commitment|evidence):([A-Za-z0-9._~-]{1,160})$/.exec(globalId);
  return m ? { type: m[1] as PowerRecordType, id: m[2]! } : undefined;
}

export interface RecordSummary {
  type: PowerRecordType;
  id: string;
  globalId: string;
  title: string;
  dataStatus: string;
  lastVerifiedDate?: string;
  path: string;
}

type AnyRecord = { id: string; title?: string; name?: string; dataStatus?: string; lastVerifiedDate?: string };

function collectionFor(type: PowerRecordType): AnyRecord[] {
  switch (type) {
    case 'problem':
      return PUBLIC_PROBLEMS as unknown as AnyRecord[];
    case 'institution':
      return INSTITUTIONS as unknown as AnyRecord[];
    case 'actor':
      return PUBLIC_ACTORS as unknown as AnyRecord[];
    case 'commitment':
      return COMMITMENTS as unknown as AnyRecord[];
    case 'evidence':
      return [...DC_HOUSING_CASE_SOURCES, ...EVIDENCE_STORE] as unknown as AnyRecord[];
  }
}

const DETAIL_VIEW: Record<PowerRecordType, ViewName> = {
  problem: 'problem-detail',
  institution: 'institution-detail',
  actor: 'actor-detail',
  commitment: 'commitment-detail',
  evidence: 'evidence',
};

/** Look up a record by type and id. Returns undefined if it does not exist. */
export function findRecord(type: PowerRecordType, id: string): RecordSummary | undefined {
  const rec = collectionFor(type).find((r) => r.id === id);
  if (!rec) return undefined;
  return {
    type,
    id,
    globalId: toPowerId(type, id),
    title: rec.title ?? rec.name ?? id,
    dataStatus: rec.dataStatus ?? 'Unspecified data status',
    lastVerifiedDate: rec.lastVerifiedDate,
    path: routeToPath(DETAIL_VIEW[type], id),
  };
}

export function recordExists(type: PowerRecordType, id: string): boolean {
  return collectionFor(type).some((r) => r.id === id);
}

/**
 * Plain-text citation. Always states the data status; demo records are
 * explicitly marked so they cannot be cited as verified fact.
 */
export function formatCitation(r: RecordSummary, origin: string, accessed: Date = new Date()): string {
  const url = `${origin.replace(/\/$/, '')}${r.path}`;
  const date = accessed.toISOString().slice(0, 10);
  const verified = r.lastVerifiedDate ? ` Last verified ${r.lastVerifiedDate}.` : '';
  return (
    `The POWER Standard. "${r.title}." Record ${r.globalId}. ` +
    `Data status: ${r.dataStatus}.${verified} Accessed ${date}. ${url}`
  );
}

/** Machine-readable citation (CSL-JSON-like) for reference managers and spokes. */
export function citationJson(r: RecordSummary, origin: string, accessed: Date = new Date()) {
  return {
    id: r.globalId,
    type: 'dataset',
    title: r.title,
    publisher: 'The POWER Standard',
    URL: `${origin.replace(/\/$/, '')}${r.path}`,
    accessed: accessed.toISOString().slice(0, 10),
    note: `Data status: ${r.dataStatus}`,
  };
}
