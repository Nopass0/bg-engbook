"""Original ice-rink lesson art, 2026. Run from repository root with Pillow."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from math import cos, pi

out = Path("web/public/art/ice-rink")
out.mkdir(parents=True, exist_ok=True)
W, H = 760, 390
navy, cyan, blue, pale, slate, gold, rose = "#12253b", "#63dbc7", "#2277b4", "#d9eef1", "#263d57", "#ffbc69", "#d07082"
line = "#366480"
fpath = Path("/usr/share/fonts/truetype/dejavu")
font = lambda n,b=False: ImageFont.truetype(str(fpath / ("DejaVuSans-Bold.ttf" if b else "DejaVuSans.ttf")), n)
def text(d, point, value, n=18, color=pale, bold=False, anchor=None):
    d.text(point, value, font=font(n,bold), fill=color, anchor=anchor)
def rr(d, coords, r, fill, outline=None, width=1):
    d.rounded_rectangle(coords, r, fill, outline, width)
def backdrop(label, tone=0):
    im=Image.new("RGB",(W,H)); d=ImageDraw.Draw(im)
    for y in range(H):
        t=y/(H-1)
        d.line((0,y,W,y), fill=tuple(int(a+(b-a)*t) for a,b in zip((15+tone,36,57),(29,74+tone,97))))
    d.polygon([(0,335),(760,270),(760,390),(0,390)],fill="#274c64")
    for i in range(12): d.line((i*73,390,i*59+200,298),fill="#325a70",width=1)
    text(d,(34,36),"ICE PAVILION   /   ENGLISH IN CONTEXT",12,cyan,True)
    text(d,(34,63),label,27,pale,True)
    return im,d
def skate(im,x,y,s=1,color=blue,guard=False,detail=True):
    d=ImageDraw.Draw(im)
    P=lambda a,b:(round(x+a*s),round(y+b*s))
    d.ellipse((*P(2,128),*P(224,155)),fill="#19354c")
    d.polygon([P(a,b) for a,b in [(24,27),(112,16),(120,42),(118,62),(141,87),(199,96),(213,109),(207,128),(23,128),(13,112),(18,67)]],fill=color,outline="#9ac8d8",width=max(1,round(2*s)))
    d.polygon([P(a,b) for a,b in [(30,92),(72,79),(125,72),(152,94),(195,101),(210,108),(202,119),(28,119)]],fill="#19516c" if color==blue else "#192b41")
    d.line([P(23,111),P(70,108),P(137,108),P(205,114)],fill="#87c4d6",width=max(1,round(2*s)))
    d.polygon([P(a,b) for a,b in [(77,28),(109,23),(109,50),(133,80),(111,85),(85,62)]],fill="#b7d7df")
    if detail:
        for i in range(5):
            yy=33+i*10; lo,hi=78+i*6,102+i*6
            d.ellipse((*P(lo-3,yy-3),*P(lo+3,yy+3)),fill=navy,outline=gold,width=max(1,round(s)))
            d.ellipse((*P(hi-3,yy-3),*P(hi+3,yy+3)),fill=navy,outline=gold,width=max(1,round(s)))
            d.line((P(lo,yy),P(hi+4,yy+7)), fill=pale,width=max(1,round(2*s)))
    d.line([P(47,124),P(45,142),P(151,142),P(169,126)],fill="#a3b7c7",width=max(1,round(5*s)))
    d.line([P(33,145),P(162,145),P(182,139)],fill=cyan if guard else "#e0e9ef",width=max(1,round((10 if guard else 4)*s)))
def rink(d,y=242):
    rr(d,(35,y-110,725,y+30),14,"#102e46","#6c9baa",2)
    d.polygon([(38,y-8),(722,y-8),(722,y+28),(38,y+28)],fill="#b4dce5")
    d.line((40,y+15,720,y+15),fill=rose,width=5)
    for x in range(90,725,77): d.line((x,y-110,x,y-8),fill="#587d93",width=2)
    for x in range(88,726,95): rr(d,(x,y-93,x+28,y-88),3,"#94e4df")
def bench(d,y):
    rr(d,(60,y,703,y+24),9,"#b47a51","#e4ae72",2)
    for x in (109,653):
        d.line((x,y+24,x-13,y+64),fill="#18374e",width=11)
    for x in range(80,650,27): d.line((x,y+17,x+16,y+17),fill="#d28d5c",width=1)
def pill(d,x,y,label,color=cyan):
    rr(d,(x,y,x+146,y+28),10,"#152940",color,1)
    text(d,(x+73,y+14),label,13,color,True,"mm")
def arrow(d,start,end,fill=gold):
    x,y=end; a,b=start
    d.line((a,b,x,y),fill=fill,width=4)
    direction=1 if x>=a else -1
    d.polygon([(x,y),(x-direction*10,y-6),(x-direction*10,y+6)],fill=fill)
def pair(im,d,y=167):
    skate(im,120,y,1.04)
    skate(im,422,y,1.04,color=slate)
def cover(station=False):
    im,d=backdrop("Rental fitting bench" if station else "Meet at the ice rink")
    rink(d,240)
    if not station:
        rr(d,(64,130,333,209),12,"#244d66","#ade0dd",2)
        text(d,(83,145),"SKATE RENTAL",20,cyan,True)
        for i in range(3): d.line((90,182+6*i,312,182+6*i),fill="#7296a3",width=2)
    bench(d,302); pair(im,d,152)
    if station:
        pill(d,155,334,"BLUE PAIR"); pill(d,458,334,"BLACK PAIR",gold)
    else: text(d,(700,356),"OPEN SESSION   18:00",13,pale,True,"ra")
    return im
def balance(t,still=False):
    im,d=backdrop("Same weight")
    pair(im,d,144)
    for x,sign in ((147,1),(450,-1)):
        yy=int(287+sign*19*(1-t))
        rr(d,(x,yy,x+172,yy+25),8,"#c0d7df",navy,2)
        d.line((x+11,yy+6,x+161,yy+6),fill="#4a8499",width=2)
        d.line((x+86,yy+16,x+86,325),fill=cyan,width=5)
    rr(d,(72,326,688,337),4,"#193b54")
    pill(d,308,344,"AS LIGHT AS",gold if still else cyan)
    return im
def bending(t,still=False):
    im,d=backdrop("Different stiffness")
    for i,(x,shade) in enumerate(((122,blue),(430,slate))):
        rr(d,(x-20,129,x+224,312),13,"#173447",line,2)
        delta=round(t*(49 if i==0 else 18))
        d.polygon([(x+32,268),(x+32,199),(x+44+delta,150+delta//3),(x+113+delta,166+delta//3),(x+117,233),(x+183,247),(x+190,267)],fill=shade,outline="#b0d3df",width=2)
        d.line((x+28,267,x+201,267),fill=pale,width=4)
        d.line((x+44,150,x+44,251),fill=line,width=2)
        arrow(d,(x+45,189),(x+51+delta,189),gold)
        pill(d,x+28,338,"BENDS MORE" if i==0 else "BENDS LESS")
    return im
def vocab(n,title):
    im,d=backdrop(title,5)
    if n=="desk":
        rink(d,248); rr(d,(192,241,580,341),9,"#926045",gold,2)
        for x in range(205,563,50): d.line((x,254,x,327),fill="#b27b50",width=3)
        rr(d,(236,161,531,227),8,navy,cyan,2)
        text(d,(383,194),"RENTAL DESK",28,cyan,True,"mm")
    elif n=="lace":
        skate(im,408,135,1.19,detail=False)
        for i in range(3):
            d.ellipse((496+i*5,184+i*13,505+i*5,193+i*13),fill=navy,outline=gold,width=2)
        for rect in ((96,177,315,308),(129,195,281,287),(159,213,252,270)):
            d.arc(rect,0,317,fill=pale,width=8)
        d.line([(270,273),(321,260),(361,226),(417,198),(500,188),(519,216)],fill=pale,width=7,joint="curve")
        rr(d,(513,212,527,219),3,gold)
        arrow(d,(264,338),(286,275))
    elif n=="eyelet":
        rr(d,(158,120,601,338),22,"#2576a1","#9fc9d6",3)
        for j in range(4):
            for x in (283,477):
                y=153+49*j
                d.ellipse((x-14,y-14,x+14,y+14),fill=navy,outline=gold if n=="eyelet" and j==1 and x==477 else "#c3dce5",width=4)
            if j<3: d.line((286,153+j*49,475,202+j*49),fill=pale,width=6)
        arrow(d,(567,201),(501,201))
    elif n=="guard":
        skate(im,225,112,1.6,guard=True)
        arrow(d,(580,347),(483,347))
    elif n=="snug":
        rr(d,(190,104,585,332),80,"#26678d",cyan,3)
        rr(d,(216,128,558,309),70,"#77bac5")
        d.ellipse((244,140,537,300),fill="#e2b09f",outline="#f9d1ba",width=4)
        arrow(d,(173,220),(224,220));arrow(d,(605,220),(564,220))
        text(d,(385,350),"CLOSE FIT, NO PINCH",14,pale,True,"mm")
    else:
        rink(d,223); bench(d,300)
        d.ellipse((310,154,386,230),fill="#dd9d82")
        rr(d,(302,206,390,310),20,blue,cyan,2)
        d.line((317,214,379,232),fill=rose,width=14)
        d.line((330,298,397,314,419,354),fill=navy,width=20)
        d.line((364,296,420,315,451,350),fill=navy,width=20)
        text(d,(514,278),"WATCH FROM\nTHE BENCH",20,pale,True)
    return im
def comparison(n):
    im,d=backdrop("Same ease of movement" if n=="easily" else "Same room inside")
    for i,x in enumerate((90,417)):
        rr(d,(x,131,x+252,310),22,"#183b53",cyan if i==0 else gold,2)
        if n=="easily":
            for j in range(3):
                rr(d,(x+34,161+j*49,x+220,176+j*49),7,"#326883")
            arrow(d,(x+54,220),(x+196,220))
        else:
            rr(d,(x+29,170,x+224,270),44,"#387fa7" if i==0 else slate,"#89bbc9",2)
            rr(d,(x+49,185,x+159,254),31,"#be8f83")
            d.rectangle((x+171,198,x+199,241),fill=cyan)
            d.line((x+171,253,x+199,253),fill=gold,width=4)
    pill(d,139,330,"BLUE PAIR");pill(d,471,330,"BLACK PAIR",gold)
    return im
def save(im,n): im.save(out/(n+".webp"),quality=86,method=6)
def motion(fn,n):
    frames=[fn((1-cos(pi*i/13))/2).resize((494,254),Image.Resampling.LANCZOS).quantize(colors=96) for i in range(14)]
    frames[0].save(out/(n+".gif"),save_all=True,append_images=frames[1:],duration=[80]*13+[420],loop=0,optimize=True)
    save(fn(1,True),n)
save(cover(),"cover");save(cover(True),"station")
save(balance(1,True),"equal"); save(bending(1,True),"stiff")
for key in ("easily","room"):save(comparison(key),key)
for key,title in (("desk","A rental desk"),("lace","A lace"),("eyelet","An eyelet"),("guard","A skate guard"),("snug","Snug"),("sit-out","Sit this one out")): save(vocab(key,title),key)
motion(balance,"balance-motion");motion(bending,"bend-motion")
