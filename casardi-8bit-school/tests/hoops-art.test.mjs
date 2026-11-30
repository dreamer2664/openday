import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Match, COURT } from '../src/hoops/match.js';
import { possessionPins } from '../src/hoops/contact.js';
import { BODY_UNITS } from '../src/hoops/motion.js';
import { BALLERS } from '../src/hoops/roster.js';
test('the shipped sprite wardrobe is local indexed art, with front/side/rear parts for everyone', () => {
  const art = JSON.parse(
    fs.readFileSync(new URL('../src/assets/hoops/court-cels.dat', import.meta.url)),
  );
  for (const [w, h, data] of Object.values(art)) {
    const bytes = Buffer.from(data, 'base64');
    assert.equal(bytes.length, w * h);
    assert(bytes.some((n) => n));
    assert(bytes.every((n) => n <= 27));
  }
  for (const k of Object.keys(BALLERS)) {
    const heads = Array.from({ length: 5 }, (_, i) => art[k + '/h' + i][2]);
    assert(new Set(heads).size >= 4);
    for (let i = 0; i < 8; i++) assert(art[k + '/s' + i]);
    assert(art[k + '/number']);
    assert(art[k + '/thigh'] && art[k + '/calf']);
  }
  for (const name of ['upper', 'fore', 'open', 'release', 'fist', 'shoe0', 'shoe2', 'shoe4'])
    assert(art[name]);
});
test('wrist stays above the dribble apex; two guide wrists straddle the ball without changing its flight', () => {
  const s = new Match('practice', 'a', 273),
    a = s.you;
  a.phase = 0;
  s.followBall();
  const y = s.ball.y,
    pins = possessionPins(s, a, a.facing),
    pixel = BODY_UNITS / BALLERS.a.height;
  assert(Math.abs(pins.contact[1] - (y - a.y) * pixel) < 1e-6);
  const raw = s.ballRig.sample(...s.clip(a));
  assert(Math.abs(pins.contact[1] + COURT.ball * pixel - raw[61]) < 1e-5);
  assert(Math.abs(pins.target[1] - raw[55]) < 1e-5);
  assert(!pins.two);
  s.startShot();
  for (let i = 0; i < 73; i++) s.tick();
  const q = possessionPins(s, a, a.facing);
  assert(q.two);
  assert(q.target[0] - q.otherTarget[0] > 8);
  const held = [s.ball.x, s.ball.y, s.ball.z];
  possessionPins(s, a, a.facing);
  assert.deepEqual(held, [s.ball.x, s.ball.y, s.ball.z]);
  s.release();
  assert(!possessionPins(s, a, a.facing).target);
});
test('both attack directions finish at the front arc of the rim, not inside the billboard head', () => {
  for (const d of [-1, 1]) {
    const s = new Match('contest', 'coach', 629);
    s.you.x = d * 10.4;
    s.you.hand = -1;
    s.startDunk(s.you, d, 2);
    for (let i = 0; i < 91; i++) s.tick();
    const a = s.you,
      pins = possessionPins(s, a, a.facing),
      unit = BALLERS.coach.height / BODY_UNITS;
    assert(s.dunk.committed);
    assert.equal(s.score[0], 2);
    assert(a.x * d < COURT.rim - 0.65);
    assert(pins.two);
    assert(!pins.right);
    assert(Math.abs(a.x + d * pins.contact[2] * unit - d * (COURT.rim - 0.19)) < 1e-6);
    assert(Math.abs(a.y + pins.contact[1] * unit - COURT.y) < 1e-6);
  }
});
