import creatures from './creatures.json' with {type:'json'};
export {creatures};
const integer=(value,min=0)=>{if(value===null||value===undefined||value==='')throw Error('mount_missing_stats');const n=Number(value);if(!Number.isSafeInteger(n)||n<min||n>100000)throw Error('mount_invalid_number');return n;};
const optionalInteger=(value,min=0)=>value===null||value===undefined||value===''?null:integer(value,min);
export function addMount(c,values){
 const source=creatures.find(x=>x.id===values.creatureId);if(!source)throw Error('mount_unknown_creature');
 const next=structuredClone(c),h=next.heroes;h.mounts??=[];
 if(h.mounts.length>=2)throw Error('mount_limit');
 if(!['principal','pack'].includes(values.role)||h.mounts.some(x=>x.role===values.role))throw Error('mount_role_taken');
 if(!values.gmApproved)throw Error('mount_gm_required');
 const hp=optionalInteger(values.hp??source.hp,1),stats=Object.fromEntries(['FUE','DES','DEF','FVO','PA'].map(k=>[k,optionalInteger(values[k]??source[k])]));
 h.mounts.push({id:crypto.randomUUID(),creatureId:source.id,name:String(values.name||source.nameEs).trim().slice(0,120),role:values.role,hp:{current:hp,max:hp},movement:optionalInteger(values.movement??source.movement),...stats,gmApproved:true,tamed:Boolean(values.alreadyTamed),peacefulSessions:[],failures:0,hostile:false,notes:''});return next;
}
export function tameMount(c,id,{method,session,total}){
 const n=structuredClone(c),m=n.heroes.mounts?.find(x=>x.id===id);if(!m||m.tamed||m.hostile&&method==='peaceful')throw Error('mount_invalid_state');
 if(!['peaceful','force-FUE','force-FVO'].includes(method))throw Error('mount_invalid_state');
 if(method!=='peaceful'&&(!Number.isInteger(m.hp.current)||m.hp.current>5))throw Error('mount_force_hp');
 if(!Number.isInteger(m.PA))throw Error('mount_aggression_unknown');const result=integer(total),success=result>=10+m.PA;
 if(method==='peaceful'){
  const key=String(session||'').trim().slice(0,120);if(!key)throw Error('mount_session_required');
  if(m.peacefulSessions.includes(key))throw Error('mount_session_duplicate');
  if(success){m.peacefulSessions.push(key);m.tamed=m.peacefulSessions.length>=3;}else{m.failures++;m.hostile=m.failures>=2;}
 }else if(success){m.tamed=true;m.hostile=false;}else m.forceFailure=true;
 return n;
}
export function rideMount(c,id){const n=structuredClone(c);if(!id){n.heroes.mountedId=null;n.heroes.actions.movement=true;return n;}const m=n.heroes.mounts?.find(x=>x.id===id);if(!m||m.role!=='principal'||!m.tamed||m.hp.current<=0)throw Error('mount_cannot_ride');if(!Number.isInteger(m.movement))throw Error('mount_movement_unknown');n.heroes.mountedId=id;n.heroes.actions.main=true;n.heroes.actions.movement=true;return n;}
export function mountHealth(c,id,value){const n=structuredClone(c),m=n.heroes.mounts?.find(x=>x.id===id);if(!m)throw Error('mount_invalid_state');const hp=optionalInteger(value);if(hp!==null&&m.hp.max!==null&&hp>m.hp.max)throw Error('mount_invalid_number');if(hp!==null&&m.hp.current!==null&&hp<m.hp.current&&n.heroes.mountedId===id)n.heroes.mountFallPending=true;m.hp.current=hp;return n;}
export function resolveMountFall(c,total){const n=structuredClone(c);if(!n.heroes.mountFallPending)throw Error('mount_invalid_state');if(integer(total)<11){n.heroes.mountedId=null;n.heroes.mountFallPenalty=true;}n.heroes.mountFallPending=false;return n;}
export function removeMount(c,id){const n=structuredClone(c);if(!n.heroes.mounts?.some(x=>x.id===id))throw Error('mount_invalid_state');n.heroes.mounts=n.heroes.mounts.filter(x=>x.id!==id);if(n.heroes.mountedId===id)n.heroes.mountedId=null;return n;}

export function validateMounts(c){if(!c?.heroes)throw Error('mount_invalid_state');const rows=c.heroes.mounts||[];if(rows.length>2||new Set(rows.map(m=>m.id)).size!==rows.length||new Set(rows.map(m=>m.role)).size!==rows.length)throw Error('mount_limit');for(const m of rows){if(!creatures.some(x=>x.id===m.creatureId)||!['principal','pack'].includes(m.role)||!m.gmApproved)throw Error('mount_invalid_state');optionalInteger(m.hp.max,1);optionalInteger(m.hp.current);if(m.hp.current!==null&&m.hp.max!==null&&m.hp.current>m.hp.max)throw Error('mount_invalid_number');for(const key of ['movement','FUE','DES','DEF','FVO','PA'])optionalInteger(m[key]);integer(m.failures);if(!Array.isArray(m.peacefulSessions)||new Set(m.peacefulSessions).size!==m.peacefulSessions.length)throw Error('mount_invalid_state');}if(c.heroes.mountedId&&!rows.some(m=>m.id===c.heroes.mountedId&&m.role==='principal'&&m.tamed))throw Error('mount_cannot_ride');}

export function editMount(c,id,values){const n=structuredClone(c),m=n.heroes.mounts?.find(x=>x.id===id);if(!m||!values.gmApproved)throw Error('mount_gm_required');m.name=String(values.name||m.name).trim().slice(0,120);m.notes=String(values.notes||'').slice(0,2000);m.hp.max=optionalInteger(values.hpMax,1);if(m.hp.max!==null&&m.hp.current!==null)m.hp.current=Math.min(m.hp.current,m.hp.max);for(const key of ['movement','FUE','DES','DEF','FVO','PA'])m[key]=optionalInteger(values[key]);return n;}
