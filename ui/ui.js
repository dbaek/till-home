// The controls over the street: glass that bends the picture behind it, menus, the strip of the street and the button for moments.
// The glass is drawn into the picture itself, not with CSS filters, so it looks the same in Safari and costs little: only the pixels under the controls.
import {kr} from './lang.js?v=1';
const $=i=>document.getElementById(i);
export const ICON={
 bag:'<path d="M6 8.500h12l.9 10.200a1.500 1.500 0 0 1-1.500 1.600H6.600a1.500 1.500 0 0 1-1.500-1.600zM9 11V7a3 3 0 0 1 6 0v4"/>',
 ramen:'<path d="M3.500 12h17a8.500 6.800 0 0 1-5 6.200V20h-7v-1.800A8.500 6.800 0 0 1 3.500 12zM8 12V4.500M11 12V4M4.500 5.500L19 3"/>',
 exit:'<path d="M13.500 4H7a1.500 1.500 0 0 0-1.500 1.500v13A1.500 1.500 0 0 0 7 20h6.500M10.500 12h9.500M16.500 8.500L20 12l-3.500 3.500"/>',
 cup:'<path d="M5 9h12v5.500a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10.500h1.200a2.300 2.300 0 0 1 0 4.600H17M9 3.500c-.8 1 .8 1.800 0 3M13 3.500c-.8 1 .8 1.800 0 3"/>',
 bus:'<rect x="4.500" y="4.500" width="15" height="13" rx="2.500"/><path d="M4.500 11.500h15M7 17.500V20M17 17.500V20M7.800 14.500h.01M16.200 14.500h.01"/>',
 taxi:'<path d="M5.500 11l1.600-4.300a1.500 1.500 0 0 1 1.400-1h7a1.500 1.500 0 0 1 1.400 1l1.600 4.300M4 17.500v-4A2.500 2.500 0 0 1 6.500 11h11a2.500 2.500 0 0 1 2.500 2.500v4zM6 17.500v2M18 17.500v2M7.500 14.300h.01M16.500 14.300h.01M10 5.700V3.500h4v2.200"/>',
 bicycle:'<circle cx="6" cy="15.500" r="3.500"/><circle cx="18" cy="15.500" r="3.500"/><path d="M6 15.500l3.500-7h6l2.500 7M9.500 8.500l3 7H6M12.500 15.500l3-7L14.500 6H17M8 8.500h3"/>',
 walk:'<circle cx="13" cy="4.800" r="1.700"/><path d="M8 12l1.500-3.300L13 8l1.500 3 3 1.300M13 8l-1.500 6 3 2.500 1 4.500M11.300 14.500L10 17.500 7.500 21"/>',
 music:'<path d="M9 17.500V6.200l10-2v11.300"/><circle cx="6.500" cy="17.500" r="2.500"/><circle cx="16.500" cy="15.500" r="2.500"/>',
 stairs:'<path d="M3.500 19.500H8v-4.200h4.300V11h4.300V6.800h4"/>',
 pastry:'<path d="M3.500 12c2-3.800 5-5.300 8-5.300 2.800 0 4.800 1.400 6 3.200L20.500 7.500v9l-3-2.400c-1.200 1.800-3.200 3.200-6 3.200-3 0-6-1.500-8-5.300zM8 11h.01M11.500 9.500c1 1.600 1 3.400 0 5"/>',
 potato:'<path d="M5 17.500C3 14 6 7.500 11 5.500c4-1.500 8.500.2 8.500 4 0 4.500-5.500 9.500-10 9.700-2 .1-3.600-.4-4.500-1.700zM10 10h.01M14 9.500h.01M12 13.500h.01M8.500 14.500h.01"/>',
 treat:'<path d="M4 12c2.200-3.200 5-4.500 8-4.500s5 1.500 6 3l2.500-2v7l-2.500-2c-1 1.500-3 3-6 3s-5.800-1.300-8-4.500zM8 11.500h.01"/>',
 hand:'<path d="M8 12.500V6.200a1.500 1.500 0 0 1 3 0V11M11 11V4.700a1.500 1.500 0 0 1 3 0V11M14 11V6.200a1.500 1.500 0 0 1 3 0v8.300a6 6 0 0 1-6 6c-2.600 0-4-1.200-5.200-3.200L3.900 14a1.500 1.500 0 0 1 2.500-1.600L8 14.500"/>',
 hug:'<path d="M12 20S4 15.300 4 9.700A4.200 4.200 0 0 1 12 7.900a4.200 4.200 0 0 1 8 1.800C20 15.300 12 20 12 20z"/>',
 globe:'<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c2.500 2.400 3.700 5.200 3.700 8.500s-1.200 6.100-3.700 8.500c-2.500-2.400-3.700-5.200-3.700-8.500s1.200-6.100 3.700-8.500z"/>',
 listen:'<circle cx="12" cy="10.300" r="2.900"/><path d="M5.600 10V9.400a6.400 6.400 0 0 1 12.800 0V10"/><path d="M5.900 10v2.200M18.100 10v2.200" stroke-width="3"/><path d="M5.500 21c.7-3.200 3.100-4.700 6.500-4.700s5.800 1.500 6.500 4.700"/>',
 hidden:'<path d="M12 3.500l1.900 5.600 5.600 1.900-5.600 1.900L12 18.500l-1.900-5.600L4.500 11l5.600-1.900zM18.500 16.500v4M16.500 18.500h4"/>',
 check:'<path d="M5 12.500l4.700 4.700L19 7.500"/>',
 eye:'<path d="M2.800 12S6 5.800 12 5.800 21.200 12 21.200 12 18 18.200 12 18.200 2.800 12 2.800 12z"/><circle cx="12" cy="12" r="2.800"/>',
 noeye:'<path d="M9.800 6.100A9 9 0 0 1 12 5.800c6 0 9.200 6.200 9.200 6.200a15 15 0 0 1-2.500 3.200M6.400 7.700A14.600 14.600 0 0 0 2.800 12S6 18.200 12 18.200a9 9 0 0 0 4.300-1.100M10 10a2.800 2.800 0 0 0 4 4M4 4l16 16"/>',
 undo:'<path d="M9 5.500L4.500 10 9 14.500M5 10h9a5 5 0 0 1 0 10h-3.500"/>',
 dice:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.600 8.600h.01M15.400 8.600h.01M12 12h.01M8.600 15.400h.01M15.400 15.400h.01" stroke-width="2.6"/>',
 body:'<circle cx="12" cy="4.900" r="2.400"/><path d="M7.500 14.500V11.700A2.700 2.700 0 0 1 10.200 9h3.600a2.700 2.700 0 0 1 2.700 2.700v2.800M9.700 9.500V21M14.300 9.500V21M12 15v6"/>',
 face:'<circle cx="12" cy="12" r="8.500"/><path d="M9 10.200h.01M15 10.200h.01" stroke-width="2.6"/><path d="M8.600 14.400c1.900 2.100 4.900 2.100 6.800 0"/>',
 camera:'<path d="M4 8.500A1.800 1.800 0 0 1 5.800 6.700h2L9.300 4.500h5.400l1.500 2.200h2A1.800 1.800 0 0 1 20 8.500v8.700a1.800 1.800 0 0 1-1.800 1.800H5.800A1.800 1.800 0 0 1 4 17.200z"/><circle cx="12" cy="12.600" r="3.400"/>',
 album:'<rect x="4" y="8" width="16" height="12" rx="2.500"/><path d="M6.500 5h11M4.500 17l4-4 3.500 3 3-2.500 4.500 3.700"/>',
 person:'<circle cx="12" cy="8" r="3.700"/><path d="M4.800 20c.6-4 3.300-6 7.200-6s6.600 2 7.200 6"/>',
 add:'<circle cx="10" cy="8" r="3.700"/><path d="M3 20c.6-4 3.100-6 7-6 1.500 0 2.800.3 3.900.9M18 14.500v6M15 17.500h6"/>',
 shirt:'<path d="M8.500 4L3.500 7l1.700 4.200 2.300-.9V20h9v-9.700l2.300.9L20.500 7l-5-3a3.500 3.500 0 0 1-7 0z"/>',
 home:'<path d="M4 11l8-6.500 8 6.500M6 9.500V19h12V9.500M10 19v-5h4v5"/>',
 cube:'<path d="M12 3.500l8 4.300v8.400l-8 4.300-8-4.300V7.800zM4 7.800l8 4.400 8-4.400M12 12.200v8.300"/>',
 street:'<path d="M4 20V9.500h6V20M10 20V5h10v15M3 20h18M13 8.500h.01M17 8.500h.01M13 12h.01M17 12h.01M13.500 20v-4h3v4"/>',
 center:'<path d="M4 9V6.500A2.500 2.500 0 0 1 6.500 4H9M15 4h2.500A2.500 2.500 0 0 1 20 6.500V9M20 15v2.500a2.500 2.500 0 0 1-2.500 2.500H15M9 20H6.500A2.500 2.500 0 0 1 4 17.500V15"/><circle cx="12" cy="12" r="2.200"/>',
 tilt:'<rect x="8" y="4" width="8" height="16" rx="2" transform="rotate(14 12 12)"/><path d="M3.500 9.500c-.7 1.800-.7 3.700 0 5.500M20.500 9.500c.7 1.800.7 3.700 0 5.500"/>',
 on:'<path d="M4 9.500v5h3.200L12 18.500v-13L7.200 9.500zM15.300 9a4.200 4.200 0 0 1 0 6M17.800 6.500a7.800 7.800 0 0 1 0 11"/>',
 mute:'<path d="M4 9.500v5h3.200L12 18.500v-13L7.200 9.500zM16 9.500l5 5M21 9.500l-5 5"/>',
 close:'<path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>',back:'<path d="M14.500 5.500L8 12l6.500 6.500"/>',
 share:'<path d="M12 15V3.500M8 7l4-3.700L16 7M7 10.500H5.500V20h13v-9.500H17"/>',trash:'<path d="M4.500 7h15M9 7V4.500h6V7M6.500 7l1 13h9l1-13M10.300 10.500v6M13.700 10.500v6"/>'};
