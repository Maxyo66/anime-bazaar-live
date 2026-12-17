// Deku on the pixel stage (My Hero Academia): his figure, the friends who come in for their cards (All Might,
// Todoroki, Iida, Uraraka, Bakugo), and one staged move per card, each checked against its card's anime frame.
// Look (anime, hero costume): Izuku Midoriya, short; messy curly dark-green hair, big green eyes, freckles; a dark
// green jumpsuit with lighter green lines, black shoulder and knee pads, a hood with two long "ears" hanging behind,
// a utility belt, white gloves and his red high-top shoes. One For All shows as crackling green lightning over his
// body (Full Cowl); Blackwhip as black tendrils edged in green. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.nar||!S3.ed||!S3.fr)return;const F=S3.figs,MV=S3.moves;
const {legs,spike,lerp,clamp01,ease}=S3.fx;const {swing,spray,bolt,spawn,enterRun,bye,face,fxBox,embers}=S3.tj;
// stand off a big foe by his size (Muscular is twice as broad as Deku), so blows land on him instead of inside him
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const {shinobi,faceOn}=S3.nar;const {zap,fwd}=S3.ed;const {strand}=S3.fr;
const SKIN=0xf6d8bc,SUIT=0x2e6a4a,SUIT2=0x7ad0a0,DARK=0x1c2a22,RED=0xd8282a,WHITE=0xf2f2ee,HAIR=0x1e4a32,HAIR2=0x2a5e40,GREEN=0x5aff8a,GREEN2=0xb8ffd0;
const REST={aR:0,aRz:0,aRf:0,aL:0,aLz:0,aLf:0,twist:0,lean:0,crouch:0,look:0,lL:0,lR:0};

// ---------- Deku ----------
function dekuBuild(K){const {g,b}=shinobi(K,{top:SUIT,pants:SUIT,sleeve:SUIT,cuff:SUIT,shoe:RED,skin:SKIN,hip:.74,legH:.7,neck:.64});
 b.body.add(K.box(.36,.5,.22,SUIT,0,.31,0),K.box(.02,.42,.012,SUIT2,-.09,.32,.116),K.box(.02,.42,.012,SUIT2,.09,.32,.116),K.box(.38,.06,.24,DARK,0,.08,0));
 for(const x of [-.12,-.04,.04,.12])b.body.add(K.box(.06,.07,.05,0xb88a3a,x,.08,.12));
 // black shoulder pads, the hood lying behind the neck with its two long ears
 for(const a of [b.aL,b.aR])a.add(K.box(.17,.12,.19,DARK,0,-.03,0));for(const a of [b.aLf,b.aRf])a.add(K.box(.14,.13,.15,WHITE,0,-.3,0),K.box(.145,.03,.155,RED,0,-.24,0));
 b.body.add(K.box(.26,.08,.12,SUIT,0,.6,-.12));for(const s of [-1,1]){const e=K.cone(.04,.24,SUIT,s*.07,.5,-.17,4);e.rotation.x=Math.PI*.92;b.body.add(e)}
 for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.15,.1,.17,DARK,0,-.02,.0));
 // white sole stripe on the red shoes
 for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.15,.03,.2,WHITE,0,-(b.legH||.7)/2+.0,.02));
 // finer costume detail: the light-green lines down his thighs, knee-pad straps, the silver respirator mask hanging
 // at his throat, the hood's rim round his neck, belt buckle, elbow guards
 for(const l of [b.lL,b.lR])l.add(K.box(.025,.3,.012,SUIT2,0,-.16,.114));
 b.body.add(K.box(.16,.06,.05,0xa8acb4,0,.6,.13),K.box(.05,.04,.012,0x6a6e78,-.04,.6,.16),K.box(.05,.04,.012,0x6a6e78,.04,.6,.16),K.box(.32,.07,.24,0x24563c,0,.66,-.01));
 b.body.add(K.box(.08,.07,.03,0xc8ccd4,0,.08,.147));
 for(const f of [b.aLf,b.aRf])f.add(K.box(.13,.06,.145,DARK,0,-.01,0));
 faceOn(K,b,{skin:SKIN,eye:0x2a8a4a,brow:HAIR,mouth:0x9a4a3a});
 for(const s of [-1,1])for(const [x,y] of [[.075,.12],[.095,.11],[.085,.1]])b.head.add(K.box(.012,.012,.01,0xb8785a,s*x,y,.137));
 // messy curly hair: a rounded crown, then short curled tufts sticking out every which way
 b.hair=K.group((()=>{const c=K.ball(.2,HAIR,0,.3,-.01,1);c.scale.set(1.02,.6,.98);return c})(),(()=>{const c=K.ball(.19,HAIR,0,.21,-.05,1);c.scale.set(1,.75,.85);return c})(),(()=>{const c=K.ball(.17,HAIR2,0,.12,-.08,1);c.scale.set(.98,.85,.8);return c})());
 const tufts=[[-.12,.34,.11,-.5,.3,.8],[-.05,.37,.13,-.1,.4,.9],[.04,.37,.13,.2,.4,.9],[.12,.34,.1,.6,.3,.7],[-.17,.3,.02,-1,.3,.2],[.17,.3,.02,1,.3,.2],[-.1,.42,0,-.5,1,.1],[.08,.43,-.02,.4,1,-.1],[0,.44,-.1,0,1,-.6],[-.15,.32,-.12,-.8,.4,-.6],[.15,.32,-.12,.8,.4,-.6],[0,.3,-.18,0,.2,-1],[-.09,.22,-.18,-.4,-.3,-1],[.09,.22,-.18,.4,-.3,-1]];
 // each curl a little cluster of rounded lumps, so the outline is soft and fluffy rather than spiky
 tufts.forEach(([x,y,z,dx,dy,dz],i)=>{const d=K.V(dx,dy,dz).normalize(),bnd=K.V(-dz,.5,dx).normalize();const p0=K.V(x,y,z);for(const [t,r,bb] of [[.02,.06,0],[.065,.048,.015],[.1,.034,.03]]){const q=p0.clone().addScaledVector(d,t).addScaledVector(bnd,bb);const m=K.ball(r,(i+Math.round(t*30))%2?HAIR2:HAIR,q.x,q.y,q.z,1);m.scale.set(1,.85,1);b.hair.add(m)}});
 b.head.add(b.hair);g.userData.b=b;return {g,b}}
F.deku={height:1.66,build:K=>dekuBuild(K).g};

// ---------- helpers ----------
const footOf=(K,me,side='R')=>{const k=me.b['l'+side+'k'];me.o.updateMatrixWorld(true);return k?k.localToWorld(K.V(0,-(me.b.legH||.7)/2,.05)):me.pos.clone()};
// Full Cowl crackle: short green bolts flicker over his arms, legs and body for dur seconds
function cowl(K,me,t0,dur,col=GREEN,rate=.6){const o0=me.o;K.at(t0,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<rate){me.o.updateMatrixWorld(true);
  const parts=[['aR','aRf'],['aL','aLf'],['lR','lRk'],['lL','lLk']];const [u,l]=parts[Math.floor(Math.random()*4)];const A=me.b[u],B=me.b[l];if(A&&B){const a=A.localToWorld(K.V((Math.random()-.5)*.12,-.05,(Math.random()-.5)*.12)),c=B.localToWorld(K.V((Math.random()-.5)*.12,-.3,(Math.random()-.5)*.12));
   const g=bolt(K,a,c,Math.random()<.3?0xffffff:col,4,.025);K.add(g,(e2)=>{g.visible=Math.sin(e2.t*90)>-.3;return e2.t<.09})}
  if(Math.random()<.4){const p=K.chest(me).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.6,(Math.random()-.5)*.3));const g=bolt(K,p,p.clone().add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.3,(Math.random()-.5)*.3)),col,3,.02);K.add(g,(e2)=>e2.t<.07)}}return e.t<dur}))}
// a quick move of the fighter's home spot to `to` (with the auto-return held off)
function dashTo(K,me,to,t0,d,len,arc=0){const o0=me.o;me.flags.hold=K.now()+len;const a=K.V();K.at(t0,()=>{a.copy(me.pos);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=ease(clamp01(e.t/d));me.pos.lerpVectors(a,to,k);if(arc){me.pos.y=Math.sin(k*Math.PI)*arc;me.o.position.y=me.pos.y}me.vel.set(0,0,0);return e.t<d})})}
// a wind cone: rings of air blown out from p along dir, opening as they go
function windCone(K,p,dir,n=5,col=0xeaf6ff,len=3,r0=.25,r1=1.4){const T=K.T;for(let i=0;i<n;i++)K.at(i*.04,()=>{const r=new T.Mesh(new T.TorusGeometry(1,.06,4,24),K.BM(col,.7));r.castShadow=false;r.position.copy(p);r.lookAt(p.clone().add(dir));
  K.add(r,(e)=>{const k=e.t/.4;r.position.copy(p).addScaledVector(dir,k*len);r.scale.setScalar(lerp(r0,r1,k));r.material.opacity=.7*(1-k);return k<1})})}
