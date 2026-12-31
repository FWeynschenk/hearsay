uniform sampler2D t0,t1,t2; uniform vec3 uPal[40]; uniform vec4 uMat[40]; // uMat: tone, dirAngle, zbend, freqMul
uniform float uF,uBg,uSea; uniform vec3 uBgc;uniform float uSky;
float cloud(vec2 s){float c=fbm(s*vec2(.95,1.9)+vec2(3.1,8.7));return smoothstep(.46,.72,c+.10*sin(s.x*1.2+1.));} uniform int uMode; uniform float uOrderDir;
out vec4 o;
vec4 G0(vec2 p){return texelFetch(t0,ivec2(clamp(p,vec2(0),uRes-1.)),0);}
vec4 G1(vec2 p){return texelFetch(t1,ivec2(clamp(p,vec2(0),uRes-1.)),0);}
vec4 G2(vec2 p){return texelFetch(t2,ivec2(clamp(p,vec2(0),uRes-1.)),0);}
float lines(float f,float w,float fw){ // w = ink fraction 0..1, f in periods
 float d=abs(fract(f)-.5)*2.; // 0 centre .. 1
 fw=max(fw*2.,1e-4);
 float a=smoothstep(-fw,fw,w-d);
 return mix(a,w,smoothstep(.55,1.1,fw*.5))*smoothstep(0.02,.09,w);
}
float field(vec3 p,vec2 s,vec4 m,float extra){
 float a=m.y+extra;vec2 d=vec2(sin(a),cos(a));
 return (dot(s,d)+p.z*m.z*(extra==0.?1.:-.7))*uF*m.w;
}
float inkAt(vec2 px){
 vec4 a=G0(px),b=G1(px),c=G2(px);int id=int(a.w+.5);
 float ink=0.;
 if(id==30){ // water lining: horizontal strokes leaving the coast
  vec2 s=px/uRes.y*2.;float f=s.y*uF*.62+(n2(s*vec2(1.5,3.))-.5)*.3;float row=floor(f);
  float len=uSea*(.35+1.1*h11(row*1.7))*(.6+.8*n2(vec2(s.x*2.+row*3.1,row*.37)));
  vec2 eq=min(px,uRes-px)/uRes.y;float ef=uSea>.45?1.:smoothstep(.0,.10,min(eq.x,eq.y));len*=ef;float w=.52*smoothstep(len,len*.25,c.z)*ef;ink=lines(f,w,2./uRes.y*uF*.62);
  float sh=(1.-smoothstep(.45,.75,b.w))*ef;if(c.z<.5)ink=max(ink,lines(f*1.+.5,sh*.45,2./uRes.y*uF*.62));
 }else if(id>0){
  vec4 m=uMat[id];
  float e=1.;vec4 ax=G0(px+vec2(e,0)),ay=G0(px+vec2(0,e));
  vec2 s=px/uRes.y*2.;float eu=2./uRes.y;
  float wob=(n2(s*3.1+7.)-.5)*.5+(n2(s*26.)-.5)*.10;
  float tone=clamp(b.w*m.x,0.,1.);
  tone=pow(tone,.85);
  tone+=(n2(s*60.)-.5)*.06;
  float cov=1.-tone;
  float f1=field(a.xyz,s,m,0.)+wob,f1x=field(ax.xyz,s+vec2(eu,0),m,0.)+wob,f1y=field(ay.xyz,s+vec2(0,eu),m,0.)+wob;
  float fw1=min(length(vec2(f1x-f1,f1y-f1)),2.);
  ink=lines(f1,clamp((cov-.10)*.80,0.,.66),fw1);
  float w2=clamp((cov-.50)*1.15,0.,.62);
  if(w2>0.){float f2=field(a.xyz,s,m,1.05)+wob,fx=field(ax.xyz,s+vec2(eu,0),m,1.05)+wob,fy=field(ay.xyz,s+vec2(0,eu),m,1.05)+wob;
   ink=max(ink,lines(f2,w2,min(length(vec2(fx-f2,fy-f2)),2.)));}
  float w3=clamp((cov-.80)*2.2,0.,.7);
  if(w3>0.){float f3=field(a.xyz,s,m,-.8)+wob;float f3x=field(ax.xyz,s+vec2(eu,0),m,-.8)+wob,f3y=field(ay.xyz,s+vec2(0,eu),m,-.8)+wob;
   ink=max(ink,lines(f3,w3,min(length(vec2(f3x-f3,f3y-f3)),2.)));}
 }
 else if(uSky>0.){
  vec2 s=px/uRes.y*2.;float cl=cloud(s),cd=(cloud(s+vec2(.05,-.07))-cl);
  float wob=(n2(s*vec2(1.2,3.))-.5)*.5;
  float sky=mix(.16,.62,smoothstep(.75,2.,s.y));float cs=clamp(.06+cd*2.6,0.,.6);
  float in_=smoothstep(.10,.16,cl);float f=s.y*uF*.62+wob;float f2=(s.y+cl*.35-s.x*.25)*uF*.70+wob;float fw=2./uRes.y*uF*.7;
  ink=mix(lines(f,sky,fw),lines(f2,cs,fw*1.3),step(.5,in_));
  ink=max(ink,smoothstep(.030,.012,abs(cl-.13))*.0+ (abs(in_-.5)<.35&&cl>.0?.85:0.)*smoothstep(-.05,.03,cd+.03));
 }else if(uBg>0.){ // ruled ground, darker behind the lit side
  vec2 s=px/uRes.y*2.;vec2 q=px/uRes-.5;
  float w=clamp(.50-.62*(q.x+.15)-.35*q.y+(fbm(s*2.)-.5)*.25,.10,.62)*uBg;
  float wob=(n2(s*vec2(2.,3.))-.5)*.35;
  ink=lines(s.y*uF*.72+wob,w,2./uRes.y*uF*.72);
  float w2=clamp((w-.34)*1.3,0.,.4);ink=max(ink,lines((s.y*.8+s.x*.6)*uF*.72+wob,w2,2./uRes.y*uF*.72));
 }
 // outline
 float r=uOutline*(1.+.5*(n2(px*.02)-.5));float ed=0.;
 for(int i=0;i<8;i++){float an=float(i)*PI/4.;vec2 q=px+vec2(cos(an),sin(an))*r;
  vec4 qa=G0(q),qc=G2(q),qb=G1(q);int qi=int(qa.w+.5);
  float dz=qc.x-c.x; float th=uEdge*(1.+c.x*.15);
  if(dz>th)ed=max(ed,smoothstep(th,th*1.6,dz));
  if(qi!=id&&qi*id>0&&(id!=30||qi!=36)&&uMat[qi].x!=uMat[id].x)ed=max(ed,.9);
  if(id>0&&qi>0&&dot(qb.xyz,b.xyz)<.25&&abs(dz)<th)ed=max(ed,.55);
 }
 ink=max(ink,ed);
 return ink;
}
void main(){
 vec2 px=gl_FragCoord.xy-.5;vec4 a=G0(px),b=G1(px),c=G2(px);int id=int(a.w+.5);
 if(uMode==0){float k=inkAt(px);o=vec4(vec3(k),1);return;}
 // wash: misregistered, granulated, pooled at the edge
 vec2 off=vec2(3.,-2.)*uRes.y/1600.;vec2 q=px+off+3.*(vec2(n2(px*.012),n2(px*.012+40.))-.5)*uRes.y/1600.*2.;
 vec4 wa=G0(q);int w=int(wa.w+.5);vec3 col=vec3(1);
 if(w>0){col=uPal[w];float l=G1(q).w;
  float edge=0.;for(int i=0;i<8;i++){float an=float(i)*PI/4.;vec2 z=q+vec2(cos(an),sin(an))*7.*uRes.y/1600.;int zi=int(G0(z).w+.5);if(zi!=w&&uPal[zi]!=uPal[w])edge+=.125;}
  float g=fbm(px/uRes.y*9.)*.5+n2(px*.22)*.12;
  float den=.62+.42*g+.22*edge+.38*(1.-clamp(l,0.,1.));
  col=pow(col,vec3(den*1.15));}
 if(w==30){float g=fbm(px/uRes.y*7.);float d=G2(q).z;vec2 eq=min(px,uRes-px)/uRes.y;col=mix(vec3(1),pow(uPal[30],vec3(.5+.9*g)),smoothstep(uSea*1.25,0.,d+(g-.5)*uSea*.8)*(uSea>.45?1.:smoothstep(.0,.12,min(eq.x,eq.y))));}
 else if(w==0&&uSky>0.){vec2 s=q/uRes.y*2.;float cl=cloud(s);float g=fbm(s*3.);vec3 a_=mix(vec3(.99,.80,.52),vec3(.45,.72,.78),smoothstep(.75,1.7,s.y));col=mix(pow(a_,vec3(.7+.6*g)),vec3(1.,.965,.90)-.12*clamp((cloud(s+vec2(.05,-.07))-cl)*4.,0.,1.)*vec3(.2,.7,1.),smoothstep(.06,.16,cl));}
 else if(w==0&&uBg>0.){float g=fbm(px/uRes.y*5.);col=pow(uBgc,vec3(.55+.8*g));}
 if(uMode==1){o=vec4(col,1);return;}
 if(uMode==2){vec2 s=px/uRes;float f=field(a.xyz,px/uRes.y*2.,uMat[id],0.);if(id==30)f=px.y/uRes.y*2.*uF*.62;float od=s.x*.62+.30*h11(floor(f))+.08*n2(px*.05);o=vec4(id>0&&id!=30?1.:0.,clamp(od,0.,1.),b.w,1);return;}
}
