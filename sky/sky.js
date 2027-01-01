import{guests}from'./guests.js?v=3';
// What lives in the sky: cumulus on some spring and summer days, a cloudless blue in autumn and winter, a rainbow after the rain,
// stars, the Milky Way, shooting stars late at night, an aurora on some winter nights, geese on autumn evenings, an airliner now and then.
// Everything is placed in p, the direction seen from the eye, before the model is turned: x to the right, y up, one unit is 45 degrees.
const cl01=v=>Math.max(0,Math.min(1,v)),ss=(a,b,v)=>{const u=cl01((v-a)/(b-a));return u*u*(3-2*u)},R0=Math.random,mid=(a,b)=>a+(b-a)*R0();
const NC=4,NP=10;
// ---------- pieces of the sky shader; h, n and fb are defined there ----------
export const HEAD=`uniform mat4 uRs;uniform vec4 uFr,uBow,uSho,uSho2,uCb[${NC}];uniform vec3 uPf[${NC*NP}],uCl;uniform float uDeep,uAur,uVeil,uCum,uBowN;
float fb3(vec2 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s/.875;}
vec3 star(vec2 p,float N,float pr,float sz,float sd,float px){vec2 g=p*N,i=floor(g)+sd,f=fract(g)-.5;float a=h(i);if(a<1.-pr)return vec3(0.);
 vec2 o=(vec2(h(i+3.1),h(i+8.7))-.5)*.6;float b=h(i+5.3),d=length(f-o)/N,r=max(sz*(.55+.9*b*b),px*.85),tw=.74+.26*sin(uTime*(1.1+2.6*b)+a*990.);
 return mix(vec3(1.05,.84,.64),vec3(.70,.84,1.15),h(i+1.7))*(.22+.78*b*b)*tw*(smoothstep(r,r*.2,d)+.10*exp(-d*d/(r*r*7.))*smoothstep(.5,.3,max(abs(f.x),abs(f.y))));}
vec3 shoot(vec2 p,vec4 s,float px){vec2 q=vec2(cos(s.z),sin(s.z)),z=p-s.xy;float k=s.w,l=dot(z,q),o=abs(dot(z,vec2(-q.y,q.x))),hd=k*.36,tl=hd-l,w=max(.0011,px*.9);
 return vec3(1.05,1.10,1.25)*sin(3.1416*min(1.,k*1.05))*(smoothstep(w,w*.2,o)*step(0.,tl)*exp(-tl*15.)*1.5+.55*exp(-(tl*tl+o*o)/(w*w*14.)));}
`;
// behind the moon: stars, Milky Way, shooting stars, aurora, rainbow
export const FAR_=`{vec2 p=ps;float px=fwidth(p.x)+1e-5,low=smoothstep(uFr.y-.06,uFr.y+.05,p.y),nm=smoothstep(.98,1.08,d);
 if(uSt>.01){c*=mix(vec3(1.),vec3(.62,.70,.90),uDeep);vec3 s=star(p,34.,.10,.0017,0.,px)*1.25*uSt;
  if(uDeep>.01){s+=(star(p,30.,.17,.0024,40.,px)*2.1+star(p,64.,.24,.0013,11.,px)*1.15+star(p,120.,.26,.0008,23.,px)*.62)*uDeep;
   // the Milky Way: a slanting band, bright and warm along the middle, with dark lanes of dust
   vec2 q=p-vec2(uFr.x*.16,uFr.y+uFr.z*.48),ax=vec2(cos(uFr.w),sin(uFr.w));float u=dot(q,ax),w=dot(q,vec2(-ax.y,ax.x))+(fb3(vec2(u*5.,2.))-.5)*.07,S=.052+.018*n(vec2(u*4.,9.)),b=exp(-w*w/(2.*S*S)),k=exp(-w*w/(.42*S*S)),t=fb(vec2(u*9.+3.,w*15.)),dk=smoothstep(.46,.70,fb(vec2(u*8.+7.,w*24.+4.)))*exp(-w*w/(.9*S*S));
   s+=(vec3(.20,.27,.50)*b*(.20+1.05*t)+vec3(.46,.34,.30)*k*(.10+1.0*t*t)*1.3)*(1.-.80*dk)*.42*uDeep;
   s+=(star(p,190.,.34,.0007,5.,px)*.75+star(p,95.,.30,.0011,61.,px)*.8)*b*(1.-.6*dk)*uDeep;}
  if(uSho.w>0.)s+=shoot(p,uSho,px)*uSt;if(uSho2.w>0.)s+=shoot(p,uSho2,px)*uSt;c+=s*low*nm;}
 if(uAur>.004){vec3 s=vec3(0.);for(int i=0;i<3;i++){float f=float(i),x=p.x+.03*sin(p.x*7.+uTime*.10+f*2.),y0=uFr.y+uFr.z*(.06+.17*f)+uFr.z*(.13*sin(x*(4.+f*1.7)+uTime*.13+f*2.2)+.07*sin(x*12.-uTime*.21+f)),y=(p.y-y0)/uFr.z,ry=.30+.90*n(vec2(x*46.+uTime*.55*(f-1.)+y*.8,f*7.+uTime*.25)),en=smoothstep(.22,.66,n(vec2(x*3.4-uTime*.045,f*5.+uTime*.03)));
   s+=mix(mix(vec3(.10,.95,.48),vec3(.08,.72,.72),smoothstep(.05,.45,y)),vec3(.52,.20,.95),smoothstep(.28,.95,y))*smoothstep(-.05,.07,y)*exp(-max(y,0.)*2.3)*ry*en*(1.-.22*f);}
  c+=s*.34*uAur*nm;}
 if(uBow.w>.004){vec2 q=p-uBow.xy;float l=length(q),W_=.020+.05*uFr.z,t=(l-uBow.z)/W_+.5,t2=(l-uBow.z*1.0-W_*2.7)/(W_*1.5)+.5;
  float a=smoothstep(0.,.22,t)*smoothstep(1.,.86,t),a2=smoothstep(0.,.35,t2)*smoothstep(1.,.65,t2)*.30,in_=smoothstep(.15,-3.,t)*step(t,.2);
  vec3 k=clamp(abs(mod(mix(4.75,-.02,clamp((t-.12)/.70,0.,1.))+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.),k2=clamp(abs(mod(mix(-.05,4.7,clamp(t2,0.,1.))+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);
  float fade=uBow.w*(.80+.20*n(p*9.));c*=mix(vec3(1.),.50+1.05*k,a*fade*.92)*mix(vec3(1.),.80+.45*k2,a2*fade);c*=1.+.10*in_*fade*(1.-uBowN);c+=k*a*fade*mix(.05,.075,uBowN);}}
`;
// in front of the moon: heaps of cloud with a flat foot, lit from the side of the sun
export const NEAR_=`if(uCum>.004){vec2 p=ps;for(int i=0;i<${NC};i++){vec4 b=uCb[i];if(b.w<.01||abs(p.x-b.x)>b.z*1.25||p.y<b.y-.02)continue;float sd=float(i)*17.3;vec2 l0=p-b.xy,q=p+(vec2(fb3(l0*17./(b.z*6.)+sd),fb3(l0*17./(b.z*6.)+sd+5.))-.5)*b.z*.34+(vec2(n(l0*85.+sd),n(l0*85.+sd+9.))-.5)*b.z*.055;
  float fd=0.;vec3 N=vec3(0.,0.,.02);for(int k=0;k<${NP};k++){vec3 u=uPf[i*${NP}+k];vec2 e=(q-b.xy-u.xy)/u.z;float d2=dot(e,e);if(d2<1.){float z=sqrt(1.-d2);fd=max(fd,1.-d2);N+=vec3(e,z)*pow(z*(1.+.05*float(k)),7.);}}
  N=normalize(N);float a=smoothstep(.02,.30,fd)*smoothstep(-.002,.012,q.y-b.y),up=clamp((q.y-b.y)/(b.z*.75),0.,1.),sh=clamp(-.12+.74*dot(N,uCl)+.62*up+(fb3(l0*60.+sd)-.5)*.42,0.,1.);
  c=mix(c,mix(mix(uDk*.92,uLit,.16),uLit*1.24+.02,sh),a*b.w*uCum*.97);}}
`;
export const uniforms=T=>({uRs:{value:new T.Matrix4()},uFr:{value:new T.Vector4(.55,.21,.15,.6)},uBow:{value:new T.Vector4()},uSho:{value:new T.Vector4()},uSho2:{value:new T.Vector4()},uCb:{value:Array.from({length:NC},()=>new T.Vector4())},uPf:{value:Array.from({length:NC*NP},()=>new T.Vector3(0,0,.01))},uCl:{value:new T.Vector3(.4,.7,.6).normalize()},uDeep:{value:0},uAur:{value:0},uVeil:{value:1},uCum:{value:0},uBowN:{value:0}});
// something that comes now and then: first after a short wait, then after longer rests
const spell=(first,len,gap)=>{let on=false,t=-1;return{get on(){return on},age:0,go(ok,dt){if(!ok){on=false;t=-1;return false}if(t<0)t=mid(...first);t-=dt;this.age+=dt;if(t<=0){on=!on;this.age=0;t=mid(...(on?len:gap))}return on}}};

