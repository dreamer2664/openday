from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
D=Path('docs/corte'); im=Image.new('RGB',(1488,665),'#f4eedf');d=ImageDraw.Draw(im)
def font(size,bold=False):
    name=('DejaVuSansMono-Bold' if bold else 'DejaVuSansMono')+'.ttf'
    try:return ImageFont.truetype(name,size)
    except OSError:return ImageFont.load_default(size=size)
d.rectangle((0,0,1488,110),fill='#292a39');d.text((32,18),'CASARDI ARCADE  /  QUADERNO DI PROGETTO 03',font=font(16,True),fill='#f0c17d');d.text((31,43),'Dal corpo frontale alla Corte delle Muse',font=font(34,True),fill='#fff2d8');
for i,(p,cap,dim)in enumerate([('r2','R2   IL PROSPETTO','28,24 × 16 u'),('r3','R3   LA CORTE','56,5 × 56 u')]):
 x=30+i*728;d.text((x,127),cap,font=font(22,True),fill='#28343e');d.text((x+500,131),dim,font=font(19),fill='#774e3f');a=Image.open(D/(p+'-insieme.png')).convert('RGB');a=a.resize((703,422),Image.Resampling.LANCZOS);im.paste(a,(x,166));d.rectangle((x,166,x+703,588),outline='#30313b',width=2)
d.text((31,604),'Stessa camera e stesso campo visivo. Le unità misurano il modello, non la sede reale.',font=font(18),fill='#343542');d.text((31,634),'La sola superficie centrale della mostra R3 misura 34 × 28 u. Entrambe le immagini provengono dal gioco.',font=font(15),fill='#59605c');im.save(D/'confronto-r2-r3.jpg',quality=92)
