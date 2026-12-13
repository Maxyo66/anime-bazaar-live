// Vegeta on the pixel stage: his figure (base and his four forms), the friends who come in for their cards (Future
// Trunks, Bulma, Nappa, Cabba), and one staged move per card. Every move is its own animation.
// Look checked against the anime (dragonball.fandom.com appearance notes): Android/Cell-arc outfit, navy bodysuit under
// white armor with yellow shoulder straps, white gloves, white boots with yellow-striped tips; black hair spiking
// straight up with a sharp widow's peak. Cabba: dark blue undersuit, silver and yellow chest armor, dark hair swept to
// the side. No text, no full-screen flashes; energy moves light the stage in their colour.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx)return;const F=S3.figs,MV=S3.moves,human=S3.human;
const {side,summon,legs,friend,kiBall,beam,aimAt,ghost,spike,ADD,lerp,clamp01,ease}=S3.fx;
const SKIN=0xf1d1b4,NAVY=0x1f2a6b,WH=0xf2f2ee,YEL=0xe6c03a;
// fx boxes that glow (no shadows: a lit shape casting a dark shadow reads as a stick on the ground)
const fxBox=(K,w,h,d,c,o=1)=>{const m=K.box(w,h,d,c);m.material=K.BM(c,o);m.castShadow=false;return m};

// ---------- figures ----------
// arms with elbows: upper arm, forearm (pose keys aLf/aRf), glove
function elbowArms(K,b,skin,glove,len=.56){const up=len*.5;for(const [a,k] of [[b.aL,'aLf'],[b.aR,'aRf']]){a.clear();a.add(K.box(.14,up+.02,.16,skin,0,-up/2,0));
 const fo=K.group();fo.position.y=-up;fo.add(K.box(.135,up,.155,skin,0,-up/2,0),K.box(.155,up*.5,.17,glove,0,-up*.72,0),K.box(.13,.12,.15,glove,0,-up-.06,0));fo.userData.len=up+.08;a.add(fo);b[k]=fo}}
// Vegeta's hair: a dense flame of spikes standing straight up and back, with a sharp widow's peak at the front
const HAIR_V=[[0,.36,-.02,0,1,-.08,.52,.12],[-.1,.35,-.02,-.22,1,-.12,.46,.1],[.1,.35,-.02,.22,1,-.12,.46,.1],[-.15,.3,-.04,-.45,1,-.2,.38,.09],[.15,.3,-.04,.45,1,-.2,.38,.09],
 [0,.33,-.12,0,1,-.55,.44,.11],[-.08,.3,-.13,-.28,1,-.6,.36,.09],[.08,.3,-.13,.28,1,-.6,.36,.09],[0,.34,.15,0,-1,.3,.12,.05]];
function vegBuild(K,hairCol,eye,o={}){const bulk=o.bulk||1;const {g,b}=human(K,{hip:.78,leg:NAVY,shoe:WH,lw:.16,ld:.19,lx:.1,arm:SKIN,aw:.14*bulk,al:.54,sx:.31*bulk,sy:.6,neck:.8});
 for(const l of [b.lL,b.lR])l.add(K.box(.19,.24,.22,WH,0,-.62,.01),K.box(.19,.06,.1,YEL,0,-.7,.09));
 // torso built so no two faces share a plane (coplanar faces flicker): navy suit at the waist and over the shoulders,
 // white chest plate (narrower than the shoulders so the arms never cut into it), grey ab band, yellow straps running
 // over each shoulder from the front of the plate to the back
 const GR=0xcfcfc8,bw=bulk;
 b.body.add(K.box(.4*bw,.38,.24,NAVY,0,.19,0),K.box(.42*bw,.1,.27,GR,0,.33,0),K.box(.45*bw,.3,.29,WH,0,.52,0),K.box(.43*bw,.1,.22,NAVY,0,.685,0),K.box(.15,.1,.15,NAVY,0,.77,0),
  K.box(.02,.15,.012,0xdadad3,0,.53,.15),K.box(.15*bw,.05,.012,GR,-.08*bw,.405,.141),K.box(.15*bw,.05,.012,GR,.08*bw,.405,.141));
 for(const x of [-.13*bw,.13*bw])b.body.add(K.box(.075,.04,.33,YEL,x,.752,0),K.box(.075,.11,.02,YEL,x,.665,.158),K.box(.075,.11,.02,YEL,x,.665,-.158));
 elbowArms(K,b,SKIN,WH);if(bulk>1)for(const a of [b.aL,b.aR])a.scale.set(bulk,1,bulk);
 b.head.add(K.box(.29,.31,.28,SKIN,0,.15,0),K.box(.065,.03,.02,eye,-.065,.18,.145),K.box(.065,.03,.02,eye,.065,.18,.145),K.box(.08,.02,.02,0x3a2a22,-.065,.215,.146),K.box(.08,.02,.02,0x3a2a22,.065,.215,.146),K.box(.07,.015,.02,0x6a3b20,0,.07,.145),K.box(.03,.07,.05,SKIN,-.155,.16,0),K.box(.03,.07,.05,SKIN,.155,.16,0),K.box(.03,.04,.03,0xe2bfa0,0,.13,.15));
 b.hair=K.group(K.box(.31,.12,.31,hairCol,0,.35,-.01),K.box(.31,.22,.1,hairCol,0,.24,-.12),K.box(.04,.14,.26,hairCol,-.15,.28,-.03),K.box(.04,.14,.26,hairCol,.15,.28,-.03),K.box(.3,.05,.05,hairCol,0,.315,.135));
 for(const h of HAIR_V)b.hair.add(spike(K,hairCol,h));if(o.hairScale)b.hair.scale.setScalar(o.hairScale);b.head.add(b.hair);
 // the scouter he clips over his left eye for the Scouter card (hidden otherwise)
 b.scouter=K.group(K.box(.14,.11,.02,0x3cff7a,.075,.19,.16),K.box(.04,.12,.06,0xd8d8d0,.16,.17,.05),K.box(.02,.02,.12,0xd8d8d0,.14,.22,.1));b.scouter.children[0].material=K.BM(0x3cff7a,.75);b.scouter.visible=false;b.head.add(b.scouter);
 if(o.majin){const M=0x14080c;for(const [x,y,h,r] of [[-.045,.255,.06,0],[.045,.255,.06,0],[-.022,.262,.05,.5],[.022,.262,.05,-.5]]){const m=K.box(.014,h,.01,M,x,y,.146);m.rotation.z=r;b.head.add(m)}}
 if(o.aura){b.halo=K.glow(.45,o.aura,.12);b.halo.scale.set(.78,1.35,.78);b.halo.position.y=.05;b.body.add(b.halo)}if(o.bulk>1)b.body.scale.set(1,1.03,1.08);return g}
