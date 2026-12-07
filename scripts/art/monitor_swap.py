"""Original teal-and-amber workshop illustrations for the monitor lesson."""

from math import cos, pi
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT=Path(__file__).resolve().parents[2]/'web/public/art/monitor-swap'
OUT.mkdir(parents=True,exist_ok=True)
W,H=720,320
INK='#172036'; PAPER='#e5f2e9'; AQUA='#86d4bf'; SKY='#80a9cf'
GOLD='#efc675'; PURPLE='#c191bd'; DARK='#20253c'
T=ImageFont.load_default(30); S=ImageFont.load_default(16); M=ImageFont.load_default(19)

def text(d,xy,s,c=PAPER,f=M): d.text(xy,s,fill=c,font=f)
def box(d,b,c,edge=None,r=9): d.rounded_rectangle(b,r,fill=c,outline=edge,width=2)
def line(d,xy,c,n=3): d.line(xy,fill=c,width=n,joint='curve')
def beam(d,a,b,c=AQUA):
    line(d,(a,b),c,3)
    for dlt in (-6,6): line(d,(b,(b[0]-11,b[1]+dlt)),c,3)
def label(d,x,y,s,c=AQUA):
    box(d,(x-80,y-19,x+80,y+19),INK,c,5)
    d.text((x,y),s,fill=c,font=S,anchor='mm')
def display(d,x,y,mode=0,n=1):
    def b(a):return tuple(int((x if i%2==0 else y)+j*n) for i,j in enumerate(a))
    box(d,b((-100,-59,100,57)),DARK,SKY,11)
    box(d,b((-88,-46,88,41)),['#537969','#889e9b','#726589'][mode%3],PAPER,4)
    if mode!=1:
        for j,col in enumerate((AQUA,GOLD,PURPLE,SKY)):d.rectangle(b((-76+j*38,-29,-44+j*38,24)),fill=col)
    else:
        d.rectangle(b((14,-15,19,-10)),fill=INK)
    box(d,b((-9,56,9,89)),SKY,INK,4)
    box(d,b((-39,87,39,97)),SKY,INK,5)
def person(d,x,y,c=AQUA):
    d.ellipse((x-21,y-66,x+21,y-23),fill='#bb8163',outline=INK,width=2)
    d.pieslice((x-23,y-72,x+24,y-26),180,360,fill=DARK)
    box(d,(x-36,y-23,x+36,y+47),c,INK,14)
    line(d,((x-16,y-20),(x,y-6),(x+16,y-20)),PAPER,2)
def carton(d,x,y,closed=True):
    box(d,(x-69,y-40,x+69,y+47),'#a77a58',GOLD,6)
    if closed: line(d,((x-61,y-23),(x+62,y-23)),PAPER,4)
    else:
        d.polygon([(x-66,y-37),(x-88,y-65),(x+76,y-65),(x+65,y-37)],fill='#5a3f4a',outline=GOLD,width=2)
    line(d,((x,y-12),(x,y+43)),INK,2)
    box(d,(x+16,y+3,x+53,y+25),PAPER,None,3)

TITLES={
 'cover':('MONITOR SWAP','LOOK CLOSELY BEFORE YOU DECIDE'),
 'desk':('CHECK IT AT THE COUNTER','SCREEN  /  STAND  /  POWER'),
 'self':('I’D RATHER TEST IT','THE SPEAKER DOES THE TEST'),
 'other':('I’D RATHER YOU SENT IT','THE SELLER DOES THE ACTION'),
 'negative':('I’D RATHER YOU DIDN’T','KEEP THE SCREEN UNPACKED'),
 'prefer':('I’D PREFER TO COLLECT IT','TWO STRUCTURES, ONE PLAN'),
 'pixel':('A DEAD PIXEL','ONE DARK POINT ON A LIT FIELD'),
 'power':('A POWER BRICK','POWER BETWEEN THE SOCKET AND DISPLAY'),
 'stand':('AN ADJUSTABLE STAND','MOVE THE SCREEN, KEEP THE BASE'),
 'port':('AN INPUT PORT','VIDEO SIGNAL GOES INTO THE DISPLAY'),
 'pattern':('A TEST PATTERN','ONE COLOUR OR A CHECKERBOARD'),
 'pickup':('TO PICK IT UP','COLLECT IT IN PERSON'),
 'switch-actor':('WHO DOES THE ACTION?','I TEST  /  YOU SEND'),
 'pixel-check':('LOOK ACROSS TEST FIELDS','ONE POINT DOES NOT LIGHT UP'),
}

