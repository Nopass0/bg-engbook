"""Original screen-printed botanical illustrations for Plant Swap (Pillow 13)."""
from math import cos, sin, pi
from pathlib import Path
from random import Random
from PIL import Image, ImageDraw, ImageFont, ImageOps

OUT = Path(__file__).resolve().parents[2] / "web/public/art/plant-swap"
OUT.mkdir(parents=True, exist_ok=True)
W,H=720,384
INK="#173d34"; MINT="#92b984"; GOLD="#f5cb73"; CLAY="#cf7659"; TEAL="#347f71"; PAPER="#faf2d8"
FONT="/usr/share/fonts/truetype/dejavu/DejaVuSans"
def typeface(size, bold=False):
 return ImageFont.truetype(FONT+("-Bold" if bold else "")+".ttf",size)
def base(title,kicker,tone="#e2e6c2", animated=False):
 im=Image.new("RGB",(W,H),tone); d=ImageDraw.Draw(im)
 rnd=Random(title)
 for _ in range(0 if animated else 4900):
  x=rnd.randrange(W);y=rnd.randrange(H)
  c=im.getpixel((x,y));t=rnd.choice((-14,-8,10,14))
  d.point((x,y),fill=tuple(max(0,min(255,v+t)) for v in c))
 d.rounded_rectangle((18,17,W-18,H-17),18,outline=INK,width=2)
 d.line((41,98,679,98),fill=INK,width=2)
 d.text((42,30),kicker.upper(),font=typeface(12,True),fill=INK)
 d.text((41,47),title,font=typeface(31,True),fill=INK)
 d.line((43,326,677,326),fill=INK,width=1)
 d.text((43,341),"MIRA STREET  /  COMMUNITY TABLE",font=typeface(11,True),fill=INK)
 d.text((677,341),"ENGBOOK   ·   PLANT SWAP",anchor="ra",font=typeface(11,True),fill=INK)
 return im,d
def leaf(d,x,y,a,s,fill):
 ux,uy=cos(a),sin(a);vx,vy=-uy,ux
 pts=[(x,y),(x+ux*s*.35+vx*s*.28,y+uy*s*.35+vy*s*.28),(x+ux*s*.72+vx*s*.17,y+uy*s*.72+vy*s*.17),(x+ux*s,y+uy*s),(x+ux*s*.65-vx*s*.21,y+uy*s*.65-vy*s*.21),(x+ux*s*.28-vx*s*.22,y+uy*s*.28-vy*s*.22)]
 d.polygon(pts,fill=fill,outline=INK)
 d.line((x,y,x+ux*s*.86,y+uy*s*.86),fill=INK,width=2)
def plant(d,x,y,scale=1,weak=False):
 u=lambda n:round(n*scale)
 stem=[(x,y),(x-u(4),y-u(20)),(x+u(7),y-u(56)),(x+u(1),y-u(89))]
 if weak: stem=[(x,y),(x-u(2),y-u(27)),(x+u(13),y-u(56)),(x+u(39),y-u(48))]
 d.line(stem,fill=INK,width=max(2,u(4)),joint="curve")
 for i,(px,py) in enumerate(stem[1:]):
  leaf(d,px,py,([2.45,.8,1.08] if weak else [3.65,5.48,4.43])[i],u(39+i*4),(MINT,TEAL,MINT)[i])
  if i<2: leaf(d,px,py,([3.0,.25] if weak else [5.58,3.9])[i],u(34),GOLD if weak else "#6ea47e")
def pot(d,x,y,w,h,paint=CLAY,sprout=True,weak=False):
 d.ellipse((x-w*.62,y+h-6,x+w*.62,y+h+12),fill="#9b9e77")
 d.polygon(((x-w/2,y),(x+w/2,y),(x+w*.36,y+h),(x-w*.36,y+h)),fill=paint,outline=INK,width=2)
 for f in (.25,.45,.65,.83):
  half=w*(.5-.14*f)
  d.line((x-half+8,y+h*f,x+half-8,y+h*f),fill="#f19d72" if paint==CLAY else "#7bc0a0",width=2)
 d.ellipse((x-w/2-4,y-13,x+w/2+4,y+9),fill=INK)
 d.ellipse((x-w/2+3,y-10,x+w/2-3,y+2),fill="#735746")
 if sprout: plant(d,x,y,max(.6,min(w/96,1.04)),weak)
def tag(d,x,y,text,c=INK):
 d.rounded_rectangle((x-4,y-5,x+typeface(16,True).getlength(text)+15,y+26),10,fill=c)
 d.text((x+5,y+1),text,font=typeface(16,True),fill=PAPER)
