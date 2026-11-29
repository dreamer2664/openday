"""End-to-end QA for static-qr-1. Requires Playwright + 3 browsers, Pillow,
numpy and zxing-cpp. Run codec test first, and serve the separately built site:
 python -m http.server 8094 --bind 0.0.0.0 --directory ../site
 python scripts/static_qr_browser_test.py --baseline /path/to/original.html
This is browser automation on Linux, NOT physical-phone/camera/native Windows QA.
No credentials, public deployment or tunnel is used by this test.
"""
from pathlib import Path
import argparse,asyncio,copy,hashlib,io,json,time,traceback,tempfile
from urllib.parse import urlsplit
import numpy as np
from PIL import Image,ImageFilter,ImageOps
import zxingcpp
from playwright.async_api import async_playwright,expect
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'docs/test-results'
SHOTS=ROOT/'docs/screenshots-static-qr'
HTML=ROOT/'Cartolina_Casardi_PC_e_Telefono.html'
REF_RENDER="""async job=>{let c;try{c=await CasardiRender.compose(job,3000);const raw=c.getContext('2d').getImageData(0,0,c.width,c.height).data;return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',raw)),v=>v.toString(16).padStart(2,'0')).join('');}finally{CasardiRender.dispose(c);CasardiRender.clear();}}"""
def digest(b):return hashlib.sha256(b).hexdigest()
def scan(raw,want):
 with Image.open(io.BytesIO(raw)) as im:found=zxingcpp.read_barcode(np.array(im.convert('L')),formats=zxingcpp.BarcodeFormat.QRCode)
 assert found and found.text==want,'Independent ZXing decode did not match the QR URL'
def png_check(raw,job):
 with Image.open(io.BytesIO(raw)) as im:
  assert im.format=='PNG' and im.size==(3000,2000)
  assert 'CC BY-SA 4.0' in im.info['Copyright'] and 'PERSONAGGIO MODULARE LPC' in im.info['Description']
  assert im.info['Source'].startswith('https://') and 'Casardi Postcard Studio' in im.info['Software']
  assert all(abs(n-300)<.1 for n in im.info['dpi'])
  if job['composition']['stickers'] or job['composition']['plaque']['ornament']!='none':assert 'DECORAZIONI FACOLTATIVE' in im.info['Description']
  h=digest(im.convert('RGBA').tobytes())
  im.verify() if not im.fp is None else None
 return h
async def download(page,selector='#save'):
 async with page.expect_download() as ev:await page.locator(selector).click()
 dl=await ev.value
 with tempfile.TemporaryDirectory() as d:
  target=Path(d)/'postcard.png';await dl.save_as(str(target));return target.read_bytes()
async def ready(page,success=True):
 # wait_for_function(string) uses window.eval and is intentionally blocked by
 # our real CSP. Use DOM assertions; never relax production CSP for QA.
 await page.locator('#result:not([hidden]),#failure:not([hidden])').first.wait_for(timeout=100000)
 await expect(page.locator('#result') if success else page.locator('#failure')).to_be_visible()
 if success:await expect(page.locator('#status')).to_have_text('La tua cartolina è pronta.')
async def newpage(browser,errors,**kwargs):
 ctx=await browser.new_context(accept_downloads=True,**kwargs);page=await ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));return ctx,page
