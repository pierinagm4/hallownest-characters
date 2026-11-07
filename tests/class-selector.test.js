import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newHero,chooseHeroRace,chooseHeroClass,heroCatalog} from '../src/heroes/engine.js';
import {renderClassSelector,renderHeroesWizard} from '../src/heroes/ui.js';
import {translate} from '../src/i18n.js';
const es=(key,p)=>translate('es',key,p),en=(key,p)=>translate('en',key,p);
test('class step presents thirteen choices in one selector instead of class cards',()=>{const c=chooseHeroRace(newHero(),'los-mantis'),html=renderHeroesWizard(c,2,es);assert.ok(html.includes('data-hero-class-select'));assert.equal((html.match(/<option /g)||[]).length,14);assert.ok(!html.includes('hero-choose-classes'));assert.ok(!html.includes('selected-class-reference'));});
test('selected class shows its stats, equipment, Charm, spell allowance and all five level abilities',()=>{const c=chooseHeroClass(chooseHeroRace(newHero(),'los-mantis'),'guardian-del-sueno'),html=renderClassSelector(c,es);assert.ok(html.includes('Guardián del Sueño'));assert.ok(html.includes('Lanza Espiritual'));assert.ok(html.includes('Coraza Etérea'));assert.ok(html.includes('Duro Golpe'));assert.ok(html.includes('Vórtice del Guardián'));assert.ok(html.includes('Se desbloquea al alcanzar el nivel 5'));assert.ok(html.includes('/assets/heroes/v26/charms/')); });
test('switching class changes the detail panel and preserves bilingual rules',()=>{let c=chooseHeroClass(chooseHeroRace(newHero(),'los-mantis'),'guardian-del-sueno');c=chooseHeroClass(c,'sabio-del-viento');const html=renderClassSelector(c,en);assert.ok(html.includes('Wind Sage'));assert.ok(html.includes('Gale Staff'));assert.ok(!html.includes('Guardian’s Vortex'));for(const cl of heroCatalog.classes)assert.ok(html.includes(cl.nameEn));});