def arrow(d,x,y,z,t,c=INK):
 d.line((x,y,z,t),fill=c,width=3)
 a=__import__("math").atan2(t-y,z-x)
 d.polygon([(z,t),(z-13*cos(a-.45),t-13*sin(a-.45)),(z-13*cos(a+.45),t-13*sin(a+.45))],fill=c)
def jar(d,x,y):
 d.rounded_rectangle((x-51,y-17,x+51,y+86),13,fill="#ddf1dc",outline=INK,width=3)
 d.rounded_rectangle((x-44,y+27,x+44,y+79),8,fill="#96c8bb",outline=TEAL,width=2)
 d.ellipse((x-52,y-24,x+52,y-9),fill="#d1e8c9",outline=INK,width=2)
 d.line((x,y+38,x-9,y+56,x-22,y+65),fill=PAPER,width=4)
 d.line((x,y+38,x+9,y+52,x+24,y+55),fill=PAPER,width=4)
 d.line((x,y,x,y+39),fill=TEAL,width=4);plant(d,x,y)
def board(d,l=219,r=501):
 d.rounded_rectangle((l,248,r,266),6,fill=INK)
 for x in (l,r):
  d.line((x,145,x,278),fill=TEAL,width=2)
 for x in range(l+15,r,18): d.line((x,270,x,278),fill=INK,width=2)
def window(d):
 d.rounded_rectangle((461,108,657,259),17,fill="#bdd4ad",outline=INK,width=3)
 for i in range(5):
  d.arc((480+i*13,113+i*12,627+i*6,251+i*7),198,282,fill="#f9d381",width=5)
 d.line((558,108,558,259),fill=INK,width=3);d.line((461,181,657,181),fill=INK,width=3)
def dial(d,u,tagtext):
 d.rounded_rectangle((142,214,572,248),12,fill=PAPER,outline=INK,width=2)
 d.rounded_rectangle((147,219,147+int(418*u),243),9,fill=TEAL)
 d.line((447,190,447,272),fill=INK,width=3)
 tag(d,449,270,tagtext)
