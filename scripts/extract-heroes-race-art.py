"""Extract the nine race illustrations from the pinned Heroes PDF, preserving transparency.
Optional tooling: pip install pymupdf==1.26.7. Not required for npm build.
"""
from pathlib import Path
import argparse
import hashlib
import json
import pymupdf

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--pdf', type=Path, default=root/'public/manual/heroes-de-hollownest-v1.pdf')
args = parser.parse_args()
source = root/'manual-source/heroes/manifest.json'
expected = json.loads(source.read_text(encoding='utf-8'))
if hashlib.sha256(args.pdf.read_bytes()).hexdigest() != expected['sha256']:
    raise SystemExit('Source PDF differs from the verified version. Review page/image mappings first.')
mapping = [
    ('los-mantis',27,1090), ('zanganos-de-la-colmena',28,1122), ('baldurs',29,1158),
    ('uumuu',30,1206), ('descendientes-del-destierro',31,1230), ('guardianes-de-cristal',32,1257),
    ('guardianes-etereos',33,1281), ('grimm',34,1296), ('polillas-del-sueno',35,1329)
]
assets = root/'public/assets/heroes'
(assets/'races').mkdir(parents=True,exist_ok=True)
race_file = root/'src/heroes/races.json'
races = json.loads(race_file.read_text(encoding='utf-8'))
manifest_file = assets/'manifest.json'
manifest = json.loads(manifest_file.read_text(encoding='utf-8'))
manifest['assets'] = [entry for entry in manifest['assets'] if not entry.get('raceId')]
with pymupdf.open(args.pdf) as pdf:
    for race_id, page, xref in mapping:
        info = next(item for item in pdf[page-1].get_images(full=True) if item[0] == xref)
        image = pymupdf.Pixmap(pdf,xref)
        if image.colorspace and image.colorspace.n != 3:
            image = pymupdf.Pixmap(pymupdf.csRGB,image)
        if info[1]:
            image = pymupdf.Pixmap(image,pymupdf.Pixmap(pdf,info[1]))
        filename = 'races/'+race_id+'.png'
        image.save(assets/filename)
        race = next(entry for entry in races if entry['id'] == race_id)
        race.update(image='/assets/heroes/'+filename,imageWidth=image.width,imageHeight=image.height)
        manifest['assets'].append(dict(file=filename,raceId=race_id,pdfPage=page,xref=xref,softMaskXref=info[1],width=image.width,height=image.height,sha256=hashlib.sha256((assets/filename).read_bytes()).hexdigest(),method='embedded image extraction with original transparency'))
race_file.write_text(json.dumps(races,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
manifest_file.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('Extracted 9 original race illustrations with source references.')
