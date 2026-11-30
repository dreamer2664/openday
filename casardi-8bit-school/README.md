# CASARDI — 8-BIT SCHOOL

**Edizione Hoops Arcade.** [Scarica il gioco offline](CASARDI-8-BIT-SCHOOL.html) · [collaudo e prestazioni](docs/hoops/arcade/COLLAUDO.md) · [tiro e indicatore sul giocatore](docs/hoops/arcade/arco.png) · [Reverse al ferro](docs/hoops/arcade/reverse.png).

**Revisione precedente · sprite articolati.** [Prima/dopo in movimento (5,3 s)](docs/hoops/sprite-in-movimento.webm) · [confronto a scala di gioco](docs/hoops/sprite-prima-dopo.png).

**Scuola e palestra.** [Collaudo della revisione sprite](docs/hoops/COLLAUDO.md) · [provenienza e ritratti](docs/hoops/PROVENIENZA.md) · [selezione](docs/hoops/roster.webp) · [campo](docs/hoops/partita.webp). La palestra si apre dalla doppia porta in atrio, **a destra della scala**, o subito dal pulsante **Gioca a Hoops** del titolo. Da roster, partita, pausa e risultato si può sempre tornare in atrio con i timbri intatti.

**Edizione storica R2 · esterni.** [Confronta prima e dopo su 40 viste](docs/exterior/CONFRONTO-ESTERNI.html) · [fonti](EXTERIOR_EVIDENCE.md) · [collaudo R2](docs/exterior/COLLAUDO.md). La prima tavola del titolo mostra il modello 3D effettivo.

**Un Open Day giocabile per il Liceo Alfredo Casardi di Barletta.** Attraversa il portone, visita due livelli della mostra e rispondi alle tre microattività di Classico, Scienze umane e Musicale. Il quarto ambiente espone una fotografia del 1936. La galleria iniziale permette di confrontarla con la cartolina pixel creata per il gioco.

**Per giocare subito, [scarica e apri `CASARDI-8-BIT-SCHOOL.html`](CASARDI-8-BIT-SCHOOL.html) in un browser recente con WebGL2.** È un solo file da 1.101.352 byte: non richiede installazione, server, credenziali o rete. Nella pagina file di GitHub usare il download del file, non la vista del sorgente. Senza WebGL2 restano accessibili cartoline, manuale e schede.

Il fronte prende spunto dalla foto storica. **Le sale, la scala e i percorsi sono scenografici: non riproducono la pianta reale.** La posizione del giocatore e i timbri appartengono solo alla mostra.

## Comandi

| Azione | Desktop | Touch |
|---|---|---|
| Camminare | WASD o frecce, Shift accelera | joystick sinistro |
| Guardarsi attorno | trascina il mouse; J/L ruotano, I/K alzano e abbassano la vista | trascina un dito nella scena |
| Porta / leggio / scala | click sull’oggetto vicino o E al mirino | tocco sull’oggetto o tasto A |
| Schema della mostra | G o bottone mappa | bottone mappa |
| Taccuino / pausa | T / Esc | pulsanti nell’HUD |
| Effetti sonori | pulsante Audio o M durante la visita | pulsante Audio |

Avvicinati al portone fino al suggerimento «Apri», aspetta che il battente si scosti e attraversa il varco. Negli espositori colorati trovi le domande: i timbri si ottengono **nella visita**, non leggendo le anteprime del titolo. Puoi tornare alla sala giochi e riprendere. Per il visitatore successivo: Taccuino → Prepara una nuova visita → conferma. L’audio è facoltativo e spento all’avvio.

## Sul parquet

Scegli uno dei cinque ritratti e la modalità. Nel 3v3 il sesto posto è di **Jolly CPU**, uno sparring virtuale non selezionabile. **Ruota i nomi** e **Scambia A/B** permettono tutte le sei associazioni di Carlo, Daniele e Francesco. Il ritratto, la divisa e le statistiche restano legati allo slot; i nomi si conservano se il browser consente lo storage. `ROSTER_CONFIG` è in `src/hoops/roster.js`.

- **1v1 / 2v2 / 3v3:** si attacca a destra. Primo a 11, oppure vantaggio alla sirena (3 minuti); possesso di 18 secondi, parità risolta al primo canestro. Indica un compagno con stick o WASD: F passa il controllo a chi riceve; R alza un lob. B chiama un blocco sul difensore del portatore.
- **Freestyle Practice:** due ferri, nessun cronometro; sperimenta il tiro da fuori, rincorri un errore o attacca il ferro con lo sprint.
- **Dunk Contest:** tre voli, fino a 50 punti ciascuno. Distanza di stacco, combo recente, varietà e rilascio al ferro influiscono sulla giuria.

| Azione | Desktop | Touch |
|---|---|---|
| Muoversi / sprint | WASD o frecce / Shift | stick / interruttore Sprint |
| Crossover / hezi / doppio | Q, E; alternali rapidamente | SX, DX |
| Sotto le gambe / dietro la schiena | C | Combo |
| Step-back / spin in corsa | Z; anche indietro + cross per il passo indietro | Step |
| Tiro / schiacciata in area | Tieni Spazio o il tasto sinistro e rilascia; sul parquet il primo click dà focus, i drag non tirano / sprint + tiro vicino al ferro | Tieni e rilascia Tiro / sprint + Tiro |
| Passaggio / alley-oop | F / R, indica il ricevitore | Stick + Passa / Lob |
| Blocco e taglio | B in 2v2 o 3v3 | Blocco |
| Difesa | Spazio stoppa, E tenta la rubata, F cambia difensore | Tiro, DX, Passa |
| Stile di schiacciata / pausa | X / Esc | nome dello stile / Pausa |

