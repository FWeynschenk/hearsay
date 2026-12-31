export const pal={20:'#f3d98e',21:'#9dbb52',22:'#c99a6b',23:'#4f8f4a',24:'#fbf7ea',25:'#e4431f',26:'#cfc6c4',27:'#f2e0c0',28:'#d2502f',29:'#8a5a34',30:'#6fb5b8',31:'#d02f2a',32:'#6d9a5b',33:'#e8c79a',34:'#f6d23c',35:'#1c1614',36:'#58c3bf',37:'#d9573a'};
export const mat={20:[1.2,.1,.3,1],21:[1.02,.15,.5,1],22:[.92,.9,.4,1.05],23:[.86,.2,.5,1.2],24:[1.2,.1,.4,1],25:[.9,.9,.3,1.1],26:[1.1,.2,.6,1],27:[1.12,1.3,.3,1.1],28:[.85,.5,.3,1.2],29:[.7,1.3,.3,1.2],31:[.9,.1,.3,1.2],32:[.95,.25,.7,1.1],33:[1.15,.1,.5,1],34:[1.2,.2,.4,1],35:[.05,.2,.4,1],36:[1.1,.0,.0,.9],37:[.95,.9,.4,1.1]};
// name: [ISL, zoom, centre y, extra defines]
export const places={dog:[0,1.3,.14,'#define PITCH 34.'],smoke:[1,1.5,.45],bird:[2,1.2,.16],sisters:[3,1.4,.30,'#define PITCH 36.'],nutmeg:[4,1.3,.08],lantern:[5,1.25,.30,'#define PITCH 24.'],ring:[6,1.3,.06],home:[7,1.3,.10],teeth:[8,1.2,.06],vlies:[9,1.6,.18],sleeper:[10,1.5,.10,'#define PITCH 34.'],awake:[11,1.5,.10,'#define PITCH 34.'],monster:[12,1.42,.26,'#define PITCH 20.'],nutfort:[4,1.3,.08,'#define FORT'],homefort:[7,1.3,.10,'#define FORT']};
export const def=k=>{const [i,z,c,x='']=places[k];return `\n#define SEA\n#define ISL ${i}\n#define ZOOM ${z.toFixed(3)}\n#define CYI ${c.toFixed(3)}\n${x}\n`};
export const opt=(k,h,ss)=>({scene:'islands',defs:def(k),w:h,h,ss,pal,mat,F:46,outline:2.0,edge:.05,sea:.34});
export const ships={ship:'',wreck:'#define WRECK\n'};
export const shipOpt=(k,h,ss)=>({scene:'ship',defs:'\n#define SEA\n'+ships[k],w:h,h,ss,pal:{...pal,29:'#b06f35',20:'#e8b93c'},mat:{...mat,24:[1.22,.12,.6,1],29:[.8,.1,.4,1.1],35:[.3,.2,.4,1]},F:52,outline:1.7,edge:.04,sea:.22});
// Wouter's drawings: [island, azimuth, scale, x, tone] far one first
export const views={south:[['smoke',Math.PI,.42,.46,.55],['bird',Math.PI,.95,-.22,1]],dogview:[['vlies',2.75,1.75,-.12,.6],['dog',2.6,.80,-.12,1]]};
export const viewOpt=(k,az,h,ss)=>({scene:'islands',defs:`\n#define SEA\n#define PROFILE\n#define PITCH 4.\n#define AZ ${az.toFixed(3)}\n#define ISL ${places[k][0]}\n#define ZOOM ${k=='smoke'?'1.500':k=='vlies'?'2.200':'1.300'}\n#define CYI ${k=='smoke'?'.90':'.45'}\n`,w:h,h,ss,pal,mat,F:46,outline:2.0,edge:.05,sea:.34});
