// Everything is synthesised. One tune over the bass of La Folia; each teller bends it the way they bend the truth.
let ac,master,wet,music,sfx,on=true,song=null,timer=0,step=0,nextT=0,sea=null,seaG;
const f=m=>440*2**((m-69)/12);
export const audio={get on(){return on},
 start(){if(ac){ac.resume();return}try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch{return}
  master=ac.createGain();master.gain.value=on?.9:0;const comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination);
  const n=ac.sampleRate*2.6|0,ir=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let lp=0;for(let i=0;i<n;i++){const t=i/n;lp+=(Math.random()*2-1-lp)*(.55-.45*t);d[i]=lp*(1-t)**3.2}}
  const cv=ac.createConvolver();cv.buffer=ir;wet=ac.createGain();wet.gain.value=.55;wet.connect(cv);cv.connect(master);
  music=ac.createGain();music.gain.value=.72;music.connect(master);music.connect(wet);sfx=ac.createGain();sfx.gain.value=.8;sfx.connect(master);const sw=ac.createGain();sw.gain.value=.25;sfx.connect(sw);sw.connect(wet);
  seaG=ac.createGain();seaG.gain.value=0;const s=ac.createBufferSource();s.buffer=noise(4);s.loop=true;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=520;const lfo=ac.createOscillator(),lg=ac.createGain();lfo.frequency.value=.13;lg.gain.value=260;lfo.connect(lg);lg.connect(lp.frequency);lfo.start();s.connect(lp);lp.connect(seaG);seaG.connect(master);s.start();
  timer=setInterval(tick,60);if(song)audio.song(song)},
 toggle(v=!on){on=v;if(ac)master.gain.setTargetAtTime(on?.9:0,ac.currentTime,.05);return on},
 hush(h){if(ac&&master)master.gain.setTargetAtTime(h||!on?0:.9,ac.currentTime,.1)},
 song(id){if(id===song&&ac&&step)return;song=id;step=0;if(ac)nextT=ac.currentTime+.5},
 sea(v){if(ac)seaG.gain.setTargetAtTime(v,ac.currentTime,.8)},
 fx(n,a){if(ac&&on)FX[n]?.(ac.currentTime,a)}};
let nb;function noise(s){const b=ac.createBuffer(1,ac.sampleRate*s,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
const plucks={};
function pluck(m){if(plucks[m])return plucks[m];const sr=ac.sampleRate,n=sr*2.4|0,b=ac.createBuffer(1,n,sr),d=b.getChannelData(0),p=Math.round(sr/f(m)),r=new Float32Array(p);let lp=0;for(let i=0;i<p;i++){lp+=(Math.random()*2-1-lp)*.55;r[i]=lp}for(let i=0,k=0;i<n;i++){const a=r[k],nx=r[(k+1)%p];d[i]=a;r[k]=(a*.52+nx*.48)*(m<50?.998:.9955);k=(k+1)%p}return plucks[m]=b}
function lute(t,m,v=1){const s=ac.createBufferSource();s.buffer=pluck(Math.round(m));const g=ac.createGain();g.gain.value=.55*v;s.connect(g);g.connect(music);s.start(t);const s2=ac.createBufferSource();s2.buffer=s.buffer;s2.detune&&(s2.detune.value=6);const g2=ac.createGain();g2.gain.value=.25*v;s2.connect(g2);g2.connect(music);s2.start(t+.012)}
function flute(t,m,d,v=1,dark=0){const o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),g2=ac.createGain(),vb=ac.createOscillator(),vg=ac.createGain();o.type='sine';o2.type='triangle';o.frequency.value=o2.frequency.value=f(m);g2.gain.value=dark?.12:.3;vb.frequency.value=5.1;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(f(m)*.005,t+Math.min(.5,d));vb.connect(vg);vg.connect(o.frequency);vg.connect(o2.frequency);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.17*v,t+.05);g.gain.setValueAtTime(.16*v,t+Math.max(.06,d-.08));g.gain.linearRampToValueAtTime(0,t+d+.06);o.connect(g);o2.connect(g2);g2.connect(g);g.connect(music);for(const x of[o,o2,vb]){x.start(t);x.stop(t+d+.1)}
 const s=ac.createBufferSource();s.buffer=nb??=noise(2);const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f(m)*2;bp.Q.value=3;const ng=ac.createGain();ng.gain.setValueAtTime(.05*v,t);ng.gain.exponentialRampToValueAtTime(.008*v,t+.12);ng.gain.linearRampToValueAtTime(0,t+d);s.connect(bp);bp.connect(ng);ng.connect(music);s.start(t,Math.random());s.stop(t+d+.05)}
