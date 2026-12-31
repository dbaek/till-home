// builds one light figure of the street from a look: the worn pieces become one skin on fifteen bones
import {wearing,colourOf,faceColours,rgb} from './look.js?v=2';
const BASE=new URL('./',import.meta.url).href,files={};
const load=n=>files[n]??=fetch(BASE+'r/'+n+'.json').then(r=>{if(!r.ok)throw Error(n+' '+r.status);return r.json()}).then(j=>{const s=atob(j.data),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);let o=0;
 return{hc:j.hc,J:j.J,parts:j.parts.map(([name,ck,g,mt,nv,ni,lo,sz,ex])=>{const q={name,ck,g,mt,nv,ni,lo,sz,p:new Uint16Array(u.buffer,o,nv*4)};o+=nv*8;q.n=new Int8Array(u.buffer,o,nv*4);o+=nv*4;q.b=new Uint8Array(u.buffer,o,nv*4);o+=nv*4;if(ex){q.w=new Uint8Array(u.buffer,o,nv*4);o+=nv*4}q.i=new Uint16Array(u.buffer,o,ni);o+=ni*2+(ni*2%4);return q})}}).catch(e=>{delete files[n];throw e});
export async function figure(S,THREE){const Q=wearing(S),L=[...Q.body,'head',...(Q.hair?[Q.hair]:[]),...(Q.carry?[Q.carry]:[])],D=Object.fromEntries(await Promise.all(L.map(async k=>[k,await load(k)]))),k=+S.size,sk=D[S.body+'-skin'],hc=sk.hc,O=[0,0,0],P=[];
 // under a skirt the legs begin just above its hem, so that no knee comes through
 const h=sk.J.hips[1],hem={pleat:-.36,midi:-.62}[S.legs],cut=hem&&S.top!=='chima'&&S.top!=='baji'?h+(hem+(S.legs==="midi"?.04:.12))*h/.92:9,below=p=>{const y=i=>p.lo[1]+p.p[i*4+1]/65535*p.sz[1],o=[];for(let i=0;i<p.ni;i+=3)if(Math.min(y(p.i[i]),y(p.i[i+1]),y(p.i[i+2]))<cut)o.push(p.i[i],p.i[i+1],p.i[i+2]);return{...p,i:o,ni:o.length}};
 for(const f of Q.body)for(const p of D[f].parts)P.push([cut<9&&f.endsWith('-bare')?below(p):p,O]);
 if(Q.carry)for(const p of D[Q.carry].parts)if(Q.things.includes(p.name.split(':')[0]))P.push([p,O]);
 for(const p of D.head.parts)if(Q.face.has(p.name))P.push([p,hc]);
 if(Q.hair)for(const p of D[Q.hair].parts)if(p.name.endsWith('~')===!!S.hat)P.push([p,hc]);
 // the headphones for music, in a skin of their own, so that they can be put on and taken off at any time
 const phones=S.phones&&S.hair!=='hijab'?[]:D.head.parts.filter(p=>p.name==='phones:1').map(p=>[p,hc]);let top=0;
 const skin=P=>{let n=0,m=0;for(const[p]of P){n+=p.nv;m+=p.ni}
 const pos=new Float32Array(n*3),nor=new Int8Array(n*4),tint=new Uint8Array(n*4),bone=new Uint8Array(n*4),grp=new Uint8Array(n),idx=new(n>65535?Uint32Array:Uint16Array)(m),enc=v=>Math.round(255*Math.pow(Math.max(0,Math.min(1,v)),1/2.2));let a=0,b=0;
 for(const[p,o]of P){const C=p.w?faceColours(S,p.w):null,c=rgb(colourOf(S,p.ck)).map(enc);for(let i=0;i<p.nv;i++){const q=a+i;for(let j=0;j<3;j++){pos[q*3+j]=(p.lo[j]+p.p[i*4+j]/65535*p.sz[j]+o[j])*k;nor[q*4+j]=p.n[i*4+j];tint[q*4+j]=C?enc(C[i*3+j]):c[j]}tint[q*4+3]=p.n[i*4+3]*2;bone.set(p.b.subarray(i*4,i*4+4),q*4);grp[q]=p.g+112;if(o===hc)top=Math.max(top,pos[q*3+1])}
  for(let i=0;i<p.ni;i++)idx[b+i]=p.i[i]+a;a+=p.nv;b+=p.ni}
 // every triangle has to face the way its normals point: the street lights a back side from behind, and the figure would turn black at night
 for(let i=0;i<m;i+=3){const A=idx[i],B=idx[i+1],C=idx[i+2],e=j=>pos[B*3+j]-pos[A*3+j],f=j=>pos[C*3+j]-pos[A*3+j],w=j=>nor[A*4+j]+nor[B*4+j]+nor[C*4+j];if((e(1)*f(2)-e(2)*f(1))*w(0)+(e(2)*f(0)-e(0)*f(2))*w(1)+(e(0)*f(1)-e(1)*f(0))*w(2)<0){idx[i+1]=C;idx[i+2]=B}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,4,true));g.setAttribute('tint',new THREE.BufferAttribute(tint,4,true));g.setAttribute('bone',new THREE.BufferAttribute(bone,4));g.setAttribute('grp0',new THREE.BufferAttribute(grp,1));g.setIndex(new THREE.BufferAttribute(idx,1));g.sk=new THREE.Vector3(...rgb(S.skin));return g};
 const g=skin(P),t_=top,phones_=phones.length?skin(phones):null;top=t_;
 const J={};for(const q in sk.J)J[q]=/^(pa|fg)/.test(q)?sk.J[q]:sk.J[q].map(v=>v*k);
 return{g,phones:phones_,m:{J,l:{},top,kind:S.top==='chima'?'chima':['pleat','midi'].includes(S.legs)?'skirt':'pants',lay:!S.over||S.top==='chima'||S.top==='baji'?0:['puff','longpuff','wool','duffle'].includes(S.over)?2:1,tris:g.index.count/3}}}
