// Pen and brown ink on paper: Wouter's two drawings and Pieter Vos's print of the quarter.
import {Paint,fire,png} from './delft.mjs';import {ring,mix} from './tiles.mjs';
const PI=Math.PI,rnd=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
const sheet=()=>{const p=new Paint(1260,600,12.6);return p};
const water=(p,hz,seed)=>{p.stroke([[2,hz],[50,hz+.15],[98,hz]],{w:.28,d:.95,a:1,z:.6});for(let i=0;i<40;i++){const y=hz+.9+Math.pow(rnd(i+seed),1.5)*11,x=3+rnd(i*3+seed)*82,l=3+rnd(i*5+seed)*12;p.stroke([[x,y],[x+l*.5,y+.12*(rnd(i)-.5)*4],[x+l,y]],{w:.2+.1*rnd(i),d:.75,dry:.12})}};
// parallel pen strokes laid inside a shape
const hatch=(p,sh,[x0,y0,x1,y1],sl,gap,o={})=>p.inside(sh,()=>{const n=Math.ceil((x1-x0+Math.abs(sl)*(y1-y0))/gap);for(let i=0;i<n;i++){const x=x0-(sl>0?sl*(y1-y0):0)+i*gap+(rnd(i+y0)-.5)*gap*.5;p.stroke([[x,y0],[x+sl*(y1-y0)*.5+.12,(y0+y1)/2],[x+sl*(y1-y0),y1]],{w:.17,d:.9,a:.8,z:.3,...o})}});
const palm=(p,x,y,s)=>p.at({x,y,s},()=>{p.stroke([[0,0],[.5,-2.6],[.2,-5.2]],{w:.42,d:1.1,a:1,z:.7});for(let i=0;i<7;i++){const a=-PI*.98+i/6*PI*.96;p.stroke([[.2,-5.2],[.2+Math.cos(a)*1.9,-5.9+Math.sin(a)*1.5],[.2+Math.cos(a)*3.5,-4.5+Math.sin(a)*1.3]],{w:.5,d:1,a:.6,z:.1})}});
const pt=(p,s)=>s; const O={w:.38,l:1.15};
function south(){const p=sheet(),hz=32.5;
 // Bird Rock, near and steep, white on top
 const A=[[17,hz+.4,1],[17.6,27],[17.4,22.4,1],[20.4,21.2],[23,21.8,1],[23.4,16],[23,9.6,1],[25.6,7.4],[29.4,7.8],[31.4,10,1],[31,17],[31.8,23],[31.6,hz+.4,1]],B=[[30.4,hz+.5,1],[31,25],[30.6,18.4],[31.6,13.2,1],[36,12.2],[42,13.6],[48.6,13.8],[52.6,15.8,1],[52,21],[53.4,27],[53,hz+.5,1]],C=[[52,hz+.4,1],[52.6,26],[52.8,22.6,1],[56.4,22],[59.6,23.2,1],[59.4,28],[60.4,hz+.4,1]];
 p.form(C,{...O,g:[52,0,60,0,.1,.5]});hatch(p,C,[54,22,61,33],-.12,.62);
 p.form(A,{...O,g:[20,0,32,0,0,.36]},()=>{for(const x of[19.6,25.6,28.4])p.stroke([[x,14+rnd(x)*8],[x+.5,24],[x-.2,33]],{w:.26,d:.9})});hatch(p,[[27,11,1],[32,11,1],[32,34,1],[28.4,34,1],[27.4,22]],[26,10,33,33],-.1,.6);
 p.form(B,{...O,g:[34,0,53,0,0,.4]},()=>{for(const[x,y]of[[34,19],[38.4,21],[42.6,18.6],[45,22]])p.stroke([[x,y],[x+.7,y+5],[x-.3,33]],{w:.28,d:.95})});hatch(p,[[45.6,16,1],[53,16,1],[54,34,1],[47,34,1],[46.6,24]],[45,15,55,33],-.08,.62);hatch(p,[[49.4,17,1],[53,17,1],[54,34,1],[50.4,34,1]],[45,15,55,33],.5,.8,{d:.7});
 for(const q of[[[23.2,12],[24.6,13.4],[26,12.4],[27.4,14],[29,12.6],[31.2,13.4]],[[31.2,17.4],[33.4,18.6],[35.4,16.8],[38,19],[41,17.2],[44,18.6],[47,17],[49.6,18.8],[52.4,18]]])p.stroke(q,{w:.26,d:.85});
 for(const[x,y,s]of[[14,14,1],[20,10.6,.7],[35.6,7.4,.9],[40,9.4,.7],[45.4,6.2,1],[50,9.6,.6],[56,15,.8],[11,20,.6],[38,4.6,.6]])p.stroke([[x-1.5*s,y-.7*s],[x-.7*s,y-1*s],[x,y,1],[x+.8*s,y-1.1*s],[x+1.7*s,y-.5*s]],{w:.3*s,d:1.1});
 // the Smoke, small and far
 const V=[[70,hz+.2,1],[74,30.2],[77.2,26.4],[79,22.8,1],[80,23.3],[81.2,22.7,1],[83.2,26.6],[86.6,30.2],[91,hz+.2,1]];p.form(V,{w:.32,l:1.05,g:[77,0,88,0,0,.32]},()=>{for(let i=0;i<7;i++)p.stroke([[79.6+i*.3,23.4],[80.6+i*.9,28],[82+i*1.5,33]],{w:.17,d:.8})});for(let i=0;i<9;i++)palm(p,71.5+i*2.2+rnd(i)*.8,hz+.1,.30+.08*rnd(i+4));
 const S=[[79.2,22.4],[78,19.6],[79,17],[76.4,15],[76.6,12],[73,10.8],[72.6,7.8],[68.6,7],[64.6,5.4],[62.4,7],[64,9.4],[67.4,10],[68.6,12.6],[72,13.4],[72.6,16.4],[76,17.6],[77.2,20.2],[78.6,22.6]];p.form(S,{w:.3,l:.95,g:[66,6,74,16,0,.22]},()=>{for(const[x,y]of[[66,8],[70.4,9.8],[73.6,13],[76,16.6]]){p.stroke([[x-1.4,y+.6],[x,y-1],[x+1.6,y]],{w:.2,d:.7});p.stroke([[x-.6,y+1.6],[x+.6,y+.5],[x+1.8,y+1.2]],{w:.18,d:.6})}});
 water(p,hz,3);return fire(p,{pen:1})}