async def sender(browser,report,fixtures):
 errors=[];requests=[];ctx,page=await newpage(browser,errors,offline=True,viewport={'width':1440,'height':1000})
 page.on('request',lambda r:requests.append(r.url) if r.url.startswith(('http:','https:')) else None)
 try:
  await page.goto(HTML.as_uri());await expect(page.locator('#start')).to_be_enabled()
  await expect(page.locator('#project-credits strong')).to_have_text('CARLO RELLA')
  await page.click('#welcome-info');await expect(page.locator('#project-credits-info strong')).to_have_text('CARLO RELLA');assert await page.locator('#lpc-credits').text_content();await page.click('#close-info')
  await page.click('#start');await page.click('[data-mode="nes"]');await page.click('[data-scene="pantheon"]');await page.fill('#nickname','À & < > # ? / + % 😀');await page.click('#next');await page.click('#next');await page.click('[data-animal="drago"]');await page.click('#next');await expect(page.locator('#export')).to_be_enabled(timeout=60000)
  # Real authoring controls: arbitrary actor position, scale, six ordered
  # stickers with size/rotation and custom plaque/ornament/track/position.
  await page.locator('[data-drag="actor"]').focus();await page.keyboard.press('Shift+ArrowRight');await expect(page.locator('#export')).to_be_enabled(timeout=60000)
  await page.locator('.editor-section').filter(has=page.locator('#actor-scale')).locator('summary').click();await page.locator('#actor-scale').fill('135');await page.locator('#actor-scale').dispatch_event('change');await expect(page.locator('#export')).to_be_enabled(timeout=60000)
  for sid in ['alloro','pegaso','lira','libro','teatro','logo_casardi']:await page.click('[data-add-sticker="'+sid+'"]')
  await expect(page.locator('input[aria-label="Inclinazione dello sticker"]')).to_be_disabled()
  await page.click('[data-add-sticker="pegaso"]');await page.locator('input[aria-label="Dimensione dello sticker"]').press('End');await page.locator('input[aria-label="Inclinazione dello sticker"]').press('Home')
  await page.get_by_role('button',name='Porta davanti',exact=True).click()
  await page.locator('.editor-section').filter(has=page.locator('[data-plaque="theme"]')).locator('summary').click()
  for key,value in [('theme','pergamena'),('ornament','logo_casardi'),('track','musicale'),('position','bottom-right')]:
   await page.select_option('[data-plaque="'+key+'"]',value);await expect(page.locator('#export')).to_be_enabled(timeout=60000)
  await page.evaluate("()=>{const old=CasardiStaticQR.publish;CasardiStaticQR.publish=j=>{window.qaSnapshot=structuredClone(j);return old(j);};}")
  await page.click('#export');await expect(page.locator('#static-primary-qr svg')).to_be_visible(timeout=100000)
  job=await page.evaluate('()=>window.qaSnapshot');url=await page.locator('#static-primary-link').get_attribute('href');decoded=await page.evaluate('u=>CasardiWire.decode(u.split("#")[1])',url)
  assert decoded==job and len(job['composition']['stickers'])==6 and job['composition']['actor']['scale']==135 and job['composition']['plaque']['track']=='musicale'
  raw=await download(page);png_check(raw,job);scan(await page.locator('#static-primary-qr').screenshot(),url)
  await page.click('#static-enlarge');await expect(page.locator('#static-qr-zoom')).to_be_visible();scan(await page.locator('#static-zoom-image').screenshot(),url);await page.keyboard.press('Escape')
  await page.locator('#static-qr-box').screenshot(path=str(SHOTS/'01-QR-PC.png'))
  await page.click('#new');await expect(page.locator('#welcome')).to_be_visible()
  assert await page.locator('#static-primary-link').get_attribute('href') is None
  assert await page.locator('#static-backup-link').get_attribute('href') is None
  assert await page.locator('#static-qr-box svg,#static-zoom-image svg').count()==0
  assert await page.locator('#save-image').get_attribute('src') is None
  assert await page.locator('#nickname').input_value()==''
  # Publish/cancel/last-wins races use the real async sender, not a substitute.
  await page.evaluate('async j=>{const pending=CasardiStaticQR.publish(j);CasardiStaticQR.clear();await pending;}',fixtures[3]['job']);assert await page.locator('#static-primary-qr svg').count()==0
  await page.evaluate('async js=>{await Promise.all(js.map(j=>CasardiStaticQR.publish(j)));}',[fixtures[0]['job'],fixtures[3]['job']]);assert (await page.locator('#static-primary-link').get_attribute('href')).split('#')[1]==fixtures[3]['token']
  # The enclosing result is hidden after reset. Show ONLY for QR visual QA.
  await page.evaluate("()=>{document.getElementById('welcome').hidden=true;document.getElementById('studio').hidden=false;document.querySelector('[data-pane=\"5\"]').hidden=false;document.getElementById('result').hidden=false;}")
  for f in fixtures:
   await page.evaluate('j=>CasardiStaticQR.publish(j)',f['job']);await expect(page.locator('#static-primary-qr svg')).to_be_visible();scan(await page.locator('#static-primary-qr').screenshot(),f['url'])
  primary=await page.evaluate('()=>CASARDI_STATIC_CONFIG.primary')
  longbase='https://qr-qa.netlify.app/'+('x'*(127-len('https://qr-qa.netlify.app/')-4))+'/v1/'
  assert len(longbase)==127
  await page.evaluate('b=>{CASARDI_STATIC_CONFIG.primary=b;}',longbase);await page.evaluate('j=>CasardiStaticQR.publish(j)',fixtures[3]['job']);longurl=await page.locator('#static-primary-link').get_attribute('href');assert len(longurl)==350;scan(await page.locator('#static-primary-qr').screenshot(),longurl)
  longmodules=int(await page.locator('#static-primary-qr svg').get_attribute('data-modules'));assert longmodules==85
  for bad in ['http://qr-qa.netlify.app/v1/','https://evil.example/v1/','https://user:password@qr-qa.netlify.app/v1/',primary+'?x=1',primary+'#x',longbase.replace('/v1/','x/v1/')]:
   await page.evaluate('b=>{CASARDI_STATIC_CONFIG.primary=b;}',bad);await page.evaluate('j=>CasardiStaticQR.publish(j)',fixtures[0]['job']);await expect(page.locator('#static-qr-error')).not_to_be_empty();assert await page.locator('#static-primary-link').get_attribute('href') is None
  await page.evaluate('b=>{CASARDI_STATIC_CONFIG.primary=b;CASARDI_STATIC_CONFIG.backup="https://qa-backup.netlify.app/v1/";}',primary);await page.evaluate('j=>CasardiStaticQR.publish(j)',fixtures[3]['job']);assert await page.locator('#static-backup-qr svg').count()==1
  assert (await page.locator('#static-backup-link').get_attribute('href')).split('#')[1]==fixtures[3]['token']
  await page.evaluate('()=>{CASARDI_STATIC_CONFIG.backup=null;CasardiStaticQR.clear();}')
  # Start a real export, hold its render, reset, then let the old export return.
  await page.reload();await expect(page.locator('#start')).to_be_enabled();await page.click('#start');await page.click('[data-mode="nes"]');await page.click('[data-scene="casardi"]')
  for _ in range(3):await page.click('#next')
  await expect(page.locator('#export')).to_be_enabled(timeout=60000)
  await page.evaluate("()=>{const old=CasardiRender.compose;CasardiRender.compose=async(j,w,opt)=>{if(w!==3000)return old(j,w,opt);await new Promise(r=>window.qaResume=r);window.qaOldWork=old(j,w,opt).catch(()=>null);return window.qaOldWork;};}")
  await page.click('#export');await expect(page.locator('#export-progress')).to_be_visible();await page.click('#reset');await page.evaluate('async()=>{window.qaResume();await new Promise(r=>setTimeout(r,20));await window.qaOldWork;}');await expect(page.locator('#welcome')).to_be_visible();assert await page.locator('#static-primary-link').get_attribute('href') is None;await expect(page.locator('#result')).to_be_hidden()
  assert not requests and not errors,(requests,errors)
  report.update(result='PASS',captured_export_state=job,captured_url_chars=len(url),real_creator_png_download=True,actual_SVG_ZXing_decodes=8,max_url_chars=350,max_QR_Q_version=17,max_modules=85,backup_UI='PASS with explicit QA-only URL, NOT a Netlify deployment',reset_and_stale_export_guards='PASS',standalone_HTTP_requests=requests,javascript_errors=errors)
 finally:await ctx.close()
