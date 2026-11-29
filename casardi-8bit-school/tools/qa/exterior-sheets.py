from pathlib import Path
from PIL import Image,ImageDraw,ImageStat
import sys,json,itertools
from sheets import sheet
phase=sys.argv[1]; d=Path('docs/exterior');c=Path('.cache/ext2')/phase;v=json.loads((d/(phase+'.json')).read_text()); ids=[x['id'] for x in v['frames']]; assert len(ids)==40
for suffix,keys in [('a',ids[:20]),('b',ids[20:])]:sheet([c/(i+'.png') for i in keys],d/(phase+'-'+suffix+'.jpg'),4,246,147,keys,'CASARDI / '+phase.upper()+' / '+suffix.upper())
hs=[]
for i in ids:
 im=Image.open(c/(i+'.png')).convert('L');px=im.resize((9,8),Image.Resampling.LANCZOS).tobytes();h=sum((px[y*9+x]<px[y*9+x+1])<<(8*y+x) for y in range(8) for x in range(8));hs.append((i,h));
 if ImageStat.Stat(im).stddev[0]<12 or im.entropy()<2.2:print('riesaminare',i,round(im.entropy(),2))
print('dHash ravvicinati (<5/64):',[(a,b,(k^j).bit_count()) for (a,k),(b,j) in itertools.combinations(hs,2) if (k^j).bit_count()<5]);