const flick=(op,sp=9)=>(f,t)=>{if(f.b.halo)f.b.halo.material.opacity=op+Math.sin(t*sp)*.03};
F.vegeta={height:1.64,build:K=>vegBuild(K,0x141418,0x16161c)};
F.vegeta_super={height:1.7,idle:flick(.1),build:K=>vegBuild(K,0xf6d33c,0x2fb7a8,{bulk:1.14,aura:0xffe27a,hairScale:1.08})};
F.vegeta_blue={height:1.68,idle:flick(.13,12),build:K=>vegBuild(K,0x2a5fe8,0x3a7aff,{aura:0x3a7aff,hairScale:1.05})};
F.vegeta_majin={height:1.68,idle:flick(.1,7),build:K=>vegBuild(K,0xf6d33c,0x2fb7a8,{majin:true,aura:0xffd84a,hairScale:1.06})};
F.vegeta_ego={height:1.7,idle:flick(.14,6),build:K=>vegBuild(K,0x9b3fd0,0xc04ad8,{bulk:1.1,aura:0x9b3fd0,hairScale:1.06})};
// Future Trunks (Android arc): lavender hair, blue Capsule Corp jacket over a black tank top, grey trousers, sword on his back
F.trunks={height:1.74,build:K=>{const J=0x3a5fb8;const {g,b}=human(K,{hip:.84,leg:0x6a6a72,shoe:0xc8a040,lw:.16,ld:.19,lx:.11,arm:J,aw:.14,al:.56,sx:.32,sy:.62,neck:.86});
 b.body.add(K.box(.48,.66,.29,J,0,.35,0),K.box(.2,.3,.02,0x141418,0,.5,.15),K.box(.5,.06,.3,0x2a2a2e,0,.04,0));
 const sword=K.group(K.box(.09,.8,.04,0xdfe4ee,0,.4,0),K.box(.2,.06,.08,0xb08a3a,0,0,0),K.box(.07,.2,.07,0x4a3020,0,-.11,0));sword.position.set(.12,.5,-.18);sword.rotation.z=-.5;b.body.add(sword);b.sword=sword;
 b.head.add(K.box(.29,.31,.28,SKIN,0,.15,0),K.box(.32,.16,.32,0xb8a0d8,0,.31,-.01),K.box(.33,.26,.1,0xb8a0d8,0,.18,-.13),K.box(.05,.22,.25,0xb8a0d8,-.16,.18,0),K.box(.05,.22,.25,0xb8a0d8,.16,.18,0),K.box(.26,.08,.05,0xb8a0d8,0,.27,.14),
  K.box(.06,.03,.02,0x3a5fb8,-.065,.18,.145),K.box(.06,.03,.02,0x3a5fb8,.065,.18,.145));return g}};
// Bulma: short teal-blue hair, red top, dark trousers
F.bulma={height:1.6,build:K=>{const {g,b}=human(K,{hip:.76,leg:0x2a3048,shoe:0xe8e8e8,lw:.13,ld:.16,lx:.09,arm:SKIN,aw:.11,al:.5,sx:.27,sy:.56,neck:.78});
 b.body.add(K.box(.4,.58,.26,0xd8343a,0,.32,0),K.box(.42,.06,.28,0x2a3048,0,.04,0));
 b.head.add(K.box(.28,.3,.27,SKIN,0,.15,0),K.box(.31,.14,.31,0x2fb8c8,0,.3,-.01),K.box(.32,.24,.09,0x2fb8c8,0,.18,-.12),K.box(.05,.2,.24,0x2fb8c8,-.15,.17,0),K.box(.05,.2,.24,0x2fb8c8,.15,.17,0),
  K.box(.06,.035,.02,0x2a6ab8,-.065,.18,.14),K.box(.06,.035,.02,0x2a6ab8,.065,.18,.14));return g}};
// Nappa: huge, bald, black moustache, dark armor with big shoulder pads over a dark navy suit, bare arms
F.nappa={height:2.15,build:K=>{const AR=0x2e4a3a,SU=0x1b2a3a;const {g,b}=human(K,{hip:.98,leg:SU,shoe:0xe8e8e0,lw:.22,ld:.25,lx:.15,arm:SKIN,aw:.2,al:.66,sx:.44,sy:.76,neck:1.0,hand:0xe8e8e0});
 b.body.add(K.box(.72,.8,.42,SU,0,.4,0),K.box(.78,.5,.46,AR,0,.52,0),K.box(.3,.14,.5,AR,-.44,.78,0),K.box(.3,.14,.5,AR,.44,.78,0));
 b.head.add(K.box(.34,.36,.33,0xe6b88a,0,.18,0),K.box(.22,.06,.04,0x1e1e1e,0,.08,.17),K.box(.05,.1,.04,0x1e1e1e,-.1,.03,.17),K.box(.05,.1,.04,0x1e1e1e,.1,.03,.17),
  K.box(.08,.035,.02,0x141414,-.08,.21,.17),K.box(.08,.035,.02,0x141414,.08,.21,.17),K.box(.1,.025,.02,0x1e1e1e,-.08,.25,.17),K.box(.1,.025,.02,0x1e1e1e,.08,.25,.17));return g}};
// Cabba: Universe 6 Sadala Defense Force: dark blue undersuit, silver and yellow chest armor, dark hair swept to one side
F.cabba={height:1.62,build:K=>{const U=0x1c2a5a,SIL=0xc8ccd2,Y=0xe2b83a;const {g,b}=human(K,{hip:.78,leg:U,shoe:SIL,lw:.15,ld:.18,lx:.1,arm:U,aw:.13,al:.52,sx:.3,sy:.58,neck:.8,hand:SKIN});
 b.body.add(K.box(.44,.6,.27,U,0,.32,0),K.box(.48,.32,.3,SIL,0,.46,0),K.box(.5,.08,.31,Y,0,.3,0),K.box(.18,.1,.31,Y,0,.58,0));
 b.head.add(K.box(.28,.3,.27,SKIN,0,.15,0),K.box(.3,.12,.3,0x141418,0,.32,0),K.box(.31,.22,.08,0x141418,0,.2,-.12),K.box(.22,.1,.06,0x141418,-.06,.27,.14),
  K.box(.06,.03,.02,0x16161c,-.065,.18,.14),K.box(.06,.03,.02,0x16161c,.065,.18,.14));
 for(const h of [[-.1,.36,0,-.9,.6,0,.3,.08],[.05,.38,0,-.6,.8,-.2,.28,.08],[.12,.32,-.04,-.2,1,-.4,.24,.07]])b.head.add(spike(K,0x141418,h));return g}};
S3.fighterFor.vegeta='vegeta';

// ---------- moves ----------
// transformation helper: first use swaps the model inside a rising aura; already in that form = a flare in its colour
function transform(K,me,fig,col,rim,flare){if(me.fig!==fig){K.pose(me,{aL:.3,aR:.3,aLz:-.6,aRz:.6,aLf:-.4,aRf:-.4,crouch:.16,lean:-.15},1.3);K.aura(me,1.5,1.4,col,rim);
  K.at(.75,()=>{K.setFig(me,fig);K.impact(.1,1.6);K.flatRing(me.pos.clone().setY(.17),col,3,.6,.55);K.dust(me.pos,10,.26)});return true}
 flare();return false}
