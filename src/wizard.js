import {captureCharacterGender} from './name-suggestions.js';
import {captureOrigin} from './origins.js';
import {applyTemplate} from './rules.js';
export const wizardSteps=['identity','template_step','abilities_step','equipment_step','review_step'];
export const buildGroups=[[],['description'],['traits','subtraits','paths','proficiencies'],['charms','inventory','weapons','armor','techniques','milestones'],[]];
export function captureStep(draft,step,values){
 let next=structuredClone(draft);
 if(step===0){captureCharacterGender(next,values);next.name=(values.name??next.name).trim();next.creator=(values.creator??next.creator).trim();captureOrigin(next,values);}
 if(step===1&&values.template&&values.template!==next.build.template)next=applyTemplate(next,values.template);
 for(const k of buildGroups[step]||[])if(values[k]!==undefined)next.build[k]=values[k];
 if(step===3&&values.geo!==undefined)next.geo=Math.max(0,Math.min(1000000000,Math.trunc(Number(values.geo)||0)));
 if(step===4){for(const k of Object.keys(next.resources)){if(values[k+'Max']!==undefined)next.resources[k].max=Number(values[k+'Max']);if(values[k+'Current']!==undefined)next.resources[k].current=Number(values[k+'Current']);}if(values.notes!==undefined)next.notes=values.notes;}
 return next;
}
