# Report di test — 29 novembre 2026

## Verifiche eseguite

- `node --check pixel-casardi/js/main.js` e `node --check pixel-casardi/js/world.js` — superati.
- `npm run qa:pixel` — superato. Avvio/render WebGL in Chromium headless con SwiftShader; nessun errore JavaScript o asset mancante.
- Percorso desktop automatizzato end-to-end: esterno → apertura portone → ingresso → scala percorsa a piedi → primo piano → porta aula chiusa (collisione impedisce il passaggio) → apertura e attraversamento → ritorno in corridoio → discesa → uscita — superato.
- Test viewport mobile 390×844 con touch: menu e pad visibili, trascinamento camera simulato via CDP, movimento virtuale e prompt portone — superato.
- HTTP 200 per pagina, moduli e libreria locale Three.js.
- `npm run qa` del gioco 2D preesistente — superato dopo l'aggiornamento del blockout esterno (673 playtest + 341 controlli testo + 195 regressioni + 42 controlli touch); non è un test specifico dell'Explorer.
- `node --check pixel-casardi/js/world.js` — superato dopo le modifiche esterne.
- Ricerca visiva aggiornata: ispezionati panorami Street View a punti stradali distinti intorno alla sede; supportano materiali chiari e lapidei, finestre, alberature e siepi. Non è stata ottenuta una vista diretta del portone principale né immagini interne.

## Limiti ancora da verificare

- Prestazioni su un vero computer scolastico e su diversi telefoni/tablet; il test WebGL è stato headless/SwiftShader, non un test su hardware fisico.
- Rotazione camera con mouse fisico e trascinamento touch reale su dispositivo.
- Confronto metrico e vista frontale diretta del portone principale: le viste multi-punto hanno documentato elementi esterni circostanti, ma non sono un rilievo completo. La distribuzione degli interni resta un blockout ipotetico in assenza di planimetria verificata.

**Esito aggiornato:** il percorso desktop completo e l'input touch di base sono stati provati in browser automatizzato. Restano test su dispositivi fisici e l'audit di accuratezza architettonica; non sono stati dichiarati completati.