// Battle-Worn Armor: Vegeta takes the hit standing, arms crossed in a guard; chips of his white armor crack off and
// tumble to the ground while a pale shimmer hardens over him.
MV.battle_scars=(K,me)=>{S3.tj.body(K,me,[[.2,{lL:-.15,lR:.15}],[1.0,{lL:-.15,lR:.15}],[1.3,{}]],{own:true});K.pose(me,{aL:-1.3,aR:-1.3,aLz:.9,aRz:-.9,aLf:-1.1,aRf:-1.1,crouch:.1,lean:.1},1);
 for(let i=0;i<7;i++){const c=K.box(.13+Math.random()*.07,.1,.07,i%3?WH:0xc9c9c2);const p0=K.chest(me).add(K.V((Math.random()-.5)*.4,(Math.random()-.3)*.4,K.toward(me)*.18));c.position.copy(p0);const v=K.V((Math.random()-.5)*2.4,1+Math.random()*1.6,K.toward(me)*(.6+Math.random()));
  K.add(c,(e,dt)=>{if(e.t<.1)return true;v.y-=9.8*dt;c.position.addScaledVector(v,dt);c.rotation.x+=dt*8;if(c.position.y<.05){c.position.y=.05;v.set(0,0,0)}return e.t<1.8})}
 const sh=K.glow(.6,0xe8f0ff,.001);sh.scale.set(.75,1.45,.75);K.add(sh,(e)=>{sh.position.copy(K.chest(me)).add(K.V(0,-.15,0));sh.material.opacity=.32*Math.min(1,e.t/.2)*Math.max(0,1-(e.t-.6)/.4);return e.t<1});K.impact(.05,.8);return 0};
// Final Shine Attack: Vegeta throws both arms forward, palms open with the fingers splayed; a churning green ball swells
// in front of his hands and erupts into a thick green wave that grows wider as it rolls across the stage and swallows
// the enemy in a green blast.
MV.final_shine=(K,me,foe)=>{const tw=K.toward(me);K.pose(me,{aL:-1.4,aR:-1.4,aLz:.35,aRz:-.35,aLf:-.25,aRf:-.25,lLz:-.25,lRz:.25,crouch:.1,lean:.05},2);
 let bp=null;K.lamp(0x3cff6a,(e)=>e.t<2.4&&[bp||K.chest(me),e.t<.9?e.t*.6:e.t<1.7?1:Math.max(0,1-(e.t-1.7)/.6)],2.6);
 const ball=kiBall(K,.06,0x2ee86a,0xeaffee);K.add(ball,(e)=>{const h=K.hand(me,'aL').lerp(K.hand(me,'aR'),.5).add(K.V(0,0,tw*.2));ball.position.copy(h);bp=h;ball.scale.setScalar(1+Math.min(1,e.t/.9)*4*(1+Math.sin(e.t*24)*.08));ball.rotation.y+=.2;return e.t<.95});
 K.at(.95,()=>{const from=K.chest(me).add(K.V(0,0,tw*.6)),to=K.chest(foe);const w=beam(K,.22,0x2ee86a,0xeaffee);aimAt(w,from,to);const L=from.distanceTo(to);
  K.add(w,(e)=>{const k=clamp01(e.t/.35);w.setLen(L*k);const r=(1+k*1.2)*(e.t<.9?1:Math.max(.01,1-(e.t-.9)/.25));w.setR(r);if(e.t>=.35&&!e.hit){e.hit=1;K.impact(.16,2.6);K.knock(foe,2.6,.8);
    const dome=ADD(K.glow(1,0x3cff6a,.45),K);K.add(dome,(e2)=>{dome.position.copy(foe.pos).add(K.V(0,.6,0));dome.scale.setScalar(.6+e2.t*3.2);dome.material.opacity=.45*(1-e2.t/.6);return e2.t<.6});K.dust(foe.pos,10,.26);K.scorch(foe.pos,1,0x1a2a1a,.5,6)}return e.t<1.15})});
 return 1.3};
// Future Trunks: Trunks drops in from above, draws the sword off his back in one motion and cuts twice, an X of bright
// sword trails over the enemy, then sheathes it and goes.
MV.trunks=(K,me,foe)=>{const tw=K.toward(foe);const spot=foe.pos.clone().add(K.V(.75,0,tw*-.85));const top=spot.clone().add(K.V(0,3.2,0));const n=summon(K,'trunks',top,K.toward(me));n.o.rotation.y=Math.atan2(foe.pos.x-spot.x,foe.pos.z-spot.z);
 const cut=(a,d)=>K.at(d,()=>{const arc=new K.T.Mesh(new K.T.TorusGeometry(.85,.07,4,20,2.4),K.BM(0xf2f8ff,.95));arc.castShadow=false;arc.scale.z=.3;
   K.add(arc,(e)=>{arc.position.copy(K.chest(foe));arc.quaternion.copy(K.s.cam.quaternion);arc.rotateZ(a-1.2+Math.PI/2);arc.translateZ(.4);arc.scale.x=arc.scale.y=1+e.t*.5;arc.material.opacity=.95*Math.max(0,1-e.t/.4);return e.t<.4});K.impact(.06,1.2);K.knock(foe,.5,.2)});
 K.add(n.o,(e)=>{const t=e.t;if(t<.35){n.o.position.lerpVectors(top,spot,ease(t/.35));n.b.lL.rotation.x=-.6;n.b.lR.rotation.x=.4}
  else if(t<1.25){n.o.position.copy(spot);n.b.lL.rotation.x=n.b.lR.rotation.x=0;const sw=n.b.sword;
   if(t<.5){n.b.aR.rotation.x=-2.8}else{if(sw.parent!==n.b.aR){n.b.aR.add(sw);sw.position.set(0,-.62,.05)}const k1=clamp01((t-.5)/.25),k2=clamp01((t-.75)/.2),k3=clamp01((t-.95)/.2),E=x=>x*x*(3-2*x);n.b.aR.rotation.x=t<.75?lerp(-2.8,-.3,E(k1)):t<.95?lerp(-.3,-2.6,E(k2)):lerp(-2.6,-.4,E(k3));sw.rotation.set(Math.PI+(t<.75?lerp(-1.25,-.7,k1*k1):t<.95?lerp(-.7,-1.25,E(k2)):lerp(-1.25,-.7,k3*k3)),0,t<.75?.25:-.25);n.b.aR.rotation.z=t<.75?.5:-.5}}
  else{if(!e.ex){e.ex=1;S3.ex(K,n,me,0,'fly',{h:6,dist:5,d:.9,tilt:.2,trail:0xd8e8ff,trailS:1.3})}return !!n.o.parent&&!n.gone}return true});
 cut(.8,.65);cut(-.8,.98);return .65};
// Super Saiyan Blue Evolution: the first time, Vegeta clenches and his hair turns a deep blue inside a sharp blue aura
// crackling with small sparks (model change). After that: a blue aura flare with sparks.
MV.ssb_evo=(K,me)=>{const sparks=(n,d)=>{for(let i=0;i<n;i++)K.at(d+i*.08,()=>{const p=K.chest(me).add(K.V((Math.random()-.5)*.7,(Math.random()-.2)*1.1,(Math.random()-.5)*.7));const s=fxBox(K,.03,.03,.3,0xbfe0ff,.9);s.position.copy(p);s.rotation.set(Math.random()*3,Math.random()*3,0);K.add(s,(e)=>e.t<.07)})};
 sparks(12,.1);transform(K,me,'vegeta_blue',0x3a7aff,0xbfe0ff,()=>{K.pose(me,{aL:.2,aR:.2,aLz:-.45,aRz:.45,crouch:.08},.7);K.aura(me,.9,1.3,0x3a7aff,0xbfe0ff);K.at(.15,()=>{K.flatRing(me.pos.clone().setY(.17),0x6aa0ff,2.2,.5,.5)})});return 0};
