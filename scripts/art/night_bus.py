"""Draw original night-transport scenes and teaching diagrams for ENGBOOK."""
from pathlib import Path
from math import cos, sin, atan2
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parents[2]/"web/public/art/night-bus"
OUT.mkdir(parents=True, exist_ok=True)
W,H = 720,320
NAVY, INK, AMBER, BLUE, MINT, MUTED, CONCRETE = "#142435","#edf5f4","#ffd485","#7cbeff","#baf1d4","#aec5cd","#365061"
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans"
def text(d,x,y,value,size=24,color=INK,anchor=None,bold=True):
    d.text((x,y),value,fill=color,font=ImageFont.truetype(FONT+("-Bold" if bold else "")+".ttf",size),anchor=anchor)

def canvas():
    im=Image.new("RGB",(W,H),NAVY); d=ImageDraw.Draw(im)
    for y in range(H):
        d.line((0,y,W,y),fill=(14+y//42,27+y//20,43+y//12))
    return im,d

def exterior(d):
    d.ellipse((594,31,628,65),fill="#e6e0ba")
    d.ellipse((604,24,638,58),fill="#102336")
    for x,y,h in ((22,115,120),(108,90,145),(193,124,113),(282,101,135),(456,115,120),(532,83,154),(626,128,108),(690,108,132)):
        d.rounded_rectangle((x,y,x+61,y+h),radius=3,fill="#27384d")
        for wx in (x+9,x+28,x+46):
            for wy in range(y+13,y+h-9,18):
                d.rectangle((wx,wy,wx+7,wy+8),fill=AMBER if (wx+wy)%4==0 else "#496474")
    d.rectangle((0,226,W,H),fill="#314754"); d.rectangle((0,252,W,H),fill="#233540")
    for x in range(0,W,86):d.rounded_rectangle((x,282,x+56,285),radius=1,fill="#57656b")

def bus(d,x,y,code="N8",body=BLUE,door=False):
    d.rounded_rectangle((x,y,x+280,y+99),radius=14,fill=body)
    d.rounded_rectangle((x+13,y+18,x+265,y+61),radius=8,fill="#1a3143")
    for n in range(4):
        a=x+21+n*43; d.rounded_rectangle((a,y+23,a+34,y+53),radius=3,fill="#537889")
        d.line((a+4,y+46,a+26,y+25),fill="#759caa",width=2)
    if door:d.rectangle((x+156,y+18,x+195,y+98),fill="#1b2631")
    d.rounded_rectangle((x+208,y+28,x+256,y+55),radius=5,fill="#0e2436")
    text(d,x+232,y+42,code,18,AMBER,"mm")
    d.line((x+17,y+69,x+263,y+69),fill="#e5f1dc",width=4)
    for a in (x+49,x+226):
        d.ellipse((a-16,y+82,a+16,y+113),fill="#111e29")
        d.ellipse((a-7,y+90,a+7,y+105),fill="#7591a0")
    d.rectangle((x+263,y+80,x+277,y+87),fill=AMBER)

def sign(d,x,y,code):
    d.line((x+44,y+39,x+44,y+117),fill=MUTED,width=5)
    d.rounded_rectangle((x,y,x+88,y+45),radius=8,fill=MINT)
    text(d,x+44,y+22,code,18,NAVY,"mm")

def person(d,x,y,color=AMBER):
    d.ellipse((x+9,y,x+33,y+24),fill="#dcae89")
    d.rounded_rectangle((x,y+23,x+41,y+66),radius=11,fill=color)
    d.line((x+10,y+65,x+10,y+90),fill="#9db5c9",width=7)
    d.line((x+30,y+65,x+34,y+90),fill="#9db5c9",width=7)
    d.rounded_rectangle((x+47,y+55,x+74,y+89),radius=5,fill="#c19072")
    d.line((x+60,y+54,x+60,y+41),fill="#c19072",width=4)

def arrow(d,a,b,c=AMBER):
    x,y=a; u,v=b; d.line((x,y,u,v),fill=c,width=7)
    ang=atan2(v-y,u-x)
    d.polygon([b,(u-18*cos(ang-.5),v-18*sin(ang-.5)),(u-18*cos(ang+.5),v-18*sin(ang+.5))],fill=c)

def board(d,x,y,rows):
    d.rounded_rectangle((x,y,x+205,y+113),radius=12,fill="#12283b",outline="#5c7d8a",width=2)
    for i,(route,value) in enumerate(rows):
        z=y+17+i*29; text(d,x+13,z,route,18,MINT);text(d,x+194,z,value,16,AMBER if i==0 else INK,"ra")
        if i<2:d.line((x+12,z+24,x+193,z+24),fill="#3b5663")

def save(name,im):
    im.save(OUT/(name+".webp"),"WEBP",quality=88,method=6)

for name in ("cover","station","night-bus","stop","board","exit","run"):
    im,d=canvas(); exterior(d)
    if name in {"cover","station"}:
        board(d,37,39,[("24","CANCELLED"),("31","23:10 / A"),("N8","23:20 / B")])
        sign(d,548,112,"STOP B"); bus(d,332,152); person(d,268,144)
        if name=="cover":text(d,39,193,"NIGHT ROUTES",27,INK)
    elif name=="night-bus":
        bus(d,284,142); text(d,48,55,"NIGHT BUS",28,MINT); sign(d,164,121,"STOP B")
    elif name=="stop":
        sign(d,353,106,"STOP B"); person(d,269,145); text(d,46,53,"BUS STOP",30,INK)
    elif name in {"board","exit"}:
        bus(d,330,121,door=True); person(d,190 if name=="board" else 609,151)
        if name=="board": arrow(d,(246,225),(494,184)); text(d,51,51,"GET ON",30,MINT); sign(d,96,112,"STOP B")
        else: arrow(d,(502,183),(601,228)); text(d,51,51,"GET OFF",30,AMBER); sign(d,117,111,"MARKET")
    else:
        board(d,94,73,[("24","CANCELLED"),("31","23:10 / A"),("N8","23:20 / B")])
        bus(d,352,146);text(d,400,62,"RUNS TONIGHT",27,MINT)
    save(name,im)

def map_frame(transfer=False,t=1,still=False):
    im,d=canvas(); xs, yy=([113,355,606] if transfer else [115,605]),167
    for x in range(43,710,53):d.line((x,62,x,249),fill="#294454",width=1)
    for y in range(61,244,30):d.line((39,y,690,y),fill="#294454",width=1)
    text(d,46,30,"CHANGE AT LIBRARY" if transfer else "DIRECT ROUTE",24,MINT)
    for j,(a,b) in enumerate(zip(xs,xs[1:])):
        color=AMBER if transfer and j==0 else BLUE
        d.line((a,yy,b,yy),fill=color,width=9)
        text(d,(a+b)/2,122,"31" if transfer and j==0 else "N5" if transfer else "N8",28,color,"mm")
    names=["DEPOT","LIBRARY","MARKET"] if transfer else ["DEPOT","MARKET"]
    for a,name in zip(xs,names):
        d.ellipse((a-11,yy-11,a+11,yy+11),fill=NAVY,outline=INK,width=3)
        text(d,a,208,name,16,INK,"mm")
    if still:
        text(d,360,267,"ONE CHANGE" if transfer else "NO CHANGE",22,AMBER,"mm")
    else:
        x=int(xs[0]+(xs[-1]-xs[0])*t)
        d.ellipse((x-8,yy-8,x+8,yy+8),fill=INK)
        label="CHANGE BUSES" if transfer and 0.45<t<0.58 else "SECOND BUS" if transfer and t>=0.58 else "FIRST BUS" if transfer else "STAY ON N8"
        text(d,360,268,label,21,AMBER,"mm")
    return im

im,d=canvas(); exterior(d)
bus(d,32,151,"31",AMBER); bus(d,411,151,"N5",BLUE)
sign(d,315,102,"LIBRARY"); arrow(d,(280,96),(438,96),MINT)
text(d,360,52,"CHANGE BUSES",27,INK,"mm"); save("change",im)
for name,change in (("direct",False),("transfer",True)):
    save(name,map_frame(change,still=True))
    times=[i/23 for i in range(24)]
    base=map_frame(change,0).resize((480,214))
    palette=base.quantize(colors=64)
    frames=[map_frame(change,t).resize((480,214)).quantize(palette=palette,dither=Image.Dither.NONE) for t in times]
    delays=[85]*len(times); delays[0]=490; delays[-1]=760
    if change:delays[11]=650
    frames[0].save(OUT/(name+".gif"),save_all=True,append_images=frames[1:],duration=delays,loop=0,optimize=True,disposal=1)

im,d=canvas();text(d,49,52,"ASK ABOUT THE ROUTE",26,MINT)
for i,(word,color) in enumerate((("DOES",AMBER),("THE N8",MINT),("GO",BLUE))):
    x=53+i*214
    d.rounded_rectangle((x,108,x+181,177),radius=14,fill=color)
    text(d,x+90,143,word,27,NAVY,"mm")
text(d,360,240,"YES, IT GOES.",29,INK,"mm");save("does-go",im)

im,d=canvas();text(d,190,60,"WHAT TIME?",23,MINT,"mm");text(d,525,60,"HOW LONG?",23,MINT,"mm")
d.rounded_rectangle((63,106,315,221),radius=17,fill="#324a5e")
text(d,189,163,"23:20",48,AMBER,"mm")
arrow(d,(419,163),(630,163),BLUE)
text(d,527,211,"15 MINUTES",22,INK,"mm");save("time-v-duration",im)

im,d=canvas();bus(d,218,91,door=True)
text(d,120,53,"GET ON",24,MINT,"mm");text(d,606,53,"GET OFF",24,AMBER,"mm")
arrow(d,(75,161),(204,161),MINT);arrow(d,(516,161),(641,161),AMBER)
text(d,117,248,"AT STOP B",20,INK,"mm");text(d,586,248,"AT MARKET",20,INK,"mm");save("board-v-exit",im)
