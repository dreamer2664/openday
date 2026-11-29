# Cartolina Casardi · QR senza tunnel · static-qr-1

**Ideazione e creazione: CARLO RELLA.**

**Aggiornamento doppio QR:** Netlify è ora pubblico e verificato su **https://ricevitore.netlify.app/v1/**. Il nuovo pacchetto si chiama **`Cartolina_Casardi_QR_Doppio_GitHub_Netlify_2026-27.zip`**; quello precedente resta conservato. Nessun nuovo upload Netlify è necessario.

Questa è una nuova edizione separata. Non usare i vecchi comandi «Attiva QR Internet»: appartengono alla consegna storica che trasferiva il PNG dal PC tramite tunnel. Il nuovo programma non ha un servizio HTTP, un tunnel o un database.

## Per l’operatore

1. Scarica ed estrai **tutto** `Cartolina_Casardi_QR_Doppio_GitHub_Netlify_2026-27.zip` in una cartella nuova. Non mescolare HTML e avvii di consegne diverse.
2. Apri **`AVVIA_CARTOLINA_QR_STATICO.exe`**, oppure direttamente **`Cartolina_Casardi_PC_e_Telefono.html`**. È disponibile anche `AVVIA_QR_STATICO.cmd`, che apre solo l’HTML; non installa nulla. La compilazione distribuita è Windows x64. Su altri sistemi apri l’HTML completo in un browser aggiornato.
3. Il visitatore crea la cartolina come prima: stile, luogo, nome facoltativo, personaggio, animale, composizione e decorazioni. Non occorre Internet sul PC.
4. Premi **Genera PNG 3000 × 2000**. Si possono scaricare il PNG del PC e il TXT dei crediti. Nella stessa schermata compaiono due QR personali generati localmente: principale GitHub Pages e riserva indipendente Netlify. Contengono lo stesso token su due hosting diversi.
5. Il visitatore scansiona il QR con la fotocamera del telefono. Sul telefono occorre Internet, anche 4G/5G; non occorre la Wi-Fi dello stand. La pagina ricostruisce automaticamente la cartolina, poi offre **Scarica PNG**, **Apri immagine** e, se il browser supporta la condivisione di file, **Condividi / Salva…**.
6. Se il primo hosting non si apre, far scansionare il secondo QR **Riserva indipendente · Netlify**. Non occorre riaprire o ricreare la cartolina. Se necessario usa **Ingrandisci QR** oppure **Ingrandisci QR di riserva**, aumenta la luminosità del monitor e lascia il bordo bianco libero. I test di decodifica sono sintetici, non una certificazione di ogni fotocamera/display.
7. Alla fine premi **Ho finito · Nuova cartolina**. Nome, PNG e QR vengono rimossi dall’interfaccia del PC, comprese le copie nel riquadro ingrandito. Il link già consegnato **non viene revocato**.

Dopo la generazione del QR il PC non serve più alla ricezione e può essere chiuso. Non significa che il primo caricamento funzioni senza Internet sul telefono: servono HTML, font e risorse dell’hosting. Non è prevista una PWA/installazione o una cache offline garantita.

### Nessun aggiramento delle protezioni

L’EXE non è firmato. Il suo avvio e SmartScreen/antivirus non sono stati eseguiti su Windows nativo: il controllo effettuato è cross-compilazione PE/AMD64 GUI, dipendenze e unit test Linux. Non disattivare antivirus, non ignorare le policy della scuola e non richiedere diritti amministrativi. L’alternativa senza EXE è aprire direttamente il file HTML in un browser.

## Cosa viaggia nel QR

Un URL HTTPS con una ricetta compatta nel frammento dopo `#`, non un’immagine e non un identificatore di database. Il formato v1 contiene versione, revisione del motore/risorse, stile, luogo, tutti i 27 campi di aspetto, animale/variante/posa, nome UTF-8 normalizzato, posizione/scala del personaggio, targhetta con percorso e fino a sei sticker **ordinati** con posizione/dimensione/rotazione. Il decoder ha whitelist e limiti espliciti. Non usa decompressione o JavaScript proveniente dal QR.

Bit field senza perdita + UTF-8 + CRC32, base64url senza padding. Stato massimo 166 byte / 222 caratteri di token. CRC32 rileva errori accidentali, **non** autentica, cifra o rende segreto il contenuto. La revisione abbreviata non sostituisce i manifesti SHA-256.