// air streaks rushing past a point
function streaks(K,c,dir,n=8,col=0xffffff,L=1.2){for(let i=0;i<n;i++){const s=fxBox(K,.03,.03,L,col,.8);s.position.copy(c).add(K.V((Math.random()-.5)*1.2,(Math.random()-.3)*1.2,(Math.random()-.5)*1.2));s.lookAt(s.position.clone().add(dir));const v=dir.clone().multiplyScalar(9);K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.material.opacity=.8*(1-e.t/.3);return e.t<.3})}}
const AS={aR:-1.5,aRz:-.05,aRf:0};
// a punch thrown with the whole body (Max: punches must look fluid, with real force behind them): from a guard he
// loads up (fist chambered by the ribs, shoulders turned away, knees sunk, guard hand up), then the hips and
// shoulders whip round, the weight drives onto the front leg, the fist accelerates into the target ('in' easing),
// overshoots a touch, settles and comes back to guard. Keys for swing(); o.arm 'L' mirrors it, o.big = heavier
// wind-up, o.tail=false stops at the settle so a move can add its own follow-through. The hit lands at t0+o.wind.
function punchKeys(t0,o={}){const L=o.arm==='L',w=o.wind??.3,g=o.big||0,h=t0+w,st=o.settle??.25;
 const m=p=>{if(!L)return p;const q={};for(const k in p){let n=k;if(/^aR/.test(k))n='aL'+k.slice(2);else if(/^aL/.test(k))n='aR'+k.slice(2);else if(k==='lL')n='lR';else if(k==='lR')n='lL';q[n]=(/^a[LR]z$/.test(k)||k==='twist')?-p[k]:p[k]}return q};
 const K=[[t0,m({aR:-.7,aRz:.1,aRf:-1.5,aL:-.9,aLz:.15,aLf:-1.5,twist:.1,lean:.1,crouch:.12,lL:-.15,lR:.1,look:0})],
  [t0+w*.72,m({aR:-.35-g*.2,aRz:.4+g*.15,aRf:-1.95,aL:-1.35,aLz:.15,aLf:-1.55,twist:.75+g*.35,lean:.02-g*.06,crouch:.28+g*.07,lL:-.3,lR:.2,look:.05})],
  [h,m({aR:-1.58,aRz:0,aRf:0,aL:-.15,aLz:.35,aLf:-1.0,twist:-.55-g*.15,lean:.38+g*.07,crouch:.16,lL:-.5,lR:.45,look:-.02}),'in'],
  [h+.07,m({aR:-1.64,twist:-.68-g*.15,lean:.45+g*.06,crouch:.2}),'out'],
  [h+st,m({aR:-1.5,aRf:-.12,twist:-.45,lean:.32,crouch:.18})]];
 // the fist itself is driven by the arm rig (sword.js IK): swing() sees this marker and replaces the punching arm's
 // joint keys with a hand path - chambered at the ribs, then straight down the line into the target, elbow behind it
 Object.defineProperty(K[2][1],'_pk',{value:{t0,w,st,g,arm:L?'aL':'aR',tail:o.tail!==false},enumerable:false});
 if(o.tail!==false)K.push([h+st+.28,m({aR:-.7,aRz:.1,aRf:-1.4,aL:-.8,aLz:.15,aLf:-1.4,twist:.05,lean:.08,crouch:.1,lL:-.1,lR:.05,look:0})]),K.push([h+st+.46,REST]);return K}

// ---------- friends ----------
function person(K,o){const {g,b}=shinobi(K,{top:o.top,pants:o.pants,sleeve:o.sleeve||o.top,cuff:o.cuff||o.sleeve||o.top,shoe:o.shoe||DARK,skin:o.hand||SKIN,hip:o.hip,legH:o.legH,neck:o.neck});
 b.body.add(K.box(o.bw||.36,.5,o.bd||.22,o.top,0,.31,0));faceOn(K,b,{skin:o.skin||SKIN,eye:o.eye||0x3a2a1a,brow:o.brow||0x3a2a1a,mouth:o.mouth||0xa86a5a,grin:o.grin});g.userData.b=b;return {g,b}}
const crown=(K,col,s=1)=>{const c=K.ball(.2*s,col,0,.3,-.01,1);c.scale.set(1.02,.6,.98);return c};
// All Might: huge, blond with the two tall front locks, deep-set shadowed eyes, a broad grin; blue suit, red and white
F.allmight={height:2.25,build:K=>{const BL=0x2a4ab8,RD=0xd8282a;const {g,b}=person(K,{top:BL,pants:BL,sleeve:BL,cuff:RD,shoe:RD,hip:.92,legH:.9,neck:.74,bw:.62,bd:.34,eye:0x1a2a5a,brow:0x8a6a1a,grin:true,mouth:0xffffff});
 b.body.add(K.box(.64,.22,.36,BL,0,.56,0),K.box(.2,.2,.012,RD,0,.48,.172),K.box(.5,.08,.36,0xe8c040,0,.08,0),K.box(.1,.42,.012,WHITE,-.14,.28,.172),K.box(.1,.42,.012,WHITE,.14,.28,.172));
 for(const a of [b.aL,b.aR])a.add(K.box(.22,.4,.22,BL,0,-.18,0));for(const a of [b.aLf,b.aRf])a.add(K.box(.2,.3,.2,BL,0,-.14,0),K.box(.21,.08,.21,RD,0,-.3,0));
 b.head.add(K.box(.24,.05,.02,0x2a2a3a,0,.17,.137));const Y=0xf0d040,Y2=0xd8b030;b.hair=K.group(crown(K,Y));b.hair.add(strand(K,Y,[[-.05,.35,.08],[-.1,.52,.12],[-.14,.7,.1]],.06,.015),strand(K,Y,[[.05,.35,.08],[.1,.52,.12],[.14,.7,.1]],.06,.015));
 for(let i=0;i<6;i++)b.hair.add(strand(K,i%2?Y2:Y,[[-.12+i*.05,.3,-.15],[(-.12+i*.05)*1.2,.2,-.22],[(-.12+i*.05)*1.3,.1,-.24]],.05,.012));b.head.add(b.hair);b.head.scale.setScalar(1.1);
 // detail: slab pecs and an ab grid under the suit, red collar, white gloves, tall red boots with white tops, blue eyes glinting in the shadow
 for(const sx of [-1,1]){for(let r=0;r<2;r++)b.body.add(K.box(.07,.06,.03,0x2440a8,sx*.045,.24-r*.08,.18))}
 b.body.add(K.box(.3,.06,.38,RD,0,.7,0));for(const f of [b.aLf,b.aRf])f.add(K.box(.16,.14,.16,WHITE,0,-.4,0));
 for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.2,.34,.22,RD,0,-.26,0),K.box(.21,.05,.23,WHITE,0,-.1,0));
 for(const x of [-.065,.065])b.head.add(K.box(.028,.024,.012,0x6ab8ff,x,.165,.15));return g}};
F.todoroki={height:1.76,build:K=>{const NV=0x2a3a5a;const {g,b}=person(K,{top:NV,pants:NV,eye:0x6a7a8a,brow:0x9a9aa0});b.body.add(K.box(.39,.06,.24,0xc8ccd4,0,.1,0),K.box(.12,.22,.08,0xc8ccd4,-.12,.4,.12));
 b.head.add(K.box(.08,.07,.012,0xa83a2a,.065,.17,.138));const W=0xf0f0f4,R=0xc8302a;b.hair=K.group();for(const [s,c] of [[-1,W],[1,R]]){const h=K.ball(.2,c,s*.06,.3,-.01,1);h.scale.set(.56,.6,.98);b.hair.add(h);for(let i=0;i<3;i++)b.hair.add(strand(K,c,[[s*(.03+i*.045),.34,.12],[s*(.04+i*.05),.26,.15],[s*(.05+i*.05),.2,.15]],.03,.008));b.hair.add(strand(K,c,[[s*.12,.3,-.1],[s*.15,.18,-.17],[s*.15,.08,-.17]],.05,.012))}
 b.head.add(b.hair);
 // detail: grey harness straps over the chest, a belt of canisters, white boots, the left side faintly frosted
 for(const sx of [-1,1]){const st=K.box(.05,.56,.02,0x9aa0aa,sx*.08,.32,.125);st.rotation.z=sx*.32;b.body.add(st)}
 for(const x of [-.14,-.05,.05,.14])b.body.add(K.cyl(.03,.03,.09,0xd8dce4,x,.1,.135,6));
 for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.17,.2,.19,0xe8eaf0,0,-.28,.01));b.aL.add(K.box(.16,.06,.17,0xd8f0ff,0,-.02,0));return g}};
F.iida={height:1.85,build:K=>{const BL=0x2a3a8a;const {g,b}=person(K,{top:BL,pants:BL,sleeve:BL,shoe:WHITE,eye:0x3a3a6a,brow:0x1a2040});b.body.add(K.box(.04,.46,.012,WHITE,-.12,.3,.116),K.box(.04,.46,.012,WHITE,.12,.3,.116),K.box(.2,.1,.24,RED,0,.52,0));
 b.head.add(K.box(.22,.06,.02,0x9aa0b0,0,.165,.143),K.box(.08,.045,.012,0xd8e8f8,-.06,.165,.155),K.box(.08,.045,.012,0xd8e8f8,.06,.165,.155));b.hair=K.group(crown(K,0x1a2040));for(let i=0;i<5;i++)b.hair.add(strand(K,0x1a2040,[[-.1+i*.05,.34,.11],[-.1+i*.05,.28,.15],[-.1+i*.05,.24,.15]],.03,.01));b.head.add(b.hair);
 // the engines in his calves: three exhaust pipes on each
 b.pipes=[];for(const k of [b.lLk,b.lRk])if(k)for(let i=0;i<3;i++){const p=K.cyl(.028,.028,.16,0xc8ccd4,(i-1)*.04,-.12,-.1,6);p.rotation.x=Math.PI/2;k.add(p);b.pipes.push(p)}
 // hero costume: white-silver armour plates over the suit (chest plate, shoulder guards, gauntlets, greaves), and
 // the helmet with its dark visor and head fins (his costume, Ingenium's design)
 const AR=0xe4e8ee,AR2=0xb8c0cc;b.body.add(K.box(.4,.3,.25,AR,0,.42,.01),K.box(.2,.05,.012,AR2,0,.44,.14));
 for(const a of [b.aL,b.aR])a.add(K.box(.19,.14,.2,AR,0,-.04,0));for(const f of [b.aLf,b.aRf])f.add(K.box(.15,.2,.16,AR,0,-.14,0));
 for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.17,.24,.19,AR,0,-.2,.01));
 b.head.add(K.box(.31,.2,.29,AR,0,.24,-.01),K.box(.29,.07,.02,0x2a2e3a,0,.17,.162),K.box(.03,.1,.16,AR2,0,.37,-.03));for(const sx of [-1,1]){const fn=K.box(.025,.12,.08,AR2,sx*.16,.26,-.05);fn.rotation.x=-.4;b.head.add(fn)}
 b.hair.visible=false;return g}};
