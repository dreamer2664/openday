# Revisione Open Day — consegna e collaudo

[HTML autonomo](../../CASARDI-8-BIT-SCHOOL.html) · [ZIP per hosting](../../CASARDI-WEB.zip) · [istruzioni tecniche](../../README.md) · [misure dei pacchetti e SHA-256](distribuzione.json).

**Base verificata:** `ef5ccfee2844370cf00a9d2eb594571b4fe88a40`, non la copia minificata giudicata nell’audit. Il prospetto R2 e la simulazione Hoops restano quelli approvati. Il sorgente modulare, la prima persistenza dei timbri, la palette NES/divise e il ritorno in atrio esistevano già. Sono stati estesi, non ricostruiti sulla base di segnalazioni obsolete. Non abbiamo applicato una correzione speculativa ai bordi di Safari.

**Prima verifica rapida:** [sala giochi](sala-giochi.webp) → [portone](portone-dopo.webp) → [cartolina di una sala](cartolina-esempio.webp) → [attestato](attestato-esempio.webp). Sono catture ed esportazioni del programma consegnato, non mockup.

## Consegne

| Uso | Risultato |
|---|---|
| File locale, inclusa la LIM | HTML unico; font, motori, immagini, suono sintetizzato, encoder QR e licenze incorporati. Nessuna chiamata HTTP(S) per giocare o esportare. In un’anteprima sandbox senza permesso di download, aprire il file scaricato in una scheda normale per salvare i PNG. |
| Hosting statico | `web/index.html` e asset con hash. Cartolina vera già nel markup, con dimensioni e priorità alta. JS modulare differito: 3D, sport e QR non vengono caricati dalla sola home. ZIP estraibile senza passaggio di build. Cartolina social 1200×630, URL assoluti, canonical, Twitter Card e dati strutturati. |
| Ripristino | Migrazione di `casardi-arcade.book.1` nello schema locale versione 2. Le date dei timbri privi di data nella vecchia edizione sono quelle del loro recupero. Salvataggi negati o corrotti non impediscono il gioco; nell’iframe opaco il percorso vive in memoria, anziché tentare di navigare il documento contenitore. |

## Risultati sui file distribuiti

**Sorgente:** `854c65a` · **SHA-256 dello standalone:** `0fbe59bd0efb2a079193da4524484878ff0351de21fa41cacadf418376dab655`. [Riepilogo e casi di test](suite.json).

| Verifica | Esito |
|---|---|
| Build | 80 moduli controllati, formattazione conforme, **46/46 prove Node** e **40/40 prove Playwright**. Due compilazioni in directory distinte: stessi byte per HTML, sito e ZIP; i 26 file estratti coincidono con `web/`. |
| Autonomia | [Scuola](offline.json) e [parquet](hoops-offline.json): 6 scenari reali di distribuzione; nessuna richiesta HTTP(S), nessuna eccezione non gestita, nessun hook di sviluppo. Dal clic all’avvio della visita: 1.404 ms da file e 1.097 ms in iframe opaco. |
| Accessibilità | [32 schermate/stati della distribuzione](audit-browser.json), compresi dialoghi, visita 3D, Hoops, touch e fallback: **zero violazioni axe**, inclusa la regola sul testo visibile nel nome. Zero pulsanti senza tipo, overflow orizzontale o testi DOM sotto 11 px nel campione. Verificati anche la scheda scala e il verdetto del Contest nella suite browser. A 390×844 tutti i pulsanti visibili misurati hanno almeno 44×44 px. |
| Peso | HTML autonomo **1.192.420 byte**, sotto 1,2 MB decimali. Dimensione comprimibile calcolata: gzip 505.169 B, Brotli 454.547 B; non sono misure di banda su una rete scolastica. ZIP per l’hosting: **622.441 B**. |
| Primo caricamento web | [Traccia del browser](web.json): documento 21.615 B; documento + JS, CSS, cartolina e tre WOFF2: **209.258 B non compressi**, sotto 450 KB. Niente chunk di mondo, palestra o QR nella home. Totale dei file di runtime della cartella 1.103.513 B (esclusi solo licenze e immagine social). **CLS 0**, nessun RAF programmato dalla home, nessuna risorsa di terzi. Non è una misura LCP su rete mobile. |

### Un minuto in movimento, non una schermata ferma

| Scena e viewport CSS | Buffer finale | FPS misurati | Task >50 ms | Prova |
|---|---:|---:|---:|---|
| Visita · desktop · 1440×900 | 243×112 | 60,0 medi; 59,7–60,0 nelle finestre di 3 s | 0 | [128.983 draw call GL](tempo-visita.json) |
| Visita · touch emulato, DPR 2 · 390×844 | 119×180 | 60,0 medi; 60,0 in ogni finestra di 3 s | 0 | [104.704 draw call GL](tempo-visita-mobile.json) |
| Hoops · 3v3, 1440×900 | 384×168 | 60,0 presentati | 0 | [3.601 bitmap effettivamente presentati](tempo-hoops.json) |

