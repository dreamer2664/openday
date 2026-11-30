import test from 'node:test';
import assert from 'node:assert/strict';
import { loadVisit, safePose, parseRoute, addTime, bestTimes } from '../src/visit/state.js';
import { tourPose, TOUR_SECONDS } from '../src/visit/tour.js';
import { createSimulation } from '../src/game/physics.js';
import { where } from '../src/world/layout.js';
const memory = () => {
  const m = new Map();
  globalThis.localStorage = {
    getItem: (k) => m.get(k),
    setItem: (k, v) => m.set(k, v),
    removeItem: (k) => m.delete(k),
  };
  return m;
};
test('migrazione, date, diario letterale, codice stabile e ripristino selettivo', () => {
  const m = memory();
  m.set('casardi-arcade.book.1', '["classico","<img>"]');
  m.set('autre', '123');
  const a = loadVisit();
  assert.deepEqual([...a.ids], ['classico']);
  assert(a.collect('umane'));
  a.data.notes.umane = '<img onerror=x>';
  a.data.name = 'Ada';
  const stamp = a.data.at.umane;
  a.save();
  const b = loadVisit();
  assert(!b.collect('umane'));
  assert.equal(b.data.at.umane, stamp);
  assert.equal(b.data.notes.umane, '<img onerror=x>');
  assert.equal(b.data.code, a.data.code);
  b.clear();
  assert.equal(m.get('autre'), '123');
  assert.equal(loadVisit().ids.size, 0);
});
test('storage inaccessible or corrupt never prevents playing; input bounded', () => {
  const m = memory();
  m.set('casardi.8bit.state', '{');
  assert.equal(loadVisit().ids.size, 0);
  m.set(
    'casardi.8bit.state',
    JSON.stringify({
      notes: { musica: 'a'.repeat(250) },
      name: 'x'.repeat(27),
      p: { x: 999 },
      stamps: ['musica'],
      at: { musica: 1e300 },
    }),
  );
  const b = loadVisit();
  assert.equal(b.data.name.length, 20);
  assert.equal(b.data.notes.musica.length, 200);
  assert.equal(b.data.p, null);
  assert(Number.isFinite(new Date(b.data.at.musica).valueOf()));
  delete globalThis.localStorage;
  assert.doesNotThrow(() => loadVisit().collect('classico'));
  assert.equal(safePose({}), null);
});
test('only app routes or safe home; leaderboard excludes expired times and keeps 5', () => {
  for (const q of [
    '/',
    '/visita',
    '/visita/scala',
    '/visita/segreta',
    '/hoops',
    '/hoops/1v1',
    '/illustrata',
    '/guida',
  ])
    assert.equal(parseRoute('#' + q), q);
  for (const q of ['#//etc', '#/hoops/<img>', '#/foo']) assert.equal(parseRoute(q), '/');
  memory();
  for (const n of [100, 601, 820, 390, 210, 880, 449, -1, 180000, 230000]) addTime(n);
  assert.deepEqual(bestTimes(), [100, 210, 390, 449, 601]);
});
test('tour lasts four minutes, visits five stops; reduced motion is actually still between cuts', () => {
  assert.equal(TOUR_SECONDS, 240);
  const names = new Set();
  for (let t = 0; t <= 240; t += 0.5) {
    const { chapter, p } = tourPose(t);
    names.add(chapter[1]);
    assert(
      Object.entries(p)
        .filter(([k]) => k !== 'annex')
        .every(([, v]) => Number.isFinite(v)),
    );
  }
  assert.equal(names.size, 5);
  assert.deepEqual(tourPose(82, true).p, tourPose(139, true).p);
  assert.equal(where(tourPose(158).p).id, 'musica');
  assert.equal(where(tourPose(234).p).id, 'palestra');
});
test('fold-out gyms: walk, collide with wall/bleachers, keep level, return to main physics', () => {
  const s = createSimulation();
  Object.assign(s.p, { x: 0, y: 0, z: 1, annex: 'palestra' });
  s.move(20, 0);
  assert(s.p.x < 5.47 && s.p.x > 5.2);
  s.move(0, -20);
  assert(s.p.z > -5.59 && s.p.z < -5.2);
  assert.equal(s.p.y, 0);
  s.p.annex = 'segreta';
  s.move(12, 0);
  assert(s.p.x > 7.4 && s.p.x < 7.62);
});
test('contrasto WCAG reale dei pigmenti testuali su carta (CI, non solo screenshot)', async () => {
  const { readFile } = await import('node:fs/promises');
  const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  function lum(k) {
    const hex = css.match(new RegExp('--' + k + '\\s*:\\s*#([a-f0-9]{6})', 'i'))[1];
    return hex
      .match(/../g)
      .map((x) => parseInt(x, 16) / 255)
      .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
      .reduce((v, x, i) => v + x * [0.2126, 0.7152, 0.0722][i], 0);
  }
  for (const k of ['ink', 'muted', 'coral-ink', 'gold-ink', 'green-ink'])
    assert((lum('paper') + 0.05) / (lum(k) + 0.05) >= 4.5, k);
});
