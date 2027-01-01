// WINDFORMS-1231 (the owner 12-31, "redo all the ones we possibly can do"): six wind moves after their card pictures. Wind is drawn as
// air that is torn, bent or carries things, never as rows of glowing hoops. One panel each, no two moves share one:
//   scar   Wind Scar: a dark, star-filled tear with a violet edge that opens from the sword and splits into five claws
//   sylph, scarf   The Windy: the pale spirit herself closes her arms round the enemy, one yellow-green ribbon crosses
//   storm   Maple Storm: hundreds of maple leaves in one draw call against a low sun   blows   Akaza's Disorder: air blows, one after the other
//   gust   Air Force: a slug of pressed air   twist   Accelerator's wind: one twister under his ball of plasma
// Dice are Math.random only; panels and placing come from stage/boltforms.js.
(()=>{
'use strict';const S3=window.STAGE3D;if(!S3||!S3.bolt||!S3.pic)return;
const {mats,mat,c01,rr,inst}=S3.tide,{pal,dirTo,right,grow}=S3.pic,{sheet,panel,up,along,life,grown}=S3.bolt,X=S3.kit,P=S3.pictured,T3=()=>window.THREE,TAU=Math.PI*2;
const ease=k=>k*k*(3-2*k),out=k=>1-(1-k)*(1-k);

// ================================================================== Wind Scar
sheet('scar',[0,-1,1,1],[.55,.42,1],[.34,.20,.95],`float x=p.x,k=x/L,wd=(.10+1.45*pow(clamp(k,0.,1.),.75)),n=noise(vec2(x*1.3-now*3.,p.y*.8)+seed);float v=p.y/wd,fr=run-.30*(.5-.5*cos(v*5.*3.1416+3.1416))*smoothstep(.15,.6,run)-.06*n;
 float d=min((1.-abs(v))*wd*.8-.10*n,(fr-k)*L*.45);d=min(d,(k-tail+.18*noise(vec2(p.y*3.,seed)))*L*.5);d=min(d,x*.5)*o;
 vec2 q=vec2(x*5.-now*9.,p.y*5.),i=floor(q),f=fract(q)-.5;float h=h1(i.x*3.1+i.y*17.7+seed),st=step(.80,h)*(1.-smoothstep(.04,.05+.13*fract(h*91.),length(f-.3*vec2(h1(h*31.)-.5,h1(h*57.)-.5))));
 float tear=smoothstep(.60,.70,noise(vec2(x*.9-now*7.,v*6.+seed)));vec3 c=mix(vec3(.012,.010,.060),vec3(.09,.06,.30),noise(vec2(x*.8-now*2.,p.y*1.6)+seed));c=mix(c,vec3(.42,.36,.95),tear*.55);c=mix(c,vec3(.92,.92,1.),st);
 float rimw=.045+.05*n;c=mix(vec3(1.),c,smoothstep(rimw*.5,rimw,d));c=mix(hue,c,smoothstep(rimw*1.0,rimw*2.6,d)*step(rimw,d)+step(d,rimw));float g=.8*exp(-max(0.,-d)*7.)*step(.0,x+.2)*o;float a=d>0.?.96:g*g*1.2;if(d<0.)c=hue;if(a<.012)discard;gl_FragColor=vec4(c,a);`);
P.wind_scar=(K,me,foe,d)=>{K.at(d-.24,()=>{const f=dirTo(me.pos,foe.pos),T=T3(),a=me.pos.clone().addScaledVector(f,.75).setY(.30),b=foe.pos.clone().addScaledVector(f,1.9).setY(.34),D=a.distanceTo(b),[x,u]=panel(K,'scar',2);
  // it lies along the ground, tipped a little towards the camera, so it reads as a tear that rips the street open
  const n=new T.Vector3(0,1,0).lerp(X.toCam(),.45).normalize(),y=new T.Vector3().crossVectors(n,f).normalize(),z=new T.Vector3().crossVectors(f,y);x.position.copy(a);x.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(f,y,z));u.L.value=D;u.box.value.set(-.3,-1.9,D+.5,1.9);
  K.add(x,e=>{const t=e.t;u.now.value=t;u.run.value=1.10*out(c01(t/.26));u.tail.value=-.4+1.6*Math.pow(c01((t-.42)/.42),1.3);return t<.86})});
 K.at(d,()=>{const f=dirTo(me.pos,foe.pos);X.slabs(K,foe.pos,17,2.4,1.5,1.4,0x5c5068);X.glowCrack(K,foe.pos,2.6,1.3,0x9a8aff,7);X.streaks(K,()=>K.chest(foe),26,2.6,.45,0xd8d4ff,{dir:f,cone:.4,w:.05,len:.9})})};

// ================================================================== The Windy
sheet('sylph',[-2.0,-.05,2.0,4.1],[.62,.84,1],[.36,.60,.98],`vec2 a=vec2(abs(p.x),p.y);float sw=.10*sin(now*2.2+p.y*1.6),n=noise(vec2(p.x*2.2,p.y*1.7-now*1.6)+seed),m=noise(vec2(p.x*4.5,p.y*3.4-now*2.6)+seed*2.);vec2 q=vec2(p.x+sw*smoothstep(2.6,0.,p.y),p.y);float ax=abs(q.x);
 #define CAP(A,B,ra,rb) (length((vec2(a.x,a.y)-A)-(B-A)*clamp(dot(vec2(a.x,a.y)-A,B-A)/dot(B-A,B-A),0.,1.))-mix(ra,rb,clamp(dot(vec2(a.x,a.y)-A,B-A)/dot(B-A,B-A),0.,1.)))
 float head=length((q-vec2(0.,3.30))*vec2(1.12,.92))-.25,body=max(ax-(.17+.16*smoothstep(2.35,2.9,p.y)-.05*smoothstep(2.1,2.4,p.y)*(1.-smoothstep(2.4,2.7,p.y))+.42*pow(clamp((2.2-p.y)/2.2,0.,1.),1.2)),max(p.y-2.98,.10-p.y));
 float arm=min(CAP(vec2(.30,2.86),vec2(.95,2.42),.095,.075),CAP(vec2(.95,2.42),vec2(.62,1.62),.075,.045)),ear=CAP(vec2(.22,3.34),vec2(.50,3.56),.07,.005);
 float wing=length((q-vec2(0.,3.40))*vec2(1.0,1.05))-.31;for(int i=0;i<5;i++){float f=float(i),k=clamp((3.55-p.y)/(2.9-.28*f),0.,1.),s0=mod(f,2.)<.5?1.:-1.;float xx=s0*(.22+.05*f)+(s0*.42+.30)*k*k*(1.+.25*f)+.13*sin(k*6.-now*3.+f*2.)*k;wing=min(wing,max(abs(p.x-xx)-(.15*(1.-k)+.012),max(p.y-3.55,(3.55-(2.9-.28*f))-p.y)));}
 float d=min(min(head,body),min(arm,ear)),w=min(d,wing);w+=.05*(m-.5);d+=.03*(m-.5);float show1=smoothstep(-.02,.25,run*4.4-p.y+.5*(n-.5)),inside=1.-smoothstep(-.02,.02,w);
 float fade=o*smoothstep(0.,.9,p.y+.3*(n-.5))*show1,line=1.-smoothstep(.0,.045,abs(w+.012)),flow=smoothstep(.55,.72,noise(vec2(q.x*6.,p.y*1.3+now*1.8)+seed));
 vec3 c=mix(vec3(.30,.50,.92),vec3(.62,.84,1.),.35+.65*n);float face=step(head,-.02);c=mix(c,vec3(.93,.99,1.),max(line,flow*.65)*(1.-face));c=mix(c,vec3(.86,.96,1.),face*.7);
 float eye=1.-smoothstep(.0,.02,abs(length((vec2(abs(q.x)-.10,p.y-3.33))*vec2(.9,1.2))-.06)-.004);c=mix(c,vec3(.12,.16,.52),eye*face*step(p.y,3.305)*.8);
 float g=.35*exp(-max(0.,w)*5.);float al=max(inside*(d<0.?.80:.62),max(line*.9,g))*fade;if(al<.012)discard;gl_FragColor=vec4(c,al);`);
sheet('scarf',[-2.6,-.9,2.6,.9],[.86,1,.42],[.62,.90,.20],`float k=p.x/5.2+.5,y=p.y-.34*sin(p.x*1.25-now*3.2)-.10*p.x,w=.24*pow(max(0.,sin(3.1416*clamp((k-tail)/(max(.05,run-tail)),0.,1.))),.55)*o,d=w-abs(y);if(k>run||k<tail||d<-.10)discard;
 float s=smoothstep(.55,.75,noise(vec2(p.x*1.1-now*4.,y*13.+seed)));vec3 c=mix(vec3(.66,.88,.24),vec3(.97,1.,.66),clamp(.5-y/w*.6,0.,1.));c=mix(c,vec3(1.),s*.5);c=mix(vec3(1.,1.,.86),c,smoothstep(.02,.05,d));float a=d>0.?.95:.5*exp(d*30.);gl_FragColor=vec4(c,a);`);
P.clow_windy=(K,me,foe,d)=>{const C=[0x5aa8c8,0xd0f8f0,0xffffff];K.at(.15,()=>X.card(K,'glyph',me.pos.clone().setY(.08),1.6,d+.3,[0xffc030,0xfff0a0,0xffffff],{flat:1,p:{a:8,b:.6}}));
 K.at(d-.38,()=>{const [x,u]=panel(K,'sylph',2),k=.86*Math.min(1.7,Math.max(1,(foe.h||1.8)/1.8));x.scale.setScalar(k);K.add(x,e=>{const t=e.t;up(x,foe.pos,.5);u.now.value=t;u.run.value=out(c01(t/.42))*1.25;u.o.value=1-ease(c01((t-1.15)/.35));return t<1.5})});
 K.at(d-.08,()=>{const [x,u]=panel(K,'scarf',5);K.add(x,e=>{const t=e.t;up(x,K.chest(foe),-.45);u.now.value=t;u.run.value=1.05*ease(c01(t/.32));u.tail.value=-.05+1.1*ease(c01((t-.42)/.45));return t<.88});
  X.streaks(K,()=>K.chest(foe),30,2.2,1,0xf4ffc8,{flat:1,cycle:.45,w:.05,len:.35})})};

// ================================================================== Maple Storm
const LEAF=()=>{const T=T3(),s=new T.Shape(),Q=[[0,-.95],[.06,-.42],[.44,-.60],[.38,-.36],[.92,-.10],[.70,.04],[.82,.34],[.46,.22],[.40,.36],[.22,.24],[.30,.66],[.14,.58],[0,1]];Q.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));for(let i=Q.length-2;i>0;i--)s.lineTo(-Q[i][0],Q[i][1]);return new T.ShapeGeometry(s)};
const STORM_VS=`attribute vec4 iP,iQ;uniform float now,dur,R;varying float h,k,lit;varying vec2 v;
void main(){h=iP.w;v=position.xy;float t=now-iQ.w;k=clamp(t/.45,0.,1.);float a=iP.x+t*(5.5+3.*h),r=R*(.30+.80*iP.y)*mix(1.9,1.,k)+.9*max(0.,now-dur+.55)*3.;vec3 c=vec3(cos(a)*r,iP.z+.45*sin(t*3.+h*20.)+.5*t*h,sin(a)*r);
 float s=iQ.z*k*(1.-smoothstep(dur-.45,dur,now+.25*h));vec3 e=vec3(iQ.x+t*(4.+5.*h),iQ.y+t*3.,t*6.*(h-.5));mat3 X=mat3(1.,0.,0.,0.,cos(e.x),sin(e.x),0.,-sin(e.x),cos(e.x)),Z=mat3(cos(e.z),sin(e.z),0.,-sin(e.z),cos(e.z),0.,0.,0.,1.),Y=mat3(cos(e.y),0.,-sin(e.y),0.,1.,0.,sin(e.y),0.,cos(e.y));vec3 q=Y*X*Z*position,n=Y*X*vec3(0.,0.,1.);lit=.55+.45*abs(n.y*.6+n.x*.5+n.z*.3);if(t<0.)s=0.;gl_Position=projectionMatrix*modelViewMatrix*vec4(c+q*s,1.);}`;