| Caso sintetico sulla base URL primaria effettiva | URL | QR Q | Moduli |
|---|---:|---:|---:|
| Default senza nome/decorazioni | 94 caratteri | versione 8 | 49 |
| Esempio rappresentativo fissato | 101 | versione 8 | 49 |
| Tutti i dettagli e nome 28 × À | 209 | versione 13 | 69 |
| Tutti i dettagli e nome 28 × 😀 | 284 | versione 15 | 77 |

Quiet zone bianca di quattro moduli per lato. La matrice massima primaria richiede 340 × 340 px a quattro pixel/modulo; l’interfaccia PC mostra fino a 440 px e offre l’ingrandimento. Il codice accetta basi hosting fino a 127 caratteri e rifiuta URL oltre 350: il limite aggiuntivo è stato provato nel vero generatore SVG (Q17 / 85 moduli), non presentato come un indirizzo Netlify pubblicato.

## Qualità: cosa resta e cosa non si promette

Si riutilizzano **gli stessi byte** di motore sprite, renderer, composizione, editor, font incorporati e immagini della consegna `66c0471`. Nessuna ulteriore ricompressione degli sfondi, nessuna riduzione del PNG, nessuno screenshot dell’interfaccia, nessun watermark aggiunto. L’immagine esportata resta 3000 × 2000, 300 dpi nei metadati; lo stile NES è nativo 600 × 400 ingrandito ×5 senza interpolazione. Restano ombre, grana deterministica, animali, accessori, targhetta, scala/posizione personalizzata, ordine e trasformazioni degli sticker. Rimangono i crediti e i testi di licenza nel PNG e nel TXT.

**Non viene trasferito il file binario del PC.** Il telefono ricompone la scena. I test confrontano i pixel con l’originale nello **stesso motore browser**; Chromium, Firefox e WebKit non producono tutti gli stessi pixel fra loro. Rasterizzazione, fallback per emoji/ideogrammi fuori dai font incorporati e protezioni privacy possono variare. Non viene promessa identità binaria o pixel-per-pixel tra ogni PC e ogni telefono. La fotografia storica Casardi e le risoluzioni native degli originali non diventano acquisizioni fotografiche a risoluzione maggiore.

## Privacy e durata: differenze sostanziali rispetto al vecchio trasferimento

- Il frammento non viene incluso nella richiesta HTTP della pagina dall’app/browser. Nelle prove di rete non sono presenti nome o token nelle richieste dell’app.
- Nessun account del visitatore, database, backend, upload del PNG, analytics dell’app, cookie o persistenza del progetto. I file PNG/TXT sono creati nella memoria del browser e scaricati per scelta del visitatore.
- Questo non rende il link segreto: chi lo possiede può ricostruire la cartolina finché la revisione è pubblicata. Può essere conservato da cronologia, scanner, copia/incolla o applicazioni di messaggistica. Evitare cognomi/contatti/dati superflui.
- **Niente scadenza automatica dopo dieci minuti e niente revoca per singola cartolina.** Nuova cartolina pulisce solo il PC. Per una revoca individuale servirebbe un sistema diverso, non presente qui.
- Gli hosting ricevono le normali informazioni di connessione, incluso l’IP. Netlify Free aggiunge il proprio script/frame del badge. Il sito reale è stato verificato: la CSP esistente blocca gli inline del riquadro del badge, con avvisi conservati; nessuna policy è stata allentata né inserito codice per nasconderlo. PNG/TXT e pulsanti restano utilizzabili, senza watermark nel Canvas. Nessuna scrittura cookie/storage osservata nei flussi collaudati.

## Hosting e riserva

Ricevitore primario previsto: `https://dreamer2664.github.io/cartolina-casardi-ricezione/v1/`.
Il rapporto di pubblicazione indica se l’HTTPS anonimo e i download reali sono stati verificati: un URL scritto nella configurazione non prova da solo l’avvenuta pubblicazione. La pagina senza `#codice` spiega che manca il QR; non mostra una cartolina personale generica.

Repository dedicato: `dreamer2664/cartolina-casardi-ricezione`. Sorgenti e integrazione rimangono in `dreamer2664/openday`, **branch `cartolina`**, cartella `v1/casardi_postcard/`. Il sito Pages esistente di `openday` (`main:/docs`, gioco EIPASS) non va riconfigurato.

