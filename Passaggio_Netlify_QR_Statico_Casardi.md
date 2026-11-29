# Netlify attivo · ricevitore indipendente verificato

**Ideazione e creazione: CARLO RELLA.**

Il proprietario ha completato la pubblicazione e comunicato `https://ricevitore.netlify.app/`. La produzione è accessibile senza account/password; il ricevitore effettivo è **https://ricevitore.netlify.app/v1/**. Non è più una URL di laboratorio. Non occorre caricare nuovamente lo ZIP per usare il secondo QR.

## Uso allo stand

Usare il nuovo pacchetto **Cartolina_Casardi_QR_Doppio_GitHub_Netlify_2026-27.zip**, estratto in una cartella separata. Avviare `AVVIA_CARTOLINA_QR_STATICO.exe` oppure l'HTML completo incluso. Dopo Genera PNG compaiono:

1. **Principale · GitHub Pages**.
2. **Riserva indipendente · Netlify**.

I due QR contengono lo stesso codice personale su due hosting diversi. Il secondo funziona anche se GitHub è irraggiungibile: non carica script, font o immagini da GitHub. Il PC può essere chiuso dopo la generazione. Sul telefono serve Internet; non serve la stessa Wi-Fi.

**I programmi già scaricati non si aggiornano da soli.** Il precedente ZIP statico resta valido, ma mostra soltanto il QR principale. Scegliere il nuovo pacchetto se servono entrambi.

## Prove vere, non una semplice pagina iniziale

`docs/test-results/static-qr-netlify-https.json` documenta 58 file pubblici verificati e tre metadati di deploy non esposti da Netlify (`_headers`, `netlify.toml`, `.nojekyll`). Le aggiunte del fornitore all'HTML sono identificate separatamente, non scambiate per modifiche al renderer. Tutti i dati, font, immagini e script applicativi conservano i byte originali.

Tredici casi di PNG HD e TXT sono stati realmente scaricati su Netlify in Chromium, Firefox e WebKit. Confronto pixel con l'originale nello stesso motore. Tutti gli altri origin HTTP, incluso GitHub, erano proibiti; nessuna risposta del sito è stata simulata. Verificati 21 viewport da 320 a 1440 px, download non ostruito, assenza del codice personale nelle richieste HTTP, errore recuperabile e collegamento al primario con lo stesso token.

## Osservazioni da non nascondere

- Netlify inietta lo script del badge Free e un commento promozionale in alcune rappresentazioni HTML. Il badge crea un iframe `srcdoc`; la CSP applicativa già esistente blocca il suo stile/script inline. Gli avvisi sono conservati nei report. Nessuna CSP è stata allentata, nessun codice di rimozione del badge è stato aggiunto e nessun piano a pagamento è richiesto. PNG, TXT e comandi sono stati verificati sul sito reale; il Canvas non fotografa il badge.
- Un primo collaudo e una verifica mirata hanno osservato in WebKit Linux un rifiuto intermittente dei font non ancora pronti, anche senza richieste HTTP fallite. **Riprova** ha recuperato. Il collaudo completo successivo ha superato tutti i 13 casi senza retry. Non si dichiara risolta la causa dell'intermittenza o verificato un iPhone fisico.
- Le indicazioni pubbliche del provider riportano `free`. Il pannello privato del proprietario non è stato aperto: quota residua, fatturazione e altri progetti del team non sono desunti dal badge.
- I due QR non sono failover automatico prima del caricamento dell'HTML. Se il primario non si apre, si scansiona il QR Netlify già visibile sul PC. Il routing su Netlify già indica il primario; quello GitHub può indicare la riserva senza cambiare `/v1/`.

## Gratuità e manutenzione

Piano Free credit-based documentato: 300 crediti/mese con limite rigido; deploy di produzione riuscito 15 crediti, banda 20/GB, richieste 2/10.000. L'esaurimento può sospendere tutti i progetti del team. Non sono garantiti visitatori o banda illimitati. Non attivare upgrade, acquisti di dominio o ricariche a pagamento per questa consegna.

Non rinominare il sottodominio Netlify dopo aver distribuito i QR: i link già consegnati dipendono da questo indirizzo. Non modificare renderer, schema, font o immagini congelati in `/v1/`; nuove revisioni incompatibili richiedono un nuovo percorso mantenendo quello precedente.

Fonti ufficiali: [Free](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/), [consumi](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/), [visibilità](https://docs.netlify.com/manage/security/secure-access-to-sites/project-visibility/), [badge](https://docs.netlify.com/manage/projects/powered-by-netlify-badge/).

Nessuna password o token Netlify è necessario per i visitatori o per questi controlli anonimi. Nessun tunnel/backend/database. Il vecchio difetto di trascinamento Android/Arena non è oggetto di una correzione dichiarata. Windows nativo e telefoni/fotocamere fisici restano non collaudati.
