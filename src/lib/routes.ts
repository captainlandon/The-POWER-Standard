/**
 * URL routing for The POWER Standard.
 *
 * Every view and every record gets a stable, shareable address so records can
 * be linked, cited, bookmarked, and indexed. Pure functions only — no
 * framework dependency — so the mapping is unit-tested and reusable by the
 * server (e.g. for sitemaps) and by other hub spokes.
 */

export type ViewName =
  | 'home'
  | 'problems'
  | 'problem-detail'
  | 'institutions'
  | 'institution-detail'
  | 'people'
  | 'actor-detail'
  | 'commitments'
  | 'commitment-detail'
  | 'evidence'
  | 'compare'
  | 'methodology'
  | 'atlas-preview'
  | 'dashboard-preview'
  | 'plan-builder'
  | 'mandate-ledger'
  | 'flourishing'
  | 'ethics'
  | 'civic-wire'
  | 'research-api'
  | 'power-learn'
  | 'case-dc-housing'
  | 'not-found';

export interface Route {
  view: ViewName;
  /** Record id for detail views, or evidence id for /evidence/:id. */
  id?: string;
}

/** Collection views and their paths. Detail views live at `${path}/:id`. */
const STATIC_PATHS: Record<Exclude<ViewName, 'problem-detail' | 'institution-detail' | 'actor-detail' | 'commitment-detail' | 'not-found'>, string> = {
  home: '/',
  problems: '/problems',
  institutions: '/institutions',
  people: '/people',
  commitments: '/commitments',
  evidence: '/evidence',
  compare: '/compare',
  methodology: '/methodology',
  'atlas-preview': '/atlas',
  'dashboard-preview': '/dashboard',
  'plan-builder': '/plans/builder',
  'mandate-ledger': '/mandate-ledger',
  flourishing: '/flourishing',
  ethics: '/ethics',
  'civic-wire': '/civic-wire',
  'research-api': '/research-api',
  'power-learn': '/learn',
  'case-dc-housing': '/cases/dc-housing',
};

const DETAIL_PATHS: Record<'problem-detail' | 'institution-detail' | 'actor-detail' | 'commitment-detail', { base: string; collection: ViewName }> = {
  'problem-detail': { base: '/problems', collection: 'problems' },
  'institution-detail': { base: '/institutions', collection: 'institutions' },
  'actor-detail': { base: '/people', collection: 'people' },
  'commitment-detail': { base: '/commitments', collection: 'commitments' },
};

const SAFE_ID = /^[A-Za-z0-9._~-]{1,160}$/;

export function isSafeId(id: string): boolean {
  return SAFE_ID.test(id);
}

/** Build the path for a view (and record id, for detail views and evidence). */
export function routeToPath(view: string, id?: string): string {
  if (view in DETAIL_PATHS) {
    const d = DETAIL_PATHS[view as keyof typeof DETAIL_PATHS];
    if (!id) return d.base;
    return `${d.base}/${encodeURIComponent(id)}`;
  }
  if (view === 'evidence' && id) return `/evidence/${encodeURIComponent(id)}`;
  const p = STATIC_PATHS[view as keyof typeof STATIC_PATHS];
  return p ?? '/';
}

/** Parse a pathname into a route. Unknown paths map to 'not-found'. */
export function pathToRoute(pathname: string): Route {
  let path = pathname.split(/[?#]/)[0] || '/';
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  if (path === '' || path === '/index.html') path = '/';

  for (const [view, p] of Object.entries(STATIC_PATHS)) {
    if (p === path) return { view: view as ViewName };
  }

  const segments = path.split('/').filter(Boolean);
  if (segments.length === 2) {
    const [base, rawId] = segments as [string, string];
    let id: string;
    try {
      id = decodeURIComponent(rawId);
    } catch {
      return { view: 'not-found' };
    }
    if (!isSafeId(id)) return { view: 'not-found' };
    if (base === 'evidence') return { view: 'evidence', id };
    for (const [view, d] of Object.entries(DETAIL_PATHS)) {
      if (d.base === `/${base}`) return { view: view as ViewName, id };
    }
  }
  return { view: 'not-found' };
}

/** The collection a detail view belongs to (for "back" navigation). */
export function collectionOf(view: ViewName): ViewName | undefined {
  return (DETAIL_PATHS as Record<string, { collection: ViewName }>)[view]?.collection;
}

const TITLES: Partial<Record<ViewName, string>> = {
  home: 'The POWER Standard',
  problems: 'Public Problems',
  institutions: 'Institutions & Authority',
  people: 'Public Actors',
  commitments: 'Commitments',
  evidence: 'Evidence Archive',
  compare: 'Compare Plans',
  methodology: 'Methodology & Corrections',
  'atlas-preview': 'Atlas (Preview)',
  'dashboard-preview': 'My Civic Dashboard (Preview)',
  'plan-builder': 'POWER Plan Builder',
  'mandate-ledger': 'Mandate Ledger',
  flourishing: 'Flourishing Outcomes',
  ethics: 'Ethics & Money Signals',
  'civic-wire': 'Civic Wire',
  'research-api': 'Research API',
  'power-learn': 'POWER Learn',
  'case-dc-housing': 'Public Case: DC Housing',
  'not-found': 'Record not found',
};

export function documentTitle(view: ViewName, recordTitle?: string): string {
  const base = recordTitle ?? TITLES[view] ?? 'The POWER Standard';
  return base === 'The POWER Standard' ? base : `${base} | The POWER Standard`;
}

/** Every static path, for sitemaps and link checking. */
export function allStaticPaths(): string[] {
  return Object.values(STATIC_PATHS);
}
