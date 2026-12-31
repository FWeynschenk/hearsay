// ISL, x east, z south, y up. Mats: 20 sand 21 grass 22 rock 23 tree 24 white 25 fire 26 smoke 27 wall 28 roof 29 wood 30 sea 31 flag 32 beast 33 beast belly 34 eye 35 pupil 36 lagoon
const float TMAX=30.;const float SOFT=8.;const float SMAX=2.;const float AOS=.03;const float AOK=2.;const float NE=.002;
#ifndef AZ
#define AZ 0.
#endif
#ifndef PITCH
#define PITCH 48.
#endif
#ifndef ZOOM
#define ZOOM 1.3
#endif
const float STEP=.6;
const vec3 LIGHT=vec3(-.75*cos(AZ)-.42*sin(AZ),.62,.42*cos(AZ)-.75*sin(AZ));
float rk(vec3 p,float a){return a*((n3(p*5.)-.5)*1.0+(n3(p*11.)-.5)*.5);}
float ridge(vec3 p,float a){return a*(abs(n3(p*vec3(6.,2.5,6.))-.5)*2.-.5);}
vec2 trees(vec2 r,vec3 p,float ground,float cell,float dens,float size){ // ground: sdf of land
 if(ground>size*2.6)return r;
 vec2 id=floor(p.xz/cell);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec2 c=id+vec2(i,j);float h=h21(c+3.7);if(h>dens)continue;
  vec2 o=(vec2(h21(c+11.),h21(c+23.))-.5)*.6;vec3 q=p-vec3((c.x+.5+o.x)*cell,p.y,(c.y+.5+o.y)*cell);
  float s=size*(.75+.6*h21(c+31.));
  float d=max(length(q.xz)-s,abs(ground-s*.5)-s*1.0);
  d=length(vec2(length(q.xz),ground-s*.55))-s;d+=.012*sin(p.x*70.)*sin(p.y*70.)*sin(p.z*70.);
  U(r,d*.7,23.);}
 return r;}
float land; // land sdf used for coast distance
vec2 house(vec2 r,vec3 p,float s){ // small gabled house, ridge along x
 vec3 q=p/s;float w=box(q-vec3(0,.35,0),vec3(.55,.38,.36));U(r,w*s,27.);
 vec3 g=q-vec3(0,.72,0);float ro=max(max(abs(g.x)-.62,abs(g.z)*.75+g.y*.66-.34),-g.y);U(r,ro*s*.8,28.);
 U(r,box(q-vec3(.36,1.05,.06),vec3(.07,.22,.07))*s,27.);return r;}
vec2 palm(vec2 r,vec3 p,float s,float lean){vec3 q=p/s;if(length(q-vec3(0,.6,0))>1.6)return vec2(min(r.x,(length(q-vec3(0,.6,0))-1.3)*s),r.x<(length(q-vec3(0,.6,0))-1.3)*s?r.y:23.);
 q.x-=lean*q.y*q.y;U(r,(length(q.xz)-.045)*s*.7+max(0.,max(-q.y,q.y-1.1))*s,29.);
 vec3 c=q-vec3(0,1.1,0);float a=atan(c.z,c.x);float k=7.;float aa=mod(a+PI/k,2.*PI/k)-PI/k;float R=length(c.xz);vec3 l=vec3(R*cos(aa),c.y,R*sin(aa));
 float dy=l.y+.55*l.x*l.x-.12;float d=max(max(abs(dy)-.025,abs(l.z)-.12*sin(clamp(l.x/.72,0.,1.)*PI)-.01),l.x-.72);U(r,d*s*.5,23.);return r;}
vec2 flagpole(vec2 r,vec3 p,float s){vec3 q=p/s;U(r,(length(q.xz)-.022)*s+max(0.,max(-q.y,q.y-1.))*s,29.);
 vec3 f=q-vec3(.30,.80,.03*sin(q.x*14.));U(r,box(f,vec3(.29,.17,.012))*s*.7,q.y>.915?31.:q.y>.80?24.:37.);return r;}
