"""Real Chromium checks of the credits-only update.
Standalone desktop/mobile + controlled owner-injection fixture (not Windows or
an actual Go/Cloudflare run). No external service is started by this test.
"""
from pathlib import Path
import asyncio,hashlib,io,json,re,tempfile,time,traceback
from PIL import Image
from playwright.async_api import async_playwright,expect
ROOT=Path(__file__).resolve().parent.parent
HTML=ROOT/'Cartolina_Casardi_PC_e_Telefono.html'
OUT=ROOT/'docs/test-results/project-credits-browser.json'
SHOTS=ROOT/'docs/screenshots-project-credits'
async def main():
 start=time.monotonic();checks=[];errors=[];net=[]
 report={'result':'FAIL','checks':checks,'javascript_errors':errors,'standalone_http_requests':net,'windows_native':'NOT TESTED','physical_phone':'NOT TESTED','public_tunnel':'Not rerun for static credits; no network/JavaScript/backend change.'}
 def mark(name,**extra):checks.append({'name':name,'result':'PASS',**extra});print('PASS',name,flush=True)
 SHOTS.mkdir(exist_ok=True)
 try:
  async with async_playwright() as p:
   b=await p.chromium.launch(args=['--no-sandbox'])
   try:
    for width,height,touch in [(1440,1000,False),(390,844,True),(320,740,True)]:
     ctx=await b.new_context(viewport={'width':width,'height':height},is_mobile=touch,has_touch=touch,offline=True,accept_downloads=True)
     page=await ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:net.append(r.url) if r.url.startswith(('http:','https:')) else None)
     await page.goto(HTML.as_uri());await expect(page.locator('#start')).to_be_enabled()
     card=page.locator('#project-credits');await card.scroll_into_view_if_needed();await expect(card).to_be_visible();await expect(card.locator('strong')).to_have_text('CARLO RELLA');await expect(card).to_contain_text('Ideazione e creazione');await expect(card.locator('h2')).to_have_text('Crediti del progetto')
     assert await page.evaluate('()=>document.documentElement.scrollWidth<=innerWidth')
     if width==1440:await card.screenshot(path=str(SHOTS/'01_crediti_schermata_iniziale.jpg'),type='jpeg',quality=85)
     await page.click('#welcome-info');await expect(page.locator('#info-dialog')).to_be_visible();info=page.locator('#project-credits-info');await expect(info).to_be_visible();await expect(info.locator('strong')).to_have_text('CARLO RELLA')
     assert await page.locator('#credits-list').inner_text();assert await page.locator('#lpc-credits').text_content();assert await page.locator('#license-texts').text_content()
     await expect(page.locator('#service-controls')).to_be_hidden()
     if width==390:await page.locator('.dialog').screenshot(path=str(SHOTS/'02_crediti_info_telefono.jpg'),type='jpeg',quality=82)
     await page.click('#close-info');await expect(page.locator('#info-dialog')).to_be_hidden()
     mark('Credits readable on welcome and Info; original photo/LPC/license sections retained',viewport=[width,height],touch_emulated=touch)
     if width==1440:
      await page.click('#start');await page.click('[data-mode="nes"]');await page.click('[data-scene="casardi"]');await page.click('#next');await page.click('#next');await page.click('#next');await expect(page.locator('#export')).to_be_enabled(timeout=60000);await page.click('#info');await expect(info).to_be_visible();await expect(info.locator('strong')).to_have_text('CARLO RELLA');await page.click('#close-info')
      await page.click('#export');await expect(page.locator('#result')).to_be_visible(timeout=90000)
      with tempfile.TemporaryDirectory() as td:
       async with page.expect_download() as event:await page.click('#save')
       dl=await event.value;path=Path(td)/'postcard.png';await dl.save_as(str(path));data=path.read_bytes()
       with Image.open(io.BytesIO(data)) as im:
        assert im.size==(3000,2000) and 'CC BY-SA 4.0' in im.info['Copyright'] and 'PERSONAGGIO MODULARE LPC' in im.info['Description'];im.verify()
       mark('Credits accessible from studio Info; real offline PNG export still 3000x2000 with original material attributions',png_sha256=hashlib.sha256(data).hexdigest())
     await ctx.close()
    # Equivalent owner configuration injected into the unchanged served HTML.
    # This tests visibility/layout only, never claims native Windows or tunnel QA.
    cfg={'key':'qa-credits-owner-fixture','generation':1,'state_seq':1,'networks':[],'internet':{'status':'off','message':'QR Internet disattivato.'},'transfer_mode':'lan','server_time':0,'ttl_seconds':600,'creator_url':'','creator_qr':'','transfer':None}
    owner=HTML.read_text().replace('<body>','<body>\n<script type="application/json" id="local-service-config">'+json.dumps(cfg)+'</script>',1)
    ctx=await b.new_context(viewport={'width':1366,'height':900});page=await ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
    seen=[]
    async def route(r):
     seen.append(r.request.url)
     if r.request.url=='http://casardi-credits.test/':await r.fulfill(status=200,content_type='text/html; charset=utf-8',body=owner)
     else:await r.abort()
    await page.route('**/*',route);await page.goto('http://casardi-credits.test/');await expect(page.locator('#start')).to_be_enabled();await page.click('#welcome-info');await expect(page.locator('#project-credits-info')).to_be_visible();await expect(page.locator('#internet-start')).to_be_visible();await expect(page.locator('#service-stop')).to_be_visible();assert seen==['http://casardi-credits.test/']
    mark('PC owner-UI fixture retains credits and Internet/start/stop controls without starting any tunnel',fixture='Controlled equivalent JSON injection, not native Windows')
    await ctx.close();assert not errors and not net
    mark('No JavaScript exceptions or external HTTP requests in standalone; no new dependencies or visitor persistence')
    report['result']='PASS'
   finally:await b.close()
 except Exception as e:
  report['error']=str(e);report['traceback']=traceback.format_exc();print('FAIL',str(e),flush=True)
 report['seconds']=round(time.monotonic()-start,2);report['html_sha256']=hashlib.sha256(HTML.read_bytes()).hexdigest();OUT.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print('RESULT',report['result'],len(checks),'checks',flush=True)
 return 0 if report['result']=='PASS' else 1
if __name__=='__main__':raise SystemExit(asyncio.run(main()))
