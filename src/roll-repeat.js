// A new preview reuses the original options, not the previous random outcome.
// Repeated checkbox keys (feature selections) must survive the round trip.
export function repeatRollForm(entries){
 if(!Array.isArray(entries))throw Error('heroes_invalid_roll');
 const form=new FormData();for(const [key,value] of entries)form.append(key,value);return form;
}
