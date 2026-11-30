// Development-only: deterministic presentation instants reached via gameplay; no photos.
import { open, launch, URL } from './common.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const dir = process.env.QA_CAPTURE_DIR || '.cache/hoops/final';
await fs.mkdir(dir, { recursive: true });
const br = await launch();
try {
  const p = await br.newPage({ viewport: { width: 1280, height: 720 } });
  await open(p);
  for (const [id, pos, to, w, h] of [
    ['coverB', [18.7, 3.12, 18.4], [2.0, 4.15, 5.72], 970, 590],
    ['facciata', [13.3, 3.92, 26.9], [0.13, 4.18, 6.0], 800, 490],
    ['portone', [-1.15, 1.86, 13.13], [0, 2.67, 8.15], 640, 470],
    ['palestra', [1.22, 1.56, 5.78], [2.6, 1.93, 0.8], 640, 380],
  ]) {
    const q = await p.evaluate(
      ({ pos, to, w, h }) =>
        window.__visit.snapshot(pos, to, w, h, { 'd-fronte': 1 * (pos[2] < 8) }),
      { pos, to, w, h },
    );
    await fs.writeFile(`${dir}/${id}.png`, Buffer.from(q.image.split(',')[1], 'base64'));
  }
  await p.evaluate(() => {
    window.__visit.fixture({ x: 2.91, z: 2.63, y: 0, yaw: 0, pitch: 0.05 });
  });
  await p.keyboard.press('e');
  await p.evaluate(() => window.__visit.step(65));
  await p.locator('#hgTitle').waitFor();
  await p.locator('[data-baller="rug"]').click();
  await p.locator('[data-mode="3v3"]').click();
  await p.screenshot({ path: `${dir}/roster.png` });
  await p.evaluate(() => window.__visit.hoops().freeze());
  await p.locator('#hgStart').click();
  const step = (n) => p.evaluate((n) => window.__visit.hoops().step(n), n);
  await p.keyboard.down('d');
  await step(54);
  await p.keyboard.press('q');
  await step(33);
  await p.keyboard.press('e');
  await step(26);
  await p.keyboard.up('d');
  await p.screenshot({ path: `${dir}/partita.png` });
  await p.keyboard.down('Space');
  await step(73);
  await p.screenshot({ path: `${dir}/tiro.png` });
  await p.keyboard.up('Space');
  await step(155);
  await p.keyboard.press('Escape');
  await p.locator('[data-h="roster"]').click();
  await p.locator('[data-mode="contest"]').click();
  await p.locator('[data-baller="b"]').click();
  await p.locator('#hgStart').click();
  await p.keyboard.down('Shift');
  await p.keyboard.down('d');
  await step(45);
  await p.keyboard.down('Space');
  await step(85);
  await p.keyboard.up('Space');
  await p.keyboard.up('Shift');
  await p.keyboard.up('d');
  await step(19);
  await p.locator('#hgSlam').waitFor();
  await p.screenshot({ path: `${dir}/slam.png`, animations: 'disabled' });
  const sheet = await p.evaluate(async () => {
    const { BallerRaster } = await import('/src/hoops/raster.js'),
      { CLIPS } = await import('/src/hoops/motion.js');
    const out = document.createElement('canvas');
    out.width = 8 * 72;
    out.height = 5 * 96;
    const c = out.getContext('2d');
    c.fillStyle = '#c1d0c0';
    c.fillRect(0, 0, out.width, out.height);
    const { PPU } = await import('/src/hoops/palette.js');
    const rgba = (s) => {
      const a = [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
      return (0xff000000 | a[0] | (a[1] << 8) | (a[2] << 16)) >>> 0;
    };
    const allowed = new Set([0, ...[...PPU, '#282838'].map(rgba)]);
    let outOfPalette = 0;
    let rows = [];
    for (const [row, k] of ['coach', 'rug', 'a', 'b', 'c'].entries()) {
      const r = new BallerRaster(k),
        hash = new Set();
      for (let i = 0; i < 8; i++) {
        r.draw('idle_triple_threat', 0.35, (i * Math.PI) / 4);
        for (const v of new Set(r.pixels)) if (!allowed.has(v)) outOfPalette++;
        hash.add(r.canvas.toDataURL());
        c.drawImage(r.canvas, 72 * i, 96 * row);
      }
      rows.push(hash.size);
    }
    let unique = 0,
      previous = '';
    const r = new BallerRaster('rug');
    for (let i = 0; i < 120; i++) {
      const a = r.draw('dunk_windmill', i / 120, 0.78).toDataURL();
      if (a !== previous) unique++;
      previous = a;
    }
    return {
      png: out.toDataURL(),
      directionHashes: rows,
      consecutiveChangesOnOneSecond: unique,
      clips: Object.keys(CLIPS).length,
      outOfPalette,
    };
  });
  await fs.writeFile(`${dir}/direzioni.png`, Buffer.from(sheet.png.split(',')[1], 'base64'));
  delete sheet.png;
  assert.equal(sheet.outOfPalette, 0);
  assert(sheet.directionHashes.every((n) => n === 8));
  await fs.writeFile(
    `${process.env.QA_REPORT_DIR || 'docs/hoops/arcade'}/raster-qa.json`,
    JSON.stringify(sheet, null, 2) + '\n',
  );
  const ctx = await br.newContext({
    isMobile: true,
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  const m = await ctx.newPage();
  await m.goto(URL + '/?qa');
  await m.locator('#hoopsQuick').tap();
  await m.locator('[data-baller="a"]').tap();
  await m.locator('[data-mode="practice"]').tap();
  await m.screenshot({ path: `${dir}/touch-roster.png` });
  await m.evaluate(() => window.__visit.hoops().freeze());
  await m.locator('#hgStart').tap();
  await m.evaluate(() => window.__visit.hoops().step(160));
  await m.screenshot({ path: `${dir}/touch-campo.png` });
  await ctx.close();
  console.log('Catture:', dir, sheet);
} finally {
  await br.close();
}
