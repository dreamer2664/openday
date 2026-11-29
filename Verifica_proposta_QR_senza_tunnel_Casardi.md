# Cartolina Casardi — verifica della proposta senza tunnel

## Esito in breve

**La proposta è tecnicamente fattibile e merita di essere sviluppata, ma non va applicata così com’è né descritta come già definitiva.** Ho verificato il codice effettivo, le condizioni ufficiali dei servizi e una prova isolata di codifica → QR → ricostruzione → download. Non ho cambiato produzione, branch, impostazioni Pages, eseguibili o tunnel.

Tre risultati sono particolarmente importanti:

1. **Il contenuto completo della cartolina entra in un QR pratico, senza scartare personalizzazioni.** Nella prova il caso massimo occupa 166 byte, diventa un URL di 274 caratteri con l’indirizzo di esempio e richiede un QR versione 15, correzione Q.
2. **Riutilizzare il renderer conserva lo stato e la risoluzione, ma non garantisce lo stesso PNG del PC.** Ho riscontrato differenze reali tra Chromium, Firefox e WebKit. All’interno dello stesso motore, invece, la ricostruzione della prova produce gli stessi pixel dell’originale.
3. **Il Pages di `openday` non è libero: pubblica già il gioco da `main/docs`.** Cambiarne la sorgente per pubblicare `cartolina` sostituirebbe il sito attuale. La strada prudente è un ricevitore su un repository Pages separato, conservando sviluppo e integrazione nel branch `cartolina`.

**Stato di questa consegna: verifica preliminare completata; nuova soluzione non pubblicata e non dichiarata pronta per l’Open Day.** La pagina usata nelle prove è uno strumento di laboratorio, non un’applicazione finale da distribuire.

---

## 1. Base effettivamente esaminata e protezioni

Repository: `dreamer2664/openday`, branch `cartolina`.

Commit corrente esaminato: `66c047111ad9f406c61bdd0542e8c2b0f3373860`, la revisione con i crediti **«Ideazione e creazione: CARLO RELLA»**.

| File di produzione | SHA-256 verificato prima/dopo |
|---|---|
| `Cartolina_Casardi_Windows_LPC_QR_2026-27.zip` | `41ce4beff796d24aaaf823c9ab99ec411df4043cc696a8961167c59eb94bff76` |
| `Cartolina_Casardi_PC_e_Telefono.html` | `3256960e1b23c446775c7fa00909ca01d40a3996c18a63c23e14d6e10d7f39e6` |

Sono stati effettuati soltanto GET verso GitHub, lettura del pacchetto esistente e prove locali in una cartella di laboratorio separata. **Zero push, creazioni di repository, deploy o attivazioni di tunnel.** I file di produzione mantengono gli hash precedenti e Pages mantiene `main` + `/docs`.

Il sito esistente, verificato anche nel browser di lettura, è:

https://dreamer2664.github.io/openday/

Titolo rilevato: **OPERAZIONE EIPASS — Il Casardi in 8 Bit**. Non è una pagina vuota da riutilizzare alla cieca.

Non posso sapere che cosa abbia realmente consultato l’altro assistente; posso confermare che i tre file citati esistono e che le funzioni descritte hanno effettivamente le responsabilità indicate, con le precisazioni seguenti.

## 2. Verifica delle affermazioni principali

