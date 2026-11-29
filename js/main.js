/* Rizemberg Digital — interações do site (abertura WebGL, mundo 3D, som, contato) */
{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- entrada ---------- */
const gate=$('gate');
gate.querySelector('.word').innerHTML=[...'RIZEMBERG'].map((c,i)=>`<span style="animation-delay:${i*.05}s">${c}</span>`).join('');

/* ---------- ilustrações geradas por código (trocar pelas fotos reais) ---------- */
const W=1600,H=1000;
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const mixc=(a,b,t)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=p(a),B=p(b);return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`};
function cv(){const c=document.createElement('canvas');c.width=W;c.height=H;return[c,c.getContext('2d')]}
function grad(g,y0,y1,st){const l=g.createLinearGradient(0,y0,0,y1);st.forEach(([o,c])=>l.addColorStop(o,c));return l}
function ridge(g,base,amp,col,r,rough){g.fillStyle=col;g.beginPath();g.moveTo(0,H);const ph=[r()*9,r()*9,r()*9,r()*9],f=1+r();for(let x=0;x<=W;x+=4){const t=x/W;g.lineTo(x,base-amp*(Math.sin(t*3*f+ph[0])*.5+Math.sin(t*7*f+ph[1])*.25+rough*(Math.sin(t*19+ph[2])*.12+Math.sin(t*47+ph[3])*.05)))}g.lineTo(W,H);g.fill()}
function glow(g,x,y,r,c){const R=g.createRadialGradient(x,y,0,x,y,r);R.addColorStop(0,c);R.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=R;g.fillRect(0,0,W,H)}
const scenes={
 mar:()=>{const[c,g]=cv(),r=rng(31),hz=H*.56;g.fillStyle=grad(g,0,hz,[[0,'#0e1a33'],[.6,'#5c5d8c'],[1,'#f2a58a']]);g.fillRect(0,0,W,hz);glow(g,W*.45,hz,380,'rgba(255,200,160,.85)');
  g.fillStyle=grad(g,hz,H,[[0,'#3a3b62'],[1,'#07090f']]);g.fillRect(0,hz,W,H-hz);
  for(let i=0;i<900;i++){const y=hz+Math.pow(r(),1.6)*(H-hz),sp=40+(y-hz)*.9,x=W*.45+(r()-.5)*sp*2;g.fillStyle=`rgba(255,${190+r()*50|0},150,${(.5*(1-(y-hz)/(H-hz)))*r()})`;g.fillRect(x,y,8+r()*60,1+r()*2)}return c},
 serra:(pal)=>{const[c,g]=cv(),r=rng(pal?11:7),P=pal||['#1d2948','#d9825e','#f6d29c','#d99a86','#120d12','rgba(255,226,170,.9)'];g.fillStyle=grad(g,0,H*.7,[[0,P[0]],[.55,P[1]],[1,P[2]]]);g.fillRect(0,0,W,H);glow(g,W*.62,H*.52,520,P[5]);
  for(let i=0;i<6;i++){const t=i/5;ridge(g,H*(.5+t*.38),(pal?260:160)-t*40,mixc(P[3],P[4],Math.pow(t,.7)),r,1)}return c},
 aereo:()=>{const[c,g]=cv(),r=rng(5);g.fillStyle='#0d5c6e';g.fillRect(0,0,W,H);const sh=y=>W*.34+Math.sin(y/170)*60+Math.sin(y/53)*14;
  const sea=g.createLinearGradient(W*.3,0,W,0);sea.addColorStop(0,'#5fd0c8');sea.addColorStop(.25,'#1f9fb0');sea.addColorStop(1,'#0a3f5a');g.fillStyle=sea;g.fillRect(0,0,W,H);
  for(let i=0;i<7;i++){g.fillStyle=`rgba(4,40,50,${.25+r()*.2})`;g.beginPath();g.ellipse(W*(.55+r()*.35),H*r(),80+r()*160,30+r()*60,r()*3,0,7);g.fill()}
  for(let k=0;k<9;k++){g.strokeStyle=`rgba(255,255,255,${.5-k*.05})`;g.lineWidth=k?2:6;g.beginPath();for(let y=0;y<=H;y+=8){const x=sh(y)+18+k*(26+k*6)+Math.sin(y/30+k)*4;y?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
  g.fillStyle=grad(g,0,H,[[0,'#f1dfbf'],[1,'#e2c79a']]);g.beginPath();g.moveTo(0,0);for(let y=0;y<=H;y+=8)g.lineTo(sh(y),y);g.lineTo(0,H);g.fill();
  g.fillStyle='#2f5a2c';g.beginPath();g.moveTo(0,0);for(let y=0;y<=H;y+=8)g.lineTo(W*.12+Math.sin(y/90)*30+r()*10,y);g.lineTo(0,H);g.fill();
  for(let i=0;i<70;i++){g.fillStyle=`hsl(${r()*360},60%,55%)`;g.fillRect(sh(i*14)-40-r()*90,i*14,6,6)}
  for(let i=0;i<6;i++){const x=W*(.55+r()*.4),y=H*r();g.fillStyle='#fff';g.fillRect(x,y,26,8);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x-60,y+2,60,3)}return c},
 cidade:()=>{const[c,g]=cv(),r=rng(55);g.fillStyle=grad(g,0,H,[[0,'#04050b'],[1,'#231a36']]);g.fillRect(0,0,W,H);glow(g,W*.5,H*.95,700,'rgba(255,120,70,.35)');
  for(let x=0;x<W;){const w=60+r()*120,h=H*(.25+r()*.55);g.fillStyle=mixc('#0a0a12','#15121f',r());g.fillRect(x,H-h,w,h);for(let wy=H-h+14;wy<H;wy+=18)for(let wx=x+8;wx<x+w-8;wx+=14)if(r()>.62){g.fillStyle=`rgba(255,${180+r()*60|0},${100+r()*60|0},${.4+r()*.6})`;g.fillRect(wx,wy,6,9)}x+=w+2}
  g.globalCompositeOperation='screen';for(let i=0;i<46;i++){const hue=[[255,140,80],[255,210,140],[120,170,255],[255,90,120]][i%4];glow(g,r()*W,H*.55+r()*H*.45,20+r()*90,`rgba(${hue},${.25+r()*.4})`)}g.globalCompositeOperation='source-over';return c},
 estudio:()=>{const[c,g]=cv(),r=rng(77);g.fillStyle='#2a2522';g.fillRect(0,0,W,H);glow(g,W*.5,H*.42,760,'rgba(214,170,140,.75)');
  g.fillStyle='#110e0d';g.beginPath();g.ellipse(W*.5,H*.36,95,118,0,0,7);g.fill();g.beginPath();g.moveTo(W*.5-70,H*.52);g.quadraticCurveTo(W*.5,H*.6,W*.5+70,H*.52);g.lineTo(W*.5+260,H);g.lineTo(W*.5-260,H);g.fill();
  g.fillStyle='#110e0d';g.fillRect(W*.5-40,H*.45,80,90);
  g.strokeStyle='rgba(255,214,170,.55)';g.lineWidth=5;g.beginPath();g.ellipse(W*.5,H*.36,95,118,0,-1.2,.9);g.stroke();
  g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,H*.82,W,H*.18);
  [[.12,'#3b3330'],[.88,'#3b3330']].forEach(([x,col])=>{g.fillStyle=col;g.fillRect(W*x-4,H*.2,8,H*.7);glow(g,W*x,H*.2,140,'rgba(255,240,220,.5)')});return c}
};
const andes=()=>scenes.serra(['#41566b','#8fa8a4','#d9e2d6','#a9bdb2','#1d2a24','rgba(255,250,235,.6)']);
const data=[
 {k:'mar',t:'Nascer do sol no mar',l:'Litoral da Paraíba',c:'Paisagem'},
 {k:'aereo',t:'Litoral visto do alto',l:'Fotografia aérea com drone',c:'Aérea'},
 {k:'estudio',t:'Retrato em estúdio',l:'Books e retratos',c:'Retrato'},
 {k:'andes',t:'Cordilheira',l:'Cobertura internacional · Peru',c:'Fotojornalismo'},
 {k:'cidade',t:'Cidade acesa',l:'João Pessoa à noite',c:'Paisagem'},
 {k:'serra',t:'Amanhecer no interior',l:'Serra da Borborema',c:'Paisagem'}
];
/* ---------- fotos do blog do Rizemberg (rizemberg.blogspot.com) ---------- */
const SZ='s1200';
let photos=[],heroIdx=[0],hpos=0,usingBlog=false,perfilSrc='';
function loadImg(url){return new Promise(res=>{let done=false;const fin=v=>{if(!done){done=true;res(v)}};
 const a=new Image();a.crossOrigin='anonymous';a.onload=()=>fin({im:a,cors:true});
 a.onerror=()=>{const b=new Image();b.onload=()=>fin({im:b,cors:false});b.onerror=()=>fin(null);b.src=url};
 a.src=url;setTimeout(()=>fin(null),7000)})}
function genPhotos(){return data.map(d=>{const el=d.k==='andes'?andes():scenes[d.k]();return{...d,el,src:el.toDataURL('image/jpeg',.85),w:W,h:H,cors:true}})}
async function buildPhotos(onProg){let n=0;const tot=BLOG.length+1;
 const res=await Promise.all(BLOG.map(b=>loadImg(b.u.replace('{S}',SZ)).then(r=>{onProg(++n/tot);return r&&{...b,el:r.im,src:r.im.src,w:r.im.naturalWidth,h:r.im.naturalHeight,cors:r.cors}})));
 const pf=await loadImg(PERFIL.replace('{S}','s1200'));onProg(1);
 const got=res.filter(Boolean);
 if(got.length>=3){photos=got;usingBlog=true;perfilSrc=pf?pf.im.src:''}else{photos=genPhotos();usingBlog=false}
 heroIdx=photos.map((p,i)=>p.w>=p.h*1.15?i:-1).filter(i=>i>=0);if(heroIdx.length<2)heroIdx=photos.map((p,i)=>i)}

/* ---------- WebGL da abertura ---------- */
const can=$('gl'),gl=can.getContext('webgl',{antialias:false}),fb=$('fb');
let cur=0,nxt=0,prog=0,anim=null,tex=[],U={},ok=!!gl;
const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D t0,t1;uniform float prog,time,str;uniform vec2 mouse,res,ir0,ir1;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
vec2 cov(vec2 uv,vec2 ir){float rs=res.x/res.y,ri=ir.x/ir.y;vec2 s=rs>ri?vec2(1.,ri/rs):vec2(rs/ri,1.);vec2 c=(uv-.5)*s*.94+.5;c.y+=(1.-s.y*.94)*.32;return c;}
vec3 smp(sampler2D t,vec2 uv,vec2 ir,float sp,vec2 dir){vec2 a=cov(uv,ir);return vec3(texture2D(t,a+dir*sp).r,texture2D(t,a).g,texture2D(t,a-dir*sp).b);}
void main(){vec2 uv=v;float asp=res.x/res.y;vec2 q=(uv-mouse)*vec2(asp,1.);float d=length(q);
float w=smoothstep(.42,0.,d)*str;vec2 dir=normalize(q+1e-4);float rip=sin(d*38.-time*3.5);
vec2 off=dir*w*.035*rip+vec2(n(uv*3.+time*.15)-.5,n(uv*3.-time*.15+7.)-.5)*.008;
float k=n(uv*3.5+2.)*.65+n(uv*11.)*.35;float m=smoothstep(k,k+.18,prog*1.18);float mid=m*(1.-m)*4.;
vec2 o2=vec2((k-.5)*.08,.12*(k-.5))*mid;float sp=w*.012+mid*.01;
vec3 a=smp(t0,uv+off+o2,ir0,sp,dir),b=smp(t1,uv+off-o2,ir1,sp,dir);vec3 c=mix(a,b,m);
c+=vec3(1.,.36,.18)*(1.-smoothstep(0.,.08,abs(m-.5)))*mid*.35;
c*=1.-.55*pow(length(v-.5)*1.25,2.2);c+=(h(uv*res+fract(time)*100.)-.5)*.07;gl_FragColor=vec4(c,1.);}`;
function mk(src,t){const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(s);return s}
function upload(img){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
 [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(p=>gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return t}
if(ok){try{const pr=gl.createProgram();gl.attachShader(pr,mk(VS,gl.VERTEX_SHADER));gl.attachShader(pr,mk(FS,gl.FRAGMENT_SHADER));gl.linkProgram(pr);gl.useProgram(pr);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const pl=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(pl);gl.vertexAttribPointer(pl,2,gl.FLOAT,false,0,0);
 ['t0','t1','prog','time','str','mouse','res','ir0','ir1'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));gl.uniform1i(U.t0,0);gl.uniform1i(U.t1,1)}catch(e){ok=false;console.log(e)}}
if(!ok){can.style.display='none';fb.style.display='block'}
const mouse={x:.5,y:.5,tx:.5,ty:.5,s:0,ts:.35},hero=document.querySelector('.hero');
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width,ny=1-(e.clientY-r.top)/r.height;mouse.ts=Math.min(1.6,.5+Math.hypot(nx-mouse.tx,ny-mouse.ty)*40);mouse.tx=nx;mouse.ty=ny});
hero.addEventListener('pointerleave',()=>mouse.ts=.2);
function resize(){const d=Math.min(devicePixelRatio,2);can.width=can.clientWidth*d;can.height=can.clientHeight*d;if(ok)gl.viewport(0,0,can.width,can.height)}
const roH=new ResizeObserver(resize);roH.observe(can);
function setCap(el,p){el.innerHTML='';const b=document.createElement('b');b.textContent=p.t;el.append(b,document.createTextNode(p.l))}
function step(d){if(anim)return;hpos=(hpos+d+heroIdx.length)%heroIdx.length;go(heroIdx[hpos])}
function go(i){i=(i+photos.length)%photos.length;if(i===cur||anim)return;nxt=i;setCap($('cap'),photos[i]);if(!ok||reduce){cur=nxt=i;fb.src=photos[i].src;return}shutter();const t0=performance.now();anim=t=>{const p=Math.min(1,(t-t0)/1700);prog=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;if(p>=1){cur=nxt;prog=0;anim=null}}}
$('next').onclick=()=>{step(1);restart()};$('prev').onclick=()=>{step(-1);restart()};
can.addEventListener('click',()=>{step(1);restart()});
let timer,paused=reduce;function restart(){clearInterval(timer);if(!paused)timer=setInterval(()=>step(1),7000)}
$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'▶':'❚❚';$('pause').setAttribute('aria-label',paused?'Retomar troca automática das fotos':'Pausar troca automática das fotos');restart()};

