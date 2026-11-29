import { test, expect } from '@playwright/test';
import { GRADE } from '../src/world/envelope.js';
async function start(p) {
  await p.goto('/?qa=1');
  await p.locator('#start').click();
  await p.waitForFunction(() => window.__visit.ready());
  await p.evaluate(() => window.__visit.freeze());
}
test('R2: circuito esterno chiuso percorso con W, nessuna porta aperta, ritorno alla piazza', async ({
  page: p,
}) => {
  await start(p);
  for (const [x, z] of [
    [0, 19.35],
    [32.3, 19.35],
    [32.3, -51.8],
    [-32.4, -51.8],
    [-32.4, 19.35],
    [0, 19.35],
    [0, 14.3],
  ]) {
    const q = await p.evaluate(() => window.__visit.state().p),
      dx = x - q.x,
      dz = z - q.z;
    await p.evaluate((y) => window.__visit.look(y), Math.atan2(-dx, -dz));
    await p.keyboard.down('w');
    await p.evaluate((n) => window.__visit.step(n), Math.round(Math.hypot(dx, dz) / (3.35 / 60)));
    await p.keyboard.up('w');
    const state = await p.evaluate(() => window.__visit.state());
    expect(Math.hypot(state.p.x - x, state.p.z - z)).toBeLessThan(0.12);
    expect(state.p.y).toBe(GRADE);
    expect(state.where.id).toBe('esterno');
    expect(state.doors.every((d) => d.amount === 0)).toBe(true);
  }
});
test('R2: fasce opache vere al raycast, posizioni e normali finite', async ({ page: p }) => {
  await start(p);
  const q = await p.evaluate(() => window.__visit.skinCheck());
  expect(q.misses).toEqual([]);
  expect(q.samples).toBe(64);
  expect(q.nonFinite).toBe(0);
  expect(q.vertices).toBeGreaterThan(4000);
});
test('R3: galleria di corte, documento, prospetto e illustrazione', async ({ page: p }) => {
  await p.goto('/');
  await expect(p.locator('#slideTag')).toHaveText('CORTE 3D · R3');
  await p.locator('#next').click();
  await expect(p.locator('#slideTag')).toHaveText('ARCHIVIO · 1936');
  await p.locator('#next').click();
  await expect(p.locator('#slideName')).toHaveText('Il prospetto visitabile');
  await p.locator('#next').click();
  await expect(p.locator('#slideName')).toHaveText('La cartolina illustrata');
  await p.locator('#next').click();
  await expect(p.locator('#slideNum')).toHaveText('TAV. 01 / 04');
});
