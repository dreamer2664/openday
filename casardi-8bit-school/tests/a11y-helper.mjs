import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
export async function auditDialog(p, sel) {
  if (!(await p.evaluate(() => !!window.axe)))
    await p.evaluate(await fs.readFile('node_modules/axe-core/axe.min.js', 'utf8'));
  const v = await p.evaluate(async () =>
    (
      await axe.run(document, {
        rules: { 'label-content-name-mismatch': { enabled: true } },
        resultTypes: ['violations'],
      })
    ).violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
  );
  assert.deepEqual(v, []);
  for (const k of ['Tab', 'Shift+Tab'])
    for (let i = 0; i < 9; i++) {
      await p.keyboard.press(k);
      assert(
        await p.evaluate((q) => document.querySelector(q).contains(document.activeElement), sel),
      );
    }
}
