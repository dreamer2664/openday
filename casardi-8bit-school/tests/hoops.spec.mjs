import { auditDialog } from './a11y-helper.mjs';
import { test, expect } from '@playwright/test';
const state = (p) => p.evaluate(() => window.__visit.hoops().state()),
  tick = (p, n) => p.evaluate((n) => window.__visit.hoops().step(n), n);
async function quick(p) {
  await p.goto('/?qa');
  await p.locator('#hoopsQuick').click();
  await p.locator('#hgTitle').waitFor();
}
async function start(p, mode, who = 'rug') {
  await p.locator(`[data-baller="${who}"]`).click();
  await p.locator(`[data-mode="${mode}"]`).click();
  await p.evaluate(() => window.__visit.hoops().freeze());
  await p.locator('#hgStart').click();
  await expect(p.locator('#hgPlay')).toBeVisible();
}
const kt = async (p, key, n) => {
  await p.keyboard.down(key);
  await tick(p, n);
  await p.keyboard.up(key);
};
function err(p) {
  const log = [];
  p.on('pageerror', (e) => log.push(e.message));
  p.on('console', (m) => {
    if (m.type() === 'error') log.push(m.text());
  });
  return log;
}
test('actual front door → gym beside stairs → walkable court → roster → atrium with same notebook', async ({
  page: p,
}) => {
  const e = err(p);
  await p.goto('/?qa');
  await p.evaluate(() =>
    localStorage.setItem('casardi-arcade.book.1', '["classico","umane","musica"]'),
  );
  await p.reload();
  await p.locator('#start').click();
  await p.waitForFunction(() => window.__visit.ready());
  await p.evaluate(() => window.__visit.freeze());
  const walk = async (key, n) => {
    await p.keyboard.down(key);
    await p.evaluate((n) => window.__visit.step(n), n);
    await p.keyboard.up(key);
  };
  await walk('w', 72);
  await p.keyboard.press('e');
  await p.evaluate(() => window.__visit.step(46));
  await walk('w', 94);
  await walk('d', 52);
  await walk('w', 48);
  expect(await p.evaluate(() => window.__visit.state().selected)).toBe('d-palestra');
  await p.keyboard.press('e');
  await p.evaluate(() => window.__visit.step(52));
  expect(await p.evaluate(() => window.__visit.state().where.id)).toBe('palestra');
  await walk('w', 121);
  expect(await p.evaluate(() => window.__visit.state().selected)).toBe('gioca-hoops');
  await p.keyboard.press('e');
  await expect(p.locator('#hgTitle')).toHaveText('SELECT YOUR BALLER');
  await expect(p.locator('[data-baller]')).toHaveCount(5);
  await p.locator('[data-h="exit"]').click();
  expect(await p.evaluate(() => window.__visit.state().where.id)).toBe('atrio');
  await expect(p.locator('#gameBook')).toContainText('3/3');
  expect(e).toEqual([]);
});
test('all six name permutations selectable; remapping persists across reloads', async ({
  page: p,
}) => {
  await quick(p);
  const orig = (await state(p)).names;
  const seen = new Set();
  for (let i = 0; i < 3; i++) {
    seen.add(Object.values((await state(p)).names).join());
    await p.locator('[data-h="swap"]').click();
    seen.add(Object.values((await state(p)).names).join());
    await p.locator('[data-h="swap"]').click();
    await p.locator('[data-h="rotate"]').click();
  }
  expect(seen.size).toBe(6);
  await p.locator('[data-h="rotate"]').click();
  await p.locator('[data-h="swap"]').click();
  const changed = (await state(p)).names;
  expect(changed).not.toEqual(orig);
  await p.reload();
  await p.locator('#hgTitle').waitFor();
  await expect(p.locator('[data-baller="a"]')).toContainText(changed.a);
  await p.locator('[data-h="palette"]').click();
  await expect(p.locator('[data-h="palette"]')).toHaveText('Palette: Divise');
  await start(p, '1v1', 'a');
  await expect(p.locator('#hgName')).toHaveText(changed.a);
  expect((await state(p)).players.length).toBe(2);
});
test('desktop controls: WASD, cross, combo, charge/green/swishing net, mouse early, pause', async ({
  page: p,
}) => {
  const e = err(p);
  await quick(p);
  await start(p, 'practice', 'c');
  const px = (await state(p)).players[0].x;
  await kt(p, 'd', 25);
  expect((await state(p)).players[0].x).toBeGreaterThan(px + 0.2);
  await p.keyboard.press('q');
  await tick(p, 26);
  await p.keyboard.press('e');
  expect((await state(p)).players[0].action).toBe('double_crossover');
  await tick(p, 55);
  await p.keyboard.press('c');
  await tick(p, 34);
  await p.keyboard.press('z');
  await tick(p, 80);
  await p.keyboard.down('Space');
  await tick(p, 73);
  await expect(p.locator('#hgMeter')).toHaveClass(/charging/);
  await expect(p.locator('.meter-head span')).toHaveText('VERDE!');
  await p.keyboard.up('Space');
  expect((await state(p)).ball.flight.quality).toBe('green');
  await tick(p, 195);
  expect((await state(p)).score[0]).toBeGreaterThanOrEqual(2);
  await tick(p, 165);
  const b = await p.locator('#hgCourt').boundingBox();
  await p.mouse.move(b.x + b.width * 0.52, b.y + b.height * 0.56);
  await p.mouse.click(b.x + b.width * 0.52, b.y + b.height * 0.56); // focus only, not a shot
  expect((await state(p)).ball.state).toBe('held');
  await p.mouse.down();
  await tick(p, 20);
  await p.mouse.move(b.x + b.width * 0.65, b.y + b.height * 0.49);
  await tick(p, 190);
  await p.mouse.up();
  expect((await state(p)).stats.attempts).toBe(1);
  expect((await state(p)).charge).toBeNull();
  await p.mouse.down();
  await tick(p, 17);
  await p.mouse.up();
  expect((await state(p)).ball.flight.quality).toBe('early');
  await p.keyboard.press('Escape');
  await expect(p.locator('#hgPanelTitle')).toHaveText('Gioco in pausa');
  await p.locator('summary').click();
  await expect(p.getByText(/In difesa F cambia/)).toBeVisible();
  await p.locator('[data-h="resume"]').click();
  await p.locator('[data-h="exit"]').click();
  await expect(p.locator('#home')).toBeVisible();
  await expect(p).toHaveURL(/#\/$/);
  expect(e).toEqual([]);
});
for (const mode of ['2v2', '3v3'])
  test(`team ${mode}: F/R passes, changing control, defending, no extra genuine identity`, async ({
    page: p,
  }) => {
    await quick(p);
    await start(p, mode, 'coach');
    let s = await state(p);
    expect(s.players.length).toBe(mode === '3v3' ? 6 : 4);
    await p.keyboard.press('f');
    expect((await state(p)).ball.state).toBe('pass');
    await tick(p, 140);
    s = await state(p);
    expect(s.stats.passes).toBeGreaterThan(0);
    expect(s.control).not.toBe(0);
    await p.keyboard.press('r');
    expect((await state(p)).stats.lobs).toBe(1);
    if (mode === '3v3') expect(s.players.at(-1).key).toBe('jolly');
  });
test('Dunk Contest: sprint from the spot, three different finishes, portrait cut-in, judges, rematch', async ({
  page: p,
}) => {
  await quick(p);
  await start(p, 'contest', 'b');
  for (let i = 0; i < 3; i++) {
    if (i) await p.keyboard.press('x');
    await p.keyboard.down('Shift');
    await p.keyboard.down('d');
    await tick(p, 46);
    await p.keyboard.down('Space');
    await tick(p, 86);
    await expect(p.locator('#hgDunkRing')).toBeVisible();
    await p.keyboard.up('Space');
    expect((await state(p)).dunk.sync).toBeGreaterThan(0.85);
    await p.keyboard.up('d');
    await p.keyboard.up('Shift');
    await tick(p, 28);
    await expect(p.locator('#hgSlam')).toBeVisible();
    expect((await state(p)).jury.length).toBe(i + 1);
    await tick(p, 245);
  }
  await expect(p.locator('#hgPanelTitle')).toContainText('/ 150');
  await auditDialog(p, '#hgPanel');
  await p.getByRole('button', { name: /RIVINCITA/ }).click();
  expect((await state(p)).jury).toEqual([]);
  await expect(p.locator('.hg-global [data-h="exit"]')).toBeVisible();
});
for (const [width, height] of [
  [390, 844],
  [844, 390],
])
  test(`native touch ${width}×${height}: sprint toggle, stick, action buttons, held shot and exit`, async ({
    browser,
  }) => {
    const ctx = await browser.newContext({
      baseURL: 'http://127.0.0.1:4173',
      viewport: { width, height },
      isMobile: true,
      hasTouch: true,
    });
    try {
      const p = await ctx.newPage(),
        e = err(p);
      await quick(p);
      await start(p, 'practice', 'a');
      await p.locator('#view').tap({ position: { x: 100, y: 80 } });
      await tick(p, 30);
      expect((await state(p)).stats.attempts).toBe(0);
      expect((await state(p)).charge).toBeNull();
      const x0 = (await state(p)).players[0].x;
      const cd = await ctx.newCDPSession(p),
        ev = (type, points) =>
          cd.send('Input.dispatchTouchEvent', {
            type,
            touchPoints: points.map(([x, y, id]) => ({ x, y, id, radiusX: 3, radiusY: 3 })),
          }),
        box = await p.locator('#hgStick').boundingBox();
      const x = box.x + box.width / 2,
        y = box.y + box.height / 2;
      await p.locator('[data-pad="sprint"]').tap();
      await expect(p.locator('[data-pad="sprint"]')).toHaveAttribute('aria-pressed', 'true');
      await ev('touchStart', [[x, y, 1]]);
      await ev('touchMove', [[x + 22, y, 1]]);
      await tick(p, 35);
      await ev('touchEnd', []);
      expect((await state(p)).players[0].x).toBeGreaterThan(x0 + 0.7);
      await p.locator('[data-pad="q"]').tap();
      await tick(p, 35);
      expect((await state(p)).players[0].hand).toBe(-1);
      const b = await p.locator('[data-pad="shot"]').boundingBox();
      await ev('touchStart', [[b.x + b.width / 2, b.y + b.height / 2, 2]]);
      await tick(p, 72);
      await ev('touchEnd', []);
      expect((await state(p)).stats.greens).toBe(1);
      await tick(p, 200);
      await p.locator('[data-h="exit"]').tap();
      expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await expect(p.locator('#home')).toBeVisible();
      await expect(p).toHaveURL(/#\/$/);
      expect(e).toEqual([]);
    } finally {
      await ctx.close();
    }
  });

test('touch 3v3: BLOCCO selects a screener; parquet never jumps on a shot in flight', async ({
  browser,
}) => {
  const ctx = await browser.newContext({
    baseURL: 'http://127.0.0.1:4173',
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  try {
    const p = await ctx.newPage();
    await quick(p);
    await start(p, '3v3', 'b');
    await p.locator('[data-pad="b"]').tap();
    expect((await state(p)).screen.phase).toBe('approach');
    await p.locator('[data-pad="shot"]').tap();
    await tick(p, 78);
    const st = await state(p);
    expect(st.players[st.control].jump).toBe(0);
    await p.locator('#view').tap({ position: { x: 140, y: 130 } });
    const after = await state(p);
    expect(after.players[after.control].jump).toBe(0);
    expect(after.charge).toBeNull();
    expect(after.stats.attempts).toBe(1);
  } finally {
    await ctx.close();
  }
});
test('a desktop drag in the dunk lane cannot start a gather or a block; a focused click can', async ({
  page: p,
}) => {
  await quick(p);
  await start(p, 'contest', 'b');
  await p.keyboard.down('Shift');
  await p.keyboard.down('d');
  await tick(p, 45);
  const b = await p.locator('#view').boundingBox(),
    x = b.x + b.width * 0.62,
    y = b.y + b.height * 0.6;
  await p.mouse.click(x, y);
  expect((await state(p)).dunk).toBeNull();
  await p.mouse.move(x, y);
  await p.mouse.down();
  await p.mouse.move(x + 18, y + 12);
  await p.mouse.up();
  expect((await state(p)).stats.attempts).toBe(0);
  await p.mouse.click(x, y);
  expect((await state(p)).dunk.phase).toBe('passo 1');
  await tick(p, 86);
  await p.mouse.click(x, y);
  expect((await state(p)).dunk.sync).toBeGreaterThan(0.85);
  await p.keyboard.up('d');
  await p.keyboard.up('Shift');
});
