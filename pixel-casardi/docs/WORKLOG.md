# Worklog — Pixel Casardi Explorer

## Checkpoint 29 novembre 2026

### Repository

- Clone: `/home/user/openday`, branch `pixel-casardi-explorer`.
- Commit di base: `4cfa7c3c710fe1bf1005b842d620107458c5d2ed`.
- Il clone era pulito all’inizio del lavoro. Nessun `reset --hard`; le modifiche di questa revisione sono circoscritte a `pixel-casardi/`.

### Ricerca visiva

- Verificata la scheda ufficiale e l’indirizzo della sede centrale.
- In Chromium sono state viste 17 immagini Street View 1024×640 della raccolta secondaria, organizzate lungo Via Ferdinando I d’Aragona (da est e da ovest), Via Ruggiero Vitrani, Via Libertà e Via Alfredo Casardi. Il panorama Maps aperto direttamente risultava nero; le thumbnail sono state caricate nella galleria locale Chromium (`/home/user/research/casardi-streetview/chromium-survey.png`). Un campione di Via Libertà orientato verso un edificio diverso è stato escluso dalle deduzioni sul Casardi.
- In Chromium sono state viste tre inquadrature satellitari dall’alto (`/home/user/research/casardi-streetview/google-satellite-{overview,close,roof}.png`). L’API OSM del way 45379408 riporta `building=school`, `roof:shape=flat` e 32 nodi. Questi elementi sostengono solo la sagoma/contesto esterni, non la pianta interna.
- Le immagini cartografiche non sono state copiate nel progetto né usate come texture; fonti e incertezze sono state annotate in `docs/RESEARCH_SOURCES.md`.

### Modifiche implementate

- Aggiornata la scena esterna con texture pixel-art procedurali, facciata e ingresso, contesto di corte/campi e volumi perimetrali stilizzati. Nessun asset o font CDN aggiunto.
- Aggregati i box statici in geometrie per materiale; mantenuti separati i battenti e i gruppi animati.
- Modificato il telaio delle porte da pannello pieno a montanti/lintel, così l’anta aperta non lascia una lastra opaca dietro il passaggio; resa generica la segnaletica non verificata.
- Aggiunto un soffitto di blockout al piano superiore, esplicitamente documentato come ipotesi; ridotta la risoluzione interna del renderer per contenere il costo grafico.
- Migliorati HUD, schermata iniziale, fallback WebGL, resize e controlli touch. Estesa la smoke suite desktop/touch e aggiunta la cattura opzionale di screenshot.
- Le geometrie di atrio, corridoi, aule, scale e arredi restano ipotesi di gameplay: nessuna pianta as-built è stata reperita.

### Verifiche e checkpoint

- Le prime esecuzioni di `npm run qa:pixel` hanno riprodotto un prompt d’ingresso vuoto; la diagnostica Chromium indicava movimento insufficiente e circa 11 FPS in una revisione intermedia. Dopo le modifiche di rendering e l’attesa esplicita del prompt nello smoke test, l’ultima revisione supera la suite. Non si attribuisce il risultato a una singola ottimizzazione senza un benchmark controllato.
- `node --check` su `main.js`, `world.js` e `tests/smoke.mjs` — PASS.
- `npm run qa:pixel` — PASS; percorso desktop, porte/collisioni, scala, touch, resize, reset e reload verificati con Chromium/SwiftShader.
- `npm run qa` — PASS sulla suite 2D: 673 + 341 + 195 + 42 verifiche, zero fallimenti.
- Baseline e schermate finali sono salvate in `docs/screenshots/baseline/` e `docs/screenshots/final/` e sono state ispezionate visivamente. Una misura diagnostica post-warm-up ha riportato circa 48 FPS in una scena esterna nel Chromium headless a risoluzione interna ridotta; è indicativa del solo ambiente SwiftShader, non dell’hardware scolastico.

### Passi ancora aperti

- Provare l’Explorer su un computer e dispositivi touch reali.
- Verificare la pianta e gli interni con planimetria aggiornata o fotografie originali attribuite ai locali.
- La consegna Git è stata preparata sullo stesso branch, senza riscrivere la storia; l’hash di consegna è nel log del branch.
