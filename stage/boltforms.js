// BOLTFORMS-1231 (the owner 12-31, "redo all the ones we possibly can do, not just lightning"): twelve lightning moves, each drawn
// after its own card picture. Lightning here is a few long arcs that bend, kink and thin out towards their ends, white inside a
// coloured edge, never a row of equal zigzags. One panel is one draw call, and no two moves share a panel:
//   clap, cage   Zenitsu: one bolt along the ground with ink edges, and two great bolts that curl up round the blow
//   spark, tempo   Nami: the prickly yellow ball on her Clima-Tact, and the strike that falls out of the cloud
//   chirp   Sasuke's Chidori: a blinding ball in the hand with short arcs all round it
//   crown, whip   Electro Bolt: arcs off Misaka's fringe, then three long arcs that bow and meet on the enemy
//   lance   Lightning Spear: a bundle of straight strands   curtain   A Billion Volts: tall arcs that cross
//   coil / whisk / cross   the three railguns: two fat arcs past the coin, thin curls off the muzzle, crossing bolts
//   slab   Thunder Bagua: a jagged mass of violet   lash   Kaido's: bolts torn off behind the club   pillar   Unluck: one column
// Nothing strobes: an arc keeps its path, sways and thins out. Dice are Math.random only.
(()=>{
'use strict';const S3=window.STAGE3D;if(!S3||!S3.tide||!S3.fire||!S3.pic)return;
const {mat,mats,c01,rr}=S3.tide,{pal,palBit,dirTo,right}=S3.pic,{FIRE}=S3.fire,X=S3.kit,P=S3.pictured,T3=()=>window.THREE;
const ease=k=>k*k*(3-2*k),out=k=>1-(1-k)*(1-k);
const VS=`uniform vec4 box;varying vec2 p;void main(){p=mix(box.xy,box.zw,uv);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,0.,1.);}`;
const HEAD=`uniform float now,seed,o,run,tail,L;uniform vec4 box;uniform vec3 hue,haze;varying vec2 p;${FIRE}
float core,edge,glow,inky;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float zz(float x,float s){float i=floor(x),f=x-i,k=.25+.5*h1(i*3.7+s);f=f<k?.5*f/k:.5+.5*(f-k)/(1.-k);return mix(h1(i+s*7.3),h1(i+1.+s*7.3),f);}
float way(float x,float s){return (noise(vec2(x*.62+s*3.1,now*.55+s))-.5)*1.5+(zz(x*1.5,s)-.5)*.62+(zz(x*4.3,s+9.)-.5)*.24+(zz(x*11.,s+4.)-.5)*.07;}
void lay(float d,float w,float g){core=max(core,1.-smoothstep(.40,.62,d/w));edge=max(edge,1.-smoothstep(.80,1.12,d/w));inky=max(inky,1.-smoothstep(1.5,1.9,d/w));glow=max(glow,g*exp(-d/(w*2.6+.03)));}
// an arc from x0 to x1 that starts at y0, leans by sl and bows by b; pin = 1 brings it back to its line at the far end
float path(float x,float x0,float x1,float y0,float sl,float b,float pin,float s,float A){float k=clamp((x-x0)/(x1-x0),0.,1.),e=smoothstep(0.,.16,k)*(1.-pin*smoothstep(.80,1.,k));return y0+sl*(x-x0)+b*sin(3.1416*k)+A*way(x,s)*e;}
void arc(vec2 q,float x0,float x1,float y0,float sl,float b,float pin,float s,float A,float w){if(q.x<x0-.3||q.x>x1+.3)return;float x=clamp(q.x,x0,x1),y=path(x,x0,x1,y0,sl,b,pin,s,A),g=(path(x+.02,x0,x1,y0,sl,b,pin,s,A)-path(x-.02,x0,x1,y0,sl,b,pin,s,A))/.04,k=(x-x0)/(x1-x0);
 float d=length(vec2(q.x-x,(q.y-y)/sqrt(1.+g*g))),live=smoothstep(-.02,.10,run-x/L)*smoothstep(-.02,.22,x/L-tail);float ww=w*min(1.,.25+(x-x0)*2.2)*(.60+.75*noise(vec2(x*2.3,s*5.)))*mix(1.-.82*k,1.-.35*k,pin)*o*live;if(ww>.004)lay(d,ww,.55*live);}
void show(){vec3 c=mix(haze,hue,edge);c=mix(c,vec3(1.),core);float a=max(edge,glow*glow*.9*o);if(a<.012)discard;gl_FragColor=vec4(c,min(1.,a));}
`;
const W3=(r,g,b)=>[r,g,b];
const sheet=(name,box,hue,haze,fs)=>{mats['bolt_'+name]=()=>{const T=T3(),m=mat(VS,HEAD+'void main(){core=edge=glow=inky=0.;'+fs+'}',{now:0,seed:0,o:1,run:2,tail:-1,L:1,box:new T.Vector4(...box),hue:new T.Vector3(...hue),haze:new T.Vector3(...haze)},true);m.depthWrite=false;return m}};
const panel=(K,name,ro=5)=>{const T=T3(),m=mats['bolt_'+name](),x=new T.Mesh(new T.PlaneGeometry(1,1),m);x.frustumCulled=false;x.castShadow=x.receiveShadow=false;x.renderOrder=ro;m.uniforms.seed.value=rr(0,20);return [x,m.uniforms]};
// upright, turned to the camera; back = metres behind the point (so the fighter stays in front of it)
const up=(x,p,back=0)=>{const c=X.toCam().setY(0).normalize();x.position.copy(p).addScaledVector(c,-back);x.rotation.y=X.yaw()};
const face=(x,p)=>{x.position.copy(p);X.faceCam(x)};
// lying along a line from a to b with its flat side to the camera; p.x runs in metres from a
const along=(x,u,a,b,h,past=0)=>{const T=T3(),d=b.clone().sub(a),D=d.length();d.divideScalar(D||1);const y=new T.Vector3().crossVectors(X.toCam(),d).normalize();if(y.y<0)y.negate();const z=new T.Vector3().crossVectors(d,y);x.position.copy(a);x.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(d,y,z));u.L.value=D+past;u.box.value.set(-.35,-h,D+past+.35,h)};
// shows in `a` seconds, holds, thins out over the last `z` seconds
const life=(t,a,D,z)=>out(c01(t/a))*(1-ease(c01((t-D+z)/z)));
const CY=W3(.16,.72,1),CB=W3(.05,.30,.95),GO=W3(1,.80,.16),GR=W3(1,.56,.05),VI=W3(.66,.26,1),VB=W3(.40,.06,.92);

// ================================================================== Zenitsu
sheet('clap',[0,-1,1,1],GO,GR,`float s=seed,A=.62;
 arc(p,0.,L,0.,0.,0.,1.,s,A,.17);
 for(int i=0;i<6;i++){float f=float(i),x=L*(.08+.15*f+.05*h1(f+s)),y=path(x,0.,L,0.,0.,0.,1.,s,A),q=h1(f*3.+s)>.5?1.:-1.;arc(p,x,x+.55+.75*h1(f*5.+s),y,q*(.45+.5*h1(f+s*2.)),0.,0.,s+f*2.3+1.,.42,.060);}
 vec3 c=mix(vec3(.09,.05,.02),hue,edge);c=mix(c,vec3(1.,.99,.90),core);float a=max(inky,glow*glow*.8);c=mix(haze,c,inky);if(a<.012)discard;gl_FragColor=vec4(c,a);`);
sheet('cage',[-2.7,-.05,2.7,4.3],W3(.52,.90,1),GO,`float sd=p.x<0.?0.:7.;vec2 q=vec2(p.y,abs(p.x));float s=seed+sd;
 q.y-=.25+1.35*sin(1.5*min(1.,p.y/2.2))-.16*max(0.,p.y-2.2);arc(q,0.,3.6+.5*h1(s),0.,0.,0.,0.,s,.50,.16);
 for(int i=0;i<4;i++){float f=float(i),x=.45+.62*f+.3*h1(f+s),y=path(x,0.,3.6+.5*h1(s),0.,0.,0.,0.,s,.50);arc(q,x,x+.6+.6*h1(f*5.+s),y,(mod(f,2.)<.5?.75:-.6),0.,0.,s+f*2.1+1.,.40,.055);}
 vec3 c=mix(vec3(.04,.05,.10),hue,edge);c=mix(c,vec3(1.),core);float a=max(inky,glow*glow*.9);c=mix(haze,c,inky);if(a<.012)discard;gl_FragColor=vec4(c,a);`);
P.zenitsu=(K,me,foe,d)=>{K.at(d-.55,()=>{const w=pal(K,me,foe);if(!w)return;for(let i=0;i<4;i++){const v=K.V(rr(-1,1),rr(.3,1.9),rr(-1,1));X.bolt(K,()=>w.position.clone().add(K.V(0,.3,0)),()=>w.position.clone().add(v),.5,{col:0xf0c020,w:.045,forks:2})}});
 K.at(d-.06,()=>{const f=dirTo(me.pos,foe.pos),a=me.pos.clone().add(right()).add(K.V(0,.35,0)),b=foe.pos.clone().addScaledVector(f,2.2).add(K.V(0,.75,0)),[x,u]=panel(K,'clap');along(x,u,a,b,1.5);
  K.add(x,e=>{const t=e.t;u.now.value=t;u.run.value=1.15*out(c01(t/.10));u.tail.value=-.3+1.5*Math.pow(c01((t-.22)/.40),1.4);u.o.value=1-.35*c01(t/.6);return t<.64});
  const [y,v]=panel(K,'cage',2);v.L.value=4.2;K.add(y,e=>{const t=e.t;up(y,foe.pos,.55);v.now.value=t;v.run.value=1.2*out(c01((t-.05)/.16));v.o.value=1-ease(c01((t-.34)/.42));return t<.76});
  X.slabs(K,foe.pos,16,1.7,1.5,1.0,0x3c3a4c);X.glowCrack(K,foe.pos,2.0,1,0xffd040,8)})};

// ================================================================== Nami
sheet('spark',[-1,-1,1,1],W3(1,.93,.16),W3(1,.80,.05),`float r=length(p),a=atan(p.y,p.x)/6.2832+.5,q=.30+.42*pow(zz(a*17.,seed),1.9)+.10*zz(a*37.+now*2.,seed+3.);if(a<.06||a>.94)q=mix(.45,q,min(a,1.-a)/.06);
 float d=q*o-r;vec3 c=mix(haze,hue,smoothstep(.0,.05,d));c=mix(c,vec3(1.,1.,.72),smoothstep(.08,.17,d));float g=.55*exp(-max(0.,-d)*7.)*o;gl_FragColor=vec4(mix(haze,c,step(0.,d)),d>0.?1.:g*smoothstep(1.,.75,r));if(gl_FragColor.a<.01)discard;`);
sheet('tempo',[-1.9,-.05,1.9,5],W3(1,.84,.10),W3(1,.62,.02),`vec2 q=vec2(4.7-p.y,p.x);float s=seed;arc(q,0.,4.7,.0,0.,0.,.6,s,1.0,.26);
 for(int i=0;i<6;i++){float f=float(i),x=.5+.66*f+.3*h1(f+s),y=path(x,0.,4.7,0.,0.,0.,.6,s,1.0),k=h1(f*3.+s)>.5?1.:-1.;arc(q,x,min(4.68,x+1.2+1.1*h1(f*5.+s)),y,k*(.8+.6*h1(f+s*2.)),0.,0.,s+f*2.3+1.,.5,.085);}show();`);
P.nami=(K,me,foe,d)=>{const top=()=>foe.pos.clone().add(K.V(0,(foe.h||1.8)+1.55,0)),rod=()=>{const w=pal(K,me,foe);return w?palBit(K,w,'aRf').add(K.V(0,.75,0)):K.chest(me)};
 {const [x,u]=panel(K,'spark');const D=Math.max(.5,d-.5);K.add(x,e=>{const t=e.t,g=c01((t-D)/.26);u.now.value=t;const p=rod().lerp(top(),ease(g));p.y+=Math.sin(g*3.14)*.5;face(x,p);u.o.value=grown(t,.1,.35)*(1-.3*g);return t<D+.27})}
 K.at(d-.7,()=>{for(let i=0;i<11;i++)X.smoke(K,top().add(K.V(rr(-1.3,1.3),rr(-.22,.35),rr(-1,.7))),rr(.5,.85),1.5,{cols:[0x2c2a3c,0x55526c,0x8a88a4],v:K.V(rr(-.1,.1),.02,0),o:.95})});
 K.at(d-.05,()=>{const [x,u]=panel(K,'tempo',2),k=((foe.h||1.8)+1.75)/4.7;u.L.value=4.7;x.scale.setScalar(k);K.add(x,e=>{const t=e.t;up(x,foe.pos,.45);u.now.value=t;u.run.value=1.2*out(c01(t/.09));u.o.value=1-ease(c01((t-.26)/.36));return t<.62});
  X.glowCrack(K,foe.pos,2.1,1,0xffe24a,8);X.slabs(K,foe.pos,9,1.5,1,1.1,0x565064);X.streaks(K,()=>K.chest(foe),18,1.8,.4,0xffe45a,{w:.05,len:.5})})};
const grown=(t,a,b)=>out(c01((t-a)/(b-a)));

// ================================================================== Sasuke
sheet('chirp',[-1.5,-1.5,1.5,1.5],W3(.30,.72,1),W3(.10,.36,1),`float r=length(p),b=0.;
 for(int i=0;i<11;i++){float f=float(i),a=f*.5712+seed+.35*sin(now*(2.+h1(f))+f),l=(.55+.75*h1(f*3.+seed))*(.75+.35*sin(now*(7.+4.*h1(f*2.))+f*2.));vec2 v=vec2(cos(a),sin(a));arc(vec2(dot(p,v),v.x*p.y-v.y*p.x),.08,l,0.,0.,0.,0.,seed+f*1.7,.55,.050);}
 float ball=.27+.05*noise(p*5.+now*3.);core=max(core,1.-smoothstep(ball*.7,ball,r));edge=max(edge,1.-smoothstep(ball,ball+.07,r));glow=max(glow,.95*exp(-max(0.,r-ball)*3.2));show();`);
P.sasuke_chidori=(K,me,foe,d)=>{K.at(Math.max(0,d-.7),()=>{const w=pal(K,me,foe);if(!w)return;const D=d-Math.max(0,d-.7),[x,u]=panel(K,'chirp',6);u.L.value=1;
  K.add(x,e=>{const t=e.t;face(x,palBit(K,w,'aRf').addScaledVector(X.toCam(),.18));u.now.value=t;const h=c01((t-D)/.10);x.scale.setScalar(.55+.35*grown(t,0,.3)+.75*out(h));u.o.value=grown(t,0,.22)*(1-ease(c01((t-D-.22)/.28)));return t<D+.5})});
 K.at(d,()=>{const f=dirTo(me.pos,foe.pos);X.streaks(K,()=>K.chest(foe).addScaledVector(f,.3),24,2.4,.42,0x9adcff,{dir:f,cone:.5,w:.05,len:.6});X.slabs(K,foe.pos,8,1.4,.8,1,0x54505e)})};

// ================================================================== Misaka
sheet('crown',[-2.1,-1.7,2.1,2],CY,CB,`float m=p.x<0.?-1.:1.;for(int i=0;i<4;i++){float f=float(i),s=seed+f*2.3+m*5.,a=-.75+.52*f+.3*h1(s),l=1.1+.8*h1(s*2.);vec2 v=vec2(cos(a),sin(a)),b=vec2(p.x*m,p.y),q=vec2(dot(b,v),v.x*b.y-v.y*b.x);arc(q,.12,l,0.,0.,.22*(h1(s*3.)-.5),0.,s,.75,.062);
  float x=.35+.4*h1(s*4.),y=path(x,.12,l,0.,0.,.22*(h1(s*3.)-.5),0.,s,.75);arc(q,x,x+.55,y,(h1(s*5.)>.5?.8:-.8),0.,0.,s+1.3,.5,.034);}show();`);
sheet('whip',[0,-1,1,1],CY,CB,`float s=seed;arc(p,0.,L,0.,0.,.62,1.,s,.55,.115);arc(p,0.,L,0.,0.,-.48,1.,s+3.,.60,.085);arc(p,0.,L,0.,0.,.06,1.,s+6.,.45,.150);
 for(int i=0;i<4;i++){float f=float(i),b=mod(f,2.)<.5?.62:-.48,z=mod(f,2.)<.5?s:s+3.,x=L*(.22+.17*f),y=path(x,0.,L,0.,0.,b,1.,z,b>0.?.55:.60);arc(p,x,x+.7+.5*h1(f+s),y,sign(b)*(.4+.4*h1(f*2.+s)),0.,0.,s+f*2.+9.,.45,.045);}show();`);
P.electro_bolt=(K,me,foe,d)=>{const hd=()=>K.head(me).addScaledVector(X.toCam(),.12);{const [x,u]=panel(K,'crown');u.L.value=2;K.add(x,e=>{const t=e.t,D=d+.42;face(x,hd());u.now.value=t;u.run.value=1.3*grown(t,0,.22);u.o.value=life(t,.12,D,.25);return t<D})}
 K.at(d,()=>{const [x,u]=panel(K,'whip');K.add(x,e=>{const t=e.t;along(x,u,hd(),K.chest(foe),1.7);u.now.value=t;u.run.value=1.2*out(c01(t/.07));u.tail.value=-.3+1.5*Math.pow(c01((t-.28)/.32),1.5);return t<.6});
  X.streaks(K,()=>K.chest(foe),18,1.6,.4,0xa8e4ff,{w:.045,len:.45});X.halo(K,()=>K.chest(foe),1.7,.5,0x5ab4ff,{o:.45})})};
sheet('lance',[0,-1,1,1],W3(.30,.80,1),CB,`float s=seed,k=clamp(p.x/L,0.,1.);
 for(int i=0;i<7;i++){float f=float(i)-3.,x1=L*(1.-.09*abs(f)*h1(f+s));arc(p,0.,x1,0.,0.,f*.115*(1.+.3*h1(f*2.+s)),1.,s+f*1.9,.13,.075-.012*abs(f));}
 float w=.15*sin(3.1416*pow(k,.6))*o*smoothstep(-.02,.1,run-k)*smoothstep(-.02,.25,k-tail);if(w>.005&&p.x>0.&&p.x<L)lay(abs(p.y),w,.7);show();`);
P.lightning_spear=(K,me,foe,d)=>{const h=()=>K.hand(me,'aL');X.halo(K,h,1.1,d+.4,0x5ab4ff,{o:.5});for(let i=0;i<3;i++)K.at(.08+i*.1,()=>{const v=K.V(rr(-.6,.6),rr(-.9,.5),rr(-.6,.6));X.bolt(K,h,()=>h().add(v),.45,{col:0x3f98ff,w:.045,forks:2})});
 K.at(d,()=>{const f=dirTo(me.pos,foe.pos),b=K.chest(foe).addScaledVector(f,1.8),[x,u]=panel(K,'lance');K.add(x,e=>{const t=e.t;along(x,u,h(),b,.9);u.now.value=t;u.run.value=1.15*out(c01(t/.06));u.tail.value=-.3+1.5*Math.pow(c01((t-.26)/.30),1.3);return t<.56});
  X.streaks(K,()=>K.chest(foe),26,2.6,.4,0xbfeaff,{dir:f,cone:.45,w:.05,len:.8});X.card(K,'ring',K.chest(foe),1.0,.32,[0x9adcff],{p:{a:.8},look:b,swell:1})})};
sheet('curtain',[-3.3,-.05,3.3,6.4],CY,CB,`float s=seed;vec2 q=vec2(6.3-p.y,p.x);
 for(int i=0;i<7;i++){float f=float(i),a=-2.6+.87*f+.5*(h1(f+s)-.5),b=2.3*(h1(f*3.+s)*2.-1.);b=mix(b,-a*.8,.6);arc(q,0.,6.3,a,(b-a)/6.3,.5*(h1(f*2.+s)-.5),.3,s+f*2.7,.75,.075+.07*h1(f*7.+s));}show();`);
sheet('fell',[-1.8,-.05,1.8,6.4],W3(.55,.88,1),CB,`float s=seed;vec2 q=vec2(6.3-p.y,p.x);arc(q,0.,6.3,0.,0.,0.,.8,s,.75,.34);arc(q,0.,6.3,.25,.09,.45,.8,s+3.,.8,.15);arc(q,0.,6.3,-.25,-.10,-.5,.8,s+5.,.8,.13);
 for(int i=0;i<5;i++){float f=float(i),x=1.+.95*f,y=path(x,0.,6.3,0.,0.,0.,.8,s,.75);arc(q,x,min(6.28,x+1.),y,(mod(f,2.)<.5?.8:-.8),0.,0.,s+f*2.+9.,.5,.075);}show();`);
P.billion_volts=(K,me,foe,d)=>{K.at(.2,()=>{const D=Math.max(.5,d-.3),[x,u]=panel(K,'curtain',2);u.L.value=6.3;K.add(x,e=>{const t=e.t;up(x,me.pos,.7);u.now.value=t;u.run.value=1.2*grown(t,0,.25);u.o.value=life(t,.1,D,.3);return t<D});X.halo(K,()=>K.chest(me),2.6,D,0x3f98ff,{o:.45})});
 K.at(d,()=>{const p=foe.pos.clone(),[x,u]=panel(K,'fell',2);u.L.value=6.3;K.add(x,e=>{const t=e.t;up(x,foe.pos,.4);u.now.value=t;u.run.value=1.2*out(c01(t/.08));u.o.value=1-ease(c01((t-.34)/.42));return t<.76});
  X.smokes(K,p.clone().setY(.3),8,.45,1.6,1.1,{cols:[0x3a4058,0x6c7488,0xa8b0c4]});X.streaks(K,()=>K.chest(foe),26,2.6,.45,0xbfeaff,{up:1,w:.05,len:.7});X.glowCrack(K,p,2.9,1.4,0x8ad8ff,10);X.slabs(K,p,15,2.3,1.5,1.5,0x50505e)})};
// the railguns keep the coin's orange line from stage/pictured.js; each has its own lightning round it
const gun=(K,me,foe,d,name,h,past,D,ro)=>K.at(d-.04,()=>{const f=dirTo(me.pos,foe.pos),[x,u]=panel(K,name,ro);K.add(x,e=>{const t=e.t;along(x,u,K.hand(me),K.chest(foe).addScaledVector(f,past),h);u.now.value=t;u.run.value=1.2*out(c01(t/.10));u.tail.value=-.3+1.5*Math.pow(c01((t-D*.5)/(D*.5)),1.4);return t<D})});
sheet('coil',[0,-1,1,1],CY,CB,`float s=seed;arc(p,0.,L*.72,0.,.10,.95,0.,s,.50,.150);arc(p,0.,L*.62,0.,-.12,-.78,0.,s+3.,.50,.130);
 for(int i=0;i<5;i++){float f=float(i),t=mod(f,2.),z=t<.5?s:s+3.,x1=t<.5?L*.72:L*.62,b=t<.5?.95:-.78,x=x1*(.2+.16*f),y=path(x,0.,x1,0.,t<.5?.10:-.12,b,0.,z,.50);arc(p,x,x+.6+.7*h1(f+s),y,(t<.5?1.:-1.)*(.35+.5*h1(f*2.+s)),0.,0.,s+f*2.+9.,.5,.045);}show();`);
sheet('whisk',[0,-1,1,1],W3(.24,.78,1),W3(.05,.42,1),`float s=seed;for(int i=0;i<9;i++){float f=float(i),q=mod(f,2.)<.5?1.:-1.,x0=L*.03*f,x1=x0+L*(.24+.30*h1(f+s));arc(p,x0,x1,q*.10,q*(.05+.30*h1(f*2.+s)),q*(.35+.55*h1(f*3.+s)),0.,s+f*1.7,.62,.052);}show();`);
sheet('cross',[0,-1,1,1],W3(.34,.84,1),CB,`float s=seed;arc(p,0.,L,.9,-.30,0.,0.,s,.75,.23);arc(p,0.,L,-.7,.26,0.,0.,s+3.,.80,.19);
 for(int i=0;i<6;i++){float f=float(i),t=mod(f,2.),x=L*(.14+.13*f),y=t<.5?path(x,0.,L,.9,-.30,0.,0.,s,.75):path(x,0.,L,-.7,.26,0.,0.,s+3.,.80);arc(p,x,x+.8+.6*h1(f+s),y,(h1(f*4.+s)>.5?.7:-.7),0.,0.,s+f*2.+9.,.55,.060);}show();`);
for(const [id,name,h,past,D,ro] of [['railgun','coil',2.0,3.4,.55,5],['full_railgun','whisk',2.0,3.5,.75,5],['overcharge','cross',2.3,2.6,.68,2]]){const rail=P[id];P[id]=(K,me,foe,d,o)=>{rail(K,me,foe,d,o);gun(K,me,foe,d,name,h,past,D,ro)}}

// ================================================================== Kaido
// one jagged mass: its outline breaks into points, pale planes lie inside it like folded paper
sheet('slab',[0,-1,1,1],W3(.90,.30,1),W3(.66,.06,1),`float k=p.x/L,s=seed,x=p.x-now*.7,e=pow(max(0.,sin(3.1416*clamp(pow(k,.75)*.97+.03,0.,1.))),.55)*o*smoothstep(-.02,.15,run-k)*smoothstep(-.05,.3,k-tail);
 float y=p.y-.18*(noise(vec2(p.x*1.1,s))-.5),hi=e*(.20+1.15*pow(zz(x*3.1,s),2.6)+.22*zz(x*8.,s+2.)),lo=e*(.18+.85*pow(zz(x*2.7,s+5.),2.6)+.18*zz(x*7.,s+7.)),d=min((hi-y)/(1.+1.1*step(.25,y)),(lo+y)/(1.+1.1*step(.25,-y))),g=.75*exp(-max(0.,-d)*4.5)*step(.02,e);
 float f=zz(x*3.+y*4.,s+3.)*.6+zz(x*4.-y*5.,s+8.)*.4;vec3 c=mix(haze,hue,smoothstep(.0,.10,d));c=mix(c,vec3(1.,.74,1.),smoothstep(.04,.13,d)*cut(f,.38));c=mix(c,vec3(1.),max(smoothstep(.13,.20,d),smoothstep(.05,.12,d)*cut(f,.60)));
 c=mix(haze,c,step(0.,d));float a=d>0.?1.:g*g*1.5;
 core=edge=glow=0.;for(int i=0;i<4;i++){float q=float(i),z=h1(q+s)>.5?1.:-1.;arc(p,L*(.12+.17*q),L*(.12+.17*q)+1.3+h1(q*3.+s),z*.15,z*(.45+.4*h1(q*2.+s)),0.,0.,s+q*2.,.6,.075);}vec3 b=mix(haze,hue,edge);b=mix(b,vec3(1.),core);float ba=max(edge,glow*glow*.9);c=mix(c,b,edge*step(d,0.));a=max(a,ba);if(a<.012)discard;gl_FragColor=vec4(c,min(a,1.));`);
P.thunder_bagua=(K,me,foe,d)=>{const C=[0x6a10d0,0xc05aff,0xffffff];for(let i=0;i<4;i++)K.at(.05+i*.09,()=>{const v=K.V(rr(-.8,.8),rr(-.4,1),rr(-.8,.8));X.bolt(K,()=>K.hand(me),()=>K.hand(me).add(v),.4,{col:0xb04aff,w:.06,forks:3})});
 K.at(d-.07,()=>{const f=dirTo(me.pos,foe.pos),c=K.chest(foe),a=c.clone().addScaledVector(f,-1.9).add(K.V(0,.35,0)),b=c.clone().addScaledVector(f,3.1).add(K.V(0,-.1,0)),[x,u]=panel(K,'slab',2);along(x,u,a,b,1.45);x.position.addScaledVector(X.toCam(),-.35);
  K.add(x,e=>{const t=e.t;u.now.value=t;u.run.value=1.2*out(c01(t/.09));u.tail.value=-.35+1.6*Math.pow(c01((t-.22)/.34),1.3);return t<.56})});
 K.at(d,()=>{const f=dirTo(me.pos,foe.pos);X.slabs(K,foe.pos,18,2.6,1.4,1.4,0x4e4658);X.glowCrack(K,foe.pos,2.6,1.2,0xc05aff,9);X.streaks(K,()=>K.chest(foe),28,3.2,.42,0xf0b8ff,{dir:f,cone:.6,w:.06,len:.9})})};
sheet('lash',[0,-1,1,1],W3(.80,.34,1),VB,`float s=seed;for(int i=0;i<4;i++){float f=float(i),z=s+f*2.6,b=(f-1.5)*.62,sl=(f-1.5)*.16,x1=L*(.72+.28*h1(z));arc(p,0.,x1,0.,sl,b,0.,z,.72,f==1.?.24:.15);
  float x=x1*(.35+.2*h1(z*2.)),y=path(x,0.,x1,0.,sl,b,0.,z,.72);arc(p,x,x+1.1,y,b>0.?.7:-.7,0.,0.,z+1.,.55,.065);}show();`);
P.kd_bagua=(K,me,foe,d)=>{K.at(.15,()=>{K.aura(me,Math.max(.6,d),1.35,0xa01ac8,0xffb0ff,{spiky:1.8,fill:.4});for(let i=0;i<4;i++)K.at(i*.12,()=>{const v=K.V(rr(-1.1,1.1),rr(-.3,1.3),rr(-1.1,1.1));X.bolt(K,()=>K.hand(me),()=>K.hand(me).add(v),.4,{col:0xd04aff,w:.075,forks:3})})});
 K.at(d-.05,()=>{const f=dirTo(me.pos,foe.pos),c=K.chest(foe),a=c.clone().addScaledVector(f,-.5).add(K.V(0,-.2,0)),b=c.clone().addScaledVector(f,4.3).add(K.V(0,1.1,0)),[x,u]=panel(K,'lash',2);along(x,u,a,b,2.7);x.position.addScaledVector(X.toCam(),-.3);
  K.add(x,e=>{const t=e.t;u.now.value=t;u.run.value=1.2*out(c01(t/.12));u.tail.value=-.3+1.5*Math.pow(c01((t-.34)/.42),1.4);return t<.78});X.slabs(K,foe.pos,24,3.2,1.6,1.7,0x544a5c,{kind:'split'})})};

// ================================================================== Unluck
sheet('pillar',[-1.9,-.05,1.9,7.4],VI,VB,`float s=seed,y=p.y,m=p.x<0.?0.:5.,w=(.40+.16*zz(y*1.4+now*1.2,s+m)+.10*zz(y*4.-now*2.,s+m+2.)+.55*exp(-y*3.2))*o,f=smoothstep(-.02,.1,run-(7.4-y)/7.4),d=w-abs(p.x);
 if(f>.01){core=smoothstep(.10,.20,d);edge=smoothstep(-.01,.02,d);glow=.95*exp(-max(0.,-d)*2.4)*o;}
 for(int i=0;i<4;i++){float g=float(i),q=mod(g,2.)<.5?1.:-1.;arc(vec2(7.4-y,p.x),1.+1.4*g,2.6+1.5*g,q*.35*o,q*.5,0.,0.,s+g*2.,.6,.065);}
 edge*=f;core*=f;glow*=f;show();`);
P.unluck_lightning=(K,me,foe,d)=>K.at(d,()=>{const p=foe.pos.clone(),[x,u]=panel(K,'pillar',2);u.L.value=7.4;K.add(x,e=>{const t=e.t;up(x,p,.35);u.now.value=t;u.run.value=1.2*out(c01(t/.08));u.o.value=(.35+.65*out(c01(t/.12)))*(1-ease(c01((t-.36)/.40)));return t<.76});
 X.glowCrack(K,p,2.8,1.3,0xc090ff,10);X.slabs(K,p,14,2.2,1.4,1.5,0x4c4860);X.smokes(K,p.clone().setY(.2),7,.4,1.2,1.1,{cols:[0x4a4458,0x8a8498,0xc8c2d8]})});

S3.bolt={sheet,panel,up,face,along,life,grown};
const own=/^(tanjiro|misaka|kaido|luffy|naruto|andy)/,by={tanjiro:['clap','cage'],luffy:['spark','tempo'],naruto:['chirp'],misaka:['crown','whip','lance','curtain','fell','coil','whisk','cross'],kaido:['slab','lash'],andy:['pillar']};
for(const id of ['zenitsu','nami','sasuke_chidori','electro_bolt','lightning_spear','billion_volts','railgun','full_railgun','overcharge','thunder_bagua','kd_bagua','unluck_lightning']){const fn=P[id];P[id]=(K,me,foe,d,o)=>{const Q=Object.create(K);Q.mv=id;return fn(Q,me,foe,d,o)}}
// compiled while the stage mounts, only for the fighters who own these moves
const warm0=S3.kitWarm;S3.kitWarm=s=>{const L=warm0(s),c=(s&&s.cfg)||{};for(const v of new Set([c.a,c.b])){const m=own.exec(v||'');if(m)for(const n of by[m[1]])L.push(mats['bolt_'+n]())}return L};
})();
