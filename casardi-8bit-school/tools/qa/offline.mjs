import { launch } from './common.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const file = path.resolve(process.argv[2] || 'CASARDI-8-BIT-SCHOOL.html');
const html = await fs.readFile(file, 'utf8');
const browser = await launch();
const report = [];
try {
  for (const mode of ['file-offline', 'iframe-opaque', 'fallback-no-webgl']) {
    const ctx = await browser.newContext({ offline: true, viewport: { width: 1280, height: 720 } });
    const p = await ctx.newPage(),
      requests = [],
      errors = [];
    p.on('request', (r) => {
      if (/^https?:/.test(r.url())) requests.push(new URL(r.url()).origin);
    });
    p.on('pageerror', (e) => errors.push(e.message));
    if (mode === 'fallback-no-webgl')
      await p.addInitScript(() => {
        const old = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (kind, ...opts) {
          if (kind === 'webgl2') return null;
          return old.call(this, kind, ...opts);
        };
      });
    let f = p.mainFrame();
    if (mode === 'iframe-opaque') {
      await p.goto('about:blank');
      await p.evaluate((h) => {
        const box = document.createElement('iframe');
        box.setAttribute('sandbox', 'allow-scripts');
        box.style.cssText = 'width:100%;height:690px;border:0';
        box.srcdoc = h;
        document.body.append(box);
      }, html);
      await p.frameLocator('iframe').locator('#start').waitFor();
      f = p.frames().find((x) => x !== p.mainFrame());
    } else await p.goto(pathToFileURL(file).href);
    await f.locator('#start').waitFor();
    await f.evaluate(() => document.fonts.ready);
    assert.equal(await f.evaluate(() => typeof window.__visit), 'undefined');
    const t = Date.now();
    await f.locator('#start').click();
    if (mode === 'fallback-no-webgl') {
      await f.getByText('La scena 3D non è disponibile.').waitFor();
      await f.locator('#load [data-action="home"]').click();
      await f.locator('#next').click();
      assert.match(await f.locator('#slideTag').textContent(), /1936/);
    } else {
      await f.locator('#load').waitFor({ state: 'hidden', timeout: 15000 });
      const clickReadyMs = Date.now() - t;
      await f.locator('#view').focus();
      await p.keyboard.down('w');
      try {
        await f.locator('#use').waitFor({ state: 'visible', timeout: 7500 });
      } finally {
        await p.keyboard.up('w');
      }
      assert.match(await f.locator('#use').textContent(), /Apri/);
      await p.keyboard.press('e');
      await p.keyboard.down('w');
      try {
        await f.waitForFunction(
          () => document.querySelector('#room').textContent === 'Atrio delle cartucce',
          null,
          { timeout: 7000 },
        );
      } finally {
        await p.keyboard.up('w');
      }
      await p.keyboard.press('Escape');
      assert.equal(await f.locator('#dialogTitle').textContent(), 'Visita in pausa');
      report.push({ mode, clickReadyMs, walkedIntoAtrium: true });
    }
    assert.deepEqual(requests, []);
    assert.deepEqual(errors, []);
    if (mode === 'fallback-no-webgl') report.push({ mode, fallbackGallery: true });
    Object.assign(report.at(-1), {
      networkRequests: requests.length,
      uncaughtErrors: errors.length,
      qaHooks: false,
    });
    await ctx.close();
  }
  console.log(report);
  await fs.writeFile(
    `${process.env.QA_REPORT_DIR || 'docs/qa'}/offline.json`,
    JSON.stringify(report, null, 2) + '\n',
  );
} finally {
  await browser.close();
}
