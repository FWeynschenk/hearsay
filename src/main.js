import {W,H,TRUE,NAMES,HAZARD,PEOPLE,CHAPTERS,TEVU_YES,TEVU_NO,CLERK,ENDINGS,SHIPS,WINDS,sailor,wind,wind8} from './story.js';
import {g} from './gl.js';import {drawSheet,rose} from './sheet.js';import {audio} from './audio.js';
const $=q=>document.querySelector(q),panel=$('#panel'),over=$('#over'),view=$('#view'),ctx=over.getContext('2d');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const U=.92,INK='#1b1518';
// sprite: zoom, middle above the anchor, in the units of tools/studio/places.mjs
const META={dog:[1.3,.14],smoke:[1.5,.45],bird:[1.2,.16],sisters:[1.4,.30],nutmeg:[1.3,.08],lantern:[1.25,.30],ring:[1.3,.06],home:[1.3,.10],teeth:[1.2,.06],vlies:[1.6,.18],sleeper:[1.5,.10],awake:[1.5,.10],monster:[1.42,.26],nutfort:[1.3,.08],homefort:[1.3,.10],ship:[1.15,.58],wreck:[1.15,.58]};
const LABEL={teeth:.62,sleeper:.64,bird:.74,ring:.92,smoke:1.02,sisters:.88,dog:.80,lantern:.80};
const fresh=()=>({v:1,ch:0,seen:0,placed:{},known:{vlies:1},pencil:[],hints:{},sent:0,lost:0,men:[],more:0,wrecks:[],dead:{},ships:0,fails:0,cross:0,ending:null,fort:0});
let S=fresh();const KEY='hearsay1';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const load=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));return s&&s.v===1?s:null}catch{return null}};
// ---------- pictures
const IMG={},img=n=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(IMG[n]=i);i.onerror=no;i.src='assets/'+n+'.webp'});
const face=(who,f)=>`assets/${who}${f}.webp`,FRAMES={bram:[0,1,2],captain:[0,1,2],surgeon:[0,1,2],tevu:[0,1,2],clerk:[0,1,2],wouter:[0,1,2],father:[0,2]};
// ---------- state on the table
const fe={};const F=k=>fe[k]??={t:S.known[k]?1:0,col:S.known[k]?1:0,data:new Uint8Array(4096),mask:null,ghost:1};
let cam={x:W/2,y:H/2,s:60},goal=null,phase='title',cw=innerWidth,ch=innerHeight,dpr=1,time=0,speed=1,env={night:0,wall:0,sweep:0,still},envT={night:0,wall:0},C=null,ship=null,drag=null,hover=null,ptrs=new Map(),track=[],anims=[],lamp=0,brush=null,forced=null,panelOpen=false;
const anim=(d,fn,ease=x=>x)=>new Promise(ok=>anims.push({t:0,d,fn,ease,ok}));const wait=d=>anim(d,()=>{});
const smooth=x=>x*x*(3-2*x),mix=(a,b,t)=>a+(b-a)*t,dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const portrait=()=>cw<=ch;
function free(){const p=panelOpen;return portrait()?{x:0,y:p?44:0,w:cw,h:p?ch*.56-122:ch}:{x:0,y:0,w:p?cw-Math.min(480,Math.max(330,cw*.31))-4:cw,h:p?ch-96:ch}}
function fit(x0=-.75,y0=-.75,x1=W+.75,y1=H+.75,pad=0){const f=free(),s=Math.min(f.w/(x1-x0+pad),f.h/(y1-y0+pad));return at((x0+x1)/2,(y0+y1)/2,s)}
// camera that puts world point x,y in the middle of the free part of the screen
function at(x,y,s){const f=free();return{x:x+(cw/2-(f.x+f.w/2))/s,y:y+(ch/2-(f.y+f.h/2))/s,s}}
const FOCUS=[[.2,2.2,9,9],[.8,2.2,11.2,9.2],[.8,.6,11.4,9],[.8,1.4,11.4,10.8],[.8,.2,11.4,9],[5.6,1.4,15.8,9.6],[6.6,2.2,16.4,10.6]];
const home=()=>portrait()?fit(...FOCUS[Math.min(S.ch,6)]):fit();
const toW=(x,y)=>[cam.x+(x-cw/2)/cam.s,cam.y+(y-ch/2)/cam.s],toS=(x,y)=>[(x-cam.x)*cam.s+cw/2,(y-cam.y)*cam.s+ch/2];
function resize(){cw=innerWidth;ch=innerHeight;dpr=Math.min(devicePixelRatio||1,2);while(cw*ch*dpr*dpr>4.2e6)dpr*=.92;for(const c of[view,over]){c.width=cw*dpr;c.height=ch*dpr}if(phase!=='title')goal=phase==='museum'?museumCam():home()}
addEventListener('resize',resize);
// ---------- the pencil
const pos=k=>S.known[k]?TRUE[k]:S.placed[k];
const items=()=>phase==='clerk'?['home','monster']:C?C.items:[];
const onSheet=p=>p[0]>.3&&p[0]<W-.2&&p[1]>.2&&p[1]<H-.2;
function meet(m,n){if(m.r&&!n.r)[m,n]=[n,m];const a=m.a,c=n.a;
 if(!m.r&&!n.r){const x1=m.b[0]-a[0],y1=m.b[1]-a[1],x2=n.b[0]-c[0],y2=n.b[1]-c[1],D=x1*y2-y1*x2;if(Math.abs(D)<.02)return[];const t=((c[0]-a[0])*y2-(c[1]-a[1])*x2)/D,u=((c[0]-a[0])*y1-(c[1]-a[1])*x1)/D;return t>.02&&t<1.02&&u>.02&&u<1.02?[[a[0]+x1*t,a[1]+y1*t]]:[]}
 if(!m.r){const l=dist(a,m.b),x=(m.b[0]-a[0])/l,y=(m.b[1]-a[1])/l,fx=a[0]-c[0],fy=a[1]-c[1],b=fx*x+fy*y,q=b*b-(fx*fx+fy*fy-n.r*n.r);if(q<0)return[];const s=Math.sqrt(q);return[-b-s,-b+s].filter(t=>t>.02&&t<l+.12).map(t=>[a[0]+x*t,a[1]+y*t]).filter(onSheet)}
 const d=dist(a,c);if(d<.05||d>m.r+n.r||d<Math.abs(m.r-n.r))return[];const x=(d*d+m.r*m.r-n.r*n.r)/2/d,h=Math.sqrt(Math.max(0,m.r*m.r-x*x)),ux=(c[0]-a[0])/d,uy=(c[1]-a[1])/d;return[[a[0]+ux*x-uy*h,a[1]+uy*x+ux*h],[a[0]+ux*x+uy*h,a[1]+uy*x-ux*h]].filter(onSheet)}
function crossings(){const L=S.pencil,o=[];for(let i=0;i<L.length;i++)for(let j=0;j<i;j++)o.push(...meet(L[i],L[j]));return o}
// how far a point is from a line or a circle
const off=(p,l)=>{if(l.r)return Math.abs(dist(p,l.a)-l.r);const t=Math.max(0,Math.min(1,((p[0]-l.a[0])*(l.b[0]-l.a[0])+(p[1]-l.a[1])*(l.b[1]-l.a[1]))/Math.max(1e-6,dist(l.a,l.b)**2)));return dist(p,[mix(l.a[0],l.b[0],t),mix(l.a[1],l.b[1],t)])};
let tool='line';const ends=()=>[...S.pencil.filter(l=>l.b).map(l=>l.b),...crossings()];
function points(){const o=Object.keys(TRUE).filter(k=>pos(k)&&(k!=='home'||S.known.home)).map(k=>pos(k));if(S.placed.cross)o.push(S.placed.cross);return[...o,...ends()]}
const near=(p,L,r)=>{let b=null,m=r;for(const q of L){const d=dist(p,q);if(d<m){m=d;b=q}}return b};
function pencilTo(a,w){let dx=w[0]-a[0],dy=w[1]-a[1],l=Math.hypot(dx,dy);const n=wind(dx,dy),an=n*Math.PI/8,ux=Math.sin(an),uy=-Math.cos(an);l=dx*ux+dy*uy;let len=Math.max(0,Math.round(l*2)/2);
 let i=0;const mx=u=>[a[0]+ux*u,a[1]+uy*u];while(len>.5&&i++<60){const e=mx(len);if(e[0]<.1||e[1]<.05||e[0]>W-.05||e[1]>H-.05)len-=.5;else break}
 return{a,b:mx(len),n,len}}