vec2 map(vec3 p){
 vec2 r=vec2(1e9,0);float g=1e9;
 float m=0.;
#if ISL==0 // dog, head west
 float d=ell(p-vec3(.0,-.05,.05),vec3(.98,.13,.46));
 float b=ell(p-vec3(.02,.10,0),vec3(.50,.26,.27));
 b=smin(b,ell(p-vec3(.40,.14,.02),vec3(.25,.32,.27)),.14);
 float hd=ell(p-vec3(-.58,.33,-.02),vec3(.19,.19,.17));hd=smin(hd,cap(p,vec3(-.62,.28,.0),vec3(-.93,.19,.02),.12,.075),.07);hd=smin(hd,ell(p-vec3(-.42,.14,.0),vec3(.17,.24,.18)),.10);
 hd=smin(hd,cap(p,vec3(-.50,.44,-.10),vec3(-.44,.66,-.12),.06,.02),.04);hd=smin(hd,cap(p,vec3(-.52,.44,.08),vec3(-.42,.62,.12),.06,.02),.04);
 b=smin(b,hd,.12);b=smin(b,cap(p,vec3(-.24,.04,.24),vec3(-.66,.03,.32),.09,.07),.08);
 b=smin(b,cap(p,vec3(.62,.12,.05),vec3(.90,.20,.02),.07,.05),.08);b=smin(b,cap(p,vec3(.90,.20,.02),vec3(1.0,.42,-.02),.05,.025),.05);
 g=smin(d,b,.08)+rk(p,.045);land=g;U(r,g,p.y<.045?20.:(hd<.06||p.x>.75||n3(p*7.)>.60)?22.:21.);
 r=trees(r,p,max(g,p.x+.18),.13,.0,.05);r=trees(r,p,max(max(g,abs(p.x-.1)-.34),.0),.14,.40,.045);
#elif ISL==1 // the smoke
 float R=length(p.xz*vec2(1.,1.15));float an=atan(p.z,p.x);
 float co=p.y-(.98*exp(-R*2.7)-.10)-.03*sin(an*9.+R*6.)*smoothstep(.05,.4,R);co*=.62;
 co=smax(co,-(length(p-vec3(.0,.84,.0))-.17),.05);co=max(co,R-.98-.06*sin(an*3.+1.)-.04*sin(an*7.));
 float lo=ell(p-vec3(.72,-.02,.25),vec3(.34,.22,.24));g=smin(co,lo,.12)+rk(p,.035);land=g;
 U(r,g,p.y<.04?20.:p.y<.20+.08*n3(p*8.)?21.:(sin(an*5.+R*5.+n3(p*5.)*3.)>.82&&p.y>.2)?25.:22.);
 U(r,ell(p-vec3(0,.76,0),vec3(.13,.05,.13)),25.);
 r=trees(r,p,max(g,p.y-.17),.13,.5,.045);
 float sm=1e9;for(int i=0;i<8;i++){float f=float(i);vec3 c=vec3(.02+f*f*.021,.93+f*.115,-.02*f);sm=smin(sm,length(p-c)-(.085+f*.022),.08);}sm+=.045*(n3(p*9.)-.5)+.02*sin(p.x*20.)*sin(p.y*22.);U(r,sm*.7,26.);
#elif ISL==2 // bird rock
 float an=atan(p.z,p.x);float R=length(p.xz*vec2(.9,1.2));
 float s1=max(length(p.xz-vec2(-.12,0))-.40-.05*sin(an*5.)+p.y*.16,p.y-.50-.10*p.x);s1=smax(s1,-1e3,.01);
 float s2=max(length(p.xz-vec2(.44,.10))-.17+p.y*.14,p.y-.72);float s3=max(length(p.xz-vec2(.72,-.05))-.10+p.y*.12,p.y-.30);float s4=max(length(p.xz-vec2(-.68,.12))-.12+p.y*.14,p.y-.22);
 g=min(min(s1,s2),min(s3,s4))+ridge(p,.075)+rk(p,.02);land=g;U(r,g*.75,(p.y>.40-.05*sin(p.x*20.)&&p.x<.3)||(p.y>.60)?24.:22.);
#elif ISL==3 // three sisters
 float d=ell(p-vec3(0,-.07,.04),vec3(1.02,.17,.52));
 float a=length((p-vec3(-.42,0,-.04)).xz);float p1=(p.y-1.12+a*2.45)*.36;
 a=length((p-vec3(.12,0,-.02)).xz);float p2=(p.y-.80+a*2.15)*.40;
 a=length((p-vec3(.58,0,.03)).xz);float p3=(p.y-.52+a*1.75)*.46;
 float pk=smin(smin(p1,p2,.05),p3,.05);g=smin(d,pk,.10)+ridge(p,.055)+rk(p,.03);land=g;
 float sn=.66+.10*n3(p*9.);U(r,g*.8,p.y<.045?20.:p.y>sn?24.:p.y>.26+.14*n3(p*6.)?22.:21.);
 r=trees(r,p,max(g,p.y-.24),.12,.55,.043);
#elif ISL==4 // nutmeg island
 float d=ell(p-vec3(0,-.06,.02),vec3(1.0,.18,.60));d=smax(d,-(length(p.xz-vec2(.16,.62))-.30),.10);
 float b=ell(p-vec3(-.38,.02,-.12),vec3(.50,.40,.34));b=smin(b,ell(p-vec3(.34,.0,-.18),vec3(.50,.30,.30)),.16);
 g=smin(d,b,.16)+rk(p,.03);land=g;U(r,g,p.y<.045?20.:21.);
 r=trees(r,p,max(g,.05-p.y),.125,.52,.050);
 vec3 h=p;r=house(r,h-vec3(.06,.085,.26),.13);r=house(r,h-vec3(.36,.085,.22),.12);r=house(r,h-vec3(-.22,.10,.36),.11);
#elif ISL==5 // lantern island: a rock with a hole
 float d=ell(p-vec3(0,-.06,.05),vec3(.80,.15,.42));
 float b=ell(p-vec3(0,.30,0),vec3(.46,.72,.20));b=smax(b,-(length((p.xy-vec2(.02,.42))*vec2(1.25,1.))-.225),.05);
 b=smin(b,ell(p-vec3(.52,.0,.05),vec3(.20,.24,.18)),.08);
 g=smin(d,b,.10)+ridge(p,.05)+rk(p,.03);land=g;U(r,g*.8,p.y<.045?20.:p.y<.16+.06*n3(p*8.)?21.:22.);
 r=trees(r,p,max(g,p.y-.16),.12,.4,.04);
#elif ISL==6 // the ring
 float an=atan(p.z,p.x);float R=length(p.xz*vec2(1.,1.42));float w=.10+.035*sin(an*3.+1.)+.02*sin(an*7.);
 float gap=smoothstep(.16,.02,abs(an-1.9));
 g=length(vec2(R-.80,(p.y+.055+gap*.08)*1.6))-w-.02;g=g*.7+rk(p,.012);land=g;U(r,g,20.);
 if(R<.80&&abs(p.y)<.03){}
 for(int i=0;i<11;i++){float f=float(i);float a=f*.571+.4+.2*sin(f*7.);if(abs(a-1.9)<.18||abs(a-1.9-2.*PI)<.18)continue;vec3 c=vec3(cos(a)*.80,.03,sin(a)*.80/1.42);r=palm(r,p-c,.26+.07*h11(f),.22*sin(f*5.));}
#elif ISL==7 // the place with the lamp
 float d=ell(p-vec3(0,-.07,.05),vec3(.86,.18,.52));float b=ell(p-vec3(-.30,.05,-.12),vec3(.40,.38,.26));
 g=smin(d,b,.18)+rk(p,.025);land=g;U(r,g,p.y<.045?20.:21.);
 r=trees(r,p,max(g,p.x+.10),.115,.75,.052);r=house(r,p-vec3(.28,.075,.10),.20);
 r=palm(r,p-vec3(.62,.05,.10),.34,.18);r=palm(r,p-vec3(.02,.09,.28),.30,-.2);
 float sm=1e9;for(int i=0;i<6;i++){float f=float(i);sm=smin(sm,length(p-vec3(.355+f*f*.012,.36+f*.075,.11))-(.018+f*.012),.03);}U(r,sm*.8,26.);
#elif ISL==8 // the teeth
 g=1e9;for(int i=0;i<9;i++){float f=float(i);vec2 c=vec2(-.72+f*.18,.22*sin(f*2.4));float h=.26+.24*h11(f+3.);vec3 q=p-vec3(c.x,0,c.y);q.xy=rot(.25*sin(f*3.))*q.xy;g=min(g,(length(q.xz)-.13*(1.-q.y/h))*.72);}
 g+=ridge(p,.03);land=g;U(r,g*.8,22.);
#elif ISL==9 // fort vlies, headland behind; the coast itself is drawn on the sheet
 float d=ell(p-vec3(-.70,-.06,.0),vec3(1.30,.17,.92));
 float a=length((p-vec3(-.62,0,-.50)).xz*vec2(.62,1.));float tb=max((p.y-1.05+a*2.2)*.42,p.y-.56);
 g=smin(d,tb,.10)+ridge(p,.05)*step(.1,p.y)+rk(p,.022);land=g;U(r,g*.85,p.y<.045?20.:p.y>.27+.1*n3(p*7.)?22.:21.);
 r=trees(r,p,max(max(g,p.y-.3),p.z+.02),.12,.5,.042);
 // star fort
 vec3 q=p-vec3(-.02,.09,.10);float an=atan(q.z,q.x)+.3;float sa=abs(mod(an,2.*PI/5.)-PI/5.);float R=length(q.xz);float star=R*cos(sa*1.)-.19-.10*(sa/(PI/5.))*1.2;
 float wl=max(star*.6,abs(q.y-.03)-.10);wl=max(wl,-max(star*.6+.03,-(q.y-.05)));U(r,wl,27.);
 r=house(r,q-vec3(-.05,.04,.0),.13);r=house(r,q-vec3(.09,.04,.06),.09);r=flagpole(r,q-vec3(.02,.05,-.06),.50);
 r=house(r,p-vec3(-.52,.09,.36),.12);r=house(r,p-vec3(-.72,.09,.46),.11);r=house(r,p-vec3(-.36,.08,.50),.10);
 // church
 vec3 c=p-vec3(-.62,.08,.22);U(r,box(c-vec3(0,.14,0),vec3(.045,.17,.045)),27.);U(r,max((c.y-.60+length(c.xz)*4.)*.24,.30-c.y),28.);
#elif ISL==10||ISL==11 // the sleeper: 10 asleep, 11 awake
 float up=ISL==11?1.:0.;
 vec3 q=p;float bd=1e9;
 bd=ell(q-vec3(.02,-.04,0),vec3(.44,.32,.27));bd=smin(bd,ell(q-vec3(.52,-.06,.0),vec3(.27,.23,.17)),.10);bd=smin(bd,ell(q-vec3(.86,-.07,0.),vec3(.14,.17,.10)),.06);
 vec3 h=q-vec3(-.60,.02+.15*up,.08);h.xy=rot(-.22*up)*h.xy;
 float hd=ell(h,vec3(.29,.21,.21));hd=smin(hd,ell(h-vec3(-.22,-.04,.02),vec3(.20,.12,.17)),.09);
 hd=smax(hd,-ell(h-vec3(-.28,-.075,.10),vec3(.26,.014+.02*up,.24)),.02);
 vec3 hs=vec3(h.x,h.y,abs(h.z-.01));hd=smin(hd,cap(hs,vec3(.10,.15,.10),vec3(.22,.34,.17),.05,.012),.04);hd=smin(hd,length(hs-vec3(-.36,.045,.06))-.05,.04);
 bd=smin(bd,hd,.14);
 float sc=.012*sin(q.x*46.+3.*sin(q.z*20.))*sin(q.z*46.+q.y*46.);bd+=sc*smoothstep(-.5,-.3,q.x);
 // crest
 float cr=max(abs(q.z)-.018,bd-.055-.03*sin(q.x*34.));cr=max(cr,-q.x-.32);U(r,cr*.7,37.);
 // tail
 vec3 t=q-vec3(1.02,.0,.0);float tl=cap(t,vec3(-.06,-.1,0),vec3(.05,.24,.0),.07,.045);U(r,tl,32.);vec3 tt=t-vec3(.05,.24,0);tt.x=abs(tt.x);tt.xy=rot(-.95)*tt.xy;float fl=ell(tt-vec3(-.0,.16,0),vec3(.075,.20,.035));U(r,fl*.7,37.);
 U(r,bd*.85,q.y<.02-0.*q.x&&q.x<-.3?33.:32.);
 vec3 e=hs-vec3(-.075,.075,.165);float eb=length(e)-.062;U(r,eb,up>.5?(length(e.xy-vec2(-.012,.004))<.024?35.:34.):32.);
 if(up<.5){U(r,(length(vec2(length((e.xy+vec2(0,.0))*vec2(1.,1.2))-.055,e.z-.055))-.008+step(.0,e.y)*.05),35.);}
 land=min(bd,tl);
 r=trees(r,p,max(max(bd,.10-p.y),abs(p.x-.04)-.30),.11,.75,.05);
#elif ISL==12 // the monster of mercy: coils and a spout
 vec3 q=p;float bd=1e9;
 for(int i=0;i<3;i++){float f=float(i);vec3 c=q-vec3(-.10+f*.40,-.06,.03*f);float R=.25-.045*f;float t=length(vec2(length(c.xy)-R,c.z))-(.125-.026*f);bd=min(bd,t);}
 // neck and head rearing west
 float nk=cap(q,vec3(-.56,-.15,.05),vec3(-.62,.32,.05),.15,.115);vec3 h=q-vec3(-.70,.46,.06);h.xy=rot(.12)*h.xy;
 float hd=ell(h,vec3(.22,.155,.15));hd=smin(hd,cap(h,vec3(-.12,.0,.0),vec3(-.33,.05,.0),.10,.075),.07);float jaw=cap(h,vec3(-.05,-.11,.0),vec3(-.30,-.13,.0),.06,.035);hd=smin(hd,jaw,.03);
 vec3 hs=vec3(h.xy,abs(h.z));
 hd=smin(hd,cap(hs,vec3(.10,.10,.09),vec3(.30,.30,.17),.045,.01),.03);
 bd=smin(bd,smin(nk,hd,.10),.03);
 bd+=.010*sin(atan(q.y+.06,mod(q.x+.30,.40)-.2)*26.)*sin(q.z*50.);
 land=bd;U(r,bd*.8,32.);
 U(r,max(abs(q.z-.05)-.016,abs(nk-.03-.03*sin(q.y*40.))-.03+step(q.x,-.58)*.2)*.7,37.);
 for(int i=0;i<2;i++){float s=float(i)*2.-1.;U(r,cap(h,vec3(-.24,-.03,.055*s),vec3(-.33,.17-.0,.07*s),.022,.004)*.8,24.);U(r,cap(h,vec3(-.16,-.09,.05*s),vec3(-.20,.02,.06*s),.016,.003)*.8,24.);}
 vec3 e=hs-vec3(-.05,.07,.125);U(r,length(e)-.052,length(e.xy-vec2(-.01,.0))<.021?35.:34.);
 // tail fluke
 vec3 t=q-vec3(1.02,-.02,.05);U(r,cap(t,vec3(-.05,-.1,0),vec3(.02,.20,0),.05,.03),32.);vec3 tt=t-vec3(.02,.20,0);tt.x=abs(tt.x);tt.xy=rot(-.85)*tt.xy;float fl=ell(tt-vec3(0,.15,0),vec3(.07,.19,.035));U(r,fl*.7,37.);
 // spouts
 for(int i=0;i<2;i++){float s=float(i)*2.-1.;vec3 w=h-vec3(.03,.14,.0);float y=clamp(w.y,0.,.42);float x=s*y*y*1.15;float d=length(vec2(w.x-x,w.z))-.018-.05*y;d=max(d,max(w.y-.42,-w.y));U(r,d*.5,24.);U(r,(length(w-vec3(s*.23,.40,0))-.075+.03*sin(w.x*60.)*sin(w.y*60.))*.6,24.);}
#endif
#ifdef FORT
 r=flagpole(r,p-vec3(.33,.30,-.12),.62);{vec3 c=p-vec3(.33,.24,-.10);float wl=max(box(c,vec3(.17,.10,.14)),-box(c-vec3(0,.08,0),vec3(.13,.08,.10)));U(r,wl,27.);}
#endif
#ifdef NOSEA
#elif !defined(PROFILE)
 // the sea
 U(r,p.y+.0,30.);
#if ISL==6
 if(r.y==30.&&length(p.xz*vec2(1.,1.42))<.80)r.y=36.;
#endif
#else
 U(r,p.y+.0,30.);
#endif
 return r;
}
//@scene
#ifdef PROFILE
float seaDist(vec3 p){return p.z>.1?.12+.25*abs(p.x)*.0:9.;}
#else
float seaDist(vec3 p){map(vec3(p.x,.02,p.z));return max(land,0.);}
#endif
void camera(vec2 uv,out vec3 ro,out vec3 rd){
 float a=PITCH*PI/180.;vec3 f=vec3(0,-sin(a),-cos(a)),u=vec3(0,cos(a),-sin(a)),x=vec3(1,0,0);
 ro=x*uv.x*ZOOM+u*(uv.y*ZOOM+CYI)-f*8.;rd=f;ro.xz=rot(AZ)*ro.xz;rd.xz=rot(AZ)*rd.xz;
}