/* ---------- mundo 3D ---------- */
const stage=$('stage'),cam=$('cam'),world=$('mundo');
const GAP=520;let items=[],filter='Todos',depth=0;

function buildWorld(){const r=rng(13),list=photos.filter(p=>filter==='Todos'||p.c===filter);const n=Math.max(14,list.length);
 const narrow=innerWidth<700;items=[];cam.innerHTML='';
 for(let i=0;i<n;i++){const p=list[i%list.length],ang=i*2.39996+r()*.4,rad=(narrow?120:340)+r()*(narrow?160:420);
  const el=document.createElement('div');el.className='it';const w=(narrow?170:300)+r()*(narrow?60:200);el.style.width=w+'px';
  const b=document.createElement('button');b.setAttribute('aria-label','Abrir '+p.t);const im=document.createElement('img');im.src=p.src;im.alt=`Fotografia de Rizemberg Felipe: ${p.t}, ${p.l}`;im.draggable=false;const s=document.createElement('small');s.textContent=p.t;b.append(im,s);el.append(b);
  b.onclick=()=>{if(!moved)openLb(photos.indexOf(p))};cam.append(el);
  items.push({el,x:Math.cos(ang)*rad*1.5-w/2,y:Math.sin(ang)*rad*.8-w*.3,z:-300-i*GAP,ry:(r()-.5)*24})}
 depth=n*GAP}
