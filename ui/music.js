// Music in the street: a simple player. This file, its list and its style are loaded only when music is opened; a track is loaded only when it is played.
import {CATS,TRACKS,LICENCES} from '../music/tracks.js?v=1';
const T={ko:{title:'음악 듣기',close:'닫기',all:'전체',kinds:'종류',play:'재생',pause:'일시 정지',prev:'이전 곡',next:'다음 곡',seek:'재생 위치',fail:'이 곡을 재생하지 못했습니다. 다른 곡을 골라 주세요.',edit:'음량과 용량을 맞췄습니다',src:'출처'},
 en:{title:'Music',close:'Close',all:'All',kinds:'Categories',play:'Play',pause:'Pause',prev:'Previous',next:'Next',seek:'Position',fail:'This track could not be played. Please pick another one.',edit:'level and file size adjusted',src:'Source'}};
const lang=()=>document.documentElement.lang==='en'?'en':'ko',t=k=>T[lang()][k];
const PATH={play:'M8 5.200v13.600a.8.800 0 0 0 1.200.7l11-6.800a.8.800 0 0 0 0-1.400l-11-6.800A.8.800 0 0 0 8 5.200z',pause:'M7.500 5h2.600v14H7.500zM14 5h2.600v14H14z',next:'M4 6.500v11l7.500-5.500zM12 6.500v11l7.500-5.500z',close:'M6.500 6.500l11 11M17.500 6.500l-11 11',prev:'M20 6.500v11L12.500 12zM12 6.500v11L4.500 12z'};
const sign=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATH[n]}"/></svg>`;
const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('./music.css?v=1',import.meta.url);const styled=new Promise(ok=>{css.onload=css.onerror=ok});document.head.append(css);
const el=(n,c,x)=>{const e=document.createElement(n);if(c)e.className=c;if(x!=null)e.textContent=x;return e},time=s=>isFinite(s)?`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`:'0:00';
// every category has its own colours, so no foreign cover pictures are needed
const art=(c,k)=>{const e=el('span','m-art'),h=CATS[c].hue;e.style.background=`linear-gradient(${120+k*37%120}deg,hsl(${h} 58% 62%),hsl(${h+34} 46% 34%))`;return e};
const A=new Audio();A.preload='none';let now=null,queue=[],cat='all',D=null,ui=null,failed=0,tell=()=>{};
const of=c=>c==='all'?TRACKS:TRACKS.filter(x=>x.cat===c);
export const playing=()=>now&&!A.paused?now.title:'';
export const pause=()=>A.pause();
export const onchange=f=>{tell=f};
function start(x,list){if(list)queue=list;now=x;A.src=new URL('../music/'+x.f,import.meta.url).href;if(navigator.audioSession)navigator.audioSession.type='playback';go();meta();show()}
const go=()=>A.play().catch(e=>{if(e.name!=='AbortError')console.warn(e);state()});
const step=d=>{if(!queue.length)return;start(queue[(queue.indexOf(now)+d+queue.length)%queue.length])};
const back=()=>{if(A.currentTime>3)A.currentTime=0;else step(-1)};
function meta(){const m=navigator.mediaSession;if(!m)return;m.metadata=new MediaMetadata({title:now.title,artist:now.by,album:"Till You're Home"});for(const[k,f]of[['play',go],['pause',pause],['nexttrack',()=>step(1)],['previoustrack',back]])try{m.setActionHandler(k,f)}catch{}}
function state(){if(navigator.mediaSession)navigator.mediaSession.playbackState=A.paused?'paused':'playing';tell();if(!D)return;D.classList.toggle('playing',!A.paused);ui.play.innerHTML=sign(A.paused?'play':'pause');ui.play.setAttribute('aria-label',t(A.paused?'play':'pause'))}
function at(){if(!D||!now)return;const n=isFinite(A.duration)&&A.duration||now.s,p=Math.min(n,A.currentTime);if(!ui.held){ui.seek.max=n;ui.seek.value=p}const v=ui.held?+ui.seek.value:p;ui.seek.style.setProperty('--at',v/n*100+'%');ui.seek.setAttribute('aria-valuetext',`${time(v)} / ${time(n)}`);ui.a.textContent=time(v);ui.b.textContent=time(n)}
A.addEventListener('playing',()=>{failed=0;state()});A.addEventListener('pause',state);A.addEventListener('timeupdate',at);A.addEventListener('loadedmetadata',at);A.addEventListener('ended',()=>step(1));
A.addEventListener('error',()=>{state();if(ui)ui.src.textContent=t('fail')});
function show(){if(!D)return;for(const b of D.querySelectorAll('.m-list button'))b.setAttribute('aria-current',b.x===now);ui.now.hidden=!now;if(!now)return;ui.art.replaceWith(ui.art=art(now.cat,TRACKS.indexOf(now)));ui.name.textContent=now.title;ui.by.textContent=now.by;
 const L=LICENCES[now.lic],a=el('a','',L.name),s=el('a','',t('src'));a.href=L.url;s.href=now.src;for(const l of[a,s]){l.target='_blank';l.rel='noopener'}ui.src.replaceChildren(now.credit||`${now.title}, ${now.by}`,' · ',a,' · ',s,` · ${t('edit')}`);at();state()}
