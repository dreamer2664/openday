import * as T from 'three';
import { SW, SH, FOOT } from './motion.js';
// One tightly packed vertical RGBA atlas, one upload and one camera-facing quad batch.
// These are flat pixel images: no player has visible articulated 3D geometry.
export class PixelBench {
  constructor(scene, players, stampTex) {
    this.scene = scene;
    this.n = players.length;
    this.words = new Uint32Array(SW * SH * this.n);
    const map = (this.map = new T.DataTexture(
      new Uint8Array(this.words.buffer),
      SW,
      SH * this.n,
      T.RGBAFormat,
    ));
    map.colorSpace = T.SRGBColorSpace;
    map.minFilter = map.magFilter = T.NearestFilter;
    map.generateMipmaps = false;
    map.needsUpdate = true;
    const quads = (n, mat, uvFor) => {
      const g = new T.BufferGeometry(),
        v = new T.BufferAttribute(new Float32Array(n * 12), 3).setUsage(T.DynamicDrawUsage),
        uv = [],
        indices = [];
      for (let j = 0; j < n; j++) {
        uv.push(...uvFor(j));
        const i = j * 4;
        indices.push(i, i + 1, i + 2, i, i + 2, i + 3);
      }
      g.setAttribute('position', v);
      g.setIndex(indices);
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      const mesh = new T.Mesh(g, mat);
      mesh.frustumCulled = false;
      scene.add(mesh);
      return { mesh, v };
    };
    this.bodies = quads(this.n, new T.MeshBasicMaterial({ map, alphaTest: 0.45 }), (i) => {
      const a = i / this.n,
        b = (i + 1) / this.n;
      return [0, b, 1, b, 1, a, 0, a];
    });
    this.feet = quads(
      this.n * 2 + 3,
      new T.MeshBasicMaterial({
        map: stampTex,
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
      }),
      (i) => {
        const kind =
            i === this.n * 2 + 1
              ? 3
              : i === this.n * 2 + 2
                ? 4
                : i < this.n || i === this.n * 2
                  ? 0
                  : 1 + players[i - this.n].team,
          a = kind / 5,
          b = (kind + 1) / 5;
        return [a, 0, b, 0, b, 1, a, 1];
      },
    );
  }
  put(i, words) {
    this.words.set(words, i * SW * SH);
    this.changed = true;
  }
  face(i, p, height, cam, tilt = 0) {
    const mat = cam.matrixWorld.elements,
      arr = this.bodies.v.array,
      w = (height * SW) / SH;
    for (let j = 0; j < 4; j++) {
      const a = (j === 1 || j === 2 ? 0.5 : -0.5) * w,
        b = ((j < 2 ? 0 : 1) - (SH - FOOT) / SH) * height,
        o = i * 12 + j * 3;
      const u = a * Math.cos(tilt) + b * Math.sin(tilt),
        v = b * Math.cos(tilt) - a * Math.sin(tilt);
      arr[o] = p.x + u * mat[0] + v * mat[4];
      arr[o + 1] = p.y + 0.035 + u * mat[1] + v * mat[5];
      arr[o + 2] = p.z + u * mat[2] + v * mat[6];
    }
  }
  mark(i, x, y, z, w, h) {
    const v = this.feet.v.array,
      o = i * 12;
    v[o] = v[o + 9] = x - w / 2;
    v[o + 3] = v[o + 6] = x + w / 2;
    v[o + 2] = v[o + 5] = z + h / 2;
    v[o + 8] = v[o + 11] = z - h / 2;
    v[o + 1] = v[o + 4] = v[o + 7] = v[o + 10] = y;
  }
  flush() {
    if (this.changed) {
      this.map.needsUpdate = true;
      this.changed = false;
    }
    this.bodies.v.needsUpdate = this.feet.v.needsUpdate = true;
  }
  dispose() {
    for (const q of [this.bodies, this.feet]) {
      this.scene.remove(q.mesh);
      q.mesh.geometry.dispose();
      q.mesh.material.dispose();
    }
    this.map.dispose();
  }
}
