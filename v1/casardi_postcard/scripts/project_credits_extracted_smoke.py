"""Independently extract a credits ZIP and check its actual offline UI.
The report fingerprints runtime bytes, not its own candidate ZIP, so adding
this evidence to the final archive does not create a recursive ZIP hash.
No Windows EXE or public tunnel is executed.
"""
from pathlib import Path
import argparse,asyncio,hashlib,json,sys,tempfile,time,traceback,zipfile
from playwright.async_api import async_playwright,expect
ROOT=Path(__file__).resolve().parent.parent
sys.path.insert(0,str(ROOT))
from scripts.runtime_fingerprint import runtime_fingerprint,HTML,EXE

def sha(data):return hashlib.sha256(data).hexdigest()
async def main(archive):
 started=time.monotonic();checks=[];errors=[];requests=[]
 result={'result':'FAIL','update':'project-credits-1','checks':checks,'javascript_errors':errors,'external_http_requests':requests,'archive_scope':'Independently extracted candidate; final package gates on matching complete runtime fingerprint. Final documentation/evidence may differ.','native_windows':'NOT TESTED','public_tunnel':'NOT RUN'}
 def mark(name):checks.append({'name':name,'result':'PASS'});print('PASS',name,flush=True)
 try:
  with tempfile.TemporaryDirectory(prefix='casardi-crediti-extracted-') as td:
   dest=Path(td)
   with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
    assert len(z.namelist())==len(set(z.namelist()))
    for n in z.namelist():
     p=Path(n);assert not p.is_absolute() and '..' not in p.parts and p.parts[0]=='casardi_postcard'
    z.extractall(dest)
   extracted=dest/'casardi_postcard';lines=(extracted/'MANIFEST.sha256').read_text().splitlines()
   for line in lines:
    h,n=line.split('  ',1);assert sha((extracted/n).read_bytes())==h,n
   assert len(lines)+1==len(list(extracted.rglob('*')))-sum(p.is_dir() for p in extracted.rglob('*'))
   mark('Independent ZIP extraction, CRC, safe paths and every manifest hash match')
   n,digest=runtime_fingerprint(extracted);assert (n,digest)==runtime_fingerprint()
   result.update({'runtime_files':n,'runtime_sha256':digest,'html_sha256':sha((extracted/HTML).read_bytes()),'windows_exe_sha256':sha((extracted/EXE).read_bytes())})
   mark('All extracted runtime files match tested source bytes, including HTML and unchanged EXE')
   async with async_playwright() as p:
    browser=await p.chromium.launch(args=['--no-sandbox'])
    try:
     for width,height,touch in [(1366,900,False),(390,844,True)]:
      ctx=await browser.new_context(viewport={'width':width,'height':height},is_mobile=touch,has_touch=touch,offline=True)
      page=await ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:requests.append(r.url) if r.url.startswith(('http:','https:')) else None)
      await page.goto((extracted/HTML).as_uri());await expect(page.locator('#start')).to_be_enabled();await expect(page.locator('#project-credits strong')).to_have_text('CARLO RELLA')
      await page.click('#welcome-info');await expect(page.locator('#project-credits-info')).to_be_visible();await expect(page.locator('#project-credits-info strong')).to_have_text('CARLO RELLA');await page.click('#close-info');await page.click('#start');await expect(page.locator('#studio')).to_be_visible();assert await page.evaluate('()=>document.documentElement.scrollWidth<=innerWidth')
      await ctx.close()
     assert not errors and not requests
     mark('Extracted complete HTML boots offline and shows welcome/Info credits on desktop and touch-mobile emulation')
    finally:await browser.close()
   result['result']='PASS'
 except Exception as e:
  result['error']=str(e);result['traceback']=traceback.format_exc();print('FAIL',str(e),flush=True)
 result['seconds']=round(time.monotonic()-started,2)
 (ROOT/'docs/test-results/project-credits-extracted-smoke.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
 print('RESULT',result['result'],len(checks),'checks',flush=True)
 return 0 if result['result']=='PASS' else 1
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--zip',type=Path,required=True);raise SystemExit(asyncio.run(main(p.parse_args().zip.resolve())))
