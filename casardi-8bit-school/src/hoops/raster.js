import { paintedCels, INK } from './wardrobe.js';
import { BALLERS } from './roster.js';
import { NESPixelMotionEngine, SW, SH, FOOT, ART_SCALE, TAU, clamp } from './motion.js';
// Orthographic camera basis, shared with the world-space hand target. Closer
// feet project DOWN the parquet; turning is continuous, costumes have 8 views.
const ELEV = Math.atan2(7.65, Math.hypot(18.3, 5.35)),
  UP = Math.cos(ELEV),
  DEPTH = Math.sin(ELEV);
export class BallerRaster {
  constructor(key, nes = true) {
    this.key = key;
    this.cfg = BALLERS[key];
    this.engine = new NESPixelMotionEngine();
    Object.assign(this, paintedCels(key, nes));
    const c = (this.canvas = document.createElement('canvas'));
    c.width = SW;
    c.height = SH;
    this.ctx = c.getContext('2d');
    this.ctx.imageSmoothingEnabled = false;
    this.img = this.ctx.createImageData(SW, SH);
    this.pixels = new Uint32Array(this.img.data.buffer);
    this.mask = new Uint32Array(SW * SH);
    this.p = Array.from({ length: 21 }, () => [0, 0, 0]);
    this.order = new Float32Array(8);
    this.idx = new Uint8Array(8);
  }
  // Inverse affine sample in dest pixel centres. No canvas transforms, edge AA,
  // asynchronous image loads or visible 3D parts; nearest neighbours only.
  stamp(c, dim, x, y, ux, uy, vx, vy, ax, ay) {
    const w = c.w,
      h = c.h,
      det = ux * vy - uy * vx;
    if (Math.abs(det) < 0.008) return;
    const ox = x - ux * ax - vx * ay,
      oy = y - uy * ax - vy * ay,
      wx = ux * w,
      wy = uy * w,
      hx = vx * h,
      hy = vy * h;
    const l = Math.max(0, Math.floor(ox + Math.min(0, wx) + Math.min(0, hx))),
      r = Math.min(SW, Math.ceil(ox + Math.max(0, wx) + Math.max(0, hx))),
      t = Math.max(0, Math.floor(oy + Math.min(0, wy) + Math.min(0, hy))),
      b = Math.min(SH, Math.ceil(oy + Math.max(0, wy) + Math.max(0, hy)));
    const du = vy / det,
      dv = -uy / det,
      eu = -vx / det,
      ev = ux / det,
      xx = l + 0.5 - ox,
      yy = t + 0.5 - oy,
      src = dim ? c.dim : c.lit,
      dst = this.pixels;
    let u0 = xx * du + yy * eu,
      v0 = xx * dv + yy * ev;
    for (let j = t; j < b; j++, u0 += eu, v0 += ev) {
      let u = u0,
        v = v0,
        o = j * SW + l;
      for (let i = l; i < r; i++, u += du, v += dv, o++) {
        if (u >= 0 && u < w && v >= 0 && v < h) {
          const col = src[(v | 0) * w + (u | 0)];
          if (col) dst[o] = col;
        }
      }
    }
    this.lo = Math.min(this.lo, t);
    this.hi = Math.max(this.hi, b);
  }
  bone(c, a, b, width, pin, end, dim, flip = false) {
    let dx = b[0] - a[0],
      dy = b[1] - a[1],
      len = Math.hypot(dx, dy);
    if (len < 0.001) {
      dy = 1;
      len = 1;
    }
    const ex = dx / len,
      ey = dy / len,
      sx = width * (flip ? -1 : 1),
      sy = Math.max(3, len) / (end - pin);
    this.stamp(c, dim, a[0], a[1], ey * sx, -ex * sx, ex * sy, ey * sy, c.w * 0.5, pin);
  }
  // A few untextured cloth/skin gussets bridge the upper seams. No outlines at
  // joints: the final one-pixel contour goes around the *assembled* silhouette.
  patch(arr, col) {
    let top = SH,
      bot = 0;
    for (const p of arr) {
      top = Math.min(top, p[1]);
      bot = Math.max(bot, p[1]);
    }
    for (let y = Math.max(0, Math.ceil(top - 0.5)); y < Math.min(SH, Math.ceil(bot - 0.5)); y++) {
      let l = SW,
        r = -1;
      const sy = y + 0.5;
      for (let j = 0; j < arr.length; j++) {
        const a = arr[j],
          b = arr[(j + 1) % arr.length];
        if (a[1] > sy === b[1] > sy) continue;
        const x = a[0] + ((b[0] - a[0]) * (sy - a[1])) / (b[1] - a[1]);
        l = Math.min(l, x);
        r = Math.max(r, x);
      }
      if (r >= l) {
        let a = Math.max(0, Math.ceil(l - 0.5)),
          b = Math.min(SW, Math.ceil(r - 0.5));
        if (b > a) this.pixels.fill(this.colors[col], y * SW + a, y * SW + b);
      }
    }
  }
  disc(cx, cy, r, pen) {
    const col = this.colors[pen];
    for (let y = Math.max(0, Math.ceil(cy - r)); y <= Math.min(SH - 1, Math.floor(cy + r)); y++) {
      const hw = Math.sqrt(Math.max(0, r * r - (y - cy) ** 2));
      const l = Math.max(0, Math.ceil(cx - hw)),
        h = Math.min(SW, Math.floor(cx + hw) + 1);
      if (h > l) this.pixels.fill(col, y * SW + l, y * SW + h);
    }
  }
  leg(s, dim) {
    const p = this.p,
      set = this.set,
      hip = p[5 + s],
      knee = p[7 + s],
      an = p[9 + s],
      to = p[11 + s],
      v = this.view,
      w = this.build,
      sign = this.mirror ? -1 : 1;
    // Heel/cuff meet at the ankle instead of pointing a tube at the toe.
    this.disc(knee[0], knee[1], 2.2 * w, dim ? 4 : 5);
    this.bone(set.calf, knee, an, 0.89 * w, 2.6, 18.4, dim, s === 1 && v !== 2);
    const boot = set['shoe' + v],
      side = v > 0 && v < 4,
      dir = side ? sign : s === 0 ? -1 : 1,
      tilt = side ? clamp((to[1] - an[1] - 2) * 0.065, -0.42, 0.43) : 0.03 * (1 - s * 2),
      co = Math.cos(tilt),
      si = Math.sin(tilt);
    this.stamp(
      boot,
      dim,
      an[0],
      an[1],
      dir * co * 0.82,
      si * 0.82,
      -dir * si * 0.83,
      co * 0.83,
      side ? 3.5 : boot.w * 0.5,
      3.3,
    );
    this.bone(set.thigh, hip, knee, 0.89 * w, 4.3, 18.6, dim, s === 0 && v !== 2);
  }
  shorts() {
    const p = this.p,
      [x, y] = p[0],
      side = this.view === 2,
      w = (side ? 5.5 : 7.0) * this.build,
      shift = Math.sin(this.angle) * 0.9;
    this.patch(
      [
        [x - w + 1, y - 4],
        [x + w - 1, y - 4],
        [x + w + 1, y + 0.8],
        [x + w, y + 4.5],
        [x + shift + 1, y + 6],
        [x - w, y + 3],
        [x - w - 1, y + 1],
      ],
      22,
    );
    this.patch(
      [
        [x - w + 1, y - 4],
        [x + w - 1, y - 3],
        [x + w - 1, y + 1],
        [x + shift + 2, y + 3],
        [x + shift, y + 1],
        [x - w + 1, y + 2],
      ],
      23,
    );
    this.patch(
      [
        [x - w + 1, y - 2],
        [x - 0.5, y],
        [x + w - 1, y - 2],
        [x + w - 1, y - 0.6],
        [x + 1, y + 1.3],
        [x - w, y - 0.6],
      ],
      22,
    );
  }
  shirt() {
    const p = this.p,
      set = this.set,
      c = set['s' + this.oct],
      top = p[3],
      low = p[0],
      w = this.build,
      // Bottom of a tank is at the waistband, above the femoral joint.
      bx = low[0],
      by = low[1] - 0.7,
      dx = (bx - top[0]) / c.h,
      dy = (by - top[1]) / c.h,
      roll =
        clamp((p[14][1] - p[13][1]) * 0.045, -0.15, 0.15) * (Math.cos(this.angle) < 0 ? -1 : 1);
    this.stamp(c, false, top[0], top[1], w * 0.94, roll, dx, dy, c.w * 0.5, 0.8);
    // Nearest sampling can erase a complete row of a little 3x5 digit when the
    // torso leans. Pin the printed badge after skinning, without scaling its grid.
    if (this.view !== 2) {
      const v = this.view,
        num = set.number,
        off = v === 1 ? (this.mirror ? -1 : 1) * 2.1 : 0,
        f = v >= 3 ? 0.36 : this.key === 'c' ? 0.62 : this.key === 'coach' ? 0.51 : 0.47,
        x = top[0] + (bx - top[0]) * f + off,
        y = top[1] + (by - top[1]) * f + 1.6;
      this.stamp(num, false, Math.round(x - num.w / 2), Math.round(y - 2), 1, 0, 0, 1, 0, 0);
    }
    if (this.key === 'coach' && this.view < 2) {
      const swing = Math.sin(this.animT * 9) * 1.4,
        x = top[0] + dx * 6 + swing,
        y = top[1] + dy * 7;
      this.disc(x, y, 1.25, 17);
      this.disc(x + 0.8, y - 0.5, 0.72, 18);
    }
  }
  head() {
    const p = this.p,
      v = this.view,
      c = this.set['h' + v],
      mirror = this.mirror,
      x = p[4][0],
      y = p[4][1],
      s = this.key === 'jolly' ? 1 : 1.035,
      slant = clamp((p[4][0] - p[3][0]) * 0.08, -0.13, 0.13);
    this.stamp(c, false, x, y, mirror ? -s : s, 0, -slant, s, c.w * 0.49, c.h * 0.5);
    if (this.view < 3 && this.opt.hype && this.key === 'rug') {
      const ex = x + (this.view === 0 ? 0 : mirror ? -3 : 3);
      this.disc(ex, y + 3.6, 1.5, 14);
      this.disc(ex + 0.4, y + 4.2, 0.7, 15);
    }
    if (this.view < 4 && this.opt.defending && this.key !== 'jolly') {
      this.disc(x + (mirror ? -1 : 1) * 3, y + 0.4 + Math.sin(5 * this.animT) * 1.1, 0.85, 21);
    }
  }
  upper(s) {
    this.disc(this.p[13 + s][0], this.p[13 + s][1], 2.6 * this.build, this.dimArm[s] ? 4 : 5);
    this.bone(
      this.set.upper,
      this.p[13 + s],
      this.p[15 + s],
      0.76 * this.build,
      5,
      18,
      this.dimArm[s],
      s === 1 && this.view !== 2,
    );
  }
  fore(s) {
    const p = this.p,
      el = p[15 + s],
      wr = p[17 + s],
      dim = this.dimArm[s];
    this.disc(el[0], el[1], 1.95 * this.build, dim ? 4 : 5);
    this.bone(this.set.fore, el, wr, 0.73 * this.build, 3.3, 17.9, dim, s === 1 && this.view !== 2);
    if (s === 0 && (this.key === 'b' || this.key === 'rug')) {
      const dx = wr[0] - el[0],
        dy = wr[1] - el[1],
        d = Math.hypot(dx, dy) || 1,
        x = wr[0] - 0.16 * dx,
        y = wr[1] - 0.16 * dy,
        nx = (dy / d) * 1.8,
        ny = (-dx / d) * 1.8;
      this.patch(
        [
          [x - nx, y - ny],
          [x + nx, y + ny],
          [x + nx + (dx / d) * 1.8, y + ny + (dy / d) * 1.8],
          [x - nx + (dx / d) * 1.8, y - ny + (dy / d) * 1.8],
        ],
        2,
      );
    }
  }
  hand(s) {
    const p = this.p,
      wr = p[17 + s],
      el = p[15 + s],
      dx = wr[0] - el[0],
      dy = wr[1] - el[1],
      d = Math.hypot(dx, dy) || 1,
      up = wr[1] < p[3][1] - 2;
    let ex = dx / d,
      ey = dy / d,
      type = 'open';
    const opt = this.opt,
      catching = opt.target && (s === Number(opt.right !== false) || opt.two);
    if (catching) {
      const target = this.contact,
        xx = target[0] - wr[0],
        yy = target[1] - wr[1],
        dist = Math.hypot(xx, yy);
      if (dist > 1) {
        ex = xx / dist;
        ey = yy / dist;
      }
    } else if (up && this.shooting) {
      type = 'release';
    } else if (this.run && !this.dribble) {
      type = 'fist';
    } else if (this.dribble) {
      ex = ex * 0.48;
      ey = 0.88;
    }
    const c = this.set[type],
      sx = 0.72 * (s === 0 ? 1 : -1),
      sy = type === 'release' ? 0.75 : 0.65;
    this.stamp(
      c,
      this.dimArm[s],
      wr[0],
      wr[1],
      ey * sx,
      -ex * sx,
      ex * sy,
      ey * sy,
      c.w * 0.46,
      1.1,
    );
  }
  project(x, y, z, out) {
    const d = -x * this.si + z * this.co;
    out[0] = SW * 0.5 + ART_SCALE * (x * this.co + z * this.si);
    out[1] = FOOT + ART_SCALE * (-UP * y + DEPTH * d);
    out[2] = d;
    return out;
  }
  draw(id, t, angle, options = {}, paintCanvas = true) {
    const raw = this.engine.sample(id, t, options),
      p = this.p;
    this.animT = t;
    this.angle = angle;
    this.co = Math.cos(angle);
    this.si = Math.sin(angle);
    this.oct = ((Math.round(angle / (TAU / 8)) % 8) + 8) % 8;
    this.view = Math.min(this.oct, 8 - this.oct);
    this.mirror = this.oct > 4;
    this.run = id === 'sprint' || id === 'cut_run' || id === 'jog';
    this.dribble =
      id.includes('dribble') ||
      id.includes('crossover') ||
      id.includes('between') ||
      id.includes('wrap');
    this.shooting = id.includes('jumpshot') || id === 'fadeaway' || id === 'finger_roll';
    this.build = this.cfg.breadth;
    this.opt = options;
    for (let j = 0; j < p.length; j++) {
      const i = j * 3;
      this.project(raw[i] * this.build, raw[i + 1], raw[i + 2], p[j]);
    }
    // Contact passed separately from the wrist target: fingertips cup the ball
    // from below on a gather and follow it from above on a dribble.
    if (options.target) {
      const q = options.contact || options.target;
      this.contact ??= [0, 0, 0];
      this.project(q[0], q[1], q[2], this.contact);
    }
    this.pixels.fill(0);
    this.lo = SH;
    this.hi = 0;
    const l = p[5][2] + p[7][2] + p[9][2],
      r = p[6][2] + p[8][2] + p[10][2],
      near = r > l ? 1 : 0;
    this.leg(1 - near, Math.abs(l - r) > 6);
    this.leg(near, false);
    this.shorts();
    const [nx, ny] = p[3],
      [hx, hy] = p[4],
      nw = this.key === 'coach' ? 3.4 : 2.85;
    this.patch(
      [
        [hx - nw * 0.8, hy + 2],
        [hx + nw * 0.8, hy + 2],
        [nx + nw, ny + 3.1],
        [nx - 1, ny + 4.4],
        [nx - nw, ny + 1.8],
      ],
      4,
    );
    this.patch(
      [
        [hx + 0.2, hy + 3],
        [hx + nw * 0.72, hy + 2],
        [nx + nw - 0.3, ny + 2.6],
        [nx + 0.5, ny + 3.3],
      ],
      5,
    );
    const dep = this.order,
      ix = this.idx,
      core = (p[2][2] * 2 + p[0][2]) / 3;
    dep[0] = core + 0.9;
    dep[1] = p[4][2] + 0.45;
    this.dimArm ??= [false, false];
    for (let s = 0; s < 2; s++) {
      const sh = p[13 + s][2],
        el = p[15 + s][2],
        wr = p[17 + s][2];
      dep[2 + s] = (sh * 2 + el) / 3 + 0.35;
      dep[4 + s] = (el + wr) / 2 + 0.6;
      dep[6 + s] = wr + 0.85;
      this.dimArm[s] = sh < core - 2.5 && el < core + 0.5 && wr < core + 4;
    }
    // Stable insertion sort of eight tiny layers. Distal forearms can cross the
    // torso independently of the shoulder; rear views don't pick a fixed arm.
    for (let j = 0; j < 8; j++) {
      let n = j;
      while (n && dep[ix[n - 1]] > dep[j]) {
        ix[n] = ix[n - 1];
        n--;
      }
      ix[n] = j;
    }
    for (const z of ix) {
      if (z === 0) this.shirt();
      else if (z === 1) this.head();
      else if (z < 4) this.upper(z - 2);
      else if (z < 6) this.fore(z - 4);
      else this.hand(z - 6);
    }
    const a = this.pixels,
      m = this.mask;
    const outline =
      options.flash === 'gold' ? 0xff6bcfff : options.flash === 'coral' ? 0xff486eff : INK;
    m.set(a);
    for (let y = Math.max(1, this.lo - 1); y < Math.min(SH - 1, this.hi + 1); y++) {
      let i = y * SW + 1;
      for (let x = 1; x < SW - 1; x++, i++) {
        if (!m[i] && (m[i - 1] || m[i + 1] || m[i - SW] || m[i + SW])) a[i] = outline;
      }
    }
    if (paintCanvas) this.ctx.putImageData(this.img, 0, 0);
    return this.canvas;
  }
}