| Affermazione | Esito | Precisazione necessaria |
|---|---|---|
| `job()` raccoglie le informazioni della cartolina | **Confermata** | Comprende stile, scena, nome ripulito, 27 campi del personaggio, companion e composizione normalizzata. È però privata nella closure di `app.js`: non è una API globale già pronta. |
| `render.js` può generare la cartolina nel browser | **Confermata** | `compose()` e `pngBlob()` generano il PNG con metadati e licenze. Vanno caricati anche `sprites.js`, `composition.js`, i dati `PORTABLE`, i font e gli asset esatti. Copiare il solo `render.js` non basta. |
| `build_standalone.py` incorpora le risorse | **Confermata** | L’HTML completo attuale misura 24.827.459 byte. È ottimo come creatore offline; scaricarlo interamente per ciascun visitatore non è la scelta migliore per la ricezione pubblica. |
| Non serve un database per identificare la cartolina | **Confermata per l’architettura proposta** | Il link può contenere lo stato completo. Non deve essere un codice breve che richiede di recuperare dati dal PC o da un archivio remoto. |
| Dopo il QR il PC può essere spento | **Fattibile** | Il link deve contenere tutto lo stato e il sito deve possedere tutte le risorse della revisione. Non deve contenere IP privati, owner key, URL localhost o identificatori da risolvere sul PC. Il percorso pubblico finale non è stato ancora testato. |
| Nessun server sul PC | **Fattibile, ma non automatico usando l’EXE attuale** | L’HTML può lavorare da solo. L’EXE attuale, invece, avvia realmente un server HTTP locale. Può restare disponibile come edizione storica, ma non diventa un launcher senza server cambiando soltanto il QR. Non propongo di ripararlo: funziona e va conservato. |
| Nessuna stessa Wi-Fi | **Confermata come proprietà del progetto statico** | Il telefono deve comunque poter accedere a Internet e all’hosting. Non serve una connessione al PC dopo la generazione del link. |
| Si riceve lo stesso PNG | **Non garantibile** | Si ricostruisce la stessa descrizione della cartolina; il file viene generato di nuovo. Differenze tra browser sono state misurate, non solo ipotizzate. |
| GitHub Pages + Netlify è una riserva automatica | **Falsa senza ulteriori accorgimenti** | Se il dominio nel QR non risponde prima di caricare la pagina, nessun suo JavaScript può avviare il fallback. Due pubblicazioni non creano da sole un unico URL con failover. |
| Gratuità senza condizioni | **Falsa** | Entrambi hanno limiti. Netlify Free ha un tetto di crediti e può sospendere tutti i progetti del team quando il saldo finisce. |
| Nessuna app o registrazione del visitatore | **Fattibile** | Serve una pagina realmente pubblica, non una preview privata o protetta da password. Il proprietario deve invece gestire gli account di hosting. |
| Salvataggio automatico nella galleria | **Non universale** | Il browser può offrire download, apertura dell’immagine e condivisione. Non può promettere di scrivere direttamente in Foto/Galleria su ogni sistema senza l’azione dell’utente. |
| Soluzione definitiva e pronta per l’evento | **Non ancora dimostrata** | Mancano integrazione finale, pubblicazioni vere, prove dei due hosting e verifiche operative elencate più avanti. |

## 3. Che cosa deve viaggiare nel QR

La cartolina finale dipende da:

- stile fotografico oppure NES;
- una delle 12 scene;
- tutti i **27 campi** del personaggio, compresi colori, corporatura, accessori, oggetto e posa;
- assenza oppure tipo, variante e posa dell’animale;
- posizione manuale del gruppo e scala 65–135, oppure posizione automatica;
- tema, ornamento, posizione e indirizzo della targhetta;
- fino a **6 sticker**, nel loro ordine, con ID, coordinate, dimensione e rotazione;
- nome facoltativo ripulito esattamente come nell’app, massimo 28 punti di codice;
- identificazione della revisione di catalogo e motore.

Non servono cronologia Undo, selezione corrente, lampeggio dell’anteprima, file PNG, chiavi del servizio locale o dati della sessione Windows. Esportare indiscriminatamente tutto `state` sarebbe sbagliato: va usato il job dell’esportazione.

### Formato provato

Ho realizzato **solo nel laboratorio** un formato binario senza compressione, poi Base64url:

| Blocco | Spazio massimo |
|---|---:|
| Versione del formato + identificatore di revisione | 5 byte |
| Stile + scena | 5 bit |
| Tutti i 27 campi del personaggio, tramite indici di tabelle congelate | 85 bit |
| Companion, incluso indicatore di presenza | 7 bit |
| Posizione/scala attore, incluso indicatore di presenza | 27 bit |
| Targhetta completa | 11 bit |
| Numero di sticker | 3 bit |
| Sei sticker completi | 210 bit |
| Lunghezza nome + massimo 112 byte UTF-8 | 903 bit |
| CRC32 finale | 4 byte |

Totale massimo: **166 byte**, Base64url senza padding: **222 caratteri**.

Le coordinate e i valori della composizione restano interi, senza approssimazione aggiuntiva. Il nome non viene traslitterato in ASCII né tagliato ulteriormente per accorciare il QR. L’eventuale pulizia Unicode rimane quella già applicata dall’app attuale.

