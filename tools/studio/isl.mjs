import {studio} from './lib.mjs';import {places,opt,ships,shipOpt} from './places.mjs';
const [,,who='all',h='420',ss='2',out=(process.env.OUT||'/tmp')+'/']=process.argv;const st=await studio();
for(const k of who==='all'?[...Object.keys(places),...Object.keys(ships)]:who.split(',')){const t=Date.now();const pack_=out.includes('assets');
 const u=await st.p.evaluate(async([o,a])=>{const r=await render(o);return a?[await url(pack(r),'image/webp',.9),await url(r[1],'image/webp',.8)]:[await url(print(r,[26,20,18],[250,243,226]))]},[k in ships?shipOpt(k,+h,+ss):opt(k,+h,+ss),pack_]);
 if(pack_){st.save(out+k+'.ink.webp',u[0]);st.save(out+k+'.wash.webp',u[1])}else st.save(out+k+'.png',u[0]);console.log(k,Date.now()-t)}
await st.done();
