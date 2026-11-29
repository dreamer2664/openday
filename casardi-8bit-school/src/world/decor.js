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
    // Banded sky sampled at fixed spacing, dithering only on each transition.
    const top = [40, 123, 154],
      bottom = [180, 214, 209];
    for (let y = 0; y < 256; y++) {
      let t = Math.min(1, Math.max(0, (y - 23) / 125));
      t = Math.round(t * 24) / 24;
      const rgb = top.map((v, i) => Math.round(v + (bottom[i] - v) * t));
      c.fillStyle = `rgb(${rgb})`;
      c.fillRect(0, y, 1024, 1);
    }
    const cloud = (x, y, w) => {
      for (const [dx, dy, cw, ch] of [
        [0, 7, 31, 5],
        [5, 4, 22, 6],
        [10, 0, 10, 7],
        [12, -2, 5, 5],
        [22, 5, 9, 5],
        [30, 9, 8, 3],
      ]) {
        c.fillStyle = '#d0e0d7';
        c.fillRect(x + dx * w, y + dy * w + 2, cw * w, ch * w);
        c.fillStyle = '#fff1d6';
        c.fillRect(x + dx * w, y + dy * w, cw * w, ch * w - 1);
      }
    };
    for (let j = 0; j < 21; j++)
      cloud((j * 51 + r() * 14) | 0, (54 + r() * 60) | 0, 0.5 + r() * 1.5);
    c.fillStyle = '#263b57';
    for (let j = 0; j < 9; j++) {
      const x = (r() * 1024) | 0,
        y = (68 + r() * 28) | 0;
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
function pineArt(variant) {
  const r = seed(482 + variant * 501);
  return canvas(64, 76, (c) => {
    c.fillStyle = '#474144';
    c.fillRect(29, 32, 6, 40);
    c.fillStyle = '#826647';
    c.fillRect(30, 32, 3, 39);
    c.fillStyle = '#49444a';
    for (let i = 0; i < 11; i++) {
      c.fillRect(30 - i, 48 - i, 4, 3);
      c.fillRect(33 + i, 48 - i, 4, 3);
    }
    c.fillRect(26, 71, 14, 2);
    const cluster = (x, y, w, h, col) => {
      c.fillStyle = col;
      c.fillRect(x + 4, y, w - 8, h);
      c.fillRect(x + 1, y + 3, w - 2, h - 6);
      c.fillRect(x, y + 6, w, h - 12);
    };
    for (const [x, y, w, h] of [
      [1, 19, 28, 19],
      [11, 12, 33, 23],
      [24, 15, 34, 23],
      [36, 21, 27, 17],
      [20, 6, 27, 19],
    ]) {
      cluster(x, y, w, h, '#244b50');
      cluster(x + 1, y, w - 3, h - 5, '#396c61');
      cluster(x + 3, y - 1, w - 7, Math.max(10, h - 10), '#5b926d');
      for (let i = 0; i < 9; i++) {
        c.fillStyle = i % 2 ? '#80a879' : '#3d7563';
        c.fillRect(x + 5 + ((r() * (w - 13)) | 0), y + 3 + ((r() * 8) | 0), 2 + ((r() * 2) | 0), 1);
      }
    }
  });
}
export function landscape(scene, b, sim) {
  const r = seed(250);
  const green = '#4a7968',
    benchCol = '#774f43';
  b.box('gravel', 0, -0.27, 0, 108, 0.34, 102);
  b.box('pave', 0, -0.106, 0, 48, 0.18, 40);
  b.box('road', 0, -0.11, 21.5, 59, 0.19, 4.9);
  for (let i = -6; i <= 6; i++) b.box('trim', i * 4, -0.009, 21.5, 1.3, 0.012, 0.11);
  for (const z of [18.83, 24.1]) b.box('stone', 0, -0.021, z, 53, 0.17, 0.32);
  // An invented print garden with planters; no modeled neighbourhood or real circulation data.
  const treeM = [0, 1, 2].map(
    (v) =>
      new T.SpriteMaterial({
        map: texture(pineArt(v)),
        transparent: true,
        alphaTest: 0.45,
        depthWrite: true,
      }),
  );
  const shadowMat = new T.MeshBasicMaterial({
    map: texture(
      canvas(32, 16, (c) => {
        c.fillStyle = '#685e68';
        c.beginPath();
        c.ellipse(16, 8, 15, 6, 0.05, 0, 7);
        c.fill();
      }),
    ),
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  function tree(x, z, h, i) {
    const s = new T.Sprite(treeM[i % 3]);
    s.scale.set(h * 0.84, h, 1);
    s.position.set(x, h * 0.47, z);
    scene.add(s);
    const shade = new T.Mesh(new T.PlaneGeometry(h * 0.9, h * 0.42), shadowMat);
    shade.position.set(x + 0.53, 0.025, z - 0.48);
    shade.rotation.x = -Math.PI / 2;
    scene.add(shade);
    sim.box(x, z, 0.57, 0.57, 0, h, 'albero');
  }
  [
    [-18, 11, 7.7],
    [17.5, 10.8, 8.3],
    [-19, -2, 7.4],
    [19, -4, 6.7],
    [-18, -12.4, 7.2],
    [16.5, -13.1, 7.1],
    [-8, -15.3, 6.5],
    [12.9, -16.7, 6.8],
    [-23, 17.8, 7.7],
    [23, 18.1, 7.1],
  ].forEach(([x, z, h], i) => tree(x, z, h, i));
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
    planter(side * 8.2, 9.1, 5.3, 0.98);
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
  bench(-7, 12.2);
  bench(7, -10.5);
  bench(-15.2, -1, Math.PI / 2);
  bench(15.4, 0.6, -Math.PI / 2);
  for (const [x, z] of [
    [-13.8, 16],
    [13.8, 16],
    [-15, -9],
    [14.7, -11],
  ]) {
    b.box('ink', x, 1.55, z, 0.13, 3.1, 0.13, '#3b4c53');
    b.box('ink', x, 0.1, z, 0.4, 0.2, 0.4, '#4b5661');
    b.box('ink', x, 3.28, z, 0.39, 0.45, 0.39, '#ffe5a7');
    b.box('ink', x, 3.53, z, 0.51, 0.09, 0.51, '#354951');
    b.box('ink', x, 3.06, z, 0.45, 0.09, 0.45, '#354951');
    sim.box(x, z, 0.22, 0.22, 0, 3.6, 'lampione');
  }
  for (let i = -6; i <= 6; i++) {
    for (const s of [-1, 1]) {
      const x = i * 7.9,
        z = s * (40 + r() * 6),
        h = 4 + r() * 8;
      b.box(
        'ink',
        x,
        h / 2 - 0.2,
        z,
        6.7,
        h,
        5.8,
        ['#94a4a0', '#bba39b', '#a6b6a8'][Math.abs(i) % 3],
      );
      b.box('ink', s * 43, h / 2 - 0.2, x, 5.8, h, 7.5, '#acb4af');
      for (let j = -1; j <= 1; j++)
        b.box('ink', x + j * 1.6, h * 0.65, z - s * 2.93, 0.73, 1.2, 0.06, '#778e91');
    }
  }
}
