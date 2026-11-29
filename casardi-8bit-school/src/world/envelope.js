// Interpretive EXHIBITION units only. Public facade evidence H/I/B, not a survey.
export const FORM = Object.freeze({
  left: -14.12,
  right: 14.12,
  back: -8,
  front: 8,
  centerHalf: 4.82,
  wingFront: 6.94,
  finX: 2.07,
  finRadius: 0.64,
  finBack: 7.91,
  finArcZ: 9.08,
  finTop: 10.13,
  centerCrown: 9.29,
  wingCrown: 8.72,
});
export const strips = [
  { a: FORM.left, b: -FORM.centerHalf, front: FORM.wingFront, kind: 'wing' },
  { a: -FORM.centerHalf, b: FORM.centerHalf, front: FORM.front, kind: 'center' },
  { a: FORM.centerHalf, b: FORM.right, front: FORM.wingFront, kind: 'wing' },
];
const wingBays = [6.45, 9.42, 12.39];
export const frontBays = [...wingBays.map((x) => -x), -3.67, 3.67, ...wingBays].sort(
  (a, b) => a - b,
);
export function frontAt(x) {
  return Math.abs(x) <= FORM.centerHalf ? FORM.front : FORM.wingFront;
}
export function outerWalls() {
  const d = [];
  for (const s of strips)
    d.push({ axis: 'x', plane: s.front, lo: s.a, hi: s.b, normal: 1, face: s.kind });
  for (const sign of [-1, 1]) {
    d.push({
      axis: 'z',
      plane: sign * FORM.centerHalf,
      lo: FORM.wingFront,
      hi: FORM.front,
      normal: sign,
      face: 'return',
    });
    d.push({
      axis: 'z',
      plane: sign * FORM.right,
      lo: FORM.back,
      hi: FORM.wingFront,
      normal: sign,
      face: sign === 1 ? 'flank' : 'plain',
    });
  }
  d.push({ axis: 'x', plane: FORM.back, lo: FORM.left, hi: FORM.right, normal: -1, face: 'rear' });
  return d;
}
// CCW in x/z. Use the SAME convex outline for the solid mesh and the collision test.
export function pierRing(side, extra = 0) {
  const x = side * FORM.finX,
    r = FORM.finRadius + extra,
    z = FORM.finArcZ;
  const ring = [
    [x - r, FORM.finBack],
    [x + r, FORM.finBack],
  ];
  for (let i = 0; i <= 12; i++) {
    const t = (Math.PI * i) / 12;
    ring.push([x + r * Math.cos(t), z + r * Math.sin(t)]);
  }
  return ring;
}
export const GRADE = -0.3;
export const PODIUM = Object.freeze({ half: 2.86, topZ: 9.52, run: 0.4, steps: 3 });
export function streetHeight(x, z) {
  if (Math.abs(x) > PODIUM.half || z < FORM.front - 0.19) return GRADE;
  if (z <= PODIUM.topZ) return 0;
  return GRADE * Math.min(1, (z - PODIUM.topZ) / (PODIUM.run * PODIUM.steps));
}

export const projection = (face) => (['center', 'wing', 'flank'].includes(face) ? 0.38 : 0.275);
