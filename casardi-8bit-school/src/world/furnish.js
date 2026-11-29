import { rooms, H, ST, exhibits, B } from './layout.js';
import { seed } from './art.js';
export function furniture(b, sim, sign, hit) {
  const r = seed(174),
    ink = '#374951',
    paper = '#f7e6bd',
    wood = '#a47758';
  const box = (...args) => b.box(...args);
  function desk(x, z, y, w, d, tint = wood) {
    box('ink', x, y + 0.76, z, w, 0.13, d, tint);
    for (const s of [-1, 1])
      for (const t of [-1, 1])
        box('ink', x + s * (w / 2 - 0.1), y + 0.37, z + t * (d / 2 - 0.1), 0.09, 0.73, 0.09, ink);
    sim.box(x, z, w, d, y, y + 0.83, 'tavolo');
  }
  function chair(x, z, y, c) {
    box('ink', x, y + 0.43, z, 0.56, 0.09, 0.55, c);
    box('ink', x, y + 0.72, z - 0.24, 0.52, 0.45, 0.075, c);
    for (const s of [-1, 1])
      for (const t of [-1, 1])
        box('ink', x + s * 0.2, y + 0.22, z + t * 0.2, 0.06, 0.43, 0.06, ink);
    sim.box(x, z, 0.55, 0.55, y, y + 0.96, 'sedia');
  }
  function shelf(x, z, y, w, rot = 0) {
    const cs = Math.cos(rot),
      sn = Math.sin(rot);
    const f = (mat, dx, dy, dz, wi, h, d, cl) =>
      box(mat, x + dx * cs + dz * sn, y + dy, z - dx * sn + dz * cs, wi, h, d, cl, rot);
    f('wood', 0, 1.02, 0, w, 2.04, 0.42);
    for (let j = 0; j < 4; j++) {
      const base = 0.1 + j * 0.48;
      f('ink', 0, base + 0.2, 0.221, w - 0.12, 0.4, 0.045, '#514049');
      let v = -w / 2 + 0.13;
      for (let i = 0; v < w / 2 - 0.18; i++) {
        const d = 0.1 + r() * 0.095,
          h = 0.22 + r() * 0.15;
        f(
          'ink',
          v + d / 2,
          base + h / 2,
          0.26,
          d,
          h,
          0.16,
          ['#bb775c', '#d7b77e', '#6c9d91', '#72718c', '#a36658'][i % 5],
        );
        v += d + 0.039;
      }
      f('trim', 0, base - 0.018, 0.23, w, 0.065, 0.19);
    }
    sim.box(x, z, rot ? 0.8 : w, rot ? w : 0.8, y, y + 2.04, 'libreria');
  }
  // Classico: small seminar tables, a peristyle motif, bookcases and a slate.
  shelf(-4.99, -4.82, 0, 4.55, -Math.PI / 2);
  for (const x of [-10.65, -7.5]) {
    desk(x, -3.6, 0, 1.52, 0.9);
    chair(x, -4.42, 0, '#805b4c');
    box('ink', x + 0.18, 0.85, -3.6, 0.36, 0.045, 0.29, paper);
  }
  for (const x of [-11.05, -6.7]) {
    box('trim', x, 0.16, 6.06, 0.71, 0.32, 0.71);
    box('stone', x, 0.83, 6.06, 0.4, 1.1, 0.4);
    box('trim', x, 1.44, 6.06, 0.68, 0.18, 0.68);
    sim.box(x, 6.06, 0.7, 0.7, 0, 1.6, 'colonna');
  }
  sign.plate(
    'ALFA / BETA|PAROLE IN VIAGGIO',
    -4.682,
    2.09,
    0.23,
    3.4,
    1.15,
    -Math.PI / 2,
    '#375f59',
    '#fff0bd',
  );
  // Scienze umane: conversation table, colour-coded chairs and dialogue mural.
  desk(9.0, -4.35, 0, 3.3, 1.3, '#c7976b');
  for (const x of [7.8, 9.0, 10.2])
    for (const z of [-5.29, -3.42]) chair(x, z, 0, z < -4 ? '#477e77' : '#a26350');
  for (const x of [8.15, 9.8]) box('ink', x, 0.85, -4.33, 0.34, 0.027, 0.28, paper);
  sign.poster(
    'voices',
    'DIALOGO',
    'ASCOLTO / 02',
    '#86b7a1',
    4.683,
    2.04,
    6.07,
    1.45,
    1.93,
    Math.PI / 2,
  );
  // Music: baby grand silhouette, individual ivory/ebony keys and independent music stands.
  box('ink', -9.45, H + 0.99, -4.8, 2.6, 0.31, 1.75, '#343749');
  box('ink', -9.83, H + 1.01, -5.75, 1.85, 0.3, 0.92, '#343749');
  box('ink', -10.04, H + 1.02, -6.32, 1.22, 0.3, 0.53, '#343749');
  for (const [x, z] of [
    [-10.48, -4.34],
    [-8.44, -4.34],
    [-9.96, -6.2],
  ])
    box('wood', x, H + 0.46, z, 0.16, 0.92, 0.16);
  for (let i = 0; i < 21; i++) {
    let x = -10.62 + i * 0.115;
    box('ink', x, H + 1.03, -3.82, 0.108, 0.08, 0.37, '#fff1ce');
    if (![2, 6].includes(i % 7))
      box('ink', x + 0.057, H + 1.09, -3.91, 0.066, 0.08, 0.2, '#29283a');
  }
  sim.box(-9.45, -5.09, 2.65, 3.05, H, H + 1.23, 'piano');
  desk(-9.43, -2.83, H, 1.12, 0.58, '#805e65');
  for (const x of [-11.5, -9.6, -7.7]) {
    box('ink', x, H + 0.13, 4.5, 0.53, 0.08, 0.54, ink);
    box('ink', x, H + 0.68, 4.5, 0.078, 1.16, 0.078, ink);
    box('ink', x, H + 1.32, 4.5, 0.78, 0.61, 0.09, '#766c70');
    box('ink', x, H + 1.34, 4.557, 0.57, 0.43, 0.031, paper);
    for (let j = 0; j < 4; j++) box('ink', x, H + 1.22 + j * 0.068, 4.579, 0.44, 0.017, 0.009, ink);
    sim.box(x, 4.5, 0.72, 0.53, H, H + 1.65, 'leggio');
  }
  for (const z of [-3.78, 0.04, 3.86]) {
    box('ink', B.left + 0.3, H + 2.42, z, 0.16, 1.41, 0.84, '#ac949e');
    for (let j = 0; j < 4; j++)
      box('ink', B.left + 0.393, H + 2.42, z - 0.32 + j * 0.21, 0.042, 1.25, 0.055, '#877c90');
  }
  // Archive: print racks, a long reading bench, a framed original historical photograph.
  shelf(5.0, 5.66, H, 2.8, Math.PI / 2);
  for (const x of [7, 11]) desk(x, 4.95, H, 1.85, 0.84, '#b68e65');
  for (const x of [7, 11]) {
    box('ink', x, H + 0.846, 4.95, 0.61, 0.023, 0.45, paper);
    box('ink', x, H + 0.861, 4.95, 0.45, 0.018, 0.29, '#9f9888');
  }
  for (const rm of rooms) {
    const y = rm.floor * H,
      face = rm.side < 0 ? Math.PI / 2 : -Math.PI / 2,
      x = rm.side * 4.5 - rm.side * 0.212,
      z = rm.doorZ;
    sign.plate(
      `${String(rm.number).padStart(2, '0')}  ${rm.short.toUpperCase()}`,
      x,
      y + 2.89,
      z,
      2.65,
      0.42,
      face,
      rm.accent,
      paper,
    );
    sign.poster(
      rm.symbol,
      rm.short.toUpperCase(),
      'OFFICINA / 0' + rm.number,
      rm.accent,
      rm.side * 4.5 - rm.side * 0.211,
      y + 1.72,
      z + 2.05,
      0.94,
      1.23,
      face,
    );
    const e = exhibits.find((e) => e.id === rm.id);
    box('ink', e.x, y + 0.12, e.z, 1.12, 0.24, 0.89, ink);
    box('plaster', e.x, y + 0.64, e.z, 0.9, 0.84, 0.7);
    box('brass', e.x, y + 1.13, e.z, 1.13, 0.14, 0.89);
    // The freestanding double-sided exhibit card can be read from both approaches.
    box('ink', e.x, y + 1.63, e.z, 0.88, 0.99, 0.1, ink);
    for (const [dz, ang] of [
      [0.056, 0],
      [-0.056, Math.PI],
    ])
      sign.poster(
        rm.symbol,
        rm.short.toUpperCase(),
        (rm.id === 'archivio' ? 'TAVOLA' : 'TIMBRO') + ' / 0' + rm.number,
        rm.accent,
        e.x,
        y + 1.63,
        e.z + dz,
        0.83,
        0.93,
        ang,
      );
    sim.box(e.x, e.z, 1.13, 0.89, y, y + 2.15, e.id);
    hit(e.id, e.x, y + 1.37, e.z, 1.13, 1.63, 0.91);
  }
  // Atrium print runner and gallery plaques.
  box('ink', 0, 0.016, 5.68, 2.7, 0.027, 2.48, '#547f78');
  for (const s of [-1, 1]) box('ink', s * 1.22, 0.034, 5.68, 0.07, 0.014, 2.32, '#e8cc8d');
  sign.plate(
    'LIVELLO 01|MUSICA + ARCHIVIO',
    0,
    H + 0.64,
    ST.start + 0.125,
    2.37,
    0.42,
    0,
    '#405861',
    '#ffe6ab',
  );
}
