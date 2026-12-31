// Platform scene: reads station.gz, draws it with baked light. Own group, no other light sources needed.
export async function station(THREE,file,tex,{lights=['light'],V='1'}={}){
const V3=THREE.Vector3;
const buf=await new Response((await fetch(file+'?v='+V)).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
const hl=new DataView(buf).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl))),B0=4+hl,TY={i2:Int16Array,i1:Int8Array,u1:Uint8Array,u2:Uint16Array,i4:Int32Array};
const arr=([o,n,t])=>new TY[t](buf,B0+o,n),mix3=(A,T,w=A.length,sc)=>{const n=arr(A[0]).length,r=new T(n*w);A.forEach((a,i)=>{const s=arr(a);for(let j=0;j<n;j++)r[j*w+i]=s[j]});return r};
const load=async(f,grey)=>{const b=await createImageBitmap(await(await fetch(`${tex}/${f}.webp?v=${V}`)).blob(),{premultiplyAlpha:'none',colorSpaceConversion:'none'}),t=new THREE.Texture(b);t.flipY=false;t.colorSpace=THREE.NoColorSpace;if(grey){t.format=THREE.RedFormat;t.wrapS=t.wrapT=THREE.RepeatWrapping}t.anisotropy=8;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.needsUpdate=true;t.onUpdate=()=>{b.close();t.onUpdate=null};return t};
const[gr,sl,co,me,sg,...lm]=await Promise.all([load('granite',1),load('slab',1),load('concrete',1),load('metal',1),load('signs'),...lights.map(l=>load(l))]);
for(const l of lm){l.generateMipmaps=false;l.minFilter=THREE.LinearFilter}
const U={tG:{value:gr},tS:{value:sl},tC:{value:co},tM:{value:me},tL:{value:lm[0]},tL2:{value:lm[1]||lm[0]},uShut:{value:0},uEye:{value:new V3},uTr:{value:new THREE.Vector2(99,99)},uDoor:{value:0},uClip:{value:new THREE.Vector2(-12.5,12.5)},uInv:{value:new THREE.Matrix4}};
const HEAD=`precision highp float;
uniform sampler2D tG,tS,tC,tM,tL,tL2;uniform float uShut,uDoor;uniform vec3 uEye;uniform vec2 uTr,uClip;varying vec3 vP,vN,vC,vL,vQ;varying vec2 vU;varying float vM;
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 a=i.xy+i.z*vec2(37.,17.),b=a+vec2(37.,17.);return mix(mix(mix(h1(a),h1(a+vec2(1,0)),f.x),mix(h1(a+vec2(0,1)),h1(a+vec2(1,1)),f.x),f.y),mix(mix(h1(b),h1(b+vec2(1,0)),f.x),mix(h1(b+vec2(0,1)),h1(b+vec2(1,1)),f.x),f.y),f.z);}
float bar(float x,float a,float b,float w){return smoothstep(a-w,a+w,x)*smoothstep(b+w,b-w,x);}
// what a shiny surface sees: lamp strip, vault light, screen doors with orange line, train windows, dark hall
vec3 env(vec3 p,vec3 r,float ro){
 vec3 c=mix(vec3(.10,.098,.095),vec3(.30,.29,.28),smoothstep(-.3,.9,r.y));float on=1.-.7*uShut;
 if(r.y>.01){float t=(3.36-p.y)/r.y;if(t>0.){vec3 h=p+r*t;float w=.02+ro*t*.55;c+=vec3(1.,.95,.86)*3.2*on*bar(h.z,-3.08,-2.92,w)*bar(h.x,-12.5,2.5,w)*(.16/(.16+w));}
  t=(7.5-p.y)/r.y;vec3 h=p+r*t;float w=.5+ro*t*.5;c+=vec3(1.,.96,.9)*.55*on*bar(h.z,-.6,3.6,w)*bar(h.x,-11.,11.,w);}
 if(r.z<-.01&&p.z>-3.4){float t=(-3.35-p.z)/r.z;vec3 h=p+r*t;float w=.012+ro*t*.35;vec3 q=vec3(.05,.055,.065);
  q=mix(q,vec3(.62,.60,.56),smoothstep(uTr.x-.2-w*5.,uTr.x+.2+w*5.,h.x)*step(h.x,uTr.y)*smoothstep(-.1,.2,h.y));q=mix(q,vec3(.78,.76,.72),smoothstep(2.25-w,2.25+w,h.y));q=mix(q,vec3(.86,.17,.012),bar(h.y,2.31,2.41,w)*(.09/(.09+w*.4)));
  c=mix(c,q*on,smoothstep(3.06+w,3.0-w,h.y)*smoothstep(-.05-w,w,h.y));}
 return c;}
`;
const VS=`uniform mat4 uInv;attribute vec3 col,lit;attribute float w;attribute vec2 luv;
#ifdef INST
attribute vec3 off,il;
#endif
#ifdef L2
attribute vec3 lit2;varying vec3 vL2;
#endif
varying vec3 vP,vN,vC,vL,vQ;varying vec2 vU;varying float vM;
void main(){vec3 p=position;vQ=p;mat4 m=uInv*modelMatrix;vec4 q=m*vec4(p,1.);
#ifdef INST
q.xyz+=off;
#endif
vP=q.xyz;vN=mat3(m)*normal;vC=col*col;vL=lit;
#ifdef INST
vL*=il;
#endif
vU=luv;vM=w;
#ifdef L2
vL2=lit2;
#endif
gl_Position=projectionMatrix*viewMatrix*inverse(uInv)*q;}`;
const FS=HEAD+`
#ifdef L2
varying vec3 vL2;
#endif
void main(){
#ifdef CLIP
if(vP.x<uClip.x||vP.x>uClip.y)discard;
#endif
#ifdef INST
if(vP.x<2.40||vP.x>10.60)discard;
#endif
vec3 N=normalize(vN),V=normalize(uEye-vP);if(!gl_FrontFacing)N=-N;float id=mod(vM+.5,32.);id=floor(id);bool ch=vM>31.5;vec3 c=vC;
vec3 e;if(ch)e=mix(texture2D(tL,vU).rgb,texture2D(tL2,vU).rgb,uShut);else{
#ifdef L2
e=mix(vL,vL2,uShut);
#else
e=vL*mix(1.,.6,uShut);
#endif
}
vec3 E=e*e*4.;
#ifdef TRAIN
E*=mix(1.,.62,smoothstep(1.8,3.2,vP.x)*smoothstep(1.6,2.4,vQ.y)*step(0.,vN.y+.6));
#endif
vec3 A=abs(N);vec2 t=A.y>.6?vQ.xz:A.x>A.z?vQ.zy:vQ.xy;float h=0.,bp=0.,ro=.5,F0=.04,met=0.,px=length(fwidth(vP)),big=ns(vP*1.3)*.6+ns(vP*3.7)*.4;vec3 add=vec3(0.);
if(id<.5){h=texture2D(tC,t*.5).r-.5;c*=1.+h*.5;ro=.45;}
else if(id<1.5){h=texture2D(tG,t*1.7+floor(vP.y*2.36)*.37).r-.5;c*=1.+h*1.5;c*=.86+.28*big;bp=.004;ro=.5;}
else if(id<2.5){h=texture2D(tS,t/2.4).r-.5;c*=1.+h*1.5;c*=.90+.2*big;ro=.05+.08*big;F0=.13;}
else if(id<3.5){h=texture2D(tC,t*.4).r-.5;float g=texture2D(tG,t*.8).r-.5;c*=1.+h*1.1+g*.35;c*=.78+.44*big;bp=.006;ro=.8;}
else if(id<4.5){h=texture2D(tM,t.yx*1.5).r-.5;c*=1.+h*.35;met=.62;ro=.22;}
else if(id<5.5){ro=.4;}
else if(id<6.5){gl_FragColor=vec4(vec3(1.,.93,.82)*mix(4.2,1.3,uShut),1.);return;}
else if(id>11.5&&id<12.5){gl_FragColor=vec4(vec3(1.,.70,.36)*2.6,1.);return;}
else if(id>12.5){vec2 q=fract(t/vec2(.20,.10)),j=min(q,1.-q)*vec2(.20,.10);float f=smoothstep(.02,.005,px),l=smoothstep(.0015,.0035,min(j.x,j.y));c*=mix(1.,.62+.38*l,f)*(.94+.10*h1(floor(t/vec2(.20,.10))));ro=.10;}
else if(id<7.5){vec2 q=fract(vP.xz/.3),d=fract(q*6.)-.5;float f=smoothstep(.02,.006,px),k=smoothstep(.34,.22,length(d));c*=mix(1.,.80+.32*k,f);N=normalize(N+vec3(d.x,0.,d.y)*f*1.6*k*smoothstep(.08,.3,length(d)));c*=1.-.45*smoothstep(.025,.008,min(min(q.x,1.-q.x),min(q.y,1.-q.y)))*smoothstep(.03,.008,px);c*=.82+.3*big;ro=.5;}
else if(id<8.5){c*=.92+.16*ns(vQ*90.);ro=1.;F0=.02;}
else if(id<9.5){h=texture2D(tS,t/1.2).r-.5;c*=1.+h*1.2;c*=.86+.26*big;ro=.35;}
else if(id<10.5){ro=.10;c*=.97+.06*big;}
else{h=texture2D(tM,t*.9).r-.5;c*=1.+h*1.6;ro=.3;}
if(bp>0.){vec3 dx=dFdx(vP),dy=dFdy(vP);float hx=dFdx(h),hy=dFdy(h);vec3 r1=cross(dy,N),r2=cross(N,dx);float dt=dot(dx,r1);N=normalize(abs(dt)*N-bp*sign(dt)*(hx*r1+hy*r2));E*=1.+.5*dot(N-normalize(vN),vec3(-.2,.8,.5));}
float nv=max(dot(N,V),.06),lu=dot(E,vec3(.3,.6,.1));E*=mix(.74,1.08,smoothstep(.05,.75,lu));vec3 R=reflect(-V,N);
vec3 F=mix(vec3(F0),c,met);F+=(max(vec3(1.-ro),F)-F)*pow(1.-nv,5.);
vec3 o=c*E*(1.-met*.75)+env(vP,R,ro)*F*clamp(lu*1.6,.05,1.);
gl_FragColor=vec4(o+add,1.);}`;
const GF=HEAD+`varying vec2 vG;void main(){
#ifdef CLIP
if(vP.x<uClip.x||vP.x>uClip.y)discard;
#endif
vec3 N=normalize(vN),V=normalize(uEye-vP);if(dot(N,V)<0.)N=-N;float f=.045+.95*pow(1.-max(dot(N,V),0.),5.);vec3 r=env(vP+N*.02,reflect(-V,N),.05);float d=ns(vec3(vG*vec2(9.,5.),1.))*.012;float a=clamp(f*1.3+TINT,0.,1.);gl_FragColor=vec4((r*f*1.3+vec3(.62,.70,.72)*(.012+d)+GT*TINT)/max(a,.001)*1.,a);}`;
const GV=`uniform mat4 uInv;attribute vec2 g;varying vec3 vP,vN,vC,vL,vQ;varying vec2 vU,vG;varying float vM;void main(){mat4 m=uInv*modelMatrix;vG=g;vec4 q=m*vec4(position,1.);vP=q.xyz;vN=mat3(m)*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const SV=`uniform mat4 uInv;attribute vec3 suv;varying vec3 vS,vP,vN,vC,vL,vQ;varying vec2 vU;varying float vM;void main(){mat4 m=uInv*modelMatrix;vec4 q=m*vec4(position,1.);vS=suv;vP=q.xyz;vN=mat3(m)*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const SF=HEAD+`varying vec3 vS;uniform sampler2D tX;void main(){
#ifdef CLIP
if(vP.x<uClip.x||vP.x>uClip.y)discard;
#endif
vec3 c=texture2D(tX,vS.xy).rgb;c=pow(c,vec3(2.2));vec3 N=normalize(vN),V=normalize(uEye-vP);float f=.04+.5*pow(1.-max(dot(N,V),0.),5.);gl_FragColor=vec4(c*(.62*(1.-.68*uShut)+vS.z*1.5*(1.-.6*uShut))+env(vP,reflect(-V,N),.12)*f*.6,1.);}`;
U.tX={value:sg};
const mats={},mat=(def,o={})=>mats[def]??=new THREE.ShaderMaterial({uniforms:U,vertexShader:def+VS,fragmentShader:def+FS,...o});
const D=s=>s.split(' ').filter(Boolean).map(x=>'#define '+x+'\n').join('');
function geom(n){const e=H[n],g=new THREE.BufferGeometry(),A=(k,a,w,nm=false)=>g.setAttribute(k,new THREE.BufferAttribute(a,w,nm));
 const p=mix3(e.p,Float32Array);for(let i=0;i<p.length;i++)p[i]=p[i]/e.k+e.c[i%3];A('position',p,3);A('normal',mix3(e.n,Int8Array,4),4,true);
 A('col',mix3(e.col,Uint8Array,4),4,true);A('lit',mix3(e.l,Uint8Array,4),4,true);if(e.l2)A('lit2',mix3(e.l2,Uint8Array,4),4,true);A('w',arr(e.w).slice(),1);if(e.uv)A('luv',mix3(e.uv,Uint16Array),2,true);
 const d=arr(e.t),t=e.nv>65535?new Uint32Array(d.length):new Uint16Array(d.length);let s=0;for(let i=0;i<d.length;i++)t[i]=s+=d[i];g.setIndex(new THREE.BufferAttribute(t,1));return g}
const quads=(L,f)=>{const p=[],n=[],x=[],ix=[];let k=0;for(const q of L)k=f(q,p,n,x,ix,k);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setIndex(ix);return[g,x]};
const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=v=>{const l=Math.hypot(...v);return v.map(q=>q/l)};
function glass(L,train){const[g,x]=quads(L,([o,a,b],p,n,x,ix,k)=>{const N=nrm(cr(a,b));for(const[u,v]of[[0,0],[1,0],[1,1],[0,1]]){for(let i=0;i<3;i++)p.push(o[i]+u*a[i]+v*b[i]);n.push(...N);x.push(u*Math.hypot(...a),v*Math.hypot(...b))}ix.push(k,k+1,k+2,k,k+2,k+3);return k+4});g.setAttribute('g',new THREE.Float32BufferAttribute(x,2));
 const key='glass'+!!train,m=mats[key]??=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:THREE.DoubleSide,vertexShader:GV,fragmentShader:(train?'#define CLIP\n#define TINT .16\n#define GT vec3(.03,.035,.04)\n':'#define TINT .05\n#define GT vec3(.05,.06,.065)\n')+GF});const o=new THREE.Mesh(g,m);o.renderOrder=train?1:2;return o}
