// A brush, cobalt and tin glaze. Everything is a stroke or a wash laid down in order, the way a tile painter works:
// thin dark outline first (the "trek"), then diluted blue. No 3D, no filters.
import zlib from 'zlib';import fs from 'fs';
const hash=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
export const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const a=hash(i,j),b=hash(i+1,j),c=hash(i,j+1),d=hash(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
export const fbm=(x,y)=>.5*noise(x,y)+.27*noise(x*2.1+5,y*2.1+9)+.15*noise(x*4.3+1,y*4.3+3)+.08*noise(x*8.7,y*8.7);
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
// a smooth curve through points; a third value 1 marks a sharp corner
export function curve(P,closed=false,n=10){const Q=closed?[...P,P[0]]:P,o=[];const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);const N=Q.length;
 for(let i=0;i<N-1;i++){const b=Q[i],c=Q[i+1],a=b[2]?b:i?Q[i-1]:closed?P[P.length-1]:b,d=c[2]?c:i<N-2?Q[i+2]:closed?P[1]:c;for(let k=0;k<n;k++){const t=k/n;o.push([cr(a[0],b[0],c[0],d[0],t),cr(a[1],b[1],c[1],d[1],t)])}}o.push([Q[N-1][0],Q[N-1][1]]);return o}
export class Paint{
 constructor(w,h,k){this.w=w;this.h=h;this.k=k;const n=w*h;this.D=new Float32Array(n);this.u=new Float32Array(n).fill(9);this.t=new Float32Array(n);this.m=new Float32Array(n);this.clip=null;this.M=[1,0,0,1,0,0];this.ink=1}
 P([x,y]){const m=this.M;return[(m[0]*x+m[2]*y+m[4])*this.k,(m[1]*x+m[3]*y+m[5])*this.k]}
 get s(){const m=this.M;return Math.sqrt(Math.abs(m[0]*m[3]-m[1]*m[2]))*this.k}
 at({x=0,y=0,s=1,r=0,flip=0,sx=1,sy=1},f){const o=this.M,c=Math.cos(r)*s,d=Math.sin(r)*s,a=[c*sx*(flip?-1:1),d*sx*(flip?-1:1),-d*sy,c*sy,x,y];this.M=[o[0]*a[0]+o[2]*a[1],o[1]*a[0]+o[3]*a[1],o[0]*a[2]+o[2]*a[3],o[1]*a[2]+o[3]*a[3],o[0]*a[4]+o[2]*a[5]+o[4],o[1]*a[4]+o[3]*a[5]+o[5]];f();this.M=o}
 // one stroke of the brush. w width, d how much blue, a/z width at start and end, belly swells the middle, dry breaks it up
 stroke(pts,{w=.5,d=1,a=.35,z=.12,belly=.15,dry=0,raw=0,erase=0,closed=0}={}){
  const C=(raw?pts:curve(pts,closed)).map(p=>this.P(p)),R0=w*this.s/2;if(C.length<2)return;let L=0;const l=[0];for(let i=1;i<C.length;i++)l.push(L+=Math.hypot(C[i][0]-C[i-1][0],C[i][1]-C[i-1][1]));if(L<.01)return;
  const sd=Math.floor(C[0][0]*7+C[0][1]*13+L),st=Math.max(.4,R0*.22),{w:W,h:H,u:U,t:T}=this;let x0=W,y0=H,x1=0,y1=0,j=1;
  for(let q=0;q<=L;q+=st){while(j<l.length-1&&l[j]<q)j++;const f=(q-l[j-1])/Math.max(1e-6,l[j]-l[j-1]),x=mix(C[j-1][0],C[j][0],f),y=mix(C[j-1][1],C[j][1],f),t=q/L;
   const p=closed?1:mix(a,1,ss(0,.22,t))*mix(z,1,ss(0,.38,1-t))*(1+belly*Math.sin(t*Math.PI)),R=Math.max(.45,R0*p*(.62+.76*noise(q*.018+sd,sd*.7)));
   const X0=Math.max(0,Math.floor(x-R-1)),X1=Math.min(W-1,Math.ceil(x+R+1)),Y0=Math.max(0,Math.floor(y-R-1)),Y1=Math.min(H-1,Math.ceil(y+R+1));if(X0<x0)x0=X0;if(Y0<y0)y0=Y0;if(X1>x1)x1=X1;if(Y1>y1)y1=Y1;
   for(let yy=Y0;yy<=Y1;yy++)for(let xx=X0;xx<=X1;xx++){const r=Math.hypot(xx-x,yy-y),v=(r-R)/1.1+1;const i=yy*W+xx;if(r/R<U[i]&&v<2){U[i]=Math.min(U[i],r<=R?r/R*.999:1+(r-R));T[i]=q}}}
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x,u=U[i];if(u>8)continue;U[i]=9;let c=u<1?1:Math.max(0,1-(u-1)/1.1);if(this.clip)c*=this.clip[i];if(c<=0)continue;if(erase){this.D[i]*=1-c*erase;continue}
   const q=T[i],pool=.80+.26*ss(.45,.95,u)+.22*ss(.86,1,q/L);let v=d*pool*(.72+.62*noise(q*.012+sd,u*1.5+sd));if(dry){const n=noise(x*.33+sd,y*.33)*.55+noise(u*7+sd,q*.03)*.6;v*=ss(dry*.55,dry*.55+.3,n+.28*(1-q/L))}this.D[i]+=v*c*this.ink}}
 mask(pts,raw=0,wob=0){const C=(raw?pts:curve(pts,true)).map(p=>this.P(p));if(wob)for(let i=0;i<C.length;i++){const q=C[i];C[i]=[q[0]+(noise(q[0]*.03,q[1]*.03+3)-.5)*wob*this.k*2,q[1]+(noise(q[0]*.03+9,q[1]*.03)-.5)*wob*this.k*2]}
  const{w:W,h:H,m}=this;let x0=W,y0=H,x1=0,y1=0;for(const[x,y]of C){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}x0=Math.max(0,Math.floor(x0)-1);y0=Math.max(0,Math.floor(y0)-1);x1=Math.min(W-1,Math.ceil(x1)+1);y1=Math.min(H-1,Math.ceil(y1)+1);if(x1<x0||y1<y0)return null;
  for(let y=y0;y<=y1;y++)m.fill(0,y*W+x0,y*W+x1+1);const N=4;
  for(let y=y0;y<=y1;y++)for(let s=0;s<N;s++){const Y=y+(s+.5)/N-.5,X=[];for(let i=0;i<C.length;i++){const a=C[i],b=C[(i+1)%C.length];if((a[1]<=Y)!==(b[1]<=Y))X.push([a[0]+(Y-a[1])/(b[1]-a[1])*(b[0]-a[0]),b[1]>a[1]?1:-1])}X.sort((a,b)=>a[0]-b[0]);let wn=0;
    for(let i=0;i<X.length-1;i++){wn+=X[i][1];if(!wn)continue;const a=X[i][0]+.5,b=X[i+1][0]+.5;for(let x=Math.max(x0,Math.floor(a));x<=Math.min(x1,Math.floor(b));x++)m[y*W+x]+=Math.max(0,Math.min(b,x+1)-Math.max(a,x))/N}}
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x;if(m[i]>1)m[i]=1}return{x0,y0,x1,y1}}
 clear(pts,{raw=0,by=1}={}){const b=this.mask(pts,raw);if(!b)return;for(let y=b.y0;y<=b.y1;y++)for(let x=b.x0;x<=b.x1;x++){const i=y*this.w+x;let c=this.m[i];if(this.clip)c*=this.clip[i];this.D[i]*=1-c*by}}
 // diluted blue in a shape: it pools at the rim and dries in clouds. g:[x0,y0,x1,y1,d0,d1] runs it from one strength to another
 wash(pts,{d=.3,g=null,raw=0,edge=1,soft=0,wob=.35,gran=1}={}){const b=this.mask(pts,raw,wob);if(!b)return;const{x0,y0,x1,y1}=b,W=this.w,bw=x1-x0+1,bh=y1-y0+1,r=Math.max(1,Math.round((soft||.9)*this.k)),B=new Float32Array(bw*bh);
  for(let y=0;y<bh;y++)for(let x=0;x<bw;x++)B[y*bw+x]=this.m[(y+y0)*W+x+x0];const A=B.slice();for(let q=0;q<2;q++){box(B,bw,bh,r,1);box(B,bw,bh,r,0)}
  let G=null;if(g){const a=this.P([g[0],g[1]]),c=this.P([g[2],g[3]]),dx=c[0]-a[0],dy=c[1]-a[1];G=(x,y)=>mix(g[4],g[5],ss(0,1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)))}
  for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){const k=y*bw+x;let c=soft?Math.min(1,B[k]*B[k]*1.25):A[k];if(c<=0)continue;const X=x+x0,Y=y+y0,i=Y*W+X;if(this.clip)c*=this.clip[i];const n=fbm(X/this.k*.16+3,Y/this.k*.16),e=soft?0:edge*.55*Math.max(0,1-B[k]*1.05);this.D[i]+=c*(G?G(X,Y):d)*(1+gran*(n-.5)*1.1+e)*this.ink}}
 inside(pts,f,raw=0){const o=this.clip;if(!this.mask(pts,raw))return;const b=this.mask(pts,raw),c=new Float32Array(this.w*this.h);for(let y=b.y0;y<=b.y1;y++)for(let x=b.x0;x<=b.x1;x++){const i=y*this.w+x;c[i]=this.m[i]*(o?o[i]:1)}this.clip=c;f();this.clip=o}
 // a thing in front of other things: wipe, tint, outline, then whatever belongs inside it
 form(pts,{d=0,g=null,w=.55,l=1.1,raw=0,edge=1}={},f){w*=1.18;l*=1.12;this.clear(pts,{raw});if(d||g)this.wash(pts,{d,g,raw,edge,wob:0});if(f)this.inside(pts,f,raw);if(w)this.stroke(pts,{w,d:l,closed:!raw,raw,a:1,z:1,belly:0})}
 // strokes that change from one curve into another: hair, fur, folds
 between(A,B,n,{w=.4,d=.9,vary=.25,...o}={}){const a=curve(A),b=curve(B),m=Math.max(a.length,b.length),g=(c,t)=>{const q=t*(c.length-1),i=Math.min(c.length-2,q|0),f=q-i;return[mix(c[i][0],c[i+1][0],f),mix(c[i][1],c[i+1][1],f)]};
  for(let i=0;i<n;i++){const r=hash(i*7+n,Math.round(A[0][0]*31)),t=Math.min(1,Math.max(0,(i+(r-.5)*vary*2)/Math.max(1,n-1))),s=hash(i,91)*vary*.4,e=1-hash(i,17)*vary*.7,q=[];for(let k=0;k<=m;k++){const v=mix(s,e,k/m),p=g(a,v),z=g(b,v);q.push([mix(p[0],z[0],t),mix(p[1],z[1],t)])}this.stroke(q,{raw:1,w:w*(.7+.6*r),d:d*(.75+.5*hash(i,5)),...o})}}
}
function box(B,w,h,r,H){const n=H?w:h,m=H?h:w,s=H?1:w,t=H?w:1,L=new Float32Array(n);for(let j=0;j<m;j++){let a=0;const o=j*t;for(let i=-r;i<n;i++){if(i+r<n)a+=B[o+(i+r)*s];if(i-r-1>=0)a-=B[o+(i-r-1)*s];if(i>=0)L[i]=a/(2*r+1)}for(let i=0;i<n;i++)B[o+i*s]=L[i]}}
// cobalt in tin glaze: from the palest breath of blue to nearly black
const RAMP=[[0,[239,241,236]],[.12,[211,223,234]],[.3,[168,192,224]],[.55,[112,147,204]],[.85,[66,103,176]],[1.2,[38,71,146]],[1.7,[24,46,110]],[2.6,[16,28,74]]];
const PEN=[[0,[250,243,226]],[.3,[214,190,152]],[.7,[140,103,66]],[1.2,[78,50,32]],[2.4,[38,24,18]]];
const ramp=(R,d,o)=>{let i=1;while(i<R.length-1&&d>R[i][0])i++;const a=R[i-1],b=R[i],t=Math.min(1,Math.max(0,(d-a[0])/(b[0]-a[0])));for(let k=0;k<3;k++)o[k]=mix(a[1][k],b[1][k],t)};
// fire it. tiles: how many units one tile is wide (0: paper and brown ink instead)
export function fire(p,{tile=100,seed=1,chips=1,pen=0}={}){const{w:W,h:H,k}=p,o=Buffer.alloc(W*H*3),B=p.D.slice(),c=[0,0,0];const r=Math.max(1,Math.round(k*(pen?.02:.10)));box(B,W,H,r,1);box(B,W,H,r,0);const T=tile*k;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(pen){const f=fbm(x*.02,y*.02),d=(p.D[i]*.8+B[i]*.2)*(.86+.3*noise(x*.4,y*.4));ramp(PEN,d+Math.max(0,f-.62)*.25,c);const g=(noise(x*.7,y*.7)-.5)*5;for(let q=0;q<3;q++)o[i*3+q]=Math.max(0,Math.min(255,c[q]+g));continue}
  const tx=Math.floor(x/T),ty=Math.floor(y/T),h1=hash(tx+seed*9,ty+3),h2=hash(tx+5,ty+seed*7);
  // every tile was cut, painted and set by hand: the picture never quite meets
  const jx=tile<100?Math.round((h1-.5)*.55*k):0,jy=tile<100?Math.round((h2-.5)*.55*k):0,X=Math.min(W-1,Math.max(0,x+jx)),Y=Math.min(H-1,Math.max(0,y+jy)),q=Y*W+X;
  let d=(p.D[q]*.45+B[q]*.55)*(.93+.14*h1);d*=.93+.14*noise(x*.55,y*.55);ramp(RAMP,d,c);
  const u=x/T-tx,v=y/T-ty,wo=(n)=>(noise(n*9+h1*50,h2*50)-.5)*.004,e=Math.min(u+wo(v),1-u+wo(v+7),v+wo(u+3),1-v+wo(u+11))*T/k,cu=Math.min(u,1-u)*T/k,cv=Math.min(v,1-v)*T/k,cr=cu<.8&&cv<.8?.8-Math.hypot(.8-cu,.8-cv):9;const ed=Math.min(e,cr);
  let s=1+(h2-.5)*.045+(fbm(x*.004+tx*9,y*.004+ty*5)-.5)*.07;s*=1-.10*Math.exp(-ed*1.5)+.05*Math.exp(-Math.pow((ed-1.5)*1.2,2))*(u<.5===v<.5?.8:-.8)*(tile<100?.5:1);
  let R=c[0]*s,G=c[1]*s,Bb=c[2]*s;
  const ch=(tile<100&&hash(tx*3+seed,ty*5+1)>.3?0:chips)*ss(.70,.76,noise(x/k*.62+h1*90+seed*31,y/k*.62+h2*40))*(ed<.35+1.5*noise(x/k*.45+3,y/k*.45+seed)?1:0);if(ch>0){const n=.86+.25*noise(x*.2,y*.2);R=mix(R,196*n,ch);G=mix(G,160*n,ch);Bb=mix(Bb,122*n,ch)}
  const ph=noise(x*.23+seed*5,y*.23+2);if(ph>.968&&hash(x>>4,y>>4)>.8){R*=.72;G*=.68;Bb*=.62}
  const gr=ss(.30,.12,ed)*(tile<100?.8:1);if(gr>0){const n=.9+.2*noise(x*.4,y*.4),q=tile<100?1.32:1;R=mix(R,96*n*q,gr);G=mix(G,90*n*q,gr);Bb=mix(Bb,86*n*q,gr)}
  o[i*3]=Math.max(0,Math.min(255,R));o[i*3+1]=Math.max(0,Math.min(255,G));o[i*3+2]=Math.max(0,Math.min(255,Bb))}return{w:W,h:H,o}}
const crcT=new Int32Array(256).map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^n>>>1:n>>>1;return n}),crc=b=>{let c=-1;for(const x of b)c=crcT[(c^x)&255]^c>>>8;return(c^-1)>>>0};
export function png(f,{w,h,o}){const raw=Buffer.alloc((w*3+1)*h);for(let y=0;y<h;y++)o.copy(raw,y*(w*3+1)+1,y*w*3,(y+1)*w*3);const ch=(t,d)=>{const b=Buffer.alloc(d.length+12);b.writeUInt32BE(d.length);b.write(t,4);d.copy(b,8);b.writeUInt32BE(crc(b.subarray(4,-4)),d.length+8);return b},hd=Buffer.alloc(13);hd.writeUInt32BE(w);hd.writeUInt32BE(h,4);hd[8]=8;hd[9]=2;fs.writeFileSync(f,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',hd),ch('IDAT',zlib.deflateSync(raw,{level:3})),ch('IEND',Buffer.alloc(0))]))}
