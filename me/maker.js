// the character maker: opens over the page, gives back the chosen look
import {SKIN,HAIRC,CLOTH,SETS,FIRST,clean,hanbok as hanbok_,wearing,colourOf as colour_,faceColours} from './look.js?v=2';
import {kr,en} from '../ui/lang.js?v=1';import {svg} from '../ui/ui.js?v=4';import './words.js?v=1';
const BASE=new URL('./',import.meta.url).href,esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const TABS=[
 ['name','이름'],
 ['face','얼굴',[['c','skin','피부색',SKIN],['s','nose','코'],['s','eyes','눈'],['s','brow','눈썹'],['s','mouth','입'],['s','glasses','안경'],['s','beard','수염']]],
 ['hair','머리',[['c','hairc','머리색',HAIRC],['s','hair','머리 모양']]],
 ['top','상의',[['c','topc','색',CLOTH],['s','top','모양']]],
 ['over','겉옷',[['s','over','모양'],['c','overc','색',CLOTH]]],
 ['legs','하의',[['c','legsc','색',CLOTH],['s','legs','모양']]],
 ['shoe','신발',[['s','shoe','모양'],['c','shoec','색',CLOTH]]],
 ['hat','모자',[['s','hat','모양'],['c','hatc','색',CLOTH]]],
 ['thing','소품',[['t','scarf','목도리'],['c','scarfc','목도리 색',CLOTH],['s','bag','가방'],['c','bagc','가방 색',CLOTH],['t','phones','헤드폰'],['t','ear','귀걸이']]],
 ['body','몸',[['p','body','어깨',[['a','넓게'],['b','좁게']]],['p','size','키',[['.94','작게'],['1','보통'],['1.06','크게']]]]]];
