// Zeke's monster on the pixel stage (Attack on Titan): the Female Titan. She fights on the field under Wall Maria.
// Anime: a 14 m Titan built lean and athletic, her body mostly bare muscle (red-pink, the fibres running along each
// limb) with pale skin over the face, the chest and parts of the belly; chin-length blonde hair with a fringe, bright
// blue eyes. Hardened Kick: she crystallises her shin into pale blue-white hardening and swings a high roundhouse,
// the kick that took Eren's head. Crystal Hardening: she drops into her guard, one hand clamped over her nape, and
// crystal spreads over her forearms and the nape. Titan-Calling Scream: head thrown back, a scream that calls the Pure
// Titans, who come running and fall on the enemy. No text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.dn)return;const F=S3.figs,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox,spawn,enterRun}=S3.tj;const {fwd}=S3.ed;const {REST}=S3.dk;const {person}=S3.sai;const {runTo}=S3.dn;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
const MU=0xb24452,MU2=0x8c3042,MU3=0xc65a64,SK=0xc68a8c,HR=0xe8cc78,HR2=0xc8a858,CRY=0xd8ecf8,CRY2=0xa8cce8;
// Built like the Beast Titan: every part one faceted lathe surface (S3.zk), no boxes and no smooth balloons. Muscle
// fibres are painted as bands of darker facets running along each limb; pale skin over the face, chest and belly.
const {surfOf,shell,flush}=S3.zk;
const ss=(a,b,x)=>{const t=clamp01((x-a)/(b-a));return t*t*(3-2*t)};
const fib=(n=9,hi=MU3)=>(u,a)=>{const k=Math.floor(a/(Math.PI*2)*n+u*.8);return Math.cos(a)>.55&&k%3===0?hi:(k%2?MU:MU2)};
// one limb segment hanging along -y: knob at the top, a belly of muscle, tapering into the joint below
function seg(K,par,len,r0,rm,r1,col,o={}){const acc=new Map();shell(K,acc,col,surfOf(K,[[0,.02],[r0*.85,-.02],[r0,-.12*len],[rm,-(o.mid??.38)*len],[(rm+r1)/2,-.72*len],[r1,-.94*len],[0,-len-.01]],o.sx||1,o.sz||1,o.def),o.rows||7,o.n||10,o.jit??.004);flush(K,acc,par)}
function ftBuild(K){const g=K.group(),b={};const hip=.92,H=.86;b.legH=H;
 // legs: long, athletic; thigh with the quadriceps bulging at the front, a calf swelling behind the shin, shaped feet
 for(const [sd,k] of [[-1,'L'],[1,'R']]){const l=K.group();l.position.set(sd*.1,hip,0);g.add(l);
  seg(K,l,H/2+.03,.105,.112,.075,fib(10),{def:(p,u,a)=>{p.z+=.018*Math.max(0,Math.cos(a))*Math.sin(u*Math.PI)}});
  const sh=K.group();sh.position.y=-H/2;l.add(sh);sh.add(K.ball(.07,MU3,0,0,.025,1));
  seg(K,sh,H/2,.075,.07,.048,fib(9),{mid:.3,def:(p,u,a)=>{p.z-=.03*Math.max(0,-Math.cos(a))*ss(.1,.35,u)*(1-ss(.5,.8,u))}});
  const ft=K.group();ft.position.y=-H/2;sh.add(ft);const acc=new Map();
  shell(K,acc,(u,a)=>Math.cos(a)>0?MU3:MU,surfOf(K,[[0,-.05],[.05,-.04],[.055,.02],[.05,.1],[.04,.15],[0,.17]],1.05,.55,p=>{const y=p.y,z=p.z;p.set(p.x,Math.max(-.05,-.02+z),.03+y*.9)}),6,8);flush(K,acc,ft);
  b['l'+k]=l;b['l'+k+'k']=sh;b['l'+k+'ft']=ft}
 // torso: one surface hips to neck: narrow waist, ribcage, broad shoulders; pale skin over the chest and upper belly,
 // the abdominal bands and the obliques bare muscle; the spine a ridge down the back
 b.body=K.group();b.body.position.y=hip;g.add(b.body);
 const tor=surfOf(K,[[0,-.03],[.15,0],[.16,.08],[.135,.2],[.15,.32],[.175,.44],[.195,.54],[.2,.6],[.15,.67],[.07,.7],[0,.71]],1.08,.68,(p,u,a)=>{const c=Math.cos(a);
  if(c>0){const br=ss(.6,.68,u)*(1-ss(.8,.88,u))*Math.max(0,1-Math.abs(Math.abs(Math.sin(a))-.42)*3.5);p.z+=.035*br*c;}if(c<-.9)p.z-=.008});
 const skin=(u,a)=>Math.cos(a)>.35&&u>.5&&u<.88;const abs=(u,a)=>Math.cos(a)>.55&&u>.18&&u<.5;
 const acc=new Map();shell(K,acc,(u,a)=>skin(u,a)?SK:abs(u,a)?(Math.floor(u*14)%2?MU3:MU):Math.cos(a)<-.85?MU3:fib(12)(u,a),tor,13,16,.004);flush(K,acc,b.body);
 // neck: long and corded, plainly visible between the shoulders and the jaw
 const nk=K.group();nk.position.y=.87;b.body.add(nk);seg(K,nk,.19,.056,.06,.075,fib(8,MU3),{rows:3,n:8});
 for(const sd of [-1,1]){const st=K.cyl(.012,.016,.15,MU2,sd*.03,.76,.035,4);st.rotation.z=sd*.25;st.rotation.x=-.2;b.body.add(st)}
 // arms: rounded deltoid caps, long upper arms, forearms tapering to the wrist; hands with fingers
 for(const [sd,k] of [[-1,'L'],[1,'R']]){const a=K.group();a.position.set(sd*.215,.6,0);b.body.add(a);a.add(K.ball(.075,MU,0,-.01,0,1));
  seg(K,a,.3,.068,.064,.05,fib(9));const f=K.group();f.position.y=-.3;a.add(f);f.add(K.ball(.048,MU3,0,0,0,1));seg(K,f,.27,.055,.052,.035,fib(8,MU3),{mid:.3});
  const h=K.group();h.position.y=-.27;f.add(h);const ha=new Map();shell(K,ha,MU3,surfOf(K,[[0,.0],[.04,-.01],[.045,-.05],[.04,-.09],[0,-.1]],1,.5),4,8);flush(K,ha,h);
  for(let i=0;i<4;i++){const fg=K.cyl(.011,.01,.07,MU3,-.027+i*.018,-.12,0,5);h.add(fg)}const th=K.cyl(.012,.011,.06,MU3,-sd*.04,-.06,.02,5);th.rotation.z=sd*.6;h.add(th);
  b['a'+k]=a;b['a'+k+'f']=f;a.userData.len=.32;f.userData.len=.37}
 // head: a long face, pale skin, deep-set blue eyes, a straight nose; a blonde bob to the jaw with a side fringe
 b.head=K.group();b.head.position.y=.85;b.body.add(b.head);
 const ha=new Map();const hd=surfOf(K,[[0,-.02],[.075,0],[.11,.06],[.13,.15],[.125,.24],[.09,.3],[0,.32]],1,.95,p=>{if(p.z>.1)p.z=.1+(p.z-.1)*.45});
 shell(K,ha,SK,hd,7,12);const hr=surfOf(K,[[.135,.02],[.15,.1],[.15,.2],[.14,.27],[.1,.335],[0,.35]],1,1,(p,u,a)=>{if(Math.cos(a)>.55&&u<.62)p.multiplyScalar(.01)});
 shell(K,ha,(u,a)=>Math.floor(a*4)%2?HR:HR2,hr,6,14);flush(K,ha,b.head);
 for(let i=0;i<5;i++){const fr=K.cone(.035,.13,i%2?HR:HR2,-.08+i*.04,.25,.12-Math.abs(i-2)*.01,4);fr.rotation.set(-2.9,0,.35);b.head.add(fr)}
 for(const sd of [-1,1]){b.head.add(K.box(.045,.016,.012,0x2a1810,sd*.048,.185,.123),K.box(.026,.014,.012,0x3a8ad0,sd*.048,.168,.123));const bw=K.box(.06,.012,.012,HR2,sd*.048,.205,.121);bw.rotation.z=-sd*.15;b.head.add(bw)}
 // the anime face: rosy mauve titan skin, dark hollow eye sockets, raw muscle lines streaking down the cheeks
 for(const sd of [-1,1]){b.head.add(K.box(.072,.05,.01,0x3a2030,sd*.05,.18,.117));for(let i=0;i<3;i++){const st=K.box(.008,.07-i*.012,.01,0x6a2a36,sd*(.045+i*.018),.12-i*.006,.112-i*.006);st.rotation.z=sd*(.25+i*.12);b.head.add(st)}}
 const ns=K.cone(.018,.06,0xb87a7e,0,.13,.125,4);ns.rotation.x=-.3;b.head.add(ns,K.box(.06,.01,.01,0xb86a64,0,.075,.112));
 const jaw=K.group();jaw.position.set(0,.075,.1);b.head.add(jaw);jaw.add(K.box(.07,.03,.012,0x5a1a1a,0,-.015,.012),K.box(.06,.01,.012,0xf4f0e8,0,-.004,.016));jaw.visible=false;b.jaw=jaw;
 // the hardening crystal (hidden): faceted shards over the right shin, both forearms, and the nape
 const cry=(par,n,r,y0,y1,z=0)=>{const G=K.group();for(let i=0;i<n;i++){const c=K.ball(r*(.8+((i*7)%5)*.07),i%2?CRY:CRY2,((i%3)-1)*r*.4,y0+(y1-y0)*i/(n-1),z+((i%2)-.5)*.02,0);c.scale.set(1,1.4,1);c.rotation.set(i*.5,i*.9,i*.3);c.castShadow=false;G.add(c)}G.visible=false;par.add(G);return G};
 b.cryShin=cry(b.lRk,7,.075,-.03,-.4,.012);b.cryArmL=cry(b.aLf,5,.065,-.03,-.24);b.cryArmR=cry(b.aRf,5,.065,-.03,-.24);b.cryNape=cry(b.body,4,.07,.72,.86,-.06);
 g.scale.setScalar(1.72);g.userData.b=b;return g}
