// what there is to choose, and what a choice is made of; used by the maker and by the street
export const SKIN=['#f0cdb2','#e3b594','#d9a985','#cf9b74','#b57f58','#94643f','#6f452e','#4d3123'];
export const HAIRC=['#1b1513','#2f211b','#4a3024','#6e4630','#a4552c','#c98a4a','#dcc08a','#8d857f','#e4e0d8','#7a3d4a','#46546e'];
export const CLOTH=['#f3efe6','#d9cdb8','#bfa27a','#8a6a4a','#5a4a3c','#2f3034','#7f7f86','#35425a','#5f7f9f','#a9c0d2','#4a6b5c','#8fa58a','#d9a52c','#e8c95c','#c8553d','#8c3b36','#c98f9a','#a897c4'];
export const SETS={
 nose:[['button','동그란 코'],['small','작은 코'],['soft','부드러운 코'],['long','긴 코'],['strong','뚜렷한 코'],['broad','넓은 코']],
 eyes:[['s','작은 눈'],['m','보통 눈'],['l','큰 눈']],
 brow:[['soft','부드럽게'],['flat','일자'],['arch','아치'],['thick','진하게'],['bushy','짙게'],['worry','치켜뜬 눈썹']],
 mouth:[['smile','미소'],['flat','담담하게'],['side','한쪽 미소'],['small','작게'],['big','활짝']],
 beard:[['','없음'],['stub','수염 자국'],['stache','콧수염'],['walrus','풍성한 콧수염'],['chin','턱 끝'],['circle','입 둘레'],['goatee','염소수염'],['short','짧은 수염'],['full','덥수룩하게'],['long','긴 수염']],
 glasses:[['','없음'],['round','둥근 테'],['square','네모 테'],['thin','얇은 테'],['big','큰 테']],
 hair:[['dandy','댄디'],['comma','쉼표 머리'],['partperm','가르마 파마'],['part','가르마'],['short','짧은 머리'],['quiff','올린 머리'],['buzz','아주 짧게'],['wavy2','긴 웨이브컷'],['bowl','바가지머리'],['curly','곱슬머리'],['bob','단발'],['bobbang','앞머리 단발'],['long','긴 생머리'],['longwisp','시스루 앞머리'],['wavy','긴 웨이브'],['wavywisp','앞머리 웨이브'],['pony','뒤로 묶기'],['lowbun','쪽머리'],['bun','똥머리'],['braids','양 갈래'],['sidebraid','옆으로 땋기'],['daenggi','댕기머리'],['perm','뽀글 파마'],['afro','아프로'],['locs','가늘게 땋기'],['hijab','히잡'],['','민머리']],
 top:[['tee','반팔 티'],['stripe','줄무늬 티'],['shirt','셔츠'],['turtle','터틀넥'],['knit','니트'],['sweat','맨투맨'],['hood','후드티'],['chima','한복 치마'],['baji','한복 바지']],
 over:[['','없음'],['cardi','가디건'],['blazer','블레이저'],['trench','트렌치코트'],['wool','모직 코트'],['duffle','더플코트'],['puff','짧은 패딩'],['longpuff','롱패딩']],
 legs:[['straight','일자바지'],['denim','청바지'],['wide','통바지'],['shorts','반바지'],['pleat','주름치마'],['midi','긴 치마']],
 shoe:[['sneaker','운동화'],['high','하이톱'],['flat','단화'],['boot','부츠']],
 hat:[['','없음'],['cap','야구 모자'],['beanie','비니']],
 bag:[['','없음'],['backpack','배낭'],['cross','작은 가방']]};
