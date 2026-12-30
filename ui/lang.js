// Korean or English, chosen with the button at the top right and kept on this device.
// Everything is written in Korean in the code. kr('한국어') gives it back in the language chosen now, kr('한국어','English') when the English stands beside it.
// en({'한국어':'English',…}) adds words to the list. Menus, notes and the names of chosen things go through kr() by themselves: there it is enough to add the words.
// Call kr() at the moment a text is shown, never once at the start, so that a change is seen at once.
// Fixed text in the page: <b data-en="English">한국어</b>, and data-en-label="…" for the aria-label and the title.
const KEY='lang',heard=new Set(),WORDS=new Map();let L=null;try{L=localStorage.getItem(KEY)}catch{}
if(L!=='ko'&&L!=='en')L=(navigator.languages||[navigator.language||'ko']).some(l=>/^ko\b/i.test(l))?'ko':'en';
export const missing=new Set(),lang=()=>L,en=o=>{for(const k in o)WORDS.set(k,o[k])},onLang=f=>{heard.add(f);return()=>heard.delete(f)};
export const kr=(ko,e)=>{if(L!=='en'||!ko)return ko;const t=e??WORDS.get(ko);if(t==null&&/[가-힣]/.test(ko))missing.add(ko);return t??ko};
const words=e=>[...e.childNodes].find(n=>n.nodeType===3&&n.data.trim());
export function paint(root=document){for(const e of root.querySelectorAll('[data-en]')){const n=words(e);if(!n)continue;e.dataset.ko??=n.data;n.data=L==='en'?e.dataset.en:e.dataset.ko}
 for(const e of root.querySelectorAll('[data-en-label]')){e.dataset.koLabel??=e.getAttribute('aria-label')||'';const l=L==='en'?e.dataset.enLabel:e.dataset.koLabel;e.setAttribute('aria-label',l);if(e.title)e.title=l}}
export function setLang(l){if(l===L)return;L=l;try{localStorage.setItem(KEY,l)}catch{}document.documentElement.lang=l;paint();for(const f of heard)f(l)}
document.documentElement.lang=L;paint();