const STORM_FS=`varying float h,k,lit;varying vec2 v;void main(){vec3 c=mix(vec3(.62,.04,.02),vec3(.95,.22,.03),smoothstep(.1,.5,h));c=mix(c,vec3(1.,.62,.10),smoothstep(.62,.8,h));c=mix(c,vec3(1.,.90,.52),smoothstep(.90,.95,h));float vein=1.-smoothstep(.015,.05,min(abs(v.x),abs(abs(v.x)-(v.y+.45)*.9)));gl_FragColor=vec4(c*lit*(1.-.35*vein),1.);}`;
mats.bolt_storm=()=>mat(STORM_VS,STORM_FS,{now:0,dur:1.8,R:1.9});
P.autumn_maple=(K,me,foe,d)=>{K.at(Math.max(.02,d-.45),()=>{const T=T3(),n=260,g=inst(LEAF(),n,{iP:4,iQ:4}),A=g.attributes,H=foe.h||1.8;for(let i=0;i<n;i++){const y=Math.pow(Math.random(),.8);A.iP.array.set([rr(0,TAU),Math.random(),.1+y*(H+1.7),Math.random()],i*4);A.iQ.array.set([rr(0,6),rr(0,6),i%15===0?rr(.40,.56):rr(.13,.27),rr(0,.35)],i*4)}g.instanceCount=n;
  const m=mats.bolt_storm(),x=new T.Mesh(g,m);x.frustumCulled=false;x.renderOrder=4;x.castShadow=false;x.position.copy(foe.pos);m.uniforms.R.value=Math.max(1.8,H*.95);K.add(x,e=>{x.position.copy(foe.pos);m.uniforms.now.value=e.t;return e.t<1.8});X.halo(K,()=>X.off(K.chest(foe),-.8),4.6,1.7,0xffc070,{o:.5})});
 for(let i=0;i<4;i++)K.at(d+i*.2,()=>{const a=rr(0,TAU);X.slash(K,X.off(K.chest(foe),.5),rr(1,1.5),.22,[0xb8280a,0xffb04a,0xfff2c8],{roll:a,arc:1.5,w:.10})});K.at(d,()=>X.slabs(K,foe.pos,10,1.9,.9,1.2,0x5c5058))};

