const float TMAX=20.;const float SOFT=8.;const float SMAX=.6;const float AOS=.02;const float AOK=1.;const float NE=.004;const float STEP=.8;const vec3 LIGHT=vec3(-.7,.55,.5);
float pat(vec2 u){vec2 g=mod(u,vec2(1.))-.5;float d=max(abs(g.x)+abs(g.y),max(abs(g.x),abs(g.y))*1.35);float a=atan(g.y,g.x);
 if(d<.07)return 28.;if(d<.16)return 26.;if(d<.185)return 28.;if(d<.31){vec2 k=fract(g*12.)-.5;return abs(k.x)+abs(k.y)<.20?28.:27.;}if(d<.345)return 28.;if(d<.36)return 27.;
 vec2 h=abs(fract(u*4.+.5)-.5);if(min(h.x,h.y)<.06&&max(h.x,h.y)<.20)return 28.;
 vec2 c=abs(fract(u+.5)-.5);if(c.x+c.y<.10)return 28.;if(c.x+c.y<.16)return 27.;return 26.;}
vec2 map(vec3 p){float w=.006*sin(p.x*220.)*sin(p.y*110.);return vec2(p.z-w,pat(p.xy));}
void camera(vec2 uv,out vec3 ro,out vec3 rd){ro=vec3(uv*1.,3.);rd=vec3(0,0,-1);}
