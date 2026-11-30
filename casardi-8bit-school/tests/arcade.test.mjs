import test from 'node:test';
import assert from 'node:assert/strict';
import { Match, COURT, STYLES } from '../src/hoops/match.js';
import {
  centre,
  DUNK,
  greenBand,
  releaseGrade,
  contestFactor,
  bankLane,
  bodyResistance,
  heldDepth,
  landingSpot,
  dist,
} from '../src/hoops/rules.js';
import { CLIPS, BODY_UNITS } from '../src/hoops/motion.js';
import { BALLERS } from '../src/hoops/roster.js';
const ticks = (s, n) => {
    for (let i = 0; i < n; i++) s.tick();
  },
  near = (a, b, t = 0.00001) => assert(Math.abs(a - b) < t, `${a} vs ${b}`),
  width = (p, s) => greenBand(p, s)[1] - centre;
test('meter grades and distance, frontal/air contest, catch rhythm and heat stack independently', () => {
  const s = new Match('1v1', 'a', 1),
    p = s.you,
    q = s.players[1];
  Object.assign(q, { x: -6, z: -4 });
  p.z = 0;
  p.x = 11;
  const close = width(p, s);
  p.x = 7.4;
  const mid = width(p, s);
  p.x = 4;
  const far = width(p, s);
  assert(close > mid && mid > far);
  p.key = 'b';
  assert(width(p, s) < far);
  p.key = 'a';
  Object.assign(q, { x: p.x - 0.3, z: 0 });
  near(width(p, s), far);
  q.x = p.x + 0.6;
  const guarded = width(p, s);
  assert(guarded < far);
  q.jump = 0.35;
  assert(width(p, s) < guarded);
  q.x = -8;
  near(contestFactor(p, s), 0);
  p.rhythmUntil = s.elapsed + 0.9;
  near(width(p, s), far * 1.18);
  s.fire[0] = true;
  near(width(p, s), far * 1.18 * 1.2);
  s.elapsed += 0.901;
  near(width(p, s), far * 1.2);
  const band = greenBand(p, s);
  for (const [at, grade] of [
    [centre, 'green'],
    [band[0] - 0.059, 'good'],
    [band[0] - 0.061, 'early'],
    [band[1] + 0.059, 'good'],
    [band[1] + 0.061, 'late'],
  ])
    assert.equal(releaseGrade(at * 0.82, band), grade);
});
test('board solver: actual incoming/reversed horizontal velocity on both glasses before a clean basket', () => {
  for (const d of [-1, 1]) {
    const s = new Match('practice', 'a', 71);
    Object.assign(s.you, { x: d * 9, z: 3.1 });
    assert(bankLane(s.you, d, null));
    assert(!bankLane({ x: d * 2, z: 0 }, d, null));
    assert(bankLane({ x: d * 2, z: 0 }, d, { x: d, z: 0 }));
    s.shoot(s.you, d, 'green');
    assert(s.ball.flight.bank);
    const vx = s.ball.vx;
    while (!s.stats.boards && s.elapsed < 2) s.tick();
    assert.equal(s.score[0], 0);
    near(s.ball.vx, -vx * 0.69);
    near(s.ball.y, 3.35, 0.065);
    ticks(s, 45);
    assert.equal(s.stats.rims, 0);
    assert.equal(s.stats.banks, 1);
    assert.equal(s.score[0], 2);
    assert(s.fx.some((e) => e.text === 'TABELLONE +2!'));
    assert(s.netImpulse[d > 0 ? 1 : 0].vy < 0);
  }
});
test('soft yellow release aims at 0.65r, can roll in or out with one or two distinct contacts', () => {
  const seen = new Set();
  for (let i = 0; i < 40; i++) {
    const s = new Match('practice', 'a', 41 + i * 251237);
    Object.assign(s.you, { x: 6, z: 0 });
    s.shoot(s.you, 1, 'good', false, { bank: false });
    const f = s.ball.flight;
    near(Math.hypot(f.after[0] - COURT.rim, f.after[1]), COURT.r * 0.65);
    for (let j = 0; j < 420 && !s.dead && !s.stats.rebounds; j++) s.tick();
    assert(s.stats.rims >= 1);
    seen.add(`${s.stats.rolls}/${!!s.stats.made}`);
  }
  assert(seen.has('1/true'));
  assert(seen.has('2/true'));
  assert([...seen].some((k) => k.endsWith('/false')));
});
test('five distinct finishes: two grounded foot plants, accelerating downward flight and full spin/reverse', () => {
  const styles = new Set();
  for (let i = 0; i < 5; i++) {
    const s = new Match('contest', 'rug', 41),
      a = s.you;
    Object.assign(a, { x: 10.35, z: 0.55 });
    s.style = i;
    s.input.x = 1;
    s.input.sprint = true;
    s.startShot();
    styles.add(a.action);
    assert.equal(s.clip(a)[0], 'dunk_gather_steps');
    ticks(s, 12);
    const x = a.x;
    near(a.y, 0);
    ticks(s, 14);
    near(a.y, 0);
    assert(a.x > x);
    ticks(s, 14);
    const y0 = a.y;
    assert(y0 > 0.32);
    ticks(s, 12);
    const y1 = a.y;
    ticks(s, 12);
    const y2 = a.y;
    assert(y2 - y1 < y1 - y0);
    ticks(s, 22);
    s.startShot();
    assert(s.dunk.sync > 0.85);
    ticks(s, 4);
    assert(s.dunk.committed);
    if (i === 3) assert(a.x > COURT.rim);
    if (i === 4) near(a.facing, Math.PI * 0.5 + Math.PI * 2);
    assert.equal(s.score[0], 2);
  }
  assert.deepEqual([...styles], STYLES);
});
test('same contact dunk loses at the rim without timing and posters the same defender with sync', () => {
  for (const tap of [false, true]) {
    const s = new Match('1v1', 'b', 9),
      a = s.you,
      g = s.players[1];
    Object.assign(a, { x: 10.8, z: 0.24 });
    Object.assign(g, { x: COURT.rim - 0.25, z: 0.1 });
    s.startDunk(a, 1, 3);
    ticks(s, 87);
    assert.equal(s.dunk.defender, 1);
    if (tap) s.release();
    ticks(s, 3);
    if (tap) {
      assert.equal(s.stats.posters, 1);
      near(g.stun, 0.75);
      assert(s.dunk.poster);
      assert.equal(s.score[0], 2);
    } else {
      assert.equal(s.stats.rejections, 1);
      assert.equal(s.streak[1], 1);
      assert(!s.dunk);
      assert(s.ball.vx < 0 && s.ball.state === 'loose');
      assert.equal(s.score[0], 0);
    }
  }
});
test('clamp stops forward component, not the lateral route; only the wrong-way slide earns burst', () => {
  for (const speed of [-2, 0, 2]) {
    const s = new Match('1v1', 'rug', 41),
      a = s.you,
      g = s.players[1];
    Object.assign(a, { x: 6, z: 0, vx: 4, vz: 2 });
    Object.assign(g, { x: 6.72, z: 0, vx: 0, vz: speed });
    bodyResistance(a, s);
    assert(a.vx < 1.6);
    near(a.vz, 2);
    s.handle('q');
    if (speed < 0) {
      near(a.burst, 0.38);
      near(g.stun, 0.55);
      near(g.vz, -6.2);
      s.tick();
      near(a.vz, a.dashZ * 1.35);
    } else {
      near(a.burst, 0);
      near(g.stun, 0);
    }
  }
});
test('directional pass is also the marked receiver; open catch buys 0.9s of rhythm', () => {
  const s = new Match('3v3', 'rug', 42),
    a = s.you;
  Object.assign(a, { x: 4, z: 0 });
  for (const p of s.players.filter((p) => p.team)) Object.assign(p, { x: -9, z: 0 });
  Object.assign(s.players[2], { x: 5, z: -3 });
  Object.assign(s.players[4], { x: 5, z: 3 });
  s.input.z = -1;
  assert.equal(s.receiver().id, 2);
  s.input.z = 1;
  assert.equal(s.receiver().id, 4);
  s.pass();
  assert.equal(s.ball.flight.to, 4);
  for (let i = 0; i < 120 && !s.owner; i++) s.tick();
  assert.equal(s.control, 4);
  near(s.you.rhythmUntil - s.elapsed, 0.9);
  s.startShot();
  assert(s.charge.rhythm);
});
test('a flank screen has approach, plant, physical defender contact, slow and roll', () => {
  const s = new Match('2v2', 'b', 42),
    a = s.you,
    g = s.players[1],
    q = s.players[2];
  Object.assign(a, { x: 4, z: 0 });
  Object.assign(g, { x: 5.35, z: 0 });
  Object.assign(q, { x: 5.35, z: 1.45 });
  assert(s.pick());
  const pick = s.screen;
  near(Math.hypot(pick.x - g.x, pick.z - g.z), 0.8);
  for (let i = 0; i < 120 && pick.phase === 'approach'; i++) s.tick();
  assert.equal(pick.phase, 'set');
  assert.equal(q.action, 'screen_set');
  assert.equal(s.stats.screens, 0);
  s.input.z = 1;
  for (let i = 0; i < 130 && pick.phase === 'set'; i++) s.tick();
  assert.equal(pick.phase, 'roll');
  assert.equal(s.stats.screens, 1);
  assert(g.screenHold > 0.87);
  assert.equal(q.cut, 1);
});
test('receiver leaves floor before an aerial grab over 2.6 m and never lands before the slam', () => {
  const s = new Match('2v2', 'b', 55),
    p = s.players[2];
  Object.assign(s.you, { x: 7, z: 0 });
  Object.assign(p, { x: COURT.rim - 3.9, z: 0.44 });
  for (const g of s.players.filter((q) => q.team)) Object.assign(g, { x: -8, z: 6 });
  s.pass(true);
  let preJump = false,
    air = false;
  for (let i = 0; i < 260 && !s.stats.made; i++) {
    s.tick();
    if (s.ball.state === 'pass' && p.y > 0.25) preJump = true;
    if (s.dunk) {
      assert(s.dunk.air);
      assert(p.y > 0.3);
      air = true;
    }
  }
  assert(preJump && air);
  assert(s.fx.some((e) => e.kind === 'aircatch' && e.height > 2.6));
  assert.equal(s.stats.dunks, 1);
});
test('team and personal streaks survive inbounds; third positive ignites until an opponent scores', () => {
  const s = new Match('2v2', 'rug', 15),
    a = s.you,
    g = s.players[1];
  s.positive(a);
  s.positive(a);
  s.shoot(a, 1, 'green');
  for (let i = 0; i < 350 && !s.dead; i++) s.tick();
  assert(s.fire[0]);
  assert.equal(s.stats.ignitions, 1);
  assert.equal(a.streak, 3);
  s.inbound(1);
  assert.equal(a.streak, 3);
  assert(s.fire[0]);
  s.positive(g);
  assert(s.fire[0]);
  s.shoot(g, -1, 'green');
  for (let i = 0; i < 400 && !s.dead; i++) s.tick();
  assert.equal(s.streak[0], 0);
  assert(!s.fire[0]);
  assert.equal(a.streak, 0);
});
test('hand landmarks define each stationary apex, actual floor and audio share the same beat; view depth changes sign', () => {
  for (const hand of [-1, 1]) {
    const s = new Match('practice', 'a', 44),
      p = s.you;
    p.hand = hand;
    const id = s.clip(p)[0],
      h = hand < 0 ? 57 : 60,
      unit = BALLERS[p.key].height / BODY_UNITS;
    for (const f of [0, 0.25, 0.5, 0.75]) {
      p.phase = CLIPS[id] * f;
      s.elapsed = f;
      s.followBall();
      if (f === 0.25 || f === 0.75) {
        near(s.ball.y, COURT.ball);
        assert.equal(s.fx.at(-1).kind, 'dribble');
      } else {
        const pose = s.ballRig.sample(id, p.phase);
        near(s.ball.y + COURT.ball, pose[h + 1] * unit);
      }
    }
    const cam = new Float32Array(16);
    cam[10] = 1;
    assert(heldDepth({ x: p.x, y: 3, z: p.z - 0.12 }, p, cam) < 0);
    assert(heldDepth({ x: p.x, y: 0.14, z: p.z + 0.12 }, p, cam) > 0);
  }
  const b = { x: 0, y: 2, z: -1, vy: 0.5, vx: 3, vz: -1 };
  const end = landingSpot(b);
  assert(end.x > 1 && end.z < -1);
});

