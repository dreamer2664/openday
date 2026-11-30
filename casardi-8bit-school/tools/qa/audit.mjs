// Exercise the shipped file without network. No __visit or injected game state.
// axe + jsQR execute only through DevTools as independent audit instruments.
import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const base = pathToFileURL(path.resolve('CASARDI-8-BIT-SCHOOL.html')).href,
  report = { engine: '', production: true, pages: [], checks: [], errors: [], network: [] },
  out = 'docs/revisione',
  tmp = '.cache/review';
await fs.mkdir(out, { recursive: true });
await fs.mkdir(tmp, { recursive: true });
const axe = await fs.readFile('node_modules/axe-core/axe.min.js', 'utf8'),
  jsqr = await fs.readFile('node_modules/jsqr/dist/jsQR.js', 'utf8');
const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'];
const log = (x) => {
  report.checks.push(x);
  console.log('OK', x);
};
async function launch(no = false, mobile = false) {
  const b = await chromium.launch({ args: no ? ['--disable-gpu', '--disable-webgl'] : args });
  const c = await b.newContext({
    offline: true,
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    deviceScaleFactor: mobile ? 2 : 1,
    isMobile: mobile,
    hasTouch: mobile,
    reducedMotion: 'reduce',
  });
  const p = await c.newPage();
  p.setDefaultTimeout(8500);
  p.on('request', (r) => {
    if (/^https?:/.test(r.url())) report.network.push(r.url());
  });
  p.on('pageerror', (e) => report.errors.push(e.message));
  p.on('console', (m) => {
    if (m.type() === 'error') report.errors.push(m.text().slice(0, 220));
  });
  await p.addInitScript(() => {
    window.shifts = [];
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) window.shifts.push(e.value);
    }).observe({ type: 'layout-shift', buffered: true });
  });
  report.engine = b.version();
  return [b, p];
}
async function check(p, name, modal = false, mobile = false) {
  await p.evaluate(() => document.fonts.ready);
  if (!(await p.evaluate(() => !!window.axe))) await p.evaluate(axe);
  const row = await p.evaluate(async (touch) => {
    const r = await axe.run(document, {
      rules: { 'label-content-name-mismatch': { enabled: true } },
      resultTypes: ['violations'],
    });
    const active = document.querySelector('#modal[open],#hoops[open]') || document,
      noSize = [...active.querySelectorAll('button')]
        .filter((n) => !n.closest('[inert]') && n.getClientRects().length)
        .map((n) => [n.textContent.trim(), n.getBoundingClientRect()])
        .filter(([, b]) => b.width < 43.99 || b.height < 43.99)
        .map(([t, b]) => [t, b.width, b.height]);
    const shortText = [...active.querySelectorAll('*')]
      .filter(
        (n) =>
          n.getClientRects().length &&
          !n.closest('[hidden],[inert],[aria-hidden=true],svg') &&
          [...n.childNodes].some((k) => k.nodeType === 3 && k.textContent.trim()) &&
          parseFloat(getComputedStyle(n).fontSize) < 10.99,
      )
      .map((n) => [n.tagName, n.className, getComputedStyle(n).fontSize]);
    return {
      shortText,
      violations: r.violations.map((v) => ({
        rule: v.id,
        nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
      })),
      overflow: document.documentElement.scrollWidth > innerWidth,
      smallButtons: touch ? noSize : [],
      buttonsWithoutType: document.querySelectorAll('button:not([type])').length,
    };
  }, mobile);
  report.pages.push({ name, ...row });
  if (modal) {
    const sel = (await p.locator('#modal').isVisible())
      ? '#modal'
      : (await p.locator('#hgPanel').isVisible())
        ? '#hgPanel'
        : '#hoops';
    for (const key of ['Tab', 'Shift+Tab'])
      for (let i = 0; i < 10; i++) {
        await p.keyboard.press(key);
        assert(
          await p.evaluate((s) => document.querySelector(s).contains(document.activeElement), sel),
          name + ' focus ' + key,
        );
      }
  }
  console.log(
    name,
    row.violations.map((v) => v.rule),
    row.smallButtons,
    row.overflow,
  );
}
const action = (p, a) => p.locator(`[data-action="${a}"]:visible`).first().click();
const esc = (p) => p.keyboard.press('Escape');
async function route(p, r) {
  await p.goto(base + '#' + r);
}
async function show(p, a, name, back = true) {
  await action(p, a);
  await p.locator('#modal[open]').waitFor();
  await check(p, name, true);
  if (back) await esc(p);
}
let br, p;
try {
  [br, p] = await launch();
  await route(p, '/');
  await p.locator('#systemStatus:has-text("PRONTO")').waitFor();
  await check(p, 'sala giochi');
  await p.screenshot({ path: tmp + '/home-finale.png', fullPage: true });
  report.homeCLS = await p.evaluate(() => shifts.reduce((a, b) => a + b, 0));
  await show(p, 'help', 'manuale');
  assert.equal(
    await p.locator('nav [data-action=help]').evaluate((b) => b === document.activeElement),
    true,
  );
  await show(p, 'credits', 'fonti');
  await show(p, 'notebook', 'taccuino vuoto');
  await p.locator('.card').first().click();
  await check(p, 'scheda indizio', true);
  await esc(p);
  await show(p, 'guideTour', 'invito alla guida');
  await show(p, 'race', 'sfida e top 5');
  await show(p, 'ticket', 'biglietto QR', false);
  await p.evaluate(jsqr);
  const qr = await p.evaluate(() => {
    const c = document.querySelector('#qrBox canvas'),
      im = c.getContext('2d').getImageData(0, 0, c.width, c.height);
    return [jsQR(im.data, c.width, c.height)?.data, document.querySelector('#qrBox a').href];
  });
  assert(qr[0] === qr[1] && qr[0].startsWith('https://') && qr[0].endsWith('#/visita'));
  log('QR decodificato offline: ' + qr[0]);
  await esc(p);
  await p.locator('#start').click();
  await p.locator('#tutorial').waitFor();
  await check(p, 'visita + primi passi');
  await action(p, 'understood');
  await action(p, 'expand');
  await esc(p);
  assert(!(await p.locator('#stage').getAttribute('class')).includes('full'));
  await p.keyboard.press('g');
  await check(p, 'mappa', true);
  await p.keyboard.press('g');
  assert(!(await p.locator('#modal').isVisible()));
  await p.keyboard.press('t');
  await p.keyboard.press('t');
  await esc(p);
  await check(p, 'pausa visita', true);
  await action(p, 'filter');
  assert.equal(await p.locator('html').getAttribute('data-filter'), '1');
  await action(p, 'filter');
  assert.equal(await p.locator('html').getAttribute('data-filter'), '2');
  await action(p, 'filter');
  assert.equal(await p.locator('html').getAttribute('data-filter'), '3');
  await action(p, 'filter');
  await esc(p);
  await p.goBack();
  await p.locator('#start').waitFor();
  await p.goForward();
  await p.locator('#view').waitFor();
  log('Espansione/Esc, G/G, T/T, filtri e Indietro/Avanti');
  for (const [id, answer] of [
    ['classico', 0],
    ['umane', 1],
    ['musica', 1],
  ]) {
    await route(p, '/visita/' + id);
    await p.locator('#use').waitFor();
    await p.locator('#view').focus();
    await p.keyboard.press('e');
    if (id === 'classico') {
      await p.locator('[data-answer="1"]').click();
      await check(p, 'quiz + riprova', true);
    }
    await p.locator(`[data-answer="${answer}"]`).click();
    if (id !== 'musica') {
      await p
        .locator('#diary')
        .fill(id === 'classico' ? 'Un alfabeto da decifrare.' : 'Ascoltare prima di rispondere.');
      await check(p, 'timbro ' + id + ' con diario', true);
      await esc(p);
    }
    if (id === 'classico') {
      const before = await p.evaluate(
        () => JSON.parse(localStorage.getItem('casardi.8bit.state')).p,
      );
      await p.reload();
      await p.locator('#resumeNotice').waitFor();
      assert.equal(await p.locator('#count').innerText(), '1/3');
      assert.deepEqual(
        await p.evaluate(() => JSON.parse(localStorage.getItem('casardi.8bit.state')).p),
        before,
      );
      log('Ricarica dopo 1/3: posizione, nota, timestamp e avviso');
    }
  }
  await p.locator('#visitorName').fill('Ada');
  await check(p, 'attestato', true);
  const [cert] = await Promise.all([p.waitForEvent('download'), p.locator('#saveCert').click()]);
  await cert.saveAs(tmp + '/attestato.png');
  const data = await fs.readFile(tmp + '/attestato.png');
  assert.equal(data.readUInt32BE(16), 1500);
  assert.equal(data.readUInt32BE(20), 1000);
  assert.equal(await p.locator('#includeDiary').isChecked(), true);
  log('PNG attestato 1500×1000 con nome Ada, tre date e note');
  // Force each API contract after the real export. No OS share sheet in headless.
  await p.evaluate(() =>
    Object.defineProperty(navigator, 'canShare', { configurable: true, value: () => false }),
  );
  const [fallback] = await Promise.all([
    p.waitForEvent('download'),
    p.locator('#shareCert').click(),
  ]);
  assert.equal(fallback.suggestedFilename(), 'ATTESTATO-CASARDI.png');
  assert((await fs.readFile(await fallback.path())).equals(data));
  await p.evaluate(() => {
    Object.defineProperty(navigator, 'canShare', {
      configurable: true,
      value: ({ files }) => files.length === 1 && files[0].type === 'image/png',
    });
    Object.defineProperty(navigator, 'share', {
      configurable: true,
      value: async ({ title, files }) => {
        const b = await files[0].arrayBuffer(),
          v = new DataView(b);
        window.shareProof = [title, files[0].name, v.getUint32(16), v.getUint32(20), files[0].size];
      },
    });
  });
  await p.locator('#shareCert').click();
  await p.waitForFunction(() => window.shareProof);
  assert.deepEqual(await p.evaluate(() => window.shareProof), [
    'Open Day · Liceo Casardi',
    'ATTESTATO-CASARDI.png',
    1500,
    1000,
    data.length,
  ]);
  log(
    'Condividi: download completo in assenza di Web Share; contratto File PNG con API simulata, non pannello OS',
  );
  await esc(p);
  const [photo] = await Promise.all([p.waitForEvent('download'), p.keyboard.press('p')]);
  await photo.saveAs(tmp + '/cartolina.png');
  log('Cartolina P dalla Sala delle armonie');
  await route(p, '/visita/archivio');
  await p.locator('#use').waitFor();
  await p.keyboard.press('e');
  await check(p, 'archivio 1936', true);
  await esc(p);
  await route(p, '/visita/scala');
  await route(p, '/visita/palestra');
  await p.locator('#room:has-text("Palestra")').waitFor();
  await check(p, 'palestra 3D');
  await p.keyboard.down('w');
  await p.locator('#use:has-text("Gioca")').waitFor();
  await p.keyboard.up('w');
  await p.keyboard.press('e');
  await p.locator('#hgTitle').waitFor();
  assert.match(await p.locator('.hg-exit').innerText(), /ATRIO/);
  await check(p, 'roster Hoops', true);
  await p.locator('[data-h=rotate]').click();
  await p.locator('[data-h=resetNames]').click();
  await p.locator('[data-mode="3v3"]').click();
  await p.locator('#hgStart').click();
  await check(p, 'partita 3v3', true);
  await esc(p);
  await check(p, 'timeout / playbook', true);
  await p.locator('#hgPanel [data-h=exit]').click();
  await p.locator('#room:has-text("Atrio")').waitFor();
  assert(p.url().endsWith('#/visita/atrio'));
  log('Palestra 3D → canestro → 3v3 → atrio 3D, timbri conservati');
  await route(p, '/');
  for (const k of [
    'ArrowUp',
    'ArrowUp',
    'ArrowDown',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ArrowLeft',
    'ArrowRight',
    'b',
    'a',
  ])
    await p.keyboard.press(k);
  await check(p, 'sblocco Konami', true);
  await p.locator('#modal [data-action=secretRoom]').click();
  await p.locator('#room:has-text("Atelier")').waitFor();
  await p.keyboard.down('w');
  await p.locator('#use:has-text("murales")').waitFor();
  await p.keyboard.up('w');
  await p.keyboard.press('e');
  await check(p, 'timbro fuori serie', true);
  assert.equal(await p.locator('#count').textContent(), '3/3');
  await esc(p);
  log('Konami → atelier 3D → timbro extra, conteggio invariato');
  await show(p, 'notebook', 'taccuino completo', false);
  await p.locator('#modal [data-action=fresh]').click();
  await check(p, 'conferma nuovo visitatore', true);
  await esc(p);
  await route(p, '/visita/atrio');
  await p.locator('#room:has-text("Atrio")').waitFor();
  await p.setViewportSize({ width: 390, height: 844 });
  await check(p, '390×844 visita, controlli HUD', false, true);
  await p.setViewportSize({ width: 1440, height: 900 });
  await p.evaluate(() =>
    document
      .querySelector('#view')
      .getContext('webgl2')
      .getExtension('WEBGL_lose_context')
      .loseContext(),
  );
  await p.locator('#paperTitle').waitFor();
  assert(await p.locator('#fallbackBanner').isVisible());
  log('Perdita reale del contesto: mostra illustrata senza ricarica');
  await br.close();
  [br, p] = await launch(false, true);
  await route(p, '/visita');
  await p.locator('#tutorial').waitFor();
  assert(await p.locator('#coach').isVisible());
  await check(p, '390×844 tutorial touch, joystick e A', false, true);
  await action(p, 'understood');
  await route(p, '/');
  await p.locator('#start').click();
  await p.locator('#load').waitFor({ state: 'hidden' });
  assert(await p.locator('#tutorial').isHidden());
  assert(await p.locator('#coach').isHidden());
  log('Tutorial e coach touch una sola volta');
  await br.close();
  [br, p] = await launch(true, true);
  await route(p, '/');
  await p.locator('#start:has-text("GUARDA IL PROSPETTO")').waitFor();
  await check(p, '390×844 home senza GPU', false, true);
  await p.locator('#start').click();
  await check(p, '390×844 edizione illustrata', false, true);
  await p.locator('.card').first().click();
  await p.locator('[data-answer="0"]').click();
  await p.locator('#diary').fill('<svg onload=alert(1)>');
  await check(p, '390×844 diario illustrato', true, true);
  await esc(p);
  assert.equal(await p.locator('#count').textContent(), '1/3');
  await action(p, 'hoops');
  await check(p, '390×844 roster senza WebGL', true, true);
  await p.locator('[data-mode=practice]').click();
  await p.locator('#hgStart').click();
  await p.locator('[data-presenter=illustrato]').waitFor();
  await check(p, '390×844 partita senza WebGL', true, true);
  await p.locator('#view').focus();
  await p.keyboard.down('Space');
  await p.waitForFunction(
    () => document.querySelector('.meter-head span').textContent === 'VERDE!',
  );
  await p.keyboard.up('Space');
  await p.waitForFunction(() => Number(document.querySelector('#hgLeft').textContent) > 0);
  const points = await p.locator('#hgLeft').textContent();
  await esc(p);
  await check(p, '390×844 playbook senza WebGL', true, true);
  await p.locator('#hgPanel [data-h=exit]').click();
  await p.locator('#paperTitle').waitFor();
  log(
    'Chromium --disable-gpu --disable-webgl: vero canestro da ' + points + ', rientro illustrato',
  );
  await route(p, '/hoops/1v1');
  await p.locator('#hgPlay').waitFor();
  assert.equal(await p.locator('#hgGameType').innerText(), '1V1');
  await p.reload();
  await p.locator('[data-presenter=illustrato]').waitFor();
  log('Deep-link diretto #/hoops/1v1 e reload senza WebGL');
} finally {
  await br?.close();
  await fs.writeFile(out + '/audit-browser.json', JSON.stringify(report, null, 2) + '\n');
}
assert.deepEqual(report.errors, []);
assert.deepEqual(report.network, []);
assert(
  !report.pages.some(
    (p) =>
      p.violations.length ||
      p.overflow ||
      p.smallButtons.length ||
      p.buttonsWithoutType ||
      p.shortText.length,
  ),
  'Vedi audit-browser.json',
);
