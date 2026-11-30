import { auditDialog } from './a11y-helper.mjs';
import { GRADE } from '../src/world/envelope.js';
import { test, expect } from '@playwright/test';
const state = (p) => p.evaluate(() => window.__visit.state());
const tick = (p, n) => p.evaluate((n) => window.__visit.step(n), n);
async function start(p) {
  await p.goto('/?qa');
  await p.locator('#start').click();
  await p.waitForFunction(() => window.__visit.ready());
  await p.evaluate(() => window.__visit.freeze());
}
async function pressTicks(p, code, n) {
  await p.keyboard.down(code);
  await tick(p, n);
  await p.keyboard.up(code);
}
// Only the clock is accelerated: all movement/turns in the continuous tour use actual key events.
async function face(p, a) {
  const v = (await state(p)).p;
  const d = Math.atan2(Math.sin(a - v.yaw), Math.cos(a - v.yaw));
  const n = Math.round(Math.abs(d) / (1.65 / 60));
  if (n) await pressTicks(p, d > 0 ? 'j' : 'l', n);
}
async function go(p, x, z) {
  for (let pass = 0; pass < 3; pass++) {
    const q = (await state(p)).p;
    const dx = x - q.x,
      dz = z - q.z,
      dist = Math.hypot(dx, dz);
    if (dist < 0.067) return;
    await face(p, Math.atan2(-dx, -dz));
    await pressTicks(p, 'w', Math.max(1, Math.round(dist / (3.35 / 60))));
  }
  const q = (await state(p)).p;
  expect(
    Math.hypot(q.x - x, q.z - z),
    `destinazione ${x},${z}; arrivo ${q.x.toFixed(2)},${q.z.toFixed(2)}`,
  ).toBeLessThan(0.1);
}
async function door(p, id, how = 'key') {
  expect((await state(p)).selected).toBe(id);
  if (how === 'click') {
    const b = await p.locator('#view').boundingBox();
    await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
  } else await p.keyboard.press('e');
  await tick(p, 46);
  expect((await state(p)).doors.find((d) => d.id === id).amount).toBe(1);
}
async function answer(p, id, n) {
  expect((await state(p)).selected).toBe(id);
  await p.keyboard.press('e');
  await expect(p.locator('#modal')).toBeVisible();
  if (id === 'classico') {
    await p.locator('[data-answer="1"]').click();
    await expect(p.getByText(/Riprova:/)).toBeVisible();
  }
  await p.locator(`[data-answer="${n}"]`).click();
  await expect(p.getByText('Timbro raccolto.', { exact: true })).toBeVisible();
  await p.locator('[data-action="dismiss"]').last().click();
}
function errors(p) {
  const a = [];
  p.on('pageerror', (e) => a.push(e.message));
  p.on('console', (m) => {
    if (m.type() === 'error') a.push(m.text());
  });
  p.on('response', (r) => {
    if (r.status() >= 400) a.push(`${r.status()} ${new URL(r.url()).pathname}`);
  });
  p.on('requestfailed', (r) => a.push(r.failure()?.errorText));
  return a;
}
test('titolo, galleria, manuale, schede, audio e taccuino', async ({ page: p }) => {
  const e = errors(p);
  await p.goto('/');
  await expect(p.locator('h1:visible')).toHaveAccessibleName('CASARDI — 8-BIT SCHOOL');
  await p.locator('#next').click();
  await expect(p.locator('#slideTag')).toContainText('1936');
  await p.locator('#prev').click();
  await p.locator('nav [data-action="help"]').click();
  await expect(p.locator('#dialogTitle')).toHaveText('Come si gioca');
  await p.keyboard.press('Escape');
  await p.locator('.card').first().click();
  await expect(p.getByText(/Cerca il libro/)).toBeVisible();
  await p.locator('#close').click();
  await p.locator('.sound').click();
  await expect(p.locator('.sound')).toHaveAttribute('aria-pressed', 'true');
  await p.locator('nav [data-action="notebook"]').click();
  await expect(p.locator('.bookRow')).toHaveCount(3);
  expect(e).toEqual([]);
});
test('tour continuo: collisioni, cinque porte, tre timbri, salita, archivio, discesa e uscita', async ({
  page: p,
}) => {
  test.setTimeout(120000);
  const e = errors(p);
  await p.goto('/?qa');
  await p.locator('[data-action="race"]').click();
  await p.locator('[data-action="startRace"]').click();
  await p.waitForFunction(() => window.__visit.ready());
  await p.evaluate(() => window.__visit.freeze());
  expect(await p.locator('#view').evaluate((c) => !!c.getContext('webgl2'))).toBe(true);
  await go(p, 0, 10.34);
  await face(p, 0);
  await pressTicks(p, 'w', 86);
  expect((await state(p)).p.z).toBeGreaterThan(8.25);
  await pressTicks(p, 's', 33);
  await door(p, 'd-fronte', 'click');
  expect((await state(p)).selected).not.toBe('d-fronte');
  await p.keyboard.press('e');
  await tick(p, 5);
  expect((await state(p)).doors[0].target).toBe(1);
  // Approach and aim at the now edge-on moving leaf, not empty space.
  await go(p, 0, 8.74);
  await face(p, Math.atan2(1.17, 8.74 - 7.22));
  expect((await state(p)).selected).toBe('d-fronte');
  await p.keyboard.press('e');
  await tick(p, 47);
  expect((await state(p)).doors[0].amount).toBe(0);
  await face(p, 0);
  await door(p, 'd-fronte');
  await go(p, 0, 5.08);
  expect((await state(p)).where.id).toBe('atrio');
  await go(p, -2.75, 5.08);
  await go(p, -2.75, 3.7);
  await face(p, Math.PI / 2);
  await door(p, 'd-classico');
  await go(p, -6.4, 3.7);
  expect((await state(p)).where.id).toBe('classico');
  await go(p, -8.7, 3.55);
  await face(p, 0);
  await answer(p, 'classico', 0);
  await go(p, -6.4, 3.7);
  await go(p, -2.8, 3.7);
  await go(p, 2.8, 3.8);
  await go(p, 2.8, 2.9);
  await face(p, -Math.PI / 2);
  await door(p, 'd-umane');
  await go(p, 6.4, 2.9);
  await go(p, 8.7, 2.73);
  await face(p, 0);
  await answer(p, 'umane', 1);
  await go(p, 6.4, 2.9);
  await go(p, 2.8, 2.9);
  await go(p, 2.8, 4.3);
  await go(p, 0, 4.3);
  await face(p, 0);
  await go(p, 0, -0.8);
  expect((await state(p)).p.y).toBeGreaterThan(1.8);
  await go(p, 0, -6.35);
  expect((await state(p)).p.y).toBe(4.2);
  await go(p, -2.8, -6.35);
  await go(p, -2.8, -2.7);
  await face(p, Math.PI / 2);
  await door(p, 'd-musica');
  await go(p, -6.5, -2.7);
  await go(p, -8.45, -2.48);
  await face(p, Math.PI - 0.14);
  await answer(p, 'musica', 1);
  await expect(p.locator('#raceClock')).toContainText('Sfida completata');
  expect(
    await p.evaluate(() => JSON.parse(localStorage.getItem('casardi.8bit.times')).length),
  ).toBe(1);
  await go(p, -6.5, -2.7);
  await go(p, -2.8, -2.7);
  await go(p, -2.8, -6.3);
  await go(p, 2.8, -6.3);
  await go(p, 2.8, -2.4);
  await face(p, -Math.PI / 2);
  await door(p, 'd-archivio');
  await go(p, 6.5, -2.4);
  await go(p, 9.2, -2.1);
  await face(p, Math.PI);
  expect((await state(p)).selected).toBe('archivio');
  await p.keyboard.press('e');
  await expect(p.locator('#dialogTitle')).toHaveText('Una foto, un gioco');
  await p.locator('#close').click();
  await go(p, 6.5, -2.4);
  await go(p, 2.8, -2.4);
  await go(p, 2.8, -6.3);
  await go(p, 0, -6.3);
  await go(p, 0, 5.6);
  expect((await state(p)).p.y).toBe(0);
  await go(p, 0, 11.7);
  expect((await state(p)).where.id).toBe('esterno');
  expect((await state(p)).book.length).toBe(3);
  await p.keyboard.press('Escape');
  await expect(p.locator('#dialogTitle')).toHaveText('Visita in pausa');
  await p.reload();
  await expect(p.locator('#count')).toHaveText('3/3');
  expect(e).toEqual([]);
});
test('muro, mobile e angolo: camera e impedimenti di piano', async ({ page: p }) => {
  await start(p);
  const fixture = (v) => p.evaluate((v) => window.__visit.fixture(v), v);
  await fixture({ x: 3.5, z: 10, y: 0, yaw: 0, pitch: 0 });
  await pressTicks(p, 'w', 100);
  const v = (await state(p)).p;
  expect(v.z).toBeGreaterThan(8.6);
  expect(v.z).toBeLessThan(8.75);
  await fixture({ x: -10.65, z: -2.16, y: 0, yaw: 0, pitch: 0 });
  await pressTicks(p, 'w', 48);
  expect((await state(p)).p.z).toBeGreaterThan(-2.96);
  await pressTicks(p, 'd', 23);
  expect((await state(p)).p.x).toBeGreaterThan(-9.6);
});
for (const [w, h] of [
  [1920, 1080],
  [1366, 768],
  [1280, 720],
  [1024, 768],
  [768, 1024],
  [390, 844],
  [360, 800],
  [844, 390],
  [800, 360],
])
  test(`viewport ${w}x${h}: HUD, canvas, nessuno scroll laterale`, async ({ page: p }) => {
    const e = errors(p);
    await p.setViewportSize({ width: w, height: h });
    await start(p);
    const v = await p.evaluate(() => ({
      client: innerWidth,
      doc: document.documentElement.scrollWidth,
      stage: document.querySelector('#stage').getBoundingClientRect().height,
      cv: document.querySelector('#view').width,
    }));
    expect(v.doc).toBeLessThanOrEqual(v.client);
    expect(v.stage).toBeGreaterThan(225);
    expect(v.cv).toBeGreaterThan(125);
    expect(e).toEqual([]);
  });
