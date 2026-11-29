"""Build the separate Windows/amd64 static launcher: file:// then exit.
No network modules, tunnel, HTTP server or vendored dependency is included.
Does not overwrite the historical AVVIA_CARTOLINA_WINDOWS.exe.
"""
from pathlib import Path
import argparse,hashlib,json,os,platform,struct,subprocess
ROOT=Path(__file__).resolve().parent.parent
SOURCE=ROOT/'launcher-static'
OUTPUT=ROOT/'AVVIA_CARTOLINA_QR_STATICO.exe'
def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--go',default=os.environ.get('GO','go'));a=p.parse_args()
 if '/' in a.go or '\\' in a.go:a.go=str(Path(a.go).resolve())
 env={**os.environ,'GOTOOLCHAIN':'local','GOPROXY':'off','GOSUMDB':'off'}
 version=subprocess.check_output([a.go,'version'],text=True,env=env).strip()
 tests=subprocess.run([a.go,'test','-race','-count=1','-json','./...'],cwd=SOURCE,env={**env,'CGO_ENABLED':'1'},capture_output=True,text=True);(ROOT/'docs/test-results/static-launcher-go-test.jsonl').write_text(tests.stdout)
 if tests.returncode:raise RuntimeError(tests.stderr+'\n'+tests.stdout)
 deps=subprocess.check_output([a.go,'list','-deps','./...'],cwd=SOURCE,env={**env,'CGO_ENABLED':'0','GOOS':'windows','GOARCH':'amd64'},text=True).splitlines();assert not any(d in deps for d in ['net','net/http','net/http/httptest','os/exec'])
 subprocess.run([a.go,'build','-buildvcs=false','-trimpath','-ldflags=-s -w -H=windowsgui -buildid=','-o',str(OUTPUT),'.'],cwd=SOURCE,env={**env,'CGO_ENABLED':'0','GOOS':'windows','GOARCH':'amd64'},check=True)
 raw=OUTPUT.read_bytes();pe=struct.unpack_from('<I',raw,0x3c)[0];assert raw[:2]==b'MZ' and raw[pe:pe+4]==b'PE\0\0';assert struct.unpack_from('<H',raw,pe+4)[0]==0x8664 and struct.unpack_from('<H',raw,pe+24+68)[0]==2
 names=sorted(x for x in SOURCE.rglob('*') if x.is_file());h=hashlib.sha256()
 for f in names:h.update(f.relative_to(ROOT).as_posix().encode()+b'\0'+f.read_bytes())
 report={'result':'PASS','edition':'static-qr-1','compiler':version,'build_host':platform.system()+' '+platform.machine(),'target':'windows/amd64 GUI, CGO_ENABLED=0','file':OUTPUT.name,'bytes':len(raw),'sha256':hashlib.sha256(raw).hexdigest(),'source_sha256':h.hexdigest(),'unit_tests_pass':sum(json.loads(line).get('Action')=='pass' and bool(json.loads(line).get('Test')) for line in tests.stdout.splitlines() if line.strip()),'race_detector':'PASS on Linux','windows_dependency_count':len(deps),'no_net_or_http_or_exec_dependency':True,'runtime':'One local file URL opened through Windows ShellExecuteW, then process exits. No listener or child service.','native_windows_execution':'NOT TESTED','code_signing':'Unsigned. Windows SmartScreen/AV handling NOT TESTED.'}
 (ROOT/'docs/test-results/static-launcher-build.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps(report,ensure_ascii=False,indent=2))
if __name__=='__main__':main()
