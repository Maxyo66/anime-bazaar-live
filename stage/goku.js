// Son Goku on the pixel stage: his figure (base, Super Saiyan, Ultra Instinct), the friends who run in for their cards
// (Krillin, Piccolo, kid Gohan, Chi-Chi, Master Roshi), and one staged move per card. Every move is its own animation.
// Looks checked against the Dragon Ball Z anime (dragonball.fandom.com appearance notes): Goku's orange gi over a dark
// blue undershirt, blue obi and wristbands, dark blue boots with yellow trim; Chi-Chi's purple dress with an orange cloth
// at the top and a yellow sash; Piccolo's purple gi, blue sash, white turban and cape. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human)return;const F=S3.figs,MV=S3.moves,human=S3.human;
const SKIN=0xf1d1b4,OR=0xf0862a,BLU=0x22408f,BOOT=0x1d2c66,YEL=0xe2b93b;
const lerp=(a,b,k)=>a+(b-a)*k,clamp01=k=>Math.max(0,Math.min(1,k)),ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
const side=(K,f,x,d=0,y=0)=>f.pos.clone().add(K.V(x,y,K.toward(f)*d));
function summon(K,fig,pos,faceZ){const o=F[fig].build(K);if(S3.addNeck)S3.addNeck(K,o);o.userData.fighter=1;o.userData.h=F[fig].height;o.traverse(m=>{if(m.isMesh)m.castShadow=true});o.position.copy(pos);o.rotation.y=faceZ>0?0:Math.PI;return {o,b:o.userData.b,h:F[fig].height}}
function legs(b,t,amt){if(b.lL){b.lL.rotation.x=Math.sin(t*16)*.7*amt;b.lR.rotation.x=-Math.sin(t*16)*.7*amt}}
// a friend runs in from Goku's side to a spot, does their bit (act(e,t) from arrival), then runs back out
function friend(K,me,fig,spot,actLen,act){const enter=spot.clone().add(K.V(me.home.x>=0?2.6:-2.6,0,K.toward(me)*.6)),n=summon(K,fig,enter,K.toward(me));
 const runIn=.4,runOut=.4;K.add(n.o,(e)=>{const t=e.t;if(t<runIn){n.o.position.lerpVectors(enter,spot,t/runIn);n.o.rotation.y=t<runIn*.85?Math.atan2(spot.x-enter.x,spot.z-enter.z):(K.toward(me)>0?0:Math.PI);legs(n.b,t,1)}
  else if(t<runIn+actLen){legs(n.b,0,0);act(n,t-runIn)}else{const X=S3.ex&&FEX[fig];if(X){if(!e.ex){e.ex=1;legs(n.b,0,0);S3.ex(K,n,me,0,X[0],X[1])}return !!n.o.parent&&!n.gone}const k=(t-runIn-actLen)/runOut;n.o.position.lerpVectors(spot,enter,k);n.o.rotation.y=Math.atan2(enter.x-spot.x,enter.z-spot.z);legs(n.b,t,1);return k<1}return true});return n}
// how each friend leaves (stage/exits.js): the Z Fighters fly off on a ki trail, the Straw Hats each in their own way
const FEX={krillin:['fly',{h:5,dist:6,d:1.0,trail:0xf4f4ff}],piccolo:['fly',{h:6,dist:4,d:1.1,tilt:.1,trail:0xe8f4e0}],gohan:['fly',{h:5.5,dist:7,d:.9,trail:0xfff0b0,trailS:1.2}],
 chichi:['walk',{speed:3.4,bob:.05,rate:12}],roshi:['walk',{speed:2,legs:.5,rate:8,bob:.03}],chopper:['run',{speed:6,tick:(n,t)=>{n.o.position.y=Math.abs(Math.sin(t*12))*.12}}],
 nami:['walk',{speed:3.8}],usopp:['run',{speed:12}],franky:['walk',{speed:3,bob:.05,dust:true,rate:8}],bulma:['walk',{speed:3.6}],nappa:['fly',{h:4,dist:8,d:1.1,trail:0xf0f0f0,trailS:1.5}]};
// glowing energy ball: soft halo + bright core
const ADD=(m,K)=>{m.material.blending=K.T.AdditiveBlending;m.material.depthWrite=false;m.material.transparent=true;return m};
function kiBall(K,r,col,core){const o=K.glow(r,col,.85),c=K.glow(r*.6,core),h=ADD(K.glow(r*1.7,col,.25),K);o.add(c,h);return o}
// a beam along +z from its origin, length set by scale.z: translucent body + bright core + rounded head
function beam(K,r,col,core){const T=K.T,g=K.group();const mk=(rr,c,o)=>{const geo=new T.CylinderGeometry(rr,rr,1,10,1,true);geo.translate(0,.5,0);geo.rotateX(Math.PI/2);const m=new T.Mesh(geo,K.BM(c,o));return m};
 const body=mk(r,col,.72),cor=mk(r*.55,core,1),outer=ADD(mk(r*1.7,col,.18),K);body.add(outer);g.add(body,cor);const head=K.glow(r*1.6,col,.88);head.add(K.glow(r*.9,core),ADD(K.glow(r*2.6,col,.25),K));g.add(head);g.userData={body,cor,head};
 g.setLen=L=>{body.scale.z=cor.scale.z=Math.max(.001,L);head.position.z=L};g.setR=k=>{body.scale.x=body.scale.y=cor.scale.x=cor.scale.y=k;head.scale.setScalar(k)};g.setLen(.01);return g}
const aimAt=(o,from,to)=>{o.position.copy(from);o.lookAt(to)};
function ghost(o,K,op){const c=new K.T.Color();o.traverse(m=>{if(m.isMesh){c.copy(m.material.color).lerp(new K.T.Color(0xffffff),.35);m.material=K.BM(c.getHex(),op);m.castShadow=false;m.material.depthWrite=false;m.castShadow=false}});return o}

// ---------- figures ----------
// Goku's hair, built to his anime silhouette: a wide, palm-like spray of big spikes. Two tall spikes on top leaning
// apart, long spikes sticking straight out past each side of his head, a fan of spikes down the back, and bangs hanging
// over his forehead (three on one side, two on the other). Each entry: base x,y,z on the head, direction x,y,z, length,
// base radius.
const HAIR_BASE=[[-.05,.36,0,-.3,1,-.25,.44,.11],[.07,.36,-.02,.4,1,-.2,.4,.1],[0,.35,-.1,0,.75,-.85,.46,.11],
 [-.15,.31,-.02,-1,.5,-.1,.42,.095],[-.15,.21,-.07,-1,.08,-.3,.32,.085],[.15,.31,-.02,1,.55,-.1,.42,.095],[.15,.21,-.07,1,.08,-.3,.32,.085],
 [-.08,.27,-.15,-.45,.15,-1,.38,.1],[.08,.27,-.15,.45,.2,-1,.38,.1],[0,.15,-.15,0,-.45,-1,.32,.09],
 [-.11,.33,.14,-.25,-1,.3,.19,.055],[-.05,.34,.155,-.05,-1,.3,.21,.055],[-.135,.3,.12,-.6,-1,.15,.16,.05],[.06,.34,.155,.15,-1,.3,.17,.05],[.12,.33,.14,.5,-1,.2,.15,.05]];
// Super Saiyan: gold, every spike swept up and back, one long bang hanging over the forehead
const HAIR_SSJ=[[-.05,.37,0,-.15,1,-.2,.52,.11],[.07,.37,-.02,.2,1,-.15,.5,.11],[0,.36,-.1,0,1,-.5,.52,.11],
 [-.15,.31,-.03,-.75,1,-.15,.44,.095],[.15,.31,-.03,.75,1,-.15,.44,.095],[-.15,.22,-.08,-.8,.6,-.35,.34,.085],[.15,.22,-.08,.8,.6,-.35,.34,.085],
 [-.08,.28,-.15,-.3,.7,-1,.4,.1],[.08,.28,-.15,.3,.7,-1,.4,.1],[0,.16,-.15,0,.3,-1,.32,.09],[.04,.34,.155,.1,-1,.35,.22,.05]];
