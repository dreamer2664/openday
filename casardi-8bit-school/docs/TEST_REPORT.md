# Collaudo · 29 novembre 2026

> Documento di **edizione R1**, conservato come storico. Per gli esterni, le quote e il collaudo R2: [matrice aggiornata](../EXTERIOR_ARCHITECTURE_MATRIX.md) e [report R2](exterior/COLLAUDO.md).

## Esito della build consegnata

Linux Debian 13, Node 20.20.2, npm 10.8.2, Vite 6.4.6, Three.js 0.174.0, Playwright 1.56.1, Chromium headless 141.0.7390.37 con ANGLE/SwiftShader. **Nessun test su telefono fisico, GPU discreta, Safari o Firefox.**

| Prova effettiva | Esito |
|---|---|
| Reinstallazione pulita dal lock con `npm ci --offline --ignore-scripts --no-audit --no-fund` | 21 pacchetti installati **dalla cache già popolata**; su nuova macchina serve Internet per la prima installazione. |
| `npm run check` e `npm run format:check` | 30 moduli JS controllati, asset/crediti presenti, anagrafica coerente; formattazione valida. |
| `npm test` | 7/7 test fisici e di registro superati. |
| `npm run test:browser`, server riavviato dalla configurazione | **21/21 superati**, 1 worker, 36,6 s. [Nomi ed esiti](qa/run-summary.json). |
| `npm run build` | Riuscita in 1,58 s secondo Vite. HTML 7,85 kB + CSS 78,35 kB + JS 733,99 kB (risorse grafiche e font inclusi nei bundle). |
| `npm run standalone` | **830.377 byte**, SHA-256 `dcc1faaa0b968601fa8a9a782f91d85df92a2d98f2a8311c81bea189710c7f68`. |
| Test di distribuzione su HTML compilato | File locale **e** iframe `allow-scripts` a origine opaca, rete disabilitata: portone aperto, ingresso fisico nell’atrio e pausa. **0 richieste HTTP(S), 0 eccezioni non gestite**, nessun hook QA. Negato WebGL2: messaggio leggibile e galleria storica ancora utilizzabile. [Esiti](qa/offline.json). |
| Atlante offline | 120 schede e filtro scala con 15 risultati controllati in browser, senza rete. |

## Cosa dimostrano le prove di interazione

- Il tour desktop parte dalla piazza, verifica che il portone chiuso blocchi, lo apre con un vero click, lo richiude e riapre con `E`. Entra nelle quattro sale, usa i tre leggii, prova una risposta erronea, ottiene i tre timbri, consulta la foto storica, sale e scende, esce e verifica il salvataggio dopo reload. Posizione e orientamento cambiano con eventi reali da tastiera; sono accelerati soltanto i tick **del medesimo controller**. Nessun salto di posizione nel tour. Gli altri test isolati di muro e mobile usano posizioni di prova dichiarate.
- Verificati cerniere e fine corsa, collisioni per piano e mobilio, barriera laterale della scala, inviluppo esterno, blocco anti-schiacciamento. Il click sulla scala apre solo un’istruzione; lo schema a due livelli non sposta il visitatore.
- Input touch CDP effettivo su **390×844, 360×800, 844×390, 800×360**: joystick, trascinamento e tasto A. Un tour touch segue la rampa fino al ballatoio e ritorna all’esterno senza fixture di posizione. Testata anche la scena espansa orizzontale.
- Titolo, galleria, audio, taccuino, pausa e selezione qualità. L’azzeramento volontario per il visitatore successivo richiede conferma e non tocca dati di altre app. Nessun nuovo frame WebGL se tutti gli input e gli stati restano invariati nel test a riposo.
- Viewport di avvio/HUD e overflow: **1920×1080, 1366×768, 1280×720, 1024×768, 768×1024, 390×844, 360×800, 844×390, 800×360**. Il buffer WebGL è più piccolo del viewport: è intenzionale. Alcune prove DPR=2 con emulazione touch; non sono misure di una GPU mobile.

## Tempi e prestazioni

Dati completi: [prima](qa/performance-before.json) · [dopo](qa/performance.json) · [confronto visivo dei tre preset](qa/qualita-pixel.jpg). Server dev locale; per ciascun profilo 15 frame di riscaldamento e **75 frame effettivamente disegnati** con movimento e rotazione, una sola prova. FPS medio = frame / tempo; minimo istantaneo = reciproco del frame più lento. Non è un benchmark deterministico sulla stessa traiettoria: il numero di frame è uguale, ma distanza percorsa e porzione visibile possono differire.

| Scena / viewport | Buffer | FPS medi | Min. istantaneo | Frame time p95 |
|---|---|---:|---:|---:|
| Piazza, 1366×768, essenziale | 420×164 | 41,7 | 15,0 | 50,1 ms |
| Piazza, 1366×768, classica | 570×223 | 30,2 | 10,0 | 83,4 ms |
| Piazza, 1366×768, fine | 760×298 | 22,2 | 6,7 | 133,4 ms |
| Sala musicale, 1366×768, classica | 570×223 | 23,6 | 8,6 | 100,0 ms |
| Piazza, 390×844, classica | 278×422 | 38,1 | 12,0 | 83,3 ms |

La modalità automatica parte da 570; passa a 420 quando, su 48 frame disegnati validi, il tempo medio supera 39 ms. In pausa si può fissare un preset. Il profilo Fine migliora la leggibilità dell’insegna ma è il più costoso. Ombre statiche a campionamento secco, aggiornamento dei soli perni mobili e nessun ridisegno a riposo evitano lavoro superfluo. Sulla piazza la prova base 570 con PCF dava 22,4 FPS contro i 30,2 nell’ultima prova; non si attribuisce il divario a una singola ottimizzazione.

Caricamento della pagina locale dev (Navigation Timing): 143–344 ms nelle cinque prove; heap JS esposto da Chromium circa 12,1–12,8 MiB, **non memoria totale o VRAM**. Nel test di distribuzione, dal comando Playwright di click fino alla scomparsa del caricamento: 795 ms da file, 616 ms in iframe sull’ultima esecuzione. Non sono tempi di download da un sito pubblico.

[Video continuo di 27,92 s](qa/visita-musicale.webm): registrazione WebM 896×560 del browser dalla piazza al timbro Musicale. Nessun montaggio o spostamento della posizione tramite hook; lo script osserva lo stato e aziona i controlli normali. Per punteggi e selezione dei fotogrammi statici: [audit visuale](MODEL_QUALITY_AUDIT.md).
