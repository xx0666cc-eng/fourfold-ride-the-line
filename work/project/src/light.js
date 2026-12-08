// Linear interpolation is deliberately done in display space for the graphic palette.
export const colors = [
  '302e34 fff9e6 e4d7ba 777979 151c24 e43020 ef6032 f3ae45 24494b 656051 443d3d 22242a 89432b 9c9b89 ffd873 fff4aa 75b4a9 272430 f29048 e0432e 403838 72adb3 edfcf7 fffffb',
  '44302c ffc875 d7994e 926038 241d24 c73222 e17132 ffbf59 ae6231 d4b78d a9b0bc 51443c 82251c c7d5de ffe6a0 fff2bc 90e7ed 15161c c26b30 bd351c 693917 7acada d7ffff ffffff',
  '003d60 9bfcfa 58cbd5 127498 013956 ff483d ff7c39 ffc672 167a8c d6ffff 83edeb 68f9ef 124c68 c6f7ff ffc977 e4ffff 55ddd9 00273e ff9455 ff714b 296380 28cbd5 dffffb ffffff',
  '685994 fcf4fc b5abff 775bdb 171330 ff3c40 f09262 ffc68b 9972ff fed8a1 a695ff 8676fc 622849 f1deff ffd291 fffbe9 79e2ff 160f2d dcb1ee ec5f6e 937deb 39cde1 d7d5ff ffffff',
  '28384b fff6de d2c7ae 6f8899 1a2336 ef382d ed6e39 ffc468 247784 e3bc82 c1c4c7 242e43 7a3a32 beebef ffd982 fff2af 76ced2 201625 f99249 f9573b 203746 78e6eb deffff ffffff',
].flatMap((r) => r.split(' ').flatMap((h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)))
export const vs = `#version 300 es
precision highp float;
layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=2)in vec2 uv;layout(location=3)in vec4 mc;
uniform mat4 P;uniform mat3 N;
out vec3 pos,nor;out vec2 st;flat out int kind;flat out int bits;out float opacity;
void main(){gl_Position=P*vec4(a,1.);nor=normalize(N*n);pos=a;st=uv;kind=int(mc.x);bits=int(mc.y);opacity=mc.z;}
`
export const common = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 res;uniform vec3 cuts,bend,cent,shift,zipper;uniform vec4 anim,fr,ex;uniform float closing;
uniform highp sampler2DArray vista;
float hash(vec2 p){vec3 p3=fract(p.xyx*vec3(.1031,.103,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 f=fract(p);f=f*f*(3.-2.*f);vec2 i=floor(p);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 bounds(float y){vec3 d=abs(cent-vec3(y));return cuts+bend*max(vec3(0.),1.-d/mix(cent,1.-cent,step(cent,vec3(y))))*exp(-d*2.5)+shift*clamp((cent-y)/(cent-.184),0.,1.)+1.2*(1.-zipper);}
int world(vec2 q){if(closing>0.999)return 4;vec3 b=bounds(q.y);int id=0;if(q.x>b.x){id=1;if(q.x>b.y){id=2;if(q.x>b.z)id=3;}}return id;}
vec3 screen(vec2 q,int w){
 float Y=(q.y-.5)*fr.x*.5625+fr.y;
 float X=(q.x-.5)*fr.x+fr.z;
 vec2 v=vec2(.5+X/15.+anim.x*.0027+anim.y*.12,clamp(.84-Y/8.3,.002,.998));
 vec3 col=texture(vista,vec3(v,float(w))).rgb;
 vec2 v2=vec2(.5+X/13.+anim.x*.014+anim.y*.22,clamp(.835-Y/7.85,.002,.998));
 vec4 f=texture(vista,vec3(v2,float(w+5)));col=mix(col,f.rgb,f.a);
 if(w==2){float s=anim.z;float k=sin(12.*v.x+v.y*3.+s*.36)+sin(35.*v.x+v.y*11.-s*.53)+sin(58.*v.x+v.y*17.+s*.7);
 col+=vec3(.044,.107,.082)*max(0.,k*.42)*q.y;}
 if(w==3)col+=vec3(.022,.008,.05)*sin(v.x*34.-anim.z+v.y*8.);
 return col;
}
`
export const backvs = `#version 300 es
precision highp float;void main(){vec2 a=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(a*2.-1.,.99995,1.);}
`
export const bg =
  common +
  `
out vec4 color;
void main(){
 vec2 q=gl_FragCoord.xy/res;int w=world(q);
 vec3 a=screen(q,w);if(closing>0.&&w!=4)a=mix(a,screen(q,4),closing);
 float Y=(q.y-.5)*fr.x*.5625+fr.y;
 float X=(q.x-.5)*fr.x+fr.z;
 float d=abs(Y+.01);float gr=1.-smoothstep(-.01,.02,Y);
 vec3 al=w==0?vec3(.194,.186,.15):w==1?vec3(.89,.61,.31):w==2?vec3(.49,1.,1.):vec3(.8,.66,1.);
 al=mix(al,vec3(1.,.72,.45),closing);
 float road=max(step(X,ex.x),step(ex.y,X));
 road=mix(road,1.,smoothstep(.001,.19,abs(anim.y)));
 float width=fr.x/res.x;
 float ht=1.-smoothstep(.011,.011+width,d);
 float track=1.-smoothstep(.003,.003+width,abs(Y+.072));
 float grain=hash(gl_FragCoord.xy);
 float marks=step(.46,noise(vec2((X+anim.x)*3.,9.)));
 if(ex.z<.5){
 a=mix(a,al,clamp(road*(.8*ht+.41*track*marks),0.,1.));
 if(w==0)a*=1.-.22*gr*noise(vec2((X+anim.x)*1.5,Y*70.))*road;
 else a+=al*gr*.076*noise(vec2(X+anim.x,Y*80.))*road;
 }
 a*=1.-.145*dot(q-.5,q-.5);
 a+=(grain-.5)*(w==0?.055:.018);
 color=vec4(a,1.);
}
`
export const fs =
  common +
  `
uniform vec3 eye;uniform vec3 palette[120];in vec3 pos,nor;in vec2 st;flat in int kind;flat in int bits;in float opacity;out vec4 color;
void main(){
 vec2 q=gl_FragCoord.xy/res;int w=world(q);if((bits & (1<<w))==0)discard;
 vec3 n=normalize(nor);if(dot(n,eye)<0.)n=-n;
 vec3 light=normalize(vec3(-.37,.84,.53));
 float l=dot(n,light),f=clamp(dot(n,eye),0.,1.),rim=pow(1.-f,2.3);
 int k=kind;vec3 a;
 if(k>31){int c=k-64;a=vec3(c>>16,(c>>8)&255,c&255)/255.;}else a=palette[w*24+k];if(w==0&&k<=23)a=mix(a,palette[96+k],closing);
 vec3 c=a;
 vec3 r=reflect(-eye,n);
 float h=clamp(dot(normalize(eye+light),n),0.,1.);
 float g=hash(gl_FragCoord.xy)-.5;
 if(w==0||w==4){
 vec2 v=st*vec2(9.,190.);
 float dry=noise(v)*.63+noise(v*vec2(2.,3.))*.37;
 float stain=noise(st*vec2(5.3,10.));
 float dark=1.-smoothstep(.07,.22,f+.15*(stain-.5));
 c=a*(.833+.152*l+.135*(stain-.5)+.185*(dry-.45))+.068*max(l,0.);
 c=mix(c,vec3(.084,.101,.133),dark*.8);
 if(k==4||k==0)c+=.32*max(0.,(dry-.62)*3.);
 if(k==1||k==2)c=mix(c,vec3(.44,.503,.537),.27*max(-l,0.));
 if(k==5||k==6||k==18||k==7)c+=vec3(.11,.04,.008)*(1.-f);
 if(w==4||closing>.0){c+=closing*(vec3(.35,.175,.066)*pow(1.-f,1.7)+vec3(.06,.05,.096)*(-l+.25));if(k==7||k==9||k==13)c+=.47*pow(h,14.);}
 c+=g*.037;
 }else if(w==1){
 float ref=.38+.175*r.y+.1*r.x+.48*smoothstep(.29,.42,r.y)-.27*smoothstep(.6,.92,r.y)+.26*exp(-abs(r.y+.35)*17.);
 float brush=.045*noise(st*vec2(44.,490.));
 float spec=pow(h,24.)+.68*pow(max(dot(r,normalize(vec3(.8,.3,.4))),0.),32.);
 c=a*(ref+brush+.23*l)+vec3(1.,.856,.701)*(spec*.81+.32*rim)+a*.25*smoothstep(.3,.34,r.x);
 if(k==12||k==4||k==5)c=a*(.76+.31*l)+vec3(.4,.242,.16)*spec;
 c+=g*.024;
 }else if(w==2){
 if(k==1||k==2||k==3||k==21||k==11||k==8||k==18){
 vec2 uv=q+vec2(n.x,n.y)*(.016+.024*f);
 vec3 thru=screen(uv,2);
 float foam=sin(20.*pos.y+3.*sin(9.*pos.x+anim.z*1.4)+4.*n.z);
 float bath=smoothstep(.01,.04,2.56-pos.y+.095*pos.x+.045*sin(anim.z*3.+pos.x*4.));
 c=mix(thru*.86,a,.22+.37*rim+.17*(1.-bath))*(.93+l*.22);
 c=mix(c,vec3(.012,.41,.61),bath*.31);
 c+=vec3(.18,.58,.59)*pow(1.-f,1.35)+.19*pow(max(0.,foam),8.)*max(r.y,0.);
 c+=vec3(.33,.53,.55)*(1.-smoothstep(.005,.022,abs(2.56-pos.y+.095*pos.x+.045*sin(anim.z*3.+pos.x*4.))));
 c+=.75*pow(h,61.)+.31*pow(max(0.,r.y),14.);
 if(k==18)c=mix(c,a,.58);
 }else c=a*(.837+.212*l)+.41*pow(h,20.)+.105*rim;
 }else{
 c=a*(.83+.25*f+.24*l)+vec3(.086,.039,.155)*rim;
 if(k==4||k==0)c=a*.76;
 if(k==1||k==2||k==7||k==5)c+=a*.21;
 }
 if(k==15||k==22||k==23||k>31)c=a;
 color=vec4(c,opacity);
}
`