for (const [width, height] of [
  [390, 844],
  [360, 800],
  [844, 390],
  [800, 360],
])
  test(`touch nativo ${width}x${height}: joystick, sguardo, A`, async ({ browser }) => {
    const ctx = await browser.newContext({
      baseURL: 'http://127.0.0.1:4173',
      viewport: { width, height },
      isMobile: true,
      hasTouch: true,
      deviceScaleFactor: 2,
    });
    try {
      const p = await ctx.newPage(),
        e = errors(p);
      await start(p);
      const cd = await ctx.newCDPSession(p),
        bb = await p.locator('#stick').boundingBox(),
        stage = await p.locator('#view').boundingBox();
      const ev = (type, points) =>
        cd.send('Input.dispatchTouchEvent', {
          type,
          touchPoints: points.map(([x, y, id]) => ({ x, y, id, radiusX: 3, radiusY: 3 })),
        });
      const x = bb.x + bb.width / 2,
        y = bb.y + bb.height / 2;
      await ev('touchStart', [[x, y, 1]]);
      await ev('touchMove', [[x, y - 32, 1]]);
      await tick(p, 72);
      await ev('touchEnd', []);
      expect((await state(p)).p.z).toBeLessThan(10.45);
      await expect(p.locator('#touchUse')).toBeVisible();
      await p.locator('#touchUse').tap();
      await tick(p, 42);
      expect((await state(p)).doors[0].amount).toBe(1);
      const tx = stage.x + stage.width * 0.7,
        ty = stage.y + stage.height * 0.55,
        v = (await state(p)).p.yaw;
      await ev('touchStart', [[tx, ty, 2]]);
      await ev('touchMove', [[tx - 35, ty + 12, 2]]);
      await ev('touchEnd', []);
      expect(Math.abs((await state(p)).p.yaw - v)).toBeGreaterThan(0.1);
      expect(e).toEqual([]);
    } finally {
      await ctx.close();
    }
  });
