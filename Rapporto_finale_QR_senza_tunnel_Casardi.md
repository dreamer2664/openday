> **Aggiornamento successivo:** Netlify è ora attivo e verificato. Il nuovo pacchetto mostra entrambi i QR; vedere [Attivazione Netlify e doppio QR](Attivazione_Netlify_e_Doppio_QR_Casardi.md). Il rapporto qui sotto conserva lo stato della prima consegna primaria, quando la riserva era ancora da pubblicare.

# Cartolina Casardi — edizione QR senza tunnel

## Esito, senza confondere ciò che è pronto con ciò che manca

**L’edizione primaria è implementata, pubblicata su HTTPS e collaudata.** Il PC genera il QR senza rete; il telefono carica le risorse da GitHub Pages e ricostruisce automaticamente il PNG. Il PC non serve più dopo la generazione del collegamento. Nessun tunnel, database, backend o account del visitatore.

**La riserva Netlify è preparata e collaudata come copia indipendente, ma non è pubblicata.** Manca il solo passaggio esterno su account/piano/visibilità del proprietario, descritto sotto. Non viene mostrato un secondo QR fittizio.

Non dichiaro un collaudo su Windows nativo o telefoni/fotocamere fisici. Non dichiaro risolto il vecchio difetto Android/Arena. I risultati di laboratorio e di HTTPS reale sono separati e riproducibili.

**Ideazione e creazione: CARLO RELLA.** Attribuzione mantenuta nel creatore e nella ricezione; crediti e licenze dei materiali restano distinti.

---

## 1. Link effettivi e download verificati

### Per usare la nuova edizione