function spike(K,col,[x,y,z,dx,dy,dz,len,r]){const c=K.cone(r,len,col,0,0,0,4);const d=K.V(dx,dy,dz).normalize();c.quaternion.setFromUnitVectors(K.V(0,1,0),d);c.position.set(x,y,z).addScaledVector(d,len*.42);return c}
function gokuBuild(K,hair,hairCol,eye,aura){const {g,b}=human(K,{hip:.84,leg:OR,shoe:BOOT,lw:.17,ld:.2,lx:.11,arm:SKIN,aw:.14,al:.56,sx:.32,sy:.62,neck:.86});
 for(const l of [b.lL,b.lR])l.add(K.box(.2,.26,.23,BOOT,0,-.66,.01),K.box(.21,.04,.24,YEL,0,-.53,.01),K.box(.05,.12,.02,0xc0303a,0,-.68,.125));
 b.body.add(K.box(.5,.66,.3,OR,0,.36,0),K.box(.16,.22,.02,BLU,0,.6,.155),K.box(.52,.08,.32,BLU,0,.06,0),K.box(.09,.16,.04,BLU,.13,-.04,.16));
 // arms with elbows (for the Kamehameha wind-up): upper arm with the blue sleeve, forearm with the wristband and hand
 for(const [a,k] of [[b.aL,'aLf'],[b.aR,'aRf']]){a.clear();a.add(K.box(.14,.3,.16,SKIN,0,-.15,0),K.box(.17,.17,.18,BLU,0,-.06,0));
  const fo=K.group();fo.position.y=-.29;fo.add(K.box(.135,.29,.155,SKIN,0,-.14,0),K.box(.16,.1,.17,BLU,0,-.2,0),K.box(.12,.12,.14,SKIN,0,-.33,0));fo.userData.len=.36;a.add(fo);b[k]=fo}
 b.head.add(K.box(.3,.33,.3,SKIN,0,.16,0),K.box(.06,.035,.02,eye,-.07,.19,.155),K.box(.06,.035,.02,eye,.07,.19,.155),K.box(.07,.015,.02,0x6a3b20,0,.07,.155));
 // hair mass first, so no scalp shows between the spikes: a cap over the crown, the back of the head and the hairline
 b.hair=K.group(K.box(.34,.12,.34,hairCol,0,.36,-.01),K.box(.34,.26,.1,hairCol,0,.23,-.13),K.box(.05,.17,.28,hairCol,-.165,.27,-.03),K.box(.05,.17,.28,hairCol,.165,.27,-.03),K.box(.33,.05,.05,hairCol,0,.32,.145));
 for(const h of hair)b.hair.add(spike(K,hairCol,h));b.head.add(b.hair);
 if(aura){b.halo=K.glow(.45,aura,.12);b.halo.scale.set(.75,1.35,.75);b.halo.position.y=.05;b.body.add(b.halo)}return g}
F.goku={height:1.75,build:K=>gokuBuild(K,HAIR_BASE,0x141418,0x16161c)};
F.goku_ssj={height:1.8,build:K=>gokuBuild(K,HAIR_SSJ,0xf6d33c,0x2fb7a8,0xffe27a),idle:(f,t)=>{if(f.b.halo)f.b.halo.material.opacity=.1+Math.sin(t*9)*.03}};
F.goku_ui={height:1.75,build:K=>gokuBuild(K,HAIR_BASE,0xd2d9e8,0xc9d2e6,0xcfe0ff),idle:(f,t)=>{if(f.b.halo)f.b.halo.material.opacity=.08+Math.sin(t*5)*.03}};
// Krillin: short, bald with six incense dots on his forehead, orange Turtle School gi over blue
F.krillin={height:1.5,build:K=>{const {g,b}=human(K,{hip:.7,leg:OR,shoe:BOOT,lw:.15,ld:.18,lx:.1,arm:SKIN,aw:.12,al:.46,sx:.28,sy:.52,neck:.72});
 b.body.add(K.box(.44,.56,.27,OR,0,.3,0),K.box(.13,.18,.02,BLU,0,.5,.14),K.box(.46,.07,.29,BLU,0,.05,0));for(const a of [b.aL,b.aR])a.add(K.box(.15,.15,.16,BLU,0,-.05,0),K.box(.14,.08,.15,BLU,0,-.38,0));
 b.head.add(K.box(.31,.32,.3,SKIN,0,.16,0),K.box(.06,.03,.02,0x16161c,-.07,.18,.155),K.box(.06,.03,.02,0x16161c,.07,.18,.155));
 for(let i=0;i<6;i++)b.head.add(K.box(.025,.025,.02,0x3a2a22,(i%3-1)*.06,.28+(i>2?.04:0),.15-(i>2?.03:0)));return g}};
// Piccolo: very tall, green skin with pink muscle patches on his arms, pointed ears, two antennae, dark eyes under a
// heavy brow; a white turban with a purple top and a heavy white weighted cape with big rounded shoulder pads; a
// purple gi with a light blue sash knotted at his waist, brown boots
F.piccolo={height:2.15,build:K=>{const GR=0x6cb84a,GR2=0x5aa03c,PU=0x5b3d8c,PU2=0x4a2f74,PK=0xe48aa0,PK2=0xc86a84,WC=0xf2f0e8,WC2=0xd8d6ce,SB=0x5aa8e0;
 const {g,b}=human(K,{hip:1.0,leg:PU,shoe:0x6b4223,lw:.18,ld:.21,lx:.12,arm:GR,aw:.15,al:.66,sx:.36,sy:.74,neck:1.02,hand:GR});
 // gi top crossing at the chest, the sash with its knot and hanging ends
 b.body.add(K.box(.54,.78,.32,PU,0,.4,0),K.box(.56,.09,.34,SB,0,.06,0),K.box(.1,.08,.04,SB,.12,.06,.17),K.box(.06,.2,.02,SB,.1,-.06,.17),K.box(.06,.17,.02,SB,.16,-.05,.168));
 for(const sd of [-1,1]){const l=K.box(.06,.44,.02,PU2,sd*.07,.56,.162);l.rotation.z=sd*.35;b.body.add(l)}b.body.add(K.box(.16,.14,.012,GR,0,.7,.163));
 // the weighted cape: big rounded shoulder pads, a high collar, the cape hanging to his calves
 for(const sd of [-1,1]){const p=K.ball(.2,WC,sd*.33,.8,0,1);p.scale.set(1,.55,1.1);b.body.add(p)}
 b.body.add(K.box(.62,.12,.4,WC,0,.84,0),K.box(.74,1.3,.04,WC,0,.2,-.22),K.box(.74,.05,.045,WC2,0,-.44,-.22));
 // arms: pink muscle patches (upper arm and forearm), wristbands
 for(const a of [b.aL,b.aR]){a.add(K.box(.11,.15,.04,PK,0,-.2,.075),K.box(.12,.18,.04,PK,0,-.46,.075),K.box(.165,.06,.17,0xc82a2a,0,-.62,0))}
 // boots
 for(const l of [b.lL,b.lR])l.add(K.box(.2,.24,.23,0x6b4223,0,-.86,.01));
 // head: green face, heavy brow ridge, dark eyes, mouth, pointed ears, antennae; turban with its purple top
 b.head.add(K.box(.3,.34,.3,GR,0,.17,0),K.box(.03,.04,.02,GR2,0,.15,.16),K.box(.08,.018,.02,0x2a3a1a,0,.08,.152));
 for(const x of [-.07,.07])b.head.add(K.box(.07,.04,.02,0xffffff,x,.195,.152),K.box(.03,.036,.022,0x111111,x+(x<0?.012:-.012),.193,.155),K.box(.08,.02,.02,0x2a4a1a,x,.222,.156));
 b.head.add(K.box(.34,.14,.34,WC,0,.37,0),K.box(.18,.07,.18,PU,0,.47,0),);
 for(const s of [-1,1]){const e=K.cone(.05,.2,GR,s*.2,.2,0,4);e.rotation.z=-s*1.3;b.head.add(e);
  const a1=K.box(.025,.14,.025,GR,s*.06,.5,.13);a1.rotation.x=.25;const a2=K.box(.022,.12,.022,GR,s*.06,.6,.19);a2.rotation.x=1.0;b.head.add(a1,a2)}return g}};