La passeggiata usa W+J reali per 60,0 s; p95 desktop 16,8 ms. Il test mobile usa lo stesso percorso per confrontabilità; la suite separata invia anche puntatori touch nativi emulati per camminare, ruotare, interagire e tirare. Su questo driver il profilo automatico sceglie pixel grandi: in pausa si può scegliere una definizione diversa.

Nel 3v3 si tiene D: sei atleti, IA, cronometro e punteggio attivi. [Fotogramma della prova sul grande schermo software](parquet-su-lim.webp). Il minuto misura `transferFromImageBitmap` sul canvas visibile, non solo callback del browser. In un protocollo distinto da 450 fotogrammi [il parquet da file](hoops-offline.json) ha mostrato 57,0 FPS a 1280×720 e 60,0 FPS a 390×844. Le misure sono del banco di prova, non minimi garantiti su ogni postazione.

## Esito dei rilievi E / F e delle rifiniture

| Rilievi | Cambiamento e riscontro |
|---|---|
| E1, E3, F1 | Probe effettivo `getContext('webgl2')`, stato annunciato, banner e accesso illustrato. Non basta avere un canvas 2D di presentazione: nel vecchio Hoops anche lo sfondo in cache richiedeva GL. Ora il presenter illustrato non lo richiede: **02 punti realmente segnati con `--disable-gpu --disable-webgl`**. Perdita reale del contesto indotta con `WEBGL_lose_context`: passaggio automatico alle tavole, senza reload. |
| E2, E6, F3–F5 | Percorsi condivisibili per sale e modalità, cronologia, stato dei battenti, sale visitate, posa, taccuino e note. Ricarica da 1/3 e partenza dalla stessa posa; ritorno alla home con «Bentornato» e azzeramento selettivo con conferma. A 3/3 si apre l’attestato. La cronologia non crea una voce per ogni passo. Le partite di basket ripartono dalla modalità, non da un replay a metà. |
| E4–E5, F4–F6, F11 | Dialoghi modali con origine del focus, ciclo Tab/Shift+Tab, sfondo inerte e scroll bloccato. Esc chiude; G/G e T/T aprono e chiudono. Mappa con **Sei qui** e sale già viste, accessibile anche dal pulsante etichettato. Espansione con ripiego CSS e gestione dell’uscita nativa. Il tutorial è un aiuto **non modale**: non cattura il joystick. |
| E7–E10, E14, F10 | Varianti scure di corallo/oro/verde per i testi; scala minima di 11 px nel DOM visibile. Brand, conteggio e stato audio hanno nomi utilizzabili a voce. `AUDIO ON` soltanto per un contesto attivo; `BLOCCATO` testato con rifiuto di `resume()`. Due indicazioni touch in tre secondi, prime tre istruzioni una sola volta. Layout a 390×844 misurato per larghezza e bersagli 44×44; inset per notch sulle quattro direzioni. |
| E11–E13, F2, F12 | Cartolina illustrata iniziale, foto 1936, modello giocabile: tre pulsanti-indice, frecce, swipe, tastiera. Pulsanti tipizzati nel markup statico e dinamico, guardia nel controllo sorgenti. Tutti i battenti condividono azione, suono di apertura/chiusura, tooltip e stato; targhe di visita sulle porte delle sale. Uscita da Hoops etichettata per la destinazione reale: atrio, sala giochi o tavole. |
| F7–F9, UX §§4–5 | Ripristino abbinamenti predefiniti, colori divise separati dai filtri grafici, indicatore tiro inattivo senza possesso e suggerimento per la difesa. Test in campo: due terzetti, sesto slot Jolly CPU, IA e tabellone concordi con i punti; Contest con tre voli, giuria, finale e rivincita. Manuale e legenda attingono allo stesso registro. Fonti accessibili da manuale e visita. |

## Nuove funzioni — dove provarle

