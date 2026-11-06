// Source: supplied rulebook v1.0.15, printed p10 / PDF p11.
export const templates={
 small:{Might:2,Insight:3,Shell:3,Grace:4,Heart:6,Stamina:3,Soul:3,Cute:1.5,Spook:1,socialBonus:1,Hunger:-1,maxHunger:15,Speed:7},
 average:{Might:3,Insight:3,Shell:3,Grace:3,Heart:7,Stamina:3,Soul:3,Cute:1,Spook:1,socialBonus:1.5,Hunger:4,maxHunger:20,Speed:6},
 large:{Might:4,Insight:3,Shell:4,Grace:2,Heart:8,Stamina:3,Soul:3,Cute:1,Spook:1.5,socialBonus:1,Hunger:9,maxHunger:25,Speed:5}
};
export function applyTemplate(c,id){const base=templates[id];if(!base)throw Error('Unknown template');const next=structuredClone(c);next.build.template=id;next.attributes={...base};for(const k of ['Heart','Soul','Stamina'])next.resources[k]={current:c.id?Math.min(c.resources[k]?.current??base[k],base[k]):base[k],max:base[k]};return next;}
// p5: reroll selected dice once, retaining the better result per die.
export function rerollSelected(dice,indices,allowance,roll){if(new Set(indices).size!==indices.length||indices.length>allowance||indices.some(i=>!Number.isInteger(i)||i<0||i>=dice.length))throw Error('Invalid reroll selection');const next=[...dice];for(const i of indices)next[i]=Math.max(next[i],roll());return next;}