F.uraraka={height:1.56,build:K=>{const PK=0xf0a0b8,BK=0x2a2a34,BR=0x6a4028;const {g,b}=person(K,{top:BK,pants:BK,sleeve:BK,cuff:WHITE,shoe:WHITE,hand:PK,eye:0x6a3a1a,brow:BR});
 b.body.add(K.box(.37,.22,.23,WHITE,0,.48,0),K.box(.39,.05,.25,PK,0,.38,0),K.box(.37,.06,.23,PK,0,.1,0));for(const s of [-1,1])b.head.add(K.box(.04,.025,.01,0xf08a9a,s*.08,.11,.137));
 b.hair=K.group(crown(K,BR));for(let i=0;i<6;i++){const x=-.12+i*.048;b.hair.add(strand(K,BR,[[x,.33,.11],[x,.26,.15],[x*1.05,.2,.15]],.032,.01))}for(const s of [-1,1])b.hair.add(strand(K,BR,[[s*.15,.28,.04],[s*.17,.14,.08],[s*.16,.04,.06]],.05,.015));
 for(let i=0;i<5;i++)b.hair.add(strand(K,BR,[[-.1+i*.05,.28,-.14],[(-.1+i*.05)*1.1,.14,-.18],[(-.1+i*.05)*1.1,.06,-.17]],.045,.012));b.head.add(b.hair);
 // detail: the chunky pink-and-white collar of her costume, white wrist bands, pink thigh panels, black and pink boots, and her pink cheeks
 b.body.add(K.cyl(.17,.19,.08,WHITE,0,.64,0,10),K.cyl(.175,.175,.03,PK,0,.6,0,10));for(const f of [b.aLf,b.aRf])f.add(K.box(.14,.06,.15,WHITE,0,-.22,0));
 for(const l of [b.lL,b.lR])l.add(K.box(.17,.14,.2,PK,0,-.12,0));for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.16,.22,.18,PK,0,-.28,.01),K.box(.165,.05,.185,BK,0,-.16,.01));return g}};
F.bakugo={height:1.72,build:K=>{const BK=0x1c1c22,OR=0xf08a1a,AS=0xe8dcb0;const {g,b}=person(K,{top:BK,pants:BK,sleeve:BK,shoe:BK,eye:0xc8201a,brow:0xc8b888,mouth:0x6a2a1a});
 b.body.add(K.box(.065,.4,.012,OR,0,.34,.116));{const x1=K.box(.065,.42,.012,OR,0,.34,.117),x2=K.box(.065,.42,.012,OR,0,.34,.118);x1.rotation.z=.7;x2.rotation.z=-.7;b.body.add(x1,x2)}
 b.head.add(K.box(.26,.075,.012,BK,0,.17,.14),K.box(.27,.035,.012,OR,0,.2,.142));
 // the grenade gauntlets on his forearms
 for(const a of [b.aLf,b.aRf]){a.add(K.cyl(.11,.1,.26,0x4a4a52,0,-.16,0,8),K.cyl(.112,.112,.04,OR,0,-.26,0,8),K.box(.05,.14,.06,0xd8c040,0,-.1,.1))}
 b.hair=K.group(crown(K,AS));for(let i=0;i<16;i++){const a=i/16*Math.PI*2,y=.32+Math.sin(i*1.7)*.04;b.hair.add(spike(K,i%2?AS:0xd8cc98,[Math.cos(a)*.13,y,Math.sin(a)*.12,Math.cos(a)*.9,.7,Math.sin(a)*.9,.16,.06]))}b.head.add(b.hair);
 // detail: orange knee pads, a belt of grenade pouches, heavy boots, the neck guard, and the red eyes' scowl
 for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.16,.1,.19,OR,0,-.02,.02),K.box(.17,.16,.21,0x2a2a30,0,-.3,.02));
 b.body.add(K.box(.4,.09,.25,0x3a3a42,0,.08,0));for(const x of [-.165,-.055,.055,.165])b.body.add(K.box(.06,.09,.04,OR,x,.08,.14));
 b.body.add(K.box(.24,.1,.24,0x2a2a30,0,.62,0));b.head.add(K.box(.1,.015,.012,0x1a1a1a,-.06,.195,.152),K.box(.1,.015,.012,0x1a1a1a,.06,.195,.152));return g}};

// ---------- moves ----------
// One For All 5% (anime: his first controlled output; green sparks crackle over him as he darts in and strikes): he
// crouches, sparks run over his limbs, and he darts in low and lands a quick palm strike, then springs back
MV.ofa5=(K,me,foe)=>{const sp=spotBy(K,me,foe,.85);cowl(K,me,0,.7,GREEN,.5);dashTo(K,me,sp,.2,.16,.9);
 swing(K,me,punchKeys(0,{wind:.36,settle:.2}),{hold:.05,rate:36});
 K.at(.2,()=>streaks(K,K.chest(me),fwd(K,me),5,GREEN2,.8));K.at(.36,()=>{K.impact(.06,1.3);K.knock(foe,.4,0);zap(K,K.chest(foe),.35,4,GREEN);spray(K,K.chest(foe),0xffffff,1)});return .36};
// Full Cowl (anime: One For All spread evenly through his whole body, so green lightning runs over him in lines from
// head to foot while he moves at speed): he plants his feet, the power spreads up from his chest along every limb in
// crackling green lines, and he settles into his fighting stance glowing
MV.full_cowl=(K,me)=>{const o0=me.o;swing(K,me,[[0,{crouch:.1,aR:-.3,aRf:-1.0,aL:-.3,aLf:-1.0,look:-.1}],[.3,{crouch:.35,lean:.15,aR:-.9,aRz:-.3,aRf:-1.6,aL:-.9,aLz:.3,aLf:-1.6,look:.05}],[1.3,{crouch:.35,lean:.15,aR:-.9,aRz:-.3,aRf:-1.6,aL:-.9,aLz:.3,aLf:-1.6}],[1.5,REST]],{hold:.05,rate:16});
 cowl(K,me,.15,1.25,GREEN,.95);K.at(.2,()=>{K.aura(me,.6,1.0,GREEN,GREEN2);K.flatRing(me.pos.clone().setY(.1),GREEN,1,.3,.5)});
 K.lamp(GREEN,(e)=>e.t<1.5&&[K.chest(me),e.t<.2?0:e.t<1.2?.5:Math.max(0,.5-(e.t-1.2)*1.6)],.6);return 0};
// Delaware Smash (anime: he flicks one finger with One For All behind it; the flick fires a blast of air so strong it
// blows the enemy away, and breaks the finger): from where he stands he cocks his middle finger against his thumb,
// green sparks gather at the fingertip, and the flick blasts a cone of air across the field
MV.delaware=(K,me,foe)=>{const o0=me.o;swing(K,me,[[0,{aR:-.9,aRz:.1,aRf:-1.5,aL:-.6,aLf:-1.2,twist:.1,crouch:.1,look:.05}],[.3,{aR:-1.2,aRz:-.3,aRf:-1.3,aL:-1.0,aLz:.25,aLf:-1.3,twist:.55,crouch:.26,lean:.05,lL:-.3,lR:.2}],[.42,{aR:-1.56,aRz:0,aRf:0,aL:-.3,aLz:.35,aLf:-.9,twist:-.3,lean:.22,crouch:.14,lL:-.45,lR:.4},'in'],[.5,{twist:-.4,lean:.26},'out'],[.9,{aR:-1.5,aRf:-.1,twist:-.3,lean:.15}],[1.15,REST]],{hold:.05,rate:34});
 K.at(.1,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.6)zap(K,K.hand(me,'aR'),.12,1,GREEN,.08);return e.t<.32}));
 K.at(.42,()=>{if(me.o!==o0)return;const p=K.hand(me,'aR',.05),d=K.chest(foe).sub(p).normalize();windCone(K,p,d,6,0xeaf6ff,p.distanceTo(K.chest(foe))+.8,.15,1.3);streaks(K,p.clone().addScaledVector(d,1),d,10)});
 K.at(.56,()=>{K.impact(.1,1.8);K.knock(foe,1.0,.2);K.dust(foe.pos,8,.3,0x8a8a80,1)});K.at(.5,()=>{const f=me.b.aRf;if(!f)return;const m=K.box(.05,.05,.06,0x8a4a9a);m.position.set(0,-.4,.04);f.add(m);K.at(1.4,()=>f.remove(m))});return .56};
// Air Force (anime: the finger flick refined, without the injury; he flicks again and again, each flick a compressed
// bullet of air): he steps back and flicks with one hand then the other, three air bullets streaking at the enemy,
// each one a tight spinning ring
MV.air_force=(K,me,foe)=>{S3.tj.body(K,me,[[.15,{crouch:.12,twist:.2,lL:.12,lR:-.1}],[.25,{lean:.18,twist:-.15,lL:-.25,lR:.2}],[.36,{lean:.15,twist:.18,lL:-.22,lR:.18}],[.48,{lean:.2,twist:-.15,lL:-.28,lR:.22}],[.9,{}]],{own:true});const o0=me.o,T=K.T;swing(K,me,[[0,{aR:-1.4,aRz:-.3,aRf:-.9,aL:-.6,aLf:-1.2,twist:.2}],[.22,{aR:-1.55,aRf:0,twist:-.1}],[.32,{aR:-.6,aRf:-1.2,aL:-1.55,aLz:.1,aLf:0,twist:.2}],[.44,{aL:-.6,aLf:-1.2,aR:-1.55,aRf:0,twist:-.1}],[.7,{aR:-1.4}],[.9,REST]],{hold:.05,rate:30});
 cowl(K,me,0,.7,GREEN,.4);
 [[.22,'aR'],[.32,'aL'],[.44,'aR']].forEach(([t,arm],i)=>K.at(t,()=>{if(me.o!==o0)return;const a=K.hand(me,arm,.05),b=K.chest(foe).add(K.V(0,(i-1)*.12,0));const r=new T.Mesh(new T.TorusGeometry(.13,.04,4,16),K.BM(0xeaf6ff,.9));r.castShadow=false;r.position.copy(a);r.lookAt(b);
  const c=K.glow(.07,0xffffff,.9);c.castShadow=false;c.position.copy(a);K.add(c,(e)=>{c.position.lerpVectors(a,b,Math.min(1,e.t/.14));return e.t<.14});
  K.add(r,(e)=>{const k=Math.min(1,e.t/.14);r.position.lerpVectors(a,b,k);r.rotateZ(.5);if(k>=1){K.impact(.05,1.2);K.knock(foe,.3,0);K.ring(b,0xeaf6ff,.6,.18,.6);return false}return true})}));return .58};
