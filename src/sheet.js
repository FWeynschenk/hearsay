// What was on the copper before the first word was told: the Main, the winds, the title.
import {W,H} from './story.js';
let seed=11;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const INK='#1b1518';
export const COAST=[[1.55,-.1],[1.42,.7],[1.75,1.35],[1.30,2.0],[1.52,2.7],[1.05,3.4],[1.28,4.2],[.95,4.9],[1.02,5.6],[1.0,6.6],[1.12,7.2],[.72,7.8],[1.05,8.5],[.80,9.3],[1.22,9.9],[1.0,10.7],[1.25,11.5]];
export function drawSheet(cart,scale){const M=.30,c=document.createElement('canvas');c.width=(W+M*2)*scale;c.height=(H+M*2)*scale;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.scale(scale,scale);g.translate(M,M);g.lineJoin=g.lineCap='round';
 // rhumb lines from sixteen points on a great circle, in the old three colours
 g.save();g.beginPath();g.rect(0,0,W,H);g.clip();
 const cx=9.2,cy=5.7;for(let i=0;i<16;i++){const a=i*Math.PI/8,x=cx+Math.cos(a)*7.4,y=cy+Math.sin(a)*7.4;for(let k=0;k<16;k++){const b=k*Math.PI/8;g.strokeStyle=k%4===0?'rgba(40,30,34,.22)':k%2===0?'rgba(52,110,84,.24)':'rgba(190,60,44,.20)';g.lineWidth=.007;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(b)*20,y+Math.sin(b)*20);g.stroke()}}
 // soundings
 g.fillStyle='rgba(27,21,24,.42)';g.font='italic .16px FellI';g.textAlign='center';for(let i=0;i<70;i++){const x=1.9+R()*14.6,y=.4+R()*10.6;g.fillText(String(3+R()*60|0),x,y)}
 // the Main
 const wob=[];for(let i=0;i<COAST.length-1;i++){const[a,b]=[COAST[i],COAST[i+1]];for(let k=0;k<9;k++){const t=k/9;wob.push([a[0]+(b[0]-a[0])*t+(R()-.5)*.09+Math.sin(t*Math.PI)*.05,a[1]+(b[1]-a[1])*t])}}
 const shore=()=>{g.beginPath();g.moveTo(-1,-1);wob.forEach(p=>g.lineTo(...p));g.lineTo(-1,H+1);g.closePath()};
 // water colour along the shore
 for(let i=14;i>0;i--){g.strokeStyle=`rgba(96,176,182,${.045})`;g.lineWidth=i*.11;shore();g.stroke()}
 for(const p of wob){for(let k=0;k<2;k++){const l=.18+R()*.75,y=p[1]+k*.045+R()*.02;g.strokeStyle=INK;g.lineWidth=.017;g.globalAlpha=.85;g.beginPath();g.moveTo(p[0],y);g.lineTo(p[0]+l,y+(R()-.5)*.012);g.stroke();}}g.globalAlpha=1;
 shore();g.fillStyle='#fff';g.fill();const gr=g.createLinearGradient(0,0,1.6,0);gr.addColorStop(0,'#d9d58c');gr.addColorStop(.6,'#c3cf7c');gr.addColorStop(1,'#efd592');g.fillStyle=gr;g.fill();g.strokeStyle=INK;g.lineWidth=.035;g.stroke();
 // molehills and trees on the Main
 g.save();shore();g.clip();const hills=[];for(let i=0;i<30;i++)hills.push([R()*1.0-.05,.2+i*.385+R()*.2,.13+R()*.13]);hills.sort((a,b)=>a[1]-b[1]);
 for(const[x,y,s]of hills){if(y>5.0&&y<7.0&&x>.35)continue;if(R()<.62){g.beginPath();g.moveTo(x-s*1.25,y);g.quadraticCurveTo(x-s*.35,y-s*.4,x,y-s*1.5);g.quadraticCurveTo(x+s*.5,y-s*.5,x+s*1.3,y);g.fillStyle='#cfa06c';g.fill();g.lineWidth=.018;g.stroke();g.lineWidth=.012;for(let k=1;k<7;k++){const t=k/7;g.beginPath();g.moveTo(x+s*t*.42,y-s*1.5*(1-t)*.92);g.lineTo(x+s*(.25+t*.95),y-s*(1-t)*.62*.9);g.stroke()}}
  else for(let k=0;k<5;k++){const a=x+(R()-.5)*s*2.4,b=y+(R()-.5)*s*1.2,q=.045+R()*.02;g.fillStyle='#5a9650';g.beginPath();g.arc(a,b,q,0,7);g.fill();g.lineWidth=.012;g.stroke();g.beginPath();g.arc(a,b,q*.6,-.6,1.3);g.stroke();g.beginPath();g.moveTo(a,b+q);g.lineTo(a,b+q*2);g.stroke()}}
 g.restore();
 g.save();g.translate(.42,9.0);g.rotate(-Math.PI/2);g.fillStyle=INK;g.font='.34px FellSC';g.letterSpacing='.12px';g.fillText('The Main',0,0);g.restore();
 // compass rose
 rose(g,3.35,9.2,1.02);
 // the title
 const cw=4.15,chh=cw*690/1100,x0=12.72,y0=.12;g.save();g.globalCompositeOperation='multiply';g.restore();
 // knock the lines out behind the frame
 g.fillStyle='#fff';g.fillRect(x0+cw*.155,y0+chh*.22,cw*.69,chh*.58);g.drawImage(cart,x0,y0,cw,chh);
 g.fillStyle=INK;g.textAlign='center';const mx=x0+cw/2;g.font='.33px FellSC';g.letterSpacing='.03px';g.fillText('The Quiet Sea',mx,y0+chh*.445);g.font='italic .215px FellI';g.letterSpacing='0px';g.fillText('as told to Maritge Vos',mx,y0+chh*.575);g.font='.165px Fell';g.fillText('Amsterdam, on the Water',mx,y0+chh*.70);
 // scale of days
 const sx=11.0,sy=10.75;g.lineWidth=.018;for(let i=0;i<5;i++){g.fillStyle=i%2?'#fff':INK;g.fillRect(sx+i,sy,1,.075);g.strokeStyle=INK;g.strokeRect(sx+i,sy,1,.075)}g.fillStyle=INK;g.font='.19px Fell';for(let i=0;i<=5;i++)g.fillText(String(i),sx+i,sy-.07);g.font='italic .2px FellI';g.fillText('days’ sailing',sx+2.5,sy+.28);
 g.restore();
 // border: neatline, degrees, outer line
 g.strokeStyle=INK;g.lineWidth=.022;g.strokeRect(0,0,W,H);g.lineWidth=.014;g.strokeRect(-.09,-.09,W+.18,H+.18);g.lineWidth=.05;g.strokeRect(-.2,-.2,W+.4,H+.4);
 g.fillStyle=INK;for(let i=0;i<W*2;i++)if(i%2){g.fillRect(i/2,-.09,.5,.09);g.fillRect(i/2,H,.5,.09)}for(let i=0;i<H*2;i++)if(i%2){const h=Math.min(.5,H-i/2);g.fillRect(-.09,i/2,.09,h);g.fillRect(W,i/2,.09,h)}
 return c}
