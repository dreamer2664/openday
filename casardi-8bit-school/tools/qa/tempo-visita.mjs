// Production file, no QA camera or test clock. Hold W + J for a real minute in the
// piazza; count actual school draws as well as RAF. Exclude only scene startup.
import { launch } from './common.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const mobile = process.env.TOUCH_VIEWPORT === '1';
const b = await launch(),
  p = await b.newPage({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    deviceScaleFactor: mobile ? 2 : 1,
    hasTouch: mobile,
    isMobile: mobile,
    offline: true,
  }),
  seconds = Number(process.env.MEASURE_SECONDS || 60);
try {
  await p.goto(pathToFileURL(path.resolve('CASARDI-8-BIT-SCHOOL.html')).href + '#/visita');
  await p.locator('#tutorial').waitFor();
  await p.locator('[data-action=understood]').click();
  await p.locator('#view').focus();
  await p.keyboard.down('j');
  await p.keyboard.down('w');
  const data = await p.evaluate(async (sec) => {
    let draws = 0;
    const gl = document.querySelector('#view').getContext('webgl2'),
      proto = WebGL2RenderingContext.prototype,
      old = proto.drawElements;
    proto.drawElements = function (...args) {
      if (this === gl) draws++;
      return old.apply(this, args);
    };
    const tasks = [];
    const observer = new PerformanceObserver((l) => {
      for (const e of l.getEntries()) tasks.push([e.startTime, e.duration]);
    });
    observer.observe({ type: 'longtask' });
    const times = [],
      buckets = [];
    let start = 0,
      last = 0,
      beg = 0,
      n = 0,
      oldDraws = 0;
    await new Promise((ok) => {
      function tick(t) {
        if (!start) {
          start = last = beg = t;
        } else {
          times.push(t - last);
          last = t;
          if (draws > oldDraws) n++;
          oldDraws = draws;
          if (t - beg >= 2995) {
            buckets.push(Math.round((n * 10000) / (t - beg)) / 10);
            beg = t;
            n = 0;
          }
          if (t - start >= sec * 1000) {
            ok();
            return;
          }
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
    for (const e of observer.takeRecords()) tasks.push([e.startTime, e.duration]);
    observer.disconnect();
    proto.drawElements = old;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const span = last - start;
    const sorted = [...times].sort((a, b) => a - b);
    return {
      viewport: [innerWidth, innerHeight],
      deviceScaleFactor: devicePixelRatio,
      canvas: [gl.canvas.width, gl.canvas.height],
      driver: ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
      windowMs: Math.round(span),
      rafFPS: +((1000 * times.length) / span).toFixed(1),
      drawnFPSper3s: buckets,
      medianMs: sorted[times.length >> 1],
      p95Ms: sorted[Math.floor(0.95 * times.length)],
      tasksOver50ms: tasks.filter(([t, d]) => t >= start && t < last && d > 50).map(([, d]) => d),
      actualDrawCalls: draws,
    };
  }, seconds);
  await p.keyboard.up('w');
  await p.keyboard.up('j');
  console.log(JSON.stringify(data, null, 2));
  if (seconds >= 60)
    await fs.writeFile(
      'docs/revisione/tempo-visita' + (mobile ? '-mobile' : '') + '.json',
      JSON.stringify(data, null, 2) + '\n',
    );
} finally {
  await b.close();
}
