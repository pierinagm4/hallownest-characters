import {test} from 'node:test';
import assert from 'node:assert/strict';
import details from '../src/heroes/creature-details.json' with {type:'json'};
import {creatures} from '../src/heroes/mounts.js';
import {renderCreatureReference} from '../src/heroes/creature-reference.js';
import {renderCompendiumDetail} from '../src/heroes/compendium.js';
import {translate} from '../src/i18n.js';
const es=(k,p)=>translate('es',k,p),en=(k,p)=>translate('en',k,p);
const dice=text=>(text.match(/\b\d+d\d+\b/g)||[]).sort();
test('all 46 creature and phase references include fully translated combat, source behavior and optional loot',()=>{
 assert.deepEqual(Object.keys(details).sort(),creatures.map(x=>x.id).sort());
 for(const [id,x] of Object.entries(details)){
  assert.ok(x.combatEs.length>50,id);assert.ok(x.combatEn.length>50,id);
  for(const key of ['behavior','loot'])assert.equal(Boolean(x[key+'Es']),Boolean(x[key+'En']),id+key);
  // Keep damage dice and their multiplicity identical across translations.
  for(const key of ['combat','loot'])assert.deepEqual(dice(x[key+'Es']),dice(x[key+'En']),id+key);
  for(const note of x.notes||[])assert.ok(note.textEs&&note.textEn,id);
  for(const t of [es,en]){
   const html=renderCompendiumDetail(t,{kind:'creatures',id});
   for(const section of ['combat','behavior','loot'])assert.ok(html.includes(`data-creature-section="${section}"`),id+section);
   assert.ok(html.includes(`seres-de-hallownest-v1.3.pdf#page=${creatures.find(c=>c.id===id).page}`));
   assert.ok(!html.includes('undefined')&&!html.includes('Read the full attacks'));
   assert.ok(!html.includes('compendium-add-weapon')&&!html.includes('hero-attack'));
  }
 }
});
test('boss phases preserve full recharge, summon, area and item reward rules',()=>{
 const mawlek=renderCompendiumDetail(en,{kind:'creatures',id:'mawlek-incubador'});
 for(const text of ['recharge 3 turns','1d4','1d6','25%','1d10','Corrupt Heart','Brood Claw','critical hit'])assert.ok(mawlek.includes(text),text);
 const queen=renderCompendiumDetail(en,{kind:'creatures',id:'tremartita-reina-fase-2'});
 for(const text of ['Corrupt Cyclone','cannot be dodged','Deafening Roar','30–50 Geo per player','Green Crystal','+1','RA','not for each phase'])assert.ok(queen.includes(text),text);
 const master=renderCompendiumDetail(es,{kind:'creatures',id:'maestro-de-las-almas'});
 for(const text of ['Fase 2','Frenesí de Teletransportes','Núcleo del Maestro','50–100 Geo','descanso largo'])assert.ok(master.includes(text),text);
});
test('guide 2.6 resolves conflicting general states without inventing missing saves or loot amounts',()=>{
 for(const id of ['vengamosca','cavasuelos','gran-saltamontes'])for(const lang of ['Es','En']){
  assert.ok(details[id]['combat'+lang].includes('−1'));
  assert.ok(details[id]['combat'+lang].includes('FUE'));
  assert.equal(details[id].notes[0].guidePage,13);
 }
 assert.ok(details['maestro-de-las-almas'].combatEn.includes('for 3 turns'));
 assert.ok(details['maestro-de-las-almas'].notes.some(n=>n.textEn.includes('does not specify the save attribute')));
 const master=renderCreatureReference('maestro-de-las-almas',en);
 assert.ok(master.includes('/manual/heroes-de-hollownest-v2.6.pdf#page=13'));
 assert.ok(details.maskfly.notes[0].textEn.includes('6 squares'));
 assert.ok(details.funglobo.notes[0].textEn.includes('passive’s trigger'));
});
test('absent behavior and loot are explicit, passives are distinct and English has no Spanish fallback',()=>{
 const enHtml=renderCreatureReference('flukcg',en),esHtml=renderCreatureReference('flukcg',es);
 assert.ok(enHtml.includes('does not describe specific behavior'));
 assert.ok(enHtml.includes('does not specify optional loot'));
 assert.ok(!enHtml.includes('Comportamiento')&&!enHtml.includes('Acción'));
 assert.ok(esHtml.includes('Comportamiento')&&esHtml.includes('Botín opcional'));
 assert.ok(enHtml.includes('compendium-ability-passive'));
 assert.ok(enHtml.includes('guide-reading-panel'));
 const root=renderCompendiumDetail(en,{kind:'creatures',id:'raices-del-vacio'});
 assert.ok(root.includes('stops regenerating the Queen'));
 assert.ok(root.includes('15'));
 assert.ok(root.includes('each root'));
 assert.ok(!root.includes('<dt>FUE'));
});
test('reference text and headings are escaped and never become executable PDF markup',()=>{
 const entry=details.vengamosca,original=entry.combatEn;
 try{
  entry.combatEn='<img src=x onerror=alert(1)>: <script>bad()</script> 1d6';
  const html=renderCreatureReference('vengamosca',en);
  assert.ok(html.includes('&lt;img')&&html.includes('&lt;script&gt;'));
  assert.ok(!html.includes('<script>')&&!html.includes('<img src=x'));
  assert.ok(html.includes('<strong>1d6</strong>'));
 }finally{entry.combatEn=original;}
});
