// Frieza's monsters on the pixel stage (Dragon Ball Z, Namek / the Saiyan saga): the Saibamen and the Ginyu Force.
// Both fight on Namek with Frieza.
// Saibaman (anime): about 1.2 m, green, a bulbous head ridged like a brain, red eyes, a lipless grin, segmented
// arms ending in claws, a slim plated body. Moves from the show: leaping on an enemy and clawing; the top of the head
// splitting open to spit acid that eats through stone; latching round an enemy (Yamcha) and self-destructing.
// Ginyu Force (anime): Captain Ginyu (purple skin, two black horns, black eyes), Jeice (red skin, long white hair),
// Burter (tall, blue, round eyes, bald), Recoome (huge, pale, orange hair) and Guldo (short, green, four eyes); white
// Frieza-force armour with yellow shoulder plates, dark body suits, white gloves and boots. Crusher Ball: Jeice raises
// a hand, a red ball of ki swells over it, he throws it. Fighting Poses: all five strike their pose in a row.
// Recoome Eraser Gun: a pink beam from his mouth. Body Change: Ginyu throws his arms wide and a golden beam from his
// body hits the target, their souls trading places. No text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fx||!S3.dn||!S3.jw)return;const F=S3.figs,MV=S3.moves;
const {clamp01,ease,kiBall,beam,aimAt}=S3.fx;const {swing,spray,fxBox}=S3.tj;const {fwd}=S3.ed;const {REST}=S3.dk;const {person,healGlow,sparkle,after,ghostMesh}=S3.sai;const {glowBox}=S3.jw;const {runTo,beside}=S3.dn;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};

// ---------------- Saibaman ----------------
const SG=0x5ab84a,SG2=0x3e8e36,SG3=0x8ad46a,SRED=0xd02020;
function saiBuild(K){const g=K.group(),b={};const T=K.T;
 // legs: thin, plated, three-toed feet
 b.legH=.5;for(const sd of [-1,1]){const l=K.group();l.position.set(sd*.08,.5,0);g.add(l);l.add(K.box(.1,.26,.11,SG,0,-.12,0));const kn=K.group();kn.position.y=-.25;l.add(kn);kn.add(K.box(.09,.24,.1,SG2,0,-.12,0),K.box(.13,.04,.18,SG2,0,-.24,.03));
  for(let i=0;i<3;i++)kn.add(K.box(.03,.025,.06,SG3,(i-1)*.04,-.25,.13));b[sd<0?'lL':'lR']=l;b[sd<0?'lLk':'lRk']=kn}
 const body=K.group();body.position.y=.5;g.add(body);b.body=body;
 // a slim plated torso: overlapping ridged plates down the front
 body.add(K.box(.28,.36,.18,SG,0,.18,0));for(let i=0;i<4;i++)body.add(K.box(.22-i*.02,.05,.02,SG3,0,.06+i*.08,.095));body.add(K.box(.3,.06,.2,SG2,0,.36,0));
 // arms: segmented, ending in three long claws
 for(const sd of [-1,1]){const a=K.group();a.position.set(sd*.19,.34,0);body.add(a);for(let i=0;i<3;i++)a.add(K.box(.09-i*.005,.06,.09-i*.005,i%2?SG2:SG,0,-.04-i*.065,0));
  const f=K.group();f.position.y=-.2;a.add(f);for(let i=0;i<3;i++)f.add(K.box(.08,.06,.08,i%2?SG:SG2,0,-.04-i*.06,0));for(let i=0;i<3;i++){const c=K.box(.018,.11,.022,0xe8f0d0,(i-1)*.025,-.24,.03);c.rotation.x=-.3;f.add(c)}
  b[sd<0?'aL':'aR']=a;b[sd<0?'aLf':'aRf']=f}
 const neck=K.box(.08,.08,.08,SG2,0,.42,0);body.add(neck);
 // the head: a bulbous faceted dome, ridged like a brain, with a hinged top half (it opens to spit acid)
 const head=K.group();head.position.y=.46;body.add(head);b.head=head;
 head.scale.setScalar(1.25);const low=K.box(.22,.16,.2,SG,0,.08,.02);head.add(low);head.add(K.box(.07,.03,.02,SRED,-.055,.12,.123),K.box(.07,.03,.02,SRED,.055,.12,.123),K.box(.03,.032,.021,0x200808,-.055,.12,.126),K.box(.03,.032,.021,0x200808,.055,.12,.126),K.box(.22,.03,.04,SG2,0,.15,.115));
 head.add(K.box(.12,.025,.02,0x2a5a22,0,.05,.122));for(let i=0;i<4;i++)head.add(K.box(.018,.02,.012,0xf0f0e0,-.03+i*.02,.045,.125));
 const top=K.group();top.position.set(0,.16,-.1);head.add(top);b.top=top;const dome=K.ball(.2,SG,0,.1,.07,1);dome.scale.set(1,.75,1);top.add(dome);
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const r=K.box(.035,.035,.16,i%2?SG3:SG2,Math.cos(a)*.13,.15,.07+Math.sin(a)*.13);r.rotation.y=-a+Math.PI/2;r.rotation.x=.5;top.add(r)}top.add(K.box(.2,.035,.035,SG3,0,.24,.07),K.box(.035,.035,.22,SG3,0,.24,.07));
 g.userData.b=b;return g}
