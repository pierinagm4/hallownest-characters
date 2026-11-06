import {test} from 'node:test';
import assert from 'node:assert/strict';
import {catalogs} from '../src/creation.js';
import {entryName,entryText} from '../src/catalog-text.js';
import {translate} from '../src/i18n.js';
const es=(key,values)=>translate('es',key,values),en=(key,values)=>translate('en',key,values);
test('every catalog entry has translated names and descriptions',()=>{for(const [kind,items]of Object.entries(catalogs))for(const x of items){assert.ok(x.nameEs?.trim(),kind+': '+x.id);if(x.text)assert.ok(x.textEs?.trim(),kind+': '+x.id);if(x.skills)assert.equal(x.skillsEs.length,x.skills.length);assert.ok(!x.textEs?.includes('HKSTAT'));}});
test('selected locale switches rule content as well as titles',()=>{const horn=catalogs.traits.find(x=>x.id==='horn');assert.equal(entryName(horn,en),'Horn');assert.notEqual(entryName(horn,es),entryName(horn,en));assert.equal(entryText(horn,en),horn.text);assert.equal(entryText(horn,es),horn.textEs);});
