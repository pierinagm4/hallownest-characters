"""Extract Uumuu's actual transparent illustration, not the larger glow layer.

Run after prepare-manual.mjs. Requires scripts/requirements-assets.txt.
"""
from pathlib import Path
import argparse,hashlib,json
import pymupdf

ROOT=Path(__file__).resolve().parent.parent
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--pdf',type=Path,default=ROOT/'public/manual/heroes-de-hollownest-v2.6.pdf')
args=parser.parse_args()
source=json.loads((ROOT/'manual-source/heroes/manifest.json').read_text(encoding='utf-8'))
assert hashlib.sha256(args.pdf.read_bytes()).hexdigest()==source['sha256'],'Expected the verified 2.6 guide'
doc=pymupdf.open(args.pdf)
xref,mask=911,910
assert any(row[0]==xref and row[1]==mask for row in doc[54].get_images())
color=pymupdf.Pixmap(doc,xref)
alpha=pymupdf.Pixmap(doc,mask)
if (alpha.width,alpha.height)!=(color.width,color.height):
 alpha=pymupdf.Pixmap(alpha,color.width,color.height,None)
pixmap=pymupdf.Pixmap(color,alpha)
out=ROOT/'public/assets/heroes/v26/races/uumuu-v2.png'
pixmap.save(out)
path='/'+out.relative_to(ROOT/'public').as_posix()
catalog=ROOT/'src/heroes/races.json'
data=json.loads(catalog.read_text(encoding='utf-8'))
entry=next(row for row in data if row['id']=='uumuu')
entry.update(image=path,imageWidth=pixmap.width,imageHeight=pixmap.height)
catalog.write_bytes((json.dumps(data,ensure_ascii=False,indent=2)+'\n').encode('utf-8'))
manifest=ROOT/'public/assets/heroes/v26/art-manifest.json'
data=json.loads(manifest.read_text(encoding='utf-8'))
entry=next(row for row in data['images'] if row['kind']=='races' and row['id']=='uumuu')
entry.update(xref=xref,maskXref=mask,image=path,width=pixmap.width,height=pixmap.height,sha256=hashlib.sha256(out.read_bytes()).hexdigest())
manifest.write_bytes((json.dumps(data,ensure_ascii=False,indent=2)+'\n').encode('utf-8'))
print('Extracted Uumuu illustration: PDF page 55, xref 911, alpha mask 910.')
