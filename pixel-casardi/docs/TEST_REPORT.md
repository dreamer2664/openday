# Report di test — 29 novembre 2026

## Verifiche eseguite

- `node --check pixel-casardi/js/main.js` — superato.
- `node --check pixel-casardi/js/world.js` — superato.
- `npm run build` (build già esistente del gioco Open Day) — superato; ha sincronizzato le build esistenti, non compila il nuovo explorer.
- Revisione statica di percorsi e input desktop/touch — effettuata.
- `npm run qa` del gioco 2D già presente — superato: 673 playtest + 341 controlli testo + 195 regressioni + 42 controlli touch; questi test non coprono Pixel Casardi Explorer.
- Server statico di prova: richieste HTTP 200 per pagina, modulo JavaScript e bundle locale Three.js.

## Non ancora verificato

- Avvio/render WebGL effettivo in browser e assenza errori console.
- Percorso completo con tastiera e pointer lock.
- Ingresso/uscita contestuali, porte e attraversamento collisioni nelle aule.
- Salita/discesa senza glitch al gradino/pianerottolo.
- Test smartphone/tablet e prestazioni su hardware scolastico.
- Confronto diretto multi-angolo con Google Street View.

**Esito onesto:** build del repository esistente ok e sorgenti del prototipo senza errori sintattici; l'accettazione end-to-end del nuovo gioco non è ancora certificata. Gli interni sono in parte una topologia di gioco ipotetica, chiaramente documentata.
