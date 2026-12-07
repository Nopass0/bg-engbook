"""Original neon-isometric lesson scenes and compact motion diagrams; Pillow 13."""
from math import cos, pi
from pathlib import Path
from random import Random
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parents[2] / "web/public/art/lan-gear"
OUT.mkdir(parents=True, exist_ok=True)
BLUE, PINK, MINT, WHITE = "#6bbdff", "#ff9a80", "#77f2c1", "#faf3fb"
DARK, SLATE, FADE = "#181829", "#34304e", "#938cb0"
W, H = 720, 384
LABELS = {
 "cover": ("The weekend LAN", "01 · Doors open"),
 "booth": ("Two headsets. Which is yours?", "02 · Check the sticker"),
 "whose": ("Whose headset is this?", "FORM 01 · Ask the owner"),
 "my": ("This is my headset", "FORM 02 · Before the noun"),
 "mine": ("This headset is mine", "FORM 03 · No repeated noun"),
 "these": ("Whose cables are these?", "FORM 04 · Two things"),
 "headset": ("A headset", "KIT 01 · Ear cups and microphone"),
 "gamepad": ("A gamepad", "KIT 02 · Sticks and buttons"),
 "sticker": ("A sticker", "KIT 03 · The owner’s mark"),
 "cable": ("A spare cable", "KIT 04 · Backup connection"),
 "dock": ("A charging dock", "KIT 05 · Recharge between rounds"),
 "plug": ("To plug in", "KIT 06 · Connect the plug"),
 "swap-motion": ("My headset → mine", "MOTION 01 · Replace two words"),
 "label-motion": ("Find the M or the N", "MOTION 02 · Read the sticker"),
}

def font(n, bold=False):
    path = "/usr/share/fonts/truetype/dejavu/DejaVuSans"
    return ImageFont.truetype(path + ("-Bold" if bold else "") + ".ttf", n)

def txt(d, x, y, text, size=18, fill=WHITE, anchor="lt"):
    d.text((x, y), text, fill=fill, font=font(size, True), anchor=anchor)

def card(d, x, y, w, h, label, color, size=20):
    d.rounded_rectangle((x, y, x+w, y+h), 11, fill=color, outline=WHITE, width=1)
    txt(d, x+w/2, y+h/2, label, size, DARK, "mm")

def arrow(d, x, y, x2, color=MINT):
    d.line((x, y, x2, y), fill=color, width=3)
    d.polygon(((x2, y), (x2-11, y-6), (x2-11, y+6)), fill=color)

def headset(d, x, y, s=1., color=BLUE, mark=""):
    def B(a,b,c,e): return (x+a*s,y+b*s,x+c*s,y+e*s)
    d.ellipse(B(-119,106,111,132), fill="#222139")
    d.arc(B(-80,-37,80,113),180,358,fill=FADE,width=round(17*s))
    d.arc(B(-80,-42,80,109),180,358,fill=color,width=round(12*s))
    for a in (-79,48):
        d.rounded_rectangle(B(a,18,a+36,90),round(11*s),fill=SLATE,outline=WHITE,width=max(1,round(2*s)))
        d.rounded_rectangle(B(a+5,30,a+29,79),round(7*s),fill=color)
    d.line((x+61*s,y+83*s,x+55*s,y+109*s,x+13*s,y+115*s),fill=FADE,width=round(7*s))
    d.rounded_rectangle(B(0,108,27,121),round(5*s),fill=WHITE)
    if mark:
        d.ellipse(B(-77,45,-59,64),fill=WHITE)
        txt(d,x-68*s,y+54*s,mark,max(10,round(12*s)),DARK,"mm")

def pad(d,x,y,s=1.):
    def B(a,b,c,e): return (x+a*s,y+b*s,x+c*s,y+e*s)
    pts=[(-104,17),(-84,-31),(-48,-48),(53,-48),(88,-30),(104,20),(81,47),(47,27),(-48,27),(-81,46)]
    d.polygon([(x+a*s,y+b*s) for a,b in pts],fill=SLATE,outline=BLUE,width=max(1,round(3*s)))
    for a,b in [(-44,7),(26,10)]:
        d.ellipse(B(a-13,b-13,a+13,b+13),fill=DARK,outline=WHITE,width=2)
    d.line((x-68*s,y-13*s,x-46*s,y-13*s),fill=MINT,width=round(6*s))
    d.line((x-57*s,y-24*s,x-57*s,y-2*s),fill=MINT,width=round(6*s))
    for a,b,c in [(54,-26,BLUE),(69,-14,PINK),(39,-14,MINT),(54,-1,WHITE)]:
        d.ellipse(B(a-5,b-5,a+5,b+5),fill=c)

def cable(d,x,y,s=1.,color=MINT):
    def B(a,b,c,e): return (x+a*s,y+b*s,x+c*s,y+e*s)
    for a in (0,6,12):
        d.ellipse(B(-102+a,-33+a,64-a,44-a),outline=color,width=max(2,round(3*s)))
    d.line((x+46*s,y+33*s,x+90*s,y+57*s),fill=color,width=round(5*s))
    d.rounded_rectangle(B(86,48,116,66),4,fill=WHITE)
    d.rectangle(B(113,53,124,61),fill=FADE)

