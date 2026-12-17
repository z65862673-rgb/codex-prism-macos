# GPL-3.0-only — macOS r2 icon source, 2026-12-17
import math,struct,zlib,pathlib
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
if len(sys.argv)!=2:
 raise SystemExit('Usage: python3 icon.py PATH_TO_PRISM_ICNS')
tmp=TemporaryDirectory(prefix='prism-icons-')
out=Path(tmp.name)
def chunk(t,b):return struct.pack('>I',len(b))+t+b+struct.pack('>I',zlib.crc32(t+b))
def icon(n):
 a=bytearray()
 for j in range(n):
  y=(j+.5)/n
  a.append(0)
  for i in range(n):
   x=(i+.5)/n
   d=math.hypot(max(abs(x-.5)-.24,0),max(abs(y-.5)-.24,0))-.165
   if d>1/n:a.extend((0,0,0,0));continue
   u=x-.5; v=y-.50
   tri=max(abs(u)*.866-v*.5-.146,v-.257)
   glow=math.exp(-abs(tri)*12)
   c=(16+26*y+36*glow,17+12*x+25*glow,40+48*glow+28*y)
   if tri<0:
    if v>abs(u)*.48+.06:c=(149+110*y,72+135*(.8-x),227)
    elif u<0:c=(62+135*y,228-110*y,255)
    else:c=(68+184*y,99+155*(.8-y),254)
    if abs(u)<.146*(.56-y) or v>abs(u)*.48+.046 and v<abs(u)*.48+.061:c=(208,237,255)
    if tri<-.059 and v<.126:c=(32+56*y,32+28*x,88+80*y)
    if tri>-.009:c=(219,246,255)
   if d>-.006:c=(93,94,139)
   a.extend([min(255,int(k)) for k in c]+[max(0,min(255,round(255*(.5-n*d))))])
 return b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',n,n,8,6,0,0,0))+chunk(b'IDAT',zlib.compress(a))+chunk(b'IEND',b'')
for n in (16,32,128,256,512):
 for scale in (1,2):
  (out/('icon_%dx%d'%(n,n)+('@2x' if scale==2 else '')+'.png')).write_bytes(icon(n*scale))

from pathlib import Path
import struct
def entry(tag,data): return tag.encode()+struct.pack('>I',len(data)+8)+data
data=b''
for tag,name in zip('icp4 icp5 ic07 ic08 ic09 ic10 ic11 ic12 ic13 ic14'.split(),'16 32 128 256 512 512@2x 16@2x 32@2x 128@2x 256@2x'.split()):
 data+=entry(tag,(out/('icon_'+name.split('@')[0]+'x'+name+'.png')).read_bytes())
Path(sys.argv[1]).write_bytes(entry('icns',data))

tmp.cleanup()
