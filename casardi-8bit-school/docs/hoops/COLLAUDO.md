# CASARDI 8-BIT HOOPS · collaudo storico della revisione sprite

Per la versione giocabile corrente vedere [Hoops Arcade: collaudo, prove e prestazioni](arcade/COLLAUDO.md). I dati sottostanti documentano il commit `24a8010`, non l’upgrade successivo.

**Consegna:** [`CASARDI-8-BIT-SCHOOL.html`](../../CASARDI-8-BIT-SCHOOL.html), 1.063.228 byte. Three.js r174, immagini, tipi di carattere, JS, CSS, suoni sintetizzati e avvisi di licenza inclusi. SHA-256: `078ca3fe745a4f161fdcfc5f9fd4696e6130582b8bd39724c696c52f8e261796`. Il secondo impacchettamento della stessa build è byte-identico. [Manifest storico](release-sprite.json).

## Revisione degli sprite in partita

[Confronto in movimento, 5,3 s](sprite-in-movimento.webm) · [due istanti a scala 1:1](sprite-prima-dopo.png) · [tavola delle azioni](azioni-in-campo.png). Nel filmato il gioco precedente (`17d3cfc`) e quello attuale ricevono gli stessi comandi: cambio di mano, tiro verde e Windmill. I ritagli seguono P1 **senza ingrandire** i pixel della viewport 1280×720. Clock QA a quattro tick per fotogramma, esportazione a 30 fps: il film **non** è un benchmark.

Sostituito il pittore di ovali e trapezi con **106 elementi pixel indicizzati**: teste, canotte, numeri, mani distese/chiuse/in rilascio, gambe e scarpe. Le facce hanno disegni distinti per fronte, tre quarti e profilo; nuca e orecchio cambiano quando il giocatore si volta. I numeri sono posati dopo la deformazione della stoffa: non si leggono al contrario nelle viste verso sinistra. Gli elementi di un arto si muovono sui perni d’anca, ginocchio, caviglia, spalla, gomito e polso; i piani si sovrappongono secondo la profondità. Non sono figurine intere ruotate. Le cinque identità e il robot usano lo **stesso atlante di campo**. Ritratti del roster, regole, comandi e percorso scolastico non sono stati sostituiti.

La nuova proiezione distingue piede d’appoggio e piede arretrato anche di profilo; nel tiro i polsi prendono due punti diversi sul pallone. Durante la schiacciata la palla trattenuta segue la mano prima di convergere sul ferro; il corpo resta discosto dalla retina. Nessuna modifica alla balistica del pallone libero. In verticale è stato ristretto il campo visibile, senza cambiare la sua geometria o i bersagli touch.

**Verifica della griglia:** sei design × otto viste principali × 4.526 pose senza bersaglio dinamico = **217.248 disegni controllati**, nessun pixel occupato sui quattro bordi della cella 72×96. Non sono 217.248 immagini memorizzate. Per ogni design la posa di prova produce otto viste distinte in ciascuna delle due palette. Test separato con un giocatore B reale del simulatore: nei tre stili i polsi coinvolti sono a **1,50–2,93 pixel** dall’aggancio all’istante della schiacciata; 2 punti registrati in tutti e tre i casi. [Dati e condizioni](sprite-qa.json).

## Cosa abbiamo verificato

| Prova eseguita | Esito |
|---|---|
| `npm run check` e `npm run format:check` | 53 moduli sintatticamente validi, dipendenze visive presenti, formattazione verificata. |
| `npm test` | **28/28**: 12 prove scuola e 16 Hoops. Apertura libera e ante fisiche, antischiacciamento, IK, banca temporale, roster/permutazioni, fisica di tiro e rimbalzo, rubata/stoppata, lob, IA di squadra, punteggio, sirena e tre voli del contest. Le prove di regola isolate inizializzano situazioni note e un seme esplicito. |
| `npm run test:browser` | **32/32** in Chromium: 24 prove di visita/esterni e 8 d'integrazione Hoops. Percorso continuo per tutti i timbri e l'archivio; altro percorso da START attraverso il portone fino alla porta della palestra e ritorno con 3 timbri precaricati. Nessun salto di posizione in quei due percorsi. |
| Tasti e puntatore | Roster/nomi salvati, tutti i modi, partenza con P1 scelto, movimento, doppio cross, combo, step-back, tiro verde dalla tastiera ed early dal mouse, passaggio, lob, pausa e cambio difensivo in simulazione. Contest concluso con tre stili e rivincita. |
| Touch | Eventi touch Chromium/CDP verticali 390×844 e orizzontali 844×390: sprint, stick, crossover, tiro tenuto/rilasciato e uscita. Si aggiungono ai 4 casi touch della visita; non equivalgono a un collaudo su telefoni fisici. |
| Standalone scuola | Con rete disattivata: partenza e attraversamento reale del portone sia con `file://` sia in iframe opaco `sandbox="allow-scripts"`. Fallback senza WebGL2: messaggio leggibile e galleria ancora usabile. [Risultati](offline.json). |
| Standalone partita | File desktop, iframe opaco e file con touch emulato: decodificati i cinque ritratti 96×96, rotazione nomi, partita Practice, rilascio nel verde, **2 punti effettivi** e ritorno all'atrio. **Zero richieste HTTP(S), zero errori JS non gestiti**, nessuna API QA in produzione. [Risultati](hoops-offline.json). |
| Script estranei | La firma dell'iniezione Cloudflare non era presente nella R2: nessuna cancellazione da simulare. Ricontrollate assenza dei marker e assenza di script/fogli di stile esterni nell'HTML consegnato. |

