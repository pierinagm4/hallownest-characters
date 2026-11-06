import {test} from 'node:test';
import assert from 'node:assert/strict';
import {captureStep} from '../src/wizard.js';
import {blank} from '../src/domain.js';
test('wizard preserves prior sections while moving back and forth',()=>{
 let c=blank('Bug','Creator');
 c=captureStep(c,1,{template:'small',description:'A wanderer'});
 c=captureStep(c,2,{traits:'Horn',paths:'Nail'});
 c=captureStep(c,3,{inventory:'Rations'});
 c=captureStep(c,2,{traits:'Horn, Wings',paths:'Nail'});
 assert.equal(c.build.description,'A wanderer');assert.equal(c.build.inventory,'Rations');assert.equal(c.build.traits,'Horn, Wings');assert.equal(c.resources.Heart.max,6);
});
test('unchanged template preserves manual resources; changed template resets them',()=>{
 let c=captureStep(blank('Bug','Creator'),1,{template:'small'});c.resources.Heart.current=2;
 c=captureStep(c,1,{template:'small'});assert.equal(c.resources.Heart.current,2);
 c=captureStep(c,1,{template:'large'});assert.equal(c.resources.Heart.current,8);
});

test('optional narrative origin survives the creation steps without mechanical changes',()=>{const c=captureStep(blank('Bug','Creator'),0,{origin:'A small traveling community'});const next=captureStep(c,1,{template:'small'});assert.equal(next.origin,'A small traveling community');assert.equal(next.resources.Heart.max,6);});
