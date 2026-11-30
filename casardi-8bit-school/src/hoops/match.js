import { beginFinish, advanceFinish } from './finishes.js';
import { receiver, callPick, updatePick, steerPick } from './teamplay.js';
// Independent fixed-step rules/AI. x runs along the court, z across it, y is height.
import { BALLERS, ROSTER_CONFIG, MODES } from './roster.js';
import { CLIPS, clamp, TAU, NESPixelMotionEngine, BODY_UNITS } from './motion.js';
import {
  COURT,
  STYLES,
  STYLE_NAMES,
  DUNK,
  G,
  greenBand,
  chargeValue,
  releaseGrade,
  bankLane,
  bankArc,
  bodyResistance,
  dist,
  hoop,
  side,
  centre,
} from './rules.js';
export { COURT, STYLES, STYLE_NAMES, greenBand, chargeValue } from './rules.js';
export const FIXED = 1 / 120;
const fmtN = (n) => String(n).padStart(2, '0');
export const clock = (n) =>
  Math.floor(Math.max(0, Math.ceil(n)) / 60) + ':' + fmtN(Math.max(0, Math.ceil(n)) % 60);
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
      goods: 0,
      banks: 0,
      rolls: 0,
      posters: 0,
      rejections: 0,
      screens: 0,
      airCatches: 0,
      ignitions: 0,
      breaks: 0,
    };
    this.jury = [];
    this.styles = [];
    this.events = [];
    this.fx = [];
    this.fxId = 0;
    this.streak = [0, 0];
    this.fire = [false, false];
    this.screen = null;
    this.lastRelease = null;
    this.lastBounce = -1;
    this.netImpulse = [null, null];
    this.cheerUntil = 0;
    this.ballRig = new NESPixelMotionEngine();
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
        burst: 0,
        screenHold: 0,
        rhythmUntil: -10,
        streak: 0,
        clamped: false,
        fxUntil: 0,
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
  emit(kind, p, extra = {}) {
    const e = {
      seq: ++this.fxId,
      at: this.elapsed,
      kind,
      x: p?.x || 0,
      y: p?.y || 0,
      z: p?.z || 0,
      who: p?.id ?? this.control,
      ...extra,
    };
    this.fx.push(e);
    if (this.fx.length > 80) this.fx.shift();
    return e;
  }
  positive(a, score = false) {
    const t = a.team;
    if (score) {
      this.streak[1 - t] = 0;
      this.fire[1 - t] = false;
      for (const q of this.players) if (q.team !== t) q.streak = 0;
    }
    a.streak++;
    this.streak[t]++;
    if (this.streak[t] >= 3 && !this.fire[t]) {
      this.fire[t] = true;
      this.stats.ignitions++;
      this.emit('ignite', a, { text: 'ON FIRE!' });
    }
  }
  cancelCharge() {
    if (!this.charge) return;
    const a = this.players[this.charge.id];
    a.y = 0;
    a.jump = 0;
    a.action = '';
    this.charge = null;
    this.followBall();
  }
  facing(a) {
    return (
      a.facing + (a.action === 'spin_move_360' ? TAU * clamp(a.actionAge / a.actionDur, 0, 1) : 0)
    );
  }
  dunkEligible(a = this.you) {
    return (
      a.has &&
      this.input.sprint &&
      (Math.hypot(a.vx, a.vz) > 1.1 || Math.hypot(this.input.x, this.input.z) > 0.5) &&
      dist(a, hoop(this.target(a))) < 2.45 + BALLERS[a.key].stats[3] * 0.104 &&
      Math.abs(a.z) < 2.5
    );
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
        burst: 0,
        screenHold: 0,
        rhythmUntil: -10,
        landT: 0,
        fallen: 0,
        oopLift: false,
        clamped: false,
        fxUntil: 0,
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
    this.screen = null;
    this.lastBounce = -1;
    for (const q of this.players) {
      q.burst = q.screenHold = 0;
      q.rhythmUntil = -10;
      q.rhythmPending = null;
    }
    this.emit('whistle', a);
    this.control = this.players.find((p) => p.team === 0 && p.slot === 0).id;
    this.take(a);
    this.followBall();
  }
  take(a) {
    const b = this.ball,
      prev = this.teamOn;
    this.lastBounce = -1;
    this.beatId = null;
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
      this.screen = null;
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
    this.style = (this.style + 1) % STYLES.length;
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
    const rival = this.nearby(a, 1 - a.team)[0],
      // Tangent to the line to the rim: punish a defender actually sliding the wrong way.
      rx = d * COURT.rim - a.x,
      rz = -a.z,
      rn = Math.hypot(rx, rz) || 1,
      ux = -rz / rn,
      uz = rx / rn,
      cutSign = Math.sign(a.dashX * ux + a.dashZ * uz),
      slide = rival ? rival.vx * ux + rival.vz * uz : 0;
    const broken =
      rival &&
      dist(a, rival) < 1.9 &&
      cutSign * slide < -0.48 &&
      rival.stun <= 0 &&
      !step &&
      name !== 'hesitation_hezi';
    if (broken) {
      a.burst = 0.38;
      a.fxUntil = this.elapsed + 0.55;
      a.fxTone = 'gold';
      rival.vx -= cutSign * ux * 4.2;
      rival.vz -= cutSign * uz * 4.2;
      rival.stun = 0.55;
      this.animate(rival, 'catch_pivot', 0.55);
      this.stats.breaks++;
    }
    a.rhythmPending = { end: this.elapsed + 0.25, clean: true };
    this.emit('squeak', a, { text: broken ? 'ANKLE BREAKER!' : null });
    this.notice(broken ? 'ANKLE BREAKER!' : txt, 0.78, broken ? 'break' : 'move');
  }
  timeDunk() {
    const k = this.dunk;
    if (k && k.id === this.control && !k.committed && !k.rejected) {
      k.sync = Math.max(k.sync, clamp(1 - Math.abs(k.t - 0.724) / 0.115, 0, 1));
      k.tapped = true;
    }
  }
  startShot() {
    if (this.ended || this.dead || this.charge) return;
    const a = this.you;
    if (this.dunk) {
      if (this.dunk.id === a.id) this.timeDunk();
      else if (a.team !== this.players[this.dunk.id].team) this.contestBall(a);
      return;
    }
    if (!a.has) {
      this.contestBall(a);
      return;
    }
    const d = this.target(a);
    if (this.dunkEligible(a)) {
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
      rhythm: this.elapsed < a.rhythmUntil,
      bank: bankLane(a, d, this.input),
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
      this.timeDunk();
      return;
    }
    if (!this.charge) return;
    const c = this.charge,
      a = this.players[c.id];
    if (!a.has || this.ended) return;
    const band = greenBand(a, this),
      quality = releaseGrade(c.t, band);
    this.shoot(a, this.target(a), quality, c.fade, {
      bank: c.bank || bankLane(a, this.target(a), this.input),
      delta: c.t / 0.82 - centre,
      band,
    });
  }
  shoot(a, d, quality, fade = false, setup = {}) {
    const b = this.ball,
      distance = dist(a, hoop(d)),
      close = distance < 3.8,
      x = this.charge ? b.x : a.x + Math.sin(a.facing) * 0.21,
      z = this.charge ? b.z : a.z + Math.cos(a.facing) * 0.21,
      y = this.charge ? b.y : BALLERS[a.key].height + a.y + 0.1;
    const bank = (setup.bank ?? bankLane(a, d, null)) && d * x < COURT.board - 0.22;
    this.charge = null;
    this.loose(a, 'shot');
    const delta = setup.delta ?? (quality === 'early' ? -0.42 : quality === 'late' ? 0.39 : 0),
      scatter = clamp((Math.abs(delta) - 0.09) / 0.65, 0, 1),
      ang = this.random() * TAU,
      good = quality === 'good',
      err = good
        ? COURT.r * 0.65
        : quality === 'early' || quality === 'late'
          ? 0.17 + 0.24 * scatter
          : 0;
    let tx = d * COURT.rim,
      tz = 0,
      ty = COURT.y;
    if (good) {
      tx += Math.cos(ang) * err;
      tz = Math.sin(ang) * err;
    } else if (err) {
      tx += d * (quality === 'early' ? -1 : 1) * err;
      tz = (this.random() - 0.5) * (0.12 + 0.22 * scatter);
      if (quality === 'late') tz += (this.random() < 0.5 ? -1 : 1) * (0.19 + 0.08 * scatter);
    }
    const after = [tx, tz],
      glass = bank ? bankArc(x, y, z, tz, tx, d) : null;
    if (glass) {
      tx = glass.tx;
      ty = 3.35;
      tz = glass.tz;
    }
    const travel = Math.hypot(x - tx, z - tz),
      time =
        glass?.time ?? Math.max(0.68, Math.sqrt(Math.max(0.1, (2 * (ty - y + 1.07 * travel)) / G)));
    Object.assign(b, {
      x,
      y,
      z,
      ...ballistic(x, y, z, tx, ty, tz, time),
      flight: {
        d,
        pts: distance >= COURT.three || Math.abs(a.z) > 6.57 ? 3 : 2,
        quality,
        shooter: a.id,
        bank,
        glass,
        after,
        bankHit: false,
        rolls: 0,
        rollBias: this.random(),
        delta,
      },
      ttl: time,
    });
    this.stats.attempts++;
    if (quality === 'green') this.stats.greens++;
    if (good) this.stats.goods++;
    a.facing = Math.atan2(tx - a.x, tz - a.z);
    this.animate(
      a,
      close
        ? a.key === 'c'
          ? 'finger_roll'
          : 'euro_step_layup'
        : fade
          ? 'fadeaway'
          : 'jumpshot_gather_rise_release_followthrough',
      0.82,
    );
    a.actionAge = 0.29;
    a.jump = 0.58;
    const lab =
      {
        green: 'GREEN RELEASE!',
        good: 'GOOD · BUON TOCCO',
        early: 'EARLY · CORTO',
        late: 'LATE · LUNGO',
      }[quality] || 'TIRO';
    this.lastRelease = { who: a.id, quality, bank, until: this.elapsed + 0.8 };
    this.emit('release', a, { quality });
    this.notice(
      a.team === 0 ? lab : bank ? 'TIRO DI TABELLA' : 'TIRO AVVERSARIO',
      0.8,
      quality,
      a.id,
    );
  }
  startDunk(a, d, style, air = false) {
    beginFinish(this, a, d, style, air);
  }
  stepDunk(dt) {
    advanceFinish(this, dt);
  }
  pick(a = this.you) {
    return callPick(this, a);
  }
  receiver(a = this.you) {
    return receiver(this, a);
  }
  finishBasket(a, d, points, kind, k) {
    const b = this.ball;
    if (b.scored) return;
    b.scored = true;
    this.positive(a, true);
    this.screen = null;
    this.cheerUntil = this.elapsed + 2;
    this.netImpulse[d > 0 ? 1 : 0] = { at: this.elapsed, vx: b.vx, vy: b.vy, vz: b.vz };
    this.rimWave[d > 0 ? 1 : 0] = 1;
    this.emit(
      kind === 'dunk' ? 'slam' : kind === 'green' ? 'swish' : kind === 'bank' ? 'bank' : 'basket',
      { x: d * COURT.rim, y: COURT.y, z: 0 },
      {
        who: a.id,
        pts: points,
        poster: !!k?.poster,
        text: k?.poster
          ? 'POSTERIZED!'
          : kind === 'bank'
            ? `TABELLONE +${points}!`
            : kind === 'green'
              ? `SWISH! +${points}`
              : `+${points}!`,
      },
    );
    if (kind === 'bank') this.stats.banks++;
    if (kind === 'dunk') {
      a.fxUntil = this.elapsed + 0.64;
      a.fxTone = 'coral';
    }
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
      kind === 'dunk'
        ? k.poster
          ? 'POSTERIZED!'
          : 'SLAM DUNK!'
        : kind === 'bank'
          ? `TABELLONE +${points}!`
          : kind === 'green'
            ? 'SWISH!'
            : `CANESTRO +${points}`,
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
    const q = receiver || this.receiver(a),
      d = side(a);
    this.loose(a, 'pass');
    this.shotClock = Math.max(0.1, this.shotClock);
    const b = this.ball,
      aerial = lob && dist(q, hoop(d)) <= 4.2,
      tt = lob ? (aerial ? 0.86 : 0.78) : clamp(dist(a, q) / 15, 0.28, 0.72),
      tx = clamp(
        aerial ? q.x + (d * (COURT.rim - 0.7) - q.x) * 0.69 : q.x + q.vx * tt * 0.51,
        -13.45,
        13.45,
      ),
      tz = clamp(aerial ? q.z * 0.33 : q.z + q.vz * tt * 0.51, -6.96, 6.96),
      y = Math.max(1.25, b.y);
    Object.assign(b, {
      x: a.x,
      y,
      z: a.z,
      ...ballistic(a.x, y, a.z, tx, aerial ? 3.12 : lob ? 2 : 1.28, tz, tt),
      flight: { to: q.id, tx, tz, lob, aerial, team: a.team, d, launched: false },
      ttl: tt,
    });
    this.emit(lob ? 'lob' : 'pass', a);
    this.stats.passes++;
    if (lob) this.stats.lobs++;
    this.animate(a, lob ? 'alley_oop_lob' : 'chest_pass', 0.56);
    this.notice(lob ? 'ALLEY-OOP' : 'PASSAGGIO', 0.65, 'pass', a.id);
  }
  passRating(q, a) {
    const rivals = this.nearby(q, 1 - q.team),
      open = rivals[0] ? dist(q, rivals[0]) : 6;
    const dx = q.x - a.x,
      dz = q.z - a.z,
      r = Math.hypot(dx, dz) || 1,
      m = Math.hypot(this.input.x, this.input.z),
      aim =
        a.id === this.control && m > 0.22
          ? ((this.input.x * dx + this.input.z * dz) / (m * r)) * 8.2
          : 0;
    return (
      aim +
      (this.screen?.phase === 'roll' && this.screen.who === q.id ? 2.4 : 0) +
      open * 1.65 +
      (q.x - a.x) * side(a) * 0.45 +
      q.cut * 0.65
    );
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
      this.random() < (0.36 + BALLERS[a.key].stats[4] * 0.035) * (this.fire[q.team] ? 0.48 : 1)
    ) {
      this.take(a);
      q.stun = 0.28;
      this.stats.steals++;
      this.positive(a);
      this.emit('steal', a, { text: 'RUBATA!' });
      this.notice('PALLA RUBATA!', 1, 'steal', a.id);
    }
  }
  steer(a, x, z, speed, dt) {
    speed *= (this.fire[a.team] ? 1.15 : 1) * (a.burst > 0 ? 1.35 : 1);
    const n = Math.hypot(x, z),
      len = Math.max(1, n),
      v = 1 - Math.exp(-12 * dt);
    const speed0 = Math.hypot(a.vx, a.vz);
    if (
      n > 0.15 &&
      speed0 > 2.5 &&
      (a.vx * x + a.vz * z) / (speed0 * n) < 0.24 &&
      this.elapsed > (a.squeakAt || 0)
    ) {
      this.emit('squeak', a);
      a.squeakAt = this.elapsed + 0.3;
    }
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
    if (steerPick(this, a, dt)) return;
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
        // A crowded rim is not an automatic lob: kick out or stop short for a jumper.
        const paint = this.players.filter(
          (q) => q.team !== a.team && dist(q, hoop(d)) < 1.7,
        ).length;
        const rethink = this.rethinkPaint > this.elapsed,
          cut = mate && !rethink && paint < 2 && dist(mate, hoop(d)) < 3.4 && dist(a, mate) > 1.8;
        if (
          mate &&
          this.heldTime > 0.72 &&
          (cut ||
            (pressure < 2.05 && this.random() < 0.64) ||
            (this.heldTime > 2.3 && this.random() < 0.46))
        ) {
          this.pass(cut || (!paint && !rethink && mate.cut > 0.6 && this.random() < 0.17), a, mate);
          return;
        }
        if (mate && pressure < 1.65 && this.heldTime > 1.0 && !this.screen && this.random() < 0.28)
          this.pick(a);
        if (!rethink && paint < 2 && r < 2.3 && this.random() < 0.46) {
          this.startDunk(a, d, a.key === 'coach' ? 2 : a.key === 'b' ? 1 : 0);
          return;
        }
        if (
          this.heldTime > 0.76 &&
          (r < 4.05 || (r < 7.35 && this.random() < 0.32) || this.shotClock < 2.6)
        ) {
          const pct = clamp(
            0.31 +
              (greenBand(a, this)[1] - centre) * 1.52 +
              BALLERS[a.key].stats[2] * 0.032 -
              (pressure < 1.8 ? 0.21 : 0) -
              (r > 7 ? 0.17 : 0),
            0.22,
            0.81,
          );
          this.shoot(
            a,
            d,
            this.random() < pct
              ? this.random() < 0.58
                ? 'green'
                : 'good'
              : this.random() < 0.55
                ? 'early'
                : 'late',
          );
          return;
        }
        if (pressure < 1.6) {
          a.hand *= -1;
          a.moveT = 0.21;
          a.dashZ = (a.z >= 0 ? -1 : 1) * 3.9;
          a.dashX = d * 2.9;
          this.animate(a, 'crossover_killer', 0.52);
          a.rhythmPending = { end: this.elapsed + 0.21, clean: true };
          this.emit('squeak', a);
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
      charge = this.charge?.id === a.id,
      [id, t] = this.clip(a),
      raw = this.ballRig.sample(id, t),
      h = a.hand > 0 ? 60 : 57,
      unit = BALLERS[a.key].height / BODY_UNITS,
      world = this.facing(a),
      si = Math.sin(world),
      co = Math.cos(world),
      cycles = id.startsWith('stationary') || id === 'double_crossover' ? 2 : 1,
      beats = (t / CLIPS[id]) * cycles,
      beat = beats - Math.floor(beats),
      half = Math.min(1, Math.abs(2 * beat - 1)),
      // The sample's palm is the return point, not an independently oscillating target.
      pocket = a.y + raw[h + 1] * unit - COURT.ball;
    let lateral = raw[h] * unit * BALLERS[a.key].breadth,
      front = raw[h + 2] * unit,
      high = COURT.ball + (pocket - COURT.ball) * (1 - (1 - half) ** 2);
    if (charge) {
      lateral = 0.14;
      front = 0.34;
      high = a.y + 1.27 + 0.71 * Math.min(1, this.charge.t / 0.56);
      this.beatId = null;
    } else {
      const floor = Math.floor(beats + 0.5);
      if (this.beatId === id && floor !== this.beatCount && this.elapsed - this.lastBounce > 0.13) {
        high = COURT.ball;
        this.lastBounce = this.elapsed;
        this.emit('dribble', a);
      }
      this.beatId = id;
      this.beatCount = floor;
      this.dribbleWrist = [raw[h - 6], raw[h - 5], raw[h - 4]];
    }
    Object.assign(b, {
      x: a.x + co * lateral + si * front,
      y: high,
      z: a.z - si * lateral + co * front,
      vx: 0,
      vy: 0,
      vz: 0,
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
        this.positive(near[0]);
        this.emit('steal', near[0], { text: 'INTERCETTO!' });
        this.notice('INTERCETTO', 0.9, 'steal', near[0].id);
        return;
      }
      if (f.aerial && !f.launched && b.age >= b.ttl - 0.42) {
        f.launched = true;
        target.jump = 0.84;
        target.oopLift = true;
        this.animate(target, 'rebound_snatch', 0.76);
      }
      if (
        f.aerial &&
        f.launched &&
        target.y > 0.35 &&
        b.age >= b.ttl - 0.035 &&
        dist(target, b) < 0.93 &&
        b.y > 2.6 &&
        b.y < BALLERS[target.key].height + target.y + 0.47
      ) {
        this.stats.airCatches++;
        this.emit('aircatch', target, { height: b.y });
        this.take(target);
        target.rhythmUntil = this.elapsed + 0.9;
        this.startDunk(target, f.d, target.key === 'b' ? 1 : 2, true);
        return;
      }
      if (!f.aerial && b.age >= b.ttl - 0.05 && dist(target, b) < 1.6 && b.y < 2.52) {
        this.take(target);
        this.animate(target, 'catch_pivot', 0.5);
        target.rhythmUntil = this.elapsed + 0.9;
        this.emit('catch', target);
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
        this.finishBasket(this.players[f.shooter], d, f.pts, f.bankHit ? 'bank' : f.quality);
      }
      if (!b.scored && !b.cool) {
        const rr = COURT.r,
          rx = horiz ? (dx / horiz) * rr : rr,
          rz = horiz ? (dz / horiz) * rr : 0,
          nx = dx - rx,
          ny = b.y - COURT.y,
          nz = dz - rz,
          n = Math.hypot(nx, ny, nz);
        if (n < br + 0.037 && n > 0.0001) {
          const dot = (b.vx * nx + b.vy * ny + b.vz * nz) / n;
          if (dot < 0) {
            const factor = ((f.quality === 'good' ? 1.42 : 1.67) * dot) / n;
            b.vx -= factor * nx;
            b.vy -= factor * ny;
            b.vz -= factor * nz;
            b.x = bx + rx + (nx / n) * (br + 0.039);
            b.y = COURT.y + (ny / n) * (br + 0.039);
            b.z = rz + (nz / n) * (br + 0.039);
            if (f.quality === 'good') {
              // Soft normal restitution above, energy lost to rim friction below.
              // Preserve some tangential spin; the next downward crossing decides the basket.
              const ax = rx / rr,
                az = rz / rr,
                tan = clamp((-az * b.vx + ax * b.vz) * 0.12, -0.23, 0.23),
                spin = f.rollBias;
              b.vy = clamp(Math.abs(b.vy) * 0.72 + 0.54, 0.94, 1.63);
              const fall =
                (b.vy + Math.sqrt(Math.max(0.03, b.vy * b.vy + 2 * G * (b.y - COURT.y)))) / G;
              // Spin on first touch can carry it onto the opposite lip. Once
              // it loses that spin it runs off the inner or the outer edge.
              const opp =
                  !f.rolls && ((spin > 0.25 && spin < 0.49) || (spin > 0.81 && spin < 0.91)),
                out = spin > 0.77,
                aim = opp ? -0.24 : out ? 0.7 : 0.025,
                radial = (aim - Math.hypot(b.x - bx, b.z)) / Math.max(0.11, fall);
              b.vx = ax * radial - az * tan;
              b.vz = az * radial + ax * tan;
              f.rolls++;
              this.stats.rolls++;
            }
            this.emit('clang', b, { who: f.shooter });
            b.contact = true;
            b.cool = 0.065;
            this.stats.rims++;
            this.rimWave[d > 0 ? 1 : 0] = 0.62;
            this.notice(
              f.quality === 'good' ? 'SHOOTER’S ROLL…' : 'FERRO!',
              0.64,
              'rim',
              f.shooter,
            );
          }
        }
      }
      if (
        !b.scored &&
        Math.abs(b.z) < 1.04 &&
        b.y > 2.81 &&
        b.y < 4.16 &&
        oldX * d < COURT.board - 0.14 &&
        b.x * d >= COURT.board - 0.14
      ) {
        b.x = d * (COURT.board - 0.145);
        if (f.bank && !f.bankHit) {
          const glass = f.glass;
          f.bankHit = true;
          const over = clamp((oldX + b.vx * dt - d * (COURT.board - 0.14)) / b.vx, 0, dt),
            incomingY = b.vy + G * over;
          b.x -= b.vx * glass.normal * over;
          b.z -= b.vz * (1 - glass.side) * over;
          b.y += (glass.vertical - 1) * incomingY * over;
          b.vx *= -glass.normal;
          b.vz *= glass.side;
          b.vy = incomingY * glass.vertical - G * over;
        } else {
          b.vx = -b.vx * 0.7;
          b.vy *= 0.87;
        }
        b.contact = true;
        this.emit('board', b, { who: f.shooter });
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
          this.positive(blocker);
          this.emit('block', blocker, { text: 'STOPPATA!' });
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
      a.burst = Math.max(0, a.burst - dt);
      a.screenHold = Math.max(0, a.screenHold - dt);
      a.clamped = false;
      if (a.rhythmPending && this.elapsed >= a.rhythmPending.end) {
        if (a.has && !a.stun && a.rhythmPending.clean) a.rhythmUntil = this.elapsed + 0.9;
        a.rhythmPending = null;
      }
      a.phase += dt * (0.92 + 0.055 * Math.hypot(a.vx, a.vz)) * (this.fire[a.team] ? 1.15 : 1);
      if (a.landT > 0) {
        a.landT = Math.max(0, a.landT - dt);
        a.y = a.landFrom * (a.landT / 0.34) ** 0.75;
        a.jump = 0;
      } else if (a.jump > 0) {
        a.jump = Math.max(0, a.jump - dt);
        a.y =
          (0.61 + (a.oopLift ? 0.22 : 0) + 0.023 * BALLERS[a.key].stats[3]) *
          Math.sin((Math.PI * a.jump) / 0.84);
      } else if (!this.dunk || a.id !== this.dunk.id) {
        a.y = 0;
        a.oopLift = false;
      }
    }
    if (this.dead) {
      for (const q of this.players)
        if (q.fallen > this.elapsed) {
          q.x = clamp(q.x + q.vx * dt, -13.62, 13.62);
          q.z = clamp(q.z + q.vz * dt, -7.17, 7.17);
          q.vx *= 0.95;
          q.vz *= 0.95;
        }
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
          this.emit('siren', this.you);
          return;
        }
        this.inbound(this.pendingTeam);
      }
      return;
    }
    if (this.dunk) {
      if (!this.solo) this.time = Math.max(0, this.time - dt);
      this.stepDunk(dt);
      return;
    }
    if (!this.solo) {
      this.time = Math.max(0, this.time - dt);
      if (this.time === 0 && !['shot', 'gather'].includes(this.ball.state)) {
        if (this.score[0] !== this.score[1]) {
          this.ended = true;
          this.emit('siren', this.you);
          return;
        }
        if (!this.sudden) this.emit('siren', this.you);
        this.sudden = true;
      }
      if (this.ball.state === 'held' || this.ball.state === 'pass')
        this.shotClock = Math.max(0, this.shotClock - dt);
      if (this.shotClock === 0 && this.ball.state !== 'shot') {
        this.cancelCharge();
        this.dead = 0.9;
        this.pendingTeam = 1 - this.teamOn;
        this.emit('siren', this.you);
        this.notice('18 SECONDI · CAMBIO', 0.9, 'turn');
        return;
      }
    }
    updatePick(this, dt);
    if (this.owner) this.heldTime += dt;
    for (const a of this.players) {
      if (a.screenHold > 0) {
        a.vx *= 0.85;
        a.vz *= 0.85;
      } else if (a.stun > 0) {
        a.vx *= 0.91;
        a.vz *= 0.91;
      } else if (a.moveT > 0) {
        a.moveT -= dt;
        const speed = (a.burst > 0 ? 1.35 : 1) * (this.fire[a.team] ? 1.15 : 1);
        a.vx = a.dashX * speed;
        a.vz = a.dashZ * speed;
      } else if (a.id === this.control) {
        const speed =
          (2.65 + BALLERS[a.key].stats[0] * 0.185) *
          (this.input.sprint ? 1.56 : 1) *
          (this.charge?.id === a.id ? 0.17 : 1);
        this.steer(a, this.input.x, this.input.z, speed, dt);
        if (!a.has && this.owner && Math.hypot(a.vx, a.vz) < 0.35)
          a.facing = Math.atan2(this.owner.x - a.x, this.owner.z - a.z);
      } else this.ai(a, dt);
      bodyResistance(a, this);
      if (a.clamped && a.rhythmPending) a.rhythmPending.clean = false;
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
      if (this.charge.t >= 1.5 && !this.charge.pointer) this.release();
    }
    if (this.ball.state === 'held') this.followBall();
    else if (this.ball.state !== 'gather') this.integrate(dt);
  }
  clip(a) {
    if (this.dunk?.id === a.id && !this.dunk.air && this.dunk.t < DUNK.plant)
      return ['dunk_gather_steps', (this.dunk.t / DUNK.plant) * CLIPS.dunk_gather_steps];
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
