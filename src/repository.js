import {deletePublicCharacter,deleteLocalCharacter} from './deletion.js';
import {createClient} from '@supabase/supabase-js';
import {createCharacterRepository} from './character-persistence.js';
const url=import.meta.env.VITE_SUPABASE_URL,key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
if(Boolean(url)!==Boolean(key))throw Error('Configure both Supabase variables');
export const client=url&&key?createClient(url,key):null;
const storageKey='hallownest-v1';
const repository=createCharacterRepository({client});
const read=repository.read;
export const list=repository.list,save=repository.save;
export async function remove(character,typedName){try{if(!client){localStorage.setItem(storageKey,JSON.stringify(deleteLocalCharacter(read(),character,typedName)));return character.id;}return await deletePublicCharacter(client,character,typedName);}catch(error){if(['admin_name_mismatch','admin_delete_stale'].includes(error.message))throw error;throw Error('character_action_unavailable',{cause:error});}}
