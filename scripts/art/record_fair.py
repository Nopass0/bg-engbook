"""Original illustrated assets for Record Fair; Pillow 13, deterministic."""
from math import cos, sin, pi, radians
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parents[2] / "web/public/art/record-fair"
OUT.mkdir(parents=True, exist_ok=True)
NIGHT, INK, DEEP, PAPER = "#17243a", "#23324a", "#253653", "#f2e5ca"
GOLD, CLAY, TEAL, ICE, IVORY = "#efba68", "#bb5b42", "#4a938c", "#abd1cc", "#fff9e9"
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

def label(d, point, value, size=22, color=INK, anchor="la"):
    d.text(point,value,font=ImageFont.truetype(FONT,size),fill=color,anchor=anchor)

def rounded(d, area, color, radius=12, border=None):
    d.rounded_rectangle(area,radius,fill=color,outline=border,width=2)

def record(d,x,y,r,accent=GOLD):
    d.ellipse((x-r,y-r,x+r,y+r),fill=NIGHT,outline=DEEP,width=3)
    for a in (.9,.80,.69,.59,.49):
        rr=r*a
        d.arc((x-rr,y-rr,x+rr,y+rr),44,242,fill="#677894",width=1)
        d.arc((x-rr,y-rr,x+rr,y+rr),260,323,fill="#818ea0",width=1)
    rr=r*.28
    d.ellipse((x-rr,y-rr,x+rr,y+rr),fill=accent)
    d.ellipse((x-3,y-3,x+3,y+3),fill=NIGHT)

def turntable(d,x,y,r,accent=CLAY):
    rounded(d,(x,y,x+3.1*r,y+2.35*r),accent,10,INK)
    record(d,x+1.14*r,y+1.19*r,.91*r,ICE)
    ax,ay=x+2.7*r,y+.4*r
    d.ellipse((ax-8,ay-8,ax+8,ay+8),fill=PAPER,outline=INK,width=2)
    d.line([(ax,ay),(ax-.07*r,ay+1.2*r),(ax-.45*r,ay+1.47*r)],fill=PAPER,width=6)
    d.ellipse((x+.16*r,y+2*r,x+.29*r,y+2.13*r),fill=IVORY)

def arrow(d,x,y,end,color=TEAL):
    d.line((x,y,end,y),fill=color,width=5)
    at=1 if end>x else -1
    d.polygon([(end,y),(end-13*at,y-9),(end-13*at,y+9)],fill=color)

def badge(d,x,y,word,color,fg=IVORY,wide=148):
    rounded(d,(x,y,x+wide,y+39),color,10)
    label(d,(x+wide/2,y+20),word,16,fg,"mm")

def poster(title, index, caption):
    img=Image.new("RGB",(720,400),PAPER);d=ImageDraw.Draw(img)
    rounded(d,(19,18,701,381),IVORY,21)
    rounded(d,(19,18,701,98),NIGHT,18)
    label(d,(43,32),index,13,GOLD)
    label(d,(43,54),title,26,IVORY)
    for x in range(43,685,17):
        d.line((x,347,x+6,347),fill="#b8a584",width=2)
    label(d,(44,359),caption,13)
    return img,d

def market(cover):
    img=Image.new("RGB",(720,400),NIGHT);d=ImageDraw.Draw(img)
    for i in range(5):
        x=10+i*148
        d.arc((x-20,30,x+128,256),180,360,fill="#52617d",width=4)
        d.ellipse((x+45,64,x+59,78),fill=GOLD)
        d.polygon([(x+51,79),(x+21,149),(x+84,149)],fill="#374360")
    d.rectangle((0,300,720,400),fill="#9b6a58")
    rounded(d,(37,125,412,306),DEEP,17)
    for x,y,r,c in [(111,193,45,GOLD),(237,182,53,CLAY),(342,191,42,TEAL)]:
        record(d,x,y,r,c)
    rounded(d,(54,249,401,283),CLAY,7)
    label(d,(230,267),"USED PRESSINGS",16,IVORY,"mm")
    for x,y,coat,skin in [(128,245,"#495b7d","#d8a076"),(346,244,"#4e7e7d","#b97b55")]:
        rounded(d,(x-25,y+16,x+25,y+69),coat,14,INK)
        d.ellipse((x-16,y-21,x+16,y+14),fill=skin,outline=INK,width=2)
        d.pieslice((x-18,y-25,x+18,y+13),180,352,fill=NIGHT)
        d.line((x+17,y+27,x+43,y+21),fill=coat,width=11)
    rounded(d,(473,193,680,302),TEAL,11,INK)
    turntable(d,491,207,38)
    label(d,(574,176),"LISTEN HERE",15,ICE,"mm")
    if cover:
        rounded(d,(27,320,696,380),NIGHT,12)
        label(d,(49,330),"SATURDAY • SIDE A",12,GOLD)
        label(d,(49,349),"Records and shared tastes",22,IVORY)
    else:
        arrow(d,340,334,518,GOLD)
        badge(d,526,316,"ONE TRACK",DEEP,wide=160)
    return img

