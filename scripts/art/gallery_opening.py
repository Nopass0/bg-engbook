"""Render original gallery lesson diagrams and risograph-style scenes with Pillow."""
from pathlib import Path
import math
import random

from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parents[2] / "web/public/art/gallery-opening"
OUT.mkdir(parents=True, exist_ok=True)
W, H = 720, 346
paper, ink, cin, teal, gold = "#eee4ce", "#262d2a", "#a44b36", "#225a55", "#f6b655"
base = "/usr/share/fonts/truetype/dejavu/DejaVuSans"
def font(size, bold=False):
    return ImageFont.truetype(base + ("-Bold.ttf" if bold else ".ttf"), size)

def caption(d, x, y, label, color=ink, size=18):
    d.text((x, y), label, font=font(size, True), fill=color)

def surface(noise=True):
    im = Image.new("RGB", (W, H), paper)
    d = ImageDraw.Draw(im)
    r = random.Random(147)
    if noise:
        for _ in range(1050):
            x, y = r.randrange(W), r.randrange(H)
            d.point((x,y), fill=r.choice(("#d9ceb9","#f6ecda","#cdbfa6")))
    return im, d

def arrow(d, a, b, color=ink):
    d.line((a,b), fill=color, width=5)
    x,y=b; q=math.atan2(y-a[1],x-a[0])
    d.polygon([(x,y),(x-13*math.cos(q-.52),y-13*math.sin(q-.52)),
                    (x-13*math.cos(q+.52),y-13*math.sin(q+.52))],fill=color)

def sheet(d,x,y,s=1, mark=True):
    box=lambda a,b,c,e:(x+a*s,y+b*s,x+c*s,y+e*s)
    d.rounded_rectangle(box(5,6,144,116),9*s,fill="#887a62")
    d.rounded_rectangle(box(0,0,139,110),9*s,fill="#fff3d8",outline=ink,width=max(2,int(3*s)))
    for q in (25,48,72):
        d.rectangle(box(13,q,28,q+12),outline=teal,width=max(1,int(2*s)))
        d.line((box(39,q+4,120,q+4)[0:2],box(39,q+4,120,q+4)[2:4]),fill="#827660",width=max(1,int(2*s)))
    if mark:
        pts=[(x+a*s,y+b*s) for a,b in ((15,54),(20,60),(30,46))]
        d.line(pts,fill=cin,width=max(2,int(4*s)),joint="curve")

def printmaker(d, x,y,s, dark=False):
    b=lambda a,c,e,f:(x+a*s,y+c*s,x+e*s,y+f*s)
    d.rounded_rectangle(b(0,0,165,160),6*s,fill=ink,outline="#87664a",width=max(2,int(8*s)))
    d.rectangle(b(17,15,148,145),fill="#f4dfb7")
    d.rectangle(b(35,31,129,126),fill=teal if dark else cin)
    d.ellipse(b(58,44,100,86),fill=gold)
    pts=lambda pairs:[(x+a*s,y+c*s) for a,c in pairs]
    d.polygon(pts([(35,120),(52,77),(72,95),(96,70),(129,119),(129,126),(35,126)]),fill="#171f27")
    d.line(pts([(37,118),(57,96),(83,119),(113,96),(127,109)]),fill=paper,width=max(1,int(3*s)))

def crate(d,x,y,s=1):
    b=lambda a,c,e,f:(x+a*s,y+c*s,x+e*s,y+f*s)
    d.polygon([(x,y+28*s),(x+24*s,y),(x+174*s,y),(x+199*s,y+28*s)],fill="#ba8557",outline=ink)
    d.rectangle(b(0,28,199,121),fill="#774c36",outline=ink,width=3)
    for off in (24,165):
        d.rectangle(b(off,24,off+12,121),fill="#dbac73",outline=ink,width=2)
    d.line((x+4*s,y+52*s,x+195*s,y+52*s),fill="#edbd83",width=max(1,int(3*s)))
    d.rounded_rectangle(b(83,43,121,73),8*s,fill=cin,outline=ink,width=2)
    d.line((x+102*s,y+39*s,x+102*s,y+77*s),fill=paper,width=max(1,int(2*s)))

def human(d,x,y,color,scale=1):
    p=lambda a,b,c,e:(x+a*scale,y+b*scale,x+c*scale,y+e*scale)
    d.ellipse(p(18,2,60,46),fill="#ac7957",outline=ink,width=3)
    d.arc(p(17,-4,64,47),180,350,fill=ink,width=7)
    d.rounded_rectangle(p(0,44,79,116),16*scale,fill=color,outline=ink,width=3)
    d.line((x+37*scale,y+57*scale,x+38*scale,y+94*scale),fill=paper,width=4)

def scene(cover):
    im,d=surface()
    d.rectangle((0,215,W,H),fill="#373f34")
    for x in range(0,W,92):
        d.line((360,215,x,346),fill="#575d48",width=2)
    d.polygon([(364,0),(423,0),(535,224),(270,224)],fill="#ffe0a6")
    if cover:
        printmaker(d,159,61,0.79); printmaker(d,410,50,.96,True)
        d.rectangle((205,206,245,214),fill=paper);d.rectangle((467,211,514,219),fill=paper)
        crate(d,490,222,.91); human(d,54,205,teal,1.1)
        for x,y in [(343,26),(396,26)]:
            d.ellipse((x,y,x+15,y+15),fill=gold,outline=ink,width=3)
        caption(d,30,22,"GALLERY 06",ink,20)
    else:
        d.polygon([(35,196),(153,92),(697,114),(673,290),(36,308)],fill="#b37c58",outline=ink)
        sheet(d,111,146); sheet(d,287,152,1.03,False)
        printmaker(d,492,113,.85,True)
        d.ellipse((614,222,636,244),outline=gold,width=5)
        arrow(d,(660,264),(634,240),gold)
        caption(d,37,31,"CHECKLIST  /  CONDITION",ink,20)
    return im