L'arco vicino alla spalla mostra il tiro: la difesa davanti stringe il verde, un passaggio ricevuto o un handle riuscito lo allarga. Il giallo può danzare sul ferro. Mira verso il tabellone per usare il vetro. Nei cinque stili di schiacciata, premi o rilascia **Spazio / Tiro** quando il cerchio si chiude sul ferro: conta sia contro la giuria sia contro un difensore. Tre giocate positive senza subire canestro accendono **ON FIRE**. Su touch il parquet non tira e non fa saltare: usa **TIRO**.

All'uscita dalla palestra termina **la partita**, non la visita. Audio facoltativo; con movimento ridotto sono disattivati scossa, flash e zoom da schiacciata.

## Materiali per la valutazione

- **R2:** [audit iniziale](EXTERIOR_AUDIT.md) · [matrice](EXTERIOR_ARCHITECTURE_MATRIX.md) · [tre cicli](EXTERIOR_REVISION_LOG.md) · [40 controlli](EXTERIOR_QA.md).
- Le 120 viste e il walkthrough qui sotto documentano **l’edizione R1**; non sostituiscono i test R2.

- [Atlante interattivo offline: 120 verifiche](docs/ATLANTE-VISIVO.html) · [CSV](docs/qa/CONTROLLI_VISIVI.csv) · [rapporto qualità](docs/MODEL_QUALITY_AUDIT.md)
- [Walkthrough: dalla piazza al timbro Musicale](docs/qa/visita-musicale.webm) · [test e prestazioni](docs/TEST_REPORT.md)
- [Fonti](docs/RESEARCH_SOURCES.md) · [catalogo](docs/EVIDENCE_CATALOG.csv) · [copertura](docs/EVIDENCE_COVERAGE.md) · [diritti](docs/IMAGE_RIGHTS_AND_ATTRIBUTION.md)
- [Matrice architettonica](docs/ARCHITECTURAL_FEATURE_MATRIX.md) · [unità e schema del gioco](docs/FLOORPLAN_ANALYSIS.md) · [lacune storiche](docs/REFERENCE_GAPS.md)
- [Note software](docs/ARCHITECTURE_NOTES.md) · [limiti residui](docs/KNOWN_ISSUES.md) · [diario](docs/WORKLOG.md)

## Avvio e sviluppo dai sorgenti

Branch `casardi-8bit-school-explorer`, cartella autonoma `casardi-8bit-school/`. Non occorre installare le dipendenze del gioco nella root di `openday`. Node 20+ e npm.

```sh
cd casardi-8bit-school
npm ci --ignore-scripts
npm run dev -- --port 4173
```

Apri la porta esposta dal server. `npm run build` genera `dist/` per un server web statico; `npm run preview -- --port 4173` serve la build invece dei moduli di sviluppo (fermare prima il dev server). `npm run standalone` eseguito **dopo** la build ricrea il singolo HTML. Il dev server non è destinato all’hosting in produzione.

## Riprodurre i controlli

```sh
npm run check && npm run format:check && npm test
npx playwright install --with-deps chromium
npm run test:browser      # avvia da sé il server QA se non è in esecuzione
npm run build && npm run standalone
QA_REPORT_DIR=docs/hoops/arcade node tools/qa/offline.mjs # file locale, iframe opaco, fallback
node tools/qa/hoops-offline.mjs # gioca, segna offline, controlla la rete e misura il 3v3
```

Con un **dev server** già attivo sulla 4173 (non `vite preview`):

```sh
node tools/qa/hoops-arcade.mjs             # tiro di tabellone, Reverse, blocco e ON FIRE
node tools/qa/hoops-render.mjs            # atlante, particelle, pubblico e retina in WebGL diretto
node tools/qa/hoops-capture.mjs            # campo, roster, touch, direzioni e controllo palette
node tools/qa/hoops-redraw.mjs             # integrità dei 247.200 raster di prova e prese sul ferro
# Il confronto video storico degli sprite è riproducibile dal commit 24a8010.
npm run qa:visual                         # 120 PNG temporanei in .cache/matrix, SHA, pose
python3 tools/qa/matrix_sheets.py         # richiede Pillow; controlli raster e tavole per area
python3 tools/qa/audit.py                 # unisce osservazioni editoriali e fotogrammi, crea atlante/CSV
node tools/qa/perf.mjs                    # 3 risoluzioni + sala musicale + viewport verticale
node tools/qa/interface.mjs               # integrazione titolo, HUD e schema
node tools/qa/walkthrough.mjs             # video opzionale, input continui
```

`python3 tools/research/catalog.py` aggiorna gli indici culturali con le API pubbliche (senza segreti; richiede rete). I giudizi editoriali in `tools/qa/review.json` non sono dedotti dagli hash: dopo una modifica visiva, rileggere le tavole e aggiornarli prima di rigenerare l’atlante. Le catture di massa non sono versionate come 120 PNG separati.
