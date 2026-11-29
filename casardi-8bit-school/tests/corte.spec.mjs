import { test, expect } from '@playwright/test';
const state = (p) => p.evaluate(() => window.__visit.state());
const tick = (p, n) => p.evaluate((n) => window.__visit.step(n), n);
const face = (p, y, d = 0) => p.evaluate(([y, d]) => window.__visit.look(y, d), [y, d]);
async function start(p, mode = '#start') {
  await p.goto('/?qa=1');
  await p.locator(mode).click();
  await p.waitForFunction(() => window.__visit?.ready());
  await p.evaluate(() => window.__visit.freeze());
}
async function go(p, x, z) {
  const q = (await state(p)).p,
    dx = x - q.x,
    dz = z - q.z;
  await face(p, Math.atan2(-dx, -dz));
  await p.keyboard.down('w');
  await tick(p, Math.round(Math.hypot(dx, dz) / (3.35 / 60)));
  await p.keyboard.up('w');
  const v = (await state(p)).p;
  expect(Math.hypot(v.x - x, v.z - z), `tappa ${x},${z}; arrivo ${v.x},${v.z}`).toBeLessThan(0.09);
}
async function use(p, id) {
  expect((await state(p)).selected).toBe(id);
  await p.keyboard.press('e');
  await tick(p, 52);
}
test('R3: visita continua piazza → corte → loggia → carillon → palco → piazza, senza fixture di posizione', async ({
  page: p,
}) => {
  test.setTimeout(90000);
  const e = [];
  p.on('pageerror', (v) => e.push(v.message));
  await start(p);
  await go(p, 0, 10.34);
  await face(p, 0);
  await use(p, 'd-fronte');
  await go(p, 0, 5.1);
  await go(p, 2.65, 5.1);
  await go(p, 2.65, -5.68);
  await face(p, 0);
  await use(p, 'd-corte');
  await go(p, 2.65, -13.95);
  expect((await state(p)).where.id).toBe('corte');
  await go(p, 0.0, -23.2);
  await go(p, -16.3, -25.05);
  await go(p, -23.5, -25.05);
  await go(p, -26.5, -25.13);
  await face(p, Math.PI);
  await use(p, 'leggicorte');
  await expect(p.locator('#dialogTitle')).toHaveText('Il portico');
  await p.locator('[data-readnext]').click();
  await expect(p.locator('#dialogTitle')).toHaveText('La tessera');
  await p.locator('#close').click();
  await go(p, -20.35, -25.05);
  await go(p, 0, -25.05);
  await go(p, 20.52, -23.0);
  await go(p, 23.4, -23.7);
  await face(p, Math.PI);
  await use(p, 'suonacorte');
  for (const n of [0, 1, 2]) await p.locator(`[data-courtnote="${n}"]`).click();
  await expect(p.locator('.reply')).toContainText('Do · Mi · Sol');
  await p.locator('#close').click();
  await go(p, 20.1, -23.7);
  await go(p, 12, -23.7);
  await go(p, 4.6, -31.8);
  await go(p, 3.6, -42.71);
  expect((await state(p)).where.id).toBe('palco');
  await face(p, 0);
  await use(p, 'palcocorte');
  await tick(p, 60);
  expect((await state(p)).curtain.amount).toBe(0);
  await use(p, 'palcocorte');
  await tick(p, 60);
  expect((await state(p)).curtain.amount).toBe(1);
  await go(p, 3.6, -31);
  await go(p, 2.65, -12.15);
  await go(p, 2.65, 5.1);
  await go(p, 0, 5.1);
  await go(p, 0, 12.0);
  expect((await state(p)).where.id).toBe('esterno');
  expect(e).toEqual([]);
});
test('R3: belvedere raggiunto per la scala, veduta sulla corte, parapetto e rientro', async ({
  page: p,
}) => {
  await start(p);
  await go(p, 0, 10.34);
  await face(p, 0);
  await use(p, 'd-fronte');
  await go(p, 0, -6.8);
  await go(p, 0, -11.5);
  expect((await state(p)).where.id).toBe('terrazza');
  await face(p, 0);
  await p.keyboard.down('w');
  await tick(p, 85);
  await p.keyboard.up('w');
  const v = (await state(p)).p;
  expect(v.y).toBe(4.2);
  expect(v.z).toBeGreaterThan(-12.1);
  await p.keyboard.press('g');
  await expect(p.locator('.courtGuide')).toContainText('SEI QUI');
  await p.locator('#close').click();
  await go(p, 0, -6.28);
  await go(p, 0, 11.9);
  expect((await state(p)).where.id).toBe('esterno');
});
test('R3: partenza touch nella corte, joystick e ripresa dalla stessa posizione', async ({
  browser,
}) => {
  const ctx = await browser.newContext({
    baseURL: 'http://127.0.0.1:4173',
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  try {
    const p = await ctx.newPage();
    await p.goto('/?qa=1');
    await p.locator('#startCourt').tap();
    await p.waitForFunction(() => window.__visit.ready());
    await p.evaluate(() => window.__visit.freeze());
    expect((await state(p)).where.id).toBe('corte');
    const s = (await state(p)).p;
    const cd = await ctx.newCDPSession(p),
      b = await p.locator('#stick').boundingBox(),
      x = b.x + b.width / 2,
      y = b.y + b.height / 2;
    await cd.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x, y, id: 1 }],
    });
    await cd.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x, y: y - 34, id: 1 }],
    });
    await tick(p, 85);
    await cd.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    const q = (await state(p)).p;
    expect(q.z).toBeLessThan(s.z - 3);
    await p.locator('[data-action=map]').tap();
    await expect(p.locator('.courtGuide')).toContainText('SEI QUI');
    await p.locator('#close').tap();
    await p.locator('.backLink').tap();
    await expect(p.locator('#startCourt')).toBeHidden();
    await p.locator('#start').tap();
    await p.waitForFunction(() => window.__visit.ready());
    expect((await state(p)).p).toEqual(q);
  } finally {
    await ctx.close();
  }
});
