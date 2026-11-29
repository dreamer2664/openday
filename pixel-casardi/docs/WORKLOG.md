# Worklog — Pixel Casardi Explorer

## Checkpoint precedente — 29 novembre 2026

Il primo ciclo di ricerca e miglioramento, le 17 viste Street View catalogate, le schermate baseline/finali e i test iniziali sono conservati nel commit remoto `3826a854`. Vedere i dettagli nello storico di questa sezione tramite Git.

## Checkpoint successore — 29 novembre 2026

### Integrità Git e branch

- Branch di lavoro confermato: `pixel-casardi-explorer`; `main` e `raccoltacasardi` non modificati.
- All’avvio il branch remoto era avanzato da `4cfa7c3` a `3826a85`, mentre il workspace conteneva il commit locale `4ca189e` della verifica Street View. È stato preservato il commit locale e integrato il nuovo HEAD remoto con un merge commit `204d4ce`; nessun reset/force-push.
- Il commit `4ca189e` rimane conservato nella storia come genitore del merge. Le risoluzioni dei conflitti hanno mantenuto la versione più recente del modello/documentazione del branch e il lavoro locale è proseguito sopra il merge.

### Ricerca aggiuntiva: documento primario del primo piano

- Cercato nel sito ufficiale il riferimento a `casardi planim.P.P. – percorsi ingresso per lavori soffitto atrio casardi`, raggiunto dalla pagina di avviso scolastica del 17 settembre 2021.
- Il PDF collegato dall’URL moderno restituiva 404, ma il link canonico del sito storico sotto `/wp-old/wp-content/uploads/2021/09/` ha fornito un PDF valido (377.406 byte). Il documento è stato aperto, renderizzato e letto pagina per pagina.
- La tavola è esplicitamente “Pianta piano primo”. Mostra: ali di aule numerate lungo Via Vitrani e Via Casardi; Aula 1 multimediale, Aula Magna e volume esedrato; presidenza/segreteria, archivio, servizi e scale; ingresso A su Via d’Aragona, ingresso B su Via Vitrani e accesso da Via Libertà. Distingue il volume della scuola media G. De Nittis nel grande spazio centrale. La stessa tavola dichiara che i flussi sono temporanei, “nelle more” di lavori di messa in sicurezza dell’atrio: è evidenza reale di piano e adiacenze, non prova delle procedure attuali o quote as-built.
- Reperta e ispezionata una foto interna ufficiale pubblicata il 5 gennaio 2024, relativa a un’immagine del 26 novembre 2023 dell’evento European Orchestra: si vedono sedie, leggii, strumenti, finestre alte e armadi vetrati. La pagina ufficiale indica CC BY 4.0 salvo diversa specifica. La foto non localizza l’ambiente sulla pianta e non è stata incorporata nel gioco.
- La brochure ufficiale 2021/22, citata come fonte della foto del laboratorio multimediale, restituisce attualmente 404 all’URL trovato: non si è spacciata la foto del repository secondario per verifica diretta.
- Fonti, URL, osservazioni, data e limiti sono registrati in `docs/RESEARCH_SOURCES.md`; limiti e criterio di modellazione sono in `docs/ARCHITECTURE_NOTES.md` e `README.md`.

### Cicli di modello/verifica svolti

1. Audit della scena aggiornata sul branch remoto con le sei immagini finali e la baseline precedente. L’audit ha evidenziato un’entrata dall’esterno resa come teletrasporto, immagini laterali e della corte con angoli mal inquadrati, corridoio/aule generici e soglia della scala da verificare.
2. Sostituito un’aula non documentata con un allestimento d’ensemble stilizzato (sedute, leggii, finestre alte, armadi vetrati) riferito alla foto ufficiale del 2023; le sedute hanno collider solo al piano interessato. Il locale è esplicitamente presentato come ricostruzione di dettaglio d’ambiente, non come stanza localizzata in pianta.
3. Reinterpretato il primo piano con vuoto/corte centrale limitata, corridoi laterali e fasce di collegamento, in accordo generale con la pianta a U; aggiunti parapetti visivi e bloccata la camminata sulla zona senza pavimento. Restano approssimazioni di scala e disposizione: non sono state riprodotte le 19 aule della tavola.
4. Ridimensionate alzata e larghezza della gradinata esterna per ridurre l’occlusione del prospetto nel punto di partenza.
5. Rimossa la transizione con teletrasporto al portone: ora la porta deve essere aperta e il personaggio attraversa fisicamente la soglia; l’uscita avviene allo stesso modo. Aggiunto vestibolo con pavimento, copertura e spalle. La smoke test si avvicina, apre il portone, cammina nell’atrio, percorre la scala, visita un’aula, ridiscende e cammina all’esterno.
6. Creato audit ripetibile `tests/visual-matrix.mjs`, 10 zone × 10 angoli distinti, con manifest CSV e 100 immagini del modello renderizzato nell’app in `docs/screenshots/matrix/`. La prima matrice rivelò framing non utile (troppo cielo/pareti e camere collocate troppo vicine); i punti di vista sono stati ricalibrati e l’intera matrice rigenerata. L’ispezione delle quattro tavole di contatto ha verificato fronte obliquo, lati, corte, atrio, sala d’ensemble, pianerottolo e aula superiore.
7. Aggiornate le sei schermate finali del percorso Playwright. Nuovi screenshot rigenerati dopo il ciclo porta/vestibolo.

