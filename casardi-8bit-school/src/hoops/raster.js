import { PPU, ramps, nearestPPU } from './palette.js';
import { BALLERS } from './roster.js';
import { NESPixelMotionEngine, SW, SH, FOOT, TAU, clamp } from './motion.js';
// Direct integer scan conversion: no vector antialiasing or smoothed character meshes.
const cache = new Map();
function rgba(hex) {
  if (cache.has(hex)) return cache.get(hex);
  const n = parseInt(hex.slice(1), 16),
    val = (0xff000000 | ((n & 255) << 16) | (n & 0xff00) | (n >> 16)) >>> 0;
  cache.set(hex, val);
  return val;
}
const ink = rgba('#282838');
const glyph = {
  0: ['111', '101', '101', '101', '111'],
  1: ['010', '110', '010', '010', '111'],
  2: ['111', '001', '111', '100', '111'],
  3: ['111', '001', '111', '001', '111'],
  4: ['101', '101', '111', '001', '001'],
  6: ['111', '100', '111', '101', '111'],
  7: ['111', '001', '010', '010', '010'],
};
export class BallerRaster {
  constructor(key, nes = true) {
    this.color = (hex) => rgba(nes ? nearestPPU(hex) : hex);
    this.cream = nes ? rgba(PPU[0x36]) : rgba('#ffebc5');
    this.key = key;
    this.cfg = BALLERS[key];
    this.engine = new NESPixelMotionEngine();
    const c = (this.canvas = document.createElement('canvas'));
    c.width = SW;
    c.height = SH;
    this.ctx = c.getContext('2d');
    this.ctx.imageSmoothingEnabled = false;
    this.img = this.ctx.createImageData(SW, SH);
    this.pixels = new Uint32Array(this.img.data.buffer);
    this.layer = new Uint32Array(SW * SH);
    const p = ramps[key],
      group = (art, indices) => (nes ? indices.map((v) => rgba(PPU[v])) : art.map(rgba));
    this.skin = group(this.cfg.skin, key === 'jolly' ? [12, 0, 16] : [24, 54, 53]);
    this.kit = group(this.cfg.kit, p.kit);
    this.hair = group(this.cfg.hair, p.hair);
    this.trim = nes ? rgba(PPU[p.trim]) : rgba(this.cfg.trim);
  }
  px(x, y, c) {
    x = Math.round(x);
    y = Math.round(y);
    if (x >= 0 && x < SW && y >= 0 && y < SH) this.pixels[y * SW + x] = c;
  }
  rect(x, y, w, h, c) {
    x = Math.round(x);
    y = Math.round(y);
    const x1 = clamp(x + Math.round(w), 0, SW);
    x = clamp(x, 0, SW);
    for (let i = Math.max(0, y); i < Math.min(SH, y + Math.round(h)); i++)
      this.pixels.fill(c, i * SW + x, i * SW + x1);
  }
  oval(x, y, rx, ry, c) {
    const a = Math.round(y - ry),
      b = Math.round(y + ry);
    for (let j = a; j <= b; j++) {
      const r = rx * Math.sqrt(Math.max(0, 1 - ((j - y) / (ry + 0.2)) ** 2));
      this.rect(Math.ceil(x - r), j, Math.max(1, Math.round(2 * r)), 1, c);
    }
  }
  poly(pts, c) {
    const q = pts.map(([x, y]) => [Math.round(x), Math.round(y)]);
    const lo = Math.max(0, Math.min(...q.map((p) => p[1]))),
      hi = Math.min(SH - 1, Math.max(...q.map((p) => p[1])));
    for (let y = lo; y <= hi; y++) {
      let left = Infinity,
        right = -Infinity;
      for (let i = 0; i < q.length; i++) {
        const [x0, y0] = q[i],
          [x1, y1] = q[(i + 1) % q.length];
        if (y0 === y1 || y < Math.min(y0, y1) || y >= Math.max(y0, y1)) continue;
        const x = x0 + ((y - y0) * (x1 - x0)) / (y1 - y0);
        left = Math.min(x, left);
        right = Math.max(x, right);
      }
      if (right >= left)
        this.rect(Math.round(left), y, Math.max(1, Math.round(right) - Math.round(left) + 1), 1, c);
    }
  }
  limb(p, q, r1, r2, pal, lit = true) {
    const dx = q[0] - p[0],
      dy = q[1] - p[1],
      d = Math.hypot(dx, dy) || 1,
      nx = -dy / d,
      ny = dx / d;
    const along = (v, r, s) => [v[0] + nx * r * s, v[1] + ny * r * s];
    this.poly([along(p, r1, -1), along(q, r2, -1), along(q, r2, 1), along(p, r1, 1)], pal[0]);
    this.oval(q[0], q[1], r2, r2, pal[0]);
    this.poly(
      [along(p, r1, -0.64), along(q, r2, -0.72), along(q, r2, 0.65), along(p, r1, 0.75)],
      pal[1],
    );
    if (lit) this.rect((p[0] * 2 + q[0]) / 3 - 1, (p[1] * 2 + q[1]) / 3, 2, 2, pal[2]);
  }
  drawHead(p, angle) {
    const k = this.key,
      skin = this.skin,
      h = this.hair;
    const cx = Math.round(p[0]),
      cy = Math.round(p[1] - 1);
    const co = Math.cos(angle),
      s = Math.sin(angle),
      prof = Math.abs(co) < 0.3,
      back = co < -0.35,
      dir = Math.sign(s) || 1;
    const rx = prof ? 6 : 7,
      face = prof ? dir * 2 : Math.round(1.8 * s),
      x = cx - rx,
      y = cy - 7;
    this.poly(
      [
        [cx - rx + 1, y + 1],
        [cx + rx - 2, y],
        [cx + rx, y + 3],
        [cx + rx - 1, cy + 5],
        [cx + 3, cy + 8],
        [cx - 3, cy + 8],
        [x + 1, cy + 4],
      ],
      skin[0],
    );
    this.poly(
      [
        [x + 1, y + 3],
        [cx + rx - 1, y + 1],
        [cx + rx - 1, cy + 3],
        [cx + 3, cy + 6],
        [cx - 3, cy + 6],
        [x + 2, cy + 3],
      ],
      skin[1],
    );
    this.rect(x + 2, y + 4, 3, 4, skin[2]);
    this.rect(cx + face, cy + 1, 2, 3, skin[2]);
    if (prof) this.rect(cx + dir * (rx - 1), cy, 2, 3, skin[1]);
    const top = cy - 9 - (k === 'rug' ? 2 : 0);
    this.oval(cx, top + 3, rx + 0.6, 4.6, h[0]);
    this.rect(x, top + 2, rx * 2, 3, h[1]);
    this.rect(x + 2, top + 1, rx, 1, h[2]);
    if (k === 'coach') {
      for (let i = 0; i < 5; i++) {
        this.rect(x + 1 + i * 2, top - 1 - (i % 3), 2, 4, h[(i % 2) + 1]);
      }
      this.rect(x, top + 4, 2, 5, h[1]);
    }
    if (k === 'rug') {
      for (let i = 0; i < 5; i++) {
        this.oval(x + 1 + i * 3, top + 4 + [1, -1, 0, 2, 1][i], 2.2, 3, h[0]);
        this.px(x + i * 3, top + 3, h[2]);
      }
    }
    if (k === 'a') {
      this.rect(x, top + 3, 2 * rx, 3, h[0]);
      this.rect(x + 1, top + 4, 2, 4, h[0]);
    }
    if (k === 'b') {
      this.rect(x, top + 3, 2 * rx, 2, h[0]);
      this.rect(x + (dir > 0 ? 0 : rx * 2 - 3), top + 5, 3, 3, skin[0]);
    }
    if (k === 'c') {
      this.poly(
        [
          [x - 1, top + 2],
          [cx + 4, top],
          [cx + 2, top + 5],
          [cx - 4, top + 9],
          [x, top + 10],
        ],
        h[0],
      );
      this.rect(x + 3, top + 3, 4, 1, h[1]);
      this.rect(cx + 3, top + 3, 4, 4, h[1]);
    }
    if (k === 'jolly') {
      this.rect(x, cy - 3, 2 * rx, 6, h[0]);
      this.rect(x + 2, cy - 2, 2 * rx - 4, 2, this.color('#7dd5c9'));
      this.rect(x + 2, cy + 4, 7, 1, h[0]);
    } else if (!back) {
      const ey = cy - 1;
      if (['rug', 'a', 'b'].includes(k)) {
        if (!prof) {
          for (const ex of [cx - 6 + face, cx + 1 + face]) {
            this.rect(ex, ey, 5, 4, ink);
            this.rect(ex + 1, ey + 1, 3, 1, k === 'b' ? h[1] : skin[2]);
            this.px(ex + 1, ey + 1, this.cream);
            this.px(ex + 3, ey + 2, skin[0]);
          }
          this.rect(cx - 1 + face, ey + 1, 3, 1, ink);
        } else {
          this.rect(cx - 3, ey, 10, 2, ink);
          this.rect(cx + dir * 3 - 1, ey, 4, 4, ink);
          this.px(cx + dir * 3, ey + 1, this.cream);
        }
      } else {
        for (const a of prof ? [dir * 3] : [-3 + face, 3 + face]) {
          this.rect(cx + a - 1, ey - 1, 3, 1, h[0]);
          this.rect(cx + a, ey + 1, 2, 1, k === 'coach' ? this.color('#4d676e') : ink);
        }
      }
      if (k === 'a') {
        this.rect(cx - 3 + face, cy + 3, 6, 1, h[0]);
        this.rect(cx - 1 + face, cy + 5, 3, 1, skin[0]);
      } else this.rect(cx - 2 + face, cy + 4, 4, 1, this.color('#995c50'));
      if (k === 'coach') {
        for (let j = 0; j < 4; j++)
          for (let i = -5 + j; i <= 5 - j * 0.6; i++) {
            if ((i + j) % 2 === 0) this.px(cx + i, cy + 4 + j, h[1]);
          }
      } else if (k === 'rug') {
        this.rect(cx + face, cy + 5, 2, 2, this.color('#df7771'));
      } else if (k === 'b' || k === 'c') this.rect(cx + face - 1, cy + 4, 3, 1, this.cream);
    } else {
      this.oval(cx, cy - 1, rx, 7, h[0]);
      this.rect(cx - 4, cy + 5, 8, 2, skin[0]);
    }
  }
  draw(id, t, angle, options = {}, paintCanvas = true) {
    const raw = this.engine.sample(id, t, options),
      k = this.key,
      pal = this.skin,
      kit = this.kit;
    this.pixels.fill(0);
    const oct = ((Math.round(angle / (TAU / 8)) % 8) + 8) % 8,
      rot = (oct * TAU) / 8,
      co = Math.cos(rot),
      si = Math.sin(rot),
      pp = [];
    for (let i = 0; i < raw.length; i += 3) {
      const x = raw[i] * this.cfg.breadth,
        y = raw[i + 1],
        z = raw[i + 2],
        d = -x * si + z * co;
      pp.push([Math.round(SW / 2 + x * co + z * si), Math.round(FOOT - y - d * 0.3), d]);
    }
    const shorts = [kit[0], k === 'rug' ? this.color('#383749') : kit[1], kit[2]],
      leg = (s) => {
        const hip = pp[5 + s],
          kn = pp[7 + s],
          an = pp[9 + s],
          toe = pp[11 + s];
        this.limb(kn, an, 2.8, 2, pal);
        this.limb(hip, kn, 4, 3, shorts);
        const sock = [(kn[0] + an[0] * 2) / 3, (kn[1] + an[1] * 2) / 3];
        this.limb(sock, an, 2.4, 2.3, [this.trim, this.cream, this.cream]);
        this.limb(an, toe, 2.7, 2.7, [kit[0], this.trim, this.cream]);
        this.rect(toe[0] - 2, toe[1] + 2, 5, 1, this.cream);
      },
      arm = (s) => {
        const [sh, el, wr, ha] = [pp[13 + s], pp[15 + s], pp[17 + s], pp[19 + s]];
        this.limb(sh, el, 3.7, 2.8, pal);
        this.limb(el, wr, 2.8, 2, pal);
        if (!s && ['b', 'rug'].includes(k)) this.rect(wr[0] - 2, wr[1] - 1, 5, 2, ink);
        this.oval(ha[0], ha[1], 2.3, 2.8, pal[1]);
      };
    const near = pp[14][2] > pp[13][2] ? 1 : 0;
    leg(1 - near);
    leg(near);
    arm(1 - near);
    const [cx, cy] = pp[2],
      [hx, hy] = pp[0],
      w = Math.round((5 + 4 * Math.abs(co)) * this.cfg.breadth);
    this.poly(
      [
        [cx - w, cy - 3],
        [cx + w, cy - 3],
        [cx + w + 1, cy + 3],
        [hx + w - 2, hy + 1],
        [hx + w - 1, hy + 4],
        [hx - w, hy + 4],
        [hx - w + 1, hy],
        [cx - w - 1, cy + 3],
      ],
      kit[0],
    );
    this.poly(
      [
        [cx - w + 1, cy - 3],
        [cx + w - 2, cy - 3],
        [hx + w - 3, hy],
        [hx - w + 2, hy],
      ],
      kit[1],
    );
    this.rect(hx - w, hy, 2 * w, 2, this.trim);
    if (k === 'a' || k === 'rug')
      this.rect(hx - w + 1, hy - 7, 2, 7, this.color(k === 'a' ? '#d74043' : '#304972'));
    for (let j = 0; j < 7; j++)
      for (let i = 0; i < 2; i++)
        if ((i + j) % 2 === 0) this.px(cx + w - 4 + i, cy + 4 + j, i ? kit[0] : kit[2]);
    this.rect(cx - w + 1, cy - 3, 3, 3, this.trim);
    this.rect(cx + w - 3, cy - 3, 3, 3, this.trim);
    this.rect(cx - 2, cy - 3, 5, 2, this.trim);
    if (co > 0.35 && k === 'c') this.rect(cx - 3, cy + 2, 5, 5, this.cream);
    else if (co > 0.35 && k === 'coach') {
      for (let j = 0; j < 4; j++) {
        this.px(cx - 3 + j, cy - 1 + j, this.trim);
        this.px(cx + 3 - j, cy - 1 + j, this.trim);
      }
      this.rect(cx, cy + 4, 3, 2, this.cream);
    } else {
      const g = glyph[this.cfg.num[1]] || glyph[0];
      for (let j = 0; j < 5; j++)
        for (let i = 0; i < 3; i++) if (g[j][i] === '1') this.px(cx + i - 1, cy + 2 + j, this.trim);
    }
    if (k === 'rug')
      for (let i = 0; i < 4; i++)
        this.rect(hx - w + 2 + i * 2, hy - 3 - (i % 2), 1, 3 + (i % 2), this.trim);
    this.limb(pp[3], pp[4], 3, 3, pal);
    this.drawHead(pp[4], rot);
    arm(near);
    // Four-connected, one-pixel external silhouette. Don't spread through newly written pixels.
    const a = this.pixels;
    this.layer.set(a);
    const m = this.layer;
    for (let y = 1; y < SH - 1; y++)
      for (let x = 1; x < SW - 1; x++) {
        const i = y * SW + x;
        if (!m[i] && (m[i - 1] || m[i + 1] || m[i - SW] || m[i + SW])) a[i] = ink;
      }
    if (paintCanvas) this.ctx.putImageData(this.img, 0, 0);
    return this.canvas;
  }
}
