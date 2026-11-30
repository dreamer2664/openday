import * as T from 'three';
import { canvas, seed } from './art.js';
export function texture(a, repeat = false) {
  const t = new T.CanvasTexture(a);
  t.colorSpace = T.SRGBColorSpace;
  t.magFilter = T.NearestFilter;
  t.minFilter = T.NearestFilter;
  t.generateMipmaps = false;
  if (repeat) t.wrapS = t.wrapT = T.RepeatWrapping;
  return t;
}
const pal = {
  facade: ['#ead2b8', '#e3cbb0', '#efdbc3'],
  limestone: ['#e6e1d4', '#d9d4c9', '#ede8df'],
  baseStone: ['#b3ac9d', '#a59c8b', '#bdb7a9'],
  roofMat: ['#aeb2ae', '#a7aaa6', '#b5b8b1'],
  piazza: ['#ded1bb', '#c5bba9', '#e3d7c0'],
  quiete: ['#d6d4bd', '#cdd0b7', '#dddbc5'],
  plaster: ['#f4dfbb', '#edd5b0', '#f9e4c2'],
  stone: ['#dfb58d', '#c99e7c', '#ebc5a3'],
  trim: ['#ffe6b5', '#ebce9e', '#fcdfad'],
  wood: ['#ad6149', '#94543f', '#cb8862'],
  plank: ['#b67e59', '#966349', '#d19a66'],
  tile: ['#e4cdac', '#c1ad96', '#eddbbe'],
  tealTile: ['#75a09a', '#628d89', '#86ada1'],
  lavTile: ['#a2a0a9', '#888899', '#b8b6bb'],
  gravel: ['#9db792', '#85a385', '#bad09a'],
  pave: ['#dda78f', '#c08e81', '#e5b59a'],
  road: ['#8d8791', '#7c7b87', '#9c98a0'],
  brass: ['#efbf71', '#d29a5e', '#ffdc8e'],
};
import limestoneURL from '../assets/hoops/pietra.png';
import facadeURL from '../assets/hoops/intonaco.png';
import baseURL from '../assets/hoops/basamento.png';
import piazzaURL from '../assets/hoops/lastricato.png';
export function materials(loaded = () => {}) {
  const m = {};
  for (const [k, [base, shadow, hi]] of Object.entries(pal)) {
    let n = Array.from(k).reduce((a, s) => a + s.charCodeAt(0), 0);
    const r = seed(n);
    const t = texture(
      canvas(32, 32, (c) => {
        c.fillStyle = base;
        c.fillRect(0, 0, 32, 32);
        for (let i = 0; i < (k === 'plaster' ? 5 : 12); i++) {
          c.fillStyle = i % 3 ? hi : shadow;
          c.fillRect((r() * 32) | 0, (r() * 32) | 0, 1 + ((r() * 2) | 0), 1);
        }
        if (['stone', 'pave', 'plank', 'wood', 'limestone', 'baseStone', 'piazza'].includes(k)) {
          c.fillStyle = shadow;
          for (let j = 0; j < 2; j++) {
            c.fillRect(0, j * 16, 32, 1);
            c.fillRect((j * 14 + 6) % 32, j * 16, 1, 16);
          }
        }
        if (k.toLowerCase().includes('tile')) {
          c.fillStyle = shadow;
          c.fillRect(0, 0, 32, 1);
          c.fillRect(0, 0, 1, 32);
          c.fillStyle = hi;
          c.fillRect(1, 1, 30, 1);
          c.fillRect(1, 1, 1, 30);
        }
      }),
      true,
    );
    m[k] = new T.MeshLambertMaterial({ map: t, vertexColors: true });
  }
  // Keep the procedural tile until its locally bundled CC0 derivative is ready.
  const loader = new T.TextureLoader();
  for (const [key, url] of Object.entries({
    limestone: limestoneURL,
    facade: facadeURL,
    baseStone: baseURL,
    piazza: piazzaURL,
  }))
    loader.load(
      url,
      (t) => {
        t.colorSpace = T.SRGBColorSpace;
        t.magFilter = T.NearestFilter;
        t.minFilter = T.LinearMipMapLinearFilter;
        t.wrapS = t.wrapT = T.RepeatWrapping;
        m[key].map.dispose();
        m[key].map = t;
        m[key].needsUpdate = true;
        loaded();
      },
      undefined,
      () => {},
    );
  m.ink = new T.MeshLambertMaterial({ color: 0xffffff, vertexColors: true });
  m.glint = new T.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
  });
  m.glass = new T.MeshLambertMaterial({
    color: 0xa4ceda,
    vertexColors: true,
    transparent: true,
    opacity: 0.61,
    depthWrite: false,
  });
  // Painted sky/foliage reflection read in pane-local UVs, not contemporary photographs.
  const glassMap = texture(
    canvas(48, 64, (c) => {
      const r = seed(1936);
      for (let y = 0; y < 64; y++) {
        const p = y / 63;
        c.fillStyle = `rgb(${Math.round(142 + 44 * p)},${Math.round(182 + 17 * p)},${Math.round(194 - 15 * p)})`;
        c.fillRect(0, y, 48, 1);
      }
      c.fillStyle = '#899f9b';
      for (let x = 0; x < 48; x += 2) {
        const h = 3 + Math.max(0, Math.sin(x / 9 - 0.8)) * 9 + r() * 3;
        c.fillRect(x, 64 - h, 2, h);
      }
      for (let j = 0; j < 30; j++) {
        c.fillStyle = j % 2 ? '#bed3d1' : '#cedbd2';
        c.fillRect(34 - j, 12 + (j >> 1), 4, 1);
      }
    }),
  );
  m.glazing = new T.MeshLambertMaterial({
    map: glassMap,
    vertexColors: true,
    transparent: true,
    opacity: 0.66,
    depthWrite: false,
  });
  const grain = texture(
    canvas(32, 64, (c) => {
      const r = seed(33);
      c.fillStyle = '#786051';
      c.fillRect(0, 0, 32, 64);
      for (let k = 0; k < 60; k++) {
        c.fillStyle = k % 4 ? '#725a4c' : '#846858';
        c.fillRect((r() * 32) | 0, (r() * 64) | 0, 1, 5 + ((r() * 24) | 0));
      }
    }),
    true,
  );
  m.gateWood = new T.MeshLambertMaterial({ map: grain, vertexColors: true });
  return m;
}
// Batch all static cuboids in one draw call per material. UVs retain a common texel density.
const unit = new T.BoxGeometry(1, 1, 1),
  pos = unit.attributes.position,
  nor = unit.attributes.normal,
  idx = unit.index.array;
