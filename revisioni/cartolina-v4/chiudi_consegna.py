"""Freeze local deliverables from the anonymously re-downloaded immutable files.
Does not publish or use credentials. Post-publication receipts stay outside the
source ZIP they verify, avoiding a circular 'archive contains its own hash'.
"""
from pathlib import Path
import hashlib,json,shutil
R=Path(__file__).resolve().parent;HOME=R.parent;CACHE=HOME/'.cache/casardi-revisione-4';qa=json.loads((R/'qa-pubblicazione-finale.json').read_text());build=json.loads((R/'build-report.json').read_text());packages=json.loads((R/'pacchetti-consegna.json').read_text());repro=json.loads((R/'riproducibilita-da-ZIP.json').read_text());pages=json.loads((R/'verifica-pages-finale.json').read_text())
assert qa['status']=='PASS' and len(qa['flows'])==6 and len(qa['old_QR'])==6
assert repro['result']=='PASS' and repro['package_sha256']==next(x['sha256'] for x in packages['packages'] if x['file']=='Cartolina_Casardi_Revisione_4_Completa.zip')
items=[]
for row in qa['downloads']:
 src=CACHE/'download-verificati'/row['file'];assert hashlib.sha256(src.read_bytes()).hexdigest()==row['sha256'];item=dict(row)
 if row['file'].startswith('Cartolina_Casardi_Revisione_4'):
  dest=HOME/row['file'];shutil.copyfile(src,dest);assert hashlib.sha256(dest.read_bytes()).hexdigest()==row['sha256'];(HOME/(row['file']+'.sha256')).write_text(row['sha256']+'  '+row['file']+'\n');item['workspace_file']=dest.name
 else:item['workspace_note']='Available at the verified immutable URL; the cache copy is disposable. Not duplicated into durable snapshot.'
 items.append(item)