function viol(t,m,d,v=1){const o=ac.createOscillator(),o2=ac.createOscillator(),lp=ac.createBiquadFilter(),g=ac.createGain();o.type=o2.type='sawtooth';o.frequency.value=f(m);o2.frequency.value=f(m)*1.004;lp.type='lowpass';lp.frequency.setValueAtTime(300,t);lp.frequency.linearRampToValueAtTime(900,t+d*.4);lp.frequency.linearRampToValueAtTime(350,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.075*v,t+.16);g.gain.setValueAtTime(.07*v,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d+.12);o.connect(lp);o2.connect(lp);lp.connect(g);g.connect(music);o.start(t);o2.start(t);o.stop(t+d+.2);o2.stop(t+d+.2)}
function bell(t,m,v=1,out=music){for(const [k,a,d] of [[.5,.5,3.4],[1,1,2.6],[1.19,.55,2],[1.5,.35,1.6],[2,.5,1.3],[2.67,.2,.8],[4.1,.12,.4]]){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f(m)*k;g.gain.setValueAtTime(.07*a*v,t);g.gain.exponentialRampToValueAtTime(.0002,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d)}}
function drum(t,v=1){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(62,t+.12);g.gain.setValueAtTime(.35*v,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g);g.connect(music);o.start(t);o.stop(t+.32)}
// D minor. Bass roots, one a bar; chords for the lute
const D=[0,2,3,5,7,8,10],deg=(n,b=62)=>b+12*Math.floor(n/7)+D[((n%7)+7)%7];
const BASS=[[38,[0,3,7]],[45,[0,4,7]],[38,[0,3,7]],[36,[0,4,7]],[41,[0,4,7]],[36,[0,4,7]],[38,[0,3,7]],[45,[0,4,7]],[38,[0,3,7]],[45,[0,4,7]],[38,[0,3,7]],[36,[0,4,7]],[41,[0,4,7]],[36,[0,4,7]],[45,[0,4,7]],[38,[0,3,7]]];
// the tune: [scale degree or null, eighths]
const TUNE=[[4,3],[3,1],[2,2],[1,4],[1,2],[2,3],[3,1],[4,2],[3,4],[null,2],[4,3],[5,1],[6,2],[6,2],[5,2],[4,2],[4,3],[3,1],[2,2],[1,6],[4,3],[3,1],[2,2],[1,3],[2,1],[1,2],[0,3],[2,1],[4,2],[6,4],[4,2],[7,3],[6,1],[4,2],[4,2],[3,2],[1,2],[1,3],[2,1],[1,2],[0,6]];
const flat=(t,fn=x=>x)=>{const o=[];let k=0;for(const[n,l]of t){if(n!==null)o.push([k,fn(n),l]);k+=l}return o};
const N=96,rev=[...TUNE].reverse(),A=flat(TUNE),HALF=[...A.map(([k,n,l])=>[k/2,n,l/2]),...A.map(([k,n,l])=>[k/2+48,n,l/2])];
const at=(ev,s)=>ev.filter(e=>Math.floor(e[0])===s);
const SONGS={
 title:{q:.27,p(t,s,q){bass(t,s,q);chord(t,s,q,[0,2,3,4]);for(const e of at(A,s))flute(t+(e[0]%1)*q,deg(e[1],74),e[2]*q*.92,.8);if(s===0)bell(t,50,.6)}},
 cook:{q:.21,p(t,s,q){bass(t,s,q);chord(t,s,q,[0,1,2,3,4,5]);for(const e of at(A,s))flute(t,deg(e[1],74),e[2]*q*.85,.8)}},
 captain:{q:.24,p(t,s,q){bass(t,s,q);if(s%6===0||s%6===3||s%6===4)drum(t,s%6?.4:1);chord(t,s,q,[0,2,4]);for(const e of at(HALF,s))flute(t+(e[0]%1)*q,deg(e[1],74),e[2]*q*.8,.95)}},
 mute:{q:.32,p(t,s,q){bass(t,s,q);if(s%12===6)chord(t,s,q,[0]);if(s===90)bell(t,74,.5)}},
 surgeon:{q:.24,p(t,s,q){bass(t,s,q);chord(t,s,q,[0,3]);for(const e of at(A,s))viol(t,deg(e[1]+1,62),e[2]*q*.95,1.1)}},
 quarrel:{q:.2,p(t,s,q){bass(t,s,q);if(s%6===0)drum(t,.5);for(const e of at(A,s))flute(t,deg(e[1],74),e[2]*q*.8,.7);for(const e of at(A,(s+N-12)%N))lute(t,deg(e[1],62),.9);for(const e of at(A,(s+N-24)%N))viol(t,deg(e[1]+2,50),e[2]*q*.9,.7)}},
 navigator:{q:.29,p(t,s,q){if(s%12===0)viol(t,38,q*12,.9);if(s%6===0)drum(t,.35);for(const e of at(flat(rev),s))flute(t,deg(e[1],62),e[2]*q*.96,1.1,1)}},
 brother:{q:.34,p(t,s,q){if(s%6===0)lute(t,BASS[s/6][0]+12,.7);for(const e of at(A,s))lute(t,deg(e[1],62),1);if(s===48)bell(t,74,.4)}},
 end:{q:.3,p(t,s,q){bass(t,s,q);chord(t,s,q,[0,2,4]);for(const e of at(A,s)){flute(t,deg(e[1],74),e[2]*q*.95,.7)}for(const e of at(A,(s+N-12)%N))lute(t,deg(e[1],62),.6);if(s%24===0)bell(t,62,.6)}},
 none:{q:.3,p(){}}};