F.ftitan={height:3.1,rest:{aR:.06,aL:.06,aRz:.3,aLz:-.3,aRf:-.18,aLf:-.18},build:K=>ftBuild(K)};
const FREST={...REST,...F.ftitan.rest};
// crystal grows bit by bit over d seconds (or falls away in pieces)
function grow(K,me,G,t0,d,on){const o0=me.o;K.at(t0,()=>{if(me.o!==o0||!G)return;G.visible=true;const kids=G.children;K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/d);kids.forEach((c,i)=>{const v=clamp01(k*kids.length-i+(on?0:-.0));c.scale.setScalar(Math.max(.01,on?v:1-v))});if(!on&&k>=1)G.visible=false;
  if(!on&&Math.random()<.5){const s=fxBox(K,.06,.06,.06,CRY,.85);s.castShadow=false;s.position.copy(kids[Math.floor(Math.random()*kids.length)].getWorldPosition(K.V()));const v=K.V((Math.random()-.5)*1.2,Math.random(),(Math.random()-.5)*1.2);K.add(s,(e2,dt)=>{v.y-=7*dt;s.position.addScaledVector(v,dt);return s.position.y>.03&&e2.t<.7})}return k<1})})}
// heavy footfalls: dust and a small shake on each planted step
function stomp(K,me,t){K.at(t,()=>{K.dust(me.pos,4,.3);K.impact(.03,.6)})}
// Hardened Kick: two long strides in, crystal climbing her shin as she plants, then a high roundhouse: the knee
// chambers, the hips whip round, the hardened shin cracks into the enemy's head and she sets the leg back down
MV.ft_kick=(K,me,foe)=>{const o0=me.o;hold(K,me,2.2);
 K.at(.05,()=>{if(me.o!==o0)return;runTo(K,me,spotBy(K,me,foe,1.55),0,.5,2.0)});stomp(K,me,.3);stomp(K,me,.55);
 grow(K,me,me.b.cryShin,.35,.3,true);
 swing(K,me,[[0,{lean:.12}],[.55,{crouch:.18,lean:.1,aR:-1.05,aRz:.08,aRf:-1.2,aL:-1.05,aLz:-.08,aLf:-1.2,twist:.35,lL:-.15,lR:.15}],
  [.72,{crouch:.05,lean:-.1,lR:-1.3,lRz:.2,lRk:1.9,lL:.1,twist:.5,aR:.3,aRz:.35,aRf:-.6,aL:-1.3,aLz:.32,aLf:-.8,look:.05}],
  [.84,{lR:-1.95,lRz:.2,lRk:0,lL:.15,lean:-.3,twist:-.35,aR:.6,aRz:.4,aRf:-.4,aL:-1.15,aLz:.22,aLf:-1.1},'in'],[.96,{lR:-2.05,lRz:.2,lean:-.32,twist:-.4},'out'],
  [1.2,{lR:-.5,lRz:.5,lRk:1.6,lean:0,crouch:.1,twist:-.2}],[1.4,{lR:0,lRz:0,lRk:.3,crouch:.25,lean:.1,twist:0}],[1.8,FREST]],{hold:.05,rate:26});
 K.at(.86,()=>{if(me.o!==o0)return;K.impact(.16,3.4);K.knock(foe,.9,.35,.5);spray(K,K.head(foe),0x9a1020,1);
  for(let j=0;j<10;j++){const s=fxBox(K,.08,.08,.08,j%2?CRY:CRY2,.9);s.castShadow=false;s.position.copy(K.head(foe));const v=K.V((Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3);K.add(s,(e,dt)=>{v.y-=8*dt;s.position.addScaledVector(v,dt);return s.position.y>.03&&e.t<.7})}});
 stomp(K,me,1.42);grow(K,me,me.b.cryShin,1.6,.5,false);return .86};
// Crystal Hardening: she drops into her guard, the right hand clamped over her nape and the left forearm across her
// face; crystal creeps over both forearms and the nape and holds; then it cracks and falls away
MV.ft_harden=(K,me,foe)=>{const o0=me.o;hold(K,me,2.6);
 swing(K,me,[[0,FREST],[.3,{crouch:.28,lean:.25,look:-.15,aR:-2.6,aRz:.45,aRf:-2.1,aL:-1.6,aLz:.32,aLf:-1.5,lL:-.15,lR:.2}],[1.9,{crouch:.3,lean:.27,look:-.18,aR:-2.6,aRz:.45,aRf:-2.1,aL:-1.6,aLz:.32,aLf:-1.5,lL:-.15,lR:.2}],[2.4,FREST]],{rate:12});
 grow(K,me,me.b.cryArmL,.3,.45,true);grow(K,me,me.b.cryArmR,.35,.45,true);grow(K,me,me.b.cryNape,.4,.4,true);
 K.at(.4,()=>{if(me.o!==o0)return;const c=K.chest(me);for(let i=0;i<14;i++){const s=fxBox(K,.05,.05,.05,0xf0f8ff,.8);s.castShadow=false;const a=Math.random()*6.28,r=.6+Math.random()*.4;s.position.copy(c).add(K.V(Math.cos(a)*r,(Math.random()-.5)*1.2,Math.sin(a)*r));const to=c.clone().add(K.V((Math.random()-.5)*.4,(Math.random()-.2)*.6,(Math.random()-.5)*.4));const fr=s.position.clone();
  K.add(s,(e)=>{s.position.lerpVectors(fr,to,ease(clamp01(e.t/.4)));s.material.opacity=.8*(1-clamp01((e.t-.3)/.15));return e.t<.45})}});
 grow(K,me,me.b.cryArmL,1.95,.45,false);grow(K,me,me.b.cryArmR,1.95,.45,false);grow(K,me,me.b.cryNape,2.0,.4,false);return .45};
// Titan-Calling Scream: she plants her feet, throws her head back and screams; rings of sound roll out across the
// field and Pure Titans come running past her and fall on the enemy, grabbing and biting, then lurch off
MV.ft_scream=(K,me,foe)=>{const o0=me.o;hold(K,me,3.2);const f=fwd(K,me),sd=K.V(f.z,0,-f.x);
 swing(K,me,[[0,FREST],[.3,{crouch:.15,lean:.1,aR:-.3,aRz:.5,aL:-.3,aLz:-.5,look:-.1}],[.5,{crouch:.08,lean:-.32,look:.55,aR:-.5,aRz:.8,aRf:-.4,aL:-.5,aLz:-.8,aLf:-.4,lL:-.1,lR:.1}],[1.6,{crouch:.08,lean:-.3,look:.55,aR:-.5,aRz:.8,aRf:-.4,aL:-.5,aLz:-.8,aLf:-.4}],[2.0,FREST]],{rate:12});
 K.at(.5,()=>{if(me.o!==o0)return;me.b.jaw.visible=true;K.impact(.08,1.4);K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(e.t%.22<.02&&e.t<1.1){const p=K.head(me);K.ring(p,0xf4f0e8,.6+e.t*.6,.5,.55);K.flatRing(me.pos.clone().setY(.1),0xe8dcc8,1.2+e.t*1.5,.5,.35)}
  if(Math.random()<.3){const s=fxBox(K,.12,.12,.12,0xf0ece4,.5);s.castShadow=false;s.position.copy(K.head(me)).add(K.V((Math.random()-.5)*.3,0,(Math.random()-.5)*.3));K.add(s,(e2)=>{s.position.y+=.02;s.scale.setScalar(1+e2.t*3);s.material.opacity=.5*(1-e2.t/.6);return e2.t<.6})}
  if(e.t>1.15){me.b.jaw.visible=false;return false}return true})});
 // the Pure Titans answer: running in from the flanks, past her, onto the enemy
 const L=[['ptitan_a',1.2,.75],['ptitan_c',-1.3,.95]];
 L.forEach(([fig,x,t0],i)=>{const ent=me.pos.clone().addScaledVector(sd,x*2.2).addScaledVector(f,-.6),spot=foe.pos.clone().addScaledVector(f,-1.1).addScaledVector(sd,x*.6);
  const n=spawn(K,fig,ent,1);n.rate=12;n.full=true;n.o.visible=false;K.at(t0,()=>{n.o.visible=true});enterRun(K,n,ent,spot,t0,.8);
  K.at(t0+.8,()=>{if(!n.o.parent)return;n.pose={aR:-1.4,aRz:-.3,aL:-1.4,aLz:.3,lean:.35,look:-.1,crouch:.1}});
  K.at(t0+1.0+i*.15,()=>{if(!n.o.parent)return;n.pose={aR:-1.0,aRz:-.5,aL:-1.0,aLz:.5,lean:.5,look:-.25,crouch:.15};K.impact(.08,1.6);K.knock(foe,.12,.02);spray(K,K.chest(foe),0x9a1020,1)});
  K.at(t0+1.5,()=>{if(n.o.parent)n.pose={...REST}});S3.ex(K,n,me,t0+1.7,'walk')});
 return 1.85};
