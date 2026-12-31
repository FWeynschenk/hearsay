// strapwork, fruit, two dolphins and a shell. 20 stone 21 leaf 22 orange 23 red fruit 24 paper field 25 gold 26 dolphin 34 eye
const float TMAX=20.;const float SOFT=8.;const float SMAX=1.5;const float AOS=.04;const float AOK=1.4;const float NE=.002;const float STEP=.65;const vec3 LIGHT=vec3(-.6,.65,.6);
float vol(vec3 p,float R,float r){ // scroll volute
 float a=atan(p.y,p.x),l=length(p.xy);float d=1e9;for(int i=0;i<3;i++){float rr=R*exp(-.16*(a+PI+float(i)*2.*PI));d=min(d,length(vec2(l-rr,p.z))-r*(.35+.65*rr/R));}return d;}
vec2 map(vec3 p){
 vec2 r=vec2(1e9,0);vec3 s=vec3(abs(p.x),p.yz);
 float f=rbox(p,vec3(1.32,.62,.06),.05);U(r,f,24.);
 vec2 q=abs(p.xy)-vec2(1.34,.64);float e=length(max(q,0.))+min(max(q.x,q.y),0.);
 U(r,length(vec2(e,p.z-.04))-.055,25.);U(r,(length(vec2(e-.11,p.z))-.07-.012*sin(atan(p.y,p.x*.5)*60.)),20.);
 // volutes at the corners and sides
 vec3 v=s-vec3(1.52,.62,.05);v.x=-v.x;U(r,vol(v,.26,.075)*.8,20.);v=s-vec3(1.52,-.60,.05);v.y=-v.y;v.x=-v.x;U(r,vol(v,.24,.07)*.8,20.);
 // shell on top
 {vec3 h=p-vec3(0,.88,.05);float a=atan(h.x,h.y+.12),l=length(h.xy+vec2(0,.12));float d=max(l-.42-.035*cos(a*11.),-(h.y+.10));d=max(d,abs(h.z-.10*l-.03*cos(a*11.))-.05);U(r,d*.6,25.);U(r,length(h-vec3(0,-.10,.12))-.07,20.);}
 // garland below
 for(int i=0;i<9;i++){float t=float(i)/8.*2.-1.;vec3 c=vec3(t*.95,-.80-.26*(1.-t*t),.10);float z=.105+.05*(1.-t*t);vec3 h=p-c;float m=mod(float(i),3.);
  U(r,(length(h)-z+.012*sin(h.x*50.)*sin(h.y*50.)*step(1.5,m)),m<.5?22.:m<1.5?23.:21.);
  for(int k=0;k<2;k++){float g=float(k)*2.-1.;vec3 l=h-vec3(.10*g,.07,-.04);l.xy=rot(.8*g)*l.xy;U(r,ell(l,vec3(.05,.13,.03))*.8,21.);}}
 // dolphins resting on the shoulders
 {vec3 h=s-vec3(.98,.86,.10);float d=1e9;vec3 a0=vec3(-.34,.02,0);for(int i=0;i<7;i++){float t=float(i)/6.;vec3 c=vec3(-.34+t*.62,.05+.20*sin(t*3.0),0.);d=smin(d,length(h-c)-mix(.135,.035,t),.07);}
  d=smin(d,cap(h,vec3(-.36,.02,0),vec3(-.52,-.02,0),.06,.03),.05);U(r,d,26.);vec3 t=h-vec3(.32,.04,0);t.xy=rot(.5)*t.xy;U(r,ell(vec3(abs(t.x)-.05,t.y+.03,t.z),vec3(.10,.045,.03))*.7,26.);U(r,ell(h-vec3(-.08,.36,0),vec3(.09,.05,.025))*.7,23.);U(r,length(h-vec3(-.37,.07,.115))-.028,34.);}
 return r;}
void camera(vec2 uv,out vec3 ro,out vec3 rd){ro=vec3(uv.x*1.28,uv.y*1.28+.06,6.);rd=vec3(0,0,-1);}