def render(key, phase=0.0):
 labels={
 "cover":("The neighbourhood plant swap","01  /  The greenhouse"),
 "booth":("Two pots, one small shelf","02  /  Meet Lina"),
 "fit-motion":("Watch the pot meet the limit","03  /  A width comparison"),
 "mix-motion":("Check how much mix you have","04  /  A quantity comparison"),
 "too":("The large pot is too wide","Form 01  /  adjective after too"),
 "fit":("The shelf is wide enough","Form 02  /  enough after the adjective"),
 "quantity":("Enough potting mix","Form 03  /  enough before the noun"),
 "shade":("Not bright enough","Form 04  /  a shortfall"),
 "cutting":("A cutting","Field notes 01  /  roots"),
 "drainage":("A drainage hole","Field notes 02  /  water"),
 "mix":("Potting mix","Field notes 03  /  soil"),
 "sunlight":("Direct sunlight","Field notes 04  /  the window"),
 "repot":("To repot","Field notes 05  /  change the container"),
 "wilt":("To wilt","Field notes 06  /  leaves droop")}
 im,d=base(*labels[key],tone=PAPER if key in ("too","mix","repot","shade") else "#dce9ca", animated=key.endswith("-motion"))
 if key=="cover":
  d.rounded_rectangle((56,111,660,302),19,fill="#c5d4a7",outline=INK,width=3)
  for x in (74,173,272,371,470,569):
   d.rounded_rectangle((x,128,x+83,265),33,fill="#edf0c8",outline=TEAL,width=2)
   d.line((x+40,137,x+40,238),fill=TEAL,width=2)
   d.line((x+5,192,x+78,192),fill=TEAL,width=2)
  d.ellipse((500,139,538,177),fill=GOLD)
  d.polygon(((75,286),(242,212),(438,212),(650,286)),fill="#f3d58b")
  d.rounded_rectangle((178,251,543,274),9,fill="#96664c",outline=INK,width=3)
  pot(d,248,220,116,37,CLAY);pot(d,432,221,78,37,TEAL);jar(d,332,180)
  d.rounded_rectangle((71,232,148,286),12,fill=TEAL)
  d.line((120,246,173,220),fill=TEAL,width=13)
  d.arc((63,216,128,270),90,270,fill=INK,width=5)
  d.polygon(((586,242),(637,242),(627,289),(596,289)),fill=CLAY,outline=INK,width=2)
  plant(d,611,243,.95)
 elif key=="booth":
  window(d);d.rounded_rectangle((70,270,645,291),7,fill="#a66d50",outline=INK,width=2)
  for x,c in ((106,GOLD),(624,TEAL)):
   d.ellipse((x-24,123,x+24,168),fill="#c98d68",outline=INK,width=2)
   d.arc((x-25,119,x+26,166),177,350,fill=INK,width=9)
   d.rounded_rectangle((x-37,171,x+37,267),19,fill=c,outline=INK,width=3)
   d.line((x,207,x+(72 if x<300 else -73),237),fill="#c98d68",width=14)
  pot(d,294,219,171,51,CLAY,True);pot(d,416,221,96,49,TEAL,True);jar(d,511,187)
  tag(d,241,285,"25 cm");tag(d,384,285,"14 cm")
 elif key in ("too","fit","fit-motion"):
  width=338 if key=="too" else 198 if key=="fit" else int(283+90*cos(phase))
  board(d,226,494)
  pot(d,360,176,width,68,CLAY if width>268 else TEAL,False)
  tag(d,55,204,"TOO WIDE" if width>268 else "FITS",CLAY if width>268 else TEAL)
  tag(d,316,289,"18 cm shelf")
 elif key in ("quantity","mix","mix-motion"):
  if key=="mix":
   d.polygon([(218,283),(230,130),(421,130),(472,283)],fill=CLAY,outline=INK,width=3)
   d.ellipse((233,121,414,160),fill="#6a4739",outline=INK,width=3)
   d.line((411,212,529,155),fill=INK,width=13)
   d.ellipse((352,206,441,243),fill=GOLD,outline=INK,width=3)
   tag(d,267,197,"POTTING MIX")
  else:
   tag(d,146,132,"POTTING MIX");dial(d,.78 if key=="quantity" else .62+.30*sin(phase),"ONE POT")
 elif key in ("shade","sunlight"):
  window(d)
  if key=="shade":
   d.rectangle((76,133,287,290),fill="#acb4a5")
   pot(d,195,221,105,65,TEAL,True);tag(d,301,265,"NOT ENOUGH LIGHT")
  else:
   for yy in (191,214,238): arrow(d,545,yy-40,369,yy+12,"#b2752b")
   pot(d,301,226,110,67,CLAY,True);tag(d,151,280,"MIDDAY")
 elif key=="cutting":
  jar(d,282,210);arrow(d,449,253,324,260);tag(d,456,231,"NEW ROOTS")
 elif key=="drainage":
  d.ellipse((216,120,498,274),fill=CLAY,outline=INK,width=4)
  d.ellipse((267,149,452,246),outline=PAPER,width=4)
  d.ellipse((340,185,374,207),fill=INK)
  d.polygon([(358,228),(344,265),(353,276),(364,276),(373,265)],fill=TEAL,outline=INK)
  arrow(d,499,196,385,197);tag(d,500,178,"HOLE")
 elif key=="repot":
  pot(d,200,230,125,64,CLAY,False);pot(d,492,220,214,77,TEAL,False)
  d.polygon([(317,199),(323,231),(403,231),(409,199)],fill="#7d5840",outline=INK)
  plant(d,363,200,.82);arrow(d,261,190,315,190);arrow(d,410,184,470,203)
 elif key=="wilt":
  pot(d,227,229,137,66,TEAL,True);pot(d,493,228,137,66,CLAY,True,True)
  tag(d,172,292,"UPRIGHT");tag(d,440,292,"DROOPING")
 return im

for key in ("cover","booth","fit-motion","mix-motion","too","fit","quantity","shade","cutting","drainage","mix","sunlight","repot","wilt"):
 frame=render(key,pi)
 frame.save(OUT/f"{key}.webp",quality=87,method=6)
 if key.endswith("-motion"):
  raw=[render(key,2*pi*i/12 + (.08*i if key=="fit-motion" else .035*i)).resize((500,267),Image.Resampling.LANCZOS) for i in range(12)]
  sample=Image.new("RGB",(1000,267)); sample.paste(raw[0],(0,0)); sample.paste(raw[6],(500,0))
  palette=sample.quantize(colors=58)
  frames=[frame.quantize(palette=palette,dither=Image.Dither.NONE) for frame in raw]
  frames[0].save(OUT/f"{key}.gif",save_all=True,append_images=frames[1:],duration=110,loop=0,optimize=True,disposal=1)
