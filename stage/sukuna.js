// Ryomen Sukuna (Jujutsu Kaisen), the King of Curses, with the curses that serve under him in the game: the Cursed
// Spirit (rank 1) and Mahito (rank 2). Sukuna fights inside his own domain, Malevolent Shrine; his curses fight in
// Shibuya on the night of the incident.
// Sukuna (anime, Shibuya): Yuji's body - pink spiky hair over a dark undercut - with his own marks: black lines under
// the eyes and across the cheeks, a second pair of eye slits below his eyes, black bands round the wrists and on the
// chest; Yuji's dark uniform with the red hood. Dismantle: invisible flying cuts. Cleave: a touch that cuts to fit the
// target - a lattice of cuts. Fuga: "Open" - a bow and arrow of fire. Malevolent Shrine: the shrine with its open mouth
// rising behind him while cuts rain on everything. No text, no flashes; the domain hand sign only.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fr||!S3.dn||!S3.jw||!S3.shn)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;const {REST,streaks}=S3.dk;const {person,cap,healGlow,after,ghostMesh}=S3.sai;const {glowBox,slash,burnAt,tongueG}=S3.jw;const {runTo}=S3.dn;const {flame,blast}=S3.shn;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
const SK=0xf0c8a8,HP=0xf09aac,HP2=0xd87890,HD=0x3a2a30,UNI=0x1c2030,UNI2=0x262a3a,HOOD=0xb8202a,INK=0x141418,CUT=0xfff0f0,CUTR=0xe8203a;

// ---------------- Sukuna ----------------
F.sukuna={height:1.76,build:K=>{const {g,b}=person(K,{top:UNI,pants:UNI,sleeve:UNI,cuff:UNI,hand:SK,skin:SK,shoe:0xc83030,hip:.86,legH:.82,neck:.72,eye:0xc82030,eh:.032,brow:HD,browTilt:-.2,mouth:0x7a3a3a,mw:.075,bw:.4,bd:.24});
 b.body.add(K.box(.42,.52,.26,UNI,0,.35,0),K.box(.32,.14,.26,UNI2,0,.62,-.01),K.box(.34,.22,.08,HOOD,0,.6,-.14),K.box(.03,.48,.012,0x0e1018,0,.34,.131));for(let i=0;i<2;i++)b.body.add(K.box(.035,.035,.012,0xd8c070,.04,.48-i*.12,.132));
 for(const fa of [b.aLf,b.aRf])fa.add(K.box(.12,.03,.12,INK,0,-.3,0),K.box(.12,.03,.12,INK,0,-.25,0));
 // his marks: black lines under the eyes and on the cheeks, a second pair of eye slits below
 for(const sd of [-1,1]){b.head.add(K.box(.06,.012,.012,INK,sd*.065,.12,.142),K.box(.045,.012,.012,0xc82030,sd*.065,.105,.142),K.box(.012,.06,.012,INK,sd*.11,.07,.14),K.box(.05,.012,.012,INK,sd*.09,.04,.14))}b.head.add(K.box(.06,.012,.012,INK,0,.27,.14));
 // pink spiky hair over a dark undercut
 // hair as in the anime: Yuji's short dark undercut close round the sides and back, and on top a thick crop of pink
 // spikes that Sukuna wears swept straight back, a few flicking up at the front and out over the ears
 const H=K.group();H.add(K.box(.012,.14,.2,HD,-.152,.2,-.02),K.box(.012,.14,.2,HD,.152,.2,-.02),K.box(.28,.16,.012,HD,0,.19,-.142),K.box(.3,.05,.28,HP2,0,.305,-.005));
 const tips=[];for(let iz=0;iz<4;iz++)for(let ix=0;ix<5;ix++){const x=-.11+ix*.055+(iz%2)*.02,z=.11-iz*.075;const back=.14+iz*.03,up=.07+(iz<2?.03:.0)+((ix+iz)%2)*.025;tips.push([[x,.31,z],[x*1.12,.33+up*.6,z-back*.5],[x*1.22,.32+up,z-back]])}
 tips.forEach((pts,i)=>H.add(strand(K,i%3===0?HP2:HP,pts,.05,.008)));
 for(const sd of [-1,1]){for(let i=0;i<3;i++){const z=.06-i*.09;H.add(strand(K,i%2?HP:HP2,[[sd*.13,.29,z],[sd*.19,.31,z-.06],[sd*.23,.29,z-.13]],.04,.008))}H.add(strand(K,HP,[[sd*.05,.31,.12],[sd*.07,.38,.16],[sd*.06,.43,.12]],.035,.008))}
 b.hair=H;b.head.add(H);g.userData.b=b;return g}};

// the cuts: an invisible blade - a thin white line with a red core that opens across the target, and a mark on the ground
function cutAt(K,p,dir,tilt,len=1.3,o={}){const life=Math.max(o.life||.3,.3);slash(K,p,dir,tilt,o.col||CUT,len*1.15,life,Math.max(o.w||.1,.1));const r=glowBox(K,.07,.07,len,CUTR,0,0,0,.95);r.position.copy(p);r.lookAt(p.clone().add(dir));r.rotateZ(tilt);r.rotateX(Math.PI/2);r.scale.y=.05;K.add(r,(e)=>{r.scale.y=Math.min(1,.05+e.t/.06);r.material.opacity=.95*(1-clamp01((e.t-.25)/.35));return e.t<.6});const w=glowBox(K,.03,.03,len*.95,0xffffff,0,0,0,.95);w.position.copy(r.position);w.quaternion.copy(r.quaternion);K.add(w,(e)=>{w.scale.y=Math.min(1,.05+e.t/.06);w.material.opacity=.95*(1-clamp01(e.t/.25));return e.t<.25})}
function groundCut(K,p,a,len=1.6){const m=K.box(len,.012,.05,0x2a0a0e,0,0,0);m.castShadow=false;m.position.copy(p).setY(.022);m.rotation.y=a;K.add(m,(e)=>{m.scale.z=1+Math.min(1,e.t*6);return e.t<2.2})}
const fingers=(K,me,on)=>{const fa=me.b.aRf;if(!fa)return;if(fa.userData.two){fa.remove(fa.userData.two);fa.userData.two=null}if(!on)return;const g=K.group(K.box(.025,.13,.025,SK,-.015,-.52,.02),K.box(.025,.13,.025,SK,.017,-.52,.02));fa.add(g);fa.userData.two=g};

// Dismantle (the card: a single red cut slicing through a huge curse's face): he flicks two fingers - nothing visible
// leaves his hand - and cut after cut opens across the enemy, the ground scored where they pass
MV.dismantle=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.4);K.at(.1,()=>{if(me.o===o0)fingers(K,me,true)});K.at(1.2,()=>{if(me.o===o0)fingers(K,me,false)});
 swing(K,me,[[0,REST],[.2,{aR:-1.9,aRz:.3,aRf:-1.4,twist:.25,look:-.1}],[.38,{aR:-1.4,aRz:-.5,aRf:-.2,twist:-.3,lean:.1},'out'],[.55,{aR:-1.8,aRz:.2,aRf:-1.2,twist:.2}],[.7,{aR:-1.35,aRz:-.55,aRf:-.15,twist:-.3,lean:.1},'out'],[1.15,REST]],{hold:.05,rate:28});
 for(const [t,ti] of [[.42,.6],[.5,-.4],[.74,-.9],[.82,.2]])K.at(t,()=>{const p=K.chest(foe).add(K.V(0,(Math.random()-.5)*.4,0));cutAt(K,p,f,ti,1.9,{w:.13,life:.42});spray(K,p,CUTR,.7);K.knock(foe,.35,.05);K.impact(.05,1.4);groundCut(K,foe.pos.clone().addScaledVector(f,-.4),Math.atan2(f.x,f.z)+ti)});return .42};