def diagram(kind,t=1):
    im,d=surface()
    d.rounded_rectangle((36,35,684,311),18,fill="#dfd5b7",outline="#9c8c66",width=2)
    if kind in ("sequence","overlap"):
        caption(d,67,57,"FINISHED FIRST" if kind=="sequence" else "AT THE SAME TIME",ink,19)
        y=227
        arrow(d,(91,y),(632,y))
        marks = [(148, "CHECK"), (536, "SIGN")] if kind == "sequence" else [(148, "START"), (536, "END")]
        for x,label in marks:
            d.line((x,y-10,x,y+10),fill=ink,width=3)
            caption(d,x-26,y+19,label,ink,14)
        if kind=="sequence":
            sheet(d,111,103,.7)
            d.rounded_rectangle((491,126,596,185),10,fill=teal)
            caption(d,514,146,"SIGN",paper,21)
            m=148+int(388*min(1,t))
            d.ellipse((m-10,y-10,m+10,y+10),fill=cin,outline=ink,width=2)
        else:
            d.rounded_rectangle((140,130,490,160),13,fill=teal)
            d.rounded_rectangle((285,171,584,203),13,fill=cin)
            caption(d,164,133,"HOLD THE CAPTION",paper,14)
            caption(d,316,176,"CHECK THE HEIGHT",paper,14)
    else:
        caption(d,67,57,"ONE PERSON" if kind=="actor" else "TWO PEOPLE",ink,19)
        human(d,148,117,teal,1.2)
        if kind=="actor":
            crate(d,455,139,.68); arrow(d,(263,141),(440,145)); arrow(d,(263,204),(440,200))
            caption(d,155,269,"MAYA",teal,18)
        else:
            human(d,469,117,cin,1.2)
            arrow(d,(263,180),(461,180))
            x=263+int(189*min(1,t))
            d.ellipse((x-12,168,x+12,192),fill=gold,outline=ink,width=3)
            caption(d,150,269,"MAYA · CHECK",teal,17)
            caption(d,469,269,"I · OPEN",cin,17)
    return im

def card(kind):
    im,d=surface()
    d.rounded_rectangle((39,27,682,321),18,fill="#dad0b6",outline="#8c7f65",width=2)
    if kind=="caption":
        printmaker(d,259,68,1.08,True)
        d.rounded_rectangle((271,250,433,275),4,fill="#fff3d8",outline=ink,width=2)
        d.line((289,259,410,259),fill=cin,width=3)
        arrow(d,(511,282),(433,266),cin)
    elif kind=="seal":
        crate(d,215,75,1.46)
        d.ellipse((318,127,408,200),outline=gold,width=6)
        arrow(d,(503,262),(408,200),cin)
    elif kind=="sheet":
        sheet(d,263,66,1.5)
        d.polygon([(441,245),(492,235),(486,278),(442,275)],fill=cin,outline=ink)
        arrow(d,(512,217),(475,245),cin)
    elif kind=="mount":
        d.polygon([(147,114),(519,94),(607,172),(239,244)],fill="#8e573d",outline=ink)
        d.polygon([(163,141),(525,121),(572,172),(233,223)],fill="#f8ddb0",outline=ink)
        d.polygon([(268,153),(469,144),(503,169),(309,201)],fill=teal,outline=ink)
        caption(d,178,250,"SPARE",ink,19)
    elif kind=="hold":
        d.rectangle((379,68,529,285),fill=teal,outline=ink,width=4)
        d.ellipse((505,170,518,183),fill=gold)
        printmaker(d,194,112,.76)
        d.line((183,249,338,249),fill=cin,width=9)
        caption(d,213,271,"WAIT",cin,17)
    elif kind=="sign":
        sheet(d,249,80,1.44)
        d.arc((319,193,430,253),12,280,fill=cin,width=5)
        d.line((478,123,411,221),fill=teal,width=13)
        d.polygon([(410,224),(421,217),(410,209)],fill=ink)
        caption(d,452,249,"APPROVED",teal,17)
    return im

def webp(im,key):
    im.save(OUT / (key+".webp"),quality=83,method=6)

for key in ("cover","station"):
    webp(scene(key=="cover"),key)
for key in ("sequence","overlap","actor","handoff"):
    webp(diagram(key),key)
for key in ("caption","seal","sheet","mount","hold","sign"):
    webp(card(key),key)

for key in ("sequence","handoff"):
    webp(diagram(key),key+"-motion")
    flags=[]
    for i in range(12):
        v=0.5-0.5*math.cos(math.pi*i/11)
        flags.append(diagram(key,v).resize((480,231),Image.Resampling.LANCZOS)
                     .quantize(colors=48,method=Image.Quantize.MEDIANCUT))
    flags[0].save(OUT/(key+"-motion.gif"),save_all=True,append_images=flags[1:],
                  duration=[230]+[90]*10+[320],loop=0,optimize=True,disposal=2)
