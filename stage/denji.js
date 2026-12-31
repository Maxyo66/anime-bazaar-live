// Denji on the pixel stage (Chainsaw Man): Denji and his Chainsaw Man form, Pochita, the Public Safety devil hunters and
// devils who fight beside him, and one staged move per card, each checked against its card's anime frame.
// Look (anime, season 1): Denji - scruffy blond hair, sharp-toothed grin, a white shirt with the sleeves rolled, a loose
// black tie, black trousers; the starter cord's T-handle hangs from the middle of his chest. When he pulls it, chainsaws
// tear out of his forehead and both forearms: Chainsaw Man - an orange-red devil head with a long chainsaw bar out of the
// brow and a wide maw of jagged teeth, the shirt in bloody tatters. Chainsaw teeth are big and plainly visible, and run
// round the bar when he revs. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.fr||!S3.dk||!S3.lev||!S3.jw||!S3.ovl)return;const F=S3.figs,MV=S3.moves;
const {lerp,clamp01,ease,spike,kiBall}=S3.fx;const {swing,spray,spawn,bye,face,fxBox,legsWalk}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;
const {windCone,streaks,punchKeys,REST}=S3.dk;const {FR,enter}=S3.lev;const {after,moveTo,sparkle,healGlow,person,cap}=S3.sai;const {glowBox,tongueG,burnAt}=S3.jw;const {mist,clutch,camYaw}=S3.ovl;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const sideOf=(K,me)=>{const f=fwd(K,me);return K.V(f.z,0,-f.x)};
const SK=0xf6dcc6,SK2=0xe4bea4,BL=0xf0c24a,BL2=0xd8a030,BL3=0xc08a24,SH=0xf4f2ee,SH2=0xd8d4cc,TIE=0x18181c,PANT=0x1c1c22,SHOE=0x3a2a20,CS=0xe0582a,CS2=0xb8401e,BAR=0xc8ccd4,BAR2=0x8a8e98,TEETH=0x2a2a2e,
 BLD=0xb0101c,BLD2=0xe8343e,WHITE=0xffffff;
// a spot right beside the hero as seen on screen (along the camera's left/right, same depth), away from the enemy
function beside(K,me,foe,d=1.0){const Y=(S3.view&&S3.view.yaw!=null)?S3.view.yaw:Math.PI/4;const r=K.V(Math.cos(Y),0,-Math.sin(Y));
 // square to the fight line (level with the hero, never behind), on the screen-right side, a step toward the enemy
 const f=foe?foe.pos.clone().sub(me.pos).setY(0):K.V(0,0,1);if(f.lengthSq()<.01)f.set(0,0,1);f.normalize();const s=K.V(f.z,0,-f.x);if(s.dot(r)<0)s.negate();return me.pos.clone().addScaledVector(s,d*1.2).addScaledVector(f,.15).setY(0)}
const leave=(K,n,me,t0,d=.7)=>{K.at(t0,()=>{if(!n.o.parent)return;n.pose={...REST};const a=n.o.position.clone().setY(0),b=a.clone().add(a.clone().sub(me.pos).setY(0).normalize().multiplyScalar(3.2));bye(K,n,a,b,0,d)})};

// ---------- the chainsaw ----------
// a bar built along -y from its root: the engine housing, the flat steel bar, and big hooked teeth all round its edge;
// saw.userData.teeth run round the bar while saw.userData.rev is set
function chainsaw(K,L=.8,w=.15){const g=K.group();g.add(K.box(.12,.14,.13,CS2,0,-.02,0),K.box(.075,L,w,BAR,0,-.09-L/2,0),K.box(.078,L*.9,w*.35,BAR2,0,-.09-L/2,0));
 const tip=K.cyl(w/2,w/2,.075,BAR,0,-.09-L,0,8);tip.rotation.z=Math.PI/2;g.add(tip);const teeth=K.group();g.add(teeth);const N=Math.round(L/.07);g.userData.teeth=[];
 for(let i=0;i<N;i++)for(const sd of [-1,1]){const t=K.cone(.035,.08,TEETH,0,0,0,4);t.rotation.x=sd*Math.PI/2;t.position.set(0,-.12-i*.07,sd*(w/2+.03));teeth.add(t);g.userData.teeth.push([t,sd,i/N])}
 for(let i=0;i<4;i++){const a=-Math.PI/2+i/3*Math.PI;const t=K.cone(.035,.08,TEETH,0,-.09-L+Math.cos(a+Math.PI/2)*0,Math.sin(a)*0,4);t.position.set(0,-.09-L-Math.cos(a)*(w/2+.03),Math.sin(a)*(w/2+.03));t.rotation.x=a+Math.PI;teeth.add(t)}
 g.userData.L=L;g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
// revving: the teeth run along the edges (each slides one gap and snaps back, which reads as a running chain)
function revSaws(list,t){for(const s of list){if(!s||!s.visible||!s.userData.rev)continue;const ph=(t*14)%1;for(const [m,sd,u] of s.userData.teeth)m.position.y=-.12-(u*(s.userData.L-.06))-sd*ph*.07+(sd>0?0:.07)}}

// ---------- Denji ----------
function dnHair(K,b,col=BL,col2=BL2){const H=K.group(cap(K,col,1.03,.27));
 for(let i=0;i<8;i++){const x=-.14+i*.04;H.add(spike(K,i%2?col:col2,[x,.32,.1,x*.8,-.6,1,.17+((i*7)%3)*.02,.05]))}
 for(const sd of [-1,1]){H.add(spike(K,col,[sd*.15,.28,.03,sd,-.6,.1,.16,.05]),spike(K,col2,[sd*.15,.24,-.07,sd*.8,-.7,-.4,.17,.05]))}
 for(let i=0;i<7;i++){const x=-.12+i*.04;H.add(spike(K,i%2?col2:BL3,[x,.25,-.13,x*.6,-.8,-.6,.18,.05]))}for(let i=0;i<10;i++){const a=i/10*Math.PI*2;H.add(spike(K,i%2?col:col2,[Math.sin(a)*.11,.38,Math.cos(a)*.09-.01,Math.sin(a)*.9,.6,Math.cos(a)*.7,.15,.05]))}
 b.hair=H;b.head.add(H)}
function dnBody(K,torn){const {g,b}=person(K,{top:SH,pants:PANT,sleeve:SH,cuff:SH2,hand:SK,skin:SK,shoe:SHOE,hip:.78,legH:.74,neck:.66,eye:0x8a5a2a,brow:BL2,mouth:0x8a3a3a,mw:.07});
 // rolled sleeves: forearms bare, the cuffs bunched at the elbow
 for(const f of [b.aLf,b.aRf]){f.add(K.box(.135,.09,.145,SH2,0,-.03,0),K.box(.118,.2,.128,SK,0,-.17,0))}
 b.body.add(K.box(.16,.04,.232,SH2,0,.58,0),K.box(.05,.3,.02,TIE,0,.43,.114),K.box(.06,.05,.022,TIE,0,.56,.116),K.box(.36,.05,.23,0x2a2a30,0,.08,0));
 // the starter cord: a short cord out of the sternum with a T-handle
 b.cord=K.group();b.cord.position.set(0,.36,.12);b.body.add(b.cord);b.cord.add(K.box(.018,.12,.018,0x2a2a2e,0,-.05,.0),K.box(.1,.03,.035,0x1a1a1e,0,-.12,.0));
 if(torn){for(const [x,y,w,h] of [[-.08,.3,.1,.14],[.1,.42,.08,.1],[.02,.18,.14,.06]])b.body.add(K.box(w,h,.012,SK2,x,y,.114));for(const [x,y] of [[-.12,.48],[.06,.24],[.14,.36]])b.body.add(K.box(.04,.08,.013,BLD,x,y,.116))}
 return {g,b}}
F.denji={height:1.74,idle:(f,t)=>{},build:K=>{const {g,b}=dnBody(K,false);b.head.add(K.box(.07,.022,.02,WHITE,0,.07,.141));dnHair(K,b);g.userData.b=b;return g}};
// Chainsaw Man: the devil head - orange-red, a long saw bar out of the brow, a maw of jagged teeth stretching to the
// cheeks, dark slits for eyes; saws out of the backs of both forearms, running past the fists
function csmBuild(K){const {g,b}=dnBody(K,true);const H=b.head;
 H.add(K.box(.29,.3,.3,CS,0,.16,0),K.box(.25,.08,.26,CS2,0,.33,-.01),K.box(.22,.12,.06,CS2,0,.22,-.15));for(const sd of [-1,1]){H.add(K.box(.04,.03,.02,0x1a0a08,sd*.07,.23,.152),K.box(.05,.16,.18,CS2,sd*.15,.12,.03))}
 H.add(K.box(.25,.11,.02,0x1a0808,0,.1,.152));for(let i=0;i<8;i++){const x=-.105+i*.03;const t1=K.cone(.016,.05,WHITE,x,.14,.158,4);t1.rotation.x=Math.PI;H.add(t1);H.add(K.cone(.016,.05,WHITE,x+.015,.06,.158,4))}
 b.sawH=chainsaw(K,.62,.16);b.sawH.position.set(0,.3,.08);b.sawH.rotation.x=-2.1;H.add(b.sawH);
 b.sawR=chainsaw(K,.62,.14);b.sawR.position.set(0,-.08,-.09);b.sawR.rotation.x=-.12;b.aRf.add(b.sawR);b.sawL=chainsaw(K,.62,.14);b.sawL.position.set(0,-.08,-.09);b.sawL.rotation.x=-.12;b.aLf.add(b.sawL);
 b.cord.visible=true;g.userData.b=b;return g}
function csmIdle(f,t){const b=f.b;revSaws([b.sawH,b.sawR,b.sawL],t)}
F.csm={height:1.8,idle:csmIdle,build:csmBuild};
const rev=(me,on)=>{for(const k of ['sawH','sawR','sawL'])if(me.b[k])me.b[k].userData.rev=on};
// the change: he yanks the cord - blood bursts and the saws tear out (the form lasts once he has pulled it)
function toCSM(K,me){if(me.fig==='csm')return false;K.setFig(me,'csm');const c=K.chest(me);for(let i=0;i<14;i++)spray(K,c.clone().add(K.V(0,(Math.random()-.3)*.6,0)),i%2?BLD:BLD2,1);K.ring(K.head(me),BLD2,.6,.25,.6);K.impact(.06,1.4);return true}
const sawTip=(K,me,k='sawR',at=1)=>{me.o.updateMatrixWorld(true);const s=me.b[k];return s?s.localToWorld(K.V(0,-.09-s.userData.L*at,0)):K.hand(me,'aR')};
function bloodBurst(K,p,n=10,f){for(let i=0;i<n;i++)spray(K,p,i%3?BLD:BLD2,1.1);if(f)streaks(K,p,f,5,0xc8202a,1)}
function sawSparks(K,p){for(let i=0;i<3;i++)spray(K,p,i%2?0xffd070:0xffffff,.6)}

// a running approach: he travels with a real stride (legs cycling, body pitched forward) instead of gliding
function stride(K,me,t0,d,amp=.65,rate=16){const o0=me.o;K.at(t0,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const w=Math.sin(e.t*rate)*amp*Math.min(1,e.t/.08,(d-e.t)/.08+.2);me.pose.lL=w;me.pose.lR=-w;if(e.t>=d){delete me.pose.lL;delete me.pose.lR;return false}return true}))}
function runTo(K,me,to,t0,d,len,arc=0){moveTo(K,me,to,t0,d,len,arc);if(!arc)stride(K,me,t0,d)}
// the bar bites and shudders: the whole body judders with the engine while the teeth are in the enemy
function grind(K,me,t0,d,amt=.025){const o0=me.o;K.at(t0,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.o.position.x+=(Math.random()-.5)*amt;me.o.position.z+=(Math.random()-.5)*amt;return e.t<d}))}

// ---------- Denji's moves ----------
// Pull Cord (the card: Denji with his fingers on the cord in his chest): he reaches up, hunches over the T-handle and
// rips it out to arm's length with his whole body - blood bursts, he's thrown back half a step, and the saws tear out of
// his head and arms; he arches back roaring, arms flung wide, smoke puffing from the head saw, then drops into a crouch
MV.pull_cord=(K,me,foe)=>{me.flags.hold=K.now()+1.7;const was=me.fig==='csm';const f=fwd(K,me);
 if(!was){swing(K,me,[[0,REST],[.14,{aR:-.9,aRz:-.4,aRf:-1.9,look:.3,crouch:.06,lean:.12}],[.3,{aR:-1.25,aRz:-.7,aRf:-1.85,aL:-.3,aLz:.4,aLf:-.6,look:.38,lean:.22,crouch:.16},'in'],[.42,{aR:-1.0,aRz:.75,aRf:-.1,aL:-.5,aLz:-.5,aLf:-.3,look:-.2,lean:-.18,crouch:.06,twist:-.3},'out'],[.55,{aR:-1.1,aRz:.9,aRf:0,aL:-.5,aLz:-.6,look:-.28,lean:-.22,twist:-.35}]],{hold:.05,rate:30});
  K.at(.42,()=>{const o0=me.o;me.vel.addScaledVector(f,-.9);toCSM(K,me);rev(me,true);
   swing(K,me,[[0,{aR:-1.1,aRz:.9,aRf:0,aL:-.5,aLz:-.6,look:-.3,lean:-.22,twist:-.35}],[.25,{aR:-.7,aRz:1.1,aRf:-.3,aL:-.7,aLz:-1.1,aLf:-.3,look:-.55,lean:-.3,crouch:.08,twist:0}],[.6,{aR:-.75,aRz:1.15,aRf:-.35,aL:-.75,aLz:-1.15,aLf:-.35,look:-.5,lean:-.28,crouch:.1}],[.85,{aR:-.9,aRz:.5,aRf:-.9,aL:-.9,aLz:-.5,aLf:-.9,look:.1,lean:.2,crouch:.3},'in'],[1.2,REST]],{hold:.05,rate:24});
   K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.45){const p=sawTip(K,me,'sawH',.2);const s=fxBox(K,.09,.09,.09,0x6a6a72,.6);s.position.copy(p);K.add(s,(e2)=>{s.position.y+=.02;s.scale.setScalar(1+e2.t*3);s.material.opacity=.6*(1-e2.t/.5);return e2.t<.5})}return e.t<.9});K.at(1.1,()=>me.o===o0&&rev(me,false))})}
 else{const o0=me.o;rev(me,true);swing(K,me,[[0,REST],[.2,{aR:-.9,aRz:-.4,aRf:-1.9,look:.3,crouch:.08,lean:.12}],[.38,{aR:-1.2,aRz:.6,aRf:-.4,aL:-.6,aLz:-.7,aLf:-.4,look:-.4,lean:-.2,twist:-.2},'out'],[1.1,{aR:-1.15,aRz:.65,aRf:-.4,aL:-.6,aLz:-.7,look:-.35,lean:-.18}],[1.45,REST]],{hold:.05,rate:24});K.at(.38,()=>{if(me.o===o0){K.ring(K.head(me),0xffb060,.5,.2,.6);bloodBurst(K,K.chest(me),5)}});K.at(1.4,()=>me.o===o0&&rev(me,false))}
 return .5};

