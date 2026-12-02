import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allStaticPaths, collectionOf, documentTitle, pathToRoute, routeToPath } from '../src/lib/routes';

test('every static path round-trips', () => {
  for (const p of allStaticPaths()) {
    const r = pathToRoute(p);
    assert.notEqual(r.view, 'not-found', p);
    assert.equal(routeToPath(r.view, r.id), p);
  }
});

test('detail routes round-trip with ids', () => {
  const cases: [string, string][] = [
    ['problem-detail', 'housing-affordability'],
    ['institution-detail', 'dc-council'],
    ['actor-detail', 'muriel-bowser'],
    ['commitment-detail', 'comm-housing-36k'],
  ];
  for (const [view, id] of cases) {
    const path = routeToPath(view, id);
    assert.deepEqual(pathToRoute(path), { view, id });
  }
  assert.equal(routeToPath('commitment-detail', 'comm-housing-36k'), '/commitments/comm-housing-36k');
});

test('evidence permalinks', () => {
  assert.equal(routeToPath('evidence', 'ev-dc-home-rule-act'), '/evidence/ev-dc-home-rule-act');
  assert.deepEqual(pathToRoute('/evidence/ev-dc-home-rule-act'), { view: 'evidence', id: 'ev-dc-home-rule-act' });
  assert.deepEqual(pathToRoute('/evidence'), { view: 'evidence' });
});

test('trailing slashes, query strings, and hashes are tolerated', () => {
  assert.deepEqual(pathToRoute('/commitments/'), { view: 'commitments' });
  assert.deepEqual(pathToRoute('/commitments/comm-housing-36k?ref=x#top'), { view: 'commitment-detail', id: 'comm-housing-36k' });
  assert.deepEqual(pathToRoute(''), { view: 'home' });
  assert.deepEqual(pathToRoute('/index.html'), { view: 'home' });
});

test('unknown or unsafe paths are not-found', () => {
  assert.equal(pathToRoute('/nope').view, 'not-found');
  assert.equal(pathToRoute('/commitments/a/b').view, 'not-found');
  assert.equal(pathToRoute('/commitments/%3Cscript%3E').view, 'not-found');
  assert.equal(pathToRoute('/commitments/%E0%A4%A').view, 'not-found', 'malformed URI encoding');
});

test('collections and titles', () => {
  assert.equal(collectionOf('commitment-detail'), 'commitments');
  assert.equal(documentTitle('home'), 'The POWER Standard');
  assert.equal(documentTitle('commitments'), 'Commitments | The POWER Standard');
  assert.equal(documentTitle('commitment-detail', 'Housing'), 'Housing | The POWER Standard');
});