receipt={'edition':'4.0.0','project_credit':'Ideazione e creazione: CARLO RELLA','wire_revision':build['wire_revision'],'main_source_commit':qa['source_commit'],'receiver_commit':'c59158c82255e2957eb3f42b8bf08c05dea7f948','studio_commit':'a5887f770a4314099fef41fc10241c66482606f8','creator_online':'https://dreamer2664.github.io/cartolina-casardi-ricezione/studio-v4/','receiver_primary':'https://dreamer2664.github.io/cartolina-casardi-ricezione/v2/','receiver_backup_v2':None,'old_QR_v1_rechecked':True,'old_QR_actual_downloads':len(qa['old_QR']),'public_studio_roundtrip_cases':len(qa['flows']),'public_studio_PNG_downloads':len(qa['flows'])*2,'public_studio_files_exact':len(qa['files']),'verified_at_UTC_from_test_clock':qa['verified_at_UTC'],'files':items,'source_ZIP_fresh_rebuild_files_exact':repro['files_byte_exact'],'Pages_configuration_unchanged':True,'no_new_paid_service_or_account':True,'postpublication_receipts_outside_verified_ZIP':True,'not_certified':['Sub-2s readiness on all 4G profiles','All startup long tasks below 100ms','Total/native/browser RAM below 150MB','Native Windows or physical phone/camera/share/printer tests'],'legacy_network_note':'An initial WebKit run on the unchanged Netlify v1 receiver reported missing fonts. Original font HTTP bytes then verified exact; isolated retry and complete rerun produced the original PNG on all three engines and both v1 hosts. Cause not established; earlier partial receipt retained.'}
(HOME/'Consegna_Revisione_Cartolina_Casardi.json').write_text(json.dumps(receipt,ensure_ascii=False,indent=2)+'\n');(R/'consegna-finale.json').write_text(json.dumps(receipt,ensure_ascii=False,indent=2)+'\n')
ziprow=next(x for x in items if x['file']=='Cartolina_Casardi_Revisione_4_Completa.zip');htmlrow=next(x for x in items if x['file'].endswith('.html'));net=next(x for x in items if x['file'].startswith('Netlify'))
md=f'''# Verifica della pubblicazione e collegamenti definitivi

**Cartolina Casardi · revisione 4.0.0**  
**Ideazione e creazione: CARLO RELLA.** Attribuzioni dei materiali conservate separatamente.

## Usa o scarica

- **Creatore online:** https://dreamer2664.github.io/cartolina-casardi-ricezione/studio-v4/
- **Ricevitore v2:** https://dreamer2664.github.io/cartolina-casardi-ricezione/v2/
- **[Pacchetto completo con HTML, sorgenti, guida, licenze e prove]({ziprow['url']})** — {ziprow['bytes']:,} byte.
- **HTML autonomo:** `Cartolina_Casardi_Revisione_4.html`, presente anche singolarmente nel workspace — {htmlrow['bytes']:,} byte.
- **[Pacchetto Netlify completo, v1 conservata e v2 aggiunta]({net['url']})** — {net['bytes']:,} byte; **preparato ma non attivato**.
- **Sorgenti consultabili:** https://github.com/dreamer2664/openday/tree/{qa['source_commit']}/revisioni/cartolina-v4

L’HTML offline va scaricato e aperto in un browser aggiornato; le anteprime degli allegati possono bloccare download e API. Il PC crea anche senza rete. Per ricostruire dal QR sul telefono **serve Internet**. Il QR contiene scelte, non un file PNG; copia del codice e mailto non sono canali di trasporto PNG offline.

## Prova reale del sito

Verifica conclusa secondo l’orologio UTC del collaudo: `{qa['verified_at_UTC']}`.

- **{len(qa['files'])} file dello studio/documentazione/manifest** scaricati anonimamente e confrontati con i file pubblicati.
- **6 percorsi reali**, foto e NES × Chromium, Firefox e WebKit, con 18 immagini della welcome e tutte le 12 miniature dello stile decodificate senza errori HTTP.
- **12 download PNG**: sei dal creatore pubblico e sei dai rispettivi ricevitori v2; 3000×2000 e **pixel identici all’interno dello stesso motore**. Non viene promessa identità tra motori diversi.
- Due avatar completi nel roundtrip pubblico; composizioni più complesse con drago, sticker e targhetta verificate separatamente nei report inclusi.
- **6 download aggiuntivi con il vecchio codice v1 originale**, tre motori × i due hosting già esistenti.
- I tre artefatti principali sono stati riscaricati dal commit immutabile `{qa['source_commit']}` **senza autenticazione**. SHA-256 e CRC ZIP corrispondono.
- Dallo ZIP completo estratto in una cartella nuova, Python standard ricostruisce **{repro['files_byte_exact']} file byte-identici**, inclusa la variante web corretta. Non serve Python agli utilizzatori dell’app.
- La configurazione Pages di openday rimane workflow/main/docs; quella del ricevitore rimane legacy/main/root. Nessuna configurazione, dominio, account o pagamento aggiunto.

Il controllo di rete ha individuato e permesso di correggere percorsi delle miniature della sola variante web. La correzione non ha cambiato un byte dell’HTML autonomo o del ricevitore v2 congelato. La prima ricevuta negativa è conservata.

**Nota di affidabilità storica:** in un primo passaggio WebKit ha mostrato l’errore di font nel vecchio ricevitore Netlify v1. I font originali sono poi risultati HTTP 200 e byte-identici; una verifica isolata e il rerun completo hanno prodotto il PNG nei tre motori su entrambi gli hosting. La causa del singolo errore non è accertata. Non è stato modificato v1 per mascherarlo e non si promette infallibilità di rete o del browser.

## Cosa resta aperto

1. **Netlify v2:** il proprietario deve caricare il pacchetto completo nel progetto esistente `ricevitore.netlify.app`. Non è una richiesta di collaudo: dopo quell’unico upload si può verificare autonomamente il nuovo endpoint e abilitare il secondo QR. Fino ad allora il creatore mostra solo il QR GitHub v2 verificato. I vecchi QR dei due ricevitori v1 restano separati.
2. **Prestazioni:** web pronto in 1.856 ms nel profilo da 20 Mbps del campione finale, ma 5.414 ms nel profilo da 1,6384 Mbps, entrambi RTT 150 ms/CPU 4×. Non è una prova Lighthouse o su un telefono fisico; il limite di due secondi non è universale. Alcuni long task globali superano 100 ms.
3. **Memoria:** misura disponibile solo dell’heap JS durante l’export, non della RAM totale con immagini/canvas/GPU. Il limite totale di 150 MB resta non certificato.
4. **Hardware:** niente collaudo Windows nativo, fotocamera Android/iPhone, condivisione nativa o stampante fisica. Il vecchio problema Android/Arena non è dichiarato risolto.
5. **Qualità/privacy:** fotografie AVIF lossy con le dimensioni originali e ammorbidimento delle texture dichiarato; sfondi NES/sticker pixel-esatti. Scadenza applicata dal browser, aggirabile e non una revoca sicura. Nessun dato personale persistito dall’app; log/cronologia di hosting, browser e scanner non dipendono dall’app.

## Integrità

| File | SHA-256 |
|---|---|
| HTML | `{htmlrow['sha256']}` |
| ZIP completo | `{ziprow['sha256']}` |
| ZIP Netlify v1+v2 | `{net['sha256']}` |

Il rapporto tecnico dettagliato del pacchetto rimane valido; questo addendum registra le prove successive alla pubblicazione. Le ricevute post-pubblicazione stanno intenzionalmente fuori dall’archivio di cui certificano l’hash. Non occorre ripetere prove da parte dell’utente.
'''
(R/'ESITO_PUBBLICAZIONE.md').write_text(md);(HOME/'Revisione_Cartolina_Casardi_Verifica_online.md').write_text(md)
(HOME/'Revisione_Cartolina_Casardi_Rapporto.md').write_text((R/'RAPPORTO_REVISIONE.md').read_text()+'\n\n---\n\n'+md)
print(json.dumps({'HTML':htmlrow['bytes'],'ZIP':ziprow['bytes'],'public_flows':len(qa['flows']),'old_v1_downloads':len(qa['old_QR']),'Netlify_v2_activated':False},indent=2))