const days=l=>l===.5?'half a day':l===1?'1 day':(l%1?Math.floor(l)+'½':l)+' days';
// ---------- pointer
const P=e=>[e.clientX,e.clientY];
over.addEventListener('pointerdown',e=>{audio.start();over.setPointerCapture(e.pointerId);const s=P(e);ptrs.set(e.pointerId,s);const w=toW(...s);
 if(ptrs.size===2){drag={k:'pinch',d:pinch(),cam:{...cam}};return}
 if(phase==='voyage'){speed=5;return}
 if(phase==='colour'){drag={k:'brush'};paint(w);return}
 if(phase!=='draw'&&phase!=='clerk')return;goal=null;
 if(held){drop(held,w);return}
 const r=Math.max(.42,24/cam.s);
 const own=items().filter(k=>S.placed[k]);let hit=null,m=Math.max(.55,28/cam.s);for(const k of own){const d=dist(w,S.placed[k]);if(d<m){m=d;hit=k}}
 const start=near(w,points(),r);
 if(hit){drag={k:'item',id:hit,w:S.placed[hit],from:S.placed[hit],s,moved:0,start:S.placed[hit]};return}
 if(start&&phase==='draw'){drag={k:tool==='arc'?'arc':'pencil',a:start,s,line:null};audio.fx('pencil');return}
 drag={k:'pan',s,cam:{...cam},moved:0,w}});
addEventListener('pointermove',e=>{const s=P(e);if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,s);const w=toW(...s);hover=w;brush=s;if(!drag){if(phase==='draw')over.classList.toggle('pen',!!near(w,points(),Math.max(.42,24/cam.s)));return}
 if(drag.k==='pinch'&&ptrs.size>1){const p=pinch(),q=drag.cam,ns=clampS(q.s*p.d/drag.d.d),x=q.x+(drag.d.x-cw/2)/q.s,y=q.y+(drag.d.y-ch/2)/q.s;cam.s=ns;cam.x=x-(p.x-cw/2)/ns;cam.y=y-(p.y-ch/2)/ns;keep()}
 else if(drag.k==='pan'){const dx=s[0]-drag.s[0],dy=s[1]-drag.s[1];if(Math.hypot(dx,dy)>6)drag.moved=1;if(drag.moved){cam.x=drag.cam.x-dx/cam.s;cam.y=drag.cam.y-dy/cam.s;keep();over.classList.add('hold')}}
 else if(drag.k==='pencil'){const l=pencilTo(drag.a,w);if(!drag.line||l.n!==drag.line.n||l.len!==drag.line.len)audio.fx('pencil');drag.line=l}
 else if(drag.k==='arc'){const n=Math.min(9,Math.round(dist(drag.a,w)*2)/2);if(n!==drag.r)audio.fx('pencil');drag.r=n}
 else if(drag.k==='item'){if(Math.hypot(s[0]-drag.s[0],s[1]-drag.s[1])>7)drag.moved=1;if(drag.moved)drag.w=drag.snap=near(w,ends(),.5)||w;drag.free=w}
 else if(drag.k==='brush')paint(w)});
const up=e=>{ptrs.delete(e.pointerId);speed=1;over.classList.remove('hold');if(!drag)return;const d=drag;if(d.k==='pinch'){if(ptrs.size===0)drag=null;return}drag=null;const s=P(e);
 if(d.k==='pencil'){if(d.line&&d.line.len>=.5){S.pencil.push({a:d.line.a,b:d.line.b});save();audio.fx('line');tip()}}
 else if(d.k==='arc'){if(d.r>=.5){S.pencil.push({a:[...d.a],r:d.r});save();audio.fx('line');tip()}}
 else if(d.k==='item'){const tapped=!d.moved;if(d.slip&&tapped){hold(d.id);return}if(tapped&&d.from){return}
  const el=document.elementFromPoint(...s);if(el&&el.closest('#panel,#bar')){if(d.from){delete S.placed[d.id];save();tray();audio.fx('paper')}return}drop(d.id,toW(...s))}
 else if(d.k==='pan'&&!d.moved&&phase==='draw'){let b=-1,m=Math.max(.16,12/cam.s);S.pencil.forEach((l,i)=>{const q=off(d.w,l);if(q<m){m=q;b=i}});if(b>=0){S.pencil.splice(b,1);save();audio.fx('rub')}}};
addEventListener('pointerup',up);addEventListener('pointercancel',e=>{ptrs.delete(e.pointerId);drag=null;speed=1});
const pinch=()=>{const[a,b]=[...ptrs.values()];return{d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,x:(a[0]+b[0])/2,y:(a[1]+b[1])/2}};
const clampS=s=>Math.max(fit().s*.9,Math.min(260,s));function keep(){cam.x=Math.max(-1,Math.min(W+3,cam.x));cam.y=Math.max(-1,Math.min(H+3,cam.y))}
over.addEventListener('wheel',e=>{e.preventDefault();if(phase!=='draw'&&phase!=='clerk')return;goal=null;const w=toW(...P(e));cam.s=clampS(cam.s*Math.exp(-e.deltaY*.0014));cam.x=w[0]-(e.clientX-cw/2)/cam.s;cam.y=w[1]-(e.clientY-ch/2)/cam.s;keep()},{passive:false});
over.addEventListener('contextmenu',e=>e.preventDefault());
let held=null;function hold(k){held=held===k?null:k;tray();tip(held?'Now tap the chart where it belongs.':null)}
function drop(k,w){held=null;let p=near(w,ends(),.5)||w;
 if(phase==='clerk'){if(dist(w,TRUE.home)>2.4){tray();return tip('It belongs in the empty corner, by your pencil cross.')}p=TRUE.home;delete S.placed.home;delete S.placed.monster}
 if(p[0]<1.5||p[0]>W-.4||p[1]<.3||p[1]>H-.3){tray();return}
 const old=S.placed[k];S.placed[k]=[...p];if(!old||dist(old,p)>.01){const f=F(k);f.t=0;f.col=0;f.data.fill(0);f.mask=null;if(k!=='cross'){audio.fx('quill');anims=anims.filter(a=>a.id!==k);const a={t:0,d:2.2,fn:x=>f.t=x,ease:x=>x,ok(){},id:k};anims.push(a)}else{f.t=1;audio.fx('line')}}save();tray();tip()}
// ---------- colouring
function paint(w){audio.fx&&Math.random()<.25&&audio.fx('brush');for(const k of colourList){const f=F(k),m=META[k],p=TRUE[k],sz=2*m[0]*U,cx=(w[0]-(p[0]-sz/2))/sz*64,cy=(w[1]-(p[1]-m[1]*U-sz/2))/sz*64,r=Math.max(.30,20/cam.s)/sz*64;if(cx<-r||cy<-r||cx>64+r||cy>64+r)continue;
  for(let y=Math.max(0,cy-r|0);y<Math.min(64,cy+r);y++)for(let x=Math.max(0,cx-r|0);x<Math.min(64,cx+r);x++){const d=Math.hypot(x-cx,y-cy)/r;if(d<1){const i=y*64+x;f.data[i]=Math.min(255,Math.max(f.data[i],f.data[i]*.6+255*(1-d*d)))}}f.mask=g.mask(f.data,f.mask||undefined);
  let c=0,n=0;const ay=(.5+.5*m[1]/m[0])*64;for(let y=0;y<64;y+=2)for(let x=0;x<64;x+=2){const e=Math.hypot((x-32)/21,(y-ay)/11);if(e<1){n++;if(f.data[y*64+x]>90)c++}}if(c/n>.58&&!f.full){f.full=1;audio.fx('found');anim(1.4,t=>f.col=Math.max(f.col,t*1.05)).then(()=>{f.col=1})}}}
