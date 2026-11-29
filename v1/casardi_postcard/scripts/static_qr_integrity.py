"""Verify a candidate against the immutable 66c0471 ZIP without changing it.
Checks all 473 old assets, exact original rendering/editor code, embedded data
and fonts, split delivery bytes, manifests, bounded schema and local resources.
"""
from pathlib import Path
from html.parser import HTMLParser
import argparse,base64,hashlib,json,re,zipfile
ROOT=Path(__file__).resolve().parent.parent
HTML='Cartolina_Casardi_PC_e_Telefono.html'
BASE_SHA='41ce4beff796d24aaaf823c9ab99ec411df4043cc696a8961167c59eb94bff76'
def sha(b):return hashlib.sha256(b).hexdigest()
def portable(text):return json.loads(re.search(r'<script id="embedded-data" type="application/json">(.*?)</script>',text,re.S)[1])
class Tags(HTMLParser):
 def __init__(self):super().__init__();self.tags=[]
 def handle_starttag(self,t,a):self.tags.append((t,dict(a)))
def main(a):
 original=a.baseline.read_bytes();assert sha(original)==BASE_SHA,'Not the immutable 66c0471 archive'
 with zipfile.ZipFile(a.baseline) as z:
  old=lambda p:z.read('casardi_postcard/'+p)
  assets=[i for i in z.namelist() if i.startswith('casardi_postcard/assets/') and not i.endswith('/')]
  assert len(assets)==473
  for name in assets:assert z.read(name)==(ROOT/name.removeprefix('casardi_postcard/')).read_bytes(),name
  same=['browser/sprites.js','browser/render.js','browser/composition.js','browser/layout-editor.js','browser/layout-editor.css','browser/interface.css','AVVIA_CARTOLINA_WINDOWS.exe','service/main.go','service/internet.go']
  for p in same:assert old(p)==(ROOT/p).read_bytes(),p
  source=old(HTML).decode();target=(ROOT/HTML).read_text();before=portable(source);after=portable(target);assert before==after
  assert re.findall(r'@font-face\{[^}]*\}',source)==re.findall(r'@font-face\{[^}]*\}',target)
  # The private job(), UI and all authoring/event logic remain the old code,
  # with only three explicit static-distribution integration replacements.
  expected=old('browser/app.js').decode().replace('  if(invalidate)CasardiBridge.clear();','  CasardiStaticQR.clear();\n  if(invalidate)CasardiBridge.clear();').replace("$('#result').hidden=false;CasardiBridge.publish(state.file);","$('#result').hidden=false;CasardiStaticQR.publish(data);").replace('   CasardiBridge.init();state.ready=true;','   CasardiStaticQR.init();state.ready=true;')
  assert expected==(ROOT/'browser/app.js').read_text()
 coretext=(a.site/'v1/data.js').read_text();core=json.loads(coretext.split('const PORTABLE=',1)[1].split(';\nconst CASARDI_WIRE_SCHEMA=',1)[0]);count=0
 for category in ['images','stickerImages']:
  for sid,modes in before[category].items():
   for mode,uri in modes.items():
    relative=core[category][sid][mode];assert not relative.startswith(('/','http:','https:','//')) and '..' not in relative.split('/')
    assert (a.site/'v1'/relative).read_bytes()==base64.b64decode(uri.split(',',1)[1]);count+=1
 assert count==40
 for key in core:
  if key not in ['images','stickerImages']:assert core[key]==before[key],key
 for i,name in enumerate(['cinzel','garamond','casardi-pixel']):
  uri=re.search('data:font/woff;base64,([A-Za-z0-9+/=]+)',re.findall(r'@font-face\{[^}]*\}',source)[i])[1];assert (a.site/'v1/fonts'/(name+'.woff')).read_bytes()==base64.b64decode(uri)
 for n in ['sprites.js','composition.js','render.js']:assert (ROOT/'browser'/n).read_bytes()==(a.site/'v1'/n).read_bytes()
 manifest=json.loads((a.site/'MANIFEST.json').read_text());listed={x['path'] for x in manifest['files']};actual={p.relative_to(a.site).as_posix() for p in a.site.rglob('*') if p.is_file() and '.git' not in p.relative_to(a.site).parts and p.name!='MANIFEST.json'};assert listed==actual
 for item in manifest['files']:
  raw=(a.site/item['path']).read_bytes();assert len(raw)==item['bytes'] and sha(raw)==item['sha256'],item['path']
 page=(a.site/'v1/index.html').read_text();parser=Tags();parser.feed(page)
 for tag,attrs in parser.tags:
  if tag=='script' and attrs.get('src'):assert attrs['src'].endswith('.js') and '/' not in attrs['src']
  if tag=='link' and attrs.get('rel')=='stylesheet':assert '/' not in attrs['href'] and attrs['href'].endswith('.css')
 assert 'connect-src \'self\'' in page and 'unsafe-eval' not in page and 'unsafe-inline' not in page
 inline=re.findall(r'<script>(.*?)</script>',page,re.S);assert len(inline)==1;assert 'sha256-'+base64.b64encode(hashlib.sha256(inline[0].encode()).digest()).decode() in page
 assert 'CARLO RELLA' in page and 'no-referrer' in page and 'localStorage' not in (ROOT/'browser/receiver.js').read_text()
 assert not any((a.site/p).exists() for p in ['.env','functions','netlify/functions','_redirects'])
 result={'result':'PASS','edition':'static-qr-1','baseline_commit':'66c047111ad9f406c61bdd0542e8c2b0f3373860','baseline_ZIP_sha256':BASE_SHA,'HTML_sha256':sha((ROOT/HTML).read_bytes()),'original_assets_byte_exact':473,'original_embedded_payload_equal':True,'original_embedded_fonts_byte_exact':3,'original_sprite_renderer_composition_editor_CSS_byte_exact':True,'old_Windows_service_and_binary_preserved_byte_exact':True,'creator_JS_only_three_explicit_static_integration_changes':True,'split_images_and_stickers_original_embedded_byte_exact':40,'split_fonts_original_embedded_byte_exact':3,'all_site_manifest_members_verified':len(listed),'local_asset_paths_and_strict_receiver_CSP':True,'private_state_not_in_site_files':'Only synthetic fixtures in QA, no visitor data','manual_native_Windows_and_physical_phone':'NOT TESTED'}
 (ROOT/'docs/test-results/static-qr-integrity.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n');print(json.dumps(result,ensure_ascii=False,indent=2))
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--baseline',type=Path,required=True);p.add_argument('--site',type=Path,required=True);main(p.parse_args())
