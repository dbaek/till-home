// Talking to anybody in the street. A tap on a person: they stop as soon as they are off the road, the own character walks up, both bow a little,
// take turns to speak, and part with a wave. Friends who stand with them listen. While they talk the other one has a.talk={t,me,on,pose}.
export default function(K){const{add,go1,act,do_,stay,mid,agents,PEOPLE,scr,snap,wrap,chat,ease_,cat,DX,LEN}=K,V=K.cam.position.constructor,r0=new V(),r1=new V(),{sin,atan2,abs,min,max,PI}=Math;
  let TALK=null;const hush=()=>{if(TALK)for(const q of TALK.l)if(q.talk?.t===TALK)q.talk=null;TALK=null},room=b=>['roof','cafe','shop'].includes(b.free)?b.free:null,body=b=>PEOPLE[b.wn||b.n],
    open_=b=>b!==K.a&&b.on&&!b.st&&!!body(b)?.visible&&(b.free?b.free==='roof'||b.free==='shop'||b.free==='cafe'&&(b.n==='barista'||b.here):abs(b.x)<19.5&&(b.z>-11.45||b.x>2.5&&b.x<5.05)&&b.z>-25.5&&b.z<1),
    box=b=>{const p=body(b),P=p.position,[x,y1]=scr(P.x,P.y,P.z),[,y0]=scr(P.x,P.y+(p.M.sit>.5?1.35:p.J[2].y+.26),P.z),h=abs(y1-y0),r=max(10,h*.18);return{x0:x-r,x1:x+r,y0:min(y0,y1),y1:max(y0,y1)}};
  // whom does the finger mean? Nobody behind the bus, and 모네 comes before the people around her
  const whom=q=>{if(!K.a)return null;if(cat.visible){const[cx,cy]=scr(cat.position.x,cat.position.y+.2,cat.position.z);if(LEN(q.x-cx,q.y-cy)<20)return null}
    r0.set(q.x/K.vw*2-1,1-q.y/K.vh*2,-1);r1.copy(r0);r1.z=1;r0.unproject(K.cam).applyMatrix4(K.INV);r1.unproject(K.cam).applyMatrix4(K.INV).sub(r0);const t=(-6-r0.z)/r1.z,bus=K.bus,hid=bus.visible&&abs(r0.x+r1.x*t-bus.position.x)<3.6&&r0.y+r1.y*t<3;
    let best=null,bd=1e9;for(const b of agents){if(!open_(b)||hid&&b.z<-7.6||b.z<-9.5&&abs(b.x-1.3)<.7)continue;const f=box(b);if(q.x<f.x0||q.x>f.x1||q.y<f.y0-5||q.y>f.y1+5)continue;const d=abs(q.x-(f.x0+f.x1)/2)-b.z*.6;if(d<bd){bd=d;best=b}}return best};
  // a step in front of them where there is room, better on the side one comes from
  const beside=b=>{const a=K.a,g=atan2(a.x-b.x,a.z-b.z);let bs=1e9,at=null;for(const R of[.94,1.12])for(let i=0;i<16;i++){const o=i*PI/8,x=b.x+sin(g+o)*R,z=b.z+Math.cos(g+o)*R,[u,v]=snap(x,z),off=LEN(u-x,v-z);if(off>.10||(z<-4.9)!==(b.z<-4.9))continue;let c=off*3+(R>1?.35:0)+.30*abs(wrap(g+o-b.r))+.22*min(o,PI*2-o);for(const m of agents)if(m!==a&&m!==b&&m.on&&!m.mv)c+=max(0,.78-LEN(m.x-u,m.z-v))*6;for(const f of K.FIX){const k=max(0,min(1,((f[0]-u)*(b.x-u)+(f[1]-v)*(b.z-v))/(R*R))),d=LEN(u+(b.x-u)*k-f[0],v+(b.z-v)*k-f[1]);if(d<f[2]+.08)c+=1.2}if(c<bs){bs=c;at=[u,v]}}return at||snap(b.x+.8,b.z<-4.9?-9:-.6)};
  // one of them: wait, a small bow, talk in turns, a wave or a bow at the end. i 0 the own character, 1 the other, 2 a friend who listens
  const words=(p,t,i,o)=>{const w=p.w,q=o===K.a?K.p:body(o);if(!q)return;const sit=p.M.sit>.5,y=q.position.y+(q.M.sit>.5?1.05:q.J[2].y+.10),u=K.now-t.t0,z=t.end-K.now;p.gaze(o.x,y,o.z);if(!t.t0)return;
    const bow=k=>{const g=sin(PI*min(1,max(0,k)));w.pitch+=.30*g;if(!sit)w.lean+=.22*g},l=.35+i*.35;if(u<l)return;if(u<l+1.4){bow((u-l)/1.4);return}
    if(z<1.7){if(i===0||sit)w.H[1]={at:[.27+.045*sin(u*11),1.36,.20],d:[.10*sin(u*11),1,.12],n:[0,.05,1],e:[.7,-.9,-.1],v:8};else bow((1.5-z)/1.3);return}
    chat(p,'me',i,o.x,y,o.z)};
  K.DOES.metalk=(p,t,a)=>{if(TALK)words(p,TALK,0,TALK.b)};
  const begin=b=>{hush();const me=K.a,l=[b,...agents.filter(o=>o!==me&&o!==b&&o.on&&(o.n===b.pal||o.n===b.life?.mate||b.n===o.life?.mate)&&LEN(o.x-b.x,o.z-b.z)<1.7)],t=TALK={b,l,me,from:K.now,t0:0,end:0,mark:act(()=>{})};
    const pose=(p,c)=>{ease_(p,c);if(TALK===t&&K.a===me)words(p,t,c===b?1:2,me)};for(const q of l)q.talk={t,me,on:false,pose};return t};
  const meet=(b,t,way)=>{const a=K.a,alive=()=>TALK===t&&b.on&&!!b.talk,to=()=>atan2(b.x-a.x,b.z-a.z),wait=f=>Object.defineProperty({til:()=>!alive()||f()},'face',{get:to});
    return[...(room(b)?[]:[wait(()=>b.talk.on)]),...way,wait(()=>abs(wrap(to()-a.r))<.35),act(()=>{if(!alive())return;if(LEN(b.x-a.x,b.z-a.z)>1.9){hush();return}t.t0=K.now;t.end=K.now+mid(20,30);a.act='metalk';a.t0=K.now}),wait(()=>K.now>t.end),t.mark,act(()=>{if(TALK===t)hush();a.act=null}),stay(.7)]};
  const IN=[go1(7.95,-12.35),go1(9.5,-12.4)],SEAT={cafe0:[go1(10.3,-13.85),{go:[10.72,-13.78]}],cafe1:[go1(9.0,-13.9),{go:[7.78,-13.92]}],cafe2:[{go:[9.02,-13.88]}],cafe3:[go1(7.75,-13.95),{go:[6.0,-13.78]}],barista:[go1(9.5,-14.2),{go:[9.55,-14.85]}]},
    CUT={cafe:b=>[...IN,go1(9.5,-13.8),...SEAT[b.n].map(q=>({...q}))],shop:()=>[go1(DX,-12.1),{go:[.42,-12.42]}],roof:b=>[{go:null,at:()=>[b.x+(b.x>9?-.85:.85),min(-12.7,b.z-.25)]}]};
  add({kind:'talk',title:'이야기하기',hit:q=>{const b=whom(q);return b&&{b}},frame:t=>t.b.on&&body(t.b)?.visible?box(t.b):null,closed:()=>null,far:t=>t.b.z<-4.9,spot:t=>[t.b.x,t.b.z],
    // in the same room already, or already talking
    within:t=>{const r=room(t.b),a=K.a;if(!r||a.in_!==r&&!(r==='roof'&&a.in_==='cafe'))return null;const T=begin(t.b),up=a.in_!==r;return meet(t.b,T,[...(r==='roof'&&!up?[]:r==='shop'?[]:K.leave_().slice(0,-3)),...(up?[...IN,go1(9.4,-13.9),...K.UPSTAIRS]:[]),...CUT[r](t.b)])},
    steps:t=>{const b=t.b,r=room(b),T=begin(b);return meet(b,T,!r?[{go:null,at:()=>beside(b)}]:r==='shop'?[go1(DX,-10.5),K.inside_('shop'),...CUT.shop()]:[go1(7.95,-10.7),K.inside_('cafe'),...(r==='roof'?[...IN,go1(9.4,-13.9),...K.UPSTAIRS]:[]),...CUT[r](b)])},
    tick:()=>{const t=TALK;if(t&&(K.a!==t.me||!K.a.list.includes(t.mark)||!t.t0&&K.now-t.from>90||t.t0&&LEN(t.me.x-t.b.x,t.me.z-t.b.z)>2.6))hush()}})}
