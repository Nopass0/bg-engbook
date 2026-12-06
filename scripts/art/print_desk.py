"""Draw the library print-desk story and original English grammar diagrams."""
from pathlib import Path
from random import Random
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parents[2] / "web/public/art/print-desk"
OUT.mkdir(parents=True, exist_ok=True)
NAVY, DARK, TEAL, SKY = "#14283a", "#203c4c", "#287c81", "#82c7c0"
CREAM, LEMON, INK, RED = "#fff1d1", "#ffcc78", "#182d3d", "#df6858"
NAMES = ("cover", "desk", "preview", "jam", "tray", "duplex", "range", "test",
         "gate", "order", "please", "stop", "gate-shift", "order-shift")
TITLES = {
    "cover": ("THE LIBRARY PRINT DESK", "Four pages. One careful check."),
    "desk": ("THE PRINT PREVIEW", "The screen shows two. The file has four."),
    "preview": ("A PRINT PREVIEW", "See the page before you print it."),
    "jam": ("A PAPER JAM", "A stuck page stops the printer."),
    "tray": ("A PAPER TRAY", "Paper goes between the guides."),
    "duplex": ("DOUBLE-SIDED", "Front and back of one sheet."),
    "range": ("A PAGE RANGE", "Print pages 2–4, not every page."),
    "test": ("A TEST PAGE", "Make one sample before the rest."),
    "gate": ("IF → NEXT STEP", "Check the condition. Then act."),
    "order": ("SAME INSTRUCTION", "The short if-part can come last."),
    "please": ("A POLITE REQUEST", "Please + ask, with no to."),
    "stop": ("DON’T OPEN THE TRAY", "A stop signal changes the action."),
    "gate-shift": ("CHECK → PRINT ONE", "Four pages in the preview?"),
    "order-shift": ("MOVE THE IF-PART", "The meaning stays the same."),
}

