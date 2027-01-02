"""Atlas Studio'nun kabartma görselinden haritanın dokusunu üretir: kara gölgesi (saydam), yakın bölge ve deniz derinliği.
kullanım: python3 tools/5-doku.py <atlasVeri>"""
import sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
Image.MAX_IMAGE_PIXELS = None
D = sys.argv[1]; EN = 4096
gY = lambda lat: EN/2*.62 - EN/(2*np.pi)*1.25*np.log(np.tan(np.pi/4 + .4*np.radians(lat)))
BOY = gY(-60); N = 8192
R = Image.open(f'{D}/relief_0.webp').convert('RGB').resize((N, N), Image.BICUBIC)
for x in range(4):
    for y in range(3): R.paste(Image.open(f'{D}/relief_{x}_{y}.webp').convert('RGB'), (x*2048, y*2048))
R = np.asarray(R).astype(np.float32)
W = np.asarray(Image.open(f'{D}/water.png').convert('L')) > 127   # 3600x1800, eşit aralıklı
if W[680, 1900]: W = ~W                                            # Büyük Sahra kara olmalı
def al(x0, y0, x1, y1, k):
    """oyun birimindeki pencereyi k piksel/birim çözünürlükte örnekle"""
    w, h = round((x1-x0)*k), round((y1-y0)*k)
    gy = y0 + (np.arange(h)+.5)/k; lat = np.degrees((np.arctan(np.exp((EN/2*.62-gy)*2*np.pi/EN/1.25)) - np.pi/4)/.4)
    my = (.5 - np.log(np.tan(np.pi/4+np.radians(np.clip(lat, -84, 84))/2))/(2*np.pi))*N; mx = (x0+(np.arange(w)+.5)/k)/EN*N
    Yy, Xx = np.meshgrid(my, mx, indexing='ij'); s = max(0, N/EN/k - 1)*.5
    im = np.stack([nd.map_coordinates(nd.gaussian_filter(R[..., c], s, mode=('nearest', 'wrap'), truncate=2) if s else R[..., c], [Yy, Xx], order=1, mode='nearest') for c in range(3)], -1)
    dz = W[np.clip(((90-lat)*10).astype(int), 0, 1799)][:, np.clip((mx/N*3600).astype(int), 0, 3599)]
    return im, dz
def kara(ad, x0, y0, x1, y1, k, q):
    im, dz = al(x0, y0, x1, y1, k); g = im.mean(-1); m = (~dz).astype(np.float32); s = 9*k
    ort = nd.gaussian_filter(g*m, s)/np.maximum(nd.gaussian_filter(m, s), 1e-3); f = (g-ort)*nd.gaussian_filter(nd.binary_erosion(m > 0, iterations=max(1, round(k))).astype(np.float32), .6)*m
    f = np.where(np.abs(f) < 2, 0, f - np.sign(f)*2)   # 128 düz zemin; koyusu gölge, açığı ışık (oyunda doku.js saydamlığa çevirir)
    Image.fromarray(np.clip(128 + f*3, 8, 248).astype(np.uint8)).save(f'veri/{ad}.webp', quality=q, method=6)
ax, bx = [(l+180)/360*EN for l in (-11, 62)]; ay, by = gY(62), gY(24); ax, bx, ay, by = map(round, (ax, bx, ay, by)); print('yakın bölge', ax, ay, bx, by)
import os
if not os.fork(): kara('kabartma', 0, 0, EN, BOY, .75, 22); os._exit(0)
if not os.fork(): kara('kabartma2', ax, ay, bx, by, 2, 22); os._exit(0)
im, dz = al(0, 0, EN, BOY, .25); m = dz.astype(np.float32); g = im[..., 0]   # mavi denizde kırmızı kanal derinliği verir
g = nd.gaussian_filter(g*m, 2.5, mode=('nearest', 'wrap'))/np.maximum(nd.gaussian_filter(m, 2.5, mode=('nearest', 'wrap')), 1e-3); t = np.clip((g-118)/(225-118), 0, 1)[..., None]
Image.fromarray((np.array([11, 47, 58])*(1-t) + np.array([38, 104, 117])*t).astype(np.uint8)).save('veri/deniz.webp', quality=70, method=6); os.wait(); os.wait()