def render(k,t=1):
    im=Image.new('RGB',(W,H));d=ImageDraw.Draw(im)
    for y in range(H):d.line((0,y,W,y),fill=(24+y//40,28+y//24,48+y//15))
    for x in range(17,706,24):
        for y in range(97,304,24): d.point((x,y),fill='#4e4d6d')
    box(d,(12,12,708,308),None,'#575878',16)
    text(d,(33,25),TITLES[k][0],PAPER,T);text(d,(36,67),TITLES[k][1],GOLD,S)
    if k in ('cover','desk'):
        line(d,((69,257),(650,257)),GOLD,5)
        display(d,337,170,0,1.16); person(d,133,212,GOLD);person(d,573,219,AQUA)
        box(d,(468,239,522,254),DARK,SKY,3)
    elif k in ('self','other','switch-actor'):
        person(d,130,209,GOLD);person(d,589,209,AQUA);display(d,358,194,0,.78)
        xpos=229 if k=='self' else 494 if k=='other' else 229+265*t
        d.ellipse((xpos-12,231,xpos+12,255),fill=PURPLE,outline=PAPER,width=2)
        label(d,128,275,'BUYER',GOLD);label(d,591,275,'SELLER')
    elif k=='negative':
        display(d,256,186,0,.95);carton(d,522,218,False)
        d.ellipse((383,170,424,210),outline=PURPLE,width=4);line(d,((390,201),(417,178)),PURPLE,5)
    elif k=='prefer':
        label(d,126,163,'RATHER',GOLD);label(d,126,239,'PREFER TO',PURPLE)
        beam(d,(207,163),(444,196),GOLD);beam(d,(207,239),(444,205),PURPLE)
        carton(d,572,207);label(d,573,277,'TOMORROW')
    elif k in ('pixel','pixel-check'):
        box(d,(113,118,607,275),DARK,SKY,14)
        q=round(t*27)
        c=(97+q*5,130+q*3,151-q)
        d.rectangle((139,139,580,252),fill=c)
        d.rectangle((349,194,360,205),fill=INK)
        d.ellipse((321,170,390,230),outline=GOLD,width=4)
        beam(d,(267,207),(312,203),GOLD)
    elif k=='power':
        line(d,((110,202),(252,202),(252,168),(308,168)),SKY,8)
        box(d,(302,151,451,223),DARK,PAPER,10)
        line(d,((450,187),(521,187),(521,244),(602,244)),SKY,8)
        box(d,(96,186,121,217),GOLD,INK,4)
        for x in (100,115): line(d,((x,179),(x,188)),GOLD,3)
    elif k=='stand':
        display(d,253,177,0,.81);display(d,461,210,0,.81)
        line(d,((352,162),(352,251)),PURPLE,4)
        d.polygon([(352,145),(343,165),(361,165)],fill=PURPLE)
        d.polygon([(352,265),(343,247),(361,247)],fill=PURPLE)
    elif k=='port':
        box(d,(137,138,577,255),DARK,SKY,14)
        for x in (196,290,386):box(d,(x,176,x+68,212),INK,SKY,4)
        box(d,(279,165,372,222),None,GOLD,9);beam(d,(143,194),(265,194))
        text(d,(288,231),'VIDEO IN',GOLD,S)
    elif k=='pattern':
        display(d,210,188,1,1);display(d,509,188,1,1)
        for x in range(5):
            for y in range(3):d.rectangle((440+x*27,149+y*24,467+x*27,174+y*24),fill=PAPER if (x+y)%2==0 else INK)
    else:
        carton(d,365,205);person(d,169,209,GOLD);person(d,560,211,AQUA);beam(d,(436,216),(510,216))
    return im

for name in TITLES:
    render(name).save(OUT/f'{name}.webp',quality=84,method=6)
for name in ('switch-actor','pixel-check'):
    frames=[render(name,.5-.5*cos(pi*i/9)).resize((420,186),Image.Resampling.LANCZOS).quantize(colors=64) for i in range(10)]
    frames[0].save(OUT/f'{name}.gif',save_all=True,append_images=frames[1:],duration=[280]+[100]*8+[480],loop=0,optimize=True,disposal=1)
