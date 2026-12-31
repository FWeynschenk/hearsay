import {studio} from './lib.mjs';

export const scenes={
 cartouche:{scene:'cartouche',pal:{20:'#e2c79a',21:'#5f9b4c',22:'#f0922e',23:'#d23b30',24:'#fdf6e2',25:'#e6b13a',26:'#5aa7ad',34:'#1c1614'},mat:{20:[1.08,.3,.6,1],21:[.9,1.,.4,1.1],22:[1.05,.4,.6,1.1],23:[.9,.4,.6,1.1],24:[1.6,.1,.2,1],25:[1.0,.9,.5,1.1],26:[.95,.2,.7,1.1],34:[.05,.2,.4,1]},F:60,outline:1.8,edge:.05},
 carpet:{scene:'carpet',pal:{26:'#c23428',27:'#22427a',28:'#efd596'},mat:{26:[.92,.10,.0,1],27:[.66,.10,.0,1],28:[1.25,.10,.0,1]},F:70,outline:1.0,edge:.5}};
if(process.argv[1].endsWith('scenes.mjs')){const [,,who,w='1280',h='720',ss='1',out=(process.env.OUT||'/tmp')+'/']=process.argv;const st=await studio();const t=Date.now(),web=out.includes('assets');
 const u=await st.p.evaluate(async([o,web])=>url(print(await render(o)),web?'image/webp':'image/png',.84),[{...scenes[who],w:+w,h:+h,ss:+ss},web]);
 st.save(out+who+(web?'.webp':'.png'),u);console.log(who,Date.now()-t,'ms');await st.done()}