let colourList=[];
// ---------- panel
const rich=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\*(.+?)\*/g,'<em>$1</em>');
let talk={who:null,until:0,next:0,f:0};
function setFace(who){if(!who)return;talk.who=who;talk.f=0;$('#face').src=face(who,0);$('#face').alt='Cut paper portrait of '+PEOPLE[who].name;$('#who b').textContent=PEOPLE[who].name;$('#who span').textContent=PEOPLE[who].role}
function blink(){const fr=FRAMES[talk.who];if(!fr||panel.hidden)return;if(time<talk.until&&fr.includes(2)&&!still){if(time>talk.next){talk.f=talk.f===2?0:2;talk.next=time+.09+Math.random()*.13;$('#face').src=face(talk.who,talk.f)}}
 else if(talk.f===2){talk.f=0;$('#face').src=face(talk.who,0);talk.next=time+2}else if(time>talk.next&&fr.includes(1)&&!still){talk.f=talk.f?0:1;$('#face').src=face(talk.who,talk.f);talk.next=time+(talk.f?.13:2.2+Math.random()*3.5)}}
function open(o){panelOpen=true;document.body.classList.add('table');panel.hidden=false;panel.scrollTop=0;requestAnimationFrame(()=>panel.classList.remove('away'));if(!goal)goal=home()}
function close(){panelOpen=false;document.body.classList.remove('table');$('#tray').innerHTML='';$('#tip').textContent='';panel.classList.add('away');$('#tools').hidden=true}
function say(lines,{who,letter,views,instant,cls}={}){if(who)setFace(who);const el=$('#says');el.className=letter?'letter':'';let d=0;const fig=(views||[]).map(([v,c])=>`<figure class="${c?'':'wet'}" style="animation-delay:.5s"><img src="assets/${v}.webp" alt="${v==='south'?'Drawing: a steep white-topped rock on the left, a small smoking mountain far off on the right':'Drawing: an island like a lying dog, and right behind it a flat mountain, a church spire and a large flag'}"><figcaption>${c}</figcaption></figure>`).join('');
 el.innerHTML=lines.map((l,i)=>{const h=`<p style="animation-delay:${instant?0:d.toFixed(2)}s">${rich(l)}</p>`;d+=.35+l.length*.016;return h+(i===0?fig:'')}).join('');talk.until=instant||letter||(who||talk.who)==='wouter'||lines[0]?.[0]==='('?0:time+Math.min(d,14);talk.next=0;audio.fx('paper');requestAnimationFrame(room)}
// give the words the room they need; the portrait takes what is left
function room(){const f=$('#card');if(portrait()){f.classList.remove('side');f.style.removeProperty('--fh');return}const el=$('#says'),w=panel.clientWidth-28,fit_=h=>{f.classList.toggle('side',h<w*.62);f.style.setProperty('--fh',Math.round(h)+'px');return el.scrollHeight-el.clientHeight};
 let h=Math.min(w,ch*.46),need=fit_(h);for(let i=0;i<4&&need>0&&h>112;i++){h=Math.max(112,h-need-4);need=fit_(h)}}
$('#face').addEventListener('load',()=>room());addEventListener('resize',()=>room());
function big(src,cap_){const i=new Image();i.onload=()=>{const el=$('#print'),c=el.querySelector('canvas');c.width=1500;c.height=1500*i.height/i.width+90;const x=c.getContext('2d');x.fillStyle='#fbf4e2';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,1500,1500*i.height/i.width);x.fillStyle='#5a3a24';x.font='italic 60px FellI';x.textAlign='center';x.fillText(cap_,750,c.height-40);showPrint('Put it down')};i.src=src}
function showPrint(t){const el=$('#print'),b=el.querySelector('button');b.textContent=t;el.hidden=false;audio.fx('paper');b.onclick=()=>{el.hidden=true;audio.fx('paper')};b.focus()}
$('#says').addEventListener('click',e=>{const f=e.target.closest('figure');if(f)big(f.querySelector('img').src,f.textContent)});
function acts(list){const a=$('#acts');a.innerHTML='';for(const[t,cls,fn,dis]of list){const b=document.createElement('button');b.className=cls;b.textContent=t;b.disabled=!!dis;b.onclick=()=>{audio.fx('tap');fn()};a.append(b)}}
const click=(t,extra=[])=>new Promise(ok=>acts([[t,'ink',()=>ok(t)],...extra.map(x=>[x,'soft',()=>ok(x)])]));
function tip(t){const el=$('#tip');if(t){el.textContent=t;return}if(phase!=='draw'||!C){el.textContent=phase==='clerk'?'Put one of these in the corner, or leave it empty.':'';return}
 const left=C.items.filter(k=>!S.placed[k]);
 if(S.ch===0&&!S.pencil.length&&left.length)el.textContent='Put your pencil on Fort Vlies and drag. The line shows the wind and the days.';
 else if(S.ch===0&&S.pencil.length===1&&left.length)el.textContent='Drag on from the end of your line. Tap a line to rub it out.';
 else if(left.length&&(S.ch<2))el.textContent=`Drag ${left.length>1?'the islands':'the island'} from here onto the chart.`;
 else if(S.ch===4&&left.length&&!S.pencil.some(l=>l.r))el.textContent=tool==='arc'?'Put the point on an island and drag. Every place on the circle is that many days away.':'Somebody who knows how far, but not which way? Take the dividers.';
 else if(S.ch===4&&left.length&&tool==='arc'&&S.pencil.filter(l=>l.r).length>1)el.textContent='Put the dividers down to draw a line again.';
 else if(S.ch===2&&!S.pencil.length)el.textContent='You can draw a line straight through an island and beyond.';
 else if(!left.length&&S.ch<2)el.textContent='You can still move it. When you are sure, send the chart.';else el.textContent='';
 give()}
const thumbs={};function thumb(k){if(thumbs[k])return thumbs[k];const c=document.createElement('canvas');c.width=264;c.height=148;const x=c.getContext('2d');x.fillStyle='#fffaf0';x.fillRect(0,0,264,148);
 if(k==='cross'){x.strokeStyle='#4b4642';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(104,46);x.lineTo(162,104);x.moveTo(160,44);x.lineTo(102,106);x.stroke();return thumbs[k]=c}
 const t=document.createElement('canvas');t.width=t.height=640;const y=t.getContext('2d',{willReadFrequently:true});y.drawImage(IMG[k+'.ink'],0,0,640,640);const d=y.getImageData(0,0,640,640);for(let i=0;i<d.data.length;i+=4){d.data[i+3]=d.data[i];d.data[i]=27;d.data[i+1]=21;d.data[i+2]=24}y.putImageData(d,0,0);x.imageSmoothingQuality='high';const m=META[k];const s=Math.min(264,170*(k==='smoke'||k==='monster'||k==='lantern'||k==='sisters'?1:1.35));x.drawImage(t,132-s/2,(k==='smoke'?78:74)-s/2,s,s);return thumbs[k]=c}
function tray(){const el=$('#tray');el.innerHTML='';if(phase!=='draw'&&phase!=='clerk')return;for(const k of items()){const b=document.createElement('button');b.append(thumb(k));const n=k==='cross'?'a pencil cross':phase==='clerk'?(k==='home'?'The island':'A monster'):NAMES[k];b.append(n);b.className=(S.placed[k]?'used ':'')+(held===k?'held':'');b.dataset.k=k;
  b.onpointerdown=e=>{e.preventDefault();audio.start();goal=null;const s=P(e);ptrs.set(e.pointerId,s);drag={k:'item',id:k,slip:1,s,w:toW(...s),from:null,moved:0};audio.fx('paper')};b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();hold(k)}};el.append(b)}give()}