function saiIdle(f,t,dt){const b=f.b,p=f.pose;if(b.top)b.top.rotation.x+=((p.open||0)-b.top.rotation.x)*Math.min(1,dt*18)}
F.saibaman={height:1.2,idle:saiIdle,build:K=>saiBuild(K)};
// a lunge that arcs through the air (a leap), landing at `to`
function leapTo(K,me,to,t0,d,h){const o0=me.o;K.at(t0,()=>{const a=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/d);me.pos.lerpVectors(a,to,ease(k));me.pos.y=Math.sin(k*Math.PI)*h;me.o.position.y=me.pos.y;me.vel.set(0,0,0);const dd=to.clone().sub(a);if(dd.lengthSq()>.01)me.o.rotation.y=Math.atan2(dd.x,dd.z);if(k>=1){me.pos.y=0;K.dust(me.pos,2,.12)}return k<1})})}

// Saibaman Claws: it springs at the enemy, claws raised, rakes down with one hand and across with the other, and
// hops back
MV.sai_claw=(K,me,foe)=>{const o0=me.o;hold(K,me,1.5);const home=me.pos.clone();
 swing(K,me,[[0,REST],[.15,{crouch:.35,lean:.2,aR:-.6,aL:-.6},'in'],[.3,{crouch:0,aR:-2.6,aRf:-.6,aL:-2.5,aLf:-.6,lean:-.1}],[.55,{aR:-2.7,aRf:-.5,aL:-2.6,aLf:-.5}],[.62,{aR:-.4,aRf:-.2,lean:.35,twist:-.3},'snap'],[.75,{aL:-1.3,aLz:.6,aLf:-.1,aR:-.6,twist:.4,lean:.3},'snap'],[1.0,{aL:-.9,aLz:.3,twist:.2,lean:.2}],[1.4,REST]],{rate:16});
 leapTo(K,me,spotBy(K,me,foe,.85),.2,.4,.9);
 for(const [t,col] of [[.62,0xd8f0b0],[.75,0xd8f0b0]])K.at(t,()=>{if(me.o!==o0)return;const c=K.chest(foe);for(let i=0;i<3;i++){const s=fxBox(K,.03,.5,.03,col,.9);s.castShadow=false;s.position.copy(c).add(K.V((i-1)*.08,0,0));s.rotation.z=t<.7?.3:1.3;K.add(s,(e)=>{s.material.opacity=.9*(1-e.t/.2);return e.t<.2})}K.impact(.05,1.2);K.knock(foe,.15,.02);spray(K,c,0x9a1020,1)});
 leapTo(K,me,home,1.0,.35,.5);return .62};