// Detroit Smash (anime: his signature, a full-force straight right punch; the wind pressure alone tears up the ground
// and rolls on far past the target): he dashes in, drives his right fist straight into the enemy, and a huge cone of
// wind bursts out behind it, flattening the grass and ripping up the ground
MV.detroit=(K,me,foe)=>{const sp=spotBy(K,me,foe,.9),f=fwd(K,me);cowl(K,me,0,.9,GREEN,.6);dashTo(K,me,sp,.2,.2,1.4);
 swing(K,me,punchKeys(0,{wind:.4,big:1,settle:.4}),{hold:.05,rate:38});
 K.at(.4,()=>{const p=K.chest(foe);K.impact(.14,2.4);K.knock(foe,1.5,.4);windCone(K,K.hand(me,'aR'),f,6,0xeaf6ff,4,.3,2.0);streaks(K,p,f,14);K.dust(foe.pos,14,.4,0x8a8a80,1.4);K.ring(p,0xffffff,1.4,.3,.6);zap(K,p,.5,5,GREEN)});
 K.lamp(GREEN,(e)=>e.t<1.2&&[K.chest(me),e.t<.3?0:e.t<.6?.7:Math.max(0,.7-(e.t-.6)*1.6)],.6);return .4};
// Shoot Style (anime: after his arms were wrecked he switched to his legs; St. Louis Smash is a spinning roundhouse
// kick to the head): he runs in, spins on one foot and whips his right leg round into the side of the enemy's head
MV.shoot_style=(K,me,foe)=>{const o0=me.o,sp=spotBy(K,me,foe,.8),y0=me.o.rotation.y;me.flags.hold=K.now()+1.25;cowl(K,me,0,1.0,GREEN,.55);dashTo(K,me,sp,.04,.2,1.25);
 // legs and arms: run in, plant, chamber the knee, snap the leg out straight as the body whips round, retract, land
 swing(K,me,[[0,{lean:.25,crouch:.12,aR:-.6,aRf:-1.3,aL:.3,aLf:-1.2}],[.24,{lean:.1,crouch:.35,aR:-.9,aRz:-.4,aRf:-1.2,aL:-.9,aLz:.4,aLf:-1.2,lL:-.2,lR:.2}],
  [.38,{crouch:.05,lean:-.1,lR:-.8,lRz:.7,lRk:1.9,lL:.1,aR:-.5,aRz:-.9,aRf:-.6,aL:-1.0,aLz:1.0,aLf:-.8,look:.05}],
  [.5,{lR:-.5,lRz:1.55,lRk:0,lL:.15,lean:-.15,aR:-.4,aRz:-1.2,aRf:-.3,aL:-.8,aLz:.6,aLf:-1.2},'in'],[.6,{lRz:1.6,lean:-.2},'out'],
  [.78,{lR:-.5,lRz:.5,lRk:1.6,lean:0,crouch:.1}],[.92,{lR:0,lRz:0,lRk:.3,crouch:.32,lean:.15,aR:-.9,aRz:-.3,aRf:-1.3,aL:-.9,aLz:.3,aLf:-1.3}],[1.15,REST]],{hold:.05,rate:34});
 // the whole body: a hop, the hips turn away (wind), then whip round through a full turn while the body tilts away
 // from the kick so the extended leg sweeps flat across into the side of the head
 const yk=[[.24,0],[.38,.75],[.5,-1.45,'in'],[.62,-2.4,'out'],[.88,-Math.PI*2]],rk=[[.3,0],[.4,.3],[.5,.95],[.64,.7],[.88,0]],hk=[[.28,0],[.5,1.25],[.62,1.15],[.86,0]];
 const ip=(ks,t)=>{if(t<=ks[0][0])return ks[0][1];for(let i=1;i<ks.length;i++)if(t<=ks[i][0]){let k=(t-ks[i-1][0])/(ks[i][0]-ks[i-1][0]);const ez=ks[i][2];k=ez==='in'?k*k*k:ez==='out'?1-(1-k)**3:k*k*(3-2*k);return ks[i-1][1]+(ks[i][1]-ks[i-1][1])*k}return ks[ks.length-1][1]};
 K.at(.24,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const t=.24+e.t;me.flags.flip=1;me.o.rotation.y=y0+ip(yk,t)*K.toward(me);me.o.rotation.z=ip(rk,t)*K.toward(me);me.pos.y=ip(hk,t);me.vel.set(0,0,0);
  if(t>=.88){me.o.rotation.y=y0;me.o.rotation.z=0;me.pos.y=0;me.flags.flip=0;return false}return true}));
 K.at(.36,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const p=footOf(K,me,'R');const s=fxBox(K,.07,.07,.07,GREEN2,.8);s.position.copy(p);K.add(s,(e2)=>{s.material.opacity=.8*(1-e2.t/.25);return e2.t<.25});return e.t<.3}));
 K.at(.5,()=>{const p=K.head(foe);K.impact(.12,2.1);K.knock(foe,1.2,.35);K.ring(p,0xffffff,1.1,.25,.6);zap(K,p,.4,4,GREEN);spray(K,p,0xffffff,1);streaks(K,p,fwd(K,me),8)});return .5};
// Manchester Smash (anime: he leaps, flips forward and brings his heel down like an axe on the enemy's head): he
// springs up toward the enemy in a tucked forward flip, opens out at the top with his right leg raised straight
// above him, and drops, the leg chopping down heel-first onto the enemy's head; the ground cracks as he lands
MV.manchester=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),tw=K.toward(me);me.flags.hold=K.now()+1.45;cowl(K,me,0,1.05,GREEN,.6);const a=K.V();
 const top=foe.pos.clone().addScaledVector(f,-1.05),hitP=foe.pos.clone().addScaledVector(f,-.72),land=foe.pos.clone().addScaledVector(f,-.85);
 swing(K,me,[[0,{crouch:.1,aR:-.4,aL:-.4}],[.1,{crouch:.42,lean:.25,aR:.5,aL:.5,aRf:-.3,aLf:-.3}],[.18,{crouch:0,lean:-.1,aR:-2.7,aL:-2.7,aRf:-.2,aLf:-.2,lL:.2,lR:.2}],
  [.3,{lL:-1.3,lR:-1.3,lLk:2.2,lRk:2.2,aR:-1.2,aL:-1.2,aRf:-1.6,aLf:-1.6,lean:.3}],[.44,{lL:-1.2,lR:-1.2,lLk:2.0,lRk:2.0}],
  [.52,{lR:-2.9,lRk:0,lL:.35,lLk:.9,aR:-.5,aRz:-.9,aRf:-.3,aL:-.5,aLz:.9,aLf:-.3,lean:-.15,look:-.1}],[.62,{lR:-2.95,lean:-.2}],
  [.72,{lR:-1.15,lRk:0,lL:.4,lean:.35,aR:.4,aL:.4,aRz:-.4,aLz:.4,look:-.2},'in'],[.78,{lR:-.9,lean:.42},'out'],[.95,{lR:-.2,lRk:.6,lL:-.1,lLk:.6,crouch:.4,lean:.3,aR:-.6,aL:-.6,aRz:-.3,aLz:.3}],[1.2,REST]],{hold:.05,rate:36});
 // the flight path: up and forward in a tucked flip (one full turn), hang at the top with the leg raised, then drop
 // heel-first onto the head and on down to the ground
 K.at(.16,()=>{a.copy(me.pos);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const t=.16+e.t,hy=Math.max(.9,K.head(foe).y+.12);me.vel.set(0,0,0);me.flags.flip=1;
  if(t<.5){const k=(t-.16)/.34,ke=1-(1-k)*(1-k);me.pos.lerpVectors(a,top,ke);me.pos.y=ke*2.05;me.o.rotation.x=ease(clamp01(k/.85))*Math.PI*2*tw}
  else if(t<.62){me.o.rotation.x=0;me.pos.copy(top);me.pos.y=2.05+Math.sin((t-.5)/.12*Math.PI)*.05}
  else if(t<.72){const k=(t-.62)/.1;me.pos.lerpVectors(top,hitP,k);me.pos.y=2.05+(hy-2.05)*k*k}
  else{const k=clamp01((t-.72)/.14);me.pos.lerpVectors(hitP,land,k);me.pos.y=hy*(1-k*k)}
  if(t>=.86){me.pos.y=0;me.o.rotation.x=0;me.flags.flip=0;return false}return true})});
 // a heel trail as the leg chops down
 K.at(.6,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const p=footOf(K,me,'R');const s=fxBox(K,.08,.08,.08,GREEN2,.85);s.position.copy(p);K.add(s,(e2)=>{s.material.opacity=.85*(1-e2.t/.25);return e2.t<.25});return e.t<.14}));
 K.at(.72,()=>{const p=K.head(foe);K.impact(.14,2.4);K.knock(foe,.5,-.3);K.ring(p,0xffffff,1.2,.25,.6);zap(K,p,.45,5,GREEN);spray(K,p,0xffffff,1)});
 K.at(.86,()=>{const c=foe.pos.clone().setY(.07);K.impact(.08,1.6);K.flatRing(c,GREEN,1.6,.3,.6);K.dust(foe.pos,14,.4,0x8a8a80,1.2);
  for(let i=0;i<6;i++){const ang=i/6*Math.PI*2,l=fxBox(K,.07,.012,.8,0x1a1a1a,.85);l.position.copy(c).add(K.V(Math.cos(ang)*.4,0,Math.sin(ang)*.4));l.rotation.y=-ang+Math.PI/2;K.add(l,(e)=>{l.material.opacity=.85*(e.t>.8?Math.max(0,1-(e.t-.8)/.3):1);return e.t<1.1})}});return .72};
