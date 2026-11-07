import details from './creature-details.json' with {type:'json'};
import {escapeHtml as esc} from '../catalog-text.js';

// Reference text is escaped before emphasis; PDF content never becomes markup.
const ruleText=text=>esc(text).replace(/\b(?:\d+d\d+|(?:DC|CD) \d+|HP|DEF|FUE|DES|FVO|RA)\b/g,'<strong>$&</strong>');
const paragraphs=text=>text.split(/\n\n+/).filter(Boolean);
function blocks(text,{combat=false}={}){
 return paragraphs(text).map(paragraph=>{
  const split=paragraph.indexOf(':');
  const heading=split>=0?paragraph.slice(0,split):'';
  const body=split>=0?paragraph.slice(split+1).trim():paragraph;
  const passive=/\((?:Pasiva|Passive)\)/.test(heading);
  if(combat&&/^(?:Fase|Phase) 2\b/.test(paragraph))return `<h4 class="compendium-phase">${esc(paragraph)}</h4>`;
  return `<${combat?'article':'div'} class="${combat?'compendium-ability guide-reading-panel'+(passive?' compendium-ability-passive':''):'compendium-reference-paragraph'}">${heading?`<h4 class="h6">${esc(heading.replace(/^\d+\.\s*/,''))}</h4>`:''}<p>${ruleText(body)}</p></${combat?'article':'div'}>`;
 }).join('');
}
export function renderCreatureReference(id,t){
 const x=details[id];if(!x)return '';
 const es=t('locale_code')==='es',L=(a,b)=>es?a:b,field=key=>x[key+(es?'Es':'En')];
 const section=(key,title,body)=>`<section class="guide-reading-panel compendium-detail-section" data-creature-section="${key}" tabindex="0"><h3 class="h5">${title}</h3>${body}</section>`;
 return section('combat',L('Ataques y habilidades','Attacks and abilities'),blocks(field('combat'),{combat:true}))+
 section('behavior',L('Comportamiento','Behavior'),field('behavior')?blocks(field('behavior'))+(x.behaviorPage?`<p class="small mt-3"><a href="/manual/seres-de-hallownest-v1.3.pdf#page=${x.behaviorPage}" target="_blank" rel="noopener">${L('Comportamiento · página','Behavior · page')} ${x.behaviorPage}</a></p>`:''):`<p class="muted">${L('Esta ficha del catálogo no describe un comportamiento específico. El GM decide cómo actúa durante el encuentro.','This catalogue entry does not describe specific behavior. The GM decides how it acts during the encounter.')}</p>`)+
 section('loot',L('Botín opcional','Optional loot'),field('loot')?`<p class="field-help">${L('El GM decide si concede este botín. Consultarlo no lo añade al inventario.','The GM decides whether to award this loot. Viewing it does not add it to inventory.')}</p>`+blocks(field('loot')):`<p class="muted">${L('La ficha no indica botín opcional.','The entry does not specify optional loot.')}</p>`)+
 (x.notes?.length?section('notes',L('Aclaraciones de reglas','Rules clarifications'),`<p class="field-help">${L('Las reglas generales de la guía 2.6 tienen prioridad.','General rules in guide 2.6 take priority.')}</p>${x.notes.map(n=>`<div class="compendium-reference-paragraph"><p>${ruleText(L(n.textEs,n.textEn))}${n.guidePage?` <a href="/manual/heroes-de-hollownest-v2.6.pdf#page=${n.guidePage}" target="_blank" rel="noopener">${L('Guía 2.6 · p.','Guide 2.6 · p.')} ${n.guidePage}</a>`:''}</p></div>`).join('')}`):'');
}
export const creatureRewardText=(id,t)=>details[id]?.[t('locale_code')==='es'?'rewardEs':'rewardEn']||'';