Il decoder della prova impone lunghezza massima, tabelle ammesse, UTF-8 valido, limiti numerici, massimo sei sticker, revisione corretta e checksum. Rifiuta campi sconosciuti durante la codifica, anziché perderli silenziosamente. È mantenuto anche il vincolo di non ruotare il logo ufficiale.

**CRC32 non è una firma né una cifratura:** rileva errori accidentali; chi conosce il formato può costruire altri link validi. L’identificatore corto distingue revisioni ma non autentica l’autore. La versione finale dovrà anche conservare manifesti SHA-256 completi delle risorse.

### Dimensioni QR realmente ottenute

La base dell’URL di laboratorio è lunga 52 caratteri, incluso `#`. È un indirizzo di prova, **non un nuovo sito pubblicato**.

| Caso | Stato binario | URL completo | QR correzione Q | Moduli del simbolo |
|---|---:|---:|---:|---:|
| Cartolina di base, senza nome | 24 byte | 84 caratteri | versione 7 | 45×45 |
| Tutti i dettagli, sei sticker e nome di 28 lettere accentate | 110 byte | 199 caratteri | versione 12 | 65×65 |
| Caso massimo: sei sticker, animale, posizione/scala e 28 simboli UTF-8 da 4 byte | 166 byte | 274 caratteri | versione 15 | 77×77 |

Con una base più lunga, comprensiva di dominio/percorso/versione:

| Base incluso `#` | URL massimo | Versione Q | Lato con margine di 4 moduli e 4 pixel/modulo |
|---|---:|---:|---:|
| 52 caratteri | 274 | 15 | 340 px |
| 80 caratteri | 302 | 16 | 356 px |
| 128 caratteri | 350 | 17 | 372 px |

Sono lunghezze contenute per una URL: non occorrono shortener o database per ridurle. Il limite progettuale va comunque imposto all’indirizzo configurabile, non soltanto al payload.

La specifica ufficiale DENSO spiega che il numero di moduli cresce con dati e correzione; il margine deve essere di quattro moduli per lato. Non basta dire «il QR arriva a migliaia di caratteri» e ignorarne la leggibilità. Fonti: https://www.qrcode.com/en/about/version.html e https://www.qrcode.com/en/howto/code.html.

**Limite della prova di scansione:** decodifica indipendente ZXing di immagini sintetiche, comprese riduzione a 320 px, sfocatura controllata e rotazione. Non equivale a una fotocamera fisica davanti al monitor, con riflessi e messa a fuoco reali.

## 4. Grafica: che cosa è provato e che cosa no

### Confermato

- Il nuovo formato della prova non perde scelte di abbigliamento, animale, composizione, targhetta o sticker.
- La ricostruzione riusa i sorgenti originali di sprite, composizione e rendering: non è un nuovo renderer semplificato.
- **12 esportazioni HD**: quattro cartoline campione per ciascuno di Chromium, Firefox e WebKit, con download effettivo del PNG **3000×2000**.
- I campioni comprendono la foto base, NES con tutte le personalizzazioni, un nome UTF-8 massimo e una fotografia del Foro con sei sticker, animale, composizione personalizzata e nome multiscrittura.
- Per ognuno dei 12 casi, i pixel della ricostruzione coincidono con quelli ottenuti dal creatore originale **nello stesso motore browser**.
- Crediti LPC, licenza della composizione e, quando applicabili, attribuzioni delle decorazioni sono presenti nei metadati dei PNG scaricati.
- Sono state confrontate anche tutte le **12 scene × 2 stili a larghezza 600**, con personalizzazioni attive. Non presento questi 24 casi come esportazioni HD di ogni scena in ogni browser.

### Differenze reali riscontrate

Fra motori diversi i PNG non coincidono, anche senza cambiare alcuna risorsa.

Esempi misurati:

- Foto base, Chromium vs Firefox: circa **0,55% dei pixel** presenta almeno un canale diverso; differenza media assoluta per canale circa **0,22 su 255**.
- Foto base, Chromium vs WebKit: circa **47,96% dei pixel** ha almeno una differenza; la differenza media per canale è circa **1,05 su 255**. La percentuale dei pixel toccati non va confusa con una perdita di qualità del 48%: molte differenze sono piccole.
- Foto Foro con tutte le personalizzazioni: circa **0,90%** dei pixel differente rispetto a Firefox e **1,04%** rispetto a WebKit, con differenza media per canale rispettivamente circa **0,94** e **0,95 su 255**.

