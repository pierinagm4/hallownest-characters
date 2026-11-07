"""Extract the 24 standalone Charm illustrations from the verified 2.6 guide.

Usage: python scripts/extract-v26-charm-icons.py [--pdf path/to/guide.pdf]
Requires scripts/requirements-assets.txt. Rules data is preserved verbatim.
"""
from pathlib import Path
import argparse, hashlib, json
import pymupdf

ROOT = Path(__file__).resolve().parent.parent
PARSER = argparse.ArgumentParser(description=__doc__)
PARSER.add_argument('--pdf', type=Path, default=ROOT / 'public/manual/heroes-de-hollownest-v2.6.pdf')
ARGS = PARSER.parse_args()
SOURCE = json.loads((ROOT / 'manual-source/heroes/manifest.json').read_text(encoding='utf-8'))
if hashlib.sha256(ARGS.pdf.read_bytes()).hexdigest() != SOURCE['sha256']:
    raise ValueError('This extraction map requires the verified Heroes 2.6 guide.')

# Each row is the original standalone illustration, not the page background,
# title, attribute badge, white backing silhouette or notch symbols.
XREFS = [(416, 415), (395, 394), (408, 407), (461, 460), (471, 470), (458, 457),
         (518, 517), (501, 500), (510, 509), (567, 566), (554, 553), (559, 558),
         (606, 605), (613, 612), (623, 622), (659, 658), (654, 653), (665, 664),
         (696, 695), (699, 698), (694, 693), (747, 746), (749, 748), (762, 761)]
DATA_PATH = ROOT / 'src/heroes/charms.json'
DATA = json.loads(DATA_PATH.read_text(encoding='utf-8'))
assert len(DATA) == len(XREFS)
OUT = ROOT / 'public/assets/heroes/v26/charms/icons'
OUT.mkdir(parents=True, exist_ok=True)
MANIFEST_PATH = ROOT / 'public/assets/heroes/v26/art-manifest.json'
MANIFEST = json.loads(MANIFEST_PATH.read_text(encoding='utf-8'))
MANIFEST['images'] = [row for row in MANIFEST['images'] if row['kind'] != 'charms']
DOC = pymupdf.open(ARGS.pdf)
for index, (entry, (xref, mask_xref)) in enumerate(zip(DATA, XREFS)):
    page = 38 + index // 3
    assert entry['page'] == page and any(image[0] == xref for image in DOC[page-1].get_images())
    pixmap = pymupdf.Pixmap(DOC, xref)
    mask = pymupdf.Pixmap(DOC, mask_xref)
    if (mask.width, mask.height) != (pixmap.width, pixmap.height):
        mask = pymupdf.Pixmap(mask, pixmap.width, pixmap.height, None)
    pixmap = pymupdf.Pixmap(pixmap, mask)
    target = OUT / (entry['id'] + '.png')
    pixmap.save(str(target))
    entry.update(image='/assets/heroes/v26/charms/icons/' + target.name,
                 imageWidth=pixmap.width, imageHeight=pixmap.height,
                 imageMethod='embedded-pdf-icon')
    MANIFEST['images'].append(dict(kind='charms', id=entry['id'], page=page,
        xref=xref, softMaskXref=mask_xref, image=entry['image'],
        width=pixmap.width, height=pixmap.height, method='embedded-pdf-icon',
        sha256=hashlib.sha256(target.read_bytes()).hexdigest()))
DATA_PATH.write_text(json.dumps(DATA, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
MANIFEST_PATH.write_text(json.dumps(MANIFEST, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print('Extracted 24 transparent Charm icons; rules and source pages unchanged.')
