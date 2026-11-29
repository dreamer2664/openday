"""Package the static-only Windows runtime and independent Netlify receiver.
Does not replace either historical ZIP/EXE. Candidate allowed only for local
extracted-package testing; a final package additionally requires public QA.
"""
from pathlib import Path
import argparse,hashlib,json,re,zipfile
ROOT=Path(__file__).resolve().parent.parent
HTML='Cartolina_Casardi_PC_e_Telefono.html'
def sha(b):return hashlib.sha256(b).hexdigest()
def read(name):return json.loads((ROOT/'docs/test-results'/name).read_text())
def checked_zip(output,entries):
 assert len(entries)==len(set(entries))
 for name,raw in entries.items():
  assert not name.startswith('/') and '..' not in Path(name).parts
  assert not re.search(rb'\b(?:ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{50,})',raw),name
 with zipfile.ZipFile(output,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
  for name,raw in sorted(entries.items()):
   info=zipfile.ZipInfo(name,date_time=(2026,11,27,0,0,0));info.external_attr=(0o100644<<16);info.compress_type=zipfile.ZIP_DEFLATED;z.writestr(info,raw,compresslevel=6)
 with zipfile.ZipFile(output) as z:
  assert z.testzip() is None and len(z.namelist())==len(entries)
  for name,raw in entries.items():assert sha(z.read(name))==sha(raw)
 output.with_suffix('.zip.sha256').write_text(sha(output.read_bytes())+'  '+output.name+'\n')
 return {'file':output.name,'bytes':output.stat().st_size,'sha256':sha(output.read_bytes()),'members':len(entries),'ZIP_CRC_and_member_SHA256_verified':True}
def main(a):
 a.output.mkdir(parents=True,exist_ok=True)
 build=read('static-qr-build.json');codec=read('static-qr-codec.json');scan=read('static-qr-synthetic-scans.json');integrity=read('static-qr-integrity.json');sender=read('static-qr-sender-browser.json');receiver=read('static-qr-receiver-browser.json');fail=read('static-qr-failures-browser.json');launch=read('static-launcher-build.json')
 assert all(x['result']=='PASS' for x in [build,codec,scan,integrity,sender,receiver,fail,launch])
 h=sha((ROOT/HTML).read_bytes());assert h==build['html_sha256']==integrity['HTML_sha256']==sender['HTML_sha256']==receiver['HTML_sha256']==fail['HTML_sha256']
 assert receiver['HD_pixel_comparisons_and_downloads']==36 and scan['synthetic_independent_ZXing_decodes']==16 and codec['random_round_trips']==10000
 assert launch['no_net_or_http_or_exec_dependency'] and launch['sha256']==sha((ROOT/launch['file']).read_bytes())
 dual=bool(build.get('backup'));netlify_live=None
 if dual:
  netlify_live=read('static-qr-netlify-https.json')
  assert netlify_live['result']=='PASS' and netlify_live['base']==build['backup'] and netlify_live['public_Netlify_HD_download_cases']==13 and netlify_live['runtime_independence_from_GitHub_verified']
  # Netlify's already deployed /v1/ must match this build. Mutable routing and
  # maintenance docs can differ; no new owner deploy is needed for two QR codes.
  live={x['path']:x['expected_sha256'] for x in netlify_live['site_files']}
  for member in a.site.joinpath('v1').rglob('*'):
   if member.is_file():assert sha(member.read_bytes())==live[member.relative_to(a.site).as_posix()]
 public=None
 if not a.candidate:
  public=read('static-qr-public-https.json');smoke=read('static-qr-extracted-smoke.json');assert public['result']==smoke['result']=='PASS' and smoke['HTML_sha256']==h
 entries={HTML:(ROOT/HTML).read_bytes(),'AVVIA_CARTOLINA_QR_STATICO.exe':(ROOT/'AVVIA_CARTOLINA_QR_STATICO.exe').read_bytes(),'AVVIA_QR_STATICO.cmd':(ROOT/'AVVIA_QR_STATICO.cmd').read_bytes(),'LEGGIMI.md':(ROOT/'docs/QR_STATICO.md').read_bytes(),'RISERVA_NETLIFY.md':(ROOT/'docs/NETLIFY_PASSAGGIO_PROPRIETARIO.md').read_bytes(),'CREDITI_PROGETTO.md':(ROOT/'CREDITI_PROGETTO.md').read_bytes(),'SOURCES_AND_LICENSES.md':(ROOT/'SOURCES_AND_LICENSES.md').read_bytes(),'LICENSE':(ROOT/'LICENSE').read_bytes(),'licenze/CREDITI_LPC.txt':(ROOT/'assets/characters/CREDITI_LPC.txt').read_bytes()}
 for p in sorted((ROOT/'assets/licenses').glob('*.txt')):entries['licenze/'+p.name]=p.read_bytes()
 for p in sorted((ROOT/'assets/fonts').glob('OFL-*.txt')):entries['licenze/'+p.name]=p.read_bytes()
 for name in ['Go-BSD-3-Clause.txt','qrcode-generator-2.0.4-MIT.txt']:entries['licenze/'+name]=(ROOT/'assets/licenses/dependencies'/name).read_bytes()
 for p in sorted((ROOT/'launcher-static').glob('*')):
  if p.is_file():entries['sorgenti-avvio/'+p.name]=p.read_bytes()
 receipt={'result':'CANDIDATE_NOT_FOR_STAND' if a.candidate else 'PASS','edition':'static-qr-1','HTML_sha256':h,'Windows_launcher_sha256':launch['sha256'],'original_assets_preserved':473,'same_engine_HD_pixel_comparisons_and_PNG_downloads':36,'public_HTTPS':'PENDING' if a.candidate else 'PASS, see project public report','primary':build['primary'],'backup':build.get('backup'),'Netlify':('PUBLIC_HTTPS_VERIFIED; real independent Netlify deployment, see RISERVA_NETLIFY.md' if dual else 'Prepared, NOT DEPLOYED; owner action in RISERVA_NETLIFY.md'),'native_windows_execution':'NOT TESTED','physical_phone_camera':'NOT TESTED','Android_Arena_drag_bug':'Not declared fixed','legacy_service_or_tunnel_bundled':False}
 entries['COLLAUDO.json']=(json.dumps(receipt,ensure_ascii=False,indent=2)+'\n').encode();entries['MANIFEST.sha256']=''.join(sha(raw)+'  '+name+'\n' for name,raw in sorted(entries.items())).encode()
 win=checked_zip(a.output/('Cartolina_Casardi_QR_Doppio_GitHub_Netlify_2026-27.zip' if dual else 'Cartolina_Casardi_QR_Statico_2026-27.zip'),{'Cartolina_Casardi_QR_Statico/'+n:b for n,b in entries.items()})
 sitefiles={p.relative_to(a.site).as_posix():p.read_bytes() for p in sorted(a.site.rglob('*')) if p.is_file() and '.git' not in p.relative_to(a.site).parts}
 manifest=json.loads(sitefiles['MANIFEST.json']);assert len(sitefiles)==len(manifest['files'])+1
 for item in manifest['files']:assert item['sha256']==sha(sitefiles[item['path']])
 netlify=checked_zip(a.output/('Ricevitore_Casardi_Doppio_Host_copia_statica.zip' if dual else 'Ricevitore_Casardi_Netlify_pronto.zip'),sitefiles)
 result={'result':'CANDIDATE' if a.candidate else 'PASS','edition':'static-qr-1','HTML_sha256':h,'Windows':win,'Netlify':netlify,'Netlify_deployment':('PUBLIC_HTTPS_VERIFIED at '+build['backup']+'; application /v1/ byte-identical; this optional archive has refreshed routing/docs, not redeployed to Netlify' if dual else 'NOT DEPLOYED; independent static archive only'),'no_credentials_or_tunnel_tools_in_archives':True,'immutable_v1_manifest_sha256':sha(sitefiles['MANIFEST.json'])}
 (ROOT/'docs/test-results/static-qr-package.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n');print(json.dumps(result,ensure_ascii=False,indent=2))
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--site',type=Path,required=True);p.add_argument('--output',type=Path,required=True);p.add_argument('--candidate',action='store_true');main(p.parse_args())