const pan={x:0,y:0,tx:0,ty:0,vx:0},tilt={x:0,y:0};let drag=null,moved=false;
stage.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,px:pan.tx,py:pan.ty};moved=false});
addEventListener('pointerup',()=>drag=null);
stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();tilt.x=((e.clientY-r.top)/r.height-.5);tilt.y=((e.clientX-r.left)/r.width-.5);
 if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>6)moved=true;pan.tx=Math.max(-700,Math.min(700,drag.px+dx*1.4));if(e.pointerType==='mouse')pan.ty=Math.max(-400,Math.min(400,drag.py+dy*1.4))}});
function renderFilters(){const cats=['Todos',...new Set(photos.map(d=>d.c))];$('filters').innerHTML=cats.map(c=>`<button class="chip" aria-pressed="${c==='Todos'}">${esc(c)}</button>`).join('');
$('filters').querySelectorAll('.chip').forEach(b=>b.onclick=()=>{filter=b.textContent;$('filters').querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));buildWorld()})}
function worldFrame(){const r=world.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
 const p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));$('wbar').style.width=(p*100)+'%';
 const camZ=p*(depth-200);pan.x+=(pan.tx-pan.x)*.08;pan.y+=(pan.ty-pan.y)*.08;
 cam.style.transform=`translate3d(${pan.x}px,${pan.y}px,0) rotateX(${reduce?0:-tilt.x*6}deg) rotateY(${reduce?0:tilt.y*8}deg)`;
 for(const it of items){const z=it.z+camZ;const vis=z>500?0:z>150?1-(z-150)/350:z<-3600?0:z<-2200?1-(-2200-z)/1400:1;
  it.el.style.opacity=vis.toFixed(3);it.el.style.visibility=vis<=0?'hidden':'visible';it.el.style.transform=`translate3d(${it.x}px,${it.y}px,${z}px) rotateY(${it.ry}deg)`}}