**Porta e raycast.** Ogni pick mesh appartiene al suo battente, non al vano. La prova browser ripreme E guardando il passaggio vuoto (resta aperto), si avvicina, mira all'anta e richiude. La prova fisica verifica che si possa attraversare il centro, ma non il lato occupato dal battente. `d-palestra` ha due perni opposti, un solo stato e due segmenti fisici; il cambio scena avviene quando l'apertura è visibile. Il pulsante Atrio riporta davanti alla porta senza scrivere nel taccuino.

## Cosa significano «migliaia di frame»

`NESPixelMotionEngine` pre-campiona **30 clip / 4.526 pose / 120 Hz**: 37,72 s di movimento articolato, 21 punti scheletrici XYZ per posa (1.140.552 byte Float32 generati in memoria). Le curve cubiche, le oscillazioni di passo e gli IK a due segmenti fanno parte del codice. Il singolo atleta ha fase, azione, angolo, mano dominante nel palleggio e target dinamici per pallone o ferro. **Non** sono riprese rotoscopiate di persone, né 4.526 disegni manuali, né cinque copie di un conteggio moltiplicato per otto angoli. Si condivide la banca articolare, non l'aspetto del giocatore.

Fotogramma sprite 72×96, campionamento sui centri dei pixel, gruppi di luce/mezzo tono/ombra, contorno `#282838` a un pixel, `NearestFilter` e otto orientamenti. La resa predefinita usa le uscite RGB della PPU arcade 2C03 (salvo il contorno richiesto); dal roster si può passare ai colori delle divise. Il motore non simula i limiti di VRAM o di sprite per scanline di una console. [Fonte dei valori DAC](https://www.nesdev.org/wiki/PPU_palettes#2C03_and_2C05).

Nella verifica raster tutte le cinque righe della [tavola a otto direzioni](otto-direzioni.png) hanno otto immagini distinte. Nessun colore fuori dalla palette prevista nella tavola. In un secondo del windmill di Ruggero, 120 delle 120 emissioni differiscono dalla precedente contando la prima. La rasterizzazione su griglia può ripetere pixel tra pose vicine. [Misura](raster-qa.json).

## Prestazioni osservate, non promesse

Un solo contesto WebGL2 con preferenza `high-performance`, condiviso alternando scena scuola/campo. L'atlante RGBA dinamico raccoglie i pixel di tutti gli atleti in **un caricamento**; una sola geometria di quadrilateri orientati alla camera disegna i giocatori, un altro batch disegna anelli e ombre. Il batching della precedente release aveva portato il campione di sviluppo da 35 a 20 chiamate; il nuovo vestiario non introduce mesh aggiuntive. Il campo usa risoluzione adattiva. A palestra chiusa non gira il suo loop; la pausa arresta la partita.

| Chromium 141.0.7390.37 · renderer software SwiftShader · partita 3v3 | FPS medi osservati | Intervallo mediano / P95 | Buffer finale |
|---|---:|---|---|
| Desktop, viewport 1280×720 | **34,5** | 33,2 / 50,1 ms | 720×304 |
| Touch emulato, viewport 390×844 | **54,9** | 16,7 / 33,3 ms | 390×447 |

Standalone in riproduzione reale, 28 richiami RAF di riscaldamento e 150 intervalli misurati, con D tenuto, difensori e compagni attivi. Una finestra per profilo: i valori non sono benchmark universali. Prima del ridisegno: [36,6 / 54,9 FPS](prima-sprite.json), mediane e P95 rispettivamente 33,2 / 50,1 ms e 16,7 / 33,3 ms, agli stessi buffer. Prima del batching, con lo stesso protocollo: [33,8 e 42,9 FPS](prima-batching.json); il buffer adattivo e il carico possono cambiare fra sessioni. Non è stato verificato un dispositivo fisico con GPU discreta, Safari/iOS o Firefox; **non si certificano 60 FPS costanti**. I 120 Hz riguardano le pose e la simulazione, non il refresh del monitor.

## Immagini della build

- Scuola: [prospetto](facciata.webp) · [portone](portone.webp) · [porta della palestra](palestra.webp).
- Palestra: [selezione](roster.webp) · [3v3](partita.webp) · [carica del tiro](tiro.webp) · [windmill](slam.webp).
- Touch: [roster](touch-roster.webp) · [campo, stick e radar](touch-campo.webp).

Sono catture del programma, non foto dell'edificio. I fotogrammi tecnici degli esterni hanno inquadrature controllate; le azioni sul parquet sono raggiunte con comandi del gioco e clock QA. La fotografia storica e i riferimenti privati sono documentati separatamente in [Provenienza](PROVENIENZA.md).
