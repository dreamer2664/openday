# R3 · Una corte da attraversare

**Apri [il gioco offline](../../CASARDI-8-BIT-SCHOOL.html) e scegli «Comincia nella corte».** In alternativa, dalla partenza in piazza si entra nel portone, si costeggia a destra la scala della mostra e si apre la porta «Corte delle Muse». La passeggiata dalla piazza alla corte e ritorno è continua. La partenza alternativa si può scegliere **solo prima della visita**: ritornare al titolo e riprendere non sposta il personaggio.

## La correzione architettonica

La R2 aveva il solo corpo del prospetto e un giardino dietro. Ora i volumi delimitano un centro ampio: una loggia di lettura su due ordini, un atelier sonoro più basso e un teatro aperto, collegati da passaggi coperti. Dall’alto si può uscire sul belvedere e guardare in basso verso il mosaico; al piano della corte si attraversa lo stesso spazio, si entra nei padiglioni e si sale sul palco. Non abbiamo ingrandito porte e personaggio insieme all’edificio.

| Confronto in pianta | R2 | R3 |
|---|---:|---:|
| Larghezza nominale dei corpi del gioco | 28,24 u | 56,5 u |
| Profondità nominale dei corpi del gioco | 16 u | 56 u |
| Rettangolo centrale di progetto | Non presente | 34 × 28 u (952 u²) |

Larghezza e profondità sono l’**inviluppo dei corpi principali**, misurato sugli assi del gioco senza elementi sporgenti, pensiline e arredo. Non è superficie coperta o superficie utile; le dimensioni della corte includono pavimentazione e arredo. Non si tratta di metri reali. Il calcolo vive in `src/world/corte-data.js` ed è verificato da un test.

[Confronto R2 / R3 a pari camera](confronto-r2-r3.jpg) · [vista dal fondo](r3-dal-fondo.png) · [passeggiata registrata nella corte](passeggiata.webm).

## Lettura della fonte fornita

Tre fotografie, **un unico elaborato**. Nel messaggio è chiamato «secondo piano»; sulla tavola si leggono «Pianta Piano Primo» e «Atrio interno». È la presenza di questo grande spazio a correggere l’interpretazione della R2. La denominazione sulla tavola non è una misura o una conferma dello stato attuale. Nessuna consultazione satellitare in questa revisione, nessuna misura ricavata dalle fotografie. Rappresentarlo a cielo aperto è una scelta espositiva.

L’architettura della corte, i tre padiglioni, il mosaico e le loro funzioni sono invenzioni per l’Open Day. Non sono stati ricopiati né pubblicati numeri e posizioni delle aule, percorsi di esodo, presidi o cartografie operative. Le foto di lavoro non sono incluse nel repository, nell’HTML o nel materiale dimostrativo. Tutte le immagini di questo dossier sono render del gioco.

## Cosa fare nella corte

- **Loggia delle parole:** leggi tre brevi frammenti scritti per il gioco.
- **Atelier del suono:** componi una frase Do–Mi–Sol sul carillon. Le note hanno un riscontro testuale anche se l’audio è spento.
- **Teatro delle Muse:** sali le quattro pedate, aziona il leggio e apri o chiudi il sipario sul fondale. Non è un quarto timbro.
- **Belvedere:** dalla scala già presente si raggiunge la terrazza senza cambiare scena; parapetti e quota fisica impediscono di cadere dal bordo.

## Controlli visivi

`studio` e `finale`: 40 pose per fase, 640×384 px reali, Chromium 156 su Xvfb, nessun errore JS/console. Non sono 80 fotografie indipendenti. In seguito alla prima ispezione: stampa del libro sulla porzione piena della parete, scaffali spostati, carillon modellato con barre e risonatori, targa bifronte sopra la porta (prima il testo appariva specchiato dall’altro lato); riprese T01, T08 e S03 ricomposte. Nessuna coppia finale con distanza dHash <5/64. Le verifiche estetiche sono separate dalle prove di movimento.

[Tavola finale 1](finale-1.jpg) · [Tavola finale 2](finale-2.jpg) · [Indice delle 40 verifiche, camera ed esito](viste-verificate.csv) · [log finale](finale.json) · [prima passata 1](studio-1.jpg) / [2](studio-2.jpg).

### Prestazioni e limiti

[Misure](performance.json), Chromium 141 headless/SwiftShader, una prova per profilo, 15 frame di riscaldamento e 75 frame con movimento e rotazione. Nella corte: **30,4 FPS medi** in viewport 1366×768 con buffer 570×223; **47,9** in 390×844 con buffer 278×422. Non sono test su GPU o dispositivi mobili fisici. Mediana sulle 40 pose finali: 34.791 triangoli, 57 draw call. I padiglioni vengono accorpati per materiale e settore, le ombre della scena sono statiche.

### Collaudo della distribuzione

**14/14 test Node e 27/27 browser**, inclusi il giro completo a piedi dalla piazza attraverso loggia, atelier e palco con ritorno, apertura e chiusura del sipario, andata e ritorno sul belvedere e prova touch con ripresa dalla stessa posizione. Suite in 9 viewport, touch emulato in verticale e orizzontale. [Esiti nominativi e checksum](collaudo.json). Chromium headless non sostituisce una prova sui dispositivi reali dell’istituto.

HTML autonomo **946.740 byte**. Provati l’ingresso dalla piazza da file e in iframe a origine opaca, il fallback senza WebGL2 e la **partenza touch nella corte con camminata fino al teatro**, da file senza rete e senza hook QA. Zero richieste HTTP(S) e zero eccezioni nelle prove offline. [Offline generale](offline.json) · [percorso mobile offline](offline-corte.json). Il [video](passeggiata.webm) dura 24 secondi ed è una registrazione della visita in tempo reale, senza montaggio, con apertura/chiusura del sipario.

Per riprodurre: `npm run check && npm run format:check && npm test && npm run test:browser`, poi `npm run build && npm run standalone`, `QA_REPORT_DIR=docs/corte node tools/qa/offline.mjs` e `node tools/qa/corte-offline.mjs`. Con server dev sulla 4173: `node tools/qa/corte-wide.mjs r3`, `CHROMIUM_PATH=/usr/bin/chromium xvfb-run -a node tools/qa/corte-capture.mjs finale`, `python3 tools/qa/corte-sheets.py finale` (Pillow), `node tools/qa/corte-video.mjs`. Le catture R2 sono state eseguite prima delle modifiche: non rigenerarle con il codice R3.
