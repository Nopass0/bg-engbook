"""Author the ENGBOOK parcel chapter visuals with Pillow (no stock artwork)."""
from pathlib import Path
from math import atan2,cos,sin
from PIL import Image,ImageDraw,ImageFont

OUT=Path(__file__).resolve().parents[2]/"web/public/art/damaged-parcel"; OUT.mkdir(parents=True,exist_ok=True)
W,H=720,320
FONT="/usr/share/fonts/truetype/dejavu/DejaVuSans"
INK="#26344a"; PAPER="#fff5df"; MINT="#447f67"; RUST="#b65242"; TEAL="#247c89"; SAND="#e9ad71"; NAVY="#39456a"

def canvas(start=(249,236,202),end=(235,193,155)):
    im=Image.new("RGB",(W,H)); d=ImageDraw.Draw(im)
    for y in range(H):
        d.line((0,y,W,y),fill=tuple(round(a+(b-a)*y/H) for a,b in zip(start,end)))
    for i in range(65):
        x=(31*i*i+73)%W;y=(71*i*i+33)%H
        d.point((x,y),fill="#cc9f7f")
    return im,d

def box(d,x,y,w,h,color=PAPER,outline=None,r=12):
    d.rounded_rectangle((x,y,x+w,y+h),r,fill=color,outline=outline,width=2)

def label(d,x,y,s,size=21,c=INK,strong=False,anchor="la"):
    font=ImageFont.truetype(FONT+("-Bold" if strong else "")+".ttf",size)
    d.text((x,y),s,font=font,fill=c,anchor=anchor)

def arrow(d,x,y,u,v,c=TEAL):
    d.line((x,y,u,v),fill=c,width=4); a=atan2(v-y,u-x)
    d.polygon([(u,v),(u-14*cos(a-.6),v-14*sin(a-.6)),(u-14*cos(a+.6),v-14*sin(a+.6))],fill=c)

def package(d,x,y,s=1,opened=False,ident=False,crushed=False):
    def pts(a):return [(round(x+i*s),round(y+j*s)) for i,j in a]
    d.ellipse((*pts([(4,102)])[0],*pts([(192,133)])[0]),fill="#b68970")
    d.polygon(pts([(5,33),(105,38),(182,16),(182,94),(105,119),(5,107)]),fill="#bd805e",outline=INK,width=2)
    d.polygon(pts([(5,33),(105,38),(105,119),(5,107)]),fill="#d99e6a",outline=INK,width=2)
    if opened:
        d.polygon(pts([(5,33),(105,38),(182,16),(79,10)]),fill="#654837",outline=INK,width=2)
        d.polygon(pts([(5,33),(2,-6),(80,-17),(79,10)]),fill="#edb888",outline=INK,width=2)
        d.polygon(pts([(105,38),(182,16),(189,-18),(111,3)]),fill="#e2a679",outline=INK,width=2)
    else:
        d.polygon(pts([(5,33),(105,38),(182,16),(79,10)]),fill="#efbd86",outline=INK,width=2)
        d.polygon(pts([(62,36),(80,36),(152,13),(132,12)]),fill="#ffda99")
    if crushed:
        d.line(pts([(182,16),(154,30),(178,45),(162,53),(182,65)]),fill="#853f3c",width=max(2,round(3*s)))
    if ident:
        a,b=pts([(18,54)])[0];box(d,a,b,round(60*s),round(31*s),PAPER,r=3)
        for t in range(8):
            u,v=pts([(22+t*5,62)])[0]
            d.line((u,v,u,v+max(4,round(15*s))),fill=INK,width=1+(t%2))

def cup(d,x,y,s=1,crack=False):
    def xy(a,b):return (round(x+a*s),round(y+b*s))
    d.ellipse((*xy(100,8),*xy(157,69)),outline="#367386" if not crack else "#766790",width=max(2,round(9*s)))
    box(d,*xy(0,0),round(118*s),round(91*s),"#63939b" if not crack else "#a994bd",INK,max(4,round(19*s)))
    d.ellipse((*xy(1,-12),*xy(119,19)),fill="#f5eee2",outline=INK,width=2)
    d.ellipse((*xy(15,-8),*xy(107,10)),fill="#7b6775" if crack else "#386973")
    d.line((*xy(18,40),*xy(18,70)),fill="#f1e8e4",width=max(2,round(7*s)))
    if crack:
        d.line([xy(71,12),xy(62,36),xy(78,45),xy(58,76),xy(69,91)],fill="#723548",width=max(2,round(4*s)))

def card(d,x,y,w=136,h=78):
    box(d,x,y,w,h,"#72838d",INK,11);d.rectangle((x+1,y+17,x+w-1,y+32),fill="#344a61")
    d.rounded_rectangle((x+12,y+47,x+37,y+63),5,fill="#f3cb78")
    d.line((x+52,y+55,x+w-16,y+55),fill="#edf1ee",width=3)

def save(name,im): im.save(OUT/(name+".webp"),quality=88,method=6)

