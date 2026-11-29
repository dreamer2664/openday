"""Actual anonymous public HTTPS delivery and browser PNG tests.
Unlike origin fixtures, this contacts the real configured GitHub Pages origin.
No token, Authorization header, GitHub API, owner cookie or tunnel is used.
"""
from pathlib import Path
import argparse,asyncio,copy,hashlib,json,sys,time,traceback,urllib.request
from urllib.parse import urlsplit,quote
from concurrent.futures import ThreadPoolExecutor
from playwright.async_api import async_playwright,expect
sys.path.insert(0,str(Path(__file__).resolve().parent))
from static_qr_browser_test import download,png_check,ready,encode_job,REF_RENDER
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'docs/test-results'
SHOTS=ROOT/'docs/screenshots-static-qr'
def sha(b):return hashlib.sha256(b).hexdigest()
def get(url):
 with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Casardi-anonymous-static-release-test','Cache-Control':'no-cache'}),timeout=50) as response:
  return response.status,response.url,response.read(),{k:response.headers[k] for k in ['Content-Type','Cache-Control','Content-Encoding','ETag','Server'] if k in response.headers}
async def main(a):
 primary=json.loads((ROOT/'STATIC_QR_CONFIG.json').read_text())['primary'];sitebase=primary.removesuffix('v1/');manifest=json.loads((a.site/'MANIFEST.json').read_text());fixtures=json.loads((OUT/'static-qr-fixtures.json').read_text());local=json.loads((OUT/'static-qr-receiver-browser.json').read_text());expected={(x['engine'],x['fixture']):x['RGBA_sha256'] for x in local['cases']}
 report={'result':'FAIL','scope':'Actual anonymous public HTTPS, no route fixture or account credentials','primary':primary,'site_files':[],'browser_cases':[],'physical_phone_camera':'NOT TESTED','native_Windows_execution':'NOT TESTED','Netlify':'Exercised separately in static-qr-netlify-https.json; this suite exercises actual GitHub Pages','HTTP_token_fragment_not_sent':True};start=time.monotonic()
 try:
  # Every published file, including all 24 background/style variants, stickers
  # and fonts, is downloaded anonymously and compared to the tested build.
  files=[*manifest['files'],{'path':'MANIFEST.json','bytes':(a.site/'MANIFEST.json').stat().st_size,'sha256':sha((a.site/'MANIFEST.json').read_bytes())}]
  def one(item):
   status,url,raw,headers=get(sitebase+quote(item['path']));assert status==200 and url.startswith(sitebase) and len(raw)==item['bytes'] and sha(raw)==item['sha256'],(item['path'],status,len(raw));return {'path':item['path'],'HTTP':status,'bytes':len(raw),'sha256':sha(raw),'headers':headers}
  with ThreadPoolExecutor(max_workers=5) as pool:report['site_files']=list(pool.map(one,files))
  print('PASS public HTTPS all',len(files),'files byte-exact',flush=True)
  # Root and code-less receiver must not expose any synthetic personal state.
  status,url,raw,headers=get(sitebase);assert status==200 and 'CARLO RELLA' in raw.decode();report['public_root_200']=True
  async with async_playwright() as p:
   for engine in ['chromium','firefox','webkit']:
    browser=await getattr(p,engine).launch(**({'args':['--no-sandbox']} if engine=='chromium' else {}));errors=[]
    try:
     extra=copy.deepcopy(fixtures[3]);extra['label']='photo_foro_all_details_multiscript';extra['job'].update(mode='photo',scene='foro',name='Ελληνικά & 漢字 # %');jobs=[fixtures[0],fixtures[2],fixtures[3],extra]
     if engine=='chromium':
      worst=copy.deepcopy(fixtures[3]);worst['label']='largest_photo_and_seven_unique_decorations';pictures=[x for x in manifest['files'] if x['path'].startswith('v1/images/') and x['path'].endswith('-photo.jpg')];largest=max(pictures,key=lambda x:x['bytes']);scene=Path(largest['path']).name.removesuffix('-photo.jpg');stickers=sorted([x for x in manifest['files'] if x['path'].startswith('v1/stickers/') and x['path'].endswith('-photo.png')],key=lambda x:x['bytes'],reverse=True);ids=[Path(x['path']).name.removesuffix('-photo.png') for x in stickers];worst['job'].update(mode='photo',scene=scene);worst['job']['composition']['plaque']['ornament']=ids[6];worst['job']['composition']['stickers']=[{'id':sid,'x':80+i*70,'y':320,'size':132,'rotation':0 if sid=='logo_casardi' else 30} for i,sid in enumerate(ids[:6])];jobs.append(worst)
     for f in jobs:
      token=f['token'] if f['job']==next((x['job'] for x in fixtures if x.get('token')==f.get('token')),None) else await encode_job(browser,f['job'])
      ctx=await browser.new_context(accept_downloads=True,viewport={'width':390,'height':844},has_touch=True);page=await ctx.new_page();requests=[];responses=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:requests.append(r) if r.url.startswith(('http:','https:')) else None);page.on('response',lambda r:responses.append(r) if r.url.startswith(('http:','https:')) else None)
      try:
       t=time.monotonic();await page.goto(primary+'#'+token);await ready(page);raw=await download(page);h=png_check(raw,f['job']);assert all('#' not in r.url and urlsplit(r.url).netloc==urlsplit(primary).netloc and 'authorization' not in r.headers for r in requests)
       if (engine,f['label']) in expected:assert h==expected[(engine,f['label'])]
       else:
        refctx=await browser.new_context(offline=True);ref=await refctx.new_page()
        try:await ref.goto(a.baseline.resolve().as_uri());await expect(ref.locator('#start')).to_be_enabled();assert await ref.evaluate(REF_RENDER,f['job'])==h
        finally:await refctx.close()
       sizes=[]
       for response in responses:
        assert response.ok,(response.status,response.url)
        sizes.append({'path':urlsplit(response.url).path,'decoded_body_bytes':len(await response.body())})
       assert await page.evaluate('()=>localStorage.length===0&&sessionStorage.length===0&&document.cookie===""')
       assert await page.evaluate('()=>document.documentElement.scrollWidth<=innerWidth');await expect(page.locator('#recovery')).to_be_hidden()
       report['browser_cases'].append({'engine':engine,'fixture':f['label'],'result':'PASS','actual_public_HTTPS':True,'PNG_download_bytes':len(raw),'RGBA_sha256':h,'same_engine_pixels_match_original':True,'HTTP_requests':len(requests),'cold_HTTP_decoded_body_bytes':sum(x['decoded_body_bytes'] for x in sizes),'resources':sizes,'load_render_download_ms':round((time.monotonic()-t)*1000)})
       if engine=='chromium' and f['label']=='default':await page.screenshot(path=str(SHOTS/'03-ricezione-HTTPS-pubblica.png'),full_page=True)
      finally:await ctx.close()
      print('PASS public',engine,f['label'],flush=True)
     ctx=await browser.new_context(viewport={'width':320,'height':740});page=await ctx.new_page()
     try:await page.goto(primary);await ready(page,False);assert 'Manca il codice' in await page.locator('#status').text_content()
     finally:await ctx.close()
     assert not errors,errors
    finally:await browser.close()
  report.update(result='PASS',public_files_verified=len(report['site_files']),public_HD_downloads=len(report['browser_cases']),no_HTTP_personal_state_fragment=True,no_external_runtime_origin=True,no_credentials_or_account_for_visitors=True,public_version_manifest_sha256=sha((a.site/'MANIFEST.json').read_bytes()))
 except Exception as e:report.update(error=str(e),traceback=traceback.format_exc());print(report['traceback'],flush=True)
 report['seconds']=round(time.monotonic()-start,2);(OUT/'static-qr-public-https.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print('RESULT',report['result'],'public HTTPS',report['seconds'],flush=True);return 0 if report['result']=='PASS' else 1
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--site',type=Path,required=True);p.add_argument('--baseline',type=Path,default=Path('/home/user/Cartolina_Casardi_PC_e_Telefono.html'));raise SystemExit(asyncio.run(main(p.parse_args())))