// Acid Spit (the card: the top of its head split open): it rears back, the top of its skull hinges open and it spits
// a glob of green acid that lands on the enemy and smokes, eating at them
MV.sai_acid=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);
 swing(K,me,[[0,REST],[.25,{lean:-.25,look:.3,aR:-.4,aL:-.4,open:.9},'io'],[.45,{lean:-.3,look:.35,open:1.1}],[.55,{lean:.3,look:-.15,open:1.2},'snap'],[1.1,{lean:.1,open:1.1}],[1.5,Object.assign({open:0},REST)]],{rate:14});
 K.at(.55,()=>{if(me.o!==o0)return;me.o.updateMatrixWorld(true);const a=me.b.head.localToWorld(K.V(0,.14,.05)),c=K.chest(foe);const blob=glowBox(K,.16,.16,.16,0x8ae83a,0,0,0,.95);blob.castShadow=false;blob.position.copy(a);const mid=a.clone().lerp(c,.5).add(K.V(0,.5,0));
  K.add(blob,(e)=>{const u=clamp01(e.t/.35);blob.position.copy(a.clone().lerp(mid,u).lerp(mid.clone().lerp(c,u),u));blob.rotation.x+=.3;blob.rotation.y+=.2;if(Math.random()<.8){const d=fxBox(K,.06,.06,.06,0x6ac82a,.8);d.castShadow=false;d.position.copy(blob.position);K.add(d,(e2)=>{d.position.y-=.01;d.material.opacity=.8*(1-e2.t/.25);return e2.t<.25})}
   if(u>=1){K.impact(.05,1.2);K.knock(foe,.12,.02);for(let i=0;i<10;i++){const s=fxBox(K,.05,.05,.05,0x8ae83a,.9);s.castShadow=false;s.position.copy(c).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.6,(Math.random()-.5)*.3));K.add(s,(e2,dt)=>{s.position.y-=.6*dt;s.material.opacity=.9*(1-e2.t/.6);return e2.t<.6})}
    K.add(K.group(),(e2)=>{if(Math.random()<.5){const sm=fxBox(K,.12,.12,.12,0xc8d8b0,.5);sm.castShadow=false;sm.position.copy(K.chest(foe)).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.6,(Math.random()-.5)*.3));K.add(sm,(e3)=>{sm.position.y+=.012;sm.scale.setScalar(1+e3.t*2);sm.material.opacity=.5*(1-e3.t/.7);return e3.t<.7})}return e2.t<1.0})}return u<1})});return .9};

// Self-Destruct (the card: a Saibaman wrapped round Yamcha): it leaps onto the enemy and clamps round them, glows
// hotter and hotter and explodes in a ball of fire and smoke; it is flung out charred, and drags itself back up
MV.sai_self=(K,me,foe)=>{const o0=me.o;hold(K,me,3.0);K.flag(me,'touch',3.0);const home=me.pos.clone();
 leapTo(K,me,spotBy(K,me,foe,.42),.15,.4,1.0);
 swing(K,me,[[0,REST],[.15,{crouch:.35,lean:.2}],[.3,{crouch:0,aR:-2.4,aL:-2.4}],[.55,{aR:-1.6,aRz:-.9,aRf:-1.0,aL:-1.6,aLz:.9,aLf:-1.0,lL:-.9,lR:-.9,lean:.25},'io'],[1.3,{aR:-1.6,aRz:-.9,aRf:-1.0,aL:-1.6,aLz:.9,aLf:-1.0,lL:-.9,lR:-.9,lean:.25}],
  [1.35,{aR:-2.8,aL:-2.8,lL:-.2,lR:.2,lean:-.3}],[2.2,{aR:-2.6,aL:-2.6,lean:-.2,crouch:.2}],[2.9,REST]],{rate:16});
 // hold on: it rides the enemy (lifted to their chest) while it heats up
 K.at(.55,()=>{if(me.o!==o0)return;K.flag(foe,'hold',1.2);K.pose(foe,{aR:-.8,aRz:.4,aL:-.8,aLz:-.4,lean:-.15,look:.15},.9);const mats=[];me.o.traverse(m=>{if(m.isMesh&&m.material&&m.material.color&&!m.material.transparent){m.material=m.material.clone();m.material.userData.own=true;mats.push([m.material,m.material.color.clone(),(m.material.emissive||new K.T.Color()).clone()])}});me.saiMats=mats;
  me.saiBoom=false;K.add(K.group(),(e)=>{if(me.o!==o0||me.saiBoom)return false;const c=K.chest(foe).addScaledVector(fwd(K,me),-.28);me.pos.set(c.x,Math.max(0,c.y-.75),c.z);me.o.position.y=me.pos.y;me.vel.set(0,0,0);const k=clamp01(e.t/.75);
   for(const [m,c0] of mats){m.color.copy(c0).lerp(new K.T.Color(0xffc850),k*.7);if(m.emissive)m.emissive.setRGB(.45*k,.25*k,.05*k)}return e.t<.78})});
 K.lamp(0xffa040,(e)=>e.t<2.2&&[K.chest(foe),e.t<.8?.15+e.t*.4:.5*(1-clamp01((e.t-.8)/1.4))],.55);
 K.at(1.33,()=>{if(me.o!==o0)return;me.saiBoom=true;me.flags.flip=true;const c=K.chest(foe);K.impact(.18,4);
  const fb=glowBox(K,.5,.5,.5,0xffb040,0,0,0,.95);fb.castShadow=false;fb.position.copy(c);K.add(fb,(e)=>{const k=e.t/.6;fb.scale.setScalar(1+k*4);fb.rotation.y+=.1;fb.material.opacity=.95*(1-k);return e.t<.6});
  const in2=glowBox(K,.35,.35,.35,0xfff0b0,0,0,0,.9);in2.castShadow=false;in2.position.copy(c);K.add(in2,(e)=>{in2.scale.setScalar(1+e.t*6);in2.material.opacity=.9*(1-e.t/.3);return e.t<.3});
  K.flatRing(K.V(c.x,.05,c.z),0xd8a060,2.6,.6,.6);K.dust(K.V(c.x,0,c.z),12,.35,0x8a7a6a,1.4);
  for(let i=0;i<14;i++){const s=fxBox(K,.25,.25,.25,0x5a504a,.7);s.castShadow=false;s.position.copy(c).add(K.V((Math.random()-.5)*.8,(Math.random()-.3)*.8,(Math.random()-.5)*.8));const v=s.position.clone().sub(c).multiplyScalar(1.5);
   K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);v.multiplyScalar(.95);s.position.y+=.3*dt;s.scale.setScalar(1+e.t*1.5);s.material.opacity=.7*(1-e.t/1.4);return e.t<1.4})}
  K.knock(foe,.7,.15,0);K.pose(foe,{crouch:.35,lean:.4,aR:-.5,aL:-.5},.9);
  // the Saibaman is flung back, charred, and lands on its back
  const mats=me.saiMats||[];for(const [m] of mats)m.color.setRGB(.18,.2,.16);for(const [m] of mats)if(m.emissive)m.emissive.setRGB(0,0,0);
  const a=me.pos.clone(),to=home.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.55);me.pos.lerpVectors(a,to,ease(k));me.pos.y=Math.sin(k*Math.PI)*1.3+(1-k)*a.y;me.o.position.y=me.pos.y;me.o.rotation.x=-k*1.4;me.vel.set(0,0,0);if(k>=1)me.pos.y=0;return k<1});
  K.at(1.25,()=>{if(me.o!==o0)return;K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.4);me.o.rotation.x=-1.4*(1-ease(k));for(const [m,c0,e0] of mats){m.color.setRGB(.18,.2,.16).lerp(c0,k);if(m.emissive)m.emissive.copy(e0)}if(k>=1){me.o.rotation.x=0;me.flags.flip=false}return k<1})})});
 return 1.33};

