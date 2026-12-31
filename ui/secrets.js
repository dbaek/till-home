// Hidden moments: things that only happen when the hour, the season, the weather or the own character is right.
// Whatever happens in the street says so with  dispatchEvent(new CustomEvent('found',{detail:{id,obj}}))  while it can be seen; index.html checks that it is in view and calls keep().
// The list shows a hint first, then on a tap what it takes, and the picture and the name once it was seen. Kept on this device only.
import {svg} from './ui.js?v=7';import {kr} from './lang.js?v=1';
const KEY='hidden-moments',CARD={
 // id: [name, hint, what it takes, the setting to try]
 santa:[['산타의 밤길','Santa on his round'],['눈 내리는 밤, 비행기가 아닌 것이 지나갑니다','On a snowy night, something crosses the sky that is not a plane'],['겨울, 눈, 심야','Winter, snow, late at night'],{s:'winter',w:'snow',k:'deep'}],
 aurora:[['골목 위의 오로라','Aurora over the lane'],['겨울 하늘이 아주 가끔 초록으로 물듭니다','Now and then the winter sky turns green'],['겨울, 맑음, 심야. 조금 기다려야 합니다','Winter, clear, late at night. It takes some patience'],{s:'winter',w:'clear',k:'deep'}],
 meteor:[['별똥별','Shooting star'],['모두 잠든 뒤 하늘을 보세요','Look up when everyone is asleep'],['맑음, 심야','Clear, late at night'],{w:'clear',k:'deep'}],
 rainbow:[['비 갠 뒤 무지개','Rainbow after the rain'],['비는 그치는 순간이 가장 예쁩니다','Rain is at its best when it stops'],['비가 올 때 날씨를 맑음으로 바꾸기','Change the weather from rain to clear'],{w:'rain',k:'noon'}],
 geese:[['남쪽으로 가는 기러기','Geese going south'],['가을 퇴근길, 멀리서 우는 소리가 들립니다','On an autumn evening, calls from far away'],['가을, 퇴근길','Autumn, dusk'],{s:'autumn',w:'clear',k:'blue'}],
 fireworks:[['봄밤의 불꽃','Fireworks in spring'],['봄날 저녁, 산 너머가 환해집니다','On a spring evening, light behind the hills'],['봄, 맑음, 밤','Spring, clear, night'],{s:'spring',w:'clear',k:'night'}],
 bag:[['떠나는 비닐봉지','A bag on its way'],['흐린 낮, 바람이 무언가를 데려갑니다','On a grey day the wind takes something along'],['흐림, 낮','Cloudy, noon'],{w:'cloudy',k:'noon'}],
 antenna:[['안테나에 떨어진 번개','Lightning on the aerial'],['옥상의 안테나는 하늘과 이어져 있습니다','One aerial on a roof is in touch with the sky'],['ㄷㅇㅅ 옥상의 안테나 누르기','Tap the aerial on the roof of ㄷㅇㅅ']],
 cats:[['창가의 고양이들','Cats at the window'],['추운 밤, 고양이들이 안 보인다면','If the cats are nowhere on a cold night'],['겨울, 밤이나 심야, 편의점 유리창','Winter, night or late, the window of the store'],{s:'winter',k:'night'}],
 window:[['창문 너머 인사','A wave from a window'],['굴뚝 옆 아파트에 누가 있습니다','Somebody is in the flats by the chimney'],['목욕탕 굴뚝 바로 옆 아파트를 크게 확대하기','Zoom far into the flats right by the bathhouse chimney']],
 camp:[['텐트 속 두 사람','Two in a tent'],['밤이 되면 어느 옥상이 환해집니다','At night one of the roofs lights up'],['밤, 동학과학 옥상','Night, the roof of the model shop'],{k:'night'}],
 book:[['함께 읽는 모네','Monet reads along'],['책을 펴면 누가 옆에 옵니다','Open a book and somebody joins you'],['내 캐릭터로 온유서점에서 책 읽기','Let your character read at the Onyu bookshop']],
 noodle:[['옆자리의 모네','Monet on the next chair'],['편의점 앞 의자는 두 개입니다','There are two chairs in front of the store'],['내 캐릭터가 편의점 오른쪽 의자에서 먹기','Let your character eat on the right chair of the store']],
 kit:[['같이 구경하는 모네','Monet looks too'],['쭈그려 앉으면 눈높이가 같아집니다','Crouch down and you are the same height'],['내 캐릭터로 동학과학 앞에서 구경하기','Let your character look into the model shop window']],
 umbrella:[['우산 비행','Flight by umbrella'],['천둥 치는 날, 우산을 꼭 잡으세요','Hold on to your umbrella in a thunderstorm'],['비와 천둥번개, 내 캐릭터의 우산 누르기','Storm, and tap the umbrella of your character'],{w:'storm',k:'noon'}]};