// Continuous Energy Bullet: Vegeta fires a storm of yellow ki blasts from alternating palms, standing his ground, and the
// impacts pile up into a growing cloud of smoke that hides the enemy, then thins away.
MV.ki_barrage=(K,me,foe)=>{S3.tj.body(K,me,[[.1,{lL:-.25,lR:.22}],[.25,{twist:.18,lL:-.25,lR:.22}],[.45,{twist:-.18,lL:-.25,lR:.22}],[.65,{twist:.18,lL:-.25,lR:.22}],[.85,{twist:-.18,lL:-.25,lR:.22}],[1.05,{twist:.15,lL:-.25,lR:.22}],[1.3,{lL:-.2,lR:.16}],[1.8,{}]],{own:true});const N=12;K.lamp(0xffd24a,(e)=>e.t<2&&[K.chest(me).lerp(K.chest(foe),.5),e.t<.2?e.t*4:e.t<1.3?.8:Math.max(0,.8-(e.t-1.3))],1.8);
 for(let i=0;i<N;i++)K.at(i*.09,()=>{const arm=i%2?'aR':'aL';K.pose(me,{[arm]:-1.55,[arm+'f']:0,[arm==='aL'?'aR':'aL']:-.6,[arm==='aL'?'aRf':'aLf']:-1.2,lean:.08},.12);const from=K.hand(me,arm),to=K.chest(foe).add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.6,0));const b=kiBall(K,.09,0xffd24a,0xffffff);
  K.fly(b,from,to,.22,0,()=>{K.impact(.01,.5);const smoke=K.ball(.25+Math.random()*.15,0x8a8478,0,0,0,1);smoke.castShadow=false;smoke.position.copy(to);const v=K.V((Math.random()-.5)*.6,.3+Math.random()*.3,(Math.random()-.5)*.6);
   K.add(smoke,(e,dt)=>{smoke.position.addScaledVector(v,dt);smoke.scale.setScalar((1+e.t*1.4)*(e.t<1?1:Math.max(.01,1-(e.t-1)/.4)));return e.t<1.4})})});
 return .32};
// Forced Spirit Fission: Vegeta lunges in and drives his open hand into the enemy's chest; a pale ghostly copy of the
// enemy is wrenched out of their back and torn apart into wisps.
MV.spirit_fission=(K,me,foe)=>{const tw=K.toward(me);const start=me.pos.clone(),end=foe.pos.clone().add(K.V(0,0,-tw*.55));me.flags.hold=K.now()+1.3;K.pose(me,{aR:-1.5,aRf:0,aL:.4,lean:.25},1);
 K.add(K.group(),(e)=>{me.pos.lerpVectors(start,end,ease(clamp01(e.t/.25)));return e.t<.25});
 K.at(.25,()=>{K.impact(.12,1.6);K.flatRing(K.chest(foe),0xe8f0ff,1.2,.3,.6);const sp=ghost(summon(K,foe.fig,foe.pos.clone(),-K.toward(me)).o,K,.7);sp.traverse(m=>{if(m.isMesh)m.material.color.set(0xdfe8ff)});
  K.add(sp,(e)=>{sp.position.copy(foe.pos).add(K.V(0,.15*Math.min(1,e.t/.3),-tw*Math.min(1.1,e.t*2.2)));sp.visible=e.t<.55||Math.floor(e.t*20)%2===0;sp.traverse(m=>{if(m.isMesh)m.material.opacity=.7*Math.max(0,1-(e.t-.4)/.4)});
   if(e.t>.5&&!e.wisp){e.wisp=1;for(let i=0;i<8;i++){const w=fxBox(K,.06,.3,.06,0xdfe8ff,.7);w.position.copy(sp.position).add(K.V((Math.random()-.5)*.6,.6+Math.random()*.8,(Math.random()-.5)*.6));K.add(w,(e2)=>{w.position.y+=.03;w.material.opacity=.7*(1-e2.t/.5);return e2.t<.5})}}return e.t<.8})});
 return .25};
// Galick Gun (researched: Vegeta turns side-on, curls his fingers and puts both hands together at CHEST level facing the
// same way, the palm of one hand on the back of the other, drawn back beside his body; energy gathers on the backs of
// his hands in a purple aura, then he swings round and thrusts both stacked hands forward and the purple beam fires).
// The same wind-up and hand pose every time he fires a Galick Gun.
const galickCharge=(K,me,dur,extra={})=>{const sd=me.home.x>=0?1:-1;K.pose(me,{twist:sd*1.05,lLz:-.4,lRz:.4,crouch:.16,aR:1.35,aRz:-.7,aRf:-2.6,aL:.25,aLz:1.35,aLf:-.1,lean:-.1,...extra},dur)};
const galickFire=(K,me,dur,extra={})=>K.pose(me,{twist:0,lLz:-.35,lRz:.35,aR:-1.25,aRz:-.4,aRf:-.1,aL:-1.3,aLz:.45,aLf:-.1,crouch:.12,lean:.12,...extra},dur);
MV.galick=(K,me,foe)=>{const tw=K.toward(me);galickCharge(K,me,1.05);K.at(.25,()=>K.aura(me,.9,1.3,0x8a2ad8,0xe0b0ff));
 let hp=null;K.lamp(0xa04aff,(e)=>e.t<2&&[hp||K.chest(me),e.t<.95?e.t*.55:e.t<1.6?1:Math.max(0,1-(e.t-1.6)/.4)],2.5);
 const orb=kiBall(K,.07,0xa04aff,0xf6e8ff);orb.visible=false;let grow=0;K.add(orb,(e,dt)=>{const a=K.hand(me,'aR'),c=K.hand(me,'aL');const together=e.t>.5&&a.distanceTo(c)<.22;orb.visible=together;if(together){grow+=dt;const h=a.lerp(c,.5);orb.position.copy(h);hp=h;orb.scale.setScalar(1+Math.min(1,grow/.5)*2*(1+Math.sin(e.t*30)*.08))}return e.t<1});
 for(let i=0;i<10;i++)K.at(.15+i*.08,()=>{const p=K.chest(me).add(K.V((Math.random()-.5)*.9,(Math.random()-.3)*1.2,(Math.random()-.5)*.9));const s=fxBox(K,.04,.04,.4,0xe0b0ff,.95);s.position.copy(p);s.rotation.set(Math.random()*3,Math.random()*3,0);K.add(s,(e)=>e.t<.08)});
 K.at(1,()=>{galickFire(K,me,1.1);const from=K.chest(me).add(K.V(0,0,tw*.65)),to=K.chest(foe);const bm=beam(K,.24,0x9a3aff,0xf6e8ff);aimAt(bm,from,to);const L=from.distanceTo(to);
  const bolts=K.group();for(let i=0;i<10;i++)bolts.add(fxBox(K,.05,.05,.38,0xe8c8ff,.9));aimAt(bolts,from,to);
  K.add(bm,(e)=>{const len=L*clamp01(e.t/.25);bm.setLen(len);const r=e.t<.7?1+Math.sin(e.t*28)*.05:Math.max(.01,1-(e.t-.7)/.25);bm.setR(r);bolts.children.forEach(s=>{s.position.set((Math.random()-.5)*.55*r,(Math.random()-.5)*.55*r,Math.random()*len);s.rotation.set(Math.random()*3,Math.random()*3,0);s.visible=r>.2});
   if(e.t>=.25&&!e.hit){e.hit=1;K.impact(.12,2);K.knock(foe,2.2,.6);K.ring(to,0xc890ff,2.2,.45,.6);K.scorch(foe.pos,.9,0x2a1a30,.5,5)}return e.t<.95});K.add(bolts,(e)=>e.t<.95)});
 return 1.25};
