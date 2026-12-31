// A YouTube playlist, played in a video of the smallest size YouTube allows. YouTube asks for: at least 200 by 200 pixels, in sight, nothing in front of it, no sound alone.
// music.js gives the video its place in the music window, the only one: rest() when that window is closed, wake() when it is open again. Here it pauses by itself whenever something covers it or the tab is left.
let view=null,P=null,on=false,held=false,timer=0,fails=0,turn=0,tell=()=>{},api=null,wrong='',away=false,level=100;
export const onchange=f=>{tell=f};
export const live=()=>!!view;
export const playing=()=>on?info().title:'';
export const trouble=()=>wrong;
export const idOf=u=>{const id=/[?&]list=([\w-]+)/.exec(u)?.[1]||(/^[\w-]{13,}$/.test(u)?u:'');return/^(LL|WL|LM)$/.test(id)?'':id};
const ask=(f,...a)=>{try{return P?.[f]?.(...a)}catch{}};
export const info=()=>{const d=ask('getVideoData')||{},n=ask('getPlaylist')?.length||0;return{title:d.title||'YouTube',by:d.author||'',i:(ask('getPlaylistIndex')??0)+1,n,t:ask('getCurrentTime')||0,s:ask('getDuration')||0,on}};
export const toggle=()=>{held=false;ask(on?'pauseVideo':'playVideo')};
export const step=d=>ask(d>0?'nextVideo':'previousVideo');
// closed window: paused, at the same place in the list; it waits for the play button after that
export const rest=()=>{away=true;held=false;ask('pauseVideo')},wake=()=>{away=false};
// 0 to 100; iPhone and iPad do not follow it
export const volume=(v,byHand)=>{level=v;ask('setVolume',v);if(byHand&&v>0)ask('unMute')};
export const seek=s=>ask('seekTo',s,true);
const load=()=>api??=new Promise((ok,no)=>{if(window.YT?.Player)return ok(window.YT);const s=document.createElement('script');window.onYouTubeIframeAPIReady=()=>ok(window.YT);s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{api=null;s.remove();no(Error('youtube'))};document.head.append(s)});
const seen=()=>{const r=view.getBoundingClientRect();if(document.hidden||r.width<2)return false;for(const[x,y]of[[.5,.5],[.04,.06],[.96,.06],[.04,.94],[.96,.94]]){const e=document.elementFromPoint(r.x+r.width*x,r.y+r.height*y);if(!e||!view.contains(e))return false}return true};
const watch=()=>{if(!P?.pauseVideo||away)return;if(on&&!seen()){held=true;P.pauseVideo()}else if(held&&!on&&seen()){held=false;P.playVideo()}};
const fail=k=>{wrong=k;on=false;try{P?.destroy()}catch{}P=null;view.replaceChildren();tell()};
// the place must already be on the page and in sight
export async function start(list,place){stop();const n=++turn;view=place;away=false;wrong='';fails=0;timer=setInterval(watch,400);document.addEventListener('visibilitychange',watch);tell();let Y;try{Y=await load()}catch(e){console.warn(e);if(n===turn)fail('fail');return}if(n!==turn)return;const m=document.createElement('div');view.replaceChildren(m);
 P=new Y.Player(m,{width:'200',height:'200',playerVars:{listType:'playlist',list,autoplay:away?0:1,playsinline:1,origin:location.origin},events:{
  onReady:()=>{if(n===turn)volume(level)},
  onStateChange:e=>{if(n!==turn)return;if(away&&(e.data===1||e.data===3))ask('pauseVideo');if(e.data===1)fails=0;if(e.data!==3)on=e.data===1;tell()},
  // a video that may not be shown on other pages is passed over; a list that has nothing else says so
  onError:e=>{if(n!==turn)return;on=false;const l=info().n;if([100,101,150].includes(e.data)&&++fails<Math.min(l,8))P.nextVideo();else if(!l)return fail('gone');tell()}}})}
export function stop(){turn++;held=on=false;wrong='';if(!view)return;clearInterval(timer);document.removeEventListener('visibilitychange',watch);try{P?.destroy()}catch{}P=null;view.replaceChildren();view=null;tell()}