// ================================================================== Akaza: Disorder
sheet('blows',[0,-1,1,1],[.45,.82,1],[.10,.38,.96],`float a=0.;vec3 c=vec3(0.);for(int i=0;i<8;i++){float f=float(i),t=now-f*.065;if(t<0.||t>.30)continue;float r=out3(t/.10),yo=(h1(f*3.+seed)-.5)*1.15,k=clamp(p.x/L,0.,1.),y=p.y-yo*smoothstep(0.,.55,k)-.25*(h1(f*7.+seed)-.5)*sin(3.1416*k);
  float fade=1.-smoothstep(.12,.30,t),hd=L*r,w=(.05+.21*pow(k,1.3))*fade,x=hd-p.x,d=x<0.?1.-length(vec2(x*.9,y))/max(w,.001):w-abs(y);d=x<0.?d*w:d;float st=.62+.38*noise(vec2(p.x*1.6-now*20.,y*22.+f*5.));float s=smoothstep(0.,.03,d)*smoothstep(0.,L*.35,p.x-L*(r-.65)*.0)*st;
  float cap=length(vec2((p.x-hd)*1.8,y));float ring=(1.-smoothstep(.0,.035,abs(cap-(.10+2.1*t))))*step(.09,t)*fade;vec3 q=mix(haze,hue,smoothstep(0.,.05,d));q=mix(q,vec3(1.),smoothstep(.05,.10,d));q=mix(q,vec3(.90,.98,1.),ring);float al=max(min(1.,s*1.5)*fade,ring*.9);c=mix(c,q,al/max(.001,al+a*(1.-al)));a=max(a,al);}if(a<.012)discard;gl_FragColor=vec4(c,a);`.replace('out3(t/.10)','(1.-pow(1.-clamp(t/.10,0.,1.),2.))'));
