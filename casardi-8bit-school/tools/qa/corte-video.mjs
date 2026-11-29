// Real-time film from the optional initial spawn. No fixture, tick injection or camera presets.
import { launch, URL } from './common.mjs';
import fs from 'node:fs/promises';
const b = await launch(),
  vp = { width: 896, height: 560 },
  ctx = await b.newContext({ viewport: vp, recordVideo: { dir: '.cache/corte/film', size: vp } }),
  p = await ctx.newPage(),
  video = p.video();
let yes = false;
const pause = (ms) => new Promise((r) => setTimeout(r, ms)),
  state = () => p.evaluate(() => window.__visit.state());
async function face(y, pitch) {
  const q = (await state()).p,
    dx = -Math.atan2(Math.sin(y - q.yaw), Math.cos(y - q.yaw)) / 0.005,
    dy = (q.pitch - pitch) / 0.004,
    n = Math.max(1, Math.ceil(Math.max(Math.abs(dx) / 235, Math.abs(dy) / 120)));
  for (let i = 0; i < n; i++) {
    await p.mouse.move(452, 270);
    await p.mouse.down();
    await p.mouse.move(452 + dx / n, 270 + dy / n, { steps: 18 });
    await p.mouse.up();
  }
  await pause(100);
}
try {
  await p.goto(URL + '/?qa=1');
  await p.evaluate(() => document.fonts.ready);
  await pause(900);
  await p.locator('#startCourt').click();
  await p.waitForFunction(() => window.__visit.ready());
  await p.locator('[data-action="expand"]').click();
  await p.locator('#view').focus();
  await pause(350);
  await face(0.74, 0.115);
  await pause(450);
  await face(-0.79, 0.12);
  await pause(450);
  const q = (await state()).p;
  await face(Math.atan2(-(3.6 - q.x), -(-42.82 - q.z)), 0);
  await p.keyboard.down('w');
  try {
    await p.waitForFunction(() => window.__visit.state().p.z <= -42.8, null, { timeout: 19000 });
  } finally {
    await p.keyboard.up('w');
  }
  let who = (await state()).p;
  await face(Math.atan2(-(3.6 - who.x), -(-45 - who.z)), -0.13);
  await p.waitForFunction(() => window.__visit.state().selected === 'palcocorte', null, {
    timeout: 3800,
  });
  await p.keyboard.press('e');
  await pause(1560);
  await p.keyboard.press('e');
  await pause(1500);
  await face(Math.PI, 0.065);
  await pause(1300);
  yes = true;
} finally {
  await ctx.close();
  if (yes) {
    await video.saveAs('docs/corte/passeggiata.webm');
    console.log('Video del gioco:', (await fs.stat('docs/corte/passeggiata.webm')).size, 'byte.');
  }
  await b.close();
}
