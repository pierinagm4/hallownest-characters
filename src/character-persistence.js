import {validate} from './domain.js';
import {trimCharacterNames,findIdenticalCharacter,characterSignature} from './character-identity.js';
const storageKey='hallownest-v1';
const unavailable=error=>new Error('character_action_unavailable',{cause:error});
const conflict=()=>new Error('character_save_conflict');
const duplicate=()=>new Error('character_identical_exists');
const fromRow=row=>({...row.data,id:row.id,version:row.version});
function saveError(error){
 if(error?.code==='23505')return duplicate();
 if(error?.code==='PGRST116'||/Version conflict/i.test(error?.message||''))return conflict();
 if(error?.code==='23514')return new Error('character_invalid_data',{cause:error});
 return unavailable(error);
}
// Dependency injection keeps real persistence/retry behavior testable without
// connecting tests to the public character database.
export function createCharacterRepository({client=null,storage=globalThis.localStorage,uuid=()=>crypto.randomUUID(),timeoutMs=15000}={}){
 const inFlight=new WeakMap(),creates=new WeakMap();
 async function remote(query){
  const controller=new AbortController();let timer;
  const timeout=new Promise((resolve,reject)=>{timer=setTimeout(()=>{controller.abort();reject(unavailable(Error('Character request timed out')));},timeoutMs);});
  try{return await Promise.race([typeof query.abortSignal==='function'?query.abortSignal(controller.signal):query,timeout]);}catch(error){throw unavailable(error);}finally{clearTimeout(timer);}
 }
 function read(){try{const rows=JSON.parse(storage.getItem(storageKey)||'[]');if(!Array.isArray(rows))throw Error('Invalid character archive');return rows;}catch(error){throw unavailable(error);}}
 async function list(){
  if(!client)return read();
  try{const {data,error}=await remote(client.from('characters').select('*').order('created_at',{ascending:false}).limit(200));if(error)throw error;if(!Array.isArray(data))throw Error('Invalid response');return data.map(fromRow);}catch(error){throw unavailable(error);}
 }
 async function getRow(id){const {data,error}=await remote(client.from('characters').select('id,data,version').eq('id',id).maybeSingle());if(error)throw unavailable(error);return data;}
 async function checkIdentical(c){
  // Include legacy names with surrounding whitespace, not just exact name matches.
  const name=c.name.replace(/[\\%_]/g,'\\$&');
  for(let offset=0;;offset+=250){
   const {data,error}=await remote(client.from('characters').select('id,data,version').ilike('data->>name',`%${name}%`).order('id').range(offset,offset+249));
   if(error)throw unavailable(error);if(!Array.isArray(data))throw unavailable(Error('Invalid response'));
   if(findIdenticalCharacter(c,data.map(fromRow)))throw duplicate();
   if(data.length<250)return;
  }
 }
 async function performSave(original){
  const c=trimCharacterNames(original);validate(c);
  if(!client){
   const all=read(),old=all.find(x=>x.id===c.id);
   if(c.id&&(!old||old.version!==c.version))throw conflict();
   if(findIdenticalCharacter(c,all))throw duplicate();
   const next={...c,id:c.id||uuid(),version:(c.version||0)+1};
   try{storage.setItem(storageKey,JSON.stringify([next,...all.filter(x=>x.id!==next.id)]));}catch(error){throw unavailable(error);}return next;
  }
  let creation;
  if(!c.id){
   creation=creates.get(original);
   if(!creation){creation={id:uuid(),attempted:false};creates.set(original,creation);}
   if(creation.attempted){const existing=await getRow(creation.id);if(existing){if(existing.version===1&&characterSignature(existing.data)===characterSignature(c))return fromRow(existing);throw conflict();}}
  }
  await checkIdentical(c);
  const data=structuredClone(c);delete data.id;delete data.version;
  if(creation)creation.attempted=true;
  let result;
  try{
   const query=c.id?client.from('characters').update({data,version:c.version+1}).eq('id',c.id).eq('version',c.version):client.from('characters').insert({id:creation.id,data});
   result=await remote(query.select().maybeSingle());
  }catch(error){throw unavailable(error);}
  if(result.error)throw saveError(result.error);
  if(!result.data){
   // A response may be lost after the first update committed. A retry can
   // acknowledge the already-reached state; it must not insert another sheet.
   if(c.id){const existing=await getRow(c.id);if(existing&&existing.version===c.version+1&&characterSignature(existing.data)===characterSignature(c))return fromRow(existing);}
   throw conflict();
  }
  return fromRow(result.data);
 }
 async function save(c){
  if(inFlight.has(c))return inFlight.get(c);
  const promise=performSave(c);inFlight.set(c,promise);
  try{return await promise;}finally{inFlight.delete(c);}
 }
 return {list,save,read};
}