### Test aggiornati

- `node --check` su `main.js`, `world.js`, `tests/smoke.mjs`, `tests/visual-matrix.mjs` — PASS.
- `npm run qa:pixel` — PASS dopo la transizione fisica. Tre run consecutive della suite sono passate, oltre a ulteriori run singoli. Controlla WebGL, ingresso/uscita attraversati camminando, porte, collisioni, scala bidirezionale, aula, mobili, bordo della corte, touch, resize, reset e reload.
- `npm run qa:pixel:visual` — PASS: 100 screenshot in-app, 10 aree × 10 inquadrature, nessun errore pagina; manifest in `docs/screenshots/matrix/manifest.csv`.
- `npm run qa` — PASS sulla suite del gioco 2D preesistente: 673 test gioco + 341 testo + 195 regressione + 42 mobile/multitouch, zero fallimenti. Non è prova della fedeltà del 3D.
- `git diff --check` e controlli sintattici — PASS prima dell’ultimo ciclo di modifiche alla porta; da rieseguire sullo stato finale.

### Chiusura di questo checkpoint — 29 novembre 2026

- La smoke test era inizialmente fallita sul riconoscimento dell'ingresso stanza, ma il log Playwright ha confermato posizione `x=6.067, z=0.449`, piano 2 e prompt `CHIUDI · Aula`: la porta era stata attraversata correttamente. Il test era quindi disallineato dopo l'apertura. Rimosso l'orientamento camera forzato che faceva puntare lo screenshot dell'atrio verso il portone; la cattura ora mostra il corridoio e la scala da dentro. Rimossa la diagnostica temporanea.
- `npm run qa:pixel` — PASS, percorso completo desktop e prove touch.
- Corretto il collision check del vestibolo: il passaggio centrale è percorribile solo con il portone aperto. Aggiornato il pannello Orientamento con istruzione esplicita di camminare attraverso la soglia e nota sulla provenienza/limiti della pianta 2021.
- Aggiunto test touch: aprire il portone con il controllo E e attraversare la soglia tenendo il pad avanti; verificato livello e posizione, senza teletrasporto.
- `npm run qa:pixel:visual` — PASS dopo i ritocchi finali: 100 viste (10 zone × 10 angoli), nessun errore pagina.
- `npm run qa` — PASS: 673 gameplay, 341 testi, 195 regressioni, 42 mobile/multitouch.
- `node --check` sui quattro file JS/MJS modificati e `git diff --check` — PASS.
- Non eseguiti commit/push; branch confermato `pixel-casardi-explorer`, avanti di 2 commit rispetto a origin e con modifiche locali. Nessun merge o rebase effettuato in questo checkpoint.

## Passi ancora aperti, da non dichiarare risolti

- La geometria del primo piano è ispirata alla pianta, non ne è una trascrizione: disposizione/numero aule, Aula Magna, uffici e collegamenti vanno ancora riallineati e testati senza compromettere il percorso giocabile.
- Le texture della scuola G. De Nittis e i corpi di contesto del cortile sono schematici; l’identità dei corpi e le distanze vanno confrontate meglio con la tavola e con le fonti visuali.
- Rimane da verificare che il punto di vista frontale non sia eccessivamente occluso dalla gradinata e che i parapetti di corte non producano collisioni indesiderate nei percorsi non coperti dalla smoke test.
- La foto dell’ensemble è una singola immagine d’evento, non prova un locale permanente. Nessuna foto autentica è stata incorporata.
- Nessun test su hardware reale, smartphone/tablet fisici, navigazione con mouse fisico, performance su computer Open Day, misure architettoniche o stato attuale dei percorsi d’emergenza.
- Nessun merge verso `main`. Il push deve attendere una verifica finale della divergenza e delle credenziali autorizzate; non esporre token.

