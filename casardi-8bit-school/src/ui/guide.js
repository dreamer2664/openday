import { rooms, H, where } from '../world/layout.js';
// A topological diagram of the fictional exhibition, not a measured plan.
export function guide(p, book, chosen) {
  const zone = where(p),
    level = chosen ?? Number(p.y > H / 2);
  const here = (id) => (zone.id === id ? ' <span class="here">SEI QUI</span>' : '');
  const tile = (r) =>
    `<div class="mapTile" style="--area:${r.accent}"><small>SALA 0${r.number}</small><strong>${r.short}</strong>${book.data.visitedRooms.includes(r.id) ? '<small>✓ VISITATA</small>' : ''}<span>${r.id === 'archivio' ? 'Foto del 1936' : book.ids.has(r.id) ? 'Timbro raccolto' : 'Un timbro da trovare'}</span>${here(r.id)}</div>`;
  const a = rooms.filter((r) => r.floor === level);
  return `<div class="mapTabs" aria-label="Livello da consultare">${[0, 1].map((v) => `<button type="button" class="lightBtn" data-maplevel="${v}" aria-pressed="${v === level}">Livello 0${v}</button>`).join('')}</div><div class="mapDiagram">${tile(a[0])}<span class="mapLink" aria-hidden="true"></span><div class="mapHub"><b>${level ? 'Ballatoio' : 'Atrio'}</b>${here(level ? 'ballatoio' : 'atrio')}<span>Scala</span>${here('scala')}</div><span class="mapLink" aria-hidden="true"></span>${tile(a[1])}</div>${level ? '' : '<div class="mapEdge">Piazza dei pixel' + here('esterno') + '</div><div class="mapEdge">Palestra' + here('palestra') + '</div>' + (book.data.secret ? '<div class="mapEdge">Atelier segreto' + here('segreta') + '</div>' : '')}${level ? '' : '<p class="note"><b>Palestra · Campo da basket:</b> doppia porta in atrio, a destra della scala.</p>'}<p class="note">Schema dei collegamenti del gioco, non pianta del liceo. Consultarlo non sposta il personaggio.</p><button type="button" class="solidBtn" data-action="dismiss">Torna alla visita</button>`;
}
