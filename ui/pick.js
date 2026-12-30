// What was chosen: a warm line round the thing itself, and its name above it. The same for people, animals, objects and shop fronts.
//   PICK.show({obj, name, h})             anything made of meshes; h is its height, for the place of the name
//   PICK.show({rect:[z,x0,x1,y0,y1], name}) a front in the painted street
//   more: clip:[x0,x1] only this part of obj · ms how long (2800) · soft:true a fainter line without a name, for the mouse passing over
//   PICK.show({box:()=>({x0,y0,x1,y1}), name}) a frame on the screen, in px, when there is nothing better
//   PICK.off()
export function picker({THREE,R,scene,world,cam,wake,scr}){
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,tag=document.createElement('div');tag.id='pick-name';tag.dataset.glass='';tag.setAttribute('role','status');document.body.append(tag);
 const rt=new THREE.WebGLRenderTarget(4,4,{depthTexture:new THREE.DepthTexture(4,4,THREE.UnsignedIntType)});
 const front=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));front.layers.set(1);front.frustumCulled=false;front.visible=false;world.add(front);
 const U={tZ:{value:rt.depthTexture},uV:{value:new THREE.Vector2(1,1)},uR:{value:3},uA:{value:0},uB:{value:new THREE.Vector4()}};
 const ring=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:U,transparent:true,depthTest:false,depthWrite:false,premultipliedAlpha:true,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 v;uniform sampler2D tZ;uniform vec2 uV;uniform float uR,uA;uniform vec4 uB;float on(vec2 p){if(uB.z>0.){vec2 a=abs(v*uV+p-uB.xy)-uB.zw+10.;return step(min(max(a.x,a.y),0.)+length(max(a,0.)),10.);}return step(texture2D(tZ,v+p/uV).r,.99999);}
float round_(float r,float o){float s=0.;for(int i=0;i<16;i++){float a=(float(i)+o)*.3927;s+=on(vec2(cos(a),sin(a))*r);}return s/16.;}
void main(){float in_=(on(vec2(0.))*2.+on(vec2(.5,.5))+on(vec2(-.5,-.5))+on(vec2(.5,-.5))+on(vec2(-.5,.5)))/6.,a=round_(uR*.55,0.),b=round_(uR,.5),far=(round_(uR*2.2,.25)+round_(uR*3.4,.7)+round_(uR*4.8,.1))/3.;
 float line=smoothstep(.02,.22,max(a,b))*(1.-in_),dark=smoothstep(.0,.5,round_(uR*1.7,.3))*(1.-in_)*(1.-line);float g=far*(1.-in_)*.55;
 vec3 c=vec3(1.,.93,.74)*line+vec3(1.,.70,.30)*g*(1.-line)+vec3(1.,.86,.60)*in_*.07;float al=max(line,dark*.30);gl_FragColor=vec4(c,al)*uA;}`}));
 ring.frustumCulled=false;const fs=new THREE.Scene(),fc=new THREE.Camera();fs.add(ring);
 let T=null,t0=0,end=0,lit=[],w0=0,h0=0;const now=()=>performance.now(),v=new THREE.Vector3();
 const unlight=()=>{for(const m of lit)m.layers.disable(1);lit=[]},off=()=>{if(!T)return;unlight();T=null;front.visible=false;tag.classList.remove('on');wake()};
 const same=(a,b)=>a&&b&&a.obj===b.obj&&!a.box&&!b.box&&String(a.rect)===String(b.rect)&&String(a.clip)===String(b.clip);
 function show(o){if(o.soft&&T&&!T.soft)return;if(o.soft&&same(T,o)){end=now()+1e6;return}off();T=o;t0=now();end=t0+(o.soft?1e6:o.ms||2800);if(o.rect){const[z,x0,x1,y0,y1]=o.rect;front.position.set((x0+x1)/2,(y0+y1)/2,z);front.scale.set(x1-x0,y1-y0,1);front.visible=true}
  if(o.name&&!o.soft){tag.textContent=o.name;tag.classList.add('on')}wake(500)}
 // the middle of the upper edge, on the screen
 const crown=()=>{if(T.box){const b=T.box();return b?[(b.x0+b.x1)/2,b.y0]:[0,0]}if(T.rect){const[z,x0,x1,y0,y1]=T.rect;return scr((x0+x1)/2,y1,z)}const p=T.obj.position;return scr(T.clip?(T.clip[0]+T.clip[1])/2:p.x,p.y+(T.h||1.8),p.z)};
 function draw(vw,vh,quiet){if(!T)return;const t=now();if(t>end+260||T.obj&&!T.obj.visible){off();return}const a=Math.min(1,(t-t0)/140)*Math.max(0,Math.min(1,(end+260-t)/260)),k=calm?1:Math.min(1,(t-t0)/420),settle=1-Math.pow(1-k,3);
  if(k<1||t>end)wake(120);
  if(T.obj)T.obj.traverse(m=>{if(m.isMesh&&!m.material.transparent&&!m.layers.isEnabled(1)){m.layers.enable(1);lit.push(m)}});
  const b=T.box?.();if(T.box&&!b){off();return}if(b)U.uB.value.set((b.x0+b.x1)/2,vh-(b.y0+b.y1)/2,(b.x1-b.x0)/2,(b.y1-b.y0)/2);else U.uB.value.set(0,0,0,0);
  // the line stays while a menu about the thing is open
  if(!T.soft&&document.querySelector('.menu'))end=Math.max(end,t+700);
  const W=Math.ceil(vw),H=Math.ceil(vh);if(W!==w0||H!==h0)rt.setSize(w0=W,h0=H);
  const keep=[R.autoClear,scene.matrixWorldAutoUpdate,R.shadowMap.autoUpdate];scene.matrixWorldAutoUpdate=false;front.updateMatrixWorld();cam.layers.set(1);
  if(T.clip){const p=T.obj.position,x0=scr(T.clip[0],0,p.z)[0],x1=scr(T.clip[1],0,p.z)[0];rt.scissor.set(Math.max(0,x0),0,Math.max(1,x1-x0),H);R.setRenderTarget(rt);rt.scissorTest=false;R.setRenderTarget(rt);R.clear();rt.scissorTest=true}else rt.scissorTest=false;
  R.autoClear=true;if(!b){R.setRenderTarget(rt);R.render(scene,cam)}cam.layers.set(0);rt.scissorTest=false;
  U.uV.value.set(vw,vh);U.uR.value=(T.soft?1.8:2.6)+(T.soft?0:9*(1-settle));U.uA.value=a*(T.soft?.62:1);
  R.autoClear=false;R.setRenderTarget(null);R.render(fs,fc);R.autoClear=keep[0];scene.matrixWorldAutoUpdate=keep[1];
  if(quiet){tag.classList.remove('on');return}if(T.name&&!T.soft){tag.classList.toggle('on',t<end);const[x,y]=crown(),w=tag.offsetWidth,h=tag.offsetHeight,n=document.getElementById('now'),r=n.getBoundingClientRect(),X=Math.max(10,Math.min(vw-w-10,x-w/2)),clear=getComputedStyle(n).opacity>.1&&X<r.right&&X+w>r.left?r.bottom+10:10;tag.style.transform=`translate(${X.toFixed(1)}px,${Math.max(clear,Math.min(vh-h-140,y-h-12)).toFixed(1)}px)`}}
 return{show,off,draw,get on(){return T}}}
