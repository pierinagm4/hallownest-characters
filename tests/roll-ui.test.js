import {test} from 'node:test';
import assert from 'node:assert/strict';
import {rollPlan,renderStatButtons,renderRollPanel} from '../src/roll-ui.js';
import {translate} from '../src/i18n.js';
const t=(key,p)=>translate('es',key,p);
test('roll adjustments do not turn Stamina costs into bonus dice',()=>{assert.deepEqual(rollPlan({dice:3,cost:0,rerolls:1,label:'Might'},{modifier:2,stamina:2,extraRerolls:1},3),{dice:5,cost:2,allowance:2,label:'Might'});});
test('roll validation rejects fractional, oversized or unaffordable rolls',()=>{for(const values of [{modifier:-3},{modifier:38},{modifier:.5},{allowance:-1},{extraRerolls:50},{stamina:4}])assert.throws(()=>rollPlan({dice:3,rerolls:0},values,3));});
test('stat actions explain automatic fractional rerolls',()=>{const c={attributes:{Might:3.5,Insight:3,Shell:2,Grace:4,Cute:1,Spook:2}};const html=renderStatButtons(c,t);assert.ok(html.includes('3d6'));assert.ok(html.includes('1 repetición'));assert.equal((html.match(/data-action="attribute-roll"/g)||[]).length,6);});
test('pending rolls expose successes, explicit saving and bounded reroll controls',()=>{const c={resources:{Stamina:{current:3}},attributes:{Might:3.5}};const html=renderRollPanel(c,{attribute:'Might',label:'Might',dice:3,rerolls:1},{dice:[2,5,6],cost:0,allowance:1,selected:[],rerolls:[]},t);assert.ok(html.includes('Guardar resultado y aplicar coste'));assert.ok(html.includes('Seleccionar dados sin éxito'));assert.ok(html.includes('no se ha gastado Stamina'));assert.ok(html.includes('role="status"'));});