// Cleave (the card: a city block cut into a grid of falling pieces): he steps in, lays an open hand toward the enemy -
// and the cut adjusts itself to the target: a whole lattice of cuts, crossways and down, opens through it at once
MV.cleave=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,1.7);runTo(K,me,spotBy(K,me,foe,1.15),.05,.25,1.25);K.hop(me,home,1.3,.3,.35);
 swing(K,me,[[0,REST],[.3,{aR:-1.2,aRz:.4,aRf:-1.1,twist:.35}],[.5,{aR:-1.55,aRz:-.05,aRf:-.05,twist:-.2,lean:.15},'out'],[1.0,{aR:-1.5,aRz:-.05,aRf:-.1}],[1.25,REST]],{hold:.05,rate:24});
 K.at(.55,()=>{const c=K.chest(foe),side=K.V(-f.z,0,f.x);for(let i=0;i<4;i++)K.at(i*.03,()=>{const p=c.clone().add(K.V(0,(i-1.5)*.32,0));cutAt(K,p,f,Math.PI/2,1.6,{w:.11,life:.45})});for(let i=0;i<3;i++)K.at(.12+i*.03,()=>{const p=c.clone().addScaledVector(side,(i-1)*.25);cutAt(K,p,f,0,2.0,{w:.11,life:.45})});
  K.at(.25,()=>{K.impact(.16,3);K.knock(foe,1.4,.3,.3);for(let i=0;i<10;i++)spray(K,c,CUTR,1);for(let i=0;i<9;i++){const s=fxBox(K,.18,.18,.18,0x5a5258,.95);s.position.copy(foe.pos).add(K.V((i%3-1)*.4,.05,(Math.floor(i/3)-1)*.4));const v=K.V((Math.random()-.5),1.5+Math.random(),(Math.random()-.5));K.add(s,(e,dt)=>{v.y-=7*dt;s.position.addScaledVector(v,dt);s.rotation.x+=.1;return s.position.y>-.1&&e.t<1.2})}})});return .8};

// Fuga (the card: Sukuna drawing a blazing arrow of fire): "Open" - fire pours out of his hand and shapes itself into a
// bow and an arrow; he draws it back like an archer, aims, and looses - the burning arrow streaks into the enemy and
// erupts into a vast blaze
MV.fuga=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,2.4);
 swing(K,me,[[0,REST],[.25,{aR:-1.5,aRz:-.3,aRf:-.6,look:-.05}],[.6,{aL:-1.57,aLz:.1,aLf:0,aR:-1.55,aRz:-.05,aRf:-2.0,twist:-.75,look:.05,lean:-.05}],[1.4,{aL:-1.57,aLz:.1,aLf:0,aR:-1.5,aRz:-.12,aRf:-2.15,twist:-.8,look:.05,lean:-.08}],[1.5,{aL:-1.57,aR:-1.2,aRz:.5,aRf:-.2,twist:-.6},'out'],[2.1,REST]],{hold:.05,rate:22});
 const bow=K.group(),arr=K.group();let on=false;
 K.at(.3,()=>{if(me.o!==o0)return;for(let i=0;i<14;i++){const m=flame(K,.4);const a=-1.1+i/13*2.2;m.position.set(0,Math.sin(a)*.55,-Math.cos(a)*.25+.1);m.rotation.x=a*.6;bow.add(m)}me.b.aLf.add(bow);bow.position.set(0,-.45,0);bow.scale.setScalar(.01);on=true;
  for(let i=0;i<9;i++){const m=flame(K,.42);m.rotation.x=-Math.PI/2;m.position.set(0,0,-i*.12);arr.add(m)}const tip=new K.T.Mesh(new K.T.ConeGeometry(.08,.3,4),K.BM(0xfff0b0,.95));tip.rotation.x=Math.PI/2;tip.position.z=.15;arr.add(tip);arr.traverse(m=>{if(m.isMesh)m.castShadow=false});arr.visible=false;K.add(arr,()=>!!arr.userData.done?false:true);
  K.add(K.group(),(e)=>{if(me.o!==o0||!on){return false}bow.scale.setScalar(Math.min(1,e.t/.3));bow.children.forEach((m,i)=>m.scale.y=.4*(1+Math.sin(e.t*30+i)*.25));
   if(e.t>.3&&!arr.userData.go){arr.visible=true;me.o.updateMatrixWorld(true);const hL=K.hand(me,'aL'),hR=K.hand(me,'aR');arr.position.copy(hR);arr.lookAt(hL.clone().addScaledVector(f,1));arr.children.forEach((m,i)=>{if(m.scale)m.scale.y=m.geometry.type==='ConeGeometry'?1:.42*(1+Math.sin(e.t*34+i)*.25)})}return e.t<2})});
 K.lamp(0xff7a2a,(e)=>e.t<2.6&&[K.chest(me).addScaledVector(f,.6),e.t<.3?0:e.t<1.4?(e.t-.3)*.35:Math.max(0,.4-(e.t-1.4)*.4)],.5);
 K.at(1.48,()=>{if(me.o!==o0)return;arr.userData.go=1;const a=arr.position.clone(),tg=K.chest(foe);K.add(K.group(),(e)=>{const k=clamp01(e.t/.22);arr.position.lerpVectors(a,tg,k);if(Math.random()<.8){const s=glowBox(K,.08,.08,.08,0xffb040,0,0,0,.9);s.position.copy(arr.position);K.add(s,(e2)=>{s.material.opacity=.9*(1-e2.t/.3);return e2.t<.3})}if(k>=1){arr.userData.done=1;arr.parent&&arr.parent.remove(arr);return false}return true});
  K.at(.4,()=>{on=false;if(bow.parent)bow.parent.remove(bow)})});
 K.at(1.7,()=>{const p=K.chest(foe),c=foe.pos.clone().setY(0);K.impact(.4,6);K.knock(foe,3,1.1,.8);blast(K,p,4.2,{smoke:0x2a2224,ring:0xff6a2a});K.at(.12,()=>blast(K,p.clone().add(K.V(0,1.6,0)),3.6,{col:0xff8a2a,smoke:0x3a2a24}));K.at(.25,()=>blast(K,p.clone().add(K.V(0,3.4,0)),3,{col:0xffb040,smoke:0x2a2224}));burnAt(K,c.clone().setY(.03),4.5,3.2);
  K.lamp(0xff6a1a,(e)=>e.t<3&&[c.clone().add(K.V(0,2,0)),e.t<.3?e.t/.3*.85:Math.max(0,.85-(e.t-.3)*.32)],.9);fireStorm(K,c)});return 1.7};
// the Fuga blaze: a wall of fire rolling outward in a ring, a column of flame climbing out of the middle, and black
// smoke rising above it all
function fireStorm(K,c){const ring=[];for(let i=0;i<30;i++){const m=flame(K,1.4+Math.random()*.8,i%3?0xff7a2a:0xffc040);const a=i/30*6.28;m.userData.a=a;m.position.copy(c);ring.push(m);K.add(m,(e)=>{const R=.4+4.6*ease(clamp01(e.t/.55));m.position.set(c.x+Math.cos(a)*R,0,c.z+Math.sin(a)*R);const life=e.t<1.4?1:1-clamp01((e.t-1.4)/.8);m.scale.y=(1.8+Math.sin(e.t*22+i)*.4)*life*(1.2-R/8);m.scale.x=m.scale.z=1.3*life;return e.t<2.2})}
 for(let i=0;i<14;i++){const m=flame(K,1.6,i%2?0xff8a2a:0xffd060);K.add(m,(e)=>{const h=Math.min(7,e.t*14)*(i/14);m.position.set(c.x+Math.sin(e.t*6+i)*.5,h,c.z+Math.cos(e.t*5+i)*.5);const life=e.t<1.2?1:1-clamp01((e.t-1.2)/.7);m.scale.setScalar(Math.max(.01,(1.6-i*.05)*life));return e.t<1.9})}
 for(let i=0;i<16;i++)K.at(.2+i*.06,()=>{const s=fxBox(K,1.1,1.1,1.1,i%2?0x2a2224:0x3a2e2a,.75);const p0=c.clone().add(K.V((Math.random()-.5)*2,3+Math.random()*2,(Math.random()-.5)*2));s.position.copy(p0);K.add(s,(e)=>{s.position.y+=.03;s.position.x-=.01;s.scale.setScalar(1+e.t*1.5);s.material.opacity=.75*(1-e.t/1.6);return e.t<1.6})})}

