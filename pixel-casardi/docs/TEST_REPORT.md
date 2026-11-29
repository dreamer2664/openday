# Report QA — 29 novembre 2026

## Stato del repository durante le prove

- Branch: `pixel-casardi-explorer`.
- Commit di base della revisione: `4cfa7c3c710fe1bf1005b842d620107458c5d2ed`.
- Le modifiche di Explorer sono circoscritte a `pixel-casardi/`; il gioco 2D non è stato modificato.

## Verifiche eseguite sull’ultima revisione

- `node --check pixel-casardi/js/main.js`, `js/world.js` e `tests/smoke.mjs` — superati.
- `npm run qa:pixel` — **PASS** dopo gli ultimi cambi a porta, blockout e cattura schermate.
  - Chromium headless con WebGL/SwiftShader: avvio della scena senza errori JS, errori console o richieste asset fallite.
  - Desktop: esterno → prompt ingresso → apertura del portone → atrio → salita a piedi → aula con porta chiusa (collisione) → apertura/attraversamento → aggiramento arredi → ritorno lungo la scala → uscita.
  - Touch viewport 390×844: visibilità controlli, rotazione tramite gesture CDP, movimento sul pad e prompt ingresso; resize a 360×720, reset R e reload verificati.
- `npm run qa` — **PASS** sulla suite del gioco 2D preesistente: 673 playtest, 341 controlli di testo, 195 controlli di regressione e 42 controlli touch/multi-touch; zero fallimenti.
- Il test Explorer può produrre screenshot con `PIXEL_SCREENSHOT_DIR=pixel-casardi/docs/screenshots/final npm run qa:pixel`. Sei immagini finali (cinque viste desktop e una viewport touch 390×844) sono state aperte e ispezionate; il confronto pre-modifiche è in `docs/screenshots/baseline/`.
- Una misurazione diagnostica in Chromium headless ha riportato 47 FPS dopo il warm-up alla viewport 1280×720 con canvas interno 435×244. Il valore varia sensibilmente tra sessioni e **non** è una garanzia di prestazioni su dispositivi reali.

## Limiti non verificati

- Nessuna prova su computer scolastico, telefono o tablet fisico; touch/gesture sono simulati dal browser.
- L’esplorazione interattiva completa di un panorama Google Maps non è riuscita (pagina nera); sono state viste in Chromium le 17 thumbnail Street View raccolte nell’indice secondario, raggruppate sulle quattro strade, e tre viste satellitari dall’alto. Queste sono evidenze dell’esterno, non una pianta.
- La distribuzione degli interni resta un blockout ipotetico in assenza di planimetria as-built verificata.
- Non è stato eseguito `npm run build`; la consegna resta sul branch `pixel-casardi-explorer`.

**Esito:** smoke test Explorer e regressioni del gioco preesistente superati sull’ultima revisione locale. Accuratezza metrica, interni e prestazioni su hardware reale restano da verificare.