export function make({THREE:T,scene,U,D,EYEY,NEAR_LAMP,state}){
  // state(): {h, sea:[4], cloud, rain, snow, fog, storm, star, lamp, side, late, want:{rain,snow,fog,cloud}, block}
  const toward=(v,g,dt,s)=>v+(g-v)*(1-Math.exp(-dt/s)),F=U.uFr.value;let W=.55,Y0=.21,H=.15;
  // ---- clouds
  const clouds=Array.from({length:NC},(_,i)=>({i,x:0,y:0,r:.1,k:0}));
  const heap=(c,x)=>{const big=c.i%2?.62:1;c.r=big*mid(.13,.17)*Math.min(1,.45+W*1.1);c.x=x;c.y=Y0+H*(c.i%2?mid(.42,.62):mid(-.02,.22));c.v=mid(.0016,.0026);
    for(let k=0;k<NP;k++){const u=k<6?(k+.5)/6*2-1+mid(-.08,.08):mid(-.52,.52),dome=Math.sqrt(Math.max(.05,1-u*u)),r=k<6?c.r*(.20+.20*dome)*mid(.85,1.15):c.r*mid(.24,.36);U.uPf.value[c.i*NP+k].set(u*c.r*.86,k<6?r*.45:c.r*dome*mid(.26,.50),r)}};
  let laid=false;const cum=spell([.5,2],[70,130],[35,80]);
  // ---- shooting stars, aurora
  let shAt=5,shot=[0,0];const S=[U.uSho.value,U.uSho2.value],aur=spell([5,12],[45,75],[50,120]);
  // ---- rainbow
  let wet=false,bow=0,bowT=0;
  // ---- airliner
  const sceneAt=(o,x,y,z)=>o.position.set(x*(D-z),EYEY+y*(D-z),z),LIT='uniform vec3 uAmb,uSun,uHz;uniform float uHa;';
  const matU={uAmb:{value:new T.Vector3()},uSun:{value:new T.Vector3()},uHz:{value:new T.Vector3()},uHa:{value:.2},uT:{value:0},uN:{value:0},uA:{value:1},uDir:{value:new T.Vector3(.3,.8,.5).normalize()}};
  const plane=(()=>{const g=new T.Group(),P=[],C=[],put=(geo,col,m)=>{const q=geo.index?geo.toNonIndexed():geo;if(m)q.applyMatrix4(m);const a=q.attributes.position.array;for(let i=0;i<a.length;i+=3){P.push(a[i],a[i+1],a[i+2]);C.push(...col)}},M=()=>new T.Matrix4();
    const white=[.93,.94,.95],mint=[.12,.42,.42],grey=[.50,.52,.55];
    const body=[[-1,.02],[-.93,.055],[-.72,.10],[-.45,.118],[.62,.118],[.82,.098],[.94,.058],[1,.01]].map(([x,r])=>new T.Vector2(r,x));put(new T.LatheGeometry(body,14),white,M().makeRotationZ(-Math.PI/2).scale(new T.Vector3(1,1,1)));
    const slab=(q,th,col)=>{const v=[];const s=new T.Shape(q.map(p=>new T.Vector2(...p)));const e=new T.ExtrudeGeometry(s,{depth:th,bevelEnabled:false});put(e,col,M().makeRotationX(Math.PI/2))};
    for(const s of[1,-1]){slab([[.20,s*.08],[-.12,s*.08],[-.40,s*.98],[-.27,s*.98]],.022,white);slab([[-.74,s*.04],[-.90,s*.04],[-1.0,s*.36],[-.90,s*.36]],.016,white);put(new T.CylinderGeometry(.052,.045,.24,10),grey,M().makeTranslation(.10,-.10,s*.34).multiply(M().makeRotationZ(-Math.PI/2)))}
    {const s=new T.Shape([[-.66,.09],[-.92,.09],[-1.04,.42],[-.92,.42]].map(p=>new T.Vector2(...p)));put(new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:false}),mint,M().makeTranslation(0,0,-.01))}
    const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('color',new T.Float32BufferAttribute(C,3));q.computeVertexNormals();
    const m=new T.Mesh(q,new T.ShaderMaterial({side:T.DoubleSide,transparent:true,uniforms:matU,vertexShader:'attribute vec3 color;varying vec3 vC,vN,vL;void main(){vC=color;vL=position;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:LIT+'uniform vec3 uDir;uniform float uN,uA;varying vec3 vC,vN,vL;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 c=vC*(uAmb*(.75+.35*N.y)+uSun*max(0.,dot(N,uDir)));if(vL.x>-.6&&vL.x<.8&&abs(vL.y-.03)<.020&&abs(vL.z)>.08)c=mix(c*.55,vec3(1.1,.85,.5),uN*step(.35,fract(vL.x*13.)));gl_FragColor=vec4(mix(c,uHz,uHa),uA);}'}));m.renderOrder=2;g.add(m);
    // lamps: red on its left wing, green on the right, white flashes; and the white trail by day
    const bulb=(x,y,z,r,col,f)=>{const u={c:{value:new T.Vector3(...col)},k:{value:0}},m=new T.Mesh(new T.PlaneGeometry(2*r,2*r),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:u,vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;vec4 q=modelViewMatrix*vec4(0.,0.,0.,1.);q.xy+=position.xy*2.05;gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec2 v;uniform vec3 c;uniform float k;void main(){float d=length(v);gl_FragColor=vec4(c*k*(smoothstep(.30,.08,d)*1.6+.5*pow(max(0.,1.-d),3.)),1.);}'}));m.position.set(x,y,z);m.renderOrder=3;g.add(m);return{u,f}};
    const L=[bulb(-.3,0,.98,.16,[.2,1,.45],()=>1.2),bulb(-.3,0,-.98,.16,[1,.15,.1],()=>1.2),bulb(-.02,-.14,0,.24,[1,.22,.16],t=>Math.max(0,1-((t*.9)%1)*7)*1.6),bulb(-1.02,.2,0,.24,[1,1,1.05],t=>{const a=(t*.8+.45)%1;return(a<.06||a>.13&&a<.19?2.6:0)}),bulb(.35,-.12,0,.20,[1,.95,.8],()=>.55)];
    const N=24,tp=[],tu=[],ti=[];for(let i=0;i<=N;i++){const u=i/N;tp.push(-1-u*15,0,0,-1-u*15,0,0);tu.push(u,-1,u,1);if(i){const b=i*2;ti.push(b-2,b-1,b,b-1,b+1,b)}}const tg=new T.BufferGeometry();tg.setAttribute('position',new T.Float32BufferAttribute(tp,3));tg.setAttribute('uv',new T.Float32BufferAttribute(tu,2));tg.setIndex(ti);
    const trail=new T.Mesh(tg,new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,uniforms:{...matU,k:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;vec3 p=position;p.y+=uv.y*(.05+.20*sqrt(uv.x));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',fragmentShader:LIT+'varying vec2 v;uniform float k;void main(){float a=(1.-v.y*v.y)*smoothstep(0.,.03,v.x)*pow(1.-v.x,1.6);gl_FragColor=vec4(uAmb*.95+uSun*.55,a*k);}'}));trail.renderOrder=1;trail.rotation.x=0;
    const all=new T.Group();g.rotation.set(-.42,.10,0,'YXZ');all.add(g,trail);all.scale.setScalar(2.05);all.visible=false;for(const o of[g,trail])o.traverse(q=>q.frustumCulled=false);scene.add(all);return{all,g,L,trail}})();
  let fly=null,flyAt=-1;
  // ---- geese: a wide V; each one beats its wings a little after the one in front
  const geese=(()=>{const V=[],A=[],I=[],n=[21,13];let b=0;const bird=(ox,oz,oy,ph,s,fl)=>{const v=(x,y,z,w)=>{V.push(x*s,y*s,z*s);A.push(ox,oy,oz,ph,w,fl)};
      v(.62,.02,0,0);v(.10,.055,0,0);v(-.42,.02,0,0);v(.05,-.075,0,0);v(.60,-.02,0,0);I.push(b,b+1,b+4,b+1,b+3,b+4,b+1,b+2,b+3);b+=5;
      for(const q of[1,-1]){v(.17,.02,q*.03,0);v(-.15,.02,q*.03,0);v(.20,.02,q*.42,q*.42);v(-.12,.02,q*.42,q*.42);v(-.08,.02,q*.98,q*.98);I.push(b,b+1,b+2,b+1,b+3,b+2,b+2,b+3,b+4);b+=5}};
    n.forEach((m,f)=>{const L_=Math.floor(m*(f?.42:.56));for(let i=0;i<m;i++){const left=i<=L_,k=left?i:i-L_;bird(-k*.98+mid(-.16,.16),(left?1:-1)*k*.86+mid(-.12,.12),mid(-.10,.10)+(left?0:.02*k),i*.55+R0(),mid(.92,1.06),f)}});
    const g=new T.BufferGeometry(),ib=new T.InterleavedBuffer(new Float32Array(A),6);g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setAttribute('o',new T.InterleavedBufferAttribute(ib,3,0));g.setAttribute('q',new T.InterleavedBufferAttribute(ib,3,3));g.setIndex(I);
    const u={...matU,uB:{value:0},t:{value:0},uO:{value:[new T.Vector3(),new T.Vector3(-14,3.2,7)]}},m=new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,transparent:true,uniforms:u,vertexShader:`attribute vec3 o,q;uniform float t;uniform vec3 uO[2];varying float w;void main(){float ph=t*7.2-q.x,z=abs(q.y),rest=smoothstep(.35,.75,sin(t*.33+q.x*.21+q.z*3.));vec3 p=position;float f=mix(sin(ph),.22,rest*.8);p.y+=z*f*.62+max(0.,z-.42)*sin(ph-.9)*.42*(1.-rest*.8);p.z*=1.-.16*abs(f)*step(.1,z);p.y-=z<.01?f*.045:0.;w=.5+.5*f;p+=o+uO[int(q.z+.5)];p.y+=sin(t*.7+o.x*.5)*.10;p.z+=sin(t*.4+o.x*.35)*.22;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader:LIT+'uniform float uB;varying float w;void main(){vec3 c=uAmb*vec3(.115,.100,.095)+uSun*vec3(.055,.045,.035)*w;gl_FragColor=vec4(mix(c,uHz,uB*.55),1.-uB*uB*uB);}'}));m.frustumCulled=false;m.renderOrder=2;m.visible=false;m.rotation.order='YXZ';scene.add(m);return{m,u}})();
  let gs=null,gsAt=-1;const guest=guests({T,scene,D,EYEY,matU});
  const it={geese:null,get santa(){return guest.santa},plane:null,bow:0,aurora:0,
   // the visible strip between the hills and the upper edge
   fit(w,H0,B,wide){W=w/2/D;Y0=wide?.200:.235;H=(B+H0-EYEY)/D-Y0;F.set(W,Y0,H,wide?.62:1.02);laid=false},
   go(t,dt){const s=state(),[sp,su,au,wi]=s.sea,q=s.want,dry=s.rain<.15&&s.snow<.15&&s.fog<.4,fair=dry&&s.cloud<.55,nightK=cl01((s.lamp-.55)*2.6),open=s.block<.05;
    U.uDeep.value=s.star*s.late;U.uCl.value.set(s.side*.62+.12,.66,.46).normalize();
    // autumn and winter: not a cloud when it is clear, and a deeper blue
    const cold=cl01(au+wi),thin=ss(.20,.45,s.cloud);U.uVeil.value=(1-cold)*(.42+.58*thin)+cold*thin;{const k=cold*(1-thin)*cl01(1-(s.lamp-.14)*3.2)*(1-s.fog)*(1-s.snow),g=U.uG.value;if(k>.01){const to=[[.022,.105,.46],[.040,.185,.64],[.095,.330,.80],[.34,.57,.88]];g.forEach((v,i)=>{for(let j=0;j<3;j++)v.setComponent(j,v.getComponent(j)+(to[i][j]-v.getComponent(j))*k*.85)})}}
    // heaps of cloud, now and then
    if(!laid&&dt>=0){laid=true;clouds.forEach((c,i)=>heap(c,-W*1.05+(i+.5)/NC*W*2.1+mid(-.05,.05)*W))}
    const on=cum.go((sp+su)>.5&&fair,dt);U.uCum.value=toward(U.uCum.value,on&&bowT<=0?1:0,dt,2.6)*(fair?1:Math.exp(-dt/.6));if(U.uCum.value<.004&&!on)laid=laid&&(sp+su)>.5;
    for(const c of clouds){c.x+=c.v*dt*(W<.35?.6:1);if(c.x-c.r*1.3>W*1.15+.12)heap(c,-W*1.15-.12-c.r*1.2);U.uCb.value[c.i].set(c.x,c.y,c.r,1)}
    // shooting stars: seldom in the evening, often late at night, now and then a second one close behind
    if(s.star>.3&&dt){shAt-=dt;if(shAt<=0){shAt=s.late>.5?mid(6,17):mid(26,50);const a=(R0()<.5?-1:1),n_=R0()<.22?2:1;for(let i=0;i<n_;i++){const g=a<0?Math.PI+mid(.26,.62):-mid(.26,.62);S[i].set(-a*W*mid(-.1,.75),Y0+H*mid(.62,1.0),g,0);shot[i]=-i*mid(.25,.8)-1e-4;shot[i]=i?shot[i]:1e-4}}}
    for(let i=0;i<2;i++){if(shot[i]!==0){shot[i]+=dt/1.05;if(shot[i]>1)shot[i]=0}S[i].w=s.star>.3?Math.max(0,shot[i]):0}
    // northern lights over Seoul: only here, on some winter nights
    const ao=aur.go(wi>.5&&s.late>.6&&s.star>.6,dt);it.aurora=U.uAur.value=toward(U.uAur.value,ao?s.star:0,dt,ao?4:3);
    // the rain stops and the sky clears: a rainbow for about a minute and a half. Not on late summer nights
    if(s.rain>.45)wet=true;const clears=q.rain<.05&&q.snow<.05&&q.fog<.3&&q.cloud<.5;if(wet&&s.rain<.4&&q.rain<.05){if(clears)bowT=95;wet=false}if(bowT>0)bowT-=dt;if(q.rain>.3)bowT=0;
    const bo=bowT>0&&clears&&!(su>.5&&(s.h>=22.5||s.h<5));bow=toward(bow,bo?Math.min(1,bowT/14):0,dt,bo?2.2:1.4);it.bow=bow;U.uBowN.value=nightK;{const top=Y0+H*(W<.35?.70:.90),w_=W*(W<.35?.74:.66),s_=Math.min(top-Y0+.015,w_*1.0),r=(w_*w_+s_*s_)/(2*s_);U.uBow.value.set(W*.10,top-r,r,bow*(1-.40*nightK)*(1-s.fog)*(1-ss(.3,.8,s.cloud)*.55))}
    // light on what flies
    const G=U.uG.value,day=1-nightK;matU.uAmb.value.copy(G[2]).multiplyScalar(.70).addScalar(.02);matU.uSun.value.set(...s.sun).multiplyScalar(.30);matU.uHz.value.copy(G[2]).lerp(G[3],.3);matU.uDir.value.copy(U.uCl.value);matU.uN.value=nightK;matU.uHa.value=.16+.10*day;
    // an airliner in summer and winter, from the left to the right
    const okP=(su>.5||wi>.5)&&fair;if(!okP){flyAt=-1;if(fly&&!fair)fly=null}else if(!fly){if(flyAt<0)flyAt=mid(7,15);flyAt-=dt;if(flyAt<=0){fly={t:0,y:mid(.52,.80),up:mid(.02,.12),v:mid(.018,.023)};flyAt=mid(70,150)}}
    plane.all.visible=!!fly&&open;if(fly){fly.t+=dt;const x=-W-.08+fly.v*fly.t;it.plane={x:x/W};if(x>W+.34){fly=null;plane.all.visible=false;it.plane=null}else{sceneAt(plane.all,x,Y0+H*(fly.y+fly.up*(x/W*.5)),-122);plane.all.rotation.z=.03;for(const l of plane.L)l.u.k.value=l.f(t)*(.10+.90*nightK);plane.trail.material.uniforms.k.value=.42*day*(1-.55*su);matU.uA.value=1}}else it.plane=null;
    // geese on autumn evenings, flying south, away over the hills
    const okG=au>.5&&fair&&s.h>16.6&&s.h<19.7;if(!okG){gsAt=-1;if(gs&&!(fair&&au>.5))gs=null}else if(!gs){if(gsAt<0)gsAt=mid(2.5,5);gsAt-=dt;if(gsAt<=0){gs={t:0,a:R0()<.5?1:-1,y:mid(.30,.48),l:mid(44,54)};gsAt=mid(30,70)}}
    geese.m.visible=!!gs&&open;it.geese=null;if(gs){gs.t+=dt;const u=gs.t/gs.l;if(u>=1){gs=null;geese.m.visible=false}else{const at=u=>{const z=-62-84*u,x=gs.a*(W+.16-(W*1.45+.10)*Math.pow(u,.80)),y=Y0+H*(gs.y+.30*u);return[x*(D-z),EYEY+y*(D-z),z]},a=at(u),b=at(Math.min(1.02,u+.02)),m=geese.m;m.position.set(...a);m.rotation.set(0,0,0);m.rotation.y=Math.atan2(-(b[2]-a[2]),b[0]-a[0]);m.rotation.x=.50*(gs.a>0?-1:1);m.scale.setScalar(.92);geese.u.t.value=t;geese.u.uB.value=ss(.35,1,u);it.geese={x:gs.a*(1.2-1.5*Math.pow(u,.8)),k:(1-u)*ss(0,.06,u)}}}
    guest.go(t,dt,s,W,Y0,H,open)},
   // for tests: show one thing now
   show(k,at){guest.show(k,at);if(k==='plane')fly={t:(W+.08-.1*W)/.02,y:.62,up:.05,v:.02};if(k==='geese')gs={t:16,a:1,y:.40,l:48};if(k==='shoot'){S[0].set(W*.3,Y0+H*.9,Math.PI+.4,0);shot[0]=.42}if(k==='bow'){bowT=60;bow=1}if(k==='aurora'){for(let i=0;i<40&&!aur.on;i++)aur.go(true,3);U.uAur.value=1}if(k==='cloud'){for(let i=0;i<40&&!cum.on;i++)cum.go(true,3);U.uCum.value=1}}};
  return it}
