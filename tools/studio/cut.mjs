// Scissors. A person is one sheet of black paper: an outline, slits and holes, and scraps of coloured paper glued behind them.
import {curve} from './delft.mjs';
export const INK='#1d1719',RED='#c8372b',BLUE='#2c568f',GOLD='#dfa630',CREAM='#f4e8cb',WHITE='#fffaf0',GREEN='#5b8a48',ROSE='#e39a78',SEA='#5aa3a6';
const f2=v=>v.toFixed(2),path=P=>'M'+P.map(p=>f2(p[0])+' '+f2(p[1])).join('L')+'Z';
export const blob=(...P)=>path(curve(P,true,9));
export const dot=(x,y,r,ry=r,a=0)=>path(Array.from({length:22},(_,i)=>{const t=i/22*Math.PI*2,u=Math.cos(t)*r,v=Math.sin(t)*ry;return[x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a)]}));
// a slit: the blade goes in at a point, opens to w and comes out at a point. at: where it is widest
export function slit(P,w=1,at=.45,raw=0){const C=raw?P:curve(P,false,12),n=C.length,L=[],R=[];for(let i=0;i<n;i++){const a=C[Math.max(0,i-1)],b=C[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,t=i/(n-1),k=t<at?t/at:(1-t)/(1-at),h=w/2*Math.pow(Math.sin(k*Math.PI/2),.8);L.push([C[i][0]-dy/l*h,C[i][1]+dx/l*h]);R.push([C[i][0]+dy/l*h,C[i][1]-dx/l*h])}return path([...L,...R.reverse()])}
// slits that lie between two curves, like hair
export function comb(A,B,n,w=.8,o={}){const a=curve(A,false,12),b=curve(B,false,12),g=(c,t)=>{const q=t*(c.length-1),i=Math.min(c.length-2,q|0),f=q-i;return[c[i][0]+(c[i+1][0]-c[i][0])*f,c[i][1]+(c[i+1][1]-c[i][1])*f]},r=[];
 for(let i=0;i<n;i++){const t=n<2?.5:i/(n-1),s=(o.s||0)+(i%2)*(o.j??.12),e=1-(o.e||0)-((i+1)%2)*(o.j??.12),q=[];for(let k=0;k<=16;k++){const v=s+(e-s)*k/16,p=g(a,v),z=g(b,v);q.push([p[0]+(z[0]-p[0])*t,p[1]+(z[1]-p[1])*t])}r.push(slit(q,w,o.at||.4,1))}return r}
// a leaf-shaped hole
export const leaf=(x,y,x2,y2,w)=>slit([[x,y],[(x+x2)/2,(y+y2)/2],[x2,y2]],w,.5);
// put a motif somewhere: at(x,y,size,turn,flip, ...paths)
export const at=(x,y,s,r,flip,...d)=>({t:`translate(${x} ${y}) rotate(${r}) scale(${flip?-s:s} ${s})`,d});
const PI=Math.PI;
// ---- the pattern book. each about 10 units high, standing on 0,0
export const M={
 curl:(n=1.6,r=4,w=1.1)=>[slit(Array.from({length:26},(_,i)=>{const t=i/25,a=t*n*2*PI,q=r*(1-t*.86);return[Math.cos(a)*q-r,Math.sin(a)*q]}),w,.3,1)],
 tulip:()=>[leaf(-.5,-4.6,-2.7,-9.6,2),leaf(.5,-4.6,2.7,-9.6,2),leaf(0,-5,0,-10.4,1.5),slit([[0,0],[.25,-2],[0,-4]],.8),leaf(-.7,-.3,-3.6,-4,1.4),leaf(.7,-.3,3.6,-4,1.4)],
 fish:()=>[blob([-6,0,1],[-2.4,-2.3],[2.4,-1.3],[4.6,0,1],[2.4,1.3],[-2.4,2.3]),blob([4.7,0,1],[7.4,-2.4,1],[6.7,0],[7.4,2.4,1])],
 fishIn:()=>[dot(-3.6,-.4,.5),slit([[-2,-1.5],[-1.2,0],[-2,1.5]],.5),slit([[.2,-1],[.7,0],[.2,1]],.4)],
 bird:()=>[blob([-5,-1,1],[-3,-2.6],[-1,-1.7],[1.4,-5.6,1],[2.4,-1.5],[6.4,-.2,1],[3,.8],[.4,2],[-2.6,1])],
 star:(k=8)=>Array.from({length:k},(_,i)=>{const a=i/k*2*PI,r=i%2?3:4.8;return leaf(Math.cos(a)*.9,Math.sin(a)*.9,Math.cos(a)*r,Math.sin(a)*r,1.1)}),
 bone:()=>[blob([-3.4,-.7],[-4.8,-1.9],[-6,-.8],[-5.3,0],[-6,.8],[-4.8,1.9],[-3.4,.7],[3.4,.7],[4.8,1.9],[6,.8],[5.3,0],[6,-.8],[4.8,-1.9],[3.4,-.7])],
 bean:()=>[blob([-1.9,-.3],[-1,-1.5],[.8,-1.3],[1.9,.1],[1.1,1.3],[.2,.5],[-.9,1.1])],
 house:()=>[blob([-2.2,0,1],[-2.2,-5.6,1],[-1.2,-5.8,1],[-1.2,-7,1],[-.4,-7.1,1],[0,-8.4,1],[.4,-7.1,1],[1.2,-7,1],[1.2,-5.8,1],[2.2,-5.6,1],[2.2,0,1])],
 houseIn:()=>[-1,1].flatMap(x=>[-4.6,-2.6].map(y=>blob([x*1.05-.45,y,1],[x*1.05+.45,y,1],[x*1.05+.45,y+1.1,1],[x*1.05-.45,y+1.1,1]))),
 ship:()=>[blob([-7,-1.2,1],[-5,1.8],[4.4,1.8],[7,-2.8,1],[4,-1,1]),blob([-4.8,-2.2,1],[-5.9,-4.4],[-4.8,-6.8,1],[-1.6,-6.6,1],[-2.4,-4.4],[-1.3,-2.1,1]),blob([-.4,-2,1],[-1.6,-5.4],[-.4,-9.4,1],[3.4,-9.2,1],[2.5,-5.4],[3.6,-2,1]),slit([[0,-9.9],[2,-11.3],[4,-10.4]],.9)],
 wave:()=>[slit([[-5,.9],[-2.8,-1.2],[-.6,-.9],[-.7,.5]],1.1,.35),slit([[-.6,1],[1.7,-1.2],[3.9,-.9],[3.8,.5]],1.1,.35)]};
// k(colour, ...cuts): what is glued behind these holes. Without it the card shows through
export const k=(col,...d)=>({k:col,d});
// sheets of paper, the lowest first. {c: colour, s: outline, cut: holes, top: bits left standing in the holes}
// more than one sheet deep: put a whole person somewhere in a picture
export const place=(sheets,x,y,s,flip=0,r=0)=>sheets.map(h=>({...h,s:[at(x,y,s,r,flip,...h.s)],cut:h.cut&&[at(x,y,s,r,flip,...h.cut)],top:h.top&&[at(x,y,s,r,flip,...h.top)]}));
// z: how far a sheet stands off the one behind it. {raw}: light, laid straight on
export function svg(sheets,px=800,{x=-3.5,y=-.6,w=107,h=107}={}){
 const walk=(a,col,out)=>{for(const d of a){if(!d)continue;if(Array.isArray(d))walk(d,col,out);else if(d.k)walk(d.d,d.k,out);else if(d.t)walk(d.d,col,out.at(d.t));else out.push(d,col)}return out};
 const bag=(t='',L=[])=>({L,at:n=>bag(t+' '+n,L),push:(d,c)=>L.push([d,c,t])}),flat=a=>walk(a,CREAM,bag()).L;
 const ps=(L,fill,more='')=>L.map(([d,c,t])=>`<path d="${d}"${t?` transform="${t}"`:''} fill="${fill||c}"${more?` stroke="${fill||c}" stroke-width="${more}"`:''}/>`).join('');
 const box=`filterUnits="userSpaceOnUse" x="${x-2}" y="${y-2}" width="${w+4}" height="${h+4}"`,zs=[...new Set(sheets.map(q=>q.z||1))],id=z=>'sh'+String(z).replace('.','_');
 return`<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px*h/w}" viewBox="${x} ${y} ${w} ${h}"><defs>
 ${zs.map(z=>`<filter id="${id(z)}" ${box}><feDropShadow dx="${.26*z}" dy="${.5*z}" stdDeviation="${.4*z}" flood-color="#2a1608" flood-opacity="${.62-.03*z}"/></filter>`).join('')}
 <filter id="pp" ${box} color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="1.1 .8" numOctaves="4" seed="4" result="n"/><feColorMatrix in="n" values="0 0 0 0 1  0 0 0 0 .92  0 0 0 0 .82  .10 .10 0 0 -.068"/><feComposite in2="SourceGraphic" operator="in" result="g"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="g"/></feMerge></filter>
 ${sheets.map((q,i)=>q.raw?'':`<mask id="m${i}_" maskUnits="userSpaceOnUse" x="${x-9}" y="${y-9}" width="${w+18}" height="${h+18}"><rect x="${x-9}" y="${y-9}" width="${w+18}" height="${h+18}" fill="#fff"/>${ps(flat(q.cut||[]),'#000')}</mask>`).join('')}</defs>
 ${sheets.map((q,i)=>q.raw||`${q.bare?'':`<g filter="url(#pp)">${ps(flat(q.cut||[]),'',.9)}</g>`}<g filter="url(#${id(q.z||1)})"><g filter="url(#pp)"><g mask="url(#m${i}_)">${ps(flat(q.s),q.c)}</g>${ps(flat(q.top||[]),q.c)}</g></g>`).join('')}</svg>`}
