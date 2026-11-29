# Aggiornamento: attivazione Netlify e doppio QR

Il proprietario ha pubblicato **https://ricevitore.netlify.app/**. Nuovo test reale `static-qr-netlify-https.json`: 58 file pubblici verificati (HTML confrontato separando solo le aggiunte note del provider), tre metadati di deploy non esposti, **13 casi di PNG HD/TXT nei tre motori**, 21 viewport, recuperi/routing, nessun altro origin HTTP ammesso. Nessuna risposta fixture, login o token del visitatore. Renderer/asset `/v1/` invariati.

Il provider inietta HUD/commento: CSP inline del suo iframe bloccati e registrati, senza allentare la CSP o codice per nascondere il badge. Primo test completo e indagine otto aperture WebKit hanno rilevato un rifiuto intermittente dei font; Riprova ha recuperato. Successivo test completo: 13 casi senza retry. Causa non dichiarata risolta; risultati iniziali conservati. Piano `free` indicato pubblicamente; pannello fatturazione/quote non aperto.

Nuovo creatore configurato con due hosting. Le ulteriori prove della confezione e dei due QR sono nei report `static-qr-dual-*.json`; non si riattribuiscono automaticamente i precedenti PASS a file nuovi. Windows nativo/fotocamere fisiche non collaudati, Android/Arena non dichiarato risolto.

---

## Rapporto della precedente pubblicazione primaria (conservato)

# Nuovi collaudi · QR senza tunnel · static-qr-1

I report `docs/test-results/static-qr-*.json` documentano build, integrità, codec, scansioni sintetiche, creatore reale, ricostruzione mobile e recupero errori. I report `static-launcher-*.json`/`.jsonl` riguardano il nuovo avvio Windows senza listener. Il rapporto pubblico separato deve attestare la vera pubblicazione HTTPS; i test locali non la sostituiscono. Vedi [guida](docs/QR_STATICO.md).

La compilazione Windows non è esecuzione Windows; i browser Linux e viewport touch non sono telefoni/camere fisici. Identità di pixel verificata nello stesso motore, non garantita fra tutti i motori. Netlify non è attivo senza autorizzazione/account e URL Public verificata. Il problema Android/Arena resta non dichiarato risolto.

**Tutti i risultati seguenti sono storici**, con i rispettivi input/hash originari; non sono stati rietichettati come test della nuova edizione.

---

# Aggiornamento crediti del progetto

**Ideazione e creazione: CARLO RELLA.** Visibile nella schermata iniziale e in Info; nessun watermark aggiunto al PNG.

- Chromium reale: crediti e Info su 1440×1000, 390×844 e 320×740, assenza di overflow orizzontale; materiali e licenze originari conservati.
- Esportazione offline reale di un PNG 3000×2000 con i crediti dei materiali nei metadati; nessuna richiesta HTTP esterna o eccezione JavaScript.
- Fixture controllata della configurazione PC: crediti e pulsanti Internet/arresto presenti. Non è esecuzione Windows né avvio di un tunnel.
- Confronto con lo ZIP immutabile del commit `e72bfec`: tutti i 473 asset, script/dati/font incorporati, sorgenti Go e EXE sono byte-identici. Solo markup e stile dei crediti, documenti e prove sono aggiornati.
- Verifica di copia estratta e manifesto in `project-credits-extracted-smoke.json`; packaging e SHA-256 separati.

Report in `docs/test-results/project-credits-*.json`. Il primo tentativo browser è conservato come FAIL: il test leggeva `innerText` da un elemento LPC dentro un `details` chiuso; il laboratorio è stato corretto usando `textContent`, senza modifiche al JavaScript dell’app.

**Non eseguiti per questo aggiornamento statico:** Windows nativo, telefono fisico, nuovo tunnel pubblico o nuovi test del difetto Android/Arena. Nessuna nuova soluzione di quel difetto viene dichiarata.

---

Il report QR Internet qui sotto conserva i risultati della revisione precedente (`e72bfec`); non viene presentato come nuova esecuzione sull’HTML con i crediti.

# Verifiche · QR Internet 1

**Ambito:** servizio Windows `qr-internet-1` con creatore 3.3.1 invariato nel rendering/trascinamento. Non costituisce soluzione confermata del problema Android/Arena.

## Risultati della funzione corrente

