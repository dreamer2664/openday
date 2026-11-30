import * as T from 'three';
// Shared world-space particles, with one Points batch on the GPU and identical
// live positions in the cached orthographic broadcast path. Never allocate meshes per spark.
const colors = ['#ffe8c4', '#e7bc80', '#f58249', '#ffc657', '#d9f593', '#fff1ae', '#ec6a46'];
export class CourtFX {
  constructor(scene) {
    this.pool = Array.from({ length: 36 }, () => ({ life: 0 }));
    this.next = 0;
    this.rand = 831;
    const g = new T.BufferGeometry();
    this.pos = new T.Float32BufferAttribute(new Float32Array(36 * 3), 3).setUsage(
      T.DynamicDrawUsage,
    );
    this.rgb = new T.Float32BufferAttribute(new Float32Array(36 * 3), 3).setUsage(
      T.DynamicDrawUsage,
    );
    this.sizes = new T.Float32BufferAttribute(new Float32Array(36), 1).setUsage(T.DynamicDrawUsage);
    g.setAttribute('position', this.pos);
    g.setAttribute('color', this.rgb);
    g.setAttribute('diam', this.sizes);
    const mat = new T.ShaderMaterial({
      vertexColors: true,
      uniforms: { ppm: { value: 32 } },
      vertexShader: `attribute float diam;uniform float ppm;varying vec3 c;void main(){c=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=max(1.,floor(diam*ppm+.5));}`,
      fragmentShader: `varying vec3 c;void main(){gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}`,
    });
    this.mesh = new T.Points(g, mat);
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
    this.lut = colors.map((x) => new T.Color(x));
    this.reset();
  }
  reset() {
    for (const p of this.pool) p.life = 0;
    this.calls = [];
    this.last = 0;
    this.trailAt = 0;
    this.dustAt = 0;
  }
  noise() {
    this.rand = (Math.imul(1664525, this.rand) + 1013904223) >>> 0;
    return this.rand / 4294967296;
  }
  add(x, y, z, vx, vy, vz, life, size, color, gravity = 5) {
    Object.assign(this.pool[this.next++ % 36], {
      x,
      y,
      z,
      vx,
      vy,
      vz,
      life,
      total: life,
      size,
      color,
      css: colors[color],
      gravity,
    });
  }
  burst(e, n, air) {
    for (let i = 0; i < n; i++) {
      const u = this.noise() * 6.283,
        r = 0.7 + this.noise() * (air ? 2.9 : 1.05);
      this.add(
        e.x,
        e.y + (air ? 0.05 : 0.065),
        e.z,
        Math.cos(u) * r,
        (air ? 1.3 : 0.4) + this.noise() * (air ? 2.7 : 0.8),
        Math.sin(u) * r,
        0.23 + this.noise() * (air ? 0.51 : 0.2),
        0.045 + this.noise() * 0.048,
        air ? (i % 4 === 0 ? 5 : e.kind === 'slam' ? 2 + (i % 2) : 3 + (i % 2)) : i % 2,
        air ? 8 : 3.7,
      );
    }
  }
  update(s, dt, reduced, ppm) {
    const b = s.ball;
    for (const e of s.fx) {
      if (e.seq <= this.last) continue;
      this.last = e.seq;
      if (s.elapsed - e.at > 0.9) continue;
      const score = ['swish', 'bank', 'basket', 'slam'].includes(e.kind);
      if (!reduced && (score || e.kind === 'squeak' || e.kind === 'reject'))
        this.burst(e, score ? 22 : 7, score || e.kind === 'reject');
      if (e.text) {
        this.calls.push({ ...e, hoop: score });
        if (this.calls.length > 4) this.calls.shift();
      }
    }
    this.calls = this.calls.filter((e) => s.elapsed - e.at < 0.8);
    const hot = s.fire[s.players[b.owner >= 0 ? b.owner : b.last]?.team ?? 0],
      trail =
        hot ||
        (b.state === 'pass' && b.flight?.lob) ||
        (b.state === 'shot' && b.flight?.quality === 'green' && b.flight.pts === 3);
    if (!reduced && trail && s.elapsed >= this.trailAt) {
      this.trailAt = s.elapsed + 0.033;
      for (let i = 0; i < (hot ? 3 : 1); i++)
        this.add(
          b.x + (this.noise() - 0.5) * 0.1,
          b.y,
          b.z + (this.noise() - 0.5) * 0.1,
          -(b.vx || 0) * 0.06,
          0.15 + this.noise() * 0.4,
          0,
          0.13 + this.noise() * 0.15,
          0.07 + this.noise() * 0.046,
          hot ? (i % 2 ? 6 : 3) : 3,
          0,
        );
    }
    if (
      !reduced &&
      s.elapsed >= this.dustAt &&
      Math.hypot(s.you.vx, s.you.vz) > 5 &&
      s.you.y < 0.08
    ) {
      this.dustAt = s.elapsed + 0.135;
      this.burst(s.you, 2, false);
    }
    let n = 0;
    for (const p of this.pool) {
      p.life -= dt;
      if (p.life <= 0) continue;
      p.x += p.vx * dt;
      p.y = Math.max(0.037, p.y + p.vy * dt);
      p.z += p.vz * dt;
      p.vy -= p.gravity * dt;
      p.d = p.size * (0.45 + (0.55 * p.life) / p.total);
      this.pos.setXYZ(n, p.x, p.y, p.z);
      const c = this.lut[p.color];
      this.rgb.setXYZ(n, c.r, c.g, c.b);
      this.sizes.setX(n++, p.d);
    }
    this.pos.needsUpdate = this.rgb.needsUpdate = this.sizes.needsUpdate = true;
    this.mesh.geometry.setDrawRange(0, n);
    this.mesh.visible = n > 0;
    this.mesh.material.uniforms.ppm.value = ppm;
  }
}