// ---------------- the Ginyu Force ----------------
const ARW=0xf2eee2,ARW2=0xd8d2c0,ARY=0xe8c040,SUIT=0x22223a,GLV=0xf6f6f0;
// Frieza-force armour on a person(): a white chest plate, yellow shoulder plates, a white skirt flap at the hip
function armour(K,b,w=.4,d=.25,col=ARW){b.body.add(K.box(w+.02,.34,d+.02,col,0,.4,0),K.box(w-.06,.08,d+.04,ARW2,0,.24,0));
 for(const sd of [-1,1]){const p=K.box(.16,.06,.24,ARY,sd*(w/2+.02),.6,0);p.rotation.z=sd*.25;b.body.add(p);b.body.add(K.box(.07,.12,.06,ARY,sd*.12,.6,.12))}
 b.body.add(K.box(w*.8,.12,.04,ARW,0,.04,.13),K.box(w*.8,.12,.04,ARW,0,.04,-.13))}
function eyes(K,b,col,y=.165,two=true){for(const sd of [-1,1])b.head.add(K.box(.07,.05,.02,col,sd*.065,y,.135))}
function ginyuBuild(K){const SK=0x7a56a8;const {g,b}=person(K,{top:SUIT,pants:SUIT,sleeve:SUIT,cuff:GLV,hand:GLV,skin:SK,shoe:GLV,hip:.98,legH:.92,neck:.78,white:0x101010,eye:0x101010,eh:.05,brow:0x4a3270,mouth:0x3a2050,mw:.07,bw:.42,bd:.26});
 armour(K,b,.44,.26);b.head.add(K.box(.29,.05,.27,SK,0,.31,0));for(const sd of [-1,1]){const h=K.box(.05,.16,.05,0x141018,sd*.1,.4,-.02);h.rotation.z=-sd*.25;b.head.add(h);const h2=K.box(.04,.08,.04,0x141018,sd*.13,.48,-.03);h2.rotation.z=-sd*.5;b.head.add(h2)}
 b.head.add(K.box(.3,.06,.04,0x5a3a88,0,.24,.12));for(const a of [b.aL,b.aR])a.add(K.box(.15,.16,.16,SUIT,0,-.05,0));g.userData.b=b;return g}
