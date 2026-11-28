"""Repackage the credits-only update after current integrity/browser checks.
Use the original e72bfec ZIP as --baseline (not the newly produced archive).
The old QR Internet QA retains its original input hashes; it is not relabelled.
"""
from pathlib import Path
import argparse,hashlib,json,re,subprocess,sys,zipfile
ROOT=Path(__file__).resolve().parent.parent
sys.path.insert(0,str(ROOT))
from scripts.package_qr_internet import files
from scripts.build_service import source_digest
from scripts.runtime_fingerprint import runtime_fingerprint,HTML,EXE
OUTPUT=ROOT.parent/'Cartolina_Casardi_Windows_LPC_QR_2026-27.zip'
def sha(b):return hashlib.sha256(b).hexdigest()
def main(baseline,candidate):
 subprocess.run([sys.executable,str(ROOT/'scripts/project_credits_integrity.py'),'--baseline',str(baseline)],check=True)
 read=lambda n:json.loads((ROOT/'docs/test-results'/n).read_text())
 integrity=read('project-credits-integrity.json');ui=read('project-credits-browser.json');build=read('qr-internet-windows-build.json')
 digest=sha((ROOT/HTML).read_bytes());n,go=source_digest()
 assert integrity['result']==ui['result']=='PASS' and integrity['html_sha256']==ui['html_sha256']==digest
 assert ui['javascript_errors']==ui['standalone_http_requests']==[] and len(ui['checks'])==6
 assert (build['source_files'],build['source_sha256'])==(n,go) and build['sha256']==sha((ROOT/EXE).read_bytes())
 assert integrity['asset_files_byte_exact']==473 and integrity['all_embedded_scripts_and_data_byte_exact'] and integrity['windows_exe_byte_exact']
 assert not list((ROOT/'var').rglob('*.png'))
 for p in files():
  assert p.name not in ['github_pat.txt','cloudflared-windows-amd64.exe','cloudflared-linux-amd64','casardi-service']
  assert not re.search(rb'\b(?:ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{50,})',p.read_bytes()),str(p.relative_to(ROOT))
 runtime_n,runtime_sha=runtime_fingerprint()
 if not candidate:
  smoke=read('project-credits-extracted-smoke.json')
  assert smoke['result']=='PASS' and (smoke['runtime_files'],smoke['runtime_sha256'])==(runtime_n,runtime_sha)
  assert smoke['html_sha256']==digest and smoke['windows_exe_sha256']==build['sha256']
  assert smoke['javascript_errors']==smoke['external_http_requests']==[] and len(smoke['checks'])==3
 result={'result':'CANDIDATE' if candidate else 'PASS','extracted_smoke':'PENDING' if candidate else 'PASS','update':'project-credits-1','project_credit':'Ideazione e creazione: CARLO RELLA','locations':['Welcome screen','Info dialog'],'baseline_commit':integrity['baseline_commit'],'baseline_zip_sha256':integrity['baseline_zip_sha256'],'html_sha256':digest,'windows_exe_sha256':build['sha256'],'windows_exe_unchanged':True,'go_source_sha256':go,'go_source_unchanged':True,'all_javascript_and_embedded_asset_data_unchanged':True,'third_party_attributions_licenses_unchanged':True,'browser_checks_pass':6,'runtime_files':runtime_n,'runtime_sha256':runtime_sha,'previous_qr_go_and_public_tunnel_reports':'Historical original inputs retained; not rerun for static credits.','native_windows':'NOT TESTED','physical_phone':'NOT TESTED','initial_browser_check':'Preserved FAIL: innerText of a collapsed LPC details was empty; corrected harness checks textContent. Application JavaScript was not changed.','no_credentials_or_downloaded_tools_bundled':True}
 (ROOT/'docs/test-results/project-credits-package.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
 manifest=ROOT/'MANIFEST.sha256';listing=[p for p in files() if p!=manifest]
 manifest.write_text(''.join(sha(p.read_bytes())+'  '+p.relative_to(ROOT).as_posix()+'\n' for p in listing))
 listing=files()
 with zipfile.ZipFile(OUTPUT,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=6) as z:
  for p in listing:z.write(p,ROOT.name+'/'+p.relative_to(ROOT).as_posix())
 with zipfile.ZipFile(OUTPUT) as z:
  assert z.testzip() is None and len(z.namelist())==len(set(z.namelist()))==len(listing)
  for line in manifest.read_text().splitlines():
   h,path=line.split('  ',1);assert sha(z.read(ROOT.name+'/'+path))==h,path
  assert z.read(ROOT.name+'/'+HTML)==(ROOT/HTML).read_bytes()
 assert OUTPUT.stat().st_size<100*1024*1024
 digest=sha(OUTPUT.read_bytes());OUTPUT.with_suffix('.zip.sha256').write_text(digest+'  '+OUTPUT.name+'\n')
 print(json.dumps({'result':'CANDIDATE' if candidate else 'PASS','file':str(OUTPUT),'members':len(listing),'bytes':OUTPUT.stat().st_size,'sha256':digest,'manifest_all_members_verified':True,'packaged_html_byte_identical_to_browser_test':True},indent=2))
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--baseline',type=Path,required=True);p.add_argument('--candidate',action='store_true');a=p.parse_args();main(a.baseline.resolve(),a.candidate)