let giveCb=null;function give(){if(!giveCb)return;const ok=phase==='clerk'||C.items.every(k=>S.placed[k]);const name=C?.quarter&&phase!=='clerk'?'Show Tevu':'Give them the chart';acts([[name,'ink',()=>giveCb(),!ok],['Ask Father','soft',askFather]])}
function askFather(){const c=phase==='clerk'?null:C;const h=c?c.hints:['I can’t draw this one for you, girl.'];const n=Math.min(S.hints[S.ch]||0,h.length-1);if(c){S.hints[S.ch]=n+1;save()}fatherSays(h[n])}
function fatherSays(t){const who=talk.who;setFace('father');$('#tabs').hidden=true;$('#note').textContent='';say([t],{});$('#tray').hidden=true;$('#tip').textContent='';acts([['Back to the table','ink',()=>{$('#tray').hidden=false;$('#tabs').hidden=false;teller(cur,true);tray();tip()}]])}
let cur=0;function tellers(){return C.tellers}
function teller(i,instant){cur=i;const t=tellers()[i],p=PEOPLE[t.who],gone=S.dead[t.who]&&t.gone;setFace(t.who);if(gone){$('#who span').textContent='his empty chair';$('#face').src='assets/chair0.webp';talk.who=null}
 let lines=gone||t.lines;if(t.extra)lines=[...lines,t.extra[1]];say(lines,{letter:t.letter,views:t.views,instant});if(gone)talk.until=0;
 $('#note').textContent=S.known['n_'+t.who]&&!t.letter?p.note:'';
 const tb=$('#tabs');tb.innerHTML='';if(tellers().length>1)tellers().forEach((q,j)=>{const b=document.createElement('button');b.role='tab';b.textContent=PEOPLE[q.who].name.split(' ')[q.who==='surgeon'?1:q.who==='captain'?1:0];b.setAttribute('aria-selected',j===i);b.onclick=()=>teller(j);tb.append(b)})}
function tools(){const t=$('#tools');t.hidden=false;t.innerHTML='';const add=(n,f)=>{const b=document.createElement('button');b.className='soft';b.textContent=n;b.onclick=f;t.append(b);return b};
 if(S.ch>=4){const b=add('Dividers',()=>{tool=tool==='arc'?'line':'arc';S.div=1;save();audio.fx('tap');tools();tip()});b.className='tool'+(S.div||S.ch!==4?'':' new');b.setAttribute('aria-pressed',tool==='arc')}

 add('Rub out',()=>{if(S.pencil.pop()){audio.fx('rub');save();tip()}});add('Whole sheet',()=>{goal=portrait()&&Math.abs(cam.s-fit().s)>2?fit():home()});if(S.ch>=2)add('Our quarter',quarter)}
// ---------- the print of the quarter
function quarter(){const el=$('#print'),c=el.querySelector('canvas');c.width=1000;c.height=1330;const x=c.getContext('2d');x.fillStyle='#f6ecd2';x.fillRect(0,0,1000,1330);x.drawImage(IMG.quarter,40,40,920,1122);x.globalCompositeOperation='multiply';x.fillStyle='#fbf3df';x.fillRect(0,0,1000,1330);x.globalCompositeOperation='source-over';x.strokeStyle=INK;x.lineWidth=4;x.strokeRect(40,40,920,1122);x.lineWidth=1.5;x.strokeRect(30,30,940,1142);
 // u right, v up in bridges, as in tools/studio/quarter.glsl
 const Z=3.02,sa=Math.sin(56*Math.PI/180),ca=Math.cos(56*Math.PI/180),q=(u,v,h=0)=>[500+(u-.05)/Z*561,601-((v-2.35)*sa+h*ca)/Z*561];
 const tag=(t,u,v,h)=>{const[a,b]=q(u,v,h);x.font='italic 33px FellI';const w=x.measureText(t).width+22;x.fillStyle='#fbf5e4';x.strokeStyle=INK;x.lineWidth=2;x.fillRect(a-w/2,b-26,w,38);x.strokeRect(a-w/2,b-26,w,38);x.fillStyle=INK;x.textAlign='center';x.fillText(t,a,b+3)};
 tag('our door',-.62,-.52,0);tag('herring tower',-.55,3.0,1.55);tag('weigh house',1.72,4.80,.92);tag('old church',-2.05,.42,0);tag('rope walk',2.32,1.62,.1);
 // compass: south is up
 x.save();x.translate(842,966);x.fillStyle='#fbf5e4';x.fillRect(-104,-126,208,252);x.strokeRect(-104,-126,208,252);x.rotate(Math.PI);rose(x,0,-6,76);x.restore();x.fillStyle=INK;x.font='30px FellSC';x.textAlign='center';x.fillText('South',842,878);x.fillText('North',842,1084);x.font='26px FellSC';
 x.font='44px FellSC';x.fillText('Our Quarter',500,1226);x.font='italic 29px FellI';x.fillText('the first thing Pieter Vos ever engraved. South is at the top, as on every map of this city',500,1272,900);
 showPrint('Hang it back')}
