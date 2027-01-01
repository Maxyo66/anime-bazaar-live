// POWERFORMS-1231 (the owner 12-31, "redo all the ones we possibly can do"): the big beams, breaths and eruptions, each after its card.
// Each is one body drawn in one panel (never ribbons laid over each other), and no two moves share a panel:
//   breath   Boro Breath: a white jet that rolls up into a wheel of fire   tunnel   Annihilation Type: orange shock rings round a white star
//   cero     a hard red wedge of light with a ring at its root   collapse   Boros: a white beam that tears a blue field open
//   kame     Goku's Kamehameha: a ball of light in the hands and painted white strokes   eraser   Recoome: a blank white cone with a pink rim
//   ark      the ship's cannon: a violet column with rings falling through it   magma   Jogo: a fountain of lava out of the ground
//   coffin   Kurohitsugi: violet light in the seams of the black box and a flame on its lid   roar   Lion King's roar: pressed air in arcs
// Dice are Math.random only; panels and placing come from stage/boltforms.js.
(()=>{
'use strict';const S3=window.STAGE3D;if(!S3||!S3.bolt||!S3.pic)return;
const {mats,c01,rr}=S3.tide,{dirTo,right,mid}=S3.pic,{sheet,panel,up,face,along,life,grown}=S3.bolt,X=S3.kit,P=S3.pictured,T3=()=>window.THREE,TAU=Math.PI*2;
const ease=k=>k*k*(3-2*k),out=k=>1-(1-k)*(1-k);
// a body along a line: shoots out in `a` s, holds, and is used up from its root over the last `z` s
const shoot=(K,name,A,B,h,past,a,D,z,ro=5,back=0)=>{const [x,u]=panel(K,name,ro);K.add(x,e=>{const t=e.t;along(x,u,typeof A==='function'?A():A,typeof B==='function'?B():B,h,past);if(back)x.position.addScaledVector(X.toCam(),-back);u.now.value=t;u.run.value=1.15*out(c01(t/a));u.tail.value=-.4+1.6*Math.pow(c01((t-D+z)/z),1.3);u.o.value=1-.6*ease(c01((t-D+z)/z));return t<D});return u};
// past the enemy a beam frays out into long tongues instead of stopping
const GLUE=`float live=smoothstep(0.,.04,run-k)*smoothstep(0.,.12,k-tail);float fray=(1.-k)*L*.42-.95*noise(vec2(p.x*.5-now*12.,p.y*5.+seed))-.15*abs(p.y);live*=smoothstep(-.02,.06,fray+.18);`;
const debris=(K,foe,n,r,c)=>X.slabs(K,foe.pos,n,r,r*.6,1.6,c);
S3.power={GLUE,shoot,debris};

sheet('breath',[0,-1,1,1],[1,.62,.08],[.92,.16,.02],`float k=p.x/L;${GLUE}vec2 c=vec2(L*.74,.15);vec2 q=p-c;float r=length(q),an=atan(q.y,q.x),R=1.75*smoothstep(.35,.95,run)*o;
 float tw=an+2.6*log(max(r,.06))-now*9.,n=noise(vec2(tw*1.3,r*3.-now*3.)+seed),m=noise(vec2(cos(an)*3.+r*4.,sin(an)*3.-now*4.)+seed*2.);float arm=.5+.5*sin(tw*3.+n*2.2);
 float wheel=(R*(.74+.34*arm*.8+.18*(m-.5))-r);float w=(.10+.62*pow(clamp(k/.74,0.,1.),1.1))*(.85+.3*noise(vec2(p.x*2.2-now*15.,step(0.,p.y)*5.+seed)))*o;float jet=(k<.80?w-abs(p.y-.15*k/.74):-1.);jet=min(jet,(run-k)*L)*step(0.,p.x);
 float d=max(wheel*step(.02,R),jet);if(d<0.||live<=0.)discard;float hot=max(smoothstep(.0,.45,jet),(1.-smoothstep(.0,.85,r/max(R,.01)))*.95);float f=hot*.75+.50*arm*step(0.,wheel)+.35*(n-.5)+.12*(m-.5);
 vec3 col=mix(vec3(.42,.03,.01),haze,smoothstep(.0,.07,d));col=mix(col,hue,smoothstep(.28,.40,f)*smoothstep(.02,.09,d));col=mix(col,vec3(1.,.90,.38),smoothstep(.50,.62,f));col=mix(col,vec3(1.,.99,.86),smoothstep(.74,.86,f));gl_FragColor=vec4(col,smoothstep(0.,.02,d)*live);`);
P.boro_breath=(K,me,foe,d)=>{const h=()=>K.head(me).addScaledVector(dirTo(me.pos,foe.pos),.35);K.at(.3,()=>X.halo(K,h,2,.6,0xff8a2a,{o:.7}));K.at(d-.18,()=>shoot(K,'breath',h,()=>K.chest(foe),2.5,1.9,.24,1.25,.45,5,.25));
 K.at(d,()=>{debris(K,foe,19,3,0x5a4644);X.glowCrack(K,foe.pos,3.4,1.6,0xff8a30,10);X.streaks(K,()=>K.chest(foe),34,3.6,.9,0xffb050,{up:1,cycle:.45,w:.07,len:.3});X.smokes(K,foe.pos.clone().setY(.4),8,.5,2.4,1.5,{cols:[0x382e2c,0x746660,0xb4a498]})})};

sheet('tunnel',[-4.2,-2.6,4.2,4.0],[1,.66,.10],[.86,.26,.03],`float r=length(p*vec2(.92,1.)),an=atan(p.y,p.x),n=noise(vec2(an*4.,seed)+vec2(0.,r*2.-now*5.)),m=noise(vec2(an*9.+r*2.,r*5.-now*9.)+seed);float R=3.6*run*(.86+.26*n);
 float z=fract(r*.62-now*2.1+.18*n);float band=smoothstep(.18,.30,z)*(1.-smoothstep(.72,.86,z));float d=min(R-r,r-2.6*tail);if(d<0.)discard;vec3 c=mix(haze,hue,band);c=mix(c,vec3(1.,.90,.42),band*smoothstep(.45,.62,m));c=mix(c,vec3(.50,.10,.02),smoothstep(.90,.98,z)*.8);
 float sp=pow(zz(an*6.37,seed),2.2)*1.1+.25,star=(1.35*run*sp+.30)*o-r;c=mix(c,vec3(.07,.03,.03),smoothstep(-.10,-.02,star));c=mix(c,vec3(1.),smoothstep(.0,.05,star));
 float hole=smoothstep(.15,1.,r);float a=mix(1.,.90,hole)*smoothstep(0.,.10,d)*min(1.,o*1.5);a*=1.-.35*smoothstep(1.3,2.7,r)*(1.-band);gl_FragColor=vec4(c,a);`);
P.akaza_annihilation=(K,me,foe,d)=>{K.at(Math.max(.05,d-.5),()=>{X.card(K,'flake',me.pos.clone().setY(.08),2.2,.9,[0x2a8ae8,0x9ae0ff,0xffffff],{flat:1});X.halo(K,()=>K.hand(me),1.3,.55,0x6ac8ff,{o:.7})});
 K.at(d-.02,()=>{const f=dirTo(me.pos,foe.pos),[x,u]=panel(K,'tunnel',2);K.add(x,e=>{const t=e.t;face(x,K.chest(foe).addScaledVector(X.toCam(),-.7));u.now.value=t;u.run.value=.12+.95*out(c01(t/.20));u.tail.value=1.25*ease(c01((t-.34)/.36));u.o.value=1-ease(c01((t-.38)/.32));return t<.7});
  X.streaks(K,()=>K.chest(foe),44,4.4,.5,0xffffff,{w:.11,len:.8});debris(K,foe,26,3.2,0x54504a);X.glowCrack(K,foe.pos,3.6,1.4,0xffb040,11);K.at(.35,()=>X.smokes(K,foe.pos.clone().addScaledVector(f,1).setY(.3),6,.4,2.2,1,{cols:[0x4a4440,0x8a8078,0xc8c0b4]}))})};

sheet('cero',[0,-1,1,1],[1,.07,.13],[.55,0,.05],`float k=p.x/L;${GLUE}float w=(.20+.62*k)*(1.+.035*sin(p.x*9.-now*60.))*o,y=abs(p.y),d=w-y,n=noise(vec2(p.x*1.1-now*16.,p.y*6.)+seed),g=.7*exp(-max(0.,-d)*4.5);float s=smoothstep(.60,.74,noise(vec2(p.x*.55-now*13.,p.y*11./(.4+k))+seed*2.));
 vec3 c=mix(vec3(.30,0.,.03),hue,smoothstep(.03,.12,d));c=mix(c,vec3(1.,.34,.34),s*.8);float q=y/max(w,.01);c=mix(c,vec3(1.,.82,.80),(1.-smoothstep(.20,.34,q+.10*(n-.5)))*(1.-.45*k));c=mix(c,vec3(.16,0.,.03),smoothstep(.90,.97,q)*step(0.,d));
 float front=smoothstep(0.,.05,run-k-.05*(1.-q*q)*-1.);float a=(d>0.?.97:g*g*1.3)*live*front*step(0.,p.x);if(a<.012)discard;gl_FragColor=vec4(d>0.?c:haze*1.5,a);`);
P.cero=(K,me,foe,d)=>{const m=()=>me.pos.clone().addScaledVector(dirTo(me.pos,foe.pos),me.fig==='hollow'?1.35:.4).setY(me.fig==='hollow'?.85:1.45);K.at(.2,()=>{X.halo(K,m,1.8,Math.max(.3,d-.1),0xff1a2a,{o:.8});X.streaks(K,m,24,1.8,Math.max(.2,d-.25),0xff6a6a,{inward:1,cycle:.25,w:.06,len:.4})});
 K.at(d-.12,()=>{const f=dirTo(me.pos,foe.pos);shoot(K,'cero',m,()=>K.chest(foe).addScaledVector(f,3),1.6,.4,.14,.92,.32,5);for(const q of[0,.14])K.at(q,()=>X.card(K,'ring',m().addScaledVector(f,.35+q*2),.8+q*2,.42,[0xffb0b0],{p:{a:.86},look:K.chest(foe),swell:1}))});
 K.at(d,()=>{debris(K,foe,15,2.4,0x4e3c44);X.streaks(K,()=>K.chest(foe),28,2.8,.6,0xff8a8a,{dir:dirTo(me.pos,foe.pos),cone:.45,cycle:.3,w:.06,len:.9});X.smokes(K,foe.pos.clone().setY(.4),7,.45,2,1.2,{cols:[0x3a2a30,0x745a62,0xb49aa0]})})};

sheet('collapse',[0,-1,1,1],[.10,.24,.96],[1,.86,.12],`float k=p.x/L;${GLUE}float n=noise(vec2(p.x*.9-now*14.,p.y*1.6)+seed),m=noise(vec2(p.x*2.4-now*22.,p.y*4.)+seed*2.),y=abs(p.y);float wi=(.34+.20*k+.05*sin(now*50.))*o,we=(.30+2.0*pow(clamp(k,0.,1.),.8)*(.55+.75*n)+.30*(m-.5))*o;float d=we-y;if(d<0.||live<=0.||p.x<0.)discard;
 vec3 c=mix(vec3(.02,.02,.05),haze,smoothstep(.05,.10,d));c=mix(c,hue,smoothstep(.14,.22,d-.18*(m-.5)));float pl=abs(y-wi-.20-.9*(we-wi)*noise(vec2(p.x*1.4-now*9.,seed+step(0.,p.y)*4.)));c=mix(c,vec3(.50,.66,1.),(1.-smoothstep(.02,.05,pl))*.8);
 c=mix(c,vec3(.62,.84,1.),1.-smoothstep(.0,.22,y-wi));c=mix(c,vec3(1.),1.-smoothstep(-.06,.05,y-wi));float ru=smoothstep(0.,.06,run-k);gl_FragColor=vec4(c,live*ru*smoothstep(0.,.02,d)*mix(.86,1.,step(y,wi+.2)));`);
P.boros_cannon=(K,me,foe,d)=>{const a=()=>K.chest(me).addScaledVector(dirTo(me.pos,foe.pos),.25);K.at(.3,()=>{X.halo(K,a,2.6,Math.max(.6,d-.3),0x5ab0ff,{o:.75});for(let i=0;i<5;i++)K.at(i*.12,()=>{const v=K.V(rr(-1.3,1.3),rr(-.5,1.5),rr(-1.3,1.3));X.bolt(K,a,()=>a().add(v),.4,{col:0x5ab8ff,w:.07,forks:3})})});
 K.at(d-.3,()=>{const f=dirTo(me.pos,foe.pos);shoot(K,'collapse',a,()=>K.chest(foe).addScaledVector(f,4.5),2.9,.5,.26,1.3,.45,5);X.card(K,'star',()=>X.off(a(),.5),1.6,.7,[0xff8a5a,0xffe8c0,0xffffff],{p:{a:12}})});
 K.at(d,()=>{debris(K,foe,28,4.2,0x4a5068);X.glowCrack(K,foe.pos,4.6,1.9,0x7ad0ff,13);X.streaks(K,()=>K.chest(foe),40,5,.9,0x1a1a22,{dir:dirTo(me.pos,foe.pos),cone:.5,cycle:.45,w:.10,len:.25});X.smokes(K,foe.pos.clone().setY(.4),10,.6,3,1.6,{cols:[0x3a4258,0x78849c,0xc0cce0]})})};

sheet('kame',[0,-1,1,1],[.28,.80,1],[.06,.38,.95],`float k=p.x/L;${GLUE}float y=p.y,ay=abs(y),n=noise(vec2(p.x*1.3-now*17.,step(0.,y)*6.+seed)),w=(.46+.16*n+.10*sin(p.x*3.-now*30.))*o,bl=(.95+.04*sin(now*40.))*o-length(vec2(p.x-.62,y)),hd=(.80*o)-length(vec2(p.x-L*min(run,1.)*.97,y)*vec2(.7,1.));float b=min(w-ay,min(p.x,(run-k)*L));
 float d=max(b,max(run>.02?bl:-9.,run>.1&&run<1.02?hd:-9.));float st=noise(vec2(p.x*.75-now*15.,y*7.)+seed*3.),s2=noise(vec2(p.x*.5-now*11.,y*13.)+seed);float g=.8*exp(-max(0.,-d)*3.2);
 vec3 c=mix(haze,hue,smoothstep(.0,.07,d));c=mix(c,vec3(.78,.96,1.),smoothstep(.09,.16,d+.12*(st-.5)));c=mix(c,vec3(1.),smoothstep(.20,.28,d+.16*(st-.5)));c=mix(c,hue,smoothstep(.66,.74,s2)*.65*step(0.,d)*smoothstep(1.3,1.7,p.x));
 float a=(d>0.?1.:g*g*1.1)*live;if(a<.012)discard;gl_FragColor=vec4(d>0.?c:mix(haze,hue,.5),a);`);
P.gk_kame=(K,me,foe,d)=>{const a=()=>K.hand(me).addScaledVector(dirTo(me.pos,foe.pos),.1);K.at(.25,()=>{X.halo(K,()=>K.hand(me),1.9,Math.max(.4,d-.3),0x4ab8ff,{o:.75});X.streaks(K,()=>K.hand(me),30,1.9,Math.max(.4,d-.6),0xa0e4ff,{inward:1,cycle:.3,w:.06,len:.4})});
 K.at(d-.2,()=>{const f=dirTo(me.pos,foe.pos);shoot(K,'kame',a,()=>K.chest(foe).addScaledVector(f,2.6),1.9,.5,.2,1.1,.35,5)});
 K.at(d,()=>{debris(K,foe,20,3,0x4e566a);X.glowCrack(K,foe.pos,3.3,1.5,0x7ad4ff,10);X.streaks(K,()=>K.chest(foe),34,3.6,.8,0xd8f4ff,{dir:dirTo(me.pos,foe.pos),cone:.45,cycle:.3,w:.07,len:.9});X.smokes(K,foe.pos.clone().setY(.4),9,.5,2.6,1.4,{cols:[0x44546c,0x8498b4,0xc8d8ec]})})};

sheet('eraser',[0,-1,1,1],[1,.42,.78],[.86,.05,.48],`float k=p.x/L;${GLUE}float w=(.07+1.30*pow(clamp(k,0.,1.),.95))*(1.+.03*sin(p.x*7.-now*50.))*o,d=w-abs(p.y)-.05*(noise(vec2(p.x*3.-now*20.,step(0.,p.y)*5.+seed))-.5),s=noise(vec2(p.x*.6-now*14.,p.y*9./(.3+k))+seed);float g=.75*exp(-max(0.,-d)*4.);
 vec3 c=mix(haze,hue,smoothstep(.03,.08,d));c=mix(c,vec3(1.,.97,.99),smoothstep(.10,.16,d));c=mix(c,vec3(1.,.80,.92),smoothstep(.66,.76,s)*step(.16,d)*.8);float fr=smoothstep(0.,.07,run-k);float a=(d>0.?.98:g*g)*live*fr*step(0.,p.x);if(a<.012)discard;gl_FragColor=vec4(d>0.?c:hue,a);`);
P.ginyu_recoome=(K,me,foe,d)=>{const A=()=>me.pos.clone().addScaledVector(right(),.95).addScaledVector(dirTo(me.pos,foe.pos),.3).setY(1.95);K.at(Math.max(.05,d-.35),()=>X.halo(K,A,1.9,.6,0xff5ab0,{o:.75}));K.at(d-.14,()=>{const f=dirTo(me.pos,foe.pos);shoot(K,'eraser',A,()=>K.chest(foe).addScaledVector(f,2.9),2,.3,.16,.95,.3,5)});
 K.at(d,()=>{debris(K,foe,16,2.7,0x544a58);X.streaks(K,()=>K.chest(foe),30,3.2,.7,0xffc0e4,{dir:dirTo(me.pos,foe.pos),cone:.45,cycle:.3,w:.07,len:.9});X.smokes(K,foe.pos.clone().setY(.4),8,.5,2.2,1.3,{cols:[0x44404a,0x84808c,0xc8c4d0]})})};

sheet('ark',[-2.6,-.05,2.6,9.5],[.86,.34,1],[.52,.06,.86],`float y=p.y,n=noise(vec2(p.x*2.,y*.7+now*9.)+seed),m=noise(vec2(p.x*6.,y*1.1+now*14.)+seed*2.),w=(.85+.10*sin(y*2.+now*20.)+.9*exp(-y*2.6))*o,d=w-abs(p.x)-.10*(n-.5),f=smoothstep(0.,.05,run-(9.5-y)/9.5);
 float rg=fract(y*.42+now*2.2),by=(rg-.5)/.42,rr2=length(vec2(p.x/(1.75*o),by*2.6)),ring=(1.-smoothstep(.0,.07,abs(rr2-1.)))*(p.x*p.x<9.?1.:0.)*step(by,.10);float g=.75*exp(-max(0.,-d)*2.2)*smoothstep(2.6,1.7,abs(p.x));
 vec3 c=mix(haze,hue,smoothstep(.02,.10,d));c=mix(c,vec3(1.,.80,1.),smoothstep(.16,.26,d+.2*(m-.5)));c=mix(c,vec3(1.),smoothstep(.40,.52,d+.2*(m-.5)));c=mix(c,haze,smoothstep(.68,.78,m)*.55*step(0.,d));float a=d>0.?.97:g*g*1.2;vec3 q=d>0.?c:hue;q=mix(q,vec3(1.,.86,1.),ring*.9);a=max(a,ring*.9)*f*smoothstep(0.,.05,y+.02)*min(1.,o*2.);if(a<.012)discard;gl_FragColor=vec4(q,a);`);
P.dmt_cannon=(K,me,foe,d)=>{K.at(d-.1,()=>{const [x,u]=panel(K,'ark',4);K.add(x,e=>{const t=e.t;up(x,foe.pos,.2);u.now.value=t;u.run.value=1.15*out(c01(t/.14));u.o.value=(.3+.7*out(c01(t/.16)))*(1-ease(c01((t-.72)/.38)));return t<1.1})});
 K.at(d,()=>{debris(K,foe,24,3.5,0x4a3e54);X.glowCrack(K,foe.pos,3.8,1.6,0xe06aff,12);X.streaks(K,()=>foe.pos.clone().setY(.5),40,4.2,.9,0xf0b0ff,{up:1,cycle:.4,w:.08,len:.7});for(const q of[0,.2])K.at(q,()=>X.card(K,'ring',foe.pos.clone().setY(.1),2.6,.7,[0xf0b0ff],{flat:1,p:{a:.8},swell:.8}));X.smokes(K,foe.pos.clone().setY(.4),9,.55,3,1.5,{cols:[0x3a2c44,0x7a6888,0xc4b4d0]})})};

sheet('magma',[-3.2,-.05,3.2,6.4],[1,.52,.05],[.74,.10,.01],`float y=p.y/6.2,n=noise(vec2(p.x*1.5,p.y*1.1-now*6.5)+seed),m=noise(vec2(p.x*3.6,p.y*2.6-now*9.)+seed*2.),q=noise(vec2(p.x*8.,p.y*5.-now*11.)+seed*3.),H=run*(.82+.30*noise(vec2(p.x*1.2,seed)));
 float w=.72+.50*exp(-y*9.)+1.75*pow(y,1.5)+.0*o,d=min((w-abs(p.x))*.9,(H-y)*3.6)-.30*(1.-o)-.42*(1.-n)*smoothstep(.0,.7,y)-.24*(1.-m)*(.3+y)+.14-.5*(1.-smoothstep(0.,.10,y))*smoothstep(.35,1.1,abs(p.x));
 float drop=0.;for(int i=0;i<3;i++){float f=float(i);vec2 g=vec2(p.x*1.6+f*3.1,p.y*1.5-now*(4.-f)+f*7.),ci=floor(g),cf=fract(g)-.5;float h=h1(ci.x*13.1+ci.y*7.7+f+seed);if(h>.66)drop=max(drop,(.11+.16*fract(h*57.))-length(cf-.25*vec2(h1(h*9.)-.5,h1(h*21.)-.5)));}
 drop=min(drop,(w+.55-abs(p.x))*.3)*step(y,H+.12)*step(.10,y)*o;d=max(d,drop);if(d<0.||y<0.)discard;float z=d*.9+.55*(m-.5)+.30*(q-.5)+.22*(1.-y);vec3 c=mix(vec3(.16,.03,.02),haze,smoothstep(.0,.06,d));c=mix(c,hue,smoothstep(.16,.26,z));c=mix(c,vec3(1.,.82,.24),smoothstep(.36,.46,z));c=mix(c,vec3(1.,.98,.74),smoothstep(.58,.68,z));gl_FragColor=vec4(c,smoothstep(0.,.02,d)*min(1.,o*3.));`);
P.jogo_eruption=(K,me,foe,d)=>K.at(d,()=>{for(const [b,k,ro] of [[.45,1.12,2],[-.55,.50,5]]){const [x,u]=panel(K,'magma',ro);x.scale.setScalar(k);K.add(x,e=>{const t=e.t;up(x,foe.pos,b);u.now.value=t;u.run.value=1.05*out(c01(t/.30))*(1-.92*ease(c01((t-.66)/.5)));u.o.value=1-ease(c01((t-.80)/.37));return t<1.17})}
 debris(K,foe,26,4,0x3e302c);X.glowCrack(K,foe.pos,4.3,2,0xff7a1a,13);X.streaks(K,()=>foe.pos.clone().setY(.6),40,4.6,1,0xffb050,{up:1,cycle:.5,w:.10,len:.35});X.smokes(K,foe.pos.clone().setY(.5),9,.55,3,1.6,{cols:[0x1e1816,0x4a403c,0x8a7e78]})});

sheet('coffin',[-2.0,-.05,2.0,5.6],[.78,.36,1],[.36,.06,.72],`float n=noise(vec2(p.x*2.2,p.y*1.6-now*3.)+seed),m=noise(vec2(p.x*5.,p.y*3.4-now*5.)+seed*2.),ax=abs(p.x);float y=p.y-2.35,hh=run*(1.0+.75*noise(vec2(seed,now*1.7))),t=clamp(y/max(hh,.05),0.,1.),sw=.16*sin(y*4.-now*6.)*t,w=.80*pow(1.-t,.62)*(1.+.25*sin(y*5.-now*7.)*t)+.02,d=(y<0.||run<.02)?-1.:(w-abs(p.x-sw)-.30*(1.-n)*t-.16*(1.-m)*t)*smoothstep(1.02,.90,y/max(hh,.05));
 float g=.6*exp(-max(0.,ax-1.05)*2.6)*smoothstep(4.2,2.2,p.y)*smoothstep(0.,.3,p.y)*(.6+.7*n)*o;
 vec3 c=mix(haze,hue,smoothstep(.04,.12,d));c=mix(c,vec3(1.,.82,1.),smoothstep(.24,.36,d+.2*(m-.5)));c=mix(c,vec3(1.),smoothstep(.5,.66,d));float a=d>0.?o:g*g*1.5;if(a<.012)discard;gl_FragColor=vec4(d>0.?c:hue,a);`);
P.kurohitsugi=(K,me,foe,d)=>{K.at(.25,()=>{const D=d+1.0,[x,u]=panel(K,'coffin',2);K.add(x,e=>{const t=e.t;up(x,foe.pos,0);u.now.value=t;u.run.value=grown(t,.45,.9);u.o.value=life(t,.25,D,.4);return t<D});
  for(let i=0;i<7;i++)K.at(.25+i*.12,()=>{const q=rr(0,TAU),r=1.02,a=foe.pos.clone().add(K.V(Math.cos(q)*r,rr(.3,1),Math.sin(q)*r)).addScaledVector(X.toCam(),.5);X.bolt(K,a,a.clone().add(K.V(rr(-.4,.4),rr(.9,2),0)),.5,{col:0xa84aff,w:.05,forks:2})})});
 K.at(d,()=>{debris(K,foe,14,2.4,0x2e2440);X.glowCrack(K,foe.pos,2.9,1.4,0x9a3aff,10);X.streaks(K,()=>foe.pos.clone().setY(1.2),30,3,.6,0xd8a0ff,{w:.07,len:.6})})};

const IDS=['boro_breath','akaza_annihilation','cero','boros_cannon','gk_kame','ginyu_recoome','dmt_cannon','jogo_eruption','kurohitsugi'];
for(const id of IDS){const fn=P[id];P[id]=(K,me,foe,d,o)=>{const Q=Object.create(K);Q.mv=id;return fn(Q,me,foe,d,o)}}
// compiled while the stage mounts, only for the fighters who own these moves
const by=[[/kaido/,'breath'],[/^akaza/,'tunnel'],[/^(aizen|hollow)/,'cero'],[/^boros/,'collapse'],[/^(goku|gk|ginyu)/,'kame'],[/^ginyu/,'eraser'],[/^melz/,'ark'],[/jogo/,'magma'],[/aizen/,'coffin']];
const warm0=S3.kitWarm;S3.kitWarm=s=>{const L=warm0(s),c=(s&&s.cfg)||{};for(const v of new Set([c.a,c.b]))for(const [r,n] of by)if(r.test(v||''))L.push(mats['bolt_'+n]());return L};
})();