// Big Bang Attack: Vegeta thrusts one arm straight out with the palm open; a small blue-white sphere forms at the palm
// in a ring of light, then launches as a big sphere that bursts on the enemy into a wide, slow dome.
MV.big_bang=(K,me,foe)=>{S3.tj.body(K,me,[[.3,{lean:-.1,twist:.35,crouch:.14,lL:.25,lR:-.2}],[.75,{lean:-.12,twist:.4,crouch:.18}],[.9,{lean:.2,twist:-.3,crouch:.16,lL:-.35,lR:.3}],[1.4,{lean:.1,twist:-.15,crouch:.08,lL:-.2,lR:.15}],[1.75,{}]]);const tw=K.toward(me);K.pose(me,{aL:-1.57,aLf:0,aLz:.1,aR:.3,aRz:.3,lLz:-.25,lRz:.25,crouch:.06},1.4);let bp=null;
 K.lamp(0x3a6aff,(e)=>e.t<2.2&&[bp||K.chest(me),e.t<.55?e.t*.9:e.t<1.6?1:Math.max(0,1-(e.t-1.6)/.6)],2.6);
 const s=kiBall(K,.08,0x5a96ff,0xffffff);const ring=new K.T.Mesh(new K.T.RingGeometry(.25,.3,20),K.BM(0xdff0ff,.8));let from;
 K.add(s,(e)=>{const t=e.t;if(t<.55){const h=K.hand(me,'aL',.12);s.position.copy(h);bp=h;s.scale.setScalar(1+t/.55*2.5);ring.position.copy(h);ring.lookAt(K.chest(foe));ring.scale.setScalar(1+t*3);ring.material.opacity=.8*(1-t/.55)}
  else{if(!from)from=s.position.clone();const k=clamp01((t-.55)/.4);s.position.lerpVectors(from,K.chest(foe),k);s.scale.setScalar(3.5+k*2);bp=s.position;
   if(k>=1){if(!e.hit){e.hit=1;K.impact(.16,2.6);K.knock(foe,2.2,1);const dome=K.glow(1,0xa8ccff,.55);dome.material.blending=K.T.NormalBlending;K.add(dome,(e2)=>{dome.position.copy(foe.pos).add(K.V(0,.3,0));dome.scale.setScalar(.8+e2.t*3.6);dome.material.opacity=.55*(1-e2.t/.7);return e2.t<.7});K.dust(foe.pos,10,.28);K.scorch(foe.pos,1.2,0x2a2a3a,.5,6)}return false}}return true});
 K.add(ring,(e)=>e.t<.55);return .95};
// Saiyan Armor: a fresh set of Saiyan battle armor snaps onto Vegeta piece by piece (chest plate, then the shoulder
// straps), each piece clicking into place with a white glint.
MV.armor=(K,me)=>{K.pose(me,{aL:-.3,aR:-.3,aLz:-.6,aRz:.6},1);const tw=K.toward(me);
 const pieces=[[K.box(.54,.38,.08,WH),K.V(0,.44,.17),0],[K.box(.54,.38,.08,WH),K.V(0,.44,-.17),.15],[K.box(.07,.13,.34,YEL),K.V(-.18,.66,0),.3],[K.box(.07,.13,.34,YEL),K.V(.18,.66,0),.4]];
 for(const [m,off,d] of pieces){m.visible=false;K.add(m,(e)=>{if(e.t<d)return true;m.visible=true;const k=clamp01((e.t-d)/.25);me.o.updateMatrixWorld(true);const tgt=me.b.body.localToWorld(off.clone());const far=tgt.clone().add(K.V((off.x||(off.z>0?.6:-.6))*5,1.4,off.z*6+tw*.8));m.position.lerpVectors(far,tgt,ease(k));m.quaternion.copy(me.o.quaternion);
  if(k>=1&&!m.done){m.done=1;const g=ADD(K.glow(.18,0xffffff,.8),K);g.position.copy(tgt);K.add(g,(e2)=>{g.scale.setScalar(1+e2.t*6);g.material.opacity=.8*(1-e2.t/.3);return e2.t<.3})}return e.t<d+.45})}
 return 0};
// Saiyan Pride: Vegeta folds his arms, lifts his chin and stares the enemy down; a thin gold aura flickers up around
// him and the dust at his feet is pushed away in a ring.
MV.pride=(K,me)=>{S3.tj.body(K,me,[[.2,{lean:-.2,crouch:.12}],[.9,{lean:-.25,crouch:.16}],[1.4,{lean:-.05}],[1.7,{}]]);K.pose(me,{aL:-1.2,aR:-1.2,aLz:1,aRz:-1,aLf:-1.5,aRf:-1.5,lean:-.12},1.4);K.at(.2,()=>{K.aura(me,1,1.05,0xffe27a,0xfff4c0);K.flatRing(me.pos.clone().setY(.17),0xd8c8a0,1.8,.5,.45)});
 K.at(.35,()=>{const gl=fxBox(K,.05,.05,.01,0xffffff,1);K.add(gl,(e)=>{gl.position.copy(K.head(me)).add(K.V(.07,-.02,K.toward(me)*.16));gl.scale.setScalar(1+Math.sin(Math.min(1,e.t/.3)*Math.PI)*3);return e.t<.3})});return 0};
// Final Flash: Vegeta flings both arms wide to the sides with palms open while yellow energy gathers in both hands, then
// slaps his palms together in front of him and releases a colossal yellow beam, the thickest of all his attacks, that
// bathes the whole stage in yellow light and blasts the enemy back.
MV.final_flash=(K,me,foe)=>{const tw=K.toward(me);K.pose(me,{aL:-1.4,aR:-1.4,aLz:1.4,aRz:-1.4,aLf:0,aRf:0,lLz:-.4,lRz:.4,crouch:.15,lean:-.1},1.2);
 K.lamp(0xffe24a,(e)=>e.t<2.6&&[e.t<1.2?K.chest(me):K.chest(me).lerp(K.chest(foe),.5),e.t<1.2?e.t*.45:e.t<1.4?.55+(e.t-1.2)*2.25:e.t<2.1?1:Math.max(0,1-(e.t-2.1)/.5)],3.2);
 const balls=[kiBall(K,.06,0xffe24a,0xffffff),kiBall(K,.06,0xffe24a,0xffffff)];balls.forEach((b,i)=>K.add(b,(e)=>{b.position.copy(K.hand(me,i?'aR':'aL'));b.scale.setScalar(1+Math.min(1,e.t/1.2)*3);return e.t<1.25}));
 K.at(1.2,()=>{K.pose(me,{aL:-1.5,aR:-1.5,aLz:.4,aRz:-.4,aLf:-.15,aRf:-.15,lLz:-.4,lRz:.4,crouch:.15,lean:.12},1.1);const from=K.chest(me).add(K.V(0,0,tw*.55)),to=K.chest(foe);const bm=beam(K,.45,0xffd83a,0xfffbe8);aimAt(bm,from,to);const L=from.distanceTo(to);
  K.add(bm,(e)=>{bm.setLen(L*clamp01(e.t/.3));bm.setR(e.t<.85?1+Math.sin(e.t*30)*.05:Math.max(.01,1-(e.t-.85)/.3));if(e.t>=.3&&!e.hit){e.hit=1;K.impact(.2,3);K.knock(foe,3.2,1.2,2);K.scorch(foe.pos,1.3,0x2a2a1a,.55,6);K.dust(foe.pos,12,.3)}return e.t<1.15})});
 return 1.5};
