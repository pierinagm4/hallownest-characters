export const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const spanish=t=>t('locale_code')==='es';
export const entryName=(entry,t)=>entry?(spanish(t)?entry.nameEs||entry.name:entry.name):'';
export const entryText=(entry,t)=>entry?(spanish(t)?entry.textEs||entry.text:entry.text)||'':'';
export const entryCategory=(entry,t)=>entry?(spanish(t)?entry.categoryEs||entry.category:entry.category)||'':'';
export const skillDisplay=(entry,index,t)=>spanish(t)?entry.skillsEs?.[index]||entry.skills[index]:entry.skills[index];
export function source(entry,t){return `<span class="source-ref">${t('rulebook_page',{page:entry.page})} · PDF ${entry.pdfPage}</span>`;}
export function description(entry,t){const text=entryText(entry,t)||(entry.skills||[]).map((_,i)=>skillDisplay(entry,i,t)).join(' · ');return `<p>${escapeHtml(text)}</p>${source(entry,t)}${spanish(t)&&entry.text?`<details class="original-rule"><summary>${t('view_original_english')}</summary><p lang="en">${escapeHtml(entry.text)}</p></details>`:''}`;}
export function preview(entry,t){const text=entryText(entry,t)||(entry.skills||[]).map((_,i)=>skillDisplay(entry,i,t)).join(' · ');const short=text.length>330?text.slice(0,330).replace(/\s+\S*$/,'')+'…':text;return `<div class="catalog-preview"><strong>${escapeHtml(entryName(entry,t))}</strong><p>${escapeHtml(short)}</p>${source(entry,t)}${text.length>330?`<details><summary>${t('read_full_description')}</summary>${description(entry,t)}</details>`:''}</div>`;}
