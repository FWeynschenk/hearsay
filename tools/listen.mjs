// Plays every song for a few seconds and reports loudness, so nothing is silent or clips.
import {page} from './page.mjs';const {p,done,errors}=await page({w:320,h:200});
const r=await p.evaluate(async()=>{const {audio}=await import('/src/audio.js');const out={};const AC=window.AudioContext;let taps=[];
 window.AudioContext=class extends AC{constructor(){super();taps.push(this)}};audio.start();const ac=taps[0];return 'ok'});
const songs=['title','cook','captain','mute','surgeon','quarrel','navigator','brother','end'];
const pages=await Promise.all(songs.map(()=>page({w:200,h:120})));
await Promise.all(pages.map(async(h,i)=>{const v=await h.p.evaluate(async song=>{const orig=AudioNode.prototype.connect;let an;AudioNode.prototype.connect=function(d,...x){if(d instanceof AudioDestinationNode){an??=(()=>{const a=d.context.createAnalyser();a.fftSize=8192;orig.call(a,d);return a})();return orig.call(this,an)}return orig.call(this,d,...x)};
 const {audio}=await import('/src/audio.js?'+song);audio.song(song);audio.start();let pk=0,sum=0,n=0;const b=new Float32Array(8192);const t0=performance.now();while(performance.now()-t0<9000){await new Promise(r=>setTimeout(r,150));an.getFloatTimeDomainData(b);for(const x of b){pk=Math.max(pk,Math.abs(x));sum+=x*x;n++}}return[pk,Math.sqrt(sum/n)]},songs[i]);console.log(songs[i].padEnd(10),'peak',v[0].toFixed(2),'rms',v[1].toFixed(3),h.errors.length?h.errors:'');await h.done()}));await done();
