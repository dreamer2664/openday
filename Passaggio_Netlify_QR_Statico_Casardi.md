# Netlify Free · unico passaggio esterno non eseguibile senza il proprietario

La copia statica completa è preparata in `Ricevitore_Casardi_Netlify_pronto.zip`. **Non è già pubblicata**: in questa sessione non è disponibile un account Netlify autorizzato, il suo piano effettivo, il consenso al badge/condizioni o una sua URL pubblica verificata. Non va confuso un test locale con una pubblicazione.

## Operazione necessaria del proprietario

1. Accedere al proprio account Netlify, scegliere/controllare un team **Free**, verificare il residuo mensile e non attivare un upgrade o un metodo di addebito automatico. Se l’account è su un piano legacy o diverso, controllarne le condizioni: non dedurle dal nome del servizio.
2. Creare un nuovo progetto con **Add new project → Deploy manually / Netlify Drop** e caricare lo ZIP preparato, oppure la sua cartella estratta. Alla radice devono esserci `index.html`, `v1/`, `_headers`, `netlify.toml`, `routing.json`, non una cartella contenitore aggiuntiva. Nessun comando di build, funzione o database.
3. Rivendicare il progetto nel proprio account se richiesto. **Un caricamento anonimo non basta**: Netlify Drop può restare temporaneamente protetto da password e il progetto rivendicato può essere privato.
4. Nelle impostazioni del progetto verificare **General → Visitor access → Project visibility → Public**, inclusa la produzione. Confermare soltanto condizioni compatibili con l’uso scolastico. I nuovi progetti Free pubblici possono avere il badge obbligatorio Powered by Netlify: non serve pagare per questa soluzione e non si devono aggirare le condizioni del fornitore.
5. Comunicare soltanto l’URL reale `https://NOME-EFFETTIVO.netlify.app/`. **Non servono password dell’account o token inviati in chat.** Con un accesso/delega autorizzata equivalente si può completare via API, ma non è disponibile qui.

## Dopo l’operazione del proprietario

Il manutentore deve ancora verificare anonimamente HTTPS, assenza di login/password, CSP/badge, ricostruzione di QR normali e massimi, download PNG/crediti e richieste rivolte solo all’origin Netlify, con GitHub deliberatamente bloccato nel test. Solo allora:

- impostare `backup` in `STATIC_QR_CONFIG.json` e il routing al vero URL `/v1/`;
- rigenerare l’HTML/pacchetto PC e ritestare i due QR, senza modificare il motore/asset congelato in `/v1/`;
- aggiornare `routing.json` nelle due pubblicazioni mantenendo gli asset indipendenti;
- consegnare all’operatore il nuovo pacchetto con **entrambi** i QR personali. I programmi già scaricati non si aggiornano da soli.

L’avviso sul PC resta esplicito finché questa sequenza non è conclusa. Due QR non sono failover automatico: se il primo hosting non restituisce nemmeno l’HTML, si usa il secondo QR già visibile al PC. Il link dentro la pagina non può apparire prima che la pagina carichi.

## Quote Free verificate nella documentazione ufficiale

Piano credit-based: 300 crediti/mese; deploy di produzione riuscito 15, banda 20/GB, richieste 2/10.000. Il limite Free è rigido e l’esaurimento può sospendere **tutti i progetti del team** fino al ripristino quota. Non promettere un numero illimitato/garantito di visitatori. Un solo deploy lascia 285 crediti, cioè 14,25 GB al massimo se nessun’altra voce consumasse crediti. Cache, riaperture, altri progetti e nuovi deploy cambiano il risultato.

Fonti: [piani](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/), [consumo](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/), [Drop](https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/), [visibilità](https://docs.netlify.com/manage/security/secure-access-to-sites/project-visibility/), [badge](https://docs.netlify.com/manage/projects/powered-by-netlify-badge/).

Il badge è iniettato dal fornitore alla consegna e può introdurre script/frame o memoria locale per la chiusura. Il Canvas esporta solo la composizione originale, non uno screenshot della pagina, ma questa distinzione **non è una verifica del badge su un account reale**. Le restrizioni CSP e la visualizzazione vanno collaudate sul sito effettivo prima di dichiararlo pronto.
