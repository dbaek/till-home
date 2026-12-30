// The controls over the street: glass that bends the picture behind it, the big clock cut from the same glass, menus, the strip of the street and the button for moments.
// The glass is drawn into the picture itself, not with CSS filters, so it looks the same in Safari and costs little: only the pixels under the controls.
const $=i=>document.getElementById(i);
export const ICON={
 bag:'<path d="M6 8.500h12l.9 10.200a1.500 1.500 0 0 1-1.500 1.600H6.600a1.500 1.500 0 0 1-1.500-1.600zM9 11V7a3 3 0 0 1 6 0v4"/>',
 ramen:'<path d="M3.500 12h17a8.500 6.800 0 0 1-5 6.200V20h-7v-1.800A8.500 6.800 0 0 1 3.500 12zM8 12V4.500M11 12V4M4.500 5.500L19 3"/>',
 exit:'<path d="M13.500 4H7a1.500 1.500 0 0 0-1.500 1.500v13A1.500 1.500 0 0 0 7 20h6.500M10.500 12h9.500M16.500 8.500L20 12l-3.500 3.500"/>',
 cup:'<path d="M5 9h12v5.500a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10.500h1.200a2.300 2.300 0 0 1 0 4.600H17M9 3.500c-.8 1 .8 1.800 0 3M13 3.500c-.8 1 .8 1.800 0 3"/>',
 stairs:'<path d="M3.500 19.500H8v-4.200h4.300V11h4.300V6.800h4"/>',
 pastry:'<path d="M3.500 12c2-3.800 5-5.300 8-5.300 2.800 0 4.800 1.400 6 3.200L20.500 7.500v9l-3-2.400c-1.200 1.800-3.200 3.200-6 3.200-3 0-6-1.500-8-5.300zM8 11h.01M11.500 9.500c1 1.600 1 3.400 0 5"/>',
 potato:'<path d="M5 17.500C3 14 6 7.500 11 5.500c4-1.500 8.500.2 8.500 4 0 4.500-5.500 9.500-10 9.700-2 .1-3.600-.4-4.500-1.700zM10 10h.01M14 9.500h.01M12 13.500h.01M8.500 14.500h.01"/>',
 treat:'<path d="M4 12c2.200-3.200 5-4.500 8-4.500s5 1.500 6 3l2.500-2v7l-2.500-2c-1 1.500-3 3-6 3s-5.800-1.300-8-4.500zM8 11.500h.01"/>',
 hand:'<path d="M8 12.500V6.200a1.500 1.500 0 0 1 3 0V11M11 11V4.700a1.500 1.500 0 0 1 3 0V11M14 11V6.200a1.500 1.500 0 0 1 3 0v8.300a6 6 0 0 1-6 6c-2.600 0-4-1.200-5.200-3.200L3.900 14a1.500 1.500 0 0 1 2.500-1.600L8 14.500"/>',
 hug:'<path d="M12 20S4 15.300 4 9.700A4.200 4.200 0 0 1 12 7.900a4.200 4.200 0 0 1 8 1.800C20 15.300 12 20 12 20z"/>',
 eye:'<path d="M2.800 12S6 5.800 12 5.800 21.200 12 21.200 12 18 18.200 12 18.200 2.800 12 2.800 12z"/><circle cx="12" cy="12" r="2.800"/>',
 noeye:'<path d="M9.800 6.100A9 9 0 0 1 12 5.800c6 0 9.200 6.200 9.200 6.200a15 15 0 0 1-2.500 3.200M6.400 7.700A14.600 14.600 0 0 0 2.800 12S6 18.200 12 18.200a9 9 0 0 0 4.300-1.100M10 10a2.800 2.800 0 0 0 4 4M4 4l16 16"/>',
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
const HEAD=`uniform sampler2D tS,tG,tT;uniform vec2 uV,uL;uniform float uHard;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 tone(vec3 x){x*=1.18;float m=max(x.r,max(x.g,x.b))+1e-4;vec3 q=mix(aces(x),x/m*aces(vec3(m)).r,.42);q=pow(mix(vec3(dot(q,vec3(.3,.59,.11))),q,.93),vec3(1./2.2));return mix(q,q*q*(3.-2.*q),.28);}
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
vec3 near_(vec2 p){vec3 s=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*2.4,r=sqrt((float(i)+.5)/8.)*2.6;s+=min(texture2D(tS,(p+vec2(cos(a),sin(a))*r)/uV).rgb,vec3(4.));}return s/8.;}
vec3 far_(vec2 p){return texture2D(tG,p/uV).rgb;}`;
export function glass({THREE,R,src}){
 const N=16,mk=()=>new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,depthBuffer:false}),g0=mk(),g1=mk(),V2=THREE.Vector2;
 const U={tS:{value:src.texture},tG:{value:g0.texture},tT:{value:null},uV:{value:new V2(1,1)},uL:{value:new V2(-.6,.8)},uHard:{value:0}};
 const cam=new THREE.Camera(),full=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),fs=new THREE.Scene();full.frustumCulled=false;fs.add(full);
 const soft=new THREE.ShaderMaterial({uniforms:{tI:{value:null},d:{value:new V2()}},depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D tI;uniform vec2 d;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-4;i<5;i++){float k=exp(-float(i*i)/8.);c+=min(texture2D(tI,v+d*float(i)).rgb,vec3(5.))*k;w+=k;}gl_FragColor=vec4(c/w,1.);}'});
 const geo=new THREE.BufferGeometry(),P=new Float32Array(N*12),B=new Float32Array(N*16),Q=new Float32Array(N*16),I=[];for(let i=0;i<N;i++){const b=i*4;I.push(b,b+1,b+2,b,b+2,b+3)}
 const at=(n,a,k)=>{const b=new THREE.BufferAttribute(a,k);b.setUsage(THREE.DynamicDrawUsage);geo.setAttribute(n,b);return b},aP=at('position',P,3),aB=at('box',B,4),aQ=at('par',Q,4);geo.setIndex(I);
 const mat=(vs,fr)=>new THREE.ShaderMaterial({uniforms:U,depthTest:false,depthWrite:false,transparent:true,premultipliedAlpha:true,vertexShader:vs,fragmentShader:HEAD+fr});
 const panes=new THREE.Mesh(geo,mat('attribute vec4 box,par;varying vec4 vB,vQ;varying vec2 p;uniform vec2 uV;void main(){vB=box;vQ=par;p=position.xy;gl_Position=vec4(p/uV*2.-1.,0.,1.);}',
`varying vec4 vB,vQ;varying vec2 p;
float sd(vec2 q){vec2 a=abs(q)-vB.zw+vQ.x;return min(max(a.x,a.y),0.)+length(max(a,0.))-vQ.x;}
void main(){vec2 q=p-vB.xy;float d=sd(q),A=vQ.y;float sh=.26*exp(-max(sd(q+vec2(0.,3.)),0.)*.17);
 if(d>1.){gl_FragColor=vec4(0.,0.,.03,1.)*sh*A;gl_FragColor.rgb*=.5;return;}
 vec2 n=normalize(vec2(sd(q+vec2(.7,0.))-sd(q-vec2(.7,0.)),sd(q+vec2(0.,.7))-sd(q-vec2(0.,.7)))+1e-5);
 float bz=min(min(vB.z,vB.w)*.62,20.),e=clamp(-d/bz,0.,1.),b=pow(1.-e,2.4),pull=bz*1.55*b;
 // a thick rounded edge: it pulls in the picture from further inside, each colour a little differently
 vec2 o=p-n*pull;vec3 c=vec3(near_(o+n*pull*.10).r,near_(o).g,near_(o-n*pull*.10).b);c=mix(c,far_(o),mix(vQ.z,vQ.z*.45,b));c=tone(c);
 float l=lum(c);c=mix(vec3(l),c,1.22);l=max(l,.02);float roof=mix(.47,.33,vQ.z);c*=min(1.,(roof+(l-roof)*.22)/l);c=mix(c,vec3(.30,.31,.42),.13+.10*vQ.z);c=mix(c,vec3(.14,.14,.23),uHard*.94);
 float ang=dot(n,uL),rim=smoothstep(1.5,.35,abs(d+1.05));c+=rim*(.13+.70*pow(abs(ang),2.6)*(ang>0.?1.:.62));c+=b*b*(.05+.13*max(ang,0.));c-=.07*smoothstep(1.,.3,e)*smoothstep(.0,.35,e)*max(-ang,0.);c+=vQ.w;
 float a=smoothstep(.55,-.55,d);gl_FragColor=vec4(clamp(c,0.,1.)*a+vec3(0.,0.,.015)*sh*(1.-a),a+(1.-a)*sh)*A;}`));
 // the clock: letters as a thick piece of glass. tT holds the letters (r), their rounded height (g) and a wide shadow (b)
 const cg=new THREE.PlaneGeometry(1,1),cU={...U,uBox:{value:new THREE.Vector4()},uA:{value:0},uPx:{value:new V2()}},cm=new THREE.ShaderMaterial({uniforms:cU,depthTest:false,depthWrite:false,transparent:true,premultipliedAlpha:true,vertexShader:'varying vec2 v,p;uniform vec2 uV;uniform vec4 uBox;void main(){v=uv;p=uBox.xy+position.xy*uBox.zw;gl_Position=vec4(p/uV*2.-1.,0.,1.);}',
 fragmentShader:HEAD+`varying vec2 v,p;uniform float uA;uniform vec2 uPx;void main(){vec4 t=texture2D(tT,v);float sh=t.b*.34;if(t.r<.004){gl_FragColor=vec4(0.,0.,.02,1.)*sh*uA;return;}
 vec2 s=vec2(texture2D(tT,v+vec2(uPx.x,0.)).g-texture2D(tT,v-vec2(uPx.x,0.)).g,texture2D(tT,v+vec2(0.,uPx.y)).g-texture2D(tT,v-vec2(0.,uPx.y)).g);float k=length(s),edge=smoothstep(.05,.34,k);vec2 n=-s/(k+1e-4);
 vec2 o=p-n*edge*22.;vec3 c=tone(mix(vec3(near_(o+n*edge*2.).r,near_(o).g,near_(o-n*edge*2.).b),far_(o),.35));float l=lum(c);c=mix(vec3(l),c,1.35);
 vec3 f=mix(c*1.15+.05,vec3(1.),mix(.66,.84,smoothstep(.25,.8,l)));float ang=dot(n,uL);f+=edge*(.42*max(ang,0.)+.16*max(-ang,0.));f-=edge*.20*(1.-abs(ang));f=mix(f,vec3(1.),uHard);
 gl_FragColor=vec4(clamp(f,0.,1.)*t.r,t.r+(1.-t.r)*sh)*uA;}`}),clock=new THREE.Mesh(cg,cm),gs=new THREE.Scene();
 panes.frustumCulled=clock.frustumCulled=false;clock.renderOrder=1;panes.renderOrder=2;gs.add(panes,clock);
 const PAD=22,face={key:'',tex:null,w:0,h:0};
 function letters(e){const cs=getComputedStyle(e),w=e.offsetWidth,h=e.offsetHeight,dpr=Math.min(devicePixelRatio||1,2),key=[e.textContent,cs.fontSize,w,h,dpr].join();if(key===face.key||!w)return;face.key=key;
  const W=Math.round((w+PAD*2)*dpr),H=Math.round((h+PAD*2)*dpr),k=document.createElement('canvas');k.width=W;k.height=H;const x=k.getContext('2d',{willReadFrequently:true});x.scale(dpr,dpr);x.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;try{x.letterSpacing=cs.letterSpacing}catch{}x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle='#fff';
  const m=x.measureText('0'),cap=m.actualBoundingBoxAscent;x.fillText(e.textContent,PAD+w/2+(parseFloat(cs.letterSpacing)||0)/2*-1,PAD+h/2+cap/2);
  const d=x.getImageData(0,0,W,H).data,n=W*H,a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=d[i*4+3];
  const blur=(src,r)=>{let A=src.slice(),T=new Float32Array(n);for(let q=0;q<2;q++){for(let y=0;y<H;y++){let s=0,o=y*W;for(let i=-r;i<W+r;i++){if(i+r<W&&i+r>=0)s+=A[o+i+r];if(i-r-1>=0)s-=A[o+i-r-1];if(i>=0&&i<W)T[o+i]=s/(2*r+1)}}for(let X=0;X<W;X++){let s=0;for(let i=-r;i<H+r;i++){if(i+r<H&&i+r>=0)s+=T[(i+r)*W+X];if(i-r-1>=0)s-=T[(i-r-1)*W+X];if(i>=0&&i<H)A[i*W+X]=s/(2*r+1)}}}return A};
  const g=blur(a,Math.max(1,Math.round(2.2*dpr*parseFloat(cs.fontSize)/110))),b=blur(a,Math.round(6*dpr)),o=new Uint8Array(n*4);for(let y=0;y<H;y++)for(let X=0;X<W;X++){const i=y*W+X,j=((H-1-y)*W+X)*4;o[j]=a[i];o[j+1]=g[i];o[j+2]=b[i];o[j+3]=255}
  face.tex?.dispose();const t=new THREE.DataTexture(o,W,H);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;face.tex=U.tT.value=t;cU.tT=U.tT;face.w=w+PAD*2;face.h=h+PAD*2;cU.uPx.value.set(1.6*dpr/W,1.6*dpr/H)}
 const L=new V2();let vw=1,vh=1;
 // where the controls are now, read from the page itself, so the glass follows every movement of them
 function gather(ui){let n=0;for(const e of document.querySelectorAll('[data-glass]')){if(n>=N)break;const r=e.getBoundingClientRect();if(r.width<2||r.height<2)continue;let a=1;for(let q=e;q&&q!==document.body;q=q.parentElement)a*=+getComputedStyle(q).opacity;if(a<.01)continue;
   const cx=r.x+r.width/2,cy=vh-(r.y+r.height/2),hw=r.width/2,hh=r.height/2,rad=Math.min(hw,hh,parseFloat(getComputedStyle(e).borderTopLeftRadius)*r.width/(e.offsetWidth||r.width)||0),k=e.dataset.glass==='thick'?.86:.30,m=18;
   [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([x,y],j)=>{const i=n*4+j;P.set([cx+x*(hw+m),cy+y*(hh+m),0],i*3);B.set([cx,cy,hw,hh],i*4);Q.set([rad,a,k,0],i*4)});n++}
  geo.setDrawRange(0,n*6);aP.needsUpdate=aB.needsUpdate=aQ.needsUpdate=true;panes.visible=n>0;
  const e=$('u-time'),r=e.getBoundingClientRect();letters(e);let a=1;for(let q=e;q&&q!==document.body;q=q.parentElement)a*=+getComputedStyle(q).opacity;clock.visible=a>.01&&!!face.tex;const s=r.width/(e.offsetWidth||1);cU.uA.value=a;cU.uBox.value.set(r.x+r.width/2,vh-(r.y+r.height/2),face.w*s,face.h*s);return n||clock.visible}
 return{draw(w,h,ex){vw=w;vh=h;U.uV.value.set(w,h);U.uHard.value=plain.matches?1:0;L.set(-.55-ex*.07,.84).normalize();U.uL.value.copy(L);if(!gather())return;
   const W=Math.max(2,Math.ceil(src.width/4)),H=Math.max(2,Math.ceil(src.height/4));if(g0.width!==W||g0.height!==H){g0.setSize(W,H);g1.setSize(W,H)}
   // steps of a fixed size on the screen, whatever the resolution
   const go=(from,to,x,y)=>{soft.uniforms.tI.value=from.texture;soft.uniforms.d.value.set(x/w,y/h);full.material=soft;R.setRenderTarget(to);R.render(fs,cam)};go(src,g0,1.6,1.6);go(g0,g1,3.4,0);go(g1,g0,0,3.4);
   const c=R.autoClear;R.autoClear=false;R.setRenderTarget(null);R.render(gs,cam);R.autoClear=c}}}

