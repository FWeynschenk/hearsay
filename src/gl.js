// The table: carpet, sheet, engraved sprites that ink and colour themselves, window light.
import {W,H} from './story.js';
let gl,P={},T={},buf;
const NOISE=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 paper(vec2 w){float a=n2(w*1.1)*.5+n2(w*3.3+7.)*.3+n2(w*17.)*.2;float fib=n2(w*vec2(9.,70.))*.5+n2(w*vec2(80.,11.)+3.)*.5;
 vec3 c=vec3(.968,.930,.840);c*=.955+.07*a;c*=.985+.03*fib;c-=.012*smoothstep(.42,.5,abs(fract(w.x*1.15)-.5))*vec3(.6,.8,1.);
 float fox=smoothstep(.80,.93,n2(w*2.3+31.))*n2(w*21.);c-=fox*vec3(.05,.10,.16);
 vec2 e=min(w+.62,vec2(${W}.,${H})+.62-w);float ed=min(e.x,e.y);c-=(1.-smoothstep(0.,.9,ed+.25*n2(w*2.)))*vec3(.06,.11,.17);
 for(int i=1;i<4;i++){float x=w.x-float(i)*${(W/4).toFixed(3)};c*=1.+.035*smoothstep(.10,.0,abs(x+.05))-.045*smoothstep(.07,0.,abs(x-.03));}float y=w.y-${(H/2).toFixed(2)};c*=1.+.035*smoothstep(.10,.0,abs(y+.05))-.045*smoothstep(.07,0.,abs(y-.03));
 return c;}`;
const HEAD='#version 300 es\nprecision highp float;';
const VS=HEAD+`in vec2 a;uniform vec4 uCam;uniform vec4 uQ;uniform vec3 uR;out vec2 w,uv;
void main(){uv=a;vec2 q=(a-.5)*uQ.zw;float c=cos(uR.x),s=sin(uR.x);q=vec2(q.x*c-q.y*s,q.x*s+q.y*c);w=uQ.xy+q;if(uR.y<0.)uv.x=1.-uv.x;gl_Position=vec4((w-uCam.xy)*uCam.zw,0,1);}`;
const SHEET=HEAD+NOISE+`in vec2 w,uv;uniform sampler2D tBase,tCarpet;uniform float uWall;out vec4 o;
void main(){vec2 lo=vec2(-.62),hi=vec2(${W}.,${H})+.62;vec2 c=(lo+hi)*.5,h=(hi-lo)*.5;
 vec2 d=abs(w-c)-h;d+=.035*(n2(w*2.6)-.5)+.015*(n2(w*11.)-.5);float sd=length(max(d,0.))+min(max(d.x,d.y),0.);float px=fwidth(w.x);
 vec3 bg=texture(tCarpet,w/7.2).rgb;bg*=vec3(.92);
 vec2 ds=abs(w-c-vec2(.14,.20))-h;float ss=length(max(ds,0.))+min(max(ds.x,ds.y),0.);bg*=1.-.62*smoothstep(.55,-.1,ss);
 if(uWall>0.){vec3 wl=vec3(.17,.27,.25)*(.94+.12*n2(w*3.));vec2 m=abs(w-c)-h;float f=max(m.x,m.y);
  float sh=length(max(abs(w-c-vec2(.25,.5))-h-1.,0.));wl*=1.-.55*smoothstep(1.3,.0,sh);
  if(f<1.0){float k=f;vec3 gd=vec3(.50,.36,.16);float mo=.6+.5*sin(k*14.)+.25*sin(k*41.);bool side=m.x>m.y;float lit=side?(w.x<c.x?1.15:.75):(w.y<c.y?1.2:.62);wl=gd*mo*lit*(.9+.2*n2(w*vec2(9.,9.)));if(k<.30)wl=vec3(.92,.90,.85)*(side?(w.x<c.x?.9:1.):(w.y<c.y?.86:1.));if(k>.93)wl*=.5;}
  bg=mix(bg,wl,uWall);}
 vec3 p=paper(w);vec2 b=w/vec2(${W}.,${H});vec2 pm=abs(w-vec2(${W/2},${H/2}))-vec2(${W/2},${H/2})-.32;float pl=max(pm.x,pm.y);p*=1.-.10*smoothstep(.035,0.,abs(pl))+.05*smoothstep(.03,0.,abs(pl-.03));
 vec2 bu=(w+.30)/vec2(${W}.6,${(H+.6).toFixed(2)});if(bu.x>0.&&bu.y>0.&&bu.x<1.&&bu.y<1.)p*=texture(tBase,bu).rgb;
 o=vec4(mix(p,bg,smoothstep(-px,px,sd)),1);}`;
const SPRITE=HEAD+NOISE+`in vec2 w,uv;uniform sampler2D tInk,tWash,tMask;uniform float uMode,uT,uGhost,uTime,uCol,uFade;out vec4 o;
void main(){vec3 k0=texture(tInk,uv).rgb;float land=k0.b;vec2 u2=uv;u2.x+=(1.-smoothstep(0.,.05,land))*.0035*sin(uTime*1.1+uv.y*46.+uv.x*5.);
 vec3 k=mix(texture(tInk,u2).rgb,k0,step(.02,land));float rev=smoothstep(k.g-.03,k.g+.03,uT*1.08-.04);
 float ed=uFade>0.?smoothstep(.0,uFade,uv.x):1.;
 if(uMode<.5){float a=smoothstep(.3,.7,land)*rev*ed*uGhost;o=vec4(paper(w)*a,a);return;}
 float m=uCol>=1.?1.:smoothstep(.22,.62,texture(tMask,uv).r*1.0+uCol+(n2(uv*9.)-.5)*.35-.0);
 if(uCol<=0.&&texture(tMask,uv).r<.004)m=0.;
 float rim=smoothstep(.0,.4,m)*smoothstep(1.,.5,m)*.35;
 vec3 wash=mix(vec3(1),texture(tWash,uv).rgb,m*ed);wash=mix(wash,wash*wash,rim);
 float ink=k.r*rev*ed*uGhost*.95;o=vec4(mix(vec3(1),wash,uGhost)*mix(vec3(1),vec3(.085,.068,.075),ink),1);}`;
const LIGHT=HEAD+NOISE+`in vec2 w,uv;uniform float uTime,uNight,uWall,uAsp;uniform vec2 uSweep;out vec4 o;
void main(){vec2 s=vec2(uv.x*uAsp,1.-uv.y);
 vec2 q=s-vec2(uAsp*.36+uSweep.x,.46);q.x+=q.y*.55;q=vec2(q.x*.92,q.y+q.x*.18);
 float soft=.045;vec2 a=abs(q);float win=smoothstep(.40+soft,.40-soft,a.x)*smoothstep(.52+soft,.52-soft,a.y);
 float mu=.35+.65*smoothstep(.004,.030,abs(q.x))*smoothstep(.004,.030,abs(q.y+.08));vec2 l=abs(fract(q*vec2(9.,7.))-.5);mu*=.86+.14*smoothstep(.02,.09,min(.5-l.x,.5-l.y));
 float leaf=n2(s*3.+vec2(uTime*.05,0.))*.5+n2(s*7.-uTime*.04)*.5;win*=mu*(.80+.35*leaf);
 vec3 day=mix(vec3(.415,.42,.44),vec3(.522,.512,.478),win);
 float fl=1.+.035*sin(uTime*7.3)+.03*sin(uTime*11.7+1.)+.03*(n2(vec2(uTime*3.,1.))-.5);float d=length((s-vec2(uAsp*.06,.08))*vec2(.8,1.));
 vec3 night=vec3(.60,.505,.395)*fl*(.36+.92/(1.+d*d*1.9))*.86;
 vec3 c=mix(day,night,uNight);float v=length((uv-.5)*vec2(1.,.9));c*=1.-.30*smoothstep(.35,.85,v);
 vec3 mus=vec3(.33,.33,.34)+.165*smoothstep(1.,.15,length((uv-vec2(.5,.52))*vec2(1.1,1.3)));c=mix(c,mus,uWall);
 o=vec4(c,1);}`;
function prog(fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(p,o);p['s'+t]=o}gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error((gl.getShaderInfoLog(p['s'+gl.FRAGMENT_SHADER])||'')+(gl.getShaderInfoLog(p['s'+gl.VERTEX_SHADER])||'')+gl.getProgramInfoLog(p));
 const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return{p,u}}
export const g={
 init(cv){gl=cv.getContext('webgl2',{antialias:false,alpha:false,preserveDrawingBuffer:false});if(!gl)return false;P.sheet=prog(SHEET);P.sprite=prog(SPRITE);P.light=prog(LIGHT);
  buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  T.none=g.mask(new Uint8Array(4096));return true},
 tex(name,src,mirror){const t=T[name]||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const w=mirror?gl.MIRRORED_REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);
  const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,4);T[name]=t},
 mask(data,t){t??=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,64,64,0,gl.RED,gl.UNSIGNED_BYTE,data);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t},
 // cam {x,y,s} in world units at the middle of the canvas, s css px per unit; sprites in order
 draw(cw,ch,dpr,cam,sprites,env){
  gl.viewport(0,0,cw*dpr,ch*dpr);const C=[cam.x,cam.y,cam.s*2/cw,-cam.s*2/ch];
  const use=(p,q,r=[0,1,0])=>{gl.useProgram(p.p);gl.uniform4fv(p.u.uCam,C);gl.uniform4fv(p.u.uQ,q);gl.uniform3fv(p.u.uR,r)};
  const bind=(i,t,loc)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(loc,i)};
  const full=[cam.x,cam.y,cw/cam.s*1.02,ch/cam.s*1.02];
  gl.disable(gl.BLEND);use(P.sheet,full);bind(0,T.base,P.sheet.u.tBase);bind(1,T.carpet,P.sheet.u.tCarpet);gl.uniform1f(P.sheet.u.uWall,env.wall||0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  gl.enable(gl.BLEND);const u=P.sprite.u;
  for(const s of sprites){use(P.sprite,[s.x,s.y,s.w,s.h||s.w],[s.rot||0,s.flip?-1:1,0]);bind(0,T[s.tex+'.ink'],u.tInk);bind(1,T[s.tex+'.wash'],u.tWash);bind(2,s.mask||T.none,u.tMask);
   gl.uniform1f(u.uT,s.t??1);gl.uniform1f(u.uGhost,s.ghost??1);gl.uniform1f(u.uTime,env.still?0:env.time);gl.uniform1f(u.uCol,s.col??0);gl.uniform1f(u.uFade,s.fade||0);
   gl.uniform1f(u.uMode,0);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
   gl.uniform1f(u.uMode,1);gl.blendFunc(gl.DST_COLOR,gl.ZERO);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  gl.blendFunc(gl.DST_COLOR,gl.SRC_COLOR);use(P.light,full);const l=P.light.u;gl.uniform1f(l.uTime,env.still?0:env.time);gl.uniform1f(l.uNight,env.night||0);gl.uniform1f(l.uWall,env.wall||0);gl.uniform1f(l.uAsp,cw/ch);gl.uniform2f(l.uSweep,env.sweep||0,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
};
