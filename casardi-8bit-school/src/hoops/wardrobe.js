import source from '../assets/hoops/court-cels.dat?raw';
import { PPU } from './palette.js';
// Same pen IDs on all cels: skin, hair, jersey, side piping, inscription,
// socks, trunks and shoes. Recolour once, not in the animation loop.
const cloth = {
  coach: [
    '152239 253858 546987',
    '825b34 d99e46 f5ce80',
    '825b34 d99e46 f5ce80',
    '182238 26334c 44516a',
    '202c41 b18544 ebc57f',
  ],
  rug: [
    '797d88 d8ddce fff5de',
    '892f38 d6453c f47958',
    '293650 465575 7585a0',
    '20202b 35333f 555463',
    '442430 a9363c f0d6ad',
  ],
  a: [
    '183831 286449 52895d',
    '7c283a cc4136 ea714a',
    '8a7754 d4c494 faf0cf',
    '18392d 23563b 41794e',
    '20392d 526e47 e2d7aa',
  ],
  b: [
    '161720 292935 4c4a58',
    '8c7350 d7b47c f7dfad',
    '8c7350 d7b47c f7dfad',
    '171621 2c2936 484450',
    '21212b 49464a e6cc9e',
  ],
  c: [
    '191723 2e2938 503c48',
    '79223f b53850 e66667',
    '797786 c5bcb6 f7e8cd',
    '1c1924 302938 493a49',
    '281d2b 842d44 c74754',
  ],
  jolly: [
    '26394c 4b6973 8aa5a0',
    '335763 4ca6a2 b6f3d8',
    '3c646d 87e3d2 d6f6d8',
    '273648 485b69 718088',
    '263442 467673 a8cabe',
  ],
};
// Material contrast is chosen as a group. Nearest RGB alone makes dark shirts
// uniformly black and turns nearly every skin tone into the same pale yellow.
const nesCloth = {
  coach: [
    [-1, 1, 17],
    [8, 39, 54],
    [24, 39, 54],
    [13, -1, 1],
    [-1, 24, 54],
  ],
  rug: [
    [16, 49, 32],
    [6, 22, 53],
    [1, 1, 33],
    [13, -1, 0],
    [6, 22, 54],
  ],
  a: [
    [9, 10, 27],
    [6, 22, 53],
    [24, 54, 32],
    [9, 10, 27],
    [9, 10, 54],
  ],
  b: [
    [13, -1, 0],
    [8, 54, 32],
    [24, 54, 32],
    [13, -1, 0],
    [13, -1, 54],
  ],
  c: [
    [13, -1, 0],
    [4, 5, 53],
    [0, 16, 32],
    [13, -1, 0],
    [13, 4, 5],
  ],
  jolly: [
    [12, 28, 33],
    [12, 28, 43],
    [28, 43, 32],
    [12, 0, 28],
    [12, 28, 43],
  ],
};
const hairs = {
  coach: '53515a 909399 dfdcca',
  rug: '372328 79432d b67544',
  a: '24232c 493436 705143',
  b: '28232a 533933 795744',
  c: '2a202b 60392f 91563a',
  jolly: '293b4d 56757e abc7c1',
};
const hairNES = {
  coach: [0, 16, 32],
  rug: [-1, 8, 24],
  a: [13, -1, 8],
  b: [13, -1, 0],
  c: [13, 8, 24],
  jolly: [12, 0, 16],
};
const word = (s) => {
  const n = parseInt(s.replace('#', ''), 16);
  return (0xff000000 | ((n & 255) << 16) | (n & 0xff00) | (n >> 16)) >>> 0;
};
export const INK = word('282838');
const celMap = new Map(),
  wardrobes = new Map();
let bank;
function wardrobe(key, nes) {
  const id = key + Number(nes);
  if (wardrobes.has(id)) return wardrobes.get(id);
  const robot = key === 'jolly',
    cols = nesCloth[key];
  let rgb;
  if (nes) {
    const n = [
      -1,
      13,
      ...(robot ? [12, 0, 16, 49] : [7, 23, 53, 54]),
      ...hairNES[key],
      ...cols[0],
      ...cols[1],
      ...cols[2],
      0,
      16,
      32,
      ...cols[3],
      ...cols[4],
    ];
    rgb = n.map((x) => (x < 0 ? '282838' : PPU[x]));
  } else {
    const c = cloth[key],
      sk = robot
        ? '364356 60717c 92a9a8 c7d7bc'
        : key === 'b'
          ? '683f37 9c644a d19465 f2bc8b'
          : '704139 b26c4c dd9665 f9c58b';
    rgb = ['282838 181923', sk, hairs[key], ...c.slice(0, 3), '777480 c2c2b9 fbf1d8', ...c.slice(3)]
      .join(' ')
      .split(' ');
  }
  const p = Uint32Array.from([0, ...rgb.map(word)]);
  wardrobes.set(id, p);
  return p;
}
const shadowPen = [
  0, 1, 2, 3, 3, 5, 5, 7, 7, 8, 10, 10, 11, 13, 13, 14, 16, 16, 17, 19, 19, 20, 22, 22, 23, 25, 25,
  26,
];
export function paintedCels(key, nes = true) {
  const id = key + Number(nes);
  if (celMap.has(id)) return celMap.get(id);
  bank ??= JSON.parse(source);
  const colors = wardrobe(key, nes),
    set = {};
  for (const [name, [w, h, bytes]] of Object.entries(bank)) {
    if (name.includes('/') && !name.startsWith(key + '/')) continue;
    const d = atob(bytes),
      lit = new Uint32Array(d.length),
      dim = new Uint32Array(d.length);
    for (let i = 0; i < d.length; i++) {
      let b = d.charCodeAt(i);
      lit[i] = colors[b];
      dim[i] = colors[shadowPen[b]];
    }
    set[name.replace(key + '/', '')] = { w, h, lit, dim };
  }
  const result = { set, colors };
  celMap.set(id, result);
  return result;
}