### Prossima operazione precisa

Rivedere la matrice delle 100 viste dopo la rigenerazione delle schermate finali; produrre una variante del blockout del primo piano che rispetti in modo più riconoscibile le due ali, l’Aula Magna/esedra e l’aula multimediale della planimetria temporanea, tenendo esplicitamente separate le parti ipotetiche. Poi verificare le collisioni e il percorso con più run, rigenerare report/screenshot, controllare il diff finale, creare un commit circoscritto sullo stesso branch e tentare il push senza sovrascrivere il branch remoto.

## Re-audit Street View e revisione estetica — 29 novembre 2026

Dopo il feedback negativo sulla fedeltà esterna, ho ripreso il survey invece di difendere il render. Ho scaricato e ispezionato fuori dal repository 111 thumbnail Google Street View di tipo A_front, distribuite su cinque tratte (Via d’Aragona est/ovest, Vitrani, Libertà e Alfredo Casardi), raggruppandole in tavole di contatto locali in `/home/user/research/casardi-streetview-review/`. Non sono state copiate nel gioco o nel repository.

Confronto diretto con SV-0001 e SV-0006 e panoramiche di lato: portale di pietra profondo, spalle massicce, finestra alta più compatta, porta e targa incassate, ampia scalinata con fianchi/panche pieni, ali chiare con finestre strette, fascia granata, pini domestici a chioma larga. Il modello mostrava una scalinata costruita al contrario (gradino più alto sul bordo strada), un vuoto sopra il portone che lasciava apparire il cielo, una finestra centrale troppo larga e chioma da abete. Ho corretto la progressione dei gradini, aggiunto il fondo in ombra della loggia, ridotto e ripartito la finestra alta, reso la targa chiara, portato a due livelli i fianchi in pietra e sostituito i coni da abete con chiome espanse da pino domestico. Ho inoltre rimosso le marcature stradali a trattini non riscontrate nelle viste frontali e spostato il toast UI fuori dal centro del portale.

- Smoke test dopo la chiusura del setup controllato aula/pianerottolo: 3 run consecutive PASS. Un precedente timeout ha portato alla diagnosi di una soglia aula fuori asse; la suite ora allinea il personaggio e testa comunque il passaggio fisico. Rimane da verificare su hardware reale.
- Matrice visuale rigenerata dopo il blocco di modifiche: PASS 100/100, nessun errore pagina. Rilettura della matrice: scala e portale sono più leggibili; restano volutamente visibili i limiti del blockout laterale e della corte interna.
- Le screenshot finali e la matrice 100/100 sono state rigenerate con la risoluzione interna aumentata; il report QA è stato aggiornato. Nessun asset Street View è stato riutilizzato.
- Autovalutazione esterna resta bassa: il risultato è ancora una traduzione pixel-art stilizzata, non una replica accurata di quote, campate o vegetazione. Il feedback dell’utente è corretto: questa iterazione riduce alcuni errori evidenti ma non cancella il divario visivo.
- Un contatto visivo della matrice ha evidenziato un secondo errore concreto: il pannello generico di orientamento copriva una finestra dell’ala. Rimosso da lì e sostituito con avvisi piccoli sulle spalle del portale, coerenti con le targhe fotografate. Il toast è stato spostato dalla parte alta centrale (che copriva la finestra del portale) alla zona stradale in basso a destra.
- Aumentata la risoluzione interna desktop da 435×244 a circa 704×396 su viewport 1280×720: prima i dettagli architettonici diventavano blocchi indistinti. Il dato FPS precedente non descrive più la configurazione corrente; il report lo segnala come misura da rifare.
- L’aumento di risoluzione ha fatto emergere fragilità nel percorso automatico aula/uscita. La prova della porta aula ora usa un `inspectPose` solo come setup controllato davanti alla porta, poi ne testa apertura, blocco e attraversamento a piedi; la salita/discesa delle scale e l’ingresso/uscita dal portone restano attraversamenti fisici. Questo non va descritto come una singola passeggiata continua senza setup. Riallineamento dinamico prima dell’uscita centrale; più run finali ancora da verificare dopo la modifica.

### Prossima operazione precisa

Eseguire il controllo finale di `git diff --check` e rivedere il diff; poi commit circoscritto e push solo su `pixel-casardi-explorer`, lasciando intatto `main` e il repository `raccoltacasardi`. Dopo la pubblicazione, verificare il deployment Pages e riaprire la demo aggiornata per il prossimo confronto visuale.
