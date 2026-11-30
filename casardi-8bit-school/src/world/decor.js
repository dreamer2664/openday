import { galleryPines } from './exterior-finish.js';
import { GRADE } from './envelope.js';
import * as T from 'three';
import { canvas, seed, drawSprite } from './art.js';
import { texture } from './materials.js';
const paper = '#fff1cb',
  ink = '#302f43';
export function signPainter(scene) {
  const cache = new Map();
  const map = (id, fn) => {
    if (!cache.has(id))
      cache.set(id, new T.MeshBasicMaterial({ map: texture(fn()), side: T.DoubleSide }));
    return cache.get(id);
  };
  const panel = (mat, x, y, z, w, h, angle = 0) => {
    const mesh = new T.Mesh(new T.PlaneGeometry(w, h), mat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = angle;
    scene.add(mesh);
    return mesh;
  };
  const plate = (s, x, y, z, w, h, angle = 0, bg = ink, fg = paper) => {
    const lines = s.split('|');
    return panel(
      map(`t${s}${bg}${fg}`, () =>
        canvas(192, Math.max(30, lines.length * 26), (c, W, H) => {
          c.fillStyle = bg;
          c.fillRect(0, 0, W, H);
          c.fillStyle = fg;
          c.fillRect(3, 3, 2, 2);
          c.fillRect(W - 5, H - 5, 2, 2);
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          const size = Math.min(16, Math.floor(172 / Math.max(...lines.map((l) => l.length))));
          c.font = `${size}px "Press Start 2P", monospace`;
          lines.forEach((l, i) => c.fillText(l, W / 2, H / 2 + (i - (lines.length - 1) / 2) * 24));
        }),
      ),
      x,
      y,
      z,
      w,
      h,
      angle,
    );
  };
  const poster = (key, title, sub, color, x, y, z, w, h, angle = 0) =>
    panel(
      map(`p${title}${sub}`, () =>
        canvas(96, 128, (c, W, H) => {
          c.fillStyle = ink;
          c.fillRect(0, 0, W, H);
          c.fillStyle = paper;
          c.fillRect(3, 3, 90, 122);
          c.fillStyle = color;
          c.fillRect(9, 10, 78, 68);
          c.fillStyle = '#ffffff48';
          for (let i = 0; i < 8; i++) c.fillRect(13 + i * 8, 13, 3, 3);
          drawSprite(c, key, 24, 22, 3);
          c.fillStyle = ink;
          c.font = `${Math.min(9, Math.floor(80 / title.length))}px "Press Start 2P", monospace`;
          c.fillText(title, 9, 91);
          c.font = 'bold 9px monospace';
          c.fillText(sub, 9, 106);
          c.fillStyle = color;
          c.fillRect(9, 116, 60, 3);
          c.fillStyle = ink;
          c.fillRect(75, 115, 11, 5);
        }),
      ),
      x,
      y,
      z,
      w,
      h,
      angle,
    );
  return { plate, poster, panel };
}
export function sky(scene) {
  const r = seed(512);
  const a = canvas(1024, 256, (c) => {
    for (let y = 0; y < 256; y++) {
      const t = Math.min(1, Math.max(0, (y - 22) / 116)),
        k = Math.round(t * 45) / 45;
      c.fillStyle = `rgb(${Math.round(61 + 178 * k)},${Math.round(116 + 85 * k)},${Math.round(152 + 10 * k)})`;
      c.fillRect(0, y, 1024, 1);
    }
    const pill = (x, y, w, h, fill) => {
      c.fillStyle = fill;
      for (let j = 0; j < h; j++) {
        const v = ((j + 0.5) / h) * 2 - 1,
          d = Math.round((w * Math.sqrt(Math.max(0, 1 - v * v))) / 2);
        c.fillRect(Math.round(x - d), Math.round(y + j), d * 2, 1);
      }
    };
    // Late-afternoon disk registered to the exhibition's directional light, not a geolocated sky.
    const sx = Math.round((Math.atan2(27, 34) / (Math.PI * 2)) * 1024),
      sy = Math.round((Math.acos(22 / Math.hypot(34, 22, 27)) / Math.PI) * 256);
    for (let iy = -13; iy <= 13; iy++)
      for (let ix = -25; ix <= 25; ix++) {
        const q = (ix / 25) ** 2 + (iy / 13) ** 2;
        if (q > 1) continue;
        if (q > 0.32 && (ix + iy) % 2) continue;
        c.fillStyle = `rgba(255,229,169,${0.27 * (1 - q)})`;
        c.fillRect(sx + ix, sy + iy, 1, 1);
      }
    pill(sx, sy - 2, 12, 5, '#fff3c6');
    for (let i = 0; i < 25; i++) {
      const x = (r() * 1024) | 0,
        y = 92 + ((r() * 25) | 0);
      c.fillStyle = '#e6e4ce55';
      c.fillRect(x, y, 4 + ((r() * 30) | 0), 1);
    }
    for (let i = 0; i < 14; i++) {
      const x = (i * 79 + r() * 22) | 0,
        y = 68 + ((r() * 49) | 0),
        s = 0.58 + r() * 0.85;
      for (let j = 0; j < 5; j++) {
        const dx = Math.round((j - 2) * 13 * s),
          w = (27 + r() * 17) * s,
          h = (5 + (2 - Math.abs(2 - j)) * 3 + r() * 3) * s;
        const yy = y - h;
        const layer = j === 4 ? '#f4f0dc' : '#fff4db';
        pill(x + dx, yy + 2, w, h, '#c4dad9');
        pill(x + dx - 1, yy, w, h * 0.88, layer);
      }
      c.fillStyle = '#e8eada';
      c.fillRect((x - 16 * s) | 0, y, (35 * s) | 0, 2);
    }
    c.fillStyle = '#426470';
    for (let i = 0; i < 10; i++) {
      const x = (r() * 1024) | 0,
        y = (82 + r() * 27) | 0;
      c.fillRect(x, y, 2, 1);
      c.fillRect(x + 2, y + 1, 2, 1);
      c.fillRect(x + 4, y, 2, 1);
    }
  });
  const s = new T.Mesh(
    new T.SphereGeometry(105, 32, 16),
    new T.MeshBasicMaterial({ map: texture(a), side: T.BackSide, depthWrite: false, fog: false }),
  );
  s.renderOrder = -100;
  scene.add(s);
}
export function landscape(scene, batch, sim) {
  // Display ground, not a street network. Artwork is registered to exhibition grade.
  const b = {
    box: (k, x, y, z, w, h, d, tint, rot) => batch.box(k, x, y + GRADE, z, w, h, d, tint, rot),
  };
  const r = seed(250);
  const green = '#4a7968',
    benchCol = '#774f43';
  b.box('quiete', 0, -0.27, 0, 148, 0.34, 148);
  b.box('piazza', 0, -0.106, 0, 48, 0.18, 40);
  galleryPines(scene, sim);
  // Quiet stone apron, not a fictitious reconstruction of neighbouring streets.
  for (const side of [-1, 1]) b.box('ink', side * 22.8, -0.008, 0, 0.1, 0.012, 37.9, '#c2b495');
  for (const z of [-18.9, 18.9]) b.box('ink', 0, -0.008, z, 45.65, 0.012, 0.1, '#c2b495');
  function planter(x, z, w, d) {
    b.box('stone', x, 0.16, z, w, 0.32, d);
    b.box('gravel', x, 0.34, z, w - 0.17, 0.07, d - 0.17);
    sim.box(x, z, w, d, 0, 0.7, 'parterre');
    for (let j = 0; j < Math.floor(w * d * 4); j++) {
      const a = x + (r() - 0.5) * (w - 0.3),
        v = z + (r() - 0.5) * (d - 0.27),
        h = 0.12 + r() * 0.22;
      b.box('ink', a, 0.4 + h / 2, v, 0.12, h, 0.12, green);
      b.box('ink', a + 0.06, 0.4 + h * 0.44, v, 0.18, 0.05, 0.095, '#68a276', 0.65);
      if (j % 3 !== 1) {
        const col = j % 2 ? '#dd7157' : '#ecd177';
        b.box('ink', a, 0.42 + h, v, 0.21, 0.062, 0.105, col, 0.23);
        b.box('ink', a, 0.42 + h, v, 0.1, 0.063, 0.21, col, 0.23);
        b.box('ink', a, 0.465 + h, v, 0.08, 0.035, 0.08, '#ffdc80');
      }
    }
  }
  for (const side of [-1, 1]) {
    planter(side * 9.4, -12.6, 4.1, 1.7);
  }
  planter(0, -15.9, 5.9, 1.5);
  function bench(x, z, a = 0) {
    const local = (dx, y, dz, w, h, d, col) =>
      b.box(
        'ink',
        x + Math.cos(a) * dx + Math.sin(a) * dz,
        y,
        z - Math.sin(a) * dx + Math.cos(a) * dz,
        w,
        h,
        d,
        col,
        a,
      );
    for (const dx of [-0.8, 0.8]) local(dx, 0.23, 0, 0.15, 0.45, 0.49, '#39494a');
    for (let i = 0; i < 3; i++) local(0, 0.51, i * 0.16 - 0.16, 2.15, 0.11, 0.13, benchCol);
    local(0, 0.86, -0.24, 2.15, 0.3, 0.1, '#b77e52');
    for (const x0 of [-0.83, 0.83]) local(x0, 0.65, -0.23, 0.08, 0.65, 0.08, '#39494a');
    sim.box(x, z, a ? 0.62 : 2.2, a ? 2.2 : 0.62, 0, 1, 'panca');
  }
  bench(7, -10.55);
  bench(-8.7, -10.48);
}