// ---------- a menu beside a point or a button; the same one for shops, cats and the own character ----------
let openMenu=null;
export function menu({at,by,title,items,closed}){openMenu?.();const from=document.activeElement,veil=document.createElement('div'),m=document.createElement('div');veil.className='veil';m.className='menu css-glass';m.setAttribute('role','menu');if(title){m.setAttribute('aria-label',title);const h=document.createElement('h2');h.textContent=title;m.append(h)}
 for(const it of items){const b=document.createElement('button');b.setAttribute('role','menuitem');b.innerHTML=svg(it.icon);const s=document.createElement('span');s.textContent=it.label;b.append(s);if(it.note!=null){const n=document.createElement('small');n.textContent=it.note;b.append(n)}b.onclick=()=>{close(true);it.go?.()};m.append(b)}
 document.body.append(veil,m);const w=m.offsetWidth,h=m.offsetHeight,vw=innerWidth,vh=innerHeight,g=12,r=by?by.getBoundingClientRect():{left:at.x-1,right:at.x+1,top:at.y-1,bottom:at.y+1};
 const cx=(r.left+r.right)/2,x=by?(cx<vw/2?r.left:r.right-w):r.right+18+w<vw-g?r.right+18:r.left-18-w>g?r.left-18-w:cx-w/2,y=by?(r.top>vh/2?r.top-h-10:r.bottom+10):r.right+18+w<vw-g||r.left-18-w>g?(r.top+r.bottom)/2-h/2:r.top>vh/2?r.top-h-90:r.bottom+90,X=Math.max(g,Math.min(vw-w-g,x)),Y=Math.max(g,Math.min(vh-h-g,y));
 m.style.left=X+'px';m.style.top=Y+'px';m.style.transformOrigin=`${cx-X}px ${(r.top+r.bottom)/2-Y}px`;
 // controls that would lie under the menu step aside
 const hid=[...document.querySelectorAll('#ui .g,#now')].filter(e=>{if(e===by||e.contains(by))return false;const q=e.getBoundingClientRect();return q.left<X+w&&q.right>X&&q.top<Y+h&&q.bottom>Y});hid.forEach(e=>e.classList.add('under'));
 const close=picked=>{if(openMenu!==close)return;openMenu=null;veil.remove();m.remove();hid.forEach(e=>e.classList.remove('under'));removeEventListener('resize',close0);if(!picked)from?.focus?.({preventScroll:true});closed?.()},close0=()=>close();openMenu=close;addEventListener('resize',close0);
 veil.addEventListener('pointerdown',e=>{e.preventDefault();close()});veil.addEventListener('contextmenu',e=>e.preventDefault());
 m.addEventListener('keydown',e=>{const l=[...m.querySelectorAll('button')],i=l.indexOf(document.activeElement);if(e.key==='Escape'||e.key==='Tab'){e.preventDefault();e.stopPropagation();close()}const d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();l[(i+d+l.length)%l.length].focus()}});
 m.querySelector('button').focus({preventScroll:true});return close}