function dogview(){const p=sheet(),hz=32.5;
 // behind: the flat mountain, the church, the fort and its flag
 const M=[[40,hz,1],[43.4,24],[46.4,15.4],[48.6,11.2,1],[56,10.4],[66,10.8],[76,10.2],[80.2,11.4,1],[83.4,17],[88,25],[95,hz,1]];p.form(M,{w:.3,l:.8,g:[56,0,92,0,0,.26]},()=>{for(let i=0;i<13;i++)p.stroke([[50+i*2.6,11.4],[49.4+i*2.9,17],[47.6+i*3.5,24+rnd(i)*5]],{w:.18,d:.5+.2*(i>7)});});
 const wall=[[58,hz,1],[58,25.4,1],[90,25.4,1],[90,hz,1]];
 p.form([[70.6,27,1],[70.6,17,1],[75.6,17,1],[75.6,27,1]],{w:.3,l:.95,d:.05},()=>{p.wash([[72.2,19,1],[74,19,1],[74,22.4,1],[72.2,22.4,1]],{d:1});p.wash([[74.4,16],[76,16],[76,28],[74.4,28]],{d:.35})});p.form([[70,17.1,1],[73.1,4.8,1],[76.2,17.1,1]],{w:.3,l:1,g:[71,0,76,0,.15,.8]});p.stroke([[73.1,5],[73.1,2.6]],{w:.24,d:1.1,a:1,z:1});p.stroke([[72.2,3.5],[74,3.5]],{w:.24,d:1.1,a:1,z:1});
 for(const[x,w]of[[61,5],[65.4,4.6],[77.6,5],[82.6,5.4]]){p.form([[x,27,1],[x,22.6,1],[x+w*.5,19.4,1],[x+w,22.6,1],[x+w,27,1]],{w:.28,l:.9,d:.04},()=>{p.wash([[x+w*.35,23.4],[x+w*.6,23.4],[x+w*.6,25.4],[x+w*.35,25.4]],{d:.9});p.wash([[x+w*.7,19],[x+w+1,22],[x+w+1,27],[x+w*.7,27]],{d:.3})})}
 p.form(wall,{w:.32,l:1,d:.05},()=>{for(let i=0;i<4;i++)p.stroke([[58,26.6+i*1.7],[90,26.6+i*1.7]],{w:.16,d:.6});for(let i=0;i<34;i++)p.stroke([[58.4+i*.96+(i%2)*.3,25.5+(i%4)*1.7],[58.4+i*.96+(i%2)*.3,27.1+(i%4)*1.7]],{w:.16,d:.6})});for(let i=0;i<13;i++)p.form([[58.4+i*2.5,25.5,1],[58.4+i*2.5,24,1],[59.7+i*2.5,24,1],[59.7+i*2.5,25.5,1]],{w:.24,l:.95,d:.02});
 p.stroke([[52.6,29],[52.6,2.4]],{w:.42,d:1.15,a:1,z:1});p.form([[52.8,3,1],[57,2.2],[61.4,3.6],[66,2.6,1],[66,11],[61.4,12],[57,10.6],[52.8,11.6,1]],{w:.34,l:1.1,d:.02},()=>{p.wash([[52,1],[67,1],[67,5.4],[61.4,6.4],[57,5],[52,5.9]],{d:.85});p.wash([[52,8.7],[57,7.8],[61.4,9.2],[67,8.2],[67,14],[52,14]],{d:.4})});
 // the Dog, asleep, nose to the west
 const D=[[4,hz+.5,1],[5,29.6],[7,27.2],[6.8,25.4],[8.4,24.2],[11.6,23.4],[14.2,21],[15.6,15.6,1],[18.4,19],[20.4,19.2],[22.6,14.8,1],[25.4,20.6],[28.4,24.6],[33,24.2],[39,21.4],[45,20.8],[50,22.8],[53.4,26.6],[56.6,26.2],[59.6,22.8,1],[60.6,26.4],[58.4,30],[59.6,hz+.5,1]];
 p.form(D,{w:.46,l:1.25,g:[20,20,56,32,0,.3]},()=>{p.stroke([[25.4,20.6],[27.4,26],[25,29.6],[19,31]],{w:.32,d:.95});p.stroke([[41,23],[46.6,24],[49.4,28.4],[45.6,32]],{w:.32,d:.95});p.stroke([[7,27.4],[10,28.4],[14,28]],{w:.36,d:1.15});for(let i=0;i<10;i++)p.stroke([[30+i*2.2,23.6-Math.sin(i*.4)*1.6],[31+i*2.2,26.4],[30.4+i*2.3,29.4]],{w:.18,d:.7});for(let i=0;i<7;i++)p.stroke([[21+i*.8,21+i*.8],[22.4+i*.8,24+i*.6],[21.6+i*.6,27+i*.4]],{w:.17,d:.75});p.stroke([[16.6,18.6],[16.9,21]],{w:.3,d:.9});p.stroke([[22.8,17.8],[23.2,20.8]],{w:.3,d:.9});for(let i=0;i<24;i++){const x=9+rnd(i)*46,y=29.4+rnd(i+30)*2.6;p.stroke([[x,y],[x+.8,y+.1]],{w:.2,d:.7})}});
 p.form([[4.6,26.4],[5.4,25],[7.4,25.2],[7.6,26.8],[6,27.6]],{d:1,w:.28});p.stroke([[12.8,24.4],[14.4,25.2],[16.2,24.6]],{w:.5,d:1.25});for(const[x,s]of[[31,.55],[34.6,.7],[37.4,.5]])palm(p,x,31.8,s);
 water(p,hz,8);
 // something wet stood on it: a tide mark, and the ink has run
 return fire(p,{pen:1})}
