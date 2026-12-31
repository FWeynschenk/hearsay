// Paints everything that is not on the chart: people, walls of tiles, drawings. node tools/studio/paint.mjs [name,...]
import fs from 'fs';import os from 'os';import path from 'path';import {fileURLToPath} from 'url';import {fork} from 'child_process';
const A=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../assets')+'/';
const F={bram:3,captain:3,wouter:3,surgeon:3,tevu:3,clerk:3};const all=[...Object.keys(F).flatMap(k=>[0,1,2].map(f=>k+f)),'father0','father2','chair0','title','titletall','room','night','quay','nutmeg','south','dogview','quarter'];
if(process.argv[2]==='--part'){const{png}=await import('./delft.mjs'),{tile,WHO}=await import('./tiles.mjs'),{PANELS}=await import('./panels.mjs'),{PENS}=await import('./pen.mjs'),{page}=await import('../page.mjs');const h=await page();
 for(const n of process.argv[3].split(',')){const m=/^([a-z]+)(\d)$/.exec(n),o=m&&WHO[m[1]]?tile(m[1],+m[2]):(PANELS[n]||PENS[n])(),t=`${os.tmpdir()}/hs-${process.pid}.png`;png(t,o);const b=fs.readFileSync(t).toString('base64');fs.unlinkSync(t);
  const u=await h.p.evaluate(async([b,q])=>{const i=new Image();i.src='data:image/png;base64,'+b;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;c.getContext('2d').drawImage(i,0,0);return c.toDataURL('image/webp',q)},[b,m?.84:.80]);fs.writeFileSync(A+n+'.webp',Buffer.from(u.split(',')[1],'base64'));console.log(n)}
 await h.done()}
else{const q=process.argv[2]?process.argv[2].split(','):all,parts=[[],[],[],[]];q.forEach((n,i)=>parts[i%4].push(n));for(const p of parts)if(p.length)fork(fileURLToPath(import.meta.url),['--part',p.join(',')])}