def render(key, phase=0):
    im = Image.new("RGB", (W,H), DARK)
    d=ImageDraw.Draw(im)
    for y in range(H):
        d.line((0,y,W,y),fill=(23+y//26,22+y//28,41+y//10))
    rnd=Random(key)
    if "motion" not in key:
        for _ in range(3400):
            x=rnd.randrange(W);y=rnd.randrange(106,330)
            d.point((x,y),fill=(37+rnd.randrange(13),34,61+rnd.randrange(15)))
    d.rounded_rectangle((19,18,701,365),20,outline=FADE,width=2)
    d.line((40,100,680,100),fill=FADE,width=1)
    txt(d,43,34,LABELS[key][1].upper(),14,MINT);txt(d,42,55,LABELS[key][0],29)
    d.line((40,327,680,327),fill=FADE,width=1)
    txt(d,43,341,"BACKROOM ARCADE   /   EQUIPMENT DESK",11,FADE);txt(d,677,341,"ENGBOOK  ·  LAN GEAR",11,FADE,"rt")
    if key=="cover":
        for n,x in enumerate((93,289,488)):
            y=131+11*n
            d.polygon(((x,y+81),(x+114,y+66),(x+167,y+96),(x+55,y+124)),fill=SLATE,outline=BLUE,width=2)
            d.rounded_rectangle((x+17,y,x+134,y+74),8,fill=DARK,outline=(BLUE,MINT,PINK)[n],width=4)
            d.arc((x+47,y+14,x+105,y+66),165,350,fill=MINT,width=4)
            d.line((x+45,y+47,x+77,y+32,x+98,y+40),fill=PINK,width=3)
            pad(d,x+98,y+104,.29)
        card(d,496,249,135,44,"ROUND 01",PINK)
    elif key in ("booth","whose","label-motion"):
        d.polygon(((115,175),(548,145),(644,262),(73,298)),fill=SLATE,outline=FADE,width=2)
        headset(d,235,179,1.03,BLUE,"M");headset(d,493,170,1.03,PINK,"N")
        if key=="whose":
            txt(d,359,153,"?",53,MINT,"mm")
        elif key=="label-motion":
            x=167+258*(.5-.5*cos(phase))
            d.ellipse((x-25,206,x+25,256),outline=MINT,width=4)
            d.line((x,255,x,284),fill=MINT,width=2)
        card(d,178,284,110,31,"M  ·  MIA",BLUE,15);card(d,438,284,110,31,"N  ·  NORA",PINK,15)
    elif key in ("my","mine","swap-motion"):
        headset(d,192,169,.94,BLUE,"M")
        arrow(d,305,207,355)
        if key=="my":
            card(d,376,170,83,65,"MY",BLUE);card(d,463,170,162,65,"HEADSET",PINK)
        elif key=="mine":
            card(d,376,170,249,65,"MINE",MINT,27)
        else:
            card(d,376,169,83,52,"MY",BLUE);card(d,463,169,162,52,"HEADSET",PINK)
            mix=.5-.5*cos(phase)
            card(d,376,245,249,54,"MINE",MINT,25)
            x=383+int(231*mix)
            d.line((383,226,x,226),fill=MINT,width=4)
            d.rounded_rectangle((373,166,628,224),15,outline=MINT if mix<.5 else FADE,width=3)
            d.rounded_rectangle((373,242,628,302),15,outline=MINT if mix>=.5 else FADE,width=3)
    elif key=="these":
        cable(d,205,181,.82,BLUE);cable(d,486,181,.82,PINK)
        d.line((206,247,206,259,486,259,486,247),fill=MINT,width=3)
        card(d,274,268,149,43,"TEAM · OURS",MINT,17)
    elif key=="headset":
        headset(d,335,173,1.07);arrow(d,235,295,296);txt(d,98,287,"MICROPHONE",14,MINT)
    elif key=="gamepad":
        pad(d,346,213,1.6);arrow(d,146,226,249);txt(d,58,218,"STICK",15,MINT)
    elif key=="sticker":
        d.rounded_rectangle((219,138,506,287),24,fill=SLATE,outline=FADE,width=3)
        d.rounded_rectangle((300,159,413,272),19,fill=BLUE)
        d.polygon(((384,271),(413,239),(413,267)),fill=WHITE)
        txt(d,352,210,"M",58,DARK,"mm")
        d.line((417,251,453,227,500,217),fill=PINK,width=8)
        txt(d,520,206,"PEEL",15,MINT)
    elif key=="cable":
        cable(d,232,207,1.15,SLATE);cable(d,477,192,1.1,MINT)
        card(d,425,275,104,32,"SPARE",MINT,15)
    elif key=="dock":
        d.polygon(((220,225),(500,225),(540,286),(180,286)),fill=SLATE,outline=FADE,width=3)
        pad(d,360,188,1.21);d.line((210,277,511,277),fill=MINT,width=4)
        d.ellipse((343,267,352,276),fill=WHITE);d.ellipse((370,267,379,276),fill=WHITE)
    else:
        d.rounded_rectangle((457,135,598,289),14,fill=SLATE,outline=BLUE,width=3)
        d.rounded_rectangle((462,196,482,217),4,fill=DARK,outline=MINT,width=2)
        d.line((80,206,300,206),fill=BLUE,width=11)
        d.rounded_rectangle((284,190,339,223),7,fill=WHITE)
        d.rectangle((333,199,360,214),fill=FADE)
        arrow(d,369,206,449)
    return im

for key in LABELS:
    is_motion = key.endswith("-motion")
    render(key, pi/2).save(OUT/f"{key}.webp",quality=87,method=6)
    if is_motion:
        phases=[2*pi*i/14+.172 for i in range(14)] if key=="label-motion" else [2*pi*i/14+i*.027 for i in range(14)]
        raw=[render(key,p).resize((540,288),Image.Resampling.LANCZOS) for p in phases]
        sample=Image.new("RGB",(1080,288));sample.paste(raw[0],(0,0));sample.paste(raw[7],(540,0))
        palette=sample.quantize(colors=68)
        frames=[i.quantize(palette=palette,dither=Image.Dither.NONE) for i in raw]
        frames[0].save(OUT/f"{key}.gif",save_all=True,append_images=frames[1:],duration=110,loop=0,optimize=True,disposal=1)
