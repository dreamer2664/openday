import { launch, open } from './common.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
// Fixed observer and field of view: comparison is of the game, not aerial photography.
const ver = process.argv[2] || 'r3';
assert(['r2', 'r3'].includes(ver));
const b = await launch();
try {
  const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  await open(p);
  for (const [id, eye, to] of [
    ['insieme', [35, 33, 28], [0, 2.7, -17]],
    ['dal-fondo', [-27, 31, -59], [0, 2.0, -19]],
  ]) {
    const f = await p.evaluate(([a, b]) => window.__visit.snapshot(a, b, 940, 564), [eye, to]);
    await fs.writeFile(`docs/corte/${ver}-${id}.png`, Buffer.from(f.image.split(',')[1], 'base64'));
    console.log(ver, id, eye, to, f.pose.width, f.pose.height);
  }
} finally {
  await b.close();
}
