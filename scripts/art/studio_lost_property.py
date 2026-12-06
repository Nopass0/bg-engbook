"""Original, reproducible 720x320 lesson art and two instructional motion cards."""
from pathlib import Path
from random import Random
from PIL import Image, ImageDraw, ImageFont

OUT=Path(__file__).resolve().parents[2]/'web/public/art/studio-lost-property'
OUT.mkdir(parents=True,exist_ok=True)
NAVY='#263b42'; PAPER='#fff7e2'; TURQ='#397874'; YELLOW='#f4c456'; RED='#bf624d'; BLUE='#426f9e'
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
SERIF='/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf'

def draw(name,step=0):
    art=Image.new('RGB',(720,320),'#e8d1a9'); d=ImageDraw.Draw(art)
    for y in range(320):
        k=y/320; d.line((0,y,720,y),fill=(int(247-27*k),int(233-41*k),int(199-54*k)))
    rnd=Random(36); specks=['#dbbf93','#ead4ad','#f7e7c6','#f4dfb9']
    for _ in range(2400):
        x=rnd.randrange(720);y=rnd.randrange(320);d.point((x,y),fill=rnd.choice(specks))
    rect=lambda box,fill,r=12,outline=None:d.rounded_rectangle(box,radius=r,fill=fill,outline=outline,width=2)
    def text(x,y,s,size=20,c=NAVY,serif=False):
        d.text((x,y),s,font=ImageFont.truetype(SERIF if serif else FONT,size),fill=c)
    def line(points,fill=NAVY,width=3):d.line(points,fill=fill,width=width,joint='curve')
    def oval(b,fill,outline=None):d.ellipse(b,fill=fill,outline=outline,width=2)
    def label(x,y,w,s,c=TURQ):
        rect((x,y,x+w,y+39),c,12);text(x+12,y+8,s,16,PAPER)
    def top(num,title,sub):
        label(33,27,45,num);text(95,22,title,29,NAVY,True);text(96,60,sub,13,TURQ)
        line((34,90,687,90),'#a48b69',1)
    def book(x,y,w=148,h=94,c=BLUE,band=True,tag=False):
        # Bound edge, paper, cover stitching, elastic and a separately articulated tag.
        oval((x-15,y+h-8,x+w+20,y+h+14),'#b39970')
        rect((x,y+6,x+w,y+h+7),PAPER,8,NAVY)
        rect((x,y,x+w,y+h-5),c,8,NAVY)
        line((x+12,y+3,x+12,y+h-7),'#9cc0d1',2)
        for i in range(5):line((x+26+i*5,y+12,x+36+i*5,y+12),'#85a8c8',1)
        rect((x+28,y+27,x+w-21,y+49),'#35526d',4)
        text(x+36,y+30,'SKETCHES',max(8,min(12,w//13)),PAPER)
        if band: line((x+w-27,y+1,x+w-28,y+h),YELLOW,6)
        if tag:
            line((x+w-28,y+8,x+w-1,y-16),NAVY,2)
            rect((x+w-11,y-25,x+w+41,y+1),PAPER,5,NAVY);text(x+w-4,y-23,'M.K.',13)
    def pottery(x,y,c=RED,r=1):
        ww=int(58*r);hh=int(43*r)
        d.polygon([(x-ww//2,y),(x+ww//2,y),(x+ww//3,y+hh),(x-ww//3,y+hh)],fill=c)
        oval((x-ww//2,y-7,x+ww//2,y+8),'#7a5144',NAVY)
        for o in range(1,4):line((x-ww//3,y+o*9,x+ww//3,y+o*9),'#ebad82',2)
    def shelf():
        rect((21,94,699,278),'#d4ae7e',10)
        for y in (153,228):
            line((24,y,696,y),'#997552',5)
            for x,c in [(70,RED),(142,TURQ),(213,'#ba7f4f'),(502,RED),(571,TURQ),(639,'#c2926a')]:
                pottery(x,y-36,c,.78)
        rect((25,245,695,291),'#ab8058',8)
    def chip(x,y,w,s,color):
        rect((x,y,x+w,y+49),color,9);text(x+12,y+13,s,17,PAPER)
    if name in ['cover','counter','sketchbook','hand-in','lost-property','leave-behind','label','pick-up','handoff']:
        if name=='cover':
            shelf(); rect((242,100,486,243),'#e3bf91',14)
            d.polygon([(28,216),(679,216),(714,298),(7,298)],fill='#c79e6f')
            top('01','THE CERAMICS STUDIO','AFTER CLASS / LOST PROPERTY')
            book(281,181,178,95,BLUE,True,True);pottery(531,191,RED,.9);pottery(201,208,TURQ,.7)
            label(47,253,145,'FOUND ITEMS',NAVY)
        if name=='counter':
            top('02','Two blue sketchbooks','COMPARE THE BANDS AND INITIALS')
            rect((75,238,645,265),'#a98158',10)
            book(115,142,174,93,BLUE,True,True);book(424,142,170,93,'#506b8d',False)
            label(104,269,181,'YELLOW BAND',BLUE);label(422,269,175,'NO BAND',NAVY)
        if name=='sketchbook':
            top('03','Sketchbook','PAGES FOR QUICK STUDIES')
            d.polygon([(143,126),(331,117),(371,148),(562,114),(578,253),(380,280),(341,257),(155,283)],fill=BLUE)
            d.polygon([(157,130),(330,122),(369,148),(552,124),(566,243),(377,267),(337,246),(163,269)],fill=PAPER)
            line((366,150,379,265),'#948c74',3);line((541,127,553,251),YELLOW,6)
            for x,y in [(233,174),(469,170),(280,217)]:pottery(x,y,'#d3a27a',.66)
        if name=='lost-property':
            top('04','Lost property','FOUND ITEMS WITH SEPARATE TAGS')
            rect((149,146,575,263),TURQ,15,NAVY);book(217,121,122,75,BLUE,True,True)
            d.arc((356,108,514,206),10,320,fill=RED,width=18)
            rect((152,198,573,273),'#4d8980',12,NAVY);label(263,217,194,'LOST PROPERTY',NAVY)
            rect((457,213,508,246),PAPER,4);text(469,218,'21',17)
        if name=='leave-behind':
            top('05','Leave it behind','THE OWNER LEAVES; THE BOOK STAYS')
            rect((81,208,348,233),'#b38f66',5);line((103,230,103,283),'#957047',8);line((323,230,323,283),'#957047',8)
            book(140,140,151,66)
            rect((524,116,647,262),TURQ,8,NAVY);rect((552,134,628,252),'#aed0aa',5)
            oval((478,147,503,172),RED);line((491,174,487,220,509,250),RED,12)
            line((487,218,474,248),RED,10);line((496,192,519,188),RED,8)
            line((448,271,585,271),TURQ,4);d.polygon([(584,263),(605,271),(584,279)],fill=TURQ)
        if name=='label':
            top('06','Check the label','TWO INITIALS IDENTIFY THE RIGHT BOOK')
            book(104,152,188,99);line((278,151,360,188),NAVY,4)
            rect((353,130,608,252),PAPER,15,TURQ);oval((368,177,387,194),'#b08e68')
            text(426,157,'M. K.',52,BLUE,True);text(423,221,'OWNER INITIALS',15,TURQ)
        if name in ['hand-in','pick-up','handoff']:
            titles={'hand-in':('07','Hand it in','GIVE THE ITEM TO THE PERSON AT THE DESK'),'pick-up':('08','Pick it up','COLLECT THE CORRECT ITEM AT THE DESK'),'handoff':('09','Check the tag','IDENTIFY THE ITEM BEFORE IT CHANGES HANDS')}
            top(*titles[name])
            rect((71,206,654,253),'#a47754',7)
            for x,c in [(155,RED),(567,TURQ)]:
                oval((x-28,107,x+28,159),'#d49a72');d.arc((x-28,102,x+28,155),180,350,NAVY,9)
                rect((x-50,154,x+48,224),c,22,NAVY)
                line((x+(-31 if x>350 else 31),181,x+(-91 if x>350 else 91),194),'#d49a72',12)
            x=250+step*23 if name=='handoff' else (360 if name=='pick-up' else 270)
            book(x,142,114,62,BLUE,True,name=='pick-up' or step>=3)
            left,right=(450,258) if name=='pick-up' else (250,448)
            line((left,279,right,279),TURQ,5)
            d.polygon([(right,279),(right+(16 if name=='pick-up' else -16),269),(right+(16 if name=='pick-up' else -16),289)],fill=TURQ)
    elif name in ('where-order','reorder','does-order','whether-fork','question-mark'):
        label(33,27,56,'B1')
        semantic={
            'where-order':('Inside the question','SUBJECT BEFORE VERB'),
            'reorder':('Move IS after the subject','DIRECT QUESTION → EMBEDDED QUESTION'),
            'does-order':('What happens to DOES?','CLOSE BECOMES CLOSES'),
            'whether-fork':('Whether / if','ONE QUESTION WITH TWO POSSIBLE ANSWERS'),
            'question-mark':('Which punctuation?','LOOK AT THE OUTER SENTENCE'),
        }
        top('10',*semantic[name])
        if name in ('where-order','reorder'):
            text(43,112,'DIRECT',14,TURQ);chip(41,139,97,'WHERE',TURQ);chip(152,139,64,'IS',RED);chip(229,139,226,'THE SKETCHBOOK?',BLUE)
            text(43,217,'INSIDE',14,TURQ);chip(41,242,97,'WHERE',TURQ)
            if name=='reorder' and step<3:
                chip(152+int(step*56),242,62,'IS',RED);chip(225+int(step*57),242,196,'THE SKETCHBOOK',BLUE)
            else:
                chip(152,242,196,'THE SKETCHBOOK',BLUE);chip(363,242,64,'IS',RED)
        if name=='does-order':
            text(42,114,'DIRECT',14,TURQ);chip(42,140,90,'WHEN',TURQ);chip(145,140,85,'DOES',RED);chip(243,140,150,'THE STUDIO',BLUE);chip(406,140,98,'CLOSE?',NAVY)
            text(42,213,'INSIDE',14,TURQ);chip(42,239,90,'WHEN',TURQ);chip(145,239,150,'THE STUDIO',BLUE);chip(309,239,110,'CLOSES',RED)
        if name=='whether-fork':
            chip(42,170,130,'WHETHER',TURQ);chip(184,170,251,'ANYONE HANDED IT IN',BLUE)
            line((450,194,483,194,503,139,539,139),TURQ,4);line((483,194,503,241,539,241),RED,4)
            chip(542,114,100,'YES',TURQ);chip(542,216,100,'NO',RED)
        if name=='question-mark':
            chip(42,118,228,'COULD YOU TELL ME',TURQ);chip(282,118,291,'WHERE THE SKETCHBOOK IS',BLUE);chip(586,118,46,'?',RED)
            chip(42,217,228,'I WONDER',TURQ);chip(282,217,291,'WHERE THE SKETCHBOOK IS',BLUE);chip(586,217,46,'.',NAVY)
    return art

static=['cover','counter','reorder','handoff','where-order','does-order','whether-fork','question-mark','hand-in','lost-property','leave-behind','label','pick-up','sketchbook']
for name in static:
    draw(name,5).save(OUT/(name+'.webp'),'WEBP',quality=87,method=6)
for name,steps,times in [('reorder',[0,1,2,4],[600,260,260,1400]),('handoff',[0,1,2,3,4,5],[550,160,160,310,200,1350])]:
    frames=[draw(name,i).quantize(colors=76) for i in steps]
    frames[0].save(OUT/(name+'.gif'),save_all=True,append_images=frames[1:],duration=times,loop=0,optimize=True)
