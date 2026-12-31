// A small YouTube window over the street. YouTube asks for: at least 200 by 200 pixels, in sight, nothing in front of it, no sound alone.
// So it is never hidden while it plays: it lies above menus, and it pauses whenever a window covers it or the tab is left.
const T={ko:{t:'유튜브',close:'유튜브 닫기',move:'끌어서 옮기기',fail:'유튜브를 열지 못했습니다. 연결을 확인하고 다시 열어 주세요.',gone:'이 플레이리스트를 열 수 없습니다. 공개 또는 일부 공개인지 확인해 주세요.'},en:{t:'YouTube',close:'Close YouTube',move:'Drag to move',fail:'YouTube could not be opened. Please check the connection and try again.',gone:'This playlist cannot be opened. Please check that it is public or unlisted.'}};
const t=k=>T[document.documentElement.lang==='en'?'en':'ko'][k],el=(n,c,x)=>{const e=document.createElement(n);if(c)e.className=c;if(x)e.textContent=x;return e};
let box=null,view=null,P=null,on=false,held=false,timer=0,fails=0,turn=0,tell=()=>{},api=null;
export const onchange=f=>{tell=f};
export const playing=()=>on?P?.getVideoData?.()?.title||'YouTube':'';
export const pause=()=>{held=false;if(on)P.pauseVideo()};
export const idOf=u=>{const id=/[?&]list=([\w-]+)/.exec(u)?.[1]||(/^[\w-]{13,}$/.test(u)?u:'');return/^(LL|WL|LM)$/.test(id)?'':id};
const load=()=>api??=new Promise((ok,no)=>{if(window.YT?.Player)return ok(window.YT);const s=document.createElement('script');window.onYouTubeIframeAPIReady=()=>ok(window.YT);s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{api=null;s.remove();no(Error('youtube'))};document.head.append(s)});
const set=v=>{if(on!==v){on=v;tell()}};
// is every part of the video in sight? A window, the character maker or the edge of the screen may be in the way
const seen=()=>{const r=view.getBoundingClientRect();if(document.hidden)return false;for(const[x,y]of[[.5,.5],[.04,.06],[.96,.06],[.04,.94],[.96,.94]]){const e=document.elementFromPoint(r.x+r.width*x,r.y+r.height*y);if(!e||!view.contains(e))return false}return true};
const watch=()=>{if(!P?.pauseVideo)return;if(on&&!seen()){held=true;P.pauseVideo()}else if(held&&!on&&seen()){held=false;P.playVideo()}};
const place=(x,y)=>{const w=box.offsetWidth,h=box.offsetHeight;box.style.left=Math.max(6,Math.min(innerWidth-w-6,x))+'px';box.style.top=Math.max(6,Math.min(innerHeight-h-6,y))+'px';box.style.right=box.style.bottom='auto'};
// moved by hand it keeps its place, but always wholly on the screen; otherwise the style decides
const fit=()=>{if(box?.style.left){const r=box.getBoundingClientRect();place(r.x,r.y)}};
function build(){box=el('section','css-glass');box.id='yt';box.setAttribute('aria-label',t('t'));const h=el('header'),x=el('button');h.append(el('span','',t('t')));h.title=t('move');x.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/></svg>';x.setAttribute('aria-label',t('close'));x.onclick=close;h.append(x);view=el('div','yt-view');box.append(h,view);document.body.append(box);
 let d=null;h.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const r=box.getBoundingClientRect();d=[e.clientX-r.x,e.clientY-r.y];h.setPointerCapture(e.pointerId)});h.addEventListener('pointermove',e=>{if(d)place(e.clientX-d[0],e.clientY-d[1])});for(const n of['pointerup','pointercancel'])h.addEventListener(n,()=>d=null);
 addEventListener('resize',fit);document.addEventListener('visibilitychange',watch);timer=setInterval(watch,400)}
const word=k=>{view.replaceChildren(el('p','',t(k)));view.firstChild.setAttribute('role','alert')};
export async function open(list){close();const n=++turn;build();fails=0;let Y;try{Y=await load()}catch(e){console.warn(e);if(n===turn)word('fail');return}if(n!==turn)return;const m=el('div');view.append(m);
 P=new Y.Player(m,{width:'100%',height:'100%',playerVars:{listType:'playlist',list,autoplay:1,playsinline:1,origin:location.origin},events:{
  onStateChange:e=>{if(n!==turn)return;if(e.data===1)fails=0;if(e.data===1||e.data===2||e.data===0||e.data===5)set(e.data===1)},
  // a video that may not be shown on other pages is passed over; a list that has nothing else says so
  onError:e=>{if(n!==turn)return;set(false);const l=P.getPlaylist?.()?.length||0;if([100,101,150].includes(e.data)&&++fails<Math.min(l,8))P.nextVideo();else if(!l){P.destroy();P=null;word('gone')}}}})}
export function close(){turn++;held=false;if(!box)return;clearInterval(timer);removeEventListener('resize',fit);document.removeEventListener('visibilitychange',watch);try{P?.destroy()}catch{}P=null;box.remove();box=view=null;set(false)}