async def receiver(playwright,report,fixtures,base,baseline,catalogue=True):
 errors=[];cases=[];overflows=[];budget=[]
 report.update(cases=cases,viewports=overflows,cold_response_payloads=budget)
 for engine in ['chromium','firefox','webkit']:
  browser=await getattr(playwright,engine).launch(**({'args':['--no-sandbox']} if engine=='chromium' else {}))
  refctx,ref=await newpage(browser,errors,offline=True,viewport={'width':1440,'height':1000});await ref.goto(baseline.as_uri());await expect(ref.locator('#start')).to_be_enabled()
  try:
   extra=copy.deepcopy(fixtures[3]);extra['label']='photo_foro_all_details_multiscript';extra['job'].update(mode='photo',scene='foro',name='Ελληνικά & 漢字 # %')
   jobs=[fixtures[0],fixtures[2],fixtures[3],extra]
   if catalogue and engine=='chromium':
    for mode in ['photo','nes']:
     for sid in json.loads((ROOT/'browser/static-qr-schema.json').read_text())['scenes']:
      f=copy.deepcopy(fixtures[2]);f['label']='catalogue_'+mode+'_'+sid;f['job'].update(mode=mode,scene=sid,name='À & < > # ? / + %');jobs.append(f)
   for f in jobs:
    ctx,page=await newpage(browser,errors,viewport={'width':390,'height':844},has_touch=True)
    requests=[];responses=[];page.on('request',lambda r:requests.append(r.url) if r.url.startswith(('http:','https:')) else None);page.on('response',lambda r:responses.append(r))
    try:
     # Token derived by the actual integrated codec on a separate creator page.
     # For nonfixture jobs ref has no wire library, so construct on a small
     # already-rendered receiver via an existing valid fixture first only once.
     if 'token' not in f or f['job']!=next((x['job'] for x in fixtures if x.get('token')==f.get('token')),None):
      token=await encode_job(browser,f['job'])
     else:token=f['token']
     t=time.monotonic();await page.goto(base+'#'+token);await ready(page);raw=await download(page);actual=png_check(raw,f['job']);expected=await ref.evaluate(REF_RENDER,f['job']);assert actual==expected,(engine,f['label'])
     assert all('#' not in u and urlsplit(u).netloc==urlsplit(base).netloc for u in requests),requests
     selected=[urlsplit(u).path.rsplit('/',1)[1] for u in requests if '/images/' in u];assert selected==[f['job']['scene']+'-'+f['job']['mode']+('.jpg' if f['job']['mode']=='photo' else '.png')],selected
     assert await page.evaluate('()=>localStorage.length===0&&sessionStorage.length===0&&document.cookie===""')
     assert await page.locator('#postcard').get_attribute('src')
     cases.append({'engine':engine,'fixture':f['label'],'result':'PASS','PNG_bytes':len(raw),'RGBA_sha256':actual,'same_engine_pixels_equal_original':True,'actual_download_3000x2000':True,'original_credits_and_300dpi':True,'selected_background_requests':selected,'load_render_download_ms':round((time.monotonic()-t)*1000)})
     if f['label'] in ['default','worst_28_four_byte_symbols','photo_foro_all_details_multiscript']:
      sizes=[]
      for response in responses:
       if response.ok and response.url.startswith(("http:","https:")):
        try:sizes.append({'path':urlsplit(response.url).path,'bytes':len(await response.body())})
        except Exception:pass
      budget.append({'engine':engine,'fixture':f['label'],'cold_body_bytes':sum(x['bytes'] for x in sizes),'requests':len(requests),'resources':sizes})
     if f['label']=='default':
      for width in [320,360,390,430,768,1024,1440]:
       await page.set_viewport_size({'width':width,'height':844});assert await page.evaluate('()=>document.documentElement.scrollWidth<=innerWidth'),(engine,width);overflows.append({'engine':engine,'width':width,'horizontal_overflow':False})
      await page.set_viewport_size({'width':390,'height':844})
      if engine=='chromium':await page.screenshot(path=str(SHOTS/'02-ricezione-telefono.png'),full_page=True)
    finally:await ctx.close()
    print('PASS receiver',engine,f['label'],flush=True)
  finally:await refctx.close();await browser.close()
 assert not errors,errors
 report.update(result='PASS',javascript_errors=errors,HD_pixel_comparisons_and_downloads=len(cases),no_personal_fragment_in_HTTP=True,no_external_runtime_origin=True,no_project_storage=True)
