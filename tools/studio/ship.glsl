const float TMAX=30.;const float SOFT=8.;const float SMAX=2.;const float AOS=.03;const float AOK=1.6;const float NE=.0015;const float STEP=.55;const vec3 LIGHT=vec3(-.75,.62,.42);
#ifndef PITCH
#define PITCH 16.
#endif
#ifndef YAW
#define YAW .62
#endif
#ifndef ZOOM
#define ZOOM 1.15
#endif
#ifndef HEEL
#define HEEL .05
#endif
float land;
float sail(vec3 p,vec3 c,float w1,float w2,float h,float b){vec3 q=p-c;float t=clamp(q.y/h,-1.,1.);float w=mix(w1,w2,t*.5+.5);float zz=clamp(q.z/w,-1.,1.);
 float foot=-h-.10*h*(1.-zz*zz)*-1.;float xs=b*(1.-zz*zz)*(1.-t*t*.8);return max(max(abs(q.x-xs)-.010,abs(q.z)-w),max(q.y-h,foot-q.y))*.6;}
vec2 mapShip(vec3 p){
 vec2 r=vec2(1e9,0);p.xy=rot(.03)*p.xy;p.yz=rot(HEEL)*p.yz;
 float bb=length(p-vec3(0,.5,0))-1.45;if(bb>.4)return vec2(bb,0.);
 float x=p.x;float s=clamp((x+.80)/1.6,0.,1.); // 0 stern 1 bow
 float top=.17+.36*pow(max(.42-s,0.)/.42,1.6)+.12*pow(max(s-.72,0.)/.28,2.);
 float wd=.215*pow(sin(clamp(.16+s*.84,0.,1.)*PI*.98),.55);
 float tum=1.-.30*smoothstep(.0,.5,p.y);float bt=wd*tum*sqrt(clamp((p.y+.26)/.26,0.,1.));
 float hu=max(max(abs(p.z)-bt,p.y-top),abs(x)-.80);hu=max(hu*.7,-max(max(abs(p.z)-bt+.03,-(p.y-top+.05)),abs(x)-.77));
 bool band=abs(p.y-top+.045)<.018||abs(p.y-top+.13)<.012;U(r,hu,band?37.:29.);
 // gun ports
 {vec3 q=p;q.x=mod(q.x+.05,.16)-.08;if(abs(x)<.52&&abs(p.y-.055)<.030&&abs(q.x)<.026&&abs(p.z)>bt-.01&&r.x<.01)r.y=35.;}
 // stern gallery and lantern
 U(r,rbox(p-vec3(-.80,.33,0),vec3(.02,.13,.105),.01),20.);U(r,length(p-vec3(-.88,.60,0))-.035,34.);U(r,cap(p,vec3(-.82,.5,0),vec3(-.88,.58,0),.01,.01),29.);
 // beak and bowsprit
 U(r,cap(p,vec3(.74,.22,0),vec3(1.22,.50,0),.024,.012),29.);U(r,cap(p,vec3(.76,.14,0),vec3(.98,.24,0),.04,.015),37.);
 // masts
 vec3 M[3];M[0]=vec3(-.46,1.06,.0);M[1]=vec3(.04,1.42,0);M[2]=vec3(.50,1.18,0);
 for(int i=0;i<3;i++){U(r,cap(p,vec3(M[i].x,.1,0),vec3(M[i].x-.02,M[i].y,0),.022,.010),29.);
  vec3 f=p-vec3(M[i].x-.02,M[i].y+.02,0);f.z+=.02*sin(f.x*24.);U(r,box(f-vec3(.13,.0,0),vec3(.13,.032,.006))*.7,f.y>.011?31.:f.y>-.011?24.:37.);}
 float s1=min(sail(p,vec3(.08,.56,0),.36,.32,.20,.15),sail(p,vec3(.06,1.00,0),.28,.20,.19,.12));s1=min(s1,sail(p,vec3(.04,1.29,0),.16,.12,.075,.06));
 float s2=min(sail(p,vec3(.54,.52,0),.31,.27,.16,.13),sail(p,vec3(.52,.88,0),.24,.17,.16,.10));
 float s3=sail(p,vec3(-.44,.83,0),.18,.13,.12,.08);
 U(r,min(s1,min(s2,s3)),24.);
 // lateen on the mizzen
 {vec3 q=p-vec3(-.46,.58,.03);float d=max(max(abs(q.z-.05*sin(q.x*8.+1.))-.008,dot(q.xy,normalize(vec2(-.62,1.)))-.10),max(-q.y-.09,-q.x-.30+.0*q.y));d=max(d,q.x-.17);U(r,d*.7,24.);}
 // yards
 U(r,cap(p,vec3(.06,.77,-.36),vec3(.06,.77,.36),.012,.012),29.);U(r,cap(p,vec3(.05,1.20,-.22),vec3(.05,1.20,.22),.01,.01),29.);U(r,cap(p,vec3(.52,.69,-.31),vec3(.52,.69,.31),.012,.012),29.);U(r,cap(p,vec3(.5,1.05,-.19),vec3(.5,1.05,.19),.01,.01),29.);
 // shrouds
 for(int i=0;i<3;i++)for(int k=0;k<2;k++){float zz=k==0?1.:-1.;float a=M[i].x;U(r,cap(p,vec3(a-.09,.2,.15*zz),vec3(a-.02,M[i].y*.78,0.),.005,.004),35.);U(r,cap(p,vec3(a-.03,.2,.16*zz),vec3(a-.02,M[i].y*.78,0.),.005,.004),35.);}
 U(r,cap(p,vec3(1.18,.48,0),vec3(.49,1.12,0),.005,.004),35.);U(r,cap(p,vec3(.95,.36,0),vec3(.04,1.18,0),.005,.004),35.);
 return r;}
//@scene
vec2 map(vec3 p){
 vec3 q=p;q.xz=rot(YAW)*q.xz;
#ifdef WRECK
 q.y+=.16;q.xy=rot(.42)*q.xy;q.yz=rot(-.5)*q.yz;
#endif
 vec2 r=mapShip(q);land=r.x;
 float w=.018*sin(p.x*9.+p.z*4.)+.012*sin(p.x*17.-p.z*9.);U(r,(p.y-w)*.9,30.);return r;}
float seaDist(vec3 p){vec3 q=p;q.xz=rot(YAW)*q.xz;return max(length(max(abs(q.xz-vec2(-.25,0.))-vec2(.80,.10),0.)),0.);}
void camera(vec2 uv,out vec3 ro,out vec3 rd){float a=PITCH*PI/180.;vec3 f=vec3(0,-sin(a),-cos(a)),u=vec3(0,cos(a),-sin(a));ro=vec3(1,0,0)*uv.x*ZOOM+u*(uv.y*ZOOM+.58)-f*8.;rd=f;}