// One For All 100% (anime: against Overhaul, with Eri's power rewinding the damage as fast as it happens, he holds
// 100% across his whole body, red-pink lightning lacing his skin): red-pink lightning bursts over him, he blurs across
// the field in a zigzag of red streaks and lands a colossal punch that blows the enemy off its feet
MV.ofa100=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=K.V(f.z,0,-f.x),sp=spotBy(K,me,foe,.9);me.flags.hold=K.now()+1.5;const PK=0xff4a8a;cowl(K,me,0,1.2,PK,1);
 swing(K,me,[[0,{crouch:.35,lean:.2,aR:-.6,aRf:-1.5,aL:-.6,aLf:-1.5}],[.3,{crouch:.35,lean:.3}],...punchKeys(.4,{wind:.3,big:1,settle:.35})],{hold:.05,rate:38});
 K.at(.1,()=>{K.aura(me,.5,1.1,PK,0xffd0e0);K.flatRing(me.pos.clone().setY(.1),PK,1.2,.3,.5)});
 const a=K.V();K.at(.32,()=>{a.copy(me.pos);const z1=a.clone().lerp(sp,.33).addScaledVector(sd,.9),z2=a.clone().lerp(sp,.66).addScaledVector(sd,-.9);let last=a.clone();
  K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.3);const p=k<.33?a.clone().lerp(z1,k/.33):k<.66?z1.clone().lerp(z2,(k-.33)/.33):z2.clone().lerp(sp,(k-.66)/.34);me.pos.copy(p);me.vel.set(0,0,0);
   const s=fxBox(K,.08,.08,Math.max(.05,p.distanceTo(last)),PK,.85);s.position.copy(p).lerp(last,.5).setY(.7);s.lookAt(last.clone().setY(.7));K.add(s,(e2)=>{s.material.opacity=.85*(1-e2.t/.35);return e2.t<.35});last=p.clone();return e.t<.3})});
 K.at(.7,()=>{const p=K.chest(foe);K.impact(.18,2.8);K.knock(foe,1.8,.6);windCone(K,K.hand(me,'aR'),f,6,0xffe0ea,4.5,.3,2.2);streaks(K,p,f,16,0xffe0ea);K.ring(p,PK,1.6,.3,.6);zap(K,p,.6,6,PK);K.dust(foe.pos,14,.4,0x8a8a80,1.3)});
 K.lamp(PK,(e)=>e.t<1.5&&[K.chest(me),e.t<.1?0:e.t<.9?.8:Math.max(0,.8-(e.t-.9)*1.6)],.9);return .7};
// Delaware Detroit Smash (anime: against Muscular, he flicks and punches at once at a million percent: the finger
// flick at the end of the full punch; it wins, and leaves his arm shattered and purple): he takes Muscular's blows,
// winds his whole body back with the arm lit by cracking green lines, and throws the punch with the flick at its end; a
// tremendous blast hurls the enemy away; his arm hangs limp and bruised after
MV.shattered_arm=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,.95);me.flags.hold=K.now()+1.8;cowl(K,me,0,1.0,GREEN,.8);
 {const pk=punchKeys(0,{wind:.68,big:1.6,settle:.5,tail:false});pk.splice(1,0,[.3,{crouch:.38,lean:-.12,aR:-.25,aRz:.6,aRf:-1.2,twist:1.05,aL:-1.3,aLz:.2,aLf:-1.2,lL:-.35,lR:.25}]);
 swing(K,me,[...pk,[1.45,{aR:.1,aRf:-.1,aRz:.15,lean:.15,look:-.15,twist:0,crouch:.1,lL:0,lR:0}],[1.8,REST]],{hold:.05,rate:34})}
 dashTo(K,me,sp,.55,.14,1.8);
 K.at(.1,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.8){me.o.updateMatrixWorld(true);const A=me.b.aR.localToWorld(K.V(0,0,0)),B=K.hand(me,'aR');const g=bolt(K,A,B,Math.random()<.5?0xffffff:GREEN,6,.04);K.add(g,(e2)=>e2.t<.07)}return e.t<.6}));
 K.at(.68,()=>{const p=K.chest(foe);K.impact(.2,3);K.knock(foe,2.2,.8);windCone(K,K.hand(me,'aR'),f,8,0xeaf6ff,5,.4,2.6);streaks(K,p,f,20);K.ring(p,0xffffff,1.8,.35,.6);K.flatRing(foe.pos.clone().setY(.1),GREEN,2,.35,.6);K.dust(foe.pos,18,.45,0x8a8a80,1.5);zap(K,p,.6,6,GREEN)});
 // the arm afterwards: bruised purple and hanging
 const bru=[];K.at(.9,()=>{if(me.o!==o0)return;for(const a of [me.b.aR,me.b.aRf])if(a){const m=K.box(.15,.3,.16,0x6a3a7a);m.position.y=-.16;a.add(m);bru.push([a,m])}});K.at(1.8,()=>{for(const [a,m] of bru)a.remove(m)});
 K.lamp(GREEN,(e)=>e.t<1.6&&[K.chest(me).lerp(K.chest(foe),.5),e.t<.55?0:e.t<.95?1.0:Math.max(0,1.0-(e.t-.95)*1.8)],1.0);return .68};
// Gearshift (anime: the fifth user's quirk; he shifts gears to speed himself up, or slow what he touches, his legs
// streaming blue light): blue light runs down his legs, he shifts up with a jolt and shoots past the enemy in a
// blue streak low over the ground, hitting it on the way through, then skids round
MV.gearshift=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),BL=0x4aa8ff;const past=foe.pos.clone().addScaledVector(f,1.1);const home=me.pos.clone();me.flags.hold=K.now()+1.4;
 swing(K,me,[[0,{crouch:.5,lean:.45,aR:.4,aL:.4}],[.3,{crouch:.5,lean:.55,aR:.6,aL:.6,lL:.4,lR:-.4}],[.6,{crouch:.4,lean:.3,twist:1.4,aR:-.8,aL:.6}],[.9,{crouch:.2,twist:3.1}],[1.1,REST]],{hold:.05,rate:28});
 K.at(.05,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.7){for(const s of ['L','R']){const p=footOf(K,me,s).add(K.V(0,Math.random()*.6,0));const b=fxBox(K,.05,.05,.05,BL,.9);b.position.copy(p);K.add(b,(e2)=>{b.position.y+=.01;b.material.opacity=.9*(1-e2.t/.3);return e2.t<.3})}}return e.t<.9}));
 K.at(.3,()=>{K.flatRing(me.pos.clone().setY(.1),BL,.9,.25,.5);const a=me.pos.clone();let last=a.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.22);me.pos.lerpVectors(a,past,k).add(K.V(-f.z,0,f.x).multiplyScalar(Math.sin(k*Math.PI)*.85));me.vel.set(0,0,0);
  const s=fxBox(K,.25,.25,Math.max(.05,me.pos.distanceTo(last)),BL,.6);s.position.copy(me.pos).lerp(last,.5).setY(.5);s.lookAt(last.clone().setY(.5));K.add(s,(e2)=>{s.material.opacity=.6*(1-e2.t/.4);return e2.t<.4});last=me.pos.clone();return e.t<.22})});
 K.at(.42,()=>{K.impact(.08,1.8);K.knock(foe,.7,.3);K.ring(K.chest(foe),BL,1.1,.25,.6);streaks(K,K.chest(foe),f,10,0xc8e8ff)});
 K.at(.75,()=>K.dust(me.pos,8,.3,0x8a8a80,.9));dashTo(K,me,home,.95,.18,1.4,.35);return .42};
// Blackwhip (anime: the fourth user's quirk; black tendrils of energy, edged with green, lash out of his arms to grab
// and pull): black whips burst out of both forearms, coil round the enemy, yank it in toward him and slam it down
MV.blackwhip=(K,me,foe)=>{const o0=me.o,T=K.T;swing(K,me,[[0,{aR:-1.2,aRz:-.3,aRf:-.6,aL:-1.2,aLz:.3,aLf:-.6,crouch:.2}],[.25,{aR:-1.5,aRf:0,aL:-1.5,aLf:0,crouch:.25,lean:.1}],[.6,{aR:-.6,aRf:-1.4,aL:-.6,aLf:-1.4,lean:-.25,crouch:.3,twist:.3}],[.85,{aR:-2.2,aRf:-.4,aL:-2.2,aLf:-.4,lean:.3}],[1.0,{aR:-.8,aL:-.8,lean:.4}],[1.25,REST]],{hold:.05,rate:24});
 const whip=(arm,j)=>{const segs=16,ms=[];const g=K.group();for(let i=0;i<segs;i++){const m=new T.Mesh(new T.BoxGeometry(.07,.07,.2),K.BM(i%3?0x0c0c10:0x1a3a2a,.95));m.castShadow=false;g.add(m);ms.push(m)}g.visible=false;
  K.at(.25,()=>K.add(g,(e)=>{if(me.o!==o0)return false;g.visible=true;const a=K.hand(me,arm),c=K.chest(foe);const reach=clamp01(e.t/.18);const P=[];
   for(let i=0;i<=segs;i++){const k=i/segs*reach,p=a.clone().lerp(c,k);p.y+=Math.sin(k*Math.PI)*(.4+j*.2)+Math.sin(e.t*20+i)*.04;if(k>.85){const w=(k-.85)/.15*Math.PI*2+j*3;p.x+=Math.cos(w)*.36;p.z+=Math.sin(w)*.36;p.y+=(k-.85)*1.5-.3}P.push(p)}
   ms.forEach((m,i)=>{m.position.copy(P[i]).lerp(P[i+1],.5);m.lookAt(P[i+1]);m.scale.z=Math.max(.2,P[i].distanceTo(P[i+1])/.2)});
   if(Math.random()<.4){const i=Math.floor(Math.random()*segs);const z=bolt(K,P[i],P[i].clone().add(K.V((Math.random()-.5)*.25,(Math.random()-.5)*.25,(Math.random()-.5)*.25)),GREEN,3,.02);K.add(z,(e2)=>e2.t<.06)}
   return e.t<.8}))};
 whip('aR',0);whip('aL',1);
 K.at(.45,()=>{K.impact(.04,1);K.pose(foe,{aR:.15,aL:.15,aRz:.25,aLz:-.25},.5)});
 const a=K.V();K.at(.6,()=>{a.copy(foe.pos);const to=me.pos.clone().lerp(foe.pos,.55);K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.25));foe.pos.lerpVectors(a,to,k);foe.pos.y=Math.sin(k*Math.PI)*1.2;foe.o.position.y=foe.pos.y;foe.vel.set(0,0,0);return e.t<.25})});
 K.at(.95,()=>{K.impact(.12,2.2);K.knock(foe,.9,.1);K.dust(foe.pos,12,.35,0x8a8a80,1.1);K.flatRing(foe.pos.clone().setY(.1),GREEN,1.2,.3,.5)});return .95};