S3.wins.ftitan=(K,me)=>{K.pose(me,{aR:-.2,aRz:.1,aL:-.2,aLz:-.1,look:.12,lean:-.05,crouch:.02})};
S3.groundFor=Object.assign(S3.groundFor||{},{'Female Titan':'shiganshina'});
S3.meta=Object.assign(S3.meta||{},{ft_kick:{d:.86,len:2.0},ft_harden:{d:.45,len:2.4,k:'quick'},ft_scream:{d:1.85,len:3.1,k:'big'}});

// ---------------- Pure Titan (the monster) ----------------
// Pure Titans (anime): naked, mindless, a fixed wide grin; slow lumbering walk. Titan Stomp: it lumbers in, lifts a
// foot high and brings it down on the enemy, the ground jumping under it. Steam Regeneration: steam pours off its body
// as its wounds close. Titan Grab: it reaches down, its hand closing round the enemy's middle from the side, lifts
// them to its gaping mouth and squeezes, then lets them drop.
function lumber(K,me,t0,d,n){for(let i=0;i<n;i++)stomp(K,me,t0+(i+1)*d/n)}
MV.titan_stomp=(K,me,foe)=>{const o0=me.o;hold(K,me,2.4);
 K.at(.05,()=>{if(me.o!==o0)return;runTo(K,me,spotBy(K,me,foe,1.15),0,.7,2.1)});lumber(K,me,.05,.7,3);
 swing(K,me,[[0,{lean:.08}],[.8,{lean:-.05,look:-.2,aR:-.6,aRz:.5,aL:-.6,aLz:-.5,lR:-1.25,lL:.1}],[1.1,{lean:-.1,look:-.25,aR:-.7,aRz:.6,aL:-.7,aLz:-.6,lR:-1.35,lL:.12}],[1.22,{lean:.2,look:-.3,aR:-.2,aL:-.2,lR:-.1,lL:0},'in'],[1.7,{lean:.1,look:-.2}],[2.1,REST]],{rate:16});
 K.at(1.22,()=>{if(me.o!==o0)return;const at=foe.pos.clone();K.impact(.2,4);K.knock(foe,.3,.02);K.pose(foe,{crouch:.45,lean:.35,look:-.3},.8);spray(K,K.chest(foe),0x9a1020,1);K.dust(at,14,.4);K.flatRing(at.clone().setY(.1),0xb8a888,2.6,.6,.6);
  for(let i=0;i<8;i++){const c=fxBox(K,.9,.04,.1,0x2a2018,.9);c.castShadow=false;const a=i/8*6.28+Math.random()*.3;c.position.copy(at).add(K.V(Math.cos(a)*.6,.08,Math.sin(a)*.6));c.rotation.y=-a;K.add(c,(e)=>{c.material.opacity=.9*(1-clamp01((e.t-1)/.4));return e.t<1.4})}});
 return 1.22};
