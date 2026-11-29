import json, pathlib,collections,shutil,itertools
from PIL import Image, ImageStat
from sheets import sheet
D=pathlib.Path('docs/qa'); cache=pathlib.Path('.cache/matrix');v=json.loads((D/'camera-log.json').read_text());hashes={};areas=collections.defaultdict(list)
for row in v:
    p=cache/(row['id']+'.png');im=Image.open(p).convert('L');assert ImageStat.Stat(im).stddev[0]>9 and im.entropy()>2.4,(row['id'],'quadro quasi uniforme');pixels=list(im.resize((9,8),Image.Resampling.LANCZOS).tobytes());hh=sum((pixels[y*9+x]<pixels[y*9+x+1])<<(y*8+x) for y in range(8) for x in range(8)); hashes[row['id']]=hh;areas[row['area']].append(p)
for a,ps in areas.items():sheet(ps,D/('matrice-'+a+'.jpg'),4,244,146,title='CASARDI / '+a.upper()+' / '+str(len(ps))+' VISTE WEBGL')
close=[(a,b,(hashes[a]^hashes[b]).bit_count()) for a,b in itertools.combinations(hashes,2) if (hashes[a]^hashes[b]).bit_count()<6];print('coppie dHash (<6/64):',close)
(D/'finali').mkdir(exist_ok=True)
for id in ['F03','I06','A02','A12','A16','S06','G01','T01']:shutil.copyfile(cache/(id+'.png'),D/'finali'/(id+'.png'))
