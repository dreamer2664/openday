import { test, expect } from '@playwright/test';
const visit = (p) => p.evaluate(() => window.__visit.state());
test('D dalla home propone la proiezione, D nella visita resta strafe. Quattro minuti e cinque tappe senza timbri', async ({
  page: p,
}) => {
  await p.goto('/?qa');
  await p.keyboard.press('d');
  await expect(p.getByRole('heading', { name: 'Visita guidata' })).toBeVisible();
  await p.locator('[data-action=startGuide]').click();
  await p.waitForFunction(() => window.__visit.ready());
  await p.evaluate(() => window.__visit.freeze());
  for (const [sec, caption] of [
    [0, 'portone'],
    [46, 'atrio'],
    [40, 'scala'],
    [65, 'partitura'],
    [75, 'palestra'],
  ]) {
    await p.evaluate((n) => window.__visit.step(n * 60), sec);
    await expect(p.locator('#tourTitle')).toContainText(caption);
  }
  await p.evaluate(() => window.__visit.step(16 * 60));
  await expect(p.locator('#start')).toBeVisible();
  await expect(p.locator('#count')).toHaveText('0/3');
  expect(
    await p.evaluate(
      () => JSON.parse(localStorage.getItem('casardi.8bit.state') || '{}').p || null,
    ),
  ).toBeNull();
  await p.locator('#start').click();
  await p.waitForFunction(() => window.__visit.ready());
  const x = (await visit(p)).p.x;
  await p.keyboard.down('d');
  await p.evaluate(() => window.__visit.step(22));
  await p.keyboard.up('d');
  expect((await visit(p)).p.x).toBeGreaterThan(x + 0.8);
  await expect(p.locator('#tourBar')).toBeHidden();
});
test('guida ridotta: quadro fisso, stop ripristina la visita', async ({ page: p }) => {
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.goto('/?qa#/visita/umane');
  await p.waitForFunction(() => window.__visit.ready());
  const before = (await visit(p)).p;
  await p.locator('.gameBar [data-action=home]').click();
  await p.locator('[data-action=guideTour]').click();
  await p.locator('[data-action=startGuide]').click();
  await p.waitForFunction(() => window.__visit.ready());
  await p.evaluate(() => window.__visit.freeze());
  const a = (await visit(p)).p;
  await p.evaluate(() => window.__visit.step(20 * 60));
  expect((await visit(p)).p).toEqual(a);
  await p.keyboard.press('Escape');
  await p.locator('#start').click();
  await p.waitForFunction(() => window.__visit.ready());
  expect((await visit(p)).p).toEqual(before);
});
test('audio bloccato: rifiuto di resume non annuncia ON', async ({ page: p }) => {
  await p.addInitScript(() => {
    window.AudioContext = class {
      state = 'suspended';
      createGain() {
        return { gain: {}, connect() {} };
      }
      resume() {
        return Promise.reject(Error('policy'));
      }
    };
  });
  await p.goto('/');
  await p.locator('.sound').click();
  await expect(p.locator('.sound')).toHaveAccessibleName(/AUDIO BLOCCATO/);
  await expect(p.locator('.sound')).toHaveAttribute('aria-pressed', 'false');
});
test('3v3 in campo: sei atleti attivi, Jolly CPU e referto coerente con il tabellone', async ({
  page: p,
}) => {
  // Start at the real tip-off and take the shot, rather than requiring an idle
  // CPU to score by a random deadline. Nothing writes a score or player pose.
  await p.goto('/?qa#/hoops');
  await p.locator('#hgTitle').waitFor();
  await p.locator('[data-mode="3v3"]').click();
  await p.evaluate(() => window.__visit.hoops().freeze());
  await p.locator('#hgStart').click();
  const before = await p.evaluate(() => window.__visit.hoops().state());
  await p.keyboard.down('Space');
  await p.evaluate(() => window.__visit.hoops().step(73));
  await expect(p.locator('.meter-head span')).toHaveText('VERDE!');
  await p.keyboard.up('Space');
  const flight = await p.evaluate(() => window.__visit.hoops().state().ball.flight);
  expect(flight.quality).toBe('green');
  await p.evaluate(() => window.__visit.hoops().step(340));
  const after = await p.evaluate(() => window.__visit.hoops().state());
  expect(after.players).toHaveLength(6);
  expect(after.players[5].key).toBe('jolly');
  expect(
    after.players.filter(
      (v, i) => Math.hypot(v.x - before.players[i].x, v.z - before.players[i].z) > 0.1,
    ).length,
  ).toBeGreaterThanOrEqual(5);
  expect(after.score[0]).toBe(flight.pts);
  expect(after.stats.made).toBeGreaterThanOrEqual(1);
  expect(Number(await p.locator('#hgLeft').textContent())).toBe(after.score[0]);
  expect(Number(await p.locator('#hgRight').textContent())).toBe(after.score[1]);
});

test('sfida scaduta dopo tre minuti: nessun tempo registrato, visita libera ancora giocabile', async ({
  page: p,
}) => {
  await p.clock.install();
  await p.goto('/?qa');
  await p.locator('[data-action=race]').click();
  await p.locator('[data-action=startRace]').click();
  await expect(p.locator('#raceClock')).toContainText('SFIDA');
  await p.clock.fastForward(181000);
  await expect(p.locator('#raceClock')).toContainText('Tempo esaurito');
  expect(
    await p.evaluate(() => JSON.parse(localStorage.getItem('casardi.8bit.times') || '[]')),
  ).toEqual([]);
  await p.keyboard.press('g');
  await expect(p.locator('#modal')).toBeVisible();
  await p.keyboard.press('Escape');
  await expect(p.locator('#view')).toBeVisible();
});
