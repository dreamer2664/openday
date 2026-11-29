import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import net from 'node:net';
import { chromium } from 'playwright';

// Repeatable visual audit: 10 architectural zones × 10 distinct camera bearings.
// Poses are diagnostic only; the ordinary smoke test separately verifies navigation without teleports.
const output = resolve(process.env.PIXEL_MATRIX_DIR || 'pixel-casardi/docs/screenshots/matrix');
await mkdir(output, { recursive: true });
const zones = [
  ['01-front-court', 0, 1.65, -18.5, 1, Math.PI],
  ['02-front-oblique-west', -7.5, 1.65, -11.5, 1, 2.72],
  ['03-front-oblique-east', 7.5, 1.65, -11.5, 1, 3.56],
  ['04-west-street', -17, 1.65, 0, 1, 3 * Math.PI / 2],
  ['05-east-street', 17, 1.65, 0, 1, Math.PI / 2],
  ['06-courtyard', 0, 1.65, 35, 1, 0],
  ['07-ground-atrium', 0, 1.65, -3.8, 1, Math.PI],
  ['08-ground-ensemble-room', -8.55, 1.65, -5.8, 1, Math.PI],
  ['09-stair-landing', 3.3, 5.85, 4.1, 2, 0],
  ['10-upper-classroom', 8.55, 5.85, -5.8, 2, Math.PI],
];
// Small controlled sweeps around a view that frames the relevant architectural subject.
const offsets = Array.from({ length: 10 }, (_, i) => (i - 4.5) * 0.14);
const freePort = () => new Promise((resolvePort, reject) => {
  const server = net.createServer();
  server.once('error', reject);
  server.listen(0, '127.0.0.1', () => { const port = server.address().port; server.close(() => resolvePort(port)); });
});
const port = await freePort();
const server = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], { cwd: resolve('pixel-casardi'), stdio: 'ignore' });
let browser;
try {
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 100; i++) { try { if ((await fetch(base)).ok) break; } catch {} await new Promise(r => setTimeout(r, 100)); }
  browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--enable-webgl', '--use-gl=angle', '--use-angle=swiftshader'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${base}/?debug`);
  await page.locator('#startBtn').click();
  const manifest = ['image,zone,x,y,z,level,yaw_radians,pitch_radians'];
  let index = 0;
  for (const [zone, x, y, z, level, aim] of zones) {
    for (let a = 0; a < offsets.length; a++) {
      const yaw = aim + offsets[a];
      const pitch = a % 2 === 0 ? 0 : -0.12;
      await page.evaluate(({ x, y, z, yaw, pitch, level }) => window.__pixelDebug.inspectPose(x, y, z, yaw, pitch, level), { x, y, z, yaw, pitch, level });
      await page.waitForTimeout(100);
      const name = `${zone}-${String(a + 1).padStart(2, '0')}.png`;
      await page.screenshot({ path: resolve(output, name), animations: 'disabled' });
      manifest.push(`${name},${zone},${x},${y},${z},${level},${yaw.toFixed(4)},${pitch.toFixed(2)}`);
      index++;
    }
  }
  if (errors.length) throw new Error(errors.join('\n'));
  const { writeFile } = await import('node:fs/promises');
  await writeFile(resolve(output, 'manifest.csv'), `${manifest.join('\n')}\n`);
  console.log(`PASS: ${index} distinct in-app visual inspections (${zones.length} zones × ${offsets.length} framing angles); no page errors. Output: ${output}`);
} finally {
  if (browser) await browser.close();
  server.kill('SIGTERM');
}
