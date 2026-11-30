import { BALLERS } from './roster.js';
import { COURT } from './match.js';
import { BODY_UNITS, clamp } from './motion.js';
// The ball is a separate court object. Supply the rig a WRIST anchor on its
// outside, plus the real ball centre (where the fingertips point). The shooting
// and guide hands must not be stacked on top of one another in a gather.
export function possessionPins(s, p, world) {
  const dunk = s.dunk?.id === p.id ? s.dunk : null;
  if (!p.has && !dunk?.committed) return {};
  const rim = !!dunk?.committed,
    charge = s.charge?.id === p.id,
    gather = charge || !!dunk,
    shape = BALLERS[p.key],
    pixels = BODY_UNITS / shape.height,
    dx = (rim ? dunk.d * (COURT.rim + (dunk.style === 3 ? 0.19 : -0.19)) : s.ball.x) - p.x,
    dz = (rim ? (dunk.style === 3 ? Math.sign(dunk.ez) * 0.12 : 0) : s.ball.z) - p.z,
    h = ((rim ? COURT.y : s.ball.y) - p.y) * pixels,
    xx = (dx * Math.cos(world) - dz * Math.sin(world)) * pixels,
    zz = (dx * Math.sin(world) + dz * Math.cos(world)) * pixels;
  if (!gather && s.dribbleWrist)
    return { target: s.dribbleWrist, contact: [xx, h, zz], right: p.hand > 0, two: false };
  const aim = [xx, h, zz],
    two = charge || dunk?.style === 2 || dunk?.style === 3,
    bind = (side, assist = false) => [
      clamp(
        (xx + (rim ? (two ? side * 3.9 : 0) : gather ? side * 5.3 : 0)) / shape.breadth,
        -25,
        25,
      ),
      // Let the ball travel to the floor, but never lengthen an arm to follow it.
      clamp(h + (rim ? -1.2 : gather ? (assist ? -2.2 : -5.8) : 7.3), 23.8, 78),
      clamp(zz - (rim ? 0.65 : gather ? 2.1 : 1.0), -20, 23),
    ];
  return {
    target: bind(p.hand),
    otherTarget: two ? bind(-p.hand, true) : null,
    contact: aim,
    right: p.hand > 0,
    two,
  };
}
