import * as T from 'three';
// All exhibition architecture is static. A software GPU can use the SAME
// indexed triangles in spatial batches with a texture array and baked normals.
// Doors, signs needing alpha and the sky retain their own selectable meshes.
export function softwareDevice(r) {
  const gl = r.getContext(),
    info = gl.getExtension('WEBGL_debug_renderer_info');
  return !!(
    info &&
    /swiftshader|llvmpipe|software raster/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
  );
}
export function bakeExhibit(scene, sun, hemi, exclude) {
  const slots = [],
    slotIndex = new Map(),
    groups = new Map(),
    K = 128;
  const v = new T.Vector3(),
    norm = new T.Vector3(),
    nm = new T.Matrix3(),
    day = sun.position.clone().normalize(),
    col = new T.Color(),
    ambient = new T.Color(),
    cc = new T.Color();
  const originals = [];
  for (const m of [...scene.children]) {
    const mat = m.material,
      g = m.geometry;
    if (
      !m.isMesh ||
      exclude.has(m) ||
      !m.visible ||
      !mat.visible ||
      mat.transparent ||
      mat.alphaTest ||
      Array.isArray(mat) ||
      mat.side === T.BackSide ||
      (!mat.isMeshBasicMaterial && !mat.isMeshLambertMaterial) ||
      !g.attributes.normal ||
      !g.attributes.uv ||
      m.renderOrder < 0
    )
      continue;
    // Leave the single archival plate intact at full source resolution.
    if (
      mat.map?.image?.naturalWidth > 256 ||
      (!mat.vertexColors && mat.map?.isTexture && !mat.map.image)
    )
      continue;
    const tx = mat.map ? mat : null;
    if (!slotIndex.has(tx)) {
      slotIndex.set(tx, slots.length);
      slots.push(tx);
    }
    const layer = slotIndex.get(tx),
      repeat = mat.map?.wrapS === T.RepeatWrapping,
      base = mat.color;
    m.updateMatrixWorld(true);
    nm.getNormalMatrix(m.matrixWorld);
    const pos = g.attributes.position,
      uv = g.attributes.uv,
      n = g.attributes.normal,
      vc = g.attributes.color,
      tris = g.index?.array ?? Array.from({ length: pos.count }, (_, i) => i);
    const points = new Float32Array(pos.count * 3),
      colors = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i)
        .applyMatrix4(m.matrixWorld)
        .toArray(points, 3 * i);
      col.copy(base);
      if (vc && mat.vertexColors) col.multiply(cc.fromBufferAttribute(vc, i));
      if (mat.isMeshLambertMaterial) {
        norm.fromBufferAttribute(n, i).applyNormalMatrix(nm);
        ambient
          .copy(hemi.groundColor)
          .lerp(hemi.color, (norm.y + 1) / 2)
          .multiplyScalar(hemi.intensity / Math.PI);
        const l = (Math.max(0, norm.dot(day)) * sun.intensity) / Math.PI;
        col.r *= ambient.r + sun.color.r * l;
        col.g *= ambient.g + sun.color.g * l;
        col.b *= ambient.b + sun.color.b * l;
      }
      col.convertLinearToSRGB().toArray(colors, 3 * i);
    }
    const ids = new Map();
    for (let j = 0; j < tris.length; j += 3) {
      const a = tris[j] * 3,
        b = tris[j + 1] * 3,
        c = tris[j + 2] * 3,
        x = (points[a] + points[b] + points[c]) / 3,
        z = (points[a + 2] + points[b + 2] + points[c + 2]) / 3;
      const key = [
        Math.floor((x + 4) / 10),
        Math.floor((z + 4) / 10),
        mat.side === T.DoubleSide ? 2 : 0,
      ].join('/');
      if (!groups.has(key))
        groups.set(key, { p: [], c: [], u: [], i: [], s: mat.side === T.DoubleSide ? 2 : 0 });
      const out = groups.get(key);
      let map = ids.get(key);
      if (!map) {
        ids.set(key, (map = new Map()));
      }
      for (let h = 0; h < 3; h++) {
        const i = tris[j + h];
        let ix = map.get(i);
        if (ix === undefined) {
          ix = out.p.length / 3;
          map.set(i, ix);
          out.p.push(...points.subarray(i * 3, i * 3 + 3));
          out.c.push(...colors.subarray(i * 3, i * 3 + 3));
          out.u.push(uv.getX(i), uv.getY(i), repeat ? layer : -(layer + 1));
        }
        out.i.push(ix);
      }
    }
    originals.push(m);
  }
  const tex = new T.DataArrayTexture(new Uint8Array(K * K * 4 * slots.length), K, K, slots.length),
    cv = document.createElement('canvas');
  cv.width = cv.height = K;
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  const maps = [];
  tex.minFilter = tex.magFilter = T.NearestFilter;
  tex.wrapS = tex.wrapT = T.ClampToEdgeWrapping;
  tex.colorSpace = T.NoColorSpace;
  function refresh() {
    for (let i = 0; i < slots.length; i++) {
      const t = slots[i]?.map;
      if (maps[i] === t && i in maps) continue;
      const im = t?.image;
      if (im && (!im.width || !im.height)) continue;
      maps[i] = t;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, K, K);
      ctx.imageSmoothingEnabled = false;
      if (im) {
        ctx.setTransform(1, 0, 0, -1, 0, K);
        ctx.drawImage(im, 0, 0, K, K);
      }
      tex.image.data.set(ctx.getImageData(0, 0, K, K).data, i * K * K * 4);
      tex.needsUpdate = true;
    }
  }
  refresh();
  const clip = new T.Matrix4();
  const material = new T.ShaderMaterial({
    glslVersion: T.GLSL3,
    uniforms: { tiles: { value: tex }, clipFromWorld: { value: clip } },
    vertexShader: `uniform mat4 clipFromWorld;in vec3 pigment;in vec3 tile;out vec3 clr;out vec2 st;flat out float layer;void main(){clr=pigment;st=tile.xy;layer=tile.z;gl_Position=clipFromWorld*vec4(position,1.);}`,
    fragmentShader: `precision highp sampler2DArray;uniform sampler2DArray tiles;in vec3 clr;in vec2 st;flat in float layer;out vec4 ink;void main(){vec2 p=layer<0.?clamp(st,vec2(.001),vec2(.999)):fract(st);float i=layer<0.?-1.-layer:layer;vec3 a=texture(tiles,vec3(p,i)).rgb*clr;ink=vec4(a,1.);}`,
  });
  const both = material.clone();
  both.uniforms.tiles.value = tex;
  both.uniforms.clipFromWorld.value = clip;
  both.side = T.DoubleSide;
  for (const data of groups.values()) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(data.p, 3));
    g.setAttribute('pigment', new T.Float32BufferAttribute(data.c, 3));
    g.setAttribute('tile', new T.Float32BufferAttribute(data.u, 3));
    g.setIndex(data.i);
    g.computeBoundingSphere();
    scene.add(new T.Mesh(g, data.s ? both : material));
  }
  for (const o of originals) o.visible = false;
  return { refresh, clip };
}
