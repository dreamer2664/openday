import { BALLERS } from './roster.js';
import { clamp } from './motion.js';
export const COURT = {
  length: 28,
  width: 15,
  rim: 12.425,
  y: 3.05,
  r: 0.31,
  ball: 0.132,
  board: 12.8,
  three: 6.75,
};
export const STYLES = [
  'dunk_one_hand_tomahawk',
  'dunk_windmill',
  'dunk_two_hand_power_hang',
  'dunk_reverse_baseline',
  'dunk_360_clutch',
];
export const STYLE_NAMES = [
  'Tomahawk',
  'Windmill',
  'Two-hand hang',
  'Reverse baseline',
  '360° clutch',
];
export const DUNK = { plant: 0.22, impact: 0.75, landing: 1.15 };
export const G = 13.2,
  GOOD = 0.06,
  centre = 0.744;
export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z),
  side = (a) => (a.team ? -1 : 1),
  hoop = (d) => ({ x: d * COURT.rim, z: 0 });
export const chargeValue = (t) => clamp(t / 0.82, 0, 1);
export function contestFactor(a, s) {
  if (!s) return 0;
  const dx = s.target(a) * COURT.rim - a.x,
    dz = -a.z,
    n = Math.hypot(dx, dz) || 1;
  let max = 0;
  for (const q of s.players) {
    if (q.team === a.team || q.stun > 0.03) continue;
    const x = q.x - a.x,
      z = q.z - a.z,
      r = Math.hypot(x, z);
    if (r >= 1.6) continue;
    const dot = (dx * x + dz * z) / (n * (r || 1));
    if (dot < 0.38) continue;
    max = Math.max(max, (1 - r / 1.6) * (0.48 + 0.52 * dot) + (q.jump > 0.1 ? 0.32 : 0));
  }
  return clamp(max, 0, 1);
}
export function greenBand(a, s) {
  const r = s ? dist(a, hoop(s.target(a))) : 6.75,
    stat = BALLERS[a.key].stats[2];
  let w =
    (r < 3.5
      ? 0.161 - (0.025 * r) / 3.5
      : r < 6.75
        ? 0.122 - (0.033 * (r - 3.5)) / 3.25
        : 0.072 - 0.018 * clamp((r - 6.75) / 3, 0, 1)) +
    (stat - 6) * 0.007 +
    (a.key === 'a' ? 0.012 : 0);
  const rhythm = s && (s.charge?.id === a.id ? s.charge.rhythm : s.elapsed < a.rhythmUntil);
  w *= (1 - 0.58 * contestFactor(a, s)) * (rhythm ? 1.18 : 1) * (s?.fire[a.team] ? 1.2 : 1);
  return [centre - w, centre + w];
}
export function releaseGrade(t, [lo, hi]) {
  const v = t / 0.82;
  return v >= lo && v <= hi
    ? 'green'
    : v >= lo - GOOD && v <= hi + GOOD
      ? 'good'
      : v < lo
        ? 'early'
        : 'late';
}
export function bankLane(a, d, input) {
  const dx = d * COURT.board - a.x,
    z = -a.z,
    r = Math.hypot(dx, z) || 1,
    ang = (Math.atan2(Math.abs(z), Math.abs(dx)) * 180) / Math.PI,
    m = input ? Math.hypot(input.x, input.z) : 0;
  return (
    (dist(a, hoop(d)) <= 5.5 && ang >= 30 && ang <= 60) ||
    (m > 0.27 && (input.x * dx + input.z * z) / (m * r) > 0.86)
  );
}
export function landingSpot(b) {
  const dt = (b.vy + Math.sqrt(Math.max(0, b.vy * b.vy + 2 * G * (b.y - COURT.ball)))) / G;
  return { x: clamp(b.x + b.vx * dt, -14, 14), z: clamp(b.z + b.vz * dt, -7.5, 7.5) };
}
export function heldDepth(ball, p, cam) {
  // Compare at the torso column at the ball's elevation, not to the athlete's feet.
  // A negative offset goes behind the alpha-tested quad without moving the image sideways.
  const dx = ball.x - p.x,
    dz = ball.z - p.z;
  return dx * cam[8] + dz * cam[10] < -0.045 ? -0.045 : 0.062;
}
export function bodyResistance(a, s) {
  if (!a.has || a.burst > 0) return;
  const tx = s.target(a) * COURT.rim - a.x,
    tz = -a.z,
    dd = Math.hypot(tx, tz) || 1;
  for (const q of s.players) {
    if (q.team === a.team || q.stun > 0 || q.screenHold > 0 || q.y > 0.52) continue;
    const dx = q.x - a.x,
      dz = q.z - a.z,
      r = Math.hypot(dx, dz) || 0.001;
    if (r >= 1.05 || (tx * dx + tz * dz) / (dd * r) < 0.5) continue;
    const nx = dx / r,
      nz = dz / r,
      into = a.vx * nx + a.vz * nz;
    if (into > 0) {
      const lost = into * (0.48 + 0.42 * clamp((1.05 - r) / 0.45, 0, 1));
      a.vx -= nx * lost;
      a.vz -= nz * lost;
      a.clamped = true;
    }
  }
}

// Solve BEFORE launch. The glass reverses only its normal velocity; the two
// tangential components lose energy. No teleport or retarget at impact.
export function bankArc(x, y, z, destZ, afterX, d) {
  const bx = d * (COURT.board - 0.14),
    by = 3.35,
    normal = 0.69,
    vertical = 0.65,
    ratio = Math.max(0.055, d * (bx - afterX)) / (Math.max(0.12, (bx - x) * d) * normal);
  const time = Math.sqrt(
    Math.max(
      0.065,
      (2 * (by - COURT.y + vertical * ratio * (by - y))) / (G * ratio * (vertical + ratio)),
    ),
  );
  const side = Math.min(0.72, Math.max(0.035, 0.25 / (ratio * (Math.abs(z - destZ) || 0.01))));
  return {
    time,
    tx: bx,
    tz: clamp((destZ + side * ratio * z) / (1 + side * ratio), -0.32, 0.32),
    normal,
    vertical,
    side,
  };
}