im,d=canvas((247,224,192),(211,161,143))
box(d,44,44,627,231,"#ebbc92","#c49372",22)
for y in (82,145,217): d.line((50,y,663,y),fill="#dba580",width=2)
package(d,66,93,1.4,True,True,True);cup(d,345,154,.92,True)
box(d,556,73,76,154,NAVY,INK,13);box(d,564,84,60,123,"#f6efdf",r=8)
box(d,572,99,43,24,"#f2c797",r=5);box(d,572,137,43,25,"#c0d7c7",r=5)
d.line((565,217,623,217),fill="#9096a7",width=2);save("cover",im)

im,d=canvas((237,234,214),(208,198,179))
box(d,233,26,250,263,"#7a9892",INK,7);box(d,256,47,203,193,"#b1c3b3",r=4)
d.ellipse((426,150,443,168),fill=INK);box(d,193,260,333,33,"#8f6352",r=9)
package(d,281,145,1,False,True);save("parcel",im)

im,d=canvas((242,228,204),(213,197,185));cup(d,210,87,1.8,True)
arrow(d,549,125,365,160,RUST);label(d,560,94,"CRACK",20,RUST,True,"mm");save("cracked",im)

im,d=canvas();box(d,156,43,408,233,PAPER,"#956f65",16);label(d,185,75,"ORDER CONFIRMATION",20,INK,True)
d.line((185,115,535,115),fill="#c9ac93",width=2);label(d,188,146,"Order number",20)
box(d,384,135,138,59,"#fcdb91",r=8);label(d,453,165,"PK204",28,INK,True,"mm")
label(d,188,224,"Mug  ×  1",21);save("order-number",im)

im,d=canvas((243,227,207),(222,202,164));cup(d,92,122,1.13,True);cup(d,463,122,1.13)
arrow(d,307,160,422,160,MINT);label(d,360,70,"REPLACEMENT",21,MINT,True,"mm");save("replacement",im)

im,d=canvas((240,233,206),(191,200,170));card(d,466,109,154,97)
for x,y,r in [(98,182,27),(142,145,32),(202,181,24)]:
 d.ellipse((x-r,y-r,x+r,y+r),fill="#ffd481",outline="#b48343",width=3);label(d,x,y,"$",23,"#795a37",True,"mm")
arrow(d,251,159,430,159,MINT);label(d,358,87,"MONEY BACK",24,MINT,True,"mm");save("refund",im)

im,d=canvas();package(d,85,91,1.28,False,True)
box(d,457,63,168,182,PAPER,"#976e61",8);label(d,540,88,"RETURN",20,RUST,True,"mm")
for i in range(14): d.line((475+9*i,173,475+9*i,207),fill=INK,width=1+(i%3))
arrow(d,447,179,330,179,RUST);save("return-label",im)

im,d=canvas((235,236,212),(225,191,163));d.line((90,220,636,220),fill="#75827e",width=4)
for x,t in ((96,"ON THE WAY"),(351,"ARRIVAL"),(622,"OPENED")):
 d.ellipse((x-6,214,x+6,226),fill=INK);label(d,x,257,t,16,INK,True,"mm")
package(d,299,84,.65,False,False,True);label(d,350,47,"ARRIVED DAMAGED",20,RUST,True,"mm");save("arrival-state",im)

im,d=canvas((242,234,225),(224,216,205))
for x,w,a,t,c in [(40,197,"The box","SUBJECT",NAVY),(255,135,"was","BE IN PAST",TEAL),(408,274,"crushed","PAST PARTICIPLE",RUST)]:
 box(d,x,103,w,106,PAPER,c);label(d,x+13,124,t,15,c,True);label(d,x+13,163,a,28,INK,True)
save("past-passive",im)

im,d=canvas((231,234,218),(207,197,177));cup(d,69,134,.8,True);cup(d,513,134,.8)
box(d,220,64,280,70,PAPER,TEAL,16);label(d,360,98,"I’d like a replacement.",19,TEAL,True,"mm")
arrow(d,235,177,481,177,TEAL);save("request",im)

def arrival(phase):
 im,d=canvas()
 for i,(x,t) in enumerate(((35,"DELIVERED"),(258,"OPENED"),(478,"CRACK NOTICED"))):
  box(d,x,45,206,222,PAPER,TEAL if i==phase else "#d1ac8e",14);label(d,x+103,76,t,15,TEAL if i==phase else INK,True,"mm")
 package(d,66,109,.72,False,True,True);package(d,291,109,.72,True,True,True);cup(d,524,126,.82,True)
 return im
def options(phase):
 im,d=canvas((232,233,216),(229,204,167));cup(d,68,137,.83,True)
 box(d,471,44,190,104,PAPER,MINT if phase!=2 else "#c6ac8d");cup(d,491,80,.46)
 label(d,575,70,"REPLACEMENT",13,MINT,True);box(d,471,171,190,105,PAPER,TEAL if phase!=1 else "#c6ac8d")
 card(d,492,211,66,43);label(d,574,208,"REFUND",16,TEAL,True)
 arrow(d,229,170,457,104,MINT if phase!=2 else "#b0a48c")
 arrow(d,229,170,457,222,TEAL if phase!=1 else "#b0a48c")
 return im
for name,frames in [('arrival',[arrival(i) for i in range(3)]),('options',[options(i) for i in (1,2,0)])]:
 save(name,frames[-1])
 frames[0].save(OUT/(name+".gif"),save_all=True,append_images=frames[1:],duration=[850,850,1450],loop=0,optimize=True,disposal=2)
