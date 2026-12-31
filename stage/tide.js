// TIDE-1230 (the owner 12-30: try the GameDev-AI water on one Tanjiro move): water that rolls. A sheet of water is laid down by the
// blade itself, column by column; its outer lip lifts, curls over and tears into foam fingers, drops fly off it, and a crown
// of water stands up where the last cut lands. Used by Striking Tide only; another move needs its own shape, not a recolour.
// Everything after the moment a column, finger or drop leaves the blade is worked out on the graphics card, so a frame
// costs four draw calls and a few small uploads.
//
// The colour bands, the rolling lip, the foam fingers, the splash crown and the pinched drops are adapted from "Tide Cut"
// (skills/tide-cut) in GameDev-AI, https://github.com/csdjk/GameDev-AI, used under the MIT License:
//
// MIT License
//
// Copyright (c) 2026 csdjk
//
// Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation
// files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy,
// modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the
// Software is furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all copies or substantial portions of the
// Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
// WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
// COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
// ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
(()=>{
'use strict';const S3=window.STAGE3D;if(!S3||!S3.kit)return;
const c01=k=>Math.max(0,Math.min(1,k)),rr=(a,b)=>a+(b-a)*Math.random();
// ---- shared shader parts: noise, hard anti-aliased bands and the palette (deep navy to white foam, ink lines between) ----
const BRINE=`
float hash(vec2 v){vec3 p=fract(v.xyx*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float noise(vec2 p){vec2 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(q),hash(q+vec2(1.,0.)),f.x),mix(hash(q+vec2(0.,1.)),hash(q+1.),f.x),f.y);}
float ridge(vec2 p,float t){p+=vec2(noise(p+t),noise(p*.95-t*.64))*.87;return noise(p)*.55+.3*noise(p*2.63)+.15*noise(p*6.1);}
float cut(float v,float k){float aa=clamp(fwidth(v)*.6,.0003,.06);return smoothstep(k-aa,k+aa,v);}
float line(float d,float w){float aa=clamp(fwidth(d)*.59,.0001,.056);return 1.-smoothstep(w-aa,w+aa,abs(d));}
float weld(float a,float b,float w){float h=max(0.,w-abs(a-b))/w;return min(a,b)-.25*w*h*h;}
const vec3 ink=vec3(.011,.032,.077),navy=vec3(.023,.109,.242),blue=vec3(.023,.277,.566),lake=vec3(.044,.542,.833),glass=vec3(.179,.783,.961),rim=vec3(.576,.973,1.),pearl=vec3(.931,.997,1.);
`;
const LIFE='.40'; // how long a stretch of water hangs in the air after the blade has passed
// ---- 1. the sheet. Each column's birth (where the point of the blade was, which way it lay, how fast it went) sits in a small
// float texture; the vertex shader works out how far that stretch has swelled, curled and fallen since ----
const SHEET_VS=`
attribute vec2 cr;uniform sampler2D tex;uniform float cols,now;uniform vec4 him;varying vec2 st;varying float age,wd,near;varying vec3 vp;
void main(){float x=(cr.x+.5)/cols;vec4 A=texture2D(tex,vec2(x,.125)),B=texture2D(tex,vec2(x,.375)),C=texture2D(tex,vec2(x,.625)),D=texture2D(tex,vec2(x,.875));
 float v=cr.y,s=B.w,w=C.w,a=max(0.,now-A.w),k=clamp(a/${LIFE},0.,1.);
 float swell=smoothstep(0.,.22,a),roll=sin(s*3.4-now*7.)+.5*sin(s*6.3+now*4.+1.7);
 float W=w*(.44+.62*swell)*(1.+.13*roll*swell)*(1.-.45*k*k);
 // inner two thirds: a flat sheet riding behind the blade; outer third: the lip, turning past upright and back over the sheet
 float f=min(v,.6)/.6,l=max(0.,v-.6)/.4,bend=(.35+3.5*smoothstep(.02,.26,a)+.35*roll)*l,r=W*.36*(.55+.5*swell);
 vec3 p=A.xyz+B.xyz*((f-.86)*W*1.05+r*sin(bend)+.55*r*l)+C.xyz*(r*.95*(1.-cos(bend))+W*.09*swell*sin(f*5.+s*4.-now*8.));
 p-=D.xyz*l*l*W*.30*swell;                         // the crest leans the way the cut is going
 p+=B.xyz*(.75*a*(1.-.45*k))+C.xyz*a*.25;           // thrown outward by the swing
 p.y-=1.9*a*a*(.6+.8*f);p.y=max(p.y,.05);
 // he never stands in his own water: it parts round him, and what is left there breaks up at once
 vec2 q=p.xz-him.xz;float d=length(q),in1=smoothstep(.03,.12,a)*(1.-smoothstep(him.y+him.w,him.y+him.w+.15,p.y));near=in1*smoothstep(.12,.24,a)*(1.-smoothstep(.58,.92,d));if(d<.48)p.xz+=q/max(d,.02)*(.48-d)*in1;
 st=vec2(s,v);age=k;wd=w;vec4 m=modelViewMatrix*vec4(p,1.);vp=m.xyz;gl_Position=projectionMatrix*m;}`;
const SHEET_FS=`
uniform float seed,now;varying vec2 st;varying float age,wd,near;varying vec3 vp;${BRINE}
void main(){vec3 N=normalize(cross(dFdx(vp),dFdy(vp)));float sheen=abs(N.z),y=st.y,x=st.x*.62-now*.9;
 float roll=sin(3.9*x+seed+1.37*y),beat=cos(7.1*x-seed-.419*y);vec2 cell=vec2(5.2*x,4.2*y)+seed;
 float shade=noise(cell*vec2(.367,1.2)+.36*roll),f=ridge(cell+.43*shade,now*1.6),b=noise(3.3*cell+f*1.93);
 float turn=y+.055*roll+.035*beat+.10*(shade-.5);
 vec3 c=mix(navy,blue,cut(turn,.13));c=mix(c,vec3(.05,.42,.78),cut(turn,.24));c=mix(c,glass,cut(turn,.37));c=mix(c,lake,cut(turn,.45));c=mix(c,blue,cut(turn,.56));
 c=mix(c,ink,line(turn-.13,.010+.006*roll));c=mix(c,ink,line(turn-.352,.007+.005*beat));c=mix(c,rim,line(turn-.405,.016+.012*roll));c=mix(c,pearl,line(turn-.43,.006+.005*beat));c=mix(c,glass,line(turn-.29,.018+.016*beat));
 // long currents drawn out along the cut
 float cur=noise(vec2(x*2.2,y*19.+.9*roll));c=mix(c,glass,.75*cut(cur,.74)*(1.-cut(y,.66)));c=mix(c,rim,cut(cur,.86)*(1.-cut(y,.66)));
 c*=.84+.18*sheen+.08*shade;
 // the lip breaks into foam
 float curl=y-.83+.06*roll+.34*(f-.5)+.16*(b-.5)+.05*age;
 c=mix(c,ink,cut(curl,-.105));c=mix(c,vec3(.283,.701,.882),cut(curl,-.082));c=mix(c,vec3(.68,.861,.953),cut(curl,-.045));c=mix(c,pearl,cut(curl,-.012));
 float fo=noise(vec2(st.x*7.5+1.6*f,y*6.-now*2.2+seed)),in1=cut(curl,.004);c=mix(c,vec3(.50,.84,.96),cut(fo+.25*(f-.5),.57)*in1);c=mix(c,vec3(.12,.55,.82),cut(fo+.25*(f-.5),.70)*in1);c=mix(c,navy,line(fo+.25*(f-.5)-.57,.012)*in1*.55);
 float foam=.62*f+.38*b;c=mix(c,pearl,cut(foam+.13*y+.05*age,.82));
 // it opens in long tears, inner edge first, then shreds as it falls
 float tear=foam+.62*smoothstep(.34,1.,age)+.10*(1.-smoothstep(0.,.16,y))+.5*(1.-smoothstep(.12,.5,wd))*smoothstep(.15,.6,age)+1.1*near;
 c=mix(c,pearl,cut(tear,.955));c=mix(c,navy,cut(tear,1.012));
 float edge=min(y-.03-.10*f-.05*beat*(.4+age),1.03-.17*f-.05*roll-y);c=mix(c,ink,1.-cut(edge,.011));
 if(tear>1.03||edge<0.||age>=1.)discard;
 gl_FragColor=vec4(c,.90+.10*cut(curl,-.105));}`;
// ---- 2. foam fingers: a claw of white water that grows off the lip, bends over and thins out ----
const FAN_VS=`
attribute vec4 iP,iV;attribute vec4 iY;attribute vec4 iQ;uniform float now;uniform vec3 eye;varying vec2 coord;varying float k,salt;
void main(){float a=now-iP.w;k=a/iQ.y;salt=iQ.x;coord=uv;float g=smoothstep(0.,.28,k)*(1.-.35*smoothstep(.6,1.,k)),b=uv.y;if(k<0.||k>1.)g=0.;
 vec3 Y=normalize(iY.xyz),X=normalize(cross(Y,eye)),Z=cross(X,Y);float u=uv.x-.5,s=iQ.z*g;
 float wob=sin(6.17*u+a*9.+salt);
 vec3 p=iP.xyz+iV.xyz*a*(1.-.35*k)+X*s*(u*(.72+.62*b)+iY.w*b*b*(.25+.45*k)+.03*wob)+Y*s*((b-.17)*1.12-.75*u*u*b-.30*b*b*k+.05*wob)+Z*s*(.30*sin(b*2.6)+.12*wob*b);
 p.y-=1.6*a*a;p.y=max(p.y,.04);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const FAN_FS=`
varying vec2 coord;varying float k,salt;${BRINE}
void main(){float weather=k*3.4+salt*3.,split=.03+.80*smoothstep(.5,1.,k);vec2 q=coord,drift=vec2(-weather*.27,weather*.29);
 vec2 uv=q+vec2(sin(q.y*8.+weather*.81),0.)*.044;uv.x+=.18*q.y*q.y;
 float swirl=ridge(uv*vec2(6.,4.)+drift,weather*.46),spray=noise(uv*vec2(18.,14.)+swirl*2.+drift);
 vec2 p=uv+vec2(swirl-.5,spray-.5)*vec2(.137,.054);p.y+=.182*(p.x-.48)*sin(8.*p.x-weather*.67);
 float d=length((p-vec2(.487,.252))*vec2(.662,1.221))-.227,hole=1.;
 for(int i=0;i<6;i++){vec2 sd=vec2(float(i)+.5,salt);float r=hash(sd),ce=(float(i)+.7)/7.+.051,hi=.396+.229*r+.051*sin(3.14*ce+weather*1.14+salt);
  float x=p.x-ce-(p.y-.32)*(.11+(.5-r)*.47),h=hi-p.y;x+=sin(9.4*h+2.1*r)*.024+.11*sin(4.1*h)*h;float th=.044+.034*hash(sd+1.54);
  float bead=length(vec2(x+.024*r,h)*vec2(.78,.733))-th,stem=abs(x)-th*(.541+.91*smoothstep(.046,.137,h));
  float br=weld(max(max(stem,-h),.236-p.y),bead,.024),fi=length(vec2(x-.067,h+.028)*vec2(1.,.84))-.031*r,dr=length(vec2(x+.041,h+.138)*vec2(.88,.656))-.021;
  d=weld(d,min(min(fi,dr),br),.0245);hole=min(hole,length(vec2(x-.063,h-.154)*vec2(.784,.51))-.021-.018*hash(sd-1.11));}
 d+=.041*(spray-.5);d=max(d,-hole+.019*(spray-.51));d=max(d,.24*(swirl+.07+.68*split-.929));d+=.036*(1.-smoothstep(.04,.178,p.y))+.036*split;
 float aa=min(.013,.65*fwidth(d)),o=1.-smoothstep(-aa-.0003,.0003+aa,d);if(o<.03)discard;
 float fold=q.y+.24*swirl+.142*spray;vec3 c=mix(blue,lake,cut(fold,.36));c=mix(c,glass,cut(fold,.42));c=mix(c,ink,line(fold-.47,.012));c=mix(c,rim,cut(fold,.48));c=mix(c,pearl,cut(fold,.55));
 float sk=.62*swirl+.41*spray+.06;c=mix(c,glass,.71*cut(sk,.70));c=mix(c,pearl,cut(d+.036*swirl,-.013)*cut(fold,.5));c=mix(c,ink,cut(d,-.0085));
 gl_FragColor=vec4(c,o);}`;
// ---- 3. drops: pinched beads with a dark side, a caustic and a glint, flying their own arc ----
const DROP_VS=`
attribute vec4 iP,iV;attribute float iL;uniform float now;varying vec3 N;
void main(){float a=now-iP.w,k=a/iL;vec3 v=iV.xyz;v.y-=9.*a;vec3 c=iP.xyz+iV.xyz*a;c.y-=4.5*a*a;float s=iV.w*smoothstep(0.,.12,k)*(1.-smoothstep(.6,1.,k));if(k<0.||k>1.||c.y<.03)s=0.;
 vec3 Y=normalize(v+vec3(0.,1e-4,0.)),X=normalize(cross(Y,vec3(.31,.2,.93))),Z=cross(X,Y);float len=1.15+.22*length(v),w=.93+.3*position.y;vec3 q=vec3(position.x*w,position.y*len,position.z*w);
 N=normalMatrix*(X*normal.x+Y*normal.y/len+Z*normal.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(c+(X*q.x+Y*q.y+Z*q.z)*s,1.);}`;
const DROP_FS=`
varying vec3 N;void main(){vec3 n=normalize(N);float f=abs(n.z),a=dot(n,normalize(vec3(-.485,.781,.439)));vec3 c=mix(vec3(.62,.93,1.),vec3(.10,.55,.86),smoothstep(-.1,-.7,a));c=mix(c,vec3(.95,1.,1.),smoothstep(.15,.4,a));c=mix(vec3(.05,.30,.58),c,smoothstep(.10,.30,f));gl_FragColor=vec4(c,1.);}`;
// ---- 4. the crown: a ring of water that stands up round the point of impact and falls back in lobes ----
const CROWN_VS=`
uniform float t,size,seed;varying vec2 st;
void main(){st=uv;float a=uv.x*6.2831853,b=uv.y,rise=1.-exp(-t*13.),jump=sin(3.14159*pow(clamp(t,0.,1.),.74)),k=a+seed;
 float f=.6+.21*sin(7.*k+1.3)+.13*sin(11.*k-2.*t)+.06*cos(22.*k),cu=sin(3.*k+1.8)+.61*cos(5.*k-1.57);
 float r=.09+rise*(.49+.63*t+b*(.20+.30*b+.25*f+.3*t))+rise*.05*cu,l=1.55*jump*b*(1.+.10*cu);
 a+=b*b*.1*sin(4.*k+t*3.);vec3 p=vec3(cos(a)*r,l,sin(a)*r);p.y+=(.009+.024*b)*cos(11.*k+b*6.-4.*t)*jump;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p*size,1.);}`;
const CROWN_FS=`
uniform float t,seed;varying vec2 st;${BRINE}
void main(){float b=st.y;vec2 p=vec2(st.x*17.,b);float body=noise(p*vec2(1.9,4.)+seed+t*.42),lift=noise(p*vec2(5.3,9.6)+seed-t*.93),ebb=smoothstep(.21,.94,t);
 p.x+=.126*sin(b*7.5+st.x*18.8495+t*3.)+.19*(body-.5)+.082*(lift-.5);float d=b-.132-.207*body+.38*ebb;
 for(int j=-1;j<=1;j++){float k=floor(p.x)+float(j);vec2 key=vec2(mod(k,17.),seed);float h=.34+.44*pow(hash(key),1.2),x=p.x-k-.5-.21*(hash(key+.57)-.5),y=b/h;x+=(hash(key-.51)-.5)*.78*y;
  float w=.086+.068*hash(key+2.71),stem=abs(x)-w*(.317+.57*pow(max(0.,1.-y),.57)+1.23*pow(max(0.,1.-y),3.4)),bud=length(vec2(x,b-h)*vec2(.96,1.52))-.81*w;
  float hook=weld(max(stem,b-h),bud,.063),drop=length(vec2(x-.05,b-h-.14)*vec2(.88,1.41))-.53*w;d=weld(d,min(hook,drop)+.22*ebb,.112);}
 float n=ridge(vec2(st.x*31.,b*3.31-t*2.),t*2.),chip=noise(vec2(61.*st.x,6.*b)+n*2.+seed);d+=.05*(lift-.5)+.051*(chip-.5);d=max(d,.3*(.66*n+.34*chip+.51*ebb-.838));
 vec3 c=mix(blue,glass,smoothstep(.13,.56,n));c=mix(c,navy,cut(chip-b*.28,.72));c=mix(c,lake,cut(chip+.33*b,.83));c=mix(c,rim,cut(d+.082*chip+.043*b,-.137));c=mix(c,pearl,cut(d+.087*n+.11*b,-.048));c=mix(c,ink,cut(d,-.015));c=mix(c,pearl,line(b-.021-.046*n,.043));
 if(d>.006||t<.001||t>=1.)discard;gl_FragColor=vec4(c,1.);}`;
const mat=(vs,fs,un,tr)=>{const T=window.THREE,u={};for(const k in un)u[k]={value:un[k]};const m=new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:fs,side:T.DoubleSide,transparent:!!tr,depthWrite:true});m.extensions.derivatives=true;m.userData.own=true;
 Object.defineProperty(m,'opacity',{get(){return 1},set(){},configurable:true});return m};
const V=()=>new (window.THREE.Vector3)();
const mats={sheet:()=>mat(SHEET_VS,SHEET_FS,{tex:null,cols:1,now:0,seed:0,him:new (window.THREE.Vector4)()},1),fan:()=>mat(FAN_VS,FAN_FS,{now:0,eye:V()},1),drop:()=>mat(DROP_VS,DROP_FS,{now:0}),crown:()=>mat(CROWN_VS,CROWN_FS,{t:0,size:1,seed:0})};
const ROWS=15,COLS=460,FANS=30,DROPS=260;
let IDX=null,CR=null;
const sheetGeo=()=>{const T=window.THREE,g=new T.BufferGeometry();if(!IDX){IDX=new Uint16Array((COLS-1)*(ROWS-1)*6);CR=new Float32Array(COLS*ROWS*2);for(let i=0,n=0;i<COLS;i++)for(let j=0;j<ROWS;j++){const a=i*ROWS+j;CR[a*2]=i;CR[a*2+1]=j/(ROWS-1);if(i<COLS-1&&j<ROWS-1){IDX[n++]=a;IDX[n++]=a+ROWS;IDX[n++]=a+1;IDX[n++]=a+1;IDX[n++]=a+ROWS;IDX[n++]=a+ROWS+1}}}
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(COLS*ROWS*3),3));g.setAttribute('cr',new T.BufferAttribute(CR,2));g.setIndex(new T.BufferAttribute(IDX,1));g.setDrawRange(0,0);return g};
const inst=(base,n,at)=>{const T=window.THREE,g=new T.InstancedBufferGeometry();g.index=base.index;for(const k in base.attributes)g.setAttribute(k,base.attributes[k]);for(const k in at){const a=new T.InstancedBufferAttribute(new Float32Array(n*at[k]),at[k]);a.setUsage(T.DynamicDrawUsage);if(k==='iP')a.array.fill(-99);g.setAttribute(k,a)}g.instanceCount=0;return g};
// Catmull-Rom on numbers and vectors
const cr=(a,b,c,d,u)=>.5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u);
const crv=(o,a,b,c,d,u)=>o.set(cr(a.x,b.x,c.x,d.x,u),cr(a.y,b.y,c.y,d.y,u),cr(a.z,b.z,c.z,d.z,u));
// the water one swordsman's blade leaves from t0 to t1. o.w = width in metres. Returns {burst,crown} for the blows
function wake(K,me,t0,t1,o={}){const T=window.THREE,W=o.w||1,o0=me.o,view=S3.kit.toCam(),g=K.group();
 const data=new Float32Array(COLS*16),tex=new T.DataTexture(data,COLS,4,T.RGBAFormat,T.FloatType);tex.minFilter=tex.magFilter=T.NearestFilter;tex.generateMipmaps=false;tex.needsUpdate=true;
 const sm=mats.sheet();sm.uniforms.tex.value=tex;sm.uniforms.cols.value=COLS;sm.uniforms.seed.value=Math.random()*9;sm.addEventListener('dispose',()=>tex.dispose());
 const mk=(geo,m,ro)=>{const x=new T.Mesh(geo,m);x.frustumCulled=false;x.castShadow=x.receiveShadow=false;x.renderOrder=ro;x.visible=false;g.add(x);return x};
 const sheet=mk(sheetGeo(),sm,4),fans=mk(inst(new T.PlaneGeometry(1,1,10,8),FANS,{iP:4,iV:4,iY:4,iQ:4}),mats.fan(),5),drops=mk(inst(new T.SphereGeometry(1,8,6),DROPS,{iP:4,iV:4,iL:1}),mats.drop(),5);fans.material.uniforms.eye.value.copy(view);
 let now=0,nf=0,nd=0,crownM=null,crownAt=0;const put=(m,k,i,...v)=>{const a=m.geometry.attributes[k];a.array.set(v,i*a.itemSize);a.needsUpdate=true};
 const fan=(p,y,v,size,life,lean)=>{const i=nf++%FANS;put(fans,'iP',i,p.x,p.y,p.z,now);put(fans,'iV',i,v.x,v.y,v.z,0);put(fans,'iY',i,y.x,y.y,y.z,lean||0);put(fans,'iQ',i,Math.random()*9,life,size,0);fans.geometry.instanceCount=Math.min(FANS,nf);fans.visible=true};
 const drop=(p,v,size,life)=>{const i=nd++%DROPS;put(drops,'iP',i,p.x,p.y,p.z,now);put(drops,'iV',i,v.x,v.y,v.z,size);put(drops,'iL',i,life);drops.geometry.instanceCount=Math.min(DROPS,nd);drops.visible=true};
 // where the blade has been: the point, seen from the chest (direction + distance), so a few samples still make a round arc
 const raw=[];let base=0,cols=0,len=0,pA=null,wS=.35,fanAt=.3,dropAt=0;const Q=V(),D=V(),C=V(),tan=V(),A=V(),S=V(),N=V(),tmp=V(),lastP=V();
 const col=(i,p,a,n,t,bt,s,w)=>{const x=i*4;data.set([p.x,p.y,p.z,bt],x);data.set([a.x,a.y,a.z,s],COLS*4+x);data.set([n.x,n.y,n.z,w],COLS*8+x);data.set([t.x,t.y,t.z,0],COLS*12+x)};
 // lay the columns between samples b and c; keep = these will not change any more
 const lay=(a,b,c,d,keep)=>{let i=base,s=len,prevA=pA&&pA.clone(),w=wS;const n=Math.max(1,Math.min(26,Math.ceil(Math.max(b.p.distanceTo(c.p),b.d.angleTo(c.d)*b.r)/.075))),sp=c01(b.p.distanceTo(c.p)/Math.max(.004,c.t-b.t)/8);const p0=V(),p1=V();
  const at=(u,q)=>{crv(D,a.d,b.d,c.d,d.d,u).normalize();crv(C,a.c,b.c,c.c,d.c,u);return q.copy(C).addScaledVector(D,cr(a.r,b.r,c.r,d.r,u))};
  for(let j=i?1:0;j<=n&&i<COLS;j++){const u=j/n;at(Math.max(0,u-.04),p0);at(Math.min(1,u+.04),p1);tan.copy(p1).sub(p0);if(tan.lengthSq()<1e-9)tan.set(0,0,1);tan.normalize();at(u,Q);
   A.lerpVectors(b.a,c.a,u).normalize();S.crossVectors(tan,view);const sl=S.length();if(sl>1e-3)S.divideScalar(sl);if(S.dot(prevA||A)<0)S.negate();
   A.addScaledVector(S,.75*sl).addScaledVector(view,-.5*A.dot(view)).normalize();if(prevA)A.lerp(prevA,.55).normalize();prevA=A.clone();
   N.crossVectors(tan,A);if(N.dot(view)<0)N.negate();N.addScaledVector(view,.9);N.y+=.3;N.addScaledVector(A,-N.dot(A)).normalize();
   if(i)s+=Q.distanceTo(tmp.fromArray(data,(i-1)*4));w+=((.30+.70*sp)-w)*.16;const bt=b.t+(c.t-b.t)*u;col(i++,Q,A,N,tan,bt,s,w*W*ss(0,.5,s));
   if(keep){if(s>fanAt&&w>.5){fanAt=s+rr(.38,.6);const y=A.clone().multiplyScalar(1).addScaledVector(tan,.45);y.y+=.25;fan(Q.clone().addScaledVector(A,.18*W).addScaledVector(N,.12),y,A.clone().multiplyScalar(1.1).addScaledVector(tan,1),W*rr(.62,.95),rr(.34,.5),rr(.5,.9)*(tan.dot(S.crossVectors(y,view))>0?1:-1))}
    if(s>dropAt&&w>.42){dropAt=s+.085;const v=A.clone().multiplyScalar(rr(.8,3.2)).addScaledVector(tan,rr(.8,3.6));v.y+=rr(.2,1.8);v.x+=rr(-.7,.7);v.z+=rr(-.7,.7);drop(Q.clone().addScaledVector(A,rr(-.3,.4)*W),v,rr(.011,.028)*(Math.random()<.15?1.6:1),rr(.3,.6))}}}
  cols=i;if(keep){base=i;len=s;pA=prevA;wS=w}};
 const ss=S3.kit.ss,ext=(a,b)=>({p:a.p,d:a.d.clone().multiplyScalar(2).sub(b.d).normalize(),r:2*a.r-b.r,c:a.c.clone().multiplyScalar(2).sub(b.c),a:a.a,t:a.t});
 K.add(g,e=>{now=e.t;const live=me.o===o0,rec=live&&now>=t0&&now<=t1&&me.b.blade;
  if(rec){const L=me.b.bladeLen||.74,h=me.b.blade.localToWorld(K.V(0,0,0)),p=me.b.blade.localToWorld(K.V(0,-L*.96,0)),q=raw[raw.length-1];
   if(!q||p.distanceTo(q.p)>.03){const c=K.chest(me),d=p.clone().sub(c),r=d.length()||.01;raw.push({p,d:d.divideScalar(r),r,c,a:p.clone().sub(h).normalize(),t:now});const n=raw.length;
    if(n>2){const b=raw[n-3],m=raw[n-2],z=raw[n-1];lay(raw[n-4]||ext(b,m),b,m,z,true)}
    if(n>1){const b=raw[n-2],z=raw[n-1];lay(raw[n-3]||ext(b,z),b,z,ext(z,b),false)}
    tex.needsUpdate=true;sheet.visible=cols>1;sheet.geometry.setDrawRange(0,Math.max(0,cols-1)*(ROWS-1)*6)}}
  if(live)sm.uniforms.him.value.set(me.pos.x,me.pos.y,me.pos.z,(me.h||1.76)+.05);
  for(const m of [sheet,fans,drops])m.material.uniforms.now.value=now;
  if(crownM){const k=(now-crownAt)/.62;crownM.material.uniforms.t.value=k;crownM.visible=k>0&&k<1}
  return now<t1+.95});
 return {
  // a blow lands: claws of water break off the target the way the cut was going
  burst(p,dir,n=3,k=1){const y0=dir.clone().normalize();for(let i=0;i<n;i++){const q=(i-(n-1)/2)*.75,y=y0.clone().applyAxisAngle(view,q);y.y+=.2;fan(p.clone().addScaledVector(view,.25).addScaledVector(y,.12*k),y,y.clone().multiplyScalar(1.5),k*rr(.75,1.05),rr(.34,.46),q>0?-.6:.6)}
   for(let i=0;i<16*k;i++){const v=y0.clone().multiplyScalar(rr(.5,3.4)).add(K.V(rr(-1.6,1.6),rr(.4,3),rr(-1.6,1.6)));drop(p.clone().addScaledVector(view,.15),v,rr(.016,.042),rr(.35,.65))}},
  crown(p,size){crownM=mk(new T.PlaneGeometry(1,1,120,9),mats.crown(),4);crownM.position.copy(p).setY(.05);crownM.material.uniforms.size.value=size;crownM.material.uniforms.seed.value=Math.random()*6;crownAt=now;
   for(let i=0;i<46;i++){const a=i*2.4,r=rr(.3,.8)*size;drop(p.clone().add(K.V(Math.cos(a)*r,.15,Math.sin(a)*r)),K.V(Math.cos(a)*rr(.6,2.2),rr(1.8,4.6),Math.sin(a)*rr(.6,2.2)),rr(.018,.05),rr(.5,.85))}}}}
S3.tide={wake,V,mat,mats,inst,BRINE,DROP_VS,DROP_FS,c01,rr};
// compiled while the stage mounts when Tanjiro is in the fight, so the first cut never stalls a frame
const warm0=S3.kitWarm;S3.kitWarm=s=>{const L=warm0(s),c=(s&&s.cfg)||{};return /^tanjiro/.test(c.a||'')||/^tanjiro/.test(c.b||'')?L.concat(mats.sheet(),mats.fan(),mats.drop(),mats.crown()):L};
})();
