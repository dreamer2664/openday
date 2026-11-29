import { launch } from './common.mjs';
import fs from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';
const b = await launch();
try {
  const ctx = await b.newContext({
      offline: true,
      isMobile: true,
      hasTouch: true,
      viewport: { width: 390, height: 844 },
    }),
    p = await ctx.newPage(),
    bad = [],
    net = [];
  p.on('pageerror', (e) => bad.push(e.message));
  p.on('request', (r) => {
    if (/^https?:/.test(r.url())) net.push(r.url());
  });
  await p.goto(pathToFileURL(path.resolve('CASARDI-8-BIT-SCHOOL.html')).href);
  await p.locator('#startCourt').tap();
  await p.locator('#load').waitFor({ state: 'hidden', timeout: 16000 });
  await p.waitForFunction(() => document.querySelector('#room').textContent === 'Corte delle Muse');
  assert.equal(await p.evaluate(() => typeof window.__visit), 'undefined');
  const box = await p.locator('#stick').boundingBox(),
    cd = await ctx.newCDPSession(p),
    x = box.x + box.width / 2,
    y = box.y + box.height / 2;
  await cd.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 1 }] });
  await cd.send('Input.dispatchTouchEvent', {
    type: 'touchMove',
    touchPoints: [{ x, y: y - 34, id: 1 }],
  });
  try {
    await p.waitForFunction(
      () => document.querySelector('#room').textContent === 'Teatro delle Muse',
      null,
      { timeout: 22000 },
    );
  } finally {
    await cd.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  }
  await p.locator('[data-action="map"]').tap();
  assert.match(await p.locator('.courtGuide').textContent(), /Teatro delle Muse\s*SEI QUI/);
  assert.deepEqual(bad, []);
  assert.deepEqual(net, []);
  const report = {
    mode: 'mobile 390x844 file locale senza rete',
    start: 'Corte delle Muse',
    arrivo: 'Teatro delle Muse',
    input: 'joystick touch Chromium CDP in tempo reale',
    requestsHTTP: net.length,
    pageErrors: bad.length,
    harness: false,
  };
  await fs.writeFile('docs/corte/offline-corte.json', JSON.stringify(report, null, 2) + '\n');
  console.log(report);
  await ctx.close();
} finally {
  await b.close();
}
