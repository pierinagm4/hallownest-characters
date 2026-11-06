import {test} from 'node:test';
import assert from 'node:assert/strict';
import {blank,record} from '../src/domain.js';
import {applyTemplate} from '../src/rules.js';
import {ensureChoices,toggleTrait,syncBuild,skillRank,inventoryTotals,catalogs} from '../src/creation.js';
import {renderTraitBuilder,renderSheetCatalog} from '../src/catalog-ui.js';
import {translate} from '../src/i18n.js';
const t=key=>translate('es',key);
const bug=()=>applyTemplate(blank('Bug','Creator'),'small');
test('builder reveals a subtrait after its parent is selected',()=>{let c=bug();assert.ok(!renderTraitBuilder(c,t).includes('data-guided-child="crushing-mandibles"'));c=toggleTrait(c,'crushing-mandibles',true);assert.ok(renderTraitBuilder(c,t).includes('data-guided-child="crushing-mandibles"'));});
test('informational sheet entries do not become dice actions',()=>{const c=toggleTrait(bug(),'horn',true),html=renderSheetCatalog(c,t);assert.ok(html.includes('data-action="inspect-entry"'));assert.ok(!html.includes('data-action="attack-entry"'));assert.ok(!html.includes('data-action="skill-roll"'));assert.ok(html.includes('p. 11'));});
test('editing a wounded saved character preserves current resources',()=>{let c=bug();c.id='saved';c.resources.Heart.current=2;c=toggleTrait(c,'hearty',true);syncBuild(c,{resetResources:true});assert.equal(c.resources.Heart.max,7);assert.equal(c.resources.Heart.current,2);c=applyTemplate(c,'large');assert.equal(c.resources.Heart.current,2);});
test('custom proficiency skills stack with examples up to rank three',()=>{const c=bug(),choice=ensureChoices(c);choice.proficiencies.soldier=2;choice.customProficiencies['custom-test']={id:'custom-test',name:'Explorer',skills:['Athletics','Climbing','Lore','Search'],page:45,pdfPage:46};choice.proficiencies['custom-test']=2;assert.equal(skillRank(c,'Athletics'),3);assert.equal(skillRank(c,'Climbing'),2);});
test('stored inventory contributes no carried bulk',()=>{const c=bug(),choice=ensureChoices(c),weapon=catalogs.equipment.find(x=>x.category==='Weapon'&&x.stats.Bulk==='2');choice.items.weapons.push({id:weapon.id,quantity:3,carried:true});assert.equal(inventoryTotals(c).bulk,6);choice.items.weapons[0].carried=false;assert.equal(inventoryTotals(c).bulk,0);});
test('history stays below database payload limits for large sheets',()=>{const c=bug();c.notes='x'.repeat(4000);let next=c;for(let i=0;i<80;i++)next=record(next,structuredClone(next),'change');assert.ok(new TextEncoder().encode(JSON.stringify(next)).length<=400000);assert.ok(next.history.length<=30);});

test('traits are browsable cards, with contextual subtraits and disabled over-budget choices',()=>{let c=bug();let html=renderTraitBuilder(c,t);assert.ok(html.includes('data-trait-card="horn"'));assert.ok(html.includes('data-trait-card="stinger"'));assert.ok(!html.includes('data-guided-root'));assert.ok(!html.includes('data-trait-card="oversized-mandibles"'));c=toggleTrait(c,'crushing-mandibles',true);assert.ok(renderTraitBuilder(c,t).includes('data-trait-card="oversized-mandibles"'));});

import {emphasizeRules} from '../src/catalog-text.js';
test('rule emphasis preserves escaped text and highlights costs',()=>{const html=emphasizeRules("+2 Hunger, bug's <img src=x>");assert.ok(html.includes('<strong>+2 Hunger</strong>'));assert.ok(html.includes('bug&#39;s'));assert.ok(!html.includes('<img'));});
