import test from 'node:test';
import assert from 'node:assert/strict';
import { createSimulation, stairHeight, doorSegment } from '../src/game/physics.js';
import { ST, H, rooms, doors, where } from '../src/world/layout.js';
test('registry: each room has exactly one connected door and level', () => {
  assert.equal(new Set(doors.map((d) => d.id)).size, doors.length);
  for (const r of rooms) {
    const d = doors.filter((d) => d.room === r.id);
    assert.equal(d.length, 1);
    assert.equal(d[0].id, r.doorId);
    assert.equal(d[0].floor, r.floor);
  }
});
test('swept axis movement cannot tunnel through facade, even with a very large delta', () => {
  const s = createSimulation();
  s.p.x = 3;
  s.move(0, -42);
  assert(s.p.z >= 8.4 && s.p.z < 8.55);
});
test('closed gate blocks, rotating leaf clears the middle, gate can be walked through', () => {
  const s = createSimulation();
  s.move(0, -15);
  assert(s.p.z > 8);
  s.toggle('d-fronte');
  for (let i = 0; i < 51; i++) s.tickDoors(1 / 60);
  const d = s.doorStates[0];
  assert.equal(d.amount, 1);
  assert(Math.abs(doorSegment(d)[0] - doorSegment(d)[2]) < 1e-6);
  s.move(0, -1.6);
  assert.equal(where(s.p).id, 'atrio');
});
test('stair ascent and descent continuous; same start level on return', () => {
  const s = createSimulation();
  Object.assign(s.p, { x: 0, z: ST.start + 0.27, y: 0 });
  let prev = 0;
  for (let i = 0; i < 96; i++) {
    s.move(0, -0.095);
    assert(Math.abs(s.p.y - prev) <= 0.06);
    prev = s.p.y;
  }
  assert.equal(s.p.y, H);
  assert(s.p.z < ST.end);
  for (let i = 0; i < 96; i++) s.move(0, 0.095);
  assert.equal(s.p.y, 0);
  assert(Math.abs(s.p.z - (ST.start + 0.27)) < 0.003);
});
test('midflight cannot hop off into the void; high landing guard is solid', () => {
  const s = createSimulation();
  Object.assign(s.p, { x: 0, z: 0, y: stairHeight(0) });
  s.move(4, 0);
  assert(s.p.x < ST.half);
  Object.assign(s.p, { x: 0, z: 4.6, y: H });
  s.move(0, -5);
  assert(s.p.z > ST.start);
  assert.equal(s.p.y, H);
});
test('third-person world limits and floor-specific furniture collision', () => {
  const s = createSimulation();
  s.box(7, 2, 1, 1, H, H + 0.8, 'tavolo di prova');
  assert(s.blocked(7, 2, H));
  assert(!s.blocked(7, 2, 0));
  s.move(0, 50);
  assert(s.p.z < 24);
  assert(!s.sight(5, 2, 3, 2, 0, 'test'));
});
test('closing leaf avoids a visitor in its sweep and does not force displacement', () => {
  const s = createSimulation(),
    d = s.doorStates[0];
  d.amount = 1;
  d.target = 0;
  Object.assign(s.p, { x: -0.83, z: 6.59, y: 0 });
  const pos = [s.p.x, s.p.z];
  for (let i = 0; i < 50; i++) s.tickDoors(1 / 60);
  assert(d.amount > 0.6);
  assert.deepEqual([s.p.x, s.p.z], pos);
  assert(d.target === 1);
});
