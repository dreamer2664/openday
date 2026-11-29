// Package the Vite production build into an offline HTML; preserve fonts/engine notices.
import fs from 'node:fs/promises';
import path from 'node:path';
const out = process.argv[2] || 'CASARDI-8-BIT-SCHOOL.html';
let html = await fs.readFile('dist/index.html', 'utf8');
const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)],
  css = [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g)];
if (scripts.length !== 1 || css.length !== 1)
  throw Error('Bundle inatteso: controllare i tag generati');
for (const [tag, url] of css) {
  const content = await fs.readFile(path.join('dist', url), 'utf8');
  if (/url\(\s*(?!data:|['"]data:)[^)]*\.woff/i.test(content)) throw Error('Font non incorporato');
  html = html.replace(tag, () => `<style>${content}</style>`);
}
for (const [tag, url] of scripts) {
  const content = (await fs.readFile(path.join('dist', url), 'utf8')).replace(
    /<\/script/gi,
    '<\\/script',
  );
  html = html.replace(tag, () => `<script type="module">${content}</script>`);
}
const notices = await Promise.all(
  (await fs.readdir('docs/licenze')).sort().map((f) => fs.readFile('docs/licenze/' + f, 'utf8')),
);
html = html.replace(
  '</body>',
  () =>
    `<script type="text/plain" id="third-party-licenses">${notices.join('\n\n')}</script></body>`,
);
await fs.writeFile(out, html);
console.log(
  `${out} · ${Buffer.byteLength(html)} byte · JS, CSS, immagini, caratteri e licenze incorporati.`,
);
