"""Original ENGBOOK art. Run with Pillow 13; output is deterministic."""
from math import cos, pi, sin
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parents[2] / "web/public/art/recycling-dropoff"
OUT.mkdir(parents=True, exist_ok=True)
INK, DARK, TEAL = "#17394a", "#132f38", "#1d7d71"
CREAM, SKY, AMBER, BLUE = "#fff4d5", "#bcd6cf", "#f2b255", "#4d8aa0"
MINT, RED, KRAFT, WHITE = "#b7dbc9", "#c45f50", "#c99561", "#fcfaf1"
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

def text(d, xy, value, size=24, fill=INK, anchor="la"):
    d.text(xy, value, font=ImageFont.truetype(FONT, size), fill=fill, anchor=anchor)

def panel(d, rect, color=WHITE, radius=14, outline=None, width=2):
    d.rounded_rectangle(rect, radius=radius, fill=color, outline=outline, width=width)

def line(d, pts, color=INK, width=5):
    d.line(pts, fill=color, width=width, joint="curve")

def arrow(d, x, y, a, b, col=TEAL):
    from math import atan2
    angle=atan2(b-y,a-x)
    line(d,[(x,y),(a,b)],col,7)
    d.polygon([(a,b),(a-19*cos(angle-.46),b-19*sin(angle-.46)),(a-19*cos(angle+.46),b-19*sin(angle+.46))],fill=col)

def card(title, tag, subtitle):
    img=Image.new("RGB",(720,400),CREAM)
    d=ImageDraw.Draw(img)
    d.rectangle((0,0,720,91),fill=DARK)
    d.rectangle((0,91,720,95),fill=AMBER)
    text(d,(34,19),tag,12,AMBER)
    text(d,(34,41),title,28,WHITE)
    for x in range(32,690,22):
        for y in range(115,344,22):
            d.ellipse((x,y,x+2,y+2),fill="#dccdae")
    line(d,[(33,351),(687,351)],"#c2ad89",1)
    text(d,(36,367),subtitle,14)
    return img,d

def mark(d,x,y,r,color,word):
    d.ellipse((x-r,y-r,x+r,y+r),fill=color,outline=INK,width=2)
    text(d,(x,y),word,max(14,r-1),DARK,"mm")

def box(d,x,y,scale=1,color=KRAFT):
    def pts(values): return [(x+a*scale,y+b*scale) for a,b in values]
    front=pts([(0,22),(85,22),(85,85),(0,85)])
    side=pts([(85,22),(111,5),(111,66),(85,85)])
    lid=pts([(0,22),(25,5),(111,5),(85,22)])
    for p,f in [(front,color),(side,"#906946"),(lid,"#f1cd9b")]:
        d.polygon(p,fill=f,outline=INK,width=2)
    line(d,pts([(44,21),(44,84)]),"#866445",2)
    d.polygon(pts([(26,9),(34,9),(28,15),(20,15)]),fill=WHITE)

def bin(d,x,y,color,word,width=150):
    d.polygon([(x+9,y+30),(x+width-9,y+30),(x+width-26,y+140),(x+24,y+140)],fill=color,outline=INK,width=3)
    panel(d,(x,y,x+width,y+31),DARK,radius=7)
    panel(d,(x+26,y+56,x+width-24,y+89),WHITE,radius=6)
    text(d,(x+width/2,y+73),word,14,INK,"mm")

def person(d,x,y,color,direction=1):
    d.ellipse((x-18,y-26,x+18,y+10),fill="#e6ae7e",outline=INK,width=2)
    d.pieslice((x-20,y-33,x+20,y+11),180,344,fill=DARK)
    panel(d,(x-25,y+10,x+26,y+77),color,11,INK,2)
    line(d,[(x+direction*14,y+25),(x+direction*45,y+52),(x+direction*62,y+48)],color,13)
    line(d,[(x-12,y+72),(x-14,y+112)],INK,10)
    line(d,[(x+12,y+72),(x+13,y+112)],INK,10)

def label(d,x,y,word,color=WHITE):
    panel(d,(x,y,x+164,y+32),color,7,INK)
    text(d,(x+82,y+16),word,13,INK,"mm")

def yard(cover=False):
    img=Image.new("RGB",(720,400),SKY);d=ImageDraw.Draw(img)
    d.ellipse((543,34,648,139),fill="#f5d483")
    d.polygon([(0,157),(118,118),(243,146),(358,122),(504,149),(720,101),(720,295),(0,295)],fill="#85a99e")
    d.rectangle((0,271,720,400),fill="#d6c4a0")
    for j in range(5):
        for i in range(12):
            x=i*62+(j%2)*30;y=285+j*25
            line(d,[(x,y),(x+12,y-2)],"#bba783",2)
    panel(d,(38,108,285,270),"#668b83",12,INK,3)
    d.polygon([(15,118),(48,75),(275,75),(307,118)],fill=DARK,outline=INK,width=3)
    panel(d,(69,126,249,184),WHITE,7,INK)
    text(d,(158,153),"DROP-OFF",21,TEAL,"mm")
    panel(d,(67,207,250,254),KRAFT,7,INK)
    person(d,196,183,TEAL,1)
    bin(d,321,151,BLUE,"CARD",139)
    bin(d,500,150,TEAL,"MIXED",151)
    person(d,295,224,AMBER,1);box(d,320,243,.67)
    line(d,[(455,185),(467,204),(477,177)],"#f4f4e5",3)
    if cover:
        panel(d,(28,314,694,383),DARK,13)
        text(d,(50,329),"NEIGHBOURHOOD DEPOT",12,AMBER)
        text(d,(50,348),"Ask first. Then sort.",24,WHITE)
    else:
        arrow(d,419,330,490,330)
        label(d,508,312,"Check the sign")
    return img

