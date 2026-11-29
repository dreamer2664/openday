import * as T from 'three';
import { Batch } from './materials.js';
import { mosaic, printImage } from './corte-art.js';
import {
  WEST as W,
  EAST as E,
  STAGE as S,
  TERRACE as D,
  GROUNDPASS as GP,
  westPosts,
  eastPosts,
  stations,
  COURT,
} from './corte-data.js';
import { H } from './layout.js';
import { GRADE as g } from './envelope.js';
import { seed } from './art.js';
const teal = '#3c686a',
  ink = '#3e484b',
  copper = '#ad634d',
  pale = '#ead7b4',
  red = '#a9594e';
// All dimensions here are a newly designed cultural exhibition, in game units.
export function makeCourt(scene, mats, sign, hit) {
  let b;
  const sector = () => {
    if (b) b.finish();
    b = new Batch(scene, mats);
  };
  sector();
  const bx = (...a) => b.box(...a);
  const slab = (k, x0, x1, z0, z1, bottom, top, col = '#ffffff') =>
    bx(k, (x0 + x1) / 2, (bottom + top) / 2, (z0 + z1) / 2, x1 - x0, top - bottom, z1 - z0, col);
  const wall = (
    axis,
    plane,
    lo,
    hi,
    bot,
    top,
    bays = [],
    w = 1.65,
    under = 1,
    above = 3,
    tint = '#ffffff',
  ) => {
    const box = (k, a, h, d, e, th, col = '#ffffff', shift = 0) => {
      if (h <= a || e <= d) return;
      axis === 'x'
        ? bx(k, (a + h) / 2, (e + d) / 2, plane + shift, h - a, e - d, th, col)
        : bx(k, plane + shift, (e + d) / 2, (a + h) / 2, th, e - d, h - a, col);
    };
    let last = lo;
    for (const m of bays) {
      const a = m - w / 2,
        c = m + w / 2;
      box('facade', last, a, bot, top, 0.34, tint);
      box('facade', a, c, bot, under, 0.34, tint);
      box('facade', a, c, above, top, 0.34, tint);
      box('glass', a, c, under + 0.04, above - 0.04, 0.044, '#a1b9bc');
      for (const x of [a + 0.035, m, c - 0.035])
        box('ink', x - 0.038, x + 0.038, under, above, 0.12, ink);
      for (const y of [under + 0.04, above - 0.49, above - 0.04])
        box('ink', a, c, y - 0.033, y + 0.033, 0.12, ink);
      box('limestone', a - 0.09, c + 0.09, under - 0.075, under, 0.48);
      last = c;
    }
    box('facade', last, hi, bot, top, 0.34, tint);
  };
  const terraceTrim = (r, h, shade) => {
    slab('limestone', r.x0 - 0.2, r.x1 + 0.2, r.z0 - 0.2, r.z1 + 0.2, h - 0.2, h);
    slab('ink', r.x0 - 0.18, r.x1 + 0.18, r.z0 - 0.18, r.z1 + 0.18, h + 0.005, h + 0.15, shade);
    slab('roofMat', r.x0 - 0.12, r.x1 + 0.12, r.z0 - 0.12, r.z1 + 0.12, h + 0.15, h + 0.24);
  };
  function shelving(x, z, w) {
    bx('wood', x, 0.93, z, 0.36, 2.15, w, '#91755e');
    const r = seed(Math.round((z + 50) * 19));
    for (let row = 0; row < 3; row++) {
      const yy = 0.02 + row * 0.61;
      bx('ink', x + 0.2, yy, z, 0.15, 0.07, w, '#554b4a');
      for (let i = 0; i < Math.floor(w / 0.32) - 1; i++) {
        const h = 0.29 + r() * 0.2;
        bx(
          'ink',
          x + 0.22,
          yy + h / 2 + 0.045,
          z - w / 2 + 0.29 + i * 0.32,
          0.2,
          h,
          0.24,
          ['#b56755', '#617f78', '#ccac68', '#73738a'][i % 4],
        );
      }
    }
  }
  // West: open reading gallery below a recessed, two-storey head. Outer walls contain actual openings.
  slab('plank', W.x0, W.x1, W.z0, W.z1, g - 0.12, g + 0.002, '#dbd2b9');
  const row = westPosts.slice(0, -1).map((z, i) => (z + westPosts[i + 1]) / 2);
  wall('z', W.x0, W.z0, W.z1, g - 0.08, 4.04, row, 2.18, 0.96, 3.15);
  wall('z', W.x0, W.z0, W.z1, 4.04, 8.3, row, 2.12, 4.93, 7.53);
  for (const z of [W.z0, W.z1]) {
    wall('x', z, W.x0, W.x1, g - 0.08, 4.04, [-26.5, -22.75, -19.18], 1.72, 1.03, 3.15);
    wall('x', z, W.x0, -18.83, 4.04, 8.3, [-26.5, -22.75], 1.93, 4.97, 7.51);
  }
  slab('limestone', W.x0 - 0.1, W.x1 + 0.16, W.z0 - 0.07, W.z1 + 0.07, 3.77, 4.07);
  slab('ink', W.x1 - 0.09, W.x1 + 0.19, W.z0 - 0.07, W.z1 + 0.07, 3.88, 4.04, teal);
  wall('z', -18.83, W.z0, W.z1, 4.07, 8.3, row, 2.75, 4.87, 7.61, '#f2f1df');
  terraceTrim({ ...W, x1: -18.83 }, 8.33, '#895c54');
  for (const z of westPosts) {
    bx('baseStone', -17.36, g + 0.19, z, 0.66, 0.38, 0.7);
    bx('limestone', -17.36, 1.9, z, 0.5, 3.82, 0.54);
    bx('ink', -17.36, 3.63, z, 0.7, 0.16, 0.73, teal);
  }
  for (const z of [-14.0, -31.9]) {
    bx('wood', -22.9, 0.45, z, 2, 0.13, 1.12, '#c2926b');
    for (const side of [-1, 1]) bx('ink', -22.9 + side * 0.75, 0.05, z, 0.15, 0.7, 0.73, teal);
    bx('ink', -22.9, 0.535, z, 0.44, 0.03, 0.33, '#eee0b8');
  }
  for (const z of [-33.05, -18.8, -9.3]) shelving(-28.74, z, 1.92);
  sign.panel(printImage('west'), -28.77, 2.2, -23.55, 2.15, 1.38, Math.PI / 2);
  sign.plate('LOGGIA DELLE PAROLE', -16.8, 3.92, -23.56, 5.7, 0.52, Math.PI / 2, teal, '#ffedbc');
  // Recessed connector to the original front block, continuous overhead, open below.
  slab('facade', -17.18, -13.94, -7.84, -3.23, 3.68, 4.04);
  slab('ink', -17.2, -13.92, -7.9, -3.2, 4.04, 4.17, teal);
  slab('facade', 13.94, 17.16, -7.84, -3.23, 3.68, 4.04);
  slab('ink', 13.92, 17.2, -7.9, -3.2, 4.04, 4.17, teal);
  // An inhabited-looking upper link and a shaded passage bind the wings to the front block.
  for (const side of [-1, 1]) {
    const a = side < 0 ? -18.87 : 14.0,
      c = side < 0 ? -14.0 : 18.45;
    const tier = side < 0 ? 6.72 : 5.04,
      z = -3.37;
    bx('glass', (a + c) / 2, (tier + 4.18) / 2, z, c - a, tier - 4.18, 0.13, '#779599');
    for (let i = 0; i <= 4; i++)
      bx('ink', a + ((c - a) * i) / 4, (tier + 4.18) / 2, z + 0.02, 0.086, tier - 4.18, 0.18, teal);
    slab('roofMat', a - 0.03, c + 0.03, -7.8, -3.23, tier, tier + 0.2);
    bx('facade', (a + c) / 2, (tier + 4.18) / 2, -7.74, c - a, tier - 4.18, 0.25);
    bx('limestone', (a + c) / 2, 4.25, z, c - a, 0.16, 0.37);
  }
  for (const [i, z] of [-31, -22.5, -13.7, -6.9].entries()) {
    const col = [teal, copper, '#746a88', '#8d775c'][i];
    bx('ink', -18.36, 6.96, z, 0.14, 0.12, 1.47, '#765b47');
    bx('ink', -18.37, 5.75, z, 0.09, 2.36, 1.28, col);
    for (const dz of [-0.36, 0.35]) bx('ink', -18.31, 5.73, z + dz, 0.034, 1.85, 0.054, '#dbc49c');
    bx('ink', -18.3, 5.1, z, 0.037, 0.072, 0.83, '#dec89b');
  }
  sector();
  // East: an airy sound atelier with a single long mezzanine-height canopy and clerestory.
  slab('tealTile', E.x0, E.x1, E.z0, E.z1, g - 0.13, g + 0.004, '#c6c5a9');
  wall('z', E.x1, E.z0, E.z1, g - 0.08, 5.24, [-30.8, -24.9, -18.8, -12.8, -6.75], 2.4, 1.15, 4.44);
  for (const z of [E.z0, E.z1])
    wall('x', z, E.x0, E.x1, g - 0.08, 5.25, [19.55, 24.83], 2.35, 0.94, 4.23);
  for (const z of eastPosts) {
    bx('ink', 17.32, 2.3, z, 0.44, 5.2, 0.52, '#866757');
    bx('brass', 17.32, 0.14, z, 0.52, 0.22, 0.62, '#d3ad7c');
  }
  terraceTrim(E, 5.23, '#836453');
  for (let z = -31; z <= -4; z += 4.0) {
    slab('wood', 17.0, 27.3, z - 0.065, z + 0.065, 4.81, 5.08, '#c39976');
  }
  for (const z of [-28.45, -18.45, -8.45]) {
    slab('limestone', 20.1, 25.92, z - 3.35, z + 3.35, 5.46, 5.77);
    slab('ink', 20.34, 25.71, z - 3.19, z + 3.19, 5.77, 6.49, '#718f91');
    for (let k = -2; k <= 2; k++) bx('ink', 20.32, 6.09, z + 1.12 * k, 0.1, 0.7, 0.074, '#d5c5a2');
    slab('roofMat', 19.96, 26.1, z - 3.53, z + 3.53, 6.49, 6.67);
  }
  for (const z of [-29.65, -15.8, -7.5]) {
    bx('ink', 27.25, 2.24, z, 0.14, 3.25, 2.22, '#966348');
    for (let k = -3; k <= 3; k++) {
      const h = 1.22 + 1.22 * Math.abs(Math.sin(k * 0.66));
      bx('brass', 27.15, 2.0, z + k * 0.26, 0.12, h, 0.128, '#eac891');
    }
  }
  // Tangible instrument alongside the nameplate: bars shorten by pitch above resonating tubes.
  for (let i = 0; i < 7; i++) {
    const x = 21.52 + i * 0.22,
      len = 0.99 - i * 0.07;
    bx(
      'ink',
      x,
      g + 0.82,
      -21.77,
      0.194,
      0.105,
      len,
      ['#bd7360', '#cb855e', '#db9a63', '#d5b875', '#87a891', '#6b9d9b', '#7d8ba6'][i],
    );
    bx('brass', x, g + 0.49, -21.71, 0.093, 0.49 - i * 0.035, 0.1, '#bea06d');
  }
  for (const x of [21.45, 22.92]) bx('ink', x, g + 0.38, -21.7, 0.11, 0.74, 0.83, ink);
  bx('wood', 22.19, g + 0.69, -21.7, 1.65, 0.11, 0.47, '#b89471');
  hit('suonacorte', 22.18, g + 0.64, -21.71, 1.75, 1.16, 1.0);
  sign.panel(printImage('east'), 27.29, 2.46, -21.7, 4.6, 2.76, -Math.PI / 2);
  sign.plate(
    'ATELIER DEL SUONO',
    16.82,
    5.1,
    -20.0,
    6.05,
    0.57,
    -Math.PI / 2,
    '#91604e',
    '#fff0c5',
  );
  sector();
  // North: a wide open performance pavilion with a scalloped fabric valance and a working curtain.
  const cx = (S.x1 + S.x0) / 2,
    wd = S.x1 - S.x0;
  for (let i = 0; i < 4; i++) {
    const top = g + (S.height * (i + 1)) / 4;
    slab(
      'limestone',
      S.x0,
      S.x1,
      S.stepStart - (i + 1) * 0.6,
      S.stepStart - i * 0.6,
      g - 0.04,
      top,
      '#e6d4be',
    );
    bx('ink', cx, top + 0.003, S.stepStart - i * 0.6 - 0.035, wd, 0.013, 0.06, '#b5967a');
  }
  slab('plank', S.x0, S.x1, S.z0, S.stepEnd, g - 0.06, g + S.height);
  wall('x', S.z0, S.x0, S.x1, g - 0.08, 7.4, [], 0, 0, 0, '#c9aa99');
  for (const x of [S.x0 + 0.3, S.x1 - 0.3]) {
    wall('z', x, S.z0, -38.05, g - 0.1, 6.96, [-44.15], 1.6, 2.1, 4.47);
    bx('ink', x, 3.22, -38.18, 0.63, 6.95, 0.62, '#916750');
  }
  slab('ink', S.x0 - 0.46, S.x1 + 0.46, S.z0 - 0.34, -37.65, 6.87, 7.25, '#805c51');
  slab('roofMat', S.x0 - 0.53, S.x1 + 0.53, S.z0 - 0.4, -37.57, 7.25, 7.49);
  bx('limestone', cx, 6.66, -37.84, wd, 0.49, 0.41);
  for (let i = 0; i < 11; i++) {
    const x = S.x0 + 1.22 + i * 2.57;
    bx('ink', x, 6.25, -38.02, 1.85, 0.35, 0.15, i % 2 ? '#b96353' : '#d4a46f');
    bx('ink', x, 6.04, -38.02, 0.92, 0.11, 0.16, i % 2 ? '#b96353' : '#d4a46f');
  }
  for (const x of [-9, -3, 3, 9]) {
    bx('ink', x, 6.56, -40.72, 2.48, 0.16, 0.41, ink);
    for (const t of [-0.77, 0, 0.77]) bx('ink', x + t, 6.39, -40.62, 0.29, 0.29, 0.31, '#dfc591');
  }
  sign.plate('TEATRO DELLE MUSE', cx, 6.82, -37.56, 8.3, 0.66, 0, '#465260', '#fae5bd');
  sign.panel(printImage('stage'), cx, 3.6, -47.76, 13.66, 5.47, 0);
  // Two open loggias meet the performance room, rather than three isolated boxes behind the school.
  const con = (x0, x1, z0, z1) => {
    slab('limestone', x0, x1, z0, z1, 3.39, 3.65);
    slab('ink', x0 - 0.025, x1 + 0.025, z0 - 0.025, z1 + 0.025, 3.65, 3.78, teal);
  };
  con(-23.6, -13.3, -41.1, -39.25);
  con(14.5, 21.8, -41.1, -39.25);
  con(19.9, 21.8, -39.25, -33.82);
  for (const [x, z] of [
    [-17.6, -40.18],
    [20.85, -40.18],
  ]) {
    bx('limestone', x, 1.56, z, 0.42, 3.72, 0.48);
  }
  // Fixed side wings, in front of a separate mobile curtain (not blocking visitor movement).
  for (const s of [-1, 1]) {
    bx('ink', cx + s * 10.6, 3.67, -47.62, 5.7, 6.38, 0.22, '#69566a');
    for (let i = 0; i < 8; i++)
      bx('ink', cx + s * (8.18 + 0.65 * i), 3.67, -47.44, 0.23, 6.28, 0.22, '#876975');
  }
  const curtains = [];
  const textile = new T.MeshLambertMaterial({ vertexColors: true });
  for (const side of [-1, 1]) {
    const group = new T.Group();
    group.position.set(cx + side * 7.58, 0, -47.2);
    const local = new Batch(group, { cloth: textile });
    for (let i = 0; i < 14; i++) {
      const x = -side * (i + 0.5) * 0.545;
      local.box(
        'cloth',
        x,
        3.62,
        0.075 * (i % 2),
        0.556,
        5.92 - (i % 3) * 0.04,
        0.16,
        i % 2 ? '#954f59' : '#ad6368',
      );
      local.box('cloth', x, 0.7, 0.095 + 0.075 * (i % 2), 0.55, 0.085, 0.17, '#daba82');
    }
    local.finish();
    scene.add(group);
    curtains.push(group);
  }
  sector();
  // Floor inlay, ornamental planting and balcony: the court is open sky, not a roof texture.
  slab('piazza', COURT.x0, COURT.x1, COURT.z0, COURT.z1, g - 0.08, g + 0.003, '#f4ead7');
  for (const offset of [0.49, 0.7]) {
    const z0 = COURT.z0 + offset,
      z1 = COURT.z1 - offset,
      x0 = COURT.x0 + offset,
      x1 = COURT.x1 - offset,
      col = offset > 0.5 ? '#c4946e' : '#7e9b90';
    for (const x of [x0, x1]) bx('ink', x, g + 0.014, (z0 + z1) / 2, 0.087, 0.014, z1 - z0, col);
    for (const z of [z0, z1]) bx('ink', 0, g + 0.015, z, x1 - x0, 0.014, 0.085, col);
  }
  const tile = new T.Mesh(new T.PlaneGeometry(11.9, 11.9), mosaic());
  tile.rotation.x = -Math.PI / 2;
  tile.rotation.z = Math.PI / 4;
  tile.position.set(-0.5, g + 0.029, -24);
  tile.receiveShadow = true;
  scene.add(tile);
  for (const x of [-10.9, -7.4, 7.4, 10.9]) {
    const z = -34.66;
    bx('baseStone', x, g + 0.25, z, 2.68, 0.5, 0.74, '#bfa997');
    bx('wood', x, g + 0.56, z, 2.81, 0.12, 0.82, '#cba586');
    bx('ink', x, g + 0.79, z + 0.33, 2.64, 0.3, 0.13, '#a87a5e');
  }
  const rand = seed(117);
  for (const [x, z] of [
    [-13, -18.9],
    [12, -28.8],
  ]) {
    bx('baseStone', x, g + 0.21, z, 3.1, 0.42, 2.8);
    bx('gravel', x, g + 0.43, z, 2.91, 0.075, 2.6, '#acb399');
    for (let i = 0; i < 21; i++) {
      const xx = x + (rand() - 0.5) * 2.58,
        zz = z + (rand() - 0.5) * 2.24,
        h = 0.16 + rand() * 0.28;
      bx('ink', xx, g + 0.49 + h / 2, zz, 0.14, h, 0.16, '#729579');
      if (i % 3 === 0) bx('ink', xx, g + 0.51 + h, zz, 0.23, 0.07, 0.22, '#eec77d');
    }
  }
  slab('limestone', D.x0, D.x1, D.z0, -7.8, H - 0.25, H);
  for (const x of [D.x0, D.x1]) {
    bx('limestone', x, 1.84, D.z0 + 0.16, 0.39, 4.29, 0.39);
    const mid = (D.z0 + D.z1) / 2;
    for (const yy of [H + 0.51, H + 1.07]) bx('ink', x, yy, mid, 0.12, 0.095, D.z1 - D.z0, teal);
    for (let i = 0; i < 4; i++)
      bx('ink', x, H + 0.53, D.z0 + 0.12 + i * 1.07, 0.085, 1.06, 0.085, teal);
  }
  for (const y of [H + 0.51, H + 1.07]) bx('ink', 0, y, D.z0, D.x1 - D.x0, 0.1, 0.13, teal);
  for (let i = 0; i <= 10; i++)
    bx('ink', D.x0 + i * 0.91, H + 0.53, D.z0, 0.075, 1.06, 0.095, teal);
  bx('ink', 0, H - 0.44, D.z0, 5.62, 0.62, 0.14, teal);
  sign.plate(
    'CORTE DELLE MUSE',
    0,
    H - 0.44,
    D.z0 - 0.084,
    5.48,
    0.53,
    Math.PI,
    '#39676b',
    '#fae5bc',
  );
  sign.plate('LOGGIA + TEATRO', 0, H - 0.44, D.z0 + 0.084, 5.48, 0.53, 0, '#39676b', '#fae5bc');
  // Actual ramp plane at the door; its visible slope matches annexHeight.
  const x0 = GP.x - 1.24,
    x1 = GP.x + 1.24,
    zA = -8.45,
    zB = -11.3;
  slab('limestone', x0, x1, zA, -7.9, -0.1, 0);
  const geom = new T.BufferGeometry();
  geom.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      [x0, 0, zA, x1, 0, zA, x1, g + 0.003, zB, x0, 0, zA, x1, g + 0.003, zB, x0, g + 0.003, zB],
      3,
    ),
  );
  geom.computeVertexNormals();
  const ramp = new T.Mesh(
    geom,
    new T.MeshLambertMaterial({ color: '#d9cfbc', side: T.DoubleSide }),
  );
  ramp.receiveShadow = true;
  scene.add(ramp);
  for (const s of stations) {
    const x = s.x,
      z = s.z,
      y = s.y;
    bx('ink', x, y + 0.11, z, 1.06, 0.22, 0.63, teal);
    bx('limestone', x, y + 0.61, z, 0.66, 0.84, 0.43);
    bx('wood', x, y + 1.08, z, 1.03, 0.13, 0.62);
    bx('ink', x, y + 1.39, z, 0.94, 0.52, 0.1, ink);
    const word = { lettura: 'LEGGI', ritmo: 'SUONA', palco: 'SIPARIO' }[s.region];
    for (const side of [-1, 1])
      sign.plate(
        word,
        x,
        y + 1.4,
        z + side * 0.058,
        0.9,
        0.35,
        side === 1 ? 0 : Math.PI,
        teal,
        '#fff0be',
      );
    hit(s.id, x, y + 1.03, z, 1.06, 1.65, 0.63);
  }
  b.finish();
  let amount = 1,
    target = 1;
  const apply = () => {
    for (const curtain of curtains) {
      curtain.scale.x = 1 - 0.83 * amount;
      curtain.updateMatrix();
    }
  };
  apply();
  return {
    get amount() {
      return amount;
    },
    get target() {
      return target;
    },
    toggle() {
      target = target ? 0 : 1;
    },
    step(dt) {
      if (amount === target) return;
      amount += Math.sign(target - amount) * Math.min(Math.abs(target - amount), dt * 0.7);
      apply();
    },
  };
}
