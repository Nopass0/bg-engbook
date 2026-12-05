"""Draw the hotel chapter's original night-travel artwork (Pillow)."""
from pathlib import Path
from math import atan2, sin, cos, pi
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parents[2] / "web/public/art/hotel-late-arrival"
OUT.mkdir(parents=True, exist_ok=True)
W, H = 720, 320
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans"
WHITE, MINT, GOLD, BLUE, RED = "#f6f5ff", "#84efd6", "#ffcb7b", "#82adff", "#ff859f"

def canvas(top=(28,31,63), bottom=(45,75,105)):
    im = Image.new("RGB",(W,H)); d = ImageDraw.Draw(im)
    for y in range(H):
        d.line((0,y,W,y), fill=tuple(round(a+(b-a)*y/H) for a,b in zip(top,bottom)))
    return im,d

def text(d,x,y,s,size=20,fill=WHITE,bold=False,anchor="la"):
    d.text((x,y),s,font=ImageFont.truetype(FONT+("-Bold" if bold else "")+".ttf",size),
           fill=fill,anchor=anchor)

def box(d,x,y,w,h,fill="#232c50",edge=None,r=16):
    d.rounded_rectangle((x,y,x+w,y+h),r,fill,outline=edge,width=2)

def arrow(d,x1,y1,x2,y2,c=MINT):
    d.line((x1,y1,x2,y2),fill=c,width=5)
    ang=atan2(y2-y1,x2-x1)
    d.polygon([(x2,y2), (x2-16*cos(ang-.5),y2-16*sin(ang-.5)),
               (x2-16*cos(ang+.5),y2-16*sin(ang+.5))],fill=c)

def desk(d,x=210,y=176):
    box(d,x,y,310,106,"#663f47",r=8);box(d,x-13,y,337,17,GOLD,r=6)
    for sx in (x+32,x+100,x+168,x+236):
        d.line((sx,y+27,sx,y+92),fill="#9b6470",width=3)
    box(d,x+231,y-26,46,26,"#26375c",r=4)
    d.line((x+46,y-3,x+46,y-42),fill=GOLD,width=5)
    d.polygon([(x+25,y-30),(x+39,y-56),(x+56,y-56),(x+70,y-30)],fill=GOLD)

def person(d,x,y,s=1,coat=BLUE):
    def xy(a,b):return (int(x+a*s),int(y+b*s))
    d.ellipse((*xy(-18,-106),*xy(20,-65)),fill="#e7a28a")
    d.pieslice((*xy(-20,-111),*xy(23,-69)),173,359,fill="#25213d")
    d.rounded_rectangle((*xy(-29,-69),*xy(29,-1)),int(12*s),fill=coat)
    d.line((*xy(-13,-3),*xy(-18,42)),fill="#1a2038",width=int(13*s))
    d.line((*xy(13,-3),*xy(20,42)),fill="#1a2038",width=int(13*s))

def suitcase(d,x,y):
    box(d,x,y,51,59,"#c96779",r=8);box(d,x+14,y-17,23,19,"#253453","#e9a1ae",5)
    d.line((x+16,y+11,x+16,y+45),fill="#efb2b6",width=3)
    d.ellipse((x+5,y+53,x+18,y+66),fill="#191f39");d.ellipse((x+34,y+53,x+47,y+66),fill="#191f39")

def door(d,x,y,lit=True,tag=None):
    box(d,x,y,105,148,"#b67c57" if lit else "#2e3752",GOLD if lit else "#6a7690",4)
    box(d,x+13,y+12,79,92,"#ffe9ae" if lit else "#1b2442",r=3)
    d.line((x+53,y+12,x+53,y+104),fill="#955a57" if lit else "#4b5870",width=3)
    d.ellipse((x+76,y+112,x+84,y+120),fill=GOLD)
    if tag:text(d,x+52,y-17,tag,15,fill=MINT if lit else WHITE,bold=True,anchor="mm")

def clock(d,x,y,r,hour,minute):
    d.ellipse((x-r,y-r,x+r,y+r),fill="#223353",outline=BLUE,width=4)
    for n in range(12):
        a=n*pi/6
        d.line((x+sin(a)*(r-13),y-cos(a)*(r-13),x+sin(a)*(r-5),y-cos(a)*(r-5)),fill="#8399cb",width=2)
    for a,dist,c in ((hour*pi/6+minute*pi/360,.47,GOLD),(minute*pi/30,.71,MINT)):
        d.line((x,y,x+sin(a)*r*dist,y-cos(a)*r*dist),fill=c,width=5)
    d.ellipse((x-4,y-4,x+4,y+4),fill=WHITE)

def save(name,im):
    im.save(OUT/(name+".webp"),quality=88,method=6)

im,d=canvas((16,22,48),(48,73,101))
for i in range(28):
    x=(53*i*i+13)%W;y=(67*i+12)%102
    d.ellipse((x,y,x+2,y+2),fill="#a9bddc")
d.ellipse((581,21,638,78),fill="#ffdaa0")
d.polygon([(0,215),(170,169),(720,191),(720,320),(0,320)],fill="#242d49")
box(d,39,109,448,112,"#5e6689","#a9b0ce",19)
for x in range(59,465,61):
    box(d,x,122,44,53,"#fbd38e",r=8)
    d.line((x+22,120,x+22,177),fill="#76698a",width=3)
for y in (208,223):d.line((20,y,493,y),fill="#8791ac",width=3)
person(d,529,234,1.12,coat="#855ead");suitcase(d,575,221)
box(d,537,161,24,39,"#212948",BLUE,5)
for i in range(3):d.arc((552+i*6,152-i*6,582+i*6,182+i*6),300,395,fill=MINT,width=2)
for x in (50,235,400):d.line((x,250,x+65,252),fill="#687695",width=3)
save("cover",im)

