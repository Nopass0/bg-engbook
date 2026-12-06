"""Original cinema lobby prints and animated grammar diagrams."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from random import Random

OUT = Path(__file__).resolve().parents[2] / "web/public/art/film-night"
OUT.mkdir(parents=True, exist_ok=True)
INK, PLUM, PAPER, GOLD, PINK, BLUE = "#241a32", "#4e3057", "#fae7c6", "#f2be6d", "#d56b79", "#72b4b2"
NAMES = ("cover", "lobby", "screening", "short", "subtitled", "seat", "venue", "programme",
         "select", "omit", "extra", "person", "select-shift", "comma-shift")

def art(name, frame=7):
    titles = {
        "cover": ("An evening at the cinema", "LANTERN STREET / NEIGHBOURHOOD SCREEN"),
        "lobby": ("At the ticket desk", "TWO FILMS AT SEVEN / ONE WITH SUBTITLES"),
        "screening": ("A screening", "A FILM SHOWN AT A SPECIFIC TIME"),
        "short": ("A short film", "A FEW MINUTES / BEFORE THE FEATURE"),
        "subtitled": ("Subtitled", "READ THE LINES UNDER THE IMAGE"),
        "seat": ("A seat reservation", "ROW C / SEAT 4 / SAVED"),
        "venue": ("A venue", "THE PLACE WHERE THE SCREENING HAPPENS"),
        "programme": ("A programme", "TITLES, TIMES AND SCREENING DETAILS"),
        "select": ("Which film?", "THE CLAUSE SELECTS ONE OF TWO FILMS"),
        "omit": ("The film we booked", "THAT IS THE OBJECT / WE IS THE SUBJECT"),
        "extra": ("An extra detail", "THE FILM ALREADY HAS A NAME"),
        "person": ("Which volunteer?", "WHO IDENTIFIES THE PERSON WITH THE PLAN"),
        "select-shift": ("Select the subtitled film", "THE IDENTIFYING DETAIL NARROWS THE CHOICE"),
        "comma-shift": ("Add a note to a known title", "COMMAS MARK THE EDGE OF THE EXTRA DETAIL"),
    }
    im = Image.new("RGB", (720, 320), INK)
    d = ImageDraw.Draw(im)
    def box(x,y,X,Y,c,r=8,o=None): d.rounded_rectangle((x,y,X,Y),r,fill=c,outline=o,width=2)
    def lin(coords,c=PAPER,w=2): d.line(coords,fill=c,width=w,joint="curve")
    def dot(x,y,r,c): d.ellipse((x-r,y-r,x+r,y+r),fill=c)
    def txt(x,y,s,n=17,c=PAPER,serif=False):
        font = "DejaVuSerif.ttf" if serif else "DejaVuSans-Bold.ttf"
        d.text((x,y),s,fill=c,font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/"+font,n))
    def sheet(x,y,w,label,accent,subtitle=False):
        box(x,y,x+w,y+135,PAPER,6)
        box(x+9,y+9,x+w-9,y+91,PLUM,5)
        d.polygon([(x+12,y+84),(x+w//2,y+26),(x+w-12,y+80)], fill=accent)
        dot(x+w-42,y+33,14,GOLD)
        txt(x+14,y+96,label,15,INK)
        txt(x+14,y+116,("ENGLISH SUBTITLES" if w>=150 else "EN SUBS") if subtitle else ("19:00  /  MAIN HALL" if w>=150 else "19:00"),10,INK)
    def projector():
        box(77,125,643,275,PLUM,12,GOLD)
        d.polygon([(88,140),(623,140),(505,215),(128,246)],fill="#936783")
        d.polygon([(95,246),(224,180),(321,229),(465,181),(620,235),(620,263),(95,263)],fill=INK)
        dot(490,181,28,GOLD)
    for x in range(28,692,22):
        box(x,8,x+12,13,PLUM,1);box(x,307,x+12,312,PLUM,1)
    t, sub = titles[name]
    txt(34,24,t,29,GOLD,True);txt(36,63,sub,12,PAPER)
    if name in ("cover","venue"):
        for x in range(45,680,71):
            lin((x,98,x,282),PLUM,3)
        box(198,103,534,285,PLUM,8,GOLD)
        box(216,175,516,285,INK,5)
        box(161,110,573,163,PINK,7)
        txt(225,115,"LANTERN HALL",29,PAPER,True)
        for x in range(185,560,27):dot(x,153,3,GOLD)
        sheet(68,145,120,"BAY FILM",BLUE)
        sheet(545,145,108,"LANTERN",PINK,True)
        lin((277,181,277,281),GOLD);lin((445,181,445,281),GOLD)
        d.polygon([(276,282),(445,282),(474,299),(245,299)],fill="#895278")
    elif name in ("lobby","select","select-shift"):
        sheet(72,115,237,"BAY FILM",BLUE);sheet(404,115,237,"LANTERN STREET",PINK,True)
        if name!="lobby":
            x = int(73 + (404-73)*frame/7) if name=="select-shift" else 404
            y = 108
            lin((x,y,x+236,y),GOLD,5)
            lin((x,y,x,y+148),GOLD,5)
            lin((x+236,y,x+236,y+148),GOLD,5)
            if (name=="select" or frame>=6): txt(438,263,"SUBTITLED → THIS ONE",14,GOLD)
    elif name=="screening":
        sheet(74,115,225,"LANTERN STREET",PINK,True)
        box(336,121,643,251,PLUM,9,GOLD);txt(370,147,"SCREENING",18,PAPER);txt(371,174,"19:00",43,GOLD,True)
    elif name=="short":
        for y,n in [(131,4),(214,8)]:
            box(76,y,655,y+49,PLUM,7)
            for i in range(n):
                x=94+i*66;box(x,y+9,x+55,y+41,PINK if y==131 else BLUE,3)
                d.polygon([(x+12,y+35),(x+34,y+15),(x+51,y+34)],fill=PAPER)
        txt(378,148,"SHORT / 8 MIN",17,GOLD);txt(94,273,"FEATURE",15,BLUE)
    elif name=="subtitled":
        projector();box(205,214,525,250,INK,5);txt(218,224,"See you at the screening.",19,PAPER)
    elif name=="seat":
        for row in range(3):
            for col in range(8):
                x=75+67*col;y=122+48*row
                is_seat=row==2 and col==3
                box(x,y,x+50,y+34,GOLD if is_seat else PLUM,6,BLUE if is_seat else None)
                txt(x+8,y+6,f"{'ABC'[row]}{col+1}",14,INK if is_seat else PAPER)
        txt(263,274,"RESERVED / C4",17,GOLD)
    elif name=="programme":
        box(80,110,643,273,PAPER,8)
        for i,(time,name_) in enumerate([("18:45","Short film"),("19:00","Lantern Street"),("20:55","Discussion")]):
            y=130+42*i
            box(101,y,190,y+33,PLUM,4);txt(111,y+7,time,15,PAPER);txt(214,y+5,name_,19,INK)
            lin((400,y+16,620,y+16),PLUM,1)
    elif name=="omit":
        for i,(x,s,c) in enumerate([(53,"THE FILM",BLUE),(224,"THAT",PINK),(359,"WE",GOLD),(462,"BOOKED",GOLD)]):
            box(x,137,x+len(s)*15+30,193,c,8);txt(x+12,155,s,18,INK)
        lin((222,208,310,208),PINK,4);txt(114,233,"OPTIONAL OBJECT",14,PINK);txt(370,233,"SUBJECT + VERB STAY",14,GOLD)
    elif name in ("extra","comma-shift"):
        box(64,132,315,197,PLUM,8,GOLD);txt(79,151,"LANTERN STREET",24,GOLD,True)
        dy=0 if name=="extra" else (7-frame)*10
        box(338,132+dy,645,197+dy,BLUE,8);txt(352,151+dy,"WHICH HAS SUBTITLES",19,INK)
        txt(319,147,",",32,PINK,True)
        txt(651,147,",",32,PINK,True)
        if frame>=6: txt(343,225,"EXTRA / TITLE STAYS FIXED",16,GOLD)
    elif name=="person":
        for i,x in enumerate((228,485)):
            dot(x,145,29,GOLD if i else BLUE);box(x-41,181,x+41,257,PLUM if i else BLUE,17,PAPER)
        box(476,198,540,238,PAPER,3)
        for x in range(487,532,12):
            for y in range(205,232,8):dot(x,y,2,PLUM)
        lin((538,221,598,243),GOLD,3);txt(563,259,"PLAN",15,GOLD)
    dust=Random(17)
    for _ in range(130):
        x=dust.randint(34,687);y=dust.choice((16,86,290))
        d.point((x,y),fill=PLUM)
    return im

for name in NAMES:
    art(name).save(OUT/(name+".webp"),"WEBP",quality=86,method=6)
for name in ("select-shift","comma-shift"):
    frames=[art(name,i).convert("P",palette=Image.Palette.ADAPTIVE,colors=96) for i in range(8)]
    frames[0].save(OUT/(name+".gif"),save_all=True,append_images=frames[1:],duration=[650]+[130]*6+[1000],loop=0,optimize=True)
