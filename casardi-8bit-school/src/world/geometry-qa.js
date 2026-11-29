// Only loaded by the dev QA harness. Check actual rendered meshes at known opaque bands.
import * as T from 'three';
import { outerWalls } from './envelope.js';
import { H } from './layout.js';
export function inspectSkin(scene) {
  scene.updateMatrixWorld(true);
  const meshes = [],
    geoms = new Set();
  let nonFinite = 0,
    vertices = 0;
  scene.traverse((o) => {
    if (!o.isMesh || !o.material?.visible || o.material.transparent || !o.visible) return;
    meshes.push(o);
    const g = o.geometry;
    if (geoms.has(g)) return;
    geoms.add(g);
    for (const a of ['position', 'normal']) {
      const attr = g.getAttribute(a);
      if (!attr) continue;
      for (const v of attr.array) if (!Number.isFinite(v)) nonFinite++;
      if (a === 'position') vertices += attr.count;
    }
  });
  const misses = [];
  let n = 0;
  const ray = new T.Raycaster();
  for (const w of outerWalls())
    for (const t of [0.12, 0.32, 0.67, 0.89])
      for (const y of [0.52, H + 0.25]) {
        const m = w.lo + (w.hi - w.lo) * t;
        if (w.face === 'center' && Math.abs(m) < 1.32 && y < 3) continue;
        const q = w.plane + w.normal * 1.27;
        if (w.axis === 'x') ray.set(new T.Vector3(m, y, q), new T.Vector3(0, 0, -w.normal));
        else ray.set(new T.Vector3(q, y, m), new T.Vector3(-w.normal, 0, 0));
        ray.far = 1.85;
        n++;
        if (!ray.intersectObjects(meshes, false).length) misses.push({ face: w.face, t, y });
      }
  return { samples: n, misses, nonFinite, vertices, uniqueOpaqueGeometries: geoms.size };
}
