"""Draw original textured pottery-studio figures; no external imagery."""
from pathlib import Path
import random
from PIL import Image, ImageDraw

W,H=720,320
OUT=Path(__file__).resolve().parents[2]/"web/public/art/ceramics-class"
OUT.mkdir(parents=True,exist_ok=True)
INK="#3e312b"; OAT="#ead7b7"; CLAY="#bc7253"; SAGE="#778d70"; PALE="#f0e6ce"
BLUE="#557989"; AMBER="#dfa861"; TABLE="#9c694b"

def paper(kind):
    im=Image.new("RGB",(W,H),OAT); d=ImageDraw.Draw(im)
    rng=random.Random(sum(map(ord,kind)))
    for _ in range(8000):
        x,y=rng.randrange(W),rng.randrange(H); d.point((x,y),fill=rng.choice(("#e2cda6","#ecdcbf","#f4e4c8")))
    return im,d

def table(d,x=46,y=200,w=628):
    d.polygon(((x,y),(x+w,y),(x+w-22,y+48),(x+24,y+48)),fill=TABLE,outline=INK)
    for j in range(6):
        d.line((x+17,y+8+j*6,x+w-16,y+4+j*6),fill="#b37b56",width=2)
    d.line((x+34,y+49,x+32,min(y+91,H)),fill=INK,width=6)
    d.line((x+w-35,y+49,x+w-33,min(y+91,H)),fill=INK,width=6)

def vessel(d,x,y,w,h,c=CLAY):
    d.ellipse((x+3,y+h-5,x+w+10,y+h+10),fill="#ad956f")
    d.polygon(((x,y+9),(x+7,y+h-14),(x+18,y+h),(x+w-17,y+h),(x+w-7,y+h-14),(x+w,y+9)),fill=c,outline=INK)
    d.ellipse((x,y,x+w,y+21),fill="#d1926b",outline=INK,width=2)
    d.ellipse((x+7,y+5,x+w-7,y+16),fill="#754937",outline=INK,width=1)
    for j in (24,32,40):
        if j<h-10: d.arc((x+6,y+j-4,x+w-6,y+j+5),1,177,fill="#e4a178",width=2)

def apron(d,x,y,s,c):
    def pt(a,b):return x+int(a*s),y+int(b*s)
    d.arc((*pt(35,-35),*pt(81,11)),178,368,fill=INK,width=4)
    d.polygon([pt(*p) for p in [(37,0),(82,0),(90,50),(121,133),(0,133),(28,50)]],fill=c,outline=INK,width=2)
    d.rounded_rectangle((*pt(39,77),*pt(80,109)),radius=4,outline=PALE,width=2)
    d.line((*pt(40,84),*pt(78,84)),fill=PALE,width=2)
    for a,b in [(21,109),(85,114),(87,61)]:
        d.ellipse((*pt(a,b),*pt(a+5,b+3)),fill=CLAY)

def wheel(d,x,y,s):
    def pt(a,b):return x+int(a*s),y+int(b*s)
    d.rounded_rectangle((*pt(14,62),*pt(122,149)),radius=10,fill=BLUE,outline=INK,width=3)
    d.ellipse((*pt(0,41),*pt(137,82)),fill="#a9a294",outline=INK,width=3)
    d.ellipse((*pt(20,43),*pt(117,70)),outline="#636056",width=2)
    d.ellipse((*pt(5,137),*pt(23,156)),fill=INK);d.ellipse((*pt(114,137),*pt(132,156)),fill=INK)
    vessel(d,*pt(44,0),int(51*s),int(61*s))

def bag(d,x,y,s=1):
    def pt(a,b):return x+int(a*s),y+int(b*s)
    d.arc((*pt(28,-37),*pt(86,49)),181,355,fill=INK,width=6)
    d.rounded_rectangle((*pt(0,0),*pt(117,90)),radius=11,fill=BLUE,outline=INK,width=3)
    d.line((*pt(10,34),*pt(108,34)),fill=PALE,width=2)
    d.rounded_rectangle((*pt(39,45),*pt(77,64)),radius=3,fill=AMBER,outline=INK,width=2)

def arrow(d,x,y,ex,ey):
    import math
    d.line((x,y,ex,ey),fill=INK,width=3)
    a=math.atan2(ey-y,ex-x)
    d.polygon([(ex,ey)]+[(ex-15*math.cos(a+b),ey-15*math.sin(a+b)) for b in (-0.48,0.48)],fill=INK)