// Head Chainsaw (the card: Chainsaw Man rising out of the wreckage, the head saw roaring): he runs in bent low, coils,
// and rams the roaring head saw into the enemy - it grinds in, his whole body juddering with the engine - yanks it out,
// steps through and rams again harder, then wrenches free and springs back
MV.head_chainsaw=(K,me,foe)=>{toCSM(K,me);const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,.9);me.flags.hold=K.now()+1.7;rev(me,true);runTo(K,me,sp,.02,.26,1.35);
 swing(K,me,[[0,REST],[.14,{lean:.4,crouch:.15,look:.1,aR:.35,aRz:.25,aRf:-.6,aL:-.5,aLz:-.25,aLf:-.6}],[.28,{lean:.1,look:-.25,crouch:.28,aR:-.5,aRz:.55,aRf:-.5,aL:-.5,aLz:-.55,aLf:-.5},'in'],[.36,{lean:.82,look:.55,crouch:.3,aR:-.25,aRz:.85,aRf:-.3,aL:-.25,aLz:-.85,aLf:-.3,lL:-.35,lR:.3},'out'],
  [.5,{lean:.78,look:.52,crouch:.3,aR:-.3,aRz:.85,aL:-.3,aLz:-.85,lL:-.35,lR:.3}],[.58,{lean:.05,look:-.3,crouch:.16,aR:-.55,aRz:.5,aL:-.55,aLz:-.5,lL:-.1,lR:.1}],[.68,{lean:.98,look:.62,crouch:.36,aR:-.15,aRz:.95,aRf:-.2,aL:-.15,aLz:-.95,aLf:-.2,lL:-.55,lR:.45},'out'],
  [.92,{lean:.95,look:.6,crouch:.35,lL:-.55,lR:.45}],[1.05,{lean:-.22,look:-.32,crouch:.1,aR:-.6,aRz:.6,aL:-.6,aLz:-.6,lL:0,lR:0},'out'],[1.35,REST]],{hold:.05,rate:30});
 grind(K,me,.36,.14,.03);grind(K,me,.68,.24,.04);
 for(const t of [.36,.68])K.at(t,()=>{if(me.o!==o0)return;const p=sawTip(K,me,'sawH',.6);K.impact(.07,1.5);bloodBurst(K,p,8,f);sawSparks(K,p);K.knock(foe,t>.5?.2:.1,.05)});
 for(let i=0;i<5;i++)K.at(.72+i*.04,()=>{if(me.o===o0){const p=sawTip(K,me,'sawH',.6);bloodBurst(K,p,2);sawSparks(K,p)}});
 K.at(1.05,()=>{if(me.o!==o0)return;K.knock(foe,1.3,.2,.2);bloodBurst(K,K.chest(foe),8,f)});K.hop(me,me.home,1.3,.35,.4);K.at(1.7,()=>me.o===o0&&rev(me,false));return .36};

// Chainsaw Arm (the card: Chainsaw Man in the dark warehouse, the arm saw dragging along the floor): he lopes in with the
// right arm saw trailing on the ground throwing sparks, plants his front foot, coils his whole torso back and unwinds in
// one flat sweep through the enemy, carried round past it by the swing; then he lifts the bloody bar and licks it (he
// heals a little)
MV.chainsaw=(K,me,foe)=>{toCSM(K,me);const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,1.0);me.flags.hold=K.now()+1.7;rev(me,true);runTo(K,me,sp,.02,.36,1.4);
 swing(K,me,[[0,REST],[.15,{aR:.35,aRz:.35,aRf:-.05,aL:-.6,aLz:-.2,aLf:-.7,lean:.35,crouch:.18,twist:.15}],[.36,{aR:.3,aRz:.4,aRf:-.05,aL:-.6,aLz:-.2,aLf:-.7,lean:.32,crouch:.2,twist:.2}],[.46,{aR:-.3,aRz:1.35,aRf:-.1,aL:-.4,aLz:-.6,aLf:-.4,twist:.8,lean:.12,crouch:.3,lL:-.45,lR:.3},'in'],
  [.58,{aR:-1.45,aRz:-.8,aRf:-.1,aL:-.45,aLz:-.4,aLf:-.5,twist:-.8,lean:.25,crouch:.24,lL:-.5,lR:.45},'out'],[.74,{aR:-1.25,aRz:-1.15,aRf:-.15,twist:-1.0,lean:.15,crouch:.2,lL:-.4,lR:.4}],[.98,{aR:-1.0,aRz:-.45,aRf:-1.5,aL:-.3,aLz:-.2,look:.2,twist:-.25,lean:0,crouch:.05,lL:0,lR:0}],[1.2,{aR:-1.05,aRz:-.45,aRf:-1.55,look:.25,twist:-.2}],[1.4,REST]],{hold:.05,rate:30});
 K.at(.04,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const p=sawTip(K,me,'sawR');if(p.y<.35){sawSparks(K,p.setY(.05));if(Math.random()<.4)K.dust(p,1,.1,0x6a6a72,.3)}return e.t<.42}));
 K.at(.57,()=>{if(me.o!==o0)return;const p=K.chest(foe);K.impact(.1,2);bloodBurst(K,p,14,f);S3.jw.slash(K,p,f,-.1,0xff4a4a,1.8,.22,.07);K.knock(foe,1.6,.3,.3)});
 K.at(.98,()=>{if(me.o!==o0)return;const tip=sawTip(K,me,'sawR',.4);for(let i=0;i<4;i++)spray(K,tip,BLD2,.3);healGlow(K,me,BLD2,0,.4,.2)});
 K.hop(me,me.home,1.25,.35,.4);K.at(1.7,()=>me.o===o0&&rev(me,false));return .57};

// Starter Rope Whip (the card: Denji gripping the cord, wild-eyed): he wrenches the starter cord out of his chest to its
// full length and whirls it over his head, hips turning with it; he steps in and cracks it out - it loops round the
// enemy's legs - then plants his feet, leans back and hauls it in hand over hand, tearing a little more of himself open
MV.rope_whip=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+1.7;
 swing(K,me,[[0,REST],[.18,{aR:-1.2,aRz:-.6,aRf:-1.8,lean:.12,look:.25,crouch:.08}],[.32,{aR:-2.7,aRz:.35,aRf:-.4,lean:-.08,look:-.1,twist:.25}],[.46,{aR:-2.9,aRz:-.15,aRf:-.3,twist:-.25,lean:-.05}],[.6,{aR:-2.85,aRz:.3,aRf:-.35,twist:.35,lean:-.1,crouch:.1,lL:.2,lR:-.2}],
  [.72,{aR:-1.3,aRz:-.1,aRf:-.05,twist:-.35,lean:.25,crouch:.16,lL:-.45,lR:.35},'out'],[.95,{aR:-1.35,aRz:-.1,aRf:-.1,twist:-.25,lean:.15,lL:-.4,lR:.3}],[1.1,{aR:-.6,aRz:.2,aRf:-1.4,aL:-1.3,aLz:.1,aLf:-.3,twist:.25,lean:-.3,crouch:.22,lL:.3,lR:-.35}],[1.25,{aL:-.6,aLz:-.2,aLf:-1.4,aR:-1.3,aRz:-.1,aRf:-.3,twist:-.2,lean:-.32,crouch:.22}],[1.55,REST]],{hold:.05,rate:28});
 const N=16,g=K.group(),segs=[];for(let i=0;i<N;i++){const s=fxBox(K,.08,.08,1,0x8a8a94,1);g.add(s);segs.push(s)}g.visible=false;
 K.at(.2,()=>{if(me.o!==o0)return;g.visible=true;bloodBurst(K,K.chest(me),4);K.add(g,(e)=>{if(me.o!==o0)return false;const h=K.hand(me,'aR'),root=K.chest(me).addScaledVector(f,.12);const tgt=foe.pos.clone().setY(.4);const P=[];
  for(let i=0;i<=N;i++){const u=i/N;let p;if(e.t<.5){const a=e.t*18+u*4;p=h.clone().add(K.V(Math.cos(a)*u*1.0,.2+u*.3,Math.sin(a)*u*1.0))}else if(e.t<.88){const k=ease(clamp01((e.t-.5)/.14));p=h.clone().lerp(tgt,u*k);p.y+=Math.sin(u*Math.PI)*.35*(1-k)+Math.sin(u*14+e.t*30)*.03*(1-k)}else{const k=clamp01((e.t-.88)/.3);p=h.clone().lerp(tgt.clone().lerp(h,ease(k)),u)}P.push(p)}
  P[0]=root;segs.forEach((s,i)=>{const A=P[i],B=P[i+1];s.position.copy(A).lerp(B,.5);s.scale.z=Math.max(.01,A.distanceTo(B));s.lookAt(B)});return e.t<1.2})});
 K.at(.66,()=>{if(me.o!==o0)return;K.impact(.08,1.6);K.ring(foe.pos.clone().setY(.4),0xd8d8d8,.45,.2,.7);K.flag(foe,'hold',.7);K.dust(foe.pos,3,.2,0x6a6a72,.5)});
 K.at(1.1,()=>{if(me.o!==o0)return;K.knock(foe,-.9,.3,0);K.pose(foe,{lean:-.35,crouch:.12},.45);bloodBurst(K,K.chest(me),5)});return .66};

// Chainsaw Man (the card: Chainsaw Man mid-swing, both saws up, blood in sheets): he sinks into a crouch and leaps in a
// high arc with both arm saws raised, brings them down together in a cross through the enemy as he lands deep, then
// springs up again tearing them back out the other way
MV.chainsaw_man=(K,me,foe)=>{toCSM(K,me);const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,.95);me.flags.hold=K.now()+1.85;rev(me,true);moveTo(K,me,sp,.2,.32,1.55,.95);
 swing(K,me,[[0,REST],[.18,{crouch:.38,lean:.3,aR:-.4,aRz:.6,aRf:-.6,aL:-.4,aLz:-.6,aLf:-.6,look:.15},'in'],[.3,{crouch:.05,lean:-.05,aR:-2.7,aRz:.45,aRf:-.4,aL:-2.7,aLz:-.45,aLf:-.4,look:-.15,lL:-.7,lR:-.3}],[.46,{crouch:.1,lean:-.15,aR:-2.9,aRz:.5,aRf:-.6,aL:-2.9,aLz:-.5,aLf:-.6,look:-.1,lL:-.5,lR:-.2}],
  [.53,{aR:-.85,aRz:-.45,aRf:-.1,aL:-.85,aLz:.45,aLf:-.1,lean:.42,crouch:.38,look:.25,lL:-.4,lR:.4},'out'],[.7,{aR:-.6,aRz:-.2,aL:-.6,aLz:.2,lean:.35,crouch:.36,lL:-.4,lR:.4}],[.84,{aR:-2.5,aRz:.95,aRf:-.2,aL:-2.5,aLz:-.95,aLf:-.2,lean:-.22,crouch:0,look:-.2,lL:0,lR:0},'out'],[1.05,{aR:-2.4,aRz:1.0,aRf:-.3,aL:-2.4,aLz:-1.0,aLf:-.3,lean:-.18}],[1.45,REST]],{hold:.05,rate:30});
 K.at(.84,()=>{if(me.o!==o0)return;const a=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.pos.y=Math.sin(clamp01(e.t/.3)*Math.PI)*.45;me.o.position.y=me.pos.y;return e.t<.3})});
 K.at(.52,()=>{if(me.o!==o0)return;const p=K.chest(foe);K.impact(.12,2.2);bloodBurst(K,p,12,f);S3.jw.slash(K,p,f,.8,0xff4a4a,1.8,.25,.07);S3.jw.slash(K,p,f,-.8,0xff4a4a,1.8,.25,.07);K.knock(foe,.3,.1);K.dust(me.pos,4,.25,0x5a5a62,.8)});
 K.at(.86,()=>{if(me.o!==o0)return;const p=K.chest(foe);K.impact(.14,2.6);bloodBurst(K,p,16,f);K.knock(foe,2.0,.8,.6)});K.hop(me,me.home,1.35,.4,.5);K.at(1.85,()=>me.o===o0&&rev(me,false));return .52};

// Chainsaw Rip (the card: blood and black smoke, the saw buried in a devil): he lunges in and clamps his left hand on the
// enemy's shoulder, sinks the right arm saw into its middle and drags it upward, leaning his weight into it while his
// body shudders with the engine - blood and black smoke fountain out - then tears it free over his head
MV.chainsaw_rip=(K,me,foe)=>{toCSM(K,me);const X=S3.kit,o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,.72);me.flags.hold=K.now()+1.95;rev(me,true);runTo(K,me,sp,.02,.24,1.65);
 swing(K,me,[[0,REST],[.16,{aL:-.9,aLz:.2,aLf:-.6,aR:.2,aRz:.3,aRf:-.6,lean:.35,crouch:.15}],[.28,{aL:-1.5,aLz:.2,aLf:-.4,aR:-.4,aRz:.25,aRf:-1.2,lean:.2,crouch:.18,lL:-.35,lR:.3}],[.42,{aL:-1.5,aLz:.2,aLf:-.4,aR:-.95,aRz:-.1,aRf:-.2,lean:.36,crouch:.3,twist:-.2,lL:-.35,lR:.3},'out'],
  [1.1,{aL:-1.5,aLz:.2,aLf:-.65,aR:-2.05,aRz:-.1,aRf:-.3,lean:.12,crouch:.06,look:-.25,twist:-.05,lL:-.3,lR:.3}],[1.26,{aR:-2.75,aRz:.45,aRf:-.4,aL:-.5,aLz:-.3,lean:-.25,look:-.3,lL:0,lR:0},'out'],[1.65,REST]],{hold:.05,rate:28});
 K.flag(me,'touch',1.4);K.at(.24,()=>{if(me.o===o0)S3.reach(me,'aL',S3.grabAt(me,foe,'shoulder',null,'aL'),.95)});// the left hand clamps on the shoulder
 grind(K,me,.42,.68,.035);K.at(.4,()=>{if(me.o!==o0)return;K.flag(foe,'hold',.95);foe.vel.set(0,0,0);K.impact(.06,1.6)});
 // the saw is buried in him and dragged up his body: the enemy shudders on it, blood sheets off the blade and pours down.
 // (No hit-pause in here: one every few frames used to freeze the whole cut for two seconds.)
 K.at(.42,()=>{const at=e=>K.chest(foe).add(K.V(0,-.35+e*.65,0)).addScaledVector(f,-.15),s=K.V(f.z,0,-f.x),x0=foe.o.position.x;let nx=0,i=0;
  K.add(K.group(),(e)=>{if(me.o!==o0)return false;const p=at(e.t);foe.pose.twist=Math.sin(e.t*70)*.07;foe.pose.lean=-.12+Math.sin(e.t*55)*.05;while(e.t>=nx){nx+=.045;i++;const q=i%2?1:-1,a=p.clone(),b=p.clone().addScaledVector(s,q*(.5+Math.random()*.6)).addScaledVector(f,-.35-Math.random()*.5).add(K.V(0,.35+Math.random()*.6,0)),c=b.clone().addScaledVector(s,q*.35).add(K.V(0,-1.5,0));c.y=.05;X.sweep(K,[a,b,c],.05+Math.random()*.05,'rwater',[0x4a040a,0xb80c18,0xf04a4a],.2,.42);if(i%3===0)bloodBurst(K,p,3)}if(e.t>=.7){delete foe.pose.twist;delete foe.pose.lean}return e.t<.7});
  for(let j=0;j<5;j++)K.at(.12+j*.12,()=>X.splat(K,foe.pos.clone().addScaledVector(f,-.4-Math.random()*.4).addScaledVector(s,(Math.random()-.5)*1.3),.35+Math.random()*.35,1.6-j*.12,0x8a0814));for(const t of [.2,.42,.62])K.at(t,()=>{K.s.shake=Math.max(K.s.shake||0,.9)})});
 K.at(1.25,()=>{if(me.o!==o0)return;K.impact(.14,2.4);bloodBurst(K,K.head(foe),16,f);K.knock(foe,1.8,.6,.5)});K.hop(me,me.home,1.45,.4,.5);K.at(1.95,()=>me.o===o0&&rev(me,false));return 1.25};