/* ---------- lightbox ---------- */
const lb=$('lb');let lbi=0;
function openLb(i){lbi=i;const p=photos[i];$('lbimg').src=p.src;$('lbimg').alt=`Fotografia de Rizemberg Felipe: ${p.t}, ${p.l}`;setCap($('lbcap'),p);lb.classList.add('open');$('lbx').focus()}
function closeLb(){lb.classList.remove('open')}
$('lbx').onclick=closeLb;$('lbp').onclick=()=>openLb((lbi-1+photos.length)%photos.length);$('lbn').onclick=()=>openLb((lbi+1)%photos.length);
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')$('lbn').click();if(e.key==='ArrowLeft')$('lbp').click()});

/* ---------- trabalhos ---------- */
const areas=[
 ['Publicidade','Campanhas e produtos para agências e marcas','15x3',2],
 ['Fotojornalismo','Da redação do O Norte e do Jornal da Paraíba à cobertura internacional','show',3],
 ['Fotografia aérea','Imagens com drone','aereo',1],
 ['Books de 15 anos','Estúdio ou locações ao ar livre','15anos',2],
 ['Casamentos e eventos','O dia inteiro contado em imagens','noivas',4],
 ['Campanhas políticas','Fotos profissionais para candidatos e redes sociais','campanha',5]];
