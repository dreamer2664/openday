# Hoops Arcade · collaudo della cartuccia

[Gioco offline](../../../CASARDI-8-BIT-SCHOOL.html) · [manifest](../release.json) · [comandi](../../../README.md#sul-parquet). Partenza: titolo → **Gioca a Hoops**, oppure visita → porta a destra della scala in atrio. Il pulsante **Atrio** interrompe la partita, non la visita. Base di confronto: `24a8010`, con gli atleti articolati e la scuola R2 già approvati. Nessun cambiamento a pianta, esterni, porte, attività o salvataggio dei timbri.

## Tre giocate da provare

1. **Freestyle, Carlo (slot A):** tieni Spazio, segui l’arco accanto alla spalla e rilascia sul verde. Dal lato del ferro prova il quadrato bianco; puoi anche indicare il tabellone durante la carica. Il giallo (entro 6 punti percentuali dal verde) dà un tiro sul bordo interno: il ferro può restituirlo. [Arco sul tiratore](arco.png) · [tabellone da due punti](tabellone.png).
2. **Dunk Contest, Daniele (slot B):** premi X due volte dal Windmill per selezionare il Reverse. Corri verso il ferro con Shift, premi Spazio e rilascialo quando l’anello si stringe. Nel 3v3 la stessa sincronizzazione entra nel duello con il difensore: poster o palla respinta ancora giocabile. [Anello sul ferro](reverse.png) · [chiusura](chiusura.png).
3. **3v3:** chiama il blocco con **B / BLOCCO**, gira sul fianco del compagno e indicagli il passaggio con stick o WASD + F. R alza un lob: entro 4,2 m il ricevitore può prendere il pallone già in aria e finire senza atterrare. Dopo tre giocate positive la squadra si accende, finché subisce canestro. [Chiamata di blocco](blocco.png) · [ON FIRE in partita di allenamento](fuoco.png) · [controlli touch](touch.webp).

## Cosa è stato misurato

- **40/40 test Node**: scuola, roster, integrità scheletrica, tiro e rimbalzo, IA, comandi di squadra, audio. Si provano separatamente larghezza del verde per distanza/statistica, difensore davanti/dietro/in salto, ritmo ×1,18 e fuoco ×1,20; la palla inverte la velocità normale sul vetro *prima* dei punti. Il giallo mira a `0,65r`: nella batteria di semi ci sono conclusioni dentro e fuori, con uno o due contatti. La traiettoria resta fisica: un successivo urto col vetro può riportare la palla sul ferro.
- **Duello ripetibile:** stesso attaccante B, guardia coach, posizioni, seme e Reverse: senza sincronizzazione vince la stoppata, con rilascio al tick 87 vince l’attaccante e il difensore è stordito per 0,75 s. Altri test verificano raccolta a terra, parabola, rotazione completa del 360, resistenza frontale, scivolata nella direzione sbagliata, passaggio indirizzato, blocco **su contatto**, presa aerea e fine della serie al canestro avversario. Le fixture controllate sono test di regola, non filmati di partite.
- **34/34 test Playwright** in Chromium: 10 prove integrate di palestra e 24 di visita/esterni. Primo click senza tiro, drag senza tiro né schiacciata, pressione/rilascio validi da mouse e tastiera, touch verticale/orizzontale, parquet inerte anche a pallone libero, pulsante BLOCCO e contest completo. Il percorso della visita conquista tutti e tre i timbri; un’altra prova percorre l’ingresso fino alla palestra e torna in atrio con il taccuino pieno.
- **6 scenari di produzione offline:** scuola da `file://`, iframe opaco e fallback senza WebGL2; palestra da file desktop, iframe `sandbox="allow-scripts"` e file con touch emulato. In ciascuna delle tre prove di palestra: cinque ritratti incorporati decodificati, canestro da due con comandi reali, ritorno in atrio. **Zero richieste HTTP(S), zero errori JS non gestiti, nessuna API QA nel file di produzione.** [Scuola](offline.json) · [palestra](hoops-offline.json).
- **Sprite:** 34 clip, 5.150 pose articolate a 120 Hz, 21 giunti. 6 design × 8 direzioni × 5.150 pose = **247.200** disegni di prova: nessun bordo della cella 72×96 toccato. Cinque stili a segno; al contatto i polsi interessati sono a 0,66–3,39 px dal punto di aggancio. I 120 Hz sono il campionamento dei movimenti, non la frequenza di presentazione. [Numeri, prese e palette](sprite-qa.json) · [tavola](azioni-in-campo.png) · [verifica degli ottanti](raster-qa.json).
- **Rendering WebGL2 diretto**, verificato anche se il driver del banco normalmente sceglie la cache: sei giocatori, un atlante 72×576, 22 draw call nello swish di prova. 22 particelle vive nel pool di 36, bordo superiore della rete fermo, spostamento massimo dei vertici inferiori 0,172 m. Braccia del pubblico alzate e ritorno a riposo, `gl.getError() = 0`. [Dati](webgl.json).
- **Audio:** WebAudio facoltativo, spento all’avvio. Si verificano inviluppi, frequenze, rumore filtrato, silenzio quando disattivato e riuso del contesto. Nessun campione esterno. Movimento ridotto: niente scossa, zoom da dunk, flash di colore, esplosioni o ola.

## Prestazioni · 3v3 attivo nel file consegnato

Chromium **141.0.7390.37**, ANGLE/SwiftShader, sei giocatori con IA e D tenuto. Rete disattivata. Dopo 28 RAF di riscaldamento, tre finestre contigue di 150 intervalli. Si conta anche lo scambio del bitmap **effettivamente presentato**: 450 presentazioni per 450 intervalli in ogni profilo; il cronometro di gioco avanza. Non sono misure di un menu statico o di un replay accelerato.

| Profilo | Versione precedente, prima finestra | Arcade, tre finestre | Mediana / P95 complessivi | Buffer precedente → attuale |
|---|---:|---:|---:|---|
| Desktop 1280×720 | 34,5 FPS | 60,0 / 60,0 / 60,0 FPS | 16,7 / 16,8 ms | 720×304 → 640×271 |
| Touch emulato 390×844 | 54,9 FPS | 60,0 / 60,0 / 60,0 FPS | 16,7 / 16,7 ms | 390×447 → 390×447 |

[Prima](prima.json) · [dopo, incluse tutte le finestre](hoops-offline.json). Il **primo** intervallo di 150 è quello direttamente confrontabile con il protocollo della release precedente. Sui renderer software il campo statico è catturato dalla geometria 3D; la camera ortografica riproietta lo scenario, mentre corpi, palla, tabelloni, reti, marcatori, particelle e pubblico continuano a essere composti dal gioco. I giocatori condividono gli stessi pixel RGBA nei due percorsi. Il desktop software usa una scala intera; non si è ottenuto il guadagno togliendo avversari, dimezzando le pose o fermando il cronometro.

I 60 FPS sono il risultato di **questo collaudo**, non una garanzia su ogni dispositivo. Una sessione diagnostica separata della stessa build con strumentazione dei callback, senza il riscaldamento del protocollo finale, ha avuto finestre desktop tra 53,6 e 60 FPS. Non sono stati provati telefoni fisici, Safari/iOS o GPU dedicate. L’avvio e la preparazione iniziale della cache non sono compresi nella misura a regime.

## Riproduzione

Dalla cartella `casardi-8bit-school/`:

```sh
npm run check && npm run format:check && npm test
npm run test:browser
npm run build && npm run standalone
QA_REPORT_DIR=docs/hoops/arcade node tools/qa/offline.mjs
QA_REPORT_DIR=docs/hoops/arcade node tools/qa/hoops-offline.mjs
```

Con `npm run dev -- --port 4173` attivo: `node tools/qa/hoops-arcade.mjs` per le giocate via comandi, `node tools/qa/hoops-redraw.mjs` per l’intera banca raster e `node tools/qa/hoops-render.mjs` per la prova del percorso WebGL. Nessun test, riferimento privato o allacciamento di sviluppo è richiesto per giocare.
