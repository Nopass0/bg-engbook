#!/usr/bin/env python3
"""Original, deterministic editorial line art for the Tool Library lesson."""
from math import sin, pi
from pathlib import Path
from random import Random
from PIL import Image, ImageDraw, ImageFont
OUT=Path(__file__).resolve().parents[2]/"web/public/art/tool-library"
OUT.mkdir(parents=True, exist_ok=True)
INK="#15283a"; BLUE="#346483"; TEAL="#277e71"; RUST="#a84335"; AMBER="#e9ac52"; LIGHT="#f9f3dd"
W,H=720,320
regular=ImageFont.load_default
def canvas(seed=1,night=False):
    r=Random(seed); im=Image.new("RGB",(W,H)); d=ImageDraw.Draw(im)
    hi=(26,45,61) if night else (253,248,224); lo=(53,78,89) if night else (228,231,204)
    for y in range(H):
        c=tuple(round(p+(q-p)*y/H) for p,q in zip(hi,lo))
        d.line((0,y,W,y),fill=c)
    for _ in range(1350):
        x,y=r.randrange(W),r.randrange(H); c=im.getpixel((x,y))
        d.point((x,y),fill=tuple(max(0,v-r.randrange(3,13)) for v in c))
    return im,d
def text(d,x,y,s,n=18,color=INK):
    d.text((x,y),s,font=regular(size=n),fill=color,stroke_width=0)
def rect(d,b,c,outline=INK,w=2,r=8):
    d.rounded_rectangle(b,r,fill=c,outline=outline,width=w)
def arrow(d,x,y,x2,color=RUST):
    sign=1 if x2>x else -1
    d.line((x,y,x2,y),fill=color,width=4)
    d.polygon([(x2,y),(x2-sign*14,y-9),(x2-sign*14,y+9)],fill=color)
def drill(d,x,y,k=1,fg=AMBER):
    def scale(seq):return [(round(x+u*k),round(y+v*k)) for u,v in seq]
    def bx(a,b,c,e):return (round(x+a*k),round(y+b*k),round(x+c*k),round(y+e*k))
    d.ellipse(bx(-10,68,144,86),fill="#9d9c88")
    d.polygon(scale([(59,38),(87,37),(84,77),(65,78),(57,69)]),fill=TEAL,outline=INK,width=2)
    rect(d,bx(38,13,117,48),fg,w=2,r=max(4,int(11*k)))
    rect(d,bx(96,17,123,42),BLUE,w=2,r=max(4,int(6*k)))
    d.polygon(scale([(18,22),(38,20),(38,42),(18,39)]),fill="#515c5c",outline=INK,width=2)
    d.line(scale([(0,31),(18,31)]),fill=INK,width=max(2,int(4*k)))
    for i in (47,53,59):
        d.line(scale([(i,23),(i,35)]),fill=RUST,width=2)
    # The side crank and toothed wheel identify a manual hand drill.
    d.ellipse(bx(56,16,92,52),fill=BLUE,outline=INK,width=2)
    d.ellipse(bx(65,25,83,43),fill=AMBER,outline=INK,width=2)
    d.line(scale([(74,34),(95,53),(107,50)]),fill=INK,width=max(2,int(3*k)))
    d.ellipse(bx(102,44,113,56),fill=RUST,outline=INK,width=2)
def box(d,x,y,c=BLUE):
    rect(d,(x,y+25,x+152,y+99),c,INK,2,10)
    rect(d,(x+50,y,x+106,y+30),LIGHT,INK,3,11)
    rect(d,(x,y+18,x+152,y+50),c,INK,2,8)
    for u in (x+31,x+109):rect(d,(u,y+45,u+13,y+63),AMBER,w=1,r=3)
def clock(d,x,y,r=42):
    d.ellipse((x-r,y-r,x+r,y+r),fill=LIGHT,outline=INK,width=3)
    for i in range(12):
        from math import cos
        a=i*pi/6; u,v=sin(a),cos(a)
        d.line((x+u*(r-9),y+v*(r-9),x+u*(r-5),y+v*(r-5)),fill=INK,width=2)
    d.line((x,y-r+8,x,y,x,y+round(r*.55)),fill=RUST,width=4)
    d.ellipse((x-3,y-3,x+3,y+3),fill=INK)
def person(d,x,y,fg=TEAL,skin="#dda574",mirror=False):
    d.ellipse((x-35,y-22,x+35,y+48),fill=skin,outline=INK,width=2)
    d.pieslice((x-37,y-25,x+37,y+45),170,352,fill="#392d28")
    d.arc((x-12,y+21,x+11,y+36),15,158,fill=INK,width=2)
    d.ellipse((x+(-11 if mirror else 7),y+9,x+(-7 if mirror else 11),y+13),fill=INK)
    d.polygon([(x-72,y+145),(x-62,y+83),(x-28,y+51),(x+29,y+51),(x+60,y+83),(x+72,y+145)],fill=fg,outline=INK,width=2)
    d.line((x-32,y+67,x,y+88,x+32,y+67),fill=LIGHT,width=3)
