import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';import {execSync} from 'child_process';
const require=createRequire(import.meta.url);let pw;try{pw=require('playwright')}catch{pw=require(execSync('npm root -g').toString().trim()+'/playwright')}
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');const MT={html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp',woff2:'font/woff2'};
export async function page(o={}){const s=http.createServer((q,r)=>{const f=path.join(root,q.url.split('?')[0]==='/'?'index.html':q.url.split('?')[0]);if(!f.startsWith(root)||!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',MT[f.split('.').pop()]||'text/plain');r.end(fs.readFileSync(f))}).listen(0);
 const b=await pw.chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const c=await b.newContext({viewport:{width:o.w||1280,height:o.h||720},deviceScaleFactor:o.dpr||1,hasTouch:!!o.touch,isMobile:!!o.touch});const p=await c.newPage();const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log('PAGE ERROR',e.stack)});p.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log('CONSOLE',m.text())}});p.setDefaultTimeout(o.timeout||8000);
 await p.goto(`http://localhost:${s.address().port}/`);return{p,errors,done:async()=>{await b.close();s.close()}}}
// the way a player would do it: read, draw the lines, drop the island on the cross
export const SOLVE=[
 {lines:[['vlies',[45,2],[90,2]]],put:{dog:'dog'}},
 {lines:[['dog',[135,3],[90,2]]],put:{smoke:'smoke',bird:'bird'}},
 {lines:[['vlies',[67.5,9]],['bird',[0,5]]],put:{sisters:'sisters'}},
 {lines:[['bird',[180,1],[225,2]],['smoke',[225,2]]],put:{nutmeg:'nutmeg',teeth:'teeth'}},
 {lines:[['bird',[315,8]]],arcs:[['dog',3],['vlies',5]],put:{lantern:'lantern'}},
 {lines:[['sisters',[90,3],[135,2]],['sisters',[135,3]]],put:{ring:'ring',sleeper:'sleeper'}},
 {lines:[['ring',[180,3],[225,2]]],put:{cross:'home'}}];
export function player(p){const G=f=>p.evaluate(f),idle=()=>p.waitForFunction(()=>!window.hearsay.goal,null,{timeout:25000}).catch(()=>{});
 const S=w=>p.evaluate(w=>window.hearsay.toS(...w),w),T=k=>p.evaluate(k=>window.hearsay.TRUE[k],k);
 const drag=async(a,b)=>{await p.mouse.move(...a);await p.mouse.down();await p.mouse.move((a[0]+b[0])/2,(a[1]+b[1])/2,{steps:3});await p.mouse.move(...b,{steps:3});await p.mouse.up()};
 return{G,S,T,idle,drag,
  async scenes(){for(let i=0;i<40;i++){const v=await p.evaluate(()=>{const b=[...document.querySelectorAll('#scene:not([hidden]) button,#caption:not([hidden]) button')][0];if(b){b.click();return 1}return window.hearsay.phase==='draw'||window.hearsay.phase==='clerk'||window.hearsay.phase==='museum'?2:0});if(v===2)return;await p.waitForTimeout(60)}},
  async pencil(from,legs){let a=await T(from);for(const[d,l]of legs){const r=d*Math.PI/180;let b=[a[0]+Math.sin(r)*l,a[1]-Math.cos(r)*l];await drag(await S(a),await S(b));a=await p.evaluate(()=>window.hearsay.S.pencil.at(-1).b)}return a},
  async arc(from,r){const a=await T(from);const b=p.locator('#tools .tool');if(await b.getAttribute('aria-pressed')!=='true')await b.click();await drag(await S([a[0]+.02,a[1]]),await S([a[0]+r*.8,a[1]+r*.6]));await b.click()},
  async put(k,w){const b=await p.locator(`#tray button[data-k=${k}]`).boundingBox();await drag([b.x+b.width/2,b.y+40],await S(w))},
  async act(t){await p.locator('#acts button',{hasText:t}).first().click()},
  async colour(){await p.waitForFunction(()=>window.hearsay.phase==='colour'||window.hearsay.phase==='report',null,{timeout:45000});if(await G(()=>window.hearsay.phase)==='report')return false;await p.waitForTimeout(700);
   const ks=await G(()=>window.hearsay.CHAPTERS[window.hearsay.S.ch].items);for(const k of ks){const w=await T(k);for(let y=-.65;y<=.5;y+=.23)await drag(await S([w[0]-1,w[1]+y]),await S([w[0]+1,w[1]+y+.1]))}await p.waitForFunction(()=>window.hearsay.phase==='done');return true}}}
