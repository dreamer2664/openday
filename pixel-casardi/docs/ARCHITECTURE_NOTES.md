# Note architetturali

## Percorso / scena

Il livello è un blockout Three.js leggero e modulare (`js/world.js`, logica `js/main.js`): spazio esterno con marciapiede e facciata a due livelli; ingresso/atrio; corridoio centrale; sei aule-tipo per piano; rampa/scala visualmente composta da gradini e collegamento al pianerottolo superiore. La topologia è collegata, con piano terra e primo piano raggiungibili senza teletrasporto. Uscita e ingresso sono punti contestuali; R riavvia la passeggiata.

## Ipotesi dichiarate

La fonte ufficiale conferma due piani e ingresso principale. Il dossier secondario riporta alcuni tratti del fronte e l'insufficienza di planimetrie affidabili. La distribuzione dei locali, la posizione della scala, la lunghezza dei corridoi, l'arredo e il collegamento verticale del prototipo sono **blockout ipotetici di gameplay**, non un rilievo dell'edificio. Le stanze non documentate sono presentate come aule generiche e non etichettate come laboratori/biblioteca/Aula Magna autentici.

## Interazioni / movimento

- WASD o frecce: camminare; mouse: visuale (pointer lock); E: interagire; Esc: rilasciare il puntatore; R: reset.
- Porte delle aule hanno stato aperto/chiuso e battente animato; la collisione della soglia è aperta solo quando la porta è aperta.
- Scala a gradini con variazione di quota guidata lungo il tracciato e passaggio automatico tra i piani al pianerottolo.
- Controlli touch per movimento e interazione su schermi stretti.
- Rendering WebGL a risoluzione interna ridotta, senza antialias, per ingrandimento pixelato.

## Limiti noti

La geometria non è un rilievo metrico né una ricostruzione completa; alcune pareti e connessioni sono semplificate. Le collisioni sono vincoli di movimento per zona, non un motore fisico generale. Non sono inclusi dettagli autentici degli ambienti non documentati. Verificare manualmente in browser i percorsi, soprattutto scala e accesso alle aule, prima di considerare il test end-to-end superato.