// Gravity Training: a red gravity-room glow comes down around Vegeta like a column and the ground buckles; he drops to
// one knee under the weight, forces himself back up and the pressure lifts.
MV.gravity=(K,me)=>{const col=new K.T.Mesh(new K.T.CylinderGeometry(.8,.8,3.2,12,1,true),K.BM(0xff4a3a,.001));col.material.side=K.T.DoubleSide;
 K.lamp(0xff3a2a,(e)=>e.t<1.8&&[me.pos.clone().add(K.V(0,2,0)),e.t<.3?e.t/.3*.6:e.t<1.3?.6:Math.max(0,.6-(e.t-1.3)*1.2)],1.8);
 K.add(col,(e)=>{col.position.copy(me.pos).add(K.V(0,1.6,0));col.material.opacity=.2*Math.min(1,e.t/.3)*Math.max(0,1-(e.t-1.3)/.5);return e.t<1.8});
 K.pose(me,{crouch:.3,lL:-1.2,lR:.3,aL:-.6,aR:.2,aLf:-.9,lean:.2},.9);K.at(.2,()=>{K.scorch(me.pos,.8,0x3a2a1a,.5,4);K.flatRing(me.pos.clone().setY(.17),0xb8a888,1.6,.4,.5);K.dust(me.pos,6,.2)});
 K.at(.9,()=>{K.pose(me,{crouch:0,aL:-.2,aR:-.2,aLz:-.5,aRz:.5,aLf:-1.2,aRf:-1.2},.5)});return 0};
// Scouter: Vegeta clicks his green scouter over his left eye and taps it; a green targeting frame closes in around the
// enemy, locks on and pins them for a moment, then he pulls the scouter off.
MV.scouter=(K,me,foe)=>{S3.tj.body(K,me,[[.2,{lean:-.05,twist:-.15,lL:.1,lR:-.06}],[1.0,{lean:-.05,twist:-.15,lL:.1,lR:-.06}],[1.3,{}]]);const b=me.b;K.pose(me,{aL:-2.4,aLz:.55,aLf:-1.6},1);K.at(.2,()=>{if(b.scouter)b.scouter.visible=true});K.at(1.6,()=>{if(me.b.scouter)me.b.scouter.visible=false});
 K.at(.4,()=>{const fr=K.group();for(const [x,y] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const h=fxBox(K,.3,.07,.04,0x3cff7a,.95),v=fxBox(K,.07,.3,.04,0x3cff7a,.95);h.position.set(x*.5-x*.15,y*.7,0);v.position.set(x*.5,y*.7-y*.15,0);fr.add(h,v)}
  const dot=fxBox(K,.12,.12,.04,0xff3a3a,.95);fr.add(dot);K.add(fr,(e)=>{fr.position.copy(K.chest(foe));fr.quaternion.copy(K.s.cam.quaternion);const k=Math.max(0,1-e.t/.35);fr.scale.setScalar(1+k*1.8);dot.visible=e.t>.35&&Math.floor(e.t*8)%2===0;
   if(e.t>.35&&!e.lock){e.lock=1;K.pose(foe,{aL:.3,aR:.3,lean:-.1},.8);K.flatRing(foe.pos.clone().setY(.17),0x3cff7a,1.4,.4,.5)}return e.t<1.1})});return 0};
// Bulma's Capsule: Bulma hurries in, clicks a capsule and tosses it; it bursts in a puff of smoke into a Capsule Corp
// supply crate, and a green repair glow washes over Vegeta before the crate pops away again.
MV.bulma=(K,me)=>{const spot=side(K,me,1.25,.35);const crateAt=side(K,me,.55,1.15);let caps;
 friend(K,me,'bulma',spot,1.6,(n,t)=>{n.b.aR.rotation.x=t<.3?-2.6:-.5});
 K.at(.7,()=>{caps=K.group(K.box(.1,.16,.1,0xf2f2ee,0,.05,0),K.box(.1,.08,.1,0xd8343a,0,-.07,0));K.fly(caps,spot.clone().add(K.V(0,1.4,0)),crateAt.clone().setY(.12),.35,.6,()=>{
  for(let i=0;i<8;i++){const p=K.ball(.22,0xe8e8e0,0,0,0,1);p.castShadow=false;p.position.copy(crateAt).add(K.V((Math.random()-.5)*.6,.2+Math.random()*.4,(Math.random()-.5)*.6));K.add(p,(e)=>{p.scale.setScalar(1+e.t*2);p.position.y+=.01;return e.t<.5})}
  const crate=K.group(K.box(.75,.55,.6,0xf2f2ee,0,.28,0),K.box(.77,.08,.62,0x3a6ab8,0,.55,0),K.box(.26,.26,.02,0x3a6ab8,0,.3,.31),K.box(.02,.26,.26,0x3a6ab8,.38,.3,0));crate.position.copy(crateAt);K.add(crate,(e)=>{crate.scale.setScalar(e.t<.15?e.t/.15:e.t>1.1?Math.max(.01,1-(e.t-1.1)/.15):1);return e.t<1.25});
  K.at(.25,()=>{const gl=K.glow(.5,0x8aff9a,.25);gl.scale.set(.8,1.6,.8);K.add(gl,(e)=>{gl.position.copy(K.chest(me));gl.material.opacity=.25*(1-e.t/.7);return e.t<.7})})})});return 0};