function jeiceBuild(K){const SK=0xd8503a;const {g,b}=person(K,{top:SUIT,pants:SUIT,sleeve:SUIT,cuff:GLV,hand:GLV,skin:SK,shoe:GLV,hip:.88,legH:.82,neck:.7,white:0xf0f0e8,eye:0x101010,brow:0x8a2a20,mouth:0x6a1a14,bw:.36,bd:.22});
 armour(K,b,.38,.23);const H=K.group();b.head.add(H);H.add(K.box(.3,.08,.28,0xf4f4f8,0,.32,-.01));for(let i=0;i<7;i++){const x=-.12+i*.04;H.add(K.box(.05,.5,.05,i%2?0xe8e8f0:0xf8f8fc,x,.08,-.15))}for(const sd of [-1,1])H.add(K.box(.05,.36,.1,0xf4f4f8,sd*.15,.12,-.05));
 g.userData.b=b;return g}
function burterBuild(K){const SK=0x3a5ab0;const {g,b}=person(K,{top:SUIT,pants:SUIT,sleeve:SK,cuff:GLV,hand:GLV,skin:SK,shoe:GLV,hip:1.08,legH:1.0,neck:.86,white:0xf6f0d8,eye:0x101010,eh:.06,brow:SK,mouth:0x1a2450,mw:.08,bw:.42,bd:.26});
 armour(K,b,.44,.26);b.head.add(K.box(.29,.06,.27,SK,0,.31,0),K.box(.06,.04,.05,0x2a4a90,0,.11,.14));g.scale.setScalar(1.05);g.userData.b=b;return g}
function recoomeBuild(K){const SK=0xf0c8a0;const {g,b}=person(K,{top:SUIT,pants:SUIT,sleeve:SK,cuff:GLV,hand:GLV,skin:SK,shoe:GLV,hip:1.08,legH:1.0,neck:.9,white:0xf0f0e8,eye:0x101010,eh:.03,brow:0xc85a20,mouth:0x9a5040,mw:.1,bw:.5,bd:.3});
 armour(K,b,.52,.3);const H=K.group();b.head.add(H);for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const s=K.box(.08,.14,.08,i%2?0xe8702a:0xf0843a,Math.cos(a)*.11,.33,Math.sin(a)*.1);s.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);H.add(s)}H.add(K.box(.24,.06,.22,0xe8702a,0,.31,0));
 for(const a of [b.aL,b.aR])a.add(K.box(.2,.22,.2,SK,0,-.1,0));g.scale.setScalar(1.18);b.mouth=K.box(.1,.04,.02,0x3a1010,0,.065,.14);b.mouth.visible=false;b.head.add(b.mouth);g.userData.b=b;return g}
function guldoBuild(K){const SK=0x6ab86a;const {g,b}=person(K,{top:SUIT,pants:SUIT,sleeve:SUIT,cuff:GLV,hand:GLV,skin:SK,shoe:GLV,hip:.58,legH:.52,neck:.5,white:0xf0f0e0,eye:0x101010,eh:.035,brow:SK,mouth:0x2a5a2a,bw:.4,bd:.26});
 armour(K,b,.42,.28);b.head.add(K.box(.3,.06,.28,SK,0,.31,0));for(const sd of [-1,1])b.head.add(K.box(.05,.04,.02,0xf0f0e0,sd*.12,.18,.12),K.box(.02,.03,.02,0x101010,sd*.12,.18,.13));g.userData.b=b;return g}
