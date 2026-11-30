// This presenter does not request a GL context. Same Match at 120 Hz, raster
// animations, possession, shot physics, scoring and controls as the normal game.
import { BallerRaster } from './raster.js';
import { SW, SH, FOOT } from './motion.js';
import { COURT } from './rules.js';
import { possessionPins } from './contact.js';
export class PaperCourt {
  constructor(view) {
    this.view = view;
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'hg-broadcast';
    this.canvas.dataset.presenter = 'illustrato';
    this.canvas.setAttribute('aria-hidden', 'true');
    this.c = this.canvas.getContext('2d', { alpha: false });
    this.fx = { calls: [] };
    this.camera = {};
    this.broadcast = true;
  }
  roster(m, nes) {
    this.actors = m.players.map((p) => new BallerRaster(p.key, nes));
    this.cx = m.you.x;
  }
  resize(w, h) {
    this.w = Math.max(1, w);
    this.h = Math.max(1, h);
    this.view.classList.add('hg-backed');
    this.view.after(this.canvas);
    const q = Math.min(1, 760 / this.w, 490 / this.h);
    this.canvas.width = Math.round(this.w * q);
    this.canvas.height = Math.round(this.h * q);
    this.k = Math.min(this.h / 14, this.w / Math.min(33, Math.max(13, this.w / 55)));
    this.camera.right = this.w / (2 * this.k);
    this.camera.left = -this.camera.right;
    this.c.imageSmoothingEnabled = false;
  }
  project(x, y, z) {
    return [this.w / 2 + (x - this.cx) * this.k, this.h * 0.58 + (z * 0.58 - y) * this.k];
  }
  draw(s, dt) {
    if (!this.w) return;
    const c = this.c,
      k = this.k,
      w = this.w,
      h = this.h,
      edge = Math.max(0, 15.8 - w / (2 * k));
    const desired = Math.max(-edge, Math.min(edge, s.you.x * 0.8 + s.ball.x * 0.2));
    this.cx += (desired - this.cx) * (dt ? Math.min(1, dt * 7) : 1);
    const q = this.canvas.width / w;
    c.setTransform(q, 0, 0, this.canvas.height / h, 0, 0);
    const xy = (x, z) => this.project(x, 0, z),
      line = (points) => {
        c.beginPath();
        points.forEach(([x, z], i) => (i ? c.lineTo(...xy(x, z)) : c.moveTo(...xy(x, z))));
        c.stroke();
      };
    c.fillStyle = '#233e46';
    c.fillRect(0, 0, w, h);
    const [l, t] = xy(-14, -7.5),
      [r, b] = xy(14, 7.5);
    for (let i = 0; i < 18; i++) {
      c.fillStyle = ['#c99c68', '#d6aa78', '#dbb384'][i % 3];
      c.fillRect(l, t + (i * (b - t)) / 18, r - l, (b - t) / 18 + 1);
    }
    c.strokeStyle = '#fff3cf';
    c.lineWidth = Math.max(1, k * 0.066);
    c.strokeRect(l, t, r - l, b - t);
    line([
      [0, -7.5],
      [0, 7.5],
    ]);
    const ring = (x, y, z, r, col) => {
      c.beginPath();
      c.strokeStyle = col;
      c.ellipse(...this.project(x, y, z), r * k, r * k * 0.58, 0, 0, 2 * Math.PI);
      c.stroke();
    };
    ring(0, 0.01, 0, 1.8, '#fff2ce');
    for (const d of [-1, 1]) {
      line([
        [14 * d, -2.45],
        [8 * d, -2.45],
        [8 * d, 2.45],
        [14 * d, 2.45],
      ]);
      ring(8 * d, 0, 0, 1.5, '#fff2ce');
      const [px, py] = this.project(13.1 * d, 3.45, 0);
      c.fillStyle = '#f1e7d0';
      c.fillRect(px - 0.16 * k, py - 0.6 * k, 0.32 * k, 1.1 * k);
      ring(d * COURT.rim, COURT.y, 0, COURT.r, '#993e2b');
    }
    const order = [...s.players].sort((a, b) => a.z - b.z);
    for (const p of order) {
      const ras = this.actors[p.id],
        [id, t] = s.clip(p),
        angle = s.facing(p);
      ras.draw(id, t, angle, possessionPins(s, p, angle));
      const [px, py] = this.project(p.x, p.y, p.z),
        ht = 3.2 * k,
        wd = (ht * SW) / SH;
      ring(
        p.x,
        0.01,
        p.z,
        p.id === s.control ? 0.65 : 0.46,
        p.id === s.control ? '#205c4e' : p.team ? '#9b432f' : '#526d7a',
      );
      c.drawImage(
        ras.canvas,
        Math.round(px - wd / 2),
        Math.round(py - (ht * FOOT) / SH),
        Math.round(wd),
        Math.round(ht),
      );
    }
    const [px, py] = this.project(s.ball.x, s.ball.y, s.ball.z);
    c.fillStyle = '#412e31';
    c.beginPath();
    c.arc(px, py, Math.max(3, 0.19 * k), 0, 2 * Math.PI);
    c.fill();
    c.fillStyle = '#f18645';
    c.beginPath();
    c.arc(px - 1, py - 1, Math.max(2, 0.15 * k), 0, 2 * Math.PI);
    c.fill();
  }
}
