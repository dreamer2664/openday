# Note architetturali — Pixel Casardi Explorer

## Percorso e scena

L’Explorer è una scena Three.js autonoma dal gioco 2D. La facciata e il contesto esterno sono un blockout 8-bit guidato da viste pubbliche: ingresso centrale, ali laterali, finestre, fascia rossa, marciapiede, alberature/recinzione e una corte con campi stilizzati. L’impronta generale è stata confrontata con schermate satellitari e un way OpenStreetMap, ma le dimensioni e il retro restano schematici.

La scena giocabile collega esterno, ingresso, atrio/corridoio, due livelli, porte e stanze-tipo; l’interazione usa un portone apribile, ante animate e una scala a gradini percorribile senza teletrasporto. Il percorso di ingresso/uscita è continuo; la telecamera segue il giocatore in prima persona. Su schermi stretti sono disponibili pad virtuale e pulsante E.

## Ipotesi dichiarate e accuratezza

Le immagini consultate confermano soprattutto i tratti generali dei prospetti esterni e l’esistenza di una corte con aree sportive; OSM riporta un edificio scolastico con copertura piana ma non è un rilievo certificato. Non è disponibile una planimetria as-built attendibile. È stata reperita una planimetria ufficiale del primo piano (2021), redatta durante lavori di messa in sicurezza dell’atrio: informa la struttura generale a U, Aula Magna/esedra, aule, uffici e scale, ma documenta percorsi e accessi temporanei e non fornisce quote affidabili. La scena mantiene quindi una semplificazione di gameplay, non una trascrizione metrica. Scala concreta, atrio giocabile, partizioni, porte interne e collegamento fra i piani sono ipotesi o semplificazioni. Una stanza usa un allestimento d’ensemble stilizzato ispirato a una foto ufficiale del 2023 (sedie, leggii, armadi vetrati e finestre alte); la foto non localizza la stanza nella pianta né ne dimostra la funzione permanente. Le altre aule restano generiche. Dettagli e limiti delle fonti sono in `docs/RESEARCH_SOURCES.md`.

## Geometria e rendering

- Texture pixel-art e palette generate localmente via canvas; nessun asset, font o script da CDN.
- Le forme statiche costruite da box vengono aggregate in geometrie per materiale al termine del build; gruppi e battenti che devono muoversi restano mesh dinamiche.
- Renderer senza antialias e con risoluzione interna ridotta per mantenere l’aspetto pixelato e contenere il costo del rendering; la resa/performance varia tra hardware e browser.
- Il soffitto del piano superiore è un elemento generico del blockout, non una caratteristica documentata dell’edificio.
- Collisioni leggere basate su rettangoli AABB e confini di movimento; non è un motore fisico generale.

## Controlli e QA

- WASD / frecce: movimento; mouse: sguardo con pointer lock; E o click: interazione; Esc: rilascia il puntatore; R: reset.
- Touch: pad direzionale, pulsante E e trascinamento per ruotare la visuale.
- `npm run qa:pixel`: Chromium headless/WebGL con SwiftShader, percorso desktop completo e verifiche touch/responsive.
- `npm run qa`: suite di regressione del gioco 2D preesistente; i sorgenti 2D non sono stati modificati.

Esito verificato e limiti hardware: `docs/TEST_REPORT.md`. Screenshot di confronto salvati sotto `docs/screenshots/baseline/` e `docs/screenshots/final/`.
