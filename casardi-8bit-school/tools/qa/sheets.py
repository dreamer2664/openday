"""Compose labeled contact sheets from *browser* captures, never synthetic renders."""
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
import sys, math
font=ImageFont.load_default()
def sheet(paths,out,cols=4,w=242,h=148,labels=None,title='CASARDI / ISPEZIONE NEL BROWSER'):
    im=Image.new('RGB',(cols*w,38+math.ceil(len(paths)/cols)*(h+24)),'#292938');c=ImageDraw.Draw(im);c.text((9,12),title,fill='#f5c16f',font=font)
    for i,p in enumerate(paths):
        a=Image.open(p).convert('RGB');a.thumbnail((w-4,h),Image.Resampling.NEAREST);x=(i%cols)*w+2;y=38+(i//cols)*(h+24);im.paste(a,(x+(w-4-a.width)//2,y));c.text((x+4,y+h+3),labels[i] if labels else p.stem,fill='#fff2d9',font=font)
    Path(out).parent.mkdir(parents=True,exist_ok=True);im.save(out,quality=88,optimize=True)
if __name__=='__main__':
    p=Path(sys.argv[1]);sheet([p/(x+'.png') for x in ['fronte','portone','atrio','classico','musica','scala','giardino','idee']],sys.argv[2],2,332,198,title='CASARDI / OTTO VISTE FISSE')
