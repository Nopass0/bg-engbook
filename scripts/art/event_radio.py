"""Original festival-plan illustrations and motion studies (Pillow 13)."""

from math import atan2, cos, sin, pi
from pathlib import Path
from random import Random

from PIL import Image, ImageDraw, ImageFont

W,H=720,320
OUT=Path(__file__).resolve().parents[2]/'web/public/art/event-radio'
OUT.mkdir(parents=True,exist_ok=True)
INK='#112d3c'; LIGHT='#e9f8eb'; BLUE='#215567'; TEAL='#71d8b6'; RED='#ff886d'
YELLOW='#f5cd80'; SOFT='#a2d0cf'; BACK='#102b39'; PAPER='#cfe9d8'
HEAD=ImageFont.load_default(32); SUB=ImageFont.load_default(16); TAG=ImageFont.load_default(19)

def txt(d,pos,s,col=LIGHT,f=TAG):
    d.text(pos,s,fill=col,font=f)
def rect(d,a,c,e=None,r=12):
    d.rounded_rectangle(a,r,fill=c,outline=e,width=2)
def stroke(d,xy,col,width=3):
    d.line(xy,fill=col,width=width,joint='curve')
def arrow(d,a,b,col=TEAL):
    stroke(d,(a,b),col,3)
    angle=atan2(b[1]-a[1],b[0]-a[0])
    d.polygon([b,*[(b[0]-13*cos(angle+i),b[1]-13*sin(angle+i)) for i in (-.5,.5)]],fill=col)
def radio(d,x,y,n='01',tone=TEAL,tx=False):
    rect(d,(x-30,y-48,x+34,y+46),BLUE,SOFT,13)
    stroke(d,((x-19,y-47),(x-19,y-78)),SOFT,6)
    rect(d,(x-19,y-33,x+22,y-6),INK,tone,7)
    txt(d,(x-13,y-30),n,tone,SUB)
    for sy in (5,13,21):stroke(d,((x-17,y+sy),(x+19,y+sy)),SOFT,2)
    if tx:
        for r in (16,24,32):d.arc((x-19-r,y-77-r,x-19+r,y-77+r),290,350,fill=tone,width=2)

def badge(d,x,y,label,tone=TEAL):
    rect(d,(x-76,y-23,x+76,y+23),INK,tone,10)
    d.text((x,y),label,anchor='mm',font=TAG,fill=tone)

def canopy(d,x,y):
    d.polygon([(x-53,y+3),(x,y-35),(x+53,y+3)],fill=RED,outline=LIGHT,width=2)
    stroke(d,((x-43,y+4),(x-43,y+44),(x+44,y+44),(x+44,y+4)),SOFT,3)
    stroke(d,((x,y-35),(x,y+4)),YELLOW,2)

def gate(d,x,y,closed=False):
    for dx in (-44,44):rect(d,(x+dx-6,y-40,x+dx+7,y+47),BLUE,SOFT,3)
    if closed:
        rect(d,(x-47,y-17,x+46,y+1),RED,INK,3)
        for dx in (-29,-8,15,36):stroke(d,((x+dx-6,y-15),(x+dx+3,y-2)),YELLOW,3)
    else:stroke(d,((x-36,y+40),(x+36,y+40)),TEAL,3)

def person(d,x,y,col=TEAL,gesture=False):
    d.ellipse((x-19,y-71,x+19,y-32),fill='#c68568',outline=INK,width=2)
    d.pieslice((x-22,y-78,x+23,y-30),180,360,fill='#304256')
    rect(d,(x-29,y-31,x+29,y+50),col,INK,13)
    if gesture:
        stroke(d,((x+19,y-17),(x+66,y-26),(x+76,y-61)),col,12)
        rect(d,(x+69,y-82,x+86,y-55),'#c68568',INK,6)

def wristband(d,x,y,s=1):
    def b(a):return tuple(int((x if i%2==0 else y)+q*s) for i,q in enumerate(a))
    d.ellipse(b((-65,-19,66,35)),fill=BLUE,outline=TEAL,width=7)
    rect(d,b((-25,5,28,32)),TEAL,INK,8)
    for o in (-11,-3,4):d.ellipse(b((o,15,o+3,18)),fill=INK)

