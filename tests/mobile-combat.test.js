import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {resourceDelta,renderResourceStepper} from '../src/resource-controls.js';
import {diceScreenLayout,mobileDiceMotions,mobileDiceViewport,numberPhysicalFaces,createDicePlaybackClock} from '../src/dice-visuals.js';
import {newHero,chooseHeroRace,chooseHeroClass,heroResource,heroCheckStats,heroStats,resetHeroPeriod,resetHeroDefense,useHeroAbility,heroAbilities,heroCommitFeatureRoll,rollHero,applyHeroSpell} from '../src/heroes/engine.js';
import {renderHeroesSheet,renderHeroRollDialog} from '../src/heroes/ui.js';
import {renderCombatGuide} from '../src/heroes/combat-guide.js';
import {renderAbilityUseDialog} from '../src/heroes/ability-use.js';
import {renderHeroCreationSummary,toggleCreationSummary} from '../src/heroes/creation-summary.js';
import {renderCompendium,renderCompendiumDetail,compendiumEntry} from '../src/heroes/compendium.js';
import {referenceCatalogs} from '../src/heroes/catalog-reference.js';
import {translate} from '../src/i18n.js';
import {escapeHtml} from '../src/catalog-text.js';
import {repeatRollForm} from '../src/roll-repeat.js';
const es=(k,p)=>translate('es',k,p),en=(k,p)=>translate('en',k,p);
const hero=()=>{const c=chooseHeroClass(chooseHeroRace(newHero(),'los-mantis'),'guardian-del-sueno');c.name='Test';c.creator='GM';return c;};
test('roll again preserves advantage, critical and repeated feature choices without reusing the previous outcome',()=>{
 const entries=[['mode','advantage'],['modifier','2'],['critical','on'],['dc','15'],['attackAttribute','FUE'],['feature','one'],['feature','two']],snapshot=structuredClone(entries),form=repeatRollForm(entries);
 assert.equal(form.get('mode'),'advantage');assert.equal(form.get('modifier'),'2');assert.equal(form.get('dc'),'15');assert.ok(form.has('critical'));assert.deepEqual(form.getAll('feature'),['one','two']);assert.deepEqual(entries,snapshot);
 const c=hero(),before=structuredClone(c),a=rollHero('1d20+FUE',heroCheckStats(c),{mode:form.get('mode'),random:()=>0}),b=rollHero('1d20+FUE',heroCheckStats(c),{mode:form.get('mode'),random:()=>.95});
 assert.notDeepEqual(a.dice,b.dice);assert.equal(a.dice.length,2);assert.equal(b.dice.length,2);assert.deepEqual(c,before);
});
test('resource amount defaults to one, honors positive amounts and never permits invalid subtraction inputs',()=>{
 for(const raw of ['',null,' ']){assert.equal(resourceDelta(raw,1),1);assert.equal(resourceDelta(raw,-1),-1);}
 assert.equal(resourceDelta(' 4 ',-1),-4);assert.equal(resourceDelta('12',1),12);
 for(const raw of ['NaN','-1','0.5','1000000001'])assert.throws(()=>resourceDelta(raw,1),/invalid_resource/);
 let c=hero();c=heroResource(c,'HP',resourceDelta('4',-1));assert.equal(c.resources.HP.current,c.resources.HP.max-4);c=heroResource(c,'HP',resourceDelta('',1));assert.equal(c.resources.HP.current,c.resources.HP.max-3);c=heroResource(c,'HP',resourceDelta('999',-1));assert.equal(c.resources.HP.current,0);
 for(const key of ['HP','RA'])assert.ok(renderResourceStepper(c,key,es).includes('class="resource-stepper"'));
});
test('mobile dice rotate in place, show every die and settle on each requested value on iPhone 15 sizes',()=>{
 assert.ok(mobileDiceViewport(393,852));assert.ok(mobileDiceViewport(852,393,true));assert.ok(!mobileDiceViewport(1200,800));
 for(const [width,height]of [[345,380],[390,175]])for(const sides of [4,6,8,10,12,20])for(const count of [1,2,8,40]){
  const dice=Array.from({length:count},(_,i)=>i%sides+1),layout=diceScreenLayout(count,width,height,{reservedHeight:24}),first=mobileDiceMotions(layout,sides,dice,0),mid=mobileDiceMotions(layout,sides,dice,.4),last=mobileDiceMotions(layout,sides,dice,1);
  assert.equal(last.length,count);assert.notDeepEqual(first[0].quaternion,mid[0].quaternion);
  for(let i=0;i<count;i++){assert.ok(Math.abs(first[i].x-last[i].x)<layout[i].size*.1);assert.ok(Math.abs(last[i].x-layout[i].x)<layout[i].size*.1);assert.ok(Math.abs(last[i].x)+layout[i].size/2<width/2);assert.ok(Math.abs(last[i].y)+layout[i].size/2<height/2);const q=new THREE.Quaternion(...['x','y','z','w'].map(k=>last[i].quaternion[k])),top=numberPhysicalFaces(sides).reduce((a,b)=>a.normal.clone().applyQuaternion(q).z>b.normal.clone().applyQuaternion(q).z?a:b);assert.equal(top.value,dice[i]);}
 }
 const clock=createDicePlaybackClock(5,{mobile:true});assert.equal(clock.duration,1.2);assert.equal(clock.tick(0).progress,0);for(let ms=16;ms<1400;ms+=16)clock.tick(ms);assert.equal(clock.tick(1400).settled,true);
});
test('compact stats have an accessible expand control that retains user choice on re-render',()=>{
 const c=hero(),collapsed=renderHeroCreationSummary(c,es);assert.ok(collapsed.includes('data-summary-toggle'));assert.ok(collapsed.includes('aria-expanded="false"'));assert.ok(collapsed.includes('class="hero-summary-details"'));
 let open=false;const panel={classList:{contains:()=>open,toggle:(name,value)=>{open=value;}}},button={closest:()=>panel,setAttribute:(name,value)=>assert.equal(value,String(open))};
 toggleCreationSummary(button);assert.equal(open,true);assert.ok(renderHeroCreationSummary(c,en).includes('aria-expanded="true"'));toggleCreationSummary(button);assert.equal(open,false);
});
test('zero Soul applies penalties even for legacy flags; recovering one clears them and the visible warning',()=>{
 let c=hero();const a=heroStats(c);c=heroResource(c,'RA',-c.resources.RA.current);assert.equal(heroCheckStats(c).FVO,a.FVO-2);assert.equal(heroCheckStats(c).DES,a.DES-2);
 assert.ok(renderHeroesSheet(c,es).includes('resource-exhaustion-notice'));
 c=heroResource(c,'RA',1);c.heroes.soulExhausted=true;assert.equal(heroCheckStats(c).DES,a.DES);assert.equal(heroCheckStats(c).FVO,a.FVO);assert.ok(!renderHeroesSheet(c,es).includes('resource-exhaustion-notice'));
});
test('defence wear persists across turns/rest categories until the explicit reset and rolls include it once',()=>{
 const c=hero();c.heroes.defensePenalty=3;
 for(const period of ['combat','short','long','day'])assert.equal(resetHeroPeriod(c,period).heroes.defensePenalty,3);
 const roll=rollHero('1d6+DEF',heroCheckStats(c),{random:()=>0});assert.equal(roll.total-3,1+heroStats(c).DEF-3);
 const reset=resetHeroDefense(c);assert.equal(reset.heroes.defensePenalty,0);assert.equal(c.heroes.defensePenalty,3);
 assert.ok(renderHeroesSheet(c,es).includes('data-action="hero-defense-reset"'));
});
test('paid ability and spell effects deduct Soul once, preserve inputs and keep corruption explicit',()=>{
 const c=hero(),ability=heroAbilities(c).find(a=>a.id==='guardian-del-sueno-level-1'),soul=c.resources.RA.current;
 const used=useHeroAbility(c,ability.id);assert.equal(used.resources.RA.current,soul-ability.cost);assert.equal(c.resources.RA.current,soul);
 const dry=heroResource(c,'RA',-soul);assert.throws(()=>useHeroAbility(dry,ability.id),/insufficient_soul/);const corrupt=useHeroAbility(dry,ability.id,{allowCorruption:true,random:()=>0});assert.equal(corrupt.resources.RA.current,0);assert.equal(corrupt.heroes.corruption,ability.cost);
 const options=renderAbilityUseDialog(c,ability,es);assert.ok(options.includes('hero-ability-confirm'));assert.ok(options.includes('name="corruption"'));
 let paid=applyHeroSpell(c,4,'success').character;assert.equal(paid.resources.RA.current,soul-4);paid=heroCommitFeatureRoll(paid,{kind:'damage',action:'hero-spell-damage'},{});assert.equal(paid.resources.RA.current,soul-4);
 const pending={dice:[12,18],sides:20,total:18,modifier:0,mode:'advantage'};for(const t of [es,en])assert.ok(renderHeroRollDialog({label:'Test',kind:'check',formula:'1d20+FVO',bonus:0},pending,c,t).includes('hero-roll-again'));
});
test('combat guide is sectioned, bilingual, source-linked and makes manual defence reset explicit',()=>{
 for(const t of [es,en]){const html=renderCombatGuide(t);assert.equal((html.match(/<section /g)||[]).length,9);assert.ok(html.includes('combat-guide-title'));assert.ok(html.includes('compendium-detail-section'));assert.ok(html.includes('heroes-de-hollownest-v2.6.pdf#page=13'));assert.ok(html.replace(/<[^>]+>/g,'').includes('1d6'));assert.ok(html.includes(t('heroes_reset_defense')));}
});
test('Charms, classes and races are browsable and localized without adding other categories as mounts',()=>{
 for(const [kind,count]of [['races',20],['classes',13],['charms',24]]){
  assert.equal(referenceCatalogs[kind].length,count);
  for(const t of [es,en]){const cards=renderCompendium(t,{kind});assert.equal((cards.match(/data-action="compendium-inspect"/g)||[]).length,count);for(const entry of referenceCatalogs[kind]){assert.equal(compendiumEntry(kind,entry.id),entry);const html=renderCompendiumDetail(t,{kind,id:entry.id,character:hero()});if(entry.image)assert.ok(html.includes(entry.image));assert.ok(html.includes(entry.sourcePdf+'#page='+entry.page));assert.ok(!html.includes('undefined'));assert.ok(!html.includes('compendium-add-mount'));if(kind==='charms'){assert.ok(html.includes('compendium-add-charm'));assert.equal((html.match(/<img/g)||[]).length,1);}else for(const ability of entry.abilities)assert.ok(html.includes(escapeHtml(t===es?ability.nameEs:ability.nameEn)));}}
 }
});

test('mobile dice settle with the result face centered and directly facing the viewer',()=>{for(const sides of [2,4,6,8,10,12,20])for(let result=1;result<=sides;result++){const layout=diceScreenLayout(1,393,852,{mobile:true}),motion=mobileDiceMotions(layout,sides,[result],1)[0],q=new THREE.Quaternion(motion.quaternion.x,motion.quaternion.y,motion.quaternion.z,motion.quaternion.w),face=numberPhysicalFaces(sides,result).find(f=>f.value===result),normal=face.normal.clone().applyQuaternion(q),center=face.center.clone().applyQuaternion(q);assert.ok(Math.abs(normal.x)<.00001);assert.ok(Math.abs(normal.y)<.00001);assert.ok(normal.z>.99999);assert.ok(Math.abs(motion.x+center.x*layout[0].size*.5-layout[0].x)<.00001);assert.ok(Math.abs(motion.y-center.y*layout[0].size*.5-layout[0].y)<.00001);}});