// Float (anime: the seventh user Nana Shimura's quirk; he lifts off and hangs in the air, Blackwhip trailing from his
// arms as he moves): he crouches, lifts off the ground and floats up, drifting, black whips trailing from his arms,
// green light under his feet, then sinks back down
MV.nana_float=(K,me)=>{const o0=me.o;me.flags.hold=K.now()+2.0;swing(K,me,[[0,{crouch:.3}],[.25,{crouch:0,lL:-.3,lR:.15,aR:-.5,aRz:-.6,aL:-.5,aLz:.6,look:.1}],[1.5,{lL:-.3,lR:.15,aR:-.5,aRz:-.6,aL:-.5,aLz:.6}],[1.8,REST]],{hold:.05,rate:12});
 const y0=me.pos.y;K.at(.2,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=e.t<.4?ease(e.t/.4):e.t>1.2?1-ease(clamp01((e.t-1.2)/.35)):1;me.pos.y=y0+k*1.3+Math.sin(e.t*3)*.06*k;me.o.position.y=me.pos.y;me.vel.set(0,0,0);
  if(Math.random()<.5&&k>.2){const p=footOf(K,me,Math.random()<.5?'L':'R');const s=fxBox(K,.06,.06,.06,GREEN,.8);s.position.copy(p);K.add(s,(e2)=>{s.position.y-=.01;s.material.opacity=.8*(1-e2.t/.4);return e2.t<.4})}
  if(e.t>=1.55){me.pos.y=y0;return false}return true}));
 for(const arm of ['aR','aL'])K.at(.3,()=>{const segs=10,g=K.group(),ms=[];for(let i=0;i<segs;i++){const m=K.box(.05,.05,.14,0x0c0c10);m.castShadow=false;g.add(m);ms.push(m)}K.add(g,(e)=>{if(me.o!==o0)return false;const a=K.hand(me,arm);const P=[a];for(let i=1;i<=segs;i++){const p=P[i-1].clone().add(K.V(Math.sin(e.t*4+i*.7+(arm==='aR'?0:2))*.05,-.06,Math.cos(e.t*3+i)*.05));P.push(p)}
  ms.forEach((m,i)=>{m.position.copy(P[i]).lerp(P[i+1],.5);m.lookAt(P[i+1])});return e.t<1.2})});
 K.at(.25,()=>K.flatRing(me.pos.clone().setY(.1),GREEN,1,.3,.5));return 0};
// Danger Sense (anime: the sixth user's quirk; a jolt like a crackling yellow line across his head warns him of an
// attack before it comes): the warning flashes above his head as a jagged yellow line, his eyes snap wide, and he
// sidesteps as a shadow of a blow passes through where he stood
MV.danger_sense=(K,me)=>{const o0=me.o,f=fwd(K,me),sd=K.V(f.z,0,-f.x);me.flags.hold=K.now()+1.4;
 K.at(.05,()=>{const h=K.head(me).add(K.V(0,.28,0));const g=bolt(K,h.clone().addScaledVector(sd,-.5),h.clone().addScaledVector(sd,.5),0xffe04a,7,.08);K.add(g,(e)=>{if(me.o!==o0)return false;g.position.copy(K.head(me).add(K.V(0,.28,0))).sub(h);g.visible=Math.sin(e.t*60)>-.4;return e.t<.4})});
 swing(K,me,[[0,{look:.1,aR:-.3,aL:-.3}],[.15,{look:.25,crouch:.2,lean:-.1,aR:-1.0,aRf:-1.2,aL:-1.0,aLf:-1.2}],[.4,{crouch:.35,lean:.1,twist:.5}],[.9,{crouch:.2}],[1.1,REST]],{hold:.05,rate:28});
 const home=me.pos.clone();dashTo(K,me,home.clone().addScaledVector(sd,.7),.3,.12,1.4,.15);
 K.at(.36,()=>{const p=home.clone().add(K.V(0,1.1,0));const s=fxBox(K,.5,.08,1.0,0x2a2a34,.5);s.position.copy(p).addScaledVector(f,.8);K.add(s,(e,dt)=>{s.position.addScaledVector(f,-dt*8);s.material.opacity=.5*(1-e.t/.25);return e.t<.25});streaks(K,p,f.clone().negate(),6,0xd8d8e0)});
 dashTo(K,me,home,.9,.2,1.4);return 0};
// Fa Jin (anime: the third user's quirk; he stores kinetic energy by moving, then releases it all at once in a burst
// of speed and force, red-pink streaks flaring from his limbs): he spins and bounces on the spot building up energy,
// red streaks gathering round his arms and legs, then releases it in one explosive spinning kick
MV.fa_jin=(K,me,foe)=>{const o0=me.o,sp=spotBy(K,me,foe,.95),FA=0xff3a5a;
 swing(K,me,[[0,{crouch:.3,aR:-.8,aRf:-1.2,aL:-.8,aLf:-1.2}],[.15,{crouch:.1,twist:1.5}],[.3,{crouch:.3,twist:3.1}],[.45,{crouch:.1,twist:4.7}],[.6,{crouch:.35,twist:6.28,lean:.1}],[.72,{twist:4.2,lR:-1.6,lean:-.3,crouch:.05,aR:-.6,aRz:-.8,aL:-.6,aLz:.8}],[.95,{twist:4.2,lR:0,lean:0}],[1.05,{twist:6.28}],[1.15,REST]],{hold:.05,rate:34});
 K.at(1.12,()=>{if(me.o===o0){me.pose.twist=0;if(me.b.body)me.b.body.rotation.y-=Math.PI*2}});
 K.at(0,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.8){const arm=['aR','aL'][Math.floor(Math.random()*2)];const p=Math.random()<.5?K.hand(me,arm):footOf(K,me,Math.random()<.5?'L':'R');const d=K.V((Math.random()-.5),(Math.random()-.2),(Math.random()-.5)).normalize();
   const s=fxBox(K,.04,.04,.35,FA,.9);s.position.copy(p).addScaledVector(d,.15);s.lookAt(p.clone().addScaledVector(d,1));K.add(s,(e2)=>{s.scale.z=1+e2.t*6;s.material.opacity=.9*(1-e2.t/.2);return e2.t<.2})}
  me.pos.y=Math.abs(Math.sin(e.t*12))*.08*(e.t<.6?1:0);me.o.position.y=me.pos.y;return e.t<.65}));
 dashTo(K,me,sp,.6,.12,1.3);K.at(.74,()=>{const p=K.chest(foe);K.impact(.12,2.2);K.knock(foe,1.2,.4);K.ring(p,FA,1.3,.3,.6);K.flatRing(me.pos.clone().setY(.1),FA,1.4,.3,.5);streaks(K,p,fwd(K,me),10,0xffd0d8)});
 K.lamp(FA,(e)=>e.t<1.2&&[K.chest(me),e.t<.1?0:e.t<.8?.5:Math.max(0,.5-(e.t-.8)*1.6)],.6);return .74};
// Smokescreen (anime: the sixth user's quirk; thick purple-grey smoke pours from him and blinds everyone around):
// purple smoke billows out of him and rolls over the whole field; the enemy is lost in it, looking left and right, and
// out of the smoke he strikes it from the side; the smoke drifts away
MV.smokescreen=(K,me,foe)=>{const o0=me.o,T=K.T,f=fwd(K,me),sd=K.V(f.z,0,-f.x);const home=me.pos.clone();me.flags.hold=K.now()+2.0;
 swing(K,me,[[0,{aR:-.9,aRz:-.6,aL:-.9,aLz:.6,crouch:.2}],[.4,{aR:-.3,aRz:-1.0,aL:-.3,aLz:1.0,crouch:.25}],[.7,{crouch:.4,lean:.3}],[1.0,{aR:-1.5,aRf:0,twist:-.4,lean:.3}],[1.3,REST]],{hold:.05,rate:24});
 const geo=new T.IcosahedronGeometry(1,1);for(let i=0;i<34;i++)K.at(.1+i*.018,()=>{const m=new T.Mesh(geo,K.BM([0x7a6a8a,0x8a7a98,0x5e5272,0x9a90a8][i%4],.6));m.castShadow=false;m.material.depthWrite=false;const ang=Math.random()*Math.PI*2,r=Math.random()*1.8,d=K.V(Math.cos(ang),0,Math.sin(ang));
  const c=home.clone().lerp(foe.pos,Math.random()).addScaledVector(d,r*.6);m.position.copy(home).setY(.5);K.add(m,(e)=>{const k=ease(clamp01(e.t/.5));m.position.lerpVectors(home.clone().setY(.6),c.clone().setY(.4+Math.random()*.02+(i%3)*.4),k);const s=(.2+k*.5)*(1+Math.sin(e.t*2+i)*.05);m.scale.set(s*1.4,s*.8,s*1.2);m.material.opacity=.6*(e.t>1.3?Math.max(0,1-(e.t-1.3)/.5):1);return e.t<1.8})});
 K.at(.5,()=>K.pose(foe,{look:.3,twist:.5},.3));K.at(.8,()=>K.pose(foe,{look:.3,twist:-.5},.3));
 const side=foe.pos.clone().addScaledVector(sd,.9);dashTo(K,me,side,.75,.15,2.0);K.at(.75,()=>{if(me.o===o0)me.o.visible=false});K.at(.9,()=>{if(me.o===o0){me.o.visible=true;face({o:me.o,b:me.b},foe.pos)}});
 K.at(1.0,()=>{K.impact(.1,1.8);K.knock(foe,.8,.2);K.ring(K.chest(foe),0xffffff,1,.25,.6);spray(K,K.chest(foe),0xffffff,1)});dashTo(K,me,home,1.4,.2,2.0,.3);return 1.0};
