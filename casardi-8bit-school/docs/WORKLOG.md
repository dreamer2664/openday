# Diario di lavoro · 29-11-2026

Orari UTC della sandbox; nessuna simulazione dell’obiettivo 4–5 ore.

- 15:08 — Lettura dell’incarico, isolamento della credenziale fuori da Git e dai file serviti. Workspace senza repository preesistenti.
- 15:09 — Audit Git, clone sparse senza scaricare gli asset degli altri giochi; fetch e creazione del branch `casardi-8bit-school-explorer` da `origin/main` (`ff266c52388f07866e8d7f5976b962d81bce760e`). All’audit iniziale il vecchio branch remoto puntava a `ecb37a35e055b4c41973ac131b590dc042d2193b`. Nessuna PR o modifica a main.
- Ricerca — Inventari in sola lettura, fotografia storica CC0 ispezionata, distinzione tra identità documentata e allestimento inventato. Indice fonti e query riproducibili. Installazione dipendenze e prova positiva di WebGL2 con il browser headless.
- Primo sviluppo — `bbd0e4e` è il commit delle fonti. Costruiti involucro e quattro sale espositive da un registro autonomo, scala continua e collisioni, battenti a cerniera, schede e tre timbri. Primo avvio HTML su 4173, otto inquadrature fisse più schermate titolo desktop/mobile (`docs/qa/baseline/`). Ispezione: troppo dominante ocra, soffitto a mattonelle, portone privo di profondità cromatica; nel giardino un albero copre l’edificio. Sono problemi osservati, non misure della sede reale.
- Ciclo 1 — Ombre solari statiche, luce ambiente meno calda, separazione tra soffitto e pavimento, cielo e inquadratura del giardino liberata dal tronco. Ricatturate le stesse otto viste (`qa/pass1.jpg`).
- Ciclo 2 — Nelle viste 1 la lavagna interferiva con il vetro e il pianoforte sembrava un tavolo. Spostati i pannelli sulle pareti piene, aggiunti veri coperchio sagomato, spartito, pedali, vasi torniti e supporti dei corrimani. `qa/pass2.jpg`. Il tour browser continuo è arrivato al primo tentativo troppo vicino all’estremità del battente aperto: il collider lo ha fermato correttamente; il percorso di prova oltrepassa ora l’anta prima di girare.
- Ciclo 3 — Test CDP touch: a 360×800 il gesto sul joystick arrivava al portone ma il click sintetico su A poteva mancare. Eventi registrati: pointerdown e pointerup senza click. Attivazione su pointerup touch con protezione dal doppio click; bersagli più grandi, suggerimento del leggio nelle sale e ritorno sicuro dell’anta se incontra il giocatore. Ricattura di regressione `qa/pass3.jpg`; i cambiamenti di input si verificano nei test, non guardando la sola camera.
- 15:31–15:34 UTC — Matrice WebGL di 120 viste distinte; sostituite viste coperte da chiome, riallargata una vista del soffitto e aggiunto contrasto ai bordi dei gradini in discesa. Stessa soglia di controllo (entropia e deviazione standard) prima e dopo; 120 hash unici e nessuna coppia con distanza dHash < 6. Tutte le otto tavole rilette. 16/16 test browser. Prime misure SwiftShader (`qa/performance-before.json`).
- 16:21 UTC — Ripresa dopo il messaggio «Continua». Riletti diario, stato Git e misure. L’intervallo dalle 15:34 alle 16:21 non è contato come lavoro. Si procede con profili di resa, HTML autonomo e collaudo per la consegna.
- Ripresa tecnica — `09940cb`: guida topologica, preset automatico/manuale, geometria statica e disegno su variazione, nuova visita con conferma, tool per l’HTML autonomo. Misure reali riportate nel rapporto; le viste 3D restano confrontabili dopo l’ottimizzazione. Registrato il percorso continuo al timbro Musicale (27,92 s).
- Collaudo finale — Reinstallazione dal lock usando la cache npm, controllo dei 30 moduli, 7/7 test Node, 21/21 Playwright su server riavviato, tre prove della distribuzione offline. Atlante e link interni verificati. Standalone 830.377 byte, checksum nel rapporto; preview di produzione avviata sulla porta 4173. Nessuna prova dichiarata su hardware fisico.

