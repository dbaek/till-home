// The platform of 경복궁역 under the street: down and up the escalators, the train, the sounds, the people waiting. See station/README.md.
// The street stands still meanwhile: draw() in index.html hands every picture to STN.frame().
export default function(K){const{THREE,STN,SG}=K,V='3',HP=Math.PI/2,Sn=Math.sin,Cs=Math.cos,LEN=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mid=(a,b)=>a+(b-a)*Math.random(),near=(a,b)=>{let d=(b-a)%6.28318;if(d>Math.PI)d-=6.28318;if(d<-Math.PI)d+=6.28318;return d};
  K.en?.({'말 탄 석상':'Stone rider','감상하기':'Take a look','말타기':'Ride the horse','내 캐릭터가 있으면 직접 해 볼 수 있습니다':'With your own character you can do this yourself','열차 타기':'Take the train','나가기':'Go up','바로 거리로':'To the street','다음 열차를 탑니다':'Taking the next train','승강장을 여는 중':'Opening the platform','승강장을 열지 못했습니다. 거리로 돌아갑니다.':'The platform could not be opened. Back to the street.','열차에서 내린 다음 나갑니다':'Will go up after getting off','경복궁역 승강장':'Gyeongbokgung platform','소리를 켜면 안내 방송이 들립니다':'Turn the sound on to hear the announcements','경복궁역에서 다시 내립니다':'Getting off again at Gyeongbokgung'});
  const T=s=>K.kr(s);
  // ---------- files: asked for as soon as the walker sets off for the stairs ----------
  let lib=null,data=null;const preload=()=>{lib??=import('../station/station.js?v='+V).catch(e=>{lib=null;throw e});data??=lib.then(m=>m.station(THREE,'station/station.gz','station',{lights:['light'],V})).catch(e=>{data=null;throw e});data.catch(()=>{});return data};
  // ---------- sounds: Daniel's four recordings and the gate; a missing file is simply silent ----------
  const FILES={coming:'station/snd/coming.mp3',next:'station/snd/next.mp3',closing:'station/snd/closing.mp3',drive:'station/snd/drive.mp3'},LONG={coming:22.2,next:22.3,closing:6.5},bufs=new Map(),playing=new Set();let bus=null,hum=null;
  const get=n=>{const{AC}=K.snd;if(!AC)return Promise.resolve(null);if(!bufs.has(n))bufs.set(n,fetch(FILES[n]+'?v='+V).then(r=>r.ok?r.arrayBuffer():Promise.reject(r.status)).then(b=>AC.decodeAudioData(b)).catch(e=>{console.warn('sound',n,e);return null}));return bufs.get(n)};
  const mixer=()=>{const{AC,on,level}=K.snd;if(!AC)return null;if(!bus){bus=AC.createGain();bus.gain.value=0;const c=AC.createDynamicsCompressor();c.threshold.value=-10;c.ratio.value=4;bus.connect(c);c.connect(AC.destination);
      // the air of the hall: low, even, no beat
      const n=AC.createBuffer(1,AC.sampleRate*7,AC.sampleRate),d=n.getChannelData(0);let y=0;for(let i=0;i<d.length;i++){y+=(Math.random()*2-1-y)*.02;d[i]=y*3}const f=AC.sampleRate|0;for(let i=0;i<f;i++){const u=i/f;d[i]=d[i]*Math.sqrt(u)+d[d.length-f+i]*Math.sqrt(1-u)}hum=AC.createBufferSource();hum.buffer=n;hum.loop=true;hum.loopEnd=6;const g=AC.createGain();g.gain.value=.055;hum.connect(g);g.connect(bus);hum.start();
      // a very soft white noise over it, dull at the top so that it never hisses
      const wn=AC.createBuffer(1,AC.sampleRate*9,AC.sampleRate),w=wn.getChannelData(0);for(let i=0;i<w.length;i++)w[i]=Math.random()*2-1;const ws=AC.createBufferSource(),lo=AC.createBiquadFilter(),hi=AC.createBiquadFilter(),wg=AC.createGain();ws.buffer=wn;ws.loop=true;lo.type='lowpass';lo.frequency.value=5200;lo.Q.value=.3;hi.type='highpass';hi.frequency.value=180;hi.Q.value=.3;wg.gain.value=.028;ws.connect(lo);lo.connect(hi);hi.connect(wg);wg.connect(bus);ws.start()}
    bus.gain.setTargetAtTime(STN.on&&on&&!leaving?level*level:0,AC.currentTime,.15);return bus};
  // off: start inside the file, at: seconds from now, shape(gain, rate, t0): its way through time
  const play=async(n,{g=1,off=0,pan=0,shape}={})=>{STN.heard?.(n,now);const S=scene,{AC,on}=K.snd,t=now,b=AC&&await get(n);if(!b||!on||S!==scene||!STN.on)return;const late=now-t;if(off+late>=b.duration)return;const s=AC.createBufferSource(),v=AC.createGain(),p=AC.createStereoPanner(),t0=AC.currentTime+.02;s.buffer=b;v.gain.value=g;p.pan.value=pan;s.connect(v);v.connect(p);p.connect(mixer());shape?.(v.gain,s.playbackRate,t0,p.pan);s.start(t0,off+late);const o={n,s,v};playing.add(o);s.onended=()=>{playing.delete(o);p.disconnect()};return o};
  // the card reader at the gate: one short clear beep, made here
  const beep=()=>{STN.heard?.('beep',now);const{AC,on}=K.snd;if(!AC||!on)return;const t=AC.currentTime+.02,v=AC.createGain(),p=AC.createStereoPanner();p.pan.value=.5;v.connect(p);p.connect(mixer());v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.16,t+.006);v.gain.setValueAtTime(.16,t+.13);v.gain.exponentialRampToValueAtTime(.0005,t+.19);for(const[f,g]of[[2050,1],[4100,.18],[6150,.05]]){const o=AC.createOscillator(),q=AC.createGain();o.frequency.value=f;q.gain.value=g;o.connect(q);q.connect(v);o.start(t);o.stop(t+.2);o.onended=()=>{if(f===2050)p.disconnect()}}};
  const hush=(sec=.4)=>{const{AC}=K.snd;for(const o of playing){o.v.gain.cancelScheduledValues(AC.currentTime);o.v.gain.setTargetAtTime(0,AC.currentTime,sec/3);try{o.s.stop(AC.currentTime+sec*1.5)}catch{}}};
  // the train coming in: the loud end of the recording, slower and slower. Going out: from the start, it rises by itself, and goes away to the left
  const driveIn=()=>play('drive',{off:13,g:0,shape:(v,r,t,p)=>{v.setValueAtTime(0,t);v.linearRampToValueAtTime(.5,t+3.2);v.setValueAtTime(.5,t+5.2);v.linearRampToValueAtTime(.24,t+8.6);v.linearRampToValueAtTime(0,t+10.2);r.setValueAtTime(1,t);r.linearRampToValueAtTime(.94,t+3.4);r.linearRampToValueAtTime(.55,t+10);p.setValueAtTime(.7,t);p.linearRampToValueAtTime(-.1,t+7)}}),
    driveOut=()=>play('drive',{off:.4,g:0,shape:(v,r,t,p)=>{v.setValueAtTime(0,t);v.linearRampToValueAtTime(.75,t+1);v.setValueAtTime(.75,t+9);v.linearRampToValueAtTime(0,t+16);p.setValueAtTime(-.1,t);p.linearRampToValueAtTime(-.75,t+13)}});

  // ---------- the scene, its camera ----------
  let scene=null,now=0,run=0,leaving=false,busy=false,vw=0,vh=0,drag=null,held_=[];
  const view={yaw:-32,tilt:24,zoom:1,px:0,py:0,follow:true},home={...view};
  const M4=()=>new THREE.Matrix4,eye=new THREE.Vector3(),frame_=()=>vw/vh>=1?{H:Math.max(19,27/(vw/vh)),s:-1,y:-.4}:{H:19.5,s:-.2,y:-.6};
  function aim(cam){const a=vw/vh,f=frame_(),H=f.H/view.zoom,ex=f.s*.4,ey=6,cx=f.s+view.px,cy=3.2+f.y+view.py,q=1/20,r=Math.PI/180;cam.projectionMatrix.makePerspective((cx-H*a/2-ex)*q,(cx+H*a/2-ex)*q,(cy+H/2-ey)*q,(cy-H/2-ey)*q,1,80);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    const k=M4().makeTranslation(-ex,-ey,-20).multiply(M4().makeTranslation(0,2.7,0)).multiply(M4().makeRotationX(view.tilt*r)).multiply(M4().makeRotationY(-view.yaw*r)).multiply(M4().makeTranslation(0,-2.4,1.6));cam.matrix.copy(k).invert();cam.matrixWorld.copy(cam.matrix);cam.matrixWorldInverse.copy(k);eye.setFromMatrixPosition(cam.matrixWorld)}
  // on narrow screens the picture goes along with the walker until somebody moves it
  const v3=new THREE.Vector3();function follow(dt){if(!view.follow||vw/vh>=1.15&&view.zoom<=1)return;const m=me;if(!m)return;const f=frame_(),H=f.H/view.zoom,W=H*vw/vh,half=Math.max(0,13-W/2);let x=m.p.visible?m.x:1,y=m.p.visible?m.y:0,z=m.p.visible?m.z:-2;v3.set(x,y+1,z).applyMatrix4(scene.cam.matrixWorldInverse).applyMatrix4(scene.cam.projectionMatrix);const gx=clamp(view.px+v3.x*W/2,-half,half);view.px+=(gx-view.px)*(1-Math.exp(-dt*1.6));if(view.zoom>1){const gy=clamp(view.py+v3.y*H/2,-6,6);view.py+=(gy-view.py)*(1-Math.exp(-dt*1.6))}}

  // ---------- people: they follow a list of places; on the escalator they stand and are carried ----------
  const LZ=[1.95,3.45],FOOT=2.62,TOP=10.42,UPX=10.6,me_=()=>K.p;let me=null,folk=[];
  const ground=a=>(x,z)=>a.up?4:0;
  function actor(p,o){return Object.assign({p,x:0,z:0,y:0,r:0,v:0,up:false,belt:null,todo:[],pace:1.25,ride:false,t:Math.random()*9,bump:0},o)}
  const go=(x,z,o)=>({go:[x,z],...o}),turn=r=>({turn:r}),act=f=>({act:f}),till=f=>({till:f}),wait=s=>({wait:s}),belt=l=>({belt:l}),firm={through:1,firm:1};
  // the round bench: eight sides; s: where one stands before it, x z: where one sits
  const BEN=[-.9,2.2],SEATS=[...Array(8)].map((_,i)=>{const t=i*Math.PI/4,c=Cs(t),s=Sn(t);return{i,x:BEN[0]+c*.90,z:BEN[1]+s*.90,s:[BEN[0]+c*1.50,BEN[1]+s*1.50],r:Math.atan2(c,s)}}),seat=q=>({seat:q}),taken=i=>all().some(a=>a.at_===i),from=a=>a.sit?a.sit.q.s:[a.x,a.z];
  // the stone horse: u forward, v to its left hand side as seen in the picture (towards the viewer); behind the stone rider there is a cup whose rim makes a seat
  const ST=[-5.2,2.3],SA=Math.PI/6,sta=(u,v)=>[ST[0]+u*Cs(SA)-v*Sn(SA),ST[1]+u*Sn(SA)+v*Cs(SA)],HORSE={horse:1,x:sta(-.50,0)[0],z:sta(-.50,0)[1],y:1.20,s:sta(-.62,.98),r:Math.PI/2-SA};
  // the body is moved by something under its feet: its feet come along and it does not walk
  function carry(a,dx,dy,dz=0){const M=a.p.M;a.x+=dx;a.y+=dy;a.z+=dz;M.px+=dx;M.pz+=dz;M.py+=dy;for(const f of M.F){for(const k of['x','fx','ax'])if(f[k]!==undefined)f[k]+=dx;for(const k of['z','fz','az'])if(f[k]!==undefined)f[k]+=dz;for(const k of['y','y0','gl'])if(f[k]!==undefined)f[k]+=dy}}
  const all=()=>me?[me,...folk]:folk;
  function move(a,dt){a.t+=dt;let left=dt,s;
    while((s=a.todo[0])){
      if(s.act){a.todo.shift();s.act(a);continue}
      if(s.till){if(!s.till(a))break;a.todo.shift();continue}
      if(s.wait!==undefined){s.wait-=left;if(s.wait>0)break;a.todo.shift();continue}
      if(s.turn!==undefined){const d=near(a.r,s.turn);a.r+=clamp(d,-dt*3.4,dt*3.4);if(Math.abs(d)>.04)break;a.todo.shift();continue}
      if(s.seat!==undefined){const u=s.seat;if(u&&!a.sit)a.sit={q:u,k:0};if(!a.sit){a.todo.shift();continue}const t=a.sit,q=t.q;t.k=clamp(t.k+(u?dt:-dt)/(q.horse?2.6:.9),0,1);const sm=(v,a,b)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)},e=q.horse?sm(t.k,.35,.95):sm(t.k,0,1);if(q.horse)a.y=q.y*sm(t.k,.0,.62)+.16*Sn(Math.PI*sm(t.k,.35,1));a.x=q.s[0]+(q.x-q.s[0])*e;a.z=q.s[1]+(q.z-q.s[1])*e;a.r+=clamp(near(a.r,q.horse&&t.k<.4?Math.PI-SA:q.r),-dt*3,dt*3);if(u?t.k<1:t.k>0)break;if(!u){a.sit=null;a.at_=null}a.todo.shift();continue}
      if(s.belt!==undefined){const l=s.belt,dir=l?1:-1;if(!a.belt){const A=scene.A,x=A.stepAt(l,run,a.x+dir*.12);a.belt={l,c:x,off:a.x-x,h:a.y-A.yOf(x)-.012}}const b=a.belt,A=scene.A,x0=a.x,y0=a.y,o0=b.off;b.c=A.stepAt(l,run,b.c+dir*A.speed*dt);b.off*=Math.exp(-dt*5);b.h*=Math.exp(-dt*7);const c=b.c,dc=c+o0-x0;carry(a,dc,A.yOf(c)+.012+b.h-y0);a.x+=b.off-o0;a.r+=clamp(near(a.r,dir*HP),-dt*3,dt*3);
        if(l?c>TOP:c<FOOT){a.belt=null;a.up=!!l;a.settle=1;a.todo.shift()}break}
      // walk: ahead, round the next corner without stopping, behind whoever is in the way
      const[gx,gz]=s.go,dx=gx-a.x,dz=gz-a.z,d=LEN(dx,dz),last=!a.todo[1]?.go,r=Math.atan2(dx,dz);if(d<(last?.05:.22)){a.todo.shift();a.bump=0;if(!last)continue;a.v=0;continue}
      const off=Math.abs(near(a.r,r));let v=(s.pace||a.pace)*(off>1.2?.15:off>.5?.55:1);if(last)v=Math.min(v,.25+d*2.4);let stop=false;if(!s.firm)for(const o of all()){if(o===a||o.sit||!o.p.visible||o.up!==a.up||o.ride!==a.ride||o.belt)continue;const ox=o.x-a.x,oz=o.z-a.z,q=LEN(ox,oz);if(q<.72&&(ox*dx+oz*dz)/d>.15&&Math.abs(ox*dz-oz*dx)/d<.42){stop=true;a.side=ox*dz-oz*dx>0?-1:1}}
      if(stop){a.bump+=dt;if(a.bump<1)v=0;else v*=.6}else a.bump=Math.max(0,a.bump-dt*.5);
      a.v+=clamp(v-a.v,-dt*5,dt*3);const h=a.r+clamp(near(a.r,r),-dt*5.5,dt*5.5);a.r=h;let mx=Cs(near(h,r))>0?dx/d:0,mz=Cs(near(h,r))>0?dz/d:0;if(a.bump>=1){const n=.75*a.side;const qx=mx+mz*n,qz=mz-mx*n,l=LEN(qx,qz)||1;mx=qx/l;mz=qz/l}
      const m=Math.min(d,a.v*dt);a.x+=mx*m;a.z+=mz*m;free_(a);break}
    if(!s||!s.go)a.v=0;
    if(!a.belt&&!a.ride&&!a.sit?.q.horse){const g=a.up?4:0;a.y+=(g-a.y)*Math.min(1,dt*8)}
    const p=a.p,w=p.w;p.position.set(a.x,a.y,a.z);p.rotation.y=a.r;p.ground=a.belt||a.ride||a.sit?.q.horse?null:ground(a);if(!a.p.visible)return;look(a,p,w,dt);p.step(dt)}
  // round things nobody walks through; the escalators are a block
  const ROUND=[[-7.6,-.1,1.25],[-2.5,-.6,.86],[2.5,-.6,.86],[7.5,-.6,.86],[-.9,2.2,1.42],[-5.2,2.3,1.35],[1.6,2.7,.42],[-10.7,-.95,1.3]],free_=a=>{if(a.up||a.sit||a.z<-2.95||a.todo[0]?.through)return;if(a.z<-2.85)a.z=-2.85;for(const[x,z,r]of ROUND){const dx=a.x-x,dz=a.z-z,d=LEN(dx,dz),q=r-.12;if(d<q&&d>.01){a.x=x+dx/d*q;a.z=z+dz/d*q}}for(const o of all()){if(o===a||!o.p.visible||o.up!==a.up||o.belt||o.ride||o.sit)continue;const dx=a.x-o.x,dz=a.z-o.z,d=LEN(dx,dz);if(d<.46&&d>.01){a.x=o.x+dx/d*.46;a.z=o.z+dz/d*.46}}};
  // a way over the platform: straight on, with a corner beside each thing that stands in between
  const way=(x0,z0,x1,z1,n=0)=>{if(n<5)for(const[x,z,r]of ROUND){const dx=x1-x0,dz=z1-z0,L=LEN(dx,dz);if(L<.1)break;const u=((x-x0)*dx+(z-z0)*dz)/L/L;if(u<=.02||u>=.98)continue;const px=x0+dx*u-x,pz=z0+dz*u-z,d=LEN(px,pz);if(d>=r-.04)continue;let nx=d>.02?px/d:dz/L,nz=d>.02?pz/d:-dx/L;let q=[x+nx*(r+.1),z+nz*(r+.1)];if(!open(...q))q=[x-nx*(r+.1),z-nz*(r+.1)];if(!open(...q))continue;return[...way(x0,z0,...q,n+1),...way(...q,x1,z1,n+1)]}
      const cut=(x0>2.05&&z0<1.3||x1>2.05&&z1<1.3)&&(z0>1.3||z1>1.3)&&n<5;if(cut&&LEN(x0-1.75,z0-.85)>.3&&LEN(x1-1.75,z1-.85)>.3)return[...way(x0,z0,1.75,.85,n+2),...way(1.75,.85,x1,z1,n+2)];return[[x1,z1]]},
    open=(x,z)=>x>-12&&x<12&&z>-2.4&&z<4.2&&!(x>1.95&&z>1.0),
    place=(x,z)=>{x=clamp(x,-11.9,11.9);z=clamp(z,-2.35,4.1);if(x>1.95&&z>.85)z=.8;if(x<-9.4&&z<.45&&z>-2.3)z=.45;for(let i=0;i<4;i++)for(const[a,b,r]of ROUND){const dx=x-a,dz=z-b,d=LEN(dx,dz)||.01;if(d<r+.05){x=a+dx/d*(r+.06);z=b+dz/d*(r+.06)}}return[clamp(x,-11.9,11.9),clamp(z,-2.35,4.1)]},
    walk=(a,x,z,o)=>way(...from(a),x,z).map(q=>go(...q,o));
  // eyes and hands while standing, waiting, riding
  function look(a,p,w,dt){const t=a.t,tr=train;w.still=a.v<.05?1:0;
    const can=a.can&&p.held.c_can;if(can){if(now>a.can||a.ride){can.on=false;a.can=0}else can.on=true}
    if(a.pose){a.pose.f(p,now-a.pose.t,K.a);return}
    if(a.sit?.q.horse){const k=p.k||1,m=a.sit.k,u=clamp((m-.45)/.5,0,1),e=u*u*(3-2*u);w.still=1;if(m>.25){w.sit=1;w.seat=.53+.30*(1-e)}// one foot stays on the plinth while the other swings over
      w.feet=[-1,1].map(s=>{const near_=s>0,g=near_?0:Math.sin(Math.PI*u)*.35;return[s*(.11+.23*e)*k,(.08+(-.22-.08)*e+g+(1-e)*(m<.45?.28*Math.sin(Math.PI*clamp(m/.45+(near_?0:-.25),0,1)):0))*k,(.02+.30*e)*k,.15*e]});
      for(const i of[0,1]){const s=SG[i];w.H[i]=m>.06?{m:1,at:[s*(.20-.045*e),1.05-.44*e+.10*(1-e),.36+.03*e],d:[-s*.1,-.15,.97],n:[0,-1,.1],e:[s*.8,-.5,-.3]}:null}
      if(m===1){w.yaw=.6*Sn(t*.33)*Sn(t*.12+1);w.pitch=-.02+.06*Sn(t*.21);w.side=.02*Sn(t*1.1)}else w.pitch=.15;if(a.can){p.held.c_can.on=false;a.can=0}return}
    if(a.sit){const k=p.k||1;if(a.sit.k>.12){w.sit=1;w.seat=.53;w.feet=[-1,1].map(s=>[s*.10*k,.08,(a.sit.k<1?.60-.18*a.sit.k:.42)*k,0])}w.still=1;for(const i of[0,1]){const s=SG[i];w.H[i]={m:1,at:[s*.11,.61,.27],d:[-s*.45,-.18,.85],n:[0,-1,.05],e:[s*.8,-.4,-.5]}}if(a.can&&a.sit.k===1){const h=w.H[0];K.mind(p,'stcan',K.CANSIP,now);w.H[0]=h}else{if(a.can)w.H[1]=K.holdCup(1,-.04);w.yaw=.55*Sn(t*.27)*Sn(t*.11+1);w.pitch=.08+.09*Sn(t*.19)}return}
    if(a.admire&&a.v<.05&&!a.belt){const g=Math.floor((now-a.admire)/3.4)%5,q=[[.0,2.05,0],[.85,1.75,0],[.1,1.25,.25],[-.5,1.6,0],[.55,1.1,0]][g],[x,z]=sta(q[0],q[2]);p.gaze(x,q[1],z);w.lean=g===2||g===4?.14:.01;if(a.can)w.H[1]=K.holdCup(1,-.04);else{const d=p.lay?.05:.015;w.H[0]={at:[-.030,.915,-.165-d],d:[.80,-.45,-.10],n:[0,0,-1],e:[-.9,.05,-.7]};w.H[1]={at:[.026,.895,-.188-d],d:[-.80,-.42,-.10],n:[0,0,-1],e:[.9,.05,-.7]}}return}
    if(a.can&&!a.belt&&a.v<.05&&!a.todo.length){K.mind(p,'stcan',K.CANSIP,now);return}if(a.can)w.H[1]=K.holdCup(1,-.04);
    if(a.belt){const s=a.belt.l?1:1;w.H[0]={at:[-.38,.985,.22],d:[-.15,-.25,.95],n:[0,-1,0],e:[-.6,-.6,-.4]};w.pitch=.10+.05*Sn(t*.4);w.yaw=a.belt.l?.12*Sn(t*.5):-.30+.35*Sn(t*.45)}
    else if(a.ride){if(a.y0r===undefined)a.y0r=0;w.H[1]={at:[.24,1.72,.16],d:[-.1,.95,.2],n:[0,.1,1],e:[.8,-.3,.2]};w.yaw=.25*Sn(t*.5);w.pitch=.04;w.lean=.02*Sn(t*1.7);w.side=.025*Sn(t*1.1)}
    else if(!a.todo[0]?.go){const face=near(0,a.r);if((tr.k==='call'&&tr.t>LONG.coming-8||tr.k==='in')&&Math.abs(Math.abs(face)-Math.PI)<1.2)p.gaze(clamp(tr.k==='in'?tr.x+3:14,-6,14),1.5,-5.2);else if(a.phone&&p.held?.phone){p.use('phone',1,{at:[.05,1.24,.30],d:[-.42,.72,.48],n:[-.10,.55,-.82],e:[.42,-.9,-.35]});w.pitch=.5}else{w.yaw=.45*Sn(t*.31)*Sn(t*.13+1);w.pitch=.05+.05*Sn(t*.23)}}}

  // ---------- the train: one state machine. rest, call (announcement), in, open, stand, shut, out ----------
  // way: which train this is for the own walker: null, 'away' (it is on board), 'home' (it comes back with this one)
  let train={k:'rest',t:0,x:99,so:0,to:0,gap:9,way:null};const STOP=-9,part=k=>{train.k=k;train.t=0;hook(k)};
  const bodyInDoor=()=>all().some(a=>a.p.visible&&!a.up&&a.z<-2.95&&a.z>-3.95&&!a.ride);
  let closed=false;
  function tickTrain(dt){const r=train,A=scene.A;r.t+=dt;const x0=r.x;
    if(r.k==='rest'){r.x=99;if(r.t>r.gap){part('call');play('coming')}}
    else if(r.k==='next'){if(now-r.nx>LONG.next-.1){part('call');play('coming')}}
    else if(r.k==='call'){if(r.t>LONG.coming-5&&!r.snd){r.snd=1;driveIn()}if(r.t>LONG.coming-3){r.snd=0;part('in')}}
    else if(r.k==='in'){r.x=A.nose(5+r.t);if(r.t>6.56+.05){r.x=STOP;if(r.t>7.5)part('open')}}
    else if(r.k==='open'){r.so=A.ease(r.t/1.2);r.to=A.ease((r.t-.2)/1.2);if(r.t>1.5){r.so=r.to=1;part('stand')}}
    else if(r.k==='stand'){// the doors wait for the walker who is about to get on; as soon as it is inside the closing is announced
      const mine=me&&(me.want==='board'&&!me.up&&!me.belt&&me.z<-1.4||me.boarding&&!me.ride);
      // and they stay open until the walker who came back with this train has got off
      const home_=me&&(r.way==='home'||me.off_);if(home_&&me.ride&&r.t>7)putOut();
      if(!r.warn&&!home_&&(me?.ride||r.t>8&&!mine||r.t>30)){r.warn=1;r.wt=r.t;closed=true;play('closing')}
      if(r.warn&&r.t-r.wt>LONG.closing-1.4&&(!bodyInDoor()||r.t-r.wt>14))part('shut')}
    else if(r.k==='shut'){r.to=1-A.ease(r.t/1.2);r.so=1-A.ease((r.t-.2)/1.2);if(r.t>1.6){r.so=r.to=0;if(r.t>2){r.warn=0;r.snd=0;closed=false;part('out')}}if(r.k==='shut'&&r.t>1&&!r.snd){r.snd=1;driveOut()}}
    else if(r.k==='out'){r.x=A.nose(27.2+r.t);if(r.way==='away'&&!r.nx&&!me?.p.visible){r.nx=now;play('next')}// the announcement on board starts the moment the walker is out of sight
      if(r.t>13.3){r.x=99;if(r.way==='away'){r.nx||=now;part('next');for(const a of[...folk])if(a.ride)drop(a)}else{r.gap=mid(22,38);part('rest')}}}
    if(r.k==='in'||r.k==='out')for(const a of all())if(a.ride){a.tx??=a.x-x0;carry(a,r.x+a.tx-a.x,0);a.p.visible=a.x>-12.2&&a.x<12.2}
    A.place(r.x,r.so,r.to,run)}
  const openNow=()=>train.k==='stand'&&!train.warn||train.k==='open';

  // ---------- the others: come down, wait at a door, get on; some get off and go up ----------
  const DOORS=[-5,0,5,10],NAMES=['cr0','cr1','cr3','cr4','cr5','sub1','work6','work8','cr2','sub0','sub2','work0','work1','work3','work4','work5','work7','work9'];let bodies=[];
  // waiting for the train of the other direction: at the front edge, looking out of the picture
  const OTHER=[[-10.3,3.95],[-8.7,4.05],[-7.1,3.9],[-3.0,4.05],[.75,3.95]],QUOTA={wait:5,other:4,sit:3},count=k=>folk.filter(f=>f.kind===k).length,offer=()=>Object.keys(QUOTA).filter(k=>count(k)<QUOTA[k]);
  const settle=(a,k)=>{a.kind=k;a.phone=!!a.p.held.phone&&Math.random()<.5;if(k==='wait'){const s=spots();if(!s.length)return false;a.spot=s[Math.floor(Math.random()*s.length)]}else if(k==='other'){const s=OTHER.filter(q=>!folk.some(f=>f.place===q));if(!s.length)return false;a.place=s[Math.floor(Math.random()*s.length)];a.until=now+mid(80,240)}else{const s=SEATS.filter(q=>!taken(q.i)&&!taken((q.i+1)%8)&&!taken((q.i+7)%8)&&q.i!==6);if(!s.length)return false;a.q=s[Math.floor(Math.random()*s.length)];a.at_=a.q.i;a.until=now+mid(60,170)}return true},
    goThere=a=>a.kind==='wait'?[...walk(a,...a.spot),turn(Math.PI),act(a=>{a.waits=true})]:a.kind==='other'?[...walk(a,...a.place),turn(0)]:[...walk(a,...a.q.s),turn(a.q.r),seat(a.q)];
  const spots=()=>{const l=[];for(const x of DOORS)for(const s of[-1,1])l.push([x+s*1.15,-2.0]);return l.filter(([x,z])=>!(Math.abs(x-.9)<.7)&&!folk.some(f=>f.spot&&f.spot[0]===x))};
  const borrow=()=>{const p=bodies.find(p=>!folk.some(f=>f.p===p));if(!p)return null;p.visible=true;p.scale.setScalar(p.k0_??=p.scale.x);p.sh.visible=true;for(const n in p.held)p.held[n].on=false;return p};
  const drop=a=>{a.p.visible=false;const i=folk.indexOf(a);if(i>=0)folk.splice(i,1)};
  const down=a=>[go(11.0,-1.0),go(11.0,.4,{through:1}),act(a=>{if(a===me)beep()}),go(11.05,1.45),go(10.72,LZ[0]-.25,{pace:1}),act(a=>{}),belt(0),go(2.0,LZ[0]-.25)],up=a=>[...walk(a,1.55,LZ[1]+.25),go(2.45,LZ[1]+.25,{pace:1}),belt(1),go(11.15,LZ[1]+.12),go(11.95,2.3),go(11.95,.9),act(a=>{if(a===me)beep()}),go(11.95,-.7,{through:1}),go(12.15,-1.9)];
  function comeDown(k){const p=borrow();if(!p)return;const a=actor(p,{x:12.2,y:4,z:-2.6,r:Math.PI,up:true,pace:mid(1.05,1.35)});if(!settle(a,k)){p.visible=false;return}p.position.set(a.x,a.y,a.z);p.fresh();a.todo=[...down(a),act(a=>a.todo.push(...goThere(a)))];folk.push(a)}
  function standing(k){const p=borrow();if(!p)return;const a=actor(p,{y:0});if(!settle(a,k)){p.visible=false;return}if(k==='wait'){[a.x,a.z]=a.spot;a.r=Math.PI;a.waits=true}else if(k==='other'){[a.x,a.z]=a.place;a.r=mid(-.3,.3)}else{a.x=a.q.x;a.z=a.q.z;a.r=a.q.r;a.sit={q:a.q,k:1}}p.position.set(a.x,0,a.z);p.rotation.y=a.r;p.fresh();folk.push(a)}
  const doorOf=x=>DOORS.reduce((b,d)=>Math.abs(d-x)<Math.abs(b-x)?d:b);
  function hook(k){
    if(k==='open'){// first those who get off, then those who get on
      if(me?.ride&&train.way==='home')alight();const free=DOORS.filter(d=>d);for(let i=0;i<3;i++){const p=borrow();if(!p)break;const d=free.splice(Math.floor(Math.random()*free.length),1)[0],a=actor(p,{x:d,y:0,z:-4.9,r:0,ride:true,pace:mid(1.1,1.35)});p.position.set(d,0,-4.9);p.fresh();a.todo=[till(()=>train.k==='stand'),wait(mid(.1,1)),act(a=>{a.ride=false}),go(d,-3.9,{through:1}),go(d,-2.3,{through:1}),go(d+(d>1?-.3:.3),-1.75),act(a=>{a.todo.push(...up(a),act(drop))})];folk.push(a)}
      for(const a of folk)if(a.waits){a.waits=false;const d=doorOf(a.spot[0]),s=a.spot[0]>d?1:-1;a.todo=[till(()=>train.k==='stand'&&train.t>mid(2.6,2.9)&&!(me?.off_&&d===0)&&!folk.some(f=>f!==a&&!f.ride&&Math.abs(f.x-d)<.7&&f.z<-1.9&&f.z>-4.2&&(f.todo.length)&&!f.spot)),wait(s>0?.1:.9),go(d+s*.25,-2.75),go(d+s*.2,-4.5,{through:1}),act(a=>{a.ride=true;a.tx=undefined;a.spot=null;a.kind=null}),go(d+s*.75,-4.85,{through:1}),turn(0)]}}
    if(k==='rest')for(const a of[...folk])if(a.ride)drop(a)}
  let nextIn=3;const crowdTick=dt=>{// after a good while somebody at the front or on the bench leaves again
    for(const a of folk)if(a.until&&now>a.until&&!a.todo.length&&(a.kind!=='wait')){a.until=0;const s=a.sit?[seat(null)]:[],k=a.kind;a.place=null;if(k==='sit'&&count('wait')<QUOTA.wait&&settle(a,'wait'))a.todo=[...s,...goThere(a)];else{a.kind='off';a.todo=[...s,...up(a),act(drop)]}break}
    nextIn-=dt;if(nextIn>0)return;nextIn=mid(3,6);const l=offer();if(train.k==='open'||train.k==='stand'||train.k==='in')l.splice(0,9,...l.filter(k=>k!=='wait'));if(l.length)comeDown(l[Math.floor(Math.random()*l.length)])};

  // ---------- the own walker ----------
  const WAIT=[.9,-2.0];let note_=0;const note=(s,ms)=>K.note(s,ms);
  function board(){if(!me||leaving)return;if(me.ride||me.boarding||me.off_)return;me.want='board';me.exit=false;if(train.k==='rest'&&train.gap<1e8)train.gap=Math.min(train.gap,train.t+.1);if(me.up||me.belt)return;goWait();if(!openNow())note('다음 열차를 탑니다',3500)}
  const rise=()=>{me.pose=null;me.admire=0;return me.sit?[seat(null)]:[]},goWait=()=>{me.todo=[...rise(),...walk(me,...WAIT),turn(Math.PI)]};
  function boardNow(){me.boarding=true;me.want=null;const o={through:1};me.todo=[...rise(),...(LEN(me.x-WAIT[0],me.z-WAIT[1])>1?walk(me,...WAIT):[]),go(.15,-2.75),go(.1,-4.1,o),act(a=>{a.ride=true;a.tx=undefined;a.boarding=false;train.way='away';train.nx=0}),go(.75,-4.62,o),turn(0),act(()=>note('경복궁역에서 다시 내립니다',5000))]}
  // getting off always comes first: nobody stops it, the doors wait, and after a few seconds it is put on the platform in any case
  function alight(){me.off_=true;me.todo=[till(()=>train.k==='stand'),go(.1,-4.2,firm),act(a=>{a.ride=false;a.tx=undefined}),go(0,-3.9,firm),go(0,-2.2,firm),act(landed)]}
  const landed=a=>{a.off_=false;train.way=null;if(a.exit)a.todo.push(...exitWay());else if(a.then)resume(a);else a.todo.push(...walk(a,.4,.6))},
    // what was tapped on the escalator or in the train is done as soon as it stands on the platform
    resume=a=>{const f=a.then;a.then=null;if(typeof f==='function')me.do_=f;else a.todo.push(...walk(a,...f))};
  function putOut(){const m=me;m.ride=false;m.tx=undefined;m.x=0;m.y=0;m.z=-2.6;m.r=0;m.p.position.set(0,0,-2.6);m.p.visible=true;m.p.fresh();m.todo=[go(0,-2.2,firm),act(landed)]}
  const exitWay=()=>[...up(me),act(()=>leave())];
  function exit(){if(!me){leave();return}me.exit=true;me.want=null;if(me.ride||me.boarding||me.off_){note('열차에서 내린 다음 나갑니다',4000);return}if(me.up&&!me.belt&&me.x>10.6&&me.todo.some(s=>s.belt===1)===false&&me.z<1.3){leave();return}if(me.belt||me.up)return;me.todo=[...rise(),...exitWay()]}
  function walkTo(x,z){const q=place(x,z);if(me.ride||me.boarding||me.off_){me.then=q;return}if(me.up||me.belt){me.then=q;return}if(me.at_!=null&&!me.sit)me.at_=null;me.want=null;me.exit=false;me.todo=[...rise(),...walk(me,...q)]}
  // sit down on the side of the bench that was tapped, or the nearest free one; have a can from the machine
  const ready=f=>{if(!me||leaving||me.exit&&me.up)return false;if(me.ride||me.boarding||me.off_||me.up||me.belt){me.then=f;me.want=null;return false}me.want=null;me.exit=false;return true};
  function sit(x=BEN[0]-.1,z=3.3){if(!ready(()=>sit(x,z)))return false;const l=SEATS.filter(q=>q.i===me.at_||!taken(q.i)).sort((a,b)=>LEN(a.x-x,a.z-z)-LEN(b.x-x,b.z-z)),q=l[0];if(!q)return false;if(me.sit&&me.at_===q.i){me.pose=null;me.todo=[seat(q)];return true}const w=[...rise(),...walk(me,...q.s),turn(q.r),act(a=>{a.at_=q.i}),seat(q)];me.todo=w;if(!me.sit)me.at_=q.i;return true}
  const VENDS=[{x:-7.5,f:.62},{x:-11.2,f:-.6},{x:-10.2,f:-.6}],vendAt=(x,y,z)=>VENDS.find(v=>Math.abs(x-v.x)<.5&&z>v.f-.68&&z<v.f+.05&&y<1.95&&y>0);
  function drink(v=VENDS[0]){if(!ready(()=>drink(v)))return false;const VEND=[v.x-.02,v.f+.59],AWAY=[v.x+.95,v.f+1.35];const busy_=()=>folk.some(o=>!o.ride&&LEN(o.x-VEND[0],o.z-VEND[1])<.5);me.todo=[...rise(),...walk(me,VEND[0],VEND[1]+.46),till(()=>!busy_()),go(...VEND,{through:1}),turn(Math.PI),act(a=>{a.can=0;const h=a.p.held.c_can;if(h)h.on=false}),wait(.3),act(a=>{a.pose={t:now,f:K.DOES.mevend}}),wait(3.9),act(a=>{const p=a.p;if(!p.held.c_can)p.take('c_can','R');a.can=now+130}),wait(1.2),act(a=>{a.pose=null}),go(...AWAY),turn(.6)];return true}
  // the stone rider: look at it from two sides, or climb up behind him
  function admire(){if(!ready(admire))return false;const at=(x,z)=>[...walk(me,x,z),turn(Math.atan2(ST[0]-x,ST[1]-z))],b=[-5.75,4.02],a=[-3.45,2.95];me.todo=[...rise(),...at(...a),act(m=>{m.admire=now}),wait(17),act(m=>{m.admire=0;const[x,z]=b;m.todo.push(...walk(m,x,z),turn(Math.atan2(ST[0]-x,ST[1]-z)),act(m=>{m.admire=now}))})];return true}
  function mount(){if(!ready(mount))return false;if(me.sit?.q===HORSE){me.todo=[seat(HORSE)];return true}const o=sta(-.9,1.5);me.todo=[...rise(),...walk(me,...o),go(...HORSE.s,{through:1}),turn(Math.PI-SA),seat(HORSE)];return true}
  function tickMe(){if(!me)return;if(me.do_){const f=me.do_;me.do_=null;f()}if(train.gap>1e8&&!me.up&&!me.belt){train.gap=0;train.t=0}if(me.want==='board'&&openNow()&&!me.up&&!me.belt&&!me.ride&&train.t<20)boardNow();
    // the train it sits in comes back as the next one
    if(me.ride&&train.k==='in'&&train.t<.1&&train.way==='away'){train.way='home'}
    if(me.ride&&train.k==='in'&&!me.back){me.back=true;const p=me.p;me.tx=.75-STOP;me.x=train.x+me.tx;me.z=-4.62;me.y=0;me.r=0;p.position.set(me.x,0,me.z);p.fresh();p.visible=false}if(!me.ride)me.back=false}

  // ---------- taps ----------
  const o3=new THREE.Vector3(),d3=new THREE.Vector3();
  function pick(cx,cy){const c=scene.cam;o3.set(cx/vw*2-1,1-cy/vh*2,-1).applyMatrix4(c.projectionMatrixInverse).applyMatrix4(c.matrixWorld);d3.set(cx/vw*2-1,1-cy/vh*2,1).applyMatrix4(c.projectionMatrixInverse).applyMatrix4(c.matrixWorld).sub(o3).normalize();const A=scene.A;
    for(let t=5;t<60;t+=.05){const x=o3.x+d3.x*t,y=o3.y+d3.y*t,z=o3.z+d3.z*t;if(Math.abs(x)>12.6||z<-7.8||z>4.7)continue;if(x>2.2&&x<10.8&&z>1.2&&z<4.25&&y<A.yOf(x)+1&&y>A.yOf(x)-.3)return{k:'exit'};if(x>9.9&&y<5.1&&y>3.6&&z>-3.6)return{k:'exit'};if(x>2.5&&z<-1.6&&y<4.1&&y>3.6)return null;const v_=vendAt(x,y,z);if(v_)return{k:'vend',v:v_};{const dx=x-ST[0],dz=z-ST[1],u=dx*Cs(SA)+dz*Sn(SA),v=-dx*Sn(SA)+dz*Cs(SA);if(y>0&&(y<.55&&Math.abs(u)<1.17&&Math.abs(v)<.62||y<1.75&&Math.abs(u)<1.05&&Math.abs(v)<.36||y<2.35&&Math.abs(u)<.3&&Math.abs(v)<.3))return{k:'statue'}};if(y>0&&y<.98&&LEN(x-BEN[0],z-BEN[1])<(y<.46?1.17:.6))return{k:'bench',x,z};if(z<-3.3&&y>-.2&&y<3)return{k:'train'};if(y<=0&&z>-3.4)return{k:'floor',x,z}}return null}
  // a small menu beside the thing that was tapped
  const menu=Object.assign(document.createElement('div'),{className:'menu css-glass',hidden:true}),shutMenu=()=>{menu.hidden=true},
    showMenu=(x,y)=>{menu.setAttribute('role','menu');menu.setAttribute('aria-label',T('말 탄 석상'));menu.innerHTML='<b></b><button role="menuitem" data-a="admire"></button><button role="menuitem" data-a="mount"></button>';const c=menu.children;c[0].textContent=T('말 탄 석상');c[1].textContent=T('감상하기');c[2].textContent=T('말타기');menu.hidden=false;const w=menu.offsetWidth,h=menu.offsetHeight;menu.style.left=clamp(x-w/2,10,innerWidth-w-10)+'px';menu.style.top=clamp(y-h-18,10,innerHeight-h-90)+'px';c[1].focus({preventScroll:true})};
  function tap(x,y){const h=pick(x,y),open_=!menu.hidden;shutMenu();if(!h)return;if(!me){if(h.k==='exit')leave();else if(h.k!=='floor'&&h.k!=='train')note('내 캐릭터가 있으면 직접 해 볼 수 있습니다',3500);return}if(h.k==='statue'){showMenu(x,y);return}if(open_&&h.k==='floor')return;if(h.k==='exit')exit();else if(h.k==='train')board();else if(h.k==='bench')sit(h.x,h.z);else if(h.k==='vend')drink(h.v);else walkTo(h.x,h.z)}

  // ---------- buttons; one layer over the street's own ----------
  const css=`#stn{position:fixed;inset:0;z-index:40;touch-action:none;cursor:grab;color:#fff;font-family:var(--font,system-ui);user-select:none;-webkit-user-select:none;outline:0}#stn.key:focus-visible{outline:2px solid #ffb27a;outline-offset:-3px}#stn[hidden]{display:none}#stn .bar{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(var(--b,16px) + 4px);display:flex;gap:4px;padding:4px;border-radius:30px;max-width:calc(100vw - 20px)}#stn button{font:600 15px/1.2 var(--font,system-ui);color:#fff;background:none;border:0;border-radius:24px;min-height:44px;min-width:44px;padding:0 16px;cursor:pointer;white-space:nowrap}#stn button:hover{background:rgba(255,255,255,.12)}#stn button[aria-pressed=true]{background:rgba(255,178,122,.28)}#stn button:focus-visible{outline:2px solid #ffb27a;outline-offset:-2px}#stn .snd{position:absolute;right:calc(14px + env(safe-area-inset-right));top:calc(14px + env(safe-area-inset-top));border-radius:24px;padding:4px}#stn .snd button{padding:0;display:grid;place-items:center}#stn .menu{position:absolute;display:flex;flex-direction:column;border-radius:22px;padding:6px;min-width:150px}#stn .menu[hidden]{display:none}#stn .menu b{font:600 13px/1.2 var(--font,system-ui);opacity:.8;padding:8px 14px 4px}#stn .menu button{text-align:left}#stn svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}#stn-dark{position:fixed;inset:0;z-index:39;background:#1c1a26;opacity:0;pointer-events:none;transition:opacity .6s ease}#stn-dark.on{opacity:1;pointer-events:auto}#note.stn{z-index:41;background:rgba(24,22,34,.78)}@media(max-width:380px){#stn button{padding:0 11px;font-size:14px}}`;
  let ui=null,dark=null;const $=i=>document.getElementById(i);
  function dress(){if(ui)return;document.head.append(Object.assign(document.createElement('style'),{textContent:css}));dark=Object.assign(document.createElement('div'),{id:'stn-dark'});ui=Object.assign(document.createElement('div'),{id:'stn',hidden:true,tabIndex:0});ui.setAttribute('role','application');ui.innerHTML='<div class="snd css-glass"><button data-a="sound"></button></div><div class="bar css-glass"><button data-a="board"></button><button data-a="exit"></button><button data-a="street"></button></div>';ui.append(menu);document.body.append(dark,ui);
    ui.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;if(a==='admire'||a==='mount'){shutMenu();ui.focus({preventScroll:true});if(a==='mount')mount();else admire();return}if(a==='board')board();else if(a==='exit')exit();else if(a==='street')leave();else{K.snd.set(!K.snd.on).then?.(label);setTimeout(label,60)}label()});
    const pts=new Map();let d0=0,moved=0;const span=()=>frame_().H/view.zoom/vh,pan=(x,y)=>{view.follow=false;view.px=clamp(view.px-x*span(),-13,13);view.py=clamp(view.py+y*span(),-7,7)};
    ui.addEventListener('pointerdown',e=>{if(e.target.closest('button,.menu'))return;pts.set(e.pointerId,[e.clientX,e.clientY]);try{ui.setPointerCapture(e.pointerId)}catch{}if(pts.size===1)moved=0;else moved=99;d0=0});
    ui.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const x=e.clientX-p[0],y=e.clientY-p[1];moved+=Math.abs(x)+Math.abs(y);if(pts.size===1&&moved<7)return;pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const[a,b]=[...pts.values()],d=LEN(a[0]-b[0],a[1]-b[1]);if(d0)view.zoom=clamp(view.zoom*d/d0,1,3.2);d0=d;pan(x/2,y/2)}else if(e.shiftKey||e.buttons===2)pan(x,y);else{view.yaw=clamp(view.yaw-x*.2,-40,40);view.tilt=clamp(view.tilt+y*.15,10,45)}});
    for(const n of['pointerup','pointercancel'])ui.addEventListener(n,e=>{if(!pts.delete(e.pointerId))return;d0=0;if(n==='pointerup'&&moved<7&&!pts.size)tap(e.clientX,e.clientY)});ui.addEventListener('contextmenu',e=>e.preventDefault());
    ui.addEventListener('wheel',e=>{e.preventDefault();view.zoom=clamp(view.zoom*Math.exp(-e.deltaY*.0015),1,3.2);if(view.zoom===1)Object.assign(view,{px:0,py:0,follow:true})},{passive:false});
    ui.addEventListener('keydown',e=>{ui.classList.add('key');const k={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(k)pan(k[0]*40,k[1]*40);else if(e.key==='+'||e.key==='=')view.zoom=clamp(view.zoom*1.2,1,3.2);else if(e.key==='-')view.zoom=clamp(view.zoom/1.2,1,3.2);else if(e.key==='Escape'){if(menu.hidden)leave();else shutMenu()}else return;e.preventDefault()})}
  function label(){if(!ui)return;const b=n=>ui.querySelector(`[data-a=${n}]`),put=(n,s)=>{if(b(n).textContent!==s)b(n).textContent=s};ui.setAttribute('aria-label',T('경복궁역 승강장'));put('board',T('열차 타기'));put('exit',T('나가기'));put('street',T('바로 거리로'));b('board').hidden=!me||me.ride;b('exit').hidden=false;b('street').hidden=!me;b('board').setAttribute('aria-pressed',me?.want==='board'||!!me?.boarding);b('exit').setAttribute('aria-pressed',!!me?.exit);const on=K.snd.on,q=on?'i-on':'i-off';if(b('sound').dataset.q!==q){b('sound').dataset.q=q;b('sound').innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${q}"/></svg>`;b('sound').setAttribute('aria-label',K.kr(on?'소리 끄기':'소리 켜기',on?'Sound off':'Sound on'))}}

  // ---------- in and out ----------
  const nap=ms=>new Promise(r=>setTimeout(r,ms)),LUX={uA0:[.21,.20,.19],uA1:[.50,.48,.45],uSd:[.25,.80,.55],uSc:[.34,.32,.29],uLp:0,uLate:1,uCyc:1,uTnt:0,uFw:[0,0,0],uLed:[0,0,0]};const sky0=new THREE.Color();let skyA=null,lit0=null,parents=null,freed=[];
  const light=on=>{if(on){lit0={};for(const k in LUX){const v=K.LU[k];lit0[k]=typeof v.value==='number'?v.value:v.value.clone();if(typeof v.value==='number')v.value=LUX[k];else v.value.set(...LUX[k])}}else if(lit0){for(const k in lit0){const v=K.LU[k];if(typeof v.value==='number')v.value=lit0[k];else v.value.copy(lit0[k])}lit0=null}};
  // the finished street pictures are large; they leave the graphics memory while nobody sees them
  const free=()=>{freed=K.pics.filter(P=>P.on);for(const P of freed){P.rt.dispose();P.on=false;P.ver=-1}},back=async()=>{const l=freed.sort((a,b)=>a.rank()-b.rank());freed=[];for(const P of l)if(!P.on)await P.fresh()};
  async function enter(alone=false){if(busy||STN.on)return false;busy=true;leaving=false;dress();dark.classList.add('on');K.closeMenu?.();let S;
    try{[S]=await Promise.all([Promise.race([preload(),nap(20000).then(()=>{throw new Error('late')})]),nap(620)])}catch(e){console.warn('station',e);note('승강장을 열지 못했습니다. 거리로 돌아갑니다.',5000);dark.classList.remove('on');busy=false;return false}
    try{const m=await lib;free();const A=m.assemble(S),sc=new THREE.Scene,F=m.finish(THREE,K.R,K.main),cam=new THREE.Camera;cam.matrixAutoUpdate=false;sc.add(A.group);scene={S,A,sc,F,cam};
      K.R.getClearColor(sky0);skyA=K.R.getClearAlpha();K.R.setClearColor(new THREE.Color(.0116,.0103,.0194),1);now=0;run=0;train={k:'rest',t:0,x:99,so:0,to:0,gap:1e9,way:null};folk=[];nextIn=3;Object.assign(view,home);light(true);STN.on=true;
      const p=alone?null:K.p;me=p?actor(p,{x:12.2,y:4,z:-2.6,r:Math.PI,up:true,pace:1.45}):null;parents=[];const take=q=>{parents.push([q,q.parent,q.visible,q.position.clone(),q.rotation.y,q.ground,q.sh.visible,Object.fromEntries(Object.entries(q.held).map(([k,v])=>[k,v.on]))]);sc.add(q);q.visible=false};
      bodies=[];for(const n of NAMES){const q=K.PEOPLE[n];if(q?.M&&!bodies.includes(q)){take(q);bodies.push(q)}}
      if(p){take(p);if(p.bro)p.bro.visible=false;p.visible=true;p.scale.setScalar(1);p.sh.visible=true;p.position.set(me.x,me.y,me.z);p.fresh();sc.add(K.glow);me.todo=[wait(.5),...down(me),act(()=>{const m=me;if(m.exit)m.todo=exitWay();else if(m.then&&m.want!=='board')resume(m);else goWait()})]}else train.gap=3;
      for(const k of['wait','wait','wait','wait','other','other','other','other','sit','sit','sit'])standing(k);$('ui').style.visibility='hidden';$('me-name').style.display='none';$('note').classList.add('stn');ui.hidden=false;label();size(true);STN.frame(0);STN.frame(.03);K.snd.scape?.on(false);mixer();for(const n of['coming','drive','closing','next'])get(n);await nap(60);ui.focus({preventScroll:true});dark.classList.remove('on');if(!K.snd.on)note('소리를 켜면 안내 방송이 들립니다',6000)}
    catch(e){console.warn('station',e);busy=false;await close();note('승강장을 열지 못했습니다. 거리로 돌아갑니다.',5000);dark.classList.remove('on');return false}
    busy=false;return true}
  async function close(){light(false);if(skyA!==null)K.R.setClearColor(sky0,skyA);skyA=null;if(parents)for(const[q,par,vis,pos,ry,gr,sh,held]of parents){par.add(q);q.visible=vis;q.position.copy(pos);q.rotation.y=ry;q.ground=gr;q.sh.visible=sh;for(const k in q.held)q.held[k].on=!!held[k];q.fresh()}parents=null;K.world.add(K.glow);K.glow.visible=false;
    if(scene){const{S,sc,F}=scene;scene=null;sc.traverse(o=>o.geometry?.dispose());S.dispose();F.dispose()}data=null;me=null;folk=[];bodies=[];try{await back()}catch(e){console.warn(e)}
    STN.on=false;if(ui)ui.hidden=true;$('ui').style.visibility='';$('me-name').style.display='';$('note').classList.remove('stn');if(K.snd.on)K.snd.scape?.on(true);mixer()}
  async function leave(){if(!STN.on||busy)return;shutMenu();busy=true;leaving=true;dark.classList.add('on');K.note('',1);mixer();if(K.snd.AC)hush(.5);await nap(640);await close();busy=false;K.canvas.focus({preventScroll:true});requestAnimationFrame(()=>dark.classList.remove('on'))}
  function size(force){const w=K.main.width,h=K.main.height;if(force||scene.w!==w||scene.h!==h){scene.w=w;scene.h=h;scene.F.size(w,h)}vw=K.vw;vh=K.vh}
  STN.frame=dt=>{if(!scene)return[0,0];size();now+=dt;run+=dt;tickMe();tickTrain(dt);if(!scene)return[0,0];crowdTick(dt);for(const a of[...all()])move(a,dt);
    const{sc,cam,F,S}=scene,g=K.glow;aim(cam);follow(dt);K.INV.identity();K.uTrim.value.set(-200,200,-200,200);K.uEyeW.value.copy(eye);S.U.uEye.value.copy(eye);
    g.visible=!!me&&me.p.visible;if(me){const j=me.p.J[2];v3.set(j.x,me.p.top,j.z).applyMatrix4(me.p.B[2]);me.p.updateMatrix();v3.applyMatrix4(me.p.matrix);g.position.set(v3.x,v3.y+.235+.022*Sn(now*1.7),v3.z);g.material.uniforms.s.value=Math.max(.40,25*frame_().H/view.zoom/vh);g.material.uniforms.al.value=1}
    if((note_+=dt)>.25){note_=0;label()}K.R.info.reset();F.draw(sc,cam);return[K.R.info.render.calls,K.R.info.render.triangles]};
  Object.defineProperties(STN,Object.getOwnPropertyDescriptors({enter,leave,preload,exit,board,walkTo,sit,drink,admire,mount,pick,get train(){return train},get me(){return me},get folk(){return folk},get playing(){return[...playing].map(o=>o.n)},get now(){return now},get busy(){return busy},view,get scene(){return scene}}));
}