const pick=(k,f)=>{const i=photos.findIndex(p=>p.k===k);return i>=0?i:f%photos.length};
const works=$('works'),flt=$('float'),fImg=$('floatImg');
function renderWorks(){works.innerHTML=areas.map(([t,l,k,f])=>{const i=pick(k,f);return`<li class="rv"><a href="#contato" data-i="${i}"><img class="th" src="${esc(photos[i].src)}" alt=""><span class="t">${esc(t)}</span><span class="l">${esc(l)}</span></a></li>`}).join('');
 works.querySelectorAll('a').forEach(a=>{const i=+a.dataset.i%photos.length;a.onmouseenter=()=>{fImg.src=photos[i].src;flt.classList.add('on')};a.onmouseleave=()=>flt.classList.remove('on')});
 $('storyImg').src=perfilSrc||photos[pick('show',3)].src;observe()}

/* enquanto o link não estiver definido, o botão leva ao WhatsApp para nunca ficar quebrado */
const BOT=CHATBOT_URL||'https://wa.me/5583999218643';$('botLink').href=BOT;document.querySelectorAll('.bot2').forEach(a=>{a.href=BOT;a.target='_blank';a.rel='noopener'});

/* ---------- contato via WhatsApp ---------- */
$('form').addEventListener('submit',e=>{e.preventDefault();const msg=`Olá, Rizemberg! Sou ${$('fn').value.trim()}. Tenho interesse em: ${$('fi').value}.${$('fm').value.trim()?'\n'+$('fm').value.trim():''}`;
 const a=$('wa');a.href='https://wa.me/5583999218643?text='+encodeURIComponent(msg);a.classList.add('on');a.focus()});