// the plan. u right, v up, one bridge = 1. South is at the top.
function quarter(){const p=new Paint(1200,1464,12),sa=Math.sin(56*PI/180),ca=Math.cos(56*PI/180),K=20.2,q=(u,v,h=0,c=0)=>[50+(u-.05)*K,61-((v-2.35)*sa+h*ca)*K,c];const r2=Math.SQRT1_2;
 const canal=(u,v)=>{let c=Math.min(Math.abs(v-.5),Math.abs(v-1.5),Math.abs(v-2.5));const s=(u+v-3)*r2;if(v>2.5)c=Math.min(c,Math.abs(s-.5),Math.abs(s-1.5));return c-.135},street=(u,v)=>{let c=Math.max(Math.abs(u),Math.max(-.35-v,v-3.2));const s=(u+v-3)*r2,t=(u-v+3)*r2;c=Math.min(c,Math.max(Math.abs(t),Math.max(-s-.1,s-2.35)),Math.max(Math.abs(u-1.95),v-2.4),Math.abs(u+1.55));return c-.115};
 p.wash([[-2,-2,1],[102,-2,1],[102,124,1],[-2,124,1]],{raw:1,d:.13,edge:0,wob:0});
 // streets are left white
 const strip=(a,b,w)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),n=[-dy/l*w,dx/l*w];return[q(a[0]+n[0],a[1]+n[1],0,1),q(b[0]+n[0],b[1]+n[1],0,1),q(b[0]-n[0],b[1]-n[1],0,1),q(a[0]-n[0],a[1]-n[1],0,1)]};
 const S=[[[0,-.32],[0,3.1]],[[0,3],[1.75,4.75]],[[1.95,-3],[1.95,2.45]],[[-1.55,-3],[-1.55,9]]];for(const[a,b]of S){const Q=strip(a,b,.10);p.clear(Q,{raw:1,by:.9})}for(const v of[1,2,-.02,3.02])p.clear(strip([-4,v],[v>3?.2:4,v],.07),{raw:1,by:.6});
 // canals: dark water ruled along the stream
 const can=(a,b)=>{const Q=strip(a,b,.135);p.clear(Q,{raw:1});p.wash(Q,{raw:1,d:.42,edge:.6,wob:.1});for(let i=0;i<5;i++){const t=-.10+i*.05,dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),n=[-dy/l*t,dx/l*t];for(let j=0;j<9;j++){const f=(j+rnd(i*9+j)*.8)/9,g=Math.min(1,f+.05+.07*rnd(j+i*4));p.stroke([q(a[0]+dx*f+n[0],a[1]+dy*f+n[1]),q(a[0]+dx*g+n[0],a[1]+dy*g+n[1])],{w:.22,d:.9})}}p.stroke([Q[0],Q[1]],{w:.4,d:1.1,a:1,z:1,raw:1});p.stroke([Q[2],Q[3]],{w:.4,d:1.1,a:1,z:1,raw:1})};
 for(const s of[.5,1.5])can([s/r2+3-6.4,6.4],[s/r2+.42,2.58]);for(const v of[.5,1.5,2.5])can([-3,v],[3,v]);
 // everything that stands up, from the back to the front
 const L=[];const house=(u,v,w,h,dep,seed,big=0)=>L.push([v,()=>{const f=(x,z,y)=>q(u+x,v+z,y,1),e=h*.62;const l=f(-w,0,0),r=f(w,0,0),a=f(-w,0,e),b=f(w,0,e),t=f(0,0,h),T=f(0,dep,h),A=f(-w,dep,e),B=f(w,dep,e);
   p.form([l,a,A,T,B,b,r],{raw:1,d:.02,w:.34,l:1});p.form([t,T,B,b],{raw:1,d:.42,w:.3,l:.95},()=>{for(let i=1;i<4;i++){const m=i/4;p.stroke([[mix(t[0],b[0],m),mix(t[1],b[1],m)],[mix(T[0],B[0],m),mix(T[1],B[1],m)]],{w:.18,d:.9,a:1,z:1})}});p.form([a,t,T,A],{raw:1,d:.07,w:.3,l:.9},()=>{for(let i=1;i<3;i++){const m=i/3;p.stroke([[mix(t[0],a[0],m),mix(t[1],a[1],m)],[mix(T[0],A[0],m),mix(T[1],A[1],m)]],{w:.16,d:.55,a:1,z:1})}});
   p.form([l,a,t,b,r],{raw:1,d:.02,w:.36,l:1.1},()=>{const n=big?3:2;for(let i=0;i<n;i++)for(let j=0;j<(big?2:1);j++){const X=mix(l[0],r[0],(i+.5)/n),Y=a[1]+1+j*2.2;p.wash([[X-.42,Y-.5,1],[X+.42,Y-.5,1],[X+.42,Y+.7,1],[X-.42,Y+.7,1]],{raw:1,d:1.1,wob:0})}})}]);
 const tree=(u,v,s)=>L.push([v,()=>{const[x,y]=q(u,v);p.stroke([[x,y],[x,y-1.6*s]],{w:.45,d:1.1,a:1,z:1});const B=[];for(let i=0;i<7;i++){const a=i/7*2*PI;B.push([x+Math.cos(a)*1.5*s,y-3*s+Math.sin(a)*1.5*s,1],[x+Math.cos(a+.45)*2*s,y-3*s+Math.sin(a+.45)*2*s])}p.form(B,{w:.3,l:.95,g:[x-1,y-4,x+2,y-2,.05,.5]},()=>{for(let i=0;i<4;i++)p.stroke([[x-.6+i*.5,y-3.8*s+i*.4],[x+i*.5,y-3.3*s+i*.4],[x+.6+i*.4,y-3.7*s+i*.4]],{w:.2,d:.9})})}]);
 const own=(u,v)=>Math.hypot(u+.42,v+.12)<.36||Math.hypot(u+.42,v-3.08)<.42||(Math.abs(u-1.95)<.5&&v>4.2&&v<5.4)||(Math.abs(u+2.12)<.36&&v>.62&&v<1.42)||(Math.abs(u-2.42)<.24&&v>.55&&v<2.4);
 for(let j=-3;j<17;j++)for(let i=-10;i<11;i++){const u=i*.262+.06+(rnd(i+j*7)-.5)*.03,v=j*.36-.1+.02;const w=.10+.012*rnd(i*3+j),d=.2;let ok=!own(u,v);for(const[a,b]of[[-w,0],[w,0],[0,d],[-w,d+.05],[w,d+.05]])if(canal(u+a,v+b)<.05||street(u+a,v+b)<.02)ok=0;if(!ok){if(canal(u,v+.05)>.09&&street(u,v)>.07&&!own(u,v)&&rnd(i*5+j*3)>.35)tree(u,v,.62);continue}rnd(i*11+j*5)<.09?tree(u,v+.05,.85):house(u,v,w,.20+.10*rnd(i+j*13),d,i*3+j)}
 // bridges, each one unmistakable
 const bridge=(u,v,dx,dy)=>L.push([v-.14,()=>{const l=.21,w=.105,n=[-dy*w,dx*w],P=(t,s)=>{const h=.07*(1-t*t);return q(u+dx*l*t+n[0]*s,v+dy*l*t+n[1]*s,h)};const A=[],B=[];for(let i=0;i<=8;i++){A.push(P(-1+i/4,1));B.push(P(-1+i/4,-1))}p.form([...A,...B.slice().reverse()],{raw:1,d:0,w:.62,l:1.35},()=>{for(let i=1;i<8;i++)p.stroke([A[i],B[i]],{w:.26,d:.85,a:1,z:1})});p.stroke(A,{raw:1,w:.7,d:1.4,a:1,z:1});p.stroke(B,{raw:1,w:.7,d:1.4,a:1,z:1})}]);
 for(const v of[.5,1.5,2.5])for(const u of[-1.55,0,1.95])bridge(u,v,0,1);for(const s of[.5,1.5])bridge(s*r2,3+s*r2,r2,r2);bridge(-1.55,3+.5/r2+1.55,r2*.4,.92);
 // our door
 L.push([-.02,()=>{}]);house(-.42,-.2,.19,.5,.34,1,1);
 // herring tower
 L.push([2.98,()=>{const[x,y]=q(-.42,3);const T=(a,b,h0,h1,d)=>p.form([[x-a,y-h0,1],[x-b,y-h1,1],[x+b,y-h1,1],[x+a,y-h0,1]],{w:.42,l:1.2,g:[x-a,0,x+a,0,.02,d]});T(3,2.8,0,9,.55);for(let i=0;i<3;i++)p.wash([[x-.6,y-2-i*2.5,1],[x+.4,y-2-i*2.5,1],[x+.4,y-3.4-i*2.5,1],[x-.6,y-3.4-i*2.5,1]],{raw:1,d:1.2,wob:0});T(3.8,3.6,9,10.2,.4);T(3.2,1.9,10.2,13.4,1.1);T(1.8,1.7,13.4,15.4,.3);T(2.2,.15,15.4,20.6,1.1);p.stroke([[x,y-20.4],[x,y-23]],{w:.3,d:1.2,a:1,z:1});p.form([[x-2.4,y-22.6],[x-.6,y-23.6],[x+1.4,y-22.7],[x+2.6,y-23.7,1],[x+2.4,y-21.8,1],[x+1.2,y-22.4],[x-.8,y-21.7]],{w:.24,l:1.1,d:.3})}]);
 // weigh house: square, a turret at each corner, a lamp over the door
 L.push([4.45,()=>{const[x,y]=q(1.95,4.5);const tur=(a,b,h)=>{p.form([[a-1.5,b,1],[a-1.5,b-h,1],[a+1.5,b-h,1],[a+1.5,b,1]],{w:.38,l:1.15,g:[a-1.5,0,a+1.5,0,.02,.5]});p.form([[a-1.9,b-h,1],[a,b-h-4.4,1],[a+1.9,b-h,1]],{w:.38,l:1.15,g:[a-1.5,0,a+1.5,0,.2,1]})};tur(x-5,y-4.4,6.4);tur(x+5,y-4.4,6.4);p.form([[x-5,y,1],[x-5,y-6,1],[x,y-13.6,1],[x+5,y-6,1],[x+5,y,1]],{w:.42,l:1.2,d:.03},()=>{p.wash([[x,y-14],[x+6,y-6],[x+6,y-5.6],[x-6,y-5.6],[x-6,y-6]],{d:.4,wob:0});p.stroke([[x-5,y-5.8],[x+5,y-5.8]],{w:.36,d:1.1,a:1,z:1});for(const a of[-3.2,3.2])p.wash([[x+a-.6,y-4.4,1],[x+a+.6,y-4.4,1],[x+a+.6,y-2.4,1],[x+a-.6,y-2.4,1]],{raw:1,d:1.1,wob:0})});p.form([[x-1.3,y,1],[x-1.3,y-2.6],[x,y-4],[x+1.3,y-2.6],[x+1.3,y,1]],{w:.36,d:1.2});tur(x-5.4,y+.6,7);tur(x+5.4,y+.6,7)
  }]);
 // old church and the rope walk
 house(-2.12,.82,.2,.46,.42,2,1);L.push([.76,()=>{const[x,y]=q(-2.12,.76);p.form([[x-1.7,y,1],[x-1.7,y-9.6,1],[x+1.7,y-9.6,1],[x+1.7,y,1]],{w:.4,l:1.2,g:[x-1.7,0,x+1.7,0,.02,.55]},()=>p.wash([[x-.5,y-8.4,1],[x+.5,y-8.4,1],[x+.5,y-6,1],[x-.5,y-6,1]],{raw:1,d:1.1,wob:0}));p.form([[x-2.1,y-9.6,1],[x,y-17.4,1],[x+2.1,y-9.6,1]],{w:.4,l:1.2,g:[x-2,0,x+2,0,.3,1.2]});p.stroke([[x,y-17],[x,y-19.4]],{w:.3,d:1.2,a:1,z:1});p.stroke([[x-.8,y-18.6],[x+.8,y-18.6]],{w:.3,d:1.2,a:1,z:1})}]);house(2.42,.72,.13,.24,.6,3);
 L.sort((a,b)=>b[0]-a[0]);for(const[,f]of L)f();
 return fire(p,{pen:1})}
export const PENS={south,dogview,quarter};
if(process.argv[1].endsWith('pen.mjs')){const[,,who,out='/tmp']=process.argv;for(const k of who.split(','))png(`${out}/${k}.png`,PENS[k]())}
