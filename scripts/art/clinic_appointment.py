"""Original editorial calendar artwork for the Maple Clinic chapter."""
from functools import lru_cache
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parents[2] / 'web/public/art/clinic-appointment'
OUT.mkdir(parents=True, exist_ok=True)
BG, INK, MUTED, PAPER, GREEN, ORANGE, LIGHT = '#142631','#f5f4e9','#bacbd0','#273d4b','#a4e7ba','#ffc791','#d6e7e3'
@lru_cache
def font(n, bold=False):
    family = 'DejaVuSans-Bold' if bold else 'DejaVuSans'
    return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/'+family+'.ttf', n)

def text(d, xy, label, n=23, color=INK, bold=False):
    d.text(xy,label,fill=color,font=font(n,bold))

def block(d, coords, fill=PAPER, outline=None, r=15):
    d.rounded_rectangle(coords,r,fill,outline,width=2)

def arrow(d,x1,x2,y,c=GREEN):
    d.line((x1,y,x2,y),c,4)
    d.line([(x2-11,y-8),(x2,y),(x2-11,y+8)],c,4,joint='curve')

def check(d,x,y,c=GREEN):
    d.line([(x-13,y),(x-3,y+10),(x+15,y-12)],c,5,joint='curve')

def calendar(d,x,y,day,time,caption,selected=True,w=154):
    c=GREEN if selected else ORANGE
    block(d,(x,y,x+w,y+109),outline=c)
    text(d,(x+14,y+12),day,16,MUTED,True)
    text(d,(x+14,y+32),time,29,INK,True)
    text(d,(x+14,y+76),caption,12,c,True)

def figure(d,x,y,skin,coat):
    d.ellipse((x-18,y-31,x+18,y+12),skin)
    d.pieslice((x-20,y-34,x+19,y+15),180,343,fill='#30414d')
    block(d,(x-37,y+9,x+37,y+88),coat,r=22)

def room(d):
    block(d,(22,86,377,262),'#304a55')
    block(d,(44,106,144,210),'#afceca')
    d.line((94,109,94,207),'#85a9a8',3);d.line((46,159,142,159),'#85a9a8',3)
    for x,y,r in [(63,195,20),(110,185,26)]:
        d.ellipse((x-r,y-r,x+r,y+r),'#749e8b')
    figure(d,213,145,'#d8a384','#477b7d')
    figure(d,309,154,'#a86b4f','#d48363')
    block(d,(153,224,368,248),'#ac7958')
    block(d,(223,188,268,223),'#183644',LIGHT,5)
    d.line((244,220,244,228),LIGHT,3)

TITLES={
 'cover':('MAPLE CLINIC','A phone call turns an old booking into a new one'),
 'reception':('RECEPTION','One person asks; the other checks the calendar'),
 'calendar':('RESCHEDULE ≠ CANCEL','Move the old booking only when the new slot is agreed'),
 'readback':('PROPOSED → CONFIRMED','Repeat both day and time after the reply'),
 'appointment':('APPOINTMENT','An agreed time and date'),
 'reschedule':('RESCHEDULE','Same visit, different time'),
 'slot':('TIME SLOT','One interval in a busy calendar'),
 'list':('CANCELLATION LIST','A request for a call, not a booking'),
 'works':('DOES THAT WORK FOR YOU?','Compare the offer with your own calendar'),
 'confirm':('CONFIRM THE TIME','Compare the calendar and the message'),
 'request':('COULD I + BASE VERB','A polite request without to'),
 'on-at':('ON + DAY   |   AT + TIME','Choose the calendar day, then the clock time'),
 'agreement':('NOT YET CONFIRMED','A proposal is not an agreed visit'),
}

def scene(key,t=1):
    im=Image.new('RGB',(720,320),BG);d=ImageDraw.Draw(im)
    for x in range(18,710,16):
        for y in range(84,292,18):
            if (x+2*y)%5<2: d.ellipse((x,y,x+1,y+1),'#4a6670')
    text(d,(30,18),TITLES[key][0],29,INK,True)
    text(d,(32,55),TITLES[key][1],14,MUTED)
    if key in ('cover','reception'):
        room(d)
        calendar(d,409,91,'TUE','09:00','CURRENT',False,256)
        block(d,(409,213,665,263),'#404e45',GREEN)
        text(d,(424,227),'THU  15:30  •  OFFER',20,GREEN,True)
    elif key in ('calendar','reschedule'):
        calendar(d,56,125,'TUE','09:00','OLD',False)
        calendar(d,487,125,'THU','15:30','NEW')
        arrow(d,224,471,173)
        x=int(230+197*t)
        block(d,(x,128,x+63,161),'#406762',GREEN,7)
        text(d,(x+9,135),'VISIT',13,GREEN,True)
    elif key=='appointment':
        calendar(d,130,104,'TUE','09:00','BOOKED',True,220)
        block(d,(395,111,574,218),'#294d49',GREEN)
        check(d,485,158);text(d,(429,185),'CONFIRMED',15,GREEN,True)
    elif key=='slot':
        for i,(h,status) in enumerate([('14:30','BOOKED'),('15:00','BOOKED'),('15:30','FREE')]):
            calendar(d,73+i*188,117,'THU',h,status,i==2)
    elif key=='list':
        calendar(d,51,118,'THU','14:30','CANCELLED',False)
        arrow(d,218,333,170)
        block(d,(354,116,655,231),'#294d49',GREEN)
        text(d,(373,134),'CALL WHEN FREE',22,GREEN,True)
        text(d,(373,179),'Next: Jem / Mae',22,LIGHT)
    elif key=='works':
        calendar(d,74,115,'THU','15:30','OFFER',False,205)
        arrow(d,298,403,165)
        calendar(d,421,115,'THU','15:30','I CAN COME',True,215)
    elif key in ('confirm','readback','agreement'):
        calendar(d,70,125,'THU','15:30','PROPOSED' if key=='agreement' or t<.50 else 'BOOKED',key!='agreement' and t>=.50,214)
        arrow(d,302,406,174,ORANGE if key=='agreement' or t<.50 else GREEN)
        block(d,(428,125,652,233),outline=ORANGE if key=='agreement' or t<.50 else GREEN)
        text(d,(446,142),'REPLY',16,MUTED,True)
        text(d,(446,172),'Still waiting' if key=='agreement' or t<.50 else 'Thursday, 15:30',18,INK,True)
        if key=='readback' and t<.50:
            d.ellipse((321+int(120*t),162,331+int(120*t),172),ORANGE)
        if key!='agreement' and t>=.50: check(d,552,211)
    elif key=='request':
        for x,w,s,c in [(51,155,'Could I',GREEN),(222,206,'reschedule',ORANGE),(444,222,'my appointment?',LIGHT)]:
            block(d,(x,132,x+w,211),outline=c)
            text(d,(x+14,156),s,21,c,True)
    else:
        calendar(d,70,117,'ON','THU','DAY',True,216);arrow(d,312,401,165)
        calendar(d,430,117,'AT','15:30','CLOCK TIME',False,212)
    text(d,(30,285),'ENGBOOK  /  SPEAKING PRACTICE',12,MUTED,True)
    return im

for key in TITLES:
    scene(key).save(OUT/(key+'.webp'),quality=86,method=6)
    if key in ('calendar','readback'):
        frames=[scene(key,t/11).quantize(colors=54) for t in range(12)]
        frames[0].save(OUT/(key+'.gif'),save_all=True,append_images=frames[1:],duration=[180]+[89]*10+[570],loop=0, optimize=True)