Alcune differenze locali arrivano a valori elevati: non è corretto liquidarle tutte come variazioni invisibili. I rapporti JSON conservano valori e hash. Il confronto dimostra che **l’identità pixel-per-pixel fra PC e telefono non va promessa**, pur non avendo abbassato risoluzione o ricompresso le sorgenti.

Anche i font richiedono attenzione: i sottoinsiemi WOFF attuali coprono U+0000–U+052F. Emoji e molti altri alfabeti possono usare font di sistema o glifi mancanti, come già nell’app attuale. Trasportare correttamente Unicode non garantisce che ogni telefono disegni ogni glifo allo stesso modo.

La documentazione Canvas segnala inoltre differenze introdotte da alcune protezioni anti-fingerprinting: https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/getImageData.

### Conseguenza funzionale

Questa architettura è adatta a **ricostruire la cartolina con le stesse scelte e le stesse risorse**, non a certificare il trasferimento del file binario prodotto dal PC. Se fosse inderogabile scaricare esattamente quel file, bisognerebbe trasferire o conservare quei byte da qualche parte: è un requisito diverso.

## 5. Hosting: verifica delle condizioni e del rischio sul sito attuale

### GitHub Pages

Per repository pubblici Pages è disponibile con GitHub Free. La documentazione ufficiale indica:

- sito pubblicato non oltre 1 GB;
- repository sorgente raccomandato entro 1 GB;
- banda mensile **100 GB soft limit**;
- limite soft di 10 build/ora, con eccezione per workflow Actions personalizzati;
- timeout dei deploy di 10 minuti;
- possibili rate limit e mancata erogazione oltre le quote.

Questi limiti non sono un diritto a disponibilità illimitata. L’uso scolastico gratuito descritto non è, per come presentato, un negozio o SaaS commerciale; rimangono applicabili termini, licenze e autorizzazioni dell’istituto.

