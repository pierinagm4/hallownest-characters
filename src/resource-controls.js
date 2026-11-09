import {escapeHtml as esc} from './catalog-text.js';
export function resourceDelta(raw,sign){
 const text=String(raw??'').trim(),amount=text===''?1:Number(text);
 if(![1,-1].includes(sign)||!Number.isSafeInteger(amount)||amount<0||amount>1000000000)throw Error('heroes_invalid_resource');
 return sign*amount;
}
export function renderResourceStepper(c,key,t){
 const r=c.resources[key],label=t(key==='HP'?'heroes_hp':'heroes_soul_reserve');
 return `<form class="hero-resource-delta-form" data-resource-key="${key}" aria-label="${esc(label)}"><label class="form-label" for="hero-amount-${key}">${t('resource_change_amount')}</label><div class="resource-stepper"><button type="submit" class="btn btn-outline-primary" name="operation" value="-1" aria-label="${esc(t('resource_subtract',{resource:label}))}" ${r.current===0?'disabled':''}>−</button><input class="form-control" id="hero-amount-${key}" name="amount" type="number" inputmode="numeric" min="0" max="1000000000" step="1" placeholder="1" aria-describedby="hero-resource-status-${key}"><button type="submit" class="btn btn-outline-primary" name="operation" value="1" aria-label="${esc(t('resource_add',{resource:label}))}" ${r.current>=r.max?'disabled':''}>+</button></div><small id="hero-resource-status-${key}" class="hero-resource-save-status muted" role="status" aria-live="polite">${t('resource_stepper_help')}</small></form>`;
}