test('scala cliccabile: istruzione senza teletrasporto; menu pausa e disegno a riposo', async ({
  page: p,
}) => {
  await start(p);
  await p.evaluate(() => window.__visit.fixture({ x: 0, y: 0, z: 4.55, yaw: 0, pitch: 0 }));
  const before = await state(p);
  expect(before.selected).toBe('scala');
  const a = await p.locator('#view').boundingBox();
  await p.mouse.click(a.x + a.width / 2, a.y + a.height / 2);
  await expect(p.locator('#dialogTitle')).toHaveText('Scala della mostra');
  await auditDialog(p, '#modal');
  await p.locator('#close').click();
  expect((await state(p)).p).toEqual(before.p);
  await p.keyboard.press('Escape');
  await p.locator('#quality').selectOption('420');
  await p.getByRole('button', { name: 'Riprendi', exact: true }).click();
  await tick(p, 1);
  const s = (await state(p)).pose;
  await tick(p, 120);
  expect((await state(p)).pose.frames).toBe(s.frames);
  expect(s.scale).toBe(420);
});
test('nuovo visitatore: annulla senza perdere timbri, conferma azzera solo il gioco', async ({
  page: p,
}) => {
  await p.goto('/');
  await p.evaluate(() => {
    localStorage.setItem('casardi-arcade.book.1', '["classico"]');
    localStorage.setItem('altra-app-test', 'conservato');
  });
  await p.reload();
  await p.locator('nav [data-action="notebook"]').click();
  await p.locator('#modal [data-action="fresh"]').click();
  await p.getByRole('button', { name: 'Conserva i timbri' }).click();
  await expect(p.locator('#dialogBody')).toContainText('1 timbro su 3');
  await p.locator('#modal [data-action="fresh"]').click();
  await p.locator('[data-action="confirmFresh"]').click();
  await expect(p.locator('#count')).toHaveText('0/3');
  expect(await p.evaluate(() => localStorage.getItem('altra-app-test'))).toBe('conservato');
});
test('tour touch verticale: portone, rampa, pianerottolo e ritorno senza fixture di posizione', async ({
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
    await start(p);
    const cd = await ctx.newCDPSession(p);
    async function walk(dir, n) {
      const b = await p.locator('#stick').boundingBox(),
        x = b.x + b.width / 2,
        y = b.y + b.height / 2;
      await cd.send('Input.dispatchTouchEvent', {
        type: 'touchStart',
        touchPoints: [{ x, y, id: 1 }],
      });
      await cd.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: [{ x, y: y + dir * 32, id: 1 }],
      });
      await tick(p, n);
      await cd.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    }
    await walk(-1, 72);
    await p.locator('#touchUse').tap();
    await tick(p, 45);
    await walk(-1, 145);
    expect((await state(p)).where.id).toBe('scala');
    await walk(-1, 151);
    expect((await state(p)).where.id).toBe('ballatoio');
    expect((await state(p)).p.y).toBe(4.2);
    await walk(1, 310);
    expect((await state(p)).where.id).toBe('esterno');
    expect((await state(p)).p.y).toBe(GRADE);
  } finally {
    await ctx.close();
  }
});
test('schema della mostra: due livelli consultabili senza spostare il personaggio', async ({
  page: p,
}) => {
  await start(p);
  const before = (await state(p)).p;
  await p.keyboard.press('g');
  await expect(p.locator('#dialogTitle')).toHaveText('Schema della mostra');
  await expect(p.locator('.mapEdge').filter({ hasText: 'Piazza' })).toContainText('SEI QUI');
  await p.getByRole('button', { name: 'Livello 01' }).click();
  await expect(p.locator('.mapDiagram')).toContainText('Musicale');
  await p.getByRole('button', { name: 'Torna alla visita' }).click();
  expect((await state(p)).p).toEqual(before);
});
test('scena espansa in orizzontale occupa il viewport e torna al riquadro', async ({ page: p }) => {
  await p.setViewportSize({ width: 800, height: 360 });
  await start(p);
  const startHeight = (await p.locator('#stage').boundingBox()).height;
  await p.locator('[data-action="expand"]').click();
  expect((await p.locator('#stage').boundingBox()).height).toBe(360);
  await p.locator('[data-action="expand"]').click();
  expect((await p.locator('#stage').boundingBox()).height).toBe(startHeight);
});

