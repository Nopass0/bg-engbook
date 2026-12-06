"""Original cloth, thread and costume cards for wardrobe-fitting (Pillow 13)."""
from math import cos, sin, atan2, pi
from pathlib import Path
from random import Random
from PIL import Image, ImageDraw, ImageFont

OUT=Path(__file__).resolve().parents[2]/"web/public/art/wardrobe-fitting"
OUT.mkdir(parents=True,exist_ok=True)
W,H=720,320
PAPER="#f8dfb3"; GOLD="#efbc6e"; INK="#321c3a"; DARK="#291b37"; PLUM="#78465d"
ROSE="#f1a5a0"; MINT="#86d2c4"; RED="#dc6f84"; BLUE="#595879"
def put(d,x,y,s,color=PAPER,size=20):
    d.text((x,y),s,fill=color,font=ImageFont.load_default(size=size))
def line(d,p,col,n=4):
    d.line(p,fill=col,width=n,joint="curve")
def box(d,c,fill,edge=None,r=12):
    d.rounded_rectangle(c,radius=r,fill=fill,outline=edge,width=2)
def arrow(d,a,b,col=GOLD):
    v=atan2(b[1]-a[1],b[0]-a[0])
    line(d,[a,b],col,4)
    d.polygon([b,*[(b[0]-13*cos(v+i),b[1]-13*sin(v+i)) for i in (-.55,.55)]],fill=col)