def base(k):
    im=Image.new('RGB',(W,H));d=ImageDraw.Draw(im);rng=Random(117)
    for y in range(H):d.line((0,y,W,y),fill=(15+y//28,38+y//22,49+y//20))
    for x in range(20,W-12,25):
        for y in range(101,289,24):
            if rng.random()>.1:d.ellipse((x,y,x+1,y+1),fill='#38606a')
    d.rounded_rectangle((14,14,706,306),17,outline='#467681',width=2)
    title,sub={
     'cover':('FESTIVAL RADIO','ASKED TO  /  TOLD TO  /  TOLD NOT TO'),
     'desk':('THE VOLUNTEER DESK','ONE REQUEST. ONE INSTRUCTION. ONE STATUS.'),
     'ask':('ASKED BEN TO BRING','PERSON + ACTION: NOT A CONFIRMATION'),
     'tell':('TOLD US TO SWITCH','KEEP THE TEAM IN THE MESSAGE'),
     'negative':('TOLD US NOT TO OPEN','KEEP NOT IN FRONT OF TO'),
     'said':('SAID IT WAS CLOSED','A REPORT, NOT A COMMAND'),
     'check':('A RADIO CHECK','ONE SENDS, ONE CONFIRMS'),
     'wristband':('A WRISTBAND','SHOW IT AT THE GATE'),
     'side':('A SIDE ENTRANCE','NEXT TO THE VOLUNTEER TENT'),
     'switch':('TO SWITCH CHANNELS','THE DISPLAY CHANGES TO 02'),
     'standby':('TO STAND BY','WAIT FOR THE NEXT MESSAGE'),
     'signal':('A HAND SIGNAL','A VISIBLE SIGNAL WITHOUT SPEECH'),
     'relay':('FROM REQUEST TO REPORT','SPEAKER  /  RECIPIENT  /  ACTION'),
     'keep-not':('KEEP THE NEGATIVE','SPEAKER  /  RECIPIENT  /  NOT TO OPEN'),
    }[k]
    txt(d,(34,24),title,LIGHT,HEAD);txt(d,(36,66),sub,SOFT,SUB)
    return im,d

def render(k,t=1):
    im,d=base(k)
    if k=='cover':
        canopy(d,150,171);canopy(d,562,177);gate(d,572,230,True)
        radio(d,350,212,'02',TEAL,True)
        arrow(d,(208,251),(312,251));arrow(d,(387,251),(508,251))
    elif k=='desk':
        canopy(d,346,176);person(d,205,214,YELLOW);person(d,506,214,TEAL)
        radio(d,298,237)
        rect(d,(368,218,459,276),YELLOW,INK,6)
        stroke(d,((369,234),(458,234)),INK,2)
        wristband(d,414,231,.51)
    elif k in ('ask','relay'):
        person(d,118,215,YELLOW);person(d,599,215,TEAL)
        arrow(d,(173,216),(546,216))
        wristband(d,323 if k=='ask' else 207+292*t,180,.72)
        badge(d,133,271,'MINA',YELLOW);badge(d,583,271,'BEN')
    elif k=='tell':
        radio(d,175,215,'01',YELLOW,True);arrow(d,(224,212),(320,212))
        for x in (367,484,599): radio(d,x,216,'02',TEAL)
    elif k in ('negative','keep-not'):
        gate(d,543,207,True)
        badge(d,202,203,'US',YELLOW);badge(d,523,270,'CLOSED',RED)
        if k=='keep-not':
            d.ellipse((264,164,318,218),fill=RED)
            txt(d,(273,181),'NOT',INK,SUB);arrow(d,(333,192),(477,192))
            d.ellipse((333+111*t,191,345+111*t,203),fill=YELLOW)
        else:
            arrow(d,(295,207),(473,207),RED);badge(d,358,270,'NOT TO',RED)
    elif k=='said':
        gate(d,350,189,True);badge(d,350,271,'STATUS',SOFT)
        for i in range(3):stroke(d,((115,175+i*13),(239,175+i*13)),SOFT,2)
    elif k=='check':
        radio(d,183,218,'TX',YELLOW,True);radio(d,536,218,'RX',TEAL)
        arrow(d,(243,215),(459,215));badge(d,356,270,'LOUD & CLEAR')
    elif k=='wristband':
        rect(d,(175,183,580,252),'#c68568',LIGHT,33)
        wristband(d,349,182,1.38);arrow(d,(333,127),(348,153))
    elif k=='side':
        rect(d,(185,135,544,271),BLUE,SOFT,10);canopy(d,345,184);gate(d,542,218)
        arrow(d,(621,218),(580,218));badge(d,609,137,'SIDE')
    elif k=='switch':
        radio(d,201,217,'01',YELLOW);radio(d,515,217,'02',TEAL)
        arrow(d,(267,204),(450,204));badge(d,362,267,'CHANNEL')
    elif k=='standby':
        person(d,229,207,YELLOW);radio(d,365,232,'02')
        d.arc((461,154,565,259),0,292,fill=SOFT,width=4)
        stroke(d,((513,175),(513,205),(531,219)),YELLOW,4)
    else:
        person(d,208,216,YELLOW,True);person(d,527,216,TEAL)
        stroke(d,((297,148),(414,148)),SOFT,2);arrow(d,(421,148),(488,174))
    return im

NAMES=('cover','desk','ask','tell','negative','said','check','wristband','side','switch','standby','signal','relay','keep-not')
for name in NAMES:
    render(name).save(OUT/f'{name}.webp',quality=83,method=6)
for name in ('relay','keep-not'):
    frames=[render(name,.5-.5*cos(pi*i/9)).resize((414,184),Image.Resampling.LANCZOS).quantize(colors=64) for i in range(10)]
    frames[0].save(OUT/f'{name}.gif',save_all=True,append_images=frames[1:],
                   duration=[320]+[100]*8+[480],loop=0,optimize=True,disposal=1)
