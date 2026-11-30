// Independent fixed-step rules/AI. x runs along the court, z across it, y is height.
import { BALLERS, ROSTER_CONFIG, MODES } from './roster.js';
import { CLIPS, clamp, TAU, NESPixelMotionEngine, BODY_UNITS } from './motion.js';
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
export const STYLES = ['dunk_one_hand_tomahawk', 'dunk_windmill', 'dunk_two_hand_power_hang'];
export const STYLE_NAMES = ['Tomahawk', 'Windmill', 'Two-hand hang'];
export const FIXED = 1 / 120;
const G = 13.2,
  dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z),
  side = (a) => (a.team ? -1 : 1),
  hoop = (d) => ({ x: d * COURT.rim, z: 0 }),
  fmtN = (n) => String(n).padStart(2, '0');
export const clock = (n) =>
  Math.floor(Math.max(0, Math.ceil(n)) / 60) + ':' + fmtN(Math.max(0, Math.ceil(n)) % 60);
export function greenBand(a) {
  const stat = BALLERS[a.key].stats[2],
    w = 0.068 + (stat - 6) * 0.009 + (a.key === 'a' ? 0.026 : 0);
  return [0.744 - w, 0.744 + w];
}
export const chargeValue = (t) => clamp(t / 0.82, 0, 1);
function seed(s) {
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}
export function ballistic(x, y, z, tx, ty, tz, time) {
  return { vx: (tx - x) / time, vy: (ty - y) / time + G * time * 0.5, vz: (tz - z) / time };
}
export class Match {
  constructor(mode = '1v1', chosen = 'coach', initialSeed = (Math.random() * 0xffffffff) >>> 0) {
    this.mode = mode;
    this.chosen = chosen;
    this.random = seed(initialSeed);
    this.solo = mode === 'practice' || mode === 'contest';
    this.contest = mode === 'contest';
    this.players = [];
    this.time = 180;
    this.shotClock = 18;
    this.elapsed = 0;
    this.score = [0, 0];
    this.stats = {
      attempts: 0,
      made: 0,
      greens: 0,
      dunks: 0,
      passes: 0,
      lobs: 0,
      steals: 0,
      blocks: 0,
      rebounds: 0,
      rims: 0,
      boards: 0,
    };
    this.jury = [];
    this.styles = [];
    this.events = [];
    this.msg = { s: '', ttl: 0 };
    this.seq = 0;
    this.dead = 0;
    this.pendingTeam = 0;
    this.ended = false;
    this.rimWave = [0, 0];
    this.charge = null;
    this.dunk = null;
    this.input = { x: 0, z: 0, sprint: false };
    this.ball = { x: 0, y: 1, z: 0, vx: 0, vy: 0, vz: 0, state: 'held', owner: 0, age: 0, last: 0 };
    this.teamOn = 0;
    this.heldTime = 0;
    this.style = chosen === 'coach' ? 2 : chosen === 'b' ? 1 : 0;
    this.lastHandle = -10;
    this.combo = 0;
    this.lastMove = '';
    this.sudden = false;
    const ids = [chosen, ...ROSTER_CONFIG.order.filter((k) => k !== chosen), 'jolly'],
      n = MODES[mode].n;
    for (let i = 0; i < (this.solo ? 1 : n * 2); i++) {
      const k = ids[i],
        j = this.players.length;
      this.players.push({
        id: j,
        key: k,
        team: i % 2,
        slot: Math.floor(i / 2),
        x: 0,
        z: 0,
        vx: 0,
        vz: 0,
        y: 0,
        facing: 0,
        hand: 1,
        phase: 0,
        action: '',
        actionAge: 0,
        actionDur: 0,
        moveT: 0,
        dashX: 0,
        dashZ: 0,
        stun: 0,
        think: 0.8 + j * 0.09,
        stealCD: 1,
        jump: 0,
        has: false,
        cut: 0,
      });
    }
    this.control = 0;
    this.inbound(0, true);
    this.notice(
      this.contest ? 'TRE TENTATIVI' : this.solo ? 'CAMPO LIBERO' : 'PALLA A DUE',
      1.35,
      'start',
    );
  }
  get you() {
    return this.players[this.control];
  }
  get owner() {
    return this.players[this.ball.owner];
  }
  notice(s, ttl = 1.1, kind = 'move', who = this.control) {
    this.msg = { s, ttl, kind, who, seq: ++this.seq };
    if (this.events.length > 48) this.events.shift();
    this.events.push({ ...this.msg });
  }
  animate(a, id, duration = CLIPS[id] || 0.8) {
    a.action = id;
    a.actionAge = 0;
    a.actionDur = duration;
  }
  inbound(team, first = false) {
    const d = team ? -1 : 1;
    this.teamOn = team;
    this.shotClock = 18;
    this.combo = 0;
    this.charge = null;
    this.dunk = null;
    this.dead = 0;
    for (const a of this.players) {
      Object.assign(a, {
        vx: 0,
        vz: 0,
        y: 0,
        jump: 0,
        moveT: 0,
        action: '',
        actionAge: 0,
        stun: 0,
        think: 0.85 + a.id * 0.12,
        stealCD: 1.15,
        cut: 0,
      });
      const start = this.solo ? (this.contest ? 8.8 : 6.0) : first ? 2.65 : -8.3;
      a.x = d * (start + (a.team === team ? a.slot * 0.72 : 3.32 + a.slot * 0.8));
      a.z =
        a.slot === 0
          ? this.solo
            ? 1.6
            : a.team === team
              ? 1.45
              : 0.9
          : (a.slot === 1 ? -1 : 1) * (3.9 + (a.team === team ? 0.52 : 0));
      a.facing = (d * (a.team === team ? 1 : -1) * Math.PI) / 2;
    }
    const a = this.players.find((p) => p.team === team);
    this.control = this.players.find((p) => p.team === 0 && p.slot === 0).id;
    this.take(a);
    this.followBall();
  }
  take(a) {
    const b = this.ball,
      prev = this.teamOn;
    b.owner = a.id;
    b.state = 'held';
    b.age = 0;
    b.last = a.id;
    b.scored = false;
    b.contact = false;
    b.flight = null;
    this.heldTime = 0;
    this.teamOn = a.team;
    this.charge = null;
    if (prev !== a.team) {
      this.shotClock = 18;
      this.combo = 0;
    }
    if (a.team === 0) this.control = a.id;
    for (const p of this.players) p.has = p.id === a.id;
  }
  loose(a, kind = 'loose') {
    const b = this.ball;
    b.owner = -1;
    b.state = kind;
    b.age = 0;
    b.last = a.id;
    b.scored = false;
    b.contact = false;
    b.cool = 0;
    for (const p of this.players) p.has = false;
  }
  target(a = this.you) {
    if (this.solo && a.x < -0.75 && !this.contest) return -1;
    return side(a);
  }
  nearby(a, team) {
    return this.players
      .filter((q) => q.team === team && q.id !== a.id)
      .sort((p, q) => dist(a, p) - dist(a, q));
  }
  cycle() {
    if (this.ended || this.dead) return;
    this.style = (this.style + 1) % 3;
    this.notice(STYLE_NAMES[this.style].toUpperCase(), 0.9);
  }
  handle(code) {
    if (this.ended || this.dead || this.dunk || this.charge) return;
    const a = this.you;
    if (!a.has) {
      if (code === 'c' || code === 'e') this.steal(a);
      else if (code === 'z' || code === 'q') this.contestBall(a);
      return;
    }
    if (this.elapsed - this.lastHandle < 0.16) return;
    const d = this.target(a),
      before = this.elapsed - this.lastHandle,
      old = a.hand,
      back = this.input.x * d < -0.28,
      fast = this.input.sprint || Math.hypot(a.vx, a.vz) > 4.5;
    let name, txt;
    if (code === 'z' || (back && (code === 'q' || code === 'e'))) {
      name = fast && !back ? 'spin_move_360' : 'stepback_gather';
      txt = name === 'spin_move_360' ? 'SPIN 360' : 'STEP-BACK';
    } else if (code === 'c') {
      name = this.combo % 2 ? 'behind_the_back_wrap' : 'between_the_legs';
      txt = name === 'between_the_legs' ? 'BETWEEN THE LEGS' : 'BEHIND THE BACK';
      a.hand *= -1;
    } else {
      a.hand = code === 'q' ? -1 : 1;
      name =
        before < 0.65 && old !== a.hand
          ? 'double_crossover'
          : old === a.hand
            ? 'hesitation_hezi'
            : 'crossover_killer';
      txt = {
        double_crossover: 'DOUBLE CROSS',
        hesitation_hezi: 'HESITATION',
        crossover_killer: 'CROSSOVER',
      }[name];
    }
    this.combo = before < 1.5 ? Math.min(8, this.combo + 1) : 1;
    this.lastHandle = this.elapsed;
    this.lastMove = name;
    this.animate(a, name, Math.min(CLIPS[name], 0.72));
    a.moveT = 0.25;
    const step = name === 'stepback_gather';
    a.dashX = (step ? -5.7 : name === 'spin_move_360' ? 5.8 : 1.9) * d;
    a.dashZ = step ? 0 : -a.hand * d * (2.1 + BALLERS[a.key].stats[1] * 0.21);
    const rival = this.nearby(a, 1)[0];
    const broken = rival && dist(a, rival) < 2.35 && this.combo >= 2;
    if (broken) {
      rival.stun = 0.44 + 0.025 * BALLERS[a.key].stats[1];
      this.animate(rival, 'catch_pivot', 0.6);
    }
    this.notice(broken ? 'ANKLE BREAKER!' : txt, 0.78, broken ? 'break' : 'move');
  }
  startShot() {
    if (this.ended || this.dead || this.dunk || this.charge) return;
    const a = this.you;
    if (!a.has) {
      this.contestBall(a);
      return;
    }
    const d = this.target(a),
      distance = dist(a, hoop(d));
    if (
      this.input.sprint &&
      (Math.hypot(a.vx, a.vz) > 1.1 || Math.hypot(this.input.x, this.input.z) > 0.5) &&
      distance < 2.45 + BALLERS[a.key].stats[3] * 0.104 &&
      Math.abs(a.z) < 2.5
    ) {
      this.startDunk(a, d, this.style);
      return;
    }
    if (this.contest) {
      this.notice('AVVICINATI · SPRINT + TIRO', 1.25);
      return;
    }
    this.charge = {
      id: a.id,
      t: 0,
      fade:
        this.input.x * d < -0.26 ||
        (this.lastMove === 'stepback_gather' && this.elapsed - this.lastHandle < 1),
    };
    a.facing = Math.atan2(d * COURT.rim - a.x, -a.z);
    this.animate(
      a,
      this.charge.fade ? 'fadeaway' : 'jumpshot_gather_rise_release_followthrough',
      1.52,
    );
  }
  release() {
    if (this.dunk) {
      if (this.dunk.id === this.control && !this.dunk.committed)
        this.dunk.sync = Math.max(0, 1 - Math.abs(this.dunk.t / 0.95 - 0.58) * 2.8);
      return;
    }
    if (!this.charge) return;
    const { id, t, fade } = this.charge,
      a = this.players[id];
    this.charge = null;
    if (!a.has || this.ended) return;
    const [lo, hi] = greenBand(a),
      v = chargeValue(t),
      quality = t <= 0.82 && v >= lo && v <= hi ? 'green' : t / 0.82 < lo ? 'early' : 'late';
    this.shoot(a, this.target(a), quality, fade);
  }
  shoot(a, d, quality, fade = false) {
    const b = this.ball,
      distance = dist(a, hoop(d)),
      close = distance < 3.8,
      lift = a.y;
    this.charge = null;
    this.loose(a, 'shot');
    const reach = BALLERS[a.key].height;
    const x = a.x + Math.sin(a.facing) * 0.21,
      z = a.z + Math.cos(a.facing) * 0.21,
      y = reach + lift + 0.1;
    let tx = d * COURT.rim,
      tz = 0;
    if (quality === 'early') {
      tx -= d * (COURT.r + 0.025);
      tz = (this.random() - 0.5) * 0.18;
    } else if (quality === 'late') {
      tx += d * (0.38 + this.random() * 0.29);
      tz = (this.random() > 0.5 ? 1 : -1) * (0.31 + 0.21 * this.random());
    }
    const time = (close ? 0.72 : 1.02) + distance * 0.042;
    Object.assign(b, {
      x,
      y,
      z,
      ...ballistic(x, y, z, tx, COURT.y, tz, time),
      flight: {
        d,
        pts: distance >= COURT.three || Math.abs(a.z) > 6.57 ? 3 : 2,
        quality,
        shooter: a.id,
      },
      ttl: time,
    });
    this.stats.attempts++;
    if (quality === 'green') this.stats.greens++;
    a.facing = Math.atan2(tx - a.x, -a.z);
    const anim = close
      ? a.key === 'c'
        ? 'finger_roll'
        : 'euro_step_layup'
      : fade
        ? 'fadeaway'
        : 'jumpshot_gather_rise_release_followthrough';
    this.animate(a, anim, 0.82);
    a.actionAge = 0.29;
    a.jump = 0.58;
    if (a.team === 0)
      this.notice(
        quality === 'green'
          ? 'GREEN RELEASE!'
          : quality === 'early'
            ? 'EARLY · CORTO'
            : 'LATE · LUNGO',
        0.95,
        quality,
        a.id,
      );
    else this.notice(close ? 'ATTACCO AL FERRO' : 'TIRO AVVERSARIO', 0.75, 'shot', a.id);
  }
  startDunk(a, d, style) {
    this.charge = null;
    this.stats.attempts++;
    const r = dist(a, hoop(d));
    this.dunk = {
      id: a.id,
      d,
      style,
      t: 0,
      x: a.x,
      z: a.z,
      range: r,
      chain: this.elapsed - this.lastHandle < 2 ? this.combo : 0,
      sync: 0,
      committed: false,
    };
    this.animate(a, STYLES[style], 1.16);
    a.facing = Math.atan2(d * COURT.rim - a.x, -a.z);
    this.ball.state = 'gather';
    this.notice(STYLE_NAMES[style].toUpperCase(), 0.54, 'gather', a.id);
  }
  stepDunk(dt) {
    const k = this.dunk,
      a = this.players[k.id],
      b = this.ball;
    k.t += dt;
    const t = clamp(k.t / 0.67, 0, 1),
      ease = t * t * (3 - 2 * t);
    a.x = k.x + (k.d * (COURT.rim - 0.73) - k.x) * ease;
    a.z = k.z * (1 - ease);
    a.y =
      1.28 * Math.sin((Math.PI * Math.min(k.t, 1.12)) / 1.12) +
      (k.style === 2 ? 0.12 * Math.sin(t * Math.PI) : 0);
    if (k.style === 2 && k.committed) {
      const swing = clamp((k.t - 0.67) / 0.45, 0, 1);
      a.x -= k.d * 0.13 * Math.sin(Math.PI * 2 * swing);
      a.z += 0.22 * Math.sin(Math.PI * swing);
      a.y = 1.22 * (1 - clamp((swing - 0.48) / 0.52, 0, 1) ** 1.5);
    }
    a.facing = (k.d * Math.PI) / 2;
    if (!k.committed) {
      // Captive ball only: carry it on the sampled palm through the wind-up,
      // then guide the last part of the gather to the hoop. Free ball physics,
      // jump time, scoring, controls and catch radius are unchanged.
      this.dunkRig ??= new NESPixelMotionEngine();
      const [clip, age] = this.clip(a),
        pose = this.dunkRig.sample(clip, age),
        unit = BALLERS[a.key].height / BODY_UNITS,
        two = k.style === 2,
        x = two ? (pose[51] + pose[54]) * 0.5 : a.hand * (pose[54] - 5.3),
        y = two ? (pose[52] + pose[55]) * 0.5 : pose[55],
        z = two ? (pose[53] + pose[56]) * 0.5 : pose[56],
        u = clamp((t - 0.7) / 0.3, 0, 1),
        blend = u * u * (3 - 2 * u),
        xx = a.x + k.d * (z + 2.1) * unit,
        yy = a.y + (y + 5.4) * unit,
        zz = a.z - k.d * x * BALLERS[a.key].breadth * unit;
      b.x = xx + (k.d * COURT.rim - xx) * blend;
      b.y = yy + (COURT.y + 0.03 - yy) * blend;
      b.z = zz * (1 - blend);
      if (t === 1) {
        k.committed = true;
        b.x = k.d * COURT.rim;
        b.z = 0;
        b.y = COURT.y - 0.06;
        b.vx = k.d * 0.2;
        b.vy = -3.3;
        b.vz = 0.15;
        b.owner = -1;
        b.state = 'scored';
        a.has = false;
        this.finishBasket(a, k.d, 2, 'dunk', k);
      }
    }
    if (k.t >= 1.12) {
      a.y = 0;
      this.dunk = null;
    }
  }
  finishBasket(a, d, points, kind, k) {
    const b = this.ball;
    if (b.scored) return;
    b.scored = true;
    this.stats.made++;
    if (kind === 'dunk') this.stats.dunks++;
    this.score[a.team] += points;
    this.rimWave[d > 0 ? 1 : 0] = 1;
    this.dead = kind === 'dunk' ? 1.55 : 1.2;
    this.pendingTeam = this.solo ? 0 : 1 - a.team;
    if (kind === 'dunk' && this.contest) {
      const fresh = !this.styles.includes(k.style);
      const grade = clamp(
        Math.round(
          26 +
            9 * Math.min(1, k.range / 3) +
            Math.min(5, k.chain * 2) +
            (fresh ? 5 : 0) +
            k.sync * 5,
        ),
        25,
        50,
      );
      this.jury.push(grade);
      this.styles.push(k.style);
    }
    this.notice(
      kind === 'dunk' ? 'SLAM DUNK!' : kind === 'green' ? 'SWISH!' : `CANESTRO +${points}`,
      kind === 'dunk' ? 1.38 : 1.05,
      kind === 'dunk' ? 'slam' : kind === 'green' ? 'swish' : 'score',
      a.id,
    );
    if (kind !== 'dunk') this.animate(a, 'celebration_nes', 1.1);
  }
  pass(lob = false, from = this.you, receiver = null) {
    if (this.dead || this.ended || this.dunk || this.charge) return;
    const a = from;
    if (!a.has) {
      if (a.team === 0) {
        const rival = this.owner || this.ball,
          others = this.nearby(rival, 0).filter((p) => p.id !== this.control);
        if (others.length) {
          this.control = others[0].id;
          this.notice('CAMBIO DIFENSORE', 0.7);
        }
      }
      return;
    }
    let mates = this.nearby(a, a.team);
    if (!mates.length) {
      if (a.team === 0) this.notice('NESSUN COMPAGNO IN CAMPO', 0.8);
      return;
    }
    const q = receiver || mates.sort((p, r) => this.passRating(r, a) - this.passRating(p, a))[0],
      d = side(a);
    this.loose(a, 'pass');
    this.shotClock = Math.max(0.1, this.shotClock);
    const b = this.ball,
      tt = lob ? 0.79 : clamp(dist(a, q) / 15, 0.28, 0.72),
      tx = clamp(q.x + q.vx * tt * 0.57, -13.45, 13.45),
      tz = clamp(q.z + q.vz * tt * 0.57, -6.96, 6.96),
      y = 1.36;
    Object.assign(b, {
      x: a.x,
      y,
      z: a.z,
      ...ballistic(a.x, y, a.z, tx, lob ? 2 : 1.28, tz, tt),
      flight: { to: q.id, tx, tz, lob, team: a.team, d },
      ttl: tt,
    });
    this.stats.passes++;
    if (lob) this.stats.lobs++;
    this.animate(a, lob ? 'alley_oop_lob' : 'chest_pass', 0.56);
    this.notice(lob ? 'ALLEY-OOP' : 'PASSAGGIO', 0.65, 'pass', a.id);
  }
  passRating(q, a) {
    const rivals = this.nearby(q, 1 - q.team),
      open = rivals[0] ? dist(q, rivals[0]) : 6;
    return open * 1.65 + (q.x - a.x) * side(a) * 0.45 + q.cut * 0.65;
  }
  contestBall(a) {
    if (this.ended || this.dead || a.has || a.jump > 0.05 || a.stun > 0.1) return;
    this.animate(a, 'vertical_block_contest', 0.85);
    a.jump = 0.84;
  }
  steal(a) {
    if (a.has || a.stealCD > 0 || this.dunk || this.dead || this.charge?.id === a.id) return;
    const q = this.owner;
    a.stealCD = 1.15;
    this.animate(a, 'steal_swipe', 0.55);
    if (
      q &&
      q.team !== a.team &&
      dist(a, q) < 1.13 &&
      q.moveT <= 0 &&
      q.y < 0.18 &&
      this.random() < 0.36 + BALLERS[a.key].stats[4] * 0.035
    ) {
      this.take(a);
      q.stun = 0.28;
      this.stats.steals++;
      this.notice('PALLA RUBATA!', 1, 'steal', a.id);
    }
  }
  steer(a, x, z, speed, dt) {
    const n = Math.hypot(x, z),
      len = Math.max(1, n),
      v = 1 - Math.exp(-12 * dt);
    a.vx += ((x / len) * speed - a.vx) * v;
    a.vz += ((z / len) * speed - a.vz) * v;
    if (Math.hypot(a.vx, a.vz) > 0.36 && !this.charge) a.facing = Math.atan2(a.vx, a.vz);
  }
  ai(a, dt) {
    const d = side(a),
      b = this.ball,
      owner = this.owner,
      spd = 3.1 + BALLERS[a.key].stats[0] * 0.19;
    let tx = a.x,
      tz = a.z,
      speed = spd;
    a.think -= dt;
    if (b.state === 'pass' && b.flight.to === a.id) {
      tx = b.flight.tx;
      tz = b.flight.tz;
      speed = spd * 1.22;
    } else if (!owner) {
      const time = clamp(
        (b.vy + Math.sqrt(Math.max(0, b.vy ** 2 + 2 * G * (b.y - 1.18)))) / G,
        0,
        0.99,
      );
      tx = clamp(b.x + b.vx * time, -13.4, 13.4);
      tz = clamp(b.z + b.vz * time, -6.9, 6.9);
      if (
        b.state === 'shot' &&
        !b.contact &&
        dist(a, b) < 1.45 &&
        b.vy > 0 &&
        a.team !== this.teamOn &&
        b.y < 2.86 &&
        a.think <= 0
      ) {
        this.contestBall(a);
        a.think = 0.72;
      }
    } else if (a.has) {
      const r = dist(a, hoop(d)),
        near = this.nearby(a, 1 - a.team)[0],
        pressure = near ? dist(a, near) : 10,
        zBias = (a.slot % 2 === 0 ? -1 : 1) * 2.1;
      tx = d * (COURT.rim - 1.1);
      tz = Math.abs(a.x) > 9 ? 0 : zBias + 1.35 * Math.sin(this.elapsed * 1.17 + a.id);
      if (a.think <= 0) {
        a.think = 0.46 + this.random() * 0.45;
        const mate = this.nearby(a, a.team).sort(
          (p, q) => this.passRating(q, a) - this.passRating(p, a),
        )[0];
        const cut = mate && dist(mate, hoop(d)) < 3.4 && dist(a, mate) > 1.8;
        if (
          mate &&
          this.heldTime > 0.72 &&
          (cut ||
            (pressure < 2.05 && this.random() < 0.64) ||
            (this.heldTime > 2.3 && this.random() < 0.46))
        ) {
          this.pass(cut || (mate.cut > 0.6 && this.random() < 0.17), a, mate);
          return;
        }
        if (r < 2.02 && pressure > 1.0 && this.random() < 0.42) {
          this.startDunk(a, d, a.key === 'coach' ? 2 : a.key === 'b' ? 1 : 0);
          return;
        }
        if (
          this.heldTime > 0.76 &&
          (r < 4.05 || (r < 7.35 && this.random() < 0.32) || this.shotClock < 2.6)
        ) {
          const pct = clamp(
            0.43 +
              BALLERS[a.key].stats[2] * 0.032 -
              (pressure < 1.8 ? 0.21 : 0) -
              (r > 7 ? 0.17 : 0),
            0.22,
            0.81,
          );
          this.shoot(
            a,
            d,
            this.random() < pct ? 'ai-make' : this.random() < 0.55 ? 'early' : 'late',
          );
          return;
        }
        if (pressure < 1.6) {
          a.hand *= -1;
          a.moveT = 0.21;
          a.dashZ = (a.z >= 0 ? -1 : 1) * 3.9;
          a.dashX = d * 2.9;
          this.animate(a, 'crossover_killer', 0.52);
        }
      }
    } else if (a.team === owner.team) {
      const lane = a.slot % 2 === 0 ? 1 : -1,
        phase = (this.elapsed * 0.28 + a.slot * 0.41 + a.id * 0.1) % 1,
        cut = phase > 0.61 && Math.abs(owner.x) > 3;
      a.cut = cut ? 1 : 0;
      tx = clamp(owner.x + d * (cut ? 4.7 : 2.8), -11.7, 11.7);
      if (cut) tx = d * 11.45;
      tz = cut ? lane * 0.82 : lane * (3.85 + 1.15 * Math.sin(this.elapsed * 0.58 + a.slot));
      if (dist(a, owner) < 2.1) tz += 2 * lane;
      speed *= cut ? 1.06 : 0.82;
    } else {
      const opp = this.players.find((p) => p.team !== a.team && p.slot === a.slot) || owner,
        mark = opp.has
          ? opp
          : this.players.some((q) => q.team === a.team && q.slot === owner.slot)
            ? opp
            : owner;
      const toward = hoop(-d),
        dx = toward.x - mark.x,
        dz = -mark.z,
        n = Math.hypot(dx, dz) || 1,
        lead = mark.has ? 1.35 : 1.04;
      tx = mark.x + (dx / n) * lead + mark.vx * 0.12;
      tz = mark.z + (dz / n) * lead + mark.vz * 0.13;
      speed *= 0.95;
      if (
        this.charge?.id === mark.id &&
        dist(a, mark) < 2.1 &&
        this.charge.t > 0.38 &&
        a.think <= 0
      ) {
        this.contestBall(a);
        a.think = 0.95;
      }
      if (mark.has && dist(a, mark) < 1.03 && this.heldTime > 1.6 && a.think <= 0) {
        this.steal(a);
        a.think = 0.75 + this.random();
      }
    }
    this.steer(a, tx - a.x, tz - a.z, speed, dt);
    if (owner && !a.has && owner.team !== a.team)
      a.facing = Math.atan2(owner.x - a.x, owner.z - a.z);
  }
  followBall() {
    const a = this.owner;
    if (!a) return;
    const b = this.ball,
      d = Math.sin(a.facing),
      z = Math.cos(a.facing),
      s = a.hand,
      charge = this.charge?.id === a.id,
      energy = Math.abs(Math.cos(a.phase * TAU * 1.52));
    let lateral = s * 0.46,
      front = 0.23,
      high = 0.15 + 0.94 * energy;
    if (a.action === 'between_the_legs') lateral = s * 0.24;
    else if (a.action === 'behind_the_back_wrap') front = -0.28;
    else if (a.action === 'crossover_killer' || a.action === 'double_crossover')
      lateral =
        s * 0.47 * Math.cos((a.actionAge * TAU) / (a.action === 'double_crossover' ? 0.3 : 0.64));
    if (charge) {
      lateral = 0.14;
      front = 0.34;
      high = 1.27 + 0.71 * Math.min(1, this.charge.t / 0.56);
    }
    Object.assign(b, {
      x: a.x + z * lateral + d * front,
      z: a.z - d * lateral + z * front,
      y: a.y + high,
      vx: a.vx,
      vz: a.vz,
      vy: 0,
    });
  }
  integrate(dt) {
    const b = this.ball,
      oldY = b.y,
      oldX = b.x;
    b.age += dt;
    b.cool = Math.max(0, (b.cool || 0) - dt);
    b.x += b.vx * dt;
    b.z += b.vz * dt;
    b.y += b.vy * dt - 0.5 * G * dt * dt;
    b.vy -= G * dt;
    const f = b.flight;
    if (b.state === 'pass') {
      const target = this.players[f.to],
        near = this.players.filter(
          (a) => a.team !== f.team && dist(a, b) < 0.44 && b.y < 1.78 + a.y,
        );
      if (b.age > 0.17 && near.length) {
        this.take(near[0]);
        this.stats.steals++;
        this.notice('INTERCETTO', 0.9, 'steal', near[0].id);
        return;
      }
      if (b.age >= b.ttl - 0.05 && dist(target, b) < 1.6 && b.y < 2.52) {
        this.take(target);
        this.animate(target, 'catch_pivot', 0.5);
        if (f.lob && dist(target, hoop(f.d)) < 3.3)
          this.startDunk(target, f.d, target.key === 'b' ? 1 : 0);
        return;
      }
      if (b.age > b.ttl + 0.22) b.state = 'loose';
    }
    if (b.state === 'shot' && f) {
      const d = f.d,
        bx = d * COURT.rim,
        dx = b.x - bx,
        dz = b.z,
        horiz = Math.hypot(dx, dz),
        br = COURT.ball;
      // A descending centre within the inner edge scores, never an upward pass through the net.
      if (b.vy < 0 && oldY >= COURT.y && b.y <= COURT.y && horiz < COURT.r - br + 0.012) {
        b.state = 'scored';
        this.finishBasket(this.players[f.shooter], d, f.pts, f.quality);
      }
      if (!b.scored && !b.cool) {
        const rr = COURT.r,
          rx = horiz ? (dx / horiz) * rr : rr,
          rz = horiz ? (dz / horiz) * rr : 0,
          nx = dx - rx,
          ny = b.y - COURT.y,
          nz = dz - rz,
          n = Math.hypot(nx, ny, nz);
        if (f.quality !== 'green' && f.quality !== 'ai-make' && n < br + 0.037 && n > 0.0001) {
          const dot = (b.vx * nx + b.vy * ny + b.vz * nz) / n;
          if (dot < 0) {
            const factor = (1.69 * dot) / n;
            b.vx -= factor * nx;
            b.vy -= factor * ny;
            b.vz -= factor * nz;
            b.x = bx + rx + (nx / n) * (br + 0.039);
            b.y = COURT.y + (ny / n) * (br + 0.039);
            b.z = rz + (nz / n) * (br + 0.039);
            b.contact = true;
            b.cool = 0.065;
            this.stats.rims++;
            this.rimWave[d > 0 ? 1 : 0] = 0.62;
            this.notice('FERRO!', 0.64, 'rim', f.shooter);
          }
        }
      }
      if (
        !b.scored &&
        Math.abs(b.z) < 1.04 &&
        b.y > 2.81 &&
        b.y < 4.16 &&
        oldX * d < COURT.board - br &&
        b.x * d >= COURT.board - br
      ) {
        b.x = d * (COURT.board - br - 0.008);
        b.vx = -b.vx * 0.72;
        b.vy *= 0.88;
        b.contact = true;
        this.stats.boards++;
        this.notice('TABELLONE', 0.6, 'rim', f.shooter);
      }
      if (!b.scored && b.age > 0.095 && b.age < 0.53 && f.quality !== 'green') {
        const blocker = this.players.find(
          (a) =>
            a.team !== this.teamOn &&
            a.jump > 0.12 &&
            dist(a, b) < 0.79 &&
            b.y < BALLERS[a.key].height + 0.35 + a.y,
        );
        if (blocker) {
          this.stats.blocks++;
          b.state = 'loose';
          b.vx = -d * 2.8;
          b.vz = (blocker.z > b.z ? -1 : 1) * 2.4;
          b.vy = 0.65;
          b.contact = true;
          this.notice('STOPPATA!', 1, 'block', blocker.id);
        }
      }
    }
    if (b.y < COURT.ball) {
      b.y = COURT.ball;
      b.vy = Math.abs(b.vy) * 0.63;
      b.vx *= 0.82;
      b.vz *= 0.82;
      b.contact = true;
      if (b.state !== 'scored') b.state = 'loose';
    }
    if (this.dead || b.state === 'scored') return;
    if ((b.state === 'loose' || (b.state === 'shot' && b.contact)) && b.age > 0.23) {
      const reach = this.players
        .filter(
          (a) =>
            a.stun <= 0 &&
            dist(a, b) < (a.key === 'c' ? 1.06 : 0.92) &&
            b.y < BALLERS[a.key].height - 0.23 + a.y,
        )
        .sort((p, q) => dist(p, b) - dist(q, b));
      if (reach.length) {
        this.stats.rebounds++;
        this.take(reach[0]);
        this.shotClock = 18;
        this.animate(reach[0], 'rebound_snatch', 0.61);
        this.notice('RIMBALZO!', 0.75, 'rebound', reach[0].id);
        return;
      }
    }
    if (Math.abs(b.x) > 14.5 || Math.abs(b.z) > 8.0 || b.age > 7) {
      this.dead = 0.86;
      this.pendingTeam = this.solo ? 0 : 1 - this.teamOn;
      this.notice('FUORI · RIMESSA', 0.85, 'turn');
    }
  }
  tick(dt = FIXED) {
    if (this.ended) return;
    this.elapsed += dt;
    this.msg.ttl = Math.max(0, this.msg.ttl - dt);
    this.rimWave = this.rimWave.map((x) => Math.max(0, x - dt * 2));
    for (const a of this.players) {
      a.actionAge += dt;
      if (a.action && a.actionAge >= a.actionDur) a.action = '';
      a.stealCD = Math.max(0, a.stealCD - dt);
      a.stun = Math.max(0, a.stun - dt);
      a.phase += dt * (0.92 + 0.055 * Math.hypot(a.vx, a.vz));
      if (a.jump > 0) {
        a.jump = Math.max(0, a.jump - dt);
        a.y = (0.61 + 0.023 * BALLERS[a.key].stats[3]) * Math.sin((Math.PI * a.jump) / 0.84);
      } else if (!this.dunk || a.id !== this.dunk.id) a.y = 0;
    }
    if (this.dead) {
      this.dead = Math.max(0, this.dead - dt);
      if (this.dunk) this.stepDunk(dt);
      if (this.ball.state === 'scored') this.integrate(dt);
      if (!this.dead) {
        if (
          (this.contest && this.jury.length >= 3) ||
          (!this.solo &&
            (Math.max(...this.score) >= 11 || this.sudden) &&
            this.score[0] !== this.score[1])
        ) {
          this.ended = true;
          return;
        }
        this.inbound(this.pendingTeam);
      }
      return;
    }
    if (this.dunk) {
      this.stepDunk(dt);
      return;
    }
    if (!this.solo) {
      this.time = Math.max(0, this.time - dt);
      if (this.time === 0 && !['shot', 'gather'].includes(this.ball.state)) {
        if (this.score[0] !== this.score[1]) {
          this.ended = true;
          return;
        }
        this.sudden = true;
      }
      if (this.ball.state === 'held' || this.ball.state === 'pass')
        this.shotClock = Math.max(0, this.shotClock - dt);
      if (this.shotClock === 0 && this.ball.state !== 'shot') {
        this.dead = 0.9;
        this.pendingTeam = 1 - this.teamOn;
        this.notice('18 SECONDI · CAMBIO', 0.9, 'turn');
        return;
      }
    }
    if (this.owner) this.heldTime += dt;
    for (const a of this.players) {
      if (a.stun > 0) {
        a.vx *= 0.91;
        a.vz *= 0.91;
      } else if (a.moveT > 0) {
        a.moveT -= dt;
        a.vx = a.dashX;
        a.vz = a.dashZ;
      } else if (a.id === this.control) {
        const speed =
          (2.65 + BALLERS[a.key].stats[0] * 0.185) *
          (this.input.sprint ? 1.56 : 1) *
          (this.charge?.id === a.id ? 0.17 : 1);
        this.steer(a, this.input.x, this.input.z, speed, dt);
        if (!a.has && this.owner && Math.hypot(a.vx, a.vz) < 0.35)
          a.facing = Math.atan2(this.owner.x - a.x, this.owner.z - a.z);
      } else this.ai(a, dt);
      a.x = clamp(a.x + a.vx * dt, -13.62, 13.62);
      a.z = clamp(a.z + a.vz * dt, -7.17, 7.17);
    }
    // Small separation radius leaves driving lanes while preventing athletes from occupying one pixel.
    for (let i = 0; i < this.players.length; i++)
      for (let j = i + 1; j < this.players.length; j++) {
        const a = this.players[i],
          b = this.players[j],
          dx = b.x - a.x || 0.001,
          dz = b.z - a.z,
          r = Math.hypot(dx, dz),
          over = 0.56 - r;
        if (over > 0) {
          a.x -= (0.5 * over * dx) / r;
          a.z -= (0.5 * over * dz) / r;
          b.x += (0.5 * over * dx) / r;
          b.z += (0.5 * over * dz) / r;
        }
      }
    if (this.charge) {
      this.charge.t += dt;
      const a = this.players[this.charge.id];
      a.y = 0.56 * Math.sin(Math.PI * clamp((this.charge.t - 0.17) / 0.91, 0, 1));
      if (this.charge.t >= 1.5) this.release();
    }
    if (this.ball.state === 'held') this.followBall();
    else if (this.ball.state !== 'gather') this.integrate(dt);
  }
  clip(a) {
    if (a.action) {
      const p = clamp(a.actionAge / Math.max(0.01, a.actionDur), 0, 0.998);
      return [a.action, p * CLIPS[a.action]];
    }
    const speed = Math.hypot(a.vx, a.vz);
    const id = a.has
      ? speed > 2.8
        ? speed > 4.75
          ? 'sprint'
          : 'jog'
        : `stationary_dribble_${a.hand > 0 ? 'R' : 'L'}`
      : this.teamOn !== a.team
        ? `defensive_slide_${a.vz < 0 ? 'L' : 'R'}`
        : a.cut
          ? 'cut_run'
          : speed > 0.6
            ? 'jog'
            : 'idle_triple_threat';
    return [id, a.phase];
  }
}
