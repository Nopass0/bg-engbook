"""Original terracotta/olive kitchen lesson atlas; two instructional GIFs."""
from pathlib import Path
from random import Random
from PIL import Image,ImageDraw,ImageFont
out=Path(__file__).resolve().parents[2]/'web/public/art/community-kitchen'
out.mkdir(parents=True,exist_ok=True)
CREAM='#fff2ce'; INK='#322925'; OLIVE='#455d46'; TOMATO='#aa432c'; GOLD='#df9b49'; TEAL='#355953'

def draw(kind,stage=0):
    im=Image.new('RGB',(720,320))
    d=ImageDraw.Draw(im)
    for y in range(320):
        q=y/320; d.line((0,y,720,y),fill=(int(250-16*q),int(235-35*q),int(196-47*q)))
    rnd=Random(224)
    for _ in range(3300):d.point((rnd.randrange(720),rnd.randrange(320)),fill=rnd.choice(['#eddbab','#f2e2b8','#f7ebcc','#e3c594']))
    sans='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
    serif='/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf'
    def text(x,y,s,n,c=INK,sf=False):d.text((x,y),s,font=ImageFont.truetype(serif if sf else sans,n),fill=c)
    def box(x,y,w,h,c,r=13,line=None):d.rounded_rectangle((x,y,x+w,y+h),radius=r,fill=c,outline=line,width=2)
    def oval(x,y,w,h,c,z=None):d.ellipse((x,y,x+w,y+h),fill=c,outline=z,width=2)
    def line(points,c=INK,w=3):d.line(points,fill=c,width=w,joint='curve')
    def label(x,y,w,s,c=TEAL):
        box(x,y,w,37,c,9);text(x+10,y+9,s,16,CREAM)
    def header(n,title,k):
        box(39,21,45,40,TOMATO,7);text(49,27,n,20,CREAM);text(99,19,title,30,INK,True);text(101,61,k,12,TEAL);line((37,87,683,87),'#a1744f',1)
    def table():
        box(54,231,612,53,'#985e43',9);line((58,242,664,242),'#bb8459',2)
    def bowl(x,y,w=100,h=42,q=True):
        oval(x-7,y+h-4,w+14,13,'#b48b63')
        d.polygon([(x,y+8),(x+w,y+8),(x+w*.83,y+h),(x+w*.17,y+h)],fill='#e2a24d')
        oval(x,y,w,25,CREAM,INK)
        if q:
            oval(x+7,y+4,w-14,17,'#b95d33')
            for a,b in [(14,8),(26,12),(38,7),(54,15),(66,8),(74,12),(81,6)]:
                if a<w-12:oval(x+a,y+b,5,4,'#f2b766')
        line((x+w*.18,y+h-4,x+w*.82,y+h-4),'#934f35',2)
    def cup(x,y,color=TEAL):
        d.polygon([(x,y),(x+47,y),(x+40,y+57),(x+7,y+57)],fill=color);oval(x,y-3,47,13,CREAM,INK)
        line((x+7,y+35,x+40,y+35),'#b2b99a',3)
    def pot(x,y,w=154,h=78,c=TEAL):
        oval(x-13,y+h-8,w+30,21,'#b58a63');box(x-14,y+25,29,21,c,6,INK);box(x+w-14,y+25,29,21,c,6,INK)
        box(x,y+1,w,h,c,20,INK);oval(x,y-6,w,29,'#c5b58c',INK);oval(x+11,y-1,w-22,18,'#965338')
        for k in range(3):d.arc((x+w*.29+k*20,y-32,x+w*.29+k*20+20,y+14),140,260,fill=CREAM,width=3)
    def tray(x,y,w=220,filled=3,k=100):
        box(x-20,y+16,31,20,TEAL,6,INK);box(x+w-11,y+16,31,20,TEAL,6,INK)
        box(x,y,w,66,'#777c5c',12,INK);box(x+8,y+8,w-16,50,'#a0a485',9)
        for i in range(filled):bowl(int(x+18+i*(w-25)/3),y+10,int(min(k,w/3-9)),27)
    def arrow(x,y,X,Y,col=TEAL):
        import math
        line((x,y,X,Y),col,4); a=math.atan2(Y-y,X-x)
        d.polygon([(X,Y),(X-14*math.cos(a-.46),Y-14*math.sin(a-.46)),(X-14*math.cos(a+.46),Y-14*math.sin(a+.46))],fill=col)
    if kind=='cover':
        header('01','The community kitchen','AFTER THE DOORS OPEN')
        for x in [50,470]:
            box(x,103,194,107,'#a98c62',5);line((x+6,159,x+188,159),INK,2)
            for i in range(3):cup(x+18+56*i,112,OLIVE)
        box(257,105,205,92,TEAL,8,INK);text(280,125,'DINNER',40,CREAM,True);text(281,174,'VOLUNTEER SERVICE',14,CREAM)
        table();pot(105,191,128,68,TEAL);tray(404,183,200);label(276,247,158,'SERVING NOW',TOMATO)
    elif kind=='counter':
        header('02','The service counter','BOWLS FIRST / CUPS IN RESERVE');table()
        bowl(110,173,95,63);bowl(225,167,95,63)
        for x in (425,494,563):cup(x,177)
        label(121,260,172,'READY BOWLS',TEAL);label(428,260,167,'SPARE CUPS',TOMATO)
    elif kind=='backup':
        header('03','A backup batch','PREPARED IF THE FIRST ONE RUNS OUT');table()
        pot(124,134,177,85,TOMATO);pot(425,134,177,85,OLIVE)
        label(124,256,177,'FIRST BATCH',TOMATO);label(413,256,202,'BACKUP BATCH')
    elif kind=='dish-up':
        header('04','Dish up','MOVE PORTIONS FROM POT TO BOWLS');table();pot(86,161,163,78)
        line((186,155,353,116),'#78685d',11);oval(152,140,74,28,TOMATO,INK)
        arrow(298,157,369,178,TOMATO)
        for x in (372,469,561):bowl(x,199,64,35,x==372)
    elif kind=='set-aside':
        header('05','Set aside a portion','KEEP ONE FOR THE LATE VOLUNTEER');table()
        for x in (91,180,270):bowl(x,167,80,45)
        arrow(379,186,470,186,TOMATO);bowl(488,170,126,53)
        label(482,244,162,'RESERVED',TOMATO)
    elif kind=='tray':
        header('06','A serving tray','HANDLES / BOWLS / COUNTER');tray(151,141,426,3)
        line((127,167,84,224),TEAL,3);line((599,167,646,224),TEAL,3);label(45,229,120,'HANDLE');label(552,229,124,'HANDLE')
    elif kind=='run-short':
        header('07','Run short','TWO BOWLS FOR FOUR PLACES')
        for i in range(4):
            x=88+143*i;box(x,152,115,93,'#ecdbad',12,'#bb8d64')
            if i<2:bowl(x+14,168,88,48)
            else:line((x+45,180,x+70,209),TOMATO,4);line((x+70,180,x+45,209),TOMATO,4)
        label(241,264,242,'2 AVAILABLE / 4 NEEDED',TOMATO)
    elif kind=='make-do':
        header('08','Make do with cups','THE AVAILABLE CONTAINERS ARE ENOUGH');bowl(114,168,110,49,False)
        arrow(244,197,365,197,TOMATO)
        for x in (390,480,570):cup(x,175)
        label(379,249,245,'SERVICE CAN CONTINUE')
    elif kind in ('fact','service'):
        header('09','Even though: already true','THE TRAY IS LATE; THE FIRST BATCH IS SERVED')
        box(60,130,200,128,'#eac89a',13);text(78,145,'EXTRA TRAY',17);text(78,185,'LATE',37,TOMATO,True)
        arrow(270,192,371,192,TOMATO)
        tray(393,163,238,3 if kind=='fact' else min(3,(stage+1)//2))
        label(405,243,224,'SERVING ANYWAY',OLIVE)
    elif kind in ('stable','fork','gate','contingency'):
        title,subtitle={
        'stable':('Even if: same plan','THE RESULT DOES NOT CHANGE'),'fork':('Two possible situations','THE SAME SERVICE PLAN WINS'),
        'gate':('Only if: a requirement','WITHOUT PLATES DESSERT STAYS BACK'),
        'contingency':('If: a contingency','ONE BRANCH USES AN ALTERNATIVE')
        }[kind];header('10',title,subtitle)
        label(50,130,197,'ENOUGH BOWLS');label(50,231,197,'NOT ENOUGH',TOMATO)
        if kind in ('stable','fork'):
            box(505,152,150,86,OLIVE,14);text(519,174,'KEEP',20,CREAM);text(519,201,'SERVING',20,CREAM)
            arrow(250,146,502,186,TEAL);arrow(250,249,502,204,TOMATO)
            if kind=='fork':
                t=stage%5/4; upper=stage<5
                x=250+(501-250)*t;y=(146+(186-146)*t) if upper else (249+(204-249)*t)
                oval(x-8,y-8,16,16,GOLD,INK)
        else:
            cap=('DESSERT','NO DESSERT') if kind=='gate' else ('USE BOWLS','USE CUPS')
            arrow(251,150,442,150);arrow(251,249,442,249,TOMATO)
            label(447,130,203,cap[0],OLIVE);label(447,230,203,cap[1],TOMATO)
    return im
names=['cover','counter','backup','dish-up','set-aside','tray','run-short','make-do','fact','service','stable','fork','gate','contingency']
for n in names: draw(n,8).save(out/(n+'.webp'),'WEBP',quality=86,method=6)
for n,steps,ms in [('fork',range(10),[510]+[125]*3+[420]+[510]+[125]*3+[620]),('service',[0,1,3,5,6],[550,210,230,370,1200])]:
    frames=[draw(n,j).quantize(colors=78) for j in steps]
    frames[0].save(out/(n+'.gif'),save_all=True,append_images=frames[1:],loop=0,duration=ms,optimize=True)
