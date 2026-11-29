#!/usr/bin/env python3
"""Named cultural subjects only. Standard library; no keys, raw pictures or geocoding."""
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import urlencode, quote
from urllib.error import HTTPError, URLError
from datetime import date
import time, json, csv, re, html, hashlib
ROOT=Path(__file__).resolve().parents[2]; DOC=ROOT/'docs'; DAY=str(date.today())
COMMONS='https://commons.wikimedia.org/w/api.php'; LOG=[]; RECORD={}
def get(url,params):
    full=url+('?' + urlencode(params) if params else '')
    for attempt in range(2):
        try:
            with urlopen(Request(full,headers={'User-Agent':'CasardiOpenDay/1.0 (cultural educational exhibit; github.com/dreamer2664/openday)'}),timeout=12) as r: data=json.load(r)
            LOG.append({'query':full,'date':DAY,'status':200}); return data
        except (HTTPError,URLError,TimeoutError,ValueError) as e:
            status=getattr(e,'code',type(e).__name__);LOG.append({'query':full,'date':DAY,'status':status});
            if attempt or status not in (429,502,503,504):break
            after=int(e.headers.get('Retry-After','2')) if str(e.headers.get('Retry-After','2')).isdigit() else 2
            if after>12:break
            time.sleep(max(2,after))
    return {}
def plain(s):return html.unescape(re.sub('<[^>]+>','',s or '')).strip()
def metadata(subject,kind):
    params={'action':'query','generator':'search','gsrsearch':subject,'gsrnamespace':6,'gsrlimit':30,'prop':'imageinfo','iiprop':'url|extmetadata|size|sha1','format':'json'}
    for _ in range(2):
        j=get(COMMONS,params)
        for p in j.get('query',{}).get('pages',{}).values():
            if 'imageinfo' not in p:continue
            i=p['imageinfo'][0]; key=i['sha1']; title=p['title']; ext=i.get('extmetadata',{}); field=lambda n:plain(ext.get(n,{}).get('value',''))
            direct=title=='File:Liceo Classico Alfredo Casardi Barletta.jpg'
            if kind=='A' and not direct:continue # no extrapolation from nearby results
            if key in RECORD:continue
            RECORD[key]={'id':'EVD-1936' if direct else 'CULT-'+str(p['pageid']),'classe':'A' if direct else kind,'stato':'verificata visivamente' if direct else 'candidata; non usata','titolo':title,'sorgente':'Wikimedia Commons','id_remoto':p['pageid'],'pagina':i.get('descriptionurl',''),'autore':field('Artist'),'data_fonte':field('DateTimeOriginal'),'consultazione':DAY,'licenza_dichiarata':field('LicenseShortName'),'url_licenza':field('LicenseUrl') or ('https://creativecommons.org/publicdomain/zero/1.0/' if direct else ''),'sha1_remoto':key,'asset_locale':'src/assets/archivio.jpg' if direct else '', 'riuso':'CC0; fotografia ricompressa' if direct else 'solo indice; ricontrollare i diritti prima di usare','soggetto_query':subject,'coordinate':'non raccolte','nota_privacy':'nessuna persona riconoscibile' if direct else 'immagine non acquisita'}
        if 'continue' not in j:break
        params.update(j['continue']);time.sleep(.6)
if __name__=='__main__':
    for q,k in [('"Liceo Classico Alfredo Casardi Barletta"','A'),('"Palazzo della Marra" Barletta','B'),('"Teatro Curci" Barletta','B')]:metadata(q,k)
    ov=get('https://api.openverse.org/v1/images/',{'q':'Liceo Casardi','page_size':20,'license':'cc0,by,by-sa'});LOG.append({'openverse':[{'id':v['id'],'pagina':v.get('foreign_landing_url'),'titolo':v['title'],'licenza':v['license']} for v in ov.get('results',[])]})
    ia=get('https://archive.org/metadata/liceo-casardi-barletta',{});LOG.append({'archive':ia.get('metadata',{}).get('identifier'),'license':ia.get('metadata',{}).get('licenseurl')})
    rows=sorted(RECORD.values(),key=lambda r:(r['classe'],r['id']));
    if not rows or rows[0]['id']!='EVD-1936':raise SystemExit('Fonte primaria non disponibile: indice precedente conservato')
    with open(DOC/'EVIDENCE_CATALOG.csv','w',newline='',encoding='utf-8') as f:
        w=csv.DictWriter(f,fieldnames=rows[0].keys());w.writeheader();w.writerows(rows)
    (DOC/'research'/'query-log.json').write_text(json.dumps(LOG,ensure_ascii=False,indent=2)+'\n');print(len(rows),'record unici:',sum(r['classe']=='A' for r in rows),'diretti;',len(rows)-1,'candidati culturali.')
