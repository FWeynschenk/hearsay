S=${OUT:-/tmp};N=${1:-dog,smoke,bird,sisters,nutmeg,lantern,ring,home,teeth,vlies,sleeper,awake,monster,nutfort}
echo $N | tr , '\n' | xargs -P4 -I{} node isl.mjs {} ${2:-420} ${3:-2} $S/ 2>&1 | grep -v 'GL Driver'
python3 - "$S" "$N" <<'P'
import sys
from PIL import Image
S,n=sys.argv[1:];ims=[Image.open(f'{S}/{k}.png') for k in n.split(',')]
c=min(5,len(ims));w,h=ims[0].size;r=(len(ims)+c-1)//c
o=Image.new('RGB',(w*c,h*r),(250,243,226))
for i,m in enumerate(ims):o.paste(m,(i%c*w,i//c*h))
o.save(S+'/isheet.png');print(o.size)
P
