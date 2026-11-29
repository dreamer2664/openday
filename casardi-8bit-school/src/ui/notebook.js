import { spriteURI } from '../world/art.js';
import { rooms } from '../world/layout.js';
import { icon } from './icons.js';
export const pages = [
  {
    ...rooms[0],
    block: '#ecc3a1',
    text: 'Dal greco al latino, una parola può raccontare un’intera civiltà. Nell’officina ci sono libri da confrontare e un alfabeto da decifrare.',
    clue: 'Cerca il libro sul leggio nell’Officina delle parole, al livello 00 della mostra.',
    question: 'Quale lettera apre l’alfabeto greco?',
    choices: ['Alfa', 'Omega'],
    answer: 0,
    why: 'Alfa è la prima lettera; omega è l’ultima.',
  },
  {
    ...rooms[1],
    block: '#a4c9b4',
    text: 'Che cosa cambia quando ascoltiamo il punto di vista di un’altra persona? Qui il tavolo comune racconta psicologia, educazione e relazioni.',
    clue: 'Osserva la scheda con i due fumetti nel Laboratorio delle idee, al livello 00.',
    question: 'In un’intervista, quale domanda invita a raccontare?',
    choices: ['Hai finito?', 'Che cosa hai provato?'],
    answer: 1,
    why: 'Una domanda aperta lascia spazio a una risposta personale.',
  },
  {
    ...rooms[2],
    block: '#c5b6d2',
    text: 'Una partitura diventa musica quando più persone si ascoltano. Nella sala delle armonie trovi un pianoforte e i leggii per un piccolo ensemble.',
    clue: 'Sali la scala della mostra e cerca la partitura nella Sala delle armonie.',
    question: 'Come si chiama l’esecuzione di più musicisti insieme?',
    choices: ['Un assolo', 'Musica d’insieme'],
    answer: 1,
    why: 'In un ensemble più musicisti costruiscono insieme l’esecuzione.',
  },
];
const uris = new Map();
export function stamp(p) {
  if (!uris.has(p.id)) uris.set(p.id, spriteURI(p.symbol));
  return `<span class="stampArt" style="--block:${p.block}"><img alt="" src="${uris.get(p.id)}"></span>`;
}
const key = 'casardi-arcade.book.1';
export function bookState() {
  let ids = new Set();
  try {
    const j = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(j)) ids = new Set(j.filter((id) => pages.some((p) => p.id === id)));
  } catch {
    /* sandboxed/private mode: in-memory session */
  }
  return {
    ids,
    collect(id) {
      if (!pages.some((p) => p.id === id)) return;
      ids.add(id);
      try {
        localStorage.setItem(key, JSON.stringify([...ids]));
      } catch {}
    },
    clear() {
      ids.clear();
      try {
        localStorage.removeItem(key);
      } catch {}
    },
  };
}
export function renderStamps(book) {
  document.querySelector('#cards').innerHTML = pages
    .map(
      (p, i) =>
        `<button class="card" data-page="${p.id}">${stamp(p)}<span><span class="cMeta">${book.ids.has(p.id) ? 'OTTENUTO' : 'TIMBRO'} / 0${i + 1}</span><span class="cName">${p.short}</span></span><i>${icon('upRight')}</i></button>`,
    )
    .join('');
  document.querySelector('#count').textContent = `${book.ids.size}/3`;
  document.querySelector('#gameBook').textContent = `Taccuino ${book.ids.size}/3`;
  document.querySelector('#meter').innerHTML = pages
    .map((p) => `<i class="${book.ids.has(p.id) ? 'yes' : ''}"></i>`)
    .join('');
}
