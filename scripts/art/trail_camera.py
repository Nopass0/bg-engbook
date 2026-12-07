"""Original field-guide illustrations and motion loops for Trail Camera, Pillow 13."""
from math import cos, pi, sin
from pathlib import Path
from random import Random
from PIL import Image, ImageDraw, ImageFont

OUT=Path(__file__).resolve().parents[2]/"web/public/art/trail-camera"
OUT.mkdir(parents=True,exist_ok=True)
W,H=720,384
INK="#253941"; PAPER="#fbebe0"; SAGE="#a8bca2"; MOSS="#3b6862"; AMBER="#f2ad63"; RED="#ad583e"
FONT="/usr/share/fonts/truetype/dejavu/DejaVuSans"
ART={
 "cover":("Why did the camera stop?","FIELD STUDY  /  RIVER PATH"),
 "station":("The last file: 02:14","EVIDENCE TABLE  /  START HERE"),
 "must":("The battery must have run out","DEDUCTION 01  /  STRONG EVIDENCE"),
 "might":("A branch might have covered it","DEDUCTION 02  /  STILL POSSIBLE"),
 "cant":("It can’t have filmed at midnight","DEDUCTION 03  /  TIMELINE RULES IT OUT"),
 "check":("You mean it might have stopped?","DEDUCTION 04  /  KEEP THE UNCERTAINTY"),
 "camera":("A trail camera","FIELD KIT 01  /  SENSOR AND LENS"),
 "card":("A memory card","FIELD KIT 02  /  DIGITAL STORAGE"),
 "clock":("A timestamp","FIELD KIT 03  /  TIME ON THE FILE"),
 "battery":("A battery compartment","FIELD KIT 04  /  UNDER THE LID"),
 "cap":("A lens cap","FIELD KIT 05  /  COVER THE LENS"),
 "overwrite":("To overwrite","FIELD KIT 06  /  REPLACE OLD DATA"),
 "drain-motion":("Follow the battery log","SEQUENCE 01  /  TIME AND POWER"),
 "timeline-motion":("Where was it at midnight?","SEQUENCE 02  /  BEFORE INSTALLATION"),
}

def label(d,x,y,s,n=18,fill=INK,anchor="lt"):
    d.text((x,y),s,font=ImageFont.truetype(FONT+"-Bold.ttf",n),fill=fill,anchor=anchor)

def tag(d,x,y,text,color=INK):
    f=ImageFont.truetype(FONT+"-Bold.ttf",15)
    d.rounded_rectangle((x,y,x+f.getlength(text)+22,y+27),8,fill=color)
    label(d,x+11,y+6,text,15,PAPER)

