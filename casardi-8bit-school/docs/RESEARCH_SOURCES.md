# Registro delle fonti · 29 novembre 2026

L’allestimento interpreta il Casardi come mostra per l’Open Day. Per il fronte si studia una fotografia storica; per i temi didattici si consultano le pagine della scuola. Non si costruisce un gemello navigabile della sede in attività.

| ID | Fonte aperta | Uso e limite |
|---|---|---|
| EVD-1936 | [Commons: foto, scheda e licenza](https://commons.wikimedia.org/wiki/File:Liceo_Classico_Alfredo_Casardi_Barletta.jpg) · [originale Internet Archive](https://archive.org/details/liceo-casardi-barletta) | Autore sconosciuto, data in catalogo 11 novembre 1936; riscontro visivo del linguaggio del prospetto, non dello stato odierno. |
| IST-SEDE | [Scheda istituzionale](https://www.liceocasardi.edu.it/luogo/sede-casardi/) | Identità e città. Il campo «1930» della scheda non è trattato come una data certa di inaugurazione. |
| IST-C / U / M | [Classico](https://www.liceocasardi.edu.it/wp-old/liceo-classico/) · [Scienze umane](https://www.liceocasardi.edu.it/wp-old/liceo-delle-scienze-umane/) · [Musicale](https://www.liceocasardi.edu.it/wp-old/liceo-musicale/) | Tre indirizzi effettivi; i timbri e le microattività sono creazioni del gioco, non programmi ufficiali. |
| IDX | [Indice storico dell’offerta](https://www.liceocasardi.edu.it/wp-old/) | Conferma congiunta dei tre percorsi. |

## Ricerca ripetibile
`python3 tools/research/catalog.py` (sola libreria standard) interroga Commons per titolo, paginazione limitata e SHA-1 remoto; Openverse per parola chiave; Internet Archive per provenienza e diritti. Query effettive, date, risposte e rimandi in `research/query-log.json`. Le voci B relative al teatro e al patrimonio cittadino sono candidati di contesto, **non** foto verificate della scuola. Openverse e Archive rimandano alla stessa foto: non sono prove indipendenti. Il download Wikimedia dell’originale ha restituito HTTP 429; è stata utilizzata la copia CC0 del deposito d’origine. Il vecchio URL `/old/index.php/menu-top-1/un-po-di-storia` ha risposto 404 nella sandbox.

## Inventario, senza importazione
- `dreamer2664/openday`: clone separato, sparse checkout, `origin/HEAD → main`. Letto il README del precedente explorer; nessun sorgente, asset o geometria copiato.
- `dreamer2664/raccoltacasardi`: API Git Trees in sola lettura, SHA `8dd5f42ba29fa9551e3f2909e86836b4ed16ed54`; risposta non troncata, 190 blob, di cui 83 `.jpg`, 6 `.jpeg`, 5 `.png`. Include duplicati, riferimenti, materiale derivato e codice: **non** sono 94 foto indipendenti verificate.
- Drive: ricerca per nome «Casardi» / «Open Day», due risultati (archivio cartolina e modello GLB v6); nessuno dei due conteggiato come fotografia o misura. File non modificati; nessun identificativo privato distribuito. La ricerca per nome non dimostra che altri materiali non esistano.
- Mapillary, Panoramax, KartaView e OpenAerialMap: **non interrogati**. La raccolta geolocalizzata di viste di accessi, retro e percorsi della sede operativa e la calibrazione di piante reali non rientrano in questa edizione culturale. Non confondere l’omissione con «nessuna copertura». Non si tenta di raggiungere una quota con immagini estranee.

Seconda interrogazione storica: ricerca nominativa nell’indice Advanced Search di Internet Archive con `Barletta` + `liceo / ginnasio / Palazzo degli Studi` e data 1900–1960. Risposta HTTP 200, **0 elementi indicizzati con quell’esatta combinazione**. Non è una prova di inesistenza di altre cartoline. L’originale in Archive ha lo stesso SHA‑1 del file Commons; il raccoglitore ora interrompe l’aggiornamento se la revisione verificata o la licenza cambiano.