def back():
    im=Image.new("RGB",(W,H));d=ImageDraw.Draw(im);r=Random(26)
    for y in range(H): d.line((0,y,W,y),fill=(37+y//11,22+y//20,47+y//13))
    for _ in range(650):
        x,y=r.randrange(W),r.randrange(H);d.point((x,y),fill="#6d465c")
    d.rounded_rectangle((12,12,708,308),14,outline="#a77777",width=2)
    d.arc((24,24,80,79),180,270,fill=GOLD,width=2)
    d.arc((640,242,695,297),0,90,fill=GOLD,width=2)
    return im,d
def jacket(d,cx,cy,n=1,c=PLUM,tight=False):
    waist=35 if tight else 49
    xy=[(-31,-63),(-49,-61),(-80,-47),(-112,40),(-82,51),(-51,-10),
        (-waist,54),(0,60),(waist,54),(51,-10),(82,51),(112,40),(80,-47),(49,-61),(31,-63),
        (0,-35)]
    def pts(seq): return [(int(cx+x*n),int(cy+y*n)) for x,y in seq]
    d.polygon(pts(xy),fill=c,outline=PAPER,width=2)
    for side in (-1,1):
        line(d,pts([(side*30,-58),(side*26,-21),(0,22),(0,56)]),INK,2)
        line(d,pts([(side*62,-39),(side*51,-10),(side*waist,45)]),ROSE,2)
        line(d,pts([(side*41,18),(side*12,21)]),GOLD,2)
    for z in (4,19,34):
        x,y=pts([(4,z)])[0];d.ellipse((x-2,y-2,x+2,y+2),fill=GOLD)
def person(d,x,y,shirt=MINT):
    d.ellipse((x-22,y-81,x+22,y-36),fill="#b87662",outline=INK,width=2)
    d.pieslice((x-25,y-87,x+25,y-39),180,360,fill=DARK)
    box(d,(x-39,y-31,x+39,y+57),shirt,INK,16)
    line(d,[(x-22,y-32),(x,y-13),(x+22,y-32)],PAPER,2)
def tape(d,x,y,l=151):
    box(d,(x,y,x+l,y+22),GOLD,INK,4)
    for i in range(8,l-4,10): line(d,[(x+i,y+2),(x+i,y+12+(i%3)*3)],PLUM,2)
def clock(d,x,y):
    d.ellipse((x-30,y-30,x+30,y+30),fill=DARK,outline=PAPER,width=2)
    for i in range(12):
        a=2*pi*i/12
        line(d,[(x+22*cos(a),y+22*sin(a)),(x+26*cos(a),y+26*sin(a))],GOLD,2)
    line(d,[(x,y-19),(x,y),(x,y+14)],ROSE,3)
def ticket(d,x,y,tag,note):
    box(d,(x,y,x+165,y+111),PAPER,INK,7)
    put(d,x+14,y+14,tag,INK,19)
    put(d,x+15,y+46,note,PLUM,14)
    for j in range(2):
        line(d,[(x+15,y+74+j*10),(x+147,y+74+j*10)],PLUM,1)
def cloth(d,x,y,edge=False):
    box(d,(x,y,x+250,y+117),PLUM,ROSE,6)
    for i in range(8,115,7): line(d,[(x+3,y+i),(x+246,y+i)],"#8e596b",1)
    if edge: line(d,[(x+14,y+90),(x+230,y+90)],PAPER,3)
def render(k,t=9):
    im,d=back()
    names={
     'cover':("BEFORE THE CURTAIN","THEATRE WARDROBE  /  FITTING  /  PICK-UP"),
     'table':("THE ALTERATION DESK","ONE JACKET  /  TWO POSSIBLE JOBS"),
     'arranged':("HAVE THE JACKET TAKEN IN","ACTOR ARRANGES IT  /  TAILOR DOES THE WORK"),
     'result':("GET THE ZIP REPLACED","ASK WHETHER THE RESULT IS POSSIBLE TODAY"),
     'progress':("WE ARE HAVING IT ALTERED","THE WORK IS UNDER WAY, NOT FINISHED"),
     'agent':("HAVE MAYA CHECK IT","MAYA IS THE PERSON WHO DOES THE WORK"),
     'fitting':("A COSTUME FITTING","CHECK THE FIT BEFORE THE SHOW"),
     'hem':("A HEM","A FOLDED, STITCHED EDGE"),
     'lining':("A LINING","THE FABRIC ON THE INSIDE"),
     'pull':("A ZIP PULL","THE TAB YOU HOLD TO OPEN THE ZIP"),
     'intake':("TO TAKE IN","MAKE A GARMENT NARROWER"),
     'allowance':("A SEAM ALLOWANCE","SPACE BETWEEN THE STITCH LINE AND CUT EDGE"),
     'handover':("WHO DOES THE WORK?","ACTOR ARRANGES  /  WARDROBE ALTERS"),
     'stitch':("THE ALTERATION IN PROGRESS","EACH STITCH BRINGS THE SLEEVE CLOSER TO READY"),
    }
    put(d,36,28,names[k][0],PAPER,27);put(d,38,63,names[k][1],ROSE,15)
    if k=='cover':
        for x in (150,360,570):
            line(d,[(x-91,132),(x-76,92),(x+76,92),(x+91,132)],GOLD,3)
        jacket(d,150,201,.69,BLUE);jacket(d,360,206,1.06,PLUM);jacket(d,570,201,.69,"#495b6b",True)
        clock(d,648,112)
    elif k=='table':
        jacket(d,265,180,1.06)
        ticket(d,446,126,"ORDER 018","Waist only  /  18:00")
        tape(d,379,260)
    elif k in ('arranged','handover'):
        person(d,139,200,BLUE);person(d,581,200,MINT)
        arrow(d,(204,241),(521,241))
        jacket(d,340 if k=='arranged' else 245+t*23,167,.55)
        put(d,89,266,"ACTOR",PAPER,16);put(d,544,266,"TAILOR",PAPER,16)
    elif k=='result':
        jacket(d,284,180,1.13,BLUE);clock(d,520,159);ticket(d,448,193,"TODAY?","Not confirmed yet")
    elif k in ('progress','stitch'):
        cloth(d,88,124,True)
        n=(t+1)*2 if k=='stitch' else 11
        for i in range(n):
            x=104+i*10; line(d,[(x,199),(x+5,203)],GOLD,2)
        x=104+min(n*10,214);line(d,[(x,204),(x+12,168),(x+35,157)],PAPER,3)
        jacket(d,526,189,.88)
        put(d,450,272,"IN PROGRESS",MINT,16)
    elif k=='agent':
        person(d,331,184,MINT);jacket(d,513,195,.65,BLUE);ticket(d,104,141,"CHECK","Spare jacket")
        arrow(d,(269,185),(292,185))
    elif k=='fitting':
        jacket(d,354,183,1.32,PLUM);tape(d,271,198,165)
        line(d,[(353,270),(353,287),(320,287)],PAPER,3)
    elif k=='hem':
        cloth(d,223,119,True);line(d,[(225,208),(473,208)],PAPER,2);line(d,[(225,222),(473,222)],GOLD,5)
        arrow(d,(520,187),(475,218))
    elif k=='lining':
        jacket(d,358,183,1.22,BLUE)
        d.polygon([(371,142),(451,132),(428,253),(374,264)],fill=ROSE,outline=GOLD,width=3)
        arrow(d,(550,193),(438,199))
    elif k=='pull':
        box(d,(243,106,478,267),BLUE,PAPER,12)
        for i in range(19): line(d,[(349,117+i*7),(373,117+i*7)],PAPER,2)
        box(d,(341,161,381,196),GOLD,INK,8);box(d,(354,188,371,230),GOLD,INK,6)
        arrow(d,(530,202),(391,211))
    elif k=='intake':
        jacket(d,193,183,.94,BLUE);jacket(d,522,183,.94,BLUE,True)
        arrow(d,(316,185),(405,185));put(d,161,263,"BEFORE",ROSE,16);put(d,498,263,"AFTER",MINT,16)
    else:
        cloth(d,213,119,True)
        for j in range(19):line(d,[(230+j*11,183),(235+j*11,183)],GOLD,2)
        arrow(d,(499,188),(499,208),MINT)
        put(d,488,150,"ALLOWANCE",MINT,16)
    return im
names=('cover','table','arranged','result','progress','agent','fitting','hem','lining','pull','intake','allowance','handover','stitch')
for name in names:
    render(name).save(OUT/f'{name}.webp',quality=83,method=6)
for name in ('handover','stitch'):
    frames=[render(name,i).resize((400,178),Image.Resampling.LANCZOS).quantize(colors=64) for i in range(10)]
    frames[0].save(OUT/f'{name}.gif',save_all=True,append_images=frames[1:],
                   duration=[200]+[100]*8+[420],loop=0,optimize=True,disposal=1)
