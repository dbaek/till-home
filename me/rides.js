// Village bus, bicycle, taxi and underground for the own character. See README.md in this folder.
export default function(K){const{THREE,BACK,go1,act,stay,til,do_,rest_,add,has,scr,corners,groundY,BX,BZ,T,DOOR,CARS5,LANES,RIDES,UBK,DOES,mind,LEN,SG,limit}=K,Sn=Math.sin,Cs=Math.cos,HP=Math.PI/2;
  // English words, for the version of the page that knows K.en
  K.en?.({'마을버스 411':'Village bus 411','버스 타기':'Take the bus','이번 정류장에서 내리기':'Get off at this stop','마을버스가 끊겼습니다. 새벽 5시부터 밤 12시 사이로 바꾸면 탈 수 있습니다.':'No buses now. Set the clock between 5:00 and midnight to ride.','버스를 기다리는 중입니다':'Waiting for the bus','한 바퀴 돌고 이 정류장에 다시 내려 드립니다':'One round, then back to this stop',
    '택시':'Taxi','택시 부르기':'Call a taxi','택시를 부르는 중입니다':'Calling a taxi','동네를 한 바퀴 돌고 내려 드립니다':'A drive around the block, then back here','길가':'Roadside','여기로 걷기':'Walk here','자전거':'Bicycle','자전거 타기':'Ride the bicycle','시온 자전거':'Sion Bicycles','자전거 가게가 문을 닫았습니다. 낮이나 퇴근길로 바꾸면 탈 수 있습니다.':'The bicycle shop is closed. Set the time to noon or evening to ride.','지하철 경복궁역':'Gyeongbokgung Station',
    '지하철이 끊겼습니다. 새벽 5시 반부터 밤 12시 사이로 바꾸면 탈 수 있습니다.':'No trains now. Set the clock between 5:30 and midnight to go down.','정류장에 내린 다음 갑니다':'Will go after getting off at the stop','택시에서 내린 다음 갑니다':'Will go after getting out of the taxi','자전거를 세워 두고 갑니다':'Will go after parking the bicycle'});
  const ease=u=>{u=limit(u,0,1);return u*u*(3-2*u)},turn=(a,b,u)=>{let d=(b-a)%6.28318;if(d>3.14159)d-=6.28318;if(d<-3.14159)d+=6.28318;return a+d*u},busT=()=>((K.clock%T)+T)%T;
  // what is going on: k 'bus' | 'bike' | 'taxi', st the part of the ride, t0 its beginning
  let R=null;const start=k=>act(()=>{R={k,a:K.a,st:'wait',t0:K.now}}),part=s=>act(()=>{if(R){R.st=s;R.t0=K.now}}),age=()=>R?K.now-R.t0:0;
  // the ride carries the walker: no steps, no steering, no umbrella, no way finder
  const put=(x,z,r,y)=>{const a=K.a;a.x=x;a.z=z;a.r=r;a.sp=a.hw=a.vx=a.vz=0;a.free='ride';a.in_='ride';if(y!==undefined)a.y0=y},hide=act(()=>{K.a.on=false}),
    show=(x,z,r,y)=>act(()=>{const a=K.a;Object.assign(a,{x,z,r,sp:0,hw:0,vx:0,vz:0,on:true,jump:1,y0:y})}),
    foot=act(()=>{const a=K.a;a.pace=1.3;a.free='ride';a.in_=null;a.y0=undefined}),off=act(()=>{const a=K.a;a.in_=null;a.free=undefined;a.y0=undefined;R=null});
  const seated=(p,seat,z=.40,y=.08)=>{const w=p.w,k=p.k;w.sit=1;w.seat=seat;w.still=1;w.feet=[-1,1].map(s=>[s*.10*k,y,z*k,0])},lap=(w,i,y=.60)=>{const s=SG[i];w.H[i]={m:1,at:[s*.09,y,.27],d:[-s*.62,-.18,.76],n:[0,-1,.05],e:[s*.8,-.4,-.5]}};

  // ---------- the village bus: wait at the stop, get on, one round, get off at the same stop ----------
  // sits a little lower than a real seat, so that head and shoulders show through the windows from above
  const SEAT=[.25,-.42],busOn=()=>K.crowd.bus&&K.bus.visible,out=[DOOR,-7.45],
    ride=()=>[hide,tap('card-in',0,mid(1.1,2.1)),part('in'),stay(1.0),
      til(()=>{const t=busT(),b=K.bus;if(!R||!K.crowd.bus)return true;const y=.34;put(b.position.x+SEAT[0],BZ+SEAT[1],-HP,y);if(R.st==='in'){if(!b.visible||t>29)R.st='away';else if(!K.a.on){K.a.on=true;K.a.jump=1;K.a.act='mebus';K.a.t0=K.now}}else{if(b.visible&&t>6.2&&t<13.9&&!K.a.on){K.a.on=true;K.a.jump=1;K.a.act='mebus';K.a.t0=K.now}if(t>=14&&t<20)return true}if(!b.visible||t>28.9)K.a.on=false;return false}),
      ...getOff()],
    getOff=()=>[act(()=>{K.a.on=false;K.a.act=null;K.a.x=out[0];K.a.z=out[1]}),tap('card-out',mid(0,.3),mid(1.1,2.1),mid(1.0,2.3)),stay(.9),show(...out,BACK,0),part('out'),foot,go1(DOOR+.12,-8.3),go1(.1,-9.0),off,{go:[.6,-9.3]},stay(.5,.2)];
  const BUS={title:'마을버스 411',closed:()=>K.crowd.bus?null:'마을버스가 끊겼습니다. 새벽 5시부터 밤 12시 사이로 바꾸면 탈 수 있습니다.',far:true,spot:()=>[-.35,-8.45],menu:()=>R?.k==='bus'&&R.st!=='wait'?[{icon:'bus',label:'이번 정류장에서 내리기',how:'off'}]:[{icon:'bus',label:'버스 타기',how:'ride'}],
    within:()=>R?.k==='bus'&&R.st!=='wait'?finish():null,
    steps:()=>[go1(.4,-9.2),{go:[-.35,-8.45]},start('bus'),act(()=>{const t=busT();if(!(t>13&&t<18))K.note('버스를 기다리는 중입니다',3500)}),do_('mebuswait'),til(()=>{const t=busT();return busOn()&&t>14.6&&t<16.8},0),rest_,act(()=>{K.a.free='ride';K.a.pace=.85}),tap('card-in',mid(.5,1.2)),go1(...out),act(()=>K.note('한 바퀴 돌고 이 정류장에 다시 내려 드립니다',5000)),...ride()]};
  // cards held to the reader: the own one and those of others getting on or off, two or three in all, never at an even pace. A list of pauses; the last one only every other time
  const mid=(a,b)=>a+(b-a)*Math.random(),CARDS=[],GAP=.95,tap=(f,...w)=>act(()=>{let t=Math.max(K.clock,(CARDS[CARDS.length-1]?.t??RIDES.last??-9)+GAP);w.forEach((s,i)=>{if(i&&i===w.length-1&&Math.random()<.5)return;t=i?t+s:Math.max(t,K.clock+s);CARDS.push({f,t})})});
  const covered=q=>{const in_=(c)=>q.x>c.x0&&q.x<c.x1&&q.y>c.y0&&q.y<c.y1;return in_(corners(.9,-10.6,-5.2,0,2.95))||K.STALL.on&&in_(corners(-.75,7.6,11.35,.1,2.45))},within_=(q,c,m=0)=>q.x>c.x0-m&&q.x<c.x1+m&&q.y>c.y0-m&&q.y<c.y1+m;
  const busBox=()=>corners(BZ+1,K.bus.position.x-3.45,K.bus.position.x+3.45,-.1,2.75);
  add({kind:'busstop',...BUS,front:[-8.5,-4.45,-3.35,0,2.75]});
  add({kind:'bus',...BUS,on:()=>K.bus.visible,hit:q=>within_(q,busBox())&&!covered(q)&&!taxiAt(q),frame:busBox});
  DOES.mebuswait=(p,t)=>mind(p,'mebuswait',{road:{t:[2,4],f:(w,u,q,p)=>{w.lean=.07;p.gaze(p.position.x+12,1.4,-5.4)},to:[[2,'ease'],[1.4,'read']]},ease:{t:[3,6],f:(w,u,q,p)=>{if(q.a<.5)K.follow(p,q);else{w.yaw=(q.b-.5)*1.2;w.pitch=.05}},to:[[2,'road'],[1,'read']]},read:{t:[4,8],f:(w,u,q,p)=>{w.pitch=.5;p.use('phone',1,PH(.060,1.245))},to:'road'}},K.clock);
  const PH=(x,y,z=.30)=>({at:[x,y,z],d:[-.42,.72,.48],n:[-.10,.55,-.82],e:[.42,-.9,-.35]});
  // in the seat, looking out at the street or ahead
  const WINDOW={out:{t:[4,8],f:(w,u,q,p)=>p.gaze(p.position.x-3+q.a*4,1.2,2),to:[[2,'out'],[1,'on']]},on:{t:[2.5,5],f:(w,u,q)=>{w.yaw=(q.a-.5)*.5;w.pitch=.03},to:'out'}};
  DOES.mebus=p=>{mind(p,'mebus',WINDOW,K.clock);seated(p,.435+.088*p.k);lap(p.w,0);lap(p.w,1);p.w.lean=-.07};

  // ---------- the taxi: called with the phone, comes along our side of the street, brings the walker back a little later ----------
  const TX=-.75,TZ=-3.85,PULL=-3.44,cab=K.CARV.make('sedan','#c24a10',{dir:1,taxi:1,met:.35,z:TZ});Object.assign(cab,{mine:true,big:false,on:false,s:0,v:0,top:8,hold:null});CARS5.mycab=cab;LANES[0].l.push(cab);{const q=K.CARV.KIND.sedan;K.boxShadow(cab,q[0]/2-.1,q[1]-.03,q[2])}
  const REAR=-.60,door=()=>[cab.position.x+REAR,-2.36],come=()=>{const l=LANES[0].l.filter(c=>c.on);if(cab.on)return false;if(l.some(c=>c.s-c.len/2<-24.5)){LANES[0].keep=true;return false}LANES[0].keep=false;Object.assign(cab,{on:true,s:-31.5,v:6.5,top:8,hold:TX});return true},stopped=()=>cab.on&&cab.v<.12&&Math.abs(cab.s-TX)<.12,
    inCab=()=>put(cab.position.x+REAR,cab.position.z+.33,HP,-.12+.24);
  const cabRide=()=>[hide,part('in'),stay(.7),act(()=>{inCab();K.a.on=true;K.a.jump=1;K.a.act='mecab';K.a.t0=K.now}),
      til(()=>{if(!R||!cab.on)return true;inCab();if(age()>1.9)cab.hold=null;return false}),
      act(()=>{K.a.on=false;K.a.act=null;if(R){R.st='away';R.t0=K.now}}),til(()=>!R||cab.on&&cab.hold===TX||age()>7&&come()||age()>40),
      til(()=>{if(!R||!cab.on)return true;inCab();if(!K.a.on&&cab.position.x<0){K.a.on=true;K.a.jump=1;K.a.act='mecab';K.a.t0=K.now}return stopped()}),stay(.01),...cabOut()],
    cabOut=()=>[til(()=>{if(R&&cab.on)inCab();if(!R||age()<0)return true;R.w??=K.now;return K.now-R.w>1.1}),act(()=>{K.a.on=false;K.a.act=null;K.a.x=TX+REAR;K.a.z=-2.36}),stay(.6),show(TX+REAR,-2.36,0,-.12),part('out'),foot,act(()=>{K.a.y0=0}),{go:[TX+REAR,-1.3]},act(()=>{cab.hold=null}),off,stay(1.2,-.4)];
  const TAXI={title:'택시',far:false,spot:()=>[TX+REAR,-1.3],within:()=>R?.k==='taxi'&&R.st!=='wait'?finish():null,menu:()=>R?.k==='taxi'?null:[{icon:'taxi',label:'택시 부르기',how:'call'}],
    steps:()=>[{go:[TX+REAR,-1.3]},start('taxi'),act(()=>K.note('택시를 부르는 중입니다',3500)),do_('metaxicall'),stay(5.5,.15),til(()=>come()||cab.on,.15),part('wait'),do_('mehail'),til(()=>{if(!cab.on)come();return stopped()},BACK),rest_,foot,act(()=>{K.a.y0=-.12;K.a.pace=1.15}),{go:null,at:door},stay(.35,BACK),act(()=>K.note('동네를 한 바퀴 돌고 내려 드립니다',5000)),...cabRide()]};
  const cabs=()=>Object.values(CARS5).filter(c=>c.on&&(c===cab||c===CARS5.taxi)),cabBox=c=>corners(c.position.z+.85,c.position.x-2.4,c.position.x+2.4,-.1,1.55),taxiAt=q=>cabs().find(c=>within_(q,cabBox(c),4)&&!covered(q));
  add({kind:'taxi',...TAXI,hit:q=>!!taxiAt(q),frame:()=>{const c=cabs().sort((a,b)=>Math.abs(a.position.x)-Math.abs(b.position.x))[0];return c?cabBox(c):null},mine:()=>R?.k==='taxi'?[]:[{icon:'taxi',label:'택시 부르기',go:()=>K.send({kind:'taxi',how:'call'})}]});
  // the roadside in front of the station: the same, or simply walk there
  const r0=new THREE.Vector3(),r1=new THREE.Vector3(),road=q=>{r0.set(q.x/K.vw*2-1,1-q.y/K.vh*2,-1).unproject(K.cam).applyMatrix4(K.INV);r1.set(q.x/K.vw*2-1,1-q.y/K.vh*2,1).unproject(K.cam).applyMatrix4(K.INV).sub(r0);if(r1.y>-1e-6)return null;const g=-r0.y/r1.y,x=r0.x+r1.x*g,z=r0.z+r1.z*g;return z>-4.9&&z<-2.2&&x>-13&&x<15&&(x<3.4||x>6.1)?[x,z]:null};
  const person=q=>{for(const n in K.PEOPLE){const o=K.PEOPLE[n];if(!o.visible||n==='me')continue;const[x,y]=scr(o.position.x,o.position.y+.85,o.position.z),[,y1]=scr(o.position.x,o.position.y+1.7,o.position.z);if(Math.abs(q.x-x)<Math.abs(y-y1)*.5&&Math.abs(q.y-y)<Math.abs(y-y1)*1.15)return true}return false};
  add({kind:'roadside',...TAXI,title:'길가',hit:q=>{if(covered(q)||taxiAt(q)||person(q)||K.bus.visible&&within_(q,busBox()))return false;const g=road(q);return g?{g}:false},frame:t=>t.g?corners(t.g[1],t.g[0]-.4,t.g[0]+.4,0,.1):null,menu:t=>R?.k==='taxi'?null:[{icon:'taxi',label:'택시 부르기',how:'call'},{icon:'walk',label:'여기로 걷기',go:()=>K.send({at:K.snap(t.g[0],-1.2)})}]});
  const TAP={type:{t:[2.4,4],f:(w,u,q,p)=>{w.pitch=.54;p.use('phone',1,PH(.035,1.235));w.H[0]={at:[-.035+.010*Sn(u*9),1.215+.006*Sn(u*13),.315],d:[.45,.62,.55],n:[.2,.3,-.9],e:[-.45,-.9,-.35]}},to:'look'},look:{t:[1,1.6],f:(w,u,q,p)=>{w.pitch=.5;p.use('phone',1,PH(.06,1.245))},to:'type'}};
  DOES.metaxicall=p=>mind(p,'metaxicall',TAP,K.clock);
  // the cab comes from the left: the arm goes up once it can be seen
  DOES.mehail=(p,t)=>{const w=p.w,near_=cab.on&&cab.position.x>-17&&cab.position.x<TX-3;p.gaze(cab.on?cab.position.x:-12,1.1,cab.on?cab.position.z:-4);if(near_)w.H[1]={at:[.30,1.62+.03*Sn(K.clock*5),.26],d:[.15,.95,.25],n:[0,-.2,1],e:[.9,-.4,0]};else if(!cab.on)p.use('phone',1,PH(.06,1.245))};
  DOES.mecab=p=>{mind(p,'mecab',WINDOW,K.clock);seated(p,.27,.42,.07);lap(p.w,0,.46);lap(p.w,1,.46);p.w.lean=-.16;p.w.yaw*=.8};

  // ---------- two bicycles to ride: the pink one in the lane beside the café and one in front of the bicycle shop ----------
  const Hub=[0,.33,-.47],Fr=[0,.33,.60],Bb=[0,.29,.10],St=[0,.80,-.06],wg=K.wheelG(.335,.034,0,0,1);
  const model=C=>{const G=new THREE.Group(),f=(a,b,r=.017,k=C)=>[K.rodG(a,b,r),k];K.world.add(G);G.visible=false;
  G.add(new THREE.Mesh(K.join([f(Bb,St),f(Bb,[0,.62,.52]),f([0,.72,-.04],[0,.76,.47]),f(Hub,Bb,.012),f([.04,.33,-.47],[.02,.70,-.05],.010),f([-.04,.33,-.47],[-.02,.70,-.05],.010),f(Fr,[0,.62,.52],.015),f([0,.60,.525],[0,.86,.44],.018,C),f([0,.86,.44],[0,1.0,.50],.013,'#b8bcc0'),f([-.27,1.005,.50],[.27,1.005,.50],.012,'#b8bcc0'),f([.18,1.005,.505],[.28,1.005,.495],.018,'#1a1a1c'),f([-.18,1.005,.505],[-.28,1.005,.495],.018,'#1a1a1c'),
    [K.Bx(.15,.05,.25),'#1c1a1a',K.TF(0,.835,-.07)],[K.Cy(.012,.12,8),'#b8bcc0',K.TF(0,.78,-.06)],[new THREE.SphereGeometry(.035,10,8),'#fff2c8',K.TF(0,.80,.515)],[K.Bx(.05,.04,.02),'#c01f16',K.TF(0,.70,-.075)]]),K.paint));
  const WH=[Hub,Fr].map(p=>{const g=new THREE.Group(),m=new THREE.Mesh(wg,K.paint);g.rotation.y=-HP;g.position.set(...p);g.add(m);G.add(g);return m}),
    crank=new THREE.Mesh(K.join([[K.Cy(.085,.008,22),'#9a9da0',K.TF(.055,0,0,0,0,1.571)],[K.rodG([.07,0,0],[.07,.165,0],.010),'#8a8d90'],[K.rodG([-.07,0,0],[-.07,-.165,0],.010),'#8a8d90']]),K.paint),ped=[1,-1].map(()=>{const m=new THREE.Mesh(K.join([[K.Bx(.09,.02,.08),'#1a1a1c']]),K.paint);G.add(m);return m});crank.position.set(...Bb);G.add(crank);K.patch(G,.7,1.9,.0);return{G,WH,crank,ped}};
  // two places in the traffic: with the cars on the far side, and along the kerb on ours
  const lane=(d)=>{const g=new THREE.Group();g.position.set(40,-.12,0);return Object.assign(g,{q:{u:{uE:{value:new THREE.Vector2()}}},kind:'me',body:null,mine:true,big:false,dir:d,len:1.8,wheels:[],r:.33,on:false,s:0,v:0,top:4.6,hold:null})},L1=lane(-1),L2=lane(1);
  CARS5.mybikeL=L1;CARS5.mybikeR=L2;LANES[1].l.push(L1);LANES[0].l.push(L2);
  const LZ=-6.95,NZ=-2.74,O={x:0,z:0,r:0,d:0,sp:0,m:0},gy=z=>z>-7.35&&z<-2.6?-.12:z>-7.75&&z<=-7.35?-.12*(z+7.75)/.4:0;
  let Q=null; // the place whose bicycle is out
  const lay=()=>{const{G,WH,crank,ped}=Q.m;G.visible=true;G.position.set(O.x,gy(O.z),O.z);G.rotation.y=O.r;const ph=O.d/.33*.42;WH.forEach(m=>{m.rotation.z=-O.d/.33});crank.rotation.x=ph;ped.forEach((m,i)=>{const s=SG[i],a=ph+(s>0?0:Math.PI);m.position.set(s*.115,Bb[1]+Cs(a)*.165,Bb[2]+Sn(a)*.165)})},
    // on the saddle; m from 0 beside it to 1
    sit=()=>{put(O.x,O.z,O.r,gy(O.z))},side=()=>[O.x-Cs(O.r)*.40+Sn(O.r)*.18,O.z+Sn(O.r)*.40+Cs(O.r)*.18],// back in its place: the pink one is in the pictures there, the other one stands there itself
    home=()=>{if(!Q)return;Object.assign(O,{x:Q.A[0],z:Q.A[1],r:Q.A[2],d:0,m:0,sp:0});lay();if(Q.painted){Q.m.G.visible=false;UBK.value=0}L1.on=L2.on=false;L1.hold=L2.hold=null;Q=null};
  // the ways between the lane beside the café and the road, as points on a bent line
  const bend=(P)=>{const l=[];for(let i=0;i<=60;i++){const u=i/60,v=1-u,q=k=>v*v*v*P[0][k]+3*v*v*u*P[1][k]+3*v*u*u*P[2][k]+u*u*u*P[3][k];l.push([q(0),q(1)])}return l},line=(...l)=>{const o=[l[0]];for(const q of l.slice(1)){const p=o[o.length-1];if(LEN(q[0]-p[0],q[1]-p[1])>.01)o.push(q)}const s=[0];for(let i=1;i<o.length;i++)s.push(s[i-1]+LEN(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]));return{l:o,s,len:s[s.length-1]}},
    at=(W,d)=>{let i=1;while(i<W.s.length-1&&W.s[i]<d)i++;const a=W.l[i-1],b=W.l[i],u=limit((d-W.s[i-1])/(W.s[i]-W.s[i-1]),0,1);return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,Math.atan2(b[0]-a[0],b[1]-a[1])]};
  // a place: A where it stands, B where one gets on, then the bends to the road and back; to and out are the walker's own points
  const place=(q)=>{const x=q.B[0],z=q.B[1];return Object.assign(q,{xo:x-2.76,xi:x+2.64,OUT:line([x,z],...bend([[x,Math.max(z,-9.6)],[x,-7.4],[x-.76,LZ],[x-2.76,LZ]])),IN:line([x+3.24,LZ],...bend([[x+2.64,LZ],[x+.64,LZ],[x,-7.4],[x,Math.max(z,-9.7)]]),[x,z])})},
    LANE=place({kind:'bicycle',painted:true,m:model('#d9607f'),A:[12.82,-12.35,HP],B:[12.36,-12.0,0],to:[12.36,-10.4],by:[12.40,-11.72],out:[[12.40,-11.7],[12.36,-10.4]],end:[12.0,-9.7]}),
    SHOP=place({kind:'shopbike',painted:false,m:model('#2f8a80'),A:[-24.75,-11.25,HP+.12],B:[-24.55,-10.55,0],to:[-24.5,-10.0],by:[-24.55,-10.72],out:[[-24.5,-10.0]],end:[-24.0,-9.7]});
  Q=SHOP;Object.assign(O,{x:SHOP.A[0],z:SHOP.A[1],r:SHOP.A[2]});lay();Q=null;
  // is there room: nobody on this part of the pavement, no car and no bus close behind
  const people=()=>K.agents.some(o=>o!==K.a&&o.on&&o.z<-7.9&&o.z>-10.9&&Math.abs(o.x+(o.vx||0)*1.4-Q.B[0])<1.5&&!(Math.abs(o.x-Q.B[0])>1.2&&Math.sign(o.x-Q.B[0])===Math.sign(o.vx||0))),
    room=()=>{const t=busT(),cars=LANES[1].l.some(c=>c.on&&c!==L1&&c.s+c.len/2>-Q.xo-(age()>10?6:10)&&c.s-c.len/2<-Q.xo+2.2);return!cars&&!(K.crowd.bus&&(Q.xo>0?t>4&&t<10:t>23.5&&t<29.2))};
  let last=0;const step=()=>{const n=K.now,h=limit(n-last,0,.1);last=n;return h};
  // along a bent way; v0 speed at the start, v1 at the end
  const along=(W,v1)=>til(()=>{if(!R)return true;const h=step();if(R.way!==W){R.way=W;R.d=W===Q.IN?limit(Q.xi+.6-O.x,0,.6):0}const left=W.len-R.d;O.sp+=limit((v1<.1?Math.min(2.4,Math.sqrt(2*1.0*Math.max(0,left))+.12):Math.max(2.2,v1*Math.min(1,R.d/W.len+.35)))-O.sp,-2.6*h,1.5*h);const g=Math.min(left,O.sp*h);R.d+=g;O.d+=g;const q=at(W,R.d);O.x=q[0];O.z=q[1];O.r=turn(O.r,q[2],Math.min(1,h*9));lay();sit();return R.d>=W.len-.004}),
    drive=(L,z,done)=>til(()=>{if(!R)return true;step();if(!L.on)return true;const nx=L.dir*L.s,g=Math.max(0,(nx-O.x)*L.dir);O.d+=g<3?g:0;O.x=nx;O.z=z;O.r=L.dir*HP;O.sp=L.v;lay();sit();K.a.on=Math.abs(nx)<31;Q.m.G.visible=K.a.on;return done(L)}),
    join=(L,s,v,hold=null)=>act(()=>{Object.assign(L,{on:true,s,v,hold})}),
    // into the street from the edge: the lane is kept free of new cars until there is room behind the last one, and the bus has the way to itself
    enter=(L,v,hold=null)=>til(()=>{const l=LANES[L===L1?1:0],t=busT();if(!R){l.keep=false;return true}l.keep=true;if(age()<1.6||l.l.some(c=>c.on&&c!==L&&c.s-c.len/2<-26)||L===L1&&K.crowd.bus&&(t>T-4||t<9.5))return false;l.keep=false;Object.assign(L,{on:true,s:-31.5,v,hold});return true});
  const swing=(P,Q,s)=>til(()=>{if(!R)return true;step();const u=ease(age()/s),e=ease(age()/s*1.15);O.x=P[0]+(Q[0]-P[0])*u;O.z=P[1]+(Q[1]-P[1])*u;O.r=turn(P[2],Q[2],u);lay();const q=side();if(R.p){const m=ease(age()/.9);put(R.p[0]+(q[0]-R.p[0])*m,R.p[1]+(q[1]-R.p[1])*m,turn(R.p[2],O.r,m),0)}else put(q[0],q[1],O.r,0);return u>=1}),
    on=(up)=>til(()=>{if(!R)return true;const h=step();O.m=limit(O.m+(up?h:-h)/.95,0,1);const q=side(),m=ease(O.m);lay();put(q[0]+(O.x-q[0])*m,q[1]+(O.z-q[1])*m,O.r,0);return O.m===(up?1:0)});
  const road_=P=>[join(L1,-P.xo,3.4),part('one'),drive(L1,LZ,()=>false),part('gone'),til(()=>!R||age()>1.6),enter(L2,4.2),part('two'),drive(L2,NZ,()=>false),part('gone'),act(()=>{}),enter(L1,4.2,-P.xi),part('three'),
      drive(L1,LZ,L=>{const t=busT();return L.s>-P.xi-.55&&(!people()||K.crowd.bus&&(P.xi>0?t>4&&t<8:t>23&&t<28))}),act(()=>{L1.on=false;K.a.on=true;O.sp=Math.max(1.2,O.sp)}),part('in')],
    park=P=>[along(P.IN,0),part('stand'),on(false),part('back'),act(()=>{if(R)R.p=null;K.a.act='mepush'}),swing([P.B[0],P.B[1],BACK],P.A,1.7),part('out'),act(()=>{home();K.a.act=null;K.a.pace=1.3;K.a.free='ride';K.a.in_=null;K.a.y0=undefined}),...P.out.map(q=>go1(...q)),off,{go:P.end},stay(1,.2)];
  const trip=P=>[go1(...P.to),act(()=>{K.a.free='ride';K.a.pace=1.3}),{go:P.by},stay(.35,BACK),start('bike'),act(()=>{last=K.now;Q=P;Object.assign(O,{x:P.A[0],z:P.A[1],r:P.A[2],d:0,m:0,sp:0});if(P.painted)UBK.value=1;lay();R.p=[K.a.x,K.a.z,K.a.r]}),part('push'),do_('mepush'),swing(P.A,P.B,1.9),do_('mebike'),part('mount'),on(true),part('look'),til(()=>{if(!R)return true;step();lay();sit();return room()&&!people()}),part('way'),act(()=>{O.sp=0}),along(P.OUT,3.4),...road_(P),...park(P)],
    BIKE={menu:()=>[{icon:'bicycle',label:'자전거 타기',how:'ride'}],far:true};
  add({...BIKE,kind:'bicycle',title:'자전거',front:[-12.3,11.75,13.9,-.05,1.3],spot:()=>[12.36,-10.7],on:()=>UBK.value<.5&&K.vp_(),steps:()=>trip(LANE)});
  // the bicycle shop lends one of those standing outside while it is open
  const lent=()=>K.LU.uCyc?K.LU.uCyc.value<.5:K.crowd.h>=10&&K.crowd.h<20;// open and shut together with the shutter of the shop
  add({...BIKE,kind:'shopbike',title:'시온 자전거',front:[-11.2,-26.9,-23.8,-.05,1.15],spot:()=>SHOP.by,on:()=>Q!==SHOP,closed:()=>lent()?null:'자전거 가게가 문을 닫았습니다. 낮이나 퇴근길로 바꾸면 탈 수 있습니다.',steps:()=>trip(SHOP)});
  // both hands on the bar while it is wheeled out and back
  DOES.mepush=p=>{const w=p.w,hx=O.x+Sn(O.r)*.50,hz=O.z+Cs(O.r)*.50,o=.22;for(const i of[0,1]){const s=SG[i];w.H[i]={w:1,at:[hx+Cs(O.r)*o*s*.9,1.03+gy(O.z),hz-Sn(O.r)*o*s*.9],d:[-.5,-.3,.8],n:[0,-1,-.2],e:[s*.6,-.6,-.5]}}w.pitch=.42;w.lean=.16;w.yaw=-.3};
  DOES.mebike=(p,t)=>{const w=p.w,k=p.k,m=ease(O.m),ph=O.d/.33*.42,wait=R?.st==='look'||O.sp<.35&&R&&(R.st==='one'||R.st==='two'||R.st==='three');
    O.down=(O.down??1)+limit((wait||m<1?1:0)-(O.down??1),-.045,.045);const dn=O.down*m;
    w.hip=[(.012*Sn(ph)+.05*dn)*m,(p.J[0].y-.02)*(1-m)+(.955-.02*dn)*m+.10*Sn(Math.PI*m),-.115*m];w.lean=.12+.24*m;w.quick=2;w.side=.02*Sn(ph)*m;
    for(const i of[0,1]){const s=SG[i];w.H[i]=m>.5?{m:1,at:[s*.225,1.035,.475],d:[-s*.12,-.35,.93],n:[0,-.95,-.3],e:[s*.55,-.55,-.6]}:{m:1,at:[s*.225+.40*(1-m),1.035,.475-.18*(1-m)],d:[-s*.12,-.35,.93],n:[0,-.95,-.3],e:[s*.55,-.55,-.6]}}
    // a foot on each pedal; the one on the pavement side is put down while it waits
    w.feet=[-1,1].map((s)=>{const a=ph+(s>0?0:Math.PI),ti=.16+.20*Sn(a),P=[s*.115,Bb[1]+Cs(a)*.165+.012+p.J[5].y+Sn(ti)*.04,Bb[2]+Sn(a)*.165-.085*k,ti],g=s<0?dn:0,S=[s*.10,p.J[5].y,.02,0],D=[s*.27,p.J[5].y,.06,0];let q=P.map((v,j)=>v+(D[j]-v)*g);q=q.map((v,j)=>S[j]+(v-S[j])*m);if(s>0)q[1]+=.38*Sn(Math.PI*m);return q});
    if(wait){w.yaw=.9*Sn(t*.9);w.pitch=.02}else mind(p,'mebike',{on:{t:[3,7],f:(w,u,q)=>{w.pitch=.02+.1*q.a},to:[[1,'side'],[1,'on']]},side:{t:[1,2],f:(w,u,q)=>{w.yaw=(q.a<.5?-1:1)*(.4+.4*q.b)},to:'on'}},K.clock)};

  // ---------- the underground: down the stairs, a while below, up again ----------
  const up=()=>[act(()=>{const a=K.a;Object.assign(a,{x:-10.9,z:.38,r:HP,st:1,on:true,jump:1,sp:0,hw:0})}),go1(-6.9,.38),go1(-6.05,.30),act(()=>{K.a.st=0}),go1(-4.65,-.88)];
  add({kind:'subway',title:'지하철 경복궁역',front:[.9,-10.6,-5.2,-.05,3.0],far:false,spot:()=>[-5.0,-1.1],closed:()=>K.mayAt('sub0',K.crowd.h)?null:'지하철이 끊겼습니다. 새벽 5시 반부터 밤 12시 사이로 바꾸면 탈 수 있습니다.',
    steps:()=>[go1(-4.75,-1.16),go1(-5.8,-.62),act(()=>{K.a.st=-1;K.STN?.preload?.()}),go1(-6.7,-.20),go1(-11.3,-.20),act(()=>{K.a.on=false;K.a.st=0;K.STN?.enter?.()}),stay(.4),til(()=>!K.STN?.busy&&!K.STN?.on),til(()=>!K.agents.some(b=>b!==K.a&&b.on&&b.st===1&&b.x<-9.9),HP),...up(),{go:[-3.3,-.75]},stay(.6,.3)]});

  // ---------- when the next word comes in the middle of a ride ----------
  // what is left of it, from where it is now. The way that follows is worked out from the place where it will get off.
  const finish=()=>{const a=K.a,s=R.st;if(R.k==='bus')return[act(()=>{K.a.act='mebus'}),...ride().slice(4)];
    if(R.k==='taxi'){R.w=undefined;return[act(()=>{K.a.act='mecab'}),...(s==='in'?cabRide().slice(4):cabRide().slice(6))]}
    const act_=act(()=>{K.a.act=s==='push'||s==='back'?'mepush':'mebike'}),P=Q,r=road_(P);
    if(s==='push'||s==='mount'||s==='look')return[act_,...(s==='push'?[]:[part('stand'),on(false)]),part('back'),act(()=>{R.p=null;K.a.act='mepush'}),swing(s==='push'?[O.x,O.z,O.r]:P.B,P.A,1.7),...park(P).slice(6)];
    if(s==='way')return[act_,along(P.OUT,3.4),...r,...park(P)];
    if(s==='one')return[act_,...r.slice(2),...park(P)];
    if(s==='two')return[act_,...r.slice(6),...park(P)];
    if(s==='three')return[act_,...r.slice(11),...park(P)];
    if(s==='in')return[act_,...park(P)];
    return[act_,...(s==='stand'?park(P).slice(2):park(P).slice(5))]};
  const leave=()=>{const a=K.a;if(a.st&&a.x<-6)return[act(()=>{K.a.st=1}),...up().slice(1)];if(!R||R.a!==a)return a.free==='ride'?[go1(...(a.x<0?SHOP:LANE).to),off]:null;
    if(R.st==='out'){const l=R.k==='bus'?[go1(.1,-9.0)]:R.k==='taxi'?[act(()=>{K.a.y0=0}),go1(TX+REAR,-1.25)]:(a.x<0?SHOP:LANE).out.map(q=>go1(...q));a.in_=null;return[act(()=>{K.a.free='ride'}),...l,off]}
    if(R.st==='wait'){const k=R.k,f=a.free;R=null;if(k==='taxi'){cab.hold=null;return f?[act(()=>{K.a.free='ride'}),go1(a.x,-1.25),off]:null}return f?[go1(-.3,-8.8),off]:null}
    K.note(R.k==='bus'?'정류장에 내린 다음 갑니다':R.k==='taxi'?'택시에서 내린 다음 갑니다':'자전거를 세워 두고 갑니다');a.in_=null;a.z=R.k==='taxi'?-1.2:-9;return finish()};
  add({kind:'ride_',on:()=>false,leave,tick:(dt,p,a)=>{
    // sent home, or made anew in the middle of a ride: everything goes back to its place
    if(R&&(!a||R.a!==a)){R=null;cab.hold=null}if(!R&&Q)home();if(!R)for(const l of LANES)l.keep=false;
    if(cab.on){const near_=cab.hold!=null?ease(1-(cab.hold-cab.s)/9):Math.max(0,1-Math.max(0,cab.s-TX)/7),was=cab.position.z;cab.position.z=TZ+(PULL-TZ)*(cab.s>TX+7?0:near_)}
    while(CARDS.length&&K.clock>=CARDS[0].t){const c=CARDS.shift();RIDES.last=c.t;if(p)RIDES.cards.push(c);if(RIDES.cards.length>4)RIDES.cards.shift()}RIDES.bus=R?.k==='bus';
    RIDES.bike=R?.k==='bike'&&Q?.m.G.visible&&O.sp>.4?{x:O.x}:null;const want=!!R&&(R.k==='bike'||R.k==='taxi');if(!want)RIDES.ride=false;else if(!K.bike.visible)RIDES.ride=true;
    if(p&&a?.in_==='ride'){if(R?.k!=='bike'){p.sh.visible=false;if(p.cs)p.cs.visible=false}else p.sh.visible=false}}})}
