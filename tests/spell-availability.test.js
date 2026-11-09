import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newHero,chooseHeroRace,chooseHeroClass,heroCatalog,heroSpellAllowed,toggleHeroSpell,heroErrors} from '../src/heroes/engine.js';
import {renderHeroesEquipment,renderClassSelector,renderHeroesSheet} from '../src/heroes/ui.js';
import {translate} from '../src/i18n.js';
const make=()=>chooseHeroClass(chooseHeroRace({...newHero(),name:'Test',creator:'Test'},'los-mantis'),'tejedora-de-seda');
test('class category restrictions apply at every level including a level two Baldur Seer',()=>{
 for(const cl of heroCatalog.classes.filter(x=>x.spellCategories.length))for(let level=1;level<=5;level++){
  let c=chooseHeroClass(chooseHeroRace({...newHero(),name:'Test',creator:'Test'},'baldurs'),cl.id);c.heroes.level=level;
  for(const spell of heroCatalog.spells){const allowed=cl.spellCategories.includes(spell.category);assert.equal(heroSpellAllowed(c,spell.id),allowed);if(!allowed)assert.throws(()=>toggleHeroSpell(c,spell.id,true),/spell_limit/);}
  for(const lang of ['es','en']){const t=(k,p)=>translate(lang,k,p),html=renderHeroesEquipment(c,t);for(const spell of heroCatalog.spells)assert.equal(html.includes(`data-hero-spell="${spell.id}"`),cl.spellCategories.includes(spell.category));}
 }
 let c=chooseHeroClass(make(),'el-vidente');c.heroes.level=2;
 const outside=heroCatalog.spells.find(x=>x.category==='enhancement');c.heroes.spells=[outside.id];assert.ok(heroErrors(c).includes('heroes_spell_limit'));
 for(const lang of ['es','en']){const t=(k,p)=>translate(lang,k,p);assert.ok(renderHeroesEquipment(c,t).includes(t('heroes_spell_class_restricted')));}
 c=toggleHeroSpell(c,outside.id,false);assert.deepEqual(heroErrors(c),[]);
});
test('class and sheet explain that spells can be selected later in either language',()=>{const c=make();for(const lang of ['es','en']){const t=(k,p)=>translate(lang,k,p);assert.ok(renderClassSelector(c,t).includes(t('heroes_spells_choose_later')));assert.ok(renderHeroesSheet(c,t).includes(t('heroes_spells_sheet_selection')));}});
