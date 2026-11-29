import { views } from './views.mjs';
import { launch, open } from './common.mjs';
import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
const dst = '.cache/matrix';
await fs.mkdir(dst, { recursive: true });
const browser = await launch();
try {
  const p = await browser.newPage({ viewport: { width: 1100, height: 710 } });
  let errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await open(p);
  const output = [];
  for (const v of views) {
    const r = await p.evaluate(
      ({ pos, to, states }) => window.__visit.snapshot(pos, to, 480, 290, states),
      v,
    );
    const bytes = Buffer.from(r.image.split(',')[1], 'base64'),
      sha = createHash('sha256').update(bytes).digest('hex');
    await fs.writeFile(`${dst}/${v.id}.png`, bytes);
    output.push({
      ...v,
      rotation: r.pose.rotation,
      px: [r.pose.width, r.pose.height],
      sha256: sha,
    });
  }
  if (errors.length || new Set(output.map((v) => v.sha256)).size !== 120)
    throw Error('Doppioni o errori: ' + errors.join('; '));
  await fs.writeFile('docs/qa/camera-log.json', JSON.stringify(output, null, 1) + '\n');
  console.log('120 frame WebGL, 120 SHA-256 distinti,', errors.length, 'errori JS.');
} finally {
  await browser.close();
}
