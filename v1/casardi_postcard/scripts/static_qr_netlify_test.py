"""Verify the owner's REAL independent public Netlify deployment.
All HTTP bytes come from the actual Netlify host (no response fixtures).
GitHub and all other HTTP origins are prohibited in receiver browser contexts.
Expected provider-only HTML additions and three non-public deployment metadata
files are enumerated, not ignored by a generic HTML normalization.
Linux automated browsers do not constitute physical-phone/Windows testing.
"""
from pathlib import Path
import argparse,asyncio,copy,hashlib,json,re,sys,time,traceback,urllib.request,urllib.error
from urllib.parse import urlsplit,quote
from concurrent.futures import ThreadPoolExecutor
from playwright.async_api import async_playwright,expect
sys.path.insert(0,str(Path(__file__).resolve().parent))
from static_qr_browser_test import ready,download,png_check,encode_job,REF_RENDER
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'docs/test-results'
BASE='https://ricevitore.netlify.app/v1/'
HUD=re.compile(rb'<script async src="/\.netlify/scripts/hud\?variant=public" data-nf-variant="public" data-netlify-site-id="[0-9a-f-]{36}" data-app-host="app\.netlify\.com" data-account-tier="free"></script>\n?')
COMMENT=re.compile(rb'\n<!-- This site is hosted on Netlify\. Anyone can build and deploy a site\n     like this one for free: https://netlify\.new/\?utm_campaign=loops&utm_source=ai-legible&utm_medium=owned&utm_content=comment&utm_id=[0-9a-f-]{36}\n     Netlify hosting facts for this site: static/SSR served via Netlify Edge\. -->')
def sha(b):return hashlib.sha256(b).hexdigest()
def get(url):
 req=urllib.request.Request(url,headers={'User-Agent':'Casardi-anonymous-Netlify-verification'})
 try:r=urllib.request.urlopen(req,timeout=55)
 except urllib.error.HTTPError as e:r=e
 with r:return r.status,r.url,r.read(),dict(r.headers)