export const svg=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]||''}</svg>`;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,plain=matchMedia('(prefers-reduced-transparency:reduce),(prefers-contrast:more)');
for(const e of document.querySelectorAll('[data-i]'))e.innerHTML=svg(e.dataset.i);

// ---------- the glass ----------
const HEAD=`uniform sampler2D tS,tG;uniform vec2 uV,uL;uniform float uHard;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 tone(vec3 x){x*=1.18;float m=max(x.r,max(x.g,x.b))+1e-4;vec3 q=mix(aces(x),x/m*aces(vec3(m)).r,.42);q=pow(mix(vec3(dot(q,vec3(.3,.59,.11))),q,.93),vec3(1./2.2));return mix(q,q*q*(3.-2.*q),.28);}
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
vec3 near_(vec2 p){vec3 s=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*2.4,r=sqrt((float(i)+.5)/8.)*2.6;s+=min(texture2D(tS,(p+vec2(cos(a),sin(a))*r)/uV).rgb,vec3(4.));}return s/8.;}
vec3 far_(vec2 p){return texture2D(tG,p/uV).rgb;}`;
export function glass({THREE,R,src}){
 const N=16,mk=()=>new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,depthBuffer:false}),g0=mk(),g1=mk(),V2=THREE.Vector2;
 const U={tS:{value:src.texture},tG:{value:g0.texture},uV:{value:new V2(1,1)},uL:{value:new V2(-.6,.8)},uHard:{value:0}};
 const cam=new THREE.Camera(),full=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),fs=new THREE.Scene();full.frustumCulled=false;fs.add(full);
 const soft=new THREE.ShaderMaterial({uniforms:{tI:{value:null},d:{value:new V2()}},depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D tI;uniform vec2 d;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-4;i<5;i++){float k=exp(-float(i*i)/8.);c+=min(texture2D(tI,v+d*float(i)).rgb,vec3(5.))*k;w+=k;}gl_FragColor=vec4(c/w,1.);}'});
 const geo=new THREE.BufferGeometry(),P=new Float32Array(N*12),B=new Float32Array(N*16),Q=new Float32Array(N*16),I=[];for(let i=0;i<N;i++){const b=i*4;I.push(b,b+1,b+2,b,b+2,b+3)}
 const at=(n,a,k)=>{const b=new THREE.BufferAttribute(a,k);b.setUsage(THREE.DynamicDrawUsage);geo.setAttribute(n,b);return b},aP=at('position',P,3),aB=at('box',B,4),aQ=at('par',Q,4);geo.setIndex(I);
 const mat=(vs,fr)=>new THREE.ShaderMaterial({uniforms:U,depthTest:false,depthWrite:false,transparent:true,premultipliedAlpha:true,vertexShader:vs,fragmentShader:HEAD+fr});
 const panes=new THREE.Mesh(geo,mat('attribute vec4 box,par;varying vec4 vB,vQ;varying vec2 p;uniform vec2 uV;void main(){vB=box;vQ=par;p=position.xy;gl_Position=vec4(p/uV*2.-1.,0.,1.);}',
`varying vec4 vB,vQ;varying vec2 p;
float sd(vec2 q){vec2 a=abs(q)-vB.zw+vQ.x;return min(max(a.x,a.y),0.)+length(max(a,0.))-vQ.x;}
void main(){vec2 q=p-vB.xy;float d=sd(q),A=vQ.y;float sh=.09*exp(-max(sd(q+vec2(0.,1.5)),0.)*.20);
 if(d>1.){gl_FragColor=vec4(0.,0.,.03,1.)*sh*A;gl_FragColor.rgb*=.5;return;}
 vec2 n=normalize(vec2(sd(q+vec2(.7,0.))-sd(q-vec2(.7,0.)),sd(q+vec2(0.,.7))-sd(q-vec2(0.,.7)))+1e-5);
 float bz=min(min(vB.z,vB.w)*.62,20.),e=clamp(-d/bz,0.,1.),b=pow(1.-e,2.4),pull=bz*1.55*b;
 // a thick rounded edge: it pulls in the picture from further inside, each colour a little differently
 vec2 o=p-n*pull;vec3 c=vec3(near_(o+n*pull*.10).r,near_(o).g,near_(o-n*pull*.10).b);c=mix(c,far_(o),mix(vQ.z,vQ.z*.45,b));c=tone(c);
 float l=lum(c);c=mix(vec3(l),c,1.22);l=max(l,.02);float roof=mix(.47,.33,vQ.z);c*=min(1.,(roof+(l-roof)*.22)/l);c=mix(c,vec3(.30,.31,.42),.13+.10*vQ.z);c=mix(c,vec3(.14,.14,.23),uHard*.94);
 float ang=dot(n,uL),rim=smoothstep(1.5,.35,abs(d+1.05));c+=rim*(.13+.70*pow(abs(ang),2.6)*(ang>0.?1.:.62));c+=b*b*(.05+.13*max(ang,0.));c-=.07*smoothstep(1.,.3,e)*smoothstep(.0,.35,e)*max(-ang,0.);c+=vQ.w;
 float a=smoothstep(.55,-.55,d);gl_FragColor=vec4(clamp(c,0.,1.)*a+vec3(0.,0.,.015)*sh*(1.-a),a+(1.-a)*sh)*A;}`));
 const gs=new THREE.Scene();panes.frustumCulled=false;gs.add(panes);
 const L=new V2();let vw=1,vh=1;
 // where the controls are now, read from the page itself, so the glass follows every movement of them
 function gather(ui){let n=0;for(const e of document.querySelectorAll('[data-glass]')){if(n>=N)break;const r=e.getBoundingClientRect();if(r.width<2||r.height<2)continue;let a=1;for(let q=e;q&&q!==document.body;q=q.parentElement)a*=+getComputedStyle(q).opacity;if(a<.01)continue;
   const cx=r.x+r.width/2,cy=vh-(r.y+r.height/2),hw=r.width/2,hh=r.height/2,rad=Math.min(hw,hh,parseFloat(getComputedStyle(e).borderTopLeftRadius)*r.width/(e.offsetWidth||r.width)||0),k=e.dataset.glass==='thick'?.86:.30,m=18;
   [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([x,y],j)=>{const i=n*4+j;P.set([cx+x*(hw+m),cy+y*(hh+m),0],i*3);B.set([cx,cy,hw,hh],i*4);Q.set([rad,a,k,0],i*4)});n++}
  geo.setDrawRange(0,n*6);aP.needsUpdate=aB.needsUpdate=aQ.needsUpdate=true;panes.visible=n>0;
  return n}
 return{draw(w,h,ex){vw=w;vh=h;U.uV.value.set(w,h);U.uHard.value=plain.matches?1:0;L.set(-.55-ex*.07,.84).normalize();U.uL.value.copy(L);if(!gather())return;
   const W=Math.max(2,Math.ceil(src.width/4)),H=Math.max(2,Math.ceil(src.height/4));if(g0.width!==W||g0.height!==H){g0.setSize(W,H);g1.setSize(W,H)}
   // steps of a fixed size on the screen, whatever the resolution
   const go=(from,to,x,y)=>{soft.uniforms.tI.value=from.texture;soft.uniforms.d.value.set(x/w,y/h);full.material=soft;R.setRenderTarget(to);R.render(fs,cam)};go(src,g0,1.6,1.6);go(g0,g1,3.4,0);go(g1,g0,0,3.4);
   const c=R.autoClear;R.autoClear=false;R.setRenderTarget(null);R.render(gs,cam);R.autoClear=c}}}

// ---------- a menu beside a point or a button; the same one for shops, cats and the own character ----------
let openMenu=null;
export function menu({at,by,title,items,closed}){openMenu?.();const from=document.activeElement,veil=document.createElement('div'),m=document.createElement('div');veil.className='veil';m.className='menu css-glass';m.setAttribute('role','menu');if(title){title=kr(title);m.setAttribute('aria-label',title);const h=document.createElement('h2');h.textContent=title;m.append(h)}
 for(const it of items){const b=document.createElement('button');b.setAttribute('role',it.on==null?'menuitem':'menuitemradio');if(it.on!=null)b.setAttribute('aria-checked',it.on);b.innerHTML=svg(it.on==null?it.icon:it.on?'check':'');const s=document.createElement('span');s.textContent=it.lang?it.label:kr(it.label);if(it.lang)s.lang=it.lang;b.append(s);if(it.note!=null){const n=document.createElement('small');n.textContent=kr(String(it.note));b.append(n)}b.onclick=()=>{close(true);it.go?.()};m.append(b)}
 document.body.append(veil,m);const w=m.offsetWidth,h=m.offsetHeight,vw=innerWidth,vh=innerHeight,g=12,r=by?by.getBoundingClientRect():{left:at.x-1,right:at.x+1,top:at.y-1,bottom:at.y+1};
 const cx=(r.left+r.right)/2,x=by?(cx<vw/2?r.left:r.right-w):r.right+18+w<vw-g?r.right+18:r.left-18-w>g?r.left-18-w:cx-w/2,y=by?(r.top>vh/2?r.top-h-10:r.bottom+10):r.right+18+w<vw-g||r.left-18-w>g?(r.top+r.bottom)/2-h/2:r.top>vh/2?r.top-h-90:r.bottom+90,X=Math.max(g,Math.min(vw-w-g,x)),Y=Math.max(g,Math.min(vh-h-g,y));
 m.style.left=X+'px';m.style.top=Y+'px';m.style.transformOrigin=`${cx-X}px ${(r.top+r.bottom)/2-Y}px`;
 // controls that would lie under the menu step aside
 const hid=[...document.querySelectorAll('#ui .g,#now')].filter(e=>{if(e===by||e.contains(by))return false;const q=e.getBoundingClientRect();return q.left<X+w&&q.right>X&&q.top<Y+h&&q.bottom>Y});hid.forEach(e=>e.classList.add('under'));
 const close=picked=>{if(openMenu!==close)return;openMenu=null;veil.remove();m.remove();hid.forEach(e=>e.classList.remove('under'));removeEventListener('resize',close0);if(!picked)from?.focus?.({preventScroll:true});closed?.()},close0=()=>close();openMenu=close;addEventListener('resize',close0);
 veil.addEventListener('pointerdown',e=>{e.preventDefault();close()});veil.addEventListener('contextmenu',e=>e.preventDefault());
 m.addEventListener('keydown',e=>{const l=[...m.querySelectorAll('button')],i=l.indexOf(document.activeElement);if(e.key==='Escape'||e.key==='Tab'){e.preventDefault();e.stopPropagation();close()}const d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();l[(i+d+l.length)%l.length].focus()}});
 (m.querySelector('[aria-checked=true]')||m.querySelector('button')).focus({preventScroll:true});return close}

// ---------- the whole street as a strip: where one is, and a way to slide along it ----------
export function strip({W,move}){const box=$('g-strip'),el=$('strip'),mark=el.querySelector('i'),cv=el.querySelector('canvas');let on=null,down=false,last='';
 const go=e=>{const r=el.getBoundingClientRect();move((Math.max(0,Math.min(1,(e.clientX-r.x)/r.width))-.5)*2*W)};
 box.addEventListener('pointerdown',e=>{down=true;try{box.setPointerCapture(e.pointerId)}catch{}go(e)});box.addEventListener('pointermove',e=>{if(down)go(e)});for(const n of['pointerup','pointercancel'])box.addEventListener(n,()=>down=false);
 let mid=0;el.addEventListener('keydown',e=>{const d={ArrowLeft:-1.5,ArrowRight:1.5,Home:-99,End:99}[e.key];if(d){e.preventDefault();move(mid+d)}});
 return{canvas:cv,get on(){return on},show(v){if(v!==on){on=v;box.hidden=!v}},
  at(a,b){mid=(a+b)/2;const l=Math.max(0,(a+W)/(2*W)),r=Math.min(1,(b+W)/(2*W)),w=el.clientWidth||1,s=`${(l*w).toFixed(1)} ${((r-l)*w).toFixed(1)}`;if(s===last)return;last=s;mark.style.transform=`translateX(${(l*w).toFixed(1)}px)`;mark.style.width=Math.max(14,(r-l)*w).toFixed(1)+'px';const v=Math.round((mid+W)/(2*W)*100);el.setAttribute('aria-valuenow',Math.max(0,Math.min(100,v)));el.setAttribute('aria-valuetext',v<38?kr('왼쪽 골목','Left part of the street'):v>62?kr('오른쪽 골목','Right part of the street'):kr('편의점 앞','In front of the corner shop'))}}}
