// A grounded gather, a ballistic lift and one contested finish. No delayed
// score timers: the ball goes loose on a rejection and both teams can recover.
import { BALLERS } from './roster.js';
import { BODY_UNITS, TAU, clamp } from './motion.js';
import { COURT, DUNK, STYLES, STYLE_NAMES, dist, hoop } from './rules.js';
const smooth = (u) => u * u * (3 - 2 * u);
export function beginFinish(s, a, d, style, air = false) {
  s.charge = null;
  s.screen = null;
  s.stats.attempts++;
  const r = dist(a, hoop(d)),
    reverse = style === 3;
  const ex = d * (COURT.rim + (reverse ? 0.57 : -0.73)),
    ez = reverse ? (a.z < 0 ? -0.17 : 0.17) : 0;
  const k = (s.dunk = {
    id: a.id,
    d,
    style,
    air,
    t: air ? DUNK.plant : 0,
    phase: air ? 'volo' : 'passo 1',
    grab: air ? [s.ball.x, s.ball.y, s.ball.z] : null,
    x: a.x,
    z: a.z,
    y0: air ? a.y : 0,
    ex,
    ez,
    px: air ? a.x : a.x + (ex - a.x) * 0.27,
    pz: air ? a.z : a.z + (ez - a.z) * 0.27,
    range: r,
    chain: s.elapsed - s.lastHandle < 2 ? s.combo : 0,
    sync: 0,
    tapped: false,
    cpuAt: a.team === 1 ? 0.6 + s.random() * 0.155 : Infinity,
    reads: s.players.map(
      (q) =>
        0.23 +
        0.07 * (10 - BALLERS[q.key].stats[4]) +
        0.045 * Math.min(6, dist(q, hoop(d))) +
        s.random() * 0.17,
    ),
    committed: false,
    defender: -1,
    timing: 0,
    poster: false,
  });
  a.jump = 0;
  a.vx = a.vz = a.moveT = 0;
  s.animate(a, STYLES[style], DUNK.landing);
  a.actionAge = k.t;
  a.facing = (d * Math.PI) / 2;
  s.ball.state = 'gather';
  s.notice(air ? 'ALLEY-OOP IN VOLO' : STYLE_NAMES[style].toUpperCase(), 0.53, 'gather', a.id);
  s.emit('gather', a);
}
function defenders(s, k, a, dt, p) {
  for (const q of s.players) {
    if (q === a || q.stun > 0 || q.screenHold > 0) continue;
    if (q.team === a.team) {
      const z = q.slot % 2 ? -2.15 : 2.15;
      if (q.id === s.control) s.steer(q, s.input.x, s.input.z, s.input.sprint ? 6 : 4, dt);
      else s.steer(q, k.d * (COURT.rim - 2) - q.x, z - q.z, 3.4, dt);
      q.x = clamp(q.x + q.vx * dt, -13.62, 13.62);
      q.z = clamp(q.z + q.vz * dt, -7.17, 7.17);
      continue;
    }
    const rr = dist(q, hoop(k.d)),
      manual = q.id === s.control;
    if (manual) {
      s.steer(q, s.input.x, s.input.z, s.input.sprint ? 6.1 : 4.35, dt);
    } else {
      const tx = k.d * (COURT.rim - 0.34),
        tz = k.ez * 0.5;
      s.steer(q, tx - q.x, tz - q.z, q.jump > 0 ? 1.3 : 4.25, dt);
      if (k.t > k.reads[q.id] && rr < 1.18 && q.jump === 0 && q.action !== 'vertical_block_contest')
        s.contestBall(q);
    }
    q.x = clamp(q.x + q.vx * dt, -13.62, 13.62);
    q.z = clamp(q.z + q.vz * dt, -7.17, 7.17);
    q.facing = Math.atan2(a.x - q.x, a.z - q.z);
    if (
      p >= 0.65 &&
      p <= 0.92 &&
      rr < 0.85 &&
      dist(q, a) < 1.18 &&
      q.action === 'vertical_block_contest' &&
      q.jump > 0.1
    ) {
      const timing = 2.9 * clamp(1 - Math.abs(q.jump - 0.42) / 0.42, 0, 1) + 0.35 * (1 - rr / 0.85);
      if (
        k.defender < 0 ||
        BALLERS[q.key].stats[4] * 1.1 + timing >
          BALLERS[s.players[k.defender].key].stats[4] * 1.1 + k.timing
      ) {
        k.defender = q.id;
        k.timing = timing;
      }
    }
  }
}
export function advanceFinish(s, dt) {
  const k = s.dunk,
    a = s.players[k.id],
    b = s.ball;
  k.t += dt;
  const plant = clamp(k.t / DUNK.plant, 0, 1),
    fly = Math.max(0, k.t - DUNK.plant),
    duration = DUNK.impact - DUNK.plant,
    p = clamp(fly / duration, 0, 1),
    g = 12.4,
    end = k.style === 2 ? 1.26 : 1.22,
    v = (end - k.y0 + 0.5 * g * duration * duration) / duration;
  if (plant < 1) {
    k.phase = plant < 0.52 ? 'passo 1' : 'passo 2';
    a.x = k.x + (k.px - k.x) * plant;
    a.z = k.z + (k.pz - k.z) * plant;
    a.y = 0;
  } else {
    k.phase = k.committed ? 'discesa' : 'volo';
    a.x = k.px + (k.ex - k.px) * p;
    a.z = k.pz + (k.ez - k.pz) * p + (k.style === 3 ? 0.28 * Math.sin(p * Math.PI) : 0);
    a.y = Math.max(0, k.y0 + v * fly - 0.5 * g * fly * fly);
  }
  a.facing =
    (k.d * Math.PI) / 2 +
    (k.style === 4 ? TAU * smooth(p) : k.style === 3 ? k.d * Math.PI * smooth(p) : 0);
  if (k.committed) {
    const u = clamp((k.t - DUNK.impact) / (DUNK.landing - DUNK.impact), 0, 1);
    a.y = end * (1 - u * u);
    if (k.style === 2 || k.style === 3) {
      a.z += 0.16 * Math.sin(TAU * u);
      a.x -= k.d * 0.13 * Math.sin(TAU * u);
    }
    if (u >= 1) {
      a.y = 0;
      s.dunk = null;
    }
    return;
  }
  defenders(s, k, a, dt, p);
  if (!k.tapped && k.t >= k.cpuAt) {
    k.sync = clamp(1 - Math.abs(k.t - 0.724) / 0.115, 0, 1);
    k.tapped = true;
  }
  const [clip, age] = s.clip(a),
    pose = s.ballRig.sample(clip, age),
    unit = BALLERS[a.key].height / BODY_UNITS,
    two = k.style === 2 || k.style === 3 || plant < 1,
    lx =
      (two ? (pose[57] + pose[60]) / 2 : a.hand * (pose[60] - 4)) * BALLERS[a.key].breadth * unit,
    ly = ((two ? (pose[58] + pose[61]) / 2 : pose[61]) + 4.9) * unit,
    lz = ((two ? (pose[59] + pose[62]) / 2 : pose[62]) + 1.6) * unit,
    co = Math.cos(a.facing),
    si = Math.sin(a.facing),
    blend = smooth(clamp((p - 0.64) / 0.36, 0, 1)),
    xx = a.x + co * lx + si * lz,
    zz = a.z - si * lx + co * lz,
    yy = a.y + ly;
  b.x = xx + (k.d * COURT.rim - xx) * blend;
  b.z = zz * (1 - blend);
  b.y = yy + (COURT.y + 0.035 - yy) * blend;
  if (k.grab && fly < 0.2) {
    const grab = smooth(fly / 0.2);
    b.x = k.grab[0] + (b.x - k.grab[0]) * grab;
    b.y = k.grab[1] + (b.y - k.grab[1]) * grab;
    b.z = k.grab[2] + (b.z - k.grab[2]) * grab;
  }
  if (k.t + 1e-7 < DUNK.impact) return;
  const guard = s.players[k.defender];
  if (guard) {
    const attack = BALLERS[a.key].stats[3] * 1.15 + Math.min(2, k.chain * 0.52) + k.sync * 2.9,
      defense = BALLERS[guard.key].stats[4] * 1.1 + k.timing;
    if (defense > attack) {
      s.loose(a);
      Object.assign(b, {
        x: k.d * (COURT.rim - 0.25),
        y: COURT.y + 0.09,
        z: k.ez,
        vx: -k.d * 5.6,
        vy: 2.1,
        vz: (guard.z >= 0 ? -1 : 1) * 2.9,
        contact: true,
        flight: null,
      });
      s.stats.blocks++;
      s.stats.rejections++;
      s.rethinkPaint = s.elapsed + 4;
      s.positive(guard);
      s.emit('reject', guard, { text: 'REJECTED AT THE RIM!' });
      s.notice('REJECTED AT THE RIM!', 1.2, 'block', guard.id);
      a.jump = 0.42;
      a.landFrom = a.y;
      a.landT = 0.34;
      s.animate(a, 'catch_pivot', 0.43);
      s.dunk = null;
      return;
    }
    k.poster = true;
    guard.stun = 0.75;
    guard.fallen = s.elapsed + 0.75;
    guard.fallDir = k.d;
    guard.vx = k.d * 4.2;
    guard.vz = (guard.z >= 0 ? 1 : -1) * 1.8;
    s.stats.posters++;
    s.animate(guard, 'catch_pivot', 0.75);
  }
  k.committed = true;
  b.owner = -1;
  b.state = 'scored';
  b.x = k.d * COURT.rim;
  b.z = 0;
  b.y = COURT.y - 0.035;
  b.vx = k.d * (k.poster ? 1.1 : 0.5);
  b.vz = k.ez * 0.8;
  b.vy = -4.1;
  a.has = false;
  s.finishBasket(a, k.d, 2, 'dunk', k);
}
