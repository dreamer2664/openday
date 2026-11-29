# Pixel Casardi Explorer

Esperienza 3D WebGL esplorabile, autonoma rispetto al gioco 2D già presente nel repository. La scena è un prototipo giocabile in stile 8-bit, non un rilievo architettonico certificato. Dalla root del repository:

```bash
python3 -m http.server 8080
```

Aprire `http://localhost:8080/pixel-casardi/`. Richiede un browser moderno con WebGL 2. Non serve CDN: Three.js è incluso localmente in `vendor/`.

## Controlli

- **WASD / frecce**: cammina
- **Mouse**: guarda (click nella scena per pointer lock)
- **E**: apri/chiudi la porta o usa un punto vicino
- **Esc**: rilascia il puntatore
- **R**: torna al punto di partenza
- **Touch**: pad virtuale e pulsante E sui viewport stretti

## Struttura

- `index.html`, `style.css`: pagina, schermate, HUD, input touch
- `js/main.js`: camera, input, stati e navigazione
- `js/world.js`: geometria, interazioni e materiali
- `vendor/three.module.js` + `vendor/three.core.js`: build locale Three.js 0.180 (licenza MIT in `vendor/THREE-LICENSE.txt`)
- `docs/`: fonti, note architetturali, report QA e screenshot baseline/finali verificati in Chromium

## Stato e accuratezza

Implementati esterno riconoscibile nei tratti documentati, ingresso interattivo, corridoi/aule visitabili, piano superiore e uscita. La ricerca ha reperito una pianta ufficiale del primo piano (2021) relativa a percorsi temporanei durante lavori all’atrio; essa documenta Aula Magna/esedra, ali di aule e locali, ma non è un rilievo aggiornato né metrico. Una sala d’ensemble usa elementi visibili in una foto scolastica ufficiale del 2023, senza attribuire quella stanza a una posizione reale nella pianta. La geometria interna giocabile resta semplificata e prudente. Vedere `docs/RESEARCH_SOURCES.md` e `docs/ARCHITECTURE_NOTES.md`.

## Test

`npm run qa:pixel` esegue uno smoke test browser desktop + touch (richiede `npm install` e `npx playwright install chromium`). Per salvare le schermate del percorso: `PIXEL_SCREENSHOT_DIR=pixel-casardi/docs/screenshots/final npm run qa:pixel`. `npm run qa:pixel:visual` rigenera la matrice di 100 inquadrature in-app in `docs/screenshots/matrix/` e il manifesto delle posizioni. `npm run qa` resta la suite del gioco preesistente. Dettagli ed esiti: `docs/TEST_REPORT.md`.