def pine(d,x,y,h,body):
    d.line((x,y,x,y-h),fill=body,width=max(2,h//21))
    for i in range(4):
        m=y-h+int((.25+.18*i)*h); w=h*(.16+.05*i)
        d.polygon((x,m-int(.23*h),x-w,m+int(.1*h),x+w,m+int(.1*h)),fill=body)

def camera(d,x,y,s=1,strap=False):
    def B(a,b,c,e):return (x+a*s,y+b*s,x+c*s,y+e*s)
    if strap:
        d.line((x-129*s,y+49*s,x+132*s,y+53*s),fill=INK,width=round(14*s))
    d.rounded_rectangle(B(-59,-38,68,115),11,fill=INK)
    d.rounded_rectangle(B(-64,-46,61,108),11,fill=MOSS,outline=INK,width=3)
    d.rounded_rectangle(B(-53,-34,50,1),7,fill="#243d3e",outline=PAPER,width=1)
    for a in (-34,-17,0,17,34):
        d.ellipse(B(a-3,-23,a+3,-17),fill=AMBER)
    d.ellipse(B(-37,12,35,84),fill="#364b4d",outline=INK,width=3)
    d.ellipse(B(-29,20,27,76),fill=INK,outline=SAGE,width=3)
    d.ellipse(B(-20,29,19,67),fill="#174a59",outline="#5e9d99",width=2)
    d.ellipse(B(-13,34,-5,42),fill="#d9eadb")
    d.line((x-43*s,y+92*s,x+41*s,y+92*s),fill=AMBER,width=2)

def memory(d,x,y,s=1.,color=RED):
    coords=[(-43,-59),(30,-59),(43,-46),(43,60),(-43,60)]
    d.polygon([(x+a*s,y+b*s) for a,b in coords],fill=color,outline=INK,width=3)
    for j in range(6):
        u=x+(-34+11*j)*s;d.rectangle((u,y-50*s,u+7*s,y-27*s),fill=AMBER)
    d.rounded_rectangle((x-34*s,y-13*s,x+34*s,y+46*s),7,fill=PAPER,outline=INK,width=2)
    label(d,x,y+15*s,"SD",max(11,int(23*s)),INK,"mm")

def arrow(d,x,y,x2,col=INK):
    d.line((x,y,x2,y),fill=col,width=3)
    d.polygon(((x2,y),(x2-12,y-7),(x2-12,y+7)),fill=col)

def grid(d):
    for x in range(128,622,47):d.line((x,120,x,291),fill="#e0d1bf")
    for y in range(120,292,32):d.line((128,y,621,y),fill="#e0d1bf")

def timeline(d,u):
    d.line((115,238,609,238),fill=INK,width=4)
    for tick in (164,494):
        d.line((tick,222,tick,269),fill=INK,width=3)
    tag(d,119,275,"00:00  ·  CASE")
    tag(d,423,275,"01:00  ·  TREE",MOSS)
    x=164+(494-164)*u
    d.ellipse((x-11,227,x+11,249),fill=AMBER,outline=INK,width=2)
    d.line((x,180,x,224),fill=RED,width=3)
    if u<.95:
        d.rounded_rectangle((117,151,215,208),10,fill=RED,outline=INK,width=2)
        d.arc((144,138,190,174),185,356,fill=INK,width=4)
        d.line((123,166,205,166),fill=AMBER,width=2)
    else:
        d.rectangle((483,118,504,218),fill="#a97a51")
        camera(d,493,159,.40,True)

def render(key,u=.5):
    im=Image.new("RGB",(W,H),PAPER);d=ImageDraw.Draw(im)
    rnd=Random(key)
    for _ in range(0 if key.endswith("motion") else 6200):
        x=rnd.randrange(W);y=rnd.randrange(H);r=rnd.randrange(10)
        d.point((x,y),fill=(244+r,221+r,200+r))
    d.rounded_rectangle((19,18,701,365),19,outline=INK,width=2)
    d.line((40,100,680,100),fill=INK,width=1);d.line((40,328,680,328),fill=INK,width=1)
    label(d,43,33,ART[key][1],12,MOSS);label(d,41,52,ART[key][0],28)
    label(d,43,342,"NORTH BEND  /  FICTIONAL FIELD REPORT",11,MOSS)
    label(d,677,342,"ENGBOOK · TRAIL CAMERA",11,MOSS,"rt")
    if key=="cover":
        d.rounded_rectangle((42,109,678,316),14,fill="#526f71",outline=INK,width=2)
        for y in range(115,231):
            d.line((49,y,670,y),fill=(72+y//4,81+y//5,100+y//6))
        d.ellipse((497,131,536,170),fill="#ffdda5")
        d.polygon(((49,222),(155,180),(237,216),(326,164),(456,220),(573,182),(669,225),(669,308),(49,308)),fill="#72978c")
        d.polygon(((49,240),(271,196),(410,252),(669,210),(669,308),(49,308)),fill="#3c706a")
        d.polygon(((412,205),(461,214),(381,244),(539,265),(440,309),(263,309),(400,273),(313,245)),fill="#b2c9a8")
        for y in (261,273,283,296):d.line((351+(y%5)*15,y,442+(y%3)*13,y),fill="#d9d8a4",width=2)
        for x,y,h in ((73,268,134),(126,253,97),(218,237,81),(291,241,66),(616,271,102),(653,272,134)):
            pine(d,x,y,h,INK if h>105 else "#325754")
        d.polygon(((123,110),(149,110),(182,314),(129,314)),fill="#6c5c4c",outline=INK,width=2)
        for x in range(127,153,5):d.line((x,112,x+16,308),fill="#91765b")
        camera(d,157,220,.67,True)
    elif key=="station":
        d.polygon(((82,195),(584,134),(641,260),(144,299)),fill="#bf9270",outline=INK,width=3)
        camera(d,227,197,.80)
        d.polygon(((331,162),(511,141),(554,267),(367,282)),fill="#fff5dd",outline=INK,width=2)
        for i in range(5):d.line((368+i*4,201+i*12,530+i*3,181+i*13),fill="#cbbba1",width=1)
        tag(d,378,177,"02:14  ·  LAST FILE");tag(d,388,222,"0%  ·  SHUTDOWN",RED)
        memory(d,566,226,.46)
    elif key in ("must","drain-motion"):
        grid(d)
        full=[(129,144),(244,157),(364,177),(481,217),(529,267)]
        if key=="must":u=1.
        cursor=129+(529-129)*u
        length=max(1,round(u*4))
        pts=full[:length+1]
        d.line(pts,fill=MOSS,width=5)
        for x,y in pts:d.ellipse((x-5,y-5,x+5,y+5),fill=AMBER,outline=INK,width=1)
        d.line((cursor,134,cursor,285),fill=RED,width=2)
        tag(d,130,302,"BATTERY LOG");tag(d,487,282,"02:14  ·  0%",RED)
    elif key in ("cant","timeline-motion"):
        timeline(d,.04 if key=="cant" else u)
    elif key=="might":
        camera(d,195,179,.70);camera(d,529,179,.70)
        d.line((145,211,282,171),fill="#7d5339",width=9)
        for x,y in ((159,207),(187,199),(220,189),(249,180)):
            d.ellipse((x-18,y-23,x+12,y-2),fill=SAGE,outline=INK,width=1)
        d.ellipse((493,194,559,255),fill=RED,outline=INK,width=3)
        label(d,361,194,"?",47,RED,"mm");tag(d,109,289,"BRANCH?");tag(d,490,289,"CAP?",RED)
    elif key=="check":
        d.rounded_rectangle((76,146,669,203),16,fill=SAGE,outline=INK,width=2)
        d.rounded_rectangle((160,225,650,284),16,fill="#f3cba4",outline=INK,width=2)
        label(d,101,167,"It might have stopped before dawn.",18)
        label(d,189,246,"You mean it might have stopped?",18)
        d.line((133,192,183,192),fill=RED,width=2);d.line((290,274,341,274),fill=RED,width=2)
    elif key=="camera":
        pine(d,280,288,177,"#849c84");d.rectangle((366,123,394,306),fill="#ae8465")
        camera(d,380,190,1.,True);arrow(d,176,167,299);tag(d,89,153,"SENSOR")
    elif key=="card":
        memory(d,316,208,1.19);camera(d,535,181,.70)
        arrow(d,380,213,472);tag(d,129,227,"INSERT")
    elif key=="clock":
        d.rounded_rectangle((161,130,594,268),14,fill=MOSS,outline=INK,width=3)
        d.polygon(((167,246),(287,169),(421,221),(589,177),(589,263),(167,263)),fill=SAGE)
        pine(d,281,241,85,INK);tag(d,465,220,"02:14:08")
        arrow(d,413,293,511,RED);label(d,213,281,"TIME STORED WITH FRAME",14,RED)
    elif key=="battery":
        camera(d,188,184,.78)
        d.rounded_rectangle((372,140,623,281),14,fill=MOSS,outline=INK,width=3)
        for x in range(402,597,49):
            d.rounded_rectangle((x,165,x+32,255),8,fill=AMBER,outline=INK,width=2)
            d.rectangle((x+11,159,x+22,164),fill=INK);d.rectangle((x+2,181,x+30,190),fill=PAPER)
        arrow(d,279,216,359);tag(d,420,290,"4 BATTERIES")
    elif key=="cap":
        camera(d,479,183,.92);d.ellipse((172,169,285,282),fill=RED,outline=INK,width=3)
        d.ellipse((181,177,277,274),outline=AMBER,width=3);arrow(d,311,230,403)
        tag(d,178,290,"LENS CAP")
    else:
        for x,txt,c in ((106,"OLD FILE",RED),(430,"NEW FILE",MOSS)):
            d.rounded_rectangle((x,149,x+188,270),13,fill=c,outline=INK,width=2)
            label(d,x+94,205,txt,20,PAPER,"mm")
        arrow(d,311,211,412);tag(d,270,282,"SAME SLOT")
    return im

for key in ART:
    render(key,.72).save(OUT/f"{key}.webp",quality=87,method=6)
    if key.endswith("motion"):
        steps=[.04+.92*i/12 for i in range(13)]+[1.]
        raw=[render(key,p).resize((540,288),Image.Resampling.LANCZOS) for p in steps]
        sample=Image.new("RGB",(1080,288));sample.paste(raw[0],(0,0));sample.paste(raw[-1],(540,0))
        palette=sample.quantize(colors=66)
        frames=[im.quantize(palette=palette,dither=Image.Dither.NONE) for im in raw]
        frames[0].save(OUT/f"{key}.gif",save_all=True,append_images=frames[1:],duration=[110]*13+[530],loop=0,optimize=True,disposal=1)