/* ---------- trilha: blues lento gerado no navegador + obturador ---------- */
let ac=null,master=null,verb=null,sched=null,soundOn=false;
const BPM=70,BEAT=60/BPM,SW=2/3;
const FORM=['A','A','A','A','D','D','A','A','E','D','A','E'];
const CH={A:[57,61,64,67],D:[57,60,62,66],E:[56,59,62,64]};
const BASS={A:[45,49,52,54],D:[50,54,57,59],E:[52,56,59,61]};
const hz=m=>440*Math.pow(2,(m-69)/12);
let bar=0,nextBar=0,noiseBuf=null;
function setupAudio(){ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0;
 const comp=ac.createDynamicsCompressor();master.connect(comp).connect(ac.destination);
 const len=ac.sampleRate*2.4,ir=ac.createBuffer(2,len,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}
 verb=ac.createConvolver();verb.buffer=ir;const vg=ac.createGain();vg.gain.value=.28;verb.connect(vg).connect(master);
 noiseBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const nd=noiseBuf.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1}
function out(node,dry=1){const g=ac.createGain();g.gain.value=dry;node.connect(g).connect(master);node.connect(verb)}
function epiano(m,t,dur,vel){const f=hz(m),g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1800;
 [[1,1],[2,.28],[3,.08],[4.02,.05]].forEach(([k,a])=>{const o=ac.createOscillator();o.type='sine';o.frequency.value=f*k;const og=ac.createGain();og.gain.value=a;o.connect(og).connect(g);o.start(t);o.stop(t+dur+1.2)});
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vel,t+.012);g.gain.exponentialRampToValueAtTime(vel*.35,t+.35);g.gain.setTargetAtTime(0,t+dur,.25);g.connect(lp);out(lp,.9)}
function bass(m,t,vel){const o=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter();o.type='triangle';o.frequency.value=hz(m);lp.type='lowpass';lp.frequency.value=520;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vel,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+BEAT*.95);o.connect(lp).connect(g);out(g,1);o.start(t);o.stop(t+BEAT)}
function brush(t,vel,len=.12){const n=ac.createBufferSource();n.buffer=noiseBuf;const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=5200;bp.Q.value=.6;const g=ac.createGain();
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vel,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+len);n.connect(bp).connect(g);out(g,1);n.start(t,Math.random()*.8);n.stop(t+len+.05)}
function kick(t,vel){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);g.gain.setValueAtTime(vel,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.connect(g);out(g,1);o.start(t);o.stop(t+.3)}
function crackle(t){const n=ac.createBufferSource();n.buffer=noiseBuf;const hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=2500;const g=ac.createGain();g.gain.setValueAtTime(.05+Math.random()*.06,t);g.gain.exponentialRampToValueAtTime(.001,t+.012);n.connect(hp).connect(g).connect(master);n.start(t,Math.random()*.9);n.stop(t+.02)}
function lick(t,ch){const sc=[69,72,74,75,76,79,81];let k=3+Math.floor(Math.random()*4);const n=2+Math.floor(Math.random()*3);
 for(let i=0;i<n;i++){const at=t+i*BEAT*SW*.75;epiano(sc[k]+(ch==='D'&&sc[k]===76?-1:0),at,BEAT*.4,.07);k=Math.max(0,k-1-Math.floor(Math.random()*2))}}
