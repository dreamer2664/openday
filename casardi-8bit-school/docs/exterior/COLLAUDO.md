# R2 · Collaudo del gioco e della consegna

**Build R2:** `CASARDI-8-BIT-SCHOOL.html`, **880.642 byte**, SHA-256 `c72ad0c55ac770e8e55e5cf87425873596bacc017bbfb9f8dce745d1a563826a`. JavaScript, CSS, font e immagini inclusi. Vite 6.4.6: 27 moduli trasformati, build 1,74 s. Il singolo HTML non ha hook di ispezione e non richiede il server QA.

| Prova eseguita | Esito |
|---|---|
| `npm run check` / `npm run format:check` | 36 moduli validi, asset/font/licenze presenti; stile coerente. |
| `npm test` | **10/10**. Compresi ingombro a gradino, spalle, collisione delle due lame in pianta e salita/discesa del podio fino alla quota corretta, senza salto sull’asse di cammino. |
| `npm run test:browser` | **24/24**, 39,7 s, 1 worker. Suite precedente conservata, con aggiornamento delle sole aspettative geometriche cambiate; aggiunte tre prove R2: perimetro, mesh e galleria. |
| Navigazione | Giro dei quattro lati con input W e posizione mai impostata; rientro in piazza a porte chiuse. Rimangono verificati apertura/chiusura, ingresso, quattro sale, tre timbri, scala, discesa, uscita e salvataggio. Nessun passaggio reale del campus è stato tracciato. |
| Mesh e leggibilità | 64 raggi di prova hanno incontrato le fasce opache attese nelle mesh effettivamente disegnate, 0 mancanti. 55.657 vertici delle geometrie opache ispezionate: nessuna posizione o normale non finita. [Dati](controlli-mesh.json). È un campionamento, non una prova matematica di assenza universale di artefatti. |
| Schermi | Avvio/HUD/overflow a 1920×1080, 1366×768, 1280×720, 1024×768, 768×1024, 390×844, 360×800, 844×390, 800×360. Touch CDP a quattro dimensioni; circuito verticale fino al ballatoio e ritorno. |
| Produzione offline | [Esiti](offline.json): file locale e iframe a origine opaca, rete disabilitata, ingresso fisico nell’atrio, 0 richieste HTTP(S), 0 eccezioni non gestite. WebGL negato: messaggio e galleria ancora funzionanti. Click → scomparsa caricamento: 767 e 750 ms in queste due prove. |
| Prove visive | 40 pose × 4 stati effettivi, [confronto offline](CONFRONTO-ESTERNI.html). Verificati nel lettore 40 opzioni, filtro L=8, passaggio alla seconda vista, fase, separatore al 70%, decodifica immagini e nessun errore JS. |

## Costo grafico misurato

Mediana su 40 pose, triangoli disegnati **27.780 → 29.020** (+4,5%); draw call **82 → 76**. Le chiome 3D sono ora un’unica mesh statica, le superfici del parapetto una seconda mesh condivisa, i prismi sono aggregati per materiale. Eliminati finti isolati e arredi ridondanti; mappa ombre statica da 1536² contro 1024², costo di memoria maggiore dichiarato. Non vengono creati materiali a ogni frame.

[Misure SwiftShader](performance.json). 15 frame di riscaldamento, 75 frame di movimento e rotazione per profilo, un’esecuzione: a 1366×768, piazza **32,8 / 31,9 / 23,4 FPS medi** con buffer 420 / 570 / 760 px di larghezza; musica 570: 25,0. Piazza su viewport 390×844: 35,4 FPS medi. I minimi istantanei vanno da 6,0 a 10,0 FPS: non è una promessa di fluidità su dispositivi fisici. Foto di audit in Chromium Debian 156 su display X virtuale; suite automatica/performance in Chromium 141 di Playwright su Linux. Nessuna prova diretta su iOS, Safari o telefonino reale.

## Riproduzione

```sh
npm ci --ignore-scripts
npm run check && npm run format:check && npm test
npx playwright install --with-deps chromium
npm run test:browser
npm run build && npm run standalone
QA_REPORT_DIR=docs/exterior node tools/qa/offline.mjs
```

Con un **server dev** R2 sulla 4173, per ricatturare il modello finale: `CHROMIUM_PATH=/usr/bin/chromium xvfb-run -a node tools/qa/exterior-capture.mjs finitura`, poi `python3 tools/qa/exterior-sheets.py finitura` (Pillow). Senza `DISPLAY`/`CHROMIUM_PATH` il programma usa Chromium headless di Playwright. `QA_REPORT_DIR=docs/exterior node tools/qa/perf.mjs` ripete le misure. Il lettore e il CSV sono già consegnati; il generatore `tools/qa/exterior-report.py` verifica tutti gli hash e richiede i PNG originali di **ciascuna** delle quattro esecuzioni: non rinominare una nuova cattura in “baseline” per sostituire uno stato storico. Le immagini compresse dei quattro stati sono incorporate nel lettore offline.
