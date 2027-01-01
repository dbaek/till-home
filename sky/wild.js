// Insects and geese, from recordings. Crickets lie under spring and autumn nights as one long carpet, clearest late at night when the street is quiet;
// on summer nights the cicadas go on, softly and with pauses; on autumn evenings geese call while they cross the sky.
// When Santa passes, his sleigh bells go by from left to right, and he laughs once or twice: recordings as well, past the filter of the others so that the bells stay bells.
// The carpet is woven from overlapping pieces of the recording, each from another place and at a slightly other speed, so no loop is heard.
const BELLS=1.8,HO=.55,R0=Math.random,cl01=v=>Math.max(0,Math.min(1,v)),mid=(a,b)=>a+(b-a)*R0();
export function wild(AC,to,open=to){
  const held={},file=f=>held[f]||={b:null,no:false,p:fetch('snd/'+f+'.mp3').then(r=>{if(!r.ok)throw Error(f+' '+r.status);return r.arrayBuffer()}).then(a=>new Promise((y,n)=>AC.decodeAudioData(a,y,n))).then(b=>{held[f].b=b}).catch(e=>{held[f].no=true;console.warn(e)})};
  const gain=()=>{const g=AC.createGain();g.gain.value=0;g.connect(to);return g};
  const piece=(b,dst,len,fade,pan,rate,off,k=1)=>{const t=AC.currentTime+.05,s=AC.createBufferSource(),v=AC.createGain(),p=AC.createStereoPanner();s.buffer=b;s.playbackRate.value=rate;p.pan.value=pan;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(k,t+fade);v.gain.setValueAtTime(k,t+len-fade);v.gain.linearRampToValueAtTime(0,t+len);s.connect(v);v.connect(p);p.connect(dst);s.start(t,off);s.stop(t+len+.05);s.onended=()=>p.disconnect();return t+len};
  // name, pause between pieces (negative: they overlap)
  const carpet=(f,len,fade,rest,rates)=>{const g=gain();let next=0,side=1,last=-99;return(v,tc)=>{const t=AC.currentTime;g.gain.setTargetAtTime(v,t,tc);if(v<.004){if(g.gain.value<.004)next=0;return}const h=file(f);if(!h.b||t<next)return;
    const r=mid(...rates),l=Math.min(mid(...len),h.b.duration/r-.2),room=Math.max(0,h.b.duration-l*r-.1);let off=R0()*room;if(Math.abs(off-last)<room*.3)off=(off+room*.5)%(room||1);last=off;side=-side;next=piece(h.b,g,l,fade,side*mid(.15,.45),r,off,mid(.8,1))+mid(...rest)}};
  const near_=carpet('cricket',[17,25],5,[-6,-5],[.97,1.03]),far_=carpet('cricket',[19,27],6,[-7,-6],[.86,.91]),cic=carpet('cicada',[14,24],5,[2,9],[.90,.97]);
  let call=0;const gg=gain();
  // Santa: n is the number of the flight, x where he is, -1 to 1 across the picture. Two laughs in turn; the bells are laid over one another from uneven pieces
  let trip=0,ring=0,ho=[],turn=R0()<.5?0:1;const sg=AC.createGain(),sp=AC.createStereoPanner();sg.gain.value=0;sg.connect(sp);sp.connect(open);
  const LAUGH=['santa-1','santa-2'],santa=(q,s,T)=>{if(s.sea[3]>.5&&s.snow>.4&&(s.still||0)>.3)for(const f of['sleigh',...LAUGH])file(f);
    const near=q?Math.max(0,1-Math.abs(q.x)/1.35):0,far=1-.45*cl01((s.zoom-1)/2);sg.gain.setTargetAtTime(near**1.4*far,T,.5);if(!q)return;sp.pan.setTargetAtTime(Math.max(-.75,Math.min(.75,q.x*.75)),T,.3);
    if(q.n!==trip){trip=q.n;ho=[mid(-.45,-.1)];if(R0()<.55)ho.push(mid(.4,.7));ho=ho.filter(x=>x>q.x-.1)}
    const b=held.sleigh?.b;if(b&&T>ring){const l=Math.min(mid(3.5,7.5),b.duration-.2);ring=piece(b,sg,l,.7,0,mid(.96,1.04),R0()*Math.max(0,b.duration-l*1.04-.1),BELLS*mid(.55,1))-.7+(R0()<.25?mid(.2,.9):0)}
    if(ho.length&&q.x>ho[0]){const h=held[LAUGH[turn]]?.b;ho.shift();if(h){turn=1-turn;piece(h,sg,h.duration,.02,0,1,0,HO)}}};
  return s=>{const T=AC.currentTime;santa(s.santa,s,T);const [spring,summer,autumn]=s.sea,dry=cl01(1-s.rain*4)*cl01(1-s.snow*4)*(1-.4*s.fog),n=s.dark*dry,late=s.still||0,zoom=1-.25*cl01((s.zoom-1)/2);
    near_(.54*n*zoom*(autumn*(1.15+1.05*late)+spring*(.80+.95*late)+summer*(.45+.10*late)),1.5);far_(.54*n*(autumn*(.55+.60*late)+spring*(.55+.55*late)+summer*.20),1.5);
    cic(n*summer*(1.05-.35*late),2);
    const q=s.geese;gg.gain.setTargetAtTime(q?1.9:0,T,.6);if(s.sea[2]>.5&&s.h>16&&s.h<20)file('geese');if(q&&T>call){const h=held['geese'];if(h?.b){const l=Math.min(mid(3,6),h.b.duration-.1);call=piece(h.b,gg,l,.5,Math.max(-.7,Math.min(.7,q.x*.6)),mid(.96,1.03),R0()*Math.max(0,h.b.duration-l-.1),.25+.75*q.k)+mid(-.8,1.4)}}}}