function scheduleBar(t){const c=FORM[bar%12];
 for(let b=0;b<4;b++){const bt=t+b*BEAT;bass(BASS[c][b],bt,.38);brush(bt,b%2?.11:.05,.18);brush(bt+BEAT*SW,.035);if(b===0||b===2)kick(bt,.22)}
 epiano(CH[c][0],t+BEAT*1,BEAT*.6,.05);CH[c].slice(1).forEach(m=>epiano(m,t+BEAT*1,BEAT*.6,.06));
 CH[c].forEach(m=>epiano(m,t+BEAT*(2+SW),BEAT*1.1,.055));
 if(bar%2===1&&Math.random()<.7)lick(t+BEAT*2,c);
 for(let k=0;k<5;k++)crackle(t+Math.random()*BEAT*4);
 bar++}
function tick(){while(nextBar<ac.currentTime+.6){scheduleBar(nextBar);nextBar+=BEAT*4}}
function shutter(){if(!soundOn||!ac)return;const t=ac.currentTime+.01;[[0,.5,.03],[.07,.35,.05]].forEach(([d,v,l])=>{const n=ac.createBufferSource();n.buffer=noiseBuf;const hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=1800;const g=ac.createGain();
 g.gain.setValueAtTime(v,t+d);g.gain.exponentialRampToValueAtTime(.001,t+d+l);n.connect(hp).connect(g).connect(master);n.start(t+d,Math.random()*.5);n.stop(t+d+l+.02)})}
function startSound(){try{if(!ac)setupAudio();ac.resume();if(!sched){bar=0;nextBar=ac.currentTime+.15;tick();sched=setInterval(tick,120)}
 master.gain.cancelScheduledValues(ac.currentTime);master.gain.setTargetAtTime(.55,ac.currentTime,.6);soundOn=true;$('snd').classList.add('on');$('snd').setAttribute('aria-pressed','true')}catch(e){console.log(e)}}
function stopSound(){soundOn=false;if(master){master.gain.setTargetAtTime(0,ac.currentTime,.3);setTimeout(()=>{if(!soundOn){clearInterval(sched);sched=null;ac.suspend()}},1200)}$('snd').classList.remove('on');$('snd').setAttribute('aria-pressed','false')}
$('snd').onclick=()=>$('snd').classList.contains('on')?stopSound():startSound();

/* ---------- cursor, prévia flutuante, parallax ---------- */
const cr=$('cur'),cp={x:0,y:0,tx:0,ty:0},fp={x:0,y:0,tx:0,ty:0};
addEventListener('pointermove',e=>{fp.tx=cp.tx=e.clientX;fp.ty=cp.ty=e.clientY});
const hdr=document.querySelector('header');const onSc=()=>hdr.classList.toggle('solid',scrollY>innerHeight*.85);addEventListener('scroll',onSc,{passive:true});onSc();
document.addEventListener('pointerover',e=>cr.classList.toggle('big',!!e.target.closest('a,button,canvas,select')));

