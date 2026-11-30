import { BALLERS } from './roster.js';
import { COURT, DUNK, GOOD, chargeValue } from './rules.js';
import { clamp } from './motion.js';
const tone = { green: '#b1f48f', good: '#ffce70', early: '#ffa06e', late: '#ff8874' };
// A tiny screen-space arcade layer anchored to real world coordinates. The
// underlying canvas receives pointer events; none of the labels can steal a tap.
export class TrackHUD {
  constructor(space) {
    const node = (tag, cls, parent = space) => {
      const n = document.createElement(tag);
      n.className = cls;
      n.setAttribute('aria-hidden', 'true');
      parent.append(n);
      return n;
    };
    this.arc = node('div', 'hg-tracked hg-arc');
    this.arc.id = 'hgArc';
    this.ticks = node('canvas', '', this.arc);
    this.ticks.width = 22;
    this.ticks.height = 42;
    this.label = node('b', '', this.arc);
    this.ring = node('div', 'hg-tracked hg-dunkring');
    this.ring.id = 'hgDunkRing';
    this.circ = node('i', '', this.ring);
    this.prompt = node('b', '', this.ring);
    this.tags = Array.from({ length: 4 }, () => node('b', 'hg-tracked hg-pop'));
  }
  at(n, x, y) {
    n.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
  }
  draw(s, v, band) {
    const ch = s.charge,
      rel = s.lastRelease,
      fb = !ch && rel?.until > s.elapsed,
      p = ch ? s.players[ch.id] : fb ? s.players[rel.who] : null;
    this.arc.hidden = !p;
    if (p) {
      const [x, y] = v.project(p.x, p.y + BALLERS[p.key].height * 0.92, p.z),
        val = ch ? chargeValue(ch.t) : 0;
      this.at(
        this.arc,
        clamp(x + Math.min(49, 3 + (0.54 * v.w) / (v.camera.right - v.camera.left)), 0, v.w - 56),
        clamp(y - 36, 2, v.h - 86),
      );
      this.label.textContent = ch
        ? ''
        : rel.quality.toUpperCase() + (rel.quality === 'green' ? '!' : '');
      this.label.style.color = ch ? '' : tone[rel.quality];
      this.ticks.hidden = !ch;
      if (ch) {
        const c = this.ticks.getContext('2d');
        c.clearRect(0, 0, 22, 42);
        const xy = (u) => [Math.round(4 + 11 * Math.sin(u * Math.PI)), 37 - Math.round(u * 34)];
        c.fillStyle = '#20303a';
        for (let i = 0; i <= 28; i++) {
          const [tx, ty] = xy(i / 28);
          c.fillRect(tx - 1, ty - 1, 7, 4);
        }
        for (let i = 0; i <= 28; i++) {
          const u = i / 28,
            [tx, ty] = xy(u);
          c.fillStyle =
            u >= band[0] && u <= band[1]
              ? tone.green
              : u >= band[0] - GOOD && u <= band[1] + GOOD
                ? tone.good
                : u <= val
                  ? '#e2b583'
                  : '#7b867b';
          c.fillRect(tx, ty, 5, 2);
        }
        const [tx, ty] = xy(val);
        c.fillStyle = '#172734';
        c.fillRect(tx - 4, ty - 2, 11, 5);
        c.fillStyle = '#fff2d2';
        c.fillRect(tx - 3, ty - 1, 9, 3);
      }
    }
    const k = s.dunk;
    this.ring.hidden = !k || k.committed || k.id !== s.control;
    if (!this.ring.hidden) {
      const [x, y] = v.project(k.d * COURT.rim, COURT.y + 0.03, 0);
      this.at(this.ring, x, y);
      const u = clamp(k.t / DUNK.impact, 0, 1),
        pix = Math.max(13, (2 * COURT.r * v.w) / (v.camera.right - v.camera.left));
      this.ring.style.setProperty('--diam', `${Math.round(pix + 54 * (1 - u))}px`);
      this.ring.classList.toggle('in-time', u > 0.84);
      this.prompt.textContent = k.sync > 0.6 ? 'SYNC!' : u > 0.84 ? 'ORA!' : 'SYNC';
    }
    for (let i = 0; i < this.tags.length; i++) {
      const el = this.tags[i],
        e = v.fx.calls[i];
      el.hidden = !e;
      if (!e) continue;
      const u = clamp((s.elapsed - e.at) / 0.8, 0, 1),
        [x, y] = v.project(e.x, e.y + (e.hoop ? 0.63 : 2.1) + u * 0.76, e.z);
      el.textContent = e.text;
      el.dataset.kind = e.kind;
      el.style.opacity = String(clamp((1 - u) * 3, 0, 1));
      this.at(el, clamp(x, 50, v.w - 50), Math.max(5, y));
    }
  }
}
