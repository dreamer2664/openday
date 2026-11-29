import * as T from 'three';
import { B, H, ST, windows, rooms } from './layout.js';
const iron = '#395458',
  panel = '#53817a';
export function shell(scene, b, sim, sign) {
  const bx = (...args) => b.box(...args);
  function wall(axis, plane, lo, hi, level, holes, exterior, normal = 1) {
    const y = level * H,
      th = exterior ? 0.38 : 0.3;
    const piece = (k, a, b, u, v, depth = th, offset = 0, color = '#ffffff') => {
      if (b <= a || v <= u) return;
      const m = (a + b) / 2;
      axis === 'x'
        ? bx(k, m, y + (u + v) / 2, plane + offset, b - a, v - u, depth, color)
        : bx(k, plane + offset, y + (u + v) / 2, m, depth, v - u, b - a, color);
    };
    const mass = (a, b, u, v) => {
      piece('plaster', a, b, u, v);
      const h = Math.min(v, 0.73);
      if (u < h)
        piece(exterior ? 'stone' : 'ink', a, b, u, h, th + 0.026, 0, exterior ? '#ffffff' : panel);
      if (u <= 0.82 && v >= 0.84) piece('trim', a, b, 0.79, 0.845, th + 0.05);
    };
    let last = lo;
    for (const hole of holes.sort((a, b) => a.m - b.m)) {
      const { m, w, door } = hole,
        a = m - w / 2,
        q = m + w / 2,
        under = door ? 0 : 1.05,
        top = door ? hole.h : 3.25;
      mass(last, a, 0, H);
      mass(a, q, 0, under);
      mass(a, q, top, H);
      last = q;
      if (door) {
        for (const s of [a, q]) piece('wood', s - 0.055, s + 0.055, 0, top, th + 0.12);
        piece('wood', a - 0.11, q + 0.11, top, top + 0.14, th + 0.12);
        piece('brass', a, q, 0.006, 0.025, th + 0.18);
        continue;
      }
      piece(
        'glass',
        a + 0.06,
        q - 0.06,
        under + 0.08,
        top - 0.04,
        0.026,
        -normal * 0.025,
        '#89bec1',
      );
      for (const s of [a + 0.04, q - 0.04, m])
        piece('ink', s - 0.045, s + 0.045, under, top, 0.12, 0, iron);
      for (const v of [under + 0.04, under + 0.85, top - 0.06])
        piece('ink', a, q, v - 0.04, v + 0.04, 0.14, 0, iron);
      piece('trim', a - 0.14, q + 0.14, under - 0.12, under + 0.035, th + 0.27, 0.04 * normal);
      piece('trim', a - 0.12, q + 0.12, top, top + 0.12, th + 0.12, 0.025 * normal);
      for (const s of [a - 0.045, q + 0.045])
        piece('trim', s - 0.045, s + 0.045, under, top, 0.14, (normal * th) / 2);
    }
    mass(last, hi, 0, H);
  }
  // All elevations use the same window openings as the interiors. No painted duplicate windows.
  for (const l of [0, 1]) {
    const line = (xs, w) => xs.map((m) => ({ m, w }));
    const fd = sim.doorStates[0];
    wall(
      'x',
      B.front,
      B.left,
      B.right,
      l,
      [
        ...line(windows.front, 1.73),
        l ? { m: 0, w: 1.85 } : { m: 0, w: fd.w, door: true, h: fd.h },
      ],
      true,
    );
    wall('x', B.back, B.left, B.right, l, line(windows.back, 1.72), true, -1);
    for (const s of [-1, 1]) {
      wall('z', s * B.right, B.back, B.front, l, line(windows.side, 1.75), true, s);
      const d = sim.doorStates.find((d) => d.floor === l && d.x === s * B.core);
      wall('z', d.x, B.back, B.front, l, [{ m: d.z, w: d.w, door: true, h: d.h }], false, s);
    }
  }
  bx('tile', 0, -0.105, 0, 26, 0.21, 16.02);
  for (const s of [-1, 1])
    bx('plaster', (s * (13 + ST.half + 0.12)) / 2, H - 0.11, 0, 13 - ST.half - 0.12, 0.22, 16);
  for (const [lo, hi] of [
    [B.back, ST.end],
    [ST.start, B.front],
  ])
    bx('plaster', 0, H - 0.11, (lo + hi) / 2, (ST.half + 0.12) * 2, 0.22, hi - lo);
  for (const s of [-1, 1])
    bx(
      'tile',
      (s * (B.core + ST.half + 0.12)) / 2,
      H + 0.004,
      0,
      B.core - ST.half - 0.12,
      0.016,
      15.65,
    );
  for (const [lo, hi] of [
    [B.back + 0.18, ST.end],
    [ST.start, B.front - 0.18],
  ])
    bx('tile', 0, H + 0.004, (lo + hi) / 2, (ST.half + 0.12) * 2, 0.016, hi - lo);
  for (const r of rooms)
    bx(
      ['plank', 'tealTile', 'lavTile', 'tile'][r.number - 1],
      (r.xmin + r.xmax) / 2,
      H * r.floor + 0.004,
      0,
      r.xmax - r.xmin - 0.34,
      0.016,
      15.62,
    );
  for (const s of [-1, 1])
    for (const l of [0, 1]) bx('ink', s * 3.05, H * l + 0.024, 0, 0.105, 0.022, 15.65, '#ad7961');
  bx('trim', 0, 2 * H + 0.12, 0, 26.8, 0.28, 16.75);
  bx('plaster', 0, 2 * H + 0.38, 0, 26.45, 0.35, 16.42);
  bx('ink', 0, 2 * H + 0.58, 0, 26.65, 0.085, 16.62, '#986f64');
  // Historic visual quotation: two freestanding-looking stone fins and a stepped parapet.
  for (const s of [-1, 1]) {
    bx('stone', s * 2.05, (2 * H + 1.32) / 2, 8.35, 0.69, 2 * H + 1.32, 0.99);
    bx('trim', s * 2.05, 2 * H + 1.36, 8.35, 0.75, 0.1, 1.05);
    bx('trim', s * 2.05, 0.17, 8.35, 0.83, 0.34, 1.08);
  }
  bx('trim', 0, H * 2 + 0.4, 8.16, 4.0, 0.91, 0.67);
  bx('ink', 0, 3.52, 8.26, 3.39, 0.6, 0.26, '#344953');
  sign.plate('CASARDI', 0, 3.54, 8.405, 3.19, 0.47, 0, '#344953', '#ffdc97');
  bx('ink', 0, 0.014, 8.61, 2.93, 0.026, 1.0, '#c9a47c');
  for (const s of [-1, 1]) {
    bx('brass', s * 1.52, 2.25, 8.26, 0.15, 0.41, 0.18);
    bx('ink', s * 1.52, 2.29, 8.37, 0.12, 0.23, 0.07, '#fff5ba');
  }
  const mid = (ST.start + ST.end) / 2,
    run = (ST.start - ST.end) / ST.steps;
  for (let i = 0; i < ST.steps; i++) {
    const h = ((i + 1) * H) / ST.steps,
      z = ST.start - (i + 0.5) * run;
    bx('stone', 0, h / 2, z, ST.half * 2, h, run + 0.002);
    bx('trim', 0, h + 0.008, z + 0.016, ST.half * 2 + 0.025, 0.032, run + 0.02);
    bx(
      'ink',
      0,
      h + 0.03,
      z + run * 0.33,
      ST.half * 2 - 0.04,
      0.014,
      0.062,
      i % 6 === 0 ? '#806a59' : '#aa8e72',
    );
  }
  const railMat = new T.MeshLambertMaterial({ color: '#577671' });
  const beam = (v, w, th = 0.075) => {
    const a = new T.Vector3(...v),
      q = new T.Vector3(...w),
      mesh = new T.Mesh(new T.BoxGeometry(th, q.distanceTo(a), th), railMat);
    mesh.position.copy(a).lerp(q, 0.5);
    mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), q.sub(a).normalize());
    scene.add(mesh);
  };
  for (const s of [-1, 1]) {
    const x = s * (ST.half + 0.07);
    beam([x, 0.91, ST.start], [x, H + 0.91, ST.end], 0.115);
    beam([x, 0.5, ST.start], [x, H + 0.5, ST.end]);
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      bx('ink', x, H * t + 0.47, ST.start - t * (ST.start - ST.end), 0.075, 0.9, 0.075, iron);
    }
    bx('ink', s * (ST.half + 0.155), H + 0.92, mid, 0.09, 0.12, ST.start - ST.end + 0.2, iron);
    bx('ink', s * (ST.half + 0.155), H + 0.4, mid, 0.06, 0.06, ST.start - ST.end + 0.1, iron);
    for (let i = 0; i <= 8; i++)
      bx('ink', s * (ST.half + 0.155), H + 0.46, ST.start - i, 0.065, 0.92, 0.065, iron);
  }
  bx('ink', 0, H + 0.92, ST.start + 0.06, ST.half * 2 + 0.18, 0.12, 0.1, iron);
  for (const x of [-1.25, -0.6, 0, 0.6, 1.25])
    bx('ink', x, H + 0.46, ST.start + 0.06, 0.07, 0.92, 0.07, iron);
  sign.plate('GALLERIA 01', 0, H + 1.85, -7.79, 3.1, 0.5);
  sign.plate('ARRIVEDERCI', 0, 3.34, 7.78, 2.5, 0.39, Math.PI);
  for (const z of [-5.94, 5.15]) {
    bx('trim', 0, 2 * H - 0.16, z, 8.74, 0.28, 0.3);
    bx('ink', 0, 2 * H - 0.308, z, 8.72, 0.035, 0.28, '#bc9b82');
  }
  for (const l of [0, 1])
    for (const z of [-6, 0, 5.6]) {
      bx('ink', 2.8, H * (l + 1) - 0.15, z, 0.55, 0.16, 1.45, '#7c837e');
      bx('ink', 2.8, H * (l + 1) - 0.25, z, 0.47, 0.04, 1.32, '#fff3d4');
    }
}
