import {test} from 'node:test';
import assert from 'node:assert/strict';
import {applyTemplate,rerollSelected} from '../src/rules.js';
import {blank} from '../src/domain.js';
import {locales,translate} from '../src/i18n.js';
test('verified templates preserve distinct heart and attributes',()=>{assert.equal(applyTemplate(blank('A','B'),'small').resources.Heart.max,6);assert.equal(applyTemplate(blank('A','B'),'large').attributes.Grace,2);});
test('rerolls retain better result and enforce allowance',()=>{assert.deepEqual(rerollSelected([5,1],[0,1],2,()=>3),[5,3]);assert.throws(()=>rerollSelected([1,2],[0,1],1,()=>6));assert.throws(()=>rerollSelected([1],[0,0],2,()=>6));});
test('locale keys match, with fallback and interpolation',()=>{assert.deepEqual(Object.keys(locales.es).sort(),Object.keys(locales.en).sort());assert.equal(translate('fr','small'),'Small');assert.equal(translate('es','missing'),'missing');});