// Hero of Hell (the card: Chainsaw Man soaked in blood, saws raised, his shirt in ribbons): all three saws scream at once;
// he crouches low, leaps high and comes down spinning like a buzz saw - the spin winding up smoothly - through the
// enemy, lands in a deep crouch, then tips his head back to drink the rain of blood that follows and stands up whole
MV.hero_of_hell=(K,me,foe)=>{toCSM(K,me);const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,.8);me.flags.hold=K.now()+2.85;rev(me,true);
 swing(K,me,[[0,REST],[.4,{aR:-.6,aRz:1.1,aRf:-.3,aL:-.6,aLz:-1.1,aLf:-.3,crouch:.4,lean:.28,look:-.4},'in'],[.62,{aR:-2.8,aRz:.3,aL:-2.8,aLz:-.3,crouch:0,lean:-.1,lL:-.5,lR:-.5},'out'],[.95,{aR:-1.6,aRz:1.35,aRf:0,aL:-1.6,aLz:-1.35,aLf:0,crouch:.1,lean:.1,lL:-.3,lR:-.3}],[1.32,{aR:-1.6,aRz:1.35,aRf:0,aL:-1.6,aLz:-1.35,aLf:0,crouch:.15,lean:.15}],
  [1.45,{aR:-.9,aRz:.9,aL:-.9,aLz:-.9,crouch:.42,lean:.3,look:.2,lL:-.4,lR:.4},'out'],[1.75,{aR:-.6,aRz:.6,aL:-.6,aLz:-.6,look:-.55,lean:-.22,crouch:.05,lL:0,lR:0}],[2.45,{aR:-.65,aRz:.65,aL:-.65,aLz:-.65,look:-.5,lean:-.2}],[2.75,REST]],{hold:.05,rate:26});
 K.at(.1,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.5){const s=fxBox(K,.1,.1,.1,0x5a5a62,.6);s.position.copy(sawTip(K,me,'sawH',.1));K.add(s,(e2)=>{s.position.y+=.03;s.scale.setScalar(1+e2.t*3);s.material.opacity=.6*(1-e2.t/.5);return e2.t<.5})}return e.t<.6}));
 K.at(.62,()=>{if(me.o!==o0)return;const a=me.pos.clone();const r0=me.o.rotation.y;K.dust(a,5,.25,0x5a5a62,.8);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.7);me.pos.lerpVectors(a,sp,ease(k));me.pos.y=Math.sin(k*Math.PI)*2.4;const s=clamp01((k-.25)/.75);me.o.rotation.y=r0+s*s*Math.PI*6;me.vel.set(0,0,0);if(k>.4&&Math.random()<.6)after(K,me,.2,.4,.2);if(k>=1)me.o.rotation.y=me.face;return k<1})});
 K.at(1.32,()=>{if(me.o!==o0)return;const p=K.chest(foe);K.impact(.18,3.2);bloodBurst(K,p,18,f);K.knock(foe,2.4,.9,.8);K.dust(foe.pos,6,.3,0x5a5a62,1.2);for(let i=0;i<3;i++)S3.jw.slash(K,p,f,-.6+i*.6,0xff4a4a,1.8,.3,.07)});
 K.at(1.65,()=>{if(me.o!==o0)return;for(let i=0;i<26;i++)K.at(i*.03,()=>{if(me.o!==o0)return;const s=fxBox(K,.05,.14,.05,i%2?BLD:BLD2,.9);s.position.copy(me.pos).add(K.V((Math.random()-.5)*1.4,3+Math.random(),(Math.random()-.5)*1.4));K.add(s,(e)=>{s.position.y-=.12;return s.position.y>.05})});healGlow(K,me,BLD2,.2,.8,.35)});
 K.lamp(0xc0202a,(e)=>e.t<2.6&&[K.chest(me),e.t<1.3?0:e.t<1.5?(e.t-1.3)*2:Math.max(0,.4-(e.t-1.5)*.35)],.45);K.hop(me,me.home,1.55,.45,.5);K.at(2.75,()=>me.o===o0&&rev(me,false));return 1.32};

// Blood Transfusion (the card: Denji flat on his back, blood dripping into his open mouth): he sways, tips his head right
// back and a thin red stream falls from above straight into his open mouth; he gulps it down (his throat bobbing with
// each swallow), colour coming back into him, and shakes himself straight
MV.transfusion=(K,me)=>{const o0=me.o;S3.kit.view(K,me,0,1.8);me.flags.hold=K.now()+1.8;swing(K,me,[[0,REST],[.15,{lean:.1,crouch:.08,look:.1,aR:-.1,aL:-.1}],[.35,{look:-.78,lean:-.26,aR:-.2,aRz:.35,aL:-.2,aLz:-.35,crouch:.05},'in'],[.6,{look:-.7,lean:-.24}],[.75,{look:-.8,lean:-.27}],[.95,{look:-.7,lean:-.24}],[1.1,{look:-.8,lean:-.27}],[1.32,{look:-.75,lean:-.25}],[1.45,{look:.1,lean:.05,aL:-.1}],[1.7,REST]],{hold:.05,rate:20});
 K.at(.38,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const m=me.b.head.localToWorld(K.V(0,.08,.12));for(let j=0;j<2;j++){const s=fxBox(K,.04,.16,.04,j?BLD:BLD2,.95);s.position.copy(m).add(K.V(0,1.6+Math.random()*.2,0));K.add(s,(e2)=>{s.position.y-=.09;if(s.position.y<m.y){return false}return true})}return e.t<.9}));
 // he wipes his mouth on the back of his hand
 K.at(1.3,()=>{if(me.o===o0)S3.reach(me,'aR',()=>S3.kit.onHead(K,me,.02,.07,.22),.3)});return .6};

// Bread & Jam (the card: Denji's eyes going wide over a slice of toast): he pulls out a slice of toast thick with jam,
// stares at it, and wolfs it down in three big bites - his head dipping into each bite and his jaw working - crumbs
// flying, then bounces on his heels, beaming
MV.toast=(K,me)=>{S3.tj.body(K,me,[[.22,{lean:-.08,crouch:.04}],[.5,{lean:-.05}],[.9,{}]],{own:true});const o0=me.o;me.flags.hold=K.now()+1.85;swing(K,me,[[0,REST],[.22,{aR:-1.25,aRz:-.45,aRf:-1.6,aL:-1.25,aLz:.45,aLf:-1.6,look:.3}],[.32,{look:.32,lean:.05}],
  [.4,{look:.05,lean:.12}],[.52,{look:.22,lean:.02}],[.75,{look:.05,lean:.12}],[.87,{look:.22,lean:.02}],[1.1,{look:.05,lean:.12}],[1.22,{look:.15,lean:0}],[1.4,{aR:-1.25,aRz:-.45,aRf:-1.6,aL:-1.25,aLz:.45,aLf:-1.6,look:-.1,lean:-.08}],[1.75,REST]],{hold:.05,rate:22});
 const tst=K.group(K.box(.34,.07,.3,0xe8b868),K.box(.31,.02,.27,0xc81a2a,0,.045,0),K.box(.35,.075,.04,0xa86a2a,0,0,.15),K.box(.35,.075,.04,0xa86a2a,0,0,-.15));tst.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.2,()=>{if(me.o!==o0)return;tst.position.copy(K.head(me));K.add(tst,(e)=>{if(me.o!==o0)return false;const m=me.b.head.localToWorld(K.V(0,.06,.26));tst.position.copy(m).add(K.V(0,-.04,0));tst.lookAt(K.head(me));tst.rotateX(Math.PI/2);const bites=Math.min(3,Math.floor((e.t+.05)/.35));tst.scale.set(1.5,1.5,1.5*Math.max(.05,1-bites*.33));return e.t<1.15});
  for(let i=0;i<3;i++)K.at(.2+i*.35,()=>{if(me.o!==o0)return;const m=me.b.head.localToWorld(K.V(0,.06,.2));for(let j=0;j<5;j++)spray(K,m,j%2?0xe8b868:0xc81a2a,.4)})});
 K.at(1.45,()=>{if(me.o!==o0)return;K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.o.position.y=Math.abs(Math.sin(e.t*12))*.08;return e.t<.3})});
 healGlow(K,me,0xffd080,1.2,.5,.3);return .6};

// ---------- friends ----------
// Pochita: a small orange devil-dog. One soft round loaf of a body with the big round head at its front (no neck), four
// short stubby legs with darker maroon pads and belly, two big round white eyes with black pupils, a little "w" muzzle,
// the dark saw guide down the middle of his face with the bar poking up out of his forehead, the black starter-handle
// arch rising behind his head, and the starter cord for a tail
F.pochita={height:.6,build:K=>{const g=K.group(),b={};const O=0xe0783c,O2=0xc8622c,PAD=0x9a3e30,INK=0x2a1a16,HDL=0x34383e;const bd=K.group();bd.position.y=.24;g.add(bd);b.body=bd;
 // body: a round loaf, slightly wider at the hips, the maroon belly underneath
 bd.add(K.loft([[-.16,.0,.0,-.06],[-.14,.15,.15,-.06],[-.07,.225,.23,-.06],[.02,.235,.25,-.06],[.1,.21,.23,-.07],[.15,.14,.17,-.08],[.17,.0,.0,-.08]],O,22));
 bd.add(K.ell(.15,.05,.2,PAD,0,-.115,-.06));
 // four stubby legs, rounded, with darker pads at the bottom
 for(const [x,z] of [[-.14,.1],[.14,.1],[-.15,-.2],[.15,-.2]]){bd.add(K.loft([[-.03,.07,.075,z,x],[-.12,.066,.07,z,x],[-.2,.072,.078,z+.01,x],[-.23,.0,.0,z+.012,x]],O,14));bd.add(K.ell(.07,.02,.08,PAD,x,-.228,z+.014))}
 // head: big and round, set into the front of the body
 b.head=K.group();b.head.position.set(0,.06,.2);bd.add(b.head);const h=b.head;
 h.add(K.loft([[-.16,.0,.0],[-.15,.14,.1],[-.09,.215,.15],[0,.235,.16],[.08,.225,.15],[.15,.17,.12],[.19,.09,.07],[.205,.0,.0]],O,24));
 // the saw guide: a dark strip down the middle of the face from the crown to the muzzle
 h.add(K.tube([[0,.23,.02],[0,.2,.1],[0,.14,.15],[0,.07,.165],[0,.0,.168],[0,-.035,.168]],.016,.012,0x3c4246,8));for(let i=0;i<5;i++)h.add(K.ell(.006,.012,.006,0x8a9096,0,.17-i*.045,[.13,.155,.168,.172,.174][i]));
 // eyes: big white discs, black pupils with a shine
 for(const sd of [-1,1]){h.add(K.ell(.058,.068,.03,WHITE,sd*.115,.07,.138));h.add(K.ell(.04,.048,.02,0x1c2030,sd*.118,.066,.153));h.add(K.ell(.012,.012,.008,WHITE,sd*.104,.084,.168))}
 // muzzle: two soft cheek bumps meeting under the guide ("w" mouth), a small pink tongue
 for(const sd of [-1,1]){h.add(K.ell(.048,.032,.025,O,sd*.04,-.045,.155));h.add(K.tube([[sd*.085,-.04,.165],[sd*.06,-.068,.176],[sd*.02,-.07,.18],[0,-.055,.181]],.0045,.004,INK,6))}
 h.add(K.ell(.022,.026,.01,0xf08aa0,0,-.092,.166));
 // the chainsaw bar out of his forehead, standing up and a little forward
 const saw=chainsaw(K,.12,.045);saw.scale.setScalar(.7);saw.position.set(0,.16,.05);saw.rotation.x=-2.95;saw.children[0].visible=false;h.add(saw);b.saw=saw;
 // starter handle: a black arch rising behind the head
 h.add(K.tube([[-.17,.11,-.03],[-.19,.24,-.04],[-.185,.33,-.05],[-.14,.37,-.05],[0,.375,-.05],[.14,.37,-.05],[.185,.33,-.05],[.19,.24,-.04],[.17,.11,-.03]],.03,.03,HDL,10,64));
 for(const sd of [-1,1])h.add(K.ell(.04,.035,.04,HDL,sd*.17,.11,-.03));for(let i=0;i<4;i++)h.add(K.ell(.012,.008,.006,0xb8bcc4,.06+i*.028,.372,-.02));
 // tail: the starter cord with its little T grip
 const tl=K.group();tl.position.set(0,.04,-.3);bd.add(tl);tl.add(K.tube([[0,0,0],[0,.01,-.08],[0,-.01,-.16],[0,0,-.22]],.012,.01,0x2a2a2e,6),K.loft([[-.018,.05,.018,-.24],[.018,.05,.018,-.24]],0x1a1a1e,10));b.tail=tl;g.userData.b=b;return g}};
// Pochita (the card: Pochita's round face, the saw on his head): he scampers in on his stubby legs, tail-cord wagging,
// and hops up into Denji's arms; Denji hugs him and warmth glows out of the two of them
MV.pochita=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),spot=me.pos.clone().addScaledVector(f,.75),ent=beside(K,me,foe,2.6).addScaledVector(f,.6);const n=spawn(K,'pochita',ent,1);n.o.userData.noSep=1;n.o.rotation.y=Math.atan2(spot.x-ent.x,spot.z-ent.z);me.flags.hold=K.now()+2.2;
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(n.b.tail)n.b.tail.rotation.y=Math.sin(e.t*18)*.6;n.b.saw.userData.rev=e.t<.6;revSaws([n.b.saw],e.t);if(e.t<.6){const k=e.t/.6;n.o.position.lerpVectors(ent,spot,k);n.o.position.y=Math.abs(Math.sin(e.t*22))*.06}return e.t<2.2});
 K.at(.5,()=>{if(me.o!==o0)return;swing(K,me,[[0,REST],[.15,{aR:-.9,aRz:-.15,aRf:-.6,aL:-.9,aLz:.15,aLf:-.6,crouch:.16,lean:.15,look:.35}],[.45,{aR:-1.15,aRz:-.55,aRf:-1.05,aL:-1.15,aLz:.55,aLf:-1.05,crouch:.06,lean:-.04,look:.3}],[.9,{aR:-1.15,aRz:-.6,aRf:-1.1,aL:-1.15,aLz:.6,aLf:-1.1,lean:-.06,look:.32,twist:.12}],[1.2,{aR:-1.15,aRz:-.6,aRf:-1.1,aL:-1.15,aLz:.6,aLf:-1.1,lean:-.06,look:.32,twist:-.12}],[1.45,REST]],{hold:.05,rate:22})});
 K.at(.65,()=>{if(!n.o.parent)return;const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent||me.o!==o0)return false;const tgt=K.chest(me).addScaledVector(f,.46).add(K.V(0,-.34,0));const k=clamp01(e.t/.3);n.o.position.lerpVectors(a,tgt,ease(k));n.o.position.y+=Math.sin(k*Math.PI)*.4;n.o.rotation.y=me.o.rotation.y+Math.PI;return e.t<1.25})});
 K.at(1.0,()=>{if(me.o!==o0)return;for(let i=0;i<6;i++)K.at(i*.12,()=>sparkle(K,K.chest(me).add(K.V(0,.3,0)),i%2?0xffb070:0xffd8a0,2,.4,.6));healGlow(K,me,0xffb070,0,.9,.3)});
 K.at(1.95,()=>{if(!n.o.parent)return;const a=n.o.position.clone(),b2=a.clone().add(K.V(2.6,0,0)).addScaledVector(f,-1).setY(0);K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.55);n.o.position.lerpVectors(a,b2,k);n.o.position.y=Math.max(0,a.y*(1-k*3))+Math.abs(Math.sin(e.t*22))*.05;n.o.rotation.y=Math.atan2(b2.x-a.x,b2.z-a.z);if(k>=1)n.o.parent.remove(n.o);return k<1})});return .9};