- **42 test Go top-level PASS con race detector**, inclusi i 26 della base: token, bytes PNG, scadenza/revoca, autorizzazione owner, concorrenza; nuovi test su download separato, metodi pubblici, header falsificati, checksum/limiti/cancellazione del componente, opt-in, risposte obsolete e riconoscimento della vecchia istanza.
- **Vero Cloudflare Quick Tunnel:** origine HTTPS verificata, QR decodificato indipendentemente con OpenCV, PNG scaricato con confronto byte per byte, radice/creatore/API/sorgenti non pubblicati, scritture rifiutate, revoca dei tre percorsi pubblici e ritorno esplicito alla LAN.
- **9 controlli browser PASS:** file unico offline fino al PNG; consenso rifiutabile; attivazione Internet dal vero pulsante; QR HTTPS del PNG; secondo contesto touch sul vero hostname Cloudflare con download identico; Nuova cartolina → HTTP 410; terminazione reale di cloudflared → QR nascosto e PNG locale conservato; vecchia risposta HTTP trattenuta oltre Stop non ripristina il QR; nessuna eccezione JavaScript/cookie/storage del visitatore.
- Integrità: tutti i **473 asset**, dati incorporati, renderer, composizione, editor drag, sprite e logica del creatore confrontati con la base. Dettagli/hash in `qr-internet-integrity.json`.
- EXE **Windows x64 GUI cross-compilato** con Go 1.27.4; componente Cloudflare Windows ufficiale scaricato e SHA-256 verificato durante l’audit. Il componente non è incluso nello ZIP e viene scaricato dall’app solo all’attivazione.

File probatori correnti in `docs/test-results/`:

- `qr-internet-go-tests.txt`
- `qr-internet-live.json`
- `qr-internet-browser.json`
- `qr-internet-windows-build.json`
- `qr-internet-integrity.json`
- `qr-internet-package.json` / `qr-internet-extracted-smoke.json`

I report JSON correnti contengono hash del codice/HTML quando applicabile. La verifica ZIP/manifesto comprende anche i file non-runtime; l’hash finale dell’archivio è nel sidecar `.zip.sha256` esterno.

## Limiti dichiarati

Linux e Chromium, con secondo contesto touch emulato, **non** sono Windows nativo, Job Object Windows provato, SmartScreen/antivirus, telefono fisico 4G/5G, rete scolastica o Safari/iOS. Le condizioni di rete, le policy e la disponibilità di Quick Tunnels non sono garantite. Gli header `no-store`/`noindex` e la memoria locale non attestano assenza di log del fornitore.

Il test pubblico attraversa realmente l’hostname HTTPS Cloudflare, non due dispositivi fisici su operatori diversi. La verifica dei limiti/scadenze usa anche unit test controllati: non viene spacciata per un’attesa di 600 secondi su un telefono reale.

## Tentativi iniziali conservati

- `qr-internet-live-initial.json`: il primo controllo pretendeva 404 anche quando venivano inviati header proxy con loopback falsificato; il percorso esterno restituiva 403. La verifica successiva distingue il normale 404 dalla negazione 403/404 di quel tentativo, senza modificare il filtro applicativo.
- `qr-internet-browser-environment-initial.json`: Chromium non partiva per librerie di sistema mancanti; dipendenze del laboratorio installate prima dei test effettivi.
- `qr-internet-browser-inspector-initial.json`: cache dell’inspector insufficiente per rileggere il grande HTML; il laboratorio ha acquisito e inoltrato la risposta originale tramite APIRequest.
- `qr-internet-browser-node-dns-initial.json`: un controllo negativo usava il resolver Node di APIRequest, che non risolveva il nuovo hostname mentre il browser aveva già scaricato il PNG. Il controllo usa ora la navigazione del medesimo browser mobile. I token dei tentativi sono stati revocati e oscurati nei messaggi salvati.

Questi insuccessi non sono cancellati né rinominati come PASS. Il report finale browser è una nuova esecuzione con il laboratorio corretto.

## Documentazione precedente

Il report 3.3.1 originale è in `docs/storico/TEST_REPORT_3_3_1_prima_QR_Internet.md`; i vecchi risultati delle altre funzioni restano storici. Non si dichiara di avere rieseguito l’intera matrice precedente. Il difetto di trascinamento Android/Arena rimane non dichiarato risolto e l’esperimento Canvas rimane NON RELEASE.
