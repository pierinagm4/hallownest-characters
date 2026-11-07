import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url);
for(const folder of ['manual-source/','manual-source/heroes/','manual-source/creatures/','manual-source/weapons/','manual-source/heroes-sheet/']){
 const manifest=JSON.parse(await readFile(new URL(folder+'manifest.json',root),'utf8'));
 const chunks=await Promise.all(manifest.parts.map(name=>readFile(new URL(folder+name,root))));
 const pdf=Buffer.concat(chunks);
 if(pdf.length!==manifest.bytes||createHash('sha256').update(pdf).digest('hex')!==manifest.sha256)throw new Error('Manual checksum mismatch: '+manifest.output);
 const target=new URL('public/manual/',root);await mkdir(target,{recursive:true});await writeFile(new URL(manifest.output,target),pdf);
 console.log('Prepared '+manifest.output+' ('+(pdf.length/1000000).toFixed(1)+' MB)');
}