// Power: long pink-blonde hair, two small red horns, a shark-toothed grin, red cross-shaped pupils; a white shirt, black
// tie, dark trousers
F.power={height:1.66,build:K=>{const H=0xf4b8a8,H2=0xe8a090;const {g,b}=person(K,{top:SH,pants:PANT,sleeve:SH,cuff:SH,hand:0xf8e2d6,skin:0xf8e2d6,shoe:0x2a2020,hip:.78,legH:.74,neck:.64,eye:0xd81a2a,white:0xffe8a0,brow:H2,mouth:0x8a2a2a,mw:.08});
 b.body.add(K.box(.05,.3,.02,TIE,0,.43,.114));b.head.add(K.box(.08,.02,.02,WHITE,0,.065,.141));
 const HR=K.group(cap(K,H,1.03,.27));for(let i=0;i<7;i++){const x=-.13+i*.043;HR.add(strand(K,i%2?H:H2,[[x,.33,.1],[x*1.2,.25,.16],[x*1.3,.1,.16]],.04,.02))}for(const sd of [-1,1])HR.add(strand(K,H,[[sd*.14,.25,.06],[sd*.17,.0,.08],[sd*.18,-.3,.06],[sd*.17,-.55,.04]],.05,.025));
 for(let i=0;i<7;i++){const x=-.15+i*.05;HR.add(strand(K,i%2?H:H2,[[x,.3,-.1],[x*1.1,.05,-.18],[x*1.2,-.35,-.18],[x*1.2,-.7,-.15]],.055,.03))}for(const sd of [-1,1]){const h=K.cone(.035,.1,0xd81a2a,sd*.07,.42,.04,4);h.rotation.z=-sd*.25;HR.add(h)}
 b.hair=HR;b.head.add(HR);b.grip=K.group();b.grip.position.y=-.36;b.aRf.add(b.grip);g.userData.b=b;return g}};
// Power (the card: Power's grin and red eyes): she bites her own thumb, flicks the blood out and it hardens into a huge
// crimson scythe; she swings it round in a wide arc through the enemy, then it melts back into blood
// her blood weapons: a great scythe (a long shaft and a broad crescent blade sweeping forward and down from the top,
// thick at the heel and tapering to a hooked point) and a hammer; both deep glossy blood red
function bloodWeapon(K,kind){const g=K.group();if(kind==='scythe'){const T=K.T;
  // Power's blood scythe (anime): a long straight shaft of blood, a socket at the top, and one big crescent blade swept
  // out at right angles from it, broad at the heel and curving down to a long hooked point; the pale cutting edge runs
  // along the inside of the curve, a dark ridge along the back
  g.add(K.box(.08,1.85,.08,0xa0101c,0,.55,0),K.box(.11,.12,.11,0x8a0a16,0,1.47,0),K.box(.1,.08,.1,0x8a0a16,0,-.38,0),K.cone(.05,.16,0x8a0a16,0,-.5,0,4).rotateX(Math.PI));
  const sh=new T.Shape();sh.moveTo(0,.16);sh.bezierCurveTo(.35,.3,.85,.22,1.15,-.12);sh.bezierCurveTo(1.22,-.24,1.2,-.4,1.12,-.55);sh.bezierCurveTo(1.0,-.2,.6,-.06,0,-.1);sh.lineTo(0,.16);
  const geo=new T.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:true,bevelThickness:.015,bevelSize:.015,bevelSegments:1,curveSegments:10});geo.translate(0,0,-.025);
  const bl=new T.Mesh(geo,K.M(0xd01a28));bl.rotation.y=-Math.PI/2;bl.position.set(0,1.47,0);g.add(bl);
  const ed=new T.Shape();ed.moveTo(.05,-.1);ed.bezierCurveTo(.6,-.06,1.0,-.2,1.12,-.55);ed.bezierCurveTo(.98,-.3,.6,-.16,.05,-.16);ed.lineTo(.05,-.1);
  for(const z of [-.052,.052]){const e=new T.Mesh(new T.ShapeGeometry(ed,10),K.M(0xff7a80));e.position.z=z;e.material.side=T.DoubleSide;const h=new T.Group();h.add(e);h.rotation.y=-Math.PI/2;h.position.set(0,1.47,0);g.add(h)}
  const rd=new T.Shape();rd.moveTo(0,.12);rd.bezierCurveTo(.35,.24,.8,.17,1.08,-.1);rd.bezierCurveTo(.8,.11,.35,.17,0,.07);rd.lineTo(0,.12);
  for(const z of [-.052,.052]){const e=new T.Mesh(new T.ShapeGeometry(rd,10),K.M(0x8a0a16));e.position.z=z;e.material.side=T.DoubleSide;const h=new T.Group();h.add(e);h.rotation.y=-Math.PI/2;h.position.set(0,1.47,0);g.add(h)}}
 else{g.add(K.box(.1,1.2,.1,0xa0101c,0,.5,0),K.box(.5,.42,.42,0xc01622,0,1.2,0),K.box(.52,.06,.44,0xe8343e,0,1.42,0))}g.traverse(m=>{if(m.isMesh){m.material=K.BM(m.material.color.getHex(),.95);m.material.side=K.T.DoubleSide;m.castShadow=false}});return g}
MV.power=(K,me,foe)=>{const f=fwd(K,me),spot=beside(K,me,foe,1.15),ent=beside(K,me,foe,3.3);const n=enter(K,'power',ent,spot,0,.5,22);n.full=true;n.rate=26;let w=null;
 // she bites her thumb; the blood she flicks out swirls into the scythe in her hand
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={aR:-.5,aRz:-.45,aRf:-2.1,look:.15}});
 K.at(.7,()=>{n.o.updateMatrixWorld(true);const p=n.b.aRf.localToWorld(K.V(0,-.4,0));for(let i=0;i<6;i++)spray(K,p,BLD2,.5);n.pose={aR:-1.1,aRz:.5,aRf:-.3,look:0,twist:.3};
  w=bloodWeapon(K,'scythe');w.rotation.x=Math.PI/2;w.scale.setScalar(.01);n.b.grip.add(w);K.add(K.group(),(e)=>{if(!w.parent)return false;w.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.25))*1.35));return e.t<.25})});
 // the throw, done like a real sidearm throw: she draws the scythe back behind her, torso wound round and weight on the
 // back foot, holds a beat, then steps in and whips it round flat; it leaves her hand spinning flat like a discus round
 // its own balance point (the heavy blade end), flies a shallow arc well clear of the ground and buries itself in the
 // enemy - and bursts back into blood
 K.at(.95,()=>{n.pose={aR:-.9,aRz:1.35,aRf:-.35,twist:.95,crouch:.18,lean:-.08,lL:.35,lR:-.25,aL:-.9,aLz:-.6,aLf:-.6,look:.1}});
 K.at(1.12,()=>{n.pose={aR:-.95,aRz:1.45,aRf:-.3,twist:1.05,crouch:.2,lean:-.1,lL:.35,lR:-.25,aL:-1.1,aLz:-.5,aLf:-.4,look:.1}});
 K.at(1.22,()=>{n.rate=44;n.pose={aR:-1.45,aRz:-.2,aRf:-.05,twist:-.45,crouch:.12,lean:.22,lL:-.45,lR:.3,aL:-.5,aLz:.4,aLf:-.6,look:0}});
 K.at(1.3,()=>{if(!w||!w.parent)return;n.o.updateMatrixWorld(true);const a=n.b.aRf.localToWorld(K.V(0,-.4,0));w.parent.remove(w);
  const s=bloodWeapon(K,'scythe');s.scale.setScalar(1.35);s.rotation.x=Math.PI/2;s.position.set(0,0,-1.25);const inner=K.group(s);inner.rotation.z=Math.PI/2;const sg=K.group(inner);
  const tg=K.chest(foe).add(K.V(0,.15,0));a.y=Math.max(a.y,1.15);sg.position.copy(a);const D=a.distanceTo(tg),dur=Math.max(.32,D/9);let hit=false,spin=Math.atan2(tg.x-a.x,tg.z-a.z);
  K.add(sg,(e,dt)=>{const k=clamp01(e.t/dur);sg.position.lerpVectors(a,tg,k);sg.position.y+=Math.sin(k*Math.PI)*.35;spin-=dt*19;sg.rotation.y=spin;
   if(!hit&&k>=1){hit=true;const p=K.chest(foe);K.impact(.12,2.2);bloodBurst(K,p,14,f);S3.jw.slash(K,p,f,0,0xff4a4a,2.0,.3,.08);K.knock(foe,1.4,.3,.3);for(let i=0;i<16;i++)spray(K,sg.position.clone().add(K.V((Math.random()-.5)*1.2,(Math.random()-.3)*.6,(Math.random()-.5)*1.2)),i%2?BLD:BLD2,.7);return false}return true})});
 K.at(1.75,()=>{n.rate=26;n.pose={aR:-.6,aRz:-.4,aRf:-.4,twist:-.2,lean:.05,crouch:0,lL:0,lR:0,aL:-.2,aLz:.2,look:-.1}});
 K.at(2.3,()=>{n.pose={...REST}});S3.ex(K,n,me,2.35,'run',{pre:'cackle',speed:8,tick:(n)=>{n.pose.aR=-2.7;n.pose.aL=-2.7;n.pose.aRz=-.4;n.pose.aLz=.4}});return 1.77};
// Blood Hammer (the card: Power leaping down out of a violet swirl with a giant blood hammer): she bounds in high over
// the enemy, a huge hammer of blood swelling in her hands, and slams it down on its head; the blood splashes out in a
// ring and pulls back into her
MV.blood_hammer=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.4,-.6),top=foe.pos.clone().addScaledVector(f,-.4).setY(2.6),land=spotBy(K,me,foe,1.0,.2);const n=spawn(K,'power',ent,1);n.rate=30;n.full=true;n.o.rotation.y=Math.atan2(top.x-ent.x,top.z-ent.z);let w=null;
 bloodBurst(K,K.chest(me),5);K.at(.1,()=>{w=bloodWeapon(K,'hammer');w.userData.blunt=1;w.rotation.x=Math.PI/2;w.scale.setScalar(.01);n.b.grip.add(w);K.add(K.group(),(e)=>{if(!w.parent)return false;w.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.4))*1.3));return e.t<.4})});
 n.pose={aR:-2.9,aRz:.2,aRf:-.3,gx:-.5,aL:-2.9,aLz:-.2,aLf:-.3,lean:-.2};K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.6);n.o.position.lerpVectors(ent,top,ease(k));n.o.position.y=top.y*Math.sin(k*Math.PI/2);return e.t<.6});
 K.at(.6,()=>{n.pose={aR:-1.0,aRz:-.3,aRf:-.1,gx:.6,aL:-1.0,aLz:.3,aLf:-.1,lean:.5,crouch:.2};const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.18);n.o.position.lerpVectors(a,land,k*k);return k<1})});
 K.at(.78,()=>{const p=foe.pos.clone();K.impact(.18,3.2);K.knock(foe,.5,.1);K.pose(foe,{crouch:.32,lean:.22,look:.25},.5);K.flatRing(p.clone().setY(.08),BLD2,1.8,.4,.7);bloodBurst(K,K.head(foe),16);K.dust(p,6,.3,0x5a5a62,1.2)});
 K.at(1.4,()=>{if(w&&w.parent){const p=w.getWorldPosition(K.V());for(let i=0;i<10;i++)spray(K,p,BLD,.7);w.parent.remove(w)}});S3.ex(K,n,me,1.5,'leap',{h:3.6,dist:7.5});return .78};

// Aki Hayakawa: black hair tied in a short topknot, a cool narrow face, black suit and tie, a katana in a white-wrapped
// scabbard at his hip. Fox Devil: an enormous WHITE fox head - pale fur, tall ears pink inside, a long snout, six round
// black eyes with glowing orange irises scattered over the head, a jaw full of teeth - that lunges out of a portal to bite
// when he makes the fox sign, and vanishes in smoke
F.aki={height:1.78,build:K=>{const H=0x15182a,H2=0x22263a;const {g,b}=person(K,{top:0x18181e,pants:0x18181e,sleeve:0x18181e,cuff:0x18181e,hand:SK,skin:SK,shoe:0x101014,hip:.82,legH:.78,neck:.66,eye:0x3a5a8a,brow:H,browTilt:-.12,mouth:0x8a4a4a});
 b.body.add(K.box(.12,.3,.02,SH,0,.44,.113),K.box(.045,.28,.022,TIE,0,.43,.118));const HR=K.group(cap(K,H,1.02,.27));for(let i=0;i<6;i++){const x=-.12+i*.048;HR.add(strand(K,i%2?H:H2,[[x,.33,.1],[x*1.2,.26,.15],[x*1.3,.14,.15]],.04,.02))}
 for(const sd of [-1,1])HR.add(strand(K,H,[[sd*.14,.24,.05],[sd*.15,.12,.08]],.04,.02));HR.add(K.box(.08,.06,.08,H,0,.36,-.12),strand(K,H2,[[0,.38,-.14],[0,.42,-.2],[0,.38,-.25]],.05,.03));b.hair=HR;b.head.add(HR);
 const sc=K.group();sc.position.set(-.2,.05,.05);sc.rotation.set(.4,0,.1);b.body.add(sc);sc.add(K.box(.05,.75,.06,0xe8e4da,0,-.3,0),K.box(.06,.25,.06,0x2a2a2e,0,.15,0),K.box(.1,.02,.1,0x8a7040,0,.05,0));return g}};
