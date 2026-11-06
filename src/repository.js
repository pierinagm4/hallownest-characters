import {deletePublicCharacter,deleteLocalCharacter} from './deletion.js';
import {createClient} from '@supabase/supabase-js';
import {validate} from './domain.js';
const url=import.meta.env.VITE_SUPABASE_URL,key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
if(Boolean(url)!==Boolean(key))throw Error('Configure both Supabase variables');
export const client=url&&key?createClient(url,key):null;
const storageKey='hallownest-v1';
const read=()=>JSON.parse(localStorage.getItem(storageKey)||'[]');
export async function list(){if(!client)return read();const {data,error}=await client.from('characters').select('*').order('created_at',{ascending:false}).limit(200);if(error)throw error;return data.map(row=>({...row.data,id:row.id,version:row.version}));}
export async function save(c){validate(c);if(!client){const all=read(),old=all.find(x=>x.id===c.id);if(old&&old.version!==c.version)throw Error('Conflict: reload');const next={...c,id:c.id||crypto.randomUUID(),version:(c.version||0)+1};localStorage.setItem(storageKey,JSON.stringify([next,...all.filter(x=>x.id!==next.id)]));return next;}
 const data=structuredClone(c);delete data.id;delete data.version;
 let q=c.id?client.from('characters').update({data,version:c.version+1}).eq('id',c.id).eq('version',c.version):client.from('characters').insert({data});
 const {data:row,error}=await q.select().single();if(error)throw Error(error.message+' · Reload if another visitor changed this sheet.');return {...row.data,id:row.id,version:row.version};}
export async function remove(character,typedName){if(!client){localStorage.setItem(storageKey,JSON.stringify(deleteLocalCharacter(read(),character,typedName)));return character.id;}return deletePublicCharacter(client,character,typedName);}
