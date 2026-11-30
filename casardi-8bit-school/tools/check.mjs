import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { rooms, doors, exhibits } from '../src/world/layout.js';
function walk(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((d) =>
      d.isDirectory() && !d.name.startsWith('.')
        ? walk(path.join(dir, d.name))
        : d.isFile()
          ? [path.join(dir, d.name)]
          : [],
    );
}
const files = [
  ...walk('src'),
  ...walk('tests'),
  ...walk('tools'),
  'vite.config.js',
  'playwright.config.js',
].filter((p) => /\.(m?js)$/.test(p));
for (const f of ['index.html', ...files.filter((p) => p.startsWith('src/'))]) {
  if (/<button\b(?![^>]*\btype=["']button["'])/i.test(fs.readFileSync(f, 'utf8')))
    throw Error('Bottone senza tipo: ' + f);
}
for (const f of files) execFileSync(process.execPath, ['--check', f]);
for (const f of [
  'src/assets/archivio.jpg',
  'src/assets/cartolina.png',
  'src/assets/prospetto-r2.webp',
  ...[
    'prospetto.webp',
    'coach.png',
    'rug.png',
    'a.png',
    'b.png',
    'c.png',
    'jolly.png',
    'court-cels.dat',
    'pietra.png',
    'intonaco.png',
    'basamento.png',
    'lastricato.png',
  ].map((f) => 'src/assets/hoops/' + f),
  'docs/licenze/QR-MIT.txt',
  'docs/revisione/cartolina-og.png',
  'docs/licenze/Three-MIT.txt',
  'docs/licenze/Space-Mono-OFL.txt',
  'docs/licenze/Press-Start-2P-OFL.txt',
])
  if (!fs.statSync(f).size) throw Error(f);
if (
  new Set(doors.map((v) => v.id)).size !== doors.length ||
  rooms.some((r) => !exhibits.some((e) => r.id === e.id))
)
  throw Error('Registro incoerente');
console.log(
  `${files.length} moduli sintatticamente validi; asset e licenze presenti; registro di sale/porte/espositori coerente.`,
);