function foxHead(K){const T=K.T,g=K.group(),{surfOf,shell,fur,flush}=S3.zk;const Y=0xf2efe8,Y2=0xdcd6cc,Y3=0xfbfaf8,Wf=0xfbfaf8,Wf2=0xe8e4de,DK=0x16100e,PK=0xe6b8b4,MO=0x4a0c14,GUM=0x8a2a32,TNG=0xd8707e;
 // built in its own frame (S): +y runs forward along the snout, +z is DOWN, a = PI is the top of the head, a = 0 the
 // underside; the frame is turned so the snout points along the head's +z
 const S=K.group();S.rotation.x=Math.PI/2;g.add(S);const acc=new Map();
 // the upper head: a round skull narrowing into the long muzzle, one continuous faceted surface; from the corner of the
 // mouth forward its underside is cut flat - the roof of the mouth, dark red
 const MY=.12,up=surfOf(K,[[0,-.78],[.42,-.62],[.6,-.3],[.6,.05],[.52,.32],[.4,.6],[.3,.9],[.2,1.2],[.11,1.45],[.03,1.62],[0,1.66]],1,.85,(p)=>{if(p.y>MY&&p.z>.02)p.z=.02+(p.z-.02)*Math.max(0,1-(p.y-MY)*6)});
 shell(K,acc,(u,a)=>{const c=Math.cos(a),y=-.78+u*2.44;if(y>MY+.12&&c>.82)return MO;if(c>.35&&y>-.1)return u>.5&&c<.6?Wf:Wf2;if(c<-.75&&y>.45)return Y3;return y<-.45?Y2:Y},up,18,12,.015);flush(K,acc,S);
 // the lower jaw on its hinge: long and narrow, cream underneath, its top flat (the floor of the mouth) with a tongue
 const jaw=K.group();jaw.position.set(0,MY,.04);S.add(jaw);const lo=surfOf(K,[[.36,0],[.33,.3],[.25,.7],[.15,1.05],[.06,1.32],[0,1.38]],.92,.42,(p)=>{if(p.z<-.0)p.z=Math.max(p.z,-.0)});
 shell(K,acc,(u,a)=>Math.cos(a)<-.82?MO:Math.cos(a)>.4?Wf:Wf2,lo,10,10,.01);flush(K,acc,jaw);
 jaw.add(K.box(.18,.62,.03,TNG,0,.55,-.015));
 // teeth: one row rooted in a gum line along each lip edge - the upper row hanging from the roof's rim, the lower row
 // standing up out of the jaw's rim - longest at the front corners (the fangs)
 const rU=y=>{const P=[[.52,.32],[.4,.6],[.3,.9],[.2,1.2],[.11,1.45],[.03,1.62]];for(let i=0;i<P.length-1;i++)if(y<=P[i+1][1]){const t=(y-P[i][1])/(P[i+1][1]-P[i][1]);return P[i][0]+(P[i+1][0]-P[i][0])*t}return .02};
 for(let i=0;i<10;i++){const y=.36+i*.12,r=rU(y)*.9;const fang=i===8;for(const sd of [-1,1]){const gm=K.box(.05,.13,.05,GUM,sd*r,y,.02);S.add(gm);const t=K.cone(.03+(fang?.02:0),fang?.24:.12+r*.08,WHITE,sd*r,y,.09+(fang?.06:0),4);t.rotation.x=Math.PI/2;S.add(t)}}
 const rL=y=>.36*Math.max(0,1-y/1.38)*(1+.3*y/1.38);
 for(let i=0;i<9;i++){const y=.22+i*.12,r=Math.min(.31,rL(y))*.92*.92;const fang=i===7;for(const sd of [-1,1]){jaw.add(K.box(.05,.12,.05,GUM,sd*r,y,-.02));const t=K.cone(.03+(fang?.02:0),fang?.22:.11,WHITE,sd*r,y,-.08-(fang?.05:0),4);t.rotation.x=-Math.PI/2;jaw.add(t)}}
 // the black nose and the dark line of the lips round the muzzle
 {const n=new T.Mesh(new T.IcosahedronGeometry(.08,0),K.M(DK));n.position.set(0,1.62,-.02);n.scale.set(1.3,1,.9);S.add(n)}
 // the Fox Devil's eyes (anime): six round black eyes scattered over the white head, each with a glowing orange iris in
 // rings round a pale hot centre and a black pupil
 for(const [u,a,r] of [[.44,Math.PI-.95,.13],[.44,Math.PI+.95,.13],[.33,Math.PI-1.45,.11],[.33,Math.PI+1.45,.11],[.25,Math.PI-.45,.09],[.25,Math.PI+.45,.09]]){const p=up(u,a),c=K.V(0,p.y,0),nrm=p.clone().sub(c).normalize();const e=K.group();e.position.copy(p).addScaledVector(nrm,.012);e.lookAt(p.clone().add(nrm));
  const disc=(rr,col,z,glow)=>{const m=new T.Mesh(new T.CircleGeometry(rr,12),glow?K.BM(col,.95):K.M(col));m.position.z=z;e.add(m)};disc(r,0x1a0806,0);disc(r*.82,0xff5a1e,.012,1);disc(r*.6,0xff8a3a,.022,1);disc(r*.32,0xfff0c0,.032,1);disc(r*.15,0x1a0806,.042);S.add(e)}
 // tall ears on the back of the skull, swept back: orange outside, cream inside, dark tips
 for(const sd of [-1,1]){const p=up(.2,Math.PI-sd*.6);const ear=K.group();ear.position.copy(p);S.add(ear);const dir=K.V(sd*.35,-.55,-1).normalize();ear.quaternion.setFromUnitVectors(K.V(0,1,0),dir);
  const o=K.cone(.24,.8,Y2,0,.38,0,4);o.scale.z=.45;const i2=K.cone(.15,.55,PK,0,.32,.04,4);i2.scale.z=.3;const tp=K.cone(.1,.24,Y3,0,.7,0,4);tp.scale.z=.45;ear.add(o,i2,tp)}
 // fur: shingled clumps over the skull and nape, combed back; a cream ruff fanning off each cheek behind the jaw
 fur(K,acc,up,{u0:.0,u1:.36,rows:5,per:14,len:.34,col:(u,a)=>Math.cos(a)>.3?Wf2:(u<.15?Y2:Y),out:.25,back:K.V(0,-1,0),skip:(u,a)=>Math.cos(a)>.5&&u>.2});
 fur(K,acc,up,{u0:.24,u1:.34,rows:2,per:12,len:.5,col:Wf,out:.5,a0:-1.4,a1:1.4,back:K.V(0,-1,0)});flush(K,acc,S);
 g.userData.jaw=jaw;g.traverse(m=>{if(m.isMesh){m.castShadow=false}});return g}
// Aki (the card: Aki bloodied, staring down the barrel of the fight): he steps up beside Denji, raises his right hand in
// the fox sign - "Kon" - and the Fox Devil's head, as big as it is in the show (a muzzle long enough to swallow a man
// whole), plunges out of a dark rift in the air beyond the enemy, jaws gaping; it bites down over the enemy, shakes it,
// and withdraws back into the rift
const FOX_S=2.4;
MV.aki=(K,me,foe)=>{const f=fwd(K,me),spot=beside(K,me,foe,1.1),ent=beside(K,me,foe,3.2);const n=enter(K,'aki',ent,spot,0,.55,20);n.full=true;
 K.at(.55,()=>{face(n,K.chest(foe));n.pose={aR:-1.25,aRz:.1,aRf:-.7,aL:-.15,aLz:.1,look:0,lean:.05}});
 K.at(.75,()=>{const fc=K.chest(foe);const P0=fc.clone().add(K.V(-6.2,3.6,-1.2)),dir=fc.clone().sub(P0).normalize();const bite=fc.clone().addScaledVector(dir,-.95*FOX_S).add(K.V(0,.5*FOX_S,0));
  const rift=new K.T.Mesh(new K.T.CircleGeometry(1,20),K.BM(0x120c10,.85));rift.position.copy(P0);rift.lookAt(fc);rift.scale.setScalar(.01);K.add(rift,(e)=>{rift.scale.setScalar(Math.max(.01,e.t<.2?ease(e.t/.2)*3.2:e.t>1.3?Math.max(.01,3.2*(1-(e.t-1.3)/.25)):3.2));return e.t<1.55});mist(K,P0,6,0x2a2024,1.2,.9);K.at(1.05,()=>{mist(K,bite.clone(),8,0xe8e4de,1.6,.9);mist(K,bite.clone().add(K.V(0,.8,0)),6,0xd8d4cc,1.2,.8)});
  const fx=foxHead(K);fx.scale.setScalar(FOX_S);fx.position.copy(P0);fx.lookAt(fc.clone().add(K.V(0,.5*FOX_S,0)));fx.visible=false;
  K.add(fx,(e)=>{fx.visible=e.t>.12;const out=e.t<.12?0:e.t<.5?ease((e.t-.12)/.38):e.t<1.0?1:Math.max(0,1-ease((e.t-1.0)/.4));fx.position.lerpVectors(P0,bite,out);fx.lookAt(fc.clone().add(K.V(0,.5*FOX_S,0)));
   const shake=e.t>.5&&e.t<.85?Math.sin((e.t-.5)*40)*.12*(1-(e.t-.5)/.35):0;fx.rotateZ(shake);fx.scale.setScalar(e.t>1.05?FOX_S*Math.max(.01,1-(e.t-1.05)/.22):FOX_S);
   fx.userData.jaw.rotation.x=e.t<.5?.9*clamp01((e.t-.1)/.3):e.t<.56?.9-.55*(e.t-.5)/.06:e.t<1.0?.35:.35+.4*clamp01((e.t-1.0)/.15);return e.t<1.45})});
 K.at(1.31,()=>{const p=K.chest(foe);K.impact(.16,2.6);bloodBurst(K,p,14,f);K.flag(foe,'hold',.4);foe.vel.set(0,0,0);clutch(K,foe,.4)});K.at(1.75,()=>{K.knock(foe,.8,.4,.3)});
 K.at(1.6,()=>{n.pose={...REST}});S3.ex(K,n,me,1.9,'walk',{pre:'cig',speed:3.2,tick:(n)=>{const q=n.b.head?n.b.head.getWorldPosition(K.V()):n.o.position.clone().setY(1.6);if(Math.random()<.06)S3.ex.puff(K,q.add(K.V(0,.05,0)),0xd8d8d8,.05,.9,K.V(0,.4,0))}});return 1.31};

// Himeno. The Ghost Devil (anime, ep. 8-9): a towering pale devil with a woman's face whose eyes and mouth are stitched
// shut, a neck crowded with flowers, and a long centipede-like body held up on rows of long bony arms; it is normally
// unseen, so it shimmers in and out
F.himeno={height:1.66,build:K=>{const H=0x1a1a22,H2=0x2a2a34;const {g,b}=person(K,{top:0x18181e,pants:0x18181e,sleeve:0x18181e,cuff:0x18181e,hand:0xf6e0d2,skin:0xf6e0d2,shoe:0x101014,hip:.78,legH:.74,neck:.64,eye:0x3a3a5a,brow:H,mouth:0xb06a6a});
 b.body.add(K.box(.12,.3,.02,SH,0,.44,.113),K.box(.045,.28,.022,TIE,0,.43,.118));b.head.add(K.box(.08,.06,.025,0x101014,.065,.165,.145),K.box(.3,.012,.02,0x101014,0,.2,.14));const cg=K.box(.08,.015,.015,WHITE,-.05,.07,.17);cg.rotation.y=.4;b.head.add(cg);
 const HR=K.group(cap(K,H,1.03,.27));for(let i=0;i<7;i++){const x=-.13+i*.043;HR.add(strand(K,i%2?H:H2,[[x,.33,.1],[x*1.2,.25,.15],[x*1.3,.14,.15]],.04,.02))}for(let i=0;i<11;i++){const a=-1.9+i/10*3.8;HR.add(strand(K,i%2?H:H2,[[Math.sin(a)*.14,.28,Math.cos(a)*-.1],[Math.sin(a)*.18,.12,Math.cos(a)*-.14],[Math.sin(a)*.19,.02,Math.cos(a)*-.14]],.05,.03))}b.hair=HR;b.head.add(HR);return g}};
const ownMat=(K,c)=>{const m=new K.T.MeshToonMaterial({color:c,gradientMap:S3._st().grad,transparent:true,opacity:1});m.userData.own=true;return m};
// a two-bone limb drawn between three points (shoulder, elbow, hand) by stretching two boxes
// (points in the parent's space; M = the parent's world matrix, since lookAt takes world points)
function limb(a,b,S,E,H,M){a.position.copy(S).lerp(E,.5);a.scale.z=Math.max(.01,S.distanceTo(E));a.lookAt(M?E.clone().applyMatrix4(M):E);b.position.copy(E).lerp(H,.5);b.scale.z=Math.max(.01,E.distanceTo(H));b.lookAt(M?H.clone().applyMatrix4(M):H)}
function ghostDevil(K){const T=K.T,g=K.group(),pal={P:ownMat(K,0xebe7e0),P2:ownMat(K,0xd2cdc4),D:ownMat(K,0x26222a),HB:ownMat(K,0x15131a),F1:ownMat(K,0xe8607a),F2:ownMat(K,0xf4f0f4),F3:ownMat(K,0xb878d8),F4:ownMat(K,0xf4c84a),LF:ownMat(K,0x6a9a5a)};
 const bx=(w,h,d,m,x,y,z,par=g)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=false;par.add(o);return o};
 // the long body: segments along a curve from the raised neck back and down to the ground
 const path=new T.CatmullRomCurve3([K.V(0,3.5,.5),K.V(0,2.9,-.6),K.V(0,2.0,-1.7),K.V(0,1.3,-2.9),K.V(0,.9,-4.1),K.V(0,.7,-5.3)]);const segs=[];
 for(let i=0;i<8;i++){const u=i/7,p=path.getPoint(u),q=path.getPoint(Math.min(1,u+.05)),s=1-u*.45;const sg=new T.Mesh(new T.IcosahedronGeometry(.5*s,0),pal.P);sg.position.copy(p);sg.scale.set(1.15,.85,1.4);sg.lookAt(q);sg.castShadow=false;g.add(sg);segs.push(sg);
  const rib=bx(1.0*s,.07,.08,pal.P2,0,0,0,sg);rib.position.set(0,.1,0);}
 // the head: a woman's face, eyes and mouth stitched shut, long black hair at the back and sides
 const hd=K.group();hd.position.set(0,4.15,.95);g.add(hd);const sk=new T.Mesh(new T.IcosahedronGeometry(.6,1),pal.P);sk.scale.set(.85,1.08,.85);sk.castShadow=false;hd.add(sk);
 for(const sd of [-1,1]){bx(.26,.035,.04,pal.D,sd*.2,.1,.5,hd);for(let i=0;i<4;i++){const s=bx(.025,.12,.045,pal.D,sd*.2-.09+i*.06,.1,.505,hd);s.rotation.z=.35}bx(.2,.03,.03,pal.P2,sd*.2,.2,.49,hd)}
 bx(.3,.03,.04,pal.D,0,-.28,.46,hd);for(let i=0;i<5;i++){const s=bx(.022,.1,.045,pal.D,-.12+i*.06,-.28,.47,hd);s.rotation.z=-.3}bx(.06,.14,.06,pal.P2,0,-.06,.5,hd);
 for(let i=0;i<16;i++){const a=-2.4+i/15*4.8;hd.add(strand(K,i%2?0x15131a:0x26222a,[[Math.sin(a)*.42,.5,Math.cos(a)*.3-.05],[Math.sin(a)*.56,.1,Math.cos(a)*.45-.1],[Math.sin(a)*.6,-.6,Math.cos(a)*.48-.15],[Math.sin(a)*.55,-1.3,Math.cos(a)*.45-.2]],.07,.04))}
 // the neck of flowers: blooms crowded round the throat and spilling onto the first segments
 const FL=[pal.F1,pal.F2,pal.F3,pal.F1,pal.F2];for(let i=0;i<34;i++){const a=i/34*6.28*2.3,r=.42+(i%3)*.08,y=3.55-i*.022;const fl=K.group();fl.position.set(Math.cos(a)*r,y,.55+Math.sin(a)*r*.8);g.add(fl);const m=FL[i%5];for(let k=0;k<5;k++){const pt=new T.Mesh(new T.BoxGeometry(.1,.04,.1),m);const b2=k/5*6.28;pt.position.set(Math.cos(b2)*.07,0,Math.sin(b2)*.07);pt.rotation.y=-b2;pt.castShadow=false;fl.add(pt)}const c=new T.Mesh(new T.BoxGeometry(.06,.06,.06),pal.F4);c.position.y=.02;fl.add(c);fl.rotation.set(Math.cos(a)*.6,a,Math.sin(a)*.6);if(i%4===0){const lf=new T.Mesh(new T.BoxGeometry(.16,.02,.08),pal.LF);lf.position.set(.1,-.02,0);fl.add(lf)}}
 // rows of long bony arms down the body, standing on the ground like legs; the front pair are the ones that grab
 const arms=[];const mkArm=(sd,i)=>{const a=new T.Mesh(new T.BoxGeometry(.13,.13,1),pal.P),b=new T.Mesh(new T.BoxGeometry(.11,.11,1),pal.P);a.castShadow=b.castShadow=false;g.add(a,b);const hand=K.group();g.add(hand);
  const palm=new T.Mesh(new T.BoxGeometry(.34,.08,.36),pal.P);palm.castShadow=false;hand.add(palm);const fingers=[];for(let k=0;k<4;k++){const fg=K.group();fg.position.set(-.13+k*.087,0,.18);hand.add(fg);const p1=new T.Mesh(new T.BoxGeometry(.06,.06,.22),pal.P);p1.position.z=.11;p1.castShadow=false;fg.add(p1);const j=K.group();j.position.z=.22;fg.add(j);const p2=new T.Mesh(new T.BoxGeometry(.055,.055,.18),pal.P2);p2.position.z=.09;p2.castShadow=false;j.add(p2);fingers.push([fg,j])}
  const th=K.group();th.position.set(.2*sd,0,.02);hand.add(th);const t1=new T.Mesh(new T.BoxGeometry(.07,.07,.24),pal.P);t1.position.z=.12;t1.castShadow=false;th.add(t1);th.rotation.y=-sd*.8;arms.push({a,b,hand,fingers,th,sd,i});};
 for(let i=0;i<5;i++)for(const sd of [-1,1])mkArm(sd,i);
 {const own=new Set(Object.values(pal));g.traverse(m=>{if(m.isMesh&&!own.has(m.material))m.material=pal.HB})}
 g.userData={pal,arms,segs,hd,path};
 // pose the standing arms: shoulder on the segment's side, elbow raised out, hand flat on the ground
 g.userData.standArms=(t)=>{for(const A of arms){if(A.grab)continue;const u=.12+A.i*.18,p=path.getPoint(u),s=1-u*.45;const S=p.clone().add(K.V(A.sd*.55*s,0,0));const H=K.V(A.sd*(1.5+A.i*.1),.05,p.z+.3+Math.sin(t*2+A.i)*.06);const E=S.clone().lerp(H,.5).add(K.V(A.sd*.5,.8,0));
  g.updateMatrixWorld(true);limb(A.a,A.b,S,E,H,g.matrixWorld);A.hand.position.copy(H);A.hand.rotation.set(0,A.sd*.4,0);A.fingers.forEach(([fg,j])=>{fg.rotation.x=.2;j.rotation.x=.3})}};
 return g}
