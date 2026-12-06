"""Original cyanotype-style teaching illustrations for the Photo Walk lesson."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from math import sin

OUT = Path(__file__).resolve().parents[2] / "web/public/art/photo-walk"
OUT.mkdir(exist_ok=True, parents=True)
INK, FRAME, FOG, SKY, SUN, MINT, ROSE = "#14283b", "#254e63", "#dce4d7", "#719cac", "#ffc386", "#b7edcc", "#ffb097"

def plate(name, step=7):
    info = {
        "cover": ("Last light by the river", "PHOTO WALK / FIELD NOTES"),
        "overlook": ("One photo or the long route?", "MEETING POINT / BRIDGE"),
        "battery": ("A spare battery", "EXTRA POWER IN THE CAMERA BAG"),
        "tripod": ("A tripod", "THREE LEGS KEEP THE CAMERA STILL"),
        "daylight": ("Daylight", "THE SUN IS LOW, BUT THE RIVER IS STILL LIT"),
        "group": ("A group shot", "ONE FRAME / THE ENTIRE GROUP"),
        "detour": ("A detour", "GO AROUND THE CLOSED SECTION"),
        "pack": ("Pack up", "FOLD THE TRIPOD / PUT THE GEAR AWAY"),
        "a-few": ("A few spare batteries", "TWO ARE AVAILABLE"),
        "few": ("Few spare batteries", "TWO FOR A GROUP OF EIGHT"),
        "a-little": ("A little daylight", "STILL TIME FOR ONE SHOT"),
        "little": ("Little daylight", "THE SAME LIGHT / NOT ENOUGH FOR THE DETOUR"),
        "count-shift": ("Same count, different task", "TWO BATTERIES IN BOTH CASES"),
        "light-shift": ("Same light, different plan", "ONE SHOT OR A LONG LOOP"),
    }[name]
    im = Image.new("RGB", (720, 320), INK)
    d = ImageDraw.Draw(im)
    def box(x, y, X, Y, c, r=10, outline=None): d.rounded_rectangle((x,y,X,Y),r,fill=c,outline=outline,width=2)
    def line(coords,c=FOG,w=2): d.line(coords,fill=c,width=w,joint="curve")
    def dot(x,y,r,c): d.ellipse((x-r,y-r,x+r,y+r),fill=c)
    def label(x,y,value,sz=16,c=FOG, serif=False):
        f = "DejaVuSerif.ttf" if serif else "DejaVuSans-Bold.ttf"
        d.text((x,y),value,font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/"+f,sz),fill=c)
    def battery(x,y,c=MINT):
        box(x+24,y-6,x+48,y+10,c,3)
        box(x,y,x+72,y+105,c,8,INK); box(x+8,y+13,x+64,y+92,FRAME,4)
        line((x+38,y+26,x+28,y+50,x+44,y+50,x+34,y+70),c,4)
    def camera(x,y):
        box(x+15,y-10,x+58,y+10,INK,4)
        box(x,y,x+105,y+60,FRAME,9,FOG)
        dot(x+56,y+30,22,INK); dot(x+56,y+30,13,SKY); dot(x+52,y+26,5,FOG)
        box(x+79,y+9,x+94,y+17,SUN,3)
    def tripod(x,y):
        camera(x-51,y-55)
        for end in (x-66,x-8,x+65): line((x,y+5,end,y+90),MINT,5)
    def river():
        for yy in range(94,284):
            t=(yy-94)/190
            d.line((34,yy,686,yy),fill=(int(118-67*t),int(151-51*t),int(170-50*t)))
        dot(492,177,37,SUN)
        d.polygon([(34,200),(129,145),(248,206),(348,169),(455,213),(619,151),(686,200),(686,278),(34,278)],fill=FRAME)
        d.polygon([(34,251),(145,228),(250,238),(414,221),(510,229),(686,213),(686,285),(34,285)],fill=INK)
        for i in range(16):
            y=237+i*3; x=488+int(sin(i*.7)*10)
            line((x-4*i,y,x+4*i,y),SUN if i<9 else SKY,1)
        for i in range(9):
            x=55+i*69
            line((x,268,x+26,267),FRAME,1)
    def route(long=False):
        pts=[(74,235),(170,189),(224,227),(332,174),(460,218),(561,170),(646,218)]
        line(pts,FRAME,6)
        line(pts if long else pts[:3],ROSE if long else MINT,5)
        for x,y in pts: dot(x,y,5,FOG)
    # The border uses registration marks, as on a printed contact sheet.
    for x in range(24,685,23):
        box(x,7,x+12,12,FRAME,1); box(x,307,x+12,312,FRAME,1)
    label(34,24,info[0],30,SUN,True); label(36,64,info[1],12,FOG)
    if name in ("cover","daylight","little","a-little","light-shift","overlook"):
        river()
        if name=="cover":
            tripod(282,176); camera(78,226)
            for i in range(4):
                x=358+i*28
                dot(x,220-(i%2)*3,7,FOG); line((x,227,x,251),FOG,6)
        elif name=="overlook":
            route(True); tripod(150,185)
        elif name in ("little","a-little","light-shift"):
            long=name=="little" or name=="light-shift" and step>3
            route(long)
            box(51,109,245,147,INK,7)
            label(64,119,"LONG WALK" if long else "ONE FRAME",17,ROSE if long else MINT)
            if name=="light-shift": dot(74+int(step*22),235-int(step*6),7,SUN)
    elif name in ("a-few","few","count-shift"):
        battery(69,138); battery(163,138)
        n=1 if name=="a-few" else 8 if name=="few" else max(1,step+1)
        for i in range(n):
            x=290+(i%4)*93; y=130+(i//4)*71
            box(x,y,x+74,y+52,FRAME,7,FOG if i<2 else ROSE)
            label(x+9,y+15,"OK" if i<2 else "EMPTY",13,MINT if i<2 else ROSE)
    elif name=="battery":
        box(78,156,604,269,FRAME,23,FOG); box(332,168,472,254,INK,10)
        battery(190,141); battery(370,132)
        line((490,188,533,138),ROSE,3); label(534,125,"SPARE",16,ROSE)
    elif name=="tripod":
        river(); tripod(287,177)
        for x in (222,279,352): dot(x,267,8,SUN)
    elif name=="group":
        river(); box(346,140,622,241,None,9,FOG); camera(105,219)
        for i in range(6):
            x=382+38*i
            dot(x,173+(i%2)*5,11,SUN); line((x,188,x,220),MINT if i%2 else ROSE,12)
    elif name=="detour":
        route(True); box(272,107,456,152,FRAME,9); label(293,119,"PATH CLOSED",18,ROSE)
        line((375,153,384,189),ROSE,3); dot(384,189,7,ROSE)
    elif name=="pack":
        box(302,148,626,267,FRAME,28,FOG); box(373,125,554,177,INK,10,FOG)
        for i in range(3): line((83,163+12*i,259,222+12*i),MINT,5)
        camera(414,178); battery(312,169)
    return im

NAMES = ("cover","overlook","battery","tripod","daylight","group","detour","pack","a-few","few","a-little","little","count-shift","light-shift")
for name in NAMES:
    plate(name).save(OUT/(name+".webp"), "WEBP", quality=85,method=6)
for name in ("count-shift","light-shift"):
    frames=[plate(name,n).convert("P",palette=Image.Palette.ADAPTIVE,colors=96) for n in range(8)]
    frames[0].save(OUT/(name+".gif"),save_all=True,append_images=frames[1:],duration=[650]+[125]*6+[900],loop=0,optimize=True)