const CSS=`
:host{all:initial;position:fixed;inset:0;z-index:20;display:grid;place-items:center;padding:calc(10px + env(safe-area-inset-top,0px)) 10px calc(10px + env(safe-area-inset-bottom,0px));background:rgba(8,8,24,.34);--ink:#fff;--soft:rgba(255,255,255,.76);--mark:#fff;--fill:rgba(255,255,255,.13);--line:rgba(255,255,255,.16);color-scheme:dark;animation:in .3s ease}
@keyframes in{from{opacity:0}}@keyframes rise{from{transform:translateY(30px) scale(.94)}}
*{box-sizing:border-box;min-width:0}
#all{width:min(100%,900px);height:min(100%,640px);color:var(--ink);font:16px/1.5 -apple-system,"SF Pro Display","Apple SD Gothic Neo","Noto Sans KR",system-ui,sans-serif;overflow:hidden;word-break:keep-all;display:grid;grid-template-rows:minmax(0,1fr);grid-template-columns:minmax(0,1fr) min(52%,460px);border-radius:38px;background:linear-gradient(160deg,rgba(74,74,106,.52),rgba(26,26,48,.66));-webkit-backdrop-filter:blur(30px) saturate(1.7);backdrop-filter:blur(30px) saturate(1.7);box-shadow:inset 1px 1px .5px rgba(255,255,255,.45),inset -1px -1px .5px rgba(255,255,255,.22),inset 0 0 16px rgba(255,255,255,.07),0 8px 30px rgba(6,6,22,.18);animation:rise .45s cubic-bezier(.25,.8,.3,1)}
button,input{font:inherit;color:inherit}
button{border:0;background:none;padding:0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
button:focus-visible,input:focus-visible{outline:2px solid #fff;outline-offset:2px}
#stage{position:relative;background:radial-gradient(ellipse 60% 52% at 50% 52%,rgba(255,240,214,.34),transparent);touch-action:none;cursor:grab;overflow:hidden}
#stage canvas{display:block;position:absolute;inset:0;width:100%;height:100%}
h1{position:absolute;left:26px;top:22px;margin:0;font-size:26px;line-height:1.15;font-weight:760;letter-spacing:-.02em;pointer-events:none}
#wait{position:absolute;inset:auto 0 14px;text-align:center;color:var(--soft);font-size:14px;pointer-events:none}
#tag{position:absolute;left:0;top:0;padding:3px 12px 4px;border-radius:14px;background:rgba(255,255,255,.92);color:#1d1b2e;font-weight:650;font-size:15px;line-height:1.35;white-space:nowrap;pointer-events:none;transition:opacity .5s;will-change:transform}
#dot{position:absolute;left:-7px;top:-7px;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle,#fffbe8 30%,#ffd88a 62%,#ffc86000 100%);box-shadow:0 0 14px 5px #ffd07a99;pointer-events:none;will-change:transform}
#tag.off{opacity:0}
.tools{position:absolute;right:16px;top:18px;display:grid;gap:8px}
.tools button,#shut{min-height:44px;padding:0 17px;border-radius:22px;background:var(--fill);box-shadow:inset .5px .5px .5px rgba(255,255,255,.4),inset -.5px -.5px .5px rgba(255,255,255,.2);font-weight:620;font-size:15px}
svg.i{width:24px;height:24px;display:block;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#stage .tools button{width:48px;height:48px;padding:0;border-radius:50%;display:grid;place-items:center}
.tools button:disabled{opacity:.42;cursor:default}
#panel{display:grid;grid-template-rows:auto minmax(0,1fr) auto;border-left:1px solid var(--line)}
#tabs{display:flex;overflow-x:auto;gap:2px;padding:14px 12px 8px;scrollbar-width:none}
#tabs button{flex:none;min-height:44px;padding:0 14px;border-radius:22px;font-weight:600;color:var(--soft)}
#tabs button[aria-selected=true]{color:#1d1b2e;background:rgba(255,255,255,.92);font-weight:680}
#opts{overflow-y:auto;overscroll-behavior:contain;padding:10px 18px 18px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.3) transparent}
#opts h2{font-size:15px;font-weight:680;margin:16px 0 8px}#opts h2:first-child{margin-top:0}
#opts p{margin:0 0 10px;color:var(--soft);font-size:15px;max-width:52ch}
.shapes{display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:8px}
.shapes button{border-radius:18px;background:var(--fill);overflow:hidden;font-size:13px;line-height:1.25;padding-bottom:8px}
.shapes i{display:block;aspect-ratio:1;background:var(--th) 0 0/1200% auto;margin-bottom:6px}
.shapes i.none{background:none;position:relative}.shapes i.none::after{content:"";position:absolute;inset:36%;border-radius:50%;box-shadow:0 0 0 2px var(--soft)}
.shapes button[aria-pressed=true]{background:rgba(255,255,255,.94);color:#1d1b2e;box-shadow:0 0 0 3px #fff;font-weight:650}
.cols{display:flex;flex-wrap:wrap;gap:6px}
.cols button,.cols label{width:44px;height:44px;border-radius:50%;padding:5px;position:relative;cursor:pointer}
.cols span{display:block;width:100%;height:100%;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(255,255,255,.28)}
.cols [aria-pressed=true]{box-shadow:inset 0 0 0 3px #fff}
.cols label span{background:conic-gradient(#c8553d,#d9a52c,#7fa08f,#35628a,#8c6a9c,#c8553d)}
.cols input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer}.cols label:focus-within{outline:2px solid #fff}
.pair{display:flex;flex-wrap:wrap;gap:8px}.pair button{min-height:44px;padding:0 18px;border-radius:22px;background:var(--fill)}
.pair button[aria-pressed=true]{background:rgba(255,255,255,.94);color:#1d1b2e;font-weight:650}
#name{width:100%;max-width:340px;height:50px;border:0;border-radius:18px;background:rgba(10,10,26,.34);box-shadow:inset 0 0 0 1px var(--line);padding:0 16px;font-size:18px}#name::placeholder{color:rgba(255,255,255,.6)}
#foot{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;padding:12px 18px 18px;border-top:1px solid var(--line)}
#save{flex:1 1 auto;min-height:50px;padding:0 20px;border-radius:25px;background:rgba(255,255,255,.94);color:#1d1b2e;font-weight:700}
#shut{min-height:50px;border-radius:25px}
#say{flex:1 0 100%;order:-1;font-size:14px;line-height:1.35;color:var(--soft)}
@media(max-width:719px) and (orientation:portrait){#all{height:min(100%,780px);grid-template-columns:none;grid-template-rows:minmax(0,1fr) minmax(0,54%);align-self:end}#panel{border-left:0;border-top:1px solid var(--line)}h1{font-size:23px;left:22px;top:20px}#tabs{padding:8px 10px 4px}#opts{padding:8px 16px 14px}#foot{padding:8px 14px 14px}#say{font-size:13px}}
@media(max-height:480px){h1{display:none}#tabs{padding:8px 10px 0}#foot{padding:6px 14px 8px}#say{display:none}#save,#shut{min-height:44px}}
@media(prefers-reduced-motion:reduce){#tag{transition:none}:host,#all{animation:none}}
@media(prefers-reduced-transparency:reduce),(prefers-contrast:more){#all{background:#26263e;-webkit-backdrop-filter:none;backdrop-filter:none}}
[hidden]{display:none!important}
`,HTML=()=>`<main id="stage"><h1>${kr('내 캐릭터 <br>만들기','Make your <br>character')}</h1><div id="tag" hidden></div><div id="wait" role="status">${kr('부품을 불러오는 중')}</div><div id="dot" hidden></div>
<div class="tools"><button id="undo" disabled aria-label="${kr('되돌리기')}" title="${kr('되돌리기')}">${svg('undo')}</button><button id="mix" aria-label="${kr('섞기')}" title="${kr('섞기')}">${svg('dice')}</button><button id="zoom"></button></div></main>
<section id="panel" aria-label="${kr('고르기')}"><div id="tabs" role="tablist"></div><div id="opts"></div><div id="foot"><button id="shut">${kr('닫기')}</button><button id="save">${kr('거리에 내려놓기')}</button><div id="say" role="status">${kr('고르는 대로 바로 바뀝니다.')}</div></div></section>`;
// start: the look that is saved, or null; done(look) when it is finished, null when closed
export async function open({start,done}){
const host=document.createElement('div'),root=host.attachShadow({mode:'open'}),$=i=>root.getElementById(i);host.id='maker';host.setAttribute('role','dialog');host.setAttribute('aria-modal','true');host.setAttribute('aria-label',kr('내 캐릭터 만들기'));root.innerHTML=`<style>${CSS}</style><div id="all">${HTML()}</div>`;host.style.setProperty('--th',`url(${BASE}thumbs.jpg)`);document.body.append(host);
const DRAFT='my-character-draft';let S=clean(start),alive=true;const past=[],hanbok=()=>hanbok_(S),colourOf=ck=>colour_(S,ck);
try{const o=JSON.parse(localStorage.getItem(DRAFT));if(o){S=clean(o);$('say').textContent=kr('지난번에 고르던 모습입니다.')}}catch{}
// ---------- the panel ----------
let tab='name',thumbs=null;
const pic=(k,v)=>{const n=thumbs?.[k+':'+v];if(n===undefined)return'<i class="none"></i>';const c=n%12,r=Math.floor(n/12),R=Math.ceil(thumbs.n/12);return`<i style="background-position:${c/11*100}% ${R>1?r/(R-1)*100:0}%"></i>`};
const colours=(k,list)=>{const own=!list.includes(S[k]);return`<div class="cols">${list.map(c=>`<button data-k="${k}" data-v="${c}" aria-pressed="${S[k]===c}" aria-label="${kr('색')} ${c}"><span style="background:${c}"></span></button>`).join('')}<label ${own?'aria-pressed="true"':''} title="${kr('다른 색')}"><span ${own?`style="background:${esc(S[k])}"`:''}></span><input type="color" id="c-${k}" data-c="${k}" value="${esc(S[k])}" aria-label="${kr('다른 색 고르기')}"></label></div>`};
const row=([t,k,title,list])=>{
 if(t==='c'&&((k==='overc'&&(!S.over||hanbok()))||(k==='hatc'&&!S.hat)||(k==='scarfc'&&!S.scarf)||(k==='bagc'&&!S.bag)))return'';
 const h=`<h2>${kr(title)}</h2>`;
 if(t==='c')return h+colours(k,list);
 if(t==='s')return h+`<div class="shapes">${SETS[k].map(([v,n])=>`<button data-k="${k}" data-v="${v}" aria-pressed="${S[k]===v}">${pic(k,v)}${kr(n)}</button>`).join('')}</div>`;
 if(t==='t')return h+`<div class="pair">${[[0,'없음'],[1,'있음']].map(([v,n])=>`<button data-k="${k}" data-n="${v}" aria-pressed="${S[k]===v}">${kr(n)}</button>`).join('')}</div>`;
 return h+`<div class="pair">${list.map(([v,n])=>`<button data-k="${k}" data-v="${v}" aria-pressed="${S[k]===v}">${kr(n)}</button>`).join('')}</div>`};
function panel(keep){
 const o=$('opts'),y=o.scrollTop;
 $('tabs').innerHTML=TABS.map(([k,n])=>`<button role="tab" data-t="${k}" aria-selected="${k===tab}">${kr(n)}</button>`).join('');
 if(tab==='name')o.innerHTML=`<h2><label for="name">${kr('이름')}</label></h2><input id="name" maxlength="12" autocomplete="off" placeholder="${kr('이름이나 별명')}" value="${esc(S.name)}"><p style="margin-top:10px">${kr('평소에는 머리 위에 작은 빛이 떠 있고, 캐릭터를 누르면 이름이 나타납니다.')}</p>`;
 else{let h=TABS.find(q=>q[0]===tab)[2].map(row).join('');if(hanbok()&&tab==='over')h='<p>'+kr('한복에는 겉옷을 겹쳐 입지 않습니다. 상의에서 다른 옷을 고르면 겉옷을 입힐 수 있습니다.')+'</p>';if(hanbok()&&tab==='legs')h='<p>'+kr('한복은 치마나 바지가 한 벌입니다. 여기서는 색만 바꿀 수 있습니다.')+'</p>'+row(['c','legsc','색',CLOTH]);o.innerHTML=h}
 o.scrollTop=keep?y:0;$('undo').disabled=!past.length}
const keepIt=()=>{try{localStorage.setItem(DRAFT,JSON.stringify(S))}catch{}};
const push=()=>{past.push({...S});if(past.length>60)past.shift()};
const set=(k,v,quiet)=>{if(S[k]===v)return;if(!quiet)push();S={...S,[k]:v};keepIt();$('say').textContent=kr('고르는 대로 바로 바뀝니다.');wear();if(k==='name')tagT=clock;if(!quiet)panel(true)};
$('tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;tab=b.dataset.t;panel();$('tabs').querySelector('[aria-selected=true]').scrollIntoView({inline:'center',block:'nearest'});look({face:'face',hair:'face',hat:'face',shoe:'feet'}[tab]||'all')};
$('opts').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b){set(b.dataset.k,b.dataset.n?+b.dataset.n:b.dataset.v);$('opts').querySelector(`button[data-k="${b.dataset.k}"][aria-pressed=true]`)?.focus({preventScroll:true})}});
let picking=null;
$('opts').addEventListener('input',e=>{if(e.target.id==='name'){if(picking!=='name'){push();picking='name';$('undo').disabled=false}set('name',e.target.value.slice(0,12),true)}const k=e.target.dataset.c;if(k){if(picking!==k){push();picking=k}set(k,e.target.value,true)}});
$('opts').addEventListener('change',e=>{picking=null;if(e.target.dataset.c)panel(true)});
$('undo').onclick=()=>{const o=past.pop();if(!o)return;S=o;picking=null;keepIt();wear();panel(true)};
const any=a=>a[Math.floor(Math.random()*a.length)],val=k=>any(SETS[k])[0];
$('mix').onclick=()=>{push();const n={...S};for(const k of['nose','brow','mouth','hair','top','over','legs','shoe'])n[k]=val(k);n.eyes=any(['m','m','s','l']);n.skin=any(SKIN);n.hairc=any(HAIRC.slice(0,8));for(const k of['topc','overc','legsc','shoec','hatc','scarfc','bagc'])n[k]=any(CLOTH);
 n.beard=n.body==='a'&&Math.random()<.4?val('beard'):'';n.glasses=Math.random()<.35?val('glasses'):'';n.hat=Math.random()<.2?val('hat'):'';n.bag=Math.random()<.35?val('bag'):'';n.scarf=+(Math.random()<.3);n.phones=0;n.ear=+(Math.random()<.2);S=n;keepIt();wear();panel(true);$('say').textContent=kr('고르는 대로 바로 바뀝니다.')};
