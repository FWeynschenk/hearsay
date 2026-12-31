import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';import {execSync} from 'child_process';
const require=createRequire(import.meta.url);let pw;try{pw=require('playwright')}catch{pw=require(execSync('npm root -g').toString().trim()+'/playwright')}
export const dir=path.dirname(new URL(import.meta.url).pathname);
export async function studio(){
 const s=http.createServer((q,r)=>{try{r.setHeader('content-type',q.url.includes('.html')?'text/html':'text/plain');r.end(fs.readFileSync(dir+q.url.split('?')[0]))}catch{r.statusCode=404;r.end()}}).listen(0);
 const b=await pw.chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage();p.on('console',m=>console.log(m.text()));p.setDefaultTimeout(0);await p.goto(`http://localhost:${s.address().port}/studio.html`);
 return {p,done:async()=>{await b.close();s.close()},save(f,u){fs.writeFileSync(f,Buffer.from(u.split(',')[1],'base64'))}}
}