const GF={ginyu:ginyuBuild,jeice:jeiceBuild,burter:burterBuild,recoome:recoomeBuild,guldo:guldoBuild};
F.ginyu={height:1.95,build:K=>ginyuBuild(K)};
// a member of the force flies in (they all fly), does their part, and flies off up and away
function member(K,me,foe,kind,spot,t0,stay,act){const o0=me.o;const {g,b}=(()=>{const g=GF[kind](K);return {g,b:g.userData.b}})();if(S3.addNeck)S3.addNeck(K,g);g.traverse(x=>{if(x.isMesh)x.castShadow=true});
 const ginyuH={ginyu:1.95,jeice:1.83,burter:2.09,recoome:2.34,guldo:1.24};const flyer={o:g,b,h:ginyuH[kind]||1.75};
 const from=spot.clone().add(K.V(1.5,4,-2));g.position.copy(from);g.visible=false;
 K.at(t0,()=>{g.visible=true;K.add(g,(e,dt)=>{const t=e.t;const k=ease(clamp01(t/.45)),out=clamp01((t-.45-stay)/.5);const p=from.clone().lerp(spot,k);if(out>0)p.add(K.V(out*out*1.5,out*out*5,out*-1.5));g.position.copy(p);
   const d=out>0?K.V(1,0,-1):foe.pos.clone().sub(p);g.rotation.y=Math.atan2(d.x,d.z);g.rotation.x=out>0?-.4*out:k<1?.3*(1-k):0;b.lL.rotation.x=k<1||out>0?-.4:0;b.lR.rotation.x=k<1||out>0?.2:0;
   if(t>.45&&out<=0&&act)act(g,b,t-.45);if(out>0&&t-.45-stay<.05){for(const a of ['aR','aL','aRf','aLf'])b[a].rotation.set(0,0,0);b.body.rotation.set(0,0,0)}if(out>0&&out<1&&S3.ex?.kiFlight)S3.ex.kiFlight(K,flyer,out*.5,out,{id:kind,width:kind==='recoome'?1.12:1});return out<1})})}

// Crusher Ball (Jeice): Jeice flies in beside Ginyu, throws his right hand up; a red ball of ki swells over his palm
// and he hurls it overarm; it streaks into the enemy and bursts
MV.ginyu_jeice=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,2.2);const spot=beside(K,me,foe,1.0);let J=null;
 swing(K,me,[[0,REST],[.3,{aR:-.3,aRz:.5,aL:-.3,aLz:-.5,look:.05}],[1.8,{aR:-.3,aRz:.5,aL:-.3,aLz:-.5}],[2.1,REST]],{rate:10});
 member(K,me,foe,'jeice',spot,0,1.1,(g,b,t)=>{J=g;if(t<.6){b.aR.rotation.x=-2.8;b.aRf.rotation.x=-.2;b.aL.rotation.x=-.3}else if(t<.75){const k=(t-.6)/.15;b.aR.rotation.x=-2.8+k*2.0;b.body.rotation.x=.25*k}else{b.aR.rotation.x=-.8;b.body.rotation.x=.25}});
 let ball=null;K.at(.5,()=>{ball=kiBall(K,.12,0xe83a2a,0xffd0b0);ball.castShadow=false;ball.position.copy(spot).add(K.V(0,2.4,0));K.add(ball,(e)=>{if(!J)return true;const top=J.userData.b.aRf.localToWorld(K.V(0,-.45,0));const s=Math.min(1,e.t/.5);ball.scale.setScalar(.3+s*1.3);ball.position.copy(top).add(K.V(0,.18,0));return e.t<.55})});
 K.at(1.08,()=>{if(!J)return;const a=J.userData.b.aRf.localToWorld(K.V(0,-.4,0)),c=K.chest(foe);const bb=kiBall(K,.2,0xe83a2a,0xffd0b0);bb.castShadow=false;bb.position.copy(a);
  K.add(bb,(e)=>{const u=clamp01(e.t/.3);bb.position.lerpVectors(a,c,u);if(Math.random()<.9){const tr=glowBox(K,.14,.14,.14,0xe85a3a,0,0,0,.6);tr.castShadow=false;tr.position.copy(bb.position);K.add(tr,(e2)=>{tr.scale.setScalar(1-e2.t/.2);tr.material.opacity=.6*(1-e2.t/.2);return e2.t<.2})}
   if(u>=1){K.impact(.1,2.4);K.knock(foe,.45,.06);const x=glowBox(K,.4,.4,.4,0xf06a3a,0,0,0,.9);x.castShadow=false;x.position.copy(c);K.add(x,(e2)=>{x.scale.setScalar(1+e2.t*5);x.material.opacity=.9*(1-e2.t/.4);return e2.t<.4});K.dust(foe.pos,5,.2)}return u<1})});
 K.lamp(0xff6040,(e)=>e.t<1.6&&[spot.clone().add(K.V(0,2.2,0)),.25*Math.min(1,e.t/.4)],.3);return 1.38};

