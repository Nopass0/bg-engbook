"""Original editorial artwork for Shift Handover; Pillow + DejaVu Sans."""
from pathlib import Path
from math import atan2, sin, cos, pi
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parents[2] / "web/public/art/shift-handover"
OUT.mkdir(parents=True, exist_ok=True)
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans"
INK, MUTED, BASE, MINT, AMBER, CARD = "#f2f9f5", "#afcfca", "#142c31", "#89e6bb", "#ffc27c", "#25464b"

def label(d, xy, s, size=20, fill=INK, bold=False):
    d.text(xy, s, font=ImageFont.truetype(FONT+("-Bold.ttf" if bold else ".ttf"), size), fill=fill)

def box(d, dims, fill=CARD, line=None, radius=14):
    d.rounded_rectangle(dims, radius, fill, line, width=2)

def arrow(d, a, b, c=MINT):
    d.line((a,b),fill=c,width=5)
    ang=atan2(b[1]-a[1],b[0]-a[0])
    d.polygon([b,(b[0]-14*cos(ang-.5),b[1]-14*sin(ang-.5)),(b[0]-14*cos(ang+.5),b[1]-14*sin(ang+.5))],fill=c)

def tick(d, x, y, c=MINT):
    d.line([(x-8,y),(x-2,y+7),(x+10,y-8)],fill=c,width=4,joint="curve")

def person(d, x, y, tone, shirt, facing=1):
    d.ellipse((x-22,y-33,x+22,y+12),tone)
    d.pieslice((x-24,y-37,x+23,y+16),180,340,fill="#213033")
    d.ellipse((x+4*facing-2,y-14,x+4*facing+2,y-10),BASE)
    box(d,(x-46,y+11,x+46,y+88),shirt,radius=27)
    d.line((x+facing*18,y+50,x+facing*56,y+72),fill=tone,width=12)

def clock(d, x, y, radius, minutes=0):
    d.ellipse((x-radius,y-radius,x+radius,y+radius), fill="#25464b",outline=MUTED,width=2)
    for k in range(12):
        a=k*pi/6; px=x+sin(a)*(radius-7);py=y-cos(a)*(radius-7)
        d.ellipse((px-1,py-1,px+1,py+1), fill=MUTED)
    d.line((x,y,x,y+radius*0.53),fill=INK,width=4)
    a=minutes*pi/30
    d.line((x,y,x+sin(a)*radius*.72,y-cos(a)*radius*.72),fill=AMBER,width=3)

def origin(title, subt):
    im=Image.new('RGB',(720,320),BASE); d=ImageDraw.Draw(im)
    for i in range(73,292,15):
        for j in range(19,715,17):
            if (i+j)%3==0: d.ellipse((j,i,j+1,i+1),fill="#375359")
    box(d,(16,12,704,292),line="#3e6064",fill="#17343a")
    d.rectangle((18,75,702,76),fill="#3e6064")
    label(d,(31,20),title,30,bold=True)
    label(d,(32,54),subt,12,MUTED)
    return im,d

def ticket(d,x,y,title,status,c=MINT):
    box(d,(x,y,x+192,y+75),"#325258")
    label(d,(x+14,y+10),title,17,bold=True)
    label(d,(x+14,y+42),status,15,c)