panel();
// ---------- the figure ----------
const wait=$('wait');let wear=()=>{},look=()=>{},tagT=-9,clock=0,bye=()=>{};
// ---------- the end ----------
const close=o=>{if(!alive)return;alive=false;bye();host.remove();removeEventListener('keydown',esc_);done(o)},esc_=e=>{if(e.key==='Escape')close(null)};addEventListener('keydown',esc_);
$('shut').onclick=()=>close(null);host.addEventListener('pointerdown',e=>{if(e.composedPath()[0]===host)close(null)});
$('save').onclick=()=>{if(!S.name.trim()){tab='name';panel();look('all');$('say').textContent=kr('이름을 먼저 적어 주세요.');$('name').focus();return}try{localStorage.removeItem(DRAFT)}catch{}close(clean(S))};
try{
const T=await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js');if(!alive)return;
const box=$('stage'),R=new T.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.AgXToneMapping;R.toneMappingExposure=1.35;box.prepend(R.domElement);
const W=new T.Scene(),cam=new T.PerspectiveCamera(20,1,.1,60),G=new T.Group(),BODY=new T.Group(),HEAD=new T.Group();G.add(BODY,HEAD);W.add(G,new T.HemisphereLight(0xf3f1f4,0xb9aa98,2.1));
const sun=new T.DirectionalLight(0xffeedd,2.6);sun.position.set(-1.5,4.6,2.6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=6;sun.shadow.normalBias=.012;Object.assign(sun.shadow.camera,{left:-1.3,right:1.3,top:1.6,bottom:-1.6,near:1,far:9});W.add(sun,sun.target);sun.target.position.set(0,.8,0);
const rim=new T.DirectionalLight(0xdfe9ff,1.1);rim.position.set(3,2.4,-2);W.add(rim);
const floor=new T.Mesh(new T.PlaneGeometry(9,9),new T.ShadowMaterial({opacity:.2}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;W.add(floor);
const ROUGH=[.6,.92,.66,.2,.45],files={},mats={};
const load=n=>files[n]??=fetch(BASE+'p/'+n+'.json').then(r=>{if(!r.ok)throw Error(n);return r.json()}).then(j=>{
 const s=atob(j.data),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);let o=0;
 return{hc:j.hc,parts:j.parts.map(([name,ck,kd,nv,ni,lo,sz,ex])=>{const g=new T.BufferGeometry(),p=new Uint16Array(u.buffer,o,nv*4),pos=new Float32Array(nv*3);o+=nv*8;for(let i=0;i<nv;i++)for(let a=0;a<3;a++)pos[i*3+a]=lo[a]+p[i*4+a]/65535*sz[a];
  g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(u.buffer,o,nv*4),4,true));o+=nv*4;let w=null;if(ex){w=new Uint8Array(u.buffer,o,nv*4);o+=nv*4;g.setAttribute('color',new T.BufferAttribute(new Float32Array(nv*3).fill(1),3))}
  g.setIndex(new T.BufferAttribute(new Uint16Array(u.buffer,o,ni),1));o+=ni*2+(ni*2%4);return{name,ck,kd,g,w}})}}).catch(e=>{delete files[n];throw e});
const mat=(ck,kd,w)=>{const k=ck+kd+(w?1:0),m=mats[k]??=new T.MeshStandardMaterial({roughness:ROUGH[kd],vertexColors:!!w});m.color.set(w?'#ffffff':colourOf(ck));return m};
const facePaint=p=>{const a=p.g.attributes.color;a.array.set(faceColours(S,p.w));a.needsUpdate=true};
let turn=0,eyes=null,top_=1.8,hc=[0,1.6,0],busy=0;
wear=async()=>{const n=++turn,Q=wearing(S),F=Q.body,things=Q.things,carry=Q.carry,want=Q.face,b=S.body+'-';
 const late=setTimeout(()=>{if(n===turn){wait.hidden=false;wait.textContent=kr('부품을 불러오는 중')}},250);
 try{const L=[...F,'head',...(Q.hair?[Q.hair]:[]),...(carry?[carry]:[])],D=Object.fromEntries(await Promise.all(L.map(async k=>[k,await load(k)])));clearTimeout(late);if(n!==turn)return;
  BODY.clear();HEAD.clear();const put=(g,p)=>{if(p.w)facePaint(p);const m=new T.Mesh(p.g,mat(p.ck,p.kd,p.w));m.castShadow=m.receiveShadow=true;m.name=p.name;g.add(m);return m};
  for(const k of F)for(const p of D[k].parts)put(BODY,p);
  if(carry)for(const p of D[carry].parts)if(things.includes(p.name.split(':')[0]))put(BODY,p);
  for(const p of D.head.parts)if(want.has(p.name)){const m=put(HEAD,p);if(p.name.startsWith('eyes'))eyes=m}
  if(S.hair)for(const p of D[Q.hair].parts)if(p.name.endsWith('~')===!!S.hat)put(HEAD,p);
  hc=D[b+'skin'].hc;HEAD.position.set(...hc);const q=new T.Box3();top_=0;for(const m of HEAD.children){m.geometry.boundingBox||m.geometry.computeBoundingBox();top_=Math.max(top_,m.geometry.boundingBox.max.y)}
  G.scale.setScalar(+S.size);wait.hidden=true;aim()}
 catch(e){clearTimeout(late);if(n===turn){wait.hidden=false;wait.textContent=kr('부품 하나를 불러오지 못했습니다. 다시 골라 주세요.')}}};
// ---------- the view ----------
let yaw=.35,tilt=.05,view='all',now={y:.9,h:2.4},goal={y:.9,h:2.4},vw=1,vh=1;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const aim=()=>{vw=box.clientWidth||1;vh=box.clientHeight||1;R.setSize(vw,vh,false);cam.aspect=vw/vh;cam.updateProjectionMatrix();const k=+S.size,all=view==='all',h=view==='face'?.62:view==='feet'?.75:2.2;goal={y:view==='face'?hc[1]*k+.03:view==='feet'?.27:1.02*k,h:Math.max(h,(all?.92:view==='face'?.42:.6)*vh/vw)}};
look=v=>{view=v;{const z=$('zoom'),f=v==='face',l=kr(f?'전신 보기':'얼굴 보기');z.innerHTML=svg(f?'body':'face');z.title=l;z.setAttribute('aria-label',l)}aim()};$('zoom').onclick=()=>look(view==='face'?'all':'face');
let calm=false;let drag=null,moved=0;box.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag=[e.clientX,e.clientY];moved=0;box.setPointerCapture(e.pointerId)});
box.addEventListener('pointermove',e=>{if(!drag)return;const x=e.clientX-drag[0],y=e.clientY-drag[1];moved+=Math.abs(x)+Math.abs(y);yaw+=x*.011;tilt=Math.max(-.05,Math.min(.6,tilt+y*.004));drag=[e.clientX,e.clientY]});
for(const x of['pointerup','pointercancel'])box.addEventListener(x,()=>{if(drag&&moved<6)tagT=clock;drag=null});
const v=new T.Vector3(),tag=$('tag'),dot=$('dot');let last=0,blink=2;
const frame=t=>{if(!alive)return;requestAnimationFrame(frame);t/=1000;const dt=Math.min(.1,t-last);last=t;clock+=dt;const k=still?1:1-Math.exp(-dt*7);now.y+=(goal.y-now.y)*k;now.h+=(goal.h-now.h)*k;
 G.rotation.y=yaw;if(!still&&!calm){HEAD.rotation.set(.025*Math.sin(clock*.7),.09*Math.sin(clock*.43)+.05*Math.sin(clock*.19),.012*Math.sin(clock*.5));BODY.scale.y=1+.0016*Math.sin(clock*1.7);if(clock>blink+.14)blink=clock+2+4*Math.random();if(eyes){const c=clock>blink?.12:1;eyes.scale.y=c;eyes.position.y=-.006*(1-c)}}
 const d=now.h/2/Math.tan(cam.fov*Math.PI/360);cam.position.set(0,now.y+Math.sin(tilt)*d,Math.cos(tilt)*d);cam.lookAt(0,now.y,0);R.render(W,cam);
 const s=+S.size,at=y=>{v.set(0,(hc[1]+top_+y)*s,0).project(cam);return[(v.x+1)/2*vw,(1-v.y)/2*vh]};dot.hidden=view==='feet'||!wait.hidden;if(!dot.hidden){const[x,y]=at(.16);dot.style.transform=`translate(${x}px,${Math.max(18,y+(still?0:2.5*Math.sin(clock*1.6)))}px)`}
 const on=!!S.name.trim()&&!dot.hidden&&clock-tagT<4;tag.hidden=!S.name.trim()||dot.hidden;if(!tag.hidden){if(tag.textContent!==S.name)tag.textContent=S.name;const w=tag.offsetWidth,h=tag.offsetHeight,[x,y]=at(.16);tag.style.transform=`translate(${x-w/2}px,${Math.max(6,y-h-14)}px)`;tag.classList.toggle('off',!on)}};
const ro=new ResizeObserver(aim);ro.observe(box);wear();requestAnimationFrame(frame);
bye=()=>{ro.disconnect();R.dispose();R.forceContextLoss?.()};self.MAKER={set:o=>{S=clean({...S,...o});return wear()},ready:()=>wait.hidden,root,look:()=>S};
}catch(e){console.warn(e);wait.hidden=false;wait.textContent=kr('3D를 불러오지 못했습니다. 닫고 다시 열어 주세요.')}
{const z=$('zoom');if(!z.firstChild){z.innerHTML=svg('face');z.title=kr('얼굴 보기');z.setAttribute('aria-label',z.title)}}
fetch(BASE+'thumbs.json').then(r=>r.json()).then(j=>{thumbs={n:j.length};j.forEach((k,i)=>thumbs[k]=i);if(root.activeElement?.id!=='name')panel(true)}).catch(()=>{});
}
