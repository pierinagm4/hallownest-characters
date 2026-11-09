import {test} from 'node:test';
import assert from 'node:assert/strict';
import {compendiumCatalogs,renderCompendium} from '../src/heroes/compendium.js';
import {translate} from '../src/i18n.js';
const es=(key,params)=>translate('es',key,params),en=(key,params)=>translate('en',key,params);
test('empty category shows all catalogues with correctly typed detail and add actions',()=>{
 const total=Object.values(compendiumCatalogs).reduce((n,rows)=>n+rows.length,0);
 for(const t of [es,en]){
  const html=renderCompendium(t);
  assert.ok(html.includes('<option value="" selected>'));
  assert.equal((html.match(/data-action="compendium-inspect"/g)||[]).length,total);
  for(const [kind,entries]of Object.entries(compendiumCatalogs))assert.equal((html.match(new RegExp(`data-kind="${kind}"`,'g'))||[]).length,entries.length);
  assert.ok(!html.includes('data-kind=""'));assert.ok(!html.includes('undefined'));
 }
});
test('selected category filters immediately-rendered results and clearing it restores cross-category search',()=>{
 const all=renderCompendium(es,{query:'Uumuu'}),races=renderCompendium(es,{kind:'races',query:'Uumuu'}),creatures=renderCompendium(es,{kind:'creatures',query:'Uumuu'});
 assert.ok(all.includes('data-kind="races"'));assert.ok(races.includes('data-compendium-category'));assert.ok(races.includes('value="races" selected'));
 assert.ok(!creatures.includes('data-action="compendium-inspect"'));
 assert.ok(all.includes('/assets/heroes/v26/races/uumuu-v2.png'));
});
