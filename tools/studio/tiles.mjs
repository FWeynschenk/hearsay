// Shapes the brush uses everywhere
const PI=Math.PI;export const ring=(x,y,r,n=40,ry=r,a=0)=>Array.from({length:n},(_,i)=>[x+Math.cos(a+i/n*2*PI)*r,y+Math.sin(a+i/n*2*PI)*ry]);
export const mix=(a,b,t)=>a+(b-a)*t;import {curve} from './delft.mjs';export const curveOf=q=>curve(q,false,8);
export function ship(p){ // about 20 high, standing on y=0, sailing left
 for(const[x,h]of[[-6,16],[1,20],[8,13]])p.stroke([[x,0],[x,-h]],{w:.55,d:1.1,a:1});
 for(const[x,y,w,h]of[[-6,-4,8,5],[-6,-10,6.4,4.4],[1,-4,9.4,6.4],[1,-12,7.4,5],[8,-4,6.4,6]]){const S=[[x-w*.5,y-h,1],[x+w*.46,y-h,1],[x+w*.42,y-h*.5],[x+w*.5,y,1],[x-w*.1,y-.7],[x-w*.62,y,1],[x-w*.66,y-h*.5]];p.form(S,{w:.42,l:.95,g:[x-w*.4,y,x+w*.6,y,.02,.45]})}
 p.form([[-13,-5,1],[-11,-1],[-8,2.2],[9,2.4],[13,-1.5],[14.4,-6.8,1],[10,-6],[8.6,-3,1],[-5,-2.6,1],[-7,-4]],{d:.85,w:.5,l:1.3});p.stroke([[-10,-.6],[0,.3],[12,-2]],{w:.4,d:0,erase:.8});
 p.stroke([[-12,-4.6],[-18,-9]],{w:.5,d:1.1});for(const[x,h]of[[-6,16],[1,20],[8,13]])p.stroke([[x,-h],[x+3,-h-.9],[x+5.4,-h+.2]],{w:.9,d:.9,z:.1})}
