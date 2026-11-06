export async function deletePublicCharacter(client,character,typedName){
 if(typedName!==character.name)throw Error('admin_name_mismatch');
 if(!character.id||!Number.isInteger(character.version))throw Error('admin_delete_stale');
 const {data,error}=await client.from('characters').delete().eq('id',character.id).eq('version',character.version).select('id').maybeSingle();
 if(error)throw Error('public_delete_failed');
 if(data?.id!==character.id)throw Error('admin_delete_stale');
 return data.id;
}
export function deleteLocalCharacter(rows,character,typedName){
 if(typedName!==character.name)throw Error('admin_name_mismatch');
 const existing=rows.find(row=>row.id===character.id);
 if(!existing||existing.version!==character.version)throw Error('admin_delete_stale');
 return rows.filter(row=>row.id!==character.id);
}
