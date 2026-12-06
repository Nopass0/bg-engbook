"""Original Lantern Trail board illustrations. Render with Pillow 13.0.0."""
from math import sin, cos, pi
from random import Random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parents[2] / "web/public/art/lantern-trail"
OUT.mkdir(parents=True, exist_ok=True)
W,H=720,320
INK="#101f37"; TEAL="#6ee2bf"; GOLD="#ffd467"; RED="#ff897b"; IVORY="#fff2cf"; BLUE="#44799f"
def font(n):
    return ImageFont.load_default(size=n)
def box(d,b,fill,outline=None,r=12):
    d.rounded_rectangle(b,radius=r,fill=fill,outline=outline,width=2)
def words(d,xy,s,n=22,c=IVORY):
    d.text(xy,s,font=font(n),fill=c)
def line(d,points,c=GOLD,n=4):
    d.line(points,fill=c,width=n,joint="curve")
def pieces(d,x,y,c=TEAL):
    d.ellipse((x-24,y+11,x+24,y+28),fill="#0b1a29")
    d.ellipse((x-21,y+6,x+21,y+23),fill=c,outline=INK,width=2)
    d.polygon([(x-16,y+11),(x-10,y-10),(x+10,y-10),(x+16,y+11)],fill=c)
    d.ellipse((x-12,y-22,x+12,y+2),fill=c,outline=INK,width=2)
    d.arc((x-7,y-18,x+7,y-4),195,285,fill=IVORY,width=2)
def token(d,x,y,s=1):
    r=int(28*s)
    d.ellipse((x-r,y-r+5,x+r,y+r+5),fill="#84442c",outline=INK,width=3)
    d.ellipse((x-r,y-r,x+r,y+r),fill=GOLD,outline=INK,width=3)
    d.ellipse((x-r+6,y-r+6,x+r-6,y+r-6),outline="#ae6739",width=2)
    box(d,(x-9,y-9,x+9,y+11),"#c67e3e",INK,3)
    line(d,[(x-4,y-10),(x-4,y-15),(x+4,y-15),(x+4,y-10)],INK,2)
    d.ellipse((x-3,y-4,x+3,y+4),fill=IVORY)
def card(d,x,y,face=False):
    box(d,(x,y,x+84,y+112),IVORY if face else "#30486c",INK,9)
    box(d,(x+8,y+8,x+76,y+104),"#dfbf84" if face else "#385886","#729cb0",6)
    d.polygon([(x+42,y+24),(x+64,y+56),(x+42,y+88),(x+20,y+56)],outline="#eccd86",width=3)
    if face: words(d,(x+20,y+44),"1",28,INK)
def arrow(d,a,b,c=GOLD):
    from math import atan2
    angle=atan2(b[1]-a[1],b[0]-a[0]); line(d,[a,b],c,5)
    d.polygon([b,(b[0]-14*cos(angle-.55),b[1]-14*sin(angle-.55)),(b[0]-14*cos(angle+.55),b[1]-14*sin(angle+.55))],fill=c)
def pine(d,x,y,size):
    for u in [0,7,13]:
        d.polygon([(x,y-size+u),(x-size*.38,y+u),(x+size*.38,y+u)],fill="#254654",outline="#213946")
