import { perimeterFinish } from './exterior-finish.js';
import { FORM, strips, outerWalls, pierRing, PODIUM, GRADE } from './envelope.js';
import * as T from 'three';
import { canvas } from './art.js';
import { texture } from './materials.js';
import { B, H, ST, GYM, windows, rooms } from './layout.js';
const iron = '#395458',
  panel = '#53817a';
export function shell(scene, b, sim, sign) {
  const bx = (...args) => b.box(...args);
  function wall(axis, plane, lo, hi, level, holes, exterior, normal = 1, face = 'inside') {
    const y = level * H,
      th = exterior ? 0.38 : 0.3;
    const piece = (k, a, b, u, v, depth = th, offset = 0, color = '#ffffff') => {
      if (b <= a || v <= u) return;
      const m = (a + b) / 2;
      axis === 'x'
        ? bx(k, m, y + (u + v) / 2, plane + offset, b - a, v - u, depth, color)
        : bx(k, plane + offset, y + (u + v) / 2, m, depth, v - u, b - a, color);
    };
    const fluted = exterior && ['center', 'wing', 'flank'].includes(face);
    const mass = (a, b, u, v, bay = false) => {
      if (exterior) {
        if (v <= u) return;
        const extra = fluted && !bay ? 0.19 : 0;
        if (!level && u < 0.78) {
          piece('baseStone', a, b, u, Math.min(0.78, v), th + 0.095, normal * 0.047);
          if (u === 0) piece('baseStone', a, b, GRADE - 0.04, 0, th + 0.095, normal * 0.047);
        }
        const start = level ? u : Math.max(u, 0.78);
        if (v > start)
          piece(
            'facade',
            a,
            b,
            start,
            v,
            th + extra,
            (normal * extra) / 2,
            face === 'rear' ? '#e8e5db' : bay && fluted ? '#f3e9dc' : '#ffffff',
          );
        return;
      }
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
        under = door ? 0 : exterior ? (level ? 0.69 : 1.03) : 1.05,
        top = door ? hole.h : exterior ? (face === 'rear' ? 3.22 : 3.63) : 3.25;
      mass(last, a, 0, H);
      mass(a, q, 0, under, true);
      mass(a, q, top, H, true);
      last = q;
      if (door) {
        for (const s of [a, q]) piece('wood', s - 0.055, s + 0.055, 0, top, th + 0.12);
        piece('wood', a - 0.11, q + 0.11, top, top + 0.14, th + 0.12);
        piece('brass', a, q, 0.006, 0.025, th + 0.18);
        continue;
      }
      if (exterior) {
        // The opening is cut through the solid, not added as a painted rectangle.
        const off = -normal * 0.045;
        piece('glazing', a + 0.035, q - 0.035, under + 0.045, top - 0.04, 0.022, off, '#97a5a8');
        const c = face === 'rear' ? '#68665e' : '#4f5653';
        for (const edge of [a + 0.03, q - 0.03])
          piece('ink', edge - 0.033, edge + 0.033, under, top, 0.11, off, c);
        const bars = w > 1.41 ? 3 : 2;
        for (let i = 1; i < bars; i++) {
          const x = a + (w * i) / bars;
          piece('ink', x - 0.02, x + 0.02, under + 0.035, top - 0.035, 0.075, off, c);
        }
        for (const v of [under + 0.035, top - 0.5, top - 0.035])
          piece('ink', a, q, v - 0.029, v + 0.029, 0.099, off, c);
        piece(
          'limestone',
          a - 0.075,
          q + 0.075,
          under - 0.065,
          under + 0.018,
          th + 0.15,
          normal * 0.027,
        );
        if (exterior) {
          const gl = normal * 0.027;
          for (let j = 0; j < 3; j++) {
            const mid = a + w * 0.22 + j * 0.038;
            piece(
              'glint',
              mid,
              mid + 0.095,
              top - 0.38 - j * 0.085,
              top - 0.34 - j * 0.085,
              0.009,
              gl,
              '#b1c4c9',
            );
          }
        }
        if (fluted) {
          for (const v of [a - 0.033, q + 0.033])
            piece(
              'limestone',
              v - 0.028,
              v + 0.028,
              under,
              top,
              0.075,
              normal * (th / 2 + 0.018),
              '#e9e0d3',
            );
        }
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
  // The perimeter bends at the shoulders. Slabs and collision walls consume the same outline.
  const fd = sim.doorStates[0];
  for (const l of [0, 1]) {
    for (const e of outerWalls()) {
      const values = ['center', 'wing'].includes(e.face)
        ? windows.front
        : e.face === 'rear'
          ? windows.back
          : e.face === 'return'
            ? []
            : windows.side;
      const holes = values
        .filter((m) => m > e.lo && m < e.hi)
        .map((m) => ({ m, w: e.face === 'center' ? 1.16 : e.face === 'wing' ? 1.5 : 1.65 }));
      if (e.face === 'center')
        holes.push(l ? { m: 0, w: 2.27 } : { m: 0, w: fd.w, door: true, h: fd.h });
      wall(e.axis, e.plane, e.lo, e.hi, l, holes, true, e.normal, e.face);
    }
    for (const sign of [-1, 1]) {
      const d = sim.doorStates.find((d) => d.floor === l && d.x === sign * B.core);
      wall(
        'z',
        d.x,
        B.back,
        B.front,
        l,
        [{ m: d.z, w: d.w, door: true, h: d.h }],
        false,
        sign,
        'inside',
      );
    }
  }
  const plate = (mat, x0, x1, z0, z1, y, t, col) =>
    bx(mat, (x0 + x1) / 2, y, (z0 + z1) / 2, x1 - x0, t, z1 - z0, col);
  const gap = ST.half + 0.12;
  for (const s of strips) {
    plate('tile', s.a, s.b, B.back, s.front, -0.105, 0.21);
    if (s.kind === 'wing') plate('plaster', s.a, s.b, B.back, s.front, H - 0.11, 0.22);
    else {
      for (const [a, b] of [
        [s.a, -gap],
        [gap, s.b],
      ])
        plate('plaster', a, b, B.back, s.front, H - 0.11, 0.22);
      for (const [a, b] of [
        [B.back, ST.end],
        [ST.start, s.front],
      ])
        plate('plaster', -gap, gap, a, b, H - 0.11, 0.22);
    }
    for (const r of rooms) {
      const a = Math.max(s.a, r.xmin + 0.17),
        b = Math.min(s.b, r.xmax - 0.17);
      if (b > a)
        plate(
          ['plank', 'tealTile', 'lavTile', 'tile'][r.number - 1],
          a,
          b,
          B.back + 0.19,
          s.front - 0.19,
          H * r.floor + 0.004,
          0.016,
        );
    }
    // Independent, contiguous roof pieces rather than one overhanging rectangular lid.
    plate('plaster', s.a, s.b, B.back, s.front, 2 * H + 0.06, 0.18);
    plate('roofMat', s.a, s.b, B.back, s.front, 2 * H + 0.2, 0.105);
  }
  for (const sign of [-1, 1]) {
    const a = (sign * (B.core + gap)) / 2;
    bx('tile', a, H + 0.004, 0, B.core - gap, 0.016, 15.65);
    for (const l of [0, 1])
      bx('ink', sign * 3.05, H * l + 0.024, 0, 0.105, 0.022, 15.65, '#ad7961');
  }
  for (const [lo, hi] of [
    [B.back + 0.18, ST.end],
    [ST.start, B.front - 0.18],
  ])
    plate('tile', -gap, gap, lo, hi, H + 0.004, 0.016);
  perimeterFinish(scene);
  const frontLen = 5.55,
    z0 = 3.0,
    z1 = z0 + frontLen;
  plate('facade', -FORM.centerHalf, FORM.centerHalf, z0, z1, 8.91, 0.76);
  plate(
    'ink',
    -FORM.centerHalf - 0.07,
    FORM.centerHalf + 0.07,
    z0 - 0.05,
    z1 + 0.075,
    9.3,
    0.075,
    '#aaa79d',
  );
  // Monumental central void: stone nose, solid inter-storey beam, upper recessed glass and lintel.
  for (const side of [-1, 1]) {
    b.prism('baseStone', pierRing(side, 0.04), GRADE - 0.04, 0.57);
    b.prism('limestone', pierRing(side), 0.57, FORM.finTop, '#ffffff', 2.85);
    bx('limestone', side * (FORM.finX + 0.09), 9.13, 8.87, 1.47, 0.86, 1.61);
  }
  plate('limestone', -1.53, 1.53, 7.97, 9.32, 4.45, 0.74);
  plate('limestone', -1.54, 1.54, 7.97, 9.36, 8.63, 0.54);
  // Upper solid parapet with a slim coping; the two woven pennants hang inside the void.
  plate('limestone', -1.54, 1.54, 8.97, 9.34, 4.85, 0.075);
  for (const [x, cs] of [
    [-0.64, ['#336e57', '#eee4cf', '#b64d46']],
    [0.58, ['#37476f', '#404e7b', '#37476f']],
  ]) {
    bx('ink', x, 5.46, 9.08, 0.04, 1.2, 0.04, '#8f897a');
    for (let i = 0; i < 3; i++)
      bx(
        'ink',
        x + 0.075 + i * 0.13,
        5.74 - i * 0.028,
        9.075 - i * 0.024,
        0.135,
        0.43,
        0.029,
        cs[i],
      );
  }
  bx('ink', 0, 3.29, 8.224, 2.48, 0.46, 0.096, '#574e4c');
  sign.plate(
    'LICEO CLASSICO STATALE|· ALFREDO CASARDI',
    0,
    3.29,
    8.281,
    2.26,
    0.385,
    0,
    '#e6dfca',
    '#40424c',
  );
  plate(
    'baseStone',
    -PODIUM.half,
    PODIUM.half,
    7.99,
    PODIUM.topZ,
    (GRADE - 0.02) / 2,
    -GRADE + 0.02,
  );
  for (let i = 0; i < PODIUM.steps; i++) {
    const top = GRADE + ((i + 1) * -GRADE) / PODIUM.steps,
      near = PODIUM.topZ + (PODIUM.steps - i) * PODIUM.run;
    plate(
      'baseStone',
      -PODIUM.half,
      PODIUM.half,
      near - PODIUM.run,
      near,
      (GRADE - 0.02 + top) / 2,
      top - GRADE + 0.02,
    );
    plate(
      'limestone',
      -PODIUM.half,
      PODIUM.half,
      near - 0.075,
      near + 0.004,
      top + 0.004,
      0.009,
      '#c6c0ae',
    );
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
  // A clearly signed, two-leaf threshold beside the staircase; no change to the exhibition rooms.
  const gx = GYM.x,
    gz = GYM.z;
  for (const [a, c] of [
    [ST.half + 0.1, gx - GYM.w / 2],
    [gx + GYM.w / 2, B.core],
  ])
    bx('plaster', (a + c) / 2, H / 2, gz, c - a, H, 0.22);
  bx('plaster', gx, (H + GYM.h) / 2, gz, GYM.w, H - GYM.h, 0.22);
  for (const side of [-1, 1]) {
    bx('brass', gx + side * (GYM.w / 2 + 0.035), 1.29, gz, 0.085, 2.58, 0.34);
    bx('ink', gx + side * 1.25, 2.92, gz + 0.13, 0.12, 0.32, 0.09, '#ffc052');
  }
  bx('ink', gx, 2.99, gz + 0.14, 2.68, 0.65, 0.15, '#123842');
  const gymBadge = canvas(256, 64, (c) => {
    c.fillStyle = '#f8da91';
    c.fillRect(0, 0, 256, 64);
    c.fillStyle = '#243f49';
    c.fillRect(3, 3, 250, 58);
    c.fillStyle = '#f7a760';
    for (let y = -14; y <= 14; y++) {
      const w = Math.floor(Math.sqrt(14.6 ** 2 - y * y));
      c.fillRect(27 - w, 31 + y, 2 * w + 1, 1);
    }
    c.fillStyle = '#744439';
    c.fillRect(13, 30, 29, 2);
    c.fillRect(26, 17, 2, 29);
    for (let y = -12; y <= 12; y++) {
      const dx = Math.round(4 * Math.cos(((y / 12) * Math.PI) / 2));
      c.fillRect(18 + dx, 31 + y, 1, 1);
      c.fillRect(36 - dx, 31 + y, 1, 1);
    }
    c.fillStyle = '#ffe1a3';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.font = '25px "Press Start 2P",monospace';
    c.fillText('PALESTRA', 49, 24);
    c.font = '10px "Press Start 2P",monospace';
    c.fillText('· CAMPO DA BASKET', 53, 47);
  });
  sign.panel(new T.MeshBasicMaterial({ map: texture(gymBadge) }), gx, 2.99, gz + 0.222, 2.63, 0.63);
  for (let j = 0; j < 3; j++)
    bx('brass', gx, 0.017, gz + 0.46 + j * 0.25, 0.52 - j * 0.1, 0.02, 0.063);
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