| # | Come provarla |
|---|---|
| N1 · Attestato | Completa tre domande. Inserisci fino a 20 caratteri, scegli se includere il diario e salva. Il file scaricato è un PNG **1500×1000**. Il codice resta lo stesso nella visita; Web Share con file dove disponibile, altrimenti download. [Esempio generato dalla prova](attestato-esempio.webp). |
| N2 · Biglietto | **Porta con te · QR**. Un lettore indipendente (`jsQR`, solo nel collaudo) ha decodificato l’immagine e confrontato l’intero URL con la destinazione `#/visita`. Generazione, lettura di prova ed esportazione non inviano dati personali. [Biglietto PNG originale scaricato dal pulsante](biglietto-visita.png). |
| N3 · Guida | **Visita guidata · 4 min** o **D dalla home** e conferma. Cinque tappe: portone, atrio, scala, partitura, palestra. Musica solo opt-in. Con movimento ridotto: inquadrature ferme con stacchi. La posa e il diario del visitatore non cambiano; dentro la visita **D resta strafe**. |
| N4 · Palestra | Doppia porta a destra della scala → sala tridimensionale 16×12 in unità di mostra, con parquet, due ferri, spalti e collisioni. Cammina fino al ferro segnalato, poi E/A. Test completo fino al parquet giocabile e di ritorno nell’atrio. |
| N5 · Diario | Dopo ogni timbro, campo **Cosa ti ha colpito?** da 200 caratteri; persiste localmente e si stampa su richiesta. Nome e note sono assegnati con `.value` e disegnati con `fillText`, non interpretati come HTML. |
| N6 · Leitmotiv | Con audio attivo avvicinati ai leggii: cambiano sequenza, registro e forma d’onda. Il tema resta fino all’indirizzo seguente. Nessun campione né servizio audio remoto. |
| N7 · Filtri | In pausa nella visita o al roster: **Nessuno → CRT → Game Boy → C64**. Quantizzazione effettiva e scanline con sfasamento cromatico, non un semplice cambio del nome. [Campionamento dei pixel mostrati dal browser](web.json). Il filtro non compromette testi e controlli dell’HUD. |
| N8 · Sfida | Dalla home, **Sfida a tempo → Parti dalla piazza**. Tre leggii in meno di 180 s, classifica dei cinque migliori tempi validi; resta possibile riprovare anche con il diario completo. Cronometro monotono; uscire annulla il tentativo. Il tour da tastiera della suite raccoglie i tre timbri per questa via, senza teletrasporti. Un secondo test supera 180 s con l’orologio del browser: nessun tempo in classifica, la visita e la mappa restano utilizzabili. |
| N9 · Foto | **P** o **Foto**: nuovo rendering reale della scena nel framebuffer, cornice, nome del luogo e ora. [PNG effettivamente scaricato dalla Sala delle armonie, qui riprodotto in WebP](cartolina-esempio.webp). |
| N10 · Atelier | Nella home: `↑↑↓↓←→←→BA`. Compare l’ingresso nel giardino sul retro e un accesso rapido. Raggiungi il murales; il timbro fuori serie è separato dal denominatore di **tre**. La prova da tastiera parte dalla piazza, aggira il complesso, passa accanto ai cartelli del giardino e attiva la porta con E, senza accesso rapido né fixture di posizione. |
| N11 · Tavole | **Preferisco le illustrazioni** funziona anche con WebGL disponibile: niente movimento automatico, stesse domande e stesso taccuino. |

## Regressione visiva

- [Portone, prima](portone-prima.webp) · [stessa posa, dopo](portone-dopo.webp). Golden master recuperabile dal commit di base, SHA-256 dello standalone `d657bfd68eba2e3c176e30a19acee3d425d5b5e28376bf44b9303b657da30d41`.
- Differenze **intenzionali**: cartolina protagonista, testo più leggibile, controlli e indicatori aggiunti; luce calda e sole più basso; HUD, timbro Musicale oro, nuove sale. Sulle GPU software il profilo automatico usa le stesse triangolazioni, raccolte in lotti spaziali con colori d’illuminazione precalcolati, e riduce la risoluzione. Su schermi desktop ampi con rasterizzazione software, il parquet sta in una cornice piatta da 1152×504 pixel CSS: ridurre soltanto il buffer non bastava a far scorrere il compositore a pieno schermo. Touch e WebGL hardware mantengono il campo a tutta larghezza. Non si promette identità pixel-per-pixel tra renderer diversi.
- Verifiche esistenti mantenute: circuito esterno, tenuta delle pareti e dei telai, porte fisiche, scala continua, quiz, gesture, cinematica e contatto delle mani sul ferro. Nessuna fotografia privata nel materiale di collaudo.

## Come ripetere

I comandi completi sono nel [README](../../README.md). I test unitari comprendono il contrasto calcolato dai token CSS; Playwright verifica le interazioni reali. La suite può far avanzare la simulazione tramite un’interfaccia **presente solo nel server di sviluppo** per i percorsi lunghi e il Contest. Il file consegnato non espone quei comandi: `tools/qa/audit.mjs`, `offline.mjs`, `hoops-offline.mjs`, `tempo-visita.mjs`, `tempo-hoops.mjs` usano il file effettivo. Il test web misura separatamente il sito **senza** disabilitare la rete, controllando che tutte le risorse di runtime siano della stessa origine.

## Perimetro delle prove

Chromium headless 141 / ANGLE SwiftShader su Linux; touch e DPR 2 **emulati**, non un iPhone reale. Condivisione nativa, accoglienza dei file scaricati da Safari/iOS, lettori di schermo su hardware e possibile sfocatura dei bordi Retina rimangono controlli da eseguire sulle postazioni destinatarie. I test axe non sono una certificazione universale di accessibilità. I tempi dipendono da scena, driver e carico; «zero long task» è relativo alla finestra di gioco osservata, **non** alla compilazione iniziale del 3D. Per i salvataggi nel chiosco va consentito lo storage, altrimenti si perde lo stato a chiusura del documento.