/* ---------- revelar ao rolar ---------- */
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.12});
function observe(){document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el))}

/* ---------- laço de animação ---------- */
function frame(t){requestAnimationFrame(frame);if(anim)anim(t);
 mouse.x+=(mouse.tx-mouse.x)*.08;mouse.y+=(mouse.ty-mouse.y)*.08;mouse.ts+=(.35-mouse.ts)*.02;mouse.s+=(mouse.ts-mouse.s)*.08;
 const dx=fp.tx-fp.x;fp.x+=dx*.12;fp.y+=(fp.ty-fp.y)*.12;flt.style.transform=`translate(${fp.x+36}px,${fp.y-flt.offsetHeight/2}px) rotate(${Math.max(-12,Math.min(12,dx*.08))}deg)`;
 cp.x+=(cp.tx-cp.x)*.25;cp.y+=(cp.ty-cp.y)*.25;cr.style.transform=`translate(${cp.x}px,${cp.y}px)`;
 const si=$('storyImg'),r=si.parentElement.getBoundingClientRect();if(!reduce&&r.top<innerHeight&&r.bottom>0)si.style.transform=`translateY(${(r.top/innerHeight-1)*7}%)`;
 worldFrame();
 if(!ok||!tex.length||hero.getBoundingClientRect().bottom<0)return;
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex[cur]);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex[nxt]);
 gl.uniform1f(U.prog,prog);gl.uniform1f(U.time,reduce?0:t/1000);gl.uniform1f(U.str,reduce?0:mouse.s);gl.uniform2f(U.mouse,mouse.x,mouse.y);gl.uniform2f(U.res,can.width,can.height);
 gl.uniform2f(U.ir0,photos[cur].w,photos[cur].h);gl.uniform2f(U.ir1,photos[nxt].w,photos[nxt].h);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}

function applyPhotos(){hpos=0;cur=nxt=heroIdx[0]||0;prog=0;anim=null;
 if(ok&&photos.some(p=>!p.cors)){ok=false;can.style.display='none';fb.style.display='block'}
 if(ok){try{tex=photos.map(p=>upload(p.el))}catch(e){ok=false;can.style.display='none';fb.style.display='block'}}
 if(!ok)fb.src=photos[cur].src;
setCap($('cap'),photos[cur]);renderWorks();buildWorld()}

/* ---------- garante que o nome sempre caiba na tela ---------- */
function fitOne(el,boxes){if(!el||!el.isConnected)return;el.style.fontSize='';let fs=parseFloat(getComputedStyle(el).fontSize),n=0;const over=()=>boxes.some(b=>b.scrollWidth>b.clientWidth+1);while(over()&&fs>24&&n++<80){fs-=2;el.style.fontSize=fs+'px'}}
function fitAll(){const w=gate.querySelector('.word');fitOne(w,[w]);const h=document.querySelector('.hero h1');fitOne(h,[...h.querySelectorAll('span')])}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitAll);fitAll();addEventListener('resize',fitAll);

/* ---------- início ---------- */
buildPhotos(f=>$('pct').textContent=`Carregando ${Math.round(f*100)}%`).then(()=>{renderFilters();applyPhotos();requestAnimationFrame(frame);gate.classList.add('ready');if(gate.style.display==='none'){gate.remove();restart()}else $('enterSnd').focus()});
function enter(snd){try{sessionStorage.setItem('rz-entrou','1')}catch(e){}if(snd)startSound();gate.classList.add('out');document.body.classList.remove('locked');document.body.classList.add('entered');restart();setTimeout(()=>gate.remove(),1400)}
$('enter').onclick=()=>enter(false);$('enterSnd').onclick=()=>enter(true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&gate.isConnected&&gate.classList.contains('ready'))enter(false)});
let seen=false;try{seen=sessionStorage.getItem('rz-entrou')==='1'}catch(e){}
if(seen){gate.style.display='none';document.body.classList.remove('locked');document.body.classList.add('entered')}
}
