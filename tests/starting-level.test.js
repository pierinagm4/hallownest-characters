import {heroWizardSteps} from '../src/heroes/nail-arts.js';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newHero,chooseHeroRace,chooseHeroClass,chooseStartingHeroLevel,heroStats,heroAbilities,heroSpellBudget,advanceHero,captureHero,validateHero,heroCatalog} from '../src/heroes/engine.js';
import {renderHeroesWizard} from '../src/heroes/ui.js';
import {renderHeroCreationSummary} from '../src/heroes/creation-summary.js';
import {renderCharacterProgress} from '../src/character-progress.js';
import {translate} from '../src/i18n.js';
const es=(k,p)=>translate('es',k,p),en=(k,p)=>translate('en',k,p);
function make(){const c=chooseHeroClass(chooseHeroRace(newHero(),'los-mantis'),'guardian-del-sueno');c.name='Test';c.creator='GM';return c;}
test('starting levels 1–5 match normal progression, resources, spell choices and unlocked features',()=>{
 for(let level=1;level<=5;level++){
  const initial=make(),selected=chooseStartingHeroLevel(initial,level);let normal=make();
  while(normal.heroes.level<level){normal.heroes.xp=50*normal.heroes.level;normal=advanceHero(normal);}
  assert.deepEqual(heroStats(selected),heroStats(normal));assert.deepEqual(heroAbilities(selected).map(x=>x.id),heroAbilities(normal).map(x=>x.id));
  assert.equal(heroSpellBudget(selected),heroSpellBudget(normal));assert.equal(selected.heroes.xp,0);
  for(const r of Object.values(selected.resources))assert.equal(r.current,r.max);
  assert.doesNotThrow(()=>validateHero(selected));assert.equal(initial.heroes.level,1);
 }
});
test('starting level survives race/class selection and lowering it prunes unavailable choices without deleting items',()=>{
 let c=chooseStartingHeroLevel(newHero(),5);c=chooseHeroClass(chooseHeroRace(c,'los-mantis'),'guardian-del-sueno');
 assert.equal(c.heroes.level,5);assert.equal(heroStats(c).slots,10);
 c.heroes.spells=heroCatalog.spells.slice(0,5).map(s=>s.id);c.heroes.arts=['golpe-relampago'];c.heroes.preparedArtId='golpe-relampago';
 const items=structuredClone(c.heroes.items),lower=chooseStartingHeroLevel(c,1);
 assert.equal(lower.heroes.level,1);assert.ok(lower.heroes.spells.length<=heroSpellBudget(lower));assert.deepEqual(lower.heroes.arts,[]);assert.equal(lower.heroes.preparedArtId,'');assert.deepEqual(lower.heroes.items,items);
 for(const bad of [0,6,1.5,NaN])assert.throws(()=>chooseStartingHeroLevel(c,bad),/heroes_invalid_progress/);
 assert.throws(()=>chooseStartingHeroLevel({...c,id:'saved'},2),/only_new/);
});
test('creator, review, live summary and home cards show selected level in both languages; unofficial sheets show milestones',()=>{
 const c=chooseStartingHeroLevel(make(),4);
 for(const t of [es,en]){
  const html=renderHeroesWizard(c,0,t);assert.ok(html.includes('data-hero-starting-level'));assert.ok(html.includes('value="4" selected'));assert.ok(html.includes('aria-describedby="hero-starting-level-help"'));
  assert.ok(renderHeroesWizard(c,heroWizardSteps(c).length-1,t).includes(t('heroes_starting_level_review',{level:4})));
  assert.ok(renderHeroCreationSummary(c,t).includes(t('character_level',{level:4})));
  assert.ok(renderCharacterProgress(c,t).includes(t('character_level',{level:4})));
  assert.ok(!renderHeroesWizard({...c,id:'saved'},0,t).includes('name="startingLevel"'));
 }
 assert.ok(renderCharacterProgress({choices:{milestones:[{},{}]}},es).includes('Hitos: 2'));
 const captured=captureHero(make(),0,{name:' Pelor ',creator:' GM ',startingLevel:'3'});assert.equal(captured.name,'Pelor');assert.equal(captured.creator,'GM');assert.equal(captured.heroes.level,3);
 const saved=captureHero({...make(),id:'saved'},0,{startingLevel:'5'});assert.equal(saved.heroes.level,1);
});