async def main(a):
 start=time.monotonic();sitebase=BASE.removesuffix('v1/');host=urlsplit(BASE).netloc
 fixtures=json.loads((OUT/'static-qr-fixtures.json').read_text());manifest=json.loads((a.site/'MANIFEST.json').read_text())
 report={'result':'FAIL','scope':'Actual anonymous public Netlify HTTPS; every receiver HTTP request uses real host; no credentials or response fixtures','base':BASE,'expected_deployed_manifest_sha256':sha((a.site/'MANIFEST.json').read_bytes()),'site_files':[],'browser_cases':[],'viewports':[],'recovery':[],'provider_console_diagnostics':[],'physical_phone_camera':'NOT TESTED','native_Windows':'NOT TESTED','billing_dashboard':'NOT ACCESSED; public injected metadata says free; current quota, payment settings and team usage are not inferred'}
 report['observed_cold_load_recoveries']=[]
 async def ready_with_one_visible_retry(page,label):
  try:await ready(page);return False
  except AssertionError:
   status=await page.locator('#status').text_content()
   assert status.startswith('Non riesco a caricare tutti i font.'),status
   assert await page.locator('#save').get_attribute('href') is None
   before=await page.evaluate('()=>({fonts:[...document.fonts].map(f=>({family:f.family,status:f.status})),stylesheets:[...document.styleSheets].map(s=>s.href)})')
   observation={'case':label,'initial_status':status,'initial_diagnostics':before,'incomplete_PNG_not_offered':True,'action':'Click existing visible Riprova once, no font/library injection','retry_result':'PENDING'}
   report['observed_cold_load_recoveries'].append(observation)
   await page.click('#retry');await ready(page);observation['retry_result']='PASS';return True
 try:
  paths=[x['path'] for x in manifest['files']]+['MANIFEST.json']
  def one(path):
   status,url,raw,headers=get(sitebase+quote(path));expected=(a.site/path).read_bytes();record={'path':path,'HTTP':status,'bytes':len(raw),'sha256':sha(raw),'expected_sha256':sha(expected)}
   assert url==sitebase+quote(path),(path,url)
   assert not any(k.lower()=='set-cookie' for k in headers),path
   if path in ['.nojekyll','_headers','netlify.toml']:
    assert status==404,(path,status);record['verification']='Deployment metadata not served by Netlify; expected 404, not a runtime resource'
   elif path in ['index.html','v1/index.html']:
    assert status==200,(path,status)
    normalized,n=HUD.subn(b'',raw);assert n<=1,(path,'provider HUD tag',n)
    normalized,comments=COMMENT.subn(b'',normalized);assert comments<=1
    assert normalized==expected,(path,'Unexpected source HTML change')
    record.update(verification='Exact original HTML after removing ONLY identified provider HUD tag and optional provider hosting comment',provider_HUD_tags=n,provider_hosting_comments=comments,provider_declared_account_tier='free' if n else 'Not injected in this HTTP representation')
   else:
    assert status==200 and raw==expected,(path,status,len(raw));record['verification']='BYTE_EXACT'
   for name,value in [('X-Content-Type-Options','nosniff'),('Referrer-Policy','no-referrer'),('X-Frame-Options','DENY')]:
    found=next((v for k,v in headers.items() if k.lower()==name.lower()),None);assert found==value,(path,name,found)
   return record
  with ThreadPoolExecutor(max_workers=5) as pool:report['site_files']=list(pool.map(one,paths))
  report['all_application_runtime_files_verified']=True
  print('PASS Netlify: 58 application/public files verified, 3 reserved deployment metadata paths',flush=True)
  status,url,raw,headers=get(sitebase);assert status==200 and url==sitebase and 'CARLO RELLA' in raw.decode();report['root_public_without_login']=True
  async with async_playwright() as p:
   for engine in ['chromium','firefox','webkit']:
    browser=await getattr(p,engine).launch(**({'args':['--no-sandbox']} if engine=='chromium' else {}))
    refctx=await browser.new_context(offline=True);ref=await refctx.new_page();await ref.goto(a.baseline.resolve().as_uri());await expect(ref.locator('#start')).to_be_enabled()
    try:
     extra=copy.deepcopy(fixtures[3]);extra['label']='photo_foro_all_details_multiscript';extra['job'].update(mode='photo',scene='foro',name='Ελληνικά & 漢字 # %');jobs=[fixtures[0],fixtures[2],fixtures[3],extra]
     if engine=='chromium':
      worst=copy.deepcopy(fixtures[3]);worst['label']='largest_photo_seven_distinct_decorations';largest=max([x for x in manifest['files'] if x['path'].startswith('v1/images/') and x['path'].endswith('-photo.jpg')],key=lambda x:x['bytes']);ids=[Path(x['path']).name.removesuffix('-photo.png') for x in sorted([x for x in manifest['files'] if x['path'].startswith('v1/stickers/') and x['path'].endswith('-photo.png')],key=lambda x:x['bytes'],reverse=True)];worst['job'].update(mode='photo',scene=Path(largest['path']).name.removesuffix('-photo.jpg'));worst['job']['composition']['plaque']['ornament']=ids[6];worst['job']['composition']['stickers']=[{'id':sid,'x':80+i*70,'y':320,'size':132,'rotation':0 if sid=='logo_casardi' else 30} for i,sid in enumerate(ids[:6])];jobs.append(worst)
     for f in jobs:
      token=await encode_job(browser,f['job']);ctx=await browser.new_context(accept_downloads=True,viewport={'width':390,'height':844},has_touch=True);page=await ctx.new_page();seen=[];forbidden=[];errors=[];logs=[];responses=[]
      async def route(r):
       u=urlsplit(r.request.url)
       if u.scheme in ['blob','data']:await r.continue_();return
       if u.scheme not in ['http','https'] or u.netloc!=host:forbidden.append(r.request.url);await r.abort();return
       await r.continue_()
      await ctx.route('**/*',route)
      page.on('request',lambda r:seen.append(r) if r.url.startswith(('http:','https:')) else None);page.on('response',lambda r:responses.append(r) if r.url.startswith(('http:','https:')) else None);page.on('pageerror',lambda e:errors.append(str(e)));page.on('console',lambda x:logs.append({'type':x.type,'text':x.text}) if x.type in ['warning','error'] else None)
      try:
       t=time.monotonic();await page.goto(BASE+'#'+token);retried=await ready_with_one_visible_retry(page,engine+'/'+f['label']);raw=await download(page);h=png_check(raw,f['job']);assert h==await ref.evaluate(REF_RENDER,f['job']),(engine,f['label'],'pixels')
       assert await page.evaluate('()=>CasardiWire.decode(location.hash.slice(1))')==f['job']
       assert not forbidden and not errors,(forbidden,errors)
       for r in seen:assert '#' not in r.url and urlsplit(r.url).netloc==host and r.method=='GET' and not r.post_data and 'authorization' not in r.headers and 'cookie' not in r.headers
       assert await page.evaluate('()=>localStorage.length===0&&sessionStorage.length===0&&document.cookie===""')
       assert await page.locator('#open-image').get_attribute('href')==await page.locator('#save').get_attribute('href')
       txt=await download(page,'#credits-download');assert len(txt)>1000 and b'LPC' in txt
       details=[];browser_HTML_additions=None
       for response in responses:
        assert response.ok,(response.status,response.url)
        body=await response.body()
        if urlsplit(response.url).path=='/v1/':
         normalized,n=HUD.subn(b'',body);normalized,comments=COMMENT.subn(b'',normalized);assert n<=1 and comments<=1 and normalized==(a.site/'v1/index.html').read_bytes()
         browser_HTML_additions={'Netlify_HUD_tags':n,'Netlify_hosting_comments':comments,'original_HTML_exact_after_these_only':True}
        details.append({'path':urlsplit(response.url).path,'decoded_body_bytes':len(body)})
       assert browser_HTML_additions is not None
       if f['label']=='default':
        for width in [320,360,390,430,768,1024,1440]:
         await page.set_viewport_size({'width':width,'height':844});assert await page.evaluate('()=>document.documentElement.scrollWidth<=innerWidth');await page.locator('#save').click(trial=True);report['viewports'].append({'engine':engine,'width':width,'no_horizontal_overflow':True,'PNG_button_not_obstructed':True})
        await page.set_viewport_size({'width':390,'height':844});await page.evaluate('()=>scrollTo(0,0)')
        if engine=='chromium':await page.screenshot(path=str(ROOT/'docs/screenshots-static-qr/04-ricezione-Netlify.png'),full_page=True)
        for repeat in range(2):await page.reload();await ready_with_one_visible_retry(page,engine+'/default/reload-'+str(repeat))
       report['browser_cases'].append({'engine':engine,'fixture':f['label'],'result':'PASS','actual_public_Netlify_no_response_fixture':True,'GitHub_and_all_other_HTTP_origins_prohibited':True,'forbidden_origin_attempts':forbidden,'PNG_bytes':len(raw),'PNG_RGBA_sha256':h,'same_engine_pixels_equal_immutable_original':True,'PNG_3000x2000_300dpi_and_original_credits':True,'credits_TXT_download_bytes':len(txt),'HTTP_requests_before_reloads':len(details),'decoded_HTTP_body_bytes_before_reloads':sum(x['decoded_body_bytes'] for x in details),'resources':details,'javascript_page_errors':errors,'required_visible_font_retry':retried,'browser_document_verification':browser_HTML_additions,'milliseconds':round((time.monotonic()-t)*1000)})
       if logs:report['provider_console_diagnostics'].append({'engine':engine,'fixture':f['label'],'messages':logs})
      finally:await ctx.close()
      print('PASS Netlify',engine,f['label'],flush=True)
     # A real resource failure must not produce an incomplete postcard. The
     # existing Netlify routing already points to the real GitHub primary.
     c=await browser.new_context(accept_downloads=True,viewport={'width':390,'height':844});page=await c.new_page();broken=True
     async def fault(r):
      if broken:await r.abort('failed')
      else:await r.continue_()
     try:
      await page.route('**/v1/images/pantheon-nes.png',fault);await page.goto(BASE+'#'+fixtures[2]['token']);await ready(page,False);assert await page.locator('#save').get_attribute('href') is None;await expect(page.locator('#other-host')).to_be_visible();assert await page.locator('#other-host').get_attribute('href')=='https://dreamer2664.github.io/cartolina-casardi-ricezione/v1/#'+fixtures[2]['token'];broken=False;await page.click('#retry');await ready(page);png_check(await download(page),fixtures[2]['job']);report['recovery'].append({'engine':engine,'failure_blocks_incomplete_PNG':True,'real_other_host_link_preserves_token':True,'retry_recovers_real_Netlify_PNG':True})
      await page.goto(BASE);await ready(page,False);await expect(page.locator('#status')).to_contain_text('Manca il codice');report['recovery'].append({'engine':engine,'missing_token_clear_message':True})
     finally:await c.close()
    finally:await refctx.close();await browser.close()
  report.update(result='PASS',public_Netlify_HD_download_cases=len(report['browser_cases']),runtime_independence_from_GitHub_verified=True,anonymous_access_without_login_verified=True,HTML_CSP_unchanged=True,provider_CSP_note='Netlify public HUD creates a srcdoc iframe. Its inline style/script are refused by the existing strict application CSP in all three engines. These console messages are retained, not suppressed. No application pageerror; actual PNG/TXT, 21 viewport checks and unobstructed download control verified. No badge-hiding code, CSP weakening or paid feature was added.',no_personal_fragment_or_payload_in_HTTP=True)
 except Exception as e:report.update(error=str(e),traceback=traceback.format_exc());print(report['traceback'],flush=True)
 report['cold_load_retry_count']=len(report['observed_cold_load_recoveries']);report['cold_load_note']='A prior complete attempt and an independent eight-load WebKit probe observed an intermittent fonts-not-ready refusal with no failed HTTP requests. Existing visible Retry recovered in the probe. This is retained as an unresolved WebKit startup limitation, NOT blamed on connectivity or silently fixed.';report['seconds']=round(time.monotonic()-start,2);(OUT/'static-qr-netlify-https.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:v for k,v in report.items() if k not in ['site_files','browser_cases','viewports','recovery','provider_console_diagnostics','traceback']},ensure_ascii=False,indent=2),flush=True);return 0 if report['result']=='PASS' else 1
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--site',type=Path,required=True,help='Exact original archive output the owner deployed, not a later updated build');p.add_argument('--baseline',type=Path,default=Path('/home/user/Cartolina_Casardi_PC_e_Telefono.html'));raise SystemExit(asyncio.run(main(p.parse_args())))