function signs(L,train){const[g,x]=quads(L,([nm,o,a,b,e,bend],p,n,x,ix,k)=>{const r=H.place[nm],m=bend?14:1;
 for(let i=0;i<=m;i++)for(const v of[0,1]){const u=i/m;if(bend){const an=(u-.5)*2*a[1]+(bend===2?a[2]:0);p.push(o[0]+Math.sin(an)*a[0],o[1]+v*b[1],o[2]+Math.cos(an)*a[0]);n.push(Math.sin(an),0,Math.cos(an))}else{for(let j=0;j<3;j++)p.push(o[j]+u*a[j]+v*b[j]);n.push(...nrm(cr(a,b)))}x.push(r[0]+.0008+u*(r[2]-.0016),r[1]+.0016+(1-v)*(r[3]-.0032),e)}
 for(let i=0;i<m;i++){const q=k+i*2;ix.push(q,q+2,q+3,q,q+3,q+1)}return k+2*m+2});g.setAttribute('suv',new THREE.Float32BufferAttribute(x,3));const key='sign'+!!train,m=mats[key]??=new THREE.ShaderMaterial({uniforms:U,side:THREE.DoubleSide,vertexShader:SV,fragmentShader:(train?'#define CLIP\n':'')+SF});return new THREE.Mesh(g,m)}
