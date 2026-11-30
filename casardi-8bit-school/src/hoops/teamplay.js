import { COURT, dist, side, hoop } from './rules.js';
import { clamp } from './motion.js';
export function receiver(s, a) {
  let best = null,
    score = -Infinity;
  for (const q of s.players) {
    if (q.team !== a.team || q === a) continue;
    const n = s.passRating(q, a);
    if (n > score) {
      score = n;
      best = q;
    }
  }
  return best;
}
export function callPick(s, a = s.you) {
  if (
    !a.has ||
    s.dead ||
    s.ended ||
    s.dunk ||
    s.charge ||
    s.screen ||
    s.solo ||
    s.players.length < 4
  )
    return false;
  const mate = s.nearby(a, a.team)[0],
    guard = s.nearby(a, 1 - a.team)[0];
  if (!mate || !guard) return false;
  const dx = side(a) * COURT.rim - a.x,
    dz = -a.z,
    n = Math.hypot(dx, dz) || 1,
    ux = -dz / n,
    uz = dx / n,
    which = Math.sign((mate.x - guard.x) * ux + (mate.z - guard.z) * uz) || 1;
  s.screen = {
    phase: 'approach',
    who: mate.id,
    guard: guard.id,
    owner: a.id,
    t: 0,
    side: which,
    ux,
    uz,
    x: guard.x + 0.8 * which * ux,
    z: guard.z + 0.8 * which * uz,
  };
  s.notice('PICK & ROLL · USA IL BLOCCO', 0.88, 'pick', mate.id);
  return true;
}
export function updatePick(s, dt) {
  const k = s.screen;
  if (!k) return;
  const a = s.players[k.owner],
    q = s.players[k.who],
    g = s.players[k.guard];
  k.t += dt;
  if (
    s.teamOn !== a.team ||
    s.dead ||
    s.dunk ||
    (!a.has && !(k.phase === 'roll' && s.ball.flight?.to === q.id))
  ) {
    s.screen = null;
    return;
  }
  if (k.phase === 'approach') {
    k.x = clamp(g.x + 0.8 * k.side * k.ux, -13, 13);
    k.z = clamp(g.z + 0.8 * k.side * k.uz, -7, 7);
    if (Math.hypot(q.x - k.x, q.z - k.z) < 0.24) {
      k.phase = 'set';
      k.t = 0;
      q.vx = q.vz = 0;
      s.animate(q, 'screen_set', 2.3);
    } else if (k.t > 3) s.screen = null;
  } else if (k.phase === 'set') {
    const hit = dist(q, g) < 0.89 && k.t > 0.035 && (q.x - g.x) * g.vx + (q.z - g.z) * g.vz > 0.035;
    if (hit || k.t > 2.1) {
      k.phase = 'roll';
      k.t = 0;
      q.action = '';
      q.cut = 1;
      if (hit) {
        g.screenHold = 0.9;
        g.vx *= 0.14;
        g.vz *= 0.14;
        s.stats.screens++;
        s.emit('screen', q, { text: 'BLOCCO!' });
        s.notice('BLOCCO! · ROLL', 0.8, 'pick', q.id);
      }
    }
  } else if (k.t > 2.8 || q.has) s.screen = null;
}
export function steerPick(s, a, dt) {
  const k = s.screen;
  if (!k || a.id !== k.who || a.has || s.ball.state === 'pass') return false;
  if (k.phase === 'set') {
    a.vx = a.vz = 0;
    return true;
  }
  const dx = k.phase === 'roll' ? side(a) * (COURT.rim - 0.72) - a.x : k.x - a.x,
    dz = k.phase === 'roll' ? k.side * 0.48 - a.z : k.z - a.z;
  s.steer(a, dx, dz, k.phase === 'roll' ? 6.6 : 6.1, dt);
  a.cut = Number(k.phase === 'roll');
  return true;
}