def shelf(d,x,y):
    rect(d,(x,y,x+250,y+155),"#42627a",INK,3)
    for v in (y+68,y+123):d.line((x+8,v,x+240,v),fill="#a1ad8e",width=4)
    for i,(xx,c) in enumerate(zip((x+15,x+91,x+161),(AMBER,TEAL,"#b96b50"))):
        rect(d,(xx,y+26,xx+55,y+64),c,INK,2,3)
        d.line((xx+12,y+71,xx+38,y+98),fill=LIGHT,width=6)
        d.line((xx+38,y+98,xx+55,y+87),fill=LIGHT,width=4)
def desk(d,x,y):
    d.polygon([(x,y+20),(x+44,y),(x+360,y),(x+410,y+20),(x+385,y+115),(x+26,y+115)],fill="#97724d",outline=INK,width=2)
    d.line((x,y+20,x+410,y+20),fill=LIGHT,width=4)
    for j in range(4): d.line((x+33,y+38+j*16,x+375,y+39+j*16),fill="#775838",width=1)
def sheet(d,x,y):
    rect(d,(x,y,x+161,y+105),LIGHT,w=2,r=5)
    text(d,x+13,y+8,"SIGN-OUT",14)
    for xx in (x+60,x+108): d.line((xx,y+30,xx,y+94),fill=BLUE,width=1)
    for j in range(4):d.line((x+8,y+32+j*20,x+151,y+32+j*20),fill=BLUE,width=1)
    d.line((x+16,y+43,x+48,y+43),fill=RUST,width=3)
def panel(d,label,subtitle):
    text(d,31,22,label,28)
    text(d,33,60,subtitle,16,BLUE)
    d.line((33,84,687,84),fill="#b3b9a1",width=1)
def cover():
    im,d=canvas(14,True); shelf(d,235,75)
    text(d,32,24,"THE TOOL LIBRARY",31,LIGHT)
    text(d,34,62,"BORROW   /   LEND   /   RETURN",17,"#f0cb7a")
    person(d,137,145,BLUE);person(d,565,144,TEAL,mirror=True)
    desk(d,155,219); drill(d,310,186,.9)
    return im
def counter():
    im,d=canvas(15);panel(d,"At the desk","One tool, one agreed return time.")
    desk(d,160,179);drill(d,218,132,1.05);sheet(d,413,129);clock(d,614,152,36)
    return im
def journey(step,back=False,kind=None):
    im,d=canvas(27 if back else 28); x=round(158+step*274) if not back else round(432-step*274)
    names={None:("RETURN" if back else "ONE LOAN","BY SIX" if back else "ONE HAND-OFF"),
           "take":("I BORROW","I receive the drill."),"give":("AVA LENDS","Ava gives the drill."),
           "recipient":("LEND … TO","The recipient goes after to."),"deadline":("RETURN BY SIX","No later than six; earlier is fine.")}
    lab,sub=names[kind];panel(d,lab,sub)
    desk(d,85,188);person(d,566,140,TEAL,mirror=True)
    if back: clock(d,155,143,32);arrow(d,468,205,188)
    else: arrow(d,245,208,483,TEAL)
    drill(d,x,178,.64)
    text(d,114,270,"TOOL LIBRARY",19,LIGHT);text(d,533,285,"VISITOR",17)
    if kind in ("take","recipient","give"):
        a=(519,114,622,267) if kind!="give" else (87,184,237,286)
        d.rounded_rectangle(a,12,outline=RUST,width=4)
    return im
def vocab(name,idx):
    im,d=canvas(40+idx)
    titles={"library":("TOOL LIBRARY","Borrow here; bring it back."),"drill":("HAND DRILL","Handle, grip and chuck."),
            "bit":("DRILL BIT","This one is for wood."),"box":("TOOLBOX","Keep the small parts together."),
            "sheet":("SIGN-OUT SHEET","Tool | Name | Return time"),"desk":("RETURN DESK","Bring the tool back here.")}
    panel(d,*titles[name])
    if name=="library":
        shelf(d,239,97);desk(d,165,237)
    elif name=="drill":
        drill(d,212,110,2.0)
    elif name=="bit":
        rect(d,(207,138,555,213),"#bd9361",w=2,r=5)
        d.polygon([(102,176),(125,160),(446,160),(480,176),(446,192),(125,192)],fill=BLUE,outline=INK,width=2)
        for i in range(8):d.line((140+i*36,164,160+i*36,189),fill=LIGHT,width=4)
    elif name=="box":box(d,280,126,TEAL)
    elif name=="sheet":sheet(d,276,132)
    else:
        desk(d,165,157);drill(d,250,132,.91);clock(d,542,139,44)
    return im
def save(name,im):
    im.save(OUT/(name+".webp"),"WEBP",quality=79,method=6)
save("cover",cover());save("counter",counter())
for name,i in zip(("library","drill","bit","box","sheet","desk"),range(6)):save(name,vocab(name,i))
for i,k in enumerate(("take","give","recipient","deadline")):save(k,journey((1,.25,.9,1)[i],i==3,k))
for n,b in (("handoff",False),("return",True)):
    save(n,journey(.74,b))
    source=[journey((1-sin(pi/2+i/9*pi))/2,b).resize((400,178),Image.Resampling.LANCZOS) for i in range(10)]
    palette = source[0].quantize(colors=64)
    frames=[im.quantize(palette=palette, dither=Image.Dither.NONE) for im in source]
    frames[0].save(OUT/(n+".gif"),save_all=True,append_images=frames[1:],duration=[460]+[95]*8+[650],loop=0,optimize=True)
