# Cartolina Casardi · nuova edizione QR senza tunnel

**Edizione `static-qr-1` · Ideazione e creazione: CARLO RELLA.**

Avvio nuovo: **`AVVIA_CARTOLINA_QR_STATICO.exe`**, oppure direttamente l’HTML completo. Il nuovo ZIP contiene soltanto un avvio locale e il creatore completo: **nessun servizio HTTP, Cloudflare/ngrok, backend o database**. Sul PC non serve Internet; sul telefono sì per caricare il ricevitore pubblico e generare il PNG 3000 × 2000.

**[Guida QR statico](docs/QR_STATICO.md)** · **[Netlify attivo e collaudi](docs/NETLIFY_PASSAGGIO_PROPRIETARIO.md)** · [Collaudi](TEST_REPORT.md)

Il QR contiene la ricetta completa, non il file binario del PC: stessi dettagli e risorse originali, ma possibili differenze nei pixel fra browser. Non scade dopo dieci minuti e non è revocato da Nuova cartolina. Nessun dato personale superfluo. **Riserva Netlify ora attiva e verificata:** https://ricevitore.netlify.app/v1/. Il nuovo pacchetto `Cartolina_Casardi_QR_Doppio_GitHub_Netlify_2026-27.zip` mostra due QR con lo stesso stato; il precedente pacchetto a un solo QR resta conservato. Nessun nuovo upload Netlify richiesto.

Il sito EIPASS `openday/main:/docs` resta distinto; la ricezione usa un repository dedicato. I nuovi report sono `docs/test-results/static-qr-*.json` e `static-launcher-*.json`, senza ribattezzare i vecchi test. Il difetto Android/Arena resta non dichiarato risolto. L’esecuzione nativa Windows e i telefoni fisici non sono stati provati.

---

## Documentazione storica conservata: non sono istruzioni per la nuova edizione

La sezione seguente descrive esclusivamente la consegna tunnel del commit `66c0471`, recuperabile dal suo ZIP immutabile. Non usare il vecchio EXE con il nuovo HTML. I vecchi sorgenti e avvisi sono conservati per ripristino, non eseguiti dall’avvio statico.

# Cartolina Casardi · PC con QR Internet

**Creatore 3.3.1 + servizio `qr-internet-1` · Open Day 2026/27.**

Questa consegna aggiunge il **download del PNG con un solo QR anche quando PC e telefono non sono sulla stessa Wi-Fi**. Il telefono può usare 4G/5G o un’altra connessione Internet. La modalità Internet usa Cloudflare Quick Tunnel, è facoltativa e richiede conferma.

**Non è una correzione del blocco Android/Arena.** Renderer, trascinamenti, dati incorporati e tutti i 473 asset sono mantenuti identici alla base 3.3.1; quel problema fisico rimane non dichiarato risolto. Le conclusioni precedenti sulla cattura del puntatore non costituiscono una certificazione della causa originale.

## Crediti del progetto

**Ideazione e creazione: CARLO RELLA.**

La sezione è visibile nella schermata iniziale e in **Info → Crediti del progetto**, sia nel file Deluxe sia nell’app PC. Le attribuzioni di foto, LPC, font e componenti rimangono distinte e invariate. Vedi [CREDITI_PROGETTO.md](CREDITI_PROGETTO.md).

Aggiornamento solo dei crediti: i precedenti report QR Internet si riferiscono al commit `e72bfec0e102292887d2b2b66c96d42b38fc603b`. I nuovi controlli di interfaccia/integrità sono in `docs/test-results/project-credits-*.json`. Il confezionamento di questa revisione usa `scripts/package_project_credits.py` e richiede come `--baseline` lo ZIP originale del commit precedente, non lo ZIP aggiornato.

## Avvio rapido

1. Se una vecchia versione è aperta: **Info → Arresta servizio locale**. Chiudere il browser non basta.
2. Estrarre **tutto il nuovo ZIP** in una cartella separata e fare doppio clic su **`AVVIA_CARTOLINA_WINDOWS.exe`**. Tenere l’HTML abbinato accanto all’EXE.
3. Nell’app: **Info → Attiva QR Internet · anche 4G/5G**. Leggere e confermare l’avviso.
4. Attendere **«QR Internet attivo»**. La prima volta viene scaricato il componente ufficiale Cloudflare, circa 55 MB, verificato con SHA-256; poi viene riutilizzata la cache utente verificata.
5. Creare la cartolina → **Genera PNG** → scansionare **QR INTERNET** dal telefono → **Scarica il PNG**.

**Lasciare PC, programma e Internet attivi.** Non servono Python, Go, terminale, account del visitatore o stessa Wi-Fi. Windows 10/11 x64; EXE non firmato. Non disattivare protezioni o aggirare policy: eventuali blocchi vanno gestiti dall’IT.

**[Guida completa QR Internet](docs/QR_INTERNET.md)** · **[Ricerca soluzione stabile gratuita](docs/SOLUZIONE_STABILE_GRATUITA_QR.md)** · **[Verifiche di questa consegna](TEST_REPORT.md)**

## Tre aperture diverse

| Apertura | Risultato |
|---|---|
| EXE + HTML abbinato, QR Internet attivato | Creatore PC + QR HTTPS del **PNG finito**, raggiungibile da altre reti. Internet su entrambi i dispositivi; PC acceso. |
| EXE + HTML, modalità LAN | Creatore PC + QR locale del PNG; PC e telefono devono essere sulla stessa rete comunicante. |
| Solo `Cartolina_Casardi_PC_e_Telefono.html` | Creatore completo offline PC/telefono e salvataggio PNG locale. Il solo HTML **non avvia un tunnel**. |

