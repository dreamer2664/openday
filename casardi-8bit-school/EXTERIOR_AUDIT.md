# R2 · Audit degli esterni **prima** del nuovo modello

Base effettiva: `b0d68f12ad0961ffd95e75507e4093aca6f5f164` sul branch `casardi-8bit-school-explorer`. Dopo fetch il locale coincideva con il remoto; working tree inizialmente pulita. Il nuovo lavoro non parte da `main` e non usa la geometria del vecchio `pixel-casardi`.

**Browser:** Debian 13, DISPLAY e WAYLAND_DISPLAY inizialmente assenti. Trovata la shell headless di Playwright; installati anche Chromium di sistema 156.0.8078.114, Xvfb e xauth. La ricognizione iconografica e i frame R2 usano il browser Chromium con `headless:false` su display virtuale X, non una descrizione testuale del modello. Nessun desktop fisico o dispositivo mobile fisico dichiarato.

`index.html` → `src/main.js` → `world/world.js`; l’involucro nasce in `world/building.js`, gli esterni in `world/decor.js`, i pennoni e le schede del giardino in `world/exhibition.js`. Aperture in `world/layout.js`, collisioni in `game/physics.js`, tavolozza in `world/materials.js`. `CASARDI-8-BIT-SCHOOL.html` è la distribuzione compilata, non il sorgente da ritoccare a mano.

**Passeggiata reale nel gioco:** dalla piazza, circuito completo dei quattro lati e ritorno, 7 tappe con W e solver ordinario, senza impostare la posizione. L’orientamento e il tempo sono pilotati dal test. Separatamente: 40 pose fotografiche nel framebuffer. [Tavola prima A](docs/exterior/baseline-a.jpg) · [Tavola prima B](docs/exterior/baseline-b.jpg) · [pose, hash e traccia del percorso](docs/exterior/baseline.json).

| Difetto osservato | Gravità | Dove appare | Decisione |
|---|---|---|---|
| Un solo rettangolo di copertura e un solo piano frontale; i due sottili montanti sembrano applicati su una scatola. | Alta | F01–03, A01–06 | Articolare gli arretramenti delle ali, il corpo centrale, il vuoto a doppio ordine e la sua corona. |
| Portale verde piatto con insegna nera enorme; montanti ocra stretti e squadrati. | Alta | F05, F08, I01 | Usare le forme lapidee chiare con naso arrotondato osservate nelle foto pubbliche; portone scuro in profondità, fascia piena intermedia e piccola targa chiara. |
| Lo zoccolo è ripetuto al secondo livello su tutti i fronti: una fascia di finta pietra attraversa persino le campate che nelle foto si leggono in verticale. | Alta | F04, L01, R04 | Zoccolo solo a terra; spalle, incasso e pannello tra i due serramenti. |
| Copertura terracotta completamente piena e piatta, finiture e finestre uguali sui quattro lati. | Media | A01–06, R01, L02 | Impostare gerarchie di volume e trattamento: ritorno storico, chiusura laterale sobria, retro di mostra; non attribuire gli altri fronti alla scuola attuale. |
| Isolati generati a caso, strada con mezzeria, lampioni e aiuole simmetriche vicino al portone non sono localizzabili nelle prove. | Alta per attendibilità | F02, A04, P05 | Eliminare le finte quinte urbane e semplificare il piano di posa. Conservare solo un giardino dichiaratamente espositivo e poche chiome non georiferite. |
| Nessun dislivello della soglia; l’atrio e la piazza sembrano sul medesimo tappeto. | Media | I03–05 | Piccolo podio e gradoni continui con quota fisica corrispondente, senza inventare una rampa reale. |

Il retro del gioco era già dichiarato inventato. Non c’è una prova che consenta di chiamarlo «lato sbagliato» del fabbricato reale; attribuirgli un orientamento preciso sarebbe un ulteriore errore. L’audit riguarda il modello e non il perimetro della scuola in attività.