Fonte ufficiale: [1](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

**Rischio concreto rilevato:** `openday` pubblica già da `main/docs`. GitHub consente un solo sito Pages di progetto per repository. Il branch `cartolina` non ottiene un secondo sito semplicemente attivando Pages sul branch.

**Raccomandazione:** repository pubblico separato esclusivamente per il ricevitore statico; sorgenti, integrazione PC, documentazione e prove restano nel branch `cartolina`. Non cambiare la sorgente Pages del repository originale, non sovrascrivere `main/docs`, non pubblicare indiscriminatamente l’intero archivio di ZIP e diagnostica come sito.

Fonti ufficiali: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages e https://docs.github.com/en/rest/pages/pages#create-a-github-pages-site.

La lettura dell’API e i precedenti push su `cartolina` **non dimostrano** che la credenziale possieda già i permessi per creare un altro repository o attivarne Pages. La creazione del sito può richiedere permessi Pages/Administration in scrittura: non li ho provati con operazioni di modifica.

### Netlify Free

Le condizioni ufficiali dei piani a crediti riportano:

| Voce | Condizione |
|---|---|
| Prezzo Free | 0 dollari |
| Crediti | 300 al mese, limite rigido |
| Deploy produzione riuscito | 15 crediti |
| Banda | 20 crediti/GB |
| Richieste web | 2 crediti/10.000 richieste |
| Saldo esaurito | Tutti i progetti del team vengono sospesi; il visitatore vede «Site not available» |
| Ricariche sul Free | Non disponibili |

Non è corretto attribuire automaticamente a un account nuovo la vecchia quota di 100 GB. Il piano effettivo e il saldo del tuo team non sono stati consultati; altri progetti, bot, ricaricamenti e pubblicazioni possono consumare lo stesso budget.

Fonti ufficiali: [1](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/) e [2](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/).

**Altro requisito importante:** alcuni team hanno progetti nuovi privati per impostazione predefinita. Un progetto privato richiede il login Netlify; un Drop anonimo può essere protetto da password temporanea finché non viene rivendicato. Questo violerebbe il requisito «nessun account o procedura tecnica per il visitatore».

Prima di usarlo come riserva occorre una pubblicazione di produzione **Public**, verificata da un contesto browser anonimo. Non è necessario rendere pubbliche anche tutte le preview del team.

Fonti: https://docs.netlify.com/manage/security/secure-access-to-sites/project-visibility/ e https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/.

I nuovi progetti Free possono inoltre mostrare il badge «Powered by Netlify». La documentazione descrive un’iniezione HTML all’edge, indipendente dai sorgenti, e dichiara assenza di richieste di rete/analytics nel relativo script. Non ho verificato quel comportamento su una pubblicazione del tuo account. Il badge non va confuso con un watermark nel PNG: il nostro renderer esporta il Canvas, non la schermata del sito. Vanno comunque provati ingombri, policy CSP ed eventuali elementi aggiunti dal fornitore.

Fonte: https://docs.netlify.com/manage/projects/powered-by-netlify-badge/.

### Stima di traffico, separata dai test

Per il ricevitore non conviene scaricare ogni volta l’HTML completo da quasi 25 MB.

Una distribuzione selettiva, senza ricomprimere le immagini, può caricare:

- dati comuni necessari: circa 410 KB;
- sprite + composizione + renderer originali: circa 72 KB;
- i tre WOFF esatti: circa 361 KB;
- solo lo sfondo scelto: da circa 54 KB a 1,90 MB;
- le decorazioni necessarie; tutti gli sticker nei due stili occupano complessivamente circa 325 KB.

Con 50 KB di margine progettuale per la nuova interfaccia/codec, la stima prudente del caso pesante è circa **3,12 MB non compressi** alla prima apertura. Non è una misura del sito finale, ancora non realizzato.

Dopo un solo deploy di produzione restano teoricamente 285 crediti, equivalenti a 14,25 GB **se si ignorano tutti gli altri consumi**. Usando 14 GB e 3,12 MB per apertura si ottengono circa 4.491 aperture come semplice esempio di budget, **non una capienza garantita**. Richieste, altri siti, bot e nuovi deploy riducono il margine; cache e compressione possono migliorarlo.

## 6. Riserva indipendente: che cosa significa davvero

Il sito Netlify deve contenere la propria copia di renderer, dati, font, sfondi e decorazioni. Se scarica i file da GitHub, non è una riserva indipendente in caso di indisponibilità GitHub.

Un QR con il dominio A non diventa automaticamente un QR utilizzabile sul dominio B. Se A non carica neppure l’HTML, il pulsante «usa la riserva» contenuto in quell’HTML è irraggiungibile.

Con i vincoli attuali, le opzioni oneste sono:

- collegamento principale e collegamento di riserva già generati con **lo stesso payload**, con QR separati chiaramente etichettati; oppure
- scelta dell’hosting da parte dell’operatore, prima di mostrare il QR al visitatore.

Non propongo uno shortener, un redirect centrale o un servizio di failover nascosto: reintrodurrebbero una dipendenza ulteriore. Non presenterò due link come failover automatico.

## 7. Privacy e durata: cambiamento da dichiarare

Il formato dovrebbe essere inserito dopo `#`, non nella query o nel percorso: normalmente il frammento non è inviato al server HTTP. Nella fixture ho verificato che la richiesta della pagina non contiene il payload.

Fonte: https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment.

Questo **non** significa anonimato o cifratura:

- chi legge il QR può ricostruire la cartolina;
- il nome facoltativo, se presente nella cartolina, fa parte dei dati del link;
- cronologia e sincronizzazione del browser, screenshot del QR, applicazioni di scansione e link inoltrati possono conservarlo;
- gli hosting ricevono comunque le normali informazioni di connessione. GitHub dichiara il logging dell’IP per motivi di sicurezza, anche senza login;
- niente analytics, beacon o script terzi devono essere aggiunti dall’app senza necessità e informativa.

**Non c’è più la revoca del vecchio QR dopo «Nuova cartolina» né la scadenza server di dieci minuti.** Senza backend, il link già consegnato resta ricostruibile finché la revisione pubblicata rimane disponibile. Inserire una data nel link o controllare l’orologio del telefono non costituisce una revoca affidabile.

Va quindi aggiornata l’informativa, lasciando il nome facoltativo e senza serializzare altri dati. Non deve essere scritto che «il nome resta solo nella RAM del PC»: con il nuovo link non sarebbe vero.

## 8. Architettura raccomandata, senza riscrivere il progetto

```text
Creatore esistente sul PC, utilizzabile offline
    ↓ job già catturato per la specifica esportazione
Codec locale versionato + Base64url + controllo errori
    ↓ QR generato nel browser, senza chiamare il servizio Go
Link HTTPS al ricevitore /revisione/#payload
    ↓ pagina e risorse statiche, tutte presso l’hosting scelto
Decoder rigoroso → job ricostruito
    ↓ stessi sprites.js + composition.js + render.js
compose(job, 3000) → pngBlob(canvas, job)
    ↓ download / apri immagine / condivisione supportata
Telefono, senza contattare il PC
```

### Interventi circoscritti

- In `app.js`, collegare la generazione del QR al **job catturato dall’esportazione**, non a uno stato che potrebbe cambiare durante un’operazione asincrona.
- In `discardFile()`/reset, cancellare subito QR e link visibili del visitatore precedente. Proteggere anche le risposte asincrone obsolete; questo non revoca le copie già consegnate.
- Aggiungere un piccolo modulo codec e una libreria QR locale con versione e licenza fissate. La prova usa `qrcode-generator` 2.0.4, pacchetto verificato con la SHA-512 dichiarata dal registro npm; non un CDN da chiamare a runtime.
- Creare una pagina ricevente di sola visualizzazione/esportazione: non una nuova schermata per vestire il personaggio e non una riscrittura del renderer.
- Derivare le risorse pubbliche dai **byte già incorporati** nell’HTML corrente, evitando una nuova ricompressione delle foto o una sostituzione dei font.
- Conservare `Ideazione e creazione: CARLO RELLA` e tutte le attribuzioni distinte dei materiali, anche nella pagina mobile. Nessun nuovo watermark nel PNG.
- Non mettere nello spazio pubblico EXE, cache, credenziali, API owner o documenti di diagnostica non necessari al ricevitore.
- Separare la nuova edizione dal servizio/tunnel storico finché i controlli di pubblicazione non sono completati. Il vecchio avvio Windows non necessita di una riparazione.

### Versionamento indispensabile

I QR devono riferirsi a una revisione immutabile. Non basta cambiare `app.js` allo stesso indirizzo e sperare che le vecchie cartoline restino uguali.

Occorrono directory o nomi di file versionati, tabelle di indici congelate, manifesti completi delle risorse, conservazione delle revisioni già consegnate e rifiuto esplicito delle combinazioni sconosciute. Cache dei due hosting e cache del browser non devono mescolare dati vecchi e motore nuovo.

Un errore di caricamento deve mostrare «Riprova» e impedire il download di una cartolina incompleta: niente sostituzioni silenziose con sfondi più piccoli, assenza degli sticker o font di ripiego presentati come identici.

## 9. Prove effettivamente eseguite

| Prova | Esito e ambito |
|---|---|
| Codifica/decodifica di 10.000 job completi, con seme riproducibile | **PASS** — stato normalizzato completo, non solo il personaggio |
| Ogni valore pubblicato delle scelte e dei colori, con normalizzatore originale | **PASS** |
| Corruzione di ogni singolo bit del payload massimo | **PASS — 1.328 mutazioni rifiutate** |
| Formati malformati, payload troppo lunghi, campi inattesi, valori fuori limite, settimo sticker, rotazione del logo | **PASS** |
| 5.000 sequenze casuali con CRC valido | **PASS** — parser limitato, nessuna espansione/decompressione non limitata |
| QR JavaScript decodificati indipendentemente da ZXing | **PASS — 16 casi sintetici**, quattro payload × quattro trasformazioni |
| URL con base fino a 128 caratteri, massimo complessivo 350 | **PASS — altri 3 casi sintetici**, encoder Python e decoder indipendente |
| PNG 3000×2000 scaricati realmente in Chromium, Firefox e WebKit | **PASS — 12 casi**, quattro per motore |
| Pixel originale vs ricostruzione nello stesso motore | **PASS** nei 12 casi HD |
| Tutte le scene e i due stili, con personalizzazioni | **PASS — 24 casi a larghezza 600** |
| Metadati PNG e crediti dei materiali | **PASS** sui download verificati |
| Payload assente dalla richiesta HTTP della fixture | **PASS** |
| Eccezioni JavaScript nella prova browser finale | **Nessuna** |
| Ripristino del laboratorio dal solo ZIP originale e riesecuzione delle prove principali | **PASS**, in una seconda cartella isolata |
| Hash dei deliverable e configurazione Pages originali conservati | **PASS** |

La seconda esecuzione conferma la riproducibilità; non la conteggio come altri scenari indipendenti per gonfiare i numeri.

### Non eseguito / non ancora implementato

- ricevitore finale pubblicato su GitHub Pages;
- pubblicazione Netlify del tuo account, piano/saldo effettivo, accesso anonimo e badge reale;
- integrazione del nuovo QR nel programma di produzione, reset/nuovo visitatore e controlli anti-risposta obsoleta;
- spegnimento del PC dopo un QR reale e apertura del link pubblico finale;
- fotocamere fisiche, riflessi del monitor, 4G/5G reale, dispositivi con poca memoria;
- Windows nativo e Safari su un iPhone fisico: **WebKit Linux non è un iPhone**;
- salvataggio nella galleria specifica di tutti i sistemi operativi;
- nuova UI finale su tutte le dimensioni richieste: la fixture usa viewport 390×844 e immagini responsive, non certifica una UI definitiva;
- errori di rete e risorsa mancante sul pacchetto pubblico ottimizzato, retry e caricamenti ripetuti con controllo delle perdite di memoria;
- migrazione/versionamento tra due release pubblicate e ritiro controllato della modalità storica;
- qualsiasi correzione del difetto Android/Arena del creatore precedente.

Non chiedo all’utente altri test Android, screenshot o ricostruzioni dell’outfit. Non considero le prove emulazione equivalenti a quei test fisici.

## 10. Passi necessari prima dell’Open Day

1. **Destinazione Pages sicura:** autorizzare un repository pubblico separato per il ricevitore, senza cambiare il Pages o gli altri branch di `openday`. È una scelta di pubblicazione nell’account, non un dettaglio del renderer da dare per scontato.
2. Implementare e verificare in copia separata ricevitore ottimizzato, integrazione QR e nuova informativa, mantenendo i sorgenti di rendering originali.
3. Pubblicare il ricevitore e verificarne davvero HTTPS, file, versione, metadati PNG, richieste di rete e apertura anonima.
4. Predisporre la copia Netlify completa e indipendente. **L’unico passaggio account che non posso sostituire con codice è una destinazione Netlify autorizzata del proprietario**, verificata Free e Public. Non serve comunicare la password in chat.
5. Provare i due link con PC non raggiungibile, guasti di rete, risorse mancanti, reload, QR massimi e reset del creatore. Non attivare a pagamento funzioni, ricariche o piani per superare le quote.
6. Solo dopo i controlli, confezionare e promuovere l’edizione senza tunnel, lasciando recuperabile la consegna precedente e documentando i limiti residui reali.

**Conclusione:** approvo la fattibilità della ricostruzione statica, non l’idea di fare un cambio cieco del Pages attuale né le promesse di PNG identico, riserva automatica o servizio gratuito illimitato. Il collo di bottiglia principale non è la capienza del QR: sono pubblicazione non distruttiva, affidabilità operativa, versionamento e comunicazione corretta del nuovo comportamento.

---

## Allegati e riproducibilità

- `Verifica_QR_statico_Casardi.json`: risultati consolidati, ambito e limiti.
- `Prove_verifica_QR_statico_Casardi.zip`: codec/prove di laboratorio, schema, rapporti, QR di esempio e istruzioni di ripristino. **Non è il nuovo programma Windows e non va distribuito ai visitatori.**
- I PNG HD e l’HTML di prova voluminosi sono rigenerabili con lo script del fascicolo a partire dallo ZIP immutabile della revisione `66c0471`; non duplicano inutilmente i deliverable nel workspace.
- Credenziali e helper operativi di autenticazione non sono inclusi.

Le condizioni dei servizi possono cambiare: vanno ricontrollate prima della pubblicazione definitiva e prima dell’evento. Questo rapporto distingue esplicitamente risultati eseguiti, inferenze architetturali e verifiche ancora pendenti.