// Fighting Poses: Burter, Jeice, Recoome and Guldo fly in round Ginyu and the five of them strike their famous poses
// together, each his own; a burst of coloured sparkle behind them, then they fly off
MV.ginyu_pose=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,3.0);
 // Ginyu's own pose: down on one knee, one arm up, the other out
 swing(K,me,[[0,REST],[.7,REST],[.95,{crouch:.45,lL:-1.1,lR:.4,aR:-2.6,aRz:.6,aRf:-.2,aL:-1.2,aLz:-1.0,lean:-.05,twist:.3,look:.15},'out'],[2.3,{crouch:.45,lL:-1.1,lR:.4,aR:-2.6,aRz:.6,aRf:-.2,aL:-1.2,aLz:-1.0,twist:.3,look:.15}],[2.7,REST]],{rate:12});
 const P={jeice:(b)=>{b.aR.rotation.z=1.2;b.aR.rotation.x=-.5;b.aL.rotation.z=-1.2;b.aL.rotation.x=-.5;b.body.rotation.z=.2},
  burter:(b)=>{b.aR.rotation.x=-2.8;b.aR.rotation.z=.5;b.aL.rotation.x=-1.4;b.aL.rotation.z=-.6;b.body.rotation.z=-.15},
  recoome:(b)=>{b.aR.rotation.x=-1.6;b.aR.rotation.z=1.5;b.aRf.rotation.x=-1.5;b.aL.rotation.x=-1.6;b.aL.rotation.z=-1.5;b.aLf.rotation.x=-1.5},
  guldo:(b)=>{b.aR.rotation.x=-1.4;b.aR.rotation.z=.8;b.aL.rotation.x=-1.4;b.aL.rotation.z=-.8;b.aLf.rotation.x=-1.2;b.aRf.rotation.x=-1.2}};
 [['recoome',1.3,-.15],['burter',2.3,-.05],['jeice',-1.25,-.05],['guldo',-2.2,-.1]].forEach(([k,o,fo],i)=>{const spot=me.pos.clone().addScaledVector(side,o).addScaledVector(f,fo);member(K,me,foe,k,spot,.05+i*.1,1.75-i*.1,(g,b,t)=>{if(t>.35)P[k](b)})});
 K.at(1.0,()=>{const c=me.pos.clone().addScaledVector(f,-.8).add(K.V(0,1.2,0));const cols=[0xff5a5a,0xffd040,0x5ad0ff,0x8aff6a,0xd080ff];for(let i=0;i<5;i++){const r=K.flatRing?null:null;const s=glowBox(K,1.2,.08,.04,cols[i],0,0,0,.6);s.castShadow=false;s.position.copy(c);s.rotation.y=Math.atan2(side.x,side.z);s.rotation.z=i/5*Math.PI;
  K.add(s,(e)=>{s.scale.setScalar(.3+e.t*2.5);s.material.opacity=.6*(1-e.t/.9);return e.t<.9})}sparkle(K,c,0xfff0b0,10,1.2,.8)});
 K.at(1.1,()=>healGlow(K,me,0xffe080,0,1.0,.3));return 1.0};

// Recoome Eraser Gun: Recoome stomps in, plants his feet, leans in with his mouth wide, and a thick pink beam pours
// out of it into the enemy
MV.ginyu_recoome=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,2.4);const spot=beside(K,me,foe,1.1).addScaledVector(f,.2);let R=null;
 member(K,me,foe,'recoome',spot,0,1.5,(g,b,t)=>{R=g;b.mouth.visible=t>.3&&t<1.3;b.body.rotation.x=t<.3?.15*t/.3:t<1.3?.15:0;b.head.rotation.x=t>.3&&t<1.3?-.2:0;b.aR.rotation.x=b.aL.rotation.x=-.3;b.aR.rotation.z=.4;b.aL.rotation.z=-.4;if(t<1.3){b.lL.rotation.x=-.4;b.lR.rotation.x=.4}});
 K.at(.8,()=>{if(!R)return;const rb=R.userData.b;const L=K.group();K.add(L,()=>!!L.parent);let bm=null;
  K.add(K.group(),(e)=>{R.updateMatrixWorld(true);const from=rb.head.localToWorld(K.V(0,.07,.2)),to=K.chest(foe);if(!bm){bm=beam(K,.22,0xf05aa8,0xffe0f0);bm.castShadow=false;K.add(bm,()=>!!bm.parent)}aimAt(bm,from,to);const Lz=from.distanceTo(to);const k=Math.min(1,e.t/.12);bm.setLen(Lz*k);bm.setR(1+Math.sin(e.t*40)*.06);
   if(e.t>.12&&Math.random()<.4)K.knock(foe,.05,0);if(e.t>=.75){bm.parent&&bm.parent.remove(bm);L.parent&&L.parent.remove(L);return false}return true});
  K.at(.12,()=>{K.impact(.1,2.6);K.knock(foe,.5,.08);K.pose(foe,{lean:-.3,crouch:.2,aR:-.6,aL:-.6},.7)})});
 K.lamp(0xff70b0,(e)=>e.t<1.6&&e.t>.75&&[K.chest(foe),.35],.45);return .92};

