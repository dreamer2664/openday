import { drawSprite } from '../world/art.js';
import { pages } from '../ui/notebook.js';
import { textLimit } from './state.js';
const ink = '#282838',
  paper = '#f8f2e6';
const stampColors = ['#b75035', '#347354', '#936418'];
const pad = (n) => String(n).padStart(2, '0');
const date = (t) => {
  const d = new Date(t);
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} · ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
const canvas = (w, h) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};
export function download(blob, name) {
  const a = document.createElement('a'),
    url = URL.createObjectURL(blob);
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
export const png = (c) =>
  new Promise((ok, no) =>
    c.toBlob((b) => (b ? ok(b) : no(Error('PNG non disponibile'))), 'image/png'),
  );
function lines(c, text, w) {
  const out = [];
  let line = '';
  for (const ch of text) {
    if (ch === '\n' || c.measureText(line + ch).width > w) {
      out.push(line.trimEnd());
      line = ch === '\n' ? '' : ch;
    } else line += ch;
  }
  out.push(line.trimEnd());
  return out;
}
export function certificate(book, withNotes = true) {
  const cv = canvas(1500, 1000),
    c = cv.getContext('2d'),
    d = book.data;
  const rect = (x, y, w, h, col) => {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  };
  const words = (s, x, y, font, col = ink, max) => {
    c.font = font;
    c.fillStyle = col;
    max ? c.fillText(s, x, y, max) : c.fillText(s, x, y);
  };
  c.imageSmoothingEnabled = false;
  rect(0, 0, 1500, 1000, ink);
  rect(14, 14, 1472, 972, paper);
  rect(38, 40, 1424, 91, ink);
  words(
    'CASARDI ARCADE   /   PASSAPORTO DEL VISITATORE',
    72,
    96,
    '22px "Press Start 2P", monospace',
    '#ffcf83',
    1340,
  );
  words('LICEO ALFREDO CASARDI — OPEN DAY', 62, 193, 'bold 42px "Space Mono", monospace');
  words('Attestato di visita', 58, 283, '48px "Press Start 2P", monospace');
  words(
    d.name
      ? `Rilasciato a ${textLimit(d.name, 20)}`
      : 'Per chi ha esplorato tutti e tre gli indirizzi',
    63,
    354,
    'bold 32px "Space Mono", monospace',
  );
  rect(64, 385, 1372, 3, ink);
  pages.forEach((p, i) => {
    const x = 64 + i * 466,
      t = stampColors[i];
    rect(x, 424, 438, 399, t);
    rect(x + 4, 428, 430, 391, paper);
    rect(x + 4, 428, 430, 42, t);
    words(`TIMBRO 0${i + 1}   /   03`, x + 18, 456, '18px "Press Start 2P", monospace', '#fff');
    drawSprite(c, p.symbol, x + 164, 484, 7);
    words(p.short, x + 16, 640, 'bold 32px "Space Mono", monospace');
    words(date(d.at[p.id] || Date.now()), x + 16, 675, '21px "Space Mono", monospace', t);
    if (withNotes && d.notes[p.id]) {
      c.font = '16px "Space Mono", monospace';
      const ls = lines(c, textLimit(d.notes[p.id], 200).replace(/\s+/g, ' '), 406);
      ls.forEach((l, j) => words(l, x + 16, 708 + j * 17, '16px "Space Mono", monospace'));
    }
  });
  words(
    'BARLETTA  /  COLLEZIONE COMPLETA  •  3 DI 3',
    64,
    902,
    'bold 27px "Space Mono", monospace',
  );
  words(`CODICE VISITA   ${d.code}`, 64, 951, '17px "Press Start 2P", monospace');
  return cv;
}
export function postcard(world, label) {
  world.playerCamera();
  world.render();
  const cv = canvas(1500, 1000),
    c = cv.getContext('2d');
  c.fillStyle = paper;
  c.fillRect(0, 0, 1500, 1000);
  c.fillStyle = ink;
  c.fillRect(35, 35, 1430, 785);
  const a = world.canvas,
    w = a.width,
    h = a.height,
    k = Math.min(1420 / w, 775 / h);
  c.imageSmoothingEnabled = false;
  c.drawImage(a, 750 - (w * k) / 2, 427 - (h * k) / 2, w * k, h * k);
  c.fillStyle = ink;
  c.font = '28px "Press Start 2P",monospace';
  c.fillText('SALUTI DAL CASARDI', 52, 884);
  c.font = '28px "Space Mono",monospace';
  c.fillText(label + '   /   ' + date(Date.now()), 53, 945);
  return cv;
}
export async function sharePrint(canvas, filename, say) {
  let b;
  try {
    b = await png(canvas);
    const file = new File([b], filename, { type: 'image/png' });
    if (navigator.share && navigator.canShare?.({ files: [file] })) {
      await navigator.share({ title: 'Open Day · Liceo Casardi', files: [file] });
      return;
    }
  } catch (e) {
    if (e.name === 'AbortError') return;
    if (!b) {
      say('PNG non disponibile. Riprova con Salva PNG.');
      return;
    }
  }
  download(b, filename);
  say('Condivisione non disponibile: PNG pronto da scaricare.');
}