- **[Scarica il nuovo pacchetto Windows — ZIP, 19,3 MB](https://raw.githubusercontent.com/dreamer2664/openday/4251bc683554c25a36a0309205905ccc361a6366/Cartolina_Casardi_QR_Statico_2026-27.zip)**.
- [Solo HTML completo — 24,9 MB](https://raw.githubusercontent.com/dreamer2664/openday/4251bc683554c25a36a0309205905ccc361a6366/Cartolina_Casardi_QR_Statico_PC_e_Telefono.html): scaricarlo e aprirlo in un browser, non nell’anteprima del codice di GitHub o di un allegato.
- **[Esempio di ricezione già funzionante, senza nome personale](https://dreamer2664.github.io/cartolina-casardi-ricezione/v1/#ASFXEA4AAAAAAAAQDICAbMAAAACeQcIT)**.
- [Sito di ricezione](https://dreamer2664.github.io/cartolina-casardi-ricezione/). Senza il codice dopo `#`, il ricevitore spiega che manca il QR; non inventa una cartolina.

### Per la riserva e la manutenzione

- **[Copia completa per Netlify — ZIP, 16,5 MB](https://raw.githubusercontent.com/dreamer2664/openday/4251bc683554c25a36a0309205905ccc361a6366/Ricevitore_Casardi_Netlify_pronto.zip)**. È un archivio pronto alla pubblicazione, **non** la prova che un sito Netlify sia già attivo.
- [Sorgenti e integrazione, branch `cartolina`](https://github.com/dreamer2664/openday/tree/cartolina/v1/casardi_postcard).
- [Commit dell’implementazione e degli archivi verificati: `4251bc6`](https://github.com/dreamer2664/openday/commit/4251bc683554c25a36a0309205905ccc361a6366).
- [Repository pubblico separato del ricevitore](https://github.com/dreamer2664/cartolina-casardi-ricezione), pubblicazione congelata `fc171e6b8213531f254874239629b31c57177f58`.
- [Guida operatore](https://github.com/dreamer2664/openday/blob/cartolina/Guida_QR_Statico_Casardi.md) · [Passaggio obbligatorio Netlify](https://github.com/dreamer2664/openday/blob/cartolina/Passaggio_Netlify_QR_Statico_Casardi.md).

Gli URL degli archivi qui sopra sono fissati al commit, non soltanto a un branch modificabile. Dopo il push sono stati scaricati **anonimamente**, con confronto dimensione/SHA-256 e controllo CRC degli ZIP. Sono stati verificati anche tutti i 64 blob modificati della pubblicazione sorgente.

---

## 2. Uso allo stand

1. Estrarre **tutto il nuovo ZIP in una cartella separata**. Non sovrapporre consegne diverse.
2. Aprire **`AVVIA_CARTOLINA_QR_STATICO.exe`**, oppure direttamente **`Cartolina_Casardi_PC_e_Telefono.html`**. L’avvio alternativo `AVVIA_QR_STATICO.cmd` apre soltanto quel file.
3. Creare la cartolina come prima e premere **Genera PNG 3000 × 2000**.
4. Far scansionare il QR al visitatore. Se necessario, usare **Ingrandisci QR**. Sul telefono serve Internet, anche una rete mobile indipendente; non occorre la stessa Wi-Fi.
5. La pagina ricostruisce la cartolina e propone **Scarica PNG**, **Apri immagine** e la condivisione di file se supportata. Per Foto/Galleria il comportamento dipende dal browser; restano le alternative di apertura immagine e pressione prolungata.
6. Premere **Ho finito · Nuova cartolina** prima del visitatore successivo.

Il creatore è completo e offline; il ricevitore non è una PWA offline garantita. Il telefono deve caricare le risorse almeno alla prima apertura. Il PNG scaricato è poi un file ordinario del dispositivo.

L’EXE è Windows x64 e non è firmato digitalmente. Non suggerisco di disattivare antivirus o aggirare policy: l’HTML diretto rimane l’alternativa senza eseguibile. Il vecchio `AVVIA_CARTOLINA_WINDOWS.exe` appartiene all’edizione con servizio: **non è l’avvio del nuovo ZIP**.

## 3. Architettura realmente realizzata

```text
PC: creatore completo locale
  └─ export acquisisce lo snapshot job() già usato per il PNG
       ├─ PNG locale, con metadati e crediti originali
       └─ bit field + UTF-8 + CRC32 → base64url → QR SVG locale

Telefono: https://…/v1/#ricetta
  ├─ HTML/CSS/JS e tre font dello stesso hosting
  ├─ soltanto lo sfondo/stile scelto e le decorazioni usate
  └─ renderer originale → PNG 3000 × 2000 + TXT crediti
```

Il frammento contiene l’intera ricetta: stile, luogo, tutti i **27 campi di aspetto**, nome normalizzato, animale/variante/posa, posizione e scala del personaggio, targhetta con percorso/simbolo/finitura/posizione e fino a **sei sticker ordinati** con coordinate, dimensione e rotazione.

Non si salva un record sul server, non si carica il PNG e non si chiede il file al PC. Il QR è personale nel contenuto, **non è un identificatore della persona**: scelte identiche possono produrre lo stesso link.

La nuova applicazione non usa il bridge del vecchio servizio. Il nuovo launcher è un programma separato: apre un URL `file://` tramite l’API Windows ed esce. Non avvia listener HTTP, polling, Cloudflare o processi di servizio. Il vecchio EXE non è stato semplicemente ribattezzato o dichiarato “senza server”: è conservato nell’edizione storica, mentre il nuovo binario ha sorgenti e collaudi propri.

## 4. Riuso e integrità, non riscrittura del progetto

Confronto diretto con lo ZIP immutabile della produzione `66c0471`:

- **473 asset originari byte-identici**.
- `sprites.js`, `render.js`, `composition.js`, editor di composizione e CSS originali **byte-identici**.
- Intero payload incorporato del creatore e tre font originali conservati.
- Nel ricevitore: **40 file immagine** — 24 sfondi/stili e 16 varianti sticker — e tre font separati dagli stessi byte incorporati, **senza ulteriore ricompressione**.
- Nel JavaScript del creatore solo tre integrazioni circoscritte: pulizia del QR quando cambia il lavoro, inizializzazione del generatore statico, pubblicazione dello **snapshot catturato per l’export** invece del file al vecchio servizio.
- Crediti LPC, font, fotografie, logo e decorazioni, testi di licenza, metadati PNG e TXT conservati. Il credito **CARLO RELLA** rimane distinto dalle attribuzioni dei materiali.

File aggiunti: codec/schema congelato, generatore QR locale con libreria MIT vendorizzata, pagina mobile di ricezione, builder statico, nuovo launcher, packaging e test. `build_standalone.py` delega al builder statico in questa edizione, evitando di reinserire per errore il bridge storico.

La costruzione del ricevitore è ripetibile e ha restituito esattamente i file pubblicati, manifesto incluso, anche dopo l’inizializzazione del repository. I builder escludono esplicitamente `.git` dagli archivi e dai manifesti.

È stata eseguita anche una **ricostruzione fresca dal vecchio ZIP e dall’archivio compatto durabile**: rigenerati HTML e sito con gli stessi hash, recuperato il nuovo launcher dal commit pubblico verificandone l’hash senza eseguirlo, **806 file sorgente verificati**, nessun mancante. Questa prova di ricostruzione non viene contata come un’altra esecuzione dei test Go/browser.

## 5. Qualità: il limite importante da non nascondere

Il telefono **ricostruisce**: non riceve il medesimo file binario del PC. Dimensioni, scelte, risorse, ombre, grana, composizione, animali, targhetta e sticker sono mantenuti. PNG **3000 × 2000**, metadati **300 dpi**, NES nativo **600 × 400 ingrandito ×5 senza interpolazione**. Nessun nuovo watermark e nessuna cattura della schermata.

**I pixel coincidono con l’originale nello stesso motore browser nei casi collaudati. Non coincidono necessariamente tra browser diversi.** Chromium, Firefox e WebKit hanno prodotto hash diversi fra loro. Rasterizzazione, antialiasing, fallback per emoji/ideogrammi fuori dai font incorporati e protezioni privacy possono variare. Non attribuisco una presunta “percentuale di perdita di qualità” alla semplice percentuale di pixel differenti.

Non è stata aumentata artificialmente la risoluzione nativa delle fonti: ad esempio la foto storica Casardi resta quella documentata, non una nuova acquisizione fotografica a 3000 pixel. Questa è una proprietà della base conservata, non un peggioramento introdotto dal nuovo trasporto.

## 6. Formato e densità QR misurati

Formato v1, revisione del motore/risorse `2157100e`; bit field senza perdita e UTF-8, senza decompressione. Decoder con whitelist, limiti di lunghezza, intervalli, controllo UTF-8 e CRC32. **CRC e revisione abbreviata non sono firma, autenticazione o cifratura.**

| Configurazione di prova, base primaria effettiva | Stato | URL | QR Q | Moduli |
|---|---:|---:|---:|---:|
| Default | 24 byte | 94 caratteri | v8 | 49 |
| Rappresentativa fissata | 29 | 101 | v8 | 49 |
| Tutti i dettagli, 28 × À | 110 | 209 | v13 | 69 |
| Tutti i dettagli, 28 × 😀 | 166 | 284 | v15 | 77 |

Token massimo **222 caratteri**. Bordo bianco di **quattro moduli per lato**. La matrice primaria massima occupa 340 × 340 px a quattro pixel/modulo; il riquadro PC arriva a 440 px e offre l’ingrandimento.

Provato anche il limite ammesso della configurazione: base HTTPS fino a 127 caratteri, URL completo **350 caratteri**, QR Q17/85 moduli. È una prova sintetica del vero generatore SVG, **non** un URL Netlify realmente pubblicato. URL non HTTPS, credenziali nell’URL, hosting estranei, query/frammenti nella base e basi troppo lunghe sono rifiutati.

Le scansioni indipendenti sono decodifiche **ZXing sintetiche**, comprese riduzione a 320 px, sfocatura e rotazione. Non le spaccio per prove con una fotocamera fisica.

## 7. Collaudi completati

| Ambito | Risultato effettivo |
|---|---|
| Integrità rispetto alla produzione | 473 asset, motori/editor/CSS, dati/font incorporati conservati; immagini/font separati byte-identici |
| Codec | **10.000 round-trip**, tutte le opzioni/colore; **1.328 alterazioni di un bit rifiutate**; **10.000 payload avversari con CRC valido**, metà con versione/revisione corretta |
| QR | **16** decodifiche ZXing trasformate delle quattro matrici effettive + **8** decodifiche di SVG dell’interfaccia, inclusi ingrandimento, riserva-fixture e URL 350 caratteri |
| Creatore reale | Nome con caratteri speciali, animale, posizione/scala, sei sticker ordinati e trasformati, logo con rotazione bloccata, targhetta completa; snapshot del QR uguale a quello dell’export |
| Nuovo visitatore/concorrenza | Pulizia di PNG, link, QR e riquadro ingrandito; cancellazione del lavoro obsoleto; ultima richiesta prevalente; reset durante un export trattenuto non ripristina il vecchio QR |
| Ricevitore su HTTP di laboratorio | **36 PNG HD realmente scaricati e confrontati nei pixel con l’originale nello stesso motore**: 24 casi di catalogo in Chromium + quattro casi rappresentativi in ciascuno dei tre motori |
| Viewport ricevitore | 320, 360, 390, 430, 768, 1024, 1440 px: nessun overflow orizzontale nei controlli eseguiti |
| Errori e riprese | 15 gruppi: codice mancante/corrotto/lungo; JS, CSS, font, sfondo o sticker mancanti; Riprova recupera; routing facoltativo HTTP 503; perdita completa di rete; watchdog; condivisione-fixture; nuovo frammento e quattro reload |
| Archivio Windows estratto | **6 flussi completi offline**, due stili × tre motori, download PNG e lettura QR, nessuna richiesta HTTP; viewport 320–1366 px |
| Copia indipendente di riserva | **6 ricostruzioni/download** da un origin HTTPS simulato servito esclusivamente dallo ZIP Netlify, con richieste HTTP a GitHub proibite; non è un deploy Netlify |
| Launcher | **14 test/subtest Go** con race detector su Linux; PE Windows AMD64 GUI compilato; dipendenze senza `net`, `net/http` o `os/exec` |
| HTTPS pubblico reale | **Tutti i 61 file** scaricati anonimamente e byte-verificati; **13 PNG HD** realmente scaricati in Chromium/Firefox/WebKit e corrispondenti all’originale nello stesso motore |
| Flusso completo finale su HTTPS | **1 ulteriore prova** dallo ZIP finale: creazione offline reale, QR letto da ZXing, chiusura del contesto del creatore, ricezione pubblica e PNG con pixel **e byte identici in quel medesimo motore**; nessuna dipendenza dal PC |
| Pubblicazione sorgente | Push normale solo a `cartolina`; **64 blob modificati verificati**, cinque file download/sidecar scaricati anonimamente; vecchio sito e altri branch conservati |

Le prove ripetute dopo le correzioni del laboratorio non vengono sommate come nuovi scenari indipendenti. Le iniziali anomalie dell’harness sono documentate: percorso relativo del compilatore, attesa Playwright tramite `eval` bloccata dalla CSP, conteggio improprio dei `blob:` come traffico e intercettazione dei `blob:` in WebKit. Sono stati corretti i test, senza indebolire la CSP o cambiare i pixel del renderer per farli passare. Il primo FAIL della prova di copia estratta è conservato.

Nelle normali prove riuscite non sono state rilevate eccezioni JavaScript. Nelle prove intenzionali di JS mancante sono attese eccezioni da dipendenze mancanti: il risultato verificato è un errore leggibile con Riprova, non uno spinner infinito o un PNG incompleto.

## 8. Peso e traffico effettivi

Sito completo: **61 file, 16.958.128 byte**, circa 17 MB. Non viene scaricato tutto per una cartolina.

| Prima apertura senza cache, HTTPS pubblico | Risorse HTTP decodificate | Richieste |
|---|---:|---:|
| Default fotografico Casardi | 920.170 byte | 14 |
| Caso NES completo con sei sticker | 972.389 | 20 |
| Foto Foro completa, nome multiscrittura | 2.797.737 | 20 |
| Foto più pesante + sei sticker e un settimo simbolo distinto, incluso logo | **3.039.797** | **21** |

Sono **corpi HTTP decodificati**, non una promessa sui byte fatturati dal CDN: compressione, header, cache, badge del fornitore, retry e altri utilizzi cambiano il consumo. Il PNG finale, fino a circa 12,5 MB nei casi provati, è generato sul dispositivo e non è scaricato da un server: non viene erroneamente contato come banda dell’hosting.

I tempi pubblici del laboratorio sono stati circa 0,5–4,3 secondi per questi casi; **non sono una garanzia di prestazioni su un telefono fisico**.

## 9. Netlify: il passaggio indispensabile rimasto

La copia indipendente è pronta nello ZIP linkato. Non dispongo di un account Netlify autorizzato, del suo piano effettivo o del consenso a impostazioni/condizioni del proprietario. Il passaggio necessario non è un altro test Android:

1. Il proprietario accede a **Netlify**, controlla un team **Free** con quota disponibile e senza attivare upgrade/addebiti automatici.
2. Usa **Deploy manually / Netlify Drop** per lo ZIP pronto o la sua cartella estratta. La radice deve contenere `index.html`, `v1/`, `_headers`, `netlify.toml`, `routing.json`. Nessuna build, funzione, form o database.
3. Rivendica il progetto se richiesto e imposta la produzione **Public** in **General → Visitor access → Project visibility**. Un upload anonimo o il semplice login non garantiscono accesso pubblico: può rimanere una protezione/password.
4. Comunica **soltanto l’URL reale `https://…netlify.app/`**. Non servono password dell’account o token in chat.

Dopo quel passaggio spetta al manutentore verificare anonimamente HTTPS, visibilità, badge/CSP, download e funzionamento indipendente con GitHub bloccato. Solo allora si configura `backup`, si ritestano i due QR e si consegna un nuovo pacchetto PC che li mostri entrambi. Gli HTML già scaricati non si aggiornano da soli.

**Non ho attivato Netlify, non ho consumato un deploy di quell’account e non ho inventato un hostname.**

I nuovi progetti pubblici Free possono avere il badge Powered by Netlify, iniettato dal fornitore. Il Canvas non esporta uno screenshot della pagina, ma compatibilità CSP/layout, script/frame e memoria locale del badge **vanno verificati sul sito effettivo**. Non propongo un upgrade a pagamento per rimuoverlo né aggiramenti delle condizioni Free.

## 10. Gratuità verificata, non disponibilità illimitata

Fonti ufficiali consultate e distinte dall’effettivo account del proprietario:

- [GitHub Pages: limiti](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits): repository pubblico, sito entro 1 GB; banda **100 GB/mese soft**, limiti di build/uso, nessuna disponibilità illimitata garantita.
- [Netlify: piano credit-based](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/) e [consumi](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/): Free **300 crediti/mese hard cap**, deploy di produzione riuscito **15**, banda **20/GB**, richieste **2/10.000**. L’esaurimento può sospendere **tutti i progetti del team** fino al ripristino della quota.
- [Drop](https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/), [visibilità](https://docs.netlify.com/manage/security/secure-access-to-sites/project-visibility/), [badge](https://docs.netlify.com/manage/projects/powered-by-netlify-badge/).

Un solo deploy lascia 285 crediti: al massimo 14,25 GB **se nessun’altra voce consumasse crediti**. Come semplice pianificazione, 1.000 prime aperture del caso da 3,04 MB/21 richieste sarebbero circa 80 crediti compreso un deploy, prima di badge, retry, altri progetti o nuovi deploy. Non è una capienza garantita o una misura di fatturazione Netlify dell’account reale, che non è stato ispezionato.

Nessun servizio a pagamento, acquisto dominio, certificato di firma acquistato, tunnel o componente cloud a consumo è stato attivato dall’implementazione. Per il backup vanno mantenuti piano Free e hard cap, non presunti dal nome Netlify.

## 11. Privacy e durata: cambiamenti sostanziali

- Il nome è facoltativo; niente cognomi, contatti o altri dati superflui. L’app non usa analytics, cookie o persistenza del progetto.
- Le richieste HTTP osservate non contengono il frammento personale. Questo **non** impedisce a cronologia, scanner, messaggistica o chi riceve il link di conservarlo.
- **Il link non è cifrato, non scade dopo dieci minuti e non è revocabile per singola cartolina.** Chi lo possiede può ricostruirlo finché la revisione resta pubblicata.
- **Nuova cartolina pulisce il PC, non annulla il link consegnato.** Questa differenza dal vecchio servizio è visibile anche nell’interfaccia.
- Gli hosting ricevono i normali dati di connessione, incluso l’IP. Un futuro badge Netlify è un componente del fornitore, non una prova di assenza di ogni memoria locale esterna all’app.

## 12. Errori e disponibilità

Il ricevitore rifiuta codici invalidi e non genera copie con font mancanti o risorse incomplete. Se una risorsa non carica, offre **Riprova** e conserva il codice nel link; un watchdog di 90 secondi evita un’attesa illimitata durante la ricostruzione. Apertura immagine e download restano alternative alla condivisione nativa.

Se non arriva nemmeno il primo HTML, nessun JavaScript della pagina può mostrare il proprio fallback. **Due hosting non sono failover automatico.** Quando la riserva sarà attiva, il secondo QR dovrà essere disponibile sul PC; il link di cambio hosting dentro la pagina può apparire solo dopo che una pagina è caricata.

`/v1/` e revisione `2157100e` sono congelati. Cambi incompatibili a motore, font, schema o immagini richiedono una nuova versione/percorso, mantenendo leggibili i QR già consegnati. `routing.json` è separato e non contiene dati dei visitatori.

## 13. Cosa è rimasto intatto

- Sito preesistente **[OPERAZIONE EIPASS — Il Casardi in 8 Bit](https://dreamer2664.github.io/openday/)**: titolo e accesso verificati dopo la pubblicazione; configurazione Pages sempre **`main:/docs`**.
- Tutti gli altri cinque branch di `openday`, incluso `main`, conservano i commit precedenti al lavoro. Nessun push forzato.
- Il vecchio ZIP e il vecchio HTML di produzione **non sono stati sostituiti**, né in workspace né nei loro percorsi root del repository. La nuova edizione ha nomi separati.
- Sorgenti e binario del vecchio servizio conservati nella storia/edizione precedente. Nel nuovo ZIP non sono inclusi vecchio EXE, servizio o componente tunnel.
- Matrice asset, fonti, licenze, attribuzioni e credito CARLO RELLA conservati.

Il collaudo end-to-end e i rapporti finali sono aggiunti dopo `4251bc6`, senza cambiare HTML, EXE, ZIP o ricevitore; i download fissati a quel commit restano gli stessi verificati.

## 14. Hash dei file consegnati

| File | Byte | SHA-256 |
|---|---:|---|
| Nuovo ZIP Windows statico | 19.307.446 | `d48ab941033b08183adb84d14566b68361e80c7464bcd14e04d7e2471b144a2e` |
| Copia ZIP Netlify | 16.500.510 | `657c514c4e1acabd53074420c99742add36aa54c2ff3ac4c351e0d60d8825929` |
| Nuovo HTML completo | 24.887.071 | `d454baa166608efe7e73ee9f419c9cf618f291fd663adda03757257bc8825ff2` |
| Nuovo launcher Windows | 1.911.808 | `d577e77d3ce9e6fc687cff75915741b54ebf72fc572aa3ec03c564652dea28ba` |
| Manifesto del sito v1 | — | `80aa42dc6d45c9943081c6e1ac85334dcb40352a6c1e9f15447c4f121a8af775` |
| Vecchio ZIP conservato | 75.777.122 | `41ce4beff796d24aaaf823c9ab99ec411df4043cc696a8961167c59eb94bff76` |
| Vecchio HTML conservato | 24.827.459 | `3256960e1b23c446775c7fa00909ca01d40a3996c18a63c23e14d6e10d7f39e6` |

[SHA-256 ZIP Windows](https://raw.githubusercontent.com/dreamer2664/openday/4251bc683554c25a36a0309205905ccc361a6366/Cartolina_Casardi_QR_Statico_2026-27.zip.sha256) · [SHA-256 ZIP Netlify](https://raw.githubusercontent.com/dreamer2664/openday/4251bc683554c25a36a0309205905ccc361a6366/Ricevitore_Casardi_Netlify_pronto.zip.sha256).

## 15. Prove e limiti residui

Un [archivio compatto di nuove prove e delta sorgente](https://github.com/dreamer2664/openday/raw/refs/heads/cartolina/Prove_e_sorgenti_QR_Statico_Casardi.zip) conserva anche i materiali di verifica senza duplicare i grandi asset: non è lo ZIP del programma Windows.

In workspace: questo rapporto, `Collaudo_QR_Statico_Casardi.json`, `Pubblicazione_QR_Statico_Casardi.json`, la verifica preliminare e il suo archivio probatorio. I nuovi script/report dettagliati sono pubblicati in [docs/test-results del commit verificato](https://github.com/dreamer2664/openday/tree/4251bc683554c25a36a0309205905ccc361a6366/v1/casardi_postcard/docs/test-results), con screenshot e sorgenti nello stesso progetto. L’[ulteriore prova end-to-end finale](https://github.com/dreamer2664/openday/blob/cartolina/v1/casardi_postcard/docs/test-results/static-qr-e2e-public.json) e il suo script sono nel branch aggiornato.

**Restano non eseguiti:** esecuzione Windows nativa e ShellExecute/SmartScreen/antivirus sul dispositivo, fotocamere e rete mobile di telefoni fisici Android/iPhone, salvataggio nativo in Foto e Web Share reale, account/deploy/badge Netlify effettivo. I tre motori su Linux e le viewport touch non sono sostituti equivalenti di quei dispositivi. Non è stato avviato alcun tunnel per questi collaudi.

**Il difetto di trascinamento del creatore in Android/Arena resta irrisolto e non viene attribuito a questa architettura.** Non sono richiesti altri test, tracce o ricostruzioni dell’outfit all’utente.

Il risultato consegnato non è più soltanto la prova di fattibilità: comprende un ricevitore pubblico funzionante e verificato, programma completo, archivi scaricabili verificati e prove riproducibili. La ridondanza Netlify, invece, resta esplicitamente subordinata al passaggio del proprietario e al successivo collaudo dell’hosting reale.