// Body Change: Ginyu throws his arms wide and his head back; a golden beam bursts from him into the enemy; their two
// souls pass each other in the light, and the enemy is left reeling, stiff, not sure whose body they are in
MV.ginyu_change=(K,me,foe)=>{const o0=me.o;hold(K,me,2.3);
 swing(K,me,[[0,REST],[.4,{aR:-1.4,aRz:1.3,aL:-1.4,aLz:-1.3,lean:-.25,look:.4,crouch:.15},'io'],[.55,{aR:-1.5,aRz:1.45,aL:-1.5,aLz:-1.45,lean:-.3,look:.45}],[1.6,{aR:-1.5,aRz:1.45,aL:-1.5,aLz:-1.45,lean:-.3,look:.45}],[2.1,REST]],{rate:12});
 K.at(.55,()=>{if(me.o!==o0)return;let bm=null;K.add(K.group(),(e)=>{if(me.o!==o0){bm&&bm.parent&&bm.parent.remove(bm);return false}const from=K.chest(me).addScaledVector(fwd(K,me),.2),to=K.chest(foe);if(!bm){bm=beam(K,.3,0xf0d040,0xfffbe0);bm.castShadow=false;K.add(bm,()=>!!bm.parent)}aimAt(bm,from,to);
   bm.setLen(from.distanceTo(to)*Math.min(1,e.t/.15));bm.setR(1+Math.sin(e.t*30)*.08);if(e.t>=1.0){bm.parent&&bm.parent.remove(bm);return false}return true})});
 // the two souls: pale copies of each fighter drifting along the beam past each other
 K.at(.75,()=>{if(me.o!==o0)return;const a=me.o,b2=foe.o;const ga=ghostMesh(K,a,.45,.6),gb=ghostMesh(K,b2,.45,.6);const pa=me.pos.clone(),pb=foe.pos.clone();ga.scale.multiplyScalar(.6);gb.scale.multiplyScalar(.6);
  for(const [gm,fr,to] of [[ga,pa,pb],[gb,pb,pa]]){gm.position.copy(fr);K.add(gm,(e)=>{const k=ease(clamp01(e.t/.7));gm.position.lerpVectors(fr,to,k);gm.position.y=.3+Math.sin(k*Math.PI)*.5;gm.material.opacity=.45*Math.sin(k*Math.PI);return e.t<.7})}});
 K.at(.7,()=>{K.flag(foe,'hold',1.6);K.pose(foe,{lean:-.2,look:.3,aR:-.4,aRz:.3,aL:-.4,aLz:-.3},.5);K.at(.6,()=>K.pose(foe,{lean:.15,look:-.2,crouch:.2,aR:-.7,aRf:-1.2,aL:-.7,aLf:-1.2},.9))});
 K.lamp(0xf0d050,(e)=>e.t<1.7&&[K.chest(foe),.3*Math.min(1,e.t/.4)],.35);return .7};

// wins: the Saibaman cackles, crouched with its claws up; Ginyu strikes his pose
S3.dbm={GF,saiBuild,leapTo};
S3.wins.saibaman=(K,me)=>{K.pose(me,{crouch:.3,aR:-2.0,aRz:.3,aRf:-.6,aL:-2.0,aLz:-.3,aLf:-.6,look:.25,open:.3})};
S3.wins.ginyu=(K,me)=>{K.pose(me,{crouch:.45,lL:-1.1,lR:.4,aR:-2.6,aRz:.6,aRf:-.2,aL:-1.2,aLz:-1.0,twist:.3,look:.15})};
S3.groundFor=Object.assign(S3.groundFor||{},{'Saibaman':'namek','Ginyu Force':'namek'});
S3.meta=Object.assign(S3.meta||{},{sai_claw:{d:.62,len:1.4},sai_acid:{d:.9,len:1.5},sai_self:{d:1.33,len:2.9,k:'big'},ginyu_jeice:{d:1.38,len:2.1},ginyu_pose:{d:1.0,len:2.8},ginyu_recoome:{d:.92,len:2.3,k:'big'},ginyu_change:{d:.7,len:2.1}});
})();
