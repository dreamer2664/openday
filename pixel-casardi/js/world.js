import * as THREE from '../vendor/three.module.js';

// Palette coerente: intonaco caldo, pietra chiara, fascia granata e metallo verde scuro.
const COLORS = {
  plaster: 0xe3d6c0,
  plasterLight: 0xeee4d2,
  plasterShade: 0xcdbd9f,
  limestone: 0xe3ddcf,
  limestoneLight: 0xf2ecdf,
  plinth: 0xa8a69a,
  red: 0x773b35,
  roof: 0x5c625f,
  wood: 0x4a3027,
  woodLight: 0x76513d,
  glass: 0x48646a,
  glassLight: 0x779194,
  frame: 0x655342,
  metal: 0x313d3c,
  metalLight: 0x78867a,
  floor: 0xb5a987,
  floorLight: 0xd1c6a8,
  road: 0x485358,
  pavement: 0xb5b29f,
  grass: 0x57724f,
  hedge: 0x3e6647,
  pine: 0x315b49,
  pineLight: 0x477455,
  sand: 0xc4af83,
  navy: 0x273c49,
  gold: 0xe5b75d,
  white: 0xf0e8d2,
  black: 0x252c2d,
  courtGreen: 0x66816e,
  courtRed: 0x9e5143,
};

function seeded(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function makePixelTexture(kind, base, accents = []) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const random = seeded(kind.length * 971 + base);
  const hex = (color) => `#${color.toString(16).padStart(6, '0')}`;
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = hex(base);
  ctx.fillRect(0, 0, 64, 64);

  if (kind === 'stone' || kind === 'plinth' || kind === 'floor') {
    const stepX = kind === 'floor' ? 16 : 22;
    const stepY = kind === 'floor' ? 16 : 12;
    ctx.fillStyle = 'rgba(61,54,43,.18)';
    for (let y = 0; y < 64; y += stepY) {
      ctx.fillRect(0, y, 64, 1);
      const shift = Math.floor(random() * stepX);
      for (let x = shift; x < 64; x += stepX) ctx.fillRect(x, y, 1, stepY);
    }
  }

  if (kind === 'wood') {
    ctx.fillStyle = 'rgba(25,16,13,.18)';
    for (let x = 5; x < 64; x += 12) ctx.fillRect(x, 0, 2, 64);
    ctx.fillStyle = 'rgba(232,181,114,.12)';
    for (let x = 10; x < 64; x += 17) ctx.fillRect(x, 0, 1, 64);
  }

  const palette = accents.length ? accents : [base];
  const specks = kind === 'plaster' ? 32 : kind === 'grass' ? 135 : kind === 'stone' ? 36 : 42;
  for (let i = 0; i < specks; i++) {
    const color = palette[Math.floor(random() * palette.length)];
    ctx.fillStyle = hex(color);
    const size = kind === 'grass' ? (random() > 0.74 ? 4 : 2) : (random() > 0.84 ? 3 : 2);
    ctx.fillRect(Math.floor(random() * 64), Math.floor(random() * 64), size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function makeSignMaterial(lines, { background = '#293d4c', foreground = '#f2e6c8', accent = '#d95743', border = '#e9c475' } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 144;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 12, canvas.height);
  ctx.strokeStyle = border;
  ctx.lineWidth = 5;
  ctx.strokeRect(7, 7, 498, 130);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = foreground;
  const sizes = lines.length > 2 ? [28, 24, 20] : [32, 24];
  const lineHeight = 37;
  const startY = canvas.height / 2 - (lines.length - 1) * lineHeight / 2;
  lines.forEach((line, i) => {
    ctx.font = `bold ${sizes[Math.min(i, sizes.length - 1)]}px monospace`;
    ctx.fillText(line, 260, startY + i * lineHeight, 455);
  });
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  return new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide });
}

export class World {
  constructor(scene) {
    this.scene = scene;
    this.materials = {};
    this.colorMaterials = new Map();
    this.boxGeometries = new Map();
    this.coneGeometries = new Map();
    this.staticBatches = new Map();
    this.materialKeys = new WeakMap();
    this.nextMaterialKey = 1;
    this.unitBoxGeometry = new THREE.BoxGeometry(1, 1, 1);
    this.objects = [];
    this.interact = [];
    this.colliders = [];
    this.floorLevel = 0;
    this.buildMaterials();
    this.build();
  }

  buildMaterials() {
    const textured = (name, kind, color, accents) => {
      this.materials[name] = new THREE.MeshLambertMaterial({
        map: makePixelTexture(kind, color, accents),
        color: 0xffffff,
      });
    };
    textured('wall', 'plaster', COLORS.plaster, [0xd6c8ad, 0xe9ddc7, 0xdccfb4, 0xeee4d1]);
    textured('plasterLight', 'plaster', COLORS.plasterLight, [0xe8dec9, 0xf5eedf, 0xded2bb]);
    textured('stone', 'stone', COLORS.limestone, [0xd3cdbf, 0xeee8da, 0xe1dbcd]);
    textured('plinth', 'plinth', COLORS.plinth, [0x858a80, 0xa9a797, 0x777f77, 0xb5b19f]);
    textured('floor', 'floor', COLORS.floor, [0x9f9275, 0xc8ba96, 0xb6a785]);
    textured('wood', 'wood', COLORS.wood, [0x3c2923, 0x654332, 0x83563e]);
    textured('grass', 'grass', COLORS.grass, [0x365f45, 0x64804f, 0x496f4c, 0x78915a]);
    textured('hedge', 'grass', COLORS.hedge, [0x31573f, 0x4b7548, 0x59814b]);

    const colors = {
      wall: COLORS.plaster,
      wallLight: COLORS.plasterLight,
      shade: COLORS.plasterShade,
      trim: COLORS.limestoneLight,
      limestone: COLORS.limestone,
      red: COLORS.red,
      roof: COLORS.roof,
      wood: COLORS.wood,
      woodLight: COLORS.woodLight,
      glass: COLORS.glass,
      glassLight: COLORS.glassLight,
      frame: COLORS.frame,
      windowFrame: 0x82735e,
      metal: COLORS.metal,
      metalLight: COLORS.metalLight,
      floor: COLORS.floor,
      floorLight: COLORS.floorLight,
      road: COLORS.road,
      pavement: COLORS.pavement,
      green: COLORS.grass,
      hedge: COLORS.hedge,
      pine: COLORS.pine,
      pineLight: COLORS.pineLight,
      sand: COLORS.sand,
      navy: COLORS.navy,
      gold: COLORS.gold,
      white: COLORS.white,
      black: COLORS.black,
      courtGreen: COLORS.courtGreen,
      courtRed: COLORS.courtRed,
      sky: 0x8bc7da,
      warmLight: 0xffe5b5,
      chalk: 0xd4d6c6,
      board: 0x36534b,
      signBlue: 0x334c5c,
      entryShade: 0x847b68,
    };
    for (const [name, color] of Object.entries(colors)) {
      if (!this.materials[name]) this.materials[name] = new THREE.MeshLambertMaterial({ color });
    }
    this.materials.sign = makeSignMaterial(['LICEO CLASSICO STATALE', 'A. CASARDI'], {
      background: '#dedbd0', foreground: '#353a36', accent: '#77776e', border: '#77776e',
    });
    this.materials.roomSign = makeSignMaterial(['AULA · AMBIENTE GENERICO'], {
      background: '#344b57', foreground: '#f3e6c2', accent: '#bd5544',
    });
    this.materials.banner = makeSignMaterial(['MAPPA · INFO', 'ESPLORA GLI SPAZI'], {
      background: '#315249', foreground: '#f6e9ca', accent: '#d5a852',
    });
  }

