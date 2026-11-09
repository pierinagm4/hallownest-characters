// Ignore storage/provenance metadata, not character choices or current resources.
const metadata=new Set(['id','version','history','source_id','created_at','updated_at']);
export function trimCharacterNames(character){return {...structuredClone(character),name:character.name?.trim(),creator:character.creator?.trim()};}
export function characterContent(character){return Object.fromEntries(Object.entries(trimCharacterNames(character)).filter(([key])=>!metadata.has(key)));}
const ordered=value=>Array.isArray(value)?value.map(ordered):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().filter(key=>value[key]!==undefined).map(key=>[key,ordered(value[key])])):value;
export const characterSignature=character=>JSON.stringify(ordered(characterContent(character)));
export const findIdenticalCharacter=(character,rows)=>rows.find(row=>row.id!==character.id&&characterSignature(row)===characterSignature(character));
export function suggestCopyName(character,rows,t){
 const base=character.name.trim().replace(/\s+\((?:Copia|Copy)(?: \d+)?\)$/i,'');
 const used=new Set(rows.map(row=>row.name.trim().toLocaleLowerCase()));
 for(let n=1;;n++){
  const suffix=` (${t('copy')}${n===1?'':' '+n})`,name=base.slice(0,100-suffix.length).trimEnd()+suffix;
  if(!used.has(name.toLocaleLowerCase()))return name;
 }
}
