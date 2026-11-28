"""Credits-only integrity check against the previous, immutable PC archive.
Baseline: commit e72bfec0e102292887d2b2b66c96d42b38fc603b, ZIP SHA256 below.
  python scripts/project_credits_integrity.py --baseline /path/to/old.zip
No Windows execution or new real public tunnel run is implied.
"""
from pathlib import Path
import argparse,hashlib,json,re,zipfile
ROOT=Path(__file__).resolve().parent.parent
BASE_ZIP='31574bec32b72d3174ff8c15c72dcac7e41cf7fcd9fb256402460b7f61593650'
def sha(b):return hashlib.sha256(b).hexdigest()
def main(baseline,inventory):
 assert sha(baseline.read_bytes())==BASE_ZIP,'The original parent ZIP is required, not the new credits ZIP.'
 with zipfile.ZipFile(baseline) as z:
  old=z.read('casardi_postcard/Cartolina_Casardi_PC_e_Telefono.html');new=(ROOT/'Cartolina_Casardi_PC_e_Telefono.html').read_bytes()
  scripts=lambda s:re.findall(rb'<script\b[^>]*>.*?</script>',s,re.S)
  fonts=lambda s:re.findall(rb'data:font/woff;base64,[A-Za-z0-9+/=]+',s)
  assert scripts(old)==scripts(new) and len(scripts(new))>=2
  assert fonts(old)==fonts(new) and len(fonts(new))==3
  assets=[];go=[];items={};changed=[];unchanged=0
  allowed_changes={"Cartolina_Casardi_PC_e_Telefono.html","MANIFEST.sha256","README.md","TEST_REPORT.md","browser/interface.css","browser/interface.html","docs/test-results/standalone-build.json"}
  for f in z.infolist():
   rel=f.filename.removeprefix('casardi_postcard/');p=ROOT/rel;raw=z.read(f)
   items[rel]={'bytes':len(raw),'sha256':sha(raw),'git_blob_sha1':hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()}
   assert p.is_file(),rel
   if p.read_bytes()!=raw:
    assert rel in allowed_changes,'Unexpected baseline modification: '+rel
    changed.append(rel)
   else:unchanged+=1
   if rel.startswith('assets/'):
    assert p.read_bytes()==raw,rel;assets.append(rel)
   if rel.startswith('service/'):
    assert p.read_bytes()==raw,rel;go.append(rel)
  assert len(assets)==473
  for rel in ['AVVIA_CARTOLINA_WINDOWS.exe','browser/app.js','browser/bridge.js','browser/composition.js','browser/render.js','browser/sprites.js','browser/layout-editor.js','browser/layout-editor.css','start.cmd','start.sh']:
   assert (ROOT/rel).read_bytes()==z.read('casardi_postcard/'+rel),rel
  assert (ROOT/'browser/interface.css').read_bytes().startswith(z.read('casardi_postcard/browser/interface.css'))
  if inventory:inventory.write_text(json.dumps(items,indent=2)+'\n')
 result={'result':'PASS','update':'project-credits-1','project_credit':'Ideazione e creazione: CARLO RELLA','baseline_commit':'e72bfec0e102292887d2b2b66c96d42b38fc603b','baseline_zip_sha256':BASE_ZIP,'baseline_html_sha256':sha(old),'html_sha256':sha(new),'asset_files_byte_exact':len(assets),'go_source_and_vendor_files_byte_exact':len(go),'windows_exe_byte_exact':True,'windows_exe_sha256':sha((ROOT/'AVVIA_CARTOLINA_WINDOWS.exe').read_bytes()),'all_embedded_scripts_and_data_byte_exact':True,'embedded_fonts_byte_exact':True,'qr_and_drag_javascript_unchanged':True,'existing_licenses_unchanged':True,'all_unchanged_baseline_files_byte_exact':unchanged,'changed_baseline_paths_only_allowed_static_docs_evidence':sorted(changed),'original_interface_css_preserved':True,'credit_locations':['Welcome screen','Info dialog'],'native_windows_execution':'NOT TESTED','public_tunnel_rerun_for_static_credits':'NOT RUN; unchanged backend/EXE and embedded JS; parent QR Internet reports retain their original input hashes.'}
 (ROOT/'docs/test-results/project-credits-integrity.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n');print(json.dumps(result,ensure_ascii=False,indent=2))
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--baseline',type=Path,required=True);p.add_argument('--inventory',type=Path);a=p.parse_args();main(a.baseline.resolve(),a.inventory.resolve() if a.inventory else None)
