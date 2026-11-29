const fragments = [
  [
    'Il portico',
    'Nel rettangolo d’ombra del portico, una voce abbassa il tono. Dall’altra parte della corte qualcuno si ferma ad ascoltare.',
  ],
  [
    'La tessera',
    'Una tessera da sola è appena un colore. Accanto alle altre diventa raggio, poi stella. Sul selciato, una figura si legge meglio da lontano.',
  ],
  [
    'L’intervallo',
    'Una pausa, prima della nota. Una pagina bianca, prima della parola. Tra i padiglioni della mostra lo spazio aperto fa lo stesso lavoro.',
  ],
];
export function courtDesk(id, index = 0, note = '') {
  if (id === 'leggicorte') {
    const [title, text] = fragments[index % fragments.length];
    return [
      'LOGGIA / QUADERNO DI LETTURA',
      title,
      `<p>${text}</p><p class="note">Frammento originale per il gioco · ${(index % 3) + 1} di 3.</p><div class="dialogActions"><button class="solidBtn" data-readnext="${(index + 1) % 3}">Sfoglia il quaderno</button><button class="lightBtn" data-action="dismiss">Torna alla loggia</button></div>`,
    ];
  }
  return [
    'ATELIER / CARILLON',
    'Il suono della corte',
    `<p>Tre tasti, una piccola frase da comporre. Prova a suonare <b>Do – Mi – Sol</b> e poi a invertirli.</p><div class="corteKeys">${['Do', 'Mi', 'Sol'].map((v, i) => `<button class="lightBtn" data-courtnote="${i}">${v}</button>`).join('')}</div><p class="reply" aria-live="polite">${note || 'Puoi provare anche senza audio: le note compaiono qui.'}</p><div class="dialogActions"><button class="solidBtn" data-action="dismiss">Torna all’atelier</button></div>`,
  ];
}
