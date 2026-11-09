import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newHero,chooseHeroRace,chooseHeroClass,heroEntry} from '../src/heroes/engine.js';
import {renderHeroesSheet,heroDescription} from '../src/heroes/ui.js';
import {translate} from '../src/i18n.js';
test('learned spells display localized descriptions and manual references directly on the sheet',()=>{const c=chooseHeroClass(chooseHeroRace(newHero(),'baldurs'),'el-vidente');c.heroes.spells=['guardia-eterea'];const spell=heroEntry('spells','guardia-eterea');for(const lang of ['es','en']){const t=(k,p)=>translate(lang,k,p),html=renderHeroesSheet(c,t);assert.ok(html.includes(`<div class="hero-spell-description">${heroDescription(spell,t,{includeImage:false})}</div>`));assert.ok(html.includes('data-action="hero-cast"'));assert.ok(html.includes(`${spell.sourcePdf}#page=${spell.page}`));}});