// kid Gohan (Saiyan arc): short spiky black hair, purple Namekian-style gi with a red sash
F.gohan={height:1.25,build:K=>{const PU=0x5b3d8c;const {g,b}=human(K,{hip:.52,leg:PU,shoe:0x6b4223,lw:.12,ld:.15,lx:.08,arm:SKIN,aw:.1,al:.36,sx:.22,sy:.4,neck:.52});
 b.body.add(K.box(.36,.44,.23,PU,0,.23,0),K.box(.38,.07,.25,0xc0303a,0,.04,0));for(const a of [b.aL,b.aR])a.add(K.box(.12,.12,.13,PU,0,-.04,0));
 b.head.add(K.box(.3,.31,.29,SKIN,0,.15,0),K.box(.065,.04,.02,0x16161c,-.07,.17,.15),K.box(.065,.04,.02,0x16161c,.07,.17,.15),K.box(.32,.1,.31,0x141418,0,.33,-.01));
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2;const c=K.cone(.07,.17,0x141418,Math.cos(a)*.12,.38,Math.sin(a)*.12-.02,4);c.rotation.set(Math.sin(a)*.7,0,-Math.cos(a)*.7);b.head.add(c)}
 for(let i=0;i<3;i++){const c=K.cone(.04,.12,0x141418,-.08+i*.08,.31,.15,4);c.rotation.x=2.7;b.head.add(c)}return g}};
// Chi-Chi: black hair in a high bun with locks at the sides, purple dress with an orange cloth at the top, yellow sash
F.chichi={height:1.6,build:K=>{const PU=0x7d4fa8;const {g,b}=human(K,{hip:.74,leg:PU,shoe:0x2a1a14,lw:.13,ld:.16,lx:.09,arm:PU,aw:.12,al:.5,sx:.27,sy:.56,neck:.78});
 b.body.add(K.box(.4,.6,.26,PU,0,.32,0),K.box(.46,.34,.3,PU,0,-.06,0),K.box(.42,.12,.28,0xe8862e,0,.62,0),K.box(.42,.06,.28,0xf0c838,0,.14,0));
 b.head.add(K.box(.28,.31,.28,SKIN,0,.15,0),K.box(.3,.1,.3,0x141418,0,.32,-.01),K.ball(.12,0x141418,0,.44,-.04,1),K.box(.05,.22,.06,0x141418,-.15,.15,.08),K.box(.05,.22,.06,0x141418,.15,.15,.08),
  K.box(.06,.03,.02,0x16161c,-.065,.18,.145),K.box(.06,.03,.02,0x16161c,.065,.18,.145));return g}};
// Master Roshi: small old man, bald, long white beard and moustache, sunglasses, turtle shell on his back, cane
F.roshi={height:1.45,build:K=>{const SH=0xe2783a;const {g,b}=human(K,{hip:.62,leg:0xc8b48a,shoe:0x7a5a34,lw:.13,ld:.15,lx:.09,arm:SKIN,aw:.11,al:.44,sx:.27,sy:.5,neck:.68});
 b.body.add(K.box(.42,.56,.27,SH,0,.3,0),K.box(.1,.08,.02,0x2f8c4a,-.1,.4,.14),K.box(.1,.08,.02,0xf2e04a,.1,.2,.14));
 const shell=K.ball(.3,0x3c8a3c,0,.36,-.22,1);shell.scale.set(1,1.15,.5);const rim=K.box(.6,.06,.3,0xd8b04a,0,.36,-.2);b.body.add(shell,rim);
 b.head.add(K.box(.28,.3,.27,SKIN,0,.15,0),K.box(.26,.24,.06,0xf4f4f0,0,-.05,.13),K.box(.3,.05,.04,0xf4f4f0,0,.08,.15),K.box(.11,.06,.02,0x0c0c0e,-.065,.18,.145),K.box(.11,.06,.02,0x0c0c0e,.065,.18,.145),K.box(.05,.02,.02,0x0c0c0e,0,.19,.145));
 b.cane=K.box(.04,.72,.04,0x8a5a2b,0,-.25,.05);b.aR.add(b.cane);b.body.rotation.x=.12;return g}};
S3.fighterFor.goku='goku';
// shared building blocks for the later hero files (each move still builds its own look)
S3.fx={side,summon,legs,friend,kiBall,beam,aimAt,ghost,spike,ADD,lerp,clamp01,ease};

// ---------- moves ----------
// Every Kamehameha Goku fires uses the same signature movement (Max 2026-12-09): a wind-up with the elbows drawn back
// and both hands cupping the orb together at his right hip (left hand crossing over on top), then he swings round and
// thrusts both arms straight out. kameCharge/kameFire set those poses; kameOrb grows the orb between his palms.
const kameCharge=(K,me,dur,extra={})=>{const sd=me.home.x>=0?1:-1;K.pose(me,{twist:sd*.95,lLz:-.35,lRz:.35,crouch:.14,aR:.5,aRz:-.2,aRf:-1.3,aL:.35,aLz:1.15,aLf:-.7,lean:-.05,...extra},dur)};
// release: both arms straight out, wrists together and hands still cupped around where the orb was, held for the whole beam
const kameFire=(K,me,dur,extra={})=>K.pose(me,{twist:0,lLz:-.3,lRz:.3,aL:-1.25,aR:-1.25,aLf:-.2,aRf:-.2,aLz:.45,aRz:-.45,crouch:.1,lean:.1,...extra},dur);
function kameOrb(K,me,t0,t1,size,col){const ball=kiBall(K,.05,col,0xe8f6ff);K.add(ball,(e)=>{if(e.t<t0){ball.visible=false;return true}ball.visible=true;const h1=K.hand(me,'aL'),h2=K.hand(me,'aR');ball.position.lerpVectors(h1,h2,.5);ball.scale.setScalar(1+Math.min(1,(e.t-t0)/(t1-t0))*size*(1+Math.sin(e.t*30)*.06));return e.t<t1})}
// Kamehameha: Goku crouches with cupped hands drawn back at his hip, a blue ball of ki swells between the palms, then he
// thrusts both hands forward and a blue beam with a round head crosses the field and slams the enemy back.
MV.kamehameha=(K,me,foe)=>{const tw=K.toward(me),sd=me.home.x>=0?1:-1;
 K.lamp(0x4aa0ff,(e)=>e.t<2.1&&[ (e.t<1.3?K.chest(me):K.chest(me).lerp(K.chest(foe),.5)), e.t<1?e.t*.5:e.t<1.3?.5+(e.t-1)*1.6:e.t<1.75?1:Math.max(0,1-(e.t-1.75)/.35)]);
 kameCharge(K,me,1);kameOrb(K,me,0,1,3.3,0x2f86ff);
 // then he swings round and thrusts both arms straight out, palms together, as the beam fires
 K.at(1,()=>{kameFire(K,me,1.15);const from=K.chest(me).add(K.V(0,-.05,tw*.6)),to=K.chest(foe);const bm=beam(K,.24,0x2f86ff,0xf2faff);aimAt(bm,from,to);const L=from.distanceTo(to);
  K.add(bm,(e)=>{const k=clamp01(e.t/.3);bm.setLen(L*k);bm.setR(e.t<.75?1+Math.sin(e.t*40)*.06:Math.max(.01,1-(e.t-.75)/.25));if(e.t>=.3&&!e.hit){e.hit=1;K.impact(.12,2);K.knock(foe,2.4,.6);K.ring(to,0x9fd0ff,2.2,.5,.6);K.dust(foe.pos,8,.24)}return e.t<1})});
 return 1.3};
// Ki Charge: fists clenched at his sides, Goku powers up. One white ki aura wraps him, pebbles lift off the ground around
// his feet and the ground under him cracks into a dust ring.
MV.ki_charge=(K,me)=>{K.pose(me,{aL:.25,aR:.25,aLz:-.35,aRz:.35,crouch:.1},1);K.aura(me,1.1,1.15,0xf4f8ff,0xbfe0ff);
 for(let i=0;i<7;i++){const r=K.box(.12+Math.random()*.08,.1,.13,0x8a7d62);const a=Math.random()*6.28,d=.5+Math.random()*.5;r.position.copy(me.pos).add(K.V(Math.cos(a)*d,.05,Math.sin(a)*d));const sp=.8+Math.random()*.8;
  K.add(r,(e,dt)=>{if(e.t<.9){r.position.y=.05+e.t*sp;r.rotation.x+=dt*3}else r.position.y=Math.max(.05,r.position.y-dt*5);return e.t<1.2})}
 K.flatRing(me.pos.clone().setY(.17),0xcfc6b0,1.8,.6,.5);return 0};
