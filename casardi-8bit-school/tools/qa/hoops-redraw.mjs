// Detached-render proof: exercise the exact courtroom cel painter at every
// library sample, then measure hand/pin distance on five real dunk gathers.
import { launch, URL } from './common.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const br = await launch();
try {
  const p = await br.newPage();
  await p.goto(URL + '/?qa');
  const { sheet, meta } = await p.evaluate(async () => {
    const [{ BallerRaster }, { SW, SH, CLIPS, library, HZ }, { Match }, { possessionPins }] =
      await Promise.all(
        [
          '/src/hoops/raster.js',
          '/src/hoops/motion.js',
          '/src/hoops/match.js',
          '/src/hoops/contact.js',
        ].map((path) => import(path)),
      );
    const keys = ['coach', 'rug', 'a', 'b', 'c', 'jolly'],
      m = {
        tile: [SW, SH],
        sampleRate: HZ,
        bankSamples: library().count,
        keys,
        freePoseDraws: 0,
        touchingTileEdge: 0,
        colorsAndViews: {},
        rim: [],
      };
    const { PPU } = await import('/src/hoops/palette.js');
    const toWord = (s) => {
      const n = parseInt(s.slice(1), 16);
      return (0xff000000 | ((n & 255) << 16) | (n & 0xff00) | (n >> 16)) >>> 0;
    };
    const allowed = new Set([0, ...[...PPU, '#282838'].map(toWord)]);
    const canvas = document.createElement('canvas');
    canvas.width = SW * 8;
    canvas.height = SH * 6;
    const g = canvas.getContext('2d');
    g.fillStyle = '#c9cbc1';
    g.fillRect(0, 0, canvas.width, canvas.height);
    const actions = [
      ['sprint', 0.2, 2],
      ['stationary_dribble_R', 0.67, 1],
      ['crossover_killer', 0.25, 1],
      ['behind_the_back_wrap', 0.32, 5],
      ['jumpshot_gather_rise_release_followthrough', 0.71, 2],
      ['dunk_windmill', 0.82, 3],
      ['rebound_snatch', 0.55, 0],
      ['defensive_slide_L', 0.6, 7],
    ];
    for (const [j, key] of keys.entries()) {
      const r = new BallerRaster(key),
        w = r.pixels;
      for (let i = 0; i < 8; i++)
        for (const [id, { n }] of Object.entries(library().clips))
          for (let f = 0; f < n; f++) {
            r.draw(id, (f + 0.2) / HZ, (i * Math.PI) / 4, {}, false);
            let edge = false;
            for (let x = 0; x < SW && !edge; x++) edge = !!(w[x] || w[(SH - 1) * SW + x]);
            for (let y = 0; y < SH && !edge; y++) edge = !!(w[y * SW] || w[(y + 1) * SW - 1]);
            m.freePoseDraws++;
            if (edge) m.touchingTileEdge++;
          }
      const alt = new BallerRaster(key, false),
        h = new Set(),
        h2 = new Set();
      let wrong = 0,
        distinct = 0;
      for (let i = 0; i < 8; i++) {
        const a = r.draw('idle_triple_threat', 0.35, (i * Math.PI) / 4).toDataURL(),
          b = alt.draw('idle_triple_threat', 0.35, (i * Math.PI) / 4).toDataURL();
        h.add(a);
        h2.add(b);
        if (a !== b) distinct++;
        const [id, t, ang] = actions[i];
        r.draw(id, t, (ang * Math.PI) / 4);
        for (const val of new Set(w)) if (!allowed.has(val)) wrong++;
        g.drawImage(r.canvas, SW * i, SH * j);
      }
      m.colorsAndViews[key] = {
        nesDirections: h.size,
        clubDirections: h2.size,
        differentOnPaletteSwitch: distinct,
        nonPpuColorsInActions: wrong,
      };
    }
    const rnd = (x) => Math.round(x * 100) / 100;
    for (const style of [0, 1, 2, 3, 4]) {
      const s = new Match('contest', 'b', 902),
        r = new BallerRaster('b');
      s.you.x = 10.2;
      s.style = style;
      s.input.x = 1;
      s.input.sprint = true;
      s.startShot();
      let lip,
        maxGather = 0;
      for (let t = 1; t <= 90; t++) {
        s.tick();
        const a = s.you,
          [id, age] = s.clip(a);
        r.draw(id, age, a.facing + 0.285, possessionPins(s, a, a.facing), false);
        const dist = (k) => Math.hypot(r.p[k][0] - r.contact[0], r.p[k][1] - r.contact[1]);
        if (t < 90) maxGather = Math.max(maxGather, dist(18));
        else lip = [rnd(dist(18)), ...(style === 2 || style === 3 ? [rnd(dist(17))] : [])];
      }
      m.rim.push({
        style,
        scored: s.score[0],
        gatherMaxPrimaryWristToBallCentrePx: rnd(maxGather),
        wristsToNearRimPinAtFinishPx: lip,
      });
    }
    return { meta: m, sheet: canvas.toDataURL().split(',')[1] };
  });
  const to = process.env.QA_REPORT_DIR || 'docs/hoops/arcade';
  console.log(JSON.stringify(meta));
  assert.equal(meta.freePoseDraws, 247200);
  assert.equal(meta.touchingTileEdge, 0);
  for (const q of Object.values(meta.colorsAndViews))
    assert.deepEqual(Object.values(q), [8, 8, 8, 0]);
  for (const row of meta.rim) {
    assert.equal(row.scored, 2);
    assert(row.wristsToNearRimPinAtFinishPx.every((x) => x < 4));
    assert(row.gatherMaxPrimaryWristToBallCentrePx < 11);
  }
  await fs.writeFile(`${to}/azioni-in-campo.png`, Buffer.from(sheet, 'base64'));
  await fs.writeFile(`${to}/sprite-qa.json`, JSON.stringify(meta, null, 2) + '\n');
  console.log(meta);
} finally {
  await br.close();
}