// the shrine: a dark stilted shrine with red pillars and a deep curved roof, its front a vast gaping mouth full of
// teeth, cow skulls and horns on the roof, and a heap of skulls round its feet
function shrineBuild(K,s=1){const g=K.group(),W=0x2a1a1a,R=0x8a1a1e,RF=0x1a1416,BONE=0xe8e0d0;
 for(const [x,z] of [[-2.2,-1.6],[2.2,-1.6],[-2.2,1.6],[2.2,1.6],[0,-1.6]])g.add(K.box(.35,3.2,.35,R,x,1.6,z));
 g.add(K.box(5.2,.35,3.8,W,0,3.3,0),K.box(4.4,2.4,3.0,W,0,4.7,0));
 const roof=(y,w,d,h)=>{const m=K.box(w,h,d,RF,0,y,0);g.add(m);for(const sd of [-1,1]){const e=K.box(.5,.25,d+.2,RF,sd*(w/2+.15),y+.15,0);e.rotation.z=sd*-.35;g.add(e)}};roof(6.1,6.2,4.8,.45);roof(6.9,4.4,3.6,.5);roof(7.7,2.6,2.4,.6);
 // the mouth on the front: dark gullet, rows of teeth top and bottom, lips
 g.add(K.box(3.0,1.8,.1,0x120808,0,4.6,1.52),K.box(3.2,.25,.12,0x8a3a3a,0,5.6,1.55),K.box(3.2,.25,.12,0x8a3a3a,0,3.6,1.55));for(let i=0;i<10;i++){g.add(K.box(.22,.32,.12,BONE,-1.35+i*.3,5.32,1.6),K.box(.22,.3,.12,BONE,-1.35+i*.3,3.88,1.6))}
 for(const sd of [-1,1]){g.add(K.box(.5,.5,.5,BONE,sd*1.6,8.3,0));const h=K.box(.15,.9,.15,BONE,sd*2.1,8.7,0);h.rotation.z=sd*-.7;g.add(h)}
 for(let i=0;i<26;i++){const a=Math.random()*6.28,r=2.6+Math.random()*1.4;const sk=K.box(.3,.26,.3,BONE,Math.cos(a)*r,.13+Math.random()*.3,Math.sin(a)*r);sk.rotation.y=Math.random()*3;g.add(sk)}
 g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=false}});g.scale.setScalar(s);return g}

// Malevolent Shrine (the card: the shrine reflected in black water under a red sky): he presses his hands together in
// the domain sign; the light turns blood-red, the shrine rises out of the ground behind him, and a storm of cuts falls on
// everything in front of it - the ground scored over and over - before the shrine sinks away
MV.shrine=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,3.2);
 swing(K,me,[[0,REST],[.3,{aR:-1.2,aRz:-.75,aRf:-1.9,aL:-1.2,aLz:.75,aLf:-1.9,look:.05}],[2.6,{aR:-1.2,aRz:-.75,aRf:-1.9,aL:-1.2,aLz:.75,aLf:-1.9,look:-.05}],[2.95,REST]],{hold:.05,rate:20});
 K.lamp(0xd81e2a,(e)=>e.t<3.2&&[me.pos.clone().add(K.V(0,4,0)),e.t<.5?e.t/.5*.55:e.t<2.6?.55:Math.max(0,.55-(e.t-2.6)/.5*.55)],.6);
 const sh=shrineBuild(K,.85);const base=me.pos.clone().addScaledVector(f,-4.5);sh.position.copy(base).setY(-8);sh.rotation.y=Math.atan2(f.x,f.z);
 K.at(.35,()=>K.add(sh,(e)=>{const up=ease(clamp01(e.t/.8)),dn=clamp01((e.t-2.2)/.6);sh.position.y=-8+8*up-8*ease(dn);if(e.t<.8&&Math.random()<.5)K.dust(base.clone().add(K.V((Math.random()-.5)*4,0,(Math.random()-.5)*3)),2,.4,0x3a2a2a,1.2);return e.t<2.85}));
 for(let i=0;i<26;i++)K.at(1.0+i*.055,()=>{const c=foe.pos.clone().add(K.V((Math.random()-.5)*3,.3+Math.random()*1.6,(Math.random()-.5)*3));const d=K.V(Math.random()-.5,0,Math.random()-.5).normalize();cutAt(K,c,d,(Math.random()-.5)*3,1.4+Math.random(),{life:.18});if(i%2)groundCut(K,foe.pos.clone().add(K.V((Math.random()-.5)*4,0,(Math.random()-.5)*4)),Math.random()*3,1.2+Math.random()*1.4);if(i%4===0){K.knock(foe,.25,.05);spray(K,K.chest(foe),CUTR,.8)}});
 K.at(2.4,()=>{const p=K.chest(foe);K.impact(.24,4);K.knock(foe,2.2,.6,.5);for(let i=0;i<12;i++)spray(K,p,CUTR,1.2)});return 2.4};

// ---------------- the Cursed Spirit ----------------
// the card: a hulking grey-blue curse, bent forward on long arms, a huge grinning mouth of square teeth, a cluster of
// small round eyes on its forehead, dark stripes down its face
F.curse={height:2.4,build:K=>{const C=0x8a9ab0,C2=0x6a7a92,D=0x2a2a38;const {g,b}=person(K,{top:C,pants:C2,sleeve:C,cuff:C,hand:C2,skin:C,shoe:C2,hip:.95,legH:.91,neck:.6,eye:0x101014,eh:.03,brow:D,browTilt:0,mouth:0x1a1418,mw:.05,bw:.6,bd:.36});
 b.body.add(K.box(.66,.5,.4,C,0,.45,0),K.box(.4,.3,.3,C2,0,.15,.02));for(const a of [b.aL,b.aR])a.add(K.box(.26,.42,.26,C,0,-.15,0));for(const fa of [b.aLf,b.aRf])fa.add(K.box(.24,.48,.24,C,0,-.2,0),K.box(.28,.16,.3,C2,0,-.48,0));
 b.head.scale.set(1.35,1.2,1.25);const T=K.group();T.position.set(0,.03,.14);b.head.add(T);T.add(K.box(.24,.1,.02,0x101014,0,0,0));for(let i=0;i<6;i++){T.add(K.box(.035,.05,.03,0xf0f0e0,-.09+i*.036,.025,.01),K.box(.035,.05,.03,0xf0f0e0,-.09+i*.036,-.025,.01))}b.teeth=T;
 for(let i=0;i<6;i++){const x=-.1+i*.04,y=.21+(i%2)*.04;b.head.add(K.box(.04,.04,.02,0xf0f0f0,x,y,.142),K.box(.02,.02,.022,0x101014,x,y,.143))}for(const sd of [-1,1])b.head.add(K.box(.025,.16,.012,D,sd*.06,.14,.142));
 g.userData.b=b;return g}};
const curseRest={lean:.35,crouch:.15,aR:.2,aL:.2,look:-.25};
// Cursed Miasma (the card: a purple curse dripping slime, its mouth wide): it rears back and breathes out a rolling
// cloud of violet miasma that swallows the enemy, bubbles of poison popping on it
MV.curse_miasma=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.8);swing(K,me,[[0,REST],[.3,{lean:-.2,look:.35,aR:-.4,aRz:.5,aL:-.4,aLz:-.5}],[.6,{lean:.4,look:-.1,aR:.3,aL:.3,crouch:.1},'out'],[1.4,{lean:.4,look:-.1}],[1.7,REST]],{hold:.05,rate:20});
 for(let i=0;i<18;i++)K.at(.6+i*.04,()=>{if(me.o!==o0)return;const a=K.head(me).addScaledVector(f,.3),tg=foe.pos.clone().add(K.V((Math.random()-.5)*1.4,.4+Math.random()*1.4,(Math.random()-.5)*1.4));const s=fxBox(K,.4,.4,.4,i%3?0x7a4aa8:0x5a2a88,.55);s.position.copy(a);K.add(s,(e)=>{const k=clamp01(e.t/.5);s.position.lerpVectors(a,tg,ease(k));s.scale.setScalar(1+e.t*2.5);s.material.opacity=.55*(1-clamp01((e.t-.6)/.8));return e.t<1.4})});
 K.at(1.1,()=>{K.knock(foe,.3,.05);for(let i=0;i<8;i++)K.at(i*.08,()=>{const b=glowBox(K,.08,.08,.08,0xb07ae0,0,0,0,.9);b.position.copy(K.chest(foe)).add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.8,(Math.random()-.5)*.6));K.add(b,(e)=>{b.position.y+=.01;b.scale.setScalar(1+e.t*3);b.material.opacity=.9*(1-e.t/.3);return e.t<.3})})});return 1.1};