// Senzu Bean: Goku flicks a small green bean into the air, catches it in his mouth and crunches it; a quick green-white
// shimmer runs up his body and he bounces back up on his toes.
MV.senzu=(K,me)=>{const bean=K.ball(.09,0x8ad04a,0,0,0,1);bean.scale.set(.8,1.1,.8);const p0=K.hand(me,'aR');K.pose(me,{aR:-1.2},.4);
 K.add(bean,(e)=>{const k=clamp01(e.t/.5),hd=K.head(me).add(K.V(0,-.07,K.toward(me)*.16));bean.position.lerpVectors(p0,hd,k);bean.position.y+=Math.sin(k*Math.PI)*.7;bean.rotation.z+=.3;return k<1});
 K.at(.5,()=>{K.pose(me,{crouch:.06},.2);const sh=K.glow(.3,0xc8ffb0,.25);sh.scale.set(1,2.4,1);K.add(sh,(e)=>{sh.position.copy(me.pos).add(K.V(0,.2+e.t*1.6,0));sh.material.opacity=.25*(1-e.t/.6);return e.t<.6})});
 K.at(.75,()=>{me.vel.y+=2.2});return 0};
// Power Pole: Goku swings the red Power Pole level with both hands and it shoots out to full length, ramming the enemy in
// the chest, then snaps back to staff size.
MV.power_pole=(K,me,foe)=>{S3.tj.body(K,me,[[.15,{lean:-.12,twist:.35,crouch:.1,lL:.22,lR:-.16}],[.35,{lean:.25,twist:-.35,crouch:.14,lL:-.4,lR:.3}],[.85,{lean:.12,twist:-.18,crouch:.06,lL:-.2,lR:.15}],[1.2,{}]]);const tw=K.toward(me);K.pose(me,{aR:-1.45,aL:-1.3,lean:.08},1);const T=K.T;const geo=new T.CylinderGeometry(.075,.075,1,6);geo.translate(0,.5,0);geo.rotateX(Math.PI/2);
 const pole=new T.Mesh(geo,K.M(0xc8262e));const cap1=K.box(.17,.17,.1,0xd8a63a),cap2=K.box(.17,.17,.1,0xd8a63a);pole.add(cap1,cap2);const base=K.V();
 let L=1.1;K.add(pole,(e)=>{base.copy(K.hand(me,'aR'));pole.position.copy(base).add(K.V(0,0,-tw*.5));const tgt=K.chest(foe);const full=pole.position.distanceTo(tgt);
  if(e.t<.3)L=1.1;else if(e.t<.45)L=lerp(1.1,full,ease((e.t-.3)/.15));else if(e.t<.7)L=full;else L=lerp(full,1.1,clamp01((e.t-.7)/.18));
  pole.lookAt(tgt.x,pole.position.y,tgt.z);pole.scale.z=L;cap1.position.z=0;cap2.position.z=1;cap1.scale.z=cap2.scale.z=1/L;
  if(e.t>=.45&&!e.hit){e.hit=1;K.impact(.08,1.4);K.knock(foe,2,.3);K.ring(tgt,0xffd9a0,1.2,.35,.6)}return e.t<1});return .45};
// Flying Nimbus: Goku whistles up the golden cloud, which swoops in low; he hops on, rides a fast loop over the stage
// and hops off as it zooms away.
MV.nimbus=(K,me)=>{const cl=K.group();for(const [x,y,z,r] of [[0,0,0,.32],[.3,.02,.05,.24],[-.3,0,-.05,.25],[.12,.1,-.2,.22],[-.15,.08,.2,.22],[.5,-.03,0,.15],[-.5,-.02,.05,.16]])cl.add(K.ball(r,0xf6d84a,x,y,z,1));
 cl.scale.set(1.4,.85,1.4);const out=me.home.clone().add(K.V(me.home.x>=0?-5:5,1.5,0));const P=t=>{const a=t*Math.PI*2;return me.home.clone().add(K.V(Math.sin(a)*1.3,1.1+Math.sin(a*2)*.25,(1-Math.cos(a))*.8*K.toward(me)))};
 K.pose(me,{aR:-2.8},.3);me.flags.hold=K.now()+1.9;
 K.add(cl,(e)=>{const t=e.t;if(t<.4)cl.position.lerpVectors(out,me.home.clone().add(K.V(0,.15,0)),ease(t/.4));
  else if(t<.55){cl.position.copy(me.home).add(K.V(0,.15,0));if(!e.on){e.on=1;me.hover=.45;me.vel.y+=2}}
  else if(t<1.65){const k=(t-.55)/1.1;cl.position.copy(P(k));me.pos.copy(cl.position).add(K.V(0,.2,0));me.vel.set(0,0,0);cl.rotation.y=k*6.28}
  else{if(!e.off){e.off=1;me.hover=0;me.pos.copy(me.home).add(K.V(0,.6,0));e.from=cl.position.clone()}const k=(t-1.65)/.5;cl.position.lerpVectors(e.from,out,ease(k));return k<1}return true});return 0};
// Spirit Bomb: Goku raises both arms high and specks of energy stream in from every edge of the stage into a pale blue
// sphere above him that swells to several times his size; he hurls it and it sinks onto the enemy, pressing them into
// the ground until it bursts into a wide, slow dome of light.
MV.spirit_bomb=(K,me,foe)=>{S3.tj.body(K,me,[[.4,{lL:-.15,lR:.15,crouch:.06}],[1.9,{lL:-.18,lR:.18,crouch:.08}],[2.15,{lL:-.3,lR:.22,twist:-.2}],[2.6,{lL:-.25,lR:.18}],[2.9,{}]],{own:true});
 let sbPos=null;K.lamp(0x9fd8ff,(e)=>e.t<3.8&&[sbPos||K.head(me),e.t<1.9?e.t/1.9*.8:e.t<3.1?.8+(e.t-1.9)*.17:Math.max(0,1-(e.t-3.1)/.7)],2.6);K.pose(me,{aL:-3,aR:-3,aLz:.25,aRz:-.25},2.3);const core=K.glow(.5,0xdff4ff,.9),sh=K.glow(1,0x8fd0ff,.5);sh.add(core);core.scale.setScalar(.75);
 const top=()=>K.head(me).add(K.V(0,.35+sh.scale.x*1,0));
 for(let i=0;i<26;i++){K.at(i*.06,()=>{const m=K.glow(.09,0xc8ecff,.9);const a=Math.random()*6.28,from=me.pos.clone().add(K.V(Math.cos(a)*6,2+Math.random()*3,Math.sin(a)*6));K.add(m,(e)=>{const k=clamp01(e.t/.6);m.position.lerpVectors(from,top(),k*k);return k<1})})}
 let from;K.add(sh,(e)=>{const t=e.t;sbPos=sh.position;if(t<1.9){sh.scale.setScalar(.05+ease(clamp01(t/1.9))*1.55);sh.position.copy(top());core.material.opacity=.8+Math.sin(t*20)*.1}
  else if(t<2.6){if(!from){from=sh.position.clone();K.pose(me,{aL:-1.9,aR:-1.9,lean:.15},.5)}const k=ease((t-1.9)/.7);sh.position.lerpVectors(from,K.chest(foe).add(K.V(0,.6,0)),k)}
  else if(t<3.1){if(!e.hit){e.hit=1;K.impact(.2,3);K.knock(foe,.6,-1);K.scorch(foe.pos,1.4,0x2a2a3a,.45,6)}sh.position.copy(K.chest(foe)).add(K.V(0,.4-(t-2.6)*.8,0));sh.scale.setScalar(1.6+(t-2.6)*.5)}
  else{if(!e.burst){e.burst=1;K.flatRing(foe.pos.clone().setY(.18),0xcfeaff,4.5,.9,.55);K.dust(foe.pos,12,.3)}const k=(t-3.1)/.6;sh.scale.setScalar(1.85+k*1.6);sh.material.opacity=.5*(1-k);core.material.opacity=.9*(1-k);return k<1}return true});
 return 2.6};
