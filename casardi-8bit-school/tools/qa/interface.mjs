import { launch, URL } from './common.mjs';
import fs from 'node:fs/promises';
const browser = await launch(),
  dir = 'docs/qa/finali';
await fs.mkdir(dir, { recursive: true });
try {
  for (const [w, h] of [
    [1366, 768],
    [390, 844],
  ]) {
    const ctx = await browser.newContext({
      viewport: { width: w, height: h },
      hasTouch: w < 500,
      isMobile: w < 500,
      deviceScaleFactor: 1,
    });
    const p = await ctx.newPage();
    await p.goto(URL + '/?qa');
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({
      path: dir + `/titolo-${w}.jpg`,
      quality: 85,
      type: 'jpeg',
      fullPage: true,
    });
    await p.locator('#start').click();
    await p.waitForFunction(() => window.__visit.ready());
    await p.evaluate(() => window.__visit.freeze());
    await p.keyboard.down('w');
    await p.evaluate(() => window.__visit.step(72));
    await p.keyboard.up('w');
    await p.screenshot({ path: dir + `/portone-${w}.jpg`, quality: 85, type: 'jpeg' });
    if (w > 500) {
      await p.keyboard.press('e');
      await p.evaluate(() => window.__visit.step(20));
      await p.screenshot({ path: dir + '/anta-in-movimento.jpg', quality: 85, type: 'jpeg' });
      await p.keyboard.press('g');
      await p.screenshot({ path: dir + '/schema.jpg', quality: 85, type: 'jpeg' });
    }
    await ctx.close();
  }
} finally {
  await browser.close();
}