P.akaza_disorder=(K,me,foe,d)=>{const B=[0x1a5ae8,0x7ac8ff,0xffffff];K.at(Math.max(.02,d-.1),()=>{const [x,u]=panel(K,'blows');K.add(x,e=>{along(x,u,K.chest(me),K.chest(foe),1.7,.15);u.now.value=e.t;return e.t<.8})});
 for(let i=0;i<8;i++)K.at(Math.max(.05,d-.02+i*.065),()=>{if(i%2)X.streaks(K,K.chest(foe).add(K.V(0,rr(-.5,.5),0)),9,1.5,.26,0xbfe8ff,{dir:dirTo(me.pos,foe.pos),cone:.5,w:.05,len:.5})});
 K.at(d+.45,()=>{X.slabs(K,foe.pos,19,2.6,1.5,1.4,0x54505e);X.halo(K,()=>K.chest(foe),2.4,.4,B[1],{o:.55});X.smokes(K,foe.pos.clone().setY(.3),7,.4,1.4,1,{cols:[0x4a4a5c,0x82849a,0xc4c8d8]})})};

// ================================================================== Air Force
// a slug of pressed air: you see it by the bent light at its nose and by the white streaks it drags along
sheet('gust',[0,-1,1,1],[.92,1,.97],[.55,.80,.76],`float a=0.;vec3 c=vec3(.93,1.,.98);for(int i=0;i<3;i++){float f=float(i),t=now-f*.17;if(t<0.||t>.34)continue;float hd=L*clamp(t/.15,0.,1.),fade=1.-smoothstep(.16,.34,t),x=hd-p.x,y=p.y-(h1(f+seed)-.5)*.25*p.x/L;float w=.40*sqrt(clamp(x/.42,0.,1.))*(1.-.65*clamp(x/2.6,0.,1.));
  float nose=smoothstep(.10,.0,abs(abs(y)-w))*(1.-smoothstep(.1,1.5,x))*step(0.,x)+(1.-smoothstep(0.,.09,abs(length(vec2(x-.42,y*1.05))-.42)))*step(x,.42);float body=step(0.,x)*step(abs(y),w)*(1.-smoothstep(.4,3.0,x));
  float s=smoothstep(.56,.78,noise(vec2(p.x*.9-now*18.,y*12.+f*9.+seed)));float al=max(nose*.95,body*(.16+.75*s))*fade;float cone=(p.x-hd)*-1.;a=max(a,al);c=mix(c,vec3(1.),nose);}if(a<.012)discard;gl_FragColor=vec4(mix(haze,c,smoothstep(.1,.6,a)),a);`);
