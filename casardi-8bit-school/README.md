# CASARDI — 8-BIT SCHOOL

**Edizione Open Day · revisione 1.1.** [Apri nel browser](https://raw.githack.com/dreamer2664/openday/casardi-8bit-school-explorer/casardi-8bit-school/CASARDI-8-BIT-SCHOOL.html) · [HTML autonomo](CASARDI-8-BIT-SCHOOL.html) · [cartella web pronta in ZIP](CASARDI-WEB.zip) · [collaudo della revisione](docs/revisione/COLLAUDO.md).

### Scegli come giocare

- **Su PC, telefono o LIM, anche senza Internet:** scarica `CASARDI-8-BIT-SCHOOL.html` e aprilo in un browser. Da GitHub scegli il download del file, non la pagina del sorgente. È lo stesso gioco su desktop e touch. Nessun account, installazione, CDN o servizio di telemetria.
- **Sul sito della scuola:** estrai [CASARDI-WEB.zip](CASARDI-WEB.zip) in una directory dell’hosting statico, oppure pubblica il contenuto di [`web/`](web/index.html). Non aprire questa variante a moduli con `file://`: per quello c’è il singolo HTML. Il documento web scopre subito la cartolina; 3D, sport e QR arrivano solo quando richiesti.
- **Senza WebGL2 o senza movimento:** scegli **Preferisco le illustrazioni**. Le tre tavole, le tre domande, diario e attestato restano disponibili. Se il browser non supporta il 3D, «Guarda il prospetto» apre questa edizione automaticamente. Hoops dispone di un vero campo Canvas 2D, non di una schermata sostitutiva.

### Cosa si porta a casa

Apri il portone del Liceo Casardi di Barletta e raggiungi i leggii di Classico, Scienze umane e Musicale. Al terzo timbro puoi salvare **l’attestato PNG 1500×1000**: tre timbri datati, nome facoltativo, codice visita e, se vuoi, le tue note. Lo ritrovi nel Taccuino. Con **P** o **Foto** salvi invece la veduta corrente. Il biglietto **Porta con te** genera un QR decodificabile offline: contiene l’indirizzo della visita, **non** nome, note o una copia dei progressi. Il telefono che lo apre deve poter raggiungere quell’indirizzo. [Biglietto QR già pronto da stampare](docs/revisione/biglietto-visita.png).

La guida di **4 minuti** parte solo su richiesta dalla home (**D**, poi *Avvia la guida*); con movimento ridotto usa cinque inquadrature fisse. La sfida a piedi chiede tre timbri in meno di tre minuti: conserva il diario e registra i cinque migliori tempi del dispositivo. La doppia porta a destra della scala immette in una **palestra 3D**; avvicinati al canestro per giocare. Nel giardino c’è anche un atelier segreto per chi conosce il codice dei vecchi giochi.

**La mostra è scenografica, non la pianta reale della scuola.** L’esterno conserva il modello R2. [Fonti architettoniche](EXTERIOR_EVIDENCE.md) · [diritti delle immagini](docs/IMAGE_RIGHTS_AND_ATTRIBUTION.md) · [provenienza dei ritratti](docs/hoops/PROVENIENZA.md). Per il chiosco: **Ricomincia la visita → conferma** cancella nome, note, timbri e posizione di quel visitatore, non altri dati del browser. In assenza di storage la sessione funziona in memoria; il browser può isolare i salvataggi dei file locali.

## Comandi

| Azione | Desktop | Touch |
|---|---|---|
| Camminare | WASD o frecce, Shift accelera | joystick sinistro |
| Guardarsi attorno | trascina il mouse; J/L ruotano, I/K alzano e abbassano la vista | trascina un dito nella scena |
| Porta / leggio / scala | click sull’oggetto vicino o E al mirino | tocco sull’oggetto o tasto A |
| Schema della mostra | G o bottone mappa | bottone mappa |
| Taccuino / pausa | T / Esc | pulsanti nell’HUD |
| Effetti sonori | pulsante Audio o M durante la visita | pulsante Audio |

Avvicinati al portone fino al suggerimento «Apri», aspetta che il battente si scosti e attraversa il varco. Negli espositori colorati trovi le domande: i timbri si ottengono ai leggii oppure rispondendo alle stesse domande nella modalità illustrata; le anteprime del titolo danno solo indizi. Puoi tornare alla sala giochi e riprendere. Per il visitatore successivo: Taccuino → Prepara una nuova visita → conferma. L’audio è facoltativo e spento all’avvio.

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

All'uscita dalla palestra termina **la partita**, non la visita. Il pulsante d’uscita indica la destinazione: **Atrio** se una visita è in corso, **Sala giochi** per un accesso rapido da zero, **Mostra illustrata** se provieni dalle tavole. Audio facoltativo; con movimento ridotto sono disattivati scossa, flash e zoom da schiacciata.

## Dove intervenire nei sorgenti

| Area | File e responsabilità |
|---|---|
| Titolo, percorso e interfaccia | `index.html` (cartolina, schede e icone iniziali già nel markup); `src/main.js` (stati, URL, HUD e azioni). `src/ui/access.js` (focus e comandi condivisi), `guide.js`, `notebook.js`, `sound.js`, `filters.js`. |
| Progresso e ricordi | `src/visit/state.js`: validazione, migrazione dei timbri precedenti, salvataggio difensivo, top 5. `tour.js`: 240 s e tappe. `prints.js`: composizione locale dei PNG. `ticket.js`: QR, solo URL HTTP(S). |
| Passeggiata | `src/game/input.js`, `physics.js`; `src/world/layout.js`, `world.js`, `annex.js` (palestra e atelier), `fast.js` (batch texturizzati sulle GPU software); involucro e collezioni nei moduli `src/world/`. |
| Basket | `src/hoops/match.js`, `rules.js`, `finishes.js`, `teamplay.js`: una simulazione; `court.js` e `broadcast.js` per la resa WebGL, `paper-court.js` per quella senza GL. `ui.js`/`tracker.js` collegano ingressi, comandi, punteggio e interfaccia. |
| Pubblicazione | `vite.config.js`, `tools/standalone.mjs`, `tools/release.mjs`; [peso e SHA-256 dei due pacchetti](docs/revisione/distribuzione.json). Gli HTML distribuiti sono generati: modificare i sorgenti, non il bundle. |

### Link, cache e compressione

Le due edizioni hanno policy distinte. Nel file autonomo la CSP non permette connessioni HTTP(S) durante il gioco: sono disponibili solo dati incorporati e Blob locali. Il sito abilita anche risorse della stessa origine per caricare i moduli. Canonical, crediti esterni e metadati social non sono dipendenze di runtime.

La variante web funziona anche in una sottocartella: non servono riscritture server per `#/visita/atrio` o `#/hoops/1v1`. `#/hoops` apre il roster; un suffisso di modalità apre il campo, con una **nuova partita**. `#/illustrata` apre le tavole. Nel solo `srcdoc` con origine opaca la navigazione è in memoria per non sostituire la pagina incorporata.

Per impostare il dominio istituzionale copia `.env.example` in `.env.local`, imposta `VITE_CANONICAL` all’URL effettivo dell’app e `VITE_SOCIAL_IMAGE` all’URL assoluto della `cartolina-og.png` 1200×630, poi ricostruisci. Di default il canonical è il mirror pubblico del singolo HTML sul branch del progetto. In un browser web il QR parte dall’URL visitato; da file o localhost usa il canonical. L’operatore può correggere la destinazione nello sportello QR senza ricompilare.

Abilita gzip o Brotli su HTML, JS e CSS nel server (nginx: `gzip on; gzip_types text/css application/javascript text/javascript;`). Servi i file con il MIME corretto, il codice JS come JavaScript. `index.html` e lo standalone: `Cache-Control: no-cache`; gli `assets/` con hash possono essere `public, max-age=31536000, immutable`. Non impostare `Content-Encoding` sui file non compressi e non servire lo ZIP come se fosse una pagina. In locale il file non ha bisogno di «decompressione» da parte dell’utente.

## Materiali per la valutazione

- [Revisione corrente: criteri, esiti, limiti e istruzioni di riproduzione](docs/revisione/COLLAUDO.md).
- **Golden master precedente `ef5ccfe`:** [Hoops Arcade](docs/hoops/arcade/COLLAUDO.md); [edizione precedente degli sprite](docs/hoops/COLLAUDO.md) e [prima/dopo in movimento](docs/hoops/sprite-in-movimento.webm). Le misure storiche non sono le misure di questo rilascio.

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

`npm run release` (Node 20+, npm, Python 3 con libreria standard) crea lo standalone, la cartella `web/`, lo ZIP scaricabile e il manifesto. `dist/` è **solo un intermedio** con una policy pensata per il successivo inlining: non pubblicarlo. Per verificare il sito servire `web/`, ad esempio `python3 -m http.server 4180 --directory web`.

## Riprodurre i controlli

```sh
npm run check && npm run format:check && npm test
npx playwright install --with-deps chromium
npm run test:browser      # avvia da sé il server QA se non è in esecuzione
npm run release
npm run qa:audit     # standalone: file, no-GL, PNG, QR, axe, tastiera e touch
QA_REPORT_DIR=docs/revisione node tools/qa/offline.mjs
QA_REPORT_DIR=docs/revisione node tools/qa/hoops-offline.mjs
node tools/qa/web-edition.mjs  # web su :4180; richiede Python 3 + Pillow per le palette
npm run qa:tempo && node tools/qa/tempo-hoops.mjs  # 60 s ciascuno, senza altri browser di test
TOUCH_VIEWPORT=1 npm run qa:tempo   # passeggiata con viewport 390×844 e DPR 2 emulati
```

Gli strumenti seguenti documentano le **edizioni storiche** di basket e architettura. Per riprodurne gli esiti, usare un checkout separato del commit indicato nel relativo collaudo, con un **dev server** sulla 4173 (non `vite preview`); non sovrascrivere i golden master dal progetto corrente:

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
