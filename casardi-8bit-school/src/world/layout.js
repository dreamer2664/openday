import { FORM, frontAt, frontBays, GRADE } from './envelope.js';
// Spazio espositivo di fantasia: u = unità di gioco, non metri della sede.
export const H = 4.2,
  EYE = 1.52,
  R = 0.25;
export const B = {
  left: FORM.left,
  right: FORM.right,
  back: FORM.back,
  front: FORM.front,
  core: 4.5,
};
export const ST = { x: 0, half: 1.27, start: 3.1, end: -4.9, steps: 24 };
export const START = { x: 0, z: 14.3, y: GRADE, yaw: 0, pitch: 0.105 };
export const rooms = [
  {
    id: 'classico',
    name: 'Officina delle parole',
    short: 'Classico',
    floor: 0,
    side: -1,
    doorZ: 3.7,
    accent: '#a64a35',
    symbol: 'book',
    ref: 'IST-C',
    desc: 'Un banco di traduzione tra libri, vasi e lettere greche.',
  },
  {
    id: 'umane',
    name: 'Laboratorio delle idee',
    short: 'Scienze umane',
    floor: 0,
    side: 1,
    doorZ: 2.9,
    accent: '#428063',
    symbol: 'voices',
    ref: 'IST-U',
    desc: 'Un piccolo teatro di voci intorno a un tavolo comune.',
  },
  {
    id: 'musica',
    name: 'Sala delle armonie',
    short: 'Musicale',
    floor: 1,
    side: -1,
    doorZ: -2.7,
    accent: '#a77728',
    symbol: 'note',
    ref: 'IST-M',
    desc: 'Un pianoforte, leggii e una partitura da ascoltare.',
  },
  {
    id: 'archivio',
    name: 'Galleria delle cartoline',
    short: 'Archivio',
    floor: 1,
    side: 1,
    doorZ: -2.4,
    accent: '#b57e46',
    symbol: 'frame',
    ref: 'EVD-1936',
    desc: 'Una fotografia del 1936 e il modo in cui è diventata un mondo in pixel.',
  },
].map((r, i) => ({
  ...r,
  number: i + 1,
  xmin: r.side < 0 ? B.left : B.core,
  xmax: r.side < 0 ? -B.core : B.right,
  zmin: B.back,
  zmax: B.front,
  adjacent: [r.floor ? 'ballatoio' : 'atrio'],
  doorId: `d-${r.id}`,
}));
// Scenographic gym vestibule, on the ground floor only.
export const GYM = {
  id: 'd-palestra',
  label: 'Palestra · Campo da basket',
  room: 'palestra',
  floor: 0,
  x: 2.91,
  z: 0.72,
  w: 2.18,
  h: 2.55,
  base: 0,
  swing: 1,
  double: true,
};
export const doors = [
  {
    id: 'd-fronte',
    label: 'Portone della mostra',
    room: 'atrio',
    floor: 0,
    x: 0,
    z: B.front,
    base: 0,
    swing: 1,
    w: 2.34,
    h: 2.95,
  },
  ...rooms.map((r) => ({
    id: r.doorId,
    room: r.id,
    label: r.name,
    floor: r.floor,
    x: r.side * B.core,
    z: r.doorZ,
    base: -Math.PI / 2,
    swing: r.side,
    w: 1.52,
    h: 2.55,
  })),
  GYM,
];
export const exhibits = [
  { id: 'classico', x: -8.7, z: 1.5, y: 0, name: 'Il libro delle parole' },
  { id: 'umane', x: 8.7, z: 0.6, y: 0, name: 'Le voci in dialogo' },
  { id: 'musica', x: -8.7, z: -0.75, y: H, name: 'La partitura' },
  { id: 'archivio', x: 9.2, z: 0, y: H, name: 'Cartolina del 1936' },
];
export const windows = {
  front: frontBays,
  back: [-10.5, -7.15, -2.55, 2.55, 7.15, 10.5],
  side: [-5.65, -1.9, 2.0, 5.75],
};
export function where(p) {
  if (p.annex)
    return {
      id: p.annex,
      name: p.annex === 'palestra' ? 'Palestra delle cartucce' : 'Atelier del murales',
      floor: 'ALA MOSTRA',
    };
  if (p.x < B.left || p.x > B.right || p.z < B.back || p.z > frontAt(p.x))
    return {
      id: 'esterno',
      name: p.z < B.back ? 'Giardino delle stampe' : 'Piazza dei pixel',
      floor: 'ESTERNO',
    };
  if (Math.abs(p.x) < ST.half + 0.03 && p.z < ST.start && p.z > ST.end)
    return { id: 'scala', name: 'Scala dei due livelli', floor: 'SCALA' };
  const floor = p.y > H * 0.75 ? 1 : 0;
  const r = rooms.find((v) => v.floor === floor && p.x > v.xmin && p.x < v.xmax);
  return r
    ? { id: r.id, name: r.name, floor: `LIVELLO 0${floor}` }
    : {
        id: floor ? 'ballatoio' : 'atrio',
        name: floor ? 'Ballatoio della mostra' : 'Atrio delle cartucce',
        floor: `LIVELLO 0${floor}`,
      };
}