// Himeno: Ghost Devil (the card: the Ghost Devil crouched on its forest of pale limbs behind Himeno): Himeno lights a
// cigarette and says the word; beyond the enemy the Ghost Devil fades up out of nothing, huge, its stitched face turned
// down on its prey; its front pair of long bony arms swing out and its hands close round the enemy from both sides,
// fingers wrapping its body, and squeeze it still
MV.himeno=(K,me,foe)=>{const f=fwd(K,me),spot=beside(K,me,foe,1.1),ent=beside(K,me,foe,3.2);const n=enter(K,'himeno',ent,spot,0,.55,20);n.full=true;
 K.at(.55,()=>{face(n,K.chest(foe));n.pose={aR:-1.5,aRz:.05,aRf:-.2,look:0}});
 K.at(.6,()=>{const root=foe.pos.clone().add(K.V(-.9,0,0)).addScaledVector(f,3.4);const gd=ghostDevil(K);gd.position.copy(root);gd.scale.setScalar(.78);gd.rotation.y=Math.atan2(foe.pos.x-root.x,foe.pos.z-root.z);const U=gd.userData;
  const grabbers=U.arms.filter(A=>A.i===0);grabbers.forEach(A=>{A.grab=true;A.hand.scale.setScalar(1.7)});const fc=()=>K.chest(foe);
  K.add(gd,(e)=>{const op=e.t<.4?e.t/.4:e.t>1.7?Math.max(0,1-(e.t-1.7)/.35):1;for(const k in U.pal)U.pal[k].opacity=op*(.82+Math.sin(e.t*6)*.06);U.standArms(e.t);U.hd.rotation.x=.35+Math.sin(e.t*1.5)*.04;
   gd.updateMatrixWorld(true);const inv=gd.matrixWorld.clone().invert();const L=v=>v.clone().applyMatrix4(inv);
   for(const A of grabbers){const p=U.path.getPoint(.06);const S=p.clone().add(K.V(A.sd*.6,-.1,0));const c=L(fc());const side=K.V(A.sd*.62,0,-.3);const reach=clamp01((e.t-.35)/.4);const rest=S.clone().add(K.V(A.sd*1.2,-1.2,1.2));const H=rest.clone().lerp(c.clone().add(side),ease(reach));
    const E=S.clone().lerp(H,.5).add(K.V(A.sd*.9,.9,0));limb(A.a,A.b,S,E,H,gd.matrixWorld);A.hand.position.copy(H);
    // the hand faces the enemy's side: palm toward it, fingers wrapping round as they close
    A.hand.rotation.set(0,0,-A.sd*Math.PI/2);A.th.position.x=-.2*A.sd;const cl=clamp01((e.t-.72)/.15);A.fingers.forEach(([fg,j])=>{fg.rotation.x=.2+cl*.9;j.rotation.x=.3+cl*1.1});A.th.rotation.x=cl*.8}
   return e.t<2.05})});
 K.at(1.32,()=>{K.impact(.1,1.6);clutch(K,foe,.75);K.flag(foe,'hold',.85);foe.vel.set(0,0,0);K.ring(K.chest(foe),0xe8ecf0,.7,.3,.6)});K.at(2.0,()=>{n.pose={...REST}});S3.ex(K,n,me,2.1,'walk',{pre:'wave',speed:3.8});return 1.32};

// Kishibe: tall, lean, grey-blond hair swept back, stubble and old scars, black suit; he fights with knives. The card:
// Kishibe at the cemetery, sipping from a cup
F.kishibe={height:1.86,build:K=>{const H=0xc8bfa0,H2=0xa89a7a;const {g,b}=person(K,{top:0x1a1a20,pants:0x1a1a20,sleeve:0x1a1a20,cuff:0x1a1a20,hand:0xe8c8a8,skin:0xe8c8a8,shoe:0x101014,hip:.86,legH:.82,neck:.68,eye:0x5a5a4a,eh:.03,brow:H2,browTilt:-.1,mouth:0x7a4a3a});
 b.body.add(K.box(.12,.3,.02,SH,0,.44,.113),K.box(.045,.28,.022,TIE,0,.43,.118));b.head.add(K.box(.012,.1,.013,0xc89a8a,-.09,.14,.142),K.box(.18,.03,.02,0xb8a890,0,.04,.138));
 const HR=K.group(cap(K,H,1.0,.28));for(let i=0;i<7;i++){const x=-.12+i*.04;HR.add(strand(K,i%2?H:H2,[[x,.33,.1],[x,.37,-.02],[x*1.1,.32,-.13],[x*1.1,.22,-.17]],.035,.02))}b.hair=HR;b.head.add(HR);
 b.kR=K.group(K.box(.025,.1,.03,0x2a2a2e,0,0,0),K.box(.02,.2,.045,0xd8dce4,0,-.15,0));b.kR.position.y=-.38;b.kR.rotation.x=-1.4;b.aRf.add(b.kR);b.kL=b.kR.clone();b.aLf.add(b.kL);return g}};
// Kishibe (the card): he doesn't bother walking up. From beside Denji he flicks three knives one after another, each
// flying point-first into the enemy; then he's simply gone - a blur - and crouched behind it, and a low sweeping kick
// takes its legs out from under it; a blink later he's back where he stood, hands loose again
MV.kishibe=(K,me,foe)=>{const f=fwd(K,me),spot=beside(K,me,foe,1.15),ent=beside(K,me,foe,3.3);const n=enter(K,'kishibe',ent,spot,0,.45,22);n.full=true;n.rate=38;
 const knife=()=>{const k=K.group(K.box(.04,.04,.14,0x2a2a2e,0,0,-.1),K.box(.035,.07,.3,0xd8dce4,0,0,.12),K.cone(.035,.1,0xe8ecf4,0,0,.31,4).rotateX(Math.PI/2));k.traverse(m=>{if(m.isMesh)m.castShadow=false});return k};
 K.at(.45,()=>{face(n,K.chest(foe));n.pose={aR:-.3,aRz:.2,aRf:-.6,aL:-.3,aLz:-.2,aLf:-.6,look:0}});
 [['aR',.6],['aL',.78],['aR',.96]].forEach(([arm,t],i)=>{K.at(t-.1,()=>{n.pose=arm==='aR'?{aR:-1.9,aRz:.4,aRf:-1.2,twist:.35,lean:-.05}:{aL:-1.9,aLz:-.4,aLf:-1.2,twist:-.35,lean:-.05}});
  K.at(t,()=>{if(!n.o.parent)return;n.pose=arm==='aR'?{aR:-1.5,aRz:-.15,aRf:-.05,twist:-.3,lean:.15}:{aL:-1.5,aLz:.15,aLf:-.05,twist:.3,lean:.15};n.o.updateMatrixWorld(true);const a=n.b[arm+'f'].localToWorld(K.V(0,-.4,0)),tg=K.chest(foe).add(K.V((i-1)*.15,(1-i)*.12,0));const kn=knife();kn.position.copy(a);kn.lookAt(tg);
   K.add(kn,(e)=>{const k=clamp01(e.t/.14);kn.position.lerpVectors(a,tg,k);if(k>=1&&!kn.userData.hit){kn.userData.hit=1;K.impact(.04,1.1);bloodBurst(K,tg,4,f);K.knock(foe,.12,0)}return e.t<.6})})});
 K.at(1.2,()=>{if(!n.o.parent)return;const from=n.o.position.clone(),bh=foe.pos.clone().addScaledVector(f,.6).add(K.V(.75,0,0));after(K,{o:n.o},.25,.5,.3);n.o.position.copy(bh);face(n,K.chest(foe));n.pose={crouch:.45,lean:.25,lR:-1.3,lL:.3,twist:.9,aR:-.4,aRz:.8,aL:-.6,aLz:-.5};
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.pose.twist=.9-ease(clamp01(e.t/.18))*1.9;return e.t<.25})});
 K.at(1.32,()=>{K.impact(.1,1.8);K.pose(foe,{crouch:.4,lean:.45,lL:-.9,lR:-.6},.5);K.knock(foe,-.5,.6,.2);K.dust(foe.pos,4,.25,0x6a6a72,.8)});
 K.at(1.7,()=>{if(!n.o.parent)return;after(K,{o:n.o},.25,.5,.3);n.o.position.copy(spot);face(n,K.chest(foe));n.pose={...REST}});S3.ex(K,n,me,2.0,'walk',{pre:'sip',speed:3.3});return .74};

// Angel Devil: a slender young man, shoulder-length light ginger hair, a gold halo, huge white feathered wings, black
// suit. His touch drains lifespan
F.angel={height:1.66,build:K=>{const H=0xe8a870,H2=0xd8905a;const {g,b}=person(K,{top:0x18181e,pants:0x18181e,sleeve:0x18181e,cuff:0x18181e,hand:0xf8e6da,skin:0xf8e6da,shoe:0x101014,hip:.78,legH:.74,neck:.64,eye:0x8a6a4a,eh:.03,brow:H2,mouth:0xb07a6a,mw:.045});
 b.body.add(K.box(.12,.3,.02,SH,0,.44,.113),K.box(.045,.28,.022,TIE,0,.43,.118));const HR=K.group(cap(K,H,1.03,.27));for(let i=0;i<7;i++){const x=-.13+i*.043;HR.add(strand(K,i%2?H:H2,[[x,.33,.1],[x*1.2,.25,.15],[x*1.3,.21,.155]],.04,.02))}
 for(let i=0;i<11;i++){const a=-1.9+i/10*3.8;HR.add(strand(K,i%2?H:H2,[[Math.sin(a)*.14,.28,Math.cos(a)*-.1],[Math.sin(a)*.18,.1,Math.cos(a)*-.14],[Math.sin(a)*.19,-.06,Math.cos(a)*-.14]],.05,.03))}b.hair=HR;b.head.add(HR);
 const ha=new K.T.Mesh(new K.T.TorusGeometry(.13,.018,4,18),K.BM(0xffd860));ha.rotation.x=Math.PI/2;ha.position.y=.5;ha.castShadow=false;b.head.add(ha);
 b.wings=[];for(const sd of [-1,1]){const w=K.group();w.position.set(sd*.1,.5,-.14);b.body.add(w);
  // a real wing: the leading edge rising up and out from the shoulder blade, feathers hanging off it, the primaries at
  // the tip longest; a shorter row of coverts over their roots
  const e=K.box(.95,.09,.07,0xf4f4f0,sd*.47,.25,0);e.rotation.z=sd*.45;w.add(e);
  for(let j=0;j<9;j++){const u=j/8,x=sd*(.05+u*.86),y=.05+u*.42,L=.45+u*.7;const f=K.group();f.position.set(x,y,-.02-j*.004);f.rotation.z=sd*(.05+u*.3);w.add(f);f.add(K.box(.12,L,.03,j%2?0xf4f4f0:0xe0e0dc,0,-L/2,0));
   const c=K.box(.13,L*.45,.035,0xfafaf8,0,-L*.2,.025);f.add(c)}
  w.rotation.y=-sd*.45;b.wings.push(w)}return g}};
// Angel Devil (the card: the Angel Devil's wings spread round Aki): he drifts in on slow wingbeats and rests his bare hand
// on the enemy's shoulder; a pale thread of its life flows out through his fingers and back to Denji
MV.angel_devil=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.8,-.9).setY(.8),spot=spotBy(K,me,foe,.65,.35);const n=spawn(K,'angel',ent,1);n.rate=16;n.full=true;n.o.rotation.y=Math.atan2(spot.x-ent.x,spot.z-ent.z);
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.7);n.o.position.lerpVectors(ent,spot,ease(k));n.o.position.y=.8*(1-ease(k))+Math.sin(e.t*3)*.05;n.b.wings.forEach((w,i)=>w.rotation.y=(i?-1:1)*(.45+Math.sin(e.t*5)*.25*(1-k*.6)));return e.t<.75});
 K.at(.75,()=>{face(n,K.chest(foe));n.pose={aR:-1.4,aRz:-.15,aRf:-.3,look:.1}});K.at(.95,()=>{K.flag(foe,'hold',.9);K.ring(K.head(foe).add(K.V(0,-.3,0)),0xfff0c0,.4,.25,.6)});
 K.at(.95,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(Math.random()<.9){const a=K.chest(foe).add(K.V(0,.2,0)),b2=K.chest(me);const s=fxBox(K,.05,.05,.05,Math.random()<.5?0xfff4d8:0xffe0a0,.9);K.add(s,(e2)=>{const k=clamp01(e2.t/.45);s.position.lerpVectors(a,b2,k);s.position.y+=Math.sin(k*Math.PI)*.6;return k<1})}return e.t<.8}));
 healGlow(K,me,0xfff0c0,1.2,.6,.25);K.at(1.85,()=>{n.pose={...REST}});S3.ex(K,n,me,1.95,'fly',{h:5,dist:6.5,d:1.7,tilt:.15,pose:{lean:.1,aR:.25,aL:.25,lL:.2,lR:.1},lift:false,flap:(n,t)=>n.b.wings.forEach((w,i)=>{w.rotation.y=(i?-1:1)*(.3+Math.sin(t*8)*.55);w.rotation.x=Math.sin(t*8)*.15})});return .95};

// ---------- liquid ground ----------
// a patch of ground that behaves like water while Beam swims in it: a height field solved with the wave equation
// (every poke sends real rings of ripples out, a moving fin leaves a true V-shaped wake), drawn as a faceted shiny
// surface whose ripples show and whose flat calm fades into the ground; poke(p,amp,r) disturbs it at world point p
function liquid(K,a,b,o={}){const T=K.T,cs=.1,W=o.w||3.4,L=a.distanceTo(b)+(o.pad||3.2),nx=Math.round(W/cs),nz=Math.round(L/cs),N=(nx+1)*(nz+1);
 const geo=new T.PlaneGeometry(W,L,nx,nz);geo.rotateX(-Math.PI/2);const pos=geo.attributes.position;const col=new Float32Array(N*4);const C=new T.Color(o.col||0x3a4450);
 for(let i=0;i<N;i++){col[i*4]=C.r;col[i*4+1]=C.g;col[i*4+2]=C.b;col[i*4+3]=0}geo.setAttribute('color',new T.BufferAttribute(col,4));
 const mat=new T.MeshPhongMaterial({vertexColors:true,transparent:true,flatShading:true,shininess:45,specular:0x6a7888,depthWrite:false});mat.userData.own=true;
 const m=new T.Mesh(geo,mat);m.castShadow=false;m.receiveShadow=false;m.renderOrder=2;const mid=a.clone().lerp(b,.5);m.position.set(mid.x,.075,mid.z);const ry=Math.atan2(b.x-a.x,b.z-a.z);m.rotation.y=ry;
 let h0=new Float32Array(N),h1=new Float32Array(N),h2=new Float32Array(N);const life=o.life||3,edge=(i,j)=>Math.min(1,i/5,(nx-i)/5,j/5,(nz-j)/5);let acc=0;
 const toGrid=p=>{const d=p.clone().sub(m.position);const c=Math.cos(-ry),s=Math.sin(-ry);const lx=d.x*c+d.z*s,lz=-d.x*s+d.z*c;return [(lx+W/2)/cs,(lz+L/2)/cs]};
 m.userData.poke=(p,amp=.12,r=.25)=>{const [gi,gj]=toGrid(p),R=Math.ceil(r/cs)+1;for(let j=Math.max(1,Math.floor(gj-R));j<=Math.min(nz-1,Math.ceil(gj+R));j++)for(let i=Math.max(1,Math.floor(gi-R));i<=Math.min(nx-1,Math.ceil(gi+R));i++){const d2=((i-gi)**2+(j-gj)**2)*cs*cs;h1[j*(nx+1)+i]-=amp*Math.exp(-d2/(r*r))}};
 K.add(m,(e,dt)=>{acc+=Math.min(dt||.016,.05);while(acc>1/60){acc-=1/60;for(let j=1;j<nz;j++)for(let i=1;i<nx;i++){const k=j*(nx+1)+i;h2[k]=(2*h1[k]-h0[k]+.24*(h1[k-1]+h1[k+1]+h1[k-nx-1]+h1[k+nx+1]-4*h1[k]))*.988}const t=h0;h0=h1;h1=h2;h2=t}
  const fade=e.t<.15?e.t/.15:e.t>life-.5?Math.max(0,(life-e.t)/.5):1;for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const k=j*(nx+1)+i,h=h1[k];pos.setY(k,h);col[k*4+3]=fade*edge(i,j)*Math.min(.8,.08+Math.abs(h)*6)}
  pos.needsUpdate=true;geo.attributes.color.needsUpdate=true;return e.t<life});return m}