// ---------- captions and scenes
const cap=t=>{const c=$('#caption');c.hidden=!t;if(t)c.innerHTML=rich(t)};
const tapped=()=>new Promise(ok=>{const c=$('#caption');const b=document.createElement('div');b.innerHTML='<button class="ink" style="margin:.4em 0 .1em">Go on</button>';c.append(b);b.firstChild.onclick=()=>{audio.fx('tap');ok()};b.firstChild.focus({preventScroll:true})});
let sceneNext=null;async function scene([im,...lines]){const el=$('#scene'),i=el.querySelector('img'),p=el.querySelector('p');const src='assets/'+im+'.webp';if(!i.src.endsWith(src)||el.hidden){i.src=src;i.style.animation='none';i.offsetWidth;i.style.animation=''}el.hidden=false;el.style.setProperty('--px',{quay:'38%',nutmeg:'59%'}[im]||'50%');envT.night=im==='night'?1:0;for(const l of lines){const q=p.cloneNode();q.innerHTML=rich(l).replace(/^/,'<span>')+'</span>';el.querySelector('p').replaceWith(q);el.querySelector('button').focus({preventScroll:true});await new Promise(ok=>{sceneNext=ok;el.querySelector('button').onclick=()=>{audio.fx('tap');ok()}})}}
$('#scene>img').onclick=()=>sceneNext?.();
const endScene=()=>{$('#scene').hidden=true};
// ---------- a voyage
const LOG=['Fair wind.','The cook made pea soup.','Rain. Everybody washed.','A whale looked at us.','Nothing. Blue, all day.','The cat had kittens in the sail locker.','Somebody sang. We asked him to stop.','Flying fish on deck. Fried.','The mate lost a tooth and the cook found it.','Stars down to the edge.','Fog until noon.','The stockfish has begun to move.'];
const seg=(p,a,b)=>{const l=dist(a,b)**2||1e-9,t=Math.max(0,Math.min(1,((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/l)),q=[mix(a[0],b[0],t),mix(a[1],b[1],t)];return{d:dist(p,q),t,q}};
export function plan(route,at,hazards){ // hazards as drawn: she keeps clear of those
 const legs=[];for(let i=1;i<route.length;i++){const a=at(route[i-1]),b=at(route[i]);let pts=[a,b];for(const h of hazards){const c=at(h);if(!c)continue;const k=HAZARD[h].keep;const out=[pts[0]];for(let j=1;j<pts.length;j++){const s=seg(c,pts[j-1],pts[j]);if(s.d<k-.02&&s.t>.02&&s.t<.98){let nx=s.q[0]-c[0],ny=s.q[1]-c[1],l=Math.hypot(nx,ny);if(l<.02){nx=-(pts[j][1]-pts[j-1][1]);ny=pts[j][0]-pts[j-1][0];l=Math.hypot(nx,ny)}const ax=(pts[j][0]-pts[j-1][0]),ay=(pts[j][1]-pts[j-1][1]),al=Math.hypot(ax,ay);nx/=l;ny/=l;const R=k*1.03;for(const f of[-.75,0,.75]){const g_=Math.sqrt(1-Math.min(.99,f*f*.55));out.push([c[0]+nx*R*(f?g_*.92:1)+ax/al*f*R,c[1]+ny*R*(f?g_*.92:1)+ay/al*f*R])}}out.push(pts[j])}pts=out}legs.push({to:route[i],pts})}return legs}
const drawnHaz=()=>['teeth','sleeper'].filter(h=>pos(h)),trueHaz=()=>['teeth','sleeper'].filter((h,i)=>S.ch>=[3,5][i]);
async function voyage(){const c=C,name=S.shipName||c.ship;phase='voyage';close();S.sent++;held=null;audio.sea(.16);audio.fx('bell');track=[];
 const legs=plan(c.route,pos,drawnHaz());const start=pos(c.route[0]);ship={x:start[0]+.75,y:start[1]+.15,rot:0,flip:false,k:'ship',t:1,ghost:0};goal=at(ship.x,ship.y,Math.min(fit().s*1.75,170));cap(`The *${name}* sails by your chart.`);await anim(1.6,t=>ship.ghost=t);
 let day=0,run=0,result={ok:true,missed:[],found:[]},cur_=[ship.x,ship.y],lg=S.sent*5;
 for(const leg of legs){const pts=[cur_,...leg.pts.slice(1)];const T=pos(leg.to);// stop short of the island, not on it
  const e=pts.length-1,L=dist(pts[e-1],T);pts[e]=[mix(T[0],pts[e-1][0],Math.min(.8/L,.6)),mix(T[1]+.28,pts[e-1][1],Math.min(.8/L,.6))];
  for(let j=1;j<pts.length;j++){const a=pts[j-1],b=pts[j],l=dist(a,b);if(l<.01)continue;ship.flip=b[0]<a[0]-.05;let hit=null,ht=2;for(const h of trueHaz()){const s=seg(TRUE[h],a,b);if(s.d<HAZARD[h].hit){const t=Math.max(0,s.t-.18/l);if(t<ht){ht=t;hit=h}}}
   let last=0;await anim(l/1.05*Math.min(1,hit?ht:1)+.01,t=>{const u=t*(hit?ht:1);ship.x=mix(a[0],b[0],u);ship.y=mix(a[1],b[1],u);if((u-last)*l>.11){track.push([ship.x,ship.y]);last=u}const d=Math.floor(run+u*l);if(d>day){day=d;cap(`Day ${day}. ${LOG[(lg+day*5)%LOG.length]}`)}
    for(const h of drawnHaz())if(h==='sleeper'&&dist([ship.x,ship.y],TRUE.sleeper)<2.1&&!F('sleeper').awake){F('sleeper').awake=1;audio.fx('breath');cap('Something breathed in.')}
    const f=at(ship.x,ship.y,Math.min(fit().s*1.75,170));goal=f});
   run+=l;if(hit){cap('');audio.fx(hit==='sleeper'?'breath':'crash');if(hit==='sleeper')await wait(.8);audio.fx('crash');ship.shake=1;await anim(1.2,t=>{ship.rot=t*.5;ship.y+=.0012},smooth);S.wrecks.push([ship.x,ship.y]);ship=null;S.lost++;await wait(1.6);result={ok:false,wreck:hit,at:S.wrecks.at(-1)};audio.sea(0);return result}
   cur_=b}
  if(!S.known[leg.to]){if(dist(T,TRUE[leg.to])<.62){result.found.push(leg.to);audio.fx('found');audio.fx('gull');const from=[...S.placed[leg.to]];cap(leg.to==='ring'?'Sand, palms, sweet water.':'Land!');await anim(1.5,t=>{S.placed[leg.to]=[mix(from[0],TRUE[leg.to][0],t),mix(from[1],TRUE[leg.to][1],t)]},smooth)}
   else{result.ok=false;result.missed.push(leg.to);audio.fx('empty');cap('This is the place. There is nothing here.');const o=[ship.x,ship.y];await anim(4.2,t=>{const a=t*10,r=.75*Math.sin(t*Math.PI);ship.flip=Math.cos(a+.6)<0;ship.x=o[0]+Math.sin(a)*r;ship.y=o[1]+Math.cos(a)*r*.6-r*.6;if(Math.random()<.3)track.push([ship.x,ship.y])});await anim(1.5,t=>{ship.ghost=1-t});ship=null;audio.sea(0);return result}}else await wait(.35)}
 for(const h of c.items.filter(k=>HAZARD[k])){if(dist(S.placed[h],TRUE[h])<.75){result.found.push(h);const from=[...S.placed[h]];anim(1,t=>S.placed[h]=[mix(from[0],TRUE[h][0],t),mix(from[1],TRUE[h][1],t)],smooth)}else{result.ok=false;result.missed.push(h)}}
 await wait(1);await anim(1,t=>{ship.ghost=1-t});ship=null;audio.sea(0);return result}
function die(n){const o=[];for(let i=0;i<n;i++){const s=sailor(S.men.length*3+i*0+S.men.length);S.men.push(s);o.push(s)}return o}
const list=a=>a.length<2?a[0]:a.slice(0,-1).join(', ')+' and '+a.at(-1);
async function report(r){const name=S.shipName||C.ship;const L=[];if(r.wreck){const m=die(3);S.more+=26;L.push(`Four men came back in a ship’s boat. The *${name}* is on the bottom.`,r.wreck==='teeth'?'They struck where you had drawn open water.':'“It was asleep,” said one of them. “We went right over it.”',`${list(m)}, and twenty-six others, will not come home.`);
  if(C.aboard&&!S.dead[C.aboard]){S.dead[C.aboard]=1;L.push(C.aboard==='bram'?'Bram Pot was aboard. He had gone along to cook.':'Captain Roemer went down with her. He was, for once, exactly on time.')}
  L.push('They have marked the place on your chart.')}
 else{const k=r.missed[0],w=wind8(TRUE[k][0]-S.placed[k][0],TRUE[k][1]-S.placed[k][1]);if(HAZARD[k])L.push(`The *${name}* came home. They had gone carefully around ${NAMES[k]}, where you drew it. The water there was deep and quiet.`,`At night they heard something else, a long way off, to the *${w}*.`);
  else{const m=die(3);L.push(`The *${name}* came home thin. “We were where you said,” said the mate. “Water, to the edge, on every side.”`,`In the evening the birds had all flown *${w}*.`,`${list(m)} died of thirst on the way back.`)}}
 S.fails++;let i=S.ships;do{i=(i+1)%SHIPS.length}while(CHAPTERS.some(c=>c.ship===SHIPS[i])||SHIPS[i]===name);S.ships=i;S.shipName=SHIPS[i];save();
 phase='report';setFace('father');$('#tabs').innerHTML='';$('#note').textContent='';open();say(L,{who:'father'});talk.until=0;goal=home();await click('Take up the pencil again')}
// ---------- chapters
async function chapter(c){C=c;held=null;audio.song(c.song);
 if(!S.seen){for(const s of c.scene){if(s[0]==='clerk'){endScene();await clerkFort()}else await scene(s)}endScene();S.seen=1;save()}
 envT.night=c.scene.at(-1)[0]==='night'?1:0;audio.fx('knock');cam=Math.abs(cam.s-60)<.01?home():cam;
 tool='line';for(;;){phase='draw';track=[];$('#tray').hidden=false;$('#tabs').hidden=false;open();goal=home();teller(0,!!S.told);S.told=1;tools();
  const go=new Promise(ok=>giveCb=ok);tray();tip();await go;giveCb=null;
  if(c.quarter){if(await askTevu())break;continue}
  save();const r=await voyage();cap('');if(r.ok)break;await report(r)}
 if(c.quarter)return;
 // colour what was found
 for(const t of c.tellers)S.known['n_'+t.who]=1;colourList=c.items.filter(k=>k!=='cross');for(const k of colourList){S.placed[k]=[...TRUE[k]];const f=F(k);f.t=1;f.full=0}
 phase='colour';over.classList.add('brush');const xs=colourList.map(k=>TRUE[k][0]),ys=colourList.map(k=>TRUE[k][1]);panelOpen=false;goal=fit(Math.min(...xs)-1.9,Math.min(...ys)-1.7,Math.max(...xs)+1.9,Math.max(...ys)+1.6);if(goal.s>230)goal=at((Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2,230);
 cap(S.ch===0?'They found it. Now it may be coloured: brush over it.':'Now it may be coloured.');await until(()=>colourList.every(k=>F(k).col>=1));over.classList.remove('brush');cap('');
 for(const k of colourList){S.known[k]=1;delete S.placed[k]}S.pencil=[];track=[];phase='done';save();audio.fx('bell');
 setFace('father');$('#tabs').innerHTML='';$('#tray').innerHTML='';$('#tip').textContent='';$('#note').textContent='';open();goal=home();say(c.done,{who:'father'});talk.until=0;await click(S.ch===5?'Winter':'The next one')}
const until=f=>new Promise(ok=>{const t=()=>f()?ok():requestAnimationFrame(t);t()});
async function clerkFort(){audio.song('none');close();phase='watch';envT.night=0;goal=at(TRUE.nutmeg[0],TRUE.nutmeg[1],Math.min(fit().s*2.6,230));cap('In spring a clerk of the Company came by with a small steel point. He needed my plate for an hour.');await tapped();cap('He had something to add.');forced={k:'nutfort',t:0};audio.fx('quill');await anim(3,t=>forced.t=t);await wait(1);forced=null;S.fort=1;cap('He was very neat. You could not see that it was another hand.');await tapped();cap('')}
async function askTevu(){const ok=dist(S.placed.cross,TRUE.home)<.62;setFace('tevu');$('#tabs').innerHTML='';$('#tray').innerHTML='';$('#tip').textContent='';$('#tools').hidden=true;if(ok){S.placed.cross=[...TRUE.home];S.cross=1;audio.fx('bell');say(TEVU_YES,{who:'tevu'});talk.until=0;save();await click('Go on');return true}say([TEVU_NO[Math.min(S.fails++,99)%3]],{who:'tevu'});talk.until=0;await click('Read it again');return false}
async function finale(){C=CHAPTERS[6];
 for(;;){
  if(!S.ending){phase='clerk';envT.night=0;audio.song('none');S.pencil=[];open();goal=portrait()?home():fit();$('#tray').hidden=false;$('#tabs').innerHTML='';$('#note').textContent='';say(CLERK.lines,{who:'clerk'});$('#tools').hidden=true;
   for(;;){const go=new Promise(ok=>giveCb=ok);tray();tip();await go;giveCb=null;const e=S.placed.home?'home':S.placed.monster?'monster':'empty';
    $('#tray').hidden=true;$('#tip').textContent='';say([e==='empty'?'You are leaving the corner empty.':e==='home'?'You are giving them the island.':'You are giving them a monster.','Once it is printed it cannot be changed.'],{instant:1});talk.until=0;const a=await click('Print it',['Not yet']);$('#tray').hidden=false;if(a==='Print it'){S.ending=e;S.cross=2;save();break}say(CLERK.lines,{instant:1});talk.until=0}
   close();audio.song('brother');await scene(ENDINGS[S.ending].scene);endScene()}
  await museum();S.ending=null;S.cross=1;S.placed={cross:[...TRUE.home]};fe.home=fe.monster=undefined;delete fe.home;delete fe.monster;forced=null;lamp=0;envT.wall=0;$('#label').hidden=true;save()}}
const museumCam=()=>portrait()?fit(-2.2,-2.6,W+2.2,H+15):fit(-2.2,-2.2,W+2.6+(W+4.8)*.46,H+2.4);
async function museum(){phase='museum';close();panel.hidden=true;audio.song('end');envT.night=0;envT.wall=1;const e=S.ending;if(e==='home'){S.placed.home=[...TRUE.home];F('home').t=1;forced={k:'homefort',t:1}}if(e==='monster'){S.placed.monster=[...TRUE.home];F('monster').t=1}goal=museumCam();await wait(3);
 const L=$('#label'),n=S.men.length+S.more,esc=rich;L.hidden=false;
 const p=[`<h2>Chart of the Quiet Sea</h2>Maritge Vos, Amsterdam, 1661<br>Copper engraving, coloured by hand`,`Made entirely from the spoken accounts of sailors. The engraver is not known to have ever left the city.`,ENDINGS[e].label,
  n?`The ${S.lost?(S.lost===1?'small wreck':S.lost+' small wrecks')+' and the ':''}names along the lower edge ${S.lost||S.men.length>1?'are':'is'} in the engraver’s own hand. ${n} sailors died while the chart was being made.`:'No ship is known to have been lost while the chart was being made, which is very unusual.'];
 L.innerHTML=p.map(t=>`<p>${t}</p>`).join('');
 const choose=opts=>new Promise(ok=>{const d=document.createElement('div');for(const o of opts){const b=document.createElement('button');b.textContent=o;b.onclick=()=>{d.remove();ok(o)};d.append(b)}L.append(d)});
 await choose(['Look closer']);L.hidden=true;goal={x:TRUE.home[0],y:TRUE.home[1]-(portrait()?0:.05),s:Math.min(cw,ch)/3.4};await wait(3.2);
 if(e==='monster'){forced={k:'home',t:0,a:TRUE.home,col:1};await anim(5,t=>{F('monster').ghost=1-t;forced.t=t},smooth);await anim(3,t=>lamp=t)}else if(e==='empty'){await anim(4,t=>S.crossA=1-t*.4)}else await wait(1);
 await wait(1.6);L.hidden=false;L.innerHTML=`<p><b>Hearsay</b></p><p>${e==='monster'?'That is why there are monsters on old maps.':e==='empty'?'Joris Vos was never heard of again, which is what he had asked for.':'Every chart shows what somebody was willing to tell.'}</p>`;S.finished=1;save();
 const a=await choose(['Decide again','Begin again']);if(a==='Begin again'){S=fresh();save();location.reload();await new Promise(()=>{})}F('monster').ghost=1;S.crossA=1}
// ---------- drawing
function sprites(){const o=[],add=(k,p,f,x={})=>{const m=META[k],w=2*m[0]*(x.u||U);o.push({tex:k,x:p[0],y:p[1]-m[1]*(x.u||U),w,t:f.t,col:f.col,mask:f.mask,ghost:f.ghost??1,base:p[1],...x})};
 for(const k of Object.keys(TRUE)){if(S.known[k]){let t=k;if(k==='nutmeg'&&S.fort)t='nutfort';if(k==='sleeper'&&F(k).awake)t='awake';add(t,TRUE[k],F(k),k==='vlies'?{fade:.16}:{});if(forced?.k==='nutfort'&&k==='nutmeg'){o.at(-1).tex='nutmeg';add('nutfort',TRUE.nutmeg,{t:forced.t,col:forced.t})}}}
 for(const k in S.placed){if(k==='cross'||S.known[k]||!META[k])continue;if(drag?.k==='item'&&drag.id===k&&drag.moved)continue;const f=F(k);if(forced?.k==='homefort'&&k==='home'){add('homefort',S.placed[k],{t:1,col:1});continue}let t=k;if(k==='sleeper'&&f.awake)t='awake';add(t,S.placed[k],phase==='museum'||phase==='clerk'?{...f,col:phase==='museum'?1:0,ghost:f.ghost}:f)}
 if(forced?.k==='home')add('home',TRUE.home,{t:forced.t,col:forced.t});
 for(const w of S.wrecks)add('wreck',w,{t:1,col:0},{u:.36,ghost:.9});
 o.sort((a,b)=>a.base-b.base);
 if(drag?.k==='item'&&drag.moved&&META[drag.id])add(drag.id,phase==='clerk'&&dist(drag.w,TRUE.home)<2.4?TRUE.home:drag.w,{t:1,col:0,ghost:.55});
 if(ship)add('ship',[ship.x,ship.y],{t:1,col:1,ghost:ship.ghost},{u:.52,flip:ship.flip,rot:ship.rot+(still?0:Math.sin(time*1.7)*.045)});
 return o}
const chip=(t,x,y,size=20)=>{ctx.font=`italic ${size}px FellI, Georgia`;const w=ctx.measureText(t).width+20;x=Math.max(w/2+6,Math.min(cw-w/2-6,x));y=Math.max(46,y);ctx.fillStyle='#fbf5e4';ctx.strokeStyle=INK;ctx.lineWidth=1.5;ctx.beginPath();ctx.rect(x-w/2,y-17,w,31);ctx.fill();ctx.stroke();ctx.fillStyle=INK;ctx.textAlign='center';ctx.fillText(t,x,y+5)};
function graph(a,b,al=.85){const[x0,y0]=toS(...a),[x1,y1]=toS(...b);ctx.lineCap='round';const wd=Math.max(1.4,cam.s*.024);for(let k=0;k<2;k++){ctx.strokeStyle=`rgba(62,58,60,${al*(k?.5:.85)})`;ctx.lineWidth=wd*(k?.6:1);ctx.beginPath();const o=k*wd*.6;ctx.moveTo(x0+o,y0);const n=Math.max(2,Math.hypot(x1-x0,y1-y0)/30|0);for(let i=1;i<=n;i++){const t=i/n;ctx.lineTo(mix(x0,x1,t)+o+Math.sin(i*2.3+x0)*.5,mix(y0,y1,t)+Math.cos(i*1.9+y0)*.5)}ctx.stroke()}}
// a circle from the dividers, kept on the paper
function round(a,r,al=.85){const[x,y]=toS(...a),R=r*cam.s,[x0,y0]=toS(0,0),[x1,y1]=toS(W,H);ctx.save();ctx.beginPath();ctx.rect(x0,y0,x1-x0,y1-y0);ctx.clip();const wd=Math.max(1.4,cam.s*.022);for(let k=0;k<2;k++){ctx.strokeStyle=`rgba(62,58,60,${al*(k?.5:.85)})`;ctx.lineWidth=wd*(k?.6:1);ctx.beginPath();ctx.arc(x+k*.6,y,R+k*.5,0,7);ctx.stroke()}ctx.restore();ctx.fillStyle='rgba(62,58,60,.9)';ctx.beginPath();ctx.arc(x,y,Math.max(2,cam.s*.035),0,7);ctx.fill();
 for(const g of[-1.05,-.6,.5,1.0,1.3,-1.5,-.2,.2,.75,2.2,2.7,-2.2,-2.7]){const p=[a[0]+Math.cos(g)*r,a[1]+Math.sin(g)*r];if(p[0]<2.4||p[0]>W-1||p[1]<.6||p[1]>H-.6||Object.keys(TRUE).some(k=>pos(k)&&dist(pos(k),p)<1)||crossings().some(q=>dist(q,p)<.95))continue;const[u,v]=toS(...p);ctx.save();ctx.translate(u,v);let q=g+Math.PI/2;if(Math.cos(q)<0)q+=Math.PI;ctx.rotate(q);ctx.font=`${Math.max(14,cam.s*.21)}px FellI, Georgia`;ctx.fillStyle='#4b4642';ctx.textAlign='center';ctx.fillText(days(r),0,-cam.s*.07);ctx.restore();break}}
function overlay(){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,cw,ch);if(phase==='title')return;const s=cam.s;
 // names on the land
 ctx.textAlign='center';ctx.fillStyle=INK;for(const k of Object.keys(TRUE)){const p=pos(k);if(!p||!NAMES[k]||(drag?.k==='item'&&drag.id===k&&drag.moved))continue;const f=F(k);const[x,y]=toS(p[0]+(k==='vlies'?-.05:0),p[1]+(LABEL[k]||.86)+(k==='vlies'?.24:0));ctx.globalAlpha=Math.max(0,Math.min(1,f.t*3-2));ctx.font=`${Math.min(38,Math.max(phase==='museum'?4:13,s*.265))}px FellI, Georgia`;ctx.lineWidth=Math.max(3,s*.07);ctx.strokeStyle='rgba(250,243,226,.8)';ctx.lineJoin='round';ctx.fillText(NAMES[k],x,y)}ctx.globalAlpha=1;
 // the names in the margin
 if(S.men.length){ctx.textAlign='left';ctx.font=`${s*.135}px FellI, Georgia`;const[x,y]=toS(.05,H+.42);ctx.fillText(S.men.slice(-14).join(',  ')+(S.more?`,  and ${S.more} more`:''),x,y,W*s)}
 // birds over the rock
 if(S.known.bird&&!still){ctx.strokeStyle=INK;ctx.lineWidth=Math.max(1,s*.016);for(let i=0;i<6;i++){const a=time*.25+i*1.3,p=[TRUE.bird[0]+Math.cos(a)*(.7+.12*i),TRUE.bird[1]-.62+Math.sin(a*1.3+i)*.22];const[x,y]=toS(...p),w=s*.07,f=Math.sin(time*5+i*2)*.5+.3;ctx.beginPath();ctx.moveTo(x-w,y-w*f);ctx.quadraticCurveTo(x-w*.4,y-w*.6*f,x,y);ctx.quadraticCurveTo(x+w*.4,y-w*.6*f,x+w,y-w*f);ctx.stroke()}}
 for(const l of S.pencil)if(l.r)round(l.a,l.r);
 for(const l of S.pencil){if(l.r)continue;graph(l.a,l.b);const n=wind(l.b[0]-l.a[0],l.b[1]-l.a[1]),d=Math.round(dist(l.a,l.b)*2)/2;let[x,y]=toS(mix(l.a[0],l.b[0],.5),mix(l.a[1],l.b[1],.5)),an=Math.atan2(l.b[1]-l.a[1],l.b[0]-l.a[0]);if(Math.abs(an)>Math.PI/2+.01)an+=Math.PI;ctx.save();ctx.translate(x,y);ctx.rotate(an);ctx.font=`${Math.max(14,s*.21)}px FellI, Georgia`;ctx.fillStyle='#4b4642';ctx.strokeStyle='#f7eed6';ctx.lineWidth=4;ctx.lineJoin='round';ctx.textAlign='center';const ab=WINDS[n].split('-').map(w=>w[0].toUpperCase()).join('');ctx.fillText(ab+' '+(d%1?(Math.floor(d)||'')+'½':d),0,-s*.07);ctx.restore();const[ex,ey]=toS(...l.b);ctx.strokeStyle='rgba(62,58,60,.9)';ctx.lineWidth=Math.max(1.3,s*.02);const c=Math.max(3.5,s*.06);ctx.beginPath();ctx.moveTo(ex-c,ey-c);ctx.lineTo(ex+c,ey+c);ctx.moveTo(ex+c,ey-c);ctx.lineTo(ex-c,ey+c);ctx.stroke()}
 if(phase==='draw')for(const q of crossings()){const[x,y]=toS(...q);ctx.strokeStyle='rgba(179,48,31,.75)';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,y,Math.max(5,s*.09),0,7);ctx.stroke();if(S.pencil.filter(l=>off(q,l)<.13).length>2){ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(x,y,Math.max(11,s*.19)+(still?0:Math.sin(time*3)*1.5),0,7);ctx.stroke()}}
 // the cross for Joris
 const cr=drag?.k==='item'&&drag.id==='cross'&&drag.moved?drag.w:S.placed.cross;if(cr&&(phase!=='museum'||S.ending==='empty')&&!(S.placed.home||S.placed.monster)){const a=phase==='museum'?.30*(S.crossA??1):.9,c=.17;graph([cr[0]-c,cr[1]-c],[cr[0]+c,cr[1]+c],a);graph([cr[0]+c,cr[1]-c],[cr[0]-c,cr[1]+c],a)}
 // the ship's track
 if(track.length){ctx.fillStyle='rgba(150,30,20,.85)';for(const p of track){const[x,y]=toS(p[0],p[1]+.02);ctx.beginPath();ctx.arc(x,y,Math.max(1.3,s*.017),0,7);ctx.fill()}}
 if(drag?.k==='pencil'){const[x,y]=toS(...drag.a),r=Math.max(46,s*.62),l=drag.line;ctx.lineWidth=1.3;for(let i=0;i<16;i++){const a=i*Math.PI/8,on=l&&l.n===i&&l.len>0;ctx.strokeStyle=on?'#b3301f':'rgba(47,91,148,.65)';ctx.lineWidth=on?3:i%2?1:1.7;const r0=i%2?r*.84:i%4?r*.76:r*.68;ctx.beginPath();ctx.moveTo(x+Math.sin(a)*r0,y-Math.cos(a)*r0);ctx.lineTo(x+Math.sin(a)*r,y-Math.cos(a)*r);ctx.stroke()}ctx.strokeStyle='rgba(47,91,148,.65)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();ctx.fillStyle='#2f5b94';ctx.font='17px FellSC, Georgia';ctx.textAlign='center';for(const[t,a]of[['N',0],['E',1],['S',2],['W',3]])ctx.fillText(t,x+Math.sin(a*Math.PI/2)*(r+12),y-Math.cos(a*Math.PI/2)*(r+12)+6);
  if(l&&l.len>0){graph(l.a,l.b,1);const[a,b]=toS(...l.b);ctx.fillStyle='rgba(62,58,60,.9)';for(let d=.5;d<l.len+.01;d+=.5){const t=d/l.len,q=toS(mix(l.a[0],l.b[0],t),mix(l.a[1],l.b[1],t));ctx.beginPath();ctx.arc(...q,d%1?1.8:3.4,0,7);ctx.fill()}chip(`${WINDS[l.n]}, ${days(l.len)}`,a,b-40)}}
 else if(drag?.k==='arc'&&drag.r){const[x,y]=toS(...drag.a);round(drag.a,drag.r,1);const p=hover||drag.a,g=Math.atan2(p[1]-drag.a[1],p[0]-drag.a[0]),e=[drag.a[0]+Math.cos(g)*drag.r,drag.a[1]+Math.sin(g)*drag.r],[u,v]=toS(...e);ctx.strokeStyle='rgba(47,91,148,.8)';ctx.lineWidth=1.6;const hx=(x+u)/2+Math.sin(g)*drag.r*s*.0,hy=Math.min(y,v)-Math.max(60,s*1.1);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(hx,hy);ctx.lineTo(u,v);ctx.stroke();ctx.beginPath();ctx.arc(hx,hy,6,0,7);ctx.stroke();chip(days(drag.r),u,v-34)}
 else if(phase==='draw'&&!drag){const q=hover&&near(hover,points(),Math.max(.42,24/s));const pulse=S.ch===0&&!S.pencil.length?TRUE.vlies:null;for(const[p,c]of[[q,'#2f5b94'],[pulse,'#b3301f']])if(p){const[x,y]=toS(...p);ctx.strokeStyle=c;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(x,y,Math.max(13,s*.2)*(p===pulse&&!still?1.15+.2*Math.sin(time*3):1),0,7);ctx.stroke()}}
 if(drag?.k==='item'&&drag.moved&&drag.snap&&phase==='draw'){const[x,y]=toS(...drag.snap);if(near(drag.snap,ends(),.01)){ctx.strokeStyle='#b3301f';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(x,y,15,0,7);ctx.stroke()}}
 if(phase==='colour'&&brush){const[x,y]=brush,r=Math.max(20,s*.30);ctx.strokeStyle='rgba(47,91,148,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();ctx.fillStyle='rgba(47,91,148,.18)';ctx.fill()}
}
function lampGlow(){const el=$('#glow')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'glow'}));const[x,y]=toS(TRUE.home[0]+.19,TRUE.home[1]-.13);const r=cam.s*1.1;el.style.cssText=`position:fixed;pointer-events:none;left:${x-r}px;top:${y-r}px;width:${r*2}px;height:${r*2}px;mix-blend-mode:screen;opacity:${lamp*(.86+.08*Math.sin(time*6)+.06*Math.sin(time*9.7))};background:radial-gradient(circle,#fff3b0 0,#ffc95a 3%,#ff9d2e66 14%,#c05a1022 38%,transparent 62%)`}
let prev=0;function frame(t){const dt=Math.min(.1,(t-prev)/1000||.016);prev=t;time+=dt;
 const as=anims;anims=[];const keep_=[];for(const a of as){a.t+=dt*speed*(window.hearsay?.fast||1);const x=Math.min(1,a.t/a.d);a.fn(a.ease(x));if(x<1)keep_.push(a);else a.ok()}anims=[...keep_,...anims];
 const k=1-Math.exp(-dt*(phase==='museum'?1.1:3.6)*(window.hearsay?.fast||1));if(goal){cam.x=mix(cam.x,goal.x,k);cam.y=mix(cam.y,goal.y,k);cam.s*=Math.pow(goal.s/cam.s,k);if(Math.abs(cam.s-goal.s)<.02&&Math.abs(cam.x-goal.x)<.002&&Math.abs(cam.y-goal.y)<.002){cam={...goal};if(phase==='draw'||phase==='clerk')goal=null}}
 env.night=mix(env.night,envT.night,1-Math.exp(-dt*1.6));env.wall=mix(env.wall,envT.wall,1-Math.exp(-dt*1.6));if(env.wall<.003)env.wall=0;env.time=time;env.sweep=((S.ch*.13)%.4)-.15+Math.sin(time*.01)*.05;
 if(phase!=='title'&&$('#scene').hidden&&$('#print').hidden){g.draw(cw,ch,dpr,cam,sprites(),env);overlay();if(lamp>0||$('#glow'))lampGlow()}
 blink();requestAnimationFrame(frame)}
