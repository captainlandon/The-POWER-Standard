/**
 * Resolve an evidence record by id across one or more stores.
 *
 * Returns null when no record matches. Callers must show an explicit
 * "evidence unavailable" state. Never substitute another record: showing the
 * wrong source under a claim is a misattribution, the most serious error an
 * accountability record can make.
 */
export function resolveEvidence(evidenceId, ...stores) {
  if (typeof evidenceId !== 'string' || evidenceId.length === 0) return null;
  for (const store of stores) {
    if (!Array.isArray(store)) continue;
    const found = store.find((item) => item && item.id === evidenceId);
    if (found) return found;
  }
  return null;
}