const mesh=(n,def)=>new THREE.Mesh(geom(n),mat(D(def)));
return{H,U,mesh,geom,mat,D,glass,signs,THREE,dispose(){for(const k in mats)mats[k].dispose();[gr,sl,co,me,sg,...lm].forEach(t=>t.dispose())}}}
// everything in place; setTime(t in 0..60): train and doors, setShut(0..1): closing time
export function assemble(S){const{THREE,H,U}=S,J=H.J,g=new THREE.Group,V=J.train,D=J.psd;
g.add(S.mesh('static','LM L2'),S.glass(H.glass.static),S.signs(H.signs.static));
// train
const tr=new THREE.Group,cg=S.geom('cab'),mg=S.geom('mid'),m=S.mat(S.D('TRAIN CLIP')),dl=S.geom('dleaf'),dm=S.mat(S.D('CLIP')),dgl=S.glass(H.glass.dleaf,1).geometry,W=V.width/2;let gc=S.glass(H.glass.cab,1),gm=S.glass(H.glass.mid,1),sc=S.signs(H.signs.cab,1);const total=2*V.cabCar+(V.cars-2)*V.midCar,doors=[];
for(let i=0;i<V.cars;i++){const cab=!i||i===V.cars-1,c=new THREE.Group,at=!i?0:V.cabCar+(i-1)*V.midCar;c.add(new THREE.Mesh(cab?cg:mg,m));const q=new THREE.Mesh((cab?gc:gm).geometry,gc.material);q.renderOrder=1;c.add(q);if(cab)c.add(new THREE.Mesh(sc.geometry,sc.material));if(i&&cab){c.rotation.y=Math.PI;c.position.x=total}else c.position.x=at;c.userData.span=[at,at+(cab?V.cabCar:V.midCar)];tr.add(c);
 const off=!i?D.doorX[0]-V.noseStopX:2.5;if(i<V.cars-1)for(let k=0;k<4;k++)for(const s of[-1,1]){const d=new THREE.Group,a=new THREE.Mesh(dl,dm),b=new THREE.Mesh(dgl,gc.material);b.renderOrder=1;d.add(a,b);d.position.set(at+off+5*k,0,W-.05);d.userData={x:at+off+5*k+s*V.doorWidth/4,s};tr.add(d);doors.push(d)}}
tr.position.z=J.track.centreZ;g.add(tr);
// cut faces where the block ends the train
const sh=new THREE.Shape();[[-1.5,-.8],[1.5,-.8],[1.55,-.1],[1.55,2.15],[1.45,2.4],[1.1,2.5],[.5,2.58],[-.5,2.58],[-1.1,2.5],[-1.45,2.4],[-1.55,2.15],[-1.55,-.1]].forEach((p,i)=>sh[i?'lineTo':'moveTo'](...p));
const cap=[-1,1].map(s=>{const c=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.ShaderMaterial({side:THREE.DoubleSide,vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;void main(){float e=max(abs(v.x)-1.44,max(v.y-2.36-.12*(1.-abs(v.x)/1.5),-.1-v.y));gl_FragColor=vec4(mix(vec3(.022,.021,.026),vec3(.30,.29,.27),smoothstep(-.012,.012,e)*step(-.25,v.y)),1.);}'}));c.rotation.y=Math.PI/2;c.position.set(s*12.497,0,J.track.centreZ);g.add(c);return c});
// screen door leaves
const lg=S.geom('leaf'),lm=S.mat(''),lgl=S.glass(H.glass.leaf),leaves=[];for(const x of D.doorX)for(const s of[-1,1]){const d=new THREE.Group,b=new THREE.Mesh(lgl.geometry,lgl.material);b.renderOrder=2;d.add(new THREE.Mesh(lg,lm),b);d.position.z=D.z-.02;d.userData={x:x+s*.5,s};g.add(d);leaves.push(d)}
// moving steps: one more than fits, so that they slide out from under the comb plate and in again at the other end
const E=J.escalator,Q=H.steps,st=E.stepPitchX,b0=Q.x0-st,b=S.geom('step'),n=Q.n+2,ig=new THREE.InstancedBufferGeometry;ig.index=b.index;for(const k in b.attributes)ig.setAttribute(k,b.attributes[k]);const off=new THREE.InstancedBufferAttribute(new Float32Array(n*6),3),il=new THREE.InstancedBufferAttribute(new Float32Array(n*6),3);ig.setAttribute('off',off);ig.setAttribute('il',il);ig.instanceCount=2*n;const sm=new THREE.Mesh(ig,S.mat(S.D('INST')));sm.frustumCulled=false;g.add(sm);
const T3=Math.tan(Math.PI/6),k_=.24,f=t=>.5*(t+Math.sqrt(t*t+k_*k_)),yOf=x=>(f(x-E.startX)-f(x-E.endX))*T3,V_=E.speed*Math.cos(Math.PI/6),phase=(l,t)=>((l?1:-1)*t*V_%st+st)%st;
// light of the lane l at the place x, between two baked steps
const lit=(l,x,c,u)=>{const q=Math.min(Q.n-2.001,Math.max(1,(x-Q.x0-.2)/st)),i=Math.floor(q),w=q-i,at=L=>L[l*Q.n+i][c]*(1-w)+L[l*Q.n+i+1][c]*w,A=at(Q.light[0]);return Math.sqrt(Math.max(.002,A+(at(Q.light[1])-A)*u))};
function steps(t){const u=U.uShut.value;for(let l=0;l<2;l++){const ph=phase(l,t);for(let i=0;i<n;i++){const j=l*n+i,x=b0+i*st+ph;off.setXYZ(j,x,yOf(x)+.008,l?E.laneUpZ:E.laneDownZ);il.setXYZ(j,lit(l,x,0,u),lit(l,x,1,u),lit(l,x,2,u))}}off.needsUpdate=il.needsUpdate=true}
// the middle of the step nearest to x in the lane l
const stepAt=(l,t,x)=>{const q=b0+phase(l,t);return q+Math.round((x-q)/st)*st};
const ease=u=>{u=Math.min(1,Math.max(0,u));return u*u*(3-2*u)};
const nose=t=>{const X=12.5,d=X-V.noseStopX,ts=5,sp=ts+V.v0/V.decel;if(t<ts)return X+V.v0*(ts-t);if(t<sp){const q=t-ts;return Math.max(V.noseStopX,X-(V.v0*q-V.decel*q*q/2)*(d/(V.v0*V.v0/2/V.decel)))}return t<27.2?V.noseStopX:V.noseStopX-V.accel*(t-27.2)**2/2};
// x: nose of the train, so and to: screen doors and train doors open 0..1, run: time of the escalators
function place(x,so,to,run){tr.position.x=x;tr.visible=x<12.5&&x+total>-12.5;U.uTr.value.set(x+.4,x+total);for(const c of tr.children)if(c.userData.span)c.visible=x+c.userData.span[0]<12.5&&x+c.userData.span[1]>-12.5;
 for(const d of doors){d.position.x=d.userData.x+d.userData.s*to*V.doorLeafTravel;d.visible=Math.abs(x+d.position.x)<13}for(const d of leaves)d.position.x=d.userData.x+d.userData.s*so*D.leafTravel;cap[0].visible=x<-12.5&&x+total>-12.5;cap[1].visible=x<12.5&&x+total>12.5;steps(run)}
const setTime=(t,run=t)=>place(nose(t),ease((t-12.6)/1.2)-ease((t-25)/1.2),ease((t-12.8)/1.2)-ease((t-24.8)/1.2),run);
setTime(4);return{group:g,setTime,place,nose,ease,yOf,stepAt,total,speed:V_,setShut(v){U.uShut.value=v},train:tr}}
// the same finishing as the street page: tone curve, soft glow, slight dark edge, grain
export function finish(THREE,R,main){const F={type:THREE.HalfFloatType,depthBuffer:false},own=!main;main??=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4});const a=new THREE.WebGLRenderTarget(4,4,F),b=new THREE.WebGLRenderTarget(4,4,F),u={tC:{value:null},tB:{value:null},d:{value:new THREE.Vector2}},qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),qs=new THREE.Scene();qs.add(q);q.frustumCulled=false;
const P=f=>new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D tC,tB;uniform vec2 d;'+f}),
br=P('void main(){vec3 c=vec3(0.);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)c+=min(texture2D(tC,v+vec2(i,j)*d).rgb,vec3(9.));c/=9.;gl_FragColor=vec4(c*smoothstep(.9,2.6,max(c.r,max(c.g,c.b))),1.);}'),
ga=P('void main(){vec3 c=vec3(0.);float w=0.;for(int i=-7;i<8;i++){float k=exp(-float(i*i)/20.);c+=texture2D(tB,v+d*float(i)).rgb*k;w+=k;}gl_FragColor=vec4(c/w,1.);}'),
ou=P(`vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}vec3 tone(vec3 x){x*=1.18;float m=max(x.r,max(x.g,x.b))+1e-4;vec3 q=mix(aces(x),x/m*aces(vec3(m)).r,.42);return mix(vec3(dot(q,vec3(.3,.59,.11))),q,.93);}
void main(){vec3 c=texture2D(tC,v).rgb+texture2D(tB,v).rgb*.35;c=pow(tone(c),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.28);vec2 q=v-.5;c*=1.-dot(q,q)*.42;c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)*.022;gl_FragColor=vec4(c,1.);}`);
const run=(m,t)=>{q.material=m;R.setRenderTarget(t);R.render(qs,qc)};
return{main,dispose(){a.dispose();b.dispose();q.geometry.dispose();if(own)main.dispose();for(const m of[br,ga,ou])m.dispose()},size(w,h){if(own)main.setSize(w,h);a.setSize(w>>2,h>>2);b.setSize(w>>2,h>>2)},draw(scene,cam){R.setRenderTarget(main);R.render(scene,cam);const w=main.width,h=main.height;u.tC.value=main.texture;u.d.value.set(1.3/w,1.3/h);run(br,a);for(let i=0;i<2;i++){u.tB.value=a.texture;u.d.value.set((4+i*4)/w,0);run(ga,b);u.tB.value=b.texture;u.d.value.set(0,(4+i*4)/h);run(ga,a)}u.tB.value=a.texture;run(ou,null)}}}