function bass(t,s,q){if(s%6===0)viol(t,BASS[s/6][0],q*5.8,1)}
function chord(t,s,q,hits){const b=BASS[Math.floor(s/6)],i=s%6;if(!hits.includes(i))return;const c=b[1],k=[0,1,2,1,2,1][i];if(i===0){lute(t,b[0]+12,.6)}else lute(t,b[0]+24+c[k]-(b[0]>42?12:0),.38)}
function tick(){if(!song||!SONGS[song])return;const s=SONGS[song];if(nextT<ac.currentTime-1)nextT=ac.currentTime+.1;while(nextT<ac.currentTime+.25){if(on)s.p(nextT,step,s.q);step=(step+1)%N;nextT+=s.q}}
function burst(t,d,fr,q,v,type='bandpass',fr2){const s=ac.createBufferSource();s.buffer=nb??=noise(2);const b=ac.createBiquadFilter();b.type=type;b.frequency.setValueAtTime(fr,t);if(fr2)b.frequency.exponentialRampToValueAtTime(fr2,t+d);b.Q.value=q;const g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.02,d*.3));g.gain.linearRampToValueAtTime(0,t+d);s.connect(b);b.connect(g);g.connect(sfx);s.start(t,Math.random()*1.5);s.stop(t+d+.02)}
const FX={
 quill(t){for(let i=0,k=t;k<t+2.0;i++){const d=.05+Math.random()*.10;burst(k,d,3200+Math.random()*2600,2.2,.10+Math.random()*.08);k+=d+Math.random()*.05}},
 pencil(t){burst(t,.05,2400+Math.random()*900,1.2,.05)},
 line(t){burst(t,.16,2800,1,.12)},
 rub(t){for(let i=0;i<3;i++)burst(t+i*.09,.08,900,1,.16)},
 paper(t){burst(t,.22,1800,.6,.18,'bandpass',4200);burst(t+.1,.18,3500,.7,.10)},
 tap(t){burst(t,.03,1200,2,.25);burst(t,.05,300,2,.3)},
 brush(t){burst(t,.18,700+Math.random()*300,.8,.10)},
 bell(t){bell(t,74,1.6,sfx);bell(t+.5,74,1.3,sfx)},
 found(t){[62,69,74,78].forEach((m,i)=>bell(t+i*.14,m,1.1,sfx))},
 gull(t){for(let i=0;i<3;i++){const o=ac.createOscillator(),g=ac.createGain(),k=t+i*.28;o.type='triangle';o.frequency.setValueAtTime(1500,k);o.frequency.linearRampToValueAtTime(1900,k+.05);o.frequency.exponentialRampToValueAtTime(1000,k+.22);g.gain.setValueAtTime(0,k);g.gain.linearRampToValueAtTime(.035,k+.03);g.gain.linearRampToValueAtTime(0,k+.22);o.connect(g);g.connect(sfx);o.start(k);o.stop(k+.25)}},
 crash(t){burst(t,1.8,900,.5,.9,'lowpass',90);for(let i=0;i<9;i++)burst(t+Math.random()*.9,.07,400+Math.random()*900,3,.5);bell(t+1.6,50,2,sfx)},
 breath(t){burst(t,1.6,180,1.2,.9,'lowpass',420);burst(t+1.7,2.,420,1.2,.7,'lowpass',120)},
 knock(t){for(let i=0;i<3;i++){burst(t+i*.2,.06,220,3,1.2);burst(t+i*.2,.03,900,2,.3)}},
 empty(t){viol(t,45,1.4,2.4);viol(t+.05,46,1.4,1.6)}
};
