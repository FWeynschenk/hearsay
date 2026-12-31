// needs: vec2 map(vec3), void camera(vec2 uv,out ro,out rd), vec3 LIGHT, float TMAX, float STEP
layout(location=0) out vec4 g0; layout(location=1) out vec4 g1; layout(location=2) out vec4 g2;
float D(vec3 p){return map(p).x;}
vec3 nrm(vec3 p,float e){vec2 k=vec2(1,-1);return normalize(k.xyy*D(p+k.xyy*e)+k.yyx*D(p+k.yyx*e)+k.yxy*D(p+k.yxy*e)+k.xxx*D(p+k.xxx*e));}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y*2.;
 vec3 ro,rd;camera(uv,ro,rd);
 float t=0.;vec2 h=vec2(1e9,0.);bool hit=false;
 for(int i=0;i<260;i++){vec3 p=ro+rd*t;h=map(p);if(h.x<.0007*(1.+t*.3)){hit=true;break;}t+=h.x*STEP;if(t>TMAX)break;}
 if(!hit){g0=vec4(rd*TMAX,0.);g1=vec4(0,0,0,1);g2=vec4(TMAX,1,0,0);return;}
 vec3 p=ro+rd*t;vec3 n=nrm(p,NE);
 vec3 L=normalize(LIGHT);
 float sh=1.;float s=.03;for(int i=0;i<70;i++){float d=D(p+n*.01+L*s);sh=min(sh,SOFT*d/s);if(sh<.01||s>SMAX)break;s+=clamp(d*.7,.012,.25);}
 sh=clamp(sh,0.,1.);
 float ao=0.,w=1.;for(int i=1;i<=6;i++){float e=AOS*float(i);ao+=w*(e-D(p+n*e));w*=.7;}ao=clamp(1.-AOK*ao,0.,1.);
 float dif=max(dot(n,L),0.);
 float rim=pow(1.-max(dot(n,-rd),0.),3.);
 float sky=.5+.5*n.y;
 float lit=dif*sh*.98+.25*ao*sky+.07*rim*ao;

#ifdef ROOMLIGHT
 lit=roomLight(p,n,dif*sh,ao);
#endif
 vec3 hv=normalize(L-rd);float sp=pow(max(dot(n,hv),0.),40.)*sh;
 
#ifdef SEA
 if(h.y==30.){sp=seaDist(p);}
#endif
 g0=vec4(p,h.y);g1=vec4(n,lit);g2=vec4(t,ao,sp,dif*sh);
}