def paint(k, f=0.0):
    if k in ("cover","stall"):
        return market(k=="cover")
    titles={
        "sleeve":("A record sleeve","OBJECT","The paper jacket protects the disc."),
        "station":("A listening station","PLACE","A player and headphones let visitors preview a record."),
        "turntable":("A turntable","DEVICE","The tonearm follows the moving record."),
        "pressing":("A pressing","EDITION","One album may have more than one vinyl edition."),
        "scratch":("A hairline scratch","CONDITION","A thin line across the grooves is not the sleeve's crease."),
        "skip":("Skip a track","ACTION","Move past one track and start the next."),
        "habit":("So do I.","SHORT REPLY • HABIT","Present simple: listen → do."),
        "state":("So am I.","SHORT REPLY • BE","There is already am in the first line."),
        "limit":("Neither can I.","SHORT REPLY • NEGATIVE","Neither carries the negation; use can, not can’t."),
        "past":("So did I.","SHORT REPLY • YESTERDAY","Simple past heard → did."),
        "aux-route":("Choose the matching helper","GRAMMAR MAP","Read the first verb phrase before choosing a short reply."),
        "time-limit":("Both have to leave by six","SHARED TIME LIMIT","Neither can I. A shared limit is not a purchase decision."),
    }
    img,d=poster(*titles[k])
    if k=="sleeve":
        record(d,375,222,94,TEAL)
        rounded(d,(168,130,366,313),CLAY,8,INK)
        d.polygon([(337,313),(366,283),(366,313)],fill=GOLD)
        label(d,(251,185),"SIDE A",24,IVORY,"mm")
        d.rectangle((205,219,311,226),fill=GOLD)
    elif k=="station":
        turntable(d,165,149,73)
        d.arc((455,159,573,269),180,360,fill=DEEP,width=12)
        rounded(d,(446,219,474,276),DEEP,7)
        rounded(d,(555,219,583,276),DEEP,7)
        d.line([(567,272),(577,302),(486,314),(392,306)],fill=DEEP,width=4)
    elif k=="turntable":
        turntable(d,234,119,83,TEAL)
        arrow(d,590,159,494,CLAY)
        label(d,(589,186),"ARM",14,INK,"mm")
    elif k=="pressing":
        for x,c,word in [(222,CLAY,"FIRST EDITION"),(500,TEAL,"LATER EDITION")]:
            record(d,x,203,77,c)
            badge(d,x-85,290,word,DEEP,wide=170)
    elif k=="scratch":
        record(d,236,224,103,CLAY)
        d.line([(293,158),(315,177),(328,189)],fill=IVORY,width=2)
        d.line([(325,185),(537,168)],fill=CLAY,width=2)
        d.ellipse((471,142,611,289),fill=DEEP,outline=GOLD,width=5)
        for n in range(6):d.arc((486+n*5,155+n*5,596-n*5,277-n*4),42,266,fill=ICE,width=2)
        d.line([(509,166),(576,247)],fill=IVORY,width=3)
    elif k=="skip":
        for i,x in enumerate((99,289,478),1):
            badge(d,x,208,("TRACK 1","SKIP 2","TRACK 3")[i-1],(DEEP,CLAY,TEAL)[i-1])
        arrow(d,198,279,523)
    elif k in ("habit","state","limit","past","aux-route"):
        pairs={"habit":("LISTEN","DO"),"state":("AM LOOKING","AM"),"limit":("CAN’T STAY","CAN"),"past":("HEARD","DID")}
        if k=="aux-route":
            names=list(pairs)
            i=min(3,int(f*4));a,b=pairs[names[i]]
            for j,v in enumerate(("DO","AM","CAN","DID")):
                badge(d,115+121*j,288,v,TEAL if i==j else DEEP,wide=104)
            x=267+184*f
        else:
            a,b=pairs[k];x=430
            badge(d,276,282,"NEITHER" if k=="limit" else "SO",CLAY if k=="limit" else TEAL,wide=168)
        badge(d,78,174,a,DEEP,wide=181);badge(d,459,174,b,TEAL,wide=182)
        arrow(d,264,195,451,CLAY)
        d.ellipse((x-9,186,x+9,204),fill=GOLD,outline=INK,width=2)
    else:
        for x,color in [(216,CLAY),(514,TEAL)]:
            d.ellipse((x-84,132,x+84,300),fill=PAPER,outline=INK,width=4)
            for n in range(12):
                a=radians(n*30-90)
                d.line([(x+73*cos(a),216+73*sin(a)),(x+81*cos(a),216+81*sin(a))],fill=INK,width=3)
            a=radians(-130+40*f)
            d.line([(x,216),(x+53*cos(a),216+53*sin(a))],fill=color,width=7)
            d.line((x,216,x,258),fill=INK,width=4)
        badge(d,278,302,"6:00 LIMIT",DEEP,wide=164)
    return img

keys=("cover","stall","sleeve","station","turntable","pressing","scratch","skip","habit",
      "state","limit","past","aux-route","time-limit")
for key in keys:
    paint(key,.79 if key == "aux-route" else .99 if key == "time-limit" else .0).save(OUT/(key+".webp"),quality=86,method=6)
for key in ("aux-route","time-limit"):
    frames=[paint(key,i/12).resize((450,250),Image.Resampling.LANCZOS).quantize(colors=64) for i in range(12)]
    frames[0].save(OUT/(key+".gif"),save_all=True,append_images=frames[1:],duration=95,
                   loop=0,optimize=True,disposal=2)