// the name of whoever made this, as it should read; nothing is shown while it is empty
const MADE_BY='';
let got={};try{got=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(got))}catch{}};
export const wants=id=>!!CARD[id]&&!got[id],total=Object.keys(CARD).length,count=()=>Object.keys(got).filter(k=>CARD[k]).length,name=id=>kr(...CARD[id][0]);
// c: a canvas with the street as it is, x and y: the middle of the thing on it, 0 to 1, or nothing for the sky
export function keep(id,c,x,y,part=x==null?.95:.5){if(!wants(id))return;x??=.5;y??=.32;const n=260,o=document.createElement('canvas'),s=Math.min(c.width,c.height)*part;o.width=o.height=n;
 o.getContext('2d').drawImage(c,Math.max(0,Math.min(c.width-s,x*c.width-s/2)),Math.max(0,Math.min(c.height-s,y*c.height-s/2)),s,s,0,0,n,n);got[id]={t:Date.now(),p:o.toDataURL('image/jpeg',.8),n:1};save()}
export const fresh=()=>Object.values(got).some(g=>g.n);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
export function open({go,closed}){const D=el('dialog','win css-glass');D.id='secrets';D.setAttribute('aria-labelledby','h-sec');const box=el('div'),h=el('header'),d=el('div'),t=el('h2','',kr('숨은 순간','Hidden moments'));t.id='h-sec';t.append(el('small','',kr(`${total}개 중 ${count()}개를 찾았습니다`,`${count()} of ${total} found`)));d.append(t);
 const x=el('button','round');x.innerHTML=svg('close');x.setAttribute('aria-label',kr('닫기','Close'));x.onclick=()=>D.close();h.append(d,x);
 const l=el('div','s-list');let was=null;
 // found ones first, the newest at the top
 for(const id of Object.keys(CARD).sort((a,b)=>(got[b]?.t||0)-(got[a]?.t||0))){const[nm,hint,how,set]=CARD[id],g=got[id],c=el('div','s-card'),b=el('button','s-face'),pic=el('span','s-pic'),w=el('span','s-text');c.classList.toggle('got',!!g);b.setAttribute('aria-expanded','false');
  if(g&&/^data:image\/jpeg;base64,/.test(g.p)){const i=new Image();i.alt='';i.src=g.p;pic.append(i)}else pic.innerHTML=svg('hidden');if(g?.n)pic.append(el('em','',kr('새로 찾음','New')));
  w.append(g?el('b','',kr(...nm)):el('span','s-hint',kr(...hint)));b.append(pic,w);
  const m=el('div','s-more');m.hidden=true;m.append(el('p','',kr(...how)));if(set){const a=el('button','act',g?kr('다시 보러 가기','See it again'):kr('이때로 가기','Go to that time'));a.onclick=()=>{D.close();go(set)};m.append(a)}
  b.onclick=()=>{const on=m.hidden;if(was&&was!==c){was.lastChild.hidden=true;was.classList.remove('open');was.firstChild.setAttribute('aria-expanded','false')}m.hidden=!on;c.classList.toggle('open',on);b.setAttribute('aria-expanded',on);was=on?c:null;if(on)c.scrollIntoView({block:'nearest',behavior:'smooth'})};
  c.append(b,m);l.append(c)}
 if(MADE_BY)l.append(el('p','s-by',kr(`만든 사람 ${MADE_BY}`,`Made by ${MADE_BY}`)));
 box.append(h,l);D.append(box);document.body.append(D);for(const g of Object.values(got))delete g.n;save();
 D.addEventListener('close',()=>{D.remove();closed?.()});D.addEventListener('click',e=>{if(e.target!==D)return;const r=D.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)D.close()});
 D.showModal();x.focus({preventScroll:true})}