def board(name, frame=7):
    im = Image.new("RGB", (720, 320), NAVY)
    d = ImageDraw.Draw(im)
    def box(rect,c,r=9,o=None): d.rounded_rectangle(rect,r,fill=c,outline=o,width=2)
    def label(pos,t,size=15,c=CREAM,bold=True):
        file="DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
        d.text(pos,t,font=ImageFont.truetype(file,size),fill=c)
    def dot(x,y,r,c): d.ellipse((x-r,y-r,x+r,y+r),fill=c)
    def arrow(x,y,X,c):
        d.line((x,y,X-10,y),fill=c,width=5)
        d.polygon(((X,y),(X-12,y-7),(X-12,y+7)),fill=c)
    def page(x,y,w=40,h=54,c=CREAM,n=None):
        box((x+3,y+4,x+w+3,y+h+4),NAVY,3)
        box((x,y,x+w,y+h),c,3)
        for i in range(3): d.line((x+7,y+13+i*7,x+w-8,y+13+i*7),fill=TEAL,width=2)
        if n is not None: label((x+6,y+h-19),str(n),12,INK)
    def printbox(x,y,mode="normal"):
        box((x+4,y+10,x+195,y+139),NAVY,16)
        box((x,y,x+191,y+125),"#d4e0d7",15)
        box((x+18,y+22,x+174,y+67),"#acbeb5",7)
        box((x+30,y+47,x+157,y+60),DARK,4)
        box((x+27,y+84,x+163,y+113),TEAL,6)
        d.line((x+42,y+96,x+149,y+96),fill=SKY,width=2)
        dot(x+157,y+34,5,RED if mode in ("jam","stop") else "#50a67f")
        if mode=="test": page(x+60,y+57,68,61)
        if mode=="jam":
            d.polygon(((x+55,y+55),(x+114,y+54),(x+130,y+73),(x+105,y+81),(x+91,y+70),(x+68,y+82)),fill=LEMON)
            d.line((x+78,y+57,x+94,y+70,x+118,y+61),fill=RED,width=3)
        if mode=="tray":
            d.polygon(((x+32,y+86),(x+162,y+86),(x+182,y+134),(x+14,y+134)),fill=TEAL)
            for v in (55,133): d.line((x+v,y+93,x+v,y+127),fill=LEMON,width=4)
    def preview(x,y,n,shine=None):
        box((x+7,y+9,x+229,y+128),NAVY,12)
        box((x,y,x+222,y+118),INK,12)
        box((x+10,y+9,x+212,y+99),TEAL,6)
        for i in range(n): page(x+19+i*46,y+25,36,56,LEMON if i==shine else CREAM,i+1)
        box((x+96,y+115,x+126,y+134),DARK,4)
        box((x+71,y+131,x+149,y+139),INK,4)
    def person(x,y,color):
        dot(x,y,18,CREAM); d.pieslice((x-20,y-20,x+20,y+19),180,362,fill=INK)
        box((x-23,y+19,x+23,y+79),color,15)
    # Softly speckled ink and a separate editorial poster field.
    for y in range(320):
        c=(19+y//17,44+y//14,59+y//18)
        d.line((0,y,720,y),fill=c)
    rng=Random(1052)
    for _ in range(1500):
        x,y=rng.randrange(720),rng.randrange(320)
        if rng.randrange(2): d.point((x,y),fill="#315361")
    box((318,22,690,292),DARK,19,"#537785")
    label((37,39),"FIELD NOTES    /    18",13,SKY)
    title,desc=TITLES[name]
    if len(title)>19: size=20
    else: size=24
    label((36,103),title,size,CREAM)
    label((37,145),desc,13,SKY,False)
    label((37,263),"ENGBOOK    /    PRACTICAL A2+",12,LEMON)
    if name in ("cover","desk"):
        for x in (355,398,620,658):
            box((x,42,x+28,146),TEAL,4)
            d.line((x+3,74,x+25,74),fill=SKY,width=3)
        d.rectangle((337,207,670,252),fill="#bc8060")
        preview(354,99,4 if name=="cover" else 2)
        printbox(475,158,"test" if name=="cover" else "normal")
        page(351,211,45,54,LEMON)
    elif name=="preview":
        preview(390,89,4,2)
        label((415,247),"4 pages   /   Ready",15,SKY)
    elif name in ("jam","tray","test","stop"):
        printbox(410,83,name)
        label((414,241),{"jam":"JAM  •  stopped","tray":"Keep the guides apart","test":"One sheet, then check","stop":"STOP  /  ASK STAFF"}[name],14,LEMON)
    elif name=="duplex":
        page(384,99,80,112,CREAM,1); page(540,99,80,112,LEMON,2); arrow(482,150,528,SKY)
        label((394,233),"FRONT",15); label((553,233),"BACK",15)
    elif name=="range":
        for i in range(5):page(357+i*61,107,46,68,LEMON if 1<=i<=3 else SKY,i+1)
        label((423,212),"SELECT  2 – 4",19)
    elif name=="please":
        printbox(474,128,"tray"); person(391,108,TEAL); person(463,86,RED)
        box((372,43,530,70),CREAM,7); label((387,48),"PLEASE ASK…",14,INK)
    elif name in ("gate","gate-shift"):
        for i in range(4): page(352+i*47,103,35,54,LEMON if i<=frame//2 else SKY,i+1)
        if name=="gate-shift":
            # A moving inspection marker indicates which preview card is being checked.
            dot(363+frame*23,179,4,SKY if frame<6 else LEMON)
        if frame>=5: arrow(543,130,599,LEMON)
        if frame>=6: page(609,99,40,63,CREAM)
        label((350,208),"CONDITION",14,SKY); label((567,208),"TEST PAGE",14,LEMON)
    else:
        t=frame/7
        x1=int(355+135*t); x2=int(491-135*t)
        y1=int(99+39*t); y2=int(140-41*t)
        box((x1,y1,x1+131,y1+36),TEAL,7)
        box((x2,y2,x2+139,y2+36),LEMON,7)
        label((x1+13,y1+9),"IF IT LOOKS ODD",11)
        label((x2+13,y2+9),"CHECK THE RANGE",11,INK)
        if t<.4: label((493,110),",",23,LEMON)
        label((365,211),"CONDITION + ACTION" if t<.45 else "ACTION + CONDITION",16,SKY)
    return im

for name in NAMES:
    board(name).save(OUT/(name+".webp"), quality=83, method=6)
    if name.endswith("-shift"):
        frames=[board(name,i).quantize(colors=64) for i in range(8)]
        frames[0].save(OUT/(name+".gif"),save_all=True,append_images=frames[1:],
                       duration=[160,90,90,90,90,90,100,380],loop=0,optimize=True,disposal=2)
