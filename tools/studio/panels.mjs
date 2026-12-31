// Whole walls of tiles. 20 units to a tile.
import {Paint,fire,png,noise,fbm} from './delft.mjs';import {ring,mix,curveOf,ship} from './tiles.mjs';
const PI=Math.PI,sin=Math.sin,cos=Math.cos,box=(x,y,w,h)=>[[x,y,1],[x+w,y,1],[x+w,y+h,1],[x,y+h,1]];
const rnd=i=>{const v=sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
export function cloud(p,x,y,s,seed=1,d=.22){p.at({x,y,s},()=>{const top=[];const n=7;for(let i=0;i<=n;i++){const t=i/n;top.push([mix(-26,26,t),-sin(t*PI)*(9+5*rnd(seed+i))-1])}
 const lobes=[];for(let i=0;i<n;i++){const a=top[i],b=top[i+1],h=3.4+1.8*rnd(seed*3+i),dx=b[0]-a[0],dy=b[1]-a[1];lobes.push([...a,1],[a[0]-dx*.02,a[1]-h*.7+dy*.1],[a[0]+dx*.5,a[1]+dy*.5-h*1.15],[b[0]+dx*.02,b[1]-h*.7-dy*.1])}lobes.push([...top[n],1]);const P=[...lobes,[16,2.6],[2,1.6],[-14,2.8]];p.clear(P);p.wash(P,{g:[0,-14,0,4,.02,d*1.7],wob:.2,edge:.4});for(let i=0;i<n;i++){const a=top[i],b=top[i+1],m=lobes[i*4+2];p.stroke([a,...lobes.slice(i*4+1,i*4+4),b],{w:.7,d:.85,a:.5,z:.2});if(i%2)p.stroke([[a[0]+2,a[1]+3],[m[0]+1,m[1]+4],[b[0],b[1]+4.5]],{w:.5,d:.45})}
 for(let i=0;i<5;i++)p.stroke([[-24+i*7,3+i*.7],[-10+i*7,4+i*.6],[4+i*7,3.4+i*.7]],{w:.7,d:.4,dry:.35})})}
export function sea(p,y0,y1,{w=320,rows=9,seed=2,skip=()=>0}={}){for(let r=0;r<rows;r++){const t=r/(rows-1),y=mix(y0,y1,Math.pow(t,1.45)),amp=mix(.5,8,t*t),len=mix(14,58,t),off=rnd(seed+r)*len;const P=[];const cr=[];
  for(let x=-len;x<=w+len;x+=len){const k=rnd(seed*7+r*31+Math.round(x/len));cr.push([x+off,y-amp*(.7+.7*k),k]);P.push([x+off-len*.5,y+amp*.45],[x+off-len*.16,y-amp*.2],[x+off,y-amp*(.7+.7*k)],[x+off+len*.10,y-amp*.55*(.7+.7*k)])}
  const Q=[[-90,y1+60,1],...P,[w+90,y1+60,1]];p.clear(Q);const d=mix(.16,.5,t);p.wash(Q,{g:[0,y-amp,0,y+amp*2.2+4,d*.5,d],wob:0,edge:.3});p.stroke(P,{w:mix(.45,1.15,t),d:mix(.7,1.2,t),a:1,z:1,belly:0});
  for(let j=0;j<cr.length;j++){const[x,yy,k]=cr[j];if(t<.2)continue;const h=amp*(1+k);
   // foam curling off the top, and the hollow of the wave
   if(k>.42&&t>.35){const F=[[x-len*.17,yy+h*.34,1],[x-len*.15,yy+h*.02],[x-len*.09,yy+h*.06,1],[x-len*.07,yy-h*.26],[x-len*.005,yy-h*.14,1],[x+len*.03,yy-h*.34],[x+len*.08,yy-h*.02,1],[x+len*.13,yy-h*.04],[x+len*.15,yy+h*.36],[x+len*.12,yy+h*.30,1],[x+len*.07,yy+h*.46],[x+len*.03,yy+h*.24,1],[x-len*.02,yy+h*.44],[x-len*.06,yy+h*.28,1],[x-len*.11,yy+h*.46]];p.form(F,{d:.02,w:.6,l:.85})}
   for(let q=0;q<5;q++){const u=(q+1)/6;p.stroke([[x+len*(.12+u*.02),yy+h*(.45+u*.7)],[x+len*(.26+u*.05),yy+h*(.85+u*.75)],[x+len*(.50-u*.10),yy+h*(1.02+u*.75)]],{w:mix(.4,.8,t),d:.75-.4*u,dry:.15})}
   p.stroke([[x-len*.36,yy+h*1.25],[x-len*.2,yy+h*.86],[x-len*.07,yy+h*.42]],{w:mix(.4,.7,t),d:.55})}}}
// a ship worth looking at: 100 high, sailing right, water line at y=0
export function bigShip(p){const rope=(a,b,w=.4)=>p.stroke([a,[(a[0]+b[0])/2,(a[1]+b[1])/2+.8],b],{w,d:1,a:1,z:1,belly:0});
 const M=[[-24,-78],[2,-94],[27,-76]];
 for(const[x,h]of M)for(let i=0;i<4;i++){rope([x,h+16],[x-11+i*7,-14],.36)}rope([27,-72],[58,-32]);rope([2,-90],[27,-60]);rope([27,-46],[56,-30]);rope([-24,-70],[-41,-26]);
 for(const[x,h]of M)p.form([[x-1,-10,1],[x-.6,h,1],[x+.6,h,1],[x+1,-10,1]],{d:.55,w:.55});p.form([[34,-16,1],[60,-32.4],[61,-31],[36,-11,1]],{d:.55,w:.55});
 const sail=(x,y,w,h,k)=>{const a=w*.5,b=w*.56,S=[[x-a,y,1],[x+a*.9,y-.6,1],[x+a+5.4,y+h*.30],[x+b+4.6,y+h*.72],[x+b,y+h,1],[x+b*.3,y+h-4.4],[x-b*.5,y+h-3.2],[x-b,y+h+.6,1],[x-b+3.4,y+h*.68],[x-a+4,y+h*.28]];
  p.form(S,{g:[x+b,y+h*.2,x-b,y+h*.9,.02,.5],w:.85},()=>{for(let i=1;i<5;i++){const t=i/5;p.stroke([[mix(x-a,x+a*.9,t),y],[mix(x-a+5,x+a+6,t),y+h*.42],[mix(x-b,x+b,t),y+h]],{w:.36,d:.5})}p.stroke([[x-a,y+3],[x,y+3.7],[x+a+3,y+2.8]],{w:.36,d:.6});for(let i=0;i<9;i++)p.stroke([[x-a+2+i*w*.11,y+2.4],[x-a+2.3+i*w*.11,y+5.4]],{w:.3,d:.7})});
  p.stroke([[x-a-2.6,y-.4],[x,y-1.2],[x+a+2,y-1]],{w:1.3,d:1.2,a:.7,z:.7})};
 sail(-24,-52,21,24);sail(-24,-70,15,16);sail(27,-50,23,27);sail(27,-68,16.5,16);sail(2,-60,30,36);sail(2,-82,22,20);
 for(const[x,h]of M){p.form([[x,h,1],[x+7,h-3.4],[x+13,h-1.4],[x+19,h-3.6,1],[x+17.4,h+2.6],[x+12,h+3.8],[x+6,h+2.2],[x,h+5.4,1]].map(([a,b,c])=>[2*x-a,b,c]),{d:.02,w:.5},()=>{p.wash(box(x-20,h-5,20,4.3),{d:.95,wob:.2});p.wash(box(x-20,h+2.1,20,4),{d:.45,wob:.2})})}
 for(const[x,y]of[[2,-61.6],[27,-51]])p.form([[x-3.4,y],[x+3.4,y],[x+2.4,y+3.4],[x-2.4,y+3.4]],{d:.8,w:.45});
 // the hull: high behind, low before, with a gallery and gilded curls saved out white
 const hull=[[-46,-38,1],[-44,-20],[-41,-4],[-34,7],[-6,10],[26,8],[38,-1],[44,-15,1],[39,-17],[33,-15.5,1],[30,-11,1],[-12,-9.6,1],[-14,-18,1],[-28,-20.6,1],[-29,-31,1]];
 p.form(hull,{g:[0,-30,0,9,.42,1.0],w:.95},()=>{for(let i=0;i<8;i++){const y=-15+i*3.2;p.stroke([[-46,y-9+i*1.1],[-26,y-3+i*.4],[4,y+.8],[28,y-1.6],[44,y-9]],{w:.42,d:.95})}p.stroke([[-46,-22],[-26,-12.6],[4,-6.6],[28,-8.6],[44,-17]],{w:1.5,erase:.85});p.stroke([[-46,-14],[-26,-5.6],[4,.6],[28,-1.8],[42,-10]],{w:.9,erase:.8});
  for(const[x,y]of[[-22,-4.4],[-11,-1.6],[0,-.2],[11,-.4],[22,-2]]){p.form(box(x-1.7,y-1.7,3.6,3.4),{d:1.8,w:.4});p.stroke([[x-1.8,y-2.3],[x+2,y-2.3]],{w:.6,erase:.9})}
  for(let i=0;i<4;i++){p.form(box(-43.4+i*3.6,-32.6+i*.9,2.6,4.6),{d:.04,w:.4,l:1.2});p.stroke([[-42.1+i*3.6,-32.6+i*.9],[-42.1+i*3.6,-28+i*.9]],{w:.3,d:.9})}});
 p.form([[-49.4,-40,1],[-30,-33.6,1],[-28.4,-30.6,1],[-47,-36,1]],{d:.03,w:.5});p.form([[-14,-19.4,1],[-29,-22.8,1],[-29,-20.4,1],[-13,-17.2,1]],{d:.03,w:.45});p.form([[-49,-41],[-52,-46],[-49,-50],[-46,-46],[-47,-41]],{d:.05,w:.5},()=>p.wash(ring(-49,-45,1.6),{d:.5}));
 // three heads over the rail, looking the wrong way
 for(const[x,y]of[[-9,-10.6],[-4.4,-10.4],[17,-11.6]]){p.form([[x-1.8,y+1,1],[x-1.6,y-2.4],[x,y-3.4],[x+1.6,y-2.4],[x+1.8,y+1,1]],{d:.5,w:.35});p.form(ring(x+.2,y-4.6,1.5,12),{d:.03,w:.36});p.form([[x-1.7,y-5,1],[x,y-7],[x+1.8,y-5,1]],{d:.9,w:.3})}}
// the thing itself, facing left. head about 40 high; water at y=0
export function monster(p){
 const coil=(x,r,h,k)=>{const O=[],I=[];for(let i=0;i<=16;i++){const a=PI-i/16*PI;O.push([x+cos(a)*r,-sin(a)*h]);I.push([x+cos(a)*r*.42,-sin(a)*h*.36])}const B=[[x-r,8,1],...O,[x+r,8,1],[x+r*.42,8,1],...I.reverse(),[x-r*.42,8,1]];
  p.form(B,{g:[x-r*.4,-h,x+r*.8,2,.28,.95],w:1},()=>{for(let i=0;i<=16;i++)for(let j=0;j<4;j++){const a=PI-(i+(j%2)*.5)/16*PI,q=.98-j*.15;const cx=x+cos(a)*r*q,cy=-sin(a)*h*q,s=1.9;p.stroke([[cx-s*sin(a)*1,cy-s*cos(a)],[cx-cos(a)*1.9,cy+sin(a)*1.9],[cx+s*sin(a),cy+s*cos(a)]],{w:.42,d:.9})}});
  for(let i=1;i<9;i++){const a=PI-i/9*PI,b=a-.12,c=a+.12;p.form([[x+cos(c)*r*1.0,-sin(c)*h*1.0,1],[x+cos(a+.02)*r*1.17,-sin(a+.02)*h*1.22,1],[x+cos(b)*r*1.0,-sin(b)*h*1.0,1]],{d:.75,w:.5})}};
 // tail first, then the coils towards us
 p.form([[86,6,1],[88,-10],[91,-20],[82,-25],[74,-32],[73,-42,1],[82,-38],[91,-29],[97,-26],[106,-33],[117,-36,1],[113,-25],[104,-18],[96,-16],[95,-6],[95,6,1]],{g:[76,-40,112,-10,.95,.35],w:.95},()=>{for(let i=0;i<7;i++){p.stroke([[91,-20],[84-i*1.4,-27+i*.8],[74+i*.7,-41+i*2.4]],{w:.45,d:1.1});p.stroke([[97,-20],[104,-23+i*.8],[116-i*.6,-35+i*2]],{w:.45,d:1.1})}});
 coil(68,12,17);coil(44,16,25);
 // neck
 const neck=[[2,8,1],[4,-10],[10,-24],[9,-34],[24,-42],[30,-28],[29,-12],[31,8,1]];p.form(neck,{g:[6,-14,31,-10,.2,.95],w:1},()=>{for(let i=0;i<9;i++)p.stroke([[3,2-i*4.4],[8,4-i*4.4],[13,2.6-i*4.4]],{w:.6,d:.85});for(let i=0;i<8;i++)for(let j=0;j<4;j++){const x=16+j*4+(i%2)*2,y=4-i*5;p.stroke([[x-1.8,y],[x,y+1.8],[x+1.8,y]],{w:.42,d:.9})}});
 for(let i=0;i<6;i++){const t=i/5;const x=mix(31.4,27,t),y=mix(2,-38,t);p.form([[x-1,y+3.6,1],[x+7-t*2,y-2.6,1],[x-1.4,y-3.6,1]],{d:.75,w:.5})}
 // two spouts, like a bad fountain
 for(const g of[-1,1]){const S=[[8,-50],[8+g*1.6,-66],[8+g*6,-78],[8+g*13,-82]],T=[[11,-50],[11+g*1.6,-64],[11+g*5.4,-73.6],[11+g*11,-77]];p.form([...S,...T.reverse()],{d:.02,w:.6});p.between(S.slice(0,4),T.slice().reverse(),4,{w:.36,d:.6});const c=[9.5+g*15,-80];p.form([[c[0]-6,c[1]+3],[c[0]-7,c[1]-3],[c[0]-2,c[1]-7],[c[0]+4,c[1]-6],[c[0]+7,c[1]-1],[c[0]+5,c[1]+4],[c[0],c[1]+2.6]],{d:.05,w:.6});for(let i=0;i<9;i++)p.stroke([[c[0]-6+i*1.6,c[1]+4+2*rnd(i)],[c[0]-6.6+i*1.7,c[1]+8+5*rnd(i+4)]],{w:.6,d:.6})}
 // head: a horse, a boar, a dog, nobody had seen one
 const hd=[[24,-40],[27,-48],[22,-53],[13,-53.6],[5,-50],[-4,-45.6],[-13,-43.8],[-19.6,-43.4],[-22.6,-39.6],[-20.6,-36],[-14,-34.8],[-7,-34.4],[-4,-31.4,1],[-11,-30.4],[-17,-28.6],[-17.6,-25],[-13,-22.6],[-4,-23],[5,-25.6],[14,-30]];
 p.form([[-4,-36,1],[-19,-36,1],[-16,-27,1],[-2,-27,1]],{d:1.6,w:.5});p.form([[-6,-31.4],[-13,-31.8],[-19,-34.6],[-21,-33],[-15,-29.4],[-7,-28.4]],{d:.3,w:.5});
 p.form(hd,{g:[-14,-50,20,-26,.16,.8],w:1.05},()=>{p.wash([[-2,-34],[8,-32],[16,-40],[24,-38],[16,-24],[-2,-21]],{d:.4,soft:3});for(let i=0;i<5;i++)p.stroke([[-10+i*3.4,-45.4-i*.7],[-9+i*3.4,-42.8-i*.6],[-7.4+i*3.4,-45.8-i*.9]],{w:.5,d:.9});for(let i=0;i<22;i++){const x=4+rnd(i)*16,y=-42+rnd(i+30)*14;p.stroke([[x-1.2,y],[x,y+1.1],[x+1.2,y]],{w:.38,d:.8})}});
 for(const[x,y,h]of[[-15,-35.4,6.4],[-9,-35,3],[-5,-34.6,3.4]])p.form([[x-1.2,y,1],[x-.4,y-h*(h>5?1.6:-1),1],[x+1.5,y,1]],{d:.01,w:.45});for(const x of[-15,-11,-7])p.form([[x-1,-29.6,1],[x,-32.4,1],[x+1,-29.8,1]],{d:.01,w:.4});
 p.wash(ring(-18.6,-41,1.1,12,.8),{d:1.5});p.stroke([[-20.6,-41],[-18.6,-42.8],[-16.6,-41.2]],{w:.55,d:1.2});
 p.form(ring(3,-44.4,4.3,24,4),{d:.02,w:.95,l:1.25});p.wash(ring(1.6,-44,1.7,16),{d:1.6,wob:0});p.clear(ring(1,-44.8,.55,10));p.stroke([[-2.6,-46.6],[2,-50],[8.4,-47.6]],{w:1.6,d:1.2});p.stroke([[0,-39.6],[3.4,-38.8],[7,-40.6]],{w:.5,d:.9});
 for(const[a,b]of[[[14,-50],[22,-66]],[[21,-49],[32,-61]]]){p.form([[a[0]-2.6,a[1]+2,1],[a[0]-1.4,a[1]-8],[b[0],b[1],1],[b[0]+.4,b[1]+9],[a[0]+4,a[1]+3,1]],{d:.42,w:.8},()=>p.wash([[a[0],a[1]+1],[a[0]+.4,a[1]-7],[b[0]-.4,b[1]+4],[a[0]+2.4,a[1]]],{d:.8,soft:.8}))}
 for(let i=0;i<7;i++)p.stroke([[21+i*.9,-50+i*2.8],[27+i*.7,-51+i*3],[30+i*.5,-46+i*3.2]],{w:.9,d:1,z:.1})}
function sun(p,x,y,r){p.clear(ring(x,y,r));for(let i=0;i<32;i++){const a=i/32*2*PI,l=i%2?1.5:2.1;p.stroke([[x+cos(a)*r*1.18,y+sin(a)*r*1.18],[x+cos(a+(i%2?0:.05))*r*l,y+sin(a+(i%2?0:.05))*r*l]],{w:i%2?.6:1.1,d:.7,a:1})}p.form(ring(x,y,r,40),{d:.05,w:.8});p.at({x,y,s:r/15},()=>face(p,{shape:ring(0,0,13,30),ear:0,smile:.8,wr:.3,cheek:1.4,nose:.7,look:-.5}));}
const gulls=(p,L)=>{for(const[x,y,s]of L)p.stroke([[x-5*s,y-1.6*s],[x-2*s,y-2.6*s],[x,y,1],[x+2.2*s,y-2.8*s],[x+5.6*s,y-1.2*s]],{w:.8*s,d:1.1})};
export function title(tall){const w=tall?180:320,h=tall?380:180,p=new Paint(w*6,h*6,6);
 if(tall){p.wash([[-9,90],[190,90],[190,186],[-9,186]],{g:[0,84,0,186,.0,.26],wob:0,edge:0});cloud(p,30,112,1.05,3);cloud(p,148,104,.95,8);gulls(p,[[126,132,.8],[140,126,.6],[112,96,.7]]);
  for(let i=0;i<14;i++)p.stroke([[rnd(i)*120,170+i*.9],[60+rnd(i)*110,170.4+i*.9]],{w:.6,d:.4,dry:.3});
  sea(p,184,392,{w,rows:10,seed:4});p.at({x:62,y:208,s:1.02},()=>bigShip(p));wave(p,-12,150,217,3.4);p.at({x:78,y:284,s:.94},()=>monster(p));wave(p,44,200,290,4.4)}
 else{p.wash([[-9,40],[330,40],[330,96],[-9,96]],{g:[0,36,0,98,0,.24],wob:0,edge:0});cloud(p,26,60,1.0,3);cloud(p,146,30,1.05,8);cloud(p,300,76,.85,5);gulls(p,[[122,60,.8],[134,54,.6],[206,70,.7]]);
  sea(p,97,196,{w,rows:8,seed:4});p.at({x:82,y:128,s:1.05},()=>bigShip(p));wave(p,20,150,137,3.6);p.at({x:176,y:142,s:.98},()=>monster(p));wave(p,150,300,147,4.4)}
 return fire(p,{tile:20,seed:3,chips:.9})}
// the water in front of things
function wave(p,x0,x1,y,a){const n=Math.round((x1-x0)/17),P=[];for(let i=0;i<=n;i++){const x=mix(x0,x1,i/n);P.push([x-5,y+a*.6],[x,y-a*(.3+.7*rnd(i+y))*(i%n?1:0)],[x+3,y])}const Q=[...P,[x1,y+a*2],[mix(x0,x1,.5),y+a*3.4],[x0,y+a*2]];p.clear(Q);p.wash(Q,{g:[0,y-a,0,y+a*3,.12,.5],wob:0,edge:.2});p.stroke(P,{w:.95,d:1.15,a:.2,z:.1});for(let i=0;i<n*2;i++){const x=mix(x0+8,x1-22,rnd(i*3+y)),yy=y+a*(1+1.6*rnd(i*5+y));p.stroke([[x,yy],[x+7,yy+1.1],[x+15,yy-.2]],{w:.6,d:.7,dry:.2})}}
export const PANELS={title:()=>title(0),titletall:()=>title(1)};
if(process.argv[1].endsWith('panels.mjs')){const[,,who,out='/tmp']=process.argv;for(const k of who.split(',')){const t=Date.now();png(`${out}/${k}.png`,PANELS[k]());console.log(k,Date.now()-t)}}