## Pubblicazione verificata
- 16:37 UTC — Push riuscito, senza force, **solo** su `refs/heads/casardi-8bit-school-explorer`. Commit di consegna `1d4cc1f15044fc31d894dafc65b8638c2a776418`; tavole e prove in `8f2e92f`. Il file HTML riletto dal commit pubblico corrisponde byte per byte a quello collaudato. Nessuna PR aperta o fusa.
- `main` prima/dopo il push: `ff266c52388f07866e8d7f5976b962d81bce760e`. Il vecchio branch **era già cambiato sul remoto** rispetto all’audit iniziale: prima e dopo il nostro push puntava a `35fbf616712e7174e9526512c1538eb6ee34c885`. Nessuno dei nostri comandi di scrittura ha avuto quel branch come destinazione. Nessuna modifica fuori da `casardi-8bit-school/` nel diff con la base.
- Durata operativa approssimativa delle due finestre di sessione: **42 minuti**, esclusa la pausa fra 15:34 e 16:21, non 4–5 ore. Limiti di fonte e hardware in `KNOWN_ISSUES.md`. Questo ultimo aggiornamento del diario riguarda solo la verifica di pubblicazione.

## Revisione esterni R2 · 29 novembre 2026
- 17:06 UTC: fetch e verifica di `b0d68f1`, scheda istituzionale e immagini effettivamente aperte. Chromium di sistema + Xvfb installati; nessuna cattura cartografica o attribuzione di un corpo De Nittis.
- `2eaafab`: conservati audit, fonti, matrice e 40 viste baseline con giro nel gioco. `a5833b5`: volumi e articolazione architettonica del portale, campate e podio.
- Verificate le tavole dei tre cicli; finalizzati giunti, materiali, chiome, nuova tavola del titolo e confronto offline. Collaudo finale 10/10 Node e 24/24 Playwright, 64 sonde mesh, 9 viewport, due avvii della release offline e fallback. Nessun orario o misura del campus trasferito nella scena.

## Hoops · sul ripristino R2
- Verificato il punto di partenza `43d026b`, con albero di `50c8e9d`. Nessun elemento del successivo ampliamento rifiutato è stato reintrodotto. Esaminati brief e dieci riferimenti privati; non sono asset pubblicati.
- `6889ac9`: rimosso il pick fisso nel vano senza alterare la solidità delle ante. Due battenti per l'accesso sportivo, tessere dalla foto CC0 e cinque ritratti illustrati. Tour dei tre timbri rieseguito usando l'anta vera per richiudere il portone.
- `4c4f543`: banca temporale articolata, IK, disegno intero e regole/IA; prove di fisica isolate. Il test del tiro lungo ha mostrato una carambola sulla linea laterale: verificata la rimessa invece di esigere un rimbalzo impossibile.
- `a6073e8`: dal portone al roster e al campo; controlli desktop e touch, cinque modi, punteggio, highlight, ritorno in atrio; ritocchi fotografici/illustrati dell'esterno. Riletti fotogrammi reali, corretti ritaglio del campo, tabellone visto di taglio, pallone nascosto dalla profondità del billboard, insegna poco leggibile e vuoto nel layout verticale.
- `c40b0aa`: un unico atlante live per gli atleti, ombre/ring in batch, palette RGB 2C03 e alternativa divise. Collaudo finale: 25 Node, 32 Playwright, sei casi di distribuzione con rete disabilitata. [Risultati, limiti e riproducibilità](hoops/COLLAUDO.md). Le pose non sono disegni a mano; gli FPS sono misurati, non promessi.