// Weighted Gi: Goku pulls off his heavy weighted undershirt and wristbands and drops them; they hit the ground with a
// thud that dents it and throws up dust, and he rolls his shoulders, lighter.
MV.weighted_gi=(K,me)=>{S3.tj.body(K,me,[[.2,{crouch:.18,lL:-.15,lR:.15}],[.5,{crouch:.05,lean:-.1}],[.9,{}]],{own:true});K.pose(me,{aL:-2.9,aR:-2.9,aLz:.3,aRz:-.3},.5);const tw=K.toward(me);
 // his own gi top, as he wears it: orange with the dark blue undershirt at the collar and the blue obi, short sleeves
 const top=K.group(K.box(.5,.5,.26,OR,0,0,0),K.box(.16,.2,.02,BLU,0,.13,.14),K.box(.52,.08,.28,BLU,0,-.22,0),K.box(.09,.14,.04,BLU,.13,-.3,.15),K.box(.18,.17,.2,OR,-.32,.14,0),K.box(.18,.17,.2,OR,.32,.14,0));
 const bands=[K.box(.16,.1,.17,BLU),K.box(.16,.1,.17,BLU)],boots=[K.group(K.box(.2,.26,.23,BOOT,0,0,0),K.box(.21,.04,.24,YEL,0,.13,0)),K.group(K.box(.2,.26,.23,BOOT,0,0,0),K.box(.21,.04,.24,YEL,0,.13,0))];
 const drop=(o,land,delay,spin)=>{let v=0;o.visible=false;K.add(o,(e,dt)=>{if(e.t<delay)return true;if(!o.visible){o.visible=true;o.position.copy(K.chest(me))}const t=e.t-delay;
   if(t<.3){o.position.lerpVectors(K.head(me).add(K.V(0,.35,0)),land.clone().setY(1.3),t/.3);o.rotation.z=t*spin;return true}
   v-=16*dt;o.position.y=Math.max(.13,o.position.y+v*dt);o.rotation.z+=dt*spin*.5;
   if(o.position.y<=.13&&!o.hit){o.hit=1;o.rotation.set(-Math.PI/2*(o===top?1:0),o.rotation.y,0);const big=o===top;K.impact(big?.08:.04,big?1.5:.7);K.dust(land.clone().add(K.V(0,0,-.3)),big?4:2,big?.2:.14);K.scorch(land,big?.5:.25,0x3a3226,.5,5);K.flatRing(land.clone().setY(.17),0xb8a888,1.5,.45,.5)}return e.t<delay+2.4})};
 const base=me.pos.clone(),R=K.V(1,0,0);
 top.scale.setScalar(1.3);drop(top,base.clone().add(K.V(1.1,0,tw*.5)),0,3);drop(bands[0],base.clone().add(K.V(.55,0,tw*1.0)),.35,6);drop(bands[1],base.clone().add(K.V(1.5,0,tw*1.1)),.45,-6);
 drop(boots[0],base.clone().add(K.V(1.7,0,tw*.2)),.6,4);drop(boots[1],base.clone().add(K.V(.6,0,tw*1.6)),.7,-4);
 K.at(.55,()=>K.pose(me,{aL:-.6,aR:-.6,aLz:-.2,aRz:.2},.3));K.at(.95,()=>K.pose(me,{aL:-.2,aR:-.2,aLz:-.6,aRz:.6,crouch:.05},.5));return 0};
// Instant Transmission: two fingers to his forehead, Goku vanishes in a vertical shimmer, flickers into sight right
// behind the enemy for a moment, then is back home in another shimmer.
MV.instant_transmission=(K,me,foe)=>{K.pose(me,{aR:-2.75,aRz:-.35},.35);const flick=p=>{const m=K.box(.04,2,.04,0xf2f8ff);m.material=K.BM(0xf2f8ff,.8);m.castShadow=false;m.position.copy(p).add(K.V(0,1,0));K.add(m,(e)=>{m.scale.x=m.scale.z=1+e.t*14;m.material.opacity=.8*(1-e.t/.3);return e.t<.3})};
 K.at(.35,()=>{flick(me.pos);me.o.visible=false});const behind=()=>foe.pos.clone().add(K.V(.35,0,-K.toward(foe)*.9));
 K.at(.55,()=>{const p=behind();me.pos.copy(p);me.vel.set(0,0,0);me.flags.hold=K.now()+.6;me.o.visible=true;me.o.rotation.y=me.face+Math.PI;flick(p)});
 K.at(1.15,()=>{flick(me.pos);me.o.visible=false});K.at(1.3,()=>{me.pos.copy(me.home);delete me.flags.hold;me.o.rotation.y=me.face;me.o.visible=true;flick(me.pos)});return 0};
// Kaio-ken: a crimson aura bursts around Goku in two quick pulses (the "Kaio-ken!" ignition) and stays roaring for a
// moment, with red ki streaks shooting up and the ground blowing away in a ring.
MV.kaioken=(K,me)=>{K.pose(me,{aL:.2,aR:.2,aLz:-.5,aRz:.5,crouch:.12,lean:-.08},.9);K.aura(me,1.4,1.3,0xff3030,0xffb0a0);
 for(const d of [0,.22])K.at(d,()=>{K.flatRing(me.pos.clone().setY(.17),0xff5a4a,2.6,.4,.5);const pulse=K.glow(.6,0xff4a3a,.35);pulse.scale.set(.6,1.1,.6);K.add(pulse,(e)=>{pulse.position.copy(K.chest(me));pulse.scale.set(.6+e.t*3,1.1+e.t*4,.6+e.t*3);pulse.material.opacity=.35*(1-e.t/.3);return e.t<.3})});
 for(let i=0;i<8;i++)K.at(.2+i*.1,()=>{const s=K.box(.05,.55,.05,0xff6a5a);s.material=K.BM(0xff7a6a,.7);s.castShadow=false;const a=Math.random()*6.28;s.position.copy(me.pos).add(K.V(Math.cos(a)*.35,.3,Math.sin(a)*.35));K.add(s,(e)=>{s.position.y+=.06;s.material.opacity=.7*(1-e.t/.35);return e.t<.35})});
 K.dust(me.pos,6,.22);return 0};
// Super Kamehameha: Goku leaps high into the air, winds up with the same cupped-hands Kamehameha stance and fires a much bigger Kamehameha down at an
// angle; the beam drills the enemy into the ground and leaves a crater.
MV.super_kame=(K,me,foe)=>{const tw=K.toward(me);
 K.lamp(0x3290ff,(e)=>e.t<2.6&&[(e.t<1.1?K.chest(me):K.chest(me).lerp(foe.pos,.6)),e.t<.35?0:e.t<1.1?(e.t-.35)*.6:e.t<1.3?.45+(e.t-1.1)*2.75:e.t<2.0?1:Math.max(0,1-(e.t-2)/.5)],2.8);me.hover=2.2;me.vel.y+=7;K.pose(me,{lL:-.9,lR:.4},2);
 K.at(.35,()=>kameCharge(K,me,.75,{lLz:-.15,lRz:.15,crouch:0}));kameOrb(K,me,.35,1.1,4.6,0x3290ff);
 K.at(1.1,()=>{kameFire(K,me,1.15,{aL:-.8,aR:-.8,lean:.3,lLz:-.1,lRz:.1,crouch:0});const from=K.chest(me).add(K.V(0,-.2,tw*.5)),to=foe.pos.clone().add(K.V(0,.5,0));const bm=beam(K,.42,0x3290ff,0xf6fbff);aimAt(bm,from,to);const L=from.distanceTo(to);
  K.add(bm,(e)=>{bm.setLen(L*clamp01(e.t/.25));bm.setR(e.t<.8?1+Math.sin(e.t*36)*.07:Math.max(.01,1-(e.t-.8)/.25));if(e.t>=.25&&!e.hit){e.hit=1;K.impact(.18,2.8);K.knock(foe,1.6,-.5);K.scorch(foe.pos,1.1,0x2a2a3a,.55,6);K.flatRing(foe.pos.clone().setY(.18),0x9fd0ff,3.2,.6,.55);K.dust(foe.pos,12,.28)}
   if(e.t>.3&&e.t<.8&&Math.random()<.3)K.dust(foe.pos,1,.2);return e.t<1.05})});
 K.at(2,()=>{me.hover=0});return 1.35};
