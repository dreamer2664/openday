import { chromium } from 'playwright';
export const URL = process.env.VISIT_URL || 'http://127.0.0.1:4173';
export const launch = () =>
  chromium.launch({
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
export async function open(p) {
  await p.goto(URL + '/?qa=1');
  await p.evaluate(() => document.fonts.ready);
  await p.locator('#start').click();
  await p.waitForFunction(() => window.__visit?.ready(), {}, { timeout: 20000 });
  await p.evaluate(() => window.__visit.freeze());
}
