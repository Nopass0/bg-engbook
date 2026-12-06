"""Render original repair-counter posters and reduced-motion companion frames."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import random

OUT = Path(__file__).resolve().parents[2] / "web/public/art/repair-counter"
OUT.mkdir(parents=True, exist_ok=True)
INK, MINT, GOLD, CLAY, WHITE = "#071c26", "#7cf5c3", "#ffcf88", "#e18d73", "#f4f5d5"
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans{}{}.ttf"


def canvas(name):
    image = Image.new("RGB", (720, 320), "#112e37")
    pen = ImageDraw.Draw(image)
    rng = random.Random(name)
    for y in range(320):
        pen.line((0, y, 720, y), fill=(17 + y // 28, 40 + y // 16, 53 + y // 14))
    for _ in range(800):
        x, y = rng.randrange(720), rng.randrange(320)
        pen.point((x, y), fill="#2b5057")
    pen.rounded_rectangle((20, 19, 700, 300), 24, outline="#3f666e", width=2)
    return image, pen


def text(pen, label, y=255, color=WHITE, size=25, x=360, bold=True):
    pen.text((x, y), label, font=ImageFont.truetype(FONT.format("-", "Bold") if bold else FONT.format("", ""), size),
             anchor="mt", fill=color, stroke_width=0)


def laptop(p, x, y, scale=1, lit=False, led=False, press=False, glow=0):
    def box(coords): return tuple(round((x if i % 2 == 0 else y) + q * scale) for i, q in enumerate(coords))
    p.ellipse(box((-13, 119, 253, 156)), fill="#0f252f")
    p.rounded_rectangle(box((12, 0, 223, 123)), radius=round(12 * scale), fill="#827c72", outline=WHITE, width=2)
    p.rounded_rectangle(box((23, 10, 212, 111)), radius=round(7 * scale), fill="#277268" if lit else INK)
    if lit:
        p.polygon([box((28, 94)), box((91, 32)), box((139, 70)), box((173, 48)), box((207, 82)), box((207, 105)), box((28, 105))], fill="#469b7f")
        p.ellipse(box((148, 23, 173, 47)), fill=MINT)
    else:
        p.line([box((32, 38)), box((70, 14))], fill="#153441", width=3)
    p.polygon([box((12, 119)), box((223, 119)), box((250, 141)), box((-11, 141))], fill="#c2a78f", outline="#716e68")
    p.line([box((28, 130)), box((195, 130))], fill="#7e7264", width=2)
    if led or glow:
        p.ellipse(box((219-glow, 137-glow, 227+glow, 145+glow)), outline="#996744")
    p.ellipse(box((220, 138, 227, 144)), fill=GOLD if led else "#5e625b")
    if press:
        p.rounded_rectangle(box((183, 93, 201, 129)), max(2, round(7*scale)), fill=CLAY)
        p.ellipse(box((185, 124, 200, 132)), outline=GOLD, width=2)


def charger(p, x, y):
    p.line([(x, y+38), (x-41, y+38), (x-54, y+65), (x-22, y+88), (x+109, y+88), (x+122, y+58)], fill=INK, width=8, joint="curve")
    p.rounded_rectangle((x, y, x+97, y+64), 12, fill="#738c85", outline=WHITE, width=2)
    p.line((x+12, y+52, x+81, y+52), fill="#354d49", width=3)
    for dx in (26, 45):
        p.rectangle((x+dx, y-15, x+dx+6, y+1), fill=WHITE)
    p.rounded_rectangle((x+114, y+48, x+130, y+65), 3, fill=GOLD)


def estimate(p, x, y):
    p.rounded_rectangle((x, y, x+133, y+145), 12, fill=WHITE, outline="#867767", width=2)
    text(p, "ESTIMATE", y+18, INK, 17, x+66)
    for j in range(3):
        p.line((x+18, y+58+j*17, x+76+(j%2)*27, y+58+j*17), fill="#729088", width=3)
    text(p, "≈ £60", y+110, "#174c45", 19, x+66)


def arrow(p, x, y, length, color=MINT):
    p.line((x, y, x+length, y), fill=color, width=5)
    p.polygon([(x+length+9,y),(x+length-4,y-8),(x+length-4,y+8)], fill=color)


def draw(name, frame=20):
    image, p = canvas(name)
    if name in ("cover", "counter"):
        p.rounded_rectangle((62, 59, 221, 205), 14, fill="#58827b")
        for i in range(4):
            p.line((72, 92+28*i, 204, 92+28*i), fill="#93b9ae", width=3)
        p.polygon([(32, 213),(688, 213),(687, 281),(33, 281)], fill="#8c6854")
        p.line((34, 229, 686, 229), fill="#ba9578", width=3)
        if name == "cover":
            p.line([(52, 140), (154, 206), (293, 211)], fill=CLAY, width=27, joint="curve")
            laptop(p, 279, 64, 1.1, led=True)
        else:
            laptop(p, 215, 88, .85)
            estimate(p, 474, 71)
        charger(p, 128, 154)
        text(p, "REPAIR INTAKE" if name == "cover" else "DIAGNOSIS ONLY", 254)
    elif name == "charger":
        charger(p, 180, 99)
        laptop(p, 366, 70, .9)
        arrow(p, 300, 147, 46)
        text(p, "charger")
    elif name == "power-button":
        laptop(p, 66, 62, .95, press=True)
        p.line((265, 173, 441, 138), fill=GOLD, width=3)
        p.rounded_rectangle((437, 65, 619, 208), 19, fill=INK, outline=GOLD, width=3)
        p.arc((504, 102, 552, 152), -56, 235, fill=MINT, width=6)
        p.line((528, 95, 528, 127), fill=MINT, width=6)
        text(p, "power button", 249)
    elif name == "power-test":
        laptop(p, 235, 54, 1.1, led=frame>=8, press=frame>=5, glow=frame%6 if frame>=8 else 0)
        text(p, "1  press" if frame<8 else "2  light on · screen black")
        if frame>=8:
            p.line((500, 214, 543, 175), fill=GOLD, width=2)
            p.ellipse((536, 125, 606, 190), outline=GOLD, width=2)
            p.ellipse((563, 149, 579, 165), fill=GOLD)
    elif name == "turn-on":
        laptop(p, 86, 61, .84, lit=True)
        laptop(p, 408, 61, .84)
        text(p, "turns on", 221, MINT, x=191)
        text(p, "doesn’t turn on", 221, GOLD, x=514)
    elif name == "charging-light":
        laptop(p, 126, 62, 1.2, led=True, glow=4)
        p.line((393, 232, 505, 166), fill=GOLD, width=3)
        p.ellipse((499, 91, 610, 193), outline=GOLD, width=3)
        p.ellipse((537, 130, 569, 157), fill=GOLD)
        text(p, "charging light")
    elif name == "estimate":
        estimate(p, 128, 82)
        p.rounded_rectangle((326, 113, 617, 191), 17, fill=INK)
        text(p, "rough cost", 132, MINT, x=471)
        text(p, "not a final bill", 161, WHITE, 15, x=471, bold=False)
        arrow(p, 269, 156, 35)
    elif name == "pick-up":
        p.rectangle((59, 183, 359, 245), fill="#a97d61")
        laptop(p, 185, 68, .86)
        p.rounded_rectangle((550, 48, 638, 227), 9, outline=MINT, width=4)
        p.ellipse((607, 133, 619, 145), fill=GOLD)
        arrow(p, 426, 137, 97)
        text(p, "pick it up")
    elif name == "present-symptom":
        for y, label, color in [(68, "It doesn’t turn on.", MINT), (148, "It doesn’t turns on.", CLAY)]:
            p.rounded_rectangle((93,y,627,y+58), 18, fill=INK, outline=color, width=2)
            text(p, label, y+12, color)
        p.line((438, 182, 454, 170), fill=CLAY, width=2)
        text(p, "doesn’t + base verb", 243, WHITE, 19)
    elif name == "past-attempt":
        charger(p, 126, 95)
        laptop(p, 418, 75, .76)
        arrow(p, 264, 139, 113, GOLD)
        text(p, "yesterday: tried", 220, MINT, 19, 201)
        text(p, "nothing changed", 220, GOLD, 19, 515)
    elif name == "before-approval":
        p.rounded_rectangle((65, 68, 315, 157), 18, fill=INK, outline=GOLD, width=2)
        p.rounded_rectangle((402, 68, 652, 157), 18, fill=INK, outline=MINT, width=2)
        text(p, "1  CALL ME", 102, GOLD, 23, 190)
        text(p, "2  YOU START", 102, MINT, 23, 527)
        arrow(p, 325, 111, 57, GOLD)
        text(p, "before", 205, WHITE, 25)
        text(p, "order of future events", 248, WHITE, 16, bold=False)
    else:
        estimate(p, 116, 68)
        p.rounded_rectangle((465, 66, 598, 211), 15, fill=INK, outline=MINT if frame>=16 else "#456068", width=3)
        p.line((509, 177, 553, 108), fill=MINT if frame>=16 else "#456068", width=12)
        p.ellipse((544, 96, 568, 122), outline=MINT if frame>=16 else "#456068", width=4)
        arrow(p, 273, 147, min(160, frame*9), GOLD)
        text(p, "call first", 249, GOLD, 20, 186)
        text(p, "start after approval", 249, MINT if frame>=16 else WHITE, 20, 525)
    return image


NAMES = ("cover", "counter", "charger", "power-button", "turn-on", "charging-light",
         "estimate", "pick-up", "present-symptom", "past-attempt", "before-approval",
         "power-test", "estimate-first")
for name in NAMES:
    draw(name).save(OUT / f"{name}.webp", quality=82, method=6)
for name in ("power-test", "estimate-first"):
    palette = draw(name).resize((450, 200), Image.Resampling.LANCZOS).quantize(colors=48)
    images = [draw(name, frame).resize((450, 200), Image.Resampling.LANCZOS).quantize(palette=palette, dither=Image.Dither.NONE) for frame in range(22)]
    images[0].save(OUT / f"{name}.gif", save_all=True, append_images=images[1:],
                   duration=[650]+[85]*20+[1400], loop=0, disposal=1, optimize=True)
