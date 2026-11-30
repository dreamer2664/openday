import * as T from 'three';
import { Batch, texture } from './materials.js';
import { signPainter } from './decor.js';
import { canvas, drawSprite } from './art.js';
// Fold-out exhibition rooms: a separate scene and local coordinates keep the
// approved facade/ramps untouched. Both exits are physical, pickable objects.
export function annex(id, mats) {
  const gym = id === 'palestra',
    scene = new T.Scene(),
    b = new Batch(scene, mats),
    sign = signPainter(scene),
    targets = [];
  scene.background = new T.Color('#c4b69a');
  scene.add(new T.HemisphereLight(0xffedcc, 0xacb7bd, 2.35));
  const sun = new T.DirectionalLight(0xffdfb5, 1.45);
  sun.position.set(-4, 8, 5);
  scene.add(sun);
  const box = (x, y, z, w, h, d, t) => b.box('ink', x, y, z, w, h, d, t);
  const target = (id, x, y, z, w, h, d) => {
    const q = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ visible: false }));
    q.position.set(x, y, z);
    q.userData.id = id;
    scene.add(q);
    targets.push(q);
  };
  b.box(gym ? 'plank' : 'tile', 0, -0.12, 0, 16, 0.24, 12);
  for (const dir of [-1, 1]) {
    box(dir * 8, 2.9, 0, 0.22, 5.8, 12.2, '#dbd3b9');
    box(0, 2.9, dir * 6, 16, 5.8, 0.2, '#eee1c1');
    box(dir * 7.85, 1.12, 0, 0.12, 0.72, 12, gym ? '#356765' : '#bb6046');
    for (let x = -6; x <= 6; x += 3) {
      box(x, 4.3, dir * 5.86, 2.45, 1.42, 0.1, '#497784');
      box(x, 4.35, dir * 5.78, 0.08, 1.48, 0.1, '#fff0c6');
    }
  }
  box(0, 5.92, 0, 16, 0.17, 12, '#eddbbc');
  for (let z = -4; z <= 4; z += 2) {
    box(0, 5.61, z, 16, 0.34, 0.21, '#5e5e59');
    box(0, 5.34, z, 5.2, 0.08, 0.27, '#fff4b3');
  }
  if (gym) {
    for (const dir of [-1, 1]) {
      box(dir * 5.45, 0.019, 0, 0.06, 0.032, 10.3, '#fff4dc');
      box(0, 0.019, dir * 5.13, 10.9, 0.032, 0.06, '#fff4dc');
      for (let j = 0; j < 3; j++) {
        const x = dir * (6.05 + j * 0.67);
        box(x, 0.21 + j * 0.26, 0, 0.68, 0.42 + j * 0.52, 8.2, '#536763');
        box(x, 0.45 + j * 0.52, 0, 0.72, 0.1, 8.3, '#c49466');
      }
      const z = dir * 4.88;
      box(0, 2.95, z, 2.25, 1.3, 0.13, '#e6ddbd');
      box(0, 2.81, z - dir * 0.08, 1.0, 0.64, 0.05, '#7b3e2f');
      box(0, 2.84, z - dir * 0.12, 0.83, 0.47, 0.04, '#f0dfbd');
      box(0, 3, z + dir * 0.48, 0.15, 0.17, 1, '#405655');
      const hoop = new T.Mesh(
        new T.TorusGeometry(0.38, 0.052, 5, 16),
        new T.MeshLambertMaterial({ color: '#ce532c' }),
      );
      hoop.rotation.x = Math.PI / 2;
      hoop.position.set(0, 2.45, z - dir * 0.5);
      scene.add(hoop);
      for (let k = 0; k < 10; k++) {
        const a = (k * Math.PI) / 5;
        box(
          0.31 * Math.cos(a),
          2.28,
          z - dir * 0.5 + 0.31 * Math.sin(a),
          0.04,
          0.36,
          0.04,
          '#fff1cb',
        );
      }
      for (const side of [-1, 1]) box(side * 1.45, 0.022, dir * 3.69, 0.06, 0.035, 2.8, '#fff0d5');
      box(0, 0.022, dir * 2.31, 2.9, 0.035, 0.06, '#fff0d5');
    }
    box(0, 0.021, 0, 10.9, 0.035, 0.06, '#fff0d5');
    const ring = new T.Mesh(
      new T.RingGeometry(1.14, 1.2, 28),
      new T.MeshBasicMaterial({ color: '#fff1d8', side: T.DoubleSide }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.046;
    scene.add(ring);
    sign.plate('8-BIT HOOPS|PREMI E AL FERRO', 0, 1.42, -5.76, 3.5, 0.78);
    target('gioca-hoops', 0, 1.86, -4.62, 2.26, 2.32, 1.2);
  } else {
    const mural = canvas(216, 88, (c, w, h) => {
      c.fillStyle = '#283746';
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 29; i++) {
        c.fillStyle = i % 2 ? '#748e92' : '#efd59b';
        c.fillRect((i * 37) % w, (i * 23) % 54, 2, 2);
      }
      c.fillStyle = '#f2a258';
      c.fillRect(137, 17, 30, 22);
      for (let i = 0; i < 13; i++) {
        const ht = 8 + ((i * 7) % 22);
        c.fillStyle = i % 2 ? '#467568' : '#65937d';
        c.fillRect(i * 18, 62 - ht, 18, ht);
      }
      c.fillStyle = '#d17756';
      c.fillRect(0, 62, w, 26);
      for (const [i, key] of ['book', 'voices', 'note'].entries())
        drawSprite(c, key, 30 + i * 67, 43, 2);
    });
    sign.panel(new T.MeshBasicMaterial({ map: texture(mural) }), 0, 2.35, -5.8, 11.5, 4.1);
    sign.plate('IL QUARTO SEGNO|TIMBRO FUORI SERIE', 0, 0.75, -5.56, 3.5, 0.62);
    target('bonus', 0, 1.8, -5.65, 8, 3.2, 0.3);
  }
  box(3, 1.35, 5.76, 1.9, 2.7, 0.14, '#32645f');
  box(3, 1.08, 5.62, 1.6, 0.09, 0.1, '#deb970');
  sign.plate('USCITA|ATRIO', 3, 1.9, 5.65, 1.36, 0.57, Math.PI);
  target('uscita-annesso', 3, 1.38, 5.65, 2, 2.8, 0.22);
  b.finish();
  scene.updateMatrixWorld(true);
  return { scene, targets };
}
