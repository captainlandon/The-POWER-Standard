/**
 * Source Spectrum: shows who covered a public issue, how, and who did not.
 *
 * Design rules (see docs/sources/SOURCE_SPECTRUM.md):
 * - Outlets are described (category, funding, ownership), never rated. No trust score,
 *   bias score or aggregate ranking exists anywhere in this module.
 * - Primary records anchor every issue. News coverage is context, not evidence of fact.
 * - Funding that could shape framing (state funding, single-owner control) is labelled.
 * - A category with no collected coverage is reported as a gap, never silently omitted.
 * - Nothing here fetches a URL or calls a model. Inputs are supplied and reviewed by people.
 */

export const SPECTRUM_CATEGORIES = Object.freeze([
  { id: 'primary-record', label: 'Primary records', question: 'What does the official record itself say?' },
  { id: 'wire', label: 'Wire services', question: 'What did the services most other outlets build on report?' },
  { id: 'national-commercial', label: 'National commercial', question: 'How did large commercial outlets frame it?' },
  { id: 'public-media', label: 'Public and nonprofit media', question: 'How did publicly funded or nonprofit newsrooms frame it?' },
  { id: 'independent', label: 'Independent and reader-funded', question: 'What did audience-funded outlets outside the large companies emphasise?' },
  { id: 'international', label: 'International', question: 'How is the issue seen from outside the United States?' },
  { id: 'local', label: 'Local and community', question: 'What did outlets closest to the people affected report?' },
  { id: 'trade', label: 'Policy and trade press', question: 'What did specialist outlets explain about mechanics and process?' },
  { id: 'stakeholder', label: 'Stakeholder statements', question: 'What did affected groups, advocates and officials say in their own words?' },
]);

const CATEGORY_IDS = new Set(SPECTRUM_CATEGORIES.map((c) => c.id));
const FUNDING = new Set(['commercial', 'public', 'state', 'nonprofit', 'reader-funded', 'cooperative', 'government-record', 'mixed', 'unknown']);
const FORBIDDEN_FIELDS = ['score', 'rating', 'trustScore', 'biasScore', 'reliability', 'rank', 'grade'];

/** Validate one outlet description. Throws on anything that would turn description into rating. */
export function validateOutlet(outlet) {
  const problems = [];
  if (!outlet || typeof outlet !== 'object') throw new TypeError('Outlet must be an object');
  if (!outlet.id || !outlet.name) problems.push('MISSING_IDENTITY');
  if (!CATEGORY_IDS.has(outlet.category)) problems.push('UNKNOWN_CATEGORY');
  if (!FUNDING.has(outlet.funding)) problems.push('UNKNOWN_FUNDING');
  if (outlet.funding === 'state' && !outlet.fundingNote) problems.push('STATE_FUNDING_UNLABELLED');
  for (const field of FORBIDDEN_FIELDS) if (field in outlet) problems.push(`RATING_FIELD:${field}`);
  if (outlet.url && !/^https:\/\//.test(outlet.url)) problems.push('INSECURE_URL');
  return problems;
}

/**
 * Build the per-issue coverage map.
 * @param {{issue: {id:string,title:string}, outlets: object[], coverage: object[]}} input
 * coverage items: { outletId, url, date, headline?, framing?, claims?: string[] }
 */
export function buildCoverageMap({ issue, outlets, coverage }) {
  if (!issue?.id) throw new TypeError('Issue id required');
  const byId = new Map();
  for (const o of outlets) {
    const problems = validateOutlet(o);
    if (problems.length) throw new Error(`Outlet ${o?.id ?? '?'} invalid: ${problems.join(', ')}`);
    byId.set(o.id, o);
  }

  const rejected = [];
  const accepted = [];
  for (const item of coverage) {
    const outlet = byId.get(item.outletId);
    const reasons = [];
    if (!outlet) reasons.push('UNKNOWN_OUTLET');
    if (!item.url || !/^https:\/\//.test(item.url)) reasons.push('MISSING_OR_INSECURE_URL');
    if (!item.date || Number.isNaN(Date.parse(item.date))) reasons.push('MISSING_DATE');
    for (const field of FORBIDDEN_FIELDS) if (field in item) reasons.push(`RATING_FIELD:${field}`);
    if (reasons.length) rejected.push({ item, reasons });
    else accepted.push({ ...item, outlet });
  }

  const categories = SPECTRUM_CATEGORIES.map((category) => {
    const items = accepted.filter((i) => i.outlet.category === category.id);
    return { ...category, items, gap: items.length === 0 };
  });

  // Claims raised by only one category are surfaced so readers can see what others left out.
  const claimCategories = new Map();
  for (const i of accepted) for (const claim of i.claims ?? []) {
    const key = claim.trim().toLowerCase();
    if (!claimCategories.has(key)) claimCategories.set(key, { claim: claim.trim(), categories: new Set() });
    claimCategories.get(key).categories.add(i.outlet.category);
  }
  const claims = [...claimCategories.values()].map((c) => {
    const inPrimary = c.categories.has('primary-record');
    return {
      claim: c.claim,
      categories: [...c.categories],
      // Only news and stakeholder coverage can "leave something out"; the primary record is the anchor.
      raisedByOneCategoryOnly: !inPrimary && c.categories.size === 1,
      // A claim found in a linked primary record is anchored there; anything else proves only that it was reported.
      status: inPrimary ? 'In the primary record' : 'Reported, not established',
    };
  });

  const hasPrimary = !categories.find((c) => c.id === 'primary-record').gap;
  return {
    issue,
    categories,
    gaps: categories.filter((c) => c.gap).map((c) => c.id),
    claims,
    rejected,
    anchoredInPrimaryRecord: hasPrimary,
    publicationStatus: hasPrimary ? 'draft' : 'blocked: no primary record',
  };
}
