// The album of moments: pictures of the street as it was, with the hour and the weather. They stay on this device (IndexedDB) and are never sent anywhere.
import {svg} from './ui.js?v=1';
const $=i=>document.getElementById(i),MARK='moments-last';
const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('till-home',1);r.onupgradeneeded=()=>r.result.createObjectStore('moments',{keyPath:'t'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const run=async(mode,f)=>{const d=await db();try{return await new Promise((ok,no)=>{const t=d.transaction('moments',mode),r=f(t.objectStore('moments'));t.oncomplete=()=>ok(r?.result);t.onerror=t.onabort=()=>no(t.error)})}finally{d.close()}};
export const all=async()=>(await run('readonly',s=>s.getAll())).reverse();
export const count=()=>run('readonly',s=>s.count());
const thumb=async b=>{const i=await createImageBitmap(b),c=document.createElement('canvas');c.width=c.height=132;const s=Math.min(i.width,i.height);c.getContext('2d').drawImage(i,(i.width-s)/2,(i.height-s)*.62,s,s,0,0,132,132);return c.toDataURL('image/jpeg',.82)};
export function badge(){let u=null;try{u=localStorage.getItem(MARK)}catch{}const b=$('b-moment');b.querySelector('img')?.remove();if(u?.startsWith('data:image/')){const i=new Image();i.alt='';i.src=u;b.prepend(i)}}
const remember=async()=>{const l=(await all())[0];try{l?localStorage.setItem(MARK,await thumb(l.blob)):localStorage.removeItem(MARK)}catch{}badge()};
export async function keep(m){await run('readwrite',s=>s.add(m));navigator.storage?.persist?.().catch(()=>{});await remember()}
let urls=[];const url=b=>{const u=URL.createObjectURL(b);urls.push(u);return u},free=()=>{urls.forEach(u=>URL.revokeObjectURL(u));urls=[]};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},btn=(c,ic,label,x)=>{const b=el('button',c);b.innerHTML=svg(ic);if(x)b.append(x);b.setAttribute('aria-label',label);return b};
export async function open({capture,closed}){const D=el('dialog','win css-glass');D.id='album';D.setAttribute('aria-label','담은 순간');const box=el('div');D.append(box);document.body.append(D);
 D.addEventListener('close',()=>{free();D.remove();closed?.()});D.addEventListener('click',e=>{if(e.target===D){const r=D.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)D.close()}});
 let list=[],shown=null;D.addEventListener('cancel',e=>{if(shown){e.preventDefault();grid()}});
 async function grid(back){const key=shown?.t;shown=null;free();try{list=await all()}catch{list=null}box.replaceChildren();const h=el('header'),d=el('div'),t=el('h2','','담은 순간');t.append(el('small','',list?.length?`${list.length}장, 이 기기에만 보관`:'이 기기에만 보관'));d.append(t);const x=btn('round','close','닫기');x.onclick=()=>D.close();h.append(d,x);const g=el('div','grid');
  if(!list?.length){const e=el('div','empty');e.innerHTML=svg('camera');e.append(el('p','',list?'아직 담은 순간이 없습니다. 마음에 드는 시간과 날씨를 만나면 담아 두세요.':'이 브라우저에서는 사진첩을 열 수 없습니다. 비공개 창이라면 일반 창에서 열어 주세요.'));if(list){const b=el('button','','지금 순간 담기');b.onclick=()=>{D.close();capture()};e.append(b)}g.append(e)}
  else for(const m of list){const b=el('button'),i=new Image();i.loading='lazy';i.alt='';i.src=url(m.blob);b.setAttribute('aria-label',`${m.day} ${m.time} ${m.sky}`);const s=el('span','',m.time);b.append(i,s);b.onclick=()=>one(m);g.append(b);if(m.t===key)setTimeout(()=>{b.scrollIntoView({block:'nearest'});b.focus()})}
  box.replaceChildren(h,g);if(back!==false&&!key)x.focus({preventScroll:true})}
 function one(m){shown=m;const w=el('div','one'),u=url(m.blob),a=new Image(),i=new Image();a.className='back';a.alt='';a.src=i.src=u;i.alt=`편의점 앞 골목, ${m.day} ${m.time}, ${m.sky}`;const c=el('div','cap');c.append(el('span','',m.day),el('b','',m.time),el('span','',m.sky+(m.me?`, ${m.me}도 함께`:'')));
  const x=btn('round','back','목록으로');x.onclick=()=>grid();const f=el('footer'),del=btn('del','trash','지우기'),sh=btn('act','share','공유하거나 저장','공유·저장');let sure=0;
  del.onclick=async()=>{if(!sure){sure=1;del.append('정말 지우기');del.setAttribute('aria-label','정말 지우기');setTimeout(()=>{sure=0;if(del.lastChild.nodeType===3)del.lastChild.remove();del.setAttribute('aria-label','지우기')},4000);return}await run('readwrite',s=>s.delete(m.t));await remember();grid()};
  sh.onclick=async()=>{const n=`till-home-${new Date(m.t+324e5).toISOString().slice(0,16).replace(/[T:]/g,'-')}.jpg`,file=new File([m.blob],n,{type:'image/jpeg'});if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}}const l=el('a');l.href=u;l.download=n;l.click()};
  f.append(del,sh);w.append(a,i,c,x,f);box.replaceChildren(w);x.focus({preventScroll:true})}
 D.showModal();await grid();return D}