// a splash: a crown of water drops thrown up and out under gravity (white foam and grey-blue water), each one dimpling
// the surface again where it lands, plus a short column of spray for the big ones
function splash(K,p,n=18,pow=1,lq){for(let i=0;i<n;i++){const a=Math.random()*6.28,sp=(.6+Math.random()*1.1)*pow,s=.05+Math.random()*.06;const d=fxBox(K,s,s*1.4,s,i%3?0xc8d8e4:0xf4f8fc,.9);const v=K.V(Math.cos(a)*sp,(2.2+Math.random()*2.2)*pow,Math.sin(a)*sp);d.position.copy(p).setY(.12);
  K.add(d,(e,dt)=>{dt=dt||.016;v.y-=9.8*dt;d.position.addScaledVector(v,dt);d.lookAt(d.position.clone().add(v));if(d.position.y<.08){if(lq&&lq.parent)lq.userData.poke(d.position,.02*pow,.12);return false}return e.t<2})}
 if(pow>1.1)for(let i=0;i<5;i++){const c=fxBox(K,.16,.6,.16,0xe0ecf4,.75);c.position.copy(p).add(K.V((Math.random()-.5)*.4,.3,(Math.random()-.5)*.4));K.add(c,(e)=>{c.scale.y=1+e.t*5*pow;c.position.y=.3+e.t*1.6*pow;c.material.opacity=.75*(1-e.t/.45);return e.t<.45})}
 if(lq&&lq.parent)lq.userData.poke(p,.09*pow,.3)}

// Beam: a shark devil - a blue-grey shark's head with its jaw hinged on properly and rows of small eyes down the side,
// a muscular bare torso, dark trousers; he swims through the ground as if it were water
F.beam={height:1.84,build:K=>{const G1=0x7a94a8,G2=0x5a7488,BLY=0xe8ecf0;const {g,b}=person(K,{top:0xe8c8a8,pants:0x1e1e24,sleeve:0xe8c8a8,cuff:0xe8c8a8,hand:0xe8c8a8,skin:0xe8c8a8,shoe:0x101014,hip:.82,legH:.78,neck:.68});
 for(const c of [...b.head.children])b.head.remove(c);b.body.add(K.box(.3,.06,.02,0xd0a888,0,.38,.114),K.box(.02,.3,.02,0xd0a888,0,.42,.114));
 const hd=b.head;hd.add(K.box(.3,.3,.5,G1,0,.18,.12),K.box(.24,.1,.5,BLY,0,.04,.12),K.box(.2,.2,.2,G2,0,.22,.42));const fin=K.box(.04,.26,.18,G2,0,.42,0);fin.rotation.x=-.5;hd.add(fin);
 for(const sd of [-1,1])for(let i=0;i<3;i++)hd.add(K.box(.02,.04,.04,0x101014,sd*.152,.24,.28-i*.09),K.box(.02,.022,.022,WHITE,sd*.157,.25,.285-i*.09));
 b.jaw=K.group();b.jaw.position.set(0,.02,-.06);hd.add(b.jaw);b.jaw.add(K.box(.26,.07,.46,BLY,0,-.04,.24));for(let i=0;i<6;i++){b.jaw.add(K.cone(.025,.06,WHITE,-.1+i*.04,.02,.44,4));const t=K.cone(.025,.06,WHITE,-.1+i*.04,.0,0,4);t.rotation.x=Math.PI;t.position.set(-.1+i*.04,.0,.42);hd.add(t)}return g}};
// Beam (the card: the shark-headed Beam beside Makima, grinning): the ground in front of him turns to water. He takes two
// running steps and dives head-first into it with a splash; his fin cuts across the surface toward the enemy, a V of
// ripples spreading behind it and spray peeling off its front edge; he bursts up out of the water under the enemy in a
// column of spray, jaws wide, bites, arcs over in a leap and dives back in with a second splash; the ripples run out,
// slap back off each other and settle, and the ground is ground again
MV.beam=(K,me,foe)=>{const f=fwd(K,me),ent=beside(K,me,foe,1.2),tgt=foe.pos.clone().addScaledVector(f,-.6),back=tgt.clone().addScaledVector(f,-1.6);const n=spawn(K,'beam',ent,1);n.rate=26;n.full=true;n.o.rotation.y=Math.atan2(tgt.x-ent.x,tgt.z-ent.z);
 const run=ent.clone().lerp(tgt,.16);const lq=liquid(K,ent,tgt,{w:3.6,life:3.4,pad:3.6});
 // two running steps, then the dive
 n.pose={aR:.5,aL:-.5,lL:-.5,lR:.5,lean:.3};K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.25);n.o.position.lerpVectors(ent,run,k);const w=Math.sin(e.t*24)*.6;n.pose.lL=w;n.pose.lR=-w;n.pose.aR=-w;n.pose.aL=w;return e.t<.17});
 // the dive: arms out over his head, up in a low arc, tipping over as he goes, and in hands first; the feet go last
 const yaw=Math.atan2(tgt.x-ent.x,tgt.z-ent.z),dv=K.V(Math.sin(yaw),0,Math.cos(yaw)),half=(n.h||1.7)*.5;
 K.at(.17,()=>{n.pose={aR:-3.05,aL:-3.05,aRz:-.12,aLz:.12,lL:.05,lR:.05};n.o.rotation.order='YXZ';const a=run.clone().setY(half);K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.6),c=a.clone().addScaledVector(dv,1.75*k);c.y=half+3.3*k-5.6*k*k;
   const p=k<.3?lerp(.25,1.1,ease(k/.3)):lerp(1.1,2.85,ease((k-.3)/.5));n.o.rotation.set(p,yaw,0);const up=K.V(0,1,0).applyQuaternion(n.o.quaternion);n.o.position.copy(c).addScaledVector(up,-half);if(k>=1)n.o.visible=false;return k<1})});
 // a round of deep blue water opens where he goes in, and again where the shark goes home
 const pool=(p,t0,life,r)=>K.at(t0,()=>{const T=K.T,g=K.group(),dsk=(q,c,o,y)=>{const m=S3.kit.mesh(new T.CircleGeometry(q,40),K.BM(c,o));m.material.depthWrite=false;m.rotation.x=-Math.PI/2;m.position.y=y;m.renderOrder=1;return m},a=dsk(r,0x9fdcf6,.85,.06),b=dsk(r*.93,0x1f6fb4,.92,.068),c=dsk(r*.62,0x17558f,.9,.076);g.add(a,b,c);g.position.copy(p).setY(0);K.add(g,e=>{const k=e.t<.18?ease(e.t/.18):e.t>life-.3?Math.max(.01,1-ease((e.t-life+.3)/.3)):1,w=1+Math.sin(e.t*16)*.03;g.scale.set(k*w+.001,1,k/w+.001);c.scale.setScalar(1+Math.sin(e.t*12)*.12);return e.t<life})});
 pool(run.clone().addScaledVector(dv,1.55),.2,1.0,.95);pool(foe.pos.clone().addScaledVector(f,2.1),1.62,1.15,1.35);
 K.at(.58,()=>splash(K,run.clone().addScaledVector(dv,1.55),22,1.1,lq));
 // the fin running across the surface: it drags the water down as it goes (the wave field makes the wake)
 const fin=K.group(fxBox(K,.07,.42,.36,0x5a7488,1));const f0=run.clone().addScaledVector(dv,1.7),f1=tgt.clone().addScaledVector(f,-.5);
 K.at(.72,()=>{fin.position.copy(f0).setY(.15);K.add(fin,(e)=>{const k=clamp01(e.t/.32);fin.position.lerpVectors(f0,f1,ease(k)).setY(.15+Math.sin(e.t*20)*.02);fin.lookAt(f1.clone().setY(.15));if(lq.parent){lq.userData.poke(fin.position,.035,.2)}if(Math.random()<.8){const s=fxBox(K,.05,.05,.05,0xf4f8fc,.9);const v=K.V((Math.random()-.5)*1.2,1.2+Math.random(),(Math.random()-.5)*1.2).addScaledVector(f,.8);s.position.copy(fin.position).addScaledVector(f,.18).setY(.12);K.add(s,(e2,dt)=>{dt=dt||.016;v.y-=9.8*dt;s.position.addScaledVector(v,dt);return s.position.y>.07})}return k<1})});
 // the burst: up out of the water under the enemy, jaws wide, the bite
 // (he bites as the whole shark, drawn in pictured.js: his man-shaped body stays out of sight until he is gone)
 K.at(1.0,()=>{if(!n.o.parent)return;n.o.rotation.order='XYZ';n.o.rotation.set(0,0,0);n.o.position.copy(tgt).setY(-1.6);face(n,K.chest(foe));n.pose={aR:-.4,aRz:.6,aL:-.4,aLz:-.6,lean:-.1,look:-.35};splash(K,tgt,26,1.4,lq);
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.2);n.o.position.y=-1.6+ease(k)*1.85;if(n.b.jaw)n.b.jaw.rotation.x=e.t<.2?.75*k:Math.max(0,.75-(e.t-.2)*9);return e.t<.35})});
 K.at(1.2,()=>{const p=K.chest(foe);K.impact(.12,2.2);bloodBurst(K,p,10,f);K.knock(foe,.3,1.0,.6)});
 // the shark drawn in pictured.js leaps on over and dives; the hidden man-shaped body is taken away here
 K.at(1.4,()=>{if(n.o.parent)n.o.parent.remove(n.o)});K.at(2.12,()=>splash(K,foe.pos.clone().addScaledVector(f,2.1),26,1.4,lq));return 1.2};

// Kobeni: small, dark brown hair in a short ponytail with red hairclips, big frightened eyes, black suit; when cornered
// she moves faster than anyone
F.kobeni={height:1.58,build:K=>{const H=0x4a3028,H2=0x3a241e;const {g,b}=person(K,{top:0x18181e,pants:0x18181e,sleeve:0x18181e,cuff:0x18181e,hand:0xf8e2d2,skin:0xf8e2d2,shoe:0x101014,hip:.74,legH:.7,neck:.62,eye:0x5a3a2a,eh:.05,brow:H,browTilt:.25,mouth:0xb06a6a,mw:.04});
 b.body.add(K.box(.12,.3,.02,SH,0,.44,.113),K.box(.045,.28,.022,TIE,0,.43,.118));const HR=K.group(cap(K,H,1.03,.27));for(let i=0;i<7;i++){const x=-.13+i*.043;HR.add(strand(K,i%2?H:H2,[[x,.33,.1],[x*1.2,.25,.15],[x*1.3,.12,.15]],.04,.02))}
 for(const sd of [-1,1])HR.add(strand(K,H,[[sd*.14,.25,.05],[sd*.16,.08,.07],[sd*.16,-.05,.06]],.045,.025));HR.add(K.box(.06,.05,.07,H,0,.18,-.16),strand(K,H2,[[0,.18,-.18],[0,.12,-.24],[0,.02,-.26]],.045,.025),K.box(.03,.012,.06,0xd8282a,-.1,.3,.12),K.box(.03,.012,.06,0xd8282a,-.08,.33,.12));b.hair=HR;b.head.add(HR);
 b.kR=K.group(K.box(.025,.1,.03,0x2a2a2e,0,0,0),K.box(.02,.18,.04,0xd8dce4,0,-.14,0));b.kR.position.y=-.38;b.aRf.add(b.kR);return g}};
// Kobeni (the card: Kobeni wide-eyed and shaking): she hesitates, trembling - then snaps into motion: three blurring
// knife cuts from three sides of the enemy, faster than it can turn, and she is back where she started, shaking again
MV.kobeni=(K,me,foe)=>{const f=fwd(K,me),sd=sideOf(K,me),ent=FR(K,me,2.4,-.6),spot=FR(K,me,1.3,.35);const n=enter(K,'kobeni',ent,spot,0,.5,20);n.full=true;n.rate=40;
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={aR:-.8,aRz:-.4,aRf:-1.6,aL:-.8,aLz:.4,aLf:-1.6,crouch:.15,lean:.05}});K.at(.5,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.position.x=spot.x+Math.sin(e.t*60)*.012;return e.t<.4}));
 const pts=[[-.7,.5],[.8,.2],[-.1,-.8]];pts.forEach(([a,b2],i)=>{K.at(.92+i*.16,()=>{if(!n.o.parent)return;const c=foe.pos.clone().addScaledVector(sd,a).addScaledVector(f,b2);const from=n.o.position.clone();after(K,{o:n.o},.2,.5,.3);n.o.position.copy(c);face(n,K.chest(foe));n.pose={aR:-1.4,aRz:i%2?.8:-.8,aRf:-.1,twist:i%2?-.5:.5,lean:.3,crouch:.25};
  const p=K.chest(foe);S3.jw.slash(K,p,f,i*.9-.9,0xe8ecf4,1.2,.2,.05);bloodBurst(K,p,5,f);K.impact(.05,1.2);K.knock(foe,.2,.05)})});
 K.at(1.42,()=>{if(!n.o.parent)return;after(K,{o:n.o},.2,.5,.3);n.o.position.copy(spot);face(n,K.chest(foe));n.pose={aR:-.8,aRz:-.4,aRf:-1.6,aL:-.8,aLz:.4,aLf:-1.6,crouch:.15};K.knock(foe,1.4,.3,.3);K.impact(.08,1.6)});
 K.at(1.45,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.position.x=spot.x+Math.sin(e.t*60)*.012;return e.t<.4}));K.at(1.9,()=>{n.pose={...REST}});S3.ex(K,n,me,1.95,'run',{speed:12,tick:(n,t)=>{n.pose.aR=-2.6+Math.sin(t*30)*.5;n.pose.aL=-2.6-Math.sin(t*30)*.5;n.pose.aRz=-.3;n.pose.aLz=.3}});return .92};

