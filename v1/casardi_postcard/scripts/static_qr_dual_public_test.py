"""Final ZIP, real offline authoring, BOTH independently scanned QR codes,
creator reset/CLOSED, then actual public GitHub and actual public Netlify PNGs.
Each receiver context permits ONLY its own HTTP origin. No response fixtures.
Also checks maximum-state QR at two display widths and real error-link recovery.
Linux automated engines are not physical phones, cameras or Windows execution.
"""
from pathlib import Path
import argparse,asyncio,hashlib,json,sys,tempfile,time,traceback,zipfile
from urllib.parse import urlsplit
from playwright.async_api import async_playwright,expect
sys.path.insert(0,str(Path(__file__).resolve().parent))
from static_qr_browser_test import ready,download,png_check,scan,REF_RENDER
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'docs/test-results'
PRIMARY='https://dreamer2664.github.io/cartolina-casardi-ricezione/v1/'
BACKUP='https://ricevitore.netlify.app/v1/'
def sha(b):return hashlib.sha256(b).hexdigest()
async def main(a):
 start=time.monotonic();fixtures=json.loads((OUT/'static-qr-fixtures.json').read_text());report={'result':'FAIL','scope':'Exact final ZIP to two actual public independent HTTPS hosts; no receiver response fixtures','archive_sha256':sha(a.archive.read_bytes()),'creator_cases':[],'actual_public_receiver_cases':[],'maximum_state_QR_checks':[],'visible_retry_observations':[],'provider_console_diagnostics':[],'native_Windows':'NOT TESTED','physical_phone_camera':'NOT TESTED','Android_Arena_drag':'Not declared fixed'}
 async def ready_retry(page,label):
  try:await ready(page)
  except AssertionError:
   text=await page.locator('#status').text_content();assert text.startswith('Non riesco a caricare tutti i font.'),text;assert await page.locator('#save').get_attribute('href') is None
   item={'case':label,'initial_status':text,'action':'Existing visible Riprova, once','result':'PENDING'};report['visible_retry_observations'].append(item);await page.click('#retry');await ready(page);item['result']='PASS'
 try:
  with zipfile.ZipFile(a.archive) as z,tempfile.TemporaryDirectory(prefix='casardi-two-real-QR-') as d:
   assert z.testzip() is None
   for n in z.namelist():assert not n.startswith('/') and '..' not in Path(n).parts
   z.extractall(d);html=Path(d)/'Cartolina_Casardi_QR_Statico/Cartolina_Casardi_PC_e_Telefono.html';report['HTML_sha256']=sha(html.read_bytes())
   async with async_playwright() as p:
    for engine in ['chromium','firefox','webkit']:
     browser=await getattr(p,engine).launch(**({'args':['--no-sandbox']} if engine=='chromium' else {}))
     try:
      for mode in ['photo','nes']:
       ctx=await browser.new_context(offline=True,accept_downloads=True,viewport={'width':1366,'height':1000});pc=await ctx.new_page();net=[];errors=[];pc.on('request',lambda r:net.append(r.url) if r.url.startswith(('http:','https:')) else None);pc.on('pageerror',lambda e:errors.append(str(e)))
       try:
        await pc.goto(html.as_uri());await expect(pc.locator('#start')).to_be_enabled();await pc.click('#start');await pc.click('[data-mode="'+mode+'"]');await pc.click('[data-scene="pantheon"]');await pc.fill('#nickname','Open Day 😀 & # %');await pc.click('#next');await pc.click('#next');await pc.click('[data-animal="drago"]');await pc.click('#next');await expect(pc.locator('#export')).to_be_enabled(timeout=60000)
        await pc.locator('[data-drag="actor"]').focus();await pc.keyboard.press('Shift+ArrowRight');await expect(pc.locator('#export')).to_be_enabled(timeout=60000)
        for sid in ['alloro','pegaso','lira','libro','teatro','logo_casardi']:await pc.click('[data-add-sticker="'+sid+'"]')
        await pc.locator('.editor-section').filter(has=pc.locator('[data-plaque="theme"]')).locator('summary').click()
        for key,value in [('theme','pergamena'),('ornament','logo_casardi'),('position','bottom-right'),('track','musicale')]:
         await pc.select_option('[data-plaque="'+key+'"]',value);await expect(pc.locator('#export')).to_be_enabled(timeout=60000)
        await pc.evaluate('()=>{const old=CasardiStaticQR.publish;CasardiStaticQR.publish=j=>{window.qaCaptured=structuredClone(j);return old(j);};}')
        await pc.click('#export');await expect(pc.locator('#static-primary-qr svg')).to_be_visible(timeout=100000);await expect(pc.locator('#static-backup-qr svg')).to_be_visible();await expect(pc.locator('#static-backup-pending')).to_be_hidden()
        links={host:await pc.locator('#static-'+host+'-link').get_attribute('href') for host in ['primary','backup']};job=await pc.evaluate('()=>window.qaCaptured');assert links['primary'].startswith(PRIMARY+'#') and links['backup'].startswith(BACKUP+'#') and links['primary'].split('#')[1]==links['backup'].split('#')[1]
        for host in ['primary','backup']:
         await pc.locator('#static-'+host+'-qr').evaluate("el=>el.scrollIntoView({block:'center',inline:'center',behavior:'instant'})")
         shot=await pc.locator('#static-'+host+'-qr').screenshot();report['latest_QR_scan']={'engine':engine,'mode':mode,'host':host,'URL':links[host],'bounds':await pc.locator('#static-'+host+'-qr').bounding_box(),'modules':await pc.locator('#static-'+host+'-qr svg').get_attribute('data-modules')}
         scan(shot,links[host]);assert await pc.evaluate('u=>CasardiWire.decode(u.split("#")[1])',links[host])==job
         await pc.click('#static-enlarge' if host=='primary' else '#static-backup-enlarge');await expect(pc.locator('#static-qr-zoom')).to_be_visible();scan(await pc.locator('#static-zoom-image').screenshot(),links[host]);await pc.click('#static-zoom-close')
        pcraw=await download(pc);expected=png_check(pcraw,job)
        if engine=='chromium' and mode=='nes':await pc.locator('#static-qr-box').screenshot(path=str(ROOT/'docs/screenshots-static-qr/05-due-QR-PC.png'))
        if mode=='nes':
         await pc.evaluate('j=>CasardiStaticQR.publish(j)',fixtures[3]['job'])
         for width in [320,1366]:
          await pc.set_viewport_size({'width':width,'height':1000});assert await pc.evaluate('()=>document.documentElement.scrollWidth<=innerWidth')
          for host in ['primary','backup']:
           u=await pc.locator('#static-'+host+'-link').get_attribute('href');await pc.locator('#static-'+host+'-qr').evaluate("el=>el.scrollIntoView({block:'center',inline:'center',behavior:'instant'})");scan(await pc.locator('#static-'+host+'-qr').screenshot(),u);modules=int(await pc.locator('#static-'+host+'-qr svg').get_attribute('data-modules'));version=int(await pc.locator('#static-'+host+'-qr svg').get_attribute('data-version'));report['maximum_state_QR_checks'].append({'engine':engine,'viewport_width':width,'host':host,'URL_chars':len(u),'modules':modules,'QR_Q_version':version,'ZXing_actual_SVG_decode':True,'result':'PASS'})
        await pc.click('#new');await expect(pc.locator('#welcome')).to_be_visible();assert await pc.locator('#static-primary-link').get_attribute('href') is None and await pc.locator('#static-backup-link').get_attribute('href') is None and await pc.locator('#static-qr-box svg,#static-zoom-image svg').count()==0
        assert not net and not errors,(net,errors);report['creator_cases'].append({'engine':engine,'mode':mode,'actual_original_authoring_controls':True,'personal_QR_count':2,'both_ZXing_decoded':True,'both_enlarged_QR_ZXing_decoded':True,'same_token_and_captured_state':True,'offline_HTTP_requests':net,'reset_clears_both_codes':True,'PNG_RGBA_sha256':expected,'result':'PASS'})
       finally:await ctx.close() # Closed BEFORE either actual public receiver.
       for host in ['primary','backup']:
        allowed=urlsplit(links[host]).netloc;c=await browser.new_context(accept_downloads=True,viewport={'width':390,'height':844},has_touch=True);phone=await c.new_page();seen=[];forbidden=[];errors=[];logs=[]
        async def route(r):
         u=urlsplit(r.request.url)
         if u.scheme in ['blob','data']:await r.continue_();return
         if u.netloc!=allowed:forbidden.append(r.request.url);await r.abort();return
         await r.continue_()
        await c.route('**/*',route);phone.on('request',lambda r:seen.append(r.url) if r.url.startswith(('http:','https:')) else None);phone.on('pageerror',lambda e:errors.append(str(e)));phone.on('console',lambda m:logs.append(m.text) if m.type in ['error','warning'] else None)
        try:
         await phone.goto(links[host]);await ready_retry(phone,engine+'/'+mode+'/'+host);raw=await download(phone);assert png_check(raw,job)==expected and await phone.evaluate('()=>CasardiWire.decode(location.hash.slice(1))')==job
         assert not forbidden and not errors,(forbidden,errors);assert all('#' not in u and urlsplit(u).netloc==allowed for u in seen)
         report['actual_public_receiver_cases'].append({'engine':engine,'mode':mode,'host':host,'URL':links[host],'producer_reset_and_closed_first':True,'all_other_HTTP_origins_blocked':True,'other_origin_attempts':forbidden,'PNG_bytes':len(raw),'PNG_RGBA_sha256':expected,'same_engine_pixels_equal_producer':True,'same_engine_PNG_bytes_equal':raw==pcraw,'state_equal_captured_export':True,'HTTP_requests':len(seen),'javascript_page_errors':errors,'result':'PASS'})
         if logs:report['provider_console_diagnostics'].append({'engine':engine,'mode':mode,'host':host,'messages':logs})
        finally:await c.close()
        print('PASS two actual QR',engine,mode,host,flush=True)
     finally:await browser.close()
    # Real primary page, deliberately failed selected background: the mutable
    # root routing must offer the actual Netlify URL with the unchanged token.
    b=await p.chromium.launch(args=['--no-sandbox']);c=await b.new_context(accept_downloads=True,viewport={'width':390,'height':844});page=await c.new_page();f=fixtures[2]
    try:
     await page.route('**/cartolina-casardi-ricezione/v1/images/pantheon-nes.png',lambda r:r.abort('failed'));await page.goto(PRIMARY+'#'+f['token']);await ready(page,False);await expect(page.locator('#other-host')).to_be_visible();assert await page.locator('#other-host').get_attribute('href')==BACKUP+'#'+f['token']
     async with page.expect_popup() as ev:await page.click('#other-host')
     recovered=await ev.value;await ready_retry(recovered,'actual GitHub error link to Netlify');png_check(await download(recovered),f['job']);report['actual_primary_error_link_to_Netlify']={'result':'PASS','primary_background_failure_intentionally_injected':True,'actual_other_host_popup_and_PNG':True,'same_token':True}
    finally:await c.close();await b.close()
   report.update(result='PASS',actual_offline_creator_flows=len(report['creator_cases']),actual_public_HD_receiver_cases=len(report['actual_public_receiver_cases']),actual_ZXing_decodes=4*len(report['creator_cases'])+len(report['maximum_state_QR_checks']),maximum_state_checks=len(report['maximum_state_QR_checks']),no_PC_server_or_tunnel=True,all_application_rendering_inputs_unchanged=True,automatic_failover_before_first_HTML='NOT CLAIMED; use the second QR when the first host cannot serve HTML')
 except Exception as e:report.update(error=str(e),traceback=traceback.format_exc());print(report['traceback'],flush=True)
 report['seconds']=round(time.monotonic()-start,2);(OUT/'static-qr-dual-public.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:v for k,v in report.items() if k not in ['creator_cases','actual_public_receiver_cases','maximum_state_QR_checks','provider_console_diagnostics','traceback']},ensure_ascii=False,indent=2),flush=True);return 0 if report['result']=='PASS' else 1
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--archive',type=Path,required=True);raise SystemExit(asyncio.run(main(p.parse_args())))