export function rose(g,x,y,r){g.save();g.translate(x,y);g.fillStyle='#fff';g.beginPath();g.arc(0,0,r*.80,0,7);g.fill();g.strokeStyle=INK;g.lineJoin='miter';
 const ring=(a,w,c)=>{g.beginPath();g.arc(0,0,a,0,7);g.lineWidth=w;g.strokeStyle=c;g.stroke()};ring(r*.80,r*.018,INK);ring(r*.70,r*.018,INK);ring(r*.75,r*.07,'#f1c64e');ring(r*.785,r*.01,INK);ring(r*.715,r*.01,INK);
 for(let i=0;i<32;i++){g.save();g.rotate(i*Math.PI/16);g.fillStyle=INK;if(i%2)g.fillRect(-r*.008,-r*.785,r*.016,r*.07);g.restore()}
 const star=(n,off,len,wid,a,b)=>{for(let i=0;i<n;i++){g.save();g.rotate(off+i*Math.PI*2/n);for(const s of[-1,1]){g.beginPath();g.moveTo(0,0);g.lineTo(s*wid,-wid*1.25);g.lineTo(0,-len);g.closePath();g.fillStyle=s<0?a:b;g.fill();g.lineWidth=r*.012;g.stroke();if(s>0){g.lineWidth=r*.008;for(let k=1;k<6;k++){const t=k/6;g.beginPath();g.moveTo(0,-len*t);g.lineTo(wid*(1-t)*1.0*Math.min(1,(1-t)*1.3),-len*t+wid*.25);g.stroke()}}}g.restore()}};
 g.strokeStyle=INK;star(8,Math.PI/8,r*.62,r*.075,'#fff','#8cc0b8');star(4,Math.PI/4,r*.78,r*.12,'#fff','#d6452f');star(4,0,r*.98,r*.15,'#fff','#2f5b94');
 g.beginPath();g.arc(0,0,r*.09,0,7);g.fillStyle='#f1c64e';g.fill();g.lineWidth=r*.02;g.stroke();
 // fleur-de-lis for north
 g.translate(0,-r*1.04);const k=r*.17;g.fillStyle='#d6452f';g.lineWidth=r*.014;g.beginPath();g.moveTo(0,-k*1.5);g.bezierCurveTo(k*.7,-k*.8,k*.35,-k*.2,k*.12,0);g.lineTo(-k*.12,0);g.bezierCurveTo(-k*.35,-k*.2,-k*.7,-k*.8,0,-k*1.5);g.fill();g.stroke();
 for(const s of[-1,1]){g.beginPath();g.moveTo(s*k*.1,-k*.02);g.bezierCurveTo(s*k*.5,-k*1.1,s*k*1.25,-k*1.0,s*k*1.05,-k*.42);g.bezierCurveTo(s*k*.85,-k*.75,s*k*.55,-k*.45,s*k*.1,-k*.02);g.fill();g.stroke()}
 g.restore()}