// ---------- the whole street as a strip: where one is, and a way to slide along it ----------
export function strip({W,move}){const box=$('g-strip'),el=$('strip'),mark=el.querySelector('i'),cv=el.querySelector('canvas');let on=null,down=false,last='';
 const go=e=>{const r=el.getBoundingClientRect();move((Math.max(0,Math.min(1,(e.clientX-r.x)/r.width))-.5)*2*W)};
 box.addEventListener('pointerdown',e=>{down=true;try{box.setPointerCapture(e.pointerId)}catch{}go(e)});box.addEventListener('pointermove',e=>{if(down)go(e)});for(const n of['pointerup','pointercancel'])box.addEventListener(n,()=>down=false);
 let mid=0;el.addEventListener('keydown',e=>{const d={ArrowLeft:-1.5,ArrowRight:1.5,Home:-99,End:99}[e.key];if(d){e.preventDefault();move(mid+d)}});
 return{canvas:cv,get on(){return on},show(v){if(v!==on){on=v;box.hidden=!v}},
  at(a,b){mid=(a+b)/2;const l=Math.max(0,(a+W)/(2*W)),r=Math.min(1,(b+W)/(2*W)),w=el.clientWidth||1,s=`${(l*w).toFixed(1)} ${((r-l)*w).toFixed(1)}`;if(s===last)return;last=s;mark.style.transform=`translateX(${(l*w).toFixed(1)}px)`;mark.style.width=Math.max(14,(r-l)*w).toFixed(1)+'px';const v=Math.round((mid+W)/(2*W)*100);el.setAttribute('aria-valuenow',Math.max(0,Math.min(100,v)));el.setAttribute('aria-valuetext',v<38?'왼쪽 골목':v>62?'오른쪽 골목':'편의점 앞')}}}
