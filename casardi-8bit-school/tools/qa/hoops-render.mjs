// Exercise the native GL path even on the software CI driver. The separate
// production offline run exercises the cached broadcast with normal detection.
import { launch, URL } from './common.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const br = await launch();
try {
  const p = await br.newPage(),
    errors = [];
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(URL + '/?qa');
  const result = await p.evaluate(async () => {
    const { CourtView } = await import('/src/hoops/court.js'),
      { Match } = await import('/src/hoops/match.js');
    const src = await (await fetch('/src/hoops/court.js')).text(),
      threeUrl = src.match(/from\s*["']([^"']+three[^"']+)["']/)[1],
      T = await import(threeUrl);
    const r = new T.WebGLRenderer({ antialias: false }),
      s = new Match('3v3', 'b', 5411),
      v = new CourtView(r);
    v.software = false;
    v.roster(s);
    v.resize(860, 390, 860);
    v.draw(s, 0);
    const h = v.hoops[1],
      base = h.rest,
      uv = v.crowd.mesh.geometry.attributes.uv.array.slice();
    s.you.x = 8.7;
    s.you.z = 0.48;
    for (const q of s.players.filter((p) => p.team)) q.z = -6;
    s.shoot(s.you, 1, 'green');
    for (let j = 0; j < 280 && !s.stats.made; j++) s.tick();
    for (let j = 0; j < 11; j++) s.tick();
    v.draw(s, 1 / 60);
    const verts = h.net.geometry.attributes.position.array;
    let pinned = true,
      flex = 0;
    for (let i = 0; i < verts.length; i += 3) {
      const length = Math.hypot(
        verts[i] - base[i],
        verts[i + 1] - base[i + 1],
        verts[i + 2] - base[i + 2],
      );
      if (base[i + 1] > -0.035 && length > 1e-5) pinned = false;
      else flex = Math.max(flex, length);
    }
    const drawn = r.info.render.calls,
      arms = v.crowd.mesh.geometry.attributes.uv.array.some((x, i) => Math.abs(x - uv[i]) > 0.4),
      particles = v.fx.mesh.geometry.drawRange.count;
    const gl = r.getContext(),
      pix = new Uint8Array(4 * 860 * 390);
    gl.readPixels(0, 0, 860, 390, gl.RGBA, gl.UNSIGNED_BYTE, pix);
    const diff = new Set();
    for (let i = 0; i < pix.length; i += 112) diff.add(`${pix[i]}/${pix[i + 1]}/${pix[i + 2]}`);
    for (let j = 0; j < 255; j++) s.tick();
    v.draw(s, 1 / 60);
    const reset = v.crowd.mesh.geometry.attributes.uv.array.every(
      (x, i) => Math.abs(x - uv[i]) < 1e-6,
    );
    return {
      renderer: 'WebGL2 diretto, 3v3, SwiftShader',
      players: s.players.length,
      drawCallsAtSwish: drawn,
      atlas: [v.bench.map.image.width, v.bench.map.image.height],
      particlePool: v.fx.pool.length,
      liveParticles: particles,
      netLipPinned: pinned,
      maxNetDisplacementM: +flex.toFixed(3),
      crowdArmsRaised: arms,
      crowdReturnsToIdle: reset,
      score: s.score,
      pixelColorsSampled: diff.size,
      glError: gl.getError(),
    };
  });
  assert.deepEqual(errors, []);
  assert.equal(result.glError, 0);
  assert(
    result.netLipPinned &&
      result.maxNetDisplacementM > 0.035 &&
      result.crowdArmsRaised &&
      result.crowdReturnsToIdle &&
      result.liveParticles >= 16 &&
      result.pixelColorsSampled > 100 &&
      result.score[0] >= 2,
  );
  await fs.writeFile('docs/hoops/arcade/webgl.json', JSON.stringify(result, null, 2) + '\n');
  console.log(result);
} finally {
  await br.close();
}
