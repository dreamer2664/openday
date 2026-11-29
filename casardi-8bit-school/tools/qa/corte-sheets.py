from pathlib import Path
from PIL import Image,ImageStat
from sheets import sheet
import itertools,json,sys
p=sys.argv[1] if len(sys.argv)>1 else 'finale';d=Path('docs/corte');c=Path('.cache/corte')/p
ids=[v['id'] for v in json.loads((d/(p+'.json')).read_text())['rows']];assert len(ids)==40
for n,sub in enumerate([ids[:20],ids[20:]]):sheet([c/(k+'.png') for k in sub],d/(p+'-'+str(n+1)+'.jpg'),4,235,141,sub,'R3 / CORTE DELLE MUSE / '+p.upper())
h={}
for i in ids:
 im=Image.open(c/(i+'.png')).convert('L');px=im.resize((9,8),Image.Resampling.LANCZOS).tobytes();h[i]=sum((px[y*9+x]<px[y*9+x+1])<<(y*8+x) for x in range(8) for y in range(8))
 if im.entropy()<2.2 or ImageStat.Stat(im).stddev[0]<11:print('Rileggere per uniformità',i,im.entropy())
print('Coppie dHash (<5):',[(i,j,(a^b).bit_count()) for (i,a),(j,b) in itertools.combinations(h.items(),2) if (a^b).bit_count()<5]);
