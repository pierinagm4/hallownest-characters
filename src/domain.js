import {validateHero} from './heroes/engine.js';
import {UNOFFICIAL,HEROES} from './systems.js';
export const blank = (name, creator) => ({system:UNOFFICIAL,name,creator,build:{template:'',traits:'',subtraits:'',paths:'',proficiencies:'',charms:'',inventory:'',weapons:'',armor:'',techniques:'',description:'',milestones:''},resources:{Heart:{current:0,max:0},Soul:{current:0,max:0},Stamina:{current:0,max:0}},notes:'',history:[]});
export function validate(c) {
  if(c.geo!==undefined&&(!Number.isSafeInteger(c.geo)||c.geo<0||c.geo>1000000000))throw Error('geo_invalid');
  if(c.belly&&(!Number.isSafeInteger(c.belly.current)||c.belly.current < -1000000000||c.belly.current>Math.max(10,c.attributes?.Hunger??0)))throw Error('belly_invalid');
  if(c.notes!==undefined&&(typeof c.notes!=='string'||c.notes.length>4000))throw Error('notes_too_long');
  if (!c.name?.trim() || !c.creator?.trim()) throw Error('Name and creator required');
  if(c.name.length>100 || c.creator.length>100) throw Error('Maximum 100 characters');
  if(c.system&&![UNOFFICIAL,HEROES].includes(c.system))throw Error('unknown_game_system');
  if(c.system===HEROES){validateHero(c);return;}
  for(const r of Object.values(c.resources)) if(!Number.isInteger(r.current)||!Number.isInteger(r.max)||r.max<0||r.current<0||r.current>r.max) throw Error('Invalid resource');
}
export function duplicate(c,name,creator,full){const d=structuredClone(c);delete d.id;delete d.version;d.name=name.trim();d.creator=creator.trim();d.source_id=c.id;d.history=[];if(!full){if(d.system===HEROES){d.heroes.uses={};d.heroes.cooldowns={};d.heroes.artUses={};d.heroes.artTurns={};d.heroes.effects={};d.heroes.mountedId=null;d.heroes.mountFallPending=false;d.heroes.mountFallPenalty=false;d.heroes.tempHP=0;d.heroes.lowHPRounds=0;for(const mount of d.heroes.mounts||[])mount.hp.current=mount.hp.max;d.heroes.actions={main:false,secondary:false,movement:false};d.heroes.physicalSoulUsed=false;d.heroes.soulExhausted=false;d.heroes.defensePenalty=0;d.heroes.corruption=0;d.heroes.corruptionDays=0;d.heroes.turn=1;}d.notes='';for(const r of Object.values(d.resources))r.current=r.max;}validate(d);return d;}
export function rollDice(count,random=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296){if(!Number.isInteger(count)||count<1||count>40)throw Error('1–40 dice');return Array.from({length:count},()=>Math.floor(random()*6)+1);}
export const successes = dice => dice.filter(d=>d>=5).length;
export function record(before,after,label){after.history=[{label,at:new Date().toISOString(),before:{...structuredClone(before),history:[]}},...before.history].slice(0,30);while(after.history.length>1&&new TextEncoder().encode(JSON.stringify(after)).length>400000)after.history.pop();return after;}