MV.titan_steam=(K,me,foe)=>{const o0=me.o;hold(K,me,2.4);
 swing(K,me,[[0,REST],[.3,{lean:-.1,look:.2,aR:-.3,aRz:.3,aL:-.3,aLz:-.3}],[1.9,{lean:-.12,look:.22,aR:-.3,aRz:.32,aL:-.3,aLz:-.32}],[2.2,REST]],{rate:10});
 K.at(.2,()=>{if(me.o!==o0)return;S3.sai.healGlow(K,me,0xf0e8e0,0,1.4,.25);K.add(K.group(),(e)=>{if(me.o!==o0)return false;for(let j=0;j<2;j++)if(Math.random()<.8){const s=fxBox(K,.22,.22,.22,j?0xf4f0ec:0xe0dcd8,.55);s.castShadow=false;s.position.copy(me.pos).add(K.V((Math.random()-.5)*.9,.4+Math.random()*(me.h||2.6)*.8,(Math.random()-.5)*.7));const v=K.V((Math.random()-.5)*.3,.9+Math.random()*.5,(Math.random()-.5)*.3);
   K.add(s,(e2,dt)=>{s.position.addScaledVector(v,dt);s.scale.setScalar(1+e2.t*2.2);s.rotation.y+=.02;s.material.opacity=.55*(1-e2.t/1.1);return e2.t<1.1})}return e.t<1.8})});
 return .9};