P.air_force=(K,me,foe,d)=>{K.at(Math.max(.02,d-.16),()=>{const f=dirTo(me.pos,foe.pos),[x,u]=panel(K,'gust');K.add(x,e=>{along(x,u,K.hand(me,'aR'),K.chest(foe),1.1,.1);u.now.value=e.t;return e.t<.72})});
 for(let i=0;i<3;i++)K.at(Math.max(.02,d-.16+i*.17),()=>{const f=dirTo(me.pos,foe.pos);X.card(K,'ring',K.hand(me,i%2?'aL':'aR').addScaledVector(f,.25),.55,.26,[0xe8fff8],{p:{a:.8},look:K.chest(foe),swell:1.1});K.at(.15,()=>{X.card(K,'ring',K.chest(foe),.9,.32,[0xe8fff8],{p:{a:.78},look:K.chest(foe).addScaledVector(f,3),swell:1.2});X.streaks(K,()=>K.chest(foe),16,2,.35,0xe8fff8,{dir:f,cone:.45,w:.045,len:.7})})})};

// ================================================================== Accelerator: the wind itself
sheet('twist',[-2.6,-.05,2.6,5.2],[.66,.86,1],[.22,.50,.92],`float y=p.y/5.1,x=p.x-.28*sin(p.y*1.3-now*4.)*y,w=(.30+1.75*pow(y,1.25))*(1.+.07*sin(p.y*6.-now*13.))*o,v=x/w;if(abs(v)>1.06||y<0.||y>1.)discard;float ph=asin(clamp(v,-1.,1.))/3.1416;
 float s=noise(vec2(ph*3.+now*5.5+y*1.5,p.y*2.6-ph*1.6)+seed),s2=noise(vec2(ph*7.+now*9.,p.y*6.5-ph*4.)+seed*2.),back=noise(vec2(-ph*3.+now*5.,p.y*2.2+ph*1.6)+seed+9.);float e=1.-abs(v),b=smoothstep(.50,.66,s*.7+s2*.3),bb=smoothstep(.56,.70,back);
 float rag=smoothstep(0.,.16,e+.22*(s2-.5)),top=1.-smoothstep(.72,1.,y+.25*(s-.5)),gr=smoothstep(0.,.03,y);vec3 c=mix(vec3(.16,.34,.72),hue,b);c=mix(c,vec3(1.),smoothstep(.66,.80,s*.7+s2*.3));c=mix(c,vec3(.82,.94,1.),(1.-smoothstep(.0,.20,e))*.6);
 float a=max(max(b*.86,bb*.28),.30+.50*(1.-smoothstep(0.,.25,e))+.35*(1.-smoothstep(0.,.35,y))*b)*rag*top*gr*smoothstep(0.,.3,run-y)*min(1.,o*1.4);if(a<.012)discard;gl_FragColor=vec4(c,a);`);