## Hoops · revisione degli atleti in campo
- Da `17d3cfc`, senza interventi su esterni, atrio, ritratti o modalità. Dieci basi illustrate dalle cinque immagini del roster; costruito il guardaroba indicizzato con sagome individuali, profili diversi da fronte e nuca e numeri sempre nel verso di lettura. Braccia, mani, cosce, polpacci e scarpe sono pezzi articolati, non corpi statici.
- Confronto a dimensione effettiva fra i due giochi. Dopo la prima prova: ridotto lo stacco cromatico eccessivo dell’arto lontano, corretti profilo e soletta, contrasto del numero, sovrapposizione al ferro, presa a due mani e appoggio sul parquet. La scansione ha mostrato dita o suole al bordo in alcune pose: corretti scala/ancora e apertura del gesto e ricontrollati tutti i campioni × 8 direzioni × 6 design, non solo le immagini selezionate.
- 28 prove Node, 32 browser, HTML reimpacchettato identico, tre casi offline per la scuola e tre per la palestra; misurato il 3v3 in esecuzione. [Confronto animato](hoops/sprite-in-movimento.webm), [collaudo aggiornato](hoops/COLLAUDO.md), [dati dello sprite](hoops/sprite-qa.json).


## Hoops Arcade · aggiornamento dal ridisegno `24a8010`

Corretti focus, trascinamento e touch sul parquet. Tiro calibrato sulla distanza e sulla contestazione, rimbalzo morbido, vetro risolto prima del lancio; due passi di raccolta, scontro al ferro, cinque stili. Blocco con contatto, taglio, lob preso in aria, body-up, scivolata opposta e serie positiva. Palla dalla mano attiva, profondità camera, giunti e segni identitari; HUD proiettato, 36 particelle, rete a vertici, tifo e suoni procedurali. Nessuna nuova immagine di persone, dipendenza o modifica della scuola.

Sul banco SwiftShader la sola aggiunta degli effetti non bastava: separati scenario fisso e atlante vivo, poi eliminati i trasferimenti ripetuti GPU→CPU delle piccole insegne nel percorso ortografico. Misura di produzione con frame effettivi, dettagli delle risoluzioni, prove e limiti nel [collaudo Arcade](hoops/arcade/COLLAUDO.md). 40 test di unità, 34 browser, 6 prove offline; impacchettamenti identici.


## Open Day · revisione 1.1 da `ef5ccfe`

- Recuperato il golden master e confrontato con la copia servita pubblicamente. L’audit riguardava un singolo HTML precedente: timbri e fonti modulari esistevano già. Interventi sui sorgenti, non sulla riga minificata, senza ritoccare il prospetto R2 né la simulazione sportiva già approvata.
- `25e0976`: visione illustrata e vero basket Canvas quando manca WebGL2; cronologia, ripresa, diario, attestato e cartolina PNG, QR offline, guida di quattro minuti, palestra esplorabile e atelier, sfida e filtri. Trappola di focus e ripristino, audio veritiero, controlli tattili e tipografia. Corrette la navigazione in iframe a origine opaca e l’eccedenza di 49 px del vecchio header sul viewport da 360 px.
- Scuola: le geometrie statiche conservano le triangolazioni ma non ricalcolano la matrice di ogni oggetto a ogni passo. Parquet: diagnosticato il costo del compositore indipendentemente dal tempo JS. `854c65a` usa un riquadro a scala intera senza ombra o gradiente a pieno schermo solo sulle GPU software e sui desktop larghi. Le modalità e le regole non cambiano.
- Due build concordanti, distribuzione singola e cartella pronta, ZIP con 26 file verificati. [Collaudo corrente, misure sul minuto, esiti, esempi e limiti](revisione/COLLAUDO.md). Nessuna prova fisica di Safari su iPhone o della finestra nativa di condivisione è spacciata per eseguita.