// Majin Vegeta: the first time, a dark aura with blood-red veins boils up around Vegeta, his hair flares gold and the
// Majin M burns onto his forehead (model change). Then (and on every later use) he snarls, throws one arm out and the
// ground under the enemy erupts in a gold explosion.
MV.majin=(K,me,foe)=>{S3.tj.body(K,me,[[.2,{lL:-.18,lR:.18}],[1.1,{lL:-.2,lR:.2}],[1.4,{}]],{own:true});let d=0;if(me.fig!=='vegeta_majin'){d=.95;K.pose(me,{aL:.3,aR:.3,aLz:-.7,aRz:.7,aLf:-.5,aRf:-.5,crouch:.18,lean:-.2},1.1);K.aura(me,1.2,1.35,0x2a0a14,0xd8202a);
  for(let i=0;i<8;i++)K.at(.1+i*.08,()=>{const v=fxBox(K,.03,.35,.03,0xd8202a,.9);v.position.copy(K.chest(me)).add(K.V((Math.random()-.5)*.6,(Math.random()-.3)*.8,(Math.random()-.5)*.6));v.rotation.z=(Math.random()-.5)*2;K.add(v,(e)=>e.t<.15)});
  K.at(.7,()=>{K.setFig(me,'vegeta_majin');K.impact(.1,1.6);K.dust(me.pos,8,.24)})}
 K.at(d,()=>{K.pose(me,{aR:-1.57,aRf:0,aL:.2,lean:.1},.7);const p=foe.pos.clone();K.lamp(0xffc83a,(e)=>e.t<1.1&&[p.clone().add(K.V(0,.8,0)),e.t<.2?e.t*5:Math.max(0,1-(e.t-.2)/.9)],2.4);
  K.at(.25,()=>{K.impact(.14,2.4);K.knock(foe,1.2,2.4,3);const col=ADD(K.glow(1,0xffc83a,.55),K);K.add(col,(e)=>{col.position.copy(p).add(K.V(0,.5+e.t*1.5,0));col.scale.set(.7+e.t*1.4,1.2+e.t*2.5,.7+e.t*1.4);col.material.opacity=.55*(1-e.t/.6);return e.t<.6});K.dust(p,12,.3);K.scorch(p,1.1,0x2a1a10,.55,6)})});
 return d+.25};
// Final Explosion: Vegeta (as Majin Vegeta) pulls everything inward, crouched and shaking, gold light leaking from him,
// then releases it all at once: a huge gold dome swells out from his body across the stage, engulfing the enemy, and
// leaves him swaying on one knee. (A slow swell, never a flash.)
MV.final_explosion=(K,me,foe)=>{K.pose(me,{aL:.4,aR:.4,aLz:-.5,aRz:.5,aLf:-1.4,aRf:-1.4,crouch:.22,lean:.2},1.3);
 K.lamp(0xffc83a,(e)=>e.t<3&&[K.chest(me).add(K.V(0,.5,0)),e.t<1.2?e.t*.4:e.t<2.1?.5+(e.t-1.2)*.55:Math.max(0,1-(e.t-2.1)/.9)],3.4);
 for(let i=0;i<10;i++)K.at(.1+i*.1,()=>{const r=fxBox(K,.04,.04,.6,0xfff0a0,.8);const a=Math.random()*6.28,el=(Math.random()-.3);K.add(r,(e)=>{r.position.copy(K.chest(me));r.rotation.set(el,a,0);r.translateZ(.3+e.t*.8);r.material.opacity=.8*(1-e.t/.25);return e.t<.25})});
 K.at(1.2,()=>{K.pose(me,{aL:-.3,aR:-.3,aLz:-1.3,aRz:1.3,aLf:0,aRf:0,crouch:0,lean:-.2},.8);const dome=new K.T.Mesh(new K.T.SphereGeometry(1,24,16),K.BM(0xffc94a,.5)),core=new K.T.Mesh(new K.T.SphereGeometry(.85,20,12),K.BM(0xfff2c0,.7));dome.castShadow=core.castShadow=false;dome.material.depthWrite=false;dome.add(core);
  K.add(dome,(e)=>{dome.position.copy(me.pos).add(K.V(0,.6,0));const k=ease(clamp01(e.t/.9));dome.scale.set(.4+k*4.2,.4+k*2.6,.4+k*4.2);dome.material.opacity=.5*(e.t<.9?1:Math.max(0,1-(e.t-.9)/.5));core.material.opacity=.7*(e.t<.6?1:Math.max(0,1-(e.t-.6)/.4));
   if(e.t>.45&&!e.hit){e.hit=1;K.impact(.2,3);K.knock(foe,3,1.5,3);K.scorch(me.pos,2.4,0x2a1a10,.5,6)}return e.t<1.4});
  K.at(1,()=>{K.pose(me,{crouch:.3,lL:-1.2,lR:.3,aL:.2,aR:-.4,lean:.25},1.2)})});return 1.65};
// Ultra Ego: the first time, Vegeta's aura burns a deep violet and his hair turns magenta-purple as his body bulks up
// (model change). Later uses: the violet aura swells once with every hit he has taken, a heavy pulse that cracks the
// ground under him.
MV.ultra_ego=(K,me,foe)=>{S3.tj.body(K,me,[[.2,{lL:-.15,lR:.15}],[.8,{lL:-.18,lR:.18}],[1.1,{}]],{own:true});transform(K,me,'vegeta_ego',0x7a2ab8,0xd890ff,()=>{K.pose(me,{aL:.1,aR:.1,aLz:-.5,aRz:.5,aLf:-.8,aRf:-.8,crouch:.1},.8);K.aura(me,1,1.45,0x7a2ab8,0xd890ff);
  K.at(.2,()=>{K.flatRing(me.pos.clone().setY(.17),0xb46aff,2.4,.5,.5);K.scorch(me.pos,.8,0x2a1a30,.45,4);K.impact(.06,1)})});
 K.at(.9,()=>{const p=K.chest(foe);K.pose(me,{aR:-1.57,aRf:0,aL:.3,lean:.1},.6);const s=kiBall(K,.1,0x9b3fd0,0xf0d8ff);s.scale.setScalar(2.6);let sp=K.hand(me,'aR');K.lamp(0x8a2ae0,(e)=>e.t<1&&[sp,e.t<.3?1:Math.max(0,1-(e.t-.3)/.7)],2.2);K.add(K.group(),(e)=>{sp=s.position;return e.t<.3});K.fly(s,K.hand(me,'aR'),p,.3,0,()=>{K.impact(.1,1.8);K.knock(foe,1.4,.3);K.ring(p,0xc890ff,1.8,.4,.6)})});return 1.2};
// Prince's Breakthrough: the enemy throws up a guard, Vegeta rockets in with a gold streak and smashes clean through it;
// the barrier shatters into shards and his fist lands behind it.
MV.pride_break=(K,me,foe)=>{const tw=K.toward(me);const wall=new K.T.Mesh(new K.T.BoxGeometry(1.4,1.6,.08),K.BM(0xbfd8ff,.001));wall.castShadow=false;const wp=foe.pos.clone().add(K.V(0,.85,-K.toward(foe)*.55));
 K.add(wall,(e)=>{wall.position.copy(wp);wall.lookAt(me.pos.x,wp.y,me.pos.z);wall.material.opacity=.4*Math.min(1,e.t/.2);return e.t<.6});
 const start=me.pos.clone(),end=foe.pos.clone().add(K.V(0,0,-tw*.6));me.flags.hold=K.now()+1.2;K.pose(me,{aR:.7,aRf:-1.4,aL:-1,crouch:.15,lean:.2},.5);
 K.at(.4,()=>{K.pose(me,{aR:-1.6,aRf:0,aL:.5,lean:.35},.7);const tr=fxBox(K,.5,1,1,0xffd84a,.35);K.add(tr,(e)=>{const k=clamp01(e.t/.2);me.pos.lerpVectors(start,end,ease(k));tr.position.lerpVectors(start,me.pos,.5).add(K.V(0,.85,0));tr.scale.z=Math.max(.01,start.distanceTo(me.pos));tr.lookAt(me.pos.x,tr.position.y,me.pos.z);tr.material.opacity=.35*(1-e.t/.45);return e.t<.45});
  K.at(.2,()=>{K.impact(.18,2.8);for(let i=0;i<12;i++){const sh=fxBox(K,.14+Math.random()*.1,.14+Math.random()*.1,.04,0xbfd8ff,.7);sh.position.copy(wp).add(K.V((Math.random()-.5)*1.2,(Math.random()-.5)*1.4,0));const v=K.V((Math.random()-.5)*3,Math.random()*2.5,-tw*(1+Math.random()*2));
    K.add(sh,(e,dt)=>{v.y-=9.8*dt;sh.position.addScaledVector(v,dt);sh.rotation.x+=dt*9;sh.rotation.y+=dt*7;if(sh.position.y<.05){sh.position.y=.05;v.set(0,0,0)}sh.material.opacity=.7*Math.max(0,1-(e.t-.8)/.4);return e.t<1.2})}
   K.knock(foe,3,1.2,2);K.ring(K.chest(foe),0xffe27a,2.2,.4,.6)})});return .6};
