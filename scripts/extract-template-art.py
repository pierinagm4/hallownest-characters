"""Optional asset rebuild: python scripts/extract-template-art.py 'path/to/rulebook.pdf'."""
import sys, hashlib, json
from pathlib import Path
import pymupdf

source=Path(sys.argv[1]);root=Path(__file__).resolve().parents[1]
target=root/'public/assets/rules';target.mkdir(parents=True,exist_ok=True)
with pymupdf.open(source) as pdf:
    page=pdf[10]
    page.get_pixmap(matrix=pymupdf.Matrix(2,2),clip=pymupdf.Rect(215,90,550,320)).save(str(target/'templates-small.png'))
    entries=[]
    for image in page.get_images(full=True):
        xref=image[0];raw=pdf.extract_image(xref)
        if raw['width']<150 or raw['height']<100:continue
        name=f'templates-p11-xref{xref}.{raw["ext"]}'
        (target/name).write_bytes(raw['image'])
        entries.append({'id':f'pdf-template-{xref}','src':'/assets/rules/'+name,'pdf':source.name,'pdfPage':11,'printedPage':10,'xref':xref,'sha256':hashlib.sha256(raw['image']).hexdigest()})
    entries.append({'id':'templates-small','src':'/assets/rules/templates-small.png','pdf':source.name,'pdfPage':11,'printedPage':10,'crop':[215,90,550,320],'scale':2,'attribution':'HKRPG Team / original credited artists; Hollow Knight © Team Cherry','usage':'Noncommercial fan project; source credits p2'})
    (target/'manifest.json').write_text(json.dumps(entries,indent=2,ensure_ascii=False),encoding='utf-8')
print('Extracted',len(entries),'assets. Review images before displaying them.')