`start.cmd` avvia soltanto l’edizione Python facoltativa con ambiente già installato; **non è l’avvio ordinario del pacchetto Windows**. Non viene cambiato da questa revisione. Il QR separato del creatore telefono in Info resta LAN, non viene pubblicato dal tunnel.

## Dati, sicurezza e limiti

- Il PNG è **quello già composto**, non viene ricreato sul telefono. Rimane 3000 × 2000, con crediti incorporati e NES 600 × 400 ingrandita ×5 senza interpolazione.
- Una sola copia temporanea nella RAM del servizio, token casuale 192 bit, massimo 10 minuti. Reset, modifica invalidante, nuova sessione o arresto revocano il link. Nessun PNG viene scritto su disco dal servizio Go.
- Con QR Internet il contenuto **transita da Cloudflare**; HTTPS non nasconde il contenuto al fornitore. Non si promette assenza/cancellazione dei suoi log. Chi possiede il link può scaricare il PNG finché è valido.
- Il tunnel raggiunge un listener loopback separato e di sola lettura: **non** la pagina principale, il creatore, i file del PC, le API owner o i comandi di reset/arresto. Non aprire porte in ingresso sul router.
- Nessuna attivazione automatica del tunnel e nessuna nuova raccolta di email/account. La creazione offline non effettua richieste di rete.
- La disponibilità pubblica viene controllata prima di mostrare il QR Internet. Una caduta del tunnel nasconde il QR; il PNG locale resta scaricabile. Nessun fallback LAN nascosto presentato come Internet.
- Quick Tunnels è gratuito senza account/dominio ma è temporaneo e senza SLA, destinato a prove/demo. Non è presentato come servizio definitivo per lo stand. Vedi la ricerca allegata per le alternative e le quote dei piani gratuiti.

## Verifiche effettuate e non effettuate

Test Go con race detector, vero tunnel HTTPS Cloudflare, QR decodificato indipendentemente, confronto SHA-256/bytes del PNG, revoca pubblica, isolamento degli endpoint, browser Chromium desktop e telefono touch emulato, interruzione reale del componente e risposta UI obsoleta trattenuta.

**Non eseguiti:** Windows nativo e Job Object/SmartScreen/antivirus sul dispositivo, telefono fisico 4G/5G, rete scolastica, iOS/Safari/Firefox. La compilazione Windows non equivale a quei test. Nessuna richiesta di nuovi test Android all’utente.

I report in `docs/test-results/` conservano i propri hash: non vengono etichettati come rieseguiti su un HTML diverso. Quelli **`qr-internet-`** documentano la precedente funzione Internet; quelli **`project-credits-`** verificano l’aggiornamento attuale dei crediti. Sono conservati anche i primi tentativi incompleti del laboratorio.

## Fonti e materiale originale

Sono conservati sorgenti browser/Go/Python, dipendenza QR vendorizzata, tutti gli asset e le relative licenze, esempi e guide. **[Fonti e licenze](SOURCES_AND_LICENSES.md)** · **[Matrice asset](ASSET_MATRIX.md)** · **[README 3.3.1 storico](docs/storico/README_3_3_1_prima_QR_Internet.md)**.

Le fotografie conservano le loro licenze; LPC non è interamente CC0; il logo ufficiale Casardi non è un’immagine generata. Le dodici scene NES sono illustrazioni assistite da IA, non rilievi storici. La foto Casardi resta quella storica del 1936. Si conservano attribuzioni, limiti e documentazione della base.

## Ricompilazione e QA per manutentori

Non necessarie all’operatore:

```sh
cd service
go test -mod=vendor -race -count=1 -v ./...
cd ..
python scripts/build_standalone.py
python scripts/build_service.py --go /percorso/go --native /percorso/casardi-service
python scripts/qr_internet_live_test.py --binary /percorso/casardi-service
python scripts/qr_internet_ui_test.py --binary /percorso/casardi-service
python scripts/package_qr_internet.py
```

Go ≥1.24, qui 1.27.4 verificato; CGO disabilitato per l’EXE e dipendenza QR vendorizzata. I test Go con `-race` richiedono il toolchain C nella macchina QA, non sul PC dello stand. I due test Internet richiedono connessione e autorizzazione a creare un Quick Tunnel, che arrestano a fine prova. Le dipendenze del laboratorio non sono distribuite come runtime; per gli script nuovi servono anche Playwright, requests, OpenCV e NumPy.

I comandi sopra documentano la revisione QR Internet precedente: `package_qr_internet.py` mantiene i propri controlli rigorosi e non va usato con i vecchi report dopo aver modificato l’HTML. Anche `scripts/package.py` è storico.

Per riprodurre il solo aggiornamento dei crediti, conservare separatamente lo ZIP originale del commit `e72bfec` (SHA-256 `31574bec32b72d3174ff8c15c72dcac7e41cf7fcd9fb256402460b7f61593650`), quindi:

```sh
python scripts/build_standalone.py
python scripts/project_credits_integrity.py --baseline /percorso/zip-originale-e72bfec.zip
python scripts/project_credits_ui_test.py
python scripts/package_project_credits.py --baseline /percorso/zip-originale-e72bfec.zip --candidate
python scripts/project_credits_extracted_smoke.py --zip ../Cartolina_Casardi_Windows_LPC_QR_2026-27.zip
python scripts/package_project_credits.py --baseline /percorso/zip-originale-e72bfec.zip
```

Queste nuove prove richiedono Python, Playwright/Chromium e Pillow soltanto sul PC di laboratorio, non sul PC dello stand. Non ricompilano l’EXE e non avviano un tunnel. Toolchain, browser di QA, componente Cloudflare scaricato, credenziali, cache e dati dei visitatori sono esclusi dal pacchetto.