async def encode_job(browser,job):
 ctx=await browser.new_context(offline=True);page=await ctx.new_page()
 try:await page.goto(HTML.as_uri());return await page.evaluate('j=>CasardiWire.encode(j)',job)
 finally:await ctx.close()
async def failures(browser,report,fixtures,base):
 checks=[];expected_js_errors=[];report['checks']=checks
 async def mark(name,**extra):checks.append({'name':name,'result':'PASS',**extra});print('PASS recovery',name,flush=True)
 # Malformed state cannot cause arbitrary asset requests, HTML or unbounded work.
 for token in ['', 'a','A'*223,fixtures[0]['token'][:-1]+'x','%3Cscript%3E']:
  ctx,page=await newpage(browser,expected_js_errors,viewport={'width':320,'height':740});requests=[];page.on('request',lambda r:requests.append(r.url))
  try:
   await page.goto(base+'#'+token);await ready(page,False);assert not any('/images/' in u or '/stickers/' in u for u in requests);await expect(page.locator('#result')).to_be_hidden()
  finally:await ctx.close()
 await mark('Missing, corrupted, oversized and URL-escaped invalid tokens: bounded refusal, no postcard assets requested',cases=5)
 # Real browser request aborts. Restoring the route + UI Riprova must recover.
 for suffix in ['data.js','receiver.js','fonts.css','fonts/cinzel.woff','images/pantheon-nes.png','stickers/alloro-nes.png']:
  ctx,page=await newpage(browser,expected_js_errors,viewport={'width':390,'height':844});blocked=True
  async def handler(route):
   if blocked:await route.abort('failed')
   else:await route.continue_()
  await page.route('**/v1/'+suffix,handler)
  try:
   await page.goto(base+'#'+fixtures[2]['token']);await ready(page,False);assert await page.locator('#save').get_attribute('href') is None
   blocked=False;await page.click('#retry');await ready(page);raw=await download(page);png_check(raw,fixtures[2]['job'])
   await mark('Resource failure → clear error, no incomplete PNG → Retry recovers',resource=suffix)
  finally:await ctx.close()
 # Optional routing outage does not prevent reconstruction/download.
 ctx,page=await newpage(browser,expected_js_errors,viewport={'width':390,'height':844})
 try:
  await page.route('**/routing.json',lambda r:r.fulfill(status=503,body='Temporarily unavailable'));await page.goto(base+'#'+fixtures[0]['token']);await ready(page);await expect(page.locator('#other-host')).to_be_hidden();png_check(await download(page),fixtures[0]['job']);await mark('Optional routing.json HTTP 503: reconstruction and download still succeed')
 finally:await ctx.close()
 # Complete loss before first HTML cannot be solved by client code/failover.
 ctx,page=await newpage(browser,expected_js_errors,viewport={'width':390,'height':844});await ctx.set_offline(True)
 try:
  try:await page.goto(base+'#'+fixtures[0]['token']);raise AssertionError('Offline first HTML unexpectedly loaded')
  except Exception as e:assert 'ERR_INTERNET_DISCONNECTED' in str(e),str(e)
  await ctx.set_offline(False);await page.goto(base+'#'+fixtures[0]['token']);await ready(page);await mark('No connectivity before HTML: browser navigation fails as expected; reconnect + reopen succeeds; no automatic failover claimed')
 finally:await ctx.close()
 # Bounded waiting while the original font request stays pending.
 ctx,page=await newpage(browser,expected_js_errors,viewport={'width':390,'height':844})
 await ctx.add_init_script("const realTimeout=window.setTimeout;window.setTimeout=(f,n,...a)=>realTimeout(f,n===90000?150:n,...a);")
 try:
  await page.route('**/v1/fonts/cinzel.woff',lambda r:asyncio.sleep(2));await page.goto(base+'#'+fixtures[0]['token'],wait_until='domcontentloaded');await ready(page,False);assert 'troppo lento' in (await page.locator('#status').text_content());await mark('90-second rendering watchdog reaches a recoverable error (timer accelerated to 150 ms only in QA)')
 finally:await ctx.close()
 # File-share paths are capability fixtures, not native phone-share verification.
 for mode in ['supported','abort','error','unsupported']:
  ctx,page=await newpage(browser,expected_js_errors,viewport={'width':390,'height':844})
  await ctx.add_init_script("""m=>{Object.defineProperty(navigator,'canShare',{value:d=>m!=='unsupported'&&d.files?.length===1});Object.defineProperty(navigator,'share',{value:async d=>{window.qaShared={name:d.files[0].name,size:d.files[0].size,type:d.files[0].type};if(m==='abort')throw new DOMException('Annullato','AbortError');if(m==='error')throw new Error('Not available');}});} """.replace('m=>{','(()=>{const m='+json.dumps(mode)+';',1).rstrip()+' )();')
  try:
   await page.goto(base+'#'+fixtures[0]['token']);await ready(page)
   if mode=='unsupported':await expect(page.locator('#share')).to_be_hidden()
   else:
    await page.click('#share');shared=await page.evaluate('()=>window.qaShared');assert shared['type']=='image/png' and shared['size']>1000
    if mode=='error':await expect(page.locator('#save-help')).to_contain_text('Condivisione non disponibile')
   png_check(await download(page),fixtures[0]['job']);await mark('Web Share capability fixture; ordinary PNG download remains available',fixture=mode)
  finally:await ctx.close()
 # A reused tab changing only # must replace, not retain, its previous PNG.
 ctx,page=await newpage(browser,expected_js_errors,viewport={'width':390,'height':844})
 try:
  await page.goto(base+'#'+fixtures[0]['token']);await ready(page);await page.evaluate('t=>{location.hash=t;}',fixtures[2]['token']);await expect(page.locator('#save')).to_have_attribute('download','cartolina-casardi-pantheon-pixel.png',timeout=60000);await ready(page);png_check(await download(page),fixtures[2]['job'])
  for _ in range(4):await page.reload();await ready(page)
  await mark('Hash-only new scan and four repeated reloads reconstruct the correct new postcard')
 finally:await ctx.close()
 report.update(result='PASS',expected_missing_script_exceptions=expected_js_errors,physical_Web_Share='NOT TESTED; feature fixtures only')