test('opt-in WebAudio: real envelopes for a bounce, cut, iron and 120ms filtered swish', async () => {
  const { audioChip } = await import('../src/ui/sound.js');
  const os = [],
    noises = [],
    filters = [];
  const param = () => ({
      setValueAtTime(v, t) {
        this.from = v;
        this.start = t;
      },
      exponentialRampToValueAtTime(v, t) {
        this.to = v;
        this.end = t;
      },
    }),
    node = () => ({
      connect() {},
      disconnect() {},
      start() {},
      stop(t) {
        this.end = t;
      },
    });
  let contexts = 0;
  class AudioContext {
    currentTime = 2;
    state = 'running';
    sampleRate = 44100;
    destination = {};
    constructor() {
      contexts++;
    }
    createOscillator() {
      const o = { ...node(), frequency: param() };
      os.push(o);
      return o;
    }
    createGain() {
      return { ...node(), gain: param() };
    }
    createBuffer(_, n) {
      return { getChannelData: () => new Float32Array(n) };
    }
    createBufferSource() {
      const n = node();
      noises.push(n);
      return n;
    }
    createBiquadFilter() {
      const f = { ...node(), frequency: param(), Q: {} };
      filters.push(f);
      return f;
    }
  }
  const prev = globalThis.window;
  globalThis.window = { AudioContext };
  try {
    const snd = audioChip();
    snd.fx('dribble');
    assert.equal(contexts, 0);
    snd.toggle();
    const chord = os.length;
    assert(chord > 0);
    snd.fx('dribble');
    const q = os.at(-1);
    assert.equal(q.type, 'triangle');
    near(q.frequency.from, 110);
    near(q.frequency.to, 55);
    near(q.frequency.end - q.frequency.start, 0.045);
    snd.fx('squeak');
    const sq = os.at(-1);
    near(sq.frequency.from, 1400);
    near(sq.frequency.to, 2100);
    near(sq.frequency.end - sq.frequency.start, 0.035);
    snd.fx('clang');
    assert.deepEqual(
      os.slice(-2).map((o) => o.frequency.from),
      [185, 420],
    );
    snd.fx('swish');
    assert.equal(filters.at(-1).type, 'bandpass');
    near(noises.at(-1).end - 2.003, 0.12);
    snd.fx('whistle');
    snd.fx('siren');
    assert.equal(os.length, chord + 9);
    snd.toggle();
    snd.fx('squeak');
    assert.equal(os.length, chord + 9);
    assert.equal(contexts, 1);
  } finally {
    if (prev === undefined) delete globalThis.window;
    else globalThis.window = prev;
  }
});