// Cursed Bite (the card: a yellow curse's gaping jaws of fangs): it lunges, its mouth splits open impossibly wide and the
// jaws clamp down on the enemy
MV.curse_bite=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,1.6);runTo(K,me,spotBy(K,me,foe,1.55),.15,.25,1.1);K.hop(me,home,1.15,.35,.4);
 swing(K,me,[[0,REST],[.15,{lean:.5,crouch:.25,aR:.6,aL:.6,look:.1}],[.45,{lean:.55,look:-.35,aR:-.8,aRz:.5,aL:-.8,aLz:-.5}],[.6,{lean:.6,look:.2,aR:-.5,aRz:.1,aL:-.5,aLz:-.1},'out'],[1.0,REST]],{hold:.05,rate:26});
 K.at(.4,()=>{if(me.o!==o0)return;const j=K.group();const up=K.group(),dn=K.group();for(let i=0;i<7;i++){up.add(K.box(.08,.22,.08,0xf0f0e0,-.36+i*.12,-.1,.0));dn.add(K.box(.08,.2,.08,0xf0f0e0,-.36+i*.12,.1,.0))}up.add(K.box(.9,.12,.5,0x8a9ab0,0,.05,-.2));dn.add(K.box(.9,.12,.5,0x8a9ab0,0,-.05,-.2));j.add(up,dn);j.traverse(m=>{if(m.isMesh)m.castShadow=false});
  K.add(j,(e)=>{if(me.o!==o0)return false;j.position.copy(K.head(me)).addScaledVector(f,.4);j.lookAt(j.position.clone().add(f));const k=e.t<.15?e.t/.15:1-clamp01((e.t-.18)/.06);up.position.y=.15+k*.45;dn.position.y=-.15-k*.45;return e.t<.5})});
 K.at(.62,()=>{const p=K.chest(foe);K.impact(.14,2.8);K.knock(foe,1.2,.3,.3);for(let i=0;i<8;i++)spray(K,p,0x8a1a2a,.9);K.ring(p,0xe0e0d0,.5,.2,.8)});return .62};
// Curtain (the card: a column of black rising into a red evening sky): black liquid pours down out of the sky in
// streams and closes into a dark dome over the whole stage, dimming it; inside, the curse is hidden and shielded
MV.curse_veil=(K,me)=>{const o0=me.o;hold(K,me,1.4);swing(K,me,[[0,REST],[.3,{aR:-2.6,aRz:-.4,aL:-2.6,aLz:.4,look:-.4,lean:-.15}],[1.0,{aR:-2.6,aRz:-.4,aL:-2.6,aLz:.4,look:-.4,lean:-.15}],[1.3,REST]],{hold:.05,rate:18});
 const c=me.pos.clone();for(let i=0;i<14;i++)K.at(.2+i*.03,()=>{const a=i/14*6.28,p=c.clone().add(K.V(Math.cos(a)*9,0,Math.sin(a)*9));const s=K.box(.25,1,.25,0x0a0a10,0,0,0);s.material=K.BM(0x0a0a10,.9);s.castShadow=false;s.visible=false;s.position.copy(p).setY(18);K.add(s,(e)=>{const k=clamp01(e.t/.5);s.scale.y=1+k*30;s.position.y=18-k*15;s.material.opacity=.9*(1-clamp01((e.t-1.4)/.4));return e.t<1.8})});
 const dome=new K.T.Mesh(new K.T.SphereGeometry(1,20,12,0,Math.PI*2,0,Math.PI/2),K.BM(0x0a0a14,.0));dome.material.side=K.T.DoubleSide;dome.material.depthWrite=false;dome.castShadow=false;dome.position.copy(c);dome.scale.setScalar(10);
 K.at(.6,()=>K.add(dome,(e)=>{dome.material.opacity=Math.min(.3,e.t*.5)*(1-clamp01((e.t-1.2)/.6));return e.t<1.8}));K.at(.8,()=>{if(me.o===o0)K.aura(me,.6,.3,0x2a2a3a,0x8a8aa0)});return .8};

// ---------------- Mahito ----------------
// the card: long ash-blue hair hanging loose, a face crossed with stitched seams, mismatched eyes, a wide grin; a dark
// shirt worn open over a stitched body, loose dark trousers
F.mahito={height:1.76,build:K=>{const SKm=0xf4f4f6,HB=0x9aaac0,HB2=0x7a8aa4,ST=0x4a4a5a;const {g,b}=person(K,{top:0x2a2a34,pants:0x2a2a34,sleeve:0x2a2a34,cuff:0x2a2a34,hand:SKm,skin:SKm,shoe:0x1a1a1e,hip:.86,legH:.82,neck:.72,eye:0x6a9ac8,eh:.035,brow:HB2,browTilt:.05,mouth:0x6a4a5a,mw:.09,nose:0xe0e2e8,bw:.36,bd:.22});
 b.body.add(K.box(.2,.5,.012,SKm,0,.34,.115),K.box(.012,.5,.013,ST,.03,.34,.116));for(const sd of [-1,1]){const p=K.box(.12,.5,.025,0x2a2a34,sd*.15,.34,.12);p.rotation.y=sd*.3;b.body.add(p)}
 b.head.add(K.box(.2,.012,.012,ST,0,.18,.142),K.box(.012,.16,.012,ST,.06,.12,.143),K.box(.012,.1,.012,ST,-.08,.06,.143),K.box(.045,.025,.013,0xd8c060,.065,.155,.142));
 const H=K.group(cap(K,HB,1.07,.28));for(let i=0;i<9;i++){const x=-.13+i*.033;H.add(strand(K,i%2?HB:HB2,[[x,.33,.1],[x*1.25,.22,.17],[x*1.4,.05,.16]],.05,.015))}
 for(let i=0;i<12;i++){const a=-1.7+i/11*3.4;H.add(strand(K,i%2?HB:HB2,[[Math.sin(a)*.14,.3,-Math.cos(a)*.1],[Math.sin(a)*.2,.1,-Math.cos(a)*.2],[Math.sin(a)*.2,-.2,-Math.cos(a)*.22],[Math.sin(a)*.18,-.45,-Math.cos(a)*.18]],.06,.02))}b.hair=H;b.head.add(H);g.userData.b=b;return g}};
// a transfigured human: a grey, swollen, misshapen lump of a body with stubby limbs and a gaping face
function husk(K,s=1){const g=K.group(),C=0xb8b0b8,C2=0x9a929c;g.add(K.box(.45,.5,.4,C,0,.35,0),K.box(.3,.3,.3,C2,.1,.75,.05),K.box(.1,.08,.02,0x2a1a2a,.1,.72,.21),K.box(.12,.3,.12,C2,-.25,.3,0),K.box(.12,.35,.12,C2,.27,.2,.1),K.box(.14,.2,.14,C,-.1,.05,0),K.box(.14,.2,.14,C,.12,.05,0));g.traverse(m=>{if(m.isMesh)m.castShadow=true});g.scale.setScalar(s);return g}
// Soul Multiplicity (the card: two hands mashing bodies together into one lump): Mahito claps his hands; transfigured
// people drop beside him, he crushes them together between his palms into one swollen mass and hurls it - it bursts on
// the enemy
MV.mahito_soul=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,2.2);
 swing(K,me,[[0,REST],[.2,{aR:-1.4,aRz:-.7,aRf:-.6,aL:-1.4,aLz:.7,aLf:-.6,look:.1}],[.35,{aR:-1.4,aRz:-.2,aRf:-.4,aL:-1.4,aLz:.2,aLf:-.4}],[1.0,{aR:-1.3,aRz:-.45,aRf:-1.3,aL:-1.3,aLz:.45,aLf:-1.3,crouch:.1,lean:.1}],[1.4,{aR:-2.6,aRz:-.3,aRf:-.8,twist:.6,lean:-.2}],[1.6,{aR:-1.3,aRz:.3,aRf:-.1,twist:-.5,lean:.3},'out'],[2.0,REST]],{hold:.05,rate:22});
 const hs=[];K.at(.4,()=>{for(let i=0;i<3;i++){const h=husk(K,.8);const p=me.pos.clone().addScaledVector(f,.8).addScaledVector(side,(i-1)*.7);h.position.copy(p).setY(1.6);hs.push(h);K.add(h,(e)=>{if(h.userData.done)return false;if(e.t<.3)h.position.y=1.6*(1-ease(e.t/.3));return true})}});
 const ball=K.group();K.at(.95,()=>{hs.forEach(h=>{const a=h.position.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.3);h.position.lerpVectors(a,K.chest(me).addScaledVector(f,.5),k);h.scale.setScalar(.8*(1-k*.6));if(k>=1){h.userData.done=1;h.parent&&h.parent.remove(h);return false}return true})});
  K.at(.3,()=>{for(let i=0;i<7;i++){const b=K.box(.4,.35,.4,i%2?0xb8b0b8:0x9a929c,(Math.random()-.5)*.35,(Math.random()-.5)*.35,(Math.random()-.5)*.35);b.rotation.set(Math.random()*3,Math.random()*3,0);ball.add(b)}ball.add(K.box(.12,.1,.02,0x2a1a2a,0,.1,.3));ball.position.copy(K.chest(me)).addScaledVector(f,.5);K.add(ball,()=>!ball.userData.done)})});
 K.at(1.58,()=>{const a=ball.position.clone(),tg=K.chest(foe);K.add(K.group(),(e)=>{const k=clamp01(e.t/.3);ball.position.lerpVectors(a,tg,k);ball.position.y+=Math.sin(k*Math.PI)*.6;ball.rotation.x+=.3;if(k>=1){ball.userData.done=1;ball.parent&&ball.parent.remove(ball);return false}return true})});
 K.at(1.9,()=>{const p=K.chest(foe);K.impact(.2,3.4);K.knock(foe,1.8,.5,.4);for(let i=0;i<14;i++){const s=fxBox(K,.15,.15,.15,i%2?0xb8b0b8:0x9a929c,.95);s.position.copy(p);const v=K.V((Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4);K.add(s,(e,dt)=>{v.y-=8*dt;s.position.addScaledVector(v,dt);s.material.opacity=.95*(1-e.t/.8);return e.t<.8})}K.ring(p,0x8aa0c8,1,.3,.8)});return 1.9};
