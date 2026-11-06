import {test} from 'node:test';
import assert from 'node:assert/strict';
import {clampImageZoom,renderImageViewer} from '../src/image-viewer.js';
import {heroCatalog} from '../src/heroes/engine.js';
import {translate} from '../src/i18n.js';
test('image zoom remains within the usable fit-to-view and four-times range',()=>{assert.equal(clampImageZoom(.5),1);assert.equal(clampImageZoom(5),4);assert.equal(clampImageZoom(2.5),2.5);assert.equal(clampImageZoom(NaN),1);});
test('race image viewer has named dialog, close, zoom, reset and keyboard-scrollable image in both languages',()=>{for(const lang of ['es','en']){const html=renderImageViewer(heroCatalog.races[0],'<Race>',k=>translate(lang,k));assert.ok(html.includes('aria-labelledby="race-art-title"'));assert.ok(html.includes('data-art-close autofocus'));assert.ok(html.includes('data-art-zoom="in"'));assert.ok(html.includes('data-art-zoom="out"'));assert.ok(html.includes('data-art-zoom="reset"'));assert.ok(html.includes('class="race-art-viewport" tabindex="0"'));assert.ok(html.includes('&lt;Race&gt;'));assert.ok(!html.includes('undefined'));}});
