// Two guests of the sky. Santa with sleigh and reindeer on late winter nights when it snows, in the place of the airliner;
// a white plastic bag that the wind carries off on a cloudy day. sky.js calls go() once a frame.
// While one of them can be seen, it tells the page once a second: event 'found' with the id 'santa' or 'bag'.
const mid=(a,b)=>a+(b-a)*Math.random(),cl01=v=>Math.max(0,Math.min(1,v)),ss=(a,b,v)=>{v=cl01((v-a)/(b-a));return v*v*(3-2*v)};
export const tell=(()=>{const at={};return(id,obj)=>{const t=performance.now();if(t-(at[id]||-9e9)<1000)return;at[id]=t;dispatchEvent(new CustomEvent('found',{detail:{id,obj}}))}})();
export function guests({T,scene,D,EYEY,matU}){
  const M=()=>new T.Matrix4(),tf=(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>M().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)),
    rgb=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]},place=(o,x,y,z)=>o.position.set(x*(D-z),EYEY+y*(D-z),z);
  // a heap of parts in one mesh. leg: hip x, hip y, phase, 1 for legs; the whole animal bobs with its phase
  const heap=()=>{const P=[],N=[],C=[],A=[],B=[];return{put(geo,col,m,leg=[0,0,0,0],bob=[-1,0]){const g=geo.index?geo.toNonIndexed():geo.clone();if(m)g.applyMatrix4(m);const p=g.attributes.position.array,n=g.attributes.normal.array,c=typeof col==='string'?rgb(col):col;for(let i=0;i<p.length;i+=3){P.push(p[i],p[i+1],p[i+2]);N.push(n[i],n[i+1],n[i+2]);C.push(...c);A.push(...leg);B.push(...bob)}},
    done(){const g=new T.BufferGeometry(),f=(k,a,n)=>g.setAttribute(k,new T.Float32BufferAttribute(a,n));f('position',P,3);f('normal',N,3);f('color',C,3);f('leg',A,4);f('bob',B,2);return g}}};
  const ball=new T.SphereGeometry(1,14,10),small=new T.SphereGeometry(1,8,6),box=new T.BoxGeometry(1,1,1),
    rod=(a,b,r0,r1=r0,n=7)=>{const A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A),l=d.length(),g=new T.CylinderGeometry(r1,r0,l,n);g.applyMatrix4(M().compose(A.addScaledVector(d,.5),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()),new T.Vector3(1,1,1)));return g};
  const santa=(()=>{const H=heap();
    const deer=(x,z,ph,red)=>{const c=red?'#8a5a36':['#7a4c2c','#6d4226','#84552f'][Math.round(ph*7)%3],d='#4b2d1a',l='#c9a57c',b=[ph,1],q=(g,col,m)=>H.put(g,col,M().makeTranslation(x,0,z).multiply(m||M()),[0,0,0,0],b);
      q(ball,c,tf(0,1.12,0,0,0,.05,.60,.27,.21));q(ball,c,tf(.40,1.16,0,0,0,.3,.27,.28,.19));q(ball,l,tf(.02,.98,0,0,0,.04,.46,.16,.15));q(rod([.50,1.20,0],[.80,1.62,0],.16,.10,9),c);q(ball,l,tf(.60,1.24,0,0,0,.9,.22,.12,.13));
      q(ball,c,tf(.90,1.70,0,0,0,-.35,.20,.125,.11));q(ball,'#a67a54',tf(1.06,1.63,0,0,0,-.35,.11,.075,.072));q(small,red?[9,.35,.18]:'#1c120c',tf(1.165,1.625,0,0,0,0,red?.062:.034));
      for(const s of[1,-1]){q(ball,c,tf(.78,1.80,s*.12,s*.7,0,.5,.045,.11,.03));q(small,'#120c08',tf(.97,1.755,s*.095,0,0,0,.022));
        const A=[[.80,1.80,s*.05],[.62,2.06,s*.20],[.66,2.36,s*.32],[.86,2.56,s*.30]];for(let i=0;i<3;i++)q(rod(A[i],A[i+1],.030-.006*i,.024-.006*i,5),'#d9c39a');q(rod(A[1],[.84,2.20,s*.22],.020,.008,5),'#d9c39a');q(rod(A[2],[.46,2.52,s*.34],.018,.008,5),'#d9c39a');q(rod(A[2],[.90,2.34,s*.36],.016,.007,5),'#d9c39a')}
      q(ball,'#efe2cf',tf(-.62,1.24,0,0,0,.7,.11,.055,.05));
      // harness with little gold bells
      const t=new T.TorusGeometry(1,.09,5,18);q(t,'#c22a20',tf(.30,1.14,0,0,Math.PI/2,0,.225,.30,.3));q(t,'#c22a20',tf(.62,1.36,0,.0,Math.PI/2,0,.145,.15,.3).multiply(tf(0,0,0,0,0,0)));for(let i=0;i<5;i++){const a=-.9+i*.45;q(small,[1.9,1.25,.35],tf(.66+.03*Math.abs(a),1.24+.03*Math.abs(a),Math.sin(a)*.15,0,0,0,.030))}
      for(const[hx,hy,p]of[[.40,1.04,0],[.40,1.04,.55],[-.40,1.08,3.3],[-.40,1.08,3.9]]){const s=p===0||p===3.3?1:-1,f=hx>0,L=[hx,hy,ph+p,f?1:2],k=(g,col,m)=>H.put(g,col,M().makeTranslation(x,0,z).multiply(m||M()),[L[0]+x,L[1],L[2],L[3]],b);
        k(rod([hx,hy+.02,s*.10],[hx,.60,s*.10],f?.085:.115,.050,7),c);k(rod([hx,.62,s*.10],[hx,.16,s*.10],.046,.032,6),d);k(rod([hx,.17,s*.10],[hx+.02,.05,s*.10],.040,.046,6),'#17100b')}};
    const rows=[[5.05,.42],[3.10,.42]];deer(7.05,0,.4,true);rows.forEach(([x,z],i)=>{deer(x,z,1.7+i*1.9);deer(x,-z,2.4+i*1.9)});
    // sleigh: a body with a curled front, gold edge, two runners
    const sh=new T.Shape();sh.moveTo(-1.25,.50);sh.quadraticCurveTo(-1.45,1.05,-1.72,1.62);sh.quadraticCurveTo(-1.30,1.66,-1.08,1.28);sh.quadraticCurveTo(-.55,.98,.10,1.00);sh.quadraticCurveTo(.62,1.02,.90,1.42);sh.quadraticCurveTo(1.12,1.62,1.34,1.44);sh.quadraticCurveTo(1.42,1.26,1.24,1.24);sh.quadraticCurveTo(1.18,.74,.82,.52);sh.closePath();
    const eg=new T.ExtrudeGeometry(sh,{depth:1.05,bevelEnabled:false,curveSegments:10});H.put(eg,'#a5161a',tf(0,0,-.525));
    const pts=sh.getPoints(10);for(const s of[1,-1])for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];if(a.distanceTo(b)>.02)H.put(rod([a.x,a.y,s*.54],[b.x,b.y,s*.54],.038,.038,5),'#e0a93a')}
    H.put(ball,'#e0a93a',tf(-.15,.76,.54,0,0,0,.26,.13,.03));H.put(ball,'#e0a93a',tf(-.15,.76,-.54,0,0,0,.26,.13,.03));
    for(const s of[.42,-.42]){const c=new T.CatmullRomCurve3([[-1.55,.20],[-.6,.12],[.6,.12],[1.35,.22],[1.78,.58],[1.66,.92],[1.46,.82]].map(([x,y])=>new T.Vector3(x,y,s)));H.put(new T.TubeGeometry(c,28,.042,6),'#d49a34');for(const x of[-.85,.05,.8])H.put(rod([x,.12,s],[x*.92,.56,s],.032,.032,5),'#d49a34')}
    // sack and parcels
    H.put(ball,'#8d6a3c',tf(-.98,1.62,0,0,0,.18,.56,.62,.50));H.put(ball,'#7d5c33',tf(-1.18,2.12,.02,0,0,.4,.20,.20,.20));
    for(const[x,y,z,s,c,r]of[[-.66,2.16,.18,.30,'#2f7a4a',.3],[-.92,2.26,-.16,.28,'#d8b23c',-.2],[-.62,2.08,-.24,.24,'#3a66b0',.5]]){H.put(box,c,tf(x,y,z,.1,r,r*.6,s));H.put(box,'#f4ecd8',tf(x,y,z,.1,r,r*.6,s*1.03,s*1.03,s*.18));H.put(box,'#f4ecd8',tf(x,y,z,.1,r,r*.6,s*.18,s*1.03,s*1.03))}
    // Santa
    H.put(ball,'#c81f1c',tf(-.12,1.42,0,0,0,-.05,.37,.44,.36));H.put(ball,'#c81f1c',tf(.16,1.14,0,0,0,0,.40,.22,.34));H.put(new T.TorusGeometry(1,.16,6,20),'#17120f',tf(-.12,1.30,0,Math.PI/2,0,0,.36,.36,.36));H.put(box,[1.7,1.15,.35],tf(.25,1.30,0,0,0,0,.05,.13,.15));H.put(rod([.20,1.10,0],[.245,1.72,0],.05,.05,6),'#f6f1e6');
    H.put(ball,'#e9b18d',tf(-.02,1.98,0,0,0,0,.20,.22,.19));H.put(ball,'#e0a07c',tf(.185,1.985,0,0,0,0,.055,.045,.045));H.put(ball,'#fbf8f0',tf(.085,1.80,0,0,0,.25,.185,.25,.20));H.put(ball,'#fbf8f0',tf(.165,1.915,0,0,0,0,.055,.045,.13));for(const s of[1,-1]){H.put(small,'#1a1210',tf(.155,2.035,s*.075,0,0,0,.022));H.put(ball,'#fbf8f0',tf(.15,2.09,s*.075,0,0,0,.03,.018,.045))}
    H.put(new T.TorusGeometry(1,.30,7,18),'#fbf8f0',tf(-.04,2.12,0,Math.PI/2,0,0,.175,.175,.20));H.put(new T.ConeGeometry(1,1,14),'#c81f1c',tf(-.11,2.32,0,0,0,.40,.185,.42,.18));H.put(rod([-.19,2.47,0],[-.42,2.36,0],.075,.03,8),'#c81f1c');H.put(ball,'#fbf8f0',tf(-.45,2.32,0,0,0,0,.075));
    for(const s of[1,-1]){H.put(rod([-.08,1.66,s*.30],[.24,1.42,s*.34],.125,.10,8),'#c81f1c');H.put(rod([.22,1.42,s*.34],[.56,1.56,s*.26],.105,.085,8),'#c81f1c');H.put(rod([.52,1.54,s*.26],[.61,1.58,s*.24],.105,.105,8),'#fbf8f0');H.put(ball,'#2a201b',tf(.67,1.60,s*.23,0,0,0,.085));
      H.put(rod([.67,1.60,s*.23],[2.75,1.30,s*.42],.016,.016,4),'#6d2a18');H.put(rod([2.7,1.16,s*.42],[5.3,1.16,s*.42],.016,.016,4),'#6d2a18');H.put(rod([5.3,1.16,s*.42],[7.3,1.14,s*.20],.016,.016,4),'#6d2a18')}
    const u={...matU,t:{value:0},k:{value:1}},m=new T.Mesh(H.done(),new T.ShaderMaterial({side:T.DoubleSide,transparent:true,uniforms:u,vertexShader:`attribute vec3 color;attribute vec4 leg;attribute vec2 bob;uniform float t;varying vec3 vC,vN,vL;
vec2 rot(vec2 p,float a){float s=sin(a),c=cos(a);return vec2(p.x*c-p.y*s,p.x*s+p.y*c);}
void main(){vec3 p=position,n=normal;vC=color;float w=t*7.4;if(leg.w>.5){float a=w+leg.z,sw=sin(a),fold=max(0.,cos(a));float th=leg.w<1.5?.35+.72*sw:-.30+.72*sw,kn=leg.w<1.5?-1.5*fold:1.25*fold;float ky=.61;if(p.y<ky+.03){p.xy=rot(p.xy-vec2(leg.x,ky),kn)+vec2(leg.x,ky);}p.xy=rot(p.xy-leg.xy,th)+leg.xy;}
 if(bob.x>=0.){p.y+=.075*sin(w+bob.x+1.2);p.xy=p.xy;}vL=p;vN=mat3(modelMatrix)*n;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader:`uniform vec3 uAmb,uHz;uniform float k;varying vec3 vC,vN,vL;void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;
 // moonlight on the snow below, and the warm lantern of the sleigh
 float sky=.5+.5*n.y,front=max(0.,n.z)*.5+.5,l=exp(-.05*dot(vL-vec3(1.6,1.6,.4),vL-vec3(1.6,1.6,.4)));vec3 c=vC*(uAmb*.9+vec3(.24,.28,.38)*sky*front+vec3(.95,.68,.38)*(.42+.9*l)*front);if(max(vC.r,vC.g)>1.2)c=vC*.55;c=mix(c,uHz,.10);gl_FragColor=vec4(c,k);}`}));
    const g=new T.Group();m.renderOrder=2;m.position.x=-2.8;g.add(m);
    // light dust that stays behind, and the red nose and the lantern
    const n=90,V=[],Q=[],I=[];for(let i=0;i<n+2;i++){const b=i*4,lamp=i>=n;for(const[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){V.push(a,c,0);Q.push(lamp?i-n:Math.pow(i/n,1.25),Math.random(),Math.random(),lamp?1:0)}for(let j=1;j<4;j++)for(let e=0;e<3;e++)Q[(b+j)*4+e]=Q[b*4+e];I.push(b,b+1,b+2,b,b+2,b+3)}
    const dg=new T.BufferGeometry();dg.setAttribute('position',new T.Float32BufferAttribute(V,3));dg.setAttribute('q',new T.Float32BufferAttribute(Q,4));dg.setIndex(I);const du={t:{value:0},k:{value:1}};
    const dust=new T.Mesh(dg,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:du,vertexShader:`attribute vec4 q;uniform float t;varying vec2 v;varying vec3 c;void main(){v=position.xy;vec3 o;float r;if(q.w>.5){bool nose=q.x<.5;o=nose?vec3(8.22-2.8,1.625+.075*sin(t*7.4+1.6),.05):vec3(1.38-2.8,1.62,.6);r=nose?.50:.85;c=nose?vec3(1.3,.14,.08):vec3(.42,.25,.09);}
 else{float u=fract(q.x+t*.055),x=-1.4-u*17.;o=vec3(x-2.8,.75+(q.y-.5)*(.35+2.4*u)-1.5*u*u+.25*sin(t*.8+q.z*20.+u*6.),(q.z-.5)*1.4);r=.06+.10*q.y;c=mix(vec3(1.5,1.02,.42),vec3(.75,.85,1.25),q.z*u)*(1.-u)*(1.-u)*smoothstep(0.,.03,u)*(.45+.55*sin(t*(3.+5.*q.y)+q.z*40.));c=max(c,0.);}
 vec4 e=modelViewMatrix*vec4(o,1.);float s=length(modelMatrix[0].xyz);e.xy+=position.xy*r*s;gl_Position=projectionMatrix*e;}`,fragmentShader:'varying vec2 v;varying vec3 c;uniform float k;void main(){float d=dot(v,v);if(d>1.)discard;gl_FragColor=vec4(c*k*(exp(-d*6.)-.0025),1.);}'}));dust.renderOrder=3;
    const all=new T.Group();g.rotation.set(.20,.26,0,'YXZ');dust.rotation.copy(g.rotation);all.add(g,dust);all.visible=false;g.traverse(o=>o.frustumCulled=false);dust.frustumCulled=false;scene.add(all);return{all,g,u,du}})();
  // ---- the bag: a thin skin with two handles, blown up, folded and let go again by the wind
  const bag=(()=>{const P=[],Q=[],I=[],nu=36,nv=18;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const a=i/nu*6.28318,v=j/nv,w=.36+.04*v,d=.21*Math.pow(Math.sin(Math.min(1,v*1.15+.06)*1.5708),.8)*(1-.35*v);P.push(Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),.72)*w,v*.86-.5,Math.sin(a)*d);Q.push(v,0);if(i&&j){const b=j*(nu+1)+i;I.push(b-nu-2,b-nu-1,b,b-nu-2,b,b-1)}}
    // handles: a band that runs up and back on either side
    for(const s of[1,-1]){const b0=P.length/3,n=14;for(let i=0;i<=n;i++){const a=i/n*Math.PI,x=s*(.27-.02*Math.sin(a)),z=Math.cos(a)*.13,y=.34+.36*Math.pow(Math.sin(a),.8);for(const e of[-1,1]){P.push(x+e*.075*(1-.30*Math.sin(a)),y,z);Q.push(1+.5*Math.sin(a),1)}if(i){const b=b0+i*2;I.push(b-2,b-1,b,b-1,b+1,b)}}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('q',new T.Float32BufferAttribute(Q,2));g.setIndex(I);
    const u={...matU,t:{value:0},k:{value:1}},m=new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,uniforms:u,vertexShader:`attribute vec2 q;uniform float t;varying vec3 vW;varying float vV;void main(){vec3 p=position;float v=q.x,puff=.82+.30*sin(t*1.7)+.14*sin(t*3.9+1.);p.z*=puff;p.x*=1.06-.13*puff;
 float f=.25+v*.9;p.z+=f*(.050*sin(p.x*9.+t*6.1)+.035*sin(p.y*13.-t*8.3+p.x*4.));p.x+=f*(.040*sin(p.y*7.+t*5.3)+.022*sin(p.y*17.+p.z*9.+t*9.7));p.y+=.030*sin(p.x*11.+t*4.7)*(1.-v*.4);
 // it bends as a whole with the gusts
 float b=.55*sin(t*1.15)+.2*sin(t*2.9);p.x+=b*p.y*p.y*.9;if(q.y>.5){p.x+=.09*sin(t*7.+p.z*12.)*(v-1.)*2.;p.z+=.10*sin(t*5.6+position.x*9.)*(v-1.)*2.;}
 vV=v;vW=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader:`uniform vec3 uAmb,uSun,uHz;uniform float k;varying vec3 vW;varying float vV;void main(){vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));float up=n.y,side=abs(n.x),face=abs(n.z);float l=.54+.42*up+.36*n.x;l=mix(l,l*.80,smoothstep(.10,.0,abs(fract(vV*3.1)-.5)*.0+1.-face)*.6);
 vec3 c=(uAmb*1.5+uSun*.4+vec3(.22))*(.34+l*1.05);float a=mix(.98,.80,face*face);gl_FragColor=vec4(c,a*k);}`}));
    m.frustumCulled=false;m.renderOrder=2;m.visible=false;scene.add(m);return{m,u}})();
  let sa=null,saAt=-1,flights=0,bg=null,bgAt=-1;
  return{get santa(){return sa&&sa.n?sa:null},get bag(){return!!bg},
   go(t,dt,s,W,Y0,H,open){
    // Santa: winter, late at night, while it snows
    const okS=s.sea[3]>.5&&s.late>.5&&s.snow>.5&&s.rain<.3;if(!okS){saAt=-1;if(sa&&(s.sea[3]<.5||s.snow<.12||s.late<.2))sa=null}else if(!sa){if(saAt<0)saAt=mid(5,10);saAt-=dt;if(saAt<=0){sa={t:0,l:mid(32,38),y:mid(.46,.56),w:mid(.04,.07)};saAt=mid(50,100)}}
    const A=santa.all;A.visible=!!sa&&open;if(sa){sa.t+=dt;const size=Math.min(.065,W*.1925),k=size*132/11.3,u=sa.t/sa.l,f=u=>[-W-size*.62+(2*W+size*2.6)*u,Y0+H*(sa.y+sa.w*Math.sin(u*5.4-.6)+.06*u)];if(u>1){sa=null;A.visible=false}else{const[x,y]=f(u);sa.x=x/W;sa.n=open?sa.n||++flights:0;const [x2,y2]=f(u+.01);place(A,x,y,-112);A.rotation.z=Math.atan2(y2-y,x2-x)*.9;A.scale.setScalar(k);santa.u.t.value=santa.du.t.value=t%1000;if(A.visible&&dt&&Math.abs(x)<W*.92)tell('santa',santa.g)}}
    // the bag: by day, under a grey sky, in every season
    const dry=s.rain<.15&&s.snow<.15&&s.fog<.4,okB=dry&&s.cloud>.7&&(s.storm||0)<.2&&s.h>8.8&&s.h<17.2&&s.lamp<.3;if(!okB){bgAt=-1;if(bg&&!dry)bg=null}else if(!bg){if(bgAt<0)bgAt=mid(4,7);bgAt-=dt;if(bgAt<=0){bg={t:0,l:mid(24,30),p:mid(0,6),y:mid(.10,.22),r:mid(.85,1.15),o:mid(.30,.42)};bgAt=mid(30,70)}}
    const m=bag.m;m.visible=!!bg&&open;if(bg){bg.t+=dt;const u=bg.t/bg.l;if(u>=1){bg=null;m.visible=false}else{
      // gusts push it on and let it hang; once it goes round in a loop
      const e=u+.022*Math.sin(u*23+bg.p),q=ss(bg.o,bg.o+.20,u),R=Math.min(.040,W*.16),z=-34-78*Math.pow(u,1.7),x=-W-.05+(W*1.72)*e+R*Math.sin(q*6.2832),y=Y0+H*(bg.y+.78*Math.pow(e,1.35))+.016*Math.sin(u*31+bg.p)*(1-u)+R*(1-Math.cos(q*6.2832)),s_=Math.min(.056,W*.20)*bg.r*(1-.80*Math.pow(u,1.25));
      place(m,x,y,z);m.scale.setScalar(s_*(D-z));m.rotation.set(.5*Math.sin(t*.9+bg.p),bg.p+t*.75,.55*Math.sin(t*1.3+bg.p)-q*6.2832+.35);bag.u.t.value=t%1000;bag.u.k.value=ss(0,.02,u)*(1-ss(.80,1,u));if(m.visible&&dt&&u<.8&&u>.05)tell('bag',m)}}},
   show(k,at){if(k==='santa')sa={t:at??17,l:35,y:.51,w:.055};if(k==='bag')bg={t:7,l:27,p:1,y:.16,r:1,o:.35}}}}