async def main(a):
 SHOTS.mkdir(exist_ok=True);fixtures=json.loads((OUT/'static-qr-fixtures.json').read_text());start=time.monotonic();report={'result':'FAIL','edition':'static-qr-1','scope':'Integrated creator + separately built receiver over local HTTP, Linux automated browsers','part':a.part,'physical_phone_camera':'NOT TESTED','native_windows_execution':'NOT TESTED','HTML_sha256':digest(HTML.read_bytes())}
 try:
  async with async_playwright() as p:
   if a.part in ['sender','failures']:
    browser=await p.chromium.launch(args=['--no-sandbox'])
    try:
     if a.part=='sender':await sender(browser,report,fixtures)
     else:await failures(browser,report,fixtures,a.receiver_base)
    finally:await browser.close()
   else:await receiver(p,report,fixtures,a.receiver_base,a.baseline.resolve(),not a.skip_catalogue)
 except Exception as e:report.update(result='FAIL',error=str(e),traceback=traceback.format_exc());print(report['traceback'],flush=True)
 report['seconds']=round(time.monotonic()-start,2);(OUT/('static-qr-'+a.part+'-browser.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print('RESULT',report['result'],a.part,report['seconds'],flush=True);return 0 if report['result']=='PASS' else 1
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--part',choices=['sender','receiver','failures'],required=True);p.add_argument('--receiver-base',default='http://127.0.0.1:8094/v1/');p.add_argument('--baseline',type=Path,default=Path('/home/user/Cartolina_Casardi_PC_e_Telefono.html'));p.add_argument('--skip-catalogue',action='store_true');raise SystemExit(asyncio.run(main(p.parse_args())))