// Ultra Instinct: the first time, Goku goes still, a silver-blue aura wisps up around him and his hair and eyes turn
// silver (his model changes). After that the card is a calm dodge: he sways aside from a flurry of ki shots without
// looking, each one passing through the space he just left.
MV.ultra_instinct=(K,me,foe)=>{if(me.fig!=='goku_ui'){K.pose(me,{aL:-.3,aR:-.3,aLz:-.25,aRz:.25},1.5);K.aura(me,1.6,1.15,0xbfd8ff,0xffffff);
  for(let i=0;i<10;i++)K.at(i*.12,()=>{const w=K.box(.03,.3,.03,0xffffff);w.material=K.BM(0xe8f2ff,.8);w.castShadow=false;const a=Math.random()*6.28;w.position.copy(me.pos).add(K.V(Math.cos(a)*.4,.2,Math.sin(a)*.4));K.add(w,(e)=>{w.position.y+=.035;w.position.x+=Math.sin(e.t*14)*.01;w.material.opacity=.8*(1-e.t/.6);return e.t<.6})});
  K.at(.8,()=>{K.setFig(me,'goku_ui');K.impact(.06,.8);K.flatRing(me.pos.clone().setY(.17),0xd8e8ff,2.4,.7,.5)});return 0}
 for(let i=0;i<3;i++)K.at(i*.34,()=>{const from=K.chest(foe),to=K.chest(me).add(K.V(0,0,K.toward(me)*-2));const ball=kiBall(K,.13,0xffd04a,0xffffff);const dx=i%2?.75:-.75;
  K.at(.13,()=>{const cp=ghost(summon(K,'goku_ui',me.pos.clone(),K.toward(me)).o,K,.45);K.add(cp,(e)=>{cp.traverse(m=>{if(m.isMesh)m.material.opacity=.45*(1-e.t/.35)});return e.t<.35});
   me.pos.x=me.home.x+dx;me.flags.hold=K.now()+.25;K.pose(me,{lean:-.15},.25)});
  K.fly(ball,from,to,.38,0,()=>{});K.at(.4,()=>{delete me.flags.hold})});return 0};
// Kaio-ken Times Twenty: the red aura explodes to several times Goku's size, the ground splits under him, and he rockets
// across the stage in a crimson streak to bury one enormous punch in the enemy, launching them away.
MV.kaioken20=(K,me,foe)=>{const tw=K.toward(me);
 K.lamp(0xff3a2a,(e)=>e.t<1.6&&[K.chest(me),e.t<.3?e.t/.3*.7:e.t<1.1?.7:Math.max(0,.7-(e.t-1.1)*1.4)],2);K.pose(me,{aR:.6,aL:-.4,crouch:.16,lean:.2},.6);K.aura(me,1.4,1.75,0xff2424,0xffc0b0);
 K.scorch(me.pos,.9,0x3a1a12,.45,4);K.dust(me.pos,8,.24);
 K.at(.55,()=>{const start=me.pos.clone(),end=foe.pos.clone().add(K.V(0,0,-tw*.65));me.flags.hold=K.now()+.9;K.pose(me,{aR:-1.6,aL:.5,lean:.35},.6);
  // red speed lines streaming off him as he rockets in (thin, at several heights), no solid slab
  const lines=[];for(let i=0;i<7;i++){const l=K.box(.035,.035,1,0xff6a5a);l.material=K.BM(0xff6a5a,.75);l.castShadow=false;l.userData.y=.3+i*.2;l.userData.x=(i%3-1)*.16;lines.push(l);K.s.fxRoot.add(l)}
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.18);me.pos.lerpVectors(start,end,k);const a=Math.max(0,1-(e.t-.18)/.3);
   lines.forEach((l,i)=>{const len=Math.max(.01,start.distanceTo(me.pos)*(.5+(i%3)*.2));l.scale.z=len;l.position.copy(me.pos).add(K.V(l.userData.x,l.userData.y,-tw*len/2));l.material.opacity=.75*a});
   if(e.t>=.48){lines.forEach(l=>{K.s.fxRoot.remove(l);l.geometry.dispose();l.material.dispose()});return false}return true});
  K.at(.18,()=>{K.impact(.16,2.8);K.knock(foe,3.6,1.6,4);K.ring(K.chest(foe),0xff7a6a,2.6,.45,.7);K.ring(K.chest(foe),0xffd0c0,1.6,.3,.6);K.dust(foe.pos,8,.25)})});
 return .73};
// Super Saiyan: the first time, Goku clenches and roars, a golden aura blasts up around him and his hair flares gold and
// stands on end (his model changes). After that the card is a golden flare: the aura blazes up and blows a ring of dust.
MV.super_saiyan=(K,me)=>{if(me.fig==='goku'){K.pose(me,{aL:.3,aR:.3,aLz:-.6,aRz:.6,crouch:.16,lean:-.15},1.3);K.aura(me,1.5,1.4,0xffd84a,0xfff4b0);
  K.at(.75,()=>{K.setFig(me,'goku_ssj');K.impact(.1,1.6);K.flatRing(me.pos.clone().setY(.17),0xffe27a,3,.6,.55);K.dust(me.pos,10,.26)});return 0}
 K.pose(me,{aL:.2,aR:.2,aLz:-.45,aRz:.45,crouch:.08},.7);K.aura(me,.9,1.25,0xffd84a,0xfff4b0);K.at(.15,()=>{K.flatRing(me.pos.clone().setY(.17),0xffe27a,2.2,.5,.5);K.dust(me.pos,6,.22)});return 0};
// Afterimage Technique: Goku blurs to the side so fast that a see-through copy of him is left standing in his spot; the
// copy flickers and thins away while he is already somewhere else.
MV.zanzoken=(K,me)=>{const copy=ghost(summon(K,me.fig,me.pos.clone(),K.toward(me)).o,K,.7);const dx=me.home.x>=0?-1.1:1.1;
 me.pos.x=me.home.x+dx;me.flags.hold=K.now()+.8;K.at(.8,()=>{delete me.flags.hold});
 K.add(copy,(e)=>{copy.visible=e.t<.35||Math.floor(e.t*18)%2===0;copy.traverse(m=>{if(m.isMesh)m.material.opacity=.7*(1-e.t/1)});copy.scale.x=1+e.t*.15;return e.t<1});return 0};