**Netlify è attivo e verificato** su `https://ricevitore.netlify.app/v1/`: accesso anonimo, 13 casi PNG HD/TXT in Chromium/Firefox/WebKit, tutte le altre origini HTTP vietate. Non carica dipendenze da GitHub, CDN o dal PC. Il nuovo `STATIC_QR_CONFIG.json` include la riserva reale. I programmi già scaricati non si aggiornano da soli: per i due QR usare il nuovo pacchetto.

Due hosting non sono failover automatico prima che l'HTML carichi. Il secondo QR è disponibile già sul PC; i collegamenti di recupero nelle pagine mantengono lo stesso token. Il routing di Netlify già punta al primario. Il motore e gli asset `/v1/` non sono cambiati.

**Limite WebKit osservato:** un precedente tentativo completo e un'indagine mirata hanno rilevato un rifiuto intermittente dei font non ancora pronti, senza richieste HTTP fallite; Riprova ha recuperato. Il successivo test completo ha superato tutti i 13 casi senza retry. Non viene dichiarata risolta la causa o provato un iPhone fisico. Dettagli e primi FAIL sono conservati in `docs/test-results/static-qr-netlify-*`.

### Gratuità e quote, non disponibilità illimitata

Fonti ufficiali: [limiti Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), [crediti Netlify](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/), [piani credit-based](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/).

- GitHub Pages per repository pubblici: sito massimo 1 GB, banda **100 GB/mese soft**, limiti di build/uso; non SLA illimitato.
- Nuovo piano Netlify Free credit-based: **300 crediti/mese hard cap**, senza ricarica automatica a pagamento. Un deploy di produzione riuscito costa 15 crediti, 1 GB di banda 20 crediti, 10.000 richieste 2 crediti. Esaurimento: possono essere sospesi **tutti i progetti del team**, non solo questa copia. Il piano effettivo del proprietario/altre risorse del team non è accessibile in questa sessione.
- Dopo un solo deploy, 285 crediti corrispondono al massimo a 14,25 GB **solo di banda**, prima di richieste, altri deploy e uso degli altri progetti. Dimensioni e risorse effettivamente scaricate sono nei nuovi report; non si promette un numero garantito di visitatori. Riaperture e cache influenzano i consumi.
- Nessun dominio acquistato, carta/upgrade, funzione serverless, form o database richiesti. Il nuovo badge dei progetti Free pubblici va rispettato/verificato; non si richiede un piano a pagamento per nasconderlo.

## Manutenzione e riproducibilità

Non sono operazioni per l’operatore dello stand. Da un checkout `cartolina` completo:

```text
cd v1/casardi_postcard
python3 scripts/build_static_qr.py --site /cartella/ricevitore
node scripts/static_qr_codec_test.cjs
python3 scripts/static_qr_scan_test.py
python3 scripts/static_qr_integrity.py --baseline /percorso/ZIP_66c0471.zip --site /cartella/ricevitore
python3 scripts/build_static_launcher.py --go /percorso/go
```

Il builder legge i dati/font approvati dall’HTML completo già nel repository e rifiuta cambi del fingerprint congelato. `scripts/build_standalone.py` delega al builder statico quando esiste `STATIC_QR_CONFIG.json`, invece di reinserire il bridge storico. Non sovrascrivere `/v1/` cambiando renderer, font, schema o asset: pubblicare una nuova revisione/percorso mantenendo leggibili i QR già consegnati. Non eliminare i testi di licenza.

QA browser: servire la cartella del ricevitore con un server HTTP **solo di laboratorio**, poi usare `scripts/static_qr_browser_test.py --part sender|receiver|failures`. Quel server non è parte del programma distribuito, non espone il PC allo stand e non è usato dai telefoni. I report distinguono laboratorio, HTTPS pubblico, fixture e test non eseguiti. Richiedono Node/Python, Playwright con browser/librerie e pacchetti QA; l’utente finale non deve installarli.

Le consegne storiche rimangono recuperabili dal commit immutabile `66c047111ad9f406c61bdd0542e8c2b0f3373860` e dal vecchio ZIP. Non riutilizzare il vecchio EXE con HTML di un’edizione diversa. **Il problema di trascinamento Android/Arena resta non dichiarato risolto**; nessuna ulteriore prova viene richiesta all’utente.