// Idle Transfiguration (the card: Mahito holding up a warped, transfigured body): he slips in close and lays his palm on
// the enemy - a blue-grey hand-shaped glow sinks in and the enemy's whole body twists and bulges out of shape before it
// snaps back
MV.mahito_idle=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,1.8);runTo(K,me,spotBy(K,me,foe,.95),.05,.25,1.3);K.hop(me,home,1.35,.3,.35);
 swing(K,me,[[0,REST],[.3,{aR:-1.55,aRz:-.1,aRf:-.1,lean:.2,look:-.1}],[1.1,{aR:-1.55,aRz:-.1,aRf:-.1,lean:.2}],[1.3,REST]],{hold:.05,rate:24});
 K.at(.4,()=>{const p=K.chest(foe);const h=glowBox(K,.3,.38,.02,0x8ab0e0,0,0,0,.85);h.position.copy(p).addScaledVector(f,-.15);h.lookAt(p.clone().addScaledVector(f,-1));K.add(h,(e)=>{h.material.opacity=.85*(1-e.t/.5);h.scale.setScalar(1+e.t);return e.t<.5});
  const o=foe.o,s0=o.scale.clone();K.add(K.group(),(e)=>{if(foe.o!==o)return false;const k=e.t<.9?Math.sin(e.t*9)*(1-e.t/.9):0;o.scale.set(s0.x*(1+k*.35),s0.y*(1-k*.25),s0.z*(1-k*.2));if(e.t>=.9){o.scale.copy(s0);return false}return true});K.impact(.12,2.2);K.knock(foe,.6,.1);K.flag(foe,'slow',1)});return .4};
// Polymorphic Body (the card: Mahito's ribbed, skeletal true form, long arms): his arm swells and stretches into a long
// ridged blade of soul-flesh; he swings it round in a wide arc through the enemy, then it shrinks back into an arm
// Mahito's final form - Instant Spirit Body of Distorted Killing (the card: vs Yuji at the end of Shibuya): a tall, pale
// grey body of hard muscle banded across the chest and belly with black rib-like stripes, blade ridges along the
// forearms, hair swept up and back in spikes, a long thin tail, stitches still across the face
F.mahito_final={height:2.0,build:K=>{const W1=0xe8eaf0,W2=0xd0d4de,W3=0xb8bcc8,BK=0x24242c,ST=0x4a4a5a;const {g,b}=person(K,{top:W1,pants:W1,sleeve:W1,cuff:W2,hand:W2,skin:W1,shoe:W3,hip:.92,legH:.9,neck:.76,eye:0x6a9ac8,eh:.03,brow:W3,browTilt:-.25,mouth:0x1a1a22,mw:.13,bw:.44,bd:.26,nose:W2});
 // a hard, lean, armoured torso: pecs, a sternum ridge, blocks of abdominal muscle
 b.body.add(K.box(.5,.34,.3,W1,0,.44,0),K.box(.36,.3,.26,W2,0,.12,.01));for(const sd of [-1,1]){b.body.add(K.box(.2,.13,.03,W1,sd*.11,.52,.157),K.box(.14,.14,.26,W2,sd*.29,.58,0));for(let i=0;i<3;i++)b.body.add(K.box(.075,.07,.02,W1,sd*.045,.3-i*.085,.145))}
 // the black bands that run like ribs from the breastbone round to the back, and down the spine
 for(let j=0;j<3;j++){const i=j*2,y=.56-i*.085;for(const sd of [-1,1]){const fr=K.box(.15-i*.01,.05,.014,BK,sd*(.075+i*.004),y-.03,.176);fr.rotation.z=sd*-.35;b.body.add(fr);const sdp=K.box(.014,.05,.24,BK,sd*.256,y-.07,0);sdp.rotation.x=.25;b.body.add(sdp);const bk=K.box(.17,.05,.014,BK,sd*.12,y-.05,-.156);bk.rotation.z=sd*.3;b.body.add(bk)}}
 b.body.add(K.box(.03,.44,.016,BK,0,.38,.176),K.box(.04,.5,.016,BK,0,.36,-.157));for(let i=0;i<6;i++)b.body.add(K.box(.07,.035,.04,W3,0,.6-i*.09,-.17));
 // arms: banded shoulders, ridged blades along the forearms, clawed fingers
 for(const a of [b.aL,b.aR])a.add(K.box(.16,.3,.16,W1,0,-.12,0),K.box(.165,.03,.165,BK,0,-.04,0),K.box(.165,.03,.165,BK,0,-.2,0));
 for(const fa of [b.aLf,b.aRf]){fa.add(K.box(.13,.3,.13,W1,0,-.17,0));for(let i=0;i<4;i++){const bl=K.box(.025,.17-i*.025,.13,W3,0,-.06-i*.09,-.1);bl.rotation.x=-.55;fa.add(bl)}for(let i=0;i<4;i++){const c=K.box(.022,.03,.08,W3,-.045+i*.03,-.36,.05);c.rotation.x=.7;fa.add(c)}}
 for(const l of [b.lL,b.lR]){l.add(K.box(.2,.03,.2,BK,0,-.12,0),K.box(.03,.3,.012,BK,0,-.3,.1))}
 // the face: stitch seams, a wide toothy grin, a heavy brow; hair swept up and back in pale blue-grey spikes
 const h=b.head;h.add(K.box(.2,.012,.012,ST,0,.18,.142),K.box(.012,.16,.012,ST,.06,.12,.143),K.box(.012,.1,.012,ST,-.08,.06,.143),K.box(.26,.03,.04,W3,0,.215,.13));for(let i=0;i<4;i++)h.add(K.box(.008,.02,.012,ST,.06+(i%2?.012:-.012),.08+i*.035,.144));
 for(let i=0;i<7;i++)h.add(K.box(.016,.022,.012,0xf4f4f0,-.054+i*.018,.075,.144));
 const H=K.group();H.add(K.box(.3,.05,.28,0x9aaac0,0,.305,-.01));for(let i=0;i<15;i++){const a=-1.5+(i%8)/7*3,row=i<8?0:1;H.add(strand(K,i%2?0xb8c4d8:0x8a9ab4,[[Math.sin(a)*.12,.3,.08-row*.12-Math.cos(a)*.03],[Math.sin(a)*.17,.42+row*.03,-.08-row*.1-Math.cos(a)*.08],[Math.sin(a)*.2,.5+row*.05,-.3-row*.08-Math.cos(a)*.06]],.055,.008))}b.hair=H;h.add(H);
 // a long tail: thick at the root, ridged, tapering to a point
 const tg=K.group();tg.position.set(0,0,-.14);b.body.add(tg);const tail=strand(K,W2,[[0,.0,0],[0,-.3,-.31],[.15,-.8,-.56],[.3,-.95,-.96],[.2,-.98,-1.36]],.08,.015);tg.add(tail);for(const [x,y,z] of [[0,-.2,-.36],[.07,-.55,-.58],[.2,-.86,-.86]]){const fn=K.box(.025,.1,.09,W3,x,y+.06,z+.14);tg.add(fn)}
 // the tail lifts off the floor (swinging up behind him) when he drops low, instead of sinking into it (stage3d flaps)
 (b.flaps=b.flaps||[]).push({g:tg,ax:'p',sg:1,len:1.06})
 g.userData.b=b;return g}};
