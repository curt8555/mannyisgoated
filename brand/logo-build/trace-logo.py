import cv2,sys,subprocess,re,numpy as np
from PIL import Image
src,outdir=sys.argv[1],sys.argv[2]
S=6
im=Image.open(src).convert('RGB'); W,H=im.size
big=np.array(im.resize((W*S,H*S),Image.LANCZOS)).astype(float)/255
r,g,b=big[...,0],big[...,1],big[...,2]
white=np.minimum(np.minimum(r,g),b)
split=530*S
wm=white.copy(); wm[split:]=0
wt=white.copy(); wt[:split]=0
masks={'blue':np.clip((b-np.maximum(r,g))*1.6,0,1),'red':np.clip((r-np.maximum(g,b))*1.6,0,1),'mark':wm,'text':wt}
paths={}
for n,m in masks.items():
    m=cv2.GaussianBlur(m.astype(np.float32),(0,0),S*0.9)
    bm=m>(0.5 if n in('mark','text') else 0.42)
    ys,xs=np.nonzero(bm)
    bbox=(xs.min()/S,ys.min()/S,xs.max()/S,ys.max()/S)
    Image.fromarray(((~bm)*255).astype(np.uint8)).save(f'{n}.pbm')
    subprocess.run(['potrace',f'{n}.pbm','-s','-o',f'{n}.svg','-t','4','-a','1.1','-O','1.0','--flat'],check=True)
    s=open(f'{n}.svg').read()
    tr=re.search(r'<g transform="([^"]+)"',s).group(1)
    d=' '.join(re.findall(r' d="([^"]+)"',s))
    paths[n]=(tr,d,bbox)
def layer(n,fill,stroke=0,cls=''):
    tr,d,_=paths[n]
    st=f' stroke="{fill}" stroke-width="{stroke}" stroke-linejoin="round"' if stroke else ''
    return f'<g class="{cls}" transform="scale({1/S}) {tr}" fill="{fill}"{st}><path d="{d}"/></g>'
RED,BLUE,WHITE='#FF0000','#0000FE','#FFFFFF'
mark=[layer('blue',BLUE,24,'flag-blue'),layer('red',RED,12,'flag-red'),layer('mark',WHITE,0,'mark-white')]
text=[layer('text',WHITE,0,'wordmark')]
def bounds(names,pad):
    bs=[paths[n][2] for n in names]
    x0=min(b[0] for b in bs)-pad;y0=min(b[1] for b in bs)-pad;x1=max(b[2] for b in bs)+pad;y1=max(b[3] for b in bs)+pad
    return f'{x0:.1f} {y0:.1f} {x1-x0:.1f} {y1-y0:.1f}',x1-x0,y1-y0
def write(name,vb_info,layers,bg=False,title='USA Valet Parking'):
    vb,w,h=vb_info
    x0,y0=vb.split()[:2]
    rect=f'<rect x="{x0}" y="{y0}" width="{w:.1f}" height="{h:.1f}" fill="#000"/>' if bg else ''
    open(f'{outdir}/{name}','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{w:.0f}" height="{h:.0f}" role="img" aria-label="{title}">\n<title>{title}</title>\n{rect}\n'+'\n'.join(layers)+'\n</svg>\n')
full=bounds(['blue','red','mark','text'],24)
write('usa-valet-logo.svg',full,mark+text)
write('usa-valet-logo-on-black.svg',('0 0 900 749',900,749),mark+text,bg=True)
write('usa-valet-mark.svg',bounds(['blue','red','mark'],16),mark,title='USA Valet Parking monogram')
write('usa-valet-wordmark.svg',bounds(['text'],8),text)
# square favicon mark on black
vb,w,h=bounds(['blue','red','mark'],40); x0,y0=map(float,vb.split()[:2]); side=max(w,h)
sq=(f'{x0-(side-w)/2:.1f} {y0-(side-h)/2:.1f} {side:.1f} {side:.1f}',side,side)
write('usa-valet-icon.svg',sq,mark,bg=True,title='USA Valet Parking')
print(full,sq)
