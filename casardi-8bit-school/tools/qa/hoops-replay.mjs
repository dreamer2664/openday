// Reproducible A/B: same normal controls in the old/new development games,
// advanced four simulation ticks per image. The camera crop translates only;
// 1 output pixel = 1 displayed CSS pixel. No posed stand-ins or retouching.
import { URL, launch } from './common.mjs';
import fs from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
const old = '17d3cfc2e88cc9b8f59576dadb3b4fe1a1b42c9d',
  dir = '.cache/redraw/replay';
const br = await launch();
try {
  for (const v of ['prima', 'adesso']) {
    const p = await br.newPage({ viewport: { width: 1280, height: 720 } }),
      dest = dir + '/' + v;
    await fs.mkdir(dest, { recursive: true });
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    if (v === 'prima') {
      const files = Object.fromEntries(
        ['motion', 'match', 'raster', 'court'].map((k) => [
          k,
          execFileSync('git', ['show', old + ':casardi-8bit-school/src/hoops/' + k + '.js'], {
            encoding: 'utf8',
          }),
        ]),
      );
      await p.route(/\/src\/hoops\/(?:motion|match|raster|court)\.js(?:\?.*)?$/, async (route) => {
        const name = new globalThis.URL(route.request().url()).pathname
          .split('/')
          .at(-1)
          .split('.')[0];
        let source = files[name];
        if (name === 'court') {
          const current = await (await route.fetch()).text();
          const uri = current.match(/import \* as T from ["']([^"']+)["']/)[1];
          source = source.replace("from 'three'", 'from ' + JSON.stringify(uri));
        }
        await route.fulfill({ body: source, contentType: 'application/javascript' });
      });
    }
    await p.goto(URL + '/?qa');
    await p.locator('#hoopsQuick').click();
    await p.evaluate(() => window.__visit.hoops().freeze());
    const select = async (k, mode) => {
      await p.locator(`[data-baller="${k}"]`).click();
      await p.locator(`[data-mode="${mode}"]`).click();
      await p.locator('#hgStart').click();
    };
    let frame = 0;
    const capture = async () => {
      const data = await p.evaluate(() => {
        window.__visit.hoops().step(4);
        const view = document.querySelector('#view'),
          vw = view.clientWidth,
          vh = view.clientHeight;
        const thumb = (window._replayProbe ??= document.createElement('canvas'));
        thumb.width = view.width;
        thumb.height = view.height;
        const read = thumb.getContext('2d', { willReadFrequently: true });
        read.drawImage(view, 0, 0);
        const pix = read.getImageData(0, 0, thumb.width, thumb.height).data;
        let sx = 0,
          sy = 0,
          num = 0;
        for (let i = 0; i < pix.length; i += 4) {
          if (
            pix[i + 1] >= 249 &&
            pix[i] >= 222 &&
            pix[i] < 241 &&
            pix[i + 2] > 139 &&
            pix[i + 2] < 165
          ) {
            const q = i / 4;
            sx += q % thumb.width;
            sy += Math.floor(q / thumb.width);
            num++;
          }
        }
        if (!num) throw Error('P1 marker not in framebuffer');
        const out = (window._replayCrop ??= document.createElement('canvas'));
        out.width = 386;
        out.height = 270;
        const g = out.getContext('2d');
        g.imageSmoothingEnabled = false;
        const x = Math.round(
            Math.max(0, Math.min(vw - out.width, ((sx / num) * vw) / thumb.width - 128)),
          ),
          y = Math.round(
            Math.max(0, Math.min(vh - out.height, ((sy / num) * vh) / thumb.height - 59)),
          );
        g.drawImage(thumb, -x, -y, vw, vh);
        return out.toDataURL().split(',')[1];
      });
      await fs.writeFile(
        `${dest}/${String(frame++).padStart(3, '0')}.png`,
        Buffer.from(data, 'base64'),
      );
    };
    await select('rug', 'practice');
    for (let i = 0; i < 106; i++) {
      if (i === 8) {
        await p.keyboard.down('d');
        await p.keyboard.down('s');
      }
      if (i === 19) await p.keyboard.press('q');
      if (i === 28) await p.keyboard.press('e');
      if (i === 35) await p.keyboard.up('s');
      if (i === 43) await p.keyboard.up('d');
      if (i === 45) await p.keyboard.down('Space');
      if (i === 63) await p.keyboard.up('Space');
      await capture();
    }
    let s = await p.evaluate(() => window.__visit.hoops().state());
    assert(s.stats.greens);
    assert(s.score[0] > 0);
    await p.keyboard.press('Escape');
    await p.locator('[data-h="roster"]').click();
    await select('b', 'contest');
    for (let i = 0; i < 53; i++) {
      if (i === 0) {
        await p.keyboard.down('d');
        await p.keyboard.down('Shift');
      }
      if (i === 11) await p.keyboard.down('Space');
      if (i === 27) {
        await p.keyboard.up('Space');
        await p.keyboard.up('d');
        await p.keyboard.up('Shift');
      }
      await capture();
    }
    s = await p.evaluate(() => window.__visit.hoops().state());
    assert.equal(s.stats.dunks, 1);
    assert.deepEqual(errs, []);
    console.log(v, frame, 'frames; practice green and completed windmill');
    await p.close();
  }
} finally {
  await br.close();
}