MV.titan_grab=(K,me,foe)=>{const o0=me.o;hold(K,me,3.0);let held=0;
 K.at(.05,()=>{if(me.o!==o0)return;runTo(K,me,spotBy(K,me,foe,1.05),0,.6,2.6)});lumber(K,me,.05,.6,3);
 // reach down and across, the hand coming round the enemy's side; lift to the mouth; squeeze; drop
 swing(K,me,[[0,{lean:.08}],[.7,{lean:.35,crouch:.1,look:-.3,aR:-1.0,aRz:-.15}],[.9,{lean:.4,crouch:.12,look:-.35,aR:-.75,aRz:-.1}],[1.3,{lean:-.05,crouch:0,look:-.05,aR:-2.0,aRz:-.45}],[2.0,{lean:-.05,look:-.1,aR:-2.0,aRz:-.45}],[2.15,{aR:-1.6,aRz:-.2,look:0}],[2.6,REST]],{rate:14});
 K.at(.92,()=>{if(me.o!==o0)return;held=1;K.flag(foe,'hold',1.5);K.pose(foe,{aR:-.3,aRz:.5,aL:-.3,aLz:-.5,lL:-.2,lR:.2,look:.2},1.3);K.impact(.06,1.2);const base=foe.pos.clone();
  K.add(K.group(),(e)=>{if(me.o!==o0||!held)return false;const t=e.t;if(t<1.15){const h=K.hand(me,'aR');foe.pos.x+=(h.x-foe.pos.x)*.25;foe.pos.z+=(h.z-foe.pos.z)*.25;foe.pos.y+=((h.y-(foe.h||1.8)*.5)-foe.pos.y)*.25;foe.o.position.copy(foe.pos);foe.vel&&foe.vel.set(0,0,0);
    if(t>.5&&t<.95&&Math.random()<.2)spray(K,K.chest(foe),0x9a1020,1);return true}
   // let go: a fall back to the ground and the engine takes them home
   const k=clamp01((t-1.15)/.3);foe.pos.y=Math.max(0,foe.pos.y-(t-1.15)*.4);foe.o.position.copy(foe.pos);if(k>=1||foe.pos.y<=0){foe.pos.y=0;foe.o.position.y=0;K.dust(foe.pos,6,.25);K.impact(.08,1.6);return false}return true})});
 K.at(1.55,()=>{if(me.o!==o0)return;K.impact(.1,2.2);K.knock(foe,.05,0)});
 return 1.55};
S3.wins.ptitan_a=(K,me)=>{K.pose(me,{aR:-.4,aRz:.4,aL:-.4,aLz:-.4,look:.25,lean:-.05})};
S3.groundFor['Pure Titan']='shiganshina';
Object.assign(S3.meta,{titan_stomp:{d:1.22,len:2.2},titan_steam:{d:.9,len:2.2,k:'quick'},titan_grab:{d:1.55,len:2.8,k:'big'}});
})();
