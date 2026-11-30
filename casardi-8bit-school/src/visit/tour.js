import { START, H } from '../world/layout.js';
import { stairHeight } from '../game/physics.js';
// Waypoints follow the real door and ramp clearances. Never harvest stamps or
// overwrite the visitor's pose. Reduced motion holds five static viewpoints.
export const TOUR_SECONDS = 240;
const path = [
  [0, 0, 19, 0, 0.14],
  [26, 0, 10, 0, 0.08],
  [43, 0, 6.1, 0, 0.04],
  [64, -1.9, 4.15, -0.55, 0.03],
  [81, 0, 3.38, 0, 0.06],
  [106, 0, -5.6, 0, 0.04],
  [119, 0, -6.35, Math.PI / 2, 0],
  [130, -2.8, -6.35, Math.PI, -0.02],
  [141, -2.8, -2.7, Math.PI / 2, 0],
  [157, -8.45, -2.7, Math.PI, -0.08],
  [170, -7.1, -2.7, -Math.PI / 2, 0],
  [182, -2.8, -2.7, 0, 0],
  [189, -2.8, -6.3, -Math.PI / 2, 0],
  [196, 0, -6.3, Math.PI, 0],
  [209, 0, 3.8, Math.PI, 0],
  [216, 2.91, 3.4, 0, 0.02],
  [223, 2.91, 1.4, 0, 0],
  [224, 0, 4.1, 0, 0.05],
  [240, 0, -1.9, 0, 0.12],
];
const chapters = [
  [0, '01 / Il portone', 'Le lame in pietra e la loggia aprono la mostra scenografica.'],
  [43, '02 / L’atrio', 'Le porte colorate introducono Classico e Scienze umane.'],
  [81, '03 / La scala', 'Una sola rampa collega i due livelli della mostra.'],
  [141, '04 / La partitura', 'Il leggio del Musicale custodisce uno dei tre timbri.'],
  [224, '05 / La palestra', 'Il canestro è l’ingresso a 8-Bit Hoops.'],
];
export function tourPose(seconds, reduced = false) {
  const chapter = chapters.filter((q) => q[0] <= seconds).at(-1) || chapters[0];
  let t = reduced
      ? [18, 58, 99, 158, 237][chapters.indexOf(chapter)]
      : Math.max(0, Math.min(240, seconds)),
    j = path.findIndex((q) => q[0] > t);
  if (j < 1) j = path.length - 1;
  const a = path[j - 1],
    b = path[j],
    u = Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))),
    k = u * u * (3 - 2 * u),
    mix = (x, y) => x + (y - x) * k,
    x = mix(a[1], b[1]),
    z = mix(a[2], b[2]),
    upper = t >= 106 && t < 196,
    annex = t >= 224 ? 'palestra' : '';
  return {
    chapter,
    p: {
      x,
      z,
      y: annex
        ? 0
        : z > 8
          ? START.y
          : upper
            ? H
            : Math.abs(x) < 1.27 && z <= 3.1
              ? stairHeight(z)
              : 0,
      yaw: a[3] + Math.atan2(Math.sin(b[3] - a[3]), Math.cos(b[3] - a[3])) * k,
      pitch: mix(a[4], b[4]),
      annex,
    },
  };
}
