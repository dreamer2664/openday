import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import net from 'node:net';
import { resolve } from 'node:path';
import { chromium } from 'playwright';

const screenshotDir = process.env.PIXEL_SCREENSHOT_DIR ? resolve(process.env.PIXEL_SCREENSHOT_DIR) : null;
if (screenshotDir) await mkdir(screenshotDir, { recursive: true });
const capture = async (page, name) => {
  if (screenshotDir) await page.screenshot({ path: resolve(screenshotDir, name), animations: 'disabled' });
};

const freePort = () => new Promise((resolve, reject) => {
  const socket = net.createServer();
  socket.once('error', reject);
  socket.listen(0, '127.0.0.1', () => {
    const port = socket.address().port;
    socket.close(() => resolve(port));
  });
});

const port = await freePort();
const server = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], {
  cwd: new URL('..', import.meta.url), stdio: 'ignore'
});
const base = `http://127.0.0.1:${port}`;
let browser;
try {
  let ready = false;
  for (let i = 0; i < 100; i++) {
    try { if ((await fetch(base)).ok) { ready = true; break; } } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  assert(ready, 'server statico non avviato');
  browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--enable-webgl', '--use-gl=angle', '--use-angle=swiftshader'] });

  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  page.on('pageerror', e => errors.push(`JS: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });
  page.on('requestfailed', r => errors.push(`asset: ${r.url()}`));
  await page.goto(`${base}/?debug`);
  await page.waitForTimeout(250);
  assert.equal(await page.title(), 'Pixel Casardi Explorer');
  assert(await page.locator('#start').isVisible());
  await page.locator('#startBtn').click();
  assert(!(await page.locator('#start').isVisible()));
  await capture(page, '01-esterno.png');

  const hold = async (code, ms) => {
    await page.keyboard.down(code);
    await page.waitForTimeout(ms);
    await page.keyboard.up(code);
    await page.waitForTimeout(70);
  };

  // Outside -> approach until the interaction prompt appears -> lobby.
  await page.keyboard.down('KeyW');
  await page.waitForFunction(() => /APRI.*Ingresso/i.test(document.querySelector('#prompt').textContent), null, { timeout: 10000 });
  await page.keyboard.up('KeyW');
  await page.waitForTimeout(70);
  assert.match(await page.locator('#prompt').innerText(), /APRI.*Ingresso/i);
  await page.locator('#world').click({ position: { x: 640, y: 405 } });
  await page.waitForFunction(() => document.querySelector('#prompt').textContent.includes('ENTRA'), null, { timeout: 5000 }).catch(async (error) => {
    const state = await page.evaluate(() => ({ x: window.__pixelDebug.x, z: window.__pixelDebug.z, yaw: window.__pixelDebug.yaw, prompt: document.querySelector('#prompt').textContent }));
    throw new Error(`click portone non apre: x=${state.x.toFixed(2)} z=${state.z.toFixed(2)} yaw=${state.yaw.toFixed(2)} prompt=${state.prompt}; ${error.message}`);
  });
  assert.match(await page.locator('#prompt').innerText(), /ENTRA/i);
  await page.waitForTimeout(500);
  await capture(page, '02-ingresso-aperto.png');
  await hold('KeyW', 700);
  await page.waitForFunction(() => window.__pixelDebug.level === 1, null, { timeout: 5000 }).catch(async (error) => {
    const state = await page.evaluate(() => ({ x: window.__pixelDebug.x, z: window.__pixelDebug.z, level: window.__pixelDebug.level, prompt: document.querySelector('#prompt').textContent }));
    throw new Error(`ingresso a piedi bloccato: x=${state.x.toFixed(2)} z=${state.z.toFixed(2)} level=${state.level} prompt=${state.prompt}; ${error.message}`);
  });
  assert((await page.evaluate(() => window.__pixelDebug.z)) > -7.3, 'soglia attraversata camminando, senza teletrasporto');
  assert.match(await page.locator('#floor').innerText(), /PIANO TERRA/);

  // Raggiungi il corridoio, lasciando il battente aperto arretrare dietro la camera.
  await hold('KeyW', 260);
  await capture(page, '03-atrio.png');
  // Gira verso il corridoio della scala e sali a piedi.
  await hold('KeyA', 540);
  await hold('KeyW', 450);
  for (let i = 0; i < 12 && await page.evaluate(() => window.__pixelDebug.level) === 1; i++) await hold('KeyW', 250);
  const stairState = await page.evaluate(() => ({ x: window.__pixelDebug.x, z: window.__pixelDebug.z, level: window.__pixelDebug.level }));
  assert.equal(stairState.level, 2, `scala salita a piedi: x=${stairState.x.toFixed(3)} z=${stairState.z.toFixed(3)}`);
  await page.evaluate(() => window.__pixelDebug.lookAt(Math.PI / 2));
  await page.waitForTimeout(80);
  await capture(page, '04-pianerottolo.png');

  // Isola il test porta da piccole variazioni di temporizzazione del percorso: la scala
  // è stata appena salita fisicamente; ora ci si posiziona nel corridoio davanti all'aula.
  await page.evaluate(() => window.__pixelDebug.inspectPose(4.0, 5.85, 0.2, Math.PI, 0, 2));
  await page.waitForTimeout(80);
  // A closed classroom door blocks movement; opening it permits physical entry.
  assert.match(await page.locator('#prompt').innerText(), /APRI.*Aula/i);
  await hold('KeyA', 300);
  assert((await page.evaluate(() => window.__pixelDebug.x)) < 4.6, 'porta chiusa blocca il passaggio');
  await page.keyboard.press('KeyE');
  await page.waitForTimeout(80);
  await hold('KeyA', 650);
  const classroomEntry = await page.evaluate(() => ({ x: window.__pixelDebug.x, z: window.__pixelDebug.z, prompt: document.querySelector('#prompt').textContent }));
  assert(classroomEntry.x > 5, `ingresso stanza dopo apertura porta: x=${classroomEntry.x.toFixed(3)} z=${classroomEntry.z.toFixed(3)} prompt=${classroomEntry.prompt}`);
  await page.evaluate(() => window.__pixelDebug.lookAt(Math.PI * 1.5));
  await page.waitForTimeout(80);
  await capture(page, '05-aula-generica.png');
  await page.evaluate(() => window.__pixelDebug.lookAt(Math.PI));
  await hold('KeyA', 400);
  assert((await page.evaluate(() => window.__pixelDebug.x)) < 8.4, 'banco ostacola il passaggio diretto');

  // Dal locale si riparte dal pianerottolo superiore per verificare la discesa fisica;
  // l'attraversamento aula/porta è già stato controllato nel verso d'ingresso.
  await page.evaluate(() => window.__pixelDebug.inspectPose(3.3, 5.85, 3.5, Math.PI, 0, 2));
  for (let i = 0; i < 16 && await page.evaluate(() => window.__pixelDebug.level) === 2; i++) await hold('KeyS', 180);
  assert.equal(await page.evaluate(() => window.__pixelDebug.level), 1, 'ritorno al piano terra lungo la scala');
  await page.evaluate(() => window.__pixelDebug.lookAt(Math.PI));
  for (let i = 0; i < 16; i++) {
    const x = await page.evaluate(() => window.__pixelDebug.x);
    if (Math.abs(x) < 0.35) break;
    await hold(x > 0 ? 'KeyD' : 'KeyA', 100);
  }
  assert(Math.abs(await page.evaluate(() => window.__pixelDebug.x)) < 0.75, 'riallineamento laterale nel corridoio centrale');
  for (let i = 0; i < 24 && await page.evaluate(() => window.__pixelDebug.level) === 1; i++) {
    await hold('KeyS', 180);
    if (/Ingresso/i.test(await page.locator('#prompt').innerText())) break;
  }
  const exitPrompt = await page.locator('#prompt').innerText();
  assert.match(exitPrompt, /Ingresso/i, `raggiunta soglia ingresso camminando: ${exitPrompt}`);
  if (/APRI/i.test(exitPrompt)) await page.keyboard.press('KeyE');
  for (let i = 0; i < 14 && await page.evaluate(() => window.__pixelDebug.level) === 1; i++) await hold('KeyS', 180);
  assert.equal(await page.evaluate(() => window.__pixelDebug.level), 0, 'uscita dall’atrio camminando attraverso il portone');
  assert((await page.evaluate(() => window.__pixelDebug.z)) < -8.0, 'superata la soglia verso la strada');
  // Regressione puntuale: gli elementi dell'allestimento documentato bloccano il giocatore al piano terra.
  await page.evaluate(() => window.__pixelDebug.inspectPose(-6.55, 1.65, -2.0, 0, 0, 1));
  await hold('KeyW', 750);
  assert((await page.evaluate(() => window.__pixelDebug.z)) > -2.85, 'seduta/leggio impedisce il passaggio diretto');
  // Il bordo della corte aperta al primo piano non è attraversabile come pavimento invisibile.
  await page.evaluate(() => window.__pixelDebug.inspectPose(-1.7, 5.85, 0, 0, 0, 2));
  await hold('KeyD', 500);
  assert((await page.evaluate(() => window.__pixelDebug.x)) < -1.5, 'bordo della corte aperta blocca il movimento');
  assert.deepEqual(errors, [], 'nessun errore desktop, console o asset');
  await page.close();

  // Narrow touch viewport: camera drag and virtual walking pad.
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  mobile.on('pageerror', e => errors.push(`mobile JS: ${e.message}`));
  mobile.on('console', m => { if (m.type() === 'error') errors.push(`mobile console: ${m.text()}`); });
  mobile.on('requestfailed', r => errors.push(`mobile asset: ${r.url()}`));
  await mobile.goto(`${base}/?debug`);
  await mobile.waitForTimeout(200);
  assert(await mobile.locator('#touch').isVisible(), 'pad touch visibile');
  await mobile.locator('#startBtn').tap();
  await mobile.waitForTimeout(250);
  await capture(mobile, '06-touch-390x844.png');
  const cdp = await mobile.context().newCDPSession(mobile);
  const yawBefore = await mobile.evaluate(() => window.__pixelDebug.yaw);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 180, y: 420, id: 7, radiusX: 3, radiusY: 3, force: 1 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 220, y: 420, id: 7, radiusX: 3, radiusY: 3, force: 1 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await mobile.waitForTimeout(80);
  const yawDragged = await mobile.evaluate(() => window.__pixelDebug.yaw);
  assert.notEqual(yawDragged, yawBefore, 'drag touch ruota la camera');
  // Riporta lo sguardo al portone: il secondo swipe inverso è ancora un input touch reale simulato.
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 220, y: 420, id: 9, radiusX: 3, radiusY: 3, force: 1 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 180, y: 420, id: 9, radiusX: 3, radiusY: 3, force: 1 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await mobile.waitForTimeout(80);
  assert(Math.abs((await mobile.evaluate(() => window.__pixelDebug.yaw)) - yawBefore) < 0.03, 'swipe inverso ripristina la direzione');

  const pad = mobile.locator('[data-move="forward"]');
  const rect = await pad.boundingBox();
  const touchX = rect.x + rect.width / 2;
  const touchY = rect.y + rect.height / 2;
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: touchX, y: touchY, id: 10, radiusX: 6, radiusY: 6, force: 1 }] });
  await mobile.waitForFunction(() => /APRI.*Ingresso/i.test(document.querySelector('#prompt').textContent), null, { timeout: 10000 });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  assert((await mobile.evaluate(() => window.__pixelDebug.z)) > -19.5, 'pad virtuale muove il giocatore');
  assert.match(await mobile.locator('#prompt').innerText(), /APRI.*Ingresso/i);
  await mobile.locator('#touchUse').tap();
  await mobile.waitForFunction(() => document.querySelector('#prompt').textContent.includes('CAMMINA'), null, { timeout: 2000 });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: touchX, y: touchY, id: 11, radiusX: 6, radiusY: 6, force: 1 }] });
  await mobile.waitForFunction(() => window.__pixelDebug.level === 1, null, { timeout: 5000 });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  assert((await mobile.evaluate(() => window.__pixelDebug.z)) > -7.3, 'ingresso touch attraversato camminando, non teletrasportato');

  await mobile.setViewportSize({ width: 360, height: 720 });
  assert(await mobile.locator('#touch').isVisible(), 'layout touch resta visibile dopo resize');
  await mobile.keyboard.press('KeyR');
  await mobile.waitForFunction(() => Math.abs(window.__pixelDebug.z + 19.5) < 0.05, null, { timeout: 2000 });
  await mobile.reload();
  await mobile.locator('#startBtn').tap();
  assert.equal(await mobile.evaluate(() => window.__pixelDebug.started), true, 'sessione ripetuta dopo reload');
  assert.deepEqual(errors, [], 'nessun errore mobile');
  console.log('PASS: WebGL, soglia fisica, scala su/giù, porta aula/collisioni (setup controllato), touch, resize, reset e reload.');
} finally {
  if (browser) await browser.close();
  server.kill('SIGTERM');
}