// Hero Notebook (anime: Deku's analysis notebooks, filled with notes on every hero's quirk; he mutters and scribbles
// while he works out how to win): he pulls out a notebook and scribbles fast, little marks lifting off the page, and
// a targeting ring locks onto the enemy's weak point
MV.notebook=(K,me,foe)=>{const o0=me.o;me.flags.hold=K.now()+1.6;
 swing(K,me,[[0,{aL:-.6,aLf:-.8,aR:-.4,aRf:-.6}],[.2,{aL:-.7,aLz:-.25,aLf:-1.35,aR:-1.15,aRz:-.5,aRf:-1.0,look:.3,crouch:.08,lean:.1,twist:-.15}],[1.3,{aL:-.7,aLz:-.25,aLf:-1.35,aR:-1.15,aRz:-.5,aRf:-1.0,look:.3,crouch:.08,lean:.1,twist:-.15}],[1.55,REST]],{hold:.05,rate:16});
 // his notebook, held open in front of his chest: a khaki cover, two cream pages crowded with scribbled notes and
 // little sketches, tilted up toward his face (and so toward us)
 const CV=0x8a7a4a,PG=0xf8f2e0,INK=0x3a3a4a;const nb=K.group(),pv=K.group();nb.add(pv);
 for(const sd of [-1,1]){const pg=K.group();pg.rotation.y=-sd*.22;pg.add(K.box(.22,.32,.012,CV,sd*.115,0,-.012),K.box(.2,.3,.014,PG,sd*.11,0,0));
  for(let r=0;r<7;r++){const w=.06+((r*37+(sd>0?11:0))%9)/9*.09;pg.add(K.box(w,.012,.006,INK,sd*.11-(.075-w/2)*sd*-1,.11-r*.035,.01))}
  if(sd>0){pg.add(K.box(.07,.06,.006,0x2e6a4a,sd*.14,-.07,.011))}else{pg.add(K.box(.06,.06,.006,0xd8282a,sd*.13,-.08,.011))}pv.add(pg)}
 pv.add(K.box(.025,.32,.03,0x6a5a32,0,0,-.012));pv.add(K.box(.045,.075,.03,WHITE,-.12,-.125,.022),K.box(.06,.05,.05,WHITE,-.14,-.15,-.03));
 const pen=K.box(.025,.025,.18,0xd8a03a);pen.add(K.box(.027,.027,.03,0x2a2a34,0,0,.09));
 nb.visible=pen.visible=false;
 const GRIP=K.V(-.13,-.14,0);const place=()=>{me.o.updateMatrixWorld(true);const hd=K.hand(me,'aL',-.02);
  nb.position.copy(hd);nb.lookAt(K.head(me).add(K.V(0,.08,0)));nb.updateMatrixWorld(true);
  // the book rests in his left hand: its lower inside corner sits in his palm, his gloved thumb over the page edge
  const off=GRIP.clone().multiplyScalar(nb.scale.x).applyQuaternion(nb.quaternion);nb.position.sub(off)};
 nb.position.copy(K.chest(me));pen.position.copy(K.chest(me));
 K.at(.15,()=>{if(me.o!==o0)return;place();nb.visible=pen.visible=true;K.add(nb,(e)=>{if(me.o!==o0)return false;place();const sc=Math.min(1,e.t/.12)*1.5;nb.scale.setScalar(sc);
   const tip=nb.localToWorld(K.V(.1+Math.sin(e.t*31)*.05,.06-(e.t*.12)%.2,.08));const hr=K.hand(me,'aR',-.02);pen.position.copy(hr).addScaledVector(tip.clone().sub(hr).normalize(),.07);pen.lookAt(tip);return e.t<1.2});K.add(pen,(e)=>e.t<1.2&&me.o===o0)});
 for(let i=0;i<10;i++)K.at(.3+i*.08,()=>{if(me.o!==o0)return;const s=fxBox(K,.05,.012,.03,INK,.9);s.position.copy(nb.localToWorld(K.V(.1,0,.06)));K.add(s,(e)=>{s.position.y+=.012;s.rotation.y+=.2;s.material.opacity=.9*(1-e.t/.4);return e.t<.4})});
 K.at(.9,()=>{const T=K.T;const r=new T.Mesh(new T.TorusGeometry(.32,.025,4,24),K.BM(0xffe04a,.9));r.castShadow=false;const c=new T.Mesh(new T.TorusGeometry(.12,.02,4,16),K.BM(0xffe04a,.9));c.castShadow=false;
  const toC=()=>K.chest(foe).add(K.s.cam.position.clone().sub(K.chest(foe)).setY(0).normalize().multiplyScalar(.45));for(const m of [r,c]){m.position.copy(toC());K.add(m,(e)=>{m.position.copy(toC());m.lookAt(K.s.cam.position);m.scale.setScalar(m===r?1.8-ease(clamp01(e.t/.2))*.8:1);m.rotation.z+=.05;m.material.opacity=.9*(e.t>.5?Math.max(0,1-(e.t-.5)/.2):1);return e.t<.7})}});return 0};
// All Might (anime: the Symbol of Peace arrives with a laugh, "I am here!", and his Texas Smash blows the villain away
// with the wind of one punch): All Might lands from the sky beside Deku, laughs with his chest out, then throws a huge
// punch whose wind pressure blasts the enemy, gives a thumbs up and leaps away
MV.all_might=(K,me,foe)=>{const f=fwd(K,me),spot=me.pos.clone().add(K.V(1.3,0,0)).addScaledVector(f,.3),sky=spot.clone().add(K.V(0,7,0)).addScaledVector(f,-1);const n=spawn(K,'allmight',sky,K.toward(me));n.rate=18;face(n,foe.pos);
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.3);n.o.position.lerpVectors(sky,spot,k*k);if(k>=1){K.impact(.1,1.6);K.dust(spot,14,.4,0x8a8a80,1.2);K.flatRing(spot.clone().setY(.1),0xffffff,1.6,.3,.5);return false}return true});
 K.at(0,()=>{n.pose={crouch:.5,lean:.2,aR:-.6,aL:-.6}});K.at(.35,()=>{n.pose={lean:-.2,look:.3,aR:-.3,aRz:-.4,aL:-.3,aLz:.4,aRf:-.3,aLf:-.3}});
 n.full=true;K.at(.6,()=>{n.rate=34;n.pose={};swing(K,n,punchKeys(0,{wind:.35,big:1.3,settle:.3,tail:false}),{hold:.4,rate:34})});
 K.at(.95,()=>{const p=K.chest(foe);K.impact(.18,2.8);K.knock(foe,1.8,.5);windCone(K,n.b.aRf.localToWorld(K.V(0,-.4,0)),K.chest(foe).sub(n.o.position.clone().setY(1.2)).normalize(),7,0xf4faff,5,.4,2.4);streaks(K,p,f,16);K.dust(foe.pos,16,.4,0x8a8a80,1.4);K.ring(p,0xffffff,1.6,.3,.6)});
 K.at(1.32,()=>{n.rate=14;n.pose={aR:-1.2,aRz:-.3,aRf:-1.6,look:.1,twist:.3}});
 K.at(1.75,()=>{n.pose={crouch:.4};K.at(.12,()=>{const a=n.o.position.clone(),b=a.clone().add(K.V(0,7,0)).addScaledVector(f,-2);K.dust(a,8,.3,0x8a8a80,.9);K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.4);n.o.position.lerpVectors(a,b,k*k);if(k>=1){n.o.parent.remove(n.o);return false}return true})})});return .95};
// Uraraka (anime: Zero Gravity; she touches a target with all five fingertip pads and it floats, weightless, until she
// presses her fingertips together to release it): Uraraka runs in, taps the enemy with her pads, it lifts helpless
// off the ground and turns over in the air; she joins her fingertips and it crashes down
MV.uraraka=(K,me,foe)=>{const f=fwd(K,me),ent=me.pos.clone().add(K.V(1.2,0,0)).addScaledVector(f,-1.6),hit=spotBy(K,me,foe,.85,.25),back=me.pos.clone().add(K.V(1.2,0,0)).addScaledVector(f,.4);const n=spawn(K,'uraraka',ent,K.toward(me));n.rate=22;enterRun(K,n,ent,hit,0,.35);
 K.at(.37,()=>{face(n,foe.pos);n.pose={aR:-1.5,aRz:-.05,aRf:-.1,lean:.15}});K.at(.42,()=>{K.ring(K.chest(foe),0xf0a0b8,.6,.18,.6);for(let i=0;i<5;i++){const s=fxBox(K,.05,.05,.05,0xf0a0b8,.9);s.position.copy(K.chest(foe)).add(K.V((i-2)*.06,.05,0));K.add(s,(e)=>{s.material.opacity=.9*(1-e.t/.5);return e.t<.5})}});
 enterRun(K,n,hit,back,.5,.3);K.at(.82,()=>{face(n,foe.pos);n.pose={aR:-1.2,aRz:-.4,aRf:-1.4,aL:-1.2,aLz:.4,aLf:-1.4}});
 const a=K.V();K.at(.45,()=>{a.copy(foe.pos);K.add(K.group(),(e)=>{const up=e.t<.5?ease(e.t/.5)*1.4:e.t<.85?1.4+Math.sin(e.t*4)*.08:1.4*(1-ease(clamp01((e.t-.85)/.12)));foe.pos.copy(a).setY(up);foe.o.position.y=up;foe.vel.set(0,0,0);foe.o.rotation.z=e.t<.85?Math.sin(e.t*3)*.6:0;
  if(e.t>=.97){foe.o.rotation.z=0;foe.pos.y=0;K.impact(.14,2.4);K.knock(foe,.4,-.2);K.dust(foe.pos,14,.4,0x8a8a80,1.2);K.flatRing(foe.pos.clone().setY(.1),0xf0a0b8,1.4,.3,.5);return false}return true})});
 K.at(1.5,()=>{n.pose=Object.assign({},REST)});S3.ex(K,n,me,1.6,'float',{col:0xffb8d0,spin:.8,h:5});return 1.42};