  box(parent, x, y, z, w, h, d, material = 'wall', key = '') {
    let mat = material;
    if (typeof material === 'string') mat = this.materials[material] || this.materials.wall;
    if (typeof material === 'number') {
      if (!this.colorMaterials.has(material)) {
        this.colorMaterials.set(material, new THREE.MeshLambertMaterial({ color: material }));
      }
      mat = this.colorMaterials.get(material);
    }

    // Le forme statiche sulla scena condividono un'unica mesh per materiale.
    // Le porte animate restano mesh normali dentro i rispettivi gruppi.
    if (parent === this.scene) {
      let materialKey = this.materialKeys.get(mat);
      if (!materialKey) {
        materialKey = this.nextMaterialKey++;
        this.materialKeys.set(mat, materialKey);
      }
      if (!this.staticBatches.has(materialKey)) {
        this.staticBatches.set(materialKey, { material: mat, transforms: [] });
      }
      const transform = new THREE.Object3D();
      transform.position.set(x, y, z);
      transform.scale.set(w, h, d);
      transform.userData.key = key;
      this.staticBatches.get(materialKey).transforms.push(transform);
      return transform;
    }

    const geometryKey = [w, h, d].map((n) => Number(n).toFixed(3)).join('|');
    if (!this.boxGeometries.has(geometryKey)) {
      this.boxGeometries.set(geometryKey, new THREE.BoxGeometry(w, h, d));
    }
    const mesh = new THREE.Mesh(this.boxGeometries.get(geometryKey), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.userData.key = key;
    parent.add(mesh);
    return mesh;
  }

  flushInstances() {
    const source = this.unitBoxGeometry;
    const sourcePositions = source.getAttribute('position');
    const sourceNormals = source.getAttribute('normal');
    const sourceUvs = source.getAttribute('uv');
    const sourceIndices = source.getIndex();

    for (const batch of this.staticBatches.values()) {
      const positions = [];
      const normals = [];
      const uvs = [];
      const indices = [];
      const point = new THREE.Vector3();
      const normal = new THREE.Vector3();
      const normalMatrix = new THREE.Matrix3();
      let vertexOffset = 0;

      for (const transform of batch.transforms) {
        transform.updateMatrix();
        normalMatrix.getNormalMatrix(transform.matrix);
        for (let i = 0; i < sourcePositions.count; i++) {
          point.fromBufferAttribute(sourcePositions, i).applyMatrix4(transform.matrix);
          normal.fromBufferAttribute(sourceNormals, i).applyMatrix3(normalMatrix).normalize();
          positions.push(point.x, point.y, point.z);
          normals.push(normal.x, normal.y, normal.z);
          uvs.push(sourceUvs.getX(i), sourceUvs.getY(i));
        }
        for (let i = 0; i < sourceIndices.count; i++) indices.push(sourceIndices.getX(i) + vertexOffset);
        vertexOffset += sourcePositions.count;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
      geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geometry.setIndex(indices);
      geometry.computeBoundingSphere();
      const mesh = new THREE.Mesh(geometry, batch.material);
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      mesh.userData.staticBatch = true;
      this.scene.add(mesh);
      this.objects.push(mesh);
    }
    this.staticBatches.clear();
  }

  wall(x, y, z, w, h, d, material = 'wall') {
    const mesh = this.box(this.scene, x, y, z, w, h, d, material);
    this.colliders.push({ x, z, w, d });
    return mesh;
  }

  floor(x, y, z, w, d, material = 'floor') {
    return this.box(this.scene, x, y, z, w, 0.16, d, material);
  }

  plane(parent, x, y, z, w, h, material, rotationY = Math.PI) {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotationY;
    parent.add(mesh);
    return mesh;
  }

  cylinder(parent, x, y, z, radiusTop, radiusBottom, height, material, segments = 8) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, segments), this.materials[material] || this.materials.wood);
    mesh.position.set(x, y, z);
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    parent.add(mesh);
    return mesh;
  }

  cone(parent, x, y, z, radius, height, material, sides = 6) {
    const key = `${radius.toFixed(2)}|${height.toFixed(2)}|${sides}`;
    if (!this.coneGeometries.has(key)) {
      this.coneGeometries.set(key, new THREE.ConeGeometry(radius, height, sides, 1));
    }
    const mesh = new THREE.Mesh(this.coneGeometries.get(key), this.materials[material] || this.materials.green);
    mesh.position.set(x, y, z);
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    parent.add(mesh);
    return mesh;
  }

  frontWindow(x, y, z, { width = 1.45, height = 1.92, barred = false } = {}) {
    const front = z - 0.19;
    this.box(this.scene, x, y, z - 0.08, width + 0.3, height + 0.28, 0.12, 'limestone');
    this.box(this.scene, x, y, front, width, height, 0.1, 'windowFrame');
    this.box(this.scene, x, y, front - 0.07, width - 0.18, height - 0.18, 0.035, 'glass');
    this.box(this.scene, x, y, front - 0.095, 0.065, height - 0.2, 0.035, 'windowFrame');
    this.box(this.scene, x, y + 0.28, front - 0.098, width - 0.2, 0.055, 0.035, 'windowFrame');
    this.box(this.scene, x, y - height / 2 - 0.15, z - 0.25, width + 0.44, 0.13, 0.32, 'trim');
    this.box(this.scene, x, y + height / 2 + 0.12, z - 0.22, width + 0.36, 0.1, 0.22, 'trim');
    if (barred) {
      for (let i = -2; i <= 2; i++) {
        this.box(this.scene, x + i * 0.24, y, front - 0.15, 0.035, height - 0.22, 0.035, 'metal');
      }
      this.box(this.scene, x, y, front - 0.15, width - 0.2, 0.04, 0.035, 'metal');
    }
  }

  sideWindow(x, y, z, side, { width = 1.48, height = 1.85, barred = false } = {}) {
    const face = x + side * 0.2;
    this.box(this.scene, x + side * 0.08, y, z, 0.16, height + 0.26, width + 0.28, 'limestone');
    this.box(this.scene, face, y, z, 0.11, height, width, 'windowFrame');
    this.box(this.scene, face + side * 0.07, y, z, 0.035, height - 0.18, width - 0.18, 'glass');
    this.box(this.scene, face + side * 0.095, y, z, 0.035, height - 0.2, 0.06, 'windowFrame');
    this.box(this.scene, face + side * 0.095, y + 0.25, z, 0.035, 0.055, width - 0.2, 'windowFrame');
    this.box(this.scene, x + side * 0.25, y - height / 2 - 0.14, z, 0.3, 0.12, width + 0.42, 'trim');
    if (barred) {
      for (let i = -2; i <= 2; i++) {
        this.box(this.scene, face + side * 0.14, y, z + i * 0.24, 0.035, height - 0.22, 0.035, 'metal');
      }
    }
  }

  door(x, y, z, rotation = 0, name = 'Porta', target = null, width = 1.25, height = 2.04) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    group.rotation.y = rotation;
    this.scene.add(group);
    const jambWidth = 0.13;
    // Jambs and lintel frame the opening without leaving an opaque slab behind the leaf.
    for (const side of [-1, 1]) {
      this.box(group, side * (width / 2 + jambWidth / 2), height / 2, 0, jambWidth, height + 0.12, 0.18, 'frame');
      this.box(group, side * (width / 2 + 0.07), height / 2, 0.1, 0.11, height + 0.28, 0.2, 'trim');
    }
    this.box(group, 0, height + 0.1, 0, width + jambWidth * 2, 0.16, 0.18, 'frame');
    this.box(group, 0, height + 0.14, 0.1, width + 0.2, 0.12, 0.2, 'trim');

    const leaf = new THREE.Group();
    leaf.position.set(-width / 2, 0.04, 0.1);
    group.add(leaf);
    this.box(leaf, width / 2, height / 2, 0, width - 0.08, height - 0.1, 0.12, 'wood');
    const panelW = Math.max(0.18, (width - 0.3) / 2);
    for (const offset of [-panelW * 0.52, panelW * 0.52]) {
      this.box(leaf, width / 2 + offset, height * 0.62, 0.075, panelW, height * 0.48, 0.035, 'woodLight');
      this.box(leaf, width / 2 + offset, height * 0.25, 0.075, panelW, height * 0.28, 0.035, 'wood');
    }
    this.box(leaf, width / 2, height / 2, 0.083, 0.035, height - 0.18, 0.035, 'frame');
    this.box(leaf, width * 0.82, height * 0.47, 0.13, 0.07, 0.08, 0.08, 'gold');
    if (target === 'enter') {
      // Piccolo riquadro vetrato nella porta d’ingresso, osservato nelle panoramiche frontali.
      this.box(leaf, width / 2, 1.18, 0.091, 0.48, 0.72, 0.035, 'glass');
      for (const dx of [-0.27, 0.27]) this.box(leaf, width / 2 + dx, 1.18, 0.115, 0.045, 0.78, 0.035, 'frame');
      for (const yy of [0.78, 1.58]) this.box(leaf, width / 2, yy, 0.115, 0.58, 0.045, 0.035, 'frame');
    }

    const item = {
      object: group,
      leaf,
      open: false,
      name,
      target,
      type: 'door',
      x,
      z,
      openAngle: -Math.PI / 2,
    };
    this.interact.push(item);
    return group;
  }

  addFlag(x, y, z, colors) {
    this.box(this.scene, x, y + 0.55, z, 0.035, 1.18, 0.035, 'metal');
    const flag = new THREE.Group();
    flag.position.set(x + 0.12, y + 0.95, z);
    this.scene.add(flag);
    const stripeW = 0.16;
    colors.forEach((color, i) => {
      const material = new THREE.MeshLambertMaterial({ color });
      this.box(flag, (i - (colors.length - 1) / 2) * stripeW, 0, 0, stripeW, 0.62, 0.025, material);
    });
  }

  addPine(x, z, scale = 1) {
    // Pino domestico (Pinus pinea) osservato nelle Street View: fusto alto e chioma
    // espansa a ombrello, non la sagoma conica da abete del blockout iniziale.
    const trunkH = 4.15 * scale;
    this.box(this.scene, x, trunkH / 2, z, 0.42 * scale, trunkH, 0.42 * scale, 'wood');
    this.cylinder(this.scene, x, 4.72 * scale, z, 2.35 * scale, 3.45 * scale, 1.08 * scale, 'pine', 8);
    this.cylinder(this.scene, x + 0.12 * scale, 5.36 * scale, z - 0.08 * scale, 2.7 * scale, 3.55 * scale, 0.88 * scale, 'pineLight', 8);
    this.cylinder(this.scene, x - 0.08 * scale, 5.92 * scale, z + 0.06 * scale, 1.35 * scale, 2.75 * scale, 0.78 * scale, 'pine', 8);
    this.cylinder(this.scene, x + 0.04 * scale, 6.38 * scale, z, 0.28 * scale, 1.4 * scale, 0.56 * scale, 'pineLight', 7);
  }

  addPalm(x, z, scale = 1) {
    this.box(this.scene, x, 2.4 * scale, z, 0.34 * scale, 4.8 * scale, 0.34 * scale, 'woodLight');
    const crownY = 4.7 * scale;
    for (let i = 0; i < 7; i++) {
      const angle = i * Math.PI * 2 / 7;
      const leaf = this.box(this.scene, x + Math.cos(angle) * 1.05 * scale, crownY, z + Math.sin(angle) * 1.05 * scale, 1.6 * scale, 0.16 * scale, 0.34 * scale, i % 2 ? 'pine' : 'pineLight');
      leaf.rotation.y = -angle;
      leaf.rotation.z = 0.28 * Math.cos(angle);
    }
    this.box(this.scene, x, crownY + 0.22 * scale, z, 0.7 * scale, 0.45 * scale, 0.7 * scale, 'green');
  }

  addLamp(x, z) {
    this.box(this.scene, x, 1.65, z, 0.14, 3.3, 0.14, 'metal');
    this.box(this.scene, x, 3.25, z, 0.7, 0.12, 0.12, 'metal');
    this.box(this.scene, x + 0.28, 3.13, z, 0.34, 0.2, 0.28, 'gold');
  }

  addFenceLine(x1, z1, x2, z2, material = 'metal') {
    const length = Math.hypot(x2 - x1, z2 - z1);
    const angle = Math.atan2(x2 - x1, z2 - z1);
    const steps = Math.max(1, Math.floor(length / 0.72));
    this.box(this.scene, (x1 + x2) / 2, 0.42, (z1 + z2) / 2, 0.18, 0.5, length, 'plinth').rotation.y = angle;
    this.box(this.scene, (x1 + x2) / 2, 0.78, (z1 + z2) / 2, 0.08, 0.08, length, material).rotation.y = angle;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const post = this.box(this.scene, x1 + (x2 - x1) * t, 1.15, z1 + (z2 - z1) * t, 0.055, 1.0, 0.055, material);
      post.rotation.y = angle;
    }
    this.box(this.scene, (x1 + x2) / 2, 1.56, (z1 + z2) / 2, 0.07, 0.07, length, material).rotation.y = angle;
  }

  buildFacade() {
    const s = this.scene;
    const frontZ = -8.25;
    // Due ali chiare e regolari: il varco centrale è reale e lascia leggibile il pronao.
    for (const side of [-1, 1]) {
      const wingX = side * 8.6;
      this.box(s, wingX, 3.55, frontZ, 10.8, 7.1, 0.46, 'wall');
      this.box(s, wingX, 0.53, frontZ - 0.27, 10.8, 1.04, 0.2, 'plinth');

      const bays = [4.55, 7.15, 9.75, 12.25];
      for (const absX of bays) {
        const x = side * absX;
        this.frontWindow(x, 2.05, frontZ, { width: 1.35, height: 1.9, barred: true });
        this.frontWindow(x, 5.08, frontZ, { width: 1.35, height: 1.93 });
      }
      // Lesene sottili tra i vani, visibili anche nella vista obliqua.
      for (const absX of [3.42, 5.8, 8.4, 11.05, 13.35]) {
        this.box(s, side * absX, 3.68, frontZ - 0.3, 0.13, 6.35, 0.17, 'plasterLight');
      }
      this.box(s, wingX, 6.98, frontZ - 0.34, 10.8, 0.36, 0.46, 'red');
      this.box(s, wingX, 7.46, frontZ - 0.12, 10.8, 0.42, 0.64, 'roof');
      this.box(s, wingX, 7.72, frontZ + 0.02, 10.9, 0.12, 0.72, 'limestone');
    }

    // Portale in pietra: due masse verticali, spalle profonde e cornice alta.
    for (const side of [-1, 1]) {
      const x = side * 2.72;
      this.box(s, x, 4.08, -8.62, 1.72, 8.05, 1.28, 'stone');
      this.box(s, x, 0.42, -8.72, 2.02, 0.84, 1.46, 'plinth');
      for (let course = 1; course < 8; course++) {
        this.box(s, x, course * 0.98, -9.29, 1.75, 0.055, 0.035, 'limestone');
      }
      this.box(s, x, 8.28, -8.61, 2.22, 0.55, 1.42, 'limestone');
      this.box(s, x, 8.66, -8.61, 1.88, 0.24, 1.38, 'stone');
      this.box(s, side * 3.55, 3.63, -7.35, 0.38, 7.25, 1.6, 'stone');
    }
    this.box(s, 0, 7.48, -7.55, 7.1, 0.46, 1.72, 'stone');
    this.box(s, 0, 7.79, -7.55, 7.5, 0.18, 1.95, 'limestone');
    this.box(s, 0, 6.25, -7.16, 4.05, 2.35, 0.26, 'windowFrame');
    this.box(s, 0, 6.25, -7.34, 3.78, 2.08, 0.08, 'glass');
    for (const x of [-1.25, 0, 1.25]) this.box(s, x, 6.25, -7.42, 0.07, 2.04, 0.06, 'windowFrame');
    this.box(s, 0, 6.25, -7.43, 3.78, 0.065, 0.06, 'windowFrame');

    // Vestibolo vero dietro il portone: pavimento e soffitto cuciono la soglia al corridoio interno.
    this.floor(0, 0.06, -7.45, 3.1, 2.25, 'floor');
    this.floor(0, 3.88, -7.45, 3.1, 2.25, 'limestone');
    for (const x of [-1.55, 1.55]) {
      this.box(s, x, 1.55, -7.95, 0.16, 3.1, 1.0, 'wall');
      this.colliders.push({ x, z: -7.95, w: 0.16, d: 1.0, level: 0 });
    }
    // Fondo pieno della loggia: Street View mostra parete intonacata dietro la targa,
    // non cielo visibile attraverso il vano monumentale.
    this.box(s, 0, 4.2, -7.52, 3.68, 2.45, 0.18, 'entryShade');
    // Loggia d'ingresso profonda: l'anta è interattiva, il piano alto resta vetrato.
    this.door(0, 0, -7.64, 0, 'Ingresso principale', 'enter', 2.72, 2.84);
    this.box(s, 0, 3.22, -7.82, 3.6, 0.1, 0.1, 'limestone');
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.45, 0.96), this.materials.sign);
    sign.position.set(0, 3.77, -7.84);
    sign.rotation.y = Math.PI;
    s.add(sign);
    this.addFlag(-0.31, 6.3, -7.56, [0x159447, 0xf4f0df, 0xd64039]);
    this.addFlag(0.38, 6.3, -7.56, [0x1c3e91, 0xf6d44e, 0x1c3e91]);

    // Ampia scalinata frontale e plinti laterali, visibili nelle viste Street View.
    const stairWidth = 7.4;
    const riser = 0.12;
    const tread = 0.46;
    for (let i = 0; i < 7; i++) {
      const h = (i + 1) * riser;
      // Dal marciapiede verso l’ingresso: il gradino più basso è a sud (z negativo).
      const z = -12.11 + i * tread;
      this.box(s, 0, h / 2, z, stairWidth, h, tread, i % 2 ? 'stone' : 'limestone');
      this.box(s, 0, h + 0.018, z - tread * 0.02, stairWidth + 0.06, 0.036, tread + 0.05, 'trim');
    }
    // I due spessi fianchi in pietra che incorniciano la rampa, visibili nelle viste frontali.
    for (const side of [-1, 1]) {
      this.box(s, side * 5.42, 0.4, -9.96, 1.78, 0.8, 1.62, 'limestone');
      this.box(s, side * 5.42, 0.82, -9.96, 1.86, 0.08, 1.7, 'trim');
      this.box(s, side * 5.48, 0.29, -11.38, 2.06, 0.58, 1.72, 'limestone');
      this.box(s, side * 5.48, 0.61, -11.38, 2.14, 0.08, 1.8, 'trim');
    }

    // Avvisi piccoli fissati alle spalle del portale (mai sulle finestre delle ali).
    for (const side of [-1, 1]) {
      const x = side * 2.72;
      this.box(s, x, 2.75, -9.37, 0.62, 0.94, 0.08, 'frame');
      this.box(s, x, 2.75, -9.42, 0.52, 0.82, 0.035, 'limestone');
      this.box(s, x, 3.02, -9.45, 0.44, 0.22, 0.025, 'signBlue');
      this.box(s, x, 2.82, -9.45, 0.38, 0.045, 0.025, 'metal');
      this.box(s, x, 2.67, -9.45, 0.42, 0.04, 0.025, 'red');
      this.box(s, x, 2.48, -9.45, 0.34, 0.04, 0.025, 'frame');
    }

    // Poche aperture di spigolo e davanzali riprendono il ritmo senza aggiungere finestre arbitrarie.
    for (const side of [-1, 1]) {
      const corner = side * 13.65;
      this.box(s, corner, 3.55, -8.22, 0.24, 7.1, 0.6, 'trim');
    }
  }

  buildMainShell() {
    const s = this.scene;
    // Pavimenti e solai del blocco giocabile: geometria interna volutamente generica.
    for (const level of [0, 4.2]) {
      const floorY = level + 0.06;
      if (level === 0) {
        this.floor(0, floorY, 1.7, 25, 17, 'floor');
        this.floor(0, level + 3.9, 1.7, 25, 17, 'limestone');
      } else {
        // Al primo piano il documento temporaneo del 2021 mostra un impianto ad ali
        // laterali e fasce di distribuzione attorno a una corte centrale; la sagoma è
        // reinterpretata in scala di gioco, senza dichiarare quote o partizioni fedeli.
        this.floor(-6.55, floorY, 1.7, 10.1, 17, 'floor');
        this.floor(8.6, floorY, 1.7, 7.8, 17, 'floor');
        this.floor(3.3, floorY, 4.6, 3.0, 11.2, 'floor');
        this.floor(0, floorY, -5.65, 25, 2.0, 'floor');
        this.floor(0, floorY, 9.25, 25, 1.9, 'floor');
        this.floor(-6.55, level + 3.9, 1.7, 10.1, 17, 'limestone');
        this.floor(8.6, level + 3.9, 1.7, 7.8, 17, 'limestone');
        this.floor(3.3, level + 3.9, 4.6, 3.0, 11.2, 'limestone');
        this.floor(0, level + 3.9, -5.65, 25, 2.0, 'limestone');
        this.floor(0, level + 3.9, 9.25, 25, 1.9, 'limestone');
      }
    }
    // Soglie/parapetti bassi lungo la corte reinterpretata: indicano il bordo senza fingere dettagli storici.
    for (const x of [-1.5, 1.8]) this.box(s, x, 4.82, 1.85, 0.1, 1.12, 12.6, 'metalLight');
    // Copertura non documentata: aperture lasciate in corrispondenza della corte reinterpretata.
    this.floor(-6.55, 8.1, 1.7, 10.1, 17, 'limestone');
    this.floor(8.6, 8.1, 1.7, 7.8, 17, 'limestone');
    this.floor(3.3, 8.1, 4.6, 3.0, 11.2, 'limestone');
    this.floor(0, 8.1, -5.65, 25, 2.0, 'limestone');
    this.floor(0, 8.1, 9.25, 25, 1.9, 'limestone');

    // Guscio perimetrale; le finestre esterne sono dettagli visivi e non colliders separati.
    for (const y of [1.5, 5.7]) {
      this.wall(0, y, 10.1, 25, 3, 0.3, 'wall');
      this.wall(-12.35, y, 1.7, 0.3, 3, 17, 'wall');
      this.wall(12.35, y, 1.7, 0.3, 3, 17, 'wall');
      this.wall(-8, y, -6.65, 8, 3, 0.3, 'wall');
      this.wall(8, y, -6.65, 8, 3, 0.3, 'wall');
    }

    // Ritmo delle finestre sulle facciate laterali, con cornici e zoccolatura.
    for (const side of [-1, 1]) {
      for (const z of [-4.9, -1.3, 2.4, 6.2, 9.2]) {
        this.sideWindow(side * 12.35, 2.0, z, side, { width: 1.55, height: 1.72, barred: z > 5 });
        this.sideWindow(side * 12.35, 5.95, z, side, { width: 1.55, height: 1.72 });
      }
      this.box(s, side * 12.52, 0.55, 1.7, 0.22, 1.05, 17, 'plinth');
    }

    // Pareti divisorie con vani porte ripetuti, per un percorso di gioco leggibile.
    for (const level of [0, 4.2]) {
      const cy = level + 1.5;
      for (const side of [-1, 1]) {
        const x = side * 4.7;
        for (const [z, depth] of [[-6.02, 0.86], [-2.2, 2.82], [2.6, 2.82], [7.845, 3.71]]) {
          this.wall(x, cy, z, 0.28, 3, depth, 'wall');
        }

        for (const z of [-4.6, 0.2, 5]) {
          const rx = side * 8.55;
          this.floor(rx, level + 0.06, z, 6.3, 4.45, 'floor');
          this.box(s, rx, level + 2.82, z, 6.3, 0.18, 4.45, 'limestone');
          this.wall(rx, level + 1.45, z - 2.15, 6.3, 2.9, 0.2, 'wall');
          this.wall(rx, level + 1.45, z + 2.15, 6.3, 2.9, 0.2, 'wall');
          this.wall(side * 11.58, level + 1.45, z, 0.18, 2.9, 4.3, 'wall');

          // Lavagna e fascia magnetica sobrie: aula generica, non un ambiente attribuito.
          this.box(s, rx, level + 2.0, z + 2.0, 2.5, 1.05, 0.13, 'frame');
          this.box(s, rx, level + 2.0, z + 1.91, 2.3, 0.88, 0.035, 'board');
          this.box(s, rx, level + 2.86, z + 1.87, 2.35, 0.07, 0.08, 'chalk');

          // Una sala è allestita come prova d'ensemble: la foto ufficiale del 2023 documenta
          // sedie, leggii, strumenti e finestre alte nella scuola, ma non ne prova la posizione in pianta.
          const ensembleRoom = level === 0 && side === -1 && z === -4.6;
          const multimediaRoom = level === 4.2 && side === -1 && z === -4.6;
          if (ensembleRoom) {
            // Due file di sedie orientate verso il direttore, lasciando un passaggio centrale.
            for (let row = 0; row < 3; row++) {
              for (let col = 0; col < 4; col++) {
                const cx = rx - 2.05 + col * 1.35 + (row === 1 ? 0.18 : 0);
                const cz = z - 1.15 + row * 1.25;
                this.box(s, cx, level + 0.58, cz, 0.52, 0.12, 0.5, 'woodLight');
                this.box(s, cx, level + 0.87, cz + 0.18, 0.5, 0.52, 0.1, 'woodLight');
                for (const dx of [-0.19, 0.19]) this.box(s, cx + dx, level + 0.29, cz, 0.055, 0.58, 0.055, 'metalLight');
                this.colliders.push({ x: cx, z: cz, w: 0.64, d: 0.62, level: 0 });
                // Leggio da orchestra: piano inclinato stilizzato su treppiede sottile.
                const sx = cx + (col % 2 ? 0.23 : -0.23), sz = cz - 0.37;
                this.box(s, sx, level + 1.12, sz, 0.42, 0.42, 0.07, 'black');
                this.box(s, sx, level + 0.68, sz + 0.03, 0.045, 0.86, 0.045, 'metal');
                this.box(s, sx - 0.13, level + 0.3, sz, 0.035, 0.58, 0.035, 'metal');
                this.box(s, sx + 0.13, level + 0.3, sz, 0.035, 0.58, 0.035, 'metal');
              }
            }
            // Due alte bucature reinterpretate sul muro di fondo, ispirate alla foto documentale.
            for (const wx of [rx - 1.35, rx + 1.35]) {
              this.box(s, wx, level + 1.88, z + 2.035, 0.98, 2.12, 0.035, 'glass');
              for (const dx of [-0.52, 0.52]) this.box(s, wx + dx, level + 1.88, z + 1.99, 0.08, 2.28, 0.08, 'frame');
              this.box(s, wx, level + 1.88, z + 1.98, 0.06, 2.16, 0.06, 'frame');
              this.box(s, wx, level + 1.8, z + 1.96, 0.98, 0.06, 0.08, 'frame');
            }
            // Armadio vetrato laterale come elemento secondario osservato nella stessa inquadratura.
            this.box(s, rx - 2.45, level + 1.1, z + 1.92, 1.12, 2.05, 0.18, 'frame');
            this.box(s, rx - 2.45, level + 1.1, z + 1.81, 0.94, 1.72, 0.035, 'glass');
            for (let i = 0; i < 4; i++) this.box(s, rx - 2.45, level + 0.45 + i * 0.37, z + 1.78, 0.88, 0.045, 0.12, 'woodLight');
          } else {
            for (let row = 0; row < 2; row++) {
              for (let col = 0; col < 3; col++) {
                const dx = rx + (col - 1) * 1.72;
                const dz = z + (row - 0.5) * 1.26;
                this.wall(dx, level + 0.78, dz, 0.92, 0.14, 0.58, 'woodLight');
                for (const legX of [-0.37, 0.37]) {
                  for (const legZ of [-0.2, 0.2]) this.wall(dx + legX, level + 0.43, dz + legZ, 0.08, 0.75, 0.08, 'wood');
                }
                this.wall(dx, level + 0.48, dz + 0.55, 0.55, 0.48, 0.48, 'navy');
                this.box(s, dx, level + 1.0, dz - 0.48, 0.72, 0.08, 0.28, 'wood');
              }
            }
          }
        }
      }

      // Cornici, bacheche e fasce basse del corridoio.
      for (const side of [-1, 1]) {
        this.box(s, side * 4.52, level + 0.72, 1.68, 0.055, 0.16, 15.4, 'red');
        for (const z of [-2.2, 2.6, 7.8]) {
          const pillar = this.box(s, side * 4.25, level + 1.58, z, 0.18, 3, 0.18, 'red');
          pillar.userData.decorative = true;
        }
      }
      // Evitiamo targhe in asse al corridoio: i prompt contestuali sulle porte identificano già i varchi.
    }

    // Colonne e luci sobrie nel vestibolo; niente pannelli sospesi davanti al varco.
    for (const x of [-3.4, 3.4]) {
      this.box(s, x, 2.8, -1.8, 0.14, 2.8, 0.14, 'limestone');
      this.box(s, x, 3.4, 2.5, 0.14, 2.8, 0.14, 'limestone');
    }
    for (const z of [-3.6, 1.6, 6.7]) {
      this.box(s, 0, 3.72, z, 1.25, 0.08, 0.36, 'warmLight');
    }
  }

  buildStaircase() {
    const s = this.scene;
    const steps = 12;
    const tread = 0.65;
    const rise = 0.35;
    for (let i = 0; i < steps; i++) {
      const z = -3.6 + i * tread;
      const y = 0.1 + i * rise;
      this.box(s, 3.3, y + 0.07, z, 2.7, 0.14, tread - 0.03, i % 2 ? 'limestone' : 'woodLight');
      this.box(s, 3.3, y + 0.22, z + tread / 2 - 0.04, 2.7, 0.3, 0.1, 'plinth');
      for (const x of [1.98, 4.62]) {
        if (i % 2 === 0) this.box(s, x, y + 0.75, z, 0.1, 1.25, 0.1, 'metalLight');
      }
    }
    for (const x of [1.98, 4.62]) {
      const rail = this.box(s, x, 2.67, -0.05, 0.12, 0.14, 8.2, 'wood');
      rail.rotation.x = -Math.atan(4.2 / 7.2);
    }
    // Pianerottoli pieni alle due quote: il percorso resta continuo e leggibile.
    this.box(s, 3.3, 0.15, -4.0, 3.3, 0.18, 1.1, 'limestone');
    this.box(s, 3.3, 4.35, 4.15, 3.3, 0.18, 1.4, 'limestone');
    this.interact.push({ type: 'stairs', name: 'Scala per il piano superiore', x: 3.3, z: -0.2 });
  }

  buildCampusContext() {
    const s = this.scene;
    // L'ortofoto mostra il complesso come anello attorno a una corte; qui è rappresentato
    // in forma NES semplificata, oltre il blocco interno giocabile.
    const wing = (x, z, width, depth, side) => {
      this.box(s, x, 3.85, z, width, 7.7, depth, 'wall');
      this.box(s, x, 0.56, z, width + 0.08, 1.12, depth, 'plinth');
      this.box(s, x, 7.0, z, width + 0.1, 0.32, depth, 'red');
      this.box(s, x, 7.48, z, width + 0.2, 0.62, depth + 0.15, 'roof');
      // Stringa ripetuta di aperture: ritmo visibile dalle strade laterali.
      const count = Math.max(5, Math.floor(depth / 5.2));
      for (let i = 0; i < count; i++) {
        const wz = z - depth / 2 + 2.9 + i * ((depth - 5.8) / Math.max(1, count - 1));
        this.sideWindow(x + side * (width / 2 + 0.12), 2.0, wz, side, { width: 1.65, height: 1.8, barred: true });
        this.sideWindow(x + side * (width / 2 + 0.12), 5.2, wz, side, { width: 1.65, height: 1.8 });
        this.box(s, x + side * (width / 2 + 0.22), 3.8, wz, 0.16, 6.2, 0.14, 'plasterLight');
      }
      for (const zSide of [-1, 1]) {
        this.box(s, x + zSide * (width / 2 - 0.12), 3.8, z + side * (depth / 2 - 0.2), 0.16, 7.6, 0.3, 'limestone');
      }
    };

    // Ali longitudinali ricavate dall'impronta OSM e controllate sull'ortofoto.
    wing(-35.5, 43.0, 13.0, 59.0, -1);
    wing(27.5, 46.0, 15.0, 61.0, 1);
    // Corpi di collegamento alle due ali: sagoma semplificata, non ricostruzione metrica.
    this.box(s, -19.4, 3.75, 14.8, 12.4, 7.5, 6.2, 'wall');
    this.box(s, -19.4, 7.0, 14.8, 12.5, 0.34, 6.3, 'red');
    this.box(s, 16.2, 3.75, 16.0, 11.8, 7.5, 5.0, 'wall');
    this.box(s, 16.2, 7.0, 16.0, 11.9, 0.34, 5.2, 'red');

    // Corpo meridionale e tetto piano con file di pannelli fotovoltaici (visibili dall'alto).
    this.box(s, -3.0, 3.2, 79.0, 67.0, 6.4, 7.0, 'wall');
    this.box(s, -3.0, 0.52, 79.0, 67.2, 1.04, 7.2, 'plinth');
    this.box(s, -3.0, 6.52, 79.0, 67.3, 0.28, 7.2, 'red');
    this.box(s, -3.0, 6.88, 79.0, 67.5, 0.48, 7.5, 'roof');
    for (let i = 0; i < 8; i++) {
      const panel = this.box(s, -26 + i * 6.2, 7.18, 79.0, 4.7, 0.08, 2.2, i % 2 ? 'glass' : 'navy');
      panel.rotation.x = -0.03;
    }

    // Esedra semicircolare del cortile, evocata con segmenti a faccette invece di una scatola.
    const arc = new THREE.Group();
    arc.position.set(-3.0, 0, 26.5);
    s.add(arc);
    for (let i = 0; i < 9; i++) {
      const angle = Math.PI + i * Math.PI / 8;
      const x = Math.cos(angle) * 8.8;
      const z = Math.sin(angle) * 8.8;
      const block = this.box(arc, x, 3.45, z, 3.05, 6.9, 0.55, 'plasterLight');
      block.rotation.y = -angle;
    }
    this.box(arc, 0, 6.95, 0, 18.0, 0.28, 1.0, 'red');
    this.box(arc, 0, 7.28, 0, 18.2, 0.38, 1.1, 'roof');

    // Campi sportivi: linee e colori ispirati all'ortofoto, solo come contesto visivo.
    this.floor(-6.0, 0.02, 48.0, 27.0, 18.0, 'courtRed');
    this.floor(-6.0, 0.04, 48.0, 23.0, 14.0, 'courtGreen');
    for (const x of [-17.5, 5.5]) this.box(s, x, 0.08, 48, 0.12, 0.025, 14, 'white');
    for (const z of [41.0, 48.0, 55.0]) this.box(s, -6.0, 0.08, z, 23.0, 0.025, 0.12, 'white');
    this.box(s, -6.0, 0.09, 48.0, 0.12, 0.025, 14, 'white');
    this.floor(12.0, 0.02, 49.5, 14.0, 22.0, 'courtRed');
    this.floor(12.0, 0.04, 49.5, 11.0, 19.0, 'courtGreen');
    for (const x of [6.5, 17.5]) this.box(s, x, 0.08, 49.5, 0.1, 0.025, 19.0, 'white');
    for (const z of [40.0, 49.5, 59.0]) this.box(s, 12.0, 0.08, z, 11.0, 0.025, 0.1, 'white');
    this.box(s, 12.0, 1.1, 49.5, 0.08, 2.0, 19.0, 'metalLight');

    // Recinzioni verdi e aiuole sul perimetro sud e lungo i lati, come viste da Street View.
    this.addFenceLine(-24, 24.0, -24, 73.0, 'metal');
    this.addFenceLine(20, 24.0, 20, 73.0, 'metalLight');
    this.addFenceLine(-24, 73.0, 19.0, 73.0, 'metal');
    for (const x of [-22, -19, 18, 21]) {
      this.addPine(x, 28 + (x > 0 ? 4 : 0), 0.92);
      this.box(s, x, 0.55, 36, 1.1, 1.1, 1.3, 'hedge');
    }
  }

  buildExterior() {
    const s = this.scene;
    s.background = new THREE.Color(0x8bc7da);
    s.fog = new THREE.Fog(0x8bc7da, 64, 155);
    const sun = new THREE.DirectionalLight(0xffe4b0, 2.0);
    sun.position.set(-18, 28, -20);
    sun.castShadow = false;
    s.add(sun);
    s.add(new THREE.HemisphereLight(0xc2e5f2, 0x68533d, 1.7));

    // Suolo esterno e asse stradale di Via d'Aragona.
    this.floor(0, -0.27, 17, 128, 124, 'grass');
    this.floor(0, -0.16, 0, 74, 43, 'pavement');
    this.floor(0, -0.11, -15.3, 68, 8.5, 'road');
    this.floor(0, -0.03, -9.75, 55, 2.1, 'pavement');
    this.floor(0, -0.04, -20.25, 68, 1.25, 'pavement');
    for (let i = 0; i < 8; i++) this.box(s, -21.0 + i * 0.62, -0.005, -10.28, 0.35, 0.035, 2.0, 'white');
    // Cordoli e giunti del marciapiede.
    this.box(s, 0, 0.02, -10.82, 55, 0.16, 0.24, 'limestone');
    for (let x = -26; x < 27; x += 2.4) this.box(s, x, 0.055, -10.5, 0.035, 0.012, 1.4, 'plinth');

    this.buildFacade();
    this.buildMainShell();
    this.buildStaircase();
    this.buildCampusContext();

    // Giardino d'ingresso: pini mediterranei, siepi basse, seduta e illuminazione pubblica.
    for (const x of [-11.5, 11.5]) {
      this.addPine(x, -11.2, 1.0);
      this.box(s, x, 0.42, -11.2, 3.1, 0.84, 2.6, 'hedge');
      this.box(s, x, 0.9, -11.2, 3.2, 0.12, 2.7, 'limestone');
    }
    for (const x of [-8.0, 8.0]) {
      this.box(s, x, 0.38, -12.1, 3.6, 0.76, 0.7, 'hedge');
      this.box(s, x, 0.84, -12.1, 3.8, 0.12, 0.86, 'limestone');
      this.box(s, x, 0.4, -13.1, 1.8, 0.28, 0.48, 'wood');
      this.box(s, x, 0.68, -13.1, 1.9, 0.12, 0.55, 'woodLight');
    }
    this.addPalm(-17.0, -10.6, 0.95);
    this.addPalm(17.0, -10.6, 0.95);
    for (const x of [-23, -18, 18, 23]) this.addLamp(x, -14.5);

    // Una recinzione si vede sui lati e sul fronte del cortile, non davanti all'ingresso.
    this.addFenceLine(-22.5, -9.1, -22.5, 13.8, 'metal');
    this.addFenceLine(22.5, -9.1, 22.5, 13.8, 'metal');
    this.addFenceLine(-22.5, 13.8, -15.0, 13.8, 'metal');
    this.addFenceLine(15.0, 13.8, 22.5, 13.8, 'metal');

    // Isola segnaletica e dissuasori ai margini del passaggio pedonale.
    for (const x of [-20.8, -19.0, 19.0, 20.8]) {
      this.box(s, x, 0.45, -9.85, 0.18, 0.9, 0.18, 'metalLight');
      this.box(s, x, 0.47, -9.85, 0.2, 0.24, 0.2, 'red');
    }
  }

  build() {
    this.buildExterior();
    // Porte interne. I nomi restano generici per non assegnare funzioni non documentate.
    for (const level of [0, 4.2]) {
      for (const side of [-1, 1]) {
        for (const z of [-4.6, 0.2, 5]) {
          this.door(side * 4.7, level, z, Math.PI / 2, level ? 'Aula del piano superiore' : 'Aula', null, 1.3, 2.16);
        }
      }
    }
    this.flushInstances();
  }

  closest(x, z, max = 2.5) {
    let best = null;
    let distance = max;
    for (const item of this.interact) {
      const current = Math.hypot(x - item.x, z - item.z);
      if (current < distance) {
        best = item;
        distance = current;
      }
    }
    return best;
  }

  update(dt) {
    for (const item of this.interact) {
      if (item.type !== 'door' || !item.leaf) continue;
      const target = item.open ? item.openAngle : 0;
      item.leaf.rotation.y += (target - item.leaf.rotation.y) * Math.min(1, dt * 8);
    }
  }
}
