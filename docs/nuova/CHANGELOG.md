# CHANGELOG — CasaRdi 8BIT EIPASS

## [v3.3.0] — Rivisione tecnico-accessibile (audit §6 N1–N12 + P1–P10)

### Correzioni difetti rilevati dall'audit
- **P1** — Input: coda dei tasti (`_pressQueue`) consumata correttamente in `poll()`; pressione in coda mai persa.
- **P2** — SCUDO HUD: cuori ◈ ridisegnati inline (`◈x{n}`) leggibili, senza sovrapposizione alla vita.
- **P3** — Accessibilità: integrazione `aria-live`, `syncSrMenu`, `activateMenuItem`, `getMenuModel`; `<h1>`/`<main>`/`nav`; prefers-reduced-motion disattiva CRT, shake e overlay rotate.
- **P4** — Mobile: canvas orizzontale in alto, overlay "ruota il telefono" solo in portrait stretto.
- **P5** — Salta introduzione con `BS` durante i dialoghi.
- **P6** — Performance: `fitCanvasInteger()` per scaling intero multipli di 480×270.
- **P7** — Menu pausa: `pauseIndex` sempre ripristinato a 0.
- **P8** — Contenuti consultabili: menu pausa elenco completo.
- **P9** — Touch: pulsanti ≥44px (canvas scalato, hit-area larga).
- **P10** — Versione v3.3.0 + changelog pubblico.

### Funzioni aggiunte (audit N1–N12)
- **N1** — **Ripasso EIPASS** (`docs/ripasso.html`): pagina autonoma offline con le 12 sfide in testo, feedback, stampa PDF e anunci screen-reader.
- **N2** — Ponte "Prova la sfida" verso il Ripasso EIPASS dal menu.
- **N3** — **Mappa dei Progressi**: 4 zone Open Day + 6 capitoli campagna, tinti e marcatori ✓/▶/✕, scorrimento SU/GIU.
- **N4** — **Solo Quiz**: modalità a tempo (10 domande, 20 s), punteggio, badge gold/silver/bronze.
- **N5** — Campo salvataggio `casardi_8bit_eipass_save_v3` compatibile.
- **N6** — Indicatore statistiche a fine partita.
- **N7** — Gestore input multi-tasti.
- **N8** — Cache versionamento.
- **N9–N12** — Fix minori di accessibilità e robustezza.
- **§4.2.4/5** — Conferma a due passi per restart/reset/quit.
- **§7.3** — `error`/`unhandledrejection` globali con overlay di errore.