// Krillin: Destructo Disc. Krillin runs in, raises one hand and a flat, buzzing yellow disc spins up over his palm; he
// throws it and it curves across the stage and slices straight through the enemy and on out of the stage.
MV.krillin=(K,me,foe)=>{
 let dp=null;const spot=side(K,me,1.2,.15);const T=K.T;const disc=new T.Mesh(new T.CylinderGeometry(.05,.05,.02,20),K.BM(0xfff07a,.9));const rim=new T.Mesh(new T.RingGeometry(.04,.052,20),K.BM(0xffd23a,.9));rim.rotation.x=-Math.PI/2;disc.add(rim);
 friend(K,me,'krillin',spot,1.1,(n,t)=>{n.b.aR.rotation.x=t<.6?-3:lerp(-3,-1.2,clamp01((t-.6)/.15));if(!n.thrown&&t>=.6){n.thrown=1}});
 K.lamp(0xffe24a,(e)=>e.t<1.5&&[dp||K.chest(me),dp?1:0]&&[dp||K.chest(me),!dp?0:e.t<.6?(e.t-.4)*2.5:e.t<1.2?.6:Math.max(0,.6-(e.t-1.2)*2)],1.6);
 let from;K.add(disc,(e)=>{const t=e.t-.4;dp=disc.position;if(t<0){disc.visible=false;return true}disc.visible=true;disc.rotation.y+=.9;
  if(t<.6){disc.position.copy(spot).add(K.V(0,1.55+.25,0));const s=.05+ease(t/.6)*12;disc.scale.set(s,1,s)}
  else{if(!from)from=disc.position.clone();const to=K.chest(foe),k=(t-.6)/.4;const end=to.clone().add(to.clone().sub(from).setLength(4));disc.position.lerpVectors(from,end,k);disc.position.x+=Math.sin(k*Math.PI)*.8;
   if(k>=.45&&!e.hit){e.hit=1;K.impact(.08,1.4);K.knock(foe,.8,.2);for(let i=0;i<6;i++){const sp=K.box(.04,.04,.04,0xfff2a0);sp.position.copy(to);const v=K.V((Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4);K.add(sp,(e2,dt)=>{sp.position.addScaledVector(v,dt);v.y-=8*dt;return e2.t<.4})}}return k<1}return true});
 return 1.18};
// Piccolo: Special Beam Cannon. Piccolo strides in, two fingers pressed to his forehead crackling as the charge builds at
// the fingertips, then thrusts them forward: a thin yellow beam with a tight spiral wound around it drills the enemy.
MV.piccolo=(K,me,foe)=>{const spot=side(K,me,1.4,.3);let tip=null;
 K.lamp(0xffe46a,(e)=>e.t<2.6&&[tip||spot.clone().add(K.V(0,1.9,0)),e.t<.4?0:e.t<1.55?(e.t-.4)*.35:e.t<2.15?.9:Math.max(0,.9-(e.t-2.15)/.4)],2);
 const n=friend(K,me,'piccolo',spot,1.9,(n,t)=>{if(t<1.1){n.b.aR.rotation.x=-2.75;n.b.aR.rotation.z=-.3}else{n.b.aR.rotation.x=-1.55;n.b.aR.rotation.z=0}});
 K.at(.4,()=>{const sp=K.glow(.04,0xfff2a0);K.add(sp,(e)=>{n.o.updateMatrixWorld(true);tip=n.b.aR.localToWorld(K.V(0,-.78,0));sp.position.copy(tip);sp.scale.setScalar(1+Math.min(1,e.t/1.1)*5*(1+Math.sin(e.t*50)*.2));
   if(e.t<1.1&&Math.random()<.4){const j=K.box(.03,.03,.35,0xfff8c0);j.position.copy(tip).add(K.V((Math.random()-.5)*.25,(Math.random()-.5)*.25,(Math.random()-.5)*.25));j.rotation.set(Math.random()*3,Math.random()*3,0);K.add(j,(e2)=>e2.t<.06)}return e.t<1.15})});
 K.at(1.55,()=>{n.o.updateMatrixWorld(true);const from=n.b.aR.localToWorld(K.V(0,-.78,0)),to=K.chest(foe);const bm=beam(K,.075,0xffe46a,0xffffff);aimAt(bm,from,to);const L=from.distanceTo(to);
  const coil=K.group();for(let i=0;i<40;i++){const s=K.box(.06,.06,.12,0xb46aff);s.material=K.BM(0xc68aff,.9);s.castShadow=false;coil.add(s)}aimAt(coil,from,to);
  K.add(bm,(e)=>{const len=L*clamp01(e.t/.18);bm.setLen(len);coil.children.forEach((s,i)=>{const z=i/40*L;s.visible=z<len;const a=z*7-e.t*25;s.position.set(Math.cos(a)*.2,Math.sin(a)*.2,z);s.rotation.z=a});
   const r=e.t<.6?1:Math.max(.01,1-(e.t-.6)/.2);bm.setR(r);coil.scale.set(r,r,1);
   if(e.t>=.18&&!e.hit){e.hit=1;K.impact(.12,2.2);K.knock(foe,2,.4);K.ring(to,0xd8a6ff,1.6,.4,.6)}return e.t<.8});K.add(coil,(e)=>e.t<.8)});
 return 1.73};
// Gohan: Masenko. Kid Gohan runs in, raises both palms flat together above his forehead while yellow ki gathers between
// them, then swings them forward and a broad, crackling yellow wave pours out at the enemy.
MV.gohan=(K,me,foe)=>{const spot=side(K,me,1.1,.35);
 K.lamp(0xffd23a,(e)=>e.t<2.3&&[e.t<1.25?spot.clone().add(K.V(0,1.4,0)):spot.clone().lerp(K.chest(foe),.5).setY(1),e.t<.4?0:e.t<1.25?(e.t-.4)*.6:e.t<1.8?1:Math.max(0,1-(e.t-1.8)/.4)]);
 const n=friend(K,me,'gohan',spot,1.5,(n,t)=>{const up=t<.85;n.b.aR.rotation.x=n.b.aL.rotation.x=up?-3:-1.7;n.b.aR.rotation.z=up?-.25:-.1;n.b.aL.rotation.z=up?.25:.1});
 K.at(.4,()=>{const g=kiBall(K,.05,0xffd23a,0xfffbe0);K.add(g,(e)=>{g.position.copy(n.o.position).add(K.V(0,1.42,K.toward(me)*.05));g.scale.setScalar(1+Math.min(1,e.t/.85)*3.2);return e.t<.85})});
 K.at(1.25,()=>{const from=n.o.position.clone().add(K.V(0,.75,K.toward(me)*.35)),to=K.chest(foe);const w=beam(K,.22,0xffcf2a,0xfff6c0);aimAt(w,from,to);const L=from.distanceTo(to);
  K.add(w,(e)=>{w.setLen(L*clamp01(e.t/.25));w.userData.body.scale.x=1.6*(e.t<.55?1:Math.max(.01,1-(e.t-.55)/.2));w.userData.body.scale.y=.7*(e.t<.55?1:Math.max(.01,1-(e.t-.55)/.2));w.userData.cor.scale.x=w.userData.body.scale.x*.8;w.userData.cor.scale.y=w.userData.body.scale.y;w.userData.head.scale.set(1.6,.8,1);
   if(e.t>=.25&&!e.hit){e.hit=1;K.impact(.1,1.8);K.knock(foe,1.8,.5);K.ring(to,0xffe27a,1.8,.4,.6);K.dust(foe.pos,5,.2)}return e.t<.78})});
 return 1.5};
// Chi-Chi's Feast: Chi-Chi marches in carrying a low table loaded with a mountain of food; Goku wolfs it down, the plates
// stacking up empty one after another, and a warm glow runs over him.
MV.chichi=(K,me)=>{S3.tj.body(K,me,[[.3,{lean:.1,twist:.15}],[1.9,{lean:.05,twist:.1}],[2.4,{}]],{own:true});const tw=K.toward(me);const spot=me.home.clone().add(K.V(.35,0,tw*.75));
 const table=K.group(K.box(.9,.06,.5,0x8a5a2b,0,.34,0),K.box(.06,.32,.06,0x6b4223,-.38,.16,-.18),K.box(.06,.32,.06,0x6b4223,.38,.16,-.18),K.box(.06,.32,.06,0x6b4223,-.38,.16,.18),K.box(.06,.32,.06,0x6b4223,.38,.16,.18));
 const food=[];const FOOD=[[0xf4efe2,.13],[0xb8642a,.12],[0xe2c06a,.11],[0x6aa84a,.1],[0xc8452a,.11],[0xf2d8a0,.12]];FOOD.forEach(([c,r],i)=>{const plate=K.cyl(.14,.12,.03,0xe8eef2,-.3+(i%3)*.3,.39,(i<3?-.1:.12),10);const d=K.ball(r*.8,c,0,.07,0,1);d.scale.y=.6;plate.add(d);table.add(plate);food.push(d)});
 const n=friend(K,me,'chichi',spot.clone().add(K.V(.95,0,-tw*.2)),1.9,(n,t)=>{n.b.aL.rotation.x=n.b.aR.rotation.x=t<.25?-1.4:-.2});
 const enter=spot.clone().add(K.V(3,0,tw*.6));table.scale.setScalar(1.35);
 K.add(table,(e)=>{const t=e.t;if(t<.4)table.position.lerpVectors(enter,spot,t/.4);else if(t<2.3){table.position.copy(spot);const k=Math.floor((t-.65)/.22);food.forEach((d,i)=>{d.visible=i>=k});
   if(t>.6&&t<1.9){K.pose(me,{aR:Math.sin(t*22)*.6-1.3,aL:Math.cos(t*22)*.6-1.3},.1)}}else{const k=(t-2.3)/.4;table.position.lerpVectors(spot,enter,k);return k<1}return true});
 K.at(1.9,()=>{const gl=K.glow(.5,0xffe2a0,.22);gl.scale.set(.8,1.6,.8);K.add(gl,(e)=>{gl.position.copy(K.chest(me));gl.material.opacity=.22*(1-e.t/.6);return e.t<.6});me.vel.y+=1.8});return 0};
// Dragon Fist: Goku dashes in and drives his fist straight through the enemy; a golden Eastern dragon bursts out of the
// punch, coils around the enemy and rises into the sky with them caught in its body.
MV.dragon_fist=(K,me,foe)=>{const tw=K.toward(me);const start=me.pos.clone(),end=foe.pos.clone().add(K.V(0,0,-tw*.6));me.flags.hold=K.now()+1.7;K.pose(me,{aR:-1.6,aL:.6,lean:.3},.9);
 K.add(K.group(),(e)=>{me.pos.lerpVectors(start,end,ease(clamp01(e.t/.3)));return e.t<.3});
 const GOLD=0xf2c230,DARK=0xc98e1a,N=22;const segs=[];for(let i=0;i<N;i++){const s=.55*(1-i/N*.6);const m=K.box(s,s,s*1.2,i%2?GOLD:DARK);const fin=K.box(.03,s*.6,s*.5,0xe85a2a,0,s*.6,0);m.add(fin);segs.push(m);K.s.fxRoot.add(m)}
 const head=K.group(K.box(.42,.32,.5,GOLD,0,0,0),K.box(.34,.12,.34,0xe8b02a,0,-.16,.2),K.box(.08,.06,.02,0xd8102a,-.13,.08,.25),K.box(.08,.06,.02,0xd8102a,.13,.08,.25));
 for(const s of [-1,1]){const h=K.cone(.05,.4,0xfff1c8,s*.14,.28,-.12,4);h.rotation.x=-.9;const w=K.box(.02,.02,.55,0xfff1c8,s*.18,-.05,.4);w.rotation.y=s*.4;head.add(h,w)}head.scale.setScalar(1.5);K.s.fxRoot.add(head);
 const c=()=>foe.pos.clone();const P=u=>{if(u<.25){const k=u/.25;return end.clone().add(K.V(0,1,0)).lerp(c().add(K.V(0,1,tw*1.2)),k)}const k=(u-.25)/.75,a=k*Math.PI*3.2;return c().add(K.V(Math.sin(a)*1.15,1+k*2.6,Math.cos(a)*1.15*tw))};
 const tmp=K.V();K.add(head,(e)=>{const t=e.t-.28;if(t<0){head.visible=false;segs.forEach(s=>s.visible=false);return true}const u=t/1.4;
  if(!e.hit){e.hit=1;K.impact(.16,2.4);K.ring(K.chest(foe),0xffe27a,2,.4,.6);foe.vel.y+=3;foe.hover=1.6}
  head.visible=u<1.15;const hp=P(Math.min(1.1,u));head.position.copy(hp);tmp.copy(P(Math.min(1.1,u+.02)));head.lookAt(tmp);
  segs.forEach((s,i)=>{const uu=u-.03*(i+1);s.visible=uu>0&&uu<1.1;if(s.visible){s.position.copy(P(uu));tmp.copy(P(uu+.02));s.lookAt(tmp)}});
  if(u>1.15){segs.forEach(s=>{K.s.fxRoot.remove(s);s.geometry.dispose()});foe.hover=0;return false}return true});
 K.at(1.75,()=>{foe.hover=0});return .3};
// Master Roshi: the old master hobbles in on his cane, throws off the act and bulks up into his huge MAX POWER form
// right in front of Goku, a shell-shaped green barrier rising behind his guard, then deflates and toddles off.
MV.master_roshi=(K,me)=>{const spot=me.pos.clone().add(K.V(.9,0,K.toward(me)*.9));let shield;
 friend(K,me,'roshi',spot,1.6,(n,t)=>{const k=t<.35?ease(t/.35):t>1.3?1-ease((t-1.3)/.3):1;n.b.body.scale.set(1+k*.9,1+k*.45,1+k*.8);n.b.lL.scale.set(1+k*.6,1,1+k*.6);n.b.lR.scale.set(1+k*.6,1,1+k*.6);n.b.body.rotation.x=.12*(1-k);n.b.aL.rotation.x=n.b.aR.rotation.x=-1.3*k;n.b.aL.rotation.z=.4*k;n.b.aR.rotation.z=-.4*k;
  if(t>.35&&!shield){shield=K.glow(1,0x6ad88a,.001);shield.scale.set(1.5,1.2,.5);K.add(shield,(e)=>{shield.position.copy(n.o.position).add(K.V(0,1,K.toward(me)*.45));shield.material.opacity=.32*Math.min(1,e.t/.15)*(e.t>.9?Math.max(0,1-(e.t-.9)/.3):1);return e.t<1.2})}});
 return 0};
// Solar Flare: Goku spreads his fingers on either side of his face and his head gives off a burst of white light (only a
// glow around him, never the whole screen); the enemy reels back shielding their eyes and stays dazed for a moment.
MV.solar_flare=(K,me,foe)=>{S3.tj.body(K,me,[[.15,{lean:-.12,crouch:.08,lL:.1,lR:-.1}],[.35,{lean:-.22,crouch:.14,lL:.15,lR:-.15}],[.9,{lean:-.1,crouch:.06}],[1.2,{}]]);K.pose(me,{aL:-2.7,aR:-2.7,aLz:.55,aRz:-.55},.9);
 K.at(.35,()=>{const g=K.glow(.3,0xfff8d8,.001);K.add(g,(e)=>{g.position.copy(K.head(me));const k=e.t<.12?e.t/.12:Math.max(0,1-(e.t-.12)/.6);g.scale.setScalar(1+e.t*6);g.material.opacity=.45*k;return e.t<.72});
  for(let i=0;i<10;i++){const r=K.box(.03,.03,1.3,0xfff4c0);r.material=K.BM(0xfff4c0,.6);r.castShadow=false;const a=i/10*Math.PI*2;K.add(r,(e)=>{r.position.copy(K.head(me));r.rotation.set(Math.cos(a),a,0);r.translateZ(.4+e.t*2.2);r.material.opacity=.6*(1-e.t/.5);return e.t<.5})}
  K.at(.15,()=>{K.pose(foe,{aL:-2.6,aR:-2.6,aLz:.3,aRz:-.3,lean:-.25},1.2);K.knock(foe,.5);
   for(let i=0;i<3;i++){const s=K.box(.07,.07,.07,0xffe27a);K.add(s,(e)=>{const a=e.t*5+i*2.1;s.position.copy(K.head(foe)).add(K.V(Math.cos(a)*.3,.22,Math.sin(a)*.3));s.rotation.y+=.2;return e.t<1.2})}})});
 return .5};

// How each move uses the stage (see S3.use): d = seconds until it lands, len = seconds Goku's body is taken,
// quick = small self effect that can overlap, big = never overlaps another big move.
const Q={k:'quick'};
Object.assign(S3.meta,{ki_charge:Q,senzu:Q,weighted_gi:Q,kaioken:Q,zanzoken:Q,
 kamehameha:{d:1.3,len:1.95},power_pole:{d:.45,len:1.1},nimbus:{d:0,len:2.1},spirit_bomb:{k:'big',d:2.6,len:3.4},instant_transmission:{d:0,len:1.4},
 super_kame:{k:'big',d:1.35,len:2.3},kaioken20:{d:.73,len:1.5},krillin:{d:1.18,len:1.6},piccolo:{d:1.73,len:2.2},gohan:{d:1.5,len:1.9},chichi:{d:0,len:2.4},
 dragon_fist:{k:'big',d:.3,len:1.8},master_roshi:{d:0,len:1.5},solar_flare:{d:.5,len:1.1},
 // first use transforms (takes the body, never overlaps a big move); later uses are quick
 super_saiyan:(K,me)=>me.fig==='goku'?{k:'big',d:0,len:1.3}:Q,
 ultra_instinct:(K,me)=>me.fig!=='goku_ui'?{k:'big',d:0,len:1.6}:{d:0,len:1.1}});
// win pose: Goku scratches the back of his head with a big carefree grin, other hand loose at his side
S3.wins=S3.wins||{};
S3.wins.goku=(K,me)=>{K.pose(me,{aR:-2.75,aRz:-.35,aRf:-2.25,aL:-.15,aLz:.15,aLf:-.25,look:.12,lean:-.06,twist:-.1})};
})();
