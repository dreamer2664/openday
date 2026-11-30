import { launch } from './common.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const url = process.env.WEB_URL || 'http://127.0.0.1:4180/',
  cache = '.cache/review';
await fs.mkdir(cache, { recursive: true });
const b = await launch();
const report = { external: [], errors: [], assets: [], filters: {} };
try {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  p.setDefaultTimeout(9000);
  p.on('request', (r) => {
    if (/^https?:/.test(r.url()) && new URL(r.url()).origin !== new URL(url).origin)
      report.external.push(r.url());
  });
  p.on('console', (m) => {
    if (m.type() === 'error') report.errors.push(m.text().slice(0, 220));
  });
  p.on('pageerror', (e) => report.errors.push(e.message));
  await p.addInitScript(() => {
    window.homeRAF = 0;
    window.cls = 0;
    const f = requestAnimationFrame;
    window.requestAnimationFrame = (cb) => {
      window.homeRAF++;
      return f.call(window, cb);
    };
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) window.cls += e.value;
    }).observe({ type: 'layout-shift', buffered: true });
  });
  await p.goto(url);
  await p.locator('#systemStatus:has-text("PRONTO")').waitFor();
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  const initial = await p.evaluate(() => ({
    homeRAF,
    cls,
    assets: performance
      .getEntriesByType('resource')
      .filter((r) => r.name.startsWith('http'))
      .map((r) => ({ file: r.name.split('/').pop(), bytes: r.decodedBodySize })),
    canonical: document.querySelector('[rel=canonical]').href,
    og: document.querySelector('meta[property="og:image"]').content,
    organization: JSON.parse(document.querySelector('[type="application/ld+json"]').textContent)[
      '@type'
    ],
  }));
  Object.assign(report, initial);
  assert.equal(initial.homeRAF, 0);
  assert.equal(initial.cls, 0);
  assert(
    !initial.assets.some((x) => /^(world|materials|ui-|ticket|archivio|prospetto)/.test(x.file)),
  );
  await p.screenshot({ path: cache + '/web-home.png', fullPage: true });
  await p.locator('#start').click();
  await p.locator('#tutorial').waitFor();
  await p.locator('[data-action=understood]').click();
  await p.locator('#view').screenshot({ path: cache + '/fronte-dopo.png' });
  const stage = await p.locator('#view').boundingBox(),
    clip = {
      x: Math.round(stage.x + stage.width * 0.32),
      y: Math.round(stage.y + stage.height * 0.27),
      width: Math.floor(stage.width * 0.36),
      height: Math.floor(stage.height * 0.4),
    };
  for (const [i, name] of ['nessuno', 'crt', 'gameboy', 'c64'].entries()) {
    if (i) {
      await p.keyboard.press('Escape');
      await p.locator('[data-action=filter]').click();
      await p.keyboard.press('Escape');
    }
    const f = cache + '/filter-' + name + '.png';
    await p.screenshot({ path: f, clip });
    const result = JSON.parse(
      execFileSync(
        'python3',
        [
          '-c',
          `import json,sys\nfrom PIL import Image\na=Image.open(sys.argv[1]).convert('RGB');c=sorted(a.getcolors(999999),reverse=True);print(json.dumps({'colors':len(c),'dominant':c[:5]}))`,
          f,
        ],
        { encoding: 'utf8' },
      ),
    );
    report.filters[name] = result;
  }
  assert(report.filters.gameboy.colors <= 10 && report.filters.gameboy.colors >= 3);
  assert(report.filters.c64.colors <= 14 && report.filters.c64.colors >= 5);
  assert.notDeepEqual(report.filters.crt, report.filters.nessuno);
  await p.goto(url + '#/hoops');
  await p.locator('#hgTitle').waitFor();
  await p.locator('#hgStart').click();
  await p.locator('#hgPlay').waitFor();
  assert.equal(await p.locator('#hoops').evaluate((n) => getComputedStyle(n).position), 'fixed');
  await p.keyboard.press('Escape');
  await p.locator('#hgPanel [data-h=exit]').click();
  await p.locator('#view').waitFor();
  const golden = path.resolve(cache + '/golden-ef5ccfe.html');
  try {
    await fs.access(golden);
    const g = await b.newPage({ viewport: { width: 1440, height: 900 } });
    await g.goto(pathToFileURL(golden).href);
    await g.locator('#start').click();
    await g.locator('#load').waitFor({ state: 'hidden' });
    await g.locator('#view').screenshot({ path: cache + '/fronte-prima.png' });
    await g.close();
  } catch (e) {
    if (e.code !== 'ENOENT') throw e;
  }
} finally {
  await b.close();
  await fs.writeFile('docs/revisione/web.json', JSON.stringify(report, null, 2) + '\n');
}
assert.deepEqual(report.external, []);
assert.deepEqual(report.errors, []);
console.log(report);
