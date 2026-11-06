// Small inline icons; visible text remains the accessible control name.
const paths={home:'M3 10 12 3l9 7M5 9v12h5v-7h4v7h5V9',create:'M12 5v14M5 12h14',edit:'m4 16-1 5 5-1L20 8l-4-4L4 16M14 6l4 4',duplicate:'M9 9h12v12H9zM15 9V3H3v12h6',undo:'M9 4 4 9l5 5M4 9h10a7 7 0 0 1 0 14',open:'M9 3H3v18h18v-6M13 3h8v8M21 3 10 14'};
export function icon(name){return paths[name]?`<svg aria-hidden="true" focusable="false" class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`:'';}
