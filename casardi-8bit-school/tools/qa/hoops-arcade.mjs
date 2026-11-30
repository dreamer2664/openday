// Public controls + development's fixed-step clock. No score, pose or position fixtures.
import { launch, URL } from './common.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const dest = process.env.QA_CAPTURE_DIR || 'docs/hoops/arcade',
  b = await launch();
await fs.mkdir(dest, { recursive: true });
try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }),
    errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  await p.goto(URL + '/?qa=1');
  await p.locator('#hoopsQuick').click();
  await p.locator('#hgTitle').waitFor();
  await p.evaluate(() => __visit.hoops().freeze());
  await p.locator('[data-h="sound"]').click();
  const start = async (mode, key) => {
    await p.locator(`[data-mode="${mode}"]`).click();
    await p.locator(`[data-baller="${key}"]`).click();
    await p.locator('#hgStart').click();
  };
  const step = (n) => p.evaluate((n) => __visit.hoops().step(n), n),
    state = () => p.evaluate(() => __visit.hoops().state()),
    snap = async (file) => {
      await p.screenshot({ path: `${dest}/${file}.png`, animations: 'disabled' });
    },
    roster = async () => {
      await p.keyboard.press('Escape');
      await p.locator('[data-h="roster"]').click();
    };
  await start('practice', 'a');
  await step(165);
  await p.keyboard.down('d');
  await p.keyboard.down('Space');
  await step(73);
  await snap('arco');
  await p.keyboard.up('Space');
  await p.keyboard.up('d');
  await step(1);
  assert.equal((await state()).ball.flight.bank, true);
  for (let i = 0; i < 75 && !(await state()).stats.made; i++) await step(3);
  assert.equal((await state()).stats.banks, 1);
  await step(8);
  await snap('tabellone');
  for (let i = 0; i < 2; i++) {
    await step(168);
    await p.keyboard.down('Space');
    await step(73);
    await p.keyboard.up('Space');
    for (let j = 0; j < 55 && (await state()).score[0] <= 2 * (i + 1); j++) await step(4);
  }
  assert((await state()).fire[0]);
  await snap('fuoco');
  await roster();
  await start('contest', 'b');
  await p.keyboard.press('x');
  await p.keyboard.press('x');
  await p.keyboard.down('Shift');
  await p.keyboard.down('d');
  await step(46);
  await p.keyboard.down('Space');
  await step(24);
  await step(28);
  await step(26);
  await p.keyboard.up('d');
  await p.keyboard.up('Shift');
  await snap('reverse');
  await step(8);
  await p.keyboard.up('Space');
  assert((await state()).dunk.sync > 0.9);
  await step(15);
  assert.equal((await state()).score[0], 2);
  await snap('chiusura');
  await roster();
  await start('3v3', 'b');
  await step(140);
  await p.keyboard.press('b');
  await step(20);
  const pick = (await state()).screen;
  assert(pick);
  await p.keyboard.down(pick.side < 0 ? 'w' : 's');
  await step(36);
  await p.keyboard.up(pick.side < 0 ? 'w' : 's');
  await snap('blocco');
  console.log(
    'Practice: tabellone, 3 canestri → ON FIRE. Contest: Reverse + sync > 0.90. 3v3: chiamata di blocco.',
  );
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
