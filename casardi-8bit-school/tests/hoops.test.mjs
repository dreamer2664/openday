import test from 'node:test';
import assert from 'node:assert/strict';
import { library, CLIPS, JOINTS, NESPixelMotionEngine, solveIK } from '../src/hoops/motion.js';
import { Match, FIXED, COURT, greenBand, chargeValue, STYLES } from '../src/hoops/match.js';
import { ROSTER_CONFIG, rearrange } from '../src/hoops/roster.js';
const ticks = (s, n) => {
  for (let i = 0; i < n; i++) s.tick(FIXED);
};
test('120 Hz, actual full joint tracks, not aliases or image-count multiplication', () => {
  const l = library();
  assert.equal(l.hz, 120);
  assert.equal(l.count, 5150);
  assert.equal(JOINTS.length, 21);
  assert.equal(Object.keys(CLIPS).length, 34);
  for (const c of Object.values(l.clips)) {
    assert.equal(c.n * l.width, c.data.length);
    assert(c.data.every(Number.isFinite));
    assert(
      c.data
        .slice(0, l.width)
        .some((a, i) => Math.abs(a - c.data[i + (c.n >> 2) * l.width]) > 0.01),
    );
  }
  const e = new NESPixelMotionEngine();
  const p = e.sample('dunk_windmill', 0.48, { target: [10, 48, 17] });
  assert(Math.hypot(p[54] - p[42], p[55] - p[43], p[56] - p[44]) <= 20.01);
});
test('analytic IK preserves lengths even for unreachable targets', () => {
  const a = new Float32Array(9);
  for (const target of [
    [40, 3, 10],
    [0.001, 0.01, 0.03],
    [8, 11, 0],
  ]) {
    solveIK(a, 0, 1, 2, target, 10, 9, [0, 0, 1]);
    assert(Math.abs(Math.hypot(...a.slice(3, 6)) - 10) < 1e-4);
    assert(Math.abs(Math.hypot(a[6] - a[3], a[7] - a[4], a[8] - a[5]) - 9) < 1e-4);
  }
});
test('all five modes, real teams, 3v3 includes 5 distinct people plus nonhuman CPU', () => {
  for (const [k, num] of [
    ['1v1', 2],
    ['2v2', 4],
    ['3v3', 6],
    ['practice', 1],
    ['contest', 1],
  ]) {
    const s = new Match(k, 'c', 2);
    assert.equal(s.players.length, num);
    assert.equal(s.you.key, 'c');
    assert.equal(new Set(s.players.map((p) => p.key)).size, num);
    if (num === 6) assert.equal(s.players[5].key, 'jolly');
  }
});
test('name rotation + transposition reach all six permutations without changing IDs', () => {
  const n = ROSTER_CONFIG.names,
    seen = new Set();
  let x = n;
  for (let i = 0; i < 3; i++) {
    seen.add(Object.values(x).join());
    seen.add(Object.values(rearrange(x, true)).join());
    x = rearrange(x);
  }
  assert.deepEqual(x, n);
  assert.equal(seen.size, 6);
});
test('perfect meter uses a descending ballistic rim crossing; behind arc=3, inside=2', () => {
  for (const [x, z, pts] of [
    [3, 1, 3],
    [9, 1, 2],
    [-9, 1, 2],
  ]) {
    let s = new Match('practice', 'a', 3);
    Object.assign(s.you, { x, z });
    s.startShot();
    ticks(s, 73);
    assert(chargeValue(s.charge.t) > greenBand(s.you)[0]);
    assert(s.you.y > 0.47);
    s.release();
    const up = s.ball.vy;
    assert(up > 0);
    ticks(s, 200);
    assert.equal(s.stats.greens, 1);
    assert.equal(s.stats.made, 1);
    assert.equal(s.score[0], pts);
  }
});
test('short rim rebounds are recoverable; long bank deflects off board and may leave bounds', () => {
  for (const [n, key] of [
    [12, 'rims'],
    [111, 'boards'],
  ]) {
    let s = new Match('practice', 'b', 42);
    s.startShot();
    ticks(s, n);
    s.release();
    const expected = n === 12 ? 'early' : 'late';
    assert.equal(s.ball.flight.quality, expected);
    for (let i = 0; i < 440 && s.stats[key] === 0; i++) s.tick();
    assert(s.stats[key] > 0);
    assert(s.ball.contact);
    for (let i = 0; i < 580 && !s.stats.rebounds; i++) {
      s.input.x = Math.sign(s.ball.x - s.you.x);
      s.input.z = Math.sign(s.ball.z - s.you.z);
      s.input.sprint = true;
      s.tick();
    }
    assert.equal(s.stats.made, 0);
    if (key === 'rims') assert.equal(s.stats.rebounds, 1);
    else assert(s.stats.rebounds === 1 || s.msg.kind === 'turn');
    assert(s.you.has);
  }
});
test('five handle commands create real displacement, alternate hands & dislodge close defenders', () => {
  const s = new Match('1v1', 'rug', 19),
    a = s.you;
  const dx = a.x;
  s.handle('q');
  ticks(s, 28);
  assert(a.x > dx + 0.15);
  assert.equal(a.hand, -1);
  let r = s.players[1];
  r.x = a.x + 0.75;
  r.z = a.z + 0.15;
  r.vz = 2.3;
  r.vx = 0; // defender is committed to the opposite slide
  s.handle('e');
  assert.equal(a.action, 'double_crossover');
  assert(r.stun > 0);
  ticks(s, 32);
  s.handle('c');
  assert(['between_the_legs', 'behind_the_back_wrap'].includes(a.action));
  ticks(s, 32);
  s.input.x = -1;
  s.handle('q');
  assert.equal(a.action, 'stepback_gather');
  ticks(s, 32);
  s.input.x = 1;
  s.input.sprint = true;
  s.handle('z');
  assert.equal(a.action, 'spin_move_360');
});
test('pass, automatic control transfer, intercepted pass, alley-oop finish', () => {
  let s = new Match('2v2', 'b', 202);
  for (const p of s.players.filter((p) => p.team)) p.z = 6;
  s.pass();
  ticks(s, 115);
  assert.equal(s.control, 2);
  assert.equal(s.stats.passes, 1);
  assert(s.you.has);
  s = new Match('2v2', 'a', 133);
  const q = s.players[2];
  Object.assign(s.you, { x: 7, z: 0 });
  Object.assign(q, { x: 11.5, z: 0.3 });
  for (const p of s.players.filter((p) => p.team)) Object.assign(p, { x: -9, z: -6 });
  s.pass(true);
  ticks(s, 222);
  assert.equal(s.stats.lobs, 1);
  assert.equal(s.stats.dunks, 1);
  assert.equal(s.score[0], 2);
  s = new Match('2v2', 'c', 8);
  Object.assign(s.players[1], { x: s.you.x + 0.35, z: s.you.z - 0.25 });
  Object.assign(s.players[2], { x: s.you.x + 2, z: s.you.z - 0.6 });
  s.pass();
  ticks(s, 24);
  const defender = s.players[1];
  Object.assign(defender, { x: s.ball.x, z: s.ball.z });
  s.ball.y = 1.4;
  ticks(s, 1);
  assert.equal(s.stats.steals, 1);
});
test('jumping over the release path blocks; CPU also competes for a loose rebound', () => {
  const s = new Match('1v1', 'coach', 99),
    cpu = s.players[1];
  s.shoot(s.you, 1, 'early');
  ticks(s, 13);
  Object.assign(cpu, { x: s.ball.x, z: s.ball.z });
  s.contestBall(cpu);
  s.ball.y = 2.11;
  s.tick();
  assert.equal(s.stats.blocks, 1);
  assert.equal(s.ball.state, 'loose');
  ticks(s, 150);
  assert.equal(s.stats.rebounds, 1);
});
test('CPU-only possessions produce cuts, passes, lobs, finishes and turnovers without user scripts', () => {
  const s = new Match('3v3', 'coach', 4);
  s.inbound(1);
  ticks(s, 11500);
  assert(s.score[1] > 0);
  assert(s.stats.passes > 1);
  assert(s.stats.lobs >= 1);
  assert(s.stats.steals > 0);
  assert(s.players.every((p) => Number.isFinite(p.x + p.y + p.z)));
});
test('three distinct dunks feed jury, scores, and contest actually ends', () => {
  const s = new Match('contest', 'c', 39);
  for (let i = 0; i < 3; i++) {
    assert(!s.ended);
    s.style = i;
    s.you.x = 10.2;
    s.you.z = 0.4;
    s.input.x = 1;
    s.input.sprint = true;
    s.startShot();
    assert.equal(s.you.action, STYLES[i]);
    ticks(s, 65);
    s.release();
    ticks(s, 280);
  }
  assert.equal(s.stats.dunks, 3);
  assert.equal(s.score[0], 6);
  assert(s.ended);
  assert.equal(s.jury.length, 3);
  assert(s.jury.every((x) => x >= 25 && x <= 50));
});
test('possession clock, first to 11, regulation tie & sudden death', () => {
  let s = new Match('1v1', 'b', 65);
  s.shotClock = 0.05;
  ticks(s, 120);
  assert.equal(s.teamOn, 1);
  s = new Match('1v1', 'a', 4);
  s.score[0] = 9;
  s.shoot(s.you, 1, 'green');
  ticks(s, 500);
  assert(s.ended);
  s = new Match('1v1', 'a', 4);
  s.time = 0.01;
  ticks(s, 3);
  assert(s.sudden);
  assert(!s.ended);
  s.shoot(s.you, 1, 'green');
  ticks(s, 420);
  assert(s.ended);
});

test('2C03 RGB palette uses the documented three-bit channels and palette bank sizes', async () => {
  const { PPU, ramps, nearestPPU } = await import('../src/hoops/palette.js');
  assert.equal(PPU.length, 64);
  assert.equal(PPU[0x20], '#ffffff');
  assert.equal(PPU[0x0f], '#000000');
  assert.equal(PPU[0x01], '#002492');
  for (const p of Object.values(ramps))
    for (const k of [...p.hair, ...p.kit, p.trim]) assert(PPU[k]);
  assert(PPU.includes(nearestPPU('#aa623f')));
});
