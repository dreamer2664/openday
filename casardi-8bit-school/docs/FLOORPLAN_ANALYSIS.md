# Analisi spaziale: che cosa rappresentano queste quote

> Documento di **edizione R1**, conservato come storico. Per gli esterni, le quote e il collaudo R2: [matrice aggiornata](../EXTERIOR_ARCHITECTURE_MATRIX.md) e [report R2](exterior/COLLAUDO.md).

**Non è un rilievo della scuola.** Nessuna pianta reale è stata misurata, rettificata o georeferenziata. Non esiste una trasformazione pianta/foto → coordinate di gioco. La struttura è stata progettata come mostra a due livelli con una singola scala in asse. Il collegamento con la sede storica riguarda solo motivi del **prospetto pubblico** (EVD-1936). Le classi, gli arredi e i percorsi reali non si deducono da questi dati.

## Riferimento dell’allestimento
Origine al centro del pavimento della mostra, Y verticale, X verso la destra di chi guarda il prospetto dalla piazza, Z verso la piazza. Nessuna relazione con il nord geografico. `u` è un’unità di gioco, **non un metro rilevato**. Quote dei due pavimenti: 0 e 4,2 u. Volume di base 26 × 16 u; copertura e risalti estendono la sagoma. Occhio 1,52 u e raggio del visitatore 0,25 u. Tutti i locali usano lo stesso riferimento (`src/world/layout.js`).

| ID / sala del gioco | Livello | Inviluppo nominale X × Z | Altezza interpiano | Confine e porta | Materiale/oggetto distintivo |
|---|---|---|---|---|---|
| classico · Officina delle parole | 00 | 8,5 × 16 u | 4,2 u | atrio / d-classico | pavimento ligneo, anfore tornite, libreria, libro |
| umane · Laboratorio delle idee | 00 | 8,5 × 16 u | 4,2 u | atrio / d-umane | piastrelle verdi, tavolo comune, stampa del dialogo |
| musica · Sala delle armonie | 01 | 8,5 × 16 u | 4,2 u | ballatoio / d-musica | partitura, pianoforte con tasti e coperchio, tre leggii |
| archivio · Galleria delle cartoline | 01 | 8,5 × 16 u | 4,2 u | ballatoio / d-archivio | scaffali, foto EVD-1936 e tavoli da lettura |

**Fonte di tutte le dimensioni della tabella: scelte di level design**, non stime della sede. Spessore nominale visivo dei muri 0,38 u esterni e 0,30 u delle partizioni. I muri solidi vengono costruiti *intorno* a finestre e varchi: non si sovrappongono due disegni indipendenti alle due facce del muro. La rampa ha 24 alzate visive da 0,175 u e uno sviluppo di 8 u; una superficie continua equivalente evita sussulti. La soletta superiore ha un’apertura fisica; i parapetti hanno collider distinti.

**Schema annotato consultabile**: durante la visita premi `G`. Il disegno indica adiacenze, nomi di sala, livello, timbri e «sei qui». Non è in scala e non consente di cambiare posizione. Le verifiche della congruenza di questa scena sono in `qa/CONTROLLI_VISIVI.csv` e nei test di percorso; non si assegna loro valore di certificazione architettonica.

## Aggiornamento R3, successivo alla relazione originaria
Ora è disponibile una tavola fotografata tre volte; riporta «Pianta Piano Primo» e «Atrio interno». La corte aperta del gioco interpreta questa seconda indicazione senza trasferire l’elaborato operativo. Per la scala del modello R3, non della sede, e le due vedute a pari camera, vedere [Revisione della corte](corte/REVISIONE.md).