def scene(name,step=0):
    im,d=paper(name)
    if name=="cover":
        d.rectangle((51,39,269,178),fill="#e6bb83",outline=INK,width=3)
        d.line((158,41,158,175),fill=INK,width=4)
        d.polygon(((50,168),(263,168),(390,233),(140,233)),fill="#e7c89c")
        for y in (82,147):
            d.line((290,y+46,618,y+46),fill=INK,width=6)
            for i,c in enumerate((CLAY,AMBER,SAGE,BLUE)):
                vessel(d,307+i*71,y+3,49,42,c)
        table(d,52,205,615);wheel(d,132,146,.8);apron(d,551,154,.7,SAGE)
    elif name in ("wheel","tool","slab","tag","bucket"):
        table(d,55,214,610)
        if name=="wheel": wheel(d,252,72,1.35)
        elif name=="tool":
            vessel(d,339,90,151,124)
            d.line((145,207,329,154),fill=INK,width=9)
            d.line((157,204,247,179),fill=SAGE,width=15)
            d.ellipse((311,138,357,167),outline=INK,width=5)
        elif name=="slab":
            d.polygon(((155,181),(384,147),(547,192),(296,229)),fill=CLAY,outline=INK)
            d.line((159,191,385,158),fill=AMBER,width=8)
            d.line((292,232,551,190),fill=AMBER,width=8)
            d.line((284,157,460,203),fill=INK,width=30)
            d.line((284,157,460,203),fill=TABLE,width=24)
            d.line((250,148,278,155),fill=INK,width=7);d.line((467,205,494,211),fill=INK,width=7)
        elif name=="tag":
            d.rectangle((136,198,549,228),fill=TABLE,outline=INK,width=3);vessel(d,232,72,176,129)
            d.line((376,176,473,203),fill=INK,width=3)
            d.polygon(((462,182),(560,175),(574,208),(474,220)),fill=PALE,outline=INK)
            for j in range(2): d.line((492,192+j*9,548,187+j*9),fill=BLUE,width=2)
        else:
            d.polygon(((238,105),(276,237),(441,237),(474,105)),fill=SAGE,outline=INK,width=3)
            d.arc((248,90,469,228),-3,180,fill=INK,width=4)
            d.ellipse((238,77,474,130),fill=INK,outline=INK,width=3)
            for j in range(5):
                cx=268+j*40;d.polygon(((cx,104),(cx+8,85+(j%2)*7),(cx+25,92),(cx+30,103),(cx+19,117)),fill=CLAY)
    elif name in ("apron","already","bench","today"):
        table(d)
        apron(d,171,92,.92,SAGE)
        if name in ("already","bench"): apron(d,436,90,.92,BLUE)
        if name=="bench":
            for x in (175,435):
                d.polygon(((x,218),(x+105,209),(x+114,234),(x+10,240)),fill=PALE,outline=INK)
                d.line((x+24,228,x+91,221), fill=TABLE, width=2)
        if name=="today":
            d.rounded_rectangle((385,84,565,197),radius=8,fill=PALE,outline=INK,width=3)
            d.rectangle((385,84,565,107),fill=CLAY)
            d.line((423,154,443,176,511,126),fill=SAGE,width=8)
    elif name in ("before","anyway","paths","arrival"):
        d.rectangle((61,51,226,239),fill="#d9b489",outline=INK,width=3)
        d.rectangle((477,51,656,239),fill="#d9b489",outline=INK,width=3)
        if name=="arrival":
            bag(d,87,151);apron(d,518,100,.81,BLUE);arrow(d,232,157,470,157)
        elif name=="before":
            apron(d,82,113,.75,SAGE)
            d.polygon(((504,212),(548,180),(592,212)),fill=AMBER,outline=INK)
            apron(d,514,128,.72,BLUE)
            arrow(d,238,152,470,152)
        elif name=="anyway":
            apron(d,82,113,.75,SAGE)
            apron(d,512,111,.72,BLUE);bag(d,503,155)
            arrow(d,235,161,470,161)
        else:
            apron(d,82,113,.75,SAGE);bag(d,503,147)
            arrow(d,350,147,238,145);arrow(d,369,147,471,146)
        if name in ("paths","arrival"):
            x=252+28*step
            d.ellipse((x-12,145,x+12,169),fill=AMBER,outline=INK,width=2)
    else: raise ValueError(name)
    return im

for name in ("cover","bench","arrival","paths","already","before","anyway","today","wheel","apron","tool","bucket","tag","slab"):
    scene(name,3).save(OUT/f"{name}.webp",quality=85,method=6)
for name in ("arrival","paths"):
    frames=[scene(name,i).quantize(colors=48) for i in range(8)]
    frames[0].save(OUT/f"{name}.gif",save_all=True,append_images=frames[1:],duration=145,loop=0,optimize=True)
