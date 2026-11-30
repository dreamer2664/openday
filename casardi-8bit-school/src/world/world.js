import * as T from 'three';
import { Batch, materials } from './materials.js';
import { landscape, signPainter, sky } from './decor.js';
import { shell } from './building.js';
import { collection } from './exhibition.js';
import { furniture } from './furnish.js';
import { H, EYE, rooms, ST, where } from './layout.js';
import { doorSegment, leaves } from '../game/physics.js';
import { softwareDevice, bakeExhibit } from './fast.js';
import { annex } from './annex.js';
import archiveURL from '../assets/archivio.jpg';
export function makeRenderer(canvas) {
  const opts = { antialias: false, alpha: false, powerPreference: 'high-performance' };
  const context = canvas.getContext('webgl2', opts);
  if (!context) throw Error('WebGL 2 non disponibile');
  const renderer = new T.WebGLRenderer({ canvas, context, ...opts });
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.BasicShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  return renderer;
}
export function makeWorld(canvas, sim, renderer = makeRenderer(canvas)) {
  const soft = softwareDevice(renderer),
    low = soft || devicePixelRatio > 2 || navigator.hardwareConcurrency <= 4;
  renderer.shadowMap.enabled = !low;
  const scene = new T.Scene();
  scene.background = new T.Color('#a3cdd1');
  scene.fog = new T.Fog('#b9c9bf', 34, 81);
  const cam = new T.PerspectiveCamera(66, 1, 0.055, 155);
  cam.rotation.order = 'YXZ';
  const hemi = new T.HemisphereLight(0xdceaff, 0xe6ccbe, 2.25);
  scene.add(hemi);
  const sun = new T.DirectionalLight(0xffbf83, 2.25);
  sun.position.set(-34, 22, 27);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -25,
    right: 25,
    top: 24,
    bottom: -24,
    near: 1,
    far: 110,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(1536, 1536);
  sun.shadow.normalBias = 0.029;
  sun.shadow.bias = -0.00015;
  scene.add(sun);
  let assetVersion = 0,
    fast = null;
  const mats = materials(() => {
      assetVersion++;
      fast?.refresh();
    }),
    batch = new Batch(scene, mats),
    sign = signPainter(scene);
  sky(scene);
  landscape(scene, batch, sim);
  const targets = [],
    hitmat = new T.MeshBasicMaterial({ visible: false });
  function hit(id, x, y, z, w, h, d, parent = scene) {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), hitmat);
    m.position.set(x, y, z);
    m.userData.id = id;
    parent.add(m);
    targets.push(m);
    return m;
  }
  shell(scene, batch, sim, sign);
  furniture(batch, sim, sign, hit);
  collection(scene, batch, sim, sign);
  batch.finish();
  const photo = new T.TextureLoader().load(archiveURL, () => {
    assetVersion++;
  });
  photo.colorSpace = T.SRGBColorSpace;
  photo.magFilter = T.NearestFilter;
  sign.panel(
    new T.MeshLambertMaterial({ map: photo }),
    4.684,
    H + 2.07,
    2.12,
    3.14,
    2.18,
    Math.PI / 2,
  );
  sign.plate('ARCHIVIO / 1936', 4.684, H + 0.79, 2.12, 2.42, 0.3, Math.PI / 2);
  const models = new Map();
  for (const door of sim.doorStates) {
    models.set(door.id, []);
    for (const d of leaves(door)) {
      const [x, z] = doorSegment(d, 0),
        g = new T.Group();
      g.position.set(x, d.floor * H, z);
      scene.add(g);
      const b = new Batch(g, mats),
        w = d.w,
        h = d.h,
        t = d.id === 'd-fronte',
        col = t ? '#385e58' : d.double ? '#235f66' : rooms.find((r) => r.id === d.room).accent;
      if (t) {
        b.box('gateWood', w / 2, h / 2, 0, w - 0.032, h, 0.112, '#b6aba5');
        for (const side of [-1, 1]) {
          const z = side * 0.064;
          for (const xx of [0.255, 0.745])
            for (const [yc, hc] of [
              [0.29, 0.44],
              [0.75, 0.35],
            ]) {
              b.box('gateWood', w * xx, h * yc, z, w * 0.408, h * hc, 0.034, '#ede1d4');
              b.box(
                'gateWood',
                w * xx,
                h * yc,
                z + side * 0.019,
                w * 0.347,
                h * hc - 0.13,
                0.016,
                '#cfbda7',
              );
            }
          b.box('ink', w * 0.5, h * 0.5, z + side * 0.023, 0.043, h * 0.92, 0.03, '#423d3b');
          b.box('brass', w * 0.83, 1.01, z + side * 0.061, 0.175, 0.057, 0.073);
        }
        for (const side of [-1, 1])
          for (const xx of [0.43, 0.57]) {
            b.box('brass', w * xx, 1.2, side * 0.145, 0.048, 0.42, 0.06);
            for (const y of [1.02, 1.38])
              b.box('brass', w * xx, y, side * 0.11, 0.075, 0.067, 0.095);
          }
      } else if (d.double) {
        b.box('ink', w / 2, h / 2, 0, w - 0.025, h, 0.105, col);
        for (const side of [-1, 1]) {
          b.box('ink', w / 2, 1.8, 0.06 * side, w * 0.7, 0.59, 0.03, '#183946');
          b.box('ink', w / 2, 1.8, 0.08 * side, w * 0.61, 0.49, 0.026, '#99c9ca');
          b.box('ink', w * 0.71, 1.8, 0.1 * side, 0.035, 0.49, 0.018, '#d4e1c5');
          b.box('brass', w * 0.68, 1.12, 0.11 * side, w * 0.49, 0.075, 0.072);
          b.box('ink', w / 2, 0.31, 0.06 * side, w - 0.12, 0.34, 0.032, '#c18851');
        }
      } else {
        b.box('ink', w / 2, h / 2, 0, w - 0.035, h, 0.105, col);
        for (const s of [-1, 1]) {
          const z = s * 0.066;
          b.box('ink', w / 2, h * 0.73, z, w * 0.73, h * 0.3, 0.026, '#8cafac');
          for (let j = 1; j <= 2; j++)
            b.box(
              'ink',
              w * (0.13 + j * 0.24),
              h * 0.73,
              z + s * 0.026,
              0.048,
              h * 0.3,
              0.025,
              '#4b6965',
            );
          b.box('ink', w / 2, h * 0.41, z, w * 0.72, h * 0.21, 0.036, t ? '#527567' : '#b7a085');
          b.box('brass', w * 0.84, 0.99, z + s * 0.035, 0.22, 0.062, 0.056);
          b.box('ink', w / 2, 0.14, z, w * 0.81, 0.14, 0.024, '#c99e65');
        }
      }
      b.finish();
      g.traverse((m) => {
        m.castShadow = false;
      });
      hit(d.id, w / 2, h / 2, 0, w, h, 0.18, g);
      // No fixed pick volume across the opening: only a moving leaf is interactive.
      const ring = new T.LineSegments(
        new T.EdgesGeometry(new T.BoxGeometry(w - 0.025, h, 0.15)),
        new T.LineBasicMaterial({ color: 0xffd369 }),
      );
      ring.position.set(w / 2, h / 2, 0);
      ring.visible = false;
      g.add(ring);
      const badge =
        !t &&
        signPainter(g).plate(
          'VISITATA',
          w / 2,
          0.85,
          0.09,
          w * 0.72,
          0.18,
          0,
          '#285549',
          '#fff0cd',
        );
      if (badge) badge.visible = false;
      models.get(d.id).push({ g, ring, badge, leaf: d });
    }
  }
  hit('scala', 0, 1.1, ST.start - 0.28, ST.half * 1.9, 1.9, 0.62);
  const secretSign = sign.plate(
    'ATELIER|FUORI SERIE',
    2.5,
    1.43,
    -8.43,
    1.7,
    2.45,
    Math.PI,
    '#345d57',
    '#ffe5a0',
  );
  secretSign.visible = false;
  hit('segreto-ingresso', 2.5, 1.42, -8.54, 1.7, 2.5, 0.16);
  const ray = new T.Raycaster(),
    annexes = new Map();
  const room = () => {
    const id = sim.p.annex;
    if (!id) return null;
    if (!annexes.has(id)) annexes.set(id, annex(id, mats));
    return annexes.get(id);
  };
  if (soft) fast = bakeExhibit(scene, sun, hemi, new Set([secretSign, ...targets]));
  let scale = 540;
  function resize(w = canvas.clientWidth || 900, h = canvas.clientHeight || 560, newScale = scale) {
    scale = newScale;
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    const factor = soft
      ? 1 / Math.max(1, Math.ceil(w / scale), Math.ceil(h / (scale * 0.74)))
      : Math.min(1, scale / Math.max(1, w), Math.round(scale * 0.74) / Math.max(1, h));
    renderer.setSize(
      Math.max(1, Math.round(w * factor)),
      Math.max(1, Math.round(h * factor)),
      false,
    );
  }
  // Meshes are static except door pivots. Bake local matrices once, leave the camera dynamic.
  scene.traverse((o) => {
    o.updateMatrix();
    o.matrixAutoUpdate = false;
  });
  // The main exhibit never moves. Recompute world matrices only for the
  // descendants of a hinge when its angle changes, not the whole museum twice.
  scene.updateMatrixWorld(true);
  scene.matrixWorldAutoUpdate = false;
  let marked = null;
  function highlight(id = null) {
    if (id === marked) return;
    if (models.has(marked)) models.get(marked).forEach((m) => (m.ring.visible = false));
    marked = id;
    if (models.has(id)) models.get(id).forEach((m) => (m.ring.visible = true));
  }
  function sync() {
    for (const d of sim.doorStates) {
      for (const { g, leaf } of models.get(d.id)) {
        const a = leaf.base + (leaf.swing * d.amount * Math.PI) / 2;
        if (g.rotation.y !== a) {
          g.rotation.y = a;
          g.updateMatrix();
          g.updateMatrixWorld(true);
        }
      }
    }
  }
  function playerCamera() {
    const p = sim.p;
    cam.position.set(p.x, p.y + EYE, p.z);
    cam.rotation.set(p.pitch, p.yaw, 0, 'YXZ');
    cam.updateMatrixWorld();
  }
  const ndc = new T.Vector2(),
    hits = [];
  function pick(px = 0, py = 0) {
    ray.setFromCamera(ndc.set(px, py), cam);
    ray.far = 3.35;
    const other = room();
    hits.length = 0;
    for (const h of ray.intersectObjects(other?.targets || targets, false, hits)) {
      const id = h.object.userData.id;
      if (id === 'segreto-ingresso' && !secretSign.visible) continue;
      if (other || sim.sight(sim.p.x, sim.p.z, h.point.x, h.point.z, sim.p.y, id)) return id;
    }
    return null;
  }
  function render() {
    const landscape = room()?.scene || scene;
    if (landscape === scene && fast)
      fast.clip.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    renderer.render(landscape, cam);
  }
  function aim(pos, to) {
    cam.position.set(...pos);
    cam.lookAt(...to);
    cam.updateMatrixWorld();
    render();
  }
  function pose() {
    return {
      position: cam.position.toArray(),
      rotation: cam.rotation.toArray().slice(0, 3),
      room: where(sim.p).name,
      scale,
      triangles: renderer.info.render.triangles,
      drawCalls: renderer.info.render.calls,
      frames: renderer.info.render.frame,
      width: canvas.width,
      height: canvas.height,
    };
  }
  resize();
  sync();
  playerCamera();
  render();
  return {
    visited(list) {
      for (const leaves of models.values())
        for (const { badge, leaf } of leaves) if (badge) badge.visible = list.includes(leaf.room);
    },
    renderer,
    soft,
    scene,
    cam,
    resize,
    sync,
    highlight,
    playerCamera,
    pick,
    render,
    aim,
    pose,
    canvas,
    unlock(on) {
      secretSign.visible = on;
    },
    get assetVersion() {
      return assetVersion;
    },
  };
}
