import { spriteURI } from '../world/art.js';
import { rooms } from '../world/layout.js';
export const pages = [
  {
    ...rooms[0],
    block: '#f0b49a',
    text: 'Dal greco al latino, una parola può raccontare un’intera civiltà. Nell’officina ci sono libri da confrontare e un alfabeto da decifrare.',
    clue: 'Cerca il libro sul leggio nell’Officina delle parole, al livello 00 della mostra.',
    question: 'Quale lettera apre l’alfabeto greco?',
    choices: ['Alfa', 'Omega'],
    answer: 0,
    why: 'Alfa è la prima lettera; omega è l’ultima.',
  },
  {
    ...rooms[1],
    block: '#add4b4',
    text: 'Che cosa cambia quando ascoltiamo il punto di vista di un’altra persona? Qui il tavolo comune racconta psicologia, educazione e relazioni.',
    clue: 'Osserva la scheda con i due fumetti nel Laboratorio delle idee, al livello 00.',
    question: 'In un’intervista, quale domanda invita a raccontare?',
    choices: ['Hai finito?', 'Che cosa hai provato?'],
    answer: 1,
    why: 'Una domanda aperta lascia spazio a una risposta personale.',
  },
  {
    ...rooms[2],
    block: '#f2cd81',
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
  return `<span class="stampArt" style="--block:${p.block}"><img width="18" height="18" alt="" src="${uris.get(p.id)}"></span>`;
}
export function renderStamps(book) {
  for (const [i, p] of pages.entries()) {
    const card = document.querySelector(`#cards [data-page="${p.id}"]`);
    card.querySelector('.cMeta').textContent =
      `${book.ids.has(p.id) ? 'OTTENUTO' : 'TIMBRO'} / 0${i + 1}`;
  }
  document.querySelector('#count').textContent = `${book.ids.size}/3`;
  document
    .querySelector('.progress')
    .setAttribute('aria-label', `${book.ids.size}/3 raccolti · apri il taccuino`);
  document.querySelector('#gameBook').textContent = `Taccuino ${book.ids.size}/3`;
  document.querySelector('#meter').innerHTML = pages
    .map((p) => `<i class="${book.ids.has(p.id) ? 'yes' : ''}"></i>`)
    .join('');
}
