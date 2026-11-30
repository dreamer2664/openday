import * as T from 'three';
import { Broadcast } from './broadcast.js';
import { CourtFX } from './effects.js';
import { heldDepth, landingSpot } from './rules.js';
import { PixelBench } from './billboards.js';
import { canvas, seed } from '../world/art.js';
import { texture, Batch } from '../world/materials.js';
import { BALLERS } from './roster.js';
import { BallerRaster } from './raster.js';
import { possessionPins } from './contact.js';
import { COURT, clock } from './match.js';
import { SH, ART_SCALE, BODY_UNITS, clamp, TAU } from './motion.js';
const floorW = 32,
  floorD = 18,
  px = 36,
  cream = '#fff0c5',
  navy = '#192c3b',
  teal = '#286e70',
  red = '#be5947';
function inkCanvas(w, h, fn) {
  if (w > 256) return texture(canvas(w, h, fn));
  const dst = document.createElement('canvas');
  dst.width = w;
  dst.height = h;
  const c = dst.getContext('2d', { willReadFrequently: true });
  c.imageSmoothingEnabled = false;
  fn(c, w, h);
  return texture(dst);
}
function parquet() {
  return inkCanvas(floorW * px, floorD * px, (c, W, H) => {
    const rng = seed(223),
      colors = ['#e6bb83', '#ddb07b', '#ebc18b', '#e3b681', '#ddb17e', '#e6bd87', '#eac38f'];
    c.fillStyle = navy;
    c.fillRect(0, 0, W, H);
    const X = (x) => (x + floorW / 2) * px,
      Y = (z) => (z + floorD / 2) * px;
    for (let y = Y(-7.5); y < Y(7.5); y += 10) {
      for (let x = X(-14) - (y % 3) * 24; x < X(14); ) {
        const w = Math.floor(28 + rng() * 67),
          l = Math.max(X(-14), x),
          r = Math.min(X(14), x + w);
        c.fillStyle = colors[Math.floor(rng() * colors.length)];
        c.fillRect(l, y, r - l, 10);
        c.fillStyle = 'rgba(104,64,41,.19)';
        c.fillRect(l, y, r - l, 1);
        c.fillRect(l, y, 1, 10);
        for (let j = 0; j < 3; j++) {
          const xx = l + rng() * (r - l);
          c.fillStyle = j % 2 ? 'rgba(248,223,172,.34)' : 'rgba(114,76,53,.13)';
          c.fillRect(xx | 0, (y + 2 + rng() * 7) | 0, Math.min(r - xx, 4 + rng() * 17) | 0, 1);
        }
        x += w;
      }
    }
    c.save();
    c.translate(X(0), Y(0));
    c.scale(px, px);
    c.lineWidth = 0.092;
    c.strokeStyle = cream;
    c.fillStyle = teal;
    c.strokeRect(-14, -7.5, 28, 15);
    c.beginPath();
    c.moveTo(0, -7.5);
    c.lineTo(0, 7.5);
    c.stroke();
    for (const sign of [-1, 1]) {
      c.save();
      c.scale(sign, 1);
      c.fillStyle = sign > 0 ? '#387b78' : '#ac5b49';
      c.fillRect(8.2, -2.45, 5.8, 4.9);
      c.fillStyle = 'rgba(255,234,190,.08)';
      for (let j = 0; j < 5; j++) c.fillRect(8.24 + j * 1.16, -2.42, 0.5, 4.84);
      c.strokeRect(8.2, -2.45, 5.8, 4.9);
      c.beginPath();
      c.arc(8.2, 0, 1.8, Math.PI / 2, Math.PI * 1.5);
      c.stroke();
      c.setLineDash([0.18, 0.15]);
      c.beginPath();
      c.arc(8.2, 0, 1.8, -Math.PI / 2, Math.PI / 2);
      c.stroke();
      c.setLineDash([]);
      const r = COURT.three,
        side = 6.6,
        angle = Math.asin(side / r),
        cut = COURT.rim - Math.sqrt(r * r - side * side);
      c.beginPath();
      c.moveTo(14, -side);
      c.lineTo(cut, -side);
      c.arc(COURT.rim, 0, r, Math.PI + angle, Math.PI - angle, true);
      c.lineTo(14, side);
      c.stroke();
      c.beginPath();
      c.arc(COURT.rim, 0, 1.25, Math.PI / 2, 1.5 * Math.PI);
      c.stroke();
      for (let j = 0; j < 4; j++)
        for (const s of [-1, 1]) {
          c.fillStyle = cream;
          c.fillRect(9.05 + j * 0.97, s * 2.47 - 0.055, 0.09, 0.15);
        }
      c.restore();
    }
    c.fillStyle = navy;
    c.beginPath();
    c.arc(0, 0, 1.83, 0, TAU);
    c.fill();
    c.stroke();
    c.fillStyle = teal;
    c.beginPath();
    c.arc(0, 0, 1.54, 0, TAU);
    c.fill();
    c.restore();
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = cream;
    c.font = '45px "Press Start 2P", monospace';
    c.fillText('C', X(0), Y(-0.08));
    c.font = '8px "Press Start 2P",monospace';
    c.fillText('H O O P S', X(0), Y(0.85));
    for (const s of [-1, 1]) {
      c.font = '12px "Press Start 2P", monospace';
      c.fillStyle = '#e8bb77';
      c.fillText('C A S A R D I   /   A T H L E T I C   C L U B', X(0), Y(s * 8.1));
      c.font = '10px "Press Start 2P",monospace';
      c.fillStyle = '#617f81';
      for (const x of [-10, 10]) c.fillText('◆  8 - B I T  ◆', X(x), Y(s * 8.11));
    }
    c.save();
    c.beginPath();
    c.rect(X(-14), Y(-7.5), 28 * px, 15 * px);
    c.clip();
    for (let i = 0; i < 10; i++) {
      let x = X(-19 + i * 3.48);
      c.fillStyle = 'rgba(255,245,205,.10)';
      c.beginPath();
      c.moveTo(x, Y(-7.5));
      c.lineTo(x + 34, Y(-7.5));
      c.lineTo(x + 140, Y(7.5));
      c.lineTo(x + 106, Y(7.5));
      c.fill();
    }
    c.restore();
  });
}
function banner(text, fg, bg, sub = '') {
  return inkCanvas(320, 64, (c) => {
    c.fillStyle = bg;
    c.fillRect(0, 0, 320, 64);
    for (let i = 0; i < 8; i++) {
      c.fillStyle = i % 2 ? '#344553' : '#384d55';
      c.fillRect(i * 13 - 20, 0, 3, 64);
    }
    c.fillStyle = fg;
    c.fillRect(5, 6, 30, 2);
    c.fillRect(285, 54, 30, 2);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = `${Math.min(19, Math.floor(285 / text.length))}px "Press Start 2P",monospace`;
    c.fillText(text, 160, sub ? 25 : 33);
    if (sub) {
      c.font = '7px "Press Start 2P",monospace';
      c.fillText(sub, 160, 48);
    }
  });
}
function shoeShadow() {
  return inkCanvas(32, 16, (c) => {
    c.fillStyle = '#31383e';
    for (const [y, w] of [
      [4, 16],
      [5, 24],
      [6, 28],
      [7, 30],
      [8, 30],
      [9, 26],
      [10, 22],
      [11, 14],
    ])
      c.fillRect((32 - w) / 2, y, w, 1);
  });
}
function ballArt() {
  return inkCanvas(24, 24, (c) => {
    const rows = [8, 12, 16, 18, 20, 20, 22, 22, 22, 22, 22, 22, 20, 20, 18, 16, 12, 8];
    for (let j = 0; j < rows.length; j++) {
      let w = rows[j],
        x = (24 - w) / 2;
      c.fillStyle = '#402e36';
      c.fillRect(x, j + 3, w, 1);
      if (j > 0 && j < 17) {
        c.fillStyle = j < 6 ? '#ffc270' : j < 12 ? '#f89442' : '#cf6030';
        c.fillRect(x + 1, j + 3, w - 2, 1);
      }
    }
    c.fillStyle = '#664038';
    c.fillRect(11, 3, 2, 18);
    for (let j = 0; j < 17; j++) {
      const x = 4 + Math.round(3 * Math.sin((j / 16) * Math.PI));
      c.fillRect(x, j + 4, 1, 1);
      c.fillRect(24 - x - 1, j + 4, 1, 1);
    }
    c.fillRect(2, 11, 20, 1);
    c.fillStyle = '#ffe39b';
    c.fillRect(6, 7, 3, 2);
  });
}
function rim(scene, d, material) {
  const support = new T.Group(),
    batch = new Batch(support, material);
  scene.add(support);
  const x = d * COURT.rim,
    by = COURT.y,
    pole = d * 14.56;
  batch.box('ink', pole, 0.3, 0, 0.98, 0.6, 1.3, '#213d4b');
  batch.box('ink', pole, 1.65, 0, 0.26, 2.9, 0.32, '#35535b');
  batch.box(
    'ink',
    (pole + d * COURT.board) / 2,
    3.61,
    0,
    Math.abs(pole - d * COURT.board),
    0.145,
    0.16,
    '#758b8b',
  );
  const br = d * COURT.board;
  for (const s of [-1, 1]) {
    batch.box('ink', br, 3.49, s * 0.96, 0.078, 1.17, 0.075, cream);
    batch.box('ink', br, 3.49 + s * 0.58, 0, 0.078, 0.07, 1.98, cream);
    batch.box('ink', br - d * 0.052, 3.33, s * 0.3, 0.026, 0.47, 0.035, '#f4e8d4');
    batch.box('ink', br - d * 0.052, 3.33 + s * 0.224, 0, 0.026, 0.035, 0.63, '#f4e8d4');
  }
  const board = new T.Mesh(
    new T.BoxGeometry(0.045, 1.12, 1.89),
    new T.MeshBasicMaterial({
      color: 0x8bc2c1,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
    }),
  );
  board.position.set(br, 3.49, 0);
  support.add(board);
  batch.box('ink', d * (COURT.board - 0.16), by, 0, 0.23, 0.07, 0.24, '#c15936');
  const group = new T.Group();
  group.position.set(x, by, 0);
  scene.add(group);
  const ring = new T.Mesh(
    new T.TorusGeometry(COURT.r, 0.043, 6, 20),
    new T.MeshBasicMaterial({ color: 0xff7844 }),
  );
  ring.rotation.x = Math.PI / 2;
  group.add(ring);
  const arr = [];
  for (let i = 0; i < 12; i++) {
    const p = (j, r, y) => [r * Math.cos((j * TAU) / 12), y, r * Math.sin((j * TAU) / 12)];
    const a = p(i, 0.3, -0.028),
      b = p(i + 0.5, 0.24, -0.22),
      c = p(i, 0.18, -0.47),
      e = p(i + 1, 0.18, -0.47),
      q = p(i + 1, 0.3, -0.028);
    arr.push(...a, ...b, ...q, ...b, ...b, ...c, ...b, ...e, ...c, ...e);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(arr, 3));
  const net = new T.LineSegments(geo, new T.LineBasicMaterial({ color: 0xffefd4 }));
  group.add(net);
  const clockBoard = new T.Mesh(
    new T.PlaneGeometry(0.96, 0.48),
    new T.MeshBasicMaterial({ map: inkCanvas(32, 16, () => {}), side: T.DoubleSide }),
  );
  clockBoard.rotation.y = -d * Math.PI * 0.34;
  clockBoard.position.set(br, 4.43, 0);
  scene.add(clockBoard);
  batch.finish();
  return { support, group, net, clockBoard, rest: new Float32Array(arr) };
}
// A single alpha-tested batch of little seated spectators — no photo or external sheet.
function stands(scene, seats) {
  const rng = seed(608),
    shirts = [
      '#347775',
      '#ba614a',
      '#dec58d',
      '#846782',
      '#426778',
      '#829c84',
      '#dd9364',
      '#456085',
    ],
    faces = ['#b88063', '#cf9872', '#986749', '#dda781'],
    hair = ['#40383c', '#74503c', '#4a4045', '#a99b83'];
  const tex = inkCanvas(32 * 22, 32, (c) => {
    for (let i = 0; i < 32; i++) {
      const x = i * 22,
        sh = shirts[i % 8],
        sk = faces[(i * 3) % 4],
        hr = hair[(i * 5) % 4];
      const f = (a, b, w, h, col) => {
        c.fillStyle = col;
        c.fillRect(x + a, b, w, h);
      };
      f(4, 21, 13, 4, '#283d4a');
      f(4, 25, 4, 5, '#354857');
      f(13, 24, 4, 6, '#304554');
      f(3, 29, 5, 2, '#c5c5af');
      f(13, 29, 6, 2, '#c5c5af');
      f(4, 13, 13, 9, sh);
      f(6, 11, 9, 11, sh);
      f(8, 10, 5, 3, sk);
      f(6, 3, 10, 5, sk);
      f(7, 6, 8, 5, sk);
      f(6, 2, 9, 3, hr);
      f(5, 3, 2, 4, hr);
      f(9, 6, 1, 1, '#413a3c');
      f(13, 6, 1, 1, '#413a3c');
      f(10, 9, 3, 1, '#946b59');
      if ((i % 16) % 3 === 0) {
        f(5, 1, 10, 2, sh);
        f(9, 3, 8, 1, sh);
      }
      if (i % 4 === 1) {
        f(9, 6, 6, 1, hr);
        f(9, 7, 2, 1, hr);
        f(13, 7, 2, 1, hr);
      }
      if ((i % 16) % 5 === 2) {
        f(6, 11, 9, 2, '#edc78d');
        f(8, 13, 2, 6, '#d9af76');
      }
      if (i >= 16 || (i % 16) % 3 === 0) {
        f(2, 11, 3, 6, sh);
        f(2, 8, 2, 5, sk);
        f(2, 6, 3, 3, sk);
        f(16, 11, 3, 5, sh);
        f(18, 7, 2, 6, sk);
        f(17, 6, 3, 2, sk);
      } else {
        f(3, 16, 3, 5, sk);
        f(5, 19, 4, 2, sk);
        f(15, 16, 3, 4, sk);
        f(12, 17, 4, 2, sk);
      }
    }
  });
  const pos = [],
    uv = [],
    idx = [];
  for (const [x, y, z, w, h] of seats) {
    const j = Math.floor(rng() * 16),
      u0 = (j * 22 + 0.2) / (32 * 22),
      u1 = (j * 22 + 21.8) / (32 * 22),
      i = pos.length / 3;
    pos.push(x - w / 2, y, z, x + w / 2, y, z, x + w / 2, y + h, z, x - w / 2, y + h, z);
    uv.push(u0, 0, u1, 0, u1, 1, u0, 1);
    idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  const mesh = new T.Mesh(
    g,
    new T.MeshBasicMaterial({ map: tex, alphaTest: 0.5, side: T.DoubleSide }),
  );
  scene.add(mesh);
  const base = g.attributes.position.array.slice(),
    baseUV = g.attributes.uv.array.slice();
  let step = -100;
  return {
    mesh,
    update(now, until) {
      const tick = now < until ? Math.floor(now * 13) : -1;
      if (tick === step) return;
      step = tick;
      const p = g.attributes.position,
        u = g.attributes.uv;
      for (let j = 0; j < seats.length; j++) {
        const wave = tick < 0 ? 0 : Math.max(0, Math.sin(tick * 0.68 + seats[j][0] * 0.72)),
          off = wave > 0.1 ? 0.5 : 0;
        for (let k = j * 4; k < j * 4 + 4; k++) {
          p.setY(k, base[k * 3 + 1] + wave * 0.17);
          u.setX(k, baseUV[k * 2] + off);
        }
      }
      p.needsUpdate = u.needsUpdate = true;
    },
  };
}
function courtScene() {
  const scene = new T.Scene();
  scene.background = new T.Color('#506e78');
  scene.fog = new T.Fog('#718783', 31, 58);
  const sky = new T.HemisphereLight(0xfff1d4, 0x9ba8b5, 2.05),
    sun = new T.DirectionalLight(0xffedcb, 1.63);
  sun.position.set(-9, 16, 8);
  scene.add(sky, sun);
  const mat = { ink: new T.MeshLambertMaterial({ vertexColors: true }) },
    batch = new Batch(scene, mat);
  const box = (x, y, z, w, h, d, color) => batch.box('ink', x, y, z, w, h, d, color);
  const floor = new T.Mesh(
    new T.PlaneGeometry(floorW, floorD),
    new T.MeshBasicMaterial({ map: parquet() }),
  );
  floor.material.map.minFilter = T.LinearMipMapLinearFilter;
  floor.material.map.generateMipmaps = true;
  floor.material.map.needsUpdate = true;
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);
  box(0, -0.16, 0, 41, 0.26, 27, '#557c79');
  box(0, 4.8, -11.7, 42, 9.6, 0.22, '#abc1b3');
  for (const side of [-1, 1]) box(side * 19.7, 3.8, -1.8, 0.23, 7.6, 20, '#527a79');
  box(0, 2.29, -11.53, 40, 0.22, 0.22, '#dba864');
  box(0, 1.04, -11.48, 40, 2.05, 0.28, '#365c62');
  // North-light clerestory and painted steel mullions; static batches, not individual draws.
  for (let i = -8; i <= 8; i++) {
    const xx = i * 2.48;
    box(xx, 6.25, -11.5, 2.21, 2.72, 0.11, '#b9ddcf');
    box(xx - 0.53, 6.42, -11.427, 1.03, 2.22, 0.017, '#d8e7c6');
    box(xx - 0.97, 7.08, -11.404, 0.08, 0.75, 0.018, '#f3edc3');
    box(xx, 6.25, -11.392, 0.054, 2.72, 0.04, '#658d8a');
    box(xx, 6.22, -11.39, 2.19, 0.058, 0.045, '#6b9491');
    box(xx + 1.17, 4.75, -11.03, 0.13, 9.5, 0.19, '#5d8180');
  }
  box(0, 7.76, -11.3, 41, 0.18, 0.45, '#557270');
  box(0, 4.77, -11.22, 40, 0.11, 0.42, '#7f9c90');
  const rng = seed(606),
    seats = [];
  for (let tier = 0; tier < 3; tier++) {
    const z = -8.7 - tier * 0.85,
      y = 0.29 + tier * 0.46;
    box(0, y - 0.14, z, 33, 0.32, 0.93, '#986c54');
    box(0, y + 0.06, z + 0.09, 33, 0.1, 0.72, ['#c69b71', '#c69666', '#c59770'][tier]);
    for (let i = 0; i < 52; i++) {
      if (rng() < 0.24 || i % 13 === 6) continue;
      seats.push([
        -16 + i * 0.63 + (rng() - 0.5) * 0.11,
        y + 0.06,
        z + 0.28,
        0.63,
        0.96 + rng() * 0.16,
      ]);
    }
  }
  const crowd = stands(scene, seats);
  function placard(tex, x, y, z, w, h) {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex }));
    m.position.set(x, y, z);
    scene.add(m);
    return m;
  }
  for (const s of [-1, 1]) {
    placard(
      banner(
        s > 0 ? 'CASARDI' : 'BARLETTA',
        s > 0 ? '#f5bf70' : '#f1deaa',
        s > 0 ? '#264c55' : '#975449',
        'ATHLETIC CLUB   /   EST. 8-BIT',
      ),
      s * 9.5,
      3.43,
      -10.93,
      7.6,
      1.45,
    );
    for (let i = 0; i < 4; i++) {
      box(s * (13.7 + i * 0.91), 3.65, -11.19, 0.64, 1.59, 0.085, i % 2 ? '#c6825a' : '#456f73');
      box(s * (13.7 + i * 0.91), 3.42, -11.13, 0.48, 0.115, 0.036, '#edd7a2');
    }
  }
  // Near edge of the spectator section: scorer's table and painted enamel sideline panels.
  for (const [x, label, bg] of [
    [-12.6, '8-BIT / CLUB', '#284c57'],
    [-7.8, 'CASARDI', '#a45141'],
    [-2.9, 'PALESTRA', '#284c57'],
    [2.0, 'BARLETTA', '#a45141'],
    [6.9, 'OPEN GYM', '#284c57'],
    [11.8, 'HOOPS  /  01', '#a45141'],
  ]) {
    box(x, 0.39, -7.86, 4.63, 0.77, 0.22, '#294553');
    placard(banner(label, '#ffe1a7', bg), x, 0.4, -7.734, 4.55, 0.62);
  }
  for (const d of [-1, 1]) {
    for (const z of [-6.7, -4.6, -2.5, -0.4, 1.7, 3.8, 5.9]) {
      box(d * 17.7, 1.03, z, 0.2, 2.1, 1.94, '#315866');
      box(d * 17.6, 2.03, z, 0.055, 0.07, 1.88, '#dda76c');
    }
    box(d * 17.81, 3, -0.3, 0.18, 2, 15.3, '#8faaa0');
  }
  const scoreTex = inkCanvas(256, 70, () => {});
  const boardFace = placard(scoreTex, 0, 3.55, -10.9, 6.5, 1.77);
  const hoops = [rim(scene, -1, mat), rim(scene, 1, mat)];
  batch.finish();
  return { scene, hoops, scoreTex, crowd, boardFace };
}
function shellMarker(tone) {
  return inkCanvas(48, 24, (c) => {
    c.fillStyle = tone;
    for (const [y, l, r] of [
      [4, 13, 35],
      [5, 7, 41],
      [6, 4, 44],
      [7, 3, 45],
      [8, 2, 46],
      [9, 2, 46],
      [10, 2, 46],
      [11, 3, 45],
      [12, 4, 44],
      [13, 6, 42],
      [14, 9, 39],
      [15, 14, 34],
    ]) {
      if (y === 4 || y === 15) c.fillRect(l, y, r - l, 1);
      else {
        c.fillRect(l, y, 2, 1);
        c.fillRect(r - 2, y, 2, 1);
      }
    }
  });
}
export class CourtView {
  constructor(renderer) {
    this.renderer = renderer;
    const gl = renderer.getContext(),
      info = gl.getExtension('WEBGL_debug_renderer_info');
    this.software =
      info &&
      /swiftshader|llvmpipe|software rasterizer|softpipe/i.test(
        gl.getParameter(info.UNMASKED_RENDERER_WEBGL),
      );
    Object.assign(this, courtScene());
    this.camera = new T.OrthographicCamera(-12, 12, 7, -7, 0.1, 90);
    this.shoe = shoeShadow();
    const marks = [
      shellMarker('#b5f1c3'),
      shellMarker('#f6946d'),
      inkCanvas(48, 24, (c) => {
        c.fillStyle = '#ffcb67';
        for (const [x, y, w, h] of [
          [4, 11, 11, 2],
          [33, 11, 11, 2],
          [22, 3, 3, 5],
          [22, 16, 3, 5],
          [20, 10, 6, 4],
        ])
          c.fillRect(x, y, w, h);
      }),
      inkCanvas(48, 24, (c) => {
        c.fillStyle = '#ffde85';
        for (let j = 0; j < 14; j++) {
          const t = (j * TAU) / 14;
          c.fillRect(Math.round(22 + 20 * Math.cos(t)), Math.round(10 + 8 * Math.sin(t)), 4, 2);
        }
      }),
    ];
    this.footMap = inkCanvas(240, 24, (c) => {
      c.globalAlpha = 0.37;
      c.drawImage(this.shoe.image, 0, 0, 48, 24);
      c.globalAlpha = 0.94;
      marks.forEach((m, i) => c.drawImage(m.image, (i + 1) * 48, 0, 48, 24));
    });
    this.shoe.dispose();
    marks.forEach((m) => m.dispose());
    this.actors = [];
    this.fx = new CourtFX(this.scene);
    this.temp = new T.Vector3();
    this.ball = new T.Sprite(
      new T.SpriteMaterial({
        map: ballArt(),
        alphaTest: 0.45,
        transparent: false,
        depthWrite: true,
      }),
    );
    this.ball.scale.set(0.46, 0.46, 1);
    this.ball.renderOrder = 0;
    this.tick = new T.Sprite(
      new T.SpriteMaterial({
        map: inkCanvas(14, 10, (c) => {
          c.fillStyle = navy;
          c.fillRect(1, 1, 12, 4);
          c.fillRect(3, 4, 8, 3);
          c.fillRect(5, 7, 4, 2);
          c.fillStyle = '#e6ff96';
          c.fillRect(2, 2, 10, 2);
          c.fillRect(4, 4, 6, 2);
          c.fillRect(6, 6, 2, 2);
        }),
        depthWrite: false,
      }),
    );
    this.tick.scale.set(0.46, 0.32, 1);
    this.scene.add(this.ball, this.tick);
    this.cx = 0;
    this.cz = 0;
    this.lastScore = '';
    this.zoom = 1;
    this.t = 0;
  }
  roster(s, nes = true) {
    this.fx.reset();
    this.bench?.dispose();
    this.bench = new PixelBench(this.scene, s.players, this.footMap);
    this.actors = s.players.map((a) => ({
      raster: new BallerRaster(a.key, nes),
      height: (BALLERS[a.key].height * SH) / (BODY_UNITS * ART_SCALE),
      last: '',
    }));
    this.cx = (s.you.x + s.target() * COURT.rim) * 0.5;
    this.cz = 0;
    this.t = 0;
    this.lastScore = '';
  }
  cacheScenery() {
    if (this.broadcast) return;
    try {
      this.broadcast = new Broadcast(this);
      this.broadcast.resize();
    } catch (err) {
      this.software = false;
      console.warn('Palestra: rendering geometrico', err.message);
    }
  }
  resize(w, h, scale = 850) {
    this.w = Math.max(1, w);
    this.h = Math.max(1, h);
    // Integer display pixels avoid an extra fractional upscale/downsample pass
    // on software compositors. Native mobile stays 1:1 when it fits the budget.
    const factor = this.software
      ? 1 / Math.max(1, Math.ceil(w / scale), Math.ceil(h / 520))
      : Math.min(1, scale / w, 520 / h);
    this.renderer.setSize(
      Math.max(1, Math.round(w * factor)),
      Math.max(1, Math.round(h * factor)),
      false,
    );
    if (this.software && !this.broadcast) this.cacheScenery();
    this.broadcast?.resize();
  }
  project(x, y, z) {
    const v = this.temp.set(x, y, z).project(this.camera);
    return [(v.x * 0.5 + 0.5) * this.w, (0.5 - v.y * 0.5) * this.h];
  }
  draw(s, dt = 0, reduced = false) {
    const a = s.you,
      b = s.ball,
      r = this.renderer,
      aspect = this.w / this.h;
    this.t += dt;
    const targetZoom = s.dunk && !reduced ? (aspect > 1.2 ? 1.48 : 1.18) : 1;
    this.zoom += (targetZoom - this.zoom) * (dt ? 1 - Math.exp(-7 * dt) : 1);
    const width = clamp(12.1 * aspect, s.solo ? 11.5 : 12.45, s.solo ? 23.6 : 25.0) / this.zoom,
      height = width / aspect;
    const mix = dt ? 1 - Math.exp(-5.6 * dt) : 1,
      focus = s.owner || b,
      d = s.dunk?.d ?? (s.solo ? s.target(a) : s.teamOn ? -1 : 1);
    const margin = Math.min(3.7, width * 0.21),
      xx = clamp(
        0.57 * a.x + 0.43 * focus.x + d * margin,
        -16.15 + width * 0.485,
        16.15 - width * 0.485,
      );
    this.cx += (xx - this.cx) * mix;
    this.cz += (clamp(0.36 * a.z + 0.23 * focus.z, -2.1, 2.7) - this.cz) * mix;
    const camera = this.camera,
      cut =
        s.msg.kind === 'slam' && s.msg.ttl > 1.06 && !reduced
          ? Math.sin(this.t * 95) * (s.dunk?.poster ? 0.22 : 0.075)
          : 0;
    Object.assign(camera, {
      left: -width / 2,
      right: width / 2,
      top: height / 2,
      bottom: -height / 2,
    });
    camera.updateProjectionMatrix();
    const ay = clamp(2.15 + height * 0.021, 2.3, 2.64);
    camera.position.set(this.cx - 5.35 + cut, ay + 7.65, this.cz + 18.3);
    camera.lookAt(this.cx + cut, ay, this.cz);
    camera.updateMatrixWorld();
    const hud = `${s.score.join(':')},${s.solo ? 'FREE' : clock(s.time)},${s.contest ? s.jury.length : ''}`;
    if (hud !== this.lastScore) {
      this.lastScore = hud;
      const c = this.scoreTex.image.getContext('2d');
      c.fillStyle = '#182c37';
      c.fillRect(0, 0, 256, 70);
      c.fillStyle = '#52635f';
      c.fillRect(2, 2, 252, 2);
      c.fillRect(2, 66, 252, 2);
      c.textAlign = 'center';
      c.font = '7px "Press Start 2P",monospace';
      c.fillStyle = '#e3d6ad';
      c.fillText('CASA', 41, 17);
      c.fillText('CASARDI / LIVE', 128, 15);
      c.fillText('OSPITI', 214, 17);
      c.font = '22px "Press Start 2P",monospace';
      c.fillStyle = '#ffc56c';
      c.fillText(String(s.score[0]).padStart(2, '0'), 41, 52);
      c.fillText(String(s.score[1]).padStart(2, '0'), 214, 52);
      c.font = '11px "Press Start 2P",monospace';
      c.fillStyle = '#9cceaa';
      c.fillText(s.solo ? 'OPEN' : clock(s.time), 128, 45);
      this.scoreTex.needsUpdate = true;
    }
    this.crowd.update(s.elapsed, reduced ? 0 : s.cheerUntil);
    this.fx.update(s, dt, reduced, r.domElement.width / width);
    s.players.forEach((p, i) => {
      const o = this.actors[i],
        [id, t] = s.clip(p),
        world = s.facing(p),
        options = possessionPins(s, p, world);
      const hot = s.fire[p.team],
        lit =
          !reduced &&
          Math.floor(s.elapsed * 15) & 1 &&
          (hot || p.fxUntil > s.elapsed || s.dunk?.id === i);
      options.flash = lit ? (hot ? 'gold' : p.fxTone || 'coral') : '';
      options.hype = hot || s.dunk?.id === i || id === 'celebration_nes';
      options.defending = !s.solo && p.team !== s.teamOn;
      const sign = `${options.flash}/${options.hype}/${options.defending}/${id}/${Math.floor(t * 120)}/${Math.round(((world + 0.285) * 36) / Math.PI)}/${options.target?.map(Math.round)}`;
      if (sign !== o.last) {
        o.last = sign;
        o.raster.draw(id, t, world + 0.285, options, false);
        this.bench.put(i, o.raster.pixels);
      }
      const tilt =
        p.fallen > s.elapsed
          ? p.fallDir *
            1.14 *
            Math.sin(Math.PI * clamp((p.fallen - s.elapsed) / 0.75, 0, 1)) ** 0.58
          : 0;
      this.bench.face(i, p, o.height, camera, tilt);
      const scale = 1 - 0.18 * clamp(p.y, 0, 1.3),
        ring = i === s.control ? 1 : 0.76;
      this.bench.mark(i, p.x + 0.14, 0.026, p.z + 0.1, 1.25 * scale, 0.78 * scale);
      this.bench.mark(i + this.actors.length, p.x, 0.035, p.z, 1.41 * ring, 1.12 * ring);
      if (i === s.control)
        this.tick.position.set(p.x, p.y + BALLERS[p.key].height * 1.15 + 0.26, p.z);
    });
    const m = camera.matrixWorld.elements,
      carrier = s.owner;
    // Move only along the view ray: projected contact stays exact, but a ball
    // behind the torso loses the depth test against opaque shirt/limb pixels.
    const bias = carrier
      ? heldDepth(b, carrier, m) -
        ((b.x - carrier.x) * m[8] + (b.y - carrier.y - 0.035) * m[9] + (b.z - carrier.z) * m[10])
      : 0;
    this.ball.position.set(b.x + m[8] * bias, b.y + m[9] * bias, b.z + m[10] * bias);
    this.ball.material.rotation = -s.elapsed * (b.state === 'held' ? 3 : 7);
    this.bench.mark(this.actors.length * 2, b.x + 0.09, 0.027, b.z + 0.07, 0.42, 0.42);
    const end = 2 * this.actors.length,
      showLand =
        (b.state === 'shot' && (b.contact || ['early', 'late'].includes(b.flight?.quality))) ||
        b.state === 'loose',
      land = showLand ? landingSpot(b) : b,
      sz = showLand ? (Math.floor(s.elapsed * 6) % 2 ? 0.98 : 0.79) : 0;
    this.bench.mark(end + 1, land.x, 0.046, land.z, sz, sz);
    const mate = a.has && !s.dunk ? s.receiver(a) : null;
    this.bench.mark(end + 2, mate?.x || 0, 0.051, mate?.z || 0, mate ? 1.67 : 0, mate ? 1.25 : 0);
    this.bench.flush();
    this.hoops.forEach(({ group, net, clockBoard, rest }, i) => {
      const num = s.solo ? '--' : String(Math.ceil(s.shotClock)).padStart(2, '0');
      if (clockBoard.userData.num !== num) {
        clockBoard.userData.num = num;
        const tx = clockBoard.material.map,
          c = tx.image.getContext('2d');
        c.fillStyle = '#20343a';
        c.fillRect(0, 0, 32, 16);
        c.fillStyle = '#ffd386';
        c.textAlign = 'center';
        c.font = '10px "Press Start 2P",monospace';
        c.fillText(num, 16, 13);
        tx.needsUpdate = true;
      }
      const f = s.rimWave[i],
        wave = Math.sin(f * 23) * f;
      group.rotation.z = (i ? 1 : -1) * wave * 0.1;
      const imp = s.netImpulse[i],
        age = imp ? s.elapsed - imp.at : 3,
        vert = net.geometry.attributes.position;
      if (age < 1.1 || net.userData.flex) {
        net.userData.flex = age < 1.1;
        const u = age < 1.1 ? Math.exp(-age * 5.7) * Math.sin(age * 24) : 0;
        for (let j = 0; j < rest.length; j += 3) {
          const weight = clamp((-rest[j + 1] - 0.028) / 0.442, 0, 1),
            k = weight * u;
          vert.setXYZ(
            j / 3,
            rest[j] + k * clamp((imp?.vx || 0) * 0.065, -0.4, 0.4),
            rest[j + 1] + k * clamp(-(imp?.vy || 0) * 0.052, 0.09, 0.37),
            rest[j + 2] + k * clamp((imp?.vz || 0) * 0.065, -0.4, 0.4),
          );
        }
        vert.needsUpdate = true;
      }
    });
    this.reduced = reduced;
    if (this.broadcast) this.broadcast.draw(s);
    else r.render(this.scene, camera);
  }
}
