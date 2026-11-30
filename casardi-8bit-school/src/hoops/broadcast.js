import * as T from 'three';
import { SW, SH, FOOT, TAU, clamp } from './motion.js';
import { COURT } from './rules.js';
// In orthographic projection a travelling camera only translates/scales the
// image of fixed scenery. Save real, lit gym geometry once; composite the live
// RGBA player atlas, ball, net vertices, markers and FX at every presented RAF.
// This avoids rerunning the fragment pipeline on software/slow WebGL devices.
const surface = (w, h) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};
const basis = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 110);
basis.position.set(-5.35, 7.65, 18.3);
basis.lookAt(0, 0, 0);
basis.updateMatrixWorld();
const m = basis.matrixWorld.elements;
const U = (x, y, z) => x * m[0] + y * m[1] + z * m[2],
  V = (x, y, z) => x * m[4] + y * m[5] + z * m[6],
  Z = (x, y, z) => x * m[8] + y * m[9] + z * m[10];
function capture(v, center, w, h, ppm) {
  const r = v.renderer,
    tar = new T.WebGLRenderTarget(Math.ceil(w * ppm), Math.ceil(h * ppm));
  tar.texture.colorSpace = T.SRGBColorSpace;
  const cam = basis.clone();
  cam.left = -w / 2;
  cam.right = w / 2;
  cam.bottom = -h / 2;
  cam.top = h / 2;
  cam.updateProjectionMatrix();
  cam.position.set(...center).addScaledVector(new T.Vector3(m[8], m[9], m[10]), 43);
  cam.updateMatrixWorld();
  const prev = r.getRenderTarget(),
    fog = v.scene.fog,
    shift = 43 - Math.hypot(5.35, 7.65, 18.3) + Z(...center) - Z(0, 2.45, 0);
  let data;
  if (fog) {
    fog.near += shift;
    fog.far += shift;
  }
  try {
    r.setRenderTarget(tar);
    r.render(v.scene, cam);
    data = new Uint8Array(tar.width * tar.height * 4);
    r.readRenderTargetPixels(tar, 0, 0, tar.width, tar.height, data);
  } finally {
    if (fog) {
      fog.near -= shift;
      fog.far -= shift;
    }
    r.setRenderTarget(prev);
    tar.dispose();
  }
  const cv = surface(tar.width, tar.height),
    ctx = cv.getContext('2d', { willReadFrequently: !!v.software }),
    im = ctx.createImageData(cv.width, cv.height),
    row = cv.width * 4;
  for (let y = 0; y < cv.height; y++)
    im.data.set(data.subarray(y * row, (y + 1) * row), (cv.height - 1 - y) * row);
  ctx.putImageData(im, 0, 0);
  return { cv, u: U(...center), v: V(...center), w, h, z: Z(...center) };
}
export class Broadcast {
  constructor(v) {
    this.v = v;
    const r = v.renderer,
      scene = v.scene,
      old = scene.children.map((q) => q.visible),
      bg = scene.background,
      clear = r.getClearColor(new T.Color()),
      alpha = r.getClearAlpha();
    this.hoops = [];
    try {
      for (const q of scene.children)
        if (
          q === v.boardFace ||
          q === v.fx.mesh ||
          q === v.ball ||
          q === v.tick ||
          q === v.bench?.bodies.mesh ||
          q === v.bench?.feet.mesh ||
          v.hoops.some((h) => q === h.group || q === h.support || q === h.clockBoard)
        )
          q.visible = false;
      v.crowd.update(0, 0);
      this.back = capture(v, [0, 2.3, 0], 52, 36, 41);
      // Tight strip includes tier fronts and the scorer's table, so they still mask
      // spectators' legs. Eight cached raised-arm phases are played only on a score.
      this.cheers = [];
      for (let j = 0; j < 8; j++) {
        v.crowd.update(j * 0.125 + 0.021, 2);
        this.cheers.push(capture(v, [0, 1.33, -9.23], 34, 6.9, 41));
      }
      v.crowd.update(0, 0);
      for (const q of scene.children) if (!q.isLight) q.visible = false;
      scene.background = null;
      r.setClearColor(0, 0);
      for (const [i, h] of v.hoops.entries()) {
        const d = i ? 1 : -1;
        h.support.visible = true;
        const art = capture(v, [d * 13.65, 2.06, 0], 4.5, 5.3, 61);
        h.support.visible = false;
        this.hoops.push({ art, d, h });
      }
    } finally {
      scene.children.forEach((q, i) => (q.visible = old[i]));
      scene.background = bg;
      r.setClearColor(clear, alpha);
    }
    this.canvas = surface(1, 1);
    this.canvas.className = 'hg-broadcast';
    this.canvas.setAttribute('aria-hidden', 'true');
    // Keep the software presenter's source and destination on the same side of
    // the CPU/GPU boundary. Otherwise each atlas write incurs a texture round trip.
    // Present a sealed frame rather than letting the compositor re-rasterize
    // a deferred list of canvas draws while the next atlas is being written.
    if (typeof OffscreenCanvas !== 'undefined' && OffscreenCanvas.prototype.transferToImageBitmap) {
      const back = new OffscreenCanvas(1, 1),
        ctx = back.getContext('2d', { alpha: false, willReadFrequently: true });
      if (ctx) {
        this.flip = this.canvas.getContext('bitmaprenderer');
        if (this.flip) {
          this.buffer = back;
          this.ctx = ctx;
          this.canvas.dataset.presenter = 'bitmap';
        }
      }
    }
    this.ctx ??= this.canvas.getContext('2d', { alpha: false, willReadFrequently: !!v.software });
    this.inks = new WeakMap();
    this.cmd = [];
  }
  resize() {
    const gl = this.v.renderer.domElement;
    gl.classList.add('hg-backed');
    gl.after(this.canvas);
    if (this.canvas.width !== gl.width || this.canvas.height !== gl.height) {
      this.canvas.width = gl.width;
      this.canvas.height = gl.height;
      if (this.buffer) {
        this.buffer.width = gl.width;
        this.buffer.height = gl.height;
      }
    }
    this.ctx.imageSmoothingEnabled = false;
  }
  image(a) {
    const k = this.k,
      c = this.ctx;
    const dx = this.ox + (a.u - a.w / 2) * k,
      dy = this.oy - (a.v + a.h / 2) * k,
      dw = a.w * k,
      dh = a.h * k;
    // Source cropping avoids allocating huge temporary scaled background canvases.
    const x = Math.max(0, Math.round(dx)),
      y = Math.max(0, Math.round(dy)),
      r = Math.min(this.canvas.width, Math.round(dx + dw)),
      b = Math.min(this.canvas.height, Math.round(dy + dh));
    if (r <= x || b <= y) return;
    const sx = a.cv.width / dw,
      sy = a.cv.height / dh;
    c.drawImage(
      a.cv,
      Math.max(0, (x - dx) * sx),
      Math.max(0, (y - dy) * sy),
      (r - x) * sx,
      (b - y) * sy,
      x,
      y,
      r - x,
      b - y,
    );
  }
  // Paint a rectangular texture on its actual 3D parallelogram, nearest filtered.
  plane(cv, sx, sw, p0, p1, p2) {
    const c = this.ctx,
      k = this.k,
      x = this.ox + k * U(...p0),
      y = this.oy - k * V(...p0),
      a = p1.map((v, i) => v - p0[i]),
      b = p2.map((v, i) => v - p0[i]);
    c.setTransform(
      (k * U(...a)) / sw,
      (-k * V(...a)) / sw,
      (k * U(...b)) / cv.height,
      (-k * V(...b)) / cv.height,
      x,
      y,
    );
    c.drawImage(cv, sx, 0, sw, cv.height, 0, 0, sw, cv.height);
    c.setTransform(1, 0, 0, 1, 0, 0);
  }
  // A WebGL CanvasTexture can still be resident on the GPU. Read each tiny
  // sign, ball or marker only when its painted version changes; sharing that
  // GPU-backed source directly forces a readback on every 2D draw on SwiftShader.
  ink(tex) {
    let entry = this.inks.get(tex);
    const src = tex.image;
    if (!entry) {
      const cv = surface(src.width, src.height);
      entry = { cv, ctx: cv.getContext('2d', { willReadFrequently: true }), version: -1 };
      this.inks.set(tex, entry);
    }
    if (entry.version !== tex.version) {
      entry.ctx.putImageData(src.getContext('2d').getImageData(0, 0, src.width, src.height), 0, 0);
      entry.version = tex.version;
    }
    return entry.cv;
  }
  placard(mesh) {
    const { width: w, height: h } = mesh.geometry.parameters,
      co = Math.cos(mesh.rotation.y),
      si = Math.sin(mesh.rotation.y),
      { x, y, z } = mesh.position,
      p0 = [x - (w * co) / 2, y + h / 2, z + (w * si) / 2];
    this.plane(
      this.ink(mesh.material.map),
      0,
      mesh.material.map.image.width,
      p0,
      [x + (w * co) / 2, y + h / 2, z - (w * si) / 2],
      [p0[0], y - h / 2, p0[2]],
    );
  }
  rim(d, h) {
    const k = this.k,
      c = this.ctx,
      x = d * COURT.rim,
      base = COURT.y;
    const co = Math.cos(h.group.rotation.z),
      si = Math.sin(h.group.rotation.z),
      xy = (a, b, z) => {
        const wx = x + co * a - si * b,
          wy = base + si * a + co * b;
        return [this.ox + k * U(wx, wy, z), this.oy - k * V(wx, wy, z)];
      };
    const v = h.net.geometry.attributes.position.array;
    c.beginPath();
    for (let j = 0; j < v.length; j += 6) {
      c.moveTo(...xy(v[j], v[j + 1], v[j + 2]));
      c.lineTo(...xy(v[j + 3], v[j + 4], v[j + 5]));
    }
    c.strokeStyle = '#fff0d7';
    c.lineWidth = Math.max(1, k * 0.025);
    c.stroke();
    c.beginPath();
    for (let j = 0; j <= 20; j++) {
      const t = (j / 20) * TAU,
        p = xy(COURT.r * Math.cos(t), 0, COURT.r * Math.sin(t));
      if (j === 0) c.moveTo(...p);
      else c.lineTo(...p);
    }
    c.strokeStyle = '#ff7844';
    c.lineWidth = Math.max(2, k * 0.082);
    c.stroke();
  }
  draw(s) {
    const v = this.v,
      cam = v.camera,
      bench = v.bench,
      c = this.ctx,
      cv = this.canvas,
      k = (this.k = cv.width / (cam.right - cam.left)),
      { x, y, z } = cam.position;
    this.ox = cv.width / 2 - U(x, y, z) * k;
    this.oy = cv.height / 2 + V(x, y, z) * k;
    // The cached court covers the frame but is an RGBA source: Skia cannot
    // infer that it replaces the previous picture. An explicit full discard
    // prevents the recorder replaying hundreds of old paint operations.
    c.clearRect(0, 0, cv.width, cv.height);
    this.image(this.back);
    if (s.elapsed < s.cheerUntil && !v.reduced)
      this.image(this.cheers[Math.floor(s.elapsed * 8) % 8]);
    this.placard(v.boardFace);
    if (this.words !== bench.words) {
      this.atlas = surface(SW, SH * bench.n);
      this.actx = this.atlas.getContext('2d', { willReadFrequently: !!v.software });
      this.words = bench.words;
      this.img = new ImageData(new Uint8ClampedArray(this.words.buffer), SW, SH * bench.n);
    }
    this.actx.putImageData(this.img, 0, 0);
    const feet = bench.feet.v.array,
      n = bench.n;
    for (let i = 0; i < n * 2 + 3; i++) {
      const j = 12 * i;
      if (feet[j] === feet[j + 3]) continue;
      const kind =
        i === n * 2 + 1
          ? 3
          : i === n * 2 + 2
            ? 4
            : i < n || i === n * 2
              ? 0
              : 1 + s.players[i - n].team;
      this.plane(
        this.ink(v.footMap),
        kind * 48,
        48,
        [feet[j + 9], feet[j + 10], feet[j + 11]],
        [feet[j + 6], feet[j + 7], feet[j + 8]],
        [feet[j], feet[j + 1], feet[j + 2]],
      );
    }
    const queue = this.cmd;
    queue.length = 0;
    const add = (z, kind, item) => queue.push({ z, kind, item });
    for (const p of s.players) add(Z(p.x, p.y + 0.035, p.z), 'p', p);
    const b = v.ball.position;
    add(Z(b.x, b.y, b.z), 'ball', s.ball);
    for (const obj of this.hoops) {
      add(Z(obj.d * COURT.board, 2.15, 0), 'support', obj);
      add(Z(obj.d * COURT.rim, COURT.y - 0.2, 0), 'rim', obj);
    }
    for (const p of v.fx.pool) if (p.life > 0) add(Z(p.x, p.y, p.z), 'fx', p);
    queue.sort((a, b) => a.z - b.z);
    for (const op of queue) {
      const p = op.item;
      if (op.kind === 'support') {
        this.image(p.art);
        this.placard(p.h.clockBoard);
        continue;
      }
      if (op.kind === 'rim') {
        this.rim(p.d, p.h);
        continue;
      }
      const x = Math.round(this.ox + U(p.x, p.y, p.z) * k),
        y = Math.round(this.oy - V(p.x, p.y, p.z) * k);
      if (op.kind === 'p') {
        const h = v.actors[p.id].height * k,
          w = (h * SW) / SH;
        c.save();
        c.translate(x, y);
        if (p.fallen > s.elapsed)
          c.rotate(
            p.fallDir *
              1.14 *
              Math.sin(Math.PI * clamp((p.fallen - s.elapsed) / 0.75, 0, 1)) ** 0.58,
          );
        c.drawImage(this.atlas, 0, p.id * SH, SW, SH, -w / 2, (-h * FOOT) / SH, w, h);
        c.restore();
      } else if (op.kind === 'ball') {
        const w = k * v.ball.scale.x;
        c.save();
        c.translate(x, y);
        c.rotate(-v.ball.material.rotation);
        c.drawImage(this.ink(v.ball.material.map), -w / 2, -w / 2, w, w);
        c.restore();
      } else {
        c.fillStyle = p.css;
        const sz = Math.max(1, Math.round(p.d * k));
        c.fillRect(x - (sz >> 1), y - (sz >> 1), sz, sz);
      }
    }
    const a = v.tick.position,
      w = k * v.tick.scale.x,
      h = k * v.tick.scale.y;
    c.drawImage(
      this.ink(v.tick.material.map),
      Math.round(this.ox + U(a.x, a.y, a.z) * k - w / 2),
      Math.round(this.oy - V(a.x, a.y, a.z) * k - h / 2),
      w,
      h,
    );
    if (this.flip) this.flip.transferFromImageBitmap(this.buffer.transferToImageBitmap());
    this.frames = (this.frames || 0) + 1;
  }
}