def bg():
    im=Image.new("RGB",(W,H));d=ImageDraw.Draw(im)
    for y in range(H): d.line((0,y,W,y),fill=(17+y//16,30+y//12,50+y//14))
    r=Random(25)
    for _ in range(230):
        x,y=r.randrange(W),r.randrange(H);d.point((x,y),fill="#405874")
    box(d,(15,15,705,305),"#203752","#4e7590",15)
    return im,d
def title(d,m,s):
    words(d,(38,29),m,27);words(d,(40,63),s,15,"#b5cdd5")
def map_board(d,x=42,y=101,w=636,h=179):
    box(d,(x,y,x+w,y+h),"#4b655d","#91a48a",12)
    for i in range(12):
        a=x+16+(i*71)%(w-30); b=y+21+(i*43)%(h-35)
        pine(d,a,b,22+(i%3)*6)
    for u in range(4):
        line(d,[(x+w*.47+u*5,y),(x+w*.50+u*5,y+49),(x+w*.46+u*5,y+97),(x+w*.53+u*5,y+h)],"#639fc6",8)
    line(d,[(x+63,y+h-34),(x+139,y+67),(x+w*.46,y+58),(x+w*.61,y+57),(x+w-92,y+h-29)],"#b68d5c",15)
    for u in range(6):
        xx=x+int(w*.45)+u*13; line(d,[(xx,y+47),(xx+4,y+69)],"#ffdc8f",5)
    d.polygon([(x+w-107,y+h-31),(x+w-90,y+h-66),(x+w-71,y+h-31)],fill=GOLD,outline=INK)
    line(d,[(x+w-93,y+h-31),(x+w-89,y+h-44),(x+w-84,y+h-31)],INK,2)
def label(d,x,y,s,c):
    box(d,(x,y,x+195,y+31),INK,c,8);words(d,(x+10,y+5),s,17,c)
def render(k,t=7):
    im,d=bg()
    if k in ['cover','table','can','ban','crossing','shortcut']:
        headers={'cover':('LANTERN TRAIL','A COOPERATIVE BOARD GAME  /  THE RIVER MAP'),'table':('FIRST TURN','ONE CARD BEFORE YOUR PIECE MOVES'),'can':('CAN','PERMISSION  /  THE FOREST IS OPEN'),'ban':('MUST NOT','PROHIBITION  /  NO CROSSING WITHOUT THE BRIDGE'),'crossing':('THE RIVER','FOLLOW THE BRIDGE, NOT THE STRAIGHT LINE'),'shortcut':('A SHORTCUT','THE BRIDGE SAVES TWO SQUARES')}
        title(d,*headers[k]);map_board(d)
        if k=='table':
            for j in range(3):card(d,64+j*6,126-j*4)
            pieces(d,138,249);pieces(d,205,247,RED);token(d,603,150)
        elif k=='cover':
            pieces(d,111,235);pieces(d,172,170,RED);token(d,619,148)
        elif k=='can':
            arrow(d,(115,224),(176,177),TEAL);pieces(d,109,241);label(d,435,117,'FOREST: OPEN',TEAL)
        elif k=='ban':
            pieces(d,294,222);line(d,[(345,211),(383,247)],RED,7);line(d,[(383,211),(345,247)],RED,7);label(d,433,229,'NO CROSSING',RED)
        elif k=='crossing':
            pts=[(110,235),(135,208),(166,178),(208,161),(266,159),(320,159),(361,159),(400,158),(447,170),(505,201)]
            pieces(d,*pts[t],GOLD);line(d,[(341,221),(368,244)],RED,5);line(d,[(368,221),(341,244)],RED,5)
        else:
            arrow(d,(245,160),(457,160),TEAL);pieces(d,242,188);label(d,427,223,'SHORTER ROUTE',TEAL)
    elif k in ['choice','optional']:
        title(d,'DON’T HAVE TO','NO OBLIGATION  /  BOTH CHOICES ARE ALLOWED')
        box(d,(52,133,216,265),"#385970","#8eb8b0");token(d,132,196)
        box(d,(486,114,672,179),"#385970","#8eb8b0");words(d,(502,134),'KEEP TOKEN',20,TEAL)
        box(d,(486,218,672,283),"#664e48","#d4aa6e");words(d,(502,238),'OPEN CLUE',20,GOLD)
        for y,c in [(146,TEAL),(249,GOLD)]:
            arrow(d,(212,195),(466,y),c)
            if k=='choice':
                u=t/9; token(d,234+int(218*u),192+int((y-192)*u),.62)
    else:
        heads={'need':('HAVE TO','OBLIGATION  /  DRAW BEFORE MOVING'),'piece':('A GAME PIECE','ONE PLAYER, ONE PIECE'),'token':('A LANTERN TOKEN','SPEND ONE TO OPEN A CLUE'),'pile':('A DRAW PILE','TAKE THE TOP CARD, NOT THE BOTTOM ONE'),'skip':('SKIP A TURN','PLAY PASSES TO THE NEXT PLAYER'),'tie':('A TIE-BREAKER','TWO TEAMS FINISH TOGETHER  /  COUNT SPARE TOKENS')}
        title(d,*heads[k])
        if k in ['need','pile']:
            for j in range(5):card(d,139+j*5,150-j*5)
            arrow(d,(278,179),(427,179),TEAL);card(d,462,121,True)
            label(d,428,246,'TOP CARD',TEAL)
        elif k=='piece':
            for j in range(3):box(d,(151+141*j,151,271+141*j,259),"#415e68","#94b6a0")
            pieces(d,211,205);arrow(d,(265,201),(329,201),GOLD)
        elif k=='token':
            for i in range(3): token(d,190+i*53,193+i*9,1.1)
            arrow(d,(348,199),(470,199),TEAL); card(d,483,143,True)
        elif k=='skip':
            for i,c in enumerate([TEAL,RED,GOLD]):pieces(d,178+180*i,213,c)
            arrow(d,(188,165),(529,165),TEAL);line(d,[(338,231),(376,257)],RED,4);line(d,[(376,231),(338,257)],RED,4)
        else:
            for i,n in enumerate([2,1]):
                x=85+i*297;box(d,(x,120,x+249,265),"#385970","#7d9bad")
                words(d,(x+19,134),['TEAM A  /  2','TEAM B  /  1'][i],21);pieces(d,x+51,211,[TEAL,RED][i])
                for j in range(n):token(d,x+125+49*j,212,.7)
    return im
for name in ('cover','table','can','need','ban','optional','piece','token','pile','shortcut','skip','tie','crossing','choice'):
    render(name).save(OUT/f"{name}.webp", quality=84,method=6)
for name in ('crossing','choice'):
    frames=[render(name,i).resize((400,178),Image.Resampling.LANCZOS).quantize(colors=64) for i in range(10)]
    frames[0].save(OUT/f"{name}.gif",save_all=True,append_images=frames[1:],duration=[190]+[95]*8+[410],loop=0,optimize=True,disposal=1)