im,d=canvas();box(d,155,45,410,222,"#e9e1df",r=18)
text(d,192,76,"NORTH PIER HOTEL",20,"#333b62",True);text(d,192,119,"Reservation confirmation",22,"#333b62",True)
d.line((190,155,530,155),fill="#aaa5b9",width=2);text(d,192,179,"Booking reference",18,"#505579")
box(d,389,163,127,62,"#f5d7a0",r=9);text(d,453,194,"HN42",29,"#343159",True,"mm")
save("reference",im)

im,d=canvas((34,27,50),(91,53,66));box(d,163,28,395,249,"#4f3956","#825b70",9)
text(d,360,61,"RECEPTION",27,GOLD,True,"mm");person(d,368,195,.93,coat="#be6a79");desk(d)
save("front-desk",im)

im,d=canvas();box(d,144,128,423,126,"#8d5460",r=10);clock(d,492,134,73,0,0)
box(d,177,69,231,141,"#ffdb9f",r=14)
text(d,204,92,"ROOM RESERVED",17,"#503c58",True);text(d,204,131,"PATEL",34,"#302244",True)
text(d,205,179,"Until midnight",19,"#503c58")
save("hold-room",im)

im,d=canvas((16,22,52),(67,65,100));d.ellipse((51,25,101,75),fill="#ffe2a7")
d.polygon([(0,267),(360,226),(720,260),(720,320),(0,320)],fill="#222952")
box(d,321,40,238,235,"#55406b",r=8)
door(d,388,97,True,"LATE CHECK-IN");person(d,293,220,1.05,coat="#b06d91");suitcase(d,224,221)
save("late-check-in",im)

im,d=canvas();d.line((92,193,622,193),fill=BLUE,width=6)
for x,t,c in ((133,"23:50",WHITE),(307,"00:00",GOLD),(540,"00:20",MINT)):
    d.line((x,169,x,214),fill=c,width=5);text(d,x,240,t,26,c,True,"mm")
arrow(d,318,126,536,126);text(d,427,88,"AFTER MIDNIGHT",24,MINT,True,"mm")
save("after-midnight",im)

im,d=canvas((31,30,65),(51,58,95));clock(d,196,157,95,0,20)
box(d,328,96,302,130,"#253359",BLUE);text(d,478,130,"AROUND",18,MINT,True,"mm")
text(d,478,175,"00:20  ± 10 min",30,WHITE,True,"mm")
save("eta",im)

im,d=canvas();box(d,35,112,314,118,"#252a5e",BLUE);box(d,372,112,313,118,"#154556",MINT)
text(d,56,134,"CONDITION",15,BLUE,True);text(d,56,176,"If I arrive after midnight,",20,WHITE,True)
text(d,393,134,"QUESTION",15,MINT,True);text(d,393,176,"can I still check in?",21,WHITE,True)
save("if-clauses",im)

im,d=canvas((34,28,65),(63,55,99))
for x,w,line,t,c in ((42,180,"Could you","REQUEST",BLUE),(244,106,"hold","BASE FORM",MINT),(372,303,"the room until midnight?","TIME LIMIT",GOLD)):
    box(d,x,107,w,113,"#28284f",c);text(d,x+12,131,t,14,c,True);text(d,x+12,173,line,20,WHITE,True)
save("could-hold",im)

im,d=canvas();box(d,49,39,526,89,"#2e3d64",BLUE)
text(d,72,70,"“Use the side entrance.”",24,WHITE,True)
arrow(d,360,131,408,180);box(d,153,187,517,90,"#1c4956",MINT)
text(d,176,219,"“The side entrance, right?”",24,WHITE,True)
save("readback",im)

def train_frame(phase):
    im,d=canvas((20,26,51),(50,63,100))
    box(d,49,53,622,170,"#232843","#6379a1")
    text(d,77,74,"STATION → HOTEL",17,BLUE,True)
    colors=[WHITE,GOLD,MINT]
    for i,(x,label,time) in enumerate(((83,"PLANNED","22:10"),(281,"TRAIN","23:50"),(485,"HOTEL","00:20"))):
        color=colors[i] if i<=phase else "#8794b3"
        text(d,x,130,label,16,color,True);text(d,x,160,time,30,color,True)
    d.line((139,269,553,269),fill="#7e8db0",width=3)
    x=139+207*phase;d.ellipse((x-10,259,x+10,279),fill=colors[phase])
    return im

def route_frame(phase):
    im,d=canvas((17,25,50),(57,67,97))
    door(d,100,69,False,"MAIN ENTRANCE");door(d,515,69,True,"SIDE ENTRANCE")
    d.line((157,260,570,260),fill="#7084a5",width=5);arrow(d,407,260,566,260)
    x=155+phase*101;d.ellipse((x-12,248,x+12,272),fill=MINT)
    if phase==4:
        for i in (1,2,3):d.arc((644-i*5,143-i*5,644+i*5,143+i*5),180,520,fill=GOLD,width=2)
    return im

for name, frames, durations in (
    ("station-clock",[train_frame(i) for i in range(3)],[900,850,1600]),
    ("arrival-route",[route_frame(i) for i in range(5)],[650,220,220,220,1700]),
):
    save(name,frames[-1])
    frames[0].save(OUT/(name+".gif"),save_all=True,append_images=frames[1:],
                   duration=durations,loop=0,optimize=True,disposal=2)