test('Konami: dalla piazza a piedi al portale posteriore e al murales, timbro extra non conteggiato', async ({
  page: p,
}) => {
  await p.goto('/?qa');
  for (const k of [
    'ArrowUp',
    'ArrowUp',
    'ArrowDown',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ArrowLeft',
    'ArrowRight',
    'b',
    'a',
  ])
    await p.keyboard.press(k);
  await expect(p.getByRole('heading', { name: 'Atelier sbloccato' })).toBeVisible();
  await p.keyboard.press('Escape');
  await p.locator('#start').click();
  await p.waitForFunction(() => window.__visit.ready());
  await p.locator('[data-action=understood]').click();
  await p.evaluate(() => window.__visit.freeze());
  for (const [x, z] of [
    [17, 14.3],
    [17, -18.4],
    [5.7, -18.4],
    [5.7, -11.55],
    [2.5, -11.55],
    [2.5, -11.05],
  ])
    await go(p, x, z);
  await face(p, Math.PI);
  expect((await state(p)).selected).toBe('segreto-ingresso');
  await p.keyboard.press('e');
  await expect(p).toHaveURL(/#\/visita\/segreta$/);
  await go(p, 0, -3.1);
  await face(p, 0);
  expect((await state(p)).selected).toBe('bonus');
  await p.keyboard.press('e');
  await expect(p.getByRole('heading', { name: 'Il quarto segno' })).toBeVisible();
  await expect(p.locator('#count')).toHaveText('0/3');
});
