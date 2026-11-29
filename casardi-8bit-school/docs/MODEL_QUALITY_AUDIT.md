# Audit della mostra 3D

> Documento di **edizione R1**, conservato come storico. Per gli esterni, le quote e il collaudo R2: [matrice aggiornata](../EXTERIOR_ARCHITECTURE_MATRIX.md) e [report R2](exterior/COLLAUDO.md).

Aprire **[l’atlante offline delle 120 viste](ATLANTE-VISIVO.html)**. Ogni fotografia di test deriva dal canvas nel browser; l’atlante contiene anteprime WebP e permette di filtrare per area. Le foto storiche e la cartolina del titolo non sono conteggiate. Nel [CSV](qa/CONTROLLI_VISIVI.csv) ogni riga conserva posizione, bersaglio, rotazione, stato dell’anta, riferimento, problema, correzione, valutazione ed esito. Gli hash nel log sono quelli dei PNG WebGL originali, non delle anteprime compresse.

| Area | Viste | Media tecnica / 5 | Tavola del gruppo |
|---|---:|---:|---|
| Prospetto | 20 | 3,70 | [F01–F20](qa/matrice-prospetto.jpg) |
| Lati e retro | 20 | 3,55 | [L01–L20](qa/matrice-lati-retro.jpg) |
| Ingresso e atrio | 15 | 3,93 | [I01–I15](qa/matrice-ingresso.jpg) |
| Corridoi | 15 | 3,87 | [C01–C15](qa/matrice-corridoi.jpg) |
| Sale | 20 | 4,00 | [A01–A20](qa/matrice-sale.jpg) |
| Rampa e pianerottolo | 15 | 3,87 | [S01–S15](qa/matrice-scala.jpg) |
| Giardino e piazza | 10 | 3,70 | [G01–G10](qa/matrice-giardino.jpg) |
| Stati d’interazione | 5 | 4,00 | [T01–T05](qa/matrice-interazioni.jpg) |

**Totale: 120. Media tecnica 3,81/5** (25 viste a 3, 93 a 4, 2 a 5). Sono giudizi della revisione di questa edizione, non voti dell’istituto o del pubblico. Per le 12 viste che richiamano EVD-1936 la media tecnica è 3,83/5: non dichiariamo raggiunto un obiettivo di 4/5. La certezza sulla configurazione della scuola attuale è **non valutata**, distinta dalla qualità visiva del gioco.

## Cosa è cambiato guardando il modello

1. **Baseline → prima revisione:** dominanza ocra, cielo a bande marcate, soffitto simile a pavimento, tronco davanti al retro. Ritoccati luce, materiali, soffitto e posizione della quinta vegetale. [Baseline](qa/baseline/confronto.jpg) · [dopo](qa/pass1.jpg).
2. **Prima → seconda:** sovrapposizione tra pannelli e vetro; il pianoforte sembrava un tavolo. Ricollocate librerie e stampe, aggiunti tasti, coperchio sagomato e spartito, collegati sostegni e corrimano. [Seconda revisione](qa/pass2.jpg).
3. **Seconda → terza:** su touch `pointerup` non era sempre seguito da `click`. Corretto il tasto A e ingranditi i controlli; aggiunte indicazioni per i leggii e protezione sull’arco di chiusura. [Otto viste di regressione](qa/pass3.jpg); l’esito dell’input viene dal test nativo, non dalla somiglianza dell’immagine.
4. **Matrice estesa:** scartate viste oscurate (es. L01, L04) e una ripresa troppo uniforme del soffitto (C13); riquadrate senza abbassare le soglie. Inserita una fascia contrastante sulle pedate dopo aver osservato S06 e S07 in discesa. Migliorati i fiori visti da vicino e distinta la scheda archivistica dal quarto timbro inesistente. Ricatturata la matrice anche dopo la scelta finale delle ombre secche. Scarto medio RGB massimo rispetto alla configurazione PCF sulle stesse camere: circa 1,01 su 255; cambiano soprattutto i bordi delle ombre.

## Metodo e limiti

120 bersagli nominati, diversi per soggetto, distanza, altezza o stato. 480×290 pixel per cattura. Controllo SHA-256 (120 unici), deviazione standard della luminanza > 9 ed entropia > 2,4; confronto su tutte le coppie con dHash 64 bit (nessuna con distanza < 6). Questi filtri non provano la qualità: le otto tavole sono state effettivamente ispezionate per individuare difetti. Le cinque viste T impostano frazioni di rotazione note: il moto e il passaggio fisico sono provati separatamente in Playwright. Restano semplici i fondali, le ali di fantasia e la copertura, in particolare L06/L15/L19. Nessuna delle viste documenta interni reali.
