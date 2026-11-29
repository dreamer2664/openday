import { layers } from '../world/corte-data.js';
import { rooms, H, where } from '../world/layout.js';
// A topological diagram of the fictional exhibition, not a measured plan.
export function guide(p, book, chosen) {
  const zone = where(p),
    level = chosen ?? Number(p.y > H / 2);
  const here = (id) => (zone.id === id ? ' <span class="here">SEI QUI</span>' : '');
  const tile = (r) =>
    `<div class="mapTile" style="--area:${r.accent}"><small>SALA 0${r.number}</small><strong>${r.short}</strong><span>${r.id === 'archivio' ? 'Foto del 1936' : book.ids.has(r.id) ? 'Timbro raccolto' : 'Un timbro da trovare'}</span>${here(r.id)}</div>`;
  const courtNote = level
    ? `<div class="courtGuide"><b>Belvedere sulla corte</b> ${here('terrazza')}<span>Il ballatoio continua sulla terrazza panoramica.</span></div>`
    : `<div class="courtGuide"><b>Corte delle Muse</b> ${here('corte')}<span>Dall’atrio attraverso la porta della corte.</span><div class="courtNodes">${['lettura', 'ritmo', 'palco'].map((id) => `<span>${layers[id]}${here(id)}</span>`).join('')}</div></div>`;
  const a = rooms.filter((r) => r.floor === level);
  return `<div class="mapTabs" aria-label="Livello da consultare">${[0, 1].map((v) => `<button class="lightBtn" data-maplevel="${v}" aria-pressed="${v === level}">Livello 0${v}</button>`).join('')}</div><div class="mapDiagram">${tile(a[0])}<span class="mapLink" aria-hidden="true"></span><div class="mapHub"><b>${level ? 'Ballatoio' : 'Atrio'}</b>${here(level ? 'ballatoio' : 'atrio')}<span>Scala</span>${here('scala')}</div><span class="mapLink" aria-hidden="true"></span>${tile(a[1])}</div>${level ? '' : '<div class="mapEdge">Piazza dei pixel' + here('esterno') + '</div>'}${courtNote}<p class="note">Schema dei collegamenti del gioco, non pianta del liceo. Consultarlo non sposta il personaggio.</p><button class="solidBtn" data-action="dismiss">Torna alla visita</button>`;
}