def draw(key, phase=0.0):
    if key in ("cover","yard"):return yard(key=="cover")
    captions={
        "dropoff":("Drop-off point","Place","A staffed place to hand in selected items."),
        "bay":("Sorting bay","Location","A separate area for one kind of item."),
        "mixed":("Mixed recycling","Material","This sign is not a universal list of what is accepted."),
        "flatten":("Flatten the box","Action","Make a box flat before it goes through the slot."),
        "slot":("Collection slot","Object","This opening is too narrow for a full box."),
        "back-home":("Take it back home","Decision","No suitable bay? Keep the item with you."),
        "ask-staff":("Would you mind showing …?","Request • staff acts","The staff member will show the way."),
        "ask-self":("Would you mind if I left …?","Permission • visitor acts","The visitor wants to leave the box here, now."),
        "permission":("No, not at all. Go ahead.","Answer • consent","No objection. The visitor can go ahead."),
        "alternative":("That bay is closed.","Answer • alternative","Say what is closed and which bay is available."),
        "actor-route":("Who will do it?","Grammar • actor","Staff acts: showing. Visitor acts: if I left."),
        "open-gate":("No objection → go ahead","Grammar • reply","A clear reply tells the visitor what is allowed."),
    }
    img,d=card(*captions[key])
    if key=="dropoff":
        panel(d,(289,132,575,321),MINT,18,INK,3)
        panel(d,(314,151,550,211),DARK,9)
        text(d,(432,182),"DROP-OFF",24,WHITE,"mm")
        person(d,152,197,AMBER);box(d,180,213,.70);arrow(d,255,263,319,263)
    elif key=="bay":
        panel(d,(105,135,617,327),MINT,18,INK,3)
        line(d,[(360,137),(360,324)],INK,6)
        bin(d,163,156,BLUE,"CARDBOARD",156)
        box(d,421,181,1.12);label(d,416,271,"Sort by sign")
    elif key=="mixed":
        bin(d,206,174,TEAL,"MIXED",304)
        for x,name,col in [(279,"P",CREAM),(357,"C",BLUE),(432,"B",AMBER)]:
            mark(d,x,143,23,col,name)
        arrow(d,528,155,538,223,TEAL)
        mark(d,566,249,25,WHITE,"?")
    elif key=="flatten":
        box(d,95,150,1.50)
        arrow(d,294,223,410,223)
        d.polygon([(443,232),(569,206),(624,224),(498,253)],fill=KRAFT,outline=INK,width=3)
        line(d,[(471,238),(592,215)],"#885c3c",3)
        label(d,100,282,"Before");label(d,447,282,"After",MINT)
    elif key=="slot":
        box(d,113,165,1.34)
        panel(d,(379,147,613,313),BLUE,14,INK,3)
        panel(d,(407,193,583,211),DARK,4)
        line(d,[(407,218),(583,218)],AMBER,3)
        arrow(d,302,214,365,214,RED);mark(d,336,264,20,CREAM,"×")
    elif key=="back-home":
        bin(d,469,150,BLUE,"CARD",130)
        person(d,320,198,AMBER,-1);box(d,195,216,.68)
        d.polygon([(92,185),(154,131),(214,185)],fill=RED,outline=INK,width=3)
        panel(d,(110,185,199,254),WHITE,4,INK)
        panel(d,(143,207,167,254),TEAL,3)
        arrow(d,291,284,194,284)
    elif key in ("ask-staff","ask-self","actor-route"):
        person(d,194,185,AMBER,1);person(d,526,184,TEAL,-1)
        box(d,226,226,.68)
        label(d,112,310,"VISITOR",CREAM);label(d,443,310,"STAFF",MINT)
        line(d,[(240,144),(481,144)],"#826a4e",3)
        x=474 if key=="ask-staff" else 240 if key=="ask-self" else 356+112*cos(2*pi*phase)
        mark(d,x,144,19,AMBER if x<357 else MINT,"I" if x<357 else "U")
    else:
        panel(d,(80,140,310,316),MINT,9,INK,3)
        panel(d,(411,140,640,316),MINT,9,INK,3)
        blocked=key=="alternative"
        if blocked:
            line(d,[(86,210),(305,210)],RED,15);text(d,(195,267),"CLOSED",20,INK,"mm")
            arrow(d,323,215,396,215)
        else:
            f=1 if key=="permission" else (.5-.5*cos(2*pi*phase))
            line(d,[(95,224),(94+184*(1-f),224-80*f)],RED if f<.59 else TEAL,13)
            text(d,(192,273),"WAIT" if f<.59 else "GO AHEAD",18,INK,"mm")
        person(d,476,184,TEAL,1);box(d,522,220,.70)
    return img

keys=("cover","yard","actor-route","open-gate","dropoff","bay","mixed","flatten","slot",
      "back-home","ask-staff","ask-self","permission","alternative")
for key in keys:
    img=draw(key,.53 if key in ("actor-route","open-gate") else 0)
    img.save(OUT/(key+".webp"),quality=86,method=6)
for key in ("actor-route","open-gate"):
    frames=[draw(key,(i/10)+.04).resize((480,267),Image.Resampling.LANCZOS).quantize(colors=64)
            for i in range(10)]
    assert len({frame.tobytes() for frame in frames})==10
    frames[0].save(OUT/(key+".gif"),save_all=True,append_images=frames[1:],duration=100,
                   loop=0,optimize=True,disposal=2)