// Polymorphic Body (the card: Mahito's final form facing Yuji): the first time, he crouches and slaps his hands
// together - his soul reshapes his body and he rises in his final form; then his arm swells into a long ridged blade
// of soul-flesh, sweeps round in a wide arc through the enemy and shrinks back
MV.mahito_body=(K,me,foe)=>{const f=fwd(K,me),first=me.fig!=='mahito_final',T=first?.8:0;hold(K,me,T+1.8);
 if(first){const o1=me.o;swing(K,me,[[0,REST],[.25,{crouch:.35,lean:.35,aR:-1.3,aRz:-.6,aRf:-.6,aL:-1.3,aLz:.6,aLf:-.6,look:-.3}],[.5,{crouch:.4,lean:.4,aR:-1.3,aRz:-.7,aRf:-.6,aL:-1.3,aLz:.7,aLf:-.6,look:-.35}]],{hold:.05,rate:24});
  K.at(.3,()=>{if(me.o!==o1)return;K.ring(K.chest(me),0xd8dce8,.5,.25,.8);K.impact(.05,1.2)});
  K.at(.55,()=>{if(me.o!==o1)return;K.setFig(me,'mahito_final');const c=K.chest(me);for(let i=0;i<12;i++){const s=fxBox(K,.22,.22,.22,i%2?0xd8dce4:0x9aa2b4,.8);const v=K.V((Math.random()-.5)*3,Math.random()*2.5,(Math.random()-.5)*3);s.position.copy(c);K.add(s,(e,dt)=>{v.y-=6*dt;s.position.addScaledVector(v,dt);s.material.opacity=.8*(1-e.t/.6);return e.t<.6})}K.ring(c,0xe8ecf4,1,.35,.9);K.impact(.12,2.4);K.dust(me.pos,10,.4,0x3a3a40,1.2);K.pose(me,{look:-.2,lean:-.1,aR:-.3,aRz:.5,aL:-.3,aLz:-.5},.25)})}
 K.at(T+.01,()=>{const o0=me.o;
  swing(K,me,[[0,REST],[.25,{aR:-1.0,aRz:.9,aRf:-.3,twist:.6,look:-.1,crouch:.1}],[.7,{aR:-1.1,aRz:1.0,aRf:-.2,twist:.7,crouch:.15}],[.88,{aR:-1.4,aRz:-1.0,aRf:0,twist:-.7,lean:.25},'out'],[1.5,REST]],{hold:.05,rate:24});
  const bl=K.group();for(let i=0;i<6;i++){const s=K.box(.16-i*.015,.22,.16-i*.012,i%2?0xe8eaf0:0xc8ccd6,0,-i*.2,0);bl.add(s);bl.add(K.box(.04,.1,.2-i*.02,0x9aa2b4,.08,-i*.2,0))}bl.traverse(m=>{if(m.isMesh)m.castShadow=false});
  K.at(.25,()=>{if(me.o!==o0)return;me.b.aRf.add(bl);bl.position.set(0,-.4,0);bl.scale.set(1,.01,1);K.add(K.group(),(e)=>{if(!bl.parent)return false;bl.scale.y=e.t<.4?Math.max(.01,ease(e.t/.4)*1.6):e.t>1.0?Math.max(.01,1.6*(1-(e.t-1.0)/.3)):1.6;if(e.t>1.3){bl.parent.remove(bl);return false}return true})});
  K.at(.9,()=>{const p=K.chest(foe);slash(K,p,f,-.2,0xe0e6f0,2.4,.35,.13);K.impact(.18,3);K.knock(foe,1.8,.4,.4);for(let i=0;i<8;i++)spray(K,p,0x8a1a2a,1)})});
 return T+.9};

S3.wins=S3.wins||{};
S3.wins.sukuna=(K,me)=>{fingers(K,me,true);K.pose(me,{aR:-1.9,aRz:-.4,aRf:-2.2,aL:-.2,aLz:-.6,aLf:-1.6,look:-.25,lean:-.1,twist:.2})};
S3.wins.curse=(K,me)=>{K.pose(me,{aR:-1.2,aRz:1.0,aL:-1.2,aLz:-1.0,look:-.4,lean:-.15})};
S3.wins.mahito=(K,me)=>{K.pose(me,{aR:-2.4,aRz:.9,aRf:-.2,aL:-2.4,aLz:-.9,aLf:-.2,look:-.2,lean:-.12})};