P.accel_wind=(K,me,foe,d)=>{K.at(.15,()=>X.orb(K,()=>K.head(me).add(K.V(0,1.1,0)),e=>grow(e.t,0,.5,.6),Math.max(.5,d+.1),0x3aa8ff,0xffffff,{n:20}));
 K.at(d-.2,()=>{const [x,u]=panel(K,'twist',4),[y,v]=panel(K,'twist',2);const k=Math.max(1,(foe.h||1.8)/1.9);x.scale.setScalar(k*.92);y.scale.setScalar(k);K.add(x,e=>{const t=e.t;up(x,foe.pos,-.35);u.now.value=t;u.run.value=1.4*out(c01(t/.3));u.o.value=.62*life(t,.2,1.45,.35);return t<1.45});K.add(y,e=>{const t=e.t;up(y,foe.pos,.45);v.now.value=t+3;v.run.value=1.4*out(c01(t/.3));v.o.value=life(t,.2,1.45,.35);return t<1.45});
  for(let i=0;i<12;i++){const z=rr(.10,.24),m=X.mesh(X.lump(z,z*.8,z,.4),K.M(0x5a5664)),q0=rr(0,TAU);K.add(m,e=>{const k=e.t/1.3,q=q0+e.t*8,r=.5+k*1.5;m.position.copy(foe.pos).add(K.V(Math.cos(q)*r,.1+k*3.6,Math.sin(q)*r));m.rotation.set(e.t*6,i,e.t*4);m.scale.setScalar(Math.max(.01,1-c01((k-.75)/.25)));return k<1})}});
 K.at(d,()=>X.slabs(K,foe.pos,9,1.7,1.2,1.1,0x54505e))};

const by={goku:[],akaza:['blows'],deku:['gust']};
for(const id of ['wind_scar','clow_windy','autumn_maple','akaza_disorder','air_force','accel_wind']){const fn=P[id];P[id]=(K,me,foe,d,o)=>{const Q=Object.create(K);Q.mv=id;return fn(Q,me,foe,d,o)}}
// compiled while the stage mounts: neutral cards can be in anyone's hand, the rest only for their owner
const warm0=S3.kitWarm;S3.kitWarm=s=>{const L=warm0(s),c=(s&&s.cfg)||{};L.push(mats.bolt_scar(),mats.bolt_sylph(),mats.bolt_scarf());for(const v of new Set([c.a,c.b])){if(/^akaza/.test(v||''))L.push(mats.bolt_blows());if(/^deku/.test(v||''))L.push(mats.bolt_gust());if(/^accel/.test(v||''))L.push(mats.bolt_twist());if(/^umabeast/.test(v||''))L.push(mats.bolt_storm())}return L};
})();
