import { launch } from './common.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const b = await launch(),
  p = await b.newPage({ offline: true, viewport: { width: 1440, height: 900 } });
try {
  await p.goto(pathToFileURL(path.resolve('CASARDI-8-BIT-SCHOOL.html')).href + '#/hoops/3v3');
  await p.locator('#hgCourt .hg-broadcast').waitFor();
  await p.locator('#view').focus();
  await p.keyboard.down('d');
  const r = await p.evaluate(async () => {
    const cv = document.querySelector('#hgCourt .hg-broadcast');
    const tasks = [],
      times = [];
    let flips = 0;
    const proto = ImageBitmapRenderingContext.prototype,
      old = proto.transferFromImageBitmap;
    proto.transferFromImageBitmap = function (b) {
      if (this.canvas === cv) flips++;
      return old.call(this, b);
    };
    let start = 0,
      last = 0;
    const record = (l) => {
      for (const e of l) if (e.duration > 50) tasks.push([e.startTime, e.duration]);
    };
    const obs = new PerformanceObserver((l) => record(l.getEntries()));
    obs.observe({ type: 'longtask' });
    await new Promise((ok) => {
      function tick(t) {
        if (!start) start = t;
        else times.push(t - last);
        last = t;
        if (t - start >= 60000) ok();
        else requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
    record(obs.takeRecords());
    obs.disconnect();
    proto.transferFromImageBitmap = old;
    return {
      viewport: [innerWidth, innerHeight],
      canvas: [cv.width, cv.height],
      mode: document.querySelector('#hgGameType').textContent,
      clock: document.querySelector('#hgClock').textContent,
      presenter: cv.dataset.presenter,
      ms: Math.round(last - start),
      renderedFrames: flips,
      rafFPS: Math.round((times.length * 10000) / (last - start)) / 10,
      shownFPS: Math.round((flips * 10000) / (last - start)) / 10,
      tasksOver50ms: tasks.filter(([t]) => t >= start && t < last).map(([, d]) => d),
    };
  });
  await p.keyboard.up('d');
  console.log(r);
  assert(r.renderedFrames > 0);
  await fs.writeFile('docs/revisione/tempo-hoops.json', JSON.stringify(r, null, 2) + '\n');
} finally {
  await b.close();
}
