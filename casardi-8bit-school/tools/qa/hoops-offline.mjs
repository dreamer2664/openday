// User-visible production only: offline file, opaque srcdoc, and mobile Chromium emulation.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { launch } from './common.mjs';
const file = path.resolve(process.argv[2] || 'CASARDI-8-BIT-SCHOOL.html'),
  html = await fs.readFile(file, 'utf8'),
  br = await launch(),
  report = [];
try {
  for (const mode of ['desktop-file', 'opaque-srcdoc', 'touch-file']) {
    const mobile = mode === 'touch-file',
      ctx = await br.newContext({
        offline: true,
        viewport: mobile ? { width: 390, height: 844 } : { width: 1280, height: 720 },
        isMobile: mobile,
        hasTouch: mobile,
      });
    try {
      const p = await ctx.newPage(),
        http = [],
        errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      p.on('request', (r) => {
        if (/^https?:/.test(r.url())) http.push(r.url());
      });
      let f = p.mainFrame();
      if (mode === 'opaque-srcdoc') {
        await p.goto('about:blank');
        await p.evaluate((h) => {
          document.body.style.margin = '0';
          const el = document.createElement('iframe');
          el.setAttribute('sandbox', 'allow-scripts');
          el.style.cssText = 'width:100vw;height:100vh;border:0;display:block';
          el.srcdoc = h;
          document.body.append(el);
        }, html);
        await p.frameLocator('iframe').locator('#hoopsQuick').waitFor();
        f = p.frames().find((q) => q !== p.mainFrame());
      } else await p.goto(pathToFileURL(file).href);
      const go = async (selector) =>
        mobile ? f.locator(selector).tap() : f.locator(selector).click();
      await go('#hoopsQuick');
      await f.locator('#hgTitle').waitFor();
      assert(
        await f.evaluate(
          () => typeof window.__visit === 'undefined' && typeof window.__hoops === 'undefined',
        ),
      );
      await f.evaluate(() =>
        Promise.all([...document.querySelectorAll('#hgCards img')].map((im) => im.decode())),
      );
      assert(
        await f.evaluate(() =>
          [...document.querySelectorAll('#hgCards img')].every(
            (im) => im.naturalWidth === 96 && im.src.startsWith('data:'),
          ),
        ),
      );
      await go('[data-h="rotate"]');
      await go('[data-baller="a"]');
      await go('[data-mode="practice"]');
      await go('#hgStart');
      await f.locator('#hgPlay').waitFor();
      let cd = null;
      if (mobile) cd = await ctx.newCDPSession(p);
      const b = mobile ? await f.locator('[data-pad="shot"]').boundingBox() : null;
      await f.locator('#view').focus();
      if (mobile)
        await cd.send('Input.dispatchTouchEvent', {
          type: 'touchStart',
          touchPoints: [{ x: b.x + b.width / 2, y: b.y + b.height / 2, id: 1 }],
        });
      else await p.keyboard.down('Space');
      await f.waitForFunction(
        () => document.querySelector('.meter-head span').textContent === 'VERDE!',
        null,
        { timeout: 4000 },
      );
      if (mobile) await cd.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      else await p.keyboard.up('Space');
      await f.waitForFunction(
        () => Number(document.querySelector('#hgLeft').textContent) > 0,
        null,
        { timeout: 5000 },
      );
      const actualPoints = await f.locator('#hgLeft').textContent();
      await go('[data-h="exit"]');
      assert.equal(await f.locator('#room').textContent(), 'Atrio delle cartucce');
      let perf = null;
      if (mode !== 'opaque-srcdoc') {
        await f.locator('.gameBar [data-action="home"]').click();
        await go('#hoopsQuick');
        await go('[data-mode="3v3"]');
        await go('#hgStart');
        await f.locator('#view').focus();
        await p.keyboard.down('d');
        perf = await f.evaluate(async () => {
          const stamps = [],
            counts = [],
            clock = document.querySelector('#hgClock'),
            from = clock.textContent,
            v = document.querySelector('#view'),
            surface = document.querySelector('#hgCourt .hg-broadcast') || v;
          const bitmap = surface.dataset.presenter === 'bitmap',
            flip = bitmap ? ImageBitmapRenderingContext.prototype : null,
            swap = flip?.transferFromImageBitmap;
          const proto = CanvasRenderingContext2D.prototype,
            old = proto.drawImage;
          let painted = 0;
          // External observer, not a production hook. The 14×10 control marker is
          // the last draw of an actual broadcast frame; idle RAF callbacks cannot pass.
          if (bitmap)
            flip.transferFromImageBitmap = function (frame) {
              if (this.canvas === surface) painted++;
              return swap.call(this, frame);
            };
          else if (surface !== v)
            proto.drawImage = function (im, ...args) {
              if (this.canvas === surface && im.width === 14 && im.height === 10) painted++;
              return old.call(this, im, ...args);
            };
          try {
            await new Promise((done) => {
              let warm = 28;
              const frame = (t) => {
                if (warm > 0) warm--;
                else {
                  stamps.push(t);
                  counts.push(painted);
                }
                if (stamps.length === 451) done();
                else requestAnimationFrame(frame);
              };
              requestAnimationFrame(frame);
            });
          } finally {
            proto.drawImage = old;
            if (bitmap) flip.transferFromImageBitmap = swap;
          }
          const rnd = (v) => Math.round(v * 10) / 10,
            measure = (a, b) => {
              const deltas = stamps
                  .slice(a + 1, b + 1)
                  .map((t, i) => t - stamps[a + i])
                  .sort((x, y) => x - y),
                dt = stamps[b] - stamps[a];
              return {
                elapsedMs: rnd(dt),
                fps: rnd((1000 * (b - a)) / dt),
                medianMs: rnd(deltas[Math.ceil(deltas.length * 0.5) - 1]),
                p95Ms: rnd(deltas[Math.ceil(deltas.length * 0.95) - 1]),
                ...(surface !== v ? { actualFrames: counts[b] - counts[a] } : {}),
              };
            };
          const windows = [measure(0, 150), measure(150, 300), measure(300, 450)],
            gl = v.getContext('webgl2'),
            ext = gl.getExtension('WEBGL_debug_renderer_info');
          return {
            scene: '3v3, 6 atleti e IA, D tenuto, partita attiva',
            rafIntervals: 150,
            warmup: 28,
            ...windows[0],
            windows,
            combined: measure(0, 450),
            clock: [from, clock.textContent],
            presenter:
              surface === v
                ? 'WebGL'
                : 'camera ortografica 3D in cache + atlante giocatori condiviso',
            buffer: [surface.width, surface.height],
            viewport: [innerWidth, innerHeight],
            gpu: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : null,
          };
        });
        assert.notEqual(perf.clock[0], perf.clock[1]);
        if (perf.combined.actualFrames !== undefined) assert(perf.combined.actualFrames >= 448);
        await p.keyboard.up('d');
        await go('[data-h="exit"]');
      }
      assert.deepEqual(http, []);
      assert.deepEqual(errors, []);
      const row = {
        mode,
        chromium: br.version(),
        actualPracticePoints: actualPoints,
        returned: 'atrio',
        portraitsDecoded: 5,
        httpRequests: http.length,
        uncaughtErrors: errors.length,
        devHooks: false,
        perf,
      };
      report.push(row);
      console.log(row);
    } finally {
      await ctx.close();
    }
  }
  await fs.writeFile(
    `${process.env.QA_REPORT_DIR || 'docs/hoops/arcade'}/hoops-offline.json`,
    JSON.stringify(report, null, 2) + '\n',
  );
} finally {
  await br.close();
}
