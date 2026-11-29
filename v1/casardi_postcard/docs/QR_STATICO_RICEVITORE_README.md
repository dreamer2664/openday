# Cartolina Casardi · ricevitore statico

**Ideazione e creazione: CARLO RELLA.**

Questo repository contiene esclusivamente la pubblicazione statica della ricezione. Il visitatore apre `/v1/#CODICE_PERSONALE`, ricostruisce la cartolina sul proprio dispositivo e può scaricare un PNG 3000 × 2000 con i crediti originali. Senza codice viene mostrata una spiegazione, non una cartolina condivisa.

- Nessun tunnel, server applicativo, database, upload dell’immagine o dipendenza dal PC dello stand.
- Tutti gli asset necessari sono in questo hosting: non è un wrapper che carica risorse dall’altro hosting.
- Scarica solo lo sfondo dello stile/luogo scelto e le decorazioni effettivamente usate, oltre al nucleo JS e ai font locali.
- La ricetta è nel frammento del link; non è cifrata, non scade dopo dieci minuti e non è revocabile per singolo visitatore. Non usarla per dati personali superflui.
- Ricostruzione con gli stessi dati e motore della base `66c0471`, non trasferimento del file binario del PC. I pixel possono variare fra motori browser e font di fallback.
- Nessuna garanzia di disponibilità illimitata: valgono quote e condizioni dell’hosting gratuito.

## Sorgenti e integrazione

Il codice di lavoro è in [dreamer2664/openday, branch cartolina, v1/casardi_postcard](https://github.com/dreamer2664/openday/tree/cartolina/v1/casardi_postcard), non in `openday/main`. La pubblicazione qui non cambia il sito EIPASS esistente di quel repository. Build e guida in `scripts/build_static_qr.py` e `docs/QR_STATICO.md` del repository sorgente.

La cartella `/v1/` è una pubblicazione congelata del formato v1/revisione `2157100e`. I link già consegnati dipendono dalla conservazione di questi file. Non sostituire gli asset, font, schema o renderer con versioni incompatibili; pubblicare un nuovo percorso per una nuova revisione. `routing.json`, separato e senza dati personali, può essere aggiornato con una riserva **realmente verificata**.

`MANIFEST.json` elenca byte e SHA-256 dei file costruiti. Non è una firma o una prova di disponibilità; i collaudi HTTPS anonimi sono nel rapporto del progetto sorgente.

## Copia Netlify indipendente

Questo stesso contenuto può essere pubblicato come sito statico, senza build, funzioni, form o database. `_headers` e `netlify.toml` sono per Netlify; GitHub Pages non applica `_headers`. Prima dell’uso verificare piano Free senza addebiti automatici, quota disponibile, sito **Public**, badge eventualmente obbligatorio dei nuovi progetti Free e apertura anonima in un browser pulito. Non è previsto un failover automatico prima del caricamento dell’HTML. **Riserva effettiva ora pubblicata e verificata:** https://ricevitore.netlify.app/v1/. Tredici PNG HD e TXT realmente scaricati nei tre motori con ogni altro origin HTTP proibito. Lo script del badge del fornitore viene aggiunto all’HTML; gli inline del suo iframe sono bloccati dalla CSP esistente, senza cambi di policy o rimozioni del badge. Nessuna dipendenza runtime da GitHub. Un rifiuto intermittente dei font in WebKit automatizzato è documentato e recuperabile con Riprova; non si dichiara risolto. Quota/account privato non ispezionati.

## Licenze, non tutte MIT/CC0

`LICENSE` copre solo il codice originale. Per foto, font, arte LPC, decorazioni e runtime valgono i rispettivi avvisi in `SOURCES_AND_LICENSES.md`, nei dati incorporati e nell’interfaccia «Fonti e licenze». I crediti dei materiali usati sono inclusi nel PNG e nel TXT scaricabile. Le illustrazioni NES sono assistite da IA e rifinite su griglia; nessuna esclusiva sugli elementi automatici è rivendicata. L’identità Casardi e il logo non implicano approvazione istituzionale. Non aggiungere DRM o rimuovere crediti/condizioni ShareAlike.
