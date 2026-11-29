import { GROUNDPASS } from './corte-data.js';
import * as T from 'three';
import { FORM, GRADE } from './envelope.js';
import { seed, canvas } from './art.js';
import { texture } from './materials.js';
// Consecutive offset rings form a mitered (including re-entrant corners) parapet.
const contour = [
  [FORM.left, FORM.back],
  [FORM.right, FORM.back],
  [FORM.right, FORM.wingFront],
  [FORM.centerHalf, FORM.wingFront],
  [FORM.centerHalf, FORM.front],
  [-FORM.centerHalf, FORM.front],
  [-FORM.centerHalf, FORM.wingFront],
  [FORM.left, FORM.wingFront],
];
function offset(r) {
  return contour.map(([x, z], i) => {
    const p = contour[(i + 7) % 8],
      n = contour[(i + 1) % 8];
    return [
      x + r * (Math.sign(z - p[1]) + Math.sign(n[1] - z)),
      z - r * (Math.sign(x - p[0]) + Math.sign(n[0] - x)),
    ];
  });
}
export function perimeterFinish(scene) {
  const p = [],
    c = [];
  function quad(a, b, d, e, col) {
    const co = new T.Color(col);
    for (const t of [a, b, d, a, d, e]) {
      p.push(...t);
      c.push(co.r, co.g, co.b);
    }
  }
  const ring = (inside, outside, bottom, top, color, skipDoor = false) => {
    const inn = offset(inside),
      out = offset(outside);
    for (let i = 0; i < 8; i++) {
      const n = (i + 1) % 8;
      let cuts = [[0, 1]];
      if (skipDoor && i === 4) {
        const a = out[i][0],
          b = out[n][0];
        cuts = [
          [0, (a - 1.27) / (a - b)],
          [(a + 1.27) / (a - b), 1],
        ];
      }
      if (skipDoor && i === 0) {
        const d = out[n][0] - out[i][0],
          r = GROUNDPASS.w / 2 + 0.035;
        cuts = [
          [0, (GROUNDPASS.x - r - out[i][0]) / d],
          [(GROUNDPASS.x + r - out[i][0]) / d, 1],
        ];
      }
      const pt = (arr, t, y) => [
        arr[i][0] + (arr[n][0] - arr[i][0]) * t,
        y,
        arr[i][1] + (arr[n][1] - arr[i][1]) * t,
      ];
      for (const [a, b] of cuts) {
        const obA = pt(out, a, bottom),
          obB = pt(out, b, bottom),
          otA = pt(out, a, top),
          otB = pt(out, b, top),
          itA = pt(inn, a, top),
          itB = pt(inn, b, top),
          ibA = pt(inn, a, bottom),
          ibB = pt(inn, b, bottom);
        const col = typeof color === 'function' ? color(i) : color;
        quad(obA, otA, otB, obB, col);
        quad(otA, itA, itB, otB, col);
        quad(itA, ibA, ibB, itB, col);
        quad(ibA, obA, obB, ibB, col);
        if (a > 0) quad(ibA, itA, otA, obA, col);
        if (b < 1) quad(obB, otB, itB, ibB, col);
      }
    }
  };
  ring(-0.16, 0.4, 8.32, 8.5, '#e4d2b7');
  ring(-0.16, 0.42, 8.5, 8.68, (i) => (i === 0 ? '#8c8177' : '#80534e'));
  ring(-0.17, 0.43, 8.68, 8.74, '#e2dbcb');
  ring(0.16, 0.267, GRADE - 0.022, 0.77, '#ada999', true);
  ring(0.16, 0.275, 0.77, 0.792, '#c9bfa9', true);
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
  g.computeVertexNormals();
  const mesh = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true }));
  mesh.castShadow = mesh.receiveShadow = true;
  scene.add(mesh);
}
// Four non-georeferenced ink-and-pixel umbrella pines, drawn in one static mesh, not billboards.
export function galleryPines(scene, sim) {
  const pts = [],
    colors = [],
    uv = [];
  const rand = seed(801);
  function tri(a, b, c, color) {
    const v = new T.Color(color);
    for (const p of [a, b, c]) {
      pts.push(...p);
      colors.push(v.r, v.g, v.b);
      uv.push(p[0] * 0.4 + p[1] * 0.2, p[2] * 0.33 + p[1] * 0.43);
    }
  }
  function join(a, b, col) {
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length;
      const shade = Array.isArray(col) ? col[i % col.length] : col;
      tri(a[i], b[i], b[j], shade);
      tri(a[i], b[j], a[j], shade);
    }
  }
  function radial(x, y, z, r, n) {
    return Array.from({ length: n }, (_, i) => [
      x + r * Math.cos((2 * Math.PI * i) / n),
      y,
      z + r * Math.sin((2 * Math.PI * i) / n),
    ]);
  }
  function stem(x, z, y, xx, zz, yy, r, rr) {
    join(radial(x, y, z, r, 7), radial(xx, yy, zz, rr, 7), [
      '#715547',
      '#82644d',
      '#735747',
      '#755c4d',
    ]);
  }
  function crown(x, y, z, r, h, angle) {
    const N = 11,
      base = Array.from({ length: N }, () => 0.84 + rand() * 0.24);
    let old;
    [
      [0.31, 0, '#2b514b'],
      [0.8, 0.08, '#326555'],
      [1, 0.35, '#427762'],
      [0.88, 0.63, '#518568'],
      [0.59, 0.85, '#588968'],
      [0.25, 0.99, '#688f68'],
    ].forEach(([rr, hh, col]) => {
      const ring = base.map((a, i) => {
        const t = (i * 2 * Math.PI) / N + angle;
        return [
          x + Math.cos(t) * r * a * rr,
          y + h * (hh + (rand() - 0.5) * 0.06),
          z + Math.sin(t) * r * 0.83 * a * rr,
        ];
      });
      if (old) join(old, ring, col);
      else for (let i = 0; i < N; i++) tri([x, y, z], ring[i], ring[(i + 1) % N], '#2c514d');
      old = ring;
    });
    for (let i = 0; i < N; i++) tri([x, y + h * 1.01, z], old[(i + 1) % N], old[i], '#64916c');
  }
  for (const [x, z, h] of [
    [-19.2, 11.5, 7.6],
    [19.65, 12.05, 7.45],
    [-13.0, -18.9, 7.05],
    [12.0, -28.8, 7.25],
  ]) {
    const gy = GRADE;
    stem(x, z, gy, x + 0.16, z - 0.08, gy + h * 0.66, 0.21, 0.12);
    sim.box(x + 0.055, z, 0.54, 0.52, gy, gy + h, 'albero');
    for (let j = 0; j < 6; j++) {
      const a = j * 2.399 + rand() * 0.4,
        n = j === 5 ? 0.3 : 0.17 * h + rand() * 0.5,
        dx = Math.cos(a) * n,
        dz = Math.sin(a) * n,
        y = gy + h * (0.62 + rand() * 0.12) + (j === 5 ? h * 0.105 : 0);
      stem(x + 0.1, z - 0.08, gy + h * 0.38, x + dx, z + dz, y + 0.42, 0.11, 0.055);
      crown(x + dx, y, z + dz, h * (0.22 + rand() * 0.08), h * (0.19 + rand() * 0.07), a);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pts, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  const noise = texture(
    canvas(32, 32, (c) => {
      c.fillStyle = '#f9faf3';
      c.fillRect(0, 0, 32, 32);
      for (let j = 0; j < 58; j++) {
        c.fillStyle = j % 3 ? '#e4eee3' : '#cfdecc';
        c.fillRect((rand() * 32) | 0, (rand() * 32) | 0, 1 + ((rand() * 3) | 0), 1);
      }
    }),
    true,
  );
  const mesh = new T.Mesh(g, new T.MeshLambertMaterial({ map: noise, vertexColors: true }));
  mesh.castShadow = mesh.receiveShadow = true;
  scene.add(mesh);
}
