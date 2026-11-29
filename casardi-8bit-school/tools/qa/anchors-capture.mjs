import { launch, open, URL } from './common.mjs';
import { anchors } from './anchors.mjs';
import fs from 'node:fs/promises';
const dst = process.argv[2] || '.cache/anchors';
await fs.mkdir(dst, { recursive: true });
const b = await launch();
try {
  const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  p.on('pageerror', (e) => console.log('PAGE', String(e)));
  p.on('console', (m) => {
    if (['warning', 'error'].includes(m.type())) console.log(m.type(), m.text().slice(0, 190));
  });
  await p.goto(URL + '/?qa=1');
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: dst + '/title.jpg', type: 'jpeg', quality: 84, fullPage: true });
  await open(p);
  console.log('baseline', await p.evaluate(() => window.__visit.state()));
  for (const [k, pos, to] of anchors) {
    const s = await p.evaluate(([a, b]) => window.__visit.snapshot(a, b, 500, 300), [pos, to]);
    await fs.writeFile(dst + '/' + k + '.png', Buffer.from(s.image.split(',')[1], 'base64'));
  }
  await p.setViewportSize({ width: 390, height: 844 });
  await p.locator('[data-action="home"]').first().click();
  await p.screenshot({
    path: dst + '/title-mobile.jpg',
    fullPage: true,
    type: 'jpeg',
    quality: 80,
  });
} finally {
  await b.close();
}