// ---------- grounds ----------
// Malevolent Shrine: a black sky with a low blood-red band, a shallow sheet of dark water over the floor (glossy,
// rippling), bones and skulls scattered in it, the shrine standing far behind with its reflection
// lit brighter (the owner 12-14 polish pass: the arena was 86% black and Gojo/Sukuna vanished in it): a blood-red pool under a
// dim red sky, same layout as before (the owner preferred this shrine over the redraw)
G.malshrine=K=>{const T=K.T,r=K.rnd;K.floor(.04);K.bg(0x1c0a0c);K.sun(0xffc0a8,.9,[-3,10,4]);K.hemi(0xb05454,0x2a1010,.95);
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0x2a1214));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);
 const water=new T.Mesh(new T.PlaneGeometry(60,60),new T.MeshLambertMaterial({color:0x3c1216,transparent:true,opacity:.92}));water.rotation.x=-Math.PI/2;water.position.y=-.02;water.receiveShadow=true;K.world(water);
 {const c=[];for(let i=0;i<60;i++){const x=-14+r()*24,z=-16+r()*32;if(Math.abs(x)<2.5&&Math.abs(z)<6)continue;const L=.4+r()*.3,col=[0xe0d8c8,0xc8c0b0,0xd8d0c0][Math.floor(r()*3)];if(r()<.5)c.push([L,.07,.08,col,x,.03,z],[.13,.1,.15,col,x-L/2,.04,z],[.13,.1,.15,col,x+L/2,.04,z]);else c.push([.08,.07,L,col,x,.03,z],[.15,.1,.13,col,x,.04,z-L/2],[.15,.1,.13,col,x,.04,z+L/2])}K.scatter(c)}
 const sh=shrineBuild(K,1.1);sh.position.set(-8.5,0,-8.5);sh.rotation.y=Math.PI/4;K.world(sh);const rf=shrineBuild(K,1.1);rf.scale.y=-1.1;rf.position.set(-8.5,-.05,-8.5);rf.rotation.y=Math.PI/4;rf.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.transparent=true;m.material.opacity=.25;m.castShadow=false}});K.world(rf);
 // heaps of skulls and bones round the shrine, cow skulls with horns, ribcages and bones standing out of the water
 /* skulls: a cranium, a narrower jaw under the face, two dark eye sockets and a nose hole on the face turned toward the viewer */
 const skull=(c,x,y,z,sz,col,fx)=>{const D=0x2a1a1a;c.push([sz,sz*.8,sz*.95,col,x,y+sz*.45,z]);if(fx){c.push([sz*.4,sz*.26,sz*.7,col,x+sz*.32,y+sz*.08,z],[.02,sz*.2,sz*.22,D,x+sz*.5+.011,y+sz*.52,z-sz*.22],[.02,sz*.2,sz*.22,D,x+sz*.5+.011,y+sz*.52,z+sz*.22],[.02,sz*.12,sz*.1,D,x+sz*.5+.011,y+sz*.3,z])}else{c.push([sz*.7,sz*.26,sz*.4,col,x,y+sz*.08,z+sz*.3],[sz*.22,sz*.2,.02,D,x-sz*.22,y+sz*.52,z+sz*.475+.011],[sz*.22,sz*.2,.02,D,x+sz*.22,y+sz*.52,z+sz*.475+.011],[sz*.1,sz*.12,.02,D,x,y+sz*.3,z+sz*.475+.011])}};
 {const c=[],BN=[0xe8e0d0,0xd8d0c0,0xc8bea8];for(const [cx,cz,n,Rm] of [[-6.5,4.5,40,1.1],[4.5,-7,46,1.2],[-9.5,-1,30,.9]])for(let i=0;i<n;i++){const a=r()*6.28,R=Math.sqrt(r())*Rm,top=(Rm-R)*.75,y=top*Math.sqrt(r());skull(c,cx+Math.cos(a)*R,y,cz+Math.sin(a)*R,.26+r()*.12,BN[i%3],r()<.5)}K.scatter(c)}
 {const c=[],BN=[0xe8e0d0,0xd8d0c0,0xc8bea8];for(let k=0;k<5;k++){const cx=-8.5+Math.cos(k*1.25+.6)*5,cz=-8.5+Math.sin(k*1.25+.6)*5;for(let i=0;i<80;i++){const a=r()*6.28,R=Math.sqrt(r())*1.5,top=(1.5-R)*.75,y=top*Math.sqrt(r());const sz=.26+r()*.12,x=cx+Math.cos(a)*R,z=cz+Math.sin(a)*R;skull(c,x,y,z,sz,BN[i%3],r()<.5)}}
  K.scatter(c)}
 for(const [x,z,ry] of [[-6,-9,.4],[-9,4,1.2],[2,-10,-.6],[-4,9,2]]){const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;K.world(g);g.add(K.box(.08,.08,2.2,0xd8d0c0,0,.5,0));for(let i=0;i<6;i++){for(const sd of [-1,1]){const rb=K.box(.07,1.1-Math.abs(i-2.5)*.12,.07,0xe8e0d0,sd*.35,.5,-.9+i*.36);rb.rotation.z=sd*.35;g.add(rb)}}}
 for(const [x,z] of [[-7,-4],[-3,-12],[-10,8],[1,7]]){const g=K.group();g.position.set(x,0,z);g.rotation.y=r()*3;K.world(g);g.add(K.box(.5,.42,.6,0xe8e0d0,0,.2,0),K.box(.12,.1,.05,0x1a1010,.12,.28,.3),K.box(.12,.1,.05,0x1a1010,-.12,.28,.3));for(const sd of [-1,1]){const h=K.box(.1,.1,.7,0xd8ccb0,sd*.4,.4,0);h.rotation.y=sd*.9;h.rotation.x=-.5;g.add(h)}}
 // dark stone pillars standing in the water, faint teal glow where the water catches the light
 for(const [x,z,h] of [[-16,-2,7],[-4,-18,8],[-20,-10,9],[-9,-20,6]]){K.world(K.box(.9,h,.9,0x1e1416,x,h/2,z));K.world(K.box(1.2,.4,1.2,0x2a1a1c,x,h,z))}
 // the sky: a dark red veil with darker vein lines running through it
 for(let i=0;i<14;i++){const v=glowBox(K,.25,6+r()*8,.2,0x3a0408,0,0,0,.8);v.position.set(-38+r()*10,14+r()*10,-38+r()*10);v.rotation.set(0,Math.PI/4,(r()-.5)*1.6);v.castShadow=false;K.world(v)}
 // slow red embers drifting up off the water, swaying as they rise (added outside the static world so they move)
 {const ms=[];for(let i=0;i<24;i++){const m=glowBox(K,.06,.06,.06,0xe8303a,0,0,0,.7);m.position.set(-12+r()*18,r()*5,-12+r()*22);m.castShadow=false;m.userData.p=r()*6.28;ms.push(m);K.ambient(m,()=>{})}
  K.ambient(null,(t,dt)=>{for(const m of ms){m.position.y+=dt*.25;m.position.x+=Math.sin(t*.8+m.userData.p)*dt*.12;m.rotation.y+=dt*.6;if(m.position.y>6)m.position.y=0}})}
 // red horizon band and black sky
 for(let i=0;i<5;i++){const b=K.box(200,2.5,2,[0x5a0a10,0x7a121a,0x9a1a22,0x6a0e14,0x3a080c][i],0,6+i*2.5,0);b.material=K.BM([0x5a0a10,0x7a121a,0x9a1a22,0x6a0e14,0x3a080c][i],1);b.position.set(-60,4+i*2.5,-60);b.rotation.y=Math.PI/4;b.castShadow=false;K.world(b)}
 // ripples on the water: a drop lands, then three thin concentric rings spread out from that spot and fade,
 // the next ring following the first, then the set starts again somewhere else (added outside the static world so they move)
 {const sets=[],geo=new T.RingGeometry(.9,1,48);
  const place=g=>{g.position.set(-12+Math.random()*17,.014,-12+Math.random()*24);if(Math.abs(g.position.x)<2.5&&Math.abs(g.position.z)<5)g.position.x-=5};
  for(let i=0;i<12;i++){const g=new T.Group(),rings=[];for(let j=0;j<3;j++){const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:j?0xc07076:0xf0b4b8,transparent:true,opacity:0,depthWrite:false}));m.rotation.x=-Math.PI/2;g.add(m);rings.push(m)}
   const drop=new T.Mesh(new T.CylinderGeometry(.05,.05,.12,6),new T.MeshBasicMaterial({color:0xe0a0a4,transparent:true,opacity:0}));g.add(drop);
   g.userData={t:r()*3,L:2.6+r()*1.2,rings,drop};place(g);sets.push(g);K.ambient(g,()=>{})}
  K.ambient(null,(t,dt)=>{for(const g of sets){const u=g.userData;u.t+=dt;if(u.t>u.L+.6){u.t=0;place(g)}
   const dk=u.t/.22;u.drop.material.opacity=dk<1?.8:Math.max(0,.8-(dk-1)*4);u.drop.position.y=dk<1?.12:.06;u.drop.scale.y=dk<1?1:Math.max(.01,1.6-dk*.6);
   u.rings.forEach((m,j)=>{const k=(u.t-.18-j*.38)/u.L;if(k<0||k>1){m.material.opacity=0;return}const e=1-Math.pow(1-k,2.2);m.scale.setScalar(.06+e*(1.7-j*.3));m.material.opacity=(j?.6:.85)*(1-k)*Math.min(1,k*10)})}})}
};