// Reze as the Bomb Devil: her head a dark grey bomb casing with a ring-pull at the throat and fuse-wire locks hanging back
// like hair, a black sleeveless dress, glowing orange seams down her arms
F.reze={height:1.7,build:K=>{const D=0x18181e,CA=0x3a3a42,CA2=0x55555e,OR=0xff8a2a;const {g,b}=person(K,{top:D,pants:D,sleeve:0xf6e0d4,cuff:0xf6e0d4,hand:0xf6e0d4,skin:0xf6e0d4,shoe:0x101014,hip:.8,legH:.76,neck:.64});
 for(const c of [...b.head.children])b.head.remove(c);b.body.add(K.box(.38,.62,.25,D,0,.0,0),K.box(.44,.12,.3,D,0,-.32,0));const hd=b.head;hd.add(K.box(.3,.32,.3,CA,0,.18,0),K.box(.32,.05,.32,CA2,0,.24,0),K.box(.32,.05,.32,CA2,0,.1,0),K.box(.18,.06,.02,0x101014,0,.18,.155));
 const ring=new K.T.Mesh(new K.T.TorusGeometry(.05,.012,4,10),K.M(0xc8ccd4));ring.position.set(0,-.02,.13);hd.add(ring);for(let i=0;i<9;i++){const a=-1.3+i/8*2.6;hd.add(strand(K,i%2?0x2a2a30:0x3a3a44,[[Math.sin(a)*.12,.33,-Math.cos(a)*.08],[Math.sin(a)*.16,.3,-Math.cos(a)*.2],[Math.sin(a)*.18,.1,-Math.cos(a)*.24],[Math.sin(a)*.18,-.15,-Math.cos(a)*.22]],.035,.02))}
 for(const f of [b.aLf,b.aRf])f.add(glowBox(K,.02,.22,.02,OR,0,-.16,.07));for(const a of [b.aL,b.aR])a.add(glowBox(K,.02,.2,.02,OR,0,-.15,.08));return g}};
// Reze (the card: the Bomb Devil mid-blast, fire pouring from her arm): she pulls the ring at her throat and her head
// becomes the bomb; an explosion under her feet hurls her up into the air, where she hangs on bursts of fire from her
// soles and thrusts her palm down - three blasts, each a house-sized fireball, burst on the enemy one after another;
// then she rides a last blast down to land beside Denji
function boom(K,p,r=1.4){K.impact(.14,2.8);S3.kit.blast(K,p,r*.95,.8,S3.kit.FIRE,{nsmoke:8,smoke:[0x1a1a1e,0x4a4046,0x7a7074]});
 burnAt(K,p.clone().setY(.05),r*.7,1.2);
 K.lamp(0xff7a2a,(e)=>e.t<.9&&[p,Math.max(0,.6-e.t*.7)],.7);K.scorch(p.clone().setY(.03),r*.7);K.dust(p,4,.3,0x5a5a62,.8)}
MV.reze=(K,me,foe)=>{const f=fwd(K,me),spot=beside(K,me,foe,1.15),ent=beside(K,me,foe,3.3);const n=enter(K,'reze',ent,spot,0,.5,22);n.full=true;n.rate=30;const air=spot.clone().lerp(foe.pos,.45).setY(2.8);
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={aL:-2.2,aLz:.6,aLf:-2.0,look:.1}});K.at(.62,()=>{n.o.updateMatrixWorld(true);K.ring(n.b.head.localToWorld(K.V(0,0,.15)),0xffb060,.3,.2,.7)});
 K.at(.75,()=>{if(!n.o.parent)return;n.pose={crouch:.35,lean:.1,aR:.3,aRz:.4,aL:.3,aLz:-.4}});
 K.at(.85,()=>{if(!n.o.parent)return;const a=n.o.position.clone();boom(K,a.clone().setY(.2),.9);n.pose={lL:-.4,lR:.2,aR:-.4,aRz:.9,aL:-.4,aLz:-.9,lean:-.1,crouch:0};
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.45);n.o.position.lerpVectors(a,air,ease(k));n.o.position.y=air.y*(1-(1-k)*(1-k));face(n,K.chest(foe));if(Math.random()<.6){const q=n.o.position.clone().add(K.V(0,-.05,0));const s=fxBox(K,.16,.16,.16,Math.random()<.5?0xff8a2a:0xffd070,.85);s.position.copy(q);K.add(s,(e2)=>{s.position.y-=.03;s.scale.setScalar(1+e2.t*2);s.material.opacity=.85*(1-e2.t/.3);return e2.t<.3})}return e.t<1.09})});
 for(let i=0;i<3;i++)K.at(1.3+i*.2,()=>{if(!n.o.parent)return;n.pose={aR:-1.0+i*.05,aRz:-.1,aRf:0,lean:.35,look:.3,lL:-.3,lR:.1};n.o.updateMatrixWorld(true);const a=n.b.aRf.localToWorld(K.V(0,-.4,0)),tg=K.chest(foe).add(K.V((i-1)*.25,0,0));
  const fb=kiBall(K,.2,0xff6a1a,0xfff0a0);fb.position.copy(a);K.add(fb,(e)=>{const k=clamp01(e.t/.12);fb.position.lerpVectors(a,tg,k);return k<1});K.at(.12,()=>{boom(K,tg,1.5);K.knock(foe,i===2?2.2:.4,i===2?.8:.1,.6)})});
 // her exit, the way she came in: another blast under her feet flings her up and away out of the fight, a trail of
 // smoke and sparks behind her
 K.at(1.95,()=>{if(!n.o.parent)return;const a=n.o.position.clone(),away=beside(K,me,foe,7.5).addScaledVector(f,-1.5).setY(4.6);boom(K,a.clone().add(K.V(0,-.2,0)),.8);
  n.pose={lL:-.5,lR:.3,aR:-.6,aRz:1.0,aL:-.6,aLz:-1.0,lean:-.25,crouch:0,look:-.2};K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/1.3),q=1-(1-k)*(1-k);n.o.position.lerpVectors(a,away,q);n.o.position.y=a.y+(away.y-a.y)*q+Math.sin(k*Math.PI)*1.2;n.o.rotation.y=Math.atan2(away.x-a.x,away.z-a.z);n.o.rotation.x=-.4*k;
   if(Math.random()<.7){const s=fxBox(K,.18,.18,.18,Math.random()<.5?0x6a6a72:0xffa040,.75);s.position.copy(n.o.position).add(K.V(0,.2,0));K.add(s,(e2)=>{s.scale.setScalar(1+e2.t*2.5);s.material.opacity=.75*(1-e2.t/.5);return e2.t<.5})}if(k>=1){n.o.parent.remove(n.o);return false}return true})});return 1.42};

// Future Devil (the card: the Future Devil with its long arms flung wide, antlers branching from its head, one great eye
// in its belly, pale tendrils hanging off its limbs): it unfolds out of the dark beside Denji, flings its arms wide, the
// eye in its belly opens and stares, and a thin gold shell of foresight closes round Denji
F.futuredevil={height:2.6,build:K=>{const g=K.group(),b={};const P=0xe8e4dc,P2=0xc8c0b4,R=0xd8889a;const bd=K.group();bd.position.y=1.2;g.add(bd);b.body=bd;
 bd.add(K.box(.62,.9,.4,P,0,.4,0),K.box(.8,.3,.45,P2,0,.85,0),K.box(.4,.5,.3,0x3a3a48,0,-.2,0));for(let i=0;i<10;i++){const x=-.3+i*.066;bd.add(strand(K,i%2?P:P2,[[x,1.0,.2],[x*1.1,.8,.28],[x*1.2,.5,.26]],.05,.02))}
 b.eye=K.group();b.eye.position.set(0,.25,.21);bd.add(b.eye);b.eye.add(K.box(.2,.12,.03,0xf8f4ec,0,0,0),K.box(.08,.08,.035,0xd84a2a,0,0,.004),K.box(.03,.03,.04,0x101010,0,0,.008));b.lid=K.box(.22,.14,.04,P2,0,0,.012);b.eye.add(b.lid);
 const hd=K.group();hd.position.y=1.05;bd.add(hd);hd.add(K.box(.22,.24,.22,R,0,.1,0));for(const sd of [-1,1])hd.add(strand(K,R,[[sd*.06,.2,0],[sd*.25,.5,-.05],[sd*.35,.75,-.05]],.035,.015),strand(K,R,[[sd*.2,.45,-.05],[sd*.42,.55,0]],.025,.01),strand(K,R,[[sd*.3,.65,-.05],[sd*.32,.9,.0]],.02,.01));
 b.arms=[];for(const sd of [-1,1]){const a=K.group();a.position.set(sd*.4,.85,0);bd.add(a);a.add(K.box(1.3,.1,.1,P,sd*.65,0,0),K.box(.15,.18,.06,P2,sd*1.34,0,.0));for(let i=0;i<5;i++)a.add(strand(K,R,[[sd*(.2+i*.25),-.05,0],[sd*(.22+i*.25),-.35,.02],[sd*(.2+i*.25),-.6,0]],.018,.008));a.rotation.z=sd*-1.1;b.arms.push(a)}
 for(const sd of [-1,1])bd.add(K.box(.12,.7,.12,P2,sd*.14,-.7,0));g.userData.b=b;return g}};
MV.future_devil=(K,me,foe)=>{const at=FR(K,me,-1.7,-.3);const n=spawn(K,'futuredevil',at,1);n.o.rotation.y=camYaw(K,at);n.o.scale.set(1,.01,1);mist(K,at.clone().setY(.3),6,0x1a1a24,.6,.8);
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.scale.set(1,Math.max(.01,ease(clamp01(e.t/.4))),1);const open=ease(clamp01((e.t-.4)/.3));n.b.arms.forEach((a,i)=>a.rotation.z=(i?-1:1)*(1.1-open*1.1));n.b.lid.position.y=open>.9?Math.min(.14,(e.t-.75)*.8):0;
  if(e.t>1.7)n.o.scale.set(1,Math.max(.01,1-(e.t-1.7)/.3),1);if(e.t>2.0){n.o.parent.remove(n.o);return false}return true});
 K.at(.85,()=>{n.o.updateMatrixWorld(true);const p=n.b.eye.localToWorld(K.V(0,0,.05));K.ring(p,0xffe08a,.5,.3,.6);for(let i=0;i<8;i++){const s=fxBox(K,.04,.04,.4,0xffe08a,.8);s.position.copy(p);const tg=K.chest(me).add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.8,0));s.lookAt(tg);K.add(s,(e)=>{s.position.lerp(tg,.15);s.material.opacity=.8*(1-e.t/.4);return e.t<.4})}});
 K.at(1.1,()=>K.aura(me,.7,.35,0xffd060,0xfff0b0));return .85};

// Violence Fiend (Galgali): a plague-doctor gas mask with a long beak, a white hood, a dark suit; huge fists of
// inhuman strength
F.violence={height:1.84,build:K=>{const W=0xece8e0,M=0x6a7a70;const {g,b}=person(K,{top:0x22222a,pants:0x22222a,sleeve:W,cuff:W,hand:0xe8d0b8,skin:0xe8d0b8,shoe:0x101014,hip:.82,legH:.78,neck:.66});
 for(const c of [...b.head.children])b.head.remove(c);const hd=b.head;hd.add(K.box(.32,.34,.32,W,0,.18,-.01),K.box(.26,.28,.04,M,0,.16,.15));for(const sd of [-1,1])hd.add(K.cyl(.045,.045,.03,0x1a1a1e,sd*.065,.2,.17,8).rotateX(Math.PI/2),K.cyl(.03,.03,.032,0x8ac8b0,sd*.065,.2,.18,8).rotateX(Math.PI/2));
 const bk=K.cone(.08,.3,M,0,.08,.3,4);bk.rotation.x=Math.PI/2+.4;hd.add(bk);b.body.add(K.box(.4,.2,.26,W,0,.58,-.02));for(const f of [b.aLf,b.aRf])f.add(K.box(.17,.15,.18,0xe8d0b8,0,-.34,0));return g}};
// Violence Fiend (the card: Galgali's masked face): he drops his shoulder from beside Denji and charges across the gap
// like a truck, each stamp cracking the ground, and ploughs through the enemy shoulder-first, launching it; he skids to
// a stop in a spray of grit and straightens his mask
MV.violence_fiend=(K,me,foe)=>{const f=fwd(K,me),spot=beside(K,me,foe,1.15),ent=beside(K,me,foe,3.3);const n=enter(K,'violence',ent,spot,0,.5,18);n.full=true;n.rate=30;const hitP=spotBy(K,me,foe,.55,0);
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={crouch:.3,lean:.45,twist:.5,aR:-.3,aRz:.5,aRf:-1.2,aL:-.8,aLz:-.2,aLf:-1.4,look:.2}});
 K.at(.75,()=>{if(!n.o.parent)return;const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.4);n.o.position.lerpVectors(a,hitP,k*k);const w=Math.sin(e.t*26)*.7;n.pose.lL=w;n.pose.lR=-w;n.pose.lean=.55;
   if(Math.floor(e.t*13)!==Math.floor((e.t-(1/60))*13)){const q=n.o.position.clone().setY(.05);K.dust(q,2,.2,0x6a6a72,.6);K.flatRing(q,0x8a8a92,.5,.2,.5)}return k<1})});
 K.at(1.15,()=>{if(!n.o.parent)return;const p=K.chest(foe);K.impact(.16,3);K.knock(foe,2.8,.9,.7);streaks(K,p,f,10,0xe8e8e8,1.6);K.ring(p,0xf4f4f4,1.0,.3,.7);bloodBurst(K,p,6,f);n.pose={crouch:.25,lean:.2,twist:.3,lL:-.5,lR:.4};
  const a=n.o.position.clone(),b2=a.clone().addScaledVector(f,.5);K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=ease(clamp01(e.t/.3));n.o.position.lerpVectors(a,b2,k);if(Math.random()<.6)K.dust(n.o.position,1,.15,0x7a7a82,.5);return e.t<.3})});
 K.at(1.6,()=>{n.pose={aR:-2.0,aRz:-.3,aRf:-1.8,look:.1,lean:0,crouch:0}});K.at(1.9,()=>{n.pose={...REST}});S3.ex(K,n,me,2.0,'walk',{pre:'nod',speed:2.8,bob:.05,dust:true});return 1.15};

// ---------- win ----------
// Denji's win: back in his human form he throws both arms up, grinning with his tongue out (the card's own face)
S3.wins=S3.wins||{};S3.wins.denji=(K,me)=>{if(me.fig==='csm'){K.setFig(me,'denji');mist(K,me.pos.clone().add(K.V(0,.6,0)),5,0x8a2a2a,.3,.5)}K.pose(me,{aR:-2.8,aRz:.4,aRf:-.4,aL:-2.8,aLz:-.4,aLf:-.4,look:-.15});
 K.add(K.group(),(e)=>{if(!me.b||!me.b.body)return false;me.o.position.y=Math.abs(Math.sin(e.t*7))*.15;return e.t<3})};
S3.wins.csm=S3.wins.denji;

S3.meta=Object.assign(S3.meta||{},{pull_cord:{d:.5,len:1.6,k:'quick'},head_chainsaw:{d:.33,len:1.6},chainsaw:{d:.57,len:1.6},rope_whip:{d:.66,len:1.6},chainsaw_man:{d:.5,len:1.8},chainsaw_rip:{d:1.22,len:1.9,k:'big'},hero_of_hell:{d:1.32,len:2.8,k:'big'},
 transfusion:{d:.6,len:1.7,k:'quick'},toast:{d:.6,len:1.8,k:'quick'},pochita:{d:.9,len:2.5},power:{d:1.77,len:3.0},blood_hammer:{d:.78,len:2.2,k:'big'},aki:{d:1.31,len:2.6},himeno:{d:1.32,len:2.8},kishibe:{d:.74,len:2.7},angel_devil:{d:.95,len:2.65},
 beam:{d:1.2,len:2.2},kobeni:{d:.92,len:2.55},reze:{d:1.42,len:3.2,k:'big'},future_devil:{d:.85,len:2.0,k:'quick'},violence_fiend:{d:1.15,len:2.7}});
S3.dn={beside,foxHead,stride,runTo,grind,chainsaw,revSaws,toCSM,rev,bloodBurst,sawSparks,dnBody,dnHair};
})();