// Bakugo (anime: Explosion; he rockets in on blasts from his palms and finishes with a spinning Howitzer Impact):
// Bakugo blasts across the field on explosions from his hands, spins in the air like a drill and detonates a huge
// fiery explosion on the enemy, then lands and blasts away
MV.bakugo=(K,me,foe)=>{const f=fwd(K,me),ent=me.pos.clone().add(K.V(1.5,0,0)).addScaledVector(f,-1.2),over=foe.pos.clone().addScaledVector(f,-.6).add(K.V(0,1.4,0));const n=spawn(K,'bakugo',ent,K.toward(me));n.rate=28;
 // an explosion: a few offset puffs (orange fire round a yellow core, wrapped in dark smoke that outlives them) and
 // sparks thrown out, so it reads as a blast, not a ball
 const boom=(p,s=1)=>{const T=K.T,geo=new T.IcosahedronGeometry(1,1);const n=s>1?5:2;for(let j=0;j<n;j++){const q=p.clone().add(K.V((Math.random()-.5)*.5*s,(Math.random()-.3)*.5*s,(Math.random()-.5)*.5*s)),d=j*.03;
   for(const [k,c,o,L] of [[1.15,0x2a2224,.55,.7],[.8,0xf06a1a,.9,.3],[.45,0xffe070,1,.22]])K.at(d,()=>{const m=new T.Mesh(geo,K.BM(c,o));m.castShadow=false;m.material.depthWrite=k<.6;m.position.copy(q);m.rotation.set(Math.random()*3,Math.random()*3,0);
    K.add(m,(e)=>{const r=s*.45*k*(.35+Math.min(1,e.t/.15)*.9+(c===0x2a2224?e.t*.8:0));m.scale.setScalar(r);if(c===0x2a2224)m.position.y+=.01;m.material.opacity=o*Math.max(0,1-e.t/L);return e.t<L})})}
  if(s>1)for(let i=0;i<12;i++)spray(K,p,i%2?0xffd040:0xff7a1a,1.4)};
 K.at(0,()=>{n.pose={aR:.6,aRz:-.4,aL:.6,aLz:.4,lean:.4};K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.4);const p=ent.clone().lerp(over,ease(k));n.o.position.copy(p);face(n,foe.pos);if(Math.random()<.5)boom(K.hand({o:n.o,b:n.b},'aR'),.25);if(Math.random()<.5)boom(K.hand({o:n.o,b:n.b},'aL'),.25);return e.t<.4})});
 K.at(.4,()=>{n.pose={aR:-1.4,aRz:-1.0,aL:-1.4,aLz:1.0,lean:.6};K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.rotation.y+=.6;if(Math.random()<.6)boom(K.hand({o:n.o,b:n.b},Math.random()<.5?'aR':'aL'),.3);return e.t<.3})});
 K.at(.72,()=>{const p=K.chest(foe);boom(p,2.0);K.impact(.18,2.8);K.knock(foe,1.4,.5);K.scorch(foe.pos,1.1,0x2a2020,.6,6);embers(K,p,10);K.dust(foe.pos,12,.4,0x6a6a6a,1.2)});
 K.at(.8,()=>{const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.45);n.o.position.lerpVectors(a,ent.clone().add(K.V(0,.0,0)),ease(k));n.o.position.y=a.y*(1-k)+Math.sin(k*Math.PI)*.6;n.o.rotation.y=Math.atan2(ent.x-a.x,ent.z-a.z);if(Math.random()<.4)boom(K.hand({o:n.o,b:n.b},'aR'),.25);if(k>=1){n.o.parent.remove(n.o);return false}return true})});
 K.lamp(0xff7a1a,(e)=>e.t<1.3&&[K.chest(foe),e.t<.72?.25:e.t<.9?1.1:Math.max(0,1.1-(e.t-.9)*3)],1.2);return .72};
// Todoroki (anime: Half-Cold Half-Hot; his right side makes ice, his left fire; he sends a glacier racing along the
// ground, then a wave of flame): Todoroki steps in, stamps his right foot and a wall of ice spikes races across the
// ground and traps the enemy; then he swings his left arm and a sheet of fire rolls over it
MV.todoroki=(K,me,foe)=>{const f=fwd(K,me),spot=me.pos.clone().add(K.V(1.3,0,0)).addScaledVector(f,.2),ent=spot.clone().addScaledVector(f,-2.4).add(K.V(.5,0,0));const n=spawn(K,'todoroki',ent,K.toward(me));n.rate=20;enterRun(K,n,ent,spot,0,.35);
 K.at(.37,()=>{face(n,foe.pos);n.pose={crouch:.3,lean:.2,aR:.4,aRz:-.4,lR:-.3}});
 K.at(.45,()=>{const a=spot.clone(),b=foe.pos.clone();for(let i=0;i<10;i++){const k=(i+1)/10,p=a.clone().lerp(b,k);K.at(i*.03,()=>{const h=.4+k*1.4;const sp=K.cone(.18+k*.2,h,0xc8ecff,p.x+(Math.random()-.5)*.3,0,p.z+(Math.random()-.5)*.3,5);sp.material=K.BM(i%2?0xc8ecff:0xe8f8ff,.9);sp.castShadow=false;sp.rotation.set((Math.random()-.5)*.5,0,(Math.random()-.5)*.5);
   K.add(sp,(e)=>{sp.position.y=Math.min(1,e.t/.1)*h*.45;sp.material.opacity=.9*(e.t>.9?Math.max(0,1-(e.t-.9)/.3):1);return e.t<1.2})})}});
 K.at(.75,()=>{K.impact(.1,1.8);K.knock(foe,.2,0);K.pose(foe,{aR:.2,aL:.2,crouch:.1},.5);K.add(K.group(),(e)=>{foe.vel.set(0,0,0);return e.t<.5})});
 K.at(.95,()=>{n.rate=26;n.pose={aL:-1.5,aLz:.6,aLf:0,twist:-.5,lean:.2}});
 K.at(1.0,()=>{const a=n.b.aLf?n.b.aLf.localToWorld(K.V(0,-.4,0)):K.chest({pos:n.o.position,h:1.76}),d=K.chest(foe).sub(a).normalize();const T=K.T,geo=new T.IcosahedronGeometry(1,1);
  for(let i=0;i<10;i++)K.at(i*.03,()=>{const g=K.group();for(const [k,c,o] of [[1,0xd8401a,.7],[.65,0xff8a1a,.9],[.35,0xffe060,1]]){const m=new T.Mesh(geo,K.BM(c,o));m.castShadow=false;m.scale.setScalar(k);m.material.depthWrite=k<.6;g.add(m)}g.position.copy(a);g.scale.setScalar(.1);const v=d.clone().multiplyScalar(7);v.x+=(Math.random()-.5);v.y+=(Math.random()-.5);
   K.add(g,(e,dt)=>{g.position.addScaledVector(v,dt);const r=.15+e.t*1.4;g.scale.setScalar(r);g.children.forEach((m,j)=>m.material.opacity=[.7,.9,1][j]*Math.max(0,1-e.t/.45));return e.t<.45})})});
 K.at(1.15,()=>{K.impact(.12,2);K.knock(foe,1.0,.2);embers(K,K.chest(foe),8)});
 K.lamp(0xff8a2a,(e)=>e.t<1.6&&[K.chest(foe),e.t<1.0?0:e.t<1.3?.8:Math.max(0,.8-(e.t-1.3)*2.6)],.9);
 K.at(1.5,()=>{n.pose=Object.assign({},REST)});S3.ex(K,n,me,1.6,'hirenkyaku',{col:0xc8f0ff,d:.55,dist:7});return 1.15};
// Iida (anime: Engine; the engines in his calves let him run at incredible speed, and Recipro Burst overloads them for a
// blinding kick, blue exhaust flaring from the pipes): Iida rockets in, his calf pipes blazing blue, and drives a
// spinning kick into the enemy, then runs off
MV.iida=(K,me,foe)=>{const f=fwd(K,me),ent=me.pos.clone().add(K.V(1.5,0,0)).addScaledVector(f,-2.2),hit=spotBy(K,me,foe,1.0,.2);const n=spawn(K,'iida',ent,K.toward(me));n.rate=26;
 const exhaust=(d)=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.updateMatrixWorld(true);for(const p of n.b.pipes||[]){if(Math.random()<.5){const w=p.localToWorld(K.V(0,-.1,0));const s=fxBox(K,.05,.05,.05,Math.random()<.5?0x6ab8ff:0xd8f0ff,.9);s.position.copy(w);K.add(s,(e2)=>{s.position.addScaledVector(f,-.02);s.material.opacity=.9*(1-e2.t/.25);return e2.t<.25})}}return e.t<d});
 K.at(0,()=>exhaust(.75));enterRun(K,n,ent,hit,0,.3);
 K.at(.32,()=>{face(n,foe.pos);n.pose={twist:1.2,aR:-.5,aRz:-.6,aL:-.5,aLz:.6,crouch:.1}});K.at(.42,()=>{n.rate=40;n.pose={twist:-1.4,lR:-1.7,lean:-.35,aR:-.6,aRz:-.8,aL:-.6,aLz:.8}});
 K.at(.48,()=>{const p=K.chest(foe);K.impact(.12,2.2);K.knock(foe,1.2,.3);K.ring(p,0x6ab8ff,1.2,.25,.6);streaks(K,p,f,10,0xd8f0ff)});
 K.at(.75,()=>{n.rate=16;n.pose=Object.assign({},REST)});K.at(.8,()=>exhaust(.4));S3.ex(K,n,me,.85,'run',{speed:15,lean:.5,tick:(n)=>{if(Math.random()<.7)S3.ex.puff(K,n.o.position.clone().add(K.V(0,.3,0)),0xc8d8f0,.09,.4,K.V(0,.3,0))}});return .48};

Object.assign(S3.meta,{ofa5:{d:.36,len:1.0},full_cowl:{d:0,len:1.6},delaware:{d:.56,len:1.3},air_force:{d:.58,len:1.1},detroit:{k:'big',d:.4,len:1.3},shoot_style:{d:.5,len:1.25},manchester:{k:'big',d:.72,len:1.45},
 ofa100:{k:'big',d:.7,len:1.6},shattered_arm:{k:'big',d:.68,len:2.0},gearshift:{d:.42,len:1.5},blackwhip:{d:.95,len:1.4},nana_float:{d:0,len:2.0},danger_sense:{d:0,len:1.4},fa_jin:{d:.74,len:1.3},smokescreen:{d:1.0,len:2.0},
 notebook:{d:0,len:1.6},all_might:{k:'big',d:.95,len:2.3},uraraka:{d:1.42,len:2.1},bakugo:{k:'big',d:.72,len:1.4},todoroki:{d:1.15,len:2.1},iida:{d:.48,len:1.3}});
// win pose: Deku punches one fist up to the sky, the other clenched at his side, grinning
S3.wins=S3.wins||{};S3.wins.deku=(K,me)=>{K.pose(me,{aR:-2.9,aRz:-.15,aRf:-.2,aL:-.3,aLz:.2,aLf:-.9,look:.25,lean:-.05})};
S3.dk={dekuBuild,cowl,dashTo,windCone,streaks,footOf,punchKeys,REST};
})();
