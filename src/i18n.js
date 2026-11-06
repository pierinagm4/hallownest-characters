import es from './locales/es.json' with {type:'json'};
import en from './locales/en.json' with {type:'json'};
export const locales={es,en};
export function translate(locale,key,params={}){const text=locales[locale]?.[key]??en[key]??key;return text.replace(/\{(\w+)\}/g,(_,name)=>String(params[name]??`{${name}}`));}