export class Batch {
  constructor(scene, mats) {
    this.scene = scene;
    this.mats = mats;
    this.data = {};
  }
  box(k, x, y, z, w, h, d, tint = '#ffffff', rot = 0) {
    if (w <= 0.0001 || h <= 0.0001 || d <= 0.0001) return;
    const a = (this.data[k] ??= { p: [], n: [], c: [], u: [], i: [] });
    const o = a.p.length / 3,
      cs = Math.cos(rot),
      sn = Math.sin(rot);
    const col = new T.Color(tint);
    const unitSize =
      {
        piazza: 3.05,
        quiete: 3.8,
        facade: 2.45,
        limestone: 2.65,
        baseStone: 2.52,
        roofMat: 3,
        plaster: 2.2,
        stone: 1.8,
        trim: 2,
        wood: 1.4,
        plank: 1.4,
        pave: 2,
        gravel: 1.8,
        road: 3,
      }[k] || 1.05;
    for (let i = 0; i < 24; i++) {
      const px = pos.getX(i) * w,
        py = pos.getY(i) * h,
        pz = pos.getZ(i) * d,
        nx = nor.getX(i),
        ny = nor.getY(i),
        nz = nor.getZ(i);
      a.p.push(x + cs * px + sn * pz, y + py, z - sn * px + cs * pz);
      a.n.push(cs * nx + sn * nz, ny, -sn * nx + cs * nz);
      a.c.push(col.r, col.g, col.b);
      if (k === 'glazing')
        a.u.push((nx ? pos.getZ(i) : pos.getX(i)) + 0.5, (ny ? pos.getZ(i) : pos.getY(i)) + 0.5);
      else a.u.push((nx ? pz : px) / unitSize, (ny ? pz : py) / unitSize);
    }
    for (const i of idx) a.i.push(o + i);
  }
  // Closed convex prism. Side UVs follow the perimeter; caps have distinct windings.
  prism(k, ring, y0, y1, tint = '#ffffff', tile = 2.4) {
    const a = (this.data[k] ??= { p: [], n: [], c: [], u: [], i: [] }),
      col = new T.Color(tint);
    const vert = (x, y, z, nx, ny, nz, u, v) => {
      const i = a.p.length / 3;
      a.p.push(x, y, z);
      a.n.push(nx, ny, nz);
      a.c.push(col.r, col.g, col.b);
      a.u.push(u, v);
      return i;
    };
    const mx = ring.reduce((s, p) => s + p[0], 0) / ring.length,
      mz = ring.reduce((s, p) => s + p[1], 0) / ring.length;
    let u = 0;
    for (let i = 0; i < ring.length; i++) {
      const [x, z] = ring[i],
        [xx, zz] = ring[(i + 1) % ring.length];
      const dx = xx - x,
        dz = zz - z,
        len = Math.hypot(dx, dz),
        nx = dz / len,
        nz = -dx / len;
      const o = vert(x, y0, z, nx, 0, nz, u, y0 / tile);
      vert(x, y1, z, nx, 0, nz, u, y1 / tile);
      vert(xx, y1, zz, nx, 0, nz, u + len / tile, y1 / tile);
      vert(xx, y0, zz, nx, 0, nz, u + len / tile, y0 / tile);
      a.i.push(o, o + 1, o + 2, o, o + 2, o + 3);
      u += len / tile;
      for (const [y, n] of [
        [y0, -1],
        [y1, 1],
      ]) {
        const c = vert(mx, y, mz, 0, n, 0, mx / tile, mz / tile),
          p = vert(x, y, z, 0, n, 0, x / tile, z / tile),
          q = vert(xx, y, zz, 0, n, 0, xx / tile, zz / tile);
        if (n === 1) a.i.push(c, q, p);
        else a.i.push(c, p, q);
      }
    }
  }
  finish() {
    for (const [k, a] of Object.entries(this.data)) {
      const g = new T.BufferGeometry();
      for (const [v, t, n] of [
        ['position', 'p', 3],
        ['normal', 'n', 3],
        ['color', 'c', 3],
        ['uv', 'u', 2],
      ])
        g.setAttribute(v, new T.Float32BufferAttribute(a[t], n));
      g.setIndex(a.i);
      g.computeBoundingSphere();
      const mesh = new T.Mesh(g, this.mats[k]);
      mesh.castShadow = !['glass', 'glazing', 'glint'].includes(k);
      mesh.receiveShadow = k !== 'glass';
      this.scene.add(mesh);
    }
    this.data = {};
  }
}
