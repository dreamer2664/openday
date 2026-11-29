// Original Open Day exhibition. These are design units, not a scaled tracing of the school.
import { FORM, GRADE } from './envelope.js';
export const COURT = { x0: -17, x1: 17, z0: -38, z1: -10 };
export const WEST = { x0: -29, x1: -17, z0: -39.5, z1: -3, height: 8.3 };
export const EAST = { x0: 17, x1: 27.5, z0: -34, z1: -3, height: 5.35 };
export const STAGE = {
  x0: -13.6,
  x1: 14.8,
  z0: -48,
  z1: -38,
  height: 0.66,
  stepStart: -38,
  stepEnd: -40.4,
};
export const TERRACE = { x0: -4.55, x1: 4.55, z0: -12.1, z1: -7.85 };
export const GROUNDPASS = { x: 2.65, w: 2.05, h: 2.88 };
export const UPPERPASS = { x: 0, w: 2.22, h: 2.88 };
export const BOUNDS = { x0: -36, x1: 35.5, z0: -55, z1: 24 };
export const layers = {
  lettura: 'Loggia delle parole',
  ritmo: 'Atelier del suono',
  palco: 'Teatro delle Muse',
  corte: 'Corte delle Muse',
  terrazza: 'Belvedere sulla corte',
};
export const stations = [
  { id: 'leggicorte', region: 'lettura', x: -26.5, z: -23.2, y: GRADE, name: 'Leggi un frammento' },
  { id: 'suonacorte', region: 'ritmo', x: 23.4, z: -21.7, y: GRADE, name: 'Prova il carillon' },
  {
    id: 'palcocorte',
    region: 'palco',
    x: 3.6,
    z: -45.0,
    y: GRADE + STAGE.height,
    name: 'Alza il sipario',
  },
];
export const contains = (p, x, z, margin = 0) =>
  x >= p.x0 - margin && x <= p.x1 + margin && z >= p.z0 - margin && z <= p.z1 + margin;
const saturate = (x) => Math.max(0, Math.min(1, x));
export function annexHeight(x, z, y, H) {
  if (y > H - 0.29 && contains(TERRACE, x, z, 0.12)) return H;
  if (x > GROUNDPASS.x - 1.24 && x < GROUNDPASS.x + 1.24 && z < FORM.back + 0.1 && z >= -11.3)
    return GRADE * saturate((-8.45 - z) / 2.85);
  if (contains(STAGE, x, z))
    return (
      GRADE + STAGE.height * saturate((STAGE.stepStart - z) / (STAGE.stepStart - STAGE.stepEnd))
    );
  return GRADE;
}
export function courtPlace(x, y, z, H) {
  if (z < FORM.back && y > H - 0.29 && contains(TERRACE, x, z, 0.11)) return 'terrazza';
  if (contains(WEST, x, z)) return 'lettura';
  if (contains(EAST, x, z)) return 'ritmo';
  if (contains(STAGE, x, z)) return 'palco';
  if (z < FORM.back && z > STAGE.z0 && x >= WEST.x1 && x <= EAST.x0) return 'corte';
  return null;
}
export const westPosts = [-37.8, -33.05, -28.3, -23.55, -18.8, -14.05, -9.3, -4.55],
  eastPosts = [-32.8, -26.1, -19.4, -12.7, -5.05];
// Only walkable-level solids and the upper guard. High roof meshes need no horizontal collider.
export function annexSolids(H) {
  const a = [];
  const box = (x, z, w, d, lo, hi, id) => a.push({ x, z, w, d, lo, hi, id });
  const enclosure = (r) => {
    const isWest = r === WEST,
      xOuter = isWest ? r.x0 : r.x1,
      w = r.x1 - r.x0,
      d = r.z1 - r.z0;
    box(xOuter, (r.z0 + r.z1) / 2, 0.36, d, GRADE - 0.12, r.height, 'parete del padiglione');
    for (const z of [r.z0, r.z1])
      box((r.x0 + r.x1) / 2, z, w, 0.34, GRADE - 0.12, r.height, 'testata del padiglione');
  };
  enclosure(WEST);
  enclosure(EAST);
  for (const z of westPosts) box(-17.36, z, 0.54, 0.58, GRADE - 0.1, 4.05, 'pilastro loggia');
  for (const z of eastPosts) box(17.32, z, 0.44, 0.52, GRADE - 0.1, 5.1, 'pilastro atelier');
  for (const x of [TERRACE.x0, TERRACE.x1]) {
    box(
      x,
      (TERRACE.z0 + TERRACE.z1) / 2,
      0.11,
      TERRACE.z1 - TERRACE.z0,
      H - 0.1,
      H + 1.15,
      'parapetto belvedere',
    );
    box(x, TERRACE.z0 + 0.16, 0.39, 0.39, GRADE - 0.04, H, 'sostegno belvedere');
  }
  box(0, TERRACE.z0, TERRACE.x1 - TERRACE.x0, 0.13, H - 0.1, H + 1.15, 'parapetto belvedere');
  box(
    (STAGE.x0 + STAGE.x1) / 2,
    STAGE.z0,
    STAGE.x1 - STAGE.x0,
    0.38,
    GRADE - 0.1,
    7.7,
    'fondo del teatro',
  );
  for (const x of [STAGE.x0 + 0.3, STAGE.x1 - 0.3]) {
    box(x, -42.8, 0.5, 9.7, GRADE - 0.1, 7.0, 'quinta del teatro');
  }
  for (const [x, z] of [
    [-13, -18.9],
    [12.0, -28.8],
  ])
    box(x, z, 3.1, 2.8, GRADE - 0.04, 0.65, 'giardino della corte');
  for (const [x, z] of [
    [-22.9, -14.0],
    [-22.9, -31.9],
  ])
    box(x, z, 2.0, 1.12, GRADE - 0.03, 0.8, 'tavolo loggia');
  for (const x of [-10.9, -7.4, 7.4, 10.9])
    box(x, -34.66, 2.81, 0.83, GRADE - 0.02, GRADE + 1, 'seduta teatro');
  for (const [x, z] of [
    [-17.6, -40.18],
    [20.85, -40.18],
  ])
    box(x, z, 0.44, 0.5, GRADE - 0.07, 3.4, 'sostegno portico');
  for (const z of [-33.05, -18.8, -9.3]) box(-28.55, z, 0.43, 1.93, GRADE, 2.0, 'scaffale loggia');
  box(22.18, -21.72, 1.69, 1.02, GRADE - 0.02, 0.9, 'suonacorte');
  for (const v of stations) box(v.x, v.z, 1.06, 0.63, v.y, v.y + 1.62, v.id);
  return a;
}
export function displayDimensions() {
  return {
    r2: [FORM.right - FORM.left, FORM.front - FORM.back],
    r3: [EAST.x1 - WEST.x0, FORM.front - STAGE.z0],
    court: [COURT.x1 - COURT.x0, COURT.z1 - COURT.z0],
  };
}