function list(){for(const b of ui.cats.children)b.setAttribute('aria-pressed',b.dataset.c===cat);const l=of(cat);ui.list.replaceChildren(...l.map(x=>{const li=el('li'),b=el('button'),p=art(x.cat,TRACKS.indexOf(x)),q=el('span','m-eq'),w=el('span','m-text');q.append(el('i'),el('i'),el('i'));p.append(q);w.append(el('b','',x.title),el('small','',x.by));b.x=x;b.append(p,w,el('time','',time(x.s)));b.onclick=()=>{if(x===now&&A.src)A.paused?go():A.pause();else start(x,l)};li.append(b);return li}));ui.list.scrollTop=0;show()}
export async function open({closed}={}){if(D)return;await styled;D=el('dialog','win css-glass');D.id='music';D.setAttribute('aria-labelledby','h-music');const box=el('div');ui={};
 const h=el('header'),h2=el('h2','',t('title'));h2.id='h-music';const x=el('button','round');x.innerHTML=sign('close');x.setAttribute('aria-label',t('close'));x.onclick=()=>D.close();h.append(h2,x);
 ui.cats=el('div','m-cats');ui.cats.setAttribute('role','group');ui.cats.setAttribute('aria-label',t('kinds'));for(const c of['all',...Object.keys(CATS).filter(c=>of(c).length)]){const b=el('button','',c==='all'?t('all'):CATS[c][lang()]);b.dataset.c=c;b.onclick=()=>{cat=c;list();b.scrollIntoView({block:'nearest',inline:'nearest'})};ui.cats.append(b)}
 ui.list=el('ul','m-list');ui.now=el('div','m-now');const r=el('div','m-row'),w=el('span','m-text'),k=el('div','m-ctl'),mk=(n,l,f,c)=>{const b=el('button',c);b.innerHTML=sign(n);b.setAttribute('aria-label',t(l));b.onclick=f;return b};ui.art=el('span','m-art');ui.name=el('b');ui.by=el('small');w.append(ui.name,ui.by);ui.play=mk('play','play',()=>A.paused?go():A.pause(),'m-play');k.append(mk('prev','prev',back),ui.play,mk('next','next',()=>step(1)));r.append(ui.art,w,k);
 const s=el('div','m-seek');ui.a=el('span');ui.b=el('span');ui.seek=el('input');Object.assign(ui.seek,{type:'range',min:0,step:'any'});ui.seek.setAttribute('aria-label',t('seek'));ui.seek.oninput=()=>{ui.held=true;at()};ui.seek.onchange=()=>{ui.held=false;A.currentTime=+ui.seek.value;at()};s.append(ui.a,ui.seek,ui.b);ui.src=el('p','m-src');ui.now.append(r,s,ui.src);
 box.append(h,ui.cats,ui.list,ui.now);D.append(box);document.body.append(D);
 D.addEventListener('click',e=>{if(e.target!==D)return;const q=D.getBoundingClientRect();if(e.clientX<q.left||e.clientX>q.right||e.clientY<q.top||e.clientY>q.bottom)D.close()});D.addEventListener('close',()=>{D.remove();D=ui=null;closed?.()});
 list();D.showModal();x.focus({preventScroll:true})}
