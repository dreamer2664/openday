// Free-standing exhibition pieces, NOT a reconstruction of school furnishings.
import * as T from 'three';
import { canvas, drawSprite } from './art.js';
import { texture } from './materials.js';
import { H, ST } from './layout.js';
export function collection(scene, b, sim, sign) {
  const bx = (...a) => b.box(...a);
  const ink = '#30364b';
  // Two ceramic silhouettes turned on a lathe. The stepped silhouette remains readable at low resolution.
  function amphora(x, y, z, s) {
    const outline = [
      [0.1, 0],
      [0.19, 0.045],
      [0.11, 0.14],
      [0.26, 0.28],
      [0.33, 0.46],
      [0.32, 0.61],
      [0.23, 0.7],
      [0.105, 0.78],
      [0.112, 0.9],
      [0.17, 0.92],
      [0.18, 0.965],
      [0.11, 0.965],
    ];
    const tex = texture(
      canvas(48, 32, (c) => {
        c.fillStyle = '#b96747';
        c.fillRect(0, 0, 48, 32);
        for (const j of [3, 5, 12, 22, 26]) {
          c.fillStyle = j === 12 ? '#e2b282' : '#493c47';
          c.fillRect(0, j, 48, 1);
        }
        for (let i = 0; i < 8; i++) {
          c.fillStyle = '#66423e';
          c.fillRect(i * 6, 15, 4, 1);
          c.fillRect(i * 6, 16, 1, 3);
          c.fillRect(i * 6, 19, 4, 1);
          c.fillRect(i * 6 + 3, 17, 1, 3);
        }
      }),
      true,
    );
    const pot = new T.Mesh(
      new T.LatheGeometry(
        outline.map(([a, v]) => new T.Vector2(a * s, v * s)),
        10,
      ),
      new T.MeshLambertMaterial({ map: tex, flatShading: true }),
    );
    pot.position.set(x, y, z);
    pot.castShadow = pot.receiveShadow = true;
    scene.add(pot);
    for (const side of [-1, 1]) {
      const curve = new T.CatmullRomCurve3(
        [
          [0.13, 0.86],
          [0.34, 0.85],
          [0.37, 0.7],
          [0.28, 0.57],
        ].map(([u, v]) => new T.Vector3(x + u * s * side, y + v * s, z)),
      );
      const handle = new T.Mesh(
        new T.TubeGeometry(curve, 5, 0.032 * s, 4, false),
        new T.MeshLambertMaterial({ color: '#a66049' }),
      );
      scene.add(handle);
    }
  }
  amphora(-11.05, 1.53, 6.06, 1.03);
  amphora(-6.7, 1.53, 6.06, 0.77);
  // Hinged polygonal grand-piano lid, rising over the curved tail; score and brass prop.
  const sh = new T.Shape();
  sh.moveTo(0, 0);
  sh.lineTo(2.53, 0);
  sh.lineTo(2.53, 0.73);
  sh.quadraticCurveTo(2.33, 1.48, 1.72, 1.55);
  sh.quadraticCurveTo(1.4, 1.62, 1.24, 2.34);
  sh.quadraticCurveTo(0.8, 2.75, 0.12, 2.45);
  sh.lineTo(0, 2.29);
  sh.closePath();
  const geom = new T.ExtrudeGeometry(sh, { depth: 0.075, curveSegments: 5, bevelEnabled: false });
  geom.rotateX(-Math.PI / 2);
  const lid = new T.Mesh(geom, new T.MeshLambertMaterial({ color: '#414055' }));
  lid.rotation.z = 0.29;
  lid.position.set(-10.69, H + 1.18, -4.24);
  lid.castShadow = true;
  scene.add(lid);
  bx('brass', -8.55, H + 1.48, -5, 0.055, 0.69, 0.055);
  bx('ink', -9.35, H + 1.27, -4.19, 0.77, 0.39, 0.09, ink);
  for (const dx of [-0.17, 0.17]) {
    bx('ink', -9.35 + dx, H + 1.3, -4.135, 0.31, 0.3, 0.025, '#ffedc2');
    for (let j = 0; j < 4; j++)
      bx('ink', -9.35 + dx, H + 1.23 + j * 0.046, -4.118, 0.22, 0.012, 0.009, ink);
  }
  bx('brass', -9.5, H + 0.14, -4.1, 0.43, 0.09, 0.25);
  for (const v of [-0.09, 0.07]) bx('brass', -9.5 + v, H + 0.32, -4.22, 0.04, 0.44, 0.045);
  const mural = (type) =>
    texture(
      canvas(144, 68, (c) => {
        const bg = type === 'voices' ? '#4b837e' : '#625a80';
        c.fillStyle = bg;
        c.fillRect(0, 0, 144, 68);
        c.fillStyle = '#c7b9a0';
        c.fillRect(3, 3, 138, 1);
        c.fillRect(3, 64, 138, 1);
        if (type === 'voices') {
          for (const [x, y, i] of [
            [18, 19, 0],
            [59, 39, 1],
            [106, 16, 2],
          ]) {
            c.fillStyle = ['#f3d199', '#e3aa89', '#b7cfac'][i];
            c.fillRect(x, y, 17, 15);
            c.fillRect(x + 3, y - 3, 10, 4);
            c.fillRect(x + 5, y + 15, 4, 3);
            c.fillStyle = '#355f66';
            c.fillRect(x + 3, y + 5, 10, 2);
            c.fillRect(x + 3, y + 9, 8, 1);
          }
          c.fillStyle = '#efe2bf';
          for (let i = 0; i < 8; i++) {
            c.fillRect(37 + i * 3, 27 + i, 2, 1);
            c.fillRect(79 + i * 3, 38 - i, 2, 1);
          }
        } else {
          for (let j = 0; j < 5; j++) {
            c.fillStyle = '#c2b4c7';
            c.fillRect(10, 21 + 5 * j, 123, 1);
          }
          for (let i = 0; i < 6; i++) {
            const x = 16 + i * 20,
              y = 32 + (i % 3) * 4;
            c.fillStyle = '#ffdf99';
            c.fillRect(x, y, 6, 3);
            c.fillRect(x + 5, y - 13, 2, 15);
            c.fillRect(x + 7, y - 13, 3, 1);
          }
        }
      }),
    );
  for (const [key, x, y, z, ang] of [
    ['voices', 4.679, 2.03, -3.65, Math.PI / 2],
    ['note', -4.679, H + 2.2, 2.25, -Math.PI / 2],
  ])
    sign.panel(new T.MeshBasicMaterial({ map: mural(key) }), x, y, z, 3.6, 1.7, ang);
  // Painted civic pennants on the PUBLIC historical quotation, all ornament is invented.
  for (const [x, colors] of [
    [-2.05, ['#33745e', '#f2e6c7', '#c76552']],
    [2.05, ['#383f74', '#626799', '#383f74']],
  ]) {
    bx('brass', x, 4.28, 8.98, 0.06, 1.19, 0.06);
    for (let i = 0; i < 3; i++)
      bx(
        'ink',
        x + 0.13 + i * 0.225,
        4.46 - i * 0.055,
        8.98 + i * 0.05,
        0.23,
        0.55,
        0.037,
        colors[i],
      );
  }
  for (const side of [-1, 1]) {
    for (const z of [-5.9, -1.4]) {
      const x = side * (4.5 - 0.213);
      sign.poster(
        side < 0 ? 'book' : 'voices',
        side < 0 ? 'LESSICO' : 'VOCI',
        'COLLEZIONE / 00',
        side < 0 ? '#c98972' : '#8cad9d',
        x,
        1.84,
        z,
        1.12,
        1.44,
        side < 0 ? Math.PI / 2 : -Math.PI / 2,
      );
    }
  }
  // Print garden cartels: freestanding supports with corresponding solid bases.
  for (const [x, z, k, title, col] of [
    [-3.7, -12.4, 'frame', 'STAMPA', '#b5a3b7'],
    [4.4, -12.4, 'book', 'CARTA', '#8fae97'],
  ]) {
    bx('wood', x, 0.8, z, 0.14, 1.6, 0.14);
    bx('stone', x, 0.09, z, 0.68, 0.18, 0.5);
    bx('ink', x, 1.65, z, 0.96, 1.2, 0.13, ink);
    sign.poster(k, title, 'GIARDINO / ARTE', col, x, 1.65, z - 0.071, 0.91, 1.15, Math.PI);
    sign.plate('EX LIBRIS', x, 1.65, z + 0.071, 0.88, 0.4);
    sim.box(x, z, 0.96, 0.5, 0, 2.26, 'cartello');
  }
  const rampMat = new T.MeshLambertMaterial({ color: '#68675e' });
  for (const s of [-1, 1]) {
    const a = new T.Vector3(s * (ST.half + 0.016), 0.1, ST.start),
      q = new T.Vector3(s * (ST.half + 0.016), H + 0.1, ST.end),
      m = new T.Mesh(new T.BoxGeometry(0.19, q.distanceTo(a) + 0.1, 0.15), rampMat);
    m.position.copy(a).lerp(q, 0.5);
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), q.sub(a).normalize());
    scene.add(m);
  }
}