// Super Vegeta: the first time, Vegeta bulks up into his Super Vegeta form, muscles swelling inside a heavy gold aura and
// his hair flaring gold (model change). Later uses: the gold aura flexes out in one heavy pulse.
MV.super_vegeta=(K,me)=>{transform(K,me,'vegeta_super',0xffd84a,0xfff4b0,()=>{K.pose(me,{aL:.4,aR:.4,aLz:-.7,aRz:.7,aLf:-1,aRf:-1,crouch:.12,lean:-.1},.8);K.aura(me,1,1.35,0xffd84a,0xfff4b0);
  K.at(.2,()=>{K.flatRing(me.pos.clone().setY(.17),0xffe27a,2.6,.5,.5);K.dust(me.pos,8,.24);K.impact(.05,1)})});return 0};
// Nappa: the hulking Saiyan stomps in, grins and raises two fingers; the ground under the enemy blows apart in a towering
// pillar of fire and rock.
MV.nappa=(K,me,foe)=>{const spot=side(K,me,1.4,.4);const p=foe.pos.clone();
 friend(K,me,'nappa',spot,1.6,(n,t)=>{n.b.aR.rotation.x=t<.4?lerp(0,-2.9,t/.4):-2.9});
 K.lamp(0xff8a3a,(e)=>e.t<2.4&&[p.clone().add(K.V(0,1.2,0)),e.t<.9?0:e.t<1.1?(e.t-.9)*5:Math.max(0,1-(e.t-1.1)/1.1)],2.8);
 K.at(.95,()=>{K.impact(.16,2.8);K.knock(foe,.8,3.2,4);K.scorch(p,1.4,0x2a1a10,.6,6);
  const pil=ADD(K.glow(1,0xff8a3a,.6),K);K.add(pil,(e)=>{pil.position.copy(p).add(K.V(0,e.t*3,0));pil.scale.set(.8+e.t*.6,1.5+e.t*5,.8+e.t*.6);pil.material.opacity=.6*(1-e.t/.8);return e.t<.8});
  for(let i=0;i<10;i++){const r=K.box(.16+Math.random()*.14,.14,.16,0x8a7d62);r.position.copy(p).add(K.V((Math.random()-.5)*.6,.2,(Math.random()-.5)*.6));const v=K.V((Math.random()-.5)*4,5+Math.random()*4,(Math.random()-.5)*4);
   K.add(r,(e,dt)=>{v.y-=9.8*dt;r.position.addScaledVector(v,dt);r.rotation.x+=dt*6;if(r.position.y<.08){r.position.y=.08;v.set(0,0,0)}return e.t<2.2})}K.dust(p,12,.3)});return .95};
// Cabba: Vegeta's student from Universe 6 dashes in, his hair flaring gold as he powers up Super Saiyan for a moment,
// and drives a straight punch into the enemy with a gold shock ring, then drops back to his own hair and leaves.
MV.cabba=(K,me,foe)=>{const tw=K.toward(foe);const spot=foe.pos.clone().add(K.V(.55,0,tw*-.75));const enter=spot.clone().add(K.V(3,0,K.toward(me)*.5));const n=summon(K,'cabba',enter,K.toward(me));
 const hair=[];n.o.updateMatrixWorld(true);n.b.head.traverse(m=>{if(m.isMesh&&m.material.color.getHex()===0x141418)hair.push(m)});
 K.add(n.o,(e)=>{const t=e.t;if(t<.3){n.o.position.lerpVectors(enter,spot,t/.3);legs(n.b,t,1);n.o.rotation.y=Math.atan2(foe.pos.x-n.o.position.x,foe.pos.z-n.o.position.z)}
  else if(t<1){legs(n.b,0,0);if(!e.ss){e.ss=1;hair.forEach(m=>{m.material=K.M(0xf6d33c)});K.aura({pos:n.o.position,h:1.62},.7,1.25,0xffd84a,0xfff4b0)}
   n.b.aR.rotation.x=t<.5?.6:-1.57;if(t>=.5&&!e.hit){e.hit=1;K.impact(.1,2);K.knock(foe,2,.6);K.ring(K.chest(foe),0xffe27a,2,.4,.6)}}
  else{if(!e.ex){e.ex=1;hair.forEach(m=>{m.material=K.M(0x141418)});S3.ex(K,n,me,0,'fly',{h:3.5,dist:8,d:1.0,tilt:.5,trail:0xf0f0f8})}return !!n.o.parent&&!n.gone}return true});return .8};

// How each move uses the stage (see S3.use): d = seconds until it lands, len = seconds Vegeta's body is taken,
// quick = small self effect that can overlap, big = never overlaps another big move.
const Q={k:'quick'};
const form=(fig,len=1.3)=>(K,me)=>me.fig!==fig?{k:'big',d:0,len}:Q;
Object.assign(S3.meta,{battle_scars:Q,pride:Q,armor:Q,gravity:Q,scouter:{d:0,len:1.2},
 final_shine:{k:'big',d:1.3,len:2.2},trunks:{d:.65,len:.4},ki_barrage:{d:.32,len:1.2},spirit_fission:{d:.25,len:1.4},galick:{d:1.25,len:2.1},big_bang:{d:.95,len:1.5},
 final_flash:{k:'big',d:1.5,len:2.4},bulma:{d:0,len:.6},final_explosion:{k:'big',d:1.65,len:2.6},pride_break:{d:.6,len:1.3},nappa:{d:.95,len:.3},cabba:{d:.8,len:.3},
 majin:(K,me)=>me.fig!=='vegeta_majin'?{k:'big',d:1.2,len:1.9}:{d:.25,len:.9},
 ssb_evo:form('vegeta_blue'),super_vegeta:form('vegeta_super'),ultra_ego:(K,me)=>me.fig!=='vegeta_ego'?{k:'big',d:1.2,len:1.6}:{d:1.2,len:1.4}});
// win pose: Vegeta folds his arms across his chest and lifts his chin, the proud prince's stance
S3.wins=S3.wins||{};
S3.wins.vegeta=(K,me)=>{K.pose(me,{aR:-.6,aRz:-.4,aRf:-1.65,aL:-.5,aLz:.4,aLf:-1.75,look:.25,lean:-.06})};
})();
