import {test} from 'node:test';
import assert from 'node:assert/strict';
import {blank,duplicate} from '../src/domain.js';
import {characterSignature,suggestCopyName} from '../src/character-identity.js';
import {createCharacterRepository} from '../src/character-persistence.js';
import {translate} from '../src/i18n.js';
const es=(k,p)=>translate('es',k,p),en=(k,p)=>translate('en',k,p);
const character=()=>({...blank('Pelor','GM'),geo:0});
const memory=()=>{let value='[]';return {getItem:()=>value,setItem:(key,next)=>{value=next;}};};
function fakeClient(initial=[]){
 const db={rows:structuredClone(initial),inserts:0,updates:0,failRead:false,loseInsert:false,loseUpdate:false};
 db.from=()=>{let mode='read',payload,filters=[],offset=0,end=Infinity;
  const execute=async()=>{
   if(db.failRead)return {data:null,error:{message:'Unexpected token < in JSON',status:503}};
   let matches=db.rows.filter(row=>filters.every(([key,value])=>row[key]===value));
   if(mode==='insert'){
    db.inserts++;if(db.rows.some(x=>x.id===payload.id))return {data:null,error:{code:'23505'}};
    const row={...structuredClone(payload),version:1};db.rows.push(row);
    if(db.loseInsert){db.loseInsert=false;return {data:null,error:{message:'Invalid JSON',status:502}};}
    return {data:structuredClone(row),error:null};
   }
   if(mode==='update'){
    db.updates++;const row=matches[0];if(!row)return {data:null,error:null};Object.assign(row,structuredClone(payload));
    if(db.loseUpdate){db.loseUpdate=false;return {data:null,error:{message:'Invalid JSON',status:502}};}
    return {data:structuredClone(row),error:null};
   }
   matches=matches.slice(offset,end+1);return {data:structuredClone(matches),error:null};
  };
  const q={select:()=>q,order:()=>q,ilike:()=>q,eq:(key,value)=>{filters.push([key,value]);return q;},insert:data=>{mode='insert';payload=data;return q;},update:data=>{mode='update';payload=data;return q;},range:(a,b)=>{offset=a;end=b;return execute();},limit:n=>{end=n-1;return execute();},maybeSingle:async()=>{const r=await execute();return mode==='read'?{...r,data:r.data?.[0]||null}:r;}};
  return q;
 };return db;
}
test('local saves trim names and reject identical content despite metadata, key order and whitespace',async()=>{
 const storage=memory(),repo=createCharacterRepository({storage,uuid:()=>crypto.randomUUID()});
 const first=await repo.save({...character(),name:'  Pelor \t',creator:' GM '});
 assert.equal(first.name,'Pelor');assert.equal(first.creator,'GM');
 const copy=duplicate(first,'Pelor','GM',true);
 await assert.rejects(repo.save(copy),/character_identical_exists/);
 assert.equal(repo.read().length,1);
 const different=duplicate(first,'Pelor (Copia)','GM',true);await repo.save(different);assert.equal(repo.read().length,2);
 const signature=characterSignature({...first,history:[{at:'today'}],source_id:'different'});
 assert.equal(signature,characterSignature({...copy,version:99,id:'other'}));
 const next={...first,notes:'new note'};const saved=await repo.save(next);assert.equal(saved.id,first.id);assert.equal(saved.version,2);
 await assert.rejects(repo.save(next),/character_save_conflict/);
});
test('copy names use parentheses, avoid collisions and fit the 100-character limit in both languages',()=>{
 const c=character();assert.equal(suggestCopyName(c,[],es),'Pelor (Copia)');
 assert.equal(suggestCopyName(c,[{name:' Pelor (Copia) '}],es),'Pelor (Copia 2)');
 assert.equal(suggestCopyName({...c,name:'Pelor (Copia)'},[{name:'Pelor (Copy)'}],en),'Pelor (Copy 2)');
 assert.equal(suggestCopyName({...c,name:'x'.repeat(100)},[],es).length,100);
});
test('remote preflight includes all pages and legacy whitespace and stops duplicate requests before insertion',async()=>{
 const c=character(),client=fakeClient([{id:'one',version:1,data:{...c,name:' Pelor ',history:[{label:'old'}]}}]);
 const repo=createCharacterRepository({client});
 await assert.rejects(repo.save(c),/character_identical_exists/);assert.equal(client.inserts,0);
 const rows=Array.from({length:250},(_,i)=>({id:'filler'+i,version:1,data:{...c,notes:'different '+i}}));
 client.rows=[...rows,{id:'duplicate',version:2,data:c}];
 await assert.rejects(repo.save(c),/character_identical_exists/);assert.equal(client.inserts,0);
});
test('concurrent double submission and retry after committed-but-lost create response never insert twice',async()=>{
 const client=fakeClient(),repo=createCharacterRepository({client,uuid:()=> 'stable-id'}),c=character();
 client.loseInsert=true;await assert.rejects(repo.save(c),/character_action_unavailable/);
 assert.equal(client.rows.length,1);
 const [a,b]=await Promise.all([repo.save(c),repo.save(c)]);
 assert.equal(a.id,'stable-id');assert.deepEqual(a,b);assert.equal(client.inserts,1);
 assert.equal(client.rows.length,1);
});
test('stale updates never create sheets and an already-committed identical update is acknowledged safely',async()=>{
 const c={...character(),id:'one',version:1},client=fakeClient([{id:'one',version:1,data:character()}]),repo=createCharacterRepository({client});
 const next={...c,notes:'level or notes changed'};client.loseUpdate=true;
 await assert.rejects(repo.save(next),/character_action_unavailable/);
 const saved=await repo.save(next);assert.equal(saved.version,2);assert.equal(saved.notes,next.notes);assert.equal(client.inserts,0);
 await assert.rejects(repo.save({...c,notes:'different concurrent edit'}),/character_save_conflict/);
 client.rows=[];await assert.rejects(repo.save(next),/character_save_conflict/);assert.equal(client.inserts,0);
});
test('unavailable and malformed responses produce the requested localized message and preserve the draft',async()=>{
 const client=fakeClient(),repo=createCharacterRepository({client}),c=character(),before=structuredClone(c);client.failRead=true;
 await assert.rejects(repo.list(),/character_action_unavailable/);await assert.rejects(repo.save(c),/character_action_unavailable/);
 assert.deepEqual(c,before);assert.equal(client.inserts,0);
 assert.equal(es('character_action_unavailable'),'En este momento no puedes realizar esta acción. Por favor, trata después de unos minutos.');
 assert.ok(en('character_action_unavailable').includes('few minutes'));
});
test('a database that never responds times out with the same friendly message without mutating the draft',async()=>{
 const pending=new Promise(()=>{}),client={from(){return {select(){return this;},order(){return this;},limit(){return pending;},ilike(){return this;},range(){return pending;}};}},repo=createCharacterRepository({client,timeoutMs:5}),c=character(),before=structuredClone(c);
 await assert.rejects(repo.list(),/character_action_unavailable/);await assert.rejects(repo.save(c),/character_action_unavailable/);assert.deepEqual(c,before);
});
