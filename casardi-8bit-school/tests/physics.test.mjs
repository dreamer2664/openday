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
  assert(s.p.z >= 8.61 && s.p.z < 8.76);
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

test('R2: stepped front is closed at shoulders, but the forecourt notch is outdoors', async () => {
  const { FORM, frontAt } = await import('../src/world/envelope.js');
  const s = createSimulation();
  assert(frontAt(0) > frontAt(-8));
  assert.equal(where({ x: 8, z: 7.59, y: 0 }).id, 'esterno');
  assert.equal(where({ x: 8, z: 6.2, y: 0 }).id, 'umane');
  Object.assign(s.p, { x: 7, z: 10, y: -0.3 });
  s.move(0, -5);
  assert(s.p.z > FORM.wingFront + 0.38 && s.p.z < FORM.wingFront + 0.75);
  Object.assign(s.p, { x: 6, z: 7.5, y: -0.3 });
  s.move(-3, 0);
  assert(s.p.x > FORM.centerHalf + 0.33);
});
test('R2: two solid rounded piers leave the central virtual door free on both levels', async () => {
  const { FORM, pierRing } = await import('../src/world/envelope.js');
  let s = createSimulation();
  for (const side of [-1, 1]) {
    const ring = pierRing(side);
    assert(ring.length > 10);
    assert(s.blocked(side * FORM.finX, FORM.finArcZ + 0.26, 0));
    assert(s.blocked(side * FORM.finX, FORM.finArcZ + 0.26, 4.2));
    assert(!s.blocked(side * (FORM.finX + 0.9), FORM.finArcZ + 0.68, 0));
  }
  assert(!s.blocked(0, 9.1, 0));
  assert(s.blocked(0, 8.02, 0));
});
test('R2: walk up the virtual podium to zero and back to the display grade with no jump', async () => {
  const { GRADE, PODIUM } = await import('../src/world/envelope.js');
  const s = createSimulation();
  Object.assign(s.p, { x: 0, z: PODIUM.topZ + PODIUM.run * PODIUM.steps + 0.25, y: GRADE });
  let prev = s.p.y;
  for (let i = 0; i < 48; i++) {
    s.move(0, -0.043);
    assert(s.p.y >= prev - 1e-8 && s.p.y - prev < 0.014);
    prev = s.p.y;
  }
  assert.equal(s.p.y, 0);
  for (let i = 0; i < 48; i++) s.move(0, 0.043);
  assert.equal(s.p.y, GRADE);
});

test('R3: dimensioni dell’allestimento e corte aperta attraversabile senza cambiare quota', async () => {
  const { displayDimensions } = await import('../src/world/corte-data.js');
  const v = displayDimensions();
  assert.deepEqual(v.r2, [28.24, 16]);
  assert.deepEqual(v.r3, [56.5, 56]);
  assert.deepEqual(v.court, [34, 28]);
  const s = createSimulation();
  Object.assign(s.p, { x: 0, y: -0.3, z: -11.4 });
  s.move(0, -25.9);
  assert(Math.abs(s.p.z + 37.3) < 0.01);
  assert.equal(s.p.y, -0.3);
  assert.equal(where(s.p).id, 'corte');
});
test('R3: porta della corte, rampa dolce e percorso di ritorno immutato', () => {
  const s = createSimulation();
  Object.assign(s.p, { x: 2.65, y: 0, z: -5.32 });
  s.move(0, -6);
  assert(s.p.z > -8);
  s.toggle('d-corte');
  for (let i = 0; i < 54; i++) s.tickDoors(1 / 60);
  let last = s.p.y;
  for (let i = 0; i < 80; i++) {
    s.move(0, -0.09);
    assert(Math.abs(s.p.y - last) < 0.016);
    last = s.p.y;
  }
  assert.equal(where(s.p).id, 'corte');
  assert.equal(s.p.y, -0.3);
  s.move(0, 7.9);
  assert.equal(s.p.y, 0);
  assert.equal(where(s.p).id, 'atrio');
});
test('R3: soglia alta del belvedere collegata, parapetto solido e ritorno sul ballatoio', () => {
  const s = createSimulation();
  Object.assign(s.p, { x: 0, y: H, z: -6.5 });
  s.move(0, -11);
  assert(s.p.z < -11.2 && s.p.z > -12.1);
  assert.equal(s.p.y, H);
  assert.equal(where(s.p).id, 'terrazza');
  s.move(0, 5);
  assert.equal(where(s.p).id, 'ballatoio');
  assert.equal(s.p.y, H);
});
test('R3: palco accessibile sulle quattro pedate, quinta piena, livello inferiore distinto', async () => {
  const { STAGE, annexHeight } = await import('../src/world/corte-data.js');
  const s = createSimulation();
  Object.assign(s.p, { x: 0, y: -0.3, z: -37.6 });
  let q = s.p.y;
  for (let i = 0; i < 72; i++) {
    s.move(0, -0.08);
    assert(Math.abs(s.p.y - q) < 0.035);
    q = s.p.y;
  }
  assert.equal(where(s.p).id, 'palco');
  assert.equal(s.p.y, -0.3 + STAGE.height);
  s.move(0, -14);
  assert(s.p.z > -48);
  assert.equal(annexHeight(0, -11, -0.3, H), -0.3);
  assert.equal(annexHeight(0, -11, H, H), H);
});
