# Netlify attivo e nuova edizione con due QR — Cartolina Casardi

**Ideazione e creazione: CARLO RELLA.**

## Esito

**Il sito comunicato dal proprietario è pubblico e il download reale è verificato.** Netlify non è più una copia soltanto preparata. Il nuovo pacchetto PC mostra due QR personali con lo stesso stato: GitHub Pages e Netlify. Entrambi funzionano dopo reset e chiusura del creatore. Nessun tunnel, backend, database, account del visitatore o Wi-Fi condivisa.

Non serve un altro upload Netlify, installare un'app sul telefono o comunicare credenziali. Il piano/consumo del pannello privato non è stato ispezionato. Le indicazioni pubbliche del provider riportano `free`; non sono prova della quota residua del team.

## Collegamenti e file

- **[Nuovo pacchetto Windows con entrambi i QR — 19.3 MB](https://raw.githubusercontent.com/dreamer2664/openday/refs/heads/cartolina/Cartolina_Casardi_QR_Doppio_GitHub_Netlify_2026-27.zip)**.
- [Solo HTML completo aggiornato — 24,9 MB](https://raw.githubusercontent.com/dreamer2664/openday/refs/heads/cartolina/Cartolina_Casardi_QR_Doppio_PC_e_Telefono.html). Scaricarlo, non aprirlo come codice nel visualizzatore GitHub.
- **[Cartolina dimostrativa Netlify, senza nome](https://ricevitore.netlify.app/v1/#ASFXEA4AAAAAAAAQDICAbMAAAACeQcIT)**.
- [Stessa dimostrazione sul primario GitHub](https://dreamer2664.github.io/cartolina-casardi-ricezione/v1/#ASFXEA4AAAAAAAAQDICAbMAAAACeQcIT).
- Sito Netlify: https://ricevitore.netlify.app/. Il percorso effettivo dei QR è `/v1/#CODICE`. Senza codice la pagina spiega che manca il QR: è normale.
- [Prove e delta sorgente compatto](https://raw.githubusercontent.com/dreamer2664/openday/refs/heads/cartolina/Prove_attivazione_Netlify_Casardi.zip), non lo ZIP dell'applicazione; [SHA-256](https://raw.githubusercontent.com/dreamer2664/openday/refs/heads/cartolina/Prove_attivazione_Netlify_Casardi.zip.sha256).
- [Sorgenti e risultati](https://github.com/dreamer2664/openday/tree/cartolina/v1/casardi_postcard), sempre nel branch `cartolina`.

Questi collegamenti documentali seguono il branch. La ricevuta finale di pubblicazione fornisce gli URL immutabili al commit; il download consegnato in chat è fissato a quel commit, non solo al branch.

## Uso sul PC dello stand

1. Estrarre tutto **`Cartolina_Casardi_QR_Doppio_GitHub_Netlify_2026-27.zip`** in una cartella nuova, separata dalle versioni precedenti.
2. Aprire `AVVIA_CARTOLINA_QR_STATICO.exe` oppure direttamente `Cartolina_Casardi_PC_e_Telefono.html`, entrambi dentro la cartella estratta. L'avvio alternativo `AVVIA_QR_STATICO.cmd` apre solo l'HTML.
3. Creare la cartolina come prima e premere **Genera PNG 3000 × 2000**. Compaiono **Principale · GitHub Pages** e **Riserva indipendente · Netlify**.
4. Far scansionare il primo QR. Se il primo hosting non si apre, usare il secondo. Entrambi hanno il proprio pulsante di ingrandimento; lasciare libero il bordo bianco.
5. Sul telefono scegliere **Scarica PNG** oppure **Apri immagine**. I comportamenti Galleria/Foto e condivisione dipendono dal browser. Alla fine premere **Ho finito · Nuova cartolina** sul PC.

**I vecchi programmi non si aggiornano da soli.** Il precedente ZIP statico conserva un solo QR, quello storico con tunnel rimane recuperabile. Per i due QR usare espressamente il nuovo file sopra. Il telefono deve avere Internet; il PC può lavorare offline e non deve restare aperto dopo la generazione del QR.

## Verifiche realmente eseguite

| Prova | Esito |
|---|---|
| Accesso Netlify anonimo | HTTPS pubblico senza login, password o cookie del proprietario |
| Integrità Netlify | **58 file pubblici** verificati; HTML confrontato separando soltanto le note aggiunte dal provider. Tre metadati di deploy non sono esposti, come previsto |
| Netlify reale | **13 casi di PNG HD e TXT**, Chromium/Firefox/WebKit, ogni altro origin HTTP incluso GitHub vietato; nessuna risposta del sito simulata |
| Layout Netlify | **21 viewport**, 320–1440 px; assenza di overflow orizzontale e pulsante PNG non ostruito |
| Primario reale | **61 file byte-verificati e 13 PNG HD** sui tre motori; routing aggiornato alla riserva |
| Nuovo ZIP finale, flusso completo | **6 creazioni offline reali → 12 ricezioni HTTPS sui due hosting**, con creatore resettato e chiuso prima della ricezione |
| Due QR effettivi | **36 decodifiche ZXing** di pannelli ordinari, ingranditi e stati massimi; i due token coincidono |
| Stato massimo | Primario 284 caratteri, QR Q15/77 moduli; Netlify **257 caratteri, Q14/73 moduli**; lettura sintetica a viewport 320 e 1366 px nei tre motori |
| Recupero fra hosting | Errore di sfondo primario iniettato intenzionalmente, link reale alla copia Netlify, popup e download del PNG con lo stesso codice |
| Regressioni locali sull'HTML finale | Sender PASS 11.24 s; ricevitore **36 PNG HD** PASS 109.59 s; errori/recuperi PASS 26.5 s |
| Archivi finali estratti | **6 creatori offline + 6 ricezioni dalla copia indipendente in fixture**, tre motori, PASS 45.45 s. Distinto dai test su Netlify reale |
| Ricostruzione durabile fresca | **820 file sorgente verificati**, nessun mancante, HTML/sito rigenerati con gli hash finali; EXE scaricato e verificato, non eseguito |

Codec ricontrollato: 10.000 round-trip, 1.328 alterazioni di un bit rifiutate e 10.000 payload avversari con CRC valido; ulteriori 16 decodifiche sintetiche delle fixture originali. Non si sommano come casi distinti le ripetizioni candidate/finali dello stesso scenario.

In tutte le 12 ricezioni del flusso finale i **pixel coincidono con il proprio creatore nello stesso motore**. L'identità binaria si verifica in 8 casi su 12 ed è registrata separatamente: **non viene promessa identità binaria o di pixel fra browser diversi**.

## Cosa è cambiato e cosa è preservato

- Configurazione del creatore: riserva reale `https://ricevitore.netlify.app/v1/`.
- Pulsante **Ingrandisci QR di riserva**, stesso dialogo del principale, e margine di scorrimento dei pannelli QR. Nessuna modifica alla logica di trascinamento/editor.
- Guide, test, confezionamento e prove aggiornati.
- **473 asset originali**, renderer, sprite, composizione, editor, CSS principale, font/dati incorporati, crediti e launcher conservati.
- **Tutti i 52 file sotto `/v1/`** del ricevitore rimangono byte-identici alla prima pubblicazione. Sul repository dedicato sono cambiati solo `routing.json`, `README.md`, `MANIFEST.json`; commit `e1e62492fe7f8106770a9c4dacf4835047a70c3a`.
- Su Netlify l'applicazione già pubblicata non è stata ridistribuita o alterata dall'agente: il routing esistente già indica il primario. Nessun nuovo intervento del proprietario richiesto.
- Vecchi archivi/root HTML e sito EIPASS restano distinti. La pubblicazione sorgente è un push normale solo su `cartolina`; la ricevuta finale verifica gli altri branch e Pages `main:/docs`.

## Osservazioni e limiti, senza nascondere i FAIL

1. **Font WebKit:** un primo collaudo Netlify ha rifiutato l'ultimo caso per font non ancora pronti. Un'indagine su otto aperture ha osservato sette successi immediati e un rifiuto, senza richieste HTTP fallite; **Riprova** ha recuperato. I successivi 13 casi Netlify e 12 casi finali doppio-host sono riusciti senza retry. **La causa dell'intermittenza non è dichiarata risolta.** È stato corretto il comportamento della documentazione, non alterato il renderer per nascondere l'errore.
2. **Badge Netlify:** il provider aggiunge uno script HUD e talvolta un commento all'HTML. La CSP esistente rifiuta gli inline del suo iframe, generando avvisi conservati nei report. Nessuna CSP allentata, nessun codice per rimuovere il badge, nessun upgrade a pagamento. PNG, TXT e pulsanti sono stati verificati sul sito effettivo; il Canvas non esporta uno screenshot della pagina.
3. **Prima lettura QR di riserva fallita nel laboratorio:** lo screenshot parziale era coperto in basso dalla barra fissa dei comandi, non una prova di encoder corretto o scorretto. Sono conservati immagine e FAIL. Aggiunti ingrandimento della riserva e margine di scorrimento; i test centrano esplicitamente i pannelli e leggono anche i dialoghi. Tutte le 36 letture finali riescono. Non è un collaudo di fotocamera fisica.
4. **Nessun failover prima del primo HTML:** se GitHub non risponde, il JavaScript della sua pagina non può aiutare. Si scansiona il QR Netlify già visibile sul PC. Un link interno di recupero funziona soltanto dopo il caricamento della pagina.
5. **Privacy/durata:** stato e nome facoltativo sono nel frammento; non sono cifrati. Nessun database o upload del PNG. I link non scadono dopo dieci minuti e non sono revocati da Nuova cartolina. Cronologia/scanner o chi riceve il link possono conservarli; gli hosting vedono le normali informazioni di connessione, incluso IP.
6. **Dispositivi non provati:** nessuna esecuzione Windows nativa, SmartScreen/antivirus, fotocamera/telefono fisico o condivisione nativa certificata. EXE non firmato; non disattivare protezioni, usare eventualmente l'HTML diretto. Il vecchio difetto Android/Arena non viene dichiarato risolto.

## Gratuità

Nessun acquisto, piano a pagamento, dominio, funzione serverless, tunnel o database è stato attivato. Il provider dichiara pubblicamente il livello `free`; **pannello privato e quota residua non sono stati aperti**. Il Free credit-based documentato ha 300 crediti/mese con limite rigido; un deploy riuscito consuma 15 crediti, banda 20/GB, richieste 2/10.000. I controlli HTTPS consumano il normale traffico del sito, ma non hanno richiesto un nuovo deploy Netlify. Esaurire la quota può sospendere tutti i progetti del team. Non si promettono banda o visitatori illimitati.

Fonti: [piani](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/), [consumi](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/), [visibilità](https://docs.netlify.com/manage/security/secure-access-to-sites/project-visibility/), [badge](https://docs.netlify.com/manage/projects/powered-by-netlify-badge/).

## Hash e riproducibilità

| File | Byte | SHA-256 |
|---|---:|---|
| Nuovo ZIP doppio QR | 19308350 | `e3e8c8920fbb221974341cdb2ea26d7b8f68dbc619e465644300743f8757593d` |
| HTML completo doppio QR | 24887621 | `1d4787bb43b284288924469bfaf26053325bdc3d4891959252617412da6ea063` |
| Launcher statico, invariato | 1911808 | `d577e77d3ce9e6fc687cff75915741b54ebf72fc572aa3ec03c564652dea28ba` |
| Delta sorgente/prove Netlify | 421064 | `424ff3201b0e66b715f0072b82c95421c4738565cd267ecaa9d2a8eaee4a35e4` |

[SHA-256 dello ZIP Windows](https://raw.githubusercontent.com/dreamer2664/openday/refs/heads/cartolina/Cartolina_Casardi_QR_Doppio_GitHub_Netlify_2026-27.zip.sha256). Report dettagliati in `docs/test-results/static-qr-netlify-*.json`, `static-qr-dual-public.json`, `static-qr-dual-laboratory-notes.json`; screenshot in `docs/screenshots-static-qr/`.

Il delta compatto si ricostruisce con il vecchio ZIP storico e il precedente delta primario; include `ricostruisci_doppio_QR.py` e manifesti. La ricostruzione effettivamente rieseguita non viene contata come una nuova esecuzione dei test browser/Go. La ricevuta `Verifica_ricostruzione_Doppio_QR_Casardi.json` ne conserva gli input e gli hash.
