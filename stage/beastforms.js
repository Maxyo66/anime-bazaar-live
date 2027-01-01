// BEASTFORMS-0101 (the owner 12-31, "redo all the ones we possibly can do"): six moves drawn after their own card pictures.
//   maw   Cursed Bite: a worm-necked beast's head lunges with its jaws wide and snaps them shut round the enemy
//   drill   Piccolo's Special Beam Cannon: a thin yellow beam with a violet coil turning round it, in front and behind
//   wyrm + S3.beast body   Goku's Dragon Fist: one golden dragon, scales, mane and whiskers, winding up round the enemy
//   storm   Accelerator's plasma: wind drawn into a white-violet ball over his hands, then a dome of it where it lands
//   lion   Hinata: a lion's face of blue chakra flame round each hand
//   Cell Jr. Swarm Strike gets real little Cells diving in (stage/story.js) and the speed lines here
// Dice are Math.random only.
(()=>{
'use strict';const S3=window.STAGE3D;if(!S3||!S3.bolt||!S3.power)return;
const {mat,mats,c01,rr}=S3.tide,{dirTo,right,pal,palBit}=S3.pic,{sheet,panel,up,face,along}=S3.bolt,{shoot,debris}=S3.power,X=S3.kit,P=S3.pictured,T3=()=>window.THREE,TAU=Math.PI*2;
const ease=k=>k*k*(3-2*k),out=k=>1-(1-k)*(1-k);
const PRE=`float sm(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
vec2 rot(vec2 q,float a){float c=cos(a),s=sin(a);return vec2(c*q.x+s*q.y,-s*q.x+c*q.y);}
float el(vec2 q,vec2 r){return (length(q/r)-1.)*min(r.x,r.y);}
float cap(vec2 q,vec2 a,vec2 b,float r0,float r1){q-=a;vec2 d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-mix(r0,r1,h);}
`;
const beast=(name,box,hue,haze,fs)=>{sheet(name,box,hue,haze,fs);const f=mats['bolt_'+name];mats['bolt_'+name]=()=>{const m=f();m.fragmentShader=m.fragmentShader.replace('void main(){core=',PRE+'void main(){core=');return m}};
// a creature seen from the side: its nose points the way `f` runs on the screen and it never hangs upside down
const nose=(x,f,tilt=0)=>{const T=T3(),q=x.quaternion,r=new T.Vector3(1,0,0).applyQuaternion(q),u=new T.Vector3(0,1,0).applyQuaternion(q),a=Math.atan2(f.dot(u),f.dot(r)),l=Math.cos(a)<0;x.rotateZ(a+(l?-tilt:tilt));return l?-1:1};

// ---------------------------------------------------------------- Cursed Bite
beast('maw',[-3.4,-1.9,2.3,2.1],[.90,.68,.20],[.24,.17,.08],`float an=.60*run;vec2 hi=vec2(-.45,-.05),u=rot(p-hi,an),l=rot(p-hi,-an*.85);
 float U=el(u-vec2(.72,.40),vec2(1.12,.46));U=sm(U,el(u-vec2(.34,.62),vec2(.60,.42)),.22);U=max(U,.05+.05*sin(u.x*5.)-u.y);U=sm(U,cap(u,vec2(1.55,.34),vec2(1.86,.08),.27,.13),.14);
 float W=cap(l,vec2(-.05,-.24),vec2(1.45,-.20),.30,.16);W=max(W,l.y+.04+.03*sin(l.x*6.));
 float ny=p.y-.08-.75*smoothstep(-.7,-3.2,p.x)+.20*sin(p.x*1.9+now*4.)*smoothstep(-.4,-1.4,p.x),N=max(abs(ny)-.56-.05*noise(vec2(p.x*3.,seed))-.10*smoothstep(-1.6,-3.,p.x),p.x-hi.x-.12);
 float B=min(sm(U,N,.28),sm(W,N,.22)),R=length(p-hi),M=max(max(u.y-.12,-l.y-.14),max(R-1.28,hi.x-p.x));
 float tg=max(cap(p,hi+vec2(.05,-.10),hi+vec2(1.05,-.10-.18*run+.07*sin(now*9.)),.24,.13),M);float F=9.;
 for(int i=0;i<10;i++){float f=float(i),x=.36+f*.155,big=i==8||i==2?1.:0.,le=.24+.07*h1(f+3.)+.24*big;F=min(F,cap(u,vec2(x,.10),vec2(x+.05,.06-le),.072+.02*big,.0));if(i<8)F=min(F,cap(l,vec2(x-.06,-.10),vec2(x,-.06+le*.85),.062+.02*big,.0));}
 float all=min(min(B,F),M);if(all>.10)discard;float n=noise(p*3.+seed),sp=noise(vec2(p.x*5.5,ny*6.5)+seed*2.);
 vec3 c=vec3(.17,.03,.06);c=mix(c,vec3(.40,.07,.12),smoothstep(-.02,-.30,M));if(tg<0.){c=mix(vec3(.42,.10,.34),vec3(.80,.30,.62),smoothstep(0.,-.14,tg));}
 if(F<.02){c=mix(vec3(.16,.08,.03),vec3(1.,.90,.62),smoothstep(.005,-.018,F));}
 if(B<0.){float sh=clamp(.55+.5*max(u.y,.55+1.6*l.y)*step(-.6,p.x)+.45*ny*step(p.x,-.6)+.25*(n-.5),0.,1.);c=mix(haze*1.5,hue,smoothstep(.15,.75,sh));c=mix(c,haze*.75,smoothstep(.56,.66,sp)*smoothstep(-.35,-.75,p.x));c=mix(c,hue*1.12,smoothstep(.35,.75,u.y)*step(-.3,p.x));
  float cr=abs(fract(u.x*1.6+.35*sin(u.y*5.))-.5);c=mix(c,haze*1.3,(1.-smoothstep(.02,.06,cr))*.5*step(0.,u.x)*step(.1,u.y));
  float ey=el(u-vec2(.66,.58),vec2(.30,.24));c=mix(c,vec3(.20,.06,.02),smoothstep(.05,.02,ey));c=mix(c,mix(vec3(1.,.34,.02),vec3(1.,.78,.20),smoothstep(-.02,-.20,ey)),smoothstep(.01,-.02,ey));c=mix(c,vec3(1.,.97,.8),smoothstep(.02,-.02,length(u-vec2(.74,.66))-.05));
  c=mix(c,vec3(.10,.05,.03),1.-smoothstep(.02,.05,-B));}
 float a=smoothstep(.02,-.01,all)*smoothstep(-3.3,-2.3,p.x)*o;a*=smoothstep(tail-.1,tail+.04,n*.7+.15*sp);if(a<.015)discard;gl_FragColor=vec4(c,a);`);
P.curse_bite=(K,me,foe,d)=>{K.at(Math.max(.02,d-.44),()=>{const f=dirTo(me.pos,foe.pos),[x,u]=panel(K,'maw');K.add(x,e=>{const t=e.t,go=ease(c01(t/.40)),sh=c01((t-.38)/.07),c=K.chest(foe);
   x.position.copy(K.head(me)).lerp(c,go*.999).addScaledVector(f,-.50-.35*(1-go)).addScaledVector(X.toCam(),sh>.5?.75:-.55);if(t>.45&&t<.78)x.position.y+=.05*Math.sin(t*70);const s=.45+.72*go;X.faceCam(x);const fl=nose(x,f);x.scale.set(s,s*fl,1);
   u.now.value=t;u.run.value=sh>0?1.05*(1-sh*sh):1.05*ease(c01((t-.05)/.24));u.tail.value=-.2+1.2*ease(c01((t-.80)/.34));return t<1.16});X.smokes(K,K.head(me),5,.35,.9,.6,{cols:[0x2a1c10,0x6a4a1e,0xb08a3a]})});
 K.at(d+.02,()=>{X.streaks(K,()=>K.chest(foe),26,2.4,.4,0xffe6a0,{w:.07,len:.5});X.slabs(K,foe.pos,10,1.5,1,1.2,0x5a4e44);X.glowCrack(K,foe.pos,1.9,1,0xffb030,7)})};

// ---------------------------------------------------------------- Special Beam Cannon
beast('drill',[0,-1,1,1],[1,.86,.22],[.60,.24,.96],`float k=p.x/L,hd=(run-k)*L;if(hd<0.||p.x<-.05)discard;float tip=smoothstep(0.,.75,hd),en=smoothstep(0.,.5,p.x),lv=smoothstep(0.,.12,k-tail);
 float w=(.105+.012*sin(p.x*9.-now*60.))*tip*o*(.6+.4*en),am=.40*tip*en*(.55+.45*o),q=4.6,A=p.x*q-now*34.,y=am*sin(A),z=cos(A),d=abs(p.y-y)/sqrt(1.+am*am*q*q*z*z),th=(.082+.034*z)*tip*o;
 float co=w-abs(p.y),he=th-d;vec3 c=hue;float g=exp(-max(0.,-co)*8.)*.75*tip;float a=g*g;float gh=exp(-max(0.,-he)*11.)*.7*tip;c=mix(c,haze,gh/(gh+g+.01));a=max(a,gh*gh);
 if(he>0.&&z<=0.){c=mix(haze*.45,haze*.85,smoothstep(.0,.03,he));a=1.;}if(co>0.){c=mix(hue,vec3(1.,1.,.93),smoothstep(.015,.055,co));a=1.;}if(he>0.&&z>0.){c=mix(haze*.55,mix(haze,vec3(.93,.80,1.),.45),smoothstep(.0,.05,he));c=mix(c,vec3(1.),smoothstep(.06,.10,he));a=1.;}
 a*=lv;if(a<.015)discard;gl_FragColor=vec4(c,a);`);
P.piccolo=(K,me,foe,d)=>{const tip=()=>{const q=pal(K,me,foe);return q?palBit(K,q,'aR',K.V(0,-.8,0)):K.chest(me)};
 K.at(.45,()=>{for(let i=0;i<5;i++)X.bolt(K,tip,()=>tip().add(K.V(rr(-.8,.8),rr(-.4,.7),rr(-.8,.8))),1.05,{col:0x8ae0ff,w:.045,forks:3});const [x,u]=panel(K,'spark');x.scale.setScalar(.8);K.add(x,e=>{const t=e.t;face(x,X.off(tip(),.2));u.now.value=t;u.o.value=(.15+.85*ease(c01(t/.9)))*(1-ease(c01((t-1.1)/.25)));return t<1.35})});
 K.at(1.55,()=>{const f=dirTo(me.pos,foe.pos),a=tip().clone();shoot(K,'drill',()=>a,()=>K.chest(foe).addScaledVector(f,3.6),.75,.2,.22,1.0,.32)});
 K.at(d,()=>{const f=dirTo(me.pos,foe.pos),c=()=>K.chest(foe);X.card(K,'ring',()=>X.off(c(),.1),1.5,.45,[0xd8a6ff],{p:{a:.9},swell:.7});X.streaks(K,c,34,3.2,.5,0xffe98a,{dir:f,cone:.45,w:.06,len:.8});X.streaks(K,c,20,2,.5,0xc08aff,{w:.06,len:.5});debris(K,foe,13,2,0x544e5e);X.glowCrack(K,foe.pos,2.2,1.1,0xc08aff,8)})};

// ---------------------------------------------------------------- Dragon Fist
beast('wyrm',[-2.3,-1.7,2.2,1.9],[1,.83,.24],[.66,.30,.02],`float an=.30+.16*sin(now*7.);vec2 hi=vec2(-.35,-.05),u=rot(p-hi,an),l=rot(p-hi,-an);
 float U=el(u-vec2(.22,.34),vec2(.68,.42));U=sm(U,cap(u,vec2(.5,.27),vec2(1.45,.23),.30,.19),.18);U=sm(U,el(u-vec2(1.52,.40),vec2(.17,.15)),.10);U=max(U,.05-u.y);U=sm(U,el(u-vec2(.50,.66),vec2(.24,.10)),.08);
 float W=cap(l,vec2(-.1,-.16),vec2(1.20,-.13),.24,.13);W=max(W,l.y+.02);float M=max(max(u.y-.10,-l.y-.10),max(length(p-hi)-1.05,hi.x-p.x)),F=9.,H=9.;
 for(int i=0;i<7;i++){float f=float(i),x=.45+f*.165,b=i==6||i==2?1.:0.;F=min(F,cap(u,vec2(x,.10),vec2(x+.03,-.08-.17*b),.055+.02*b,.0));if(i<5)F=min(F,cap(l,vec2(x,-.06),vec2(x+.03,.10+.14*b),.050+.02*b,.0));
  float y0=.62-.20*f,wv=.10*sin(now*9.+f*1.3);H=min(H,cap(p,vec2(-.22+.03*f,y0*.8),vec2(-1.45-.30*h1(f+2.),y0*1.15+wv+.10),.21,.0));}
 for(int i=0;i<3;i++){float f=float(i);H=min(H,cap(l,vec2(.1+f*.36,-.22),vec2(-.18+f*.34,-.66-.05*sin(now*8.+f)),.11,.0));}
 float Ho=min(cap(u,vec2(.02,.66),vec2(-.80,1.12),.11,.045),cap(u,vec2(-.80,1.12),vec2(-1.35,1.14),.045,.0));Ho=min(Ho,cap(u,vec2(-.42,.92),vec2(-.62,1.30),.055,.0));
 float wx=clamp((1.5-p.x)/2.9,0.,1.),wa=9.;for(int i=0;i<2;i++){float s=i==0?1.:-1.,yy=.30*(1.-wx)+s*(.20+.55*wx)+.22*sin(wx*7.-now*8.+s)*wx;wa=min(wa,(abs(p.y-yy)-.045*(1.-wx)-.004)*.8);}wa=max(wa,max(p.x-1.52,-1.4-p.x));
 float ne=max(abs(p.y+.02)-.46,max(p.x+.25,-1.0-p.x)),B=min(sm(U,ne,.2),sm(W,ne,.2)),all=min(min(min(B,F),min(M,H)),min(Ho,wa));float g=exp(-max(0.,all)*5.)*.75;vec3 c=mix(haze,hue,g);float a=g*g;
 if(all<0.){a=1.;float n=noise(p*4.+seed);c=mix(vec3(.45,.10,.02),vec3(.95,.46,.06),smoothstep(0.,-.3,M));if(H<0.){c=mix(vec3(.55,.20,.01),vec3(1.,.66,.08),smoothstep(0.,-.06,H));c=mix(c,vec3(1.,.93,.55),smoothstep(-.07,-.15,H));}
  if(F<0.)c=mix(vec3(.55,.28,.04),vec3(1.,1.,.90),smoothstep(0.,-.02,F));
  if(B<0.){c=mix(hue*vec3(.90,.72,.5),hue,smoothstep(.05,.45,u.y+.2*(n-.5)));c=mix(c,vec3(1.,.95,.62),smoothstep(.42,.62,u.y+.1*(n-.5))*.9);float sc=length(vec2(fract(p.x*4.+.5*floor(p.y*5.))-.5,fract(p.y*5.)-.1));c=mix(c,haze*1.3,smoothstep(.05,.0,abs(sc-.5))*.5*smoothstep(.1,-.5,p.x));
   float br=cap(u,vec2(.20,.62),vec2(.72,.47),.06,.03);c=mix(c,haze,smoothstep(.02,-.02,br));float ey=el(rot(u-vec2(.50,.43),-.25),vec2(.15,.07));c=mix(c,vec3(1.,.98,.9),smoothstep(.012,-.012,ey));c=mix(c,vec3(.75,.06,.02),smoothstep(.01,-.01,length(u-vec2(.53,.43))-.05));c=mix(c,haze*.6,smoothstep(.02,-.01,el(u-vec2(1.55,.40),vec2(.07,.045))));
   c=mix(c,vec3(.42,.17,.01),1.-smoothstep(.015,.045,-B));}
  if(Ho<0.)c=mix(vec3(.5,.24,.02),vec3(1.,.96,.78),smoothstep(0.,-.03,Ho));if(wa<0.)c=vec3(1.,.95,.66);}
 a*=o;if(a<.015)discard;gl_FragColor=vec4(c,a);`);
// the dragon's body: a tube along its path that shows only between the tail and the head, thick at the neck, thin at the tail
mats.bolt_hide=()=>{const m=mat(`uniform float hd,ln,rad;varying vec3 n;varying vec2 v;varying float s,f;void main(){v=uv;s=(hd-uv.x)/ln;float k=clamp(1.-s,0.,1.),w=pow(k,.55)*(.82+.18*smoothstep(0.,.10,s));f=smoothstep(.80,.97,normal.y);vec3 q=position-normal*rad*(1.-w)+normal*f*fract(uv.x*58.)*.30*w;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`,
 `uniform float now,o,len;uniform vec3 hue,haze;varying vec3 n;varying vec2 v;varying float s,f;void main(){if(s<0.||s>1.)discard;float x=v.x*len,rim=abs(n.z);vec2 g=vec2(x*3.4,v.y*14.);g.x+=.5*mod(floor(g.y),2.);vec2 q=fract(g)-vec2(.5,.5);float sc=abs(length(q*vec2(1.,.9)+vec2(.25,0.))-.52);
 vec3 c=mix(hue*vec3(.86,.62,.40),hue,smoothstep(.25,.80,rim));c=mix(c,haze*1.25,smoothstep(.11,.03,sc)*.75);c=mix(c,vec3(1.,.97,.70),smoothstep(.62,.95,n.y*.55+rim*.55)*.75);if(n.y<-.25){float b=abs(fract(x*3.)-.5);c=mix(vec3(1.,.90,.62),vec3(.80,.46,.10),smoothstep(.40,.47,b));}
 c=mix(c,mix(vec3(.90,.30,.03),vec3(1.,.72,.20),.4),f);c=mix(c,vec3(.44,.18,.01),1.-smoothstep(.16,.34,rim));gl_FragColor=vec4(c,o);}`,{now:0,o:1,hd:0,ln:.5,rad:.4,len:1,hue:new (T3().Vector3)(1,.82,.22),haze:new (T3().Vector3)(.66,.30,.02)},true);m.transparent=true;m.depthWrite=true;return m};
P.dragon_fist=(K,me,foe,d)=>{K.at(Math.max(.02,d-.04),()=>{const T=T3(),f=dirTo(me.pos,foe.pos),a=K.hand(me),c0=foe.pos.clone(),sd=K.V(f.z,0,-f.x),pts=[a.clone().addScaledVector(f,-.5),a,K.chest(foe).addScaledVector(f,.9).add(K.V(0,-.1,0))],N=34,R=1.5;
  for(let i=1;i<=N;i++){const k=i/N,q=k*Math.PI*3.5,r=R+.25*k;pts.push(c0.clone().addScaledVector(f,Math.cos(q)*r).addScaledVector(sd,Math.sin(q)*r).add(K.V(0,.75+k*1.9,0)))}
  const cv=new T.CatmullRomCurve3(pts),len=cv.getLength(),geo=new T.TubeGeometry(cv,260,.40,12,false),body=new T.Mesh(geo,mats.bolt_hide()),b=body.material.uniforms,[x,u]=panel(K,'wyrm',6);body.frustumCulled=false;body.castShadow=true;b.len.value=len;b.ln.value=.56;
  const end=t=>1-ease(c01((t-1.16)/.28));
  K.add(body,e=>{const t=e.t;b.hd.value=Math.min(1,.03+.97*(1-Math.pow(1-c01(t/1.15),1.5)))+.6*c01((t-1.15)/.4);b.o.value=end(t);b.now.value=t;if(t>=1.45)geo.dispose();return t<1.45});
  K.add(x,e=>{const t=e.t,h=Math.min(.985,.03+.97*(1-Math.pow(1-c01(t/1.15),1.5))),q=cv.getPointAt(h),w=cv.getTangentAt(h);x.position.copy(q).addScaledVector(X.toCam(),.42);X.faceCam(x);const fl=nose(x,w),s=.62+.33*ease(c01(t/.2));x.scale.set(s,s*fl,1);u.now.value=t;u.o.value=end(t);return t<1.45});
  X.halo(K,()=>c0.clone().setY(1.6),3,1.3,0xffa81a,{o:.45})});
 K.at(d,()=>{X.slabs(K,foe.pos,14,1.9,1,1.4,0x5e5668);X.glowCrack(K,foe.pos,2.6,1.4,0xffb92a,9);X.streaks(K,()=>K.chest(foe),34,3.2,.6,0xffe08a,{up:1,w:.07,len:.6})})};

// ---------------------------------------------------------------- Accelerator's plasma
beast('plasma',[-3,-3,3,3],[.74,.56,1],[.30,.12,.66],`float r=length(p),an=atan(p.y,p.x),R=1.15*run;float tw=an+1.9*log(max(r,.05))+now*7.*(1.-tail*.7),n=noise(vec2(cos(tw)*2.+seed,sin(tw)*2.+r*1.5-now*2.)),m=noise(p*3.4/max(run,.2)+vec2(now*3.,seed)),m2=noise(p*6.5/max(run,.2)-vec2(seed,now*4.));
 float d=R+.10*(n-.5)-r,g=exp(-max(0.,-d)*2.9)*.85;vec3 c=mix(haze,hue,g);float a=g*g;
 // the air he pulls in, in long curved ribbons
 float ar=abs(fract(tw*.477+.18*(n-.5))-.5),wd=.17*smoothstep(2.9,R,r);float rb=smoothstep(wd,wd*.45,ar)*smoothstep(2.9,2.1,r)*(1.-tail);c=mix(c,vec3(.90,.88,1.),rb*.85);a=max(a,rb*.62);
 if(d>0.){float q=d/max(R,.05);c=mix(haze*1.15,hue,smoothstep(.0,.16,q+.16*(m-.5)));c=mix(c,vec3(.95,.84,1.),smoothstep(.16,.38,q+.30*(m-.5)));c=mix(c,vec3(1.),smoothstep(.34,.62,q+.24*(n-.5)));float fl=min(abs(m-.5),abs(m2-.5)*1.3);c=mix(c,vec3(1.),(1.-smoothstep(.012,.035,fl))*.95);a=1.;}
 a*=o*mix(1.,smoothstep(-.80,-.20,p.y),tail);if(a<.015)discard;gl_FragColor=vec4(c,a);`);
S3.beast={plasma(K,ball,foe,live){ball.visible=false;const [x,u]=panel(K,'plasma');K.add(x,e=>{const t=e.t;if(!live())return false;face(x,ball.position);u.now.value=t;u.tail.value=0;u.run.value=.08+.92*ease(c01(t/1.45))+.03*Math.sin(t*23);u.o.value=c01(t/.15);return !ball.userData.done});X.streaks(K,()=>ball.position,44,3.4,1.5,0xdccfff,{inward:1,cycle:.35,w:.06,len:.6})},
 land(K0,foe){K0.at(.001,()=>S3.beast.dome(K0,foe))},
 dome(K,foe){const c=()=>foe.pos.clone().add(K.V(0,.95,0)),[x,u]=panel(K,'plasma',2);x.scale.setScalar(1.25);K.add(x,e=>{const t=e.t;face(x,c().addScaledVector(X.toCam(),-.8));u.now.value=t;u.tail.value=1;u.run.value=.5+1.35*out(c01(t/.36));u.o.value=1-ease(c01((t-.38)/.42));return t<.8});
  debris(K,foe,20,3.1,0x5a5668);X.glowCrack(K,foe.pos,3.4,1.5,0xc4a0ff,11);X.streaks(K,c,40,4,.6,0xefe6ff,{w:.08,len:.9});X.card(K,'ring',foe.pos.clone().setY(.14),2.4,.6,[0xe0d4ff],{flat:1,p:{a:.7},swell:.8});K.at(.3,()=>X.smokes(K,foe.pos.clone().setY(.4),8,.5,2.4,1.2,{cols:[0x5a5470,0x9c94b4,0xe2dcf0]}))}};

// ---------------------------------------------------------------- Twin Lion Fists
beast('lion',[-1.35,-1.25,1.35,2.35],[.46,.76,1],[.05,.20,.66],`float n=noise(vec2(p.x*2.6,p.y*1.7-now*4.2)+seed),m=noise(vec2(p.x*6.,p.y*3.6-now*7.5)+seed*2.);vec2 q=p;q.x+=.13*sin(p.y*3.2-now*7.)*smoothstep(.3,1.6,p.y);
 float hy=max(q.y,0.);float d=.80-length(vec2(q.x*(1.+.10*hy),q.y<0.?q.y*.92:q.y*.60));d-=(.62*(1.-n)+.20*(m-.5)-.18)*smoothstep(-.1,1.1,q.y)*.85;d+=.10*(m-.5);
 // two curled ears of flame
 d=max(d,min(.16-length((q-vec2(.56,.62))*vec2(1.,.55)),.9));d=max(d,.16-length((q-vec2(-.56,.62))*vec2(1.,.55)));
 float g=exp(-max(0.,-d)*5.)*.85;vec3 c=mix(haze,hue,g);float a=g*g*.9;
 if(d>0.){c=mix(haze*1.5,hue,smoothstep(.02,.22,d+.12*(n-.5)));c=mix(c,vec3(.86,.96,1.),smoothstep(.55,.72,m*.5+n*.5)*.75);
  float cu=abs(fract(length(q-vec2(0.,-.15))*3.1-.9*abs(atan(q.x,q.y+.2))+.5*n-now*.7)-.5);c=mix(c,haze,(1.-smoothstep(.05,.11,cu))*smoothstep(.50,.66,length(q-vec2(0.,-.15)))*.85);
  float ax=abs(q.x);vec2 s=vec2(ax,q.y);float br=cap(s,vec2(.10,.10),vec2(.50,.34),.085,.03),so=el(rot(s-vec2(.30,.08),.35),vec2(.20,.12)),no=cap(s,vec2(0.,-.14),vec2(.11,-.20),.075,.03);
  float mo=el(s-vec2(0.,-.46),vec2(.50,.25));mo=max(mo,-(s.y+.74-.35*s.x*s.x));float tz=abs(fract(q.x*5.2+.5)-.5)*2.,fg=smoothstep(.12,.0,abs(ax-.27))*.16,up1=-.30-.55*ax*ax,lo1=-.70+.55*ax*ax;float te=max(s.y-up1+.0,0.);float tU=step(up1-.11*tz-fg,s.y),tL=step(s.y,lo1+.10*(1.-tz)+fg*.7);
  vec3 ink=vec3(.02,.07,.30);c=mix(c,ink,smoothstep(.03,-.01,br));c=mix(c,ink,smoothstep(.03,-.01,so));c=mix(c,ink,smoothstep(.03,-.01,no));c=mix(c,ink,smoothstep(.03,-.01,mo));c=mix(c,vec3(.92,.98,1.),smoothstep(.0,-.02,mo)*max(tU,tL));
  float ey=length((s-vec2(.29,.07))*vec2(.8,1.1));c=mix(c,vec3(1.,.97,1.),smoothstep(.085,.05,ey));c+=vec3(.55,.62,.8)*exp(-ey*13.)*.8;a=max(a,.95);}
 a*=o;if(a<.015)discard;gl_FragColor=vec4(c,a);`);
// k0 = when it catches, hit = when it is driven in (seconds after the call)
S3.beast.lion=(K,hand,foe,hit,dy)=>{const [x,u]=panel(K,'lion',dy>0?6:5);K.add(x,e=>{const t=e.t,k=ease(c01((t-hit+.10)/.16)),h=hand().add(K.V(0,.22,0)).addScaledVector(X.toCam(),.3);h.addScaledVector(right(),(dy>0?-.62:.62)*(1-k));h.lerp(K.chest(foe).add(K.V(0,dy,0)).addScaledVector(X.toCam(),.5),k);face(x,h);x.scale.setScalar((.18+.50*out(c01(t/.26))+.34*k)*(1+.35*c01((t-hit-.1)/.3)));u.now.value=t;u.o.value=c01(t/.08)*(1-ease(c01((t-hit-.14)/.28)));return t<hit+.42})};
P.hinata_lions=(K,me,foe,d)=>{for(const t of [d,d+.22])K.at(t,()=>{const f=dirTo(me.pos,foe.pos),c=()=>K.chest(foe);X.streaks(K,c,26,2.6,.42,0x9ad8ff,{dir:f,cone:.6,w:.07,len:.6});X.card(K,'ring',()=>X.off(c(),.1),1.5,.4,[0x8ac8ff],{p:{a:.8},swell:.6})});K.at(d+.22,()=>{debris(K,foe,11,1.7,0x4a5064);X.glowCrack(K,foe.pos,2,1,0x5ab0ff,8)})};

// ---------------------------------------------------------------- Cell Jr. Swarm Strike (the divers themselves: stage/story.js)
beast('rush',[-3.6,-2.6,3.6,3.2],[.62,.96,1],[.10,.62,.82],`vec2 q=rot(p,.62);float a=0.;vec3 c=hue;for(int i=0;i<4;i++){float f=float(i),w=.20+.09*f,id=floor(q.y/w+f*.37),h=h1(id*3.7+f*11.+seed);if(h<.58)continue;float y=(fract(q.y/w+f*.37)-.5)*w,sp=9.+7.*h,len=1.1+1.5*h1(id+f*5.),x=mod(q.x+now*sp+h*37.,9.)-4.5,k=(x+len*.5)/len;if(k<0.||k>1.)continue;float th=.040*sin(3.1416*k)*(.6+h);float s=smoothstep(th,th*.4,abs(y));if(s>a){a=s;c=mix(haze,vec3(1.),smoothstep(.55,.95,h));}}
 float r=length(p*vec2(.8,1.));a*=smoothstep(.55,1.1,r)*smoothstep(3.0,1.9,r)*.9*o;if(a<.02)discard;gl_FragColor=vec4(c,a);`);
P.celljr_kame=(K,me,foe,d)=>{K.at(.2,()=>{const [x,u]=panel(K,'rush',2);K.add(x,e=>{const t=e.t;face(x,K.chest(foe).addScaledVector(X.toCam(),-.7));u.now.value=t;u.o.value=c01(t/.15)*(1-ease(c01((t-1.35)/.25)));return t<1.6})});
 const C=()=>K.chest(foe);for(const [i,t] of [.55,.8,1.02,1.22].entries())K.at(t,()=>{const c=C().add(K.V(rr(-.3,.3),rr(-.5,.5),0));X.card(K,'star',()=>X.off(c,.6),.8+.08*i,.2,[0x1a9ad8,0xa0f0ff,0xffffff],{p:{a:9}});X.streaks(K,c,12,1.7,.3,0xbff4ff,{w:.06,len:.4})});
 K.at(1.62,()=>{X.slabs(K,foe.pos,18,2.3,1.3,1.4,0x4e5668);X.glowCrack(K,foe.pos,2.5,1.2,0x6adcff,9);X.streaks(K,C,30,3,.5,0xa0f0ff,{w:.07,len:.6});X.smokes(K,foe.pos.clone().setY(.4),6,.4,1.8,1,{cols:[0x4a5260,0x8a94a4,0xd0d8e4]})})};

const IDS=['curse_bite','piccolo','dragon_fist','hinata_lions','celljr_kame'];
for(const id of IDS){const fn=P[id];P[id]=(K,me,foe,d,q)=>{const Q=Object.create(K);Q.mv=id;return fn(Q,me,foe,d,q)}}
const by=[[/^curse/,'maw'],[/^goku/,'drill','wyrm','hide'],[/^accel/,'plasma'],[/^naruto/,'lion'],[/^celljr/,'rush']];
const warm0=S3.kitWarm;S3.kitWarm=s=>{const L=warm0(s),c=(s&&s.cfg)||{};for(const v of new Set([c.a,c.b]))for(const [r,...n] of by)if(r.test(v||''))for(const k of n)L.push(mats['bolt_'+k]());return L};
})();
