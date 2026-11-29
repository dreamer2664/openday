# Note architetturali

## Percorso / scena

Il livello è un blockout Three.js modulare (`js/world.js`, logica `js/main.js`): spazio esterno, facciata a due livelli, atrio, corridoio centrale, sei aule-tipo per piano e scala a gradini tra i due livelli. Il percorso scala/aula è continuo e raggiungibile a piedi. L'interazione col portone usa una breve transizione al vestibolo adiacente; uscita e ingresso sono contestuali. R riavvia la passeggiata.

## Ipotesi dichiarate

La fonte ufficiale conferma due piani e ingresso principale. L'ispezione di panorami Street View multi-punto ha fornito riferimenti esterni su intonaco chiaro, zoccolo lapideo, finestre, alberature, siepi e un ingresso laterale; la vista diretta del portone principale non era disponibile. Il dossier secondario integra alcuni tratti del fronte, senza sostituire rilievi o planimetrie. La distribuzione dei locali, la posizione della scala, la lunghezza dei corridoi, l'arredo e il collegamento verticale del prototipo sono **blockout ipotetici di gameplay**, non un rilievo dell'edificio. Le stanze non documentate sono presentate come aule generiche e non etichettate come laboratori/biblioteca/Aula Magna autentici.

## Interazioni / movimento

- WASD o frecce: camminare; mouse: visuale (pointer lock); E: interagire; Esc: rilasciare il puntatore; R: reset.
- Porte delle aule hanno stato aperto/chiuso e battente animato; pareti e soglie impediscono di attraversare una porta chiusa. Arredi di base ostacolano il giocatore.
- Scala a gradini e corrimani; l'altezza camera sale/scende lungo il tracciato e il piano cambia al pianerottolo, senza teletrasporto.
- Controlli touch per movimento e interazione su schermi stretti.
- Rendering WebGL a risoluzione interna ridotta, senza antialias, per ingrandimento pixelato.

## Limiti noti

La geometria non è un rilievo metrico né una ricostruzione completa; alcune pareti e connessioni sono semplificate. Le collisioni sono volumi AABB leggeri, non un motore fisico generale. Non sono inclusi dettagli autentici degli ambienti non documentati. Il percorso principale è stato verificato con la suite browser automatizzata (`npm run qa:pixel`); rimangono da provare dispositivi fisici, le quote dimensionali e la vista frontale diretta dell'ingresso principale. L'ispezione Street View ha documentato più punti esterni adiacenti, non un rilievo completo del lotto.
