import {isHeroes} from './systems.js';
import {escapeHtml as esc} from './catalog-text.js';
export function renderCharacterProgress(c,t){
 const level=c.heroes?.level;
 const text=isHeroes(c)?(Number.isInteger(level)&&level>=1&&level<=5?t('character_level',{level}):t('character_progress_unknown')):t('character_milestones',{count:c.choices?.milestones?.length??String(c.build?.milestones||'').split('\n').filter(x=>x.trim()).length});
 return `<span class="character-progress">${esc(text)}</span>`;
}