def scene(key,t=1.0):
    titles={"cover":("SHIFT HANDOVER","18:00    •    store desk    •    #18"),"handover":("SHIFT HANDOVER","two people, one shared log"),"stock":("STOCK COUNT","four units: checked and recorded"),"log":("LOG AN ISSUE","recording is not a repair"),"ticket":("OPEN TICKET","awaiting support"),"takeover":("TAKE OVER","the next person accepts"),"followup":("FOLLOW UP ON #18","ask support for the status"),"already":("ALREADY DONE","completed before the handover"),"yet-still":("YET / STILL","the expected reply hasn’t arrived"),"owner":("WHO DOES WHAT?","ticket, owner, deadline"),"status":("DONE ≠ FIXED","two tasks, two statuses"),"transfer":("CONFIRM THE HANDOVER","a request is not an acceptance")}
    im,d=origin(*titles[key])
    if key in ("cover","handover"):
        box(d,(76,184,643,245),"#376061")
        person(d,192,148,"#d9a982","#50758c",1)
        person(d,527,148,"#aa765d","#567e69",-1)
        clock(d,360,113,27)
        ticket(d,263,160,"SHIFT LOG","#18 OPEN",AMBER)
        if key=="cover": label(d,(266,252),"NEXT SHIFT  →  FOLLOW UP",16,AMBER,bold=True)
    elif key=="stock":
        for i,(x,y) in enumerate([(133,121),(225,125),(320,119),(413,130)]):
            box(d,(x,y,x+54,215),"#426d71",MUTED,6)
            box(d,(x+10,y+11,x+44,y+26),INK,radius=3)
            tick(d,x+26,231)
        label(d,(538,135),"4 / 4",32,MINT,bold=True)
        d.line((103,215,512,215), fill=AMBER,width=5)
    elif key=="log":
        box(d,(73,115,265,231),"#354d59")
        box(d,(109,143,229,190),"#4f3039")
        label(d,(134,154),"ERROR",19,AMBER,bold=True)
        arrow(d,(278,174),(398,174))
        ticket(d,419,136,"TICKET #18","LOGGED")
    elif key=="ticket":
        ticket(d,98,146,"TICKET #18","OPEN",AMBER)
        arrow(d,(316,183),(419,183),AMBER)
        box(d,(441,129,595,228))
        label(d,(459,153),"SUPPORT",21,bold=True); label(d,(461,188),"No reply",17,MUTED)
    elif key=="owner":
        for index, (head, value) in enumerate((("TICKET", "#18"), ("OWNER", "ALEX"), ("DEADLINE", "BY 7"))):
            x=75+196*index
            box(d,(x,113,x+165,224), "#3d6266")
            label(d,(x+20,131),head,15,MUTED)
            label(d,(x+20,166),value,26,MINT if index==1 else AMBER,bold=True)
            if index<2: arrow(d,(x+167,171),(x+192,171))
        label(d,(141,246),"OWNERSHIP IS CONFIRMED, NOT ASSUMED",17,INK,bold=True)
    elif key in ("takeover","transfer"):
        person(d,126,148,"#daa785","#53748b",1)
        person(d,581,148,"#ae765d","#537e6b",-1)
        p=round(216+t*110)
        ticket(d,p,122,"TICKET #18","ALEX  •  BY 7" if t>.75 else "AWAITING YES",MINT if t>.75 else AMBER)
        arrow(d,(230,233),(497,233))
        if t>.75: tick(d,571,252)
    elif key=="followup":
        clock(d,184,167,64,44)
        ticket(d,302,106,"SUPPORT LINE","#18 · CALL AGAIN",AMBER)
        arrow(d,(392,192),(392,233)); label(d,(426,216),"New status?",21)
    elif key in ("already","yet-still"):
        d.line((81,204,631,204),fill=MUTED,width=4)
        for x,s in ((128,"5:00"),(365,"6:00 · NOW"),(594,"7:00")):
            d.ellipse((x-5,199,x+5,209),fill=MUTED);label(d,(x-26,224),s,16)
        if key=="already":
            box(d,(93,119,274,171)); label(d,(111,133),"COUNT DONE",20,MINT,bold=True);tick(d,278,201)
        else:
            label(d,(87,130),"Promised",20,AMBER)
            arrow(d,(150,176),(370,176),AMBER)
            label(d,(410,133),"No reply at 6",20,bold=True)
    elif key=="status":
        ticket(d,86,123,"STOCK COUNT","DONE" if t>.35 else "COUNTING",MINT if t>.35 else AMBER)
        ticket(d,432,123,"CARD READER","OPEN  ·  #18",AMBER)
        if t>.35: tick(d,180,233)
        clock(d,359,150,32,round(t*20))
    return im

for key in ("cover","handover","stock","log","ticket","takeover","followup","already","yet-still","owner","status","transfer"):
    scene(key).save(OUT/(key+".webp"),quality=85,method=6)
for key in ("status","transfer"):
    frames=[scene(key,i/13).convert("P",palette=Image.Palette.ADAPTIVE,colors=64) for i in range(14)]
    frames[0].save(OUT/(key+".gif"),save_all=True,append_images=frames[1:],duration=[140]*13+[850],loop=0,optimize=True)
