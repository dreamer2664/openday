import { chromium } from 'playwright';
import { open } from './common.mjs';
import { courtViews } from './corte-views.mjs';
import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const phase = process.argv[2] || 'finale';
assert(['studio', 'finale'].includes(phase));
const d = '.cache/corte/' + phase;
await fs.mkdir(d, { recursive: true });
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  headless: !process.env.DISPLAY,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
try {
  const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  await open(p);
  const rows = [];
  for (const v of courtViews) {
    const q = await p.evaluate((v) => window.__visit.snapshot(v.eye, v.to, 640, 384, v.doors), v);
    const bytes = Buffer.from(q.image.split(',')[1], 'base64');
    await fs.writeFile(d + '/' + v.id + '.png', bytes);
    rows.push({
      ...v,
      triangles: q.pose.triangles,
      draws: q.pose.drawCalls,
      sha256: createHash('sha256').update(bytes).digest('hex'),
    });
  }
  assert.equal(new Set(rows.map((v) => v.sha256)).size, 40);
  assert.deepEqual(errors, []);
  await fs.writeFile(
    `docs/corte/${phase}.json`,
    JSON.stringify(
      {
        phase,
        browser: b.version(),
        headless: !process.env.DISPLAY,
        buffer: [640, 384],
        errors,
        rows,
      },
      null,
      1,
    ) + '\n',
  );
  console.log(phase, '40/40 inquadrature, nessun errore del browser', b.version());
} finally {
  await b.close();
}
