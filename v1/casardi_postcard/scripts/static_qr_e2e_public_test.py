"""One real visitor flow: final ZIP → offline creator → decoded QR → close
creator context → actual public HTTPS → original-size PNG on receiver.
No stand server, public route fixture or credentials. Linux Chromium, not phones.
"""
from pathlib import Path
import argparse,asyncio,hashlib,json,sys,tempfile,time,traceback,zipfile
from urllib.parse import urlsplit
from playwright.async_api import async_playwright,expect
sys.path.insert(0,str(Path(__file__).resolve().parent))
from static_qr_browser_test import download,png_check,scan,ready
ROOT=Path(__file__).resolve().parent.parent
async def main(a):
 report={'result':'FAIL','scope':'Real final-ZIP offline creator to personal QR to actual public HTTPS, creator context closed first','native_Windows':'NOT TESTED','physical_phone_camera':'NOT TESTED'};start=time.monotonic();errors=[]
 try:
  with zipfile.ZipFile(a.archive) as z,tempfile.TemporaryDirectory(prefix='casardi-real-flow-') as d:
   assert z.testzip() is None;z.extractall(d);html=Path(d)/'Cartolina_Casardi_QR_Statico/Cartolina_Casardi_PC_e_Telefono.html';report['final_ZIP_sha256']=hashlib.sha256(a.archive.read_bytes()).hexdigest()
   async with async_playwright() as p:
    browser=await p.chromium.launch(args=['--no-sandbox'])
    try:
     ctx=await browser.new_context(offline=True,accept_downloads=True,viewport={'width':1440,'height':1000});pc=await ctx.new_page();pcnet=[];pc.on('request',lambda r:pcnet.append(r.url) if r.url.startswith(('http:','https:')) else None);pc.on('pageerror',lambda e:errors.append(str(e)))
     await pc.goto(html.as_uri());await expect(pc.locator('#start')).to_be_enabled();await pc.click('#start');await pc.click('[data-mode="nes"]');await pc.click('[data-scene="pantheon"]');await pc.fill('#nickname','Open Day 😀 & # %');await pc.click('#next');await pc.click('#next');await pc.click('[data-animal="drago"]');await pc.click('#next');await expect(pc.locator('#export')).to_be_enabled(timeout=60000)
     await pc.locator('[data-drag="actor"]').focus();await pc.keyboard.press('Shift+ArrowRight');await expect(pc.locator('#export')).to_be_enabled(timeout=60000)
     for sid in ['alloro','pegaso','lira','libro','teatro','logo_casardi']:await pc.click('[data-add-sticker="'+sid+'"]')
     await pc.locator('.editor-section').filter(has=pc.locator('[data-plaque="theme"]')).locator('summary').click()
     for key,value in [('theme','pergamena'),('ornament','logo_casardi'),('position','bottom-right'),('track','musicale')]:
      await pc.select_option('[data-plaque="'+key+'"]',value);await expect(pc.locator('#export')).to_be_enabled(timeout=60000)
     await pc.click('#export');await expect(pc.locator('#static-primary-qr svg')).to_be_visible(timeout=60000);link=await pc.locator('#static-primary-link').get_attribute('href');scan(await pc.locator('#static-primary-qr').screenshot(),link);job=await pc.evaluate('u=>CasardiWire.decode(u.split("#")[1])',link);pcraw=await download(pc);pchash=png_check(pcraw,job);assert not pcnet
     await ctx.close()  # Actual producer tab/context is gone before reception.
     mobile=await browser.new_context(accept_downloads=True,viewport={'width':390,'height':844},has_touch=True);phone=await mobile.new_page();net=[];phone.on('request',lambda r:net.append(r.url) if r.url.startswith(('http:','https:')) else None);phone.on('pageerror',lambda e:errors.append(str(e)))
     try:
      await phone.goto(link);await ready(phone);received=await phone.evaluate('()=>CasardiWire.decode(location.hash.slice(1))');raw=await download(phone);assert received==job and png_check(raw,job)==pchash;assert all(urlsplit(u).netloc=='dreamer2664.github.io' and '/cartolina-casardi-ricezione/' in urlsplit(u).path and '#' not in u for u in net)
     finally:await mobile.close()
     assert not errors;report.update(result='PASS',real_public_URL=link,QR_URL_chars=len(link),QR_independent_ZXing_decode=True,creator_context_closed_before_reception=True,creator_external_HTTP_requests=pcnet,receiver_same_host_HTTP_requests=len(net),receiver_state_equal_captured_export=True,PNG_3000x2000_and_metadata=True,same_engine_PNG_pixels_equal=True,same_engine_PNG_bytes_equal=raw==pcraw,PNG_RGBA_sha256=pchash,receiver_PNG_bytes=len(raw),javascript_errors=errors)
    finally:await browser.close()
 except Exception as e:report.update(error=str(e),traceback=traceback.format_exc());print(report['traceback'],flush=True)
 report['seconds']=round(time.monotonic()-start,2);(ROOT/'docs/test-results/static-qr-e2e-public.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps(report,ensure_ascii=False,indent=2));return 0 if report['result']=='PASS' else 1
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--archive',type=Path,required=True);raise SystemExit(asyncio.run(main(p.parse_args())))
