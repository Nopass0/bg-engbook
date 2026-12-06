"""Original risograph-style lesson art; Pillow 13, no external assets."""
import math
import random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

W, H = 720, 320
OUT = Path(__file__).resolve().parents[2] / "web/public/art/mural-planning"
OUT.mkdir(parents=True, exist_ok=True)
INK, PAPER, BRICK, MINT, BLUE, GOLD, CORAL = "#242949", "#f6e7c8", "#ce8069", "#a0cfa8", "#416e9a", "#f7c766", "#e15e52"
FONT = ImageFont.load_default(size=22)

def frame(seed):
    im = Image.new("RGB", (W,H), PAPER)
    d = ImageDraw.Draw(im)
    random.seed(seed)
    for _ in range(6500):
        x, y = random.randrange(W), random.randrange(H)
        d.point((x,y), fill=random.choice(("#eddbb7","#f8edda","#eddfbe")))
    d.line((33,277,687,277), fill=INK, width=2)
    d.line((33,281,687,281), fill="#ccb997", width=1)
    return im,d

def brick(d,x=74,y=45,w=570,h=216):
    d.rounded_rectangle((x+5,y+7,x+w+5,y+h+7),radius=8,fill="#ba9674")
    d.rounded_rectangle((x,y,x+w,y+h),radius=8,fill=BRICK,outline=INK,width=3)
    for j in range(1,h//24):
        p=y+j*24
        d.line((x+4,p,x+w-4,p),fill="#e4a985",width=2)
        for a in range(x+30+(j%2)*27,x+w-16,56):
            d.line((a,p-22,a,p),fill="#e4a985",width=2)

def swatch(d,x,y,c,sz=58):
    d.rounded_rectangle((x+4,y+5,x+sz+4,y+sz+5),radius=4,fill=INK)
    d.rounded_rectangle((x,y,x+sz,y+sz),radius=4,fill="#fff1d2",outline=INK,width=2)
    d.rectangle((x+7,y+7,x+sz-7,y+sz-14),fill=c)

def bird(d,x,y,s):
    pts=[(x+int(a*s),y+int(b*s)) for a,b in [(0,40),(32,47),(65,30),(53,0),(88,28),(110,19),(105,35),(121,44),(100,47),(78,72),(33,78)]]
    d.polygon(pts, fill=INK)
    d.ellipse((x+int(95*s),y+int(31*s),x+int(99*s),y+int(35*s)), fill=PAPER)

def mural(d):
    brick(d)
    for i,c in enumerate((MINT,BLUE,GOLD)):
        d.arc((100,95+i*19,596,370+i*19),182,354,fill=c,width=25)
    bird(d,298,70,1.8)

def human(d,x,y,shirt):
    d.ellipse((x-13,y-55,x+13,y-29),fill="#d99c70",outline=INK,width=2)
    d.arc((x-13,y-56,x+14,y-33),170,365,fill=INK,width=4)
    d.polygon(((x-16,y-29),(x+14,y-30),(x+23,y+7),(x-20,y+7)),fill=shirt,outline=INK)
    d.line((x-11,y+7,x-16,y+34,x-29,y+34), fill=INK,width=5)
    d.line((x+13,y+7,x+15,y+34,x+28,y+34), fill=INK,width=5)

def roller(d,x,y,c):
    d.rounded_rectangle((x,y,x+59,y+19),radius=7,fill=c,outline=INK,width=2)
    d.line((x+58,y+10,x+72,y+10,x+72,y+34,x+36,y+34,x+33,y+57),fill=INK,width=4)
    d.line((x+33,y+55,x+30,y+70),fill=CORAL,width=7)

def arrow(d,x,y,x1,y1):
    d.line((x,y,x1,y1),fill=INK,width=4)
    a=math.atan2(y1-y,x1-x)
    d.polygon([(x1,y1)]+[(x1-16*math.cos(a+b),y1-16*math.sin(a+b)) for b in (-0.48,0.48)],fill=INK)

def label(d,x,y,s):
    d.text((x,y),s,fill=INK,font=FONT,anchor="mm")

def scene(kind,index=0):
    im,d=frame(sum(map(ord,kind)))
    if kind in ("cover","mural"):
        mural(d)
        if kind=="cover":
            d.rectangle((58,196,244,270),fill=PAPER,outline=INK,width=3)
            bird(d,77,204,0.69)
            for i,c in enumerate((CORAL,BLUE,GOLD)): swatch(d,310+73*i,214,c,44)
    elif kind in ("sample","person"):
        for j,c in enumerate((MINT,GOLD,CORAL,BLUE)):
            swatch(d,113+j*58,83+j*18,c,89)
        if kind=="person":
            human(d,554,198,BLUE); arrow(d,421,142,509,155)
        else:
            d.line((161,249,483,249), fill=INK,width=3)
    elif kind in ("patch","idea","compare"):
        brick(d)
        count = 2 if kind != "patch" else 1
        for j,c in enumerate((BLUE,GOLD)[:count]):
            x=218+j*144
            d.rectangle((x,105,x+102,206),fill=c,outline=INK,width=3)
            for k in range(4): d.line((x+9,119+k*22,x+91,112+k*22),fill="#e0c984" if j else "#7396ac",width=2)
            if kind=="compare":
                hi=(index%4 if j==0 else (index+4)%8)
                d.rounded_rectangle((x-9,94,x+111,218),radius=5,outline=("#fff7dc" if hi<4 else INK),width=2+hi%4)
    elif kind in ("undercoat","option","team","start","tape"):
        brick(d)
        end=242+(index*13 if kind=="start" else 0)
        d.rectangle((99,132,end,234),fill=MINT if kind!="undercoat" else "#f9e8d0",outline=INK,width=2)
        if kind=="tape":
            d.rectangle((end,128,end+16,238),fill=GOLD,outline=INK,width=2)
            d.rectangle((end+17,132,464,234),fill=BLUE)
        if kind=="option":
            d.rectangle((300,132,494,234),outline=PAPER,width=3)
            arrow(d,293,119,208,152)
        else: roller(d,165+index*9,155,GOLD if kind=="tape" else "#f9e8d0")
        if kind in ("team","start"):
            human(d,361,222,BLUE); human(d,506,223,CORAL)
    elif kind=="scale":
        for x,y,n,k in [(93,104,18,4),(371,42,48,4)]:
            for t in range(k+1):
                d.line((x,y+t*n,x+k*n,y+t*n),fill=BLUE,width=2)
                d.line((x+t*n,y,x+t*n,y+k*n),fill=BLUE,width=2)
            bird(d,x+4,y+4,n/34)
        arrow(d,200,151,338,151)
    else:
        raise ValueError(kind)
    return im

for name in ("cover","mural","sample","person","patch","idea","compare","undercoat","option","team","start","tape","scale"):
    scene(name,4 if name=="start" else 0).save(OUT/f"{name}.webp",quality=84,method=6)
for name in ("compare","start"):
    frames=[scene(name, i).quantize(colors=50) for i in range(8)]
    frames[0].save(OUT/f"{name}.gif",save_all=True,append_images=frames[1:],duration=150,loop=0,optimize=True)
