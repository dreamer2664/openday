"""Small colourized repeat tiles derived only from the known CC0 archive photo, not a survey."""
from pathlib import Path
from PIL import Image,ImageOps,ImageFilter
import hashlib, math
root=Path(__file__).resolve().parents[2];src=root/'reference-originals/archivio-1936.jpg'
assert hashlib.sha256(src.read_bytes()).hexdigest()=='1f47b2a8d090930bd2057d007596475bfbfe61d7561b78c945392c78d4e1b1ab'
im=Image.open(src).convert('L');base=root/'src/assets/hoops';base.mkdir(exist_ok=True)
for k,rect,pal,contrast,joint in [('pietra',(94,170,127,245),(224,219,204),18,True),('intonaco',(500,139,540,233),(235,214,188),11,False),('basamento',(505,329,542,343),(174,166,147),15,True),('lastricato',(201,399,400,453),(219,209,188),21,False)]:
 a=ImageOps.autocontrast(im.crop(rect),cutoff=3).resize((32,32),Image.Resampling.LANCZOS);b=Image.new('L',(64,64));b.paste(a);b.paste(ImageOps.mirror(a),(32,0));b.paste(ImageOps.flip(b.crop((0,0,64,32))),(0,32));out=Image.new('RGB',b.size);p=out.load();d=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]]
 for y in range(64):
  for x in range(64):
   v=(b.getpixel((x,y))/255-.5)*contrast*2;v=3*math.floor((v+3*d[y%4][x%4]/16)/3)
   if joint and (y%16==0 or (x+(y//16%2)*23)%64==0):v-=8
   p[x,y]=tuple(max(0,min(255,round(c+v))) for c in pal)
 out.quantize(32).save(base/(k+'.png'),optimize=True)
