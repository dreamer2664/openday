import { chromium } from 'playwright';
import { open, URL } from './common.mjs';
import { exteriorViews } from './exterior-views.mjs';
import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const phase = process.argv[2] || 'finitura';
assert(['baseline', 'volumi', 'dettagli', 'finitura'].includes(phase));
const dst = `.cache/ext2/${phase}`,
  pub = 'docs/exterior';
await fs.mkdir(dst, { recursive: true });
await fs.mkdir(pub, { recursive: true });
const headed = !!process.env.DISPLAY,
  exe = process.env.CHROMIUM_PATH;
const b = await chromium.launch({
  ...(exe ? { executablePath: exe } : {}),
  headless: !headed,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
try {
  const page = await b.newPage({ viewport: { width: 1366, height: 768 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  await open(page);
  let path = [];
  if (phase === 'baseline' || phase === 'finitura') {
    for (const [x, z] of [
      [0, 19.35],
      [21.22, 19.35],
      [21.22, -19.28],
      [-21.25, -19.28],
      [-21.25, 19.35],
      [0, 19.35],
      [0, 14.3],
    ]) {
      const before = await page.evaluate(() => window.__visit.state().p);
      const dx = x - before.x,
        dz = z - before.z;
      await page.evaluate((y) => window.__visit.look(y), Math.atan2(-dx, -dz));
      await page.keyboard.down('w');
      await page.evaluate(
        (n) => window.__visit.step(n),
        Math.round(Math.hypot(dx, dz) / (3.35 / 60)),
      );
      await page.keyboard.up('w');
      const q = await page.evaluate(() => window.__visit.state());
      assert(Math.hypot(q.p.x - x, q.p.z - z) < 0.12, `passeggiata interrotta presso ${x},${z}`);
      assert.equal(q.where.id, 'esterno');
      path.push({ x: q.p.x, z: q.p.z, y: q.p.y });
    }
  }
  const frames = [];
  for (const v of exteriorViews) {
    const f = await page.evaluate(
      (v) => window.__visit.snapshot(v.pos, v.to, 640, 384, v.states),
      v,
    );
    const bytes = Buffer.from(f.image.split(',')[1], 'base64');
    await fs.writeFile(`${dst}/${v.id}.png`, bytes);
    frames.push({
      ...v,
      rotationYXZ: f.pose.rotation,
      px: [f.pose.width, f.pose.height],
      triangles: f.pose.triangles,
      calls: f.pose.drawCalls,
      sha256: createHash('sha256').update(bytes).digest('hex'),
    });
  }
  assert.equal(new Set(frames.map((f) => f.sha256)).size, 40);
  assert.deepEqual(errors, []);
  await fs.writeFile(
    `${pub}/${phase}.json`,
    JSON.stringify({ phase, browser: b.version(), headed, walk: path, errors, frames }, null, 1) +
      '\n',
  );
  console.log(
    phase,
    frames.length,
    'fotogrammi distinti,',
    path.length,
    'tappe fisiche; Chromium',
    b.version(),
    headed ? 'Xvfb' : 'headless',
    URL,
  );
} finally {
  await b.close();
}
