# Report QA — Pixel Casardi Explorer

Aggiornato: 29 novembre 2026. Ramo di lavoro: `pixel-casardi-explorer`. Stato: verifiche finali locali; nessun commit/push in questo checkpoint.

## Risultati funzionali verificati

- **Avvio e rendering:** Playwright/Chromium headless con WebGL SwiftShader; pagina, texture canvas, Three.js locale e UI avviati senza errori JS o richieste asset fallite.
- **Percorso desktop senza teletrasporto d’ingresso:** esterno → prompt porta → apertura via click → cammino fisico nella soglia e nell’atrio → scala salita/discesa a piedi → porta aula chiusa blocca, apertura e attraversamento → ritorno al vestibolo → riallineamento al portone → uscita camminando sullo stesso varco. L’interazione non sposta più la posizione del giocatore.
- **Collisioni:** collider di pareti e arredi base; aggiunti collider per le sedute della sala d’ensemble, applicati al solo piano corretto. Il test controlla anche il passaggio diretto in una seduta e l’area di corte non pavimentata al piano superiore.
- **Touch/responsive:** viewport 390×844, pad virtuale, rotazione camera via gesture CDP, apertura del portone via E touch e attraversamento fisico con il pad avanti (controllo di piano e posizione), prompt ingresso, resize a 360×720, reset R e reload.
- **Visual audit:** 100 screenshot distinti generati dall’applicazione, non da immagini cartografiche: 10 zone (fronte, obliqui, vie laterali, corte, atrio, sala d’ensemble, pianerottolo, aula alta) × 10 angoli controllati. Manifesto delle posizioni: `screenshots/matrix/manifest.csv`; immagini: `screenshots/matrix/`. Sono state ispezionate quattro tavole di contatto per orientare i punti di vista e individuare occlusioni, superfici vuote e campiture da correggere.
- **Prestazioni:** una precedente misura non deterministica nel Chromium headless/SwiftShader indicava circa 47 FPS a 1280×720 con canvas interno 435×244. Non equivale a benchmark su hardware reale; la resa a bassa risoluzione è volutamente pixelata.

## Comandi e ultimo stato

- `node --check pixel-casardi/js/main.js` — PASS.
- `node --check pixel-casardi/js/world.js` — PASS.
- `node --check pixel-casardi/tests/smoke.mjs` — PASS.
- `node --check pixel-casardi/tests/visual-matrix.mjs` — PASS.
- `npm run qa:pixel` — PASS, inclusa prova di passaggio fisico attraverso la porta. Tre run consecutive complete sono passate prima degli ultimi aggiornamenti documentali/screenshot; successivi run singoli hanno passato la stessa suite.
- `npm run qa:pixel:visual` — PASS, 100 viste e nessun errore pagina.
- `npm run qa` — PASS sulla suite del gioco 2D preesistente: 673 test di gameplay, 341 controlli testo, 195 regressioni e 42 controlli touch/multitouch, zero fallimenti. Questi test non certificano l’Explorer 3D.
- `git diff --check` — PASS dopo gli aggiornamenti del report e del worklog; nessun commit di consegna creato.

Schermate del percorso: `screenshots/final/`; confronto precedente: `screenshots/baseline/`.

## Ricerca architettonica usata

- 17 panorami Street View multi-punto e viste satellitari, documentati nel registro fonti; osservazione esterna da più lati, non rilievo metrico.
- Reperita e aperta una planimetria ufficiale del primo piano del 2021 per la gestione temporanea dei percorsi durante i lavori all’atrio. Documenta ali, ambienti nominati, Aula Magna/esedra, servizi, scale e accessi. La geometria giocabile è stata avvicinata in forma semplificata, ma non è ancora una trascrizione completa della tavola.
- Aperta una fotografia ufficiale d’ensemble del 2023; la sala giocabile riprende oggetti osservati senza incorporare la foto e senza rivendicare la posizione in pianta.

## Limiti e punteggi di autovalutazione (1 insufficiente – 5 forte)

| Area | Valutazione | Motivazione |
|---|---:|---|
| Riconoscibilità della facciata | 3/5 | Buona lettura pixel-art di campata, ingresso, fascia e aperture; quote e gradinata non misurate. Targa presente ma in parte occlusa dalla trabeazione nell'inquadratura frontale. |
| Lati e contesto | 2/5 | Sono presenti lati, recinzione e corte; diversi volumi sono schematici e richiedono confronto puntuale con i panorami e la planimetria. |
| Planimetria piano superiore | 2/5 | La fonte primaria è ora reperita, ma la mappa giocabile non riproduce tutte le aule/uffici, accessi, scale e sagoma. |
| Interni documentati | 2/5 | Una singola sala d’ensemble stilizzata; non abbiamo una documentazione sufficiente per ricreare con certezza l’intero edificio. |
| Continuità e interazioni | 4/5 | Entrata e uscita ora sono attraversamenti fisici; porte, collisioni e scala sono testate, sebbene alcune geometrie restino semplificate. |
| Pixel art e UI | 3/5 | Palette e texture procedurali coerenti; restano sovrapposizioni visive e segnaletica piccola in alcuni angoli. |
| Robustezza hardware | 2/5 | Test browser automatizzati e touch simulato; nessun dispositivo fisico disponibile per verifica. |

## Problemi ancora aperti

- Non è stata trovata una planimetria as-built corrente: la tavola disponibile è dichiaratamente legata ai lavori e ai flussi temporanei 2021.
- Non è ancora modellata fedelmente la distribuzione delle 19 aule della tavola; Aula Magna/esedra, locali amministrativi e corridoi devono essere confrontati e riorganizzati rispetto a questa fonte.
- L’interno non riproduce ancora un percorso autenticato in ogni dettaglio; l’esplorazione secondaria è un blockout prudente.
- Non sono stati testati mouse/touch fisici, computer della scuola, dispositivi mobili, accessibilità o prestazioni in una rete Open Day.
- Non viene dichiarata accuratezza dimensionale, aggiornamento dei percorsi d’emergenza o certificazione architettonica.