// Shibuya, the night of the incident: a wide station crossing with zebra stripes, tall buildings with lit windows and big
// screens (images only), the elevated line, a stranded bus and taxi, and the black Curtain dome closing the sky overhead
G.shibuya=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x0c0c14);K.sun(0xb0b8d8,.6,[-4,10,3]);K.hemi(0x6a6a88,0x2a2628,.9);
 const far=new T.Mesh(new T.PlaneGeometry(140,140),K.M(0x2a2a2e));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);K.world(K.box(30,.3,34,0x34343a,-4,-.15,0));
 {const c=[];for(let i=0;i<14;i++)c.push([.6,.012,5,0xe8e8e8,-4+i*1.0,.012,-7],[.6,.012,5,0xe8e8e8,-4+i*1.0,.012,7]);for(let i=0;i<300;i++){const s=.2+r()*.4;c.push([s,.015,s,[0x34343a,0x2e2e34,0x3a3a40][Math.floor(r()*3)],-14+r()*24,.008,-16+r()*32])}K.scatter(c)}
 const bld=(x,z,w,d,h,col)=>{const g=K.group();g.position.set(x,0,z);K.world(g);g.add(K.box(w,h,d,col,0,h/2,0));const fl=Math.floor(h/3.4);for(let f=0;f<fl;f++)for(let i=0;i<Math.floor(d/1.4);i++){const lit=r()<.45;g.add(K.box(.06,1.4,.9,lit?0xf0e0b0:0x1a1a24,w/2+.03,f*3.4+2,-d/2+.8+i*1.4))}return g};
 bld(-11.6,-10,6,8,30,0x3a3a44);bld(-11.6,1,6,9,24,0x44444e);bld(-11.6,11,6,8,36,0x34343c);bld(-4,-17,10,6,26,0x3e3e48);
 {const s=K.group();s.position.set(-8.5,14,1);K.world(s);s.add(K.box(.3,7,8,0x1a1a20,0,0,0),glowBox(K,.05,6.4,7.4,0x3a6ab8,.18,0,0,.85),glowBox(K,.05,2.2,3,0xe85a8a,.2,1,1.6,.8),glowBox(K,.05,1.4,2.4,0xf0d060,.2,-1.6,-1.8,.8))}
 {const g=K.group();g.position.set(-6,0,-12);K.world(g);g.add(K.box(30,1,3,0x5a5a62,0,6,0));for(let i=0;i<5;i++)g.add(K.box(1,6,1,0x4a4a52,-12+i*6,3,0))}
 /* a city bus left slewed across the far lane with its lights still on, and a taxi with its roof lamp lit */
 {const c=K.group();c.position.set(-4.6,0,-13.2);c.rotation.y=.34;K.world(c);c.add(K.box(2.4,2.3,9.4,0xe8eaf0,0,1.6,0),K.box(2.42,.5,9.42,0xb8283a,0,.95,0),K.box(2.2,.16,8.6,0xc8ccd6,0,2.82,0),K.box(2.3,.3,9.2,0x1e2026,0,.36,0));for(let i=0;i<6;i++)c.add(glowBox(K,2.44,.86,1.24,i%3===1?0x6a7488:0xf4ecc8,0,2.0,-3.6+i*1.42,.9));c.add(K.box(2.1,1.2,.05,0x1c2430,0,1.85,4.71),glowBox(K,1.5,.26,.06,0xffb040,0,2.6,4.72,.95));for(const s of [-1,1])c.add(glowBox(K,.34,.2,.06,0xfff4d0,s*.85,.75,4.73,.95));
  for(const z of [3.1,-2.6])for(const s of [-1,1]){const w=K.cyl(.48,.48,.28,0x121214,s*1.08,.48,z,16);w.rotation.z=Math.PI/2;c.add(w)}}
 {const c=K.group();c.position.set(-4.7,0,10.8);c.rotation.y=.4;K.world(c);const Y=0x1c2a26;c.add(K.box(1.7,.55,4.5,Y,0,.58,0),K.box(1.68,.16,1.1,Y,0,.9,1.55),K.box(1.68,.2,.8,Y,0,.92,-1.8),K.box(1.44,.5,1.9,0x26323c,0,1.14,-.2),K.box(1.4,.08,1.7,Y,0,1.42,-.2),K.box(1.72,.12,4.52,0xe8b030,0,.62,0),glowBox(K,.5,.18,.22,0x9affb0,0,1.56,-.2,.95));for(const s of [-1,1])c.add(glowBox(K,.3,.14,.04,0xfff4d0,s*.6,.68,2.27,.9),glowBox(K,.3,.12,.04,0xff4a3a,s*.6,.72,-2.27,.9));for(const z of [1.45,-1.4])for(const s of [-1,1]){const w=K.cyl(.31,.31,.2,0x121214,s*.78,.31,z,14);w.rotation.z=Math.PI/2;c.add(w)}}
 for(const z of [-9,-2,5,12]){const g=K.group();g.position.set(-8,0,z);K.world(g);g.add(K.cyl(.08,.1,5.5,0x3a3a42,0,2.75,0,8),K.box(1.2,.08,.08,0x3a3a42,.6,5.5,0),glowBox(K,.4,.12,.3,0xf0f0ff,1.1,5.4,0,.85))}
 /* both pavements: kerbs, tiled walks, steel guardrails, shop fronts lit at street level on the far side, coin lockers, traffic lights at the crossings, bicycles, a bus stop; centre and lane lines on the road */
 {const pv=[];const walk=(x0,x1,z0,z1)=>{for(let x=x0;x<x1;x+=.5)for(let z=z0;z<z1;z+=.5)pv.push([.48,.08,.48,(Math.floor(x*2)+Math.floor(z*2))%2?0x5a5a62:0x52525a,x+.25,.04,z+.25])};walk(-8.6,-6.4,-16,16);walk(6.6,10,-22,10);K.scatter(pv);
  for(const x of [-6.35,6.55])K.world(K.box(.18,.16,40,0x6a6a72,x,.08,-3));
  const ln=[];for(let z=-16;z<12;z+=2.2){if(Math.abs(z+7)<3.2||Math.abs(z-7)<3.2)continue;ln.push([.12,.012,1.2,0xe8e8e8,.1,.014,z])}for(let z=-16;z<14;z+=.1){if(Math.abs(z+7)<2.6||Math.abs(z-7)<2.6)continue;ln.push([.1,.012,.08,0xe8c040,-3.2,.014,z])}K.scatter(ln);
  const rail=(x,z0,z1)=>{for(let z=z0;z<=z1;z+=1.6)K.world(K.box(.06,.8,.06,0xb8bcc4,x,.4,z));K.world(K.box(.04,.22,z1-z0,0xd8dce4,x,.66,(z0+z1)/2))};rail(-6.55,-16,-10.2);rail(-6.55,-3.8,3.8);rail(-6.55,10.2,15);rail(6.75,-20,-10.2);rail(6.75,-3.8,3);
  for(const [z,c] of [[-13,0xf0d8a0],[-8.6,0xa0d8f0],[-4.2,0xf0b0c8],[2,0xf0e0b0],[6.4,0xc0f0c0],[12.4,0xf0c890]]){const sf=glowBox(K,.05,2.4,3.0,c,-8.53,1.4,z,.6);K.world(sf);K.world(K.box(.5,.3,3.2,0x2a2a32,-8.3,2.75,z))}
  for(const [x,z,ry] of [[-8,-1.2,0],[-8,-.4,0],[9.5,-14,Math.PI],[9.5,-13.2,Math.PI]]){const v=K.group();v.position.set(x,0,z);v.rotation.y=ry;K.world(v);/* station coin lockers: a steel bank of little orange doors, each with its lamp */v.add(K.box(.6,1.75,.78,0x9aa0aa,0,.88,0),K.box(.64,.12,.82,0x3a3e48,0,1.8,0));for(let a=0;a<4;a++)for(let b=0;b<2;b++)v.add(K.box(.03,.36,.33,0xd8783a,.31,.32+a*.4,-.19+b*.38),glowBox(K,.03,.05,.05,(a*2+b)%3?0x6aff9a:0xff5a4a,.33,.42+a*.4,-.1+b*.38,.95))}
  for(const [x,z,ry] of [[-6.9,-10.2,Math.PI/2],[-6.9,3.9,Math.PI/2],[7.1,-10.2,-Math.PI/2],[7.1,3.4,-Math.PI/2]]){const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;K.world(g);g.add(K.cyl(.07,.08,3.6,0x8a8c92,0,1.8,0,8),K.box(.3,.9,.3,0x2a2a30,0,3.4,.2),glowBox(K,.2,.2,.04,0x40e070,0,3.12,.36,.9),K.box(.22,.22,.04,0x3a1414,0,3.4,.36),K.box(.22,.22,.04,0x3a3014,0,3.68,.36))}
  for(const z of [7.2,7.9,8.6]){const b=K.group();b.position.set(-7.8,0,z);b.rotation.y=Math.PI/2;K.world(b);for(const sd of [-.45,.45]){const w=K.cyl(.3,.3,.04,0x1a1a1a,sd,.3,0,10);w.rotation.x=Math.PI/2;w.rotation.y=Math.PI/2;b.add(w)}b.add(K.box(.9,.04,.04,0x8a2a2a,0,.55,0),K.box(.04,.4,.04,0x8a2a2a,-.15,.55,0),K.box(.3,.04,.12,0x1a1a1a,-.15,.76,0))}
  const bs=K.group();bs.position.set(8,0,-4.8);K.world(bs);bs.add(K.cyl(.05,.05,2.4,0x8a8c92,0,1.2,0,8),K.cyl(.32,.32,.05,0xe8e8e8,0,2.4,0,12).rotateX(Math.PI/2),K.box(.06,.9,1.4,0x2a3a6a,-.4,1.3,.9),K.box(1.2,.06,2.6,0x8a8c92,-.4,2.4,.9))}
 const dome=new T.Mesh(new T.SphereGeometry(70,24,12,0,Math.PI*2,0,Math.PI/2),K.BM(0x05050a,.55));dome.material.side=T.BackSide;dome.material.depthWrite=false;dome.castShadow=false;dome.position.set(-10,0,0);K.world(dome);K.fog(0x0c0c14,40,90)};
S3.groundFor=Object.assign(S3.groundFor||{},{'Ryomen Sukuna':'malshrine','Cursed Spirit':'shibuya','Mahito':'shibuya'});
S3.meta=Object.assign(S3.meta||{},{dismantle:{d:.42,len:1.4},cleave:{d:.8,len:1.7},fuga:{d:1.7,len:2.4,k:'big'},shrine:{d:2.4,len:3.2,k:'big'},curse_miasma:{d:1.1,len:1.8},curse_bite:{d:.62,len:1.6},curse_veil:{d:.8,len:1.4,k:'quick'},mahito_soul:{d:1.9,len:2.2,k:'big'},mahito_idle:{d:.4,len:1.8},mahito_body:{d:1.7,len:2.6}});
S3.skn={shrineBuild};
})();
