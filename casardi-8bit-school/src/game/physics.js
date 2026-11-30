import {
  outerWalls,
  pierRing,
  FORM,
  frontAt,
  streetHeight,
  projection,
} from '../world/envelope.js';
import { B, H, EYE, R, ST, START, GYM, doors } from '../world/layout.js';
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export function doorSegment(d, amount = d.amount || 0) {
  const hx = d.x - (Math.cos(d.base) * d.w) / 2,
    hz = d.z + (Math.sin(d.base) * d.w) / 2,
    a = d.base + (d.swing * amount * Math.PI) / 2;
  return [hx, hz, hx + d.w * Math.cos(a), hz - d.w * Math.sin(a)];
}
export function leaves(d) {
  return d.double
    ? [
        { ...d, x: d.x - d.w / 4, w: d.w / 2 },
        { ...d, x: d.x + d.w / 4, w: d.w / 2, base: Math.PI, swing: -1 },
      ]
    : [d];
}
const touchesLeaf = (d, x, z, amount, r) =>
  leaves(d).some((l) => dist2(x, z, doorSegment(l, amount)) < r * r);
const dist2 = (x, z, [a, b, c, d]) => {
  const dx = c - a,
    dz = d - b,
    t = clamp(((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1), 0, 1);
  return (x - a - t * dx) ** 2 + (z - b - t * dz) ** 2;
};
export function stairHeight(z) {
  return H * clamp((ST.start - z) / (ST.start - ST.end), 0, 1);
}
export function createSimulation() {
  const walls = [],
    doorStates = doors.map((d) => ({ ...d, amount: 0, target: 0 })),
    p = { ...START };
  function box(x, z, w, d, y0 = 0, y1 = H * 2, id = 'struttura') {
    walls.push({ x, z, w, d, y0, y1, id });
  }
  const f = B.front,
    b = B.back,
    c = B.core;
  for (const l of [0, 1]) {
    const y = H * l;
    const line = (axis, coord, lo, hi, mid, width, id, normal = 0, reach = 0.19) => {
      coord += (normal * (reach - 0.19)) / 2;
      const thick = 0.19 + reach;
      for (const [a, b] of mid == null
        ? [[lo, hi]]
        : [
            [lo, mid - width / 2],
            [mid + width / 2, hi],
          ])
        if (b > a)
          axis === 'x'
            ? box((a + b) / 2, coord, b - a, thick, y, y + H, id)
            : box(coord, (a + b) / 2, thick, b - a, y, y + H, id);
    };
    for (const w of outerWalls())
      line(
        w.axis,
        w.plane,
        w.lo,
        w.hi,
        w.face === 'center' && !l ? 0 : null,
        doorStates[0].w,
        w.face === 'center' ? 'facciata' : w.face,
        w.normal,
        projection(w.face),
      );
    for (const side of [-1, 1]) {
      const d = doorStates.find((d) => d.floor === l && d.x === side * c);
      line('z', d.x, b, f, d.z, d.w, 'parete sala');
    }
  }
  for (const side of [-1, 1])
    box(
      side * (ST.half + 0.07),
      (ST.start + ST.end) / 2,
      0.12,
      ST.start - ST.end + 0.12,
      0,
      H + 0.9,
      'fianco scala',
    );
  for (const [a, b] of [
    [ST.half + 0.1, GYM.x - GYM.w / 2],
    [GYM.x + GYM.w / 2, B.core],
  ])
    box((a + b) / 2, GYM.z, b - a, 0.22, 0, H, 'stipite palestra');
  box(0, ST.start + 0.06, ST.half * 2 + 0.22, 0.1, H - 0.04, H + 0.94, 'parapetto alto');
  box(0, ST.end - 0.02, ST.half * 2, 0.1, 0, H - 0.3, 'sottoscala');
  for (const side of [-1, 1]) {
    const poly = pierRing(side, 0.04);
    const xs = poly.map((q) => q[0]),
      zs = poly.map((q) => q[1]);
    const xmin = Math.min(...xs),
      xmax = Math.max(...xs),
      zmin = Math.min(...zs),
      zmax = Math.max(...zs);
    walls.push({
      x: (xmin + xmax) / 2,
      z: (zmin + zmax) / 2,
      w: xmax - xmin,
      d: zmax - zmin,
      y0: 0,
      y1: FORM.finTop,
      id: 'lama',
      poly,
    });
  }
  function blocked(x, z, y, ignore = '', margin = R) {
    if (Math.abs(x) > 26 - margin || Math.abs(z) > 24 - margin) return true;
    for (const o of walls) {
      if (o.id === ignore || y + 0.08 >= o.y1 || y + EYE <= o.y0) continue;
      const dx = Math.max(Math.abs(x - o.x) - o.w / 2, 0),
        dz = Math.max(Math.abs(z - o.z) - o.d / 2, 0);
      if (dx * dx + dz * dz >= margin * margin) continue;
      if (!o.poly) return true;
      let inside = true;
      for (let i = 0; i < o.poly.length; i++) {
        const a = o.poly[i],
          b = o.poly[(i + 1) % o.poly.length];
        if ((b[0] - a[0]) * (z - a[1]) - (b[1] - a[1]) * (x - a[0]) < 0) inside = false;
        if (dist2(x, z, [...a, ...b]) < margin * margin) return true;
      }
      if (inside) return true;
    }
    for (const d of doorStates) {
      if (d.id === ignore || y + 0.08 >= d.floor * H + d.h || y + EYE <= d.floor * H) continue;
      // Bounding square contains the complete swept arc of every leaf,
      // including its hinge offset. Avoid allocating leaf copies across rooms.
      const reach = 1.5 * d.w + margin + 0.057;
      if (Math.abs(x - d.x) > reach || Math.abs(z - d.z) > reach) continue;
      if (touchesLeaf(d, x, z, d.amount, margin + 0.057)) return true;
    }
    return false;
  }
  function advance(x, z) {
    if (p.annex) {
      if (
        Math.abs(x) > 7.61 ||
        Math.abs(z) > 5.58 ||
        (p.annex === 'palestra' && Math.abs(x) > 5.46 && Math.abs(z) < 4.48)
      )
        return false;
      p.x = x;
      p.z = z;
      p.y = 0;
      return true;
    }
    const on = Math.abs(x) <= ST.half && z >= ST.end && z <= ST.start;
    const outside = x < B.left || x > B.right || z < B.back || z > frontAt(x);
    const ny = on ? stairHeight(z) : outside ? streetHeight(x, z) : p.y >= H - 0.28 ? H : 0;
    if (Math.abs(ny - p.y) > 0.34 || blocked(x, z, ny)) return false;
    p.x = x;
    p.z = z;
    p.y = ny;
    return true;
  }
  function move(dx, dz) {
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.11));
    for (let i = 0; i < n; i++) {
      if (dx) advance(p.x + dx / n, p.z);
      if (dz) advance(p.x, p.z + dz / n);
    }
  }
  function toggle(id) {
    const d = doorStates.find((v) => v.id === id);
    if (!d) return false;
    d.target = d.target ? 0 : 1;
    return true;
  }
  function tickDoors(dt) {
    for (const d of doorStates) {
      if (d.amount === d.target) continue;
      const delta = clamp(d.target - d.amount, -dt * 1.7, dt * 1.7);
      const next = d.amount + delta;
      if (
        p.y < d.floor * H + d.h &&
        p.y + EYE > d.floor * H &&
        touchesLeaf(d, p.x, p.z, next, R + 0.07)
      ) {
        if (d.target === 0) d.target = 1;
        /* Reverse a closing leaf; an opening leaf waits until the swing clears. */ continue;
      }
      d.amount = next;
    }
  }
  function sight(ax, az, bx, bz, y, id) {
    const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.11);
    for (let i = 1; i < n; i++) {
      const t = i / n;
      if (blocked(ax + (bx - ax) * t, az + (bz - az) * t, y, id, 0.045)) return false;
    }
    return true;
  }
  return { p, walls, doorStates, box, move, blocked, toggle, tickDoors, sight };
}
