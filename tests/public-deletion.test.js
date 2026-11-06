import {test} from 'node:test';
import assert from 'node:assert/strict';
import {deletePublicCharacter,deleteLocalCharacter} from '../src/deletion.js';
const character={id:'target',name:'Bug',version:3};
const fake=(result={data:{id:'target'},error:null})=>{const filters=[];const c={delete(){return c;},eq(k,v){filters.push([k,v]);return c;},select(){return c;},async maybeSingle(){return result;}};return {from:()=>c,filters};};
test('public deletion needs no Auth session, confirms name and filters reviewed ID/version',async()=>{const client=fake();assert.equal(await deletePublicCharacter(client,character,'Bug'),'target');assert.deepEqual(client.filters,[['id','target'],['version',3]]);await assert.rejects(deletePublicCharacter(fake(),character,'wrong'),/name_mismatch/);});
test('failed or zero-row remote deletion cannot appear successful',async()=>{await assert.rejects(deletePublicCharacter(fake({data:null,error:null}),character,'Bug'),/delete_stale/);await assert.rejects(deletePublicCharacter(fake({data:null,error:{message:'denied'}}),character,'Bug'),/public_delete_failed/);});
test('local public deletion preserves other characters and rejects stale versions',()=>{const rows=[character,{id:'other',name:'Other',version:1}];assert.deepEqual(deleteLocalCharacter(rows,character,'Bug'),[rows[1]]);assert.equal(rows.length,2);assert.throws(()=>deleteLocalCharacter(rows,{...character,version:2},'Bug'),/delete_stale/);assert.throws(()=>deleteLocalCharacter(rows,character,''),/name_mismatch/);});
