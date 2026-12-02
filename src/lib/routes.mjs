/**
 * Hash-based routes so every view has a shareable link that works on static hosting.
 * Format: #/<view> or #/<view>/<id>. Unknown or malformed hashes fall back to home.
 */
const SAFE = /^[a-z0-9][a-z0-9-]{0,80}$/;

export function parseRoute(hash, knownViews) {
  const raw = String(hash || '').replace(/^#\/?/, '');
  const [view, id, ...rest] = raw.split('/');
  if (!view || rest.length || !SAFE.test(view) || !knownViews.has(view)) return { view: 'home' };
  if (id === undefined || id === '') return { view };
  if (!SAFE.test(id)) return { view };
  return { view, id };
}

export function formatRoute(view, id) {
  if (!SAFE.test(view)) return '#/';
  if (view === 'home') return '#/';
  return id && SAFE.test(id) ? `#/${view}/${id}` : `#/${view}`;
}