// ---------- start
async function begin(cont){audio.start();if(!cont){S=fresh();save()}for(const k in fe)delete fe[k];$('#title').hidden=true;phase='watch';cam=home();
 while(S.ch<7){if(S.ch===6&&S.cross)break;await chapter(CHAPTERS[S.ch]);if(S.ch<6){S.ch++;S.seen=0;S.told=0;S.shipName=null;save()}else break}
 await finale()}
$('#snd').onclick=e=>{const v=audio.toggle();e.target.textContent=v?'Sound on':'Sound off';e.target.setAttribute('aria-pressed',v)};
$('#full').onclick=()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch?.(()=>{})};
if(!document.documentElement.requestFullscreen)$('#full').hidden=true;
document.addEventListener('visibilitychange',()=>audio.hush(document.hidden));
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#print').hidden)$('#print button').click();if((e.ctrlKey||e.metaKey)&&e.key==='z'&&phase==='draw'){S.pencil.pop();save();audio.fx('rub')}if(e.key===' '&&phase==='voyage')speed=5});addEventListener('keyup',()=>speed=1);
(async()=>{const go=$('#start');if(!g.init(view)){go.textContent='This game needs WebGL 2, and this browser does not offer it.';return}
 const names=[...Object.keys(META).flatMap(k=>[k+'.ink',k+'.wash']),'carpet','cartouche','quarter'];let n=0;const L=$('#load');
 try{await Promise.all([...names.map(k=>img(k).then(()=>{L.textContent=`Unrolling the sheet, ${Math.round(++n/names.length*100)}%`})),...['Fell','FellI','FellSC','FellBig'].map(f=>document.fonts.load('20px '+f))])}catch{go.textContent='A picture did not arrive. Please reload.';return}
 for(const k of Object.keys(META)){g.tex(k+'.ink',IMG[k+'.ink']);g.tex(k+'.wash',IMG[k+'.wash'])}g.tex('carpet',IMG.carpet,true);g.tex('base',drawSheet(IMG.cartouche,innerWidth*devicePixelRatio>1500?228:170));
 resize();const old=load();go.innerHTML='';const btn=(t,c,f)=>{const b=document.createElement('button');b.className=c;b.textContent=t;b.onclick=f;go.append(b);return b};
 if(old&&(old.ch||old.seen)){btn('Continue','ink',()=>{S=old;begin(true)});btn('Begin again','ink',()=>begin(false))}else btn('Begin','ink',()=>begin(false));
 // the rest of the pictures, quietly
 for(const n of['room','night','quay','nutmeg','south','dogview','chair0'])new Image().src=`assets/${n}.webp`;for(const w in FRAMES)for(const f of FRAMES[w])new Image().src=face(w,f);
 requestAnimationFrame(frame)})();
window.hearsay={get S(){return S},set S(v){S=v},get phase(){return phase},get cam(){return cam},toS,TRUE,CHAPTERS,plan,fast:1,save,F,get ship(){return ship},get goal(){return goal},get tool(){return tool},meet};
