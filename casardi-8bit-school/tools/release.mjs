// Reproducible, standalone/folder release. Node + the Python stdlib for ZIP;
// no service, CDN or network operation is part of the build.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import { gzipSync, brotliCompressSync } from 'node:zlib';
import { createHash } from 'node:crypto';
const run = (cmd, args, env = {}) =>
  execFileSync(cmd, args, { stdio: 'inherit', env: { ...process.env, ...env } });
run('npm', ['run', 'build']);
run('npm', ['run', 'standalone']);
run('npm', ['run', 'build'], { BUILD_EDITION: 'web' });
await fs.copyFile('docs/revisione/cartolina-og.png', 'web/cartolina-og.png');
const notices = await Promise.all(
  (await fs.readdir('docs/licenze')).sort().map((f) => fs.readFile('docs/licenze/' + f, 'utf8')),
);
await fs.writeFile('web/NOTICE.txt', notices.join('\n\n'));
run('python3', [
  '-c',
  `from pathlib import Path\nfrom zipfile import ZipFile, ZipInfo, ZIP_DEFLATED\nwith ZipFile('CASARDI-WEB.zip','w') as z:\n for p in sorted(Path('web').rglob('*')):\n  if p.is_file():\n   q=ZipInfo(p.relative_to('web').as_posix(),(2026,1,1,0,0,0));q.external_attr=0o100644<<16;z.writestr(q,p.read_bytes(),compress_type=ZIP_DEFLATED,compresslevel=9)`,
]);
const qa = {};
for (const f of ['CASARDI-8-BIT-SCHOOL.html', 'web/index.html', 'CASARDI-WEB.zip']) {
  const b = await fs.readFile(f);
  qa[f] = {
    bytes: b.length,
    sha256: createHash('sha256').update(b).digest('hex'),
    ...(f.endsWith('.html')
      ? { gzip: gzipSync(b, { level: 9 }).length, brotli: brotliCompressSync(b).length }
      : {}),
  };
}
await fs.writeFile('docs/revisione/distribuzione.json', JSON.stringify(qa, null, 2) + '\n');
console.log(qa);
