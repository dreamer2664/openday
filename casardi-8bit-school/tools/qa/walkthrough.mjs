// Optional continuous recording. Only observe QA state; motion uses the normal keyboard and pointer.
import { launch, URL } from './common.mjs';
import fs from 'node:fs/promises';
const browser = await launch();
const viewport = { width: 896, height: 560 };
const ctx = await browser.newContext({
  viewport,
  recordVideo: { dir: '.cache/video', size: viewport },
});
const p = await ctx.newPage();
const video = p.video();
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function pose() {
  return p.evaluate(() => window.__visit.state().p);
}
async function face(yaw, pitch = 0) {
  const q = await pose();
  const angle = Math.atan2(Math.sin(yaw - q.yaw), Math.cos(yaw - q.yaw));
  const dx = -angle / 0.005,
    dy = (q.pitch - pitch) / 0.004;
  if (Math.abs(dx) + Math.abs(dy) < 6) return;
  const n = Math.ceil(Math.abs(dx) / 250) || 1;
  for (let i = 0; i < n; i++) {
    await p.mouse.move(455, 285);
    await p.mouse.down();
    await p.mouse.move(455 + dx / n, 285 + dy / n, { steps: 14 });
    await p.mouse.up();
  }
  await pause(100);
}
async function walk(axis, sign, target) {
  await p.keyboard.down('w');
  try {
    await p.waitForFunction(
      ([a, s, t]) => s * (window.__visit.state().p[a] - t) >= 0,
      [axis, sign, target],
      { timeout: 9500, polling: 'raf' },
    );
  } finally {
    await p.keyboard.up('w');
  }
}
async function openGate(id) {
  await p.waitForFunction((id) => window.__visit.state().selected === id, id, { timeout: 3500 });
  await p.keyboard.press('e');
  await p.waitForFunction(
    (id) => window.__visit.state().doors.find((v) => v.id === id).amount === 1,
    id,
    { timeout: 4000 },
  );
}
let success = false;
try {
  await p.goto(URL + '/?qa');
  await p.evaluate(() => document.fonts.ready);
  await pause(900);
  await p.locator('#start').click();
  await p.waitForFunction(() => window.__visit.ready());
  await p.locator('[data-action="expand"]').click();
  await p.locator('#view').focus();
  await walk('z', -1, 10.22);
  await openGate('d-fronte');
  await walk('z', -1, 4.35);
  await face(0.82, 0.03);
  await pause(480);
  await face(-0.8, 0.03);
  await pause(450);
  await face(0, 0.1);
  await walk('z', -1, -6.09);
  await face(Math.PI / 2, 0);
  await walk('x', -1, -2.72);
  await face(Math.PI, 0);
  await walk('z', 1, -2.8);
  await face(Math.PI / 2, 0);
  await openGate('d-musica');
  await walk('x', -1, -6.72);
  let q = await pose();
  await face(Math.atan2(-(-9.65 - q.x), -(-4.9 - q.z)), -0.13);
  await pause(1350);
  q = await pose();
  await face(Math.atan2(-(-8.7 - q.x), -(-0.75 - q.z)), 0);
  await p.waitForFunction(() => window.__visit.state().selected === 'musica', null, {
    timeout: 4000,
  });
  await p.keyboard.press('e');
  await pause(950);
  await p.locator('[data-answer="1"]').click();
  await pause(1350);
  success = true;
} finally {
  await ctx.close();
  if (success) {
    await video.saveAs('docs/qa/visita-musicale.webm');
    console.log(
      'Percorso continuo piazza → scala → sala musicale → timbro:',
      (await fs.stat('docs/qa/visita-musicale.webm')).size,
      'byte.',
    );
  }
  await browser.close();
}
