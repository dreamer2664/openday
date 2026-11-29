import { launch, URL } from './common.mjs';
import fs from 'node:fs/promises';
const b = await launch(),
  entries = [];
try {
  for (const [width, height, scale, site] of [
    [1366, 768, 420, 'piazza'],
    [1366, 768, 570, 'piazza'],
    [1366, 768, 760, 'piazza'],
    [1366, 768, 570, 'musica'],
    [390, 844, 570, 'piazza'],
    ...(process.env.QA_COURT
      ? [
          [1366, 768, 570, 'corte'],
          [390, 844, 570, 'corte'],
        ]
      : []),
  ]) {
    const p = await b.newPage({
      viewport: { width, height },
      hasTouch: width < 500,
      deviceScaleFactor: width < 500 ? 2 : 1,
    });
    await p.goto(URL + '/?qa');
    await p.evaluate(() => document.fonts.ready);
    await p.evaluate(() =>
      document
        .querySelector('#start')
        .addEventListener('click', () => performance.mark('boot-click'), { once: true }),
    );
    await p.locator('#start').click();
    await p.waitForFunction(() => window.__visit.ready());
    const boot = await p.evaluate(
      () => performance.now() - performance.getEntriesByName('boot-click').at(-1).startTime,
    );
    await p.evaluate(
      ([q, s]) => {
        window.__visit.quality(q);
        if (s === 'corte')
          window.__visit.fixture({ x: 6.0, y: -0.3, z: -18.2, yaw: 0.12, pitch: 0.02 });
        if (s === 'musica')
          window.__visit.fixture({ x: -7.6, y: 4.2, z: 1.3, yaw: 0.43, pitch: 0 });
      },
      [scale, site],
    );
    await p.locator('#view').screenshot({ path: `.cache/qualita-${width}-${scale}-${site}.png` });
    await p.keyboard.down('w');
    await p.keyboard.down('l');
    const m = await p.evaluate(async () => {
      const next = () => new Promise((r) => requestAnimationFrame(r));
      for (let i = 0; i < 15; i++) await next();
      const dt = [];
      let prev = await next();
      const first = window.__visit.state().pose.frames;
      for (let i = 0; i < 75; i++) {
        const now = await next();
        dt.push(now - prev);
        prev = now;
      }
      const canvas = document.querySelector('#view'),
        gl = canvas.getContext('webgl2'),
        ext = gl.getExtension('WEBGL_debug_renderer_info');
      return {
        renderedFrames: window.__visit.state().pose.frames - first,
        n: dt.length,
        fps: (1000 * dt.length) / dt.reduce((a, b) => a + b, 0),
        minFPS: 1000 / Math.max(...dt),
        p95ms: [...dt].sort((a, b) => a - b)[Math.ceil(0.95 * dt.length) - 1],
        durationMs: dt.reduce((a, b) => a + b, 0),
        pose: window.__visit.state().pose,
        heap: performance.memory?.usedJSHeapSize || null,
        device: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
        pageLoadMs: performance.getEntriesByType('navigation')[0].loadEventEnd,
      };
    });
    await p.keyboard.up('w');
    await p.keyboard.up('l');
    entries.push({ width, height, scale, site, clickToReadyUpperBoundMs: boot, ...m });
    await p.close();
  }
  await fs.writeFile(
    `${process.env.QA_REPORT_DIR || 'docs/qa'}/performance.json`,
    JSON.stringify(
      {
        browser: b.version(),
        environment:
          'Chromium headless shell, ANGLE / SwiftShader, sandbox Linux; 15 warmup + 75 rAF consecutivi, W+L; server dev locale; una prova per profilo',
        entries,
      },
      null,
      2,
    ) + '\n',
  );
  for (const e of entries)
    console.log(
      e.site,
      e.width,
      e.scale,
      `${e.pose.width}x${e.pose.height}`,
      e.fps.toFixed(1),
      e.minFPS.toFixed(1),
      e.p95ms.toFixed(1),
      Math.round(e.clickToReadyUpperBoundMs),
    );
} finally {
  await b.close();
}
