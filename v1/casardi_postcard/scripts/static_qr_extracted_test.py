"""Reopen the exact Windows ZIP and the independent Netlify ZIP.
Three Linux browser engines, offline creator file and HTTPS backup ORIGIN FIXTURE
with GitHub blocked. This is NOT Windows execution or a real Netlify deployment.
"""
from pathlib import Path
import argparse,asyncio,hashlib,json,mimetypes,sys,tempfile,time,traceback,zipfile
from urllib.parse import urlsplit,unquote
from playwright.async_api import async_playwright,expect
sys.path.insert(0,str(Path(__file__).resolve().parent))
from static_qr_browser_test import download,png_check,ready,scan
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'docs/test-results'
def sha(b):return hashlib.sha256(b).hexdigest()
async def main(a):
 report={'result':'FAIL','scope':'Exact extracted runtime ZIP + independent Netlify ZIP served by HTTPS route fixture, NOT native Windows or deployed Netlify','checks':[],'javascript_errors':[]};start=time.monotonic();fixtures=json.loads((OUT/'static-qr-fixtures.json').read_text());reference=json.loads((OUT/'static-qr-receiver-browser.json').read_text());expected={(x['engine'],x['fixture']):x['RGBA_sha256'] for x in reference['cases']};prefix='Cartolina_Casardi_QR_Statico/'
 try:
  with zipfile.ZipFile(a.windows) as win,zipfile.ZipFile(a.netlify) as backup,tempfile.TemporaryDirectory(prefix='casardi-static-extracted-') as work:
   assert win.testzip() is None and backup.testzip() is None
   assert not any(n.endswith('AVVIA_CARTOLINA_WINDOWS.exe') or '/service/' in n or 'cloudflared' in n.lower() for n in win.namelist())
   for line in win.read(prefix+'MANIFEST.sha256').decode().splitlines():
    h,name=line.split('  ',1);assert h==sha(win.read(prefix+name))
   for name in win.namelist():assert not name.startswith('/') and '..' not in Path(name).parts
   win.extractall(work);html=Path(work)/prefix/'Cartolina_Casardi_PC_e_Telefono.html';report['HTML_sha256']=sha(html.read_bytes());assert report['HTML_sha256']==reference['HTML_sha256']
   m=json.loads(backup.read('MANIFEST.json'));assert len(backup.namelist())==len(m['files'])+1
   for item in m['files']:assert item['sha256']==sha(backup.read(item['path']))
   async with async_playwright() as p:
    for engine in ['chromium','firefox','webkit']:
     browser=await getattr(p,engine).launch(**({'args':['--no-sandbox']} if engine=='chromium' else {}))
     try:
      for mode in ['photo','nes']:
       ctx=await browser.new_context(offline=True,accept_downloads=True,viewport={'width':1366,'height':900});page=await ctx.new_page();net=[];page.on('pageerror',lambda e:report['javascript_errors'].append(str(e)));page.on('request',lambda r:net.append(r.url) if r.url.startswith(('http:','https:')) else None)
       try:
        await page.goto(html.as_uri());await expect(page.locator('#start')).to_be_enabled();await page.click('#start');await page.click('[data-mode="'+mode+'"]');await page.click('[data-scene="casardi"]');await page.fill('#nickname','À & # % 😀')
        for _ in range(3):await page.click('#next')
        await expect(page.locator('#export')).to_be_enabled(timeout=60000);await page.click('#export');await expect(page.locator('#static-primary-qr svg')).to_be_visible(timeout=100000)
        url=await page.locator('#static-primary-link').get_attribute('href');job=await page.evaluate('u=>CasardiWire.decode(u.split("#")[1])',url);assert job['mode']==mode and job['name']=='À & # % 😀';png_check(await download(page),job);scan(await page.locator('#static-primary-qr').screenshot(),url);assert not net
        for width in [320,390,768,1366]:
         await page.set_viewport_size({'width':width,'height':900});assert await page.evaluate('()=>document.documentElement.scrollWidth<=innerWidth')
        report['checks'].append({'engine':engine,'scope':'Offline extracted creator','mode':mode,'real_PNG_and_QR':True,'external_HTTP_requests':0,'widths_without_horizontal_overflow':[320,390,768,1366],'result':'PASS'})
       finally:await ctx.close()
      # Creator page/context is closed before reception. All receiver bytes
      # come solely from the separate archive and independent origin fixture.
      for f in [fixtures[0],fixtures[3]]:
       ctx=await browser.new_context(accept_downloads=True,viewport={'width':390,'height':844},has_touch=True);page=await ctx.new_page();seen=[];forbidden=[];page.on('pageerror',lambda e:report['javascript_errors'].append(str(e)))
       async def route(r):
        u=urlsplit(r.request.url)
        # WebKit also routes local blob: images; these are not network requests.
        if u.scheme in ['blob','data']:await r.continue_();return
        seen.append(r.request.url)
        if u.netloc!='qa-independent-copy.netlify.app':forbidden.append(r.request.url);await r.abort();return
        path=unquote(u.path).lstrip('/');path=path+'index.html' if path.endswith('/') else path
        if path not in backup.namelist():await r.fulfill(status=404,body='Not found');return
        await r.fulfill(status=200,content_type=(mimetypes.guess_type(path)[0] or 'application/octet-stream'),body=backup.read(path))
       try:
        await page.route('**/*',route);await page.goto('https://qa-independent-copy.netlify.app/v1/#'+f['token']);await ready(page);raw=await download(page);assert png_check(raw,f['job'])==expected[(engine,f['label'])];assert not forbidden and all('#' not in u for u in seen)
        report['checks'].append({'engine':engine,'scope':'Independent backup HTTPS origin fixture with GitHub disallowed','fixture':f['label'],'requests':len(seen),'non_backup_origin_requests':0,'PNG_pixels_match_original_same_engine':True,'result':'PASS'})
       finally:await ctx.close()
     finally:await browser.close()
   assert not report['javascript_errors'],report['javascript_errors'];report.update(result='PASS',Windows_ZIP_sha256=sha(a.windows.read_bytes()),Netlify_ZIP_sha256=sha(a.netlify.read_bytes()),Windows_actual_execution='NOT TESTED',Netlify_actual_deployment='Not exercised by this archive fixture harness; actual owner deployment separately verified in static-qr-netlify-https.json',physical_phone_camera='NOT TESTED')
 except Exception as e:report.update(error=str(e),traceback=traceback.format_exc());print(report['traceback'],flush=True)
 report['seconds']=round(time.monotonic()-start,2);(OUT/'static-qr-extracted-smoke.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:v for k,v in report.items() if k not in ['checks','traceback']},ensure_ascii=False,indent=2));return 0 if report['result']=='PASS' else 1
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--windows',type=Path,required=True);p.add_argument('--netlify',type=Path,required=True);raise SystemExit(asyncio.run(main(p.parse_args())))