export const FIRST={name:'',body:'a',size:'1',skin:'#e3b594',nose:'soft',eyes:'m',brow:'soft',mouth:'smile',beard:'',glasses:'',hair:'dandy',hairc:'#1b1513',top:'knit',topc:'#f3efe6',over:'wool',overc:'#5a4a3c',legs:'straight',legsc:'#35425a',shoe:'sneaker',shoec:'#f3efe6',hat:'',hatc:'#35425a',scarf:1,scarfc:'#d9a52c',bag:'',bagc:'#4a6b5c',phones:0,ear:0};
const okv=(k,v)=>k==='name'?typeof v==='string':/^#/.test(FIRST[k])?/^#[0-9a-f]{6}$/i.test(v):SETS[k]?SETS[k].some(q=>q[0]===v):k==='body'?v==='a'||v==='b':k==='size'?['.94','1','1.06'].includes(v):v===0||v===1;
export const clean=o=>{const r={...FIRST};if(o&&typeof o==='object')for(const k in FIRST)if(k in o&&okv(k,o[k]))r[k]=k==='name'?o[k].trim().slice(0,12):o[k];return r};
export const hanbok=S=>S.top==='chima'||S.top==='baji';
// the files of one look, and which pieces of the shared ones are worn
export const wearing=S=>{const b=S.body+'-',hb=hanbok(S),ov=!hb&&S.over,skirt=!hb&&['shorts','pleat','midi'].includes(S.legs),body=[b+'skin'];
 if(S.top==='tee'&&!ov)body.push(b+'arms');
 if(hb)body.push(b+'top-'+S.top);else{body.push(b+(ov?'under-':'top-')+S.top,b+'legs-'+S.legs+(['pleat','midi'].includes(S.legs)&&['trench','wool','duffle','longpuff'].includes(ov)?'u':''));if(ov)body.push(b+'over-'+S.over);if(skirt){body.push(b+'bare');if(S.shoe!=='boot')body.push(b+'sock')}}
 body.push(b+'shoe-'+(S.shoe==='boot'&&skirt?'bootup':S.shoe));
 const things=[...(S.bag?[S.bag]:[]),...(S.scarf?['scarf']:[])],face=new Set(['nose:'+S.nose,'eyes:'+S.eyes,'brow:'+S.brow,'mouth:'+S.mouth,'beard:'+S.beard,'glasses:'+S.glasses,'hat:'+S.hat,...(S.hair==='hijab'?[]:['phones:'+S.phones,'earring:'+S.ear])]);
 return{body,carry:things.length?b+'carry-'+(ov||S.top):null,things,face,hair:S.hair?'hair-'+S.hair:null}};
// one colour in, the shades that belong to it out
const lin=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4,srgb=v=>v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055;
export const rgb=hex=>[1,3,5].map(i=>lin(parseInt(hex.slice(i,i+2),16)/255));
export const hexOf=c=>'#'+c.map(v=>Math.round(srgb(Math.max(0,Math.min(1,v)))*255).toString(16).padStart(2,'0')).join('');
const shade=(hex,k)=>hexOf(rgb(hex).map(v=>v*k)),light=hex=>{const c=rgb(hex);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
export const colourOf=(S,ck)=>({skin:S.skin,hair:S.hairc,hair2:S.hairc,brow:light(S.hairc)>.35?shade(S.hairc,.62):S.hairc,scarf:S.scarfc,tie:S.scarfc,top:S.topc,over:S.overc,legs:S.legsc,goreum:S.top==='chima'?S.legsc:S.topc,dong:'#f6f3ec',stripe:light(S.topc)>.16?'#35506e':'#e9e2d4',shoe:S.shoec,sole:S.shoe==='flat'||S.shoe==='boot'?'#1d1815':'#f1ece2',lace:'#f7f4ee',btn:light(S.over&&!hanbok(S)?S.overc:S.topc)>.2?'#4a3a30':'#d8c8a8',obtn:'#2a2622',metal:'#d8d2c6',sock:'#f4f1ea',bag:S.bagc,strap:shade(S.bagc,.72),hat:S.hatc,mark:light(S.hatc)>.4?'#4a433e':'#efe9dc',phones:'#ece6da',gold:'#d3a44a',eye:'#17110f',mouth:S.skin==='#6f452e'||light(S.skin)<.12?'#4a2320':'#8a4038',frame:S.glasses==='thin'?'#a8874a':'#2a2422'})[ck]||S.topc;
// cheeks and nose a little warmer, the shadow of a shaved beard; w: four bytes a corner
export const faceColours=(S,w)=>{const A=rgb(S.skin),H=rgb(S.hairc),dark=(A[0]+A[1]+A[2])/3<.18,m=dark?[A[0]*1.35,A[1]*.85,A[2]*.8]:[A[0],A[1]*.62,A[2]*.60],st=S.beard==='stub',n=w.length/4,o=new Float32Array(n*3);
 for(let i=0;i<n;i++){const b=w[i*4]/255,q=st?w[i*4+1]/255:0;for(let c=0;c<3;c++){let v=A[c]+(m[c]-A[c])*b;v+=(A[c]*.35+H[c]*.65-v)*q;o[i*3+c]=v}}return o};
