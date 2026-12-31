// Katana Man (Chainsaw Man), Denji's story rival, his Yakuza goons, and his ground: a Tokyo side street at night in the
// rain, beside the railway where his train came to a stop.
// Look (anime, season 1, episodes 11-12): the Katana Devil hybrid - a tall man in a long dark coat over a dark suit; his
// head is black and shaggy under a cap-like crown, ragged dark locks hanging round it, a long katana blade jutting straight forward out of the brow, the face
// below it nothing but a huge lipless grin of white teeth; katana blades run out of both forearms past the fists, and a
// starter cord hangs from his chest like Denji's. His Draw Strike is an iaido cut: he settles low with the right blade
// laid along his left hip like a sheathed sword, vanishes, and is suddenly past his target while the cut opens behind
// him. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.lev||!S3.jw||!S3.ovl||!S3.dn)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,spawn,bye,face,fxBox,legsWalk}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;
const {streaks,punchKeys,REST}=S3.dk;const {FR,enter}=S3.lev;const {after,moveTo,person}=S3.sai;const {glowBox}=S3.jw;const {mist,clutch}=S3.ovl;const {bloodBurst,sawSparks}=S3.dn;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const COAT=0x2a2e3a,COAT2=0x3a3e4c,SUIT=0x30323c,SHIRT=0xd8d4cc,HELM=0x1e1e26,HELM2=0x2c2c36,STEEL=0xd8dde6,STEEL2=0xa8aeb8,EDGE=0xf4f8ff,TSUBA=0x2a2418,WHITE=0xffffff,BLD=0xb0101c,BLD2=0xe8343e;
const KM_REST={aR:-.25,aRz:.12,aRf:-.35,aL:-.2,aLz:-.1,aLf:-.3};

// a katana blade along -y from its root: a flat back, a bright edge strip and a gentle curve near the tip (two segments)
function blade(K,L=.8){const g=K.group();g.add(K.box(.05,.06,.07,TSUBA,0,0,0));const a=K.group();g.add(a);a.add(K.box(.035,L*.62,.07,STEEL,0,-L*.31,0),K.box(.037,L*.62,.018,EDGE,0,-L*.31,.04));
 const b=K.group();b.position.y=-L*.6;b.rotation.x=.12;a.add(b);b.add(K.box(.034,L*.4,.064,STEEL,0,-L*.2,0),K.box(.036,L*.4,.016,EDGE,0,-L*.2,.037));const tip=K.cone(.034,.12,STEEL,0,-L*.4-.05,0,4);tip.rotation.x=Math.PI;tip.scale.z=1.8;b.add(tip);
 g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
function kmBuild(K){const {g,b}=person(K,{top:SUIT,pants:SUIT,sleeve:COAT,cuff:COAT,hand:0xe8d0bc,skin:0xe8d0bc,shoe:0x101012,hip:.86,legH:.82,neck:.7});
 for(const c of [...b.head.children])b.head.remove(c);const H=b.head;
 // the head: black and shaggy, ragged dark locks hanging all round like a hood, a peaked cap shape on top; the face is
 // only the grin - big jagged white teeth, no lips; the katana blade juts straight forward out of the brow
 H.add(K.box(.3,.31,.3,HELM,0,.17,0),K.box(.34,.07,.34,HELM2,0,.35,-.01),K.box(.32,.03,.16,HELM2,0,.32,.18));
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2;if(Math.abs(Math.sin(a))<.3&&Math.cos(a)>0)continue;H.add(strand(K,i%2?0x24242c:0x34343e,[[Math.sin(a)*.15,.32,Math.cos(a)*.15],[Math.sin(a)*.19,.15,Math.cos(a)*.19],[Math.sin(a)*.2,-.05,Math.cos(a)*.19]],.05,.02))}
 H.add(K.box(.24,.15,.02,0x2a0a0c,0,.1,.152));for(let i=0;i<7;i++){const x=-.096+i*.032,h=.07+((i*5)%3)*.012;const t1=K.cone(.019,h,WHITE,x,.17-h/2,.163,4);t1.rotation.x=Math.PI;H.add(t1);const t2=K.cone(.019,h*.9,WHITE,x+.016,.035+h*.45,.163,4);H.add(t2)}
 b.hb=blade(K,.95);b.hb.position.set(0,.28,.14);b.hb.rotation.x=-1.82;H.add(b.hb);
 // the long coat: torso shell, wide lapels, a shirt and tie, and long skirts front and back that hang to the knees
 b.body.add(K.box(.4,.52,.25,COAT,0,.3,0),K.box(.14,.3,.012,SHIRT,0,.42,.126),K.box(.04,.28,.014,0x101014,0,.41,.133));for(const sd of [-1,1]){const l=K.box(.08,.34,.02,COAT2,sd*.09,.4,.13);l.rotation.z=sd*.3;b.body.add(l)}
 b.skirt=[];for(const [sd,z] of [[-1,.08],[1,.08],[-1,-.08],[1,-.08]]){const s=K.group();s.position.set(sd*.1,.06,z);b.body.add(s);s.add(K.box(.19,.62,.05,COAT,0,-.31,0));b.skirt.push(s)}
 for(const a of [b.aL,b.aR])a.add(K.box(.17,.1,.17,COAT2,0,-.02,0));
 // the arm blades: out of the backs of the forearms, running past the fists
 b.bR=blade(K,.78);b.bR.position.set(0,-.08,-.08);b.bR.rotation.x=-.1;b.aRf.add(b.bR);b.bL=blade(K,.78);b.bL.position.set(0,-.08,-.08);b.bL.rotation.x=-.1;b.aLf.add(b.bL);
 b.cord=K.group();b.cord.position.set(0,.34,.13);b.body.add(b.cord);b.cord.add(K.box(.018,.12,.018,0x2a2a2e,0,-.05,0),K.box(.1,.03,.035,0x1a1a1e,0,-.12,0));
 g.userData.b=b;g.scale.setScalar(1.05);return g}
// the coat skirts hang plumb whatever the torso does, and when he drops low they fan out over the floor (front panels
// forward, back panels back) instead of pushing into it
function kmIdle(f,t){const b=f.b;if(!b.skirt)return;const ln=b.body?b.body.rotation.x:0;f.o.updateMatrixWorld(true);
 b.skirt.forEach((s,i)=>{const wy=s.getWorldPosition(new THREE.Vector3()).y,ca=Math.min(1,Math.max(-1,(wy-.04)/.62)),al=wy-.62<.04?Math.acos(ca):0;
  s.rotation.x=-ln+(i<2?-1:1)*(al+.02)+Math.sin(t*2+i)*.03})}
F.katana={height:1.9,idle:kmIdle,build:kmBuild};
const kmHold=(K,me,d)=>{me.flags.hold=K.now()+d};
const tipOf=(K,me,k='bR',at=1)=>{me.o.updateMatrixWorld(true);return me.b[k].localToWorld(K.V(0,-.78*at,0))};
function gleam(K,me,k){const o0=me.o;const s=glowBox(K,.05,.12,.09,EDGE);s.visible=false;K.add(s,(e)=>{if(me.o!==o0||!me.b[k])return false;s.visible=true;s.position.copy(tipOf(K,me,k,clamp01(e.t/.3)));s.material.opacity=.9*Math.sin(clamp01(e.t/.3)*Math.PI);return e.t<.3})}
// a cut line that hangs in the air for a moment, then opens (the iaido "the cut arrives late" beat)
function cutLine(K,p,dir,len,delay){const s=fxBox(K,.02,.03,len,EDGE,.95);s.position.copy(p);s.lookAt(p.clone().add(dir));s.scale.z=.01;K.add(s,(e)=>{s.scale.z=Math.min(1,e.t/.06);s.scale.y=e.t<delay?1:1+(e.t-delay)*20;s.material.opacity=e.t<delay?.95:Math.max(0,.95-(e.t-delay)*4);return e.t<delay+.25})}

// Draw Strike (the card: Katana Man in the train carriage, one blade drawn): he sinks into an iaido stance - knees bent,
// the right arm blade laid back along his left hip like a sheathed sword, the left hand on it - the blades tick; then he
// is simply gone and stands past the enemy, blade out at full extension; a beat later the cut line across the enemy
// opens and it drops
MV.katana_iai=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone(),past=foe.pos.clone().addScaledVector(f,1.4);kmHold(K,me,2.4);
 swing(K,me,[[0,REST],[.4,{aR:-.4,aRz:-.85,aRf:-1.3,aL:-.5,aLz:.3,aLf:-1.2,crouch:.34,lean:.25,twist:.5,lL:-.4,lR:.3,look:.1}],[.95,{aR:-.4,aRz:-.85,aRf:-1.3,aL:-.5,aLz:.3,aLf:-1.2,crouch:.36,lean:.28,twist:.52,lL:-.4,lR:.3,look:.1}],
  [1.02,{aR:-1.57,aRz:.75,aRf:0,aL:-.2,aLz:-.3,aLf:-.3,crouch:.3,lean:.32,twist:-.55,lL:-.5,lR:.4,look:0},'out'],[1.6,{aR:-1.5,aRz:.8,aRf:0,crouch:.28,lean:.3,twist:-.5}],[2.1,REST]],{hold:.05,rate:40});
 K.at(.5,()=>{if(me.o===o0)gleam(K,me,'bR')});K.at(.85,()=>{if(me.o===o0)K.ring(K.chest(me),STEEL2,.4,.15,.5)});
 // the dash itself travels (never a teleport): five frames along a curve that passes BESIDE the target (the blade crosses its
 // chest on the way by), leaving an afterimage on each frame
 K.at(1.0,()=>{if(me.o!==o0)return;after(K,me,.25,.5,.35);K.dust(me.pos,4,.2,0x5a5a62,.6);const a0=me.pos.clone(),lat=K.V(f.z,0,-f.x),mid=foe.pos.clone().addScaledVector(lat,.75).setY(0);
  K.add(K.group(),(e)=>{if(me.o!==o0)return false;const u=Math.min(1,e.t/.08),v=1-u;me.pos.set(v*v*a0.x+2*v*u*mid.x+u*u*past.x,0,v*v*a0.z+2*v*u*mid.z+u*u*past.z);me.o.position.copy(me.pos);me.vel.set(0,0,0);if(u<1)after(K,me,.22,.4,.35);return u<1});
  const p=K.chest(foe);cutLine(K,p.clone().addScaledVector(f,-.1),K.V(f.z,0,-f.x),1.6,.45);streaks(K,p,f,6,0xe8ecf4,1.4)});
 K.at(1.47,()=>{if(me.o!==o0)return;const p=K.chest(foe);K.impact(.2,3.4);bloodBurst(K,p,18);K.knock(foe,.6,.3,.3);K.pose(foe,{crouch:.45,lean:.4},.6);K.lamp(0xd8e4ff,(e)=>e.t<.6&&[p,Math.max(0,.4-e.t*.7)],.4)});
 // back home in one leap clean OVER the target's head (never back through its body)
 K.at(1.9,()=>{if(me.o!==o0)return;me.flags.hold=0;K.hop(me,home,0,.7,(foe.h||1.8)+.9)});return 1.47};

// Quick Draw (the card: Katana Man lunging, blade low): one fast step in and a single rising diagonal cut from the
// left hip to over the right shoulder, the blade's edge flashing, then he snaps back
MV.katana_draw=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,1.1);kmHold(K,me,1.3);moveTo(K,me,sp,.05,.16,1.0);
 swing(K,me,[[0,REST],[.14,{aR:-.3,aRz:-.8,aRf:-1.0,crouch:.25,lean:.2,twist:.45}],[.26,{aR:-2.5,aRz:.7,aRf:-.1,crouch:.1,lean:.1,twist:-.45},'out'],[.55,{aR:-2.3,aRz:.7,aRf:-.2,twist:-.3}],[.9,REST]],{hold:.05,rate:42});
 K.at(.23,()=>{if(me.o!==o0)return;const p=K.chest(foe);S3.jw.slash(K,p,f,-.9,0xe8ecf4,1.6,.22,.05);bloodBurst(K,p,8,f);K.impact(.08,1.8);K.knock(foe,.9,.3,.2)});K.hop(me,me.home,1.0,.32,.4);return .23};

// Yakuza Goons (the card: the Yakuza men in dark suits, pistols out): three of his men - a green work jacket, a dark suit with the shirt open, a dark sweater - run in
// from behind him, plant their feet in a line, raise their pistols two-handed and fire - one after another - then run off
function goonBuild(K,v){const hair=[0x1a1a1c,0x2a2420,0x22201e][v%3],top=[0x4a5440,0x18181c,0x2a2626][v%3];const {g,b}=person(K,{top,pants:0x1e1e22,sleeve:top,cuff:top,hand:0xe8c8a8,skin:0xe8c8a8,shoe:0x0e0e10,hip:.82,legH:.78,neck:.66,eye:0x2a1a12,brow:hair,browTilt:-.15,mouth:0x7a4a3a});
 b.body.add(K.box(.12,.3,.02,v===1?SHIRT:v===0?0x2a2a2a:top,0,.44,.113));if(v===1)for(const sd of [-1,1]){const l=K.box(.07,.3,.02,0x22222a,sd*.08,.42,.12);l.rotation.z=sd*.3;b.body.add(l)}b.head.add(K.box(.04,.012,.02,0xa06a5a,.06,.2,.142));
 b.head.add(v===2?K.box(.29,.05,.27,hair,0,.31,-.01):K.box(.3,.09,.28,hair,0,.32,-.01),K.box(.3,.14,.06,hair,0,.23,-.13));if(v===1)b.head.add(K.box(.31,.06,.29,hair,0,.36,0));for(const sd of [-1,1])b.head.add(K.box(.03,.12,.22,hair,sd*.146,.25,-.03));
 b.gun=K.group(K.box(.04,.08,.04,0x1a1a1c,0,-.02,0),K.box(.035,.04,.18,0x2a2a2e,0,.03,.07));b.gun.position.y=-.38;b.aRf.add(b.gun);g.userData.b=b;return g}
for(let v=0;v<3;v++)F['goon'+v]={height:1.78,build:K=>goonBuild(K,v)};
MV.katana_goons=(K,me,foe)=>{const f=fwd(K,me),ns=[];kmHold(K,me,.4);K.pose(me,{aL:-1.4,aLz:.4,aLf:-.6,look:-.1},.8);
 for(let i=0;i<3;i++){const ent=FR(K,me,3+i*.5,-1.2-i*.2),spot=FR(K,me,1.0+i*.75,.4+(i%2)*.25);K.at(i*.12,()=>{const n=enter(K,'goon'+i,ent,spot,0,.5,22);n.full=true;ns[i]=n;
  K.at(.55,()=>{if(!n.o.parent)return;face(n,K.chest(foe));n.pose={aR:-1.57,aRz:-.25,aRf:0,aL:-1.45,aLz:.35,aLf:-.35,lean:.05,lL:-.2,lR:.15}})})}
 for(let i=0;i<3;i++)K.at(.95+i*.22,()=>{const n=ns[i];if(!n||!n.o.parent)return;n.o.updateMatrixWorld(true);const m=n.b.gun.localToWorld(K.V(0,.03,.2));const fl=glowBox(K,.08,.08,.08,0xffd890);fl.position.copy(m);K.add(fl,(e)=>{fl.material.opacity=.9*(1-e.t/.1);return e.t<.1});
  n.pose={...n.pose,aR:-1.75,aL:-1.6};K.at(.08,()=>{if(n.o.parent)n.pose={...n.pose,aR:-1.57,aL:-1.45}});const tg=K.chest(foe).add(K.V(0,(Math.random()-.5)*.3,0));const tr=fxBox(K,.025,.025,.35,0xffe8a0,.9);tr.position.copy(m);tr.lookAt(tg);
  K.add(tr,(e)=>{tr.position.lerpVectors(m,tg,clamp01(e.t/.08));return e.t<.08});K.at(.08,()=>{K.impact(.04,1);bloodBurst(K,tg,4);K.knock(foe,.25,.05)})});
 for(let i=0;i<3;i++)K.at(1.75+i*.08,()=>{const n=ns[i];if(!n||!n.o.parent)return;n.pose={...REST};const a=n.o.position.clone().setY(0),b2=a.clone().add(K.V(3.2,0,0)).addScaledVector(f,-1.4);bye(K,n,a,b2,0,.7)});return 1.03};

// Katana Devil Form (the card: Katana Man yanking his cord): he hooks the starter cord at his chest and rips it out; the
// blades tear further out of his arms and head with a scream of steel, sparks spray off them, and he drops into a
// ready crouch, faster now
MV.katana_cord=(K,me)=>{const o0=me.o;kmHold(K,me,1.4);
 swing(K,me,[[0,REST],[.22,{aR:-1.3,aRz:-.7,aRf:-1.8,look:.25,lean:.1,crouch:.1}],[.4,{aR:-.9,aRz:.6,aRf:-.1,look:-.2,lean:-.12},'out'],[.75,{aR:-.7,aRz:.9,aRf:-.3,aL:-.7,aLz:-.9,aLf:-.3,look:-.35,lean:-.15,crouch:.15}],[1.2,REST]],{hold:.05,rate:30});
 K.at(.4,()=>{if(me.o!==o0)return;K.impact(.06,1.4);bloodBurst(K,K.chest(me),8);for(const k of ['bR','bL','hb']){const s=me.b[k];if(!s)continue;const s0=s.scale.y;K.add(K.group(),(e)=>{if(me.o!==o0)return false;s.scale.y=s0*(1+.25*Math.sin(clamp01(e.t/.3)*Math.PI));return e.t<.3});K.at(.05,()=>{if(me.o===o0)sawSparks(K,tipOf(K,me,k==='hb'?'bR':k,.5))})}
  K.aura(me,.8,.3,0xa8b4c8,0xe8f0ff);K.ring(K.chest(me),STEEL2,.7,.25,.6)});return .4};

// Iaido (story, once at 30% health: his draw cuts through the hero's smallest item): he drops into the iaido stance and holds it,
// still as stone; a cold wind circles him and the rain bends away, and the gleam runs down both blades
S3.hooks=S3.hooks||{};S3.hooks.iaido=(K,me)=>{if(!me||!me.b)return;const o0=me.o;K.pose(me,{aR:-.4,aRz:-.85,aRf:-1.3,aL:-.5,aLz:.3,aLf:-1.2,crouch:.34,lean:.25,twist:.5,lL:-.4,lR:.3},1.5);
 K.at(.2,()=>{if(me.o!==o0)return;gleam(K,me,'bR');gleam(K,me,'bL')});K.flatRing(me.pos.clone().setY(.08),0xc8d4e8,2.6,.8,.5);
 for(let i=0;i<16;i++)K.at(i*.05,()=>{if(me.o!==o0)return;const a=i*.8,s=fxBox(K,.02,.02,.5,0xe8ecf4,.6);K.add(s,(e)=>{const aa=a+e.t*6,r=1.1-e.t*.4;s.position.copy(me.pos).add(K.V(Math.cos(aa)*r,.3+e.t*1.2,Math.sin(aa)*r));s.rotation.y=-aa;s.material.opacity=.6*(1-e.t/.5);return e.t<.5})});
 K.lamp(0xc8d8ff,(e)=>e.t<1.5&&[K.chest(me),e.t<.3?e.t/.3*.3:Math.max(0,.3-(e.t-.3)*.25)],.4)};
MV.iaido=(K,me)=>{S3.hooks.iaido(K,me);return .3};

// win: he stands tall, blades lowered to the sides, and throws his head back in a long grinning laugh
S3.wins=S3.wins||{};S3.wins.katana=(K,me)=>{K.pose(me,{aR:-.2,aRz:.5,aRf:-.1,aL:-.2,aLz:-.5,aLf:-.1,look:-.45,lean:-.12});K.add(K.group(),(e)=>{if(!me.b||!me.b.head)return false;me.b.head.rotation.z=Math.sin(e.t*16)*.04;return e.t<3})};

// ---------- ground: a Tokyo side street at night in the rain, by the railway ----------
// wet asphalt with lane lines and a zebra crossing, kerbs and pavements, a convenience store glowing on the corner,
// vending machines, utility poles strung with sagging wires, a parked car, a stopped commuter train on the embankment
// behind, flat-fronted apartment blocks with lit windows; rain, puddle rings, the store light and a blinking signal
G.rainstreet=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x222838);K.sun(0xb8c4e8,.85,[-4,8,-3]);K.hemi(0x7a84a8,0x2a2a34,1.15);
 const far=new T.Mesh(new T.PlaneGeometry(90,90),K.M(0x26282e));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);
 K.world(K.box(24,.6,30,0x2e3036,7.5,-.3,6.5));K.world(K.box(5.6,.04,30,0x34363c,0,.02,6.5));
 // lane markings and a zebra crossing (each stripe its own slab, a hair above the asphalt)
 for(let z=-6.5;z<20;z+=1.6)if(z<3||z>6)K.world(K.box(.12,.012,.8,0xd8d8d0,0,.045,z));for(let i=0;i<7;i++)K.world(K.box(.36,.012,1.6,0xe0e0d8,-2.1+i*.7,.046,4.9));
 for(const sd of [-1,1])K.world(K.box(.1,.012,30,0xd8c050,sd*2.55,.045,6.5));
 // pavements and kerbs
 for(const s of [-1,1]){K.world(K.box(1.4,.16,30,0x4a4c54,s*3.5,.08,6.5));K.world(K.box(.12,.18,30,0x5e6068,s*2.8,.09,6.5));for(let z=-8.4;z<14;z+=.5)K.world(K.box(1.38,.012,.02,0x3a3c44,s*3.5,.165,z))}
 // apartment blocks and shops along the back (-x) side, each with its own windows, balconies and signs
 const glows=[];const bld=(x,z,w,d,h,c,store)=>{const g=K.group();g.position.set(x,0,z);g.add(K.box(w,h,d,c,0,h/2,0),K.box(w+.1,.14,d+.1,0x2a2a30,0,h,0));
  for(let fl=store?1:0;fl<Math.floor(h/3);fl++){const y=1.6+fl*3;g.add(K.box(.08,.06,d+.3,0x5a5c64,w/2+.15,y-1.0,0),K.box(.6,.9,.08,0x5a5c64,w/2+.42,y-.6,-.3));for(let i=0;i<Math.max(1,Math.floor(d/1.6));i++){const wz=-d/2+.8+i*1.6;g.add(K.box(.03,1.1,.9,0x1a1c24,w/2+.012,y,wz));if(r()<.55){const l=K.box(.02,1.0,.8,[0xf0d890,0xe8e0c0,0xd8e8f0][Math.floor(r()*3)],w/2+.03,y,wz);g.add(l)}}}
  K.world(g);return g};
 bld(-5.6,-4.4,2.6,4.2,9.2,0x5a5864);bld(-5.6,0,2.6,4.4,6.4,0x6a6670,true);bld(-5.6,4.6,2.6,4.6,12.4,0x4e5260);bld(-5.6,9.6,2.6,5,7.4,0x5c5e6a);bld(-5.6,15,2.6,5,10,0x55525e);
 // the near side: a block wall along the railway land with a mesh fence on top, weeds at its foot, stacked beer crates
 K.world(K.box(.22,1,28,0x565860,4.75,.5,7),K.box(.3,.08,28,0x6a6c74,4.75,1.03,7));{const c=[];for(let z=-6.8;z<14;z+=1.4)c.push([.06,1.1,.06,0x7a7e88,4.75,1.6,z]);for(let y=0;y<4;y++)c.push([.03,.045,21,0x6a6e78,4.75,1.25+y*.28,3.7]);for(let i=0;i<30;i++)c.push([.05,.2+r()*.25,.05,[0x3a5a44,0x2e4a3a][i%2],4.5+r()*.12,.26,-6.5+r()*20,r()*3,(r()-.5)*.4]);K.scatter(c)}
 for(const [y,z,c] of [[.32,-3.6,0xc8a030],[.62,-3.6,0xc8a030],[.32,-4.15,0x3a6a9a],[.92,-3.58,0x3a6a9a]])K.world(K.box(.42,.28,.5,c,3.95,y,z),K.box(.34,.05,.42,0x20232a,3.95,y+.13,z));
 // the convenience store front (glass, white light pouring out, a coloured band over the door)
 {const g=K.group();g.position.set(-4.27,0,0);K.world(g);g.add(K.box(.04,2.4,4.2,0xc8e8f0,0,1.2,0),K.box(.06,.3,4.3,0x2a9a5a,0,2.55,0),K.box(.062,.1,4.3,0x2a6ab8,0,2.4,0),K.box(.05,2.3,.05,0x8a8c94,.01,1.15,-.7),K.box(.05,2.3,.05,0x8a8c94,.01,1.15,.7));
  for(let i=0;i<4;i++)g.add(K.box(.3,.9,.6,[0xe8a040,0x5aa8e8,0xe86a8a,0x8ad870][i],-.35,.55,-1.6+i*1.05));const gl=new T.Mesh(new T.PlaneGeometry(4.2,2.4),K.BM(0xe8f8ff,.18));gl.rotation.y=Math.PI/2;gl.position.set(.06,1.2,0);gl.castShadow=false;g.add(gl);glows.push(gl);
  const pool=new T.Mesh(new T.PlaneGeometry(1.6,4.4),K.BM(0xe8f8ff,.12));pool.rotation.x=-Math.PI/2;pool.position.set(.95,.2,0);pool.castShadow=false;g.add(pool);glows.push(pool)}
 // vending machines by the store
 for(const [z,c] of [[2.6,0xd83a3a],[3.35,0x3a6ad8]]){K.world(K.box(.7,1.8,.7,c,-3.95,.98,z));K.world(K.box(.02,1.0,.5,0xe8f0f8,-3.59,1.2,z));K.world(K.box(.02,.2,.5,0x1a1a1e,-3.59,.35,z));for(let i=0;i<3;i++)K.world(K.box(.03,.12,.08,[0xe8c040,0x8ad8e8,0xe86a6a][i],-3.585,1.5,z-.15+i*.15))}
 // utility poles with crossarms and sagging wires
 const poles=[[-3.3,-6.2],[-3.3,.4],[-3.3,7],[-3.3,13.6]];for(const [x,z] of poles){K.world(K.cyl(.11,.14,7.4,0x6a6a70,x,3.7,z,7));K.world(K.box(.12,.12,1.4,0x4a4a50,x,6.8,z));K.world(K.box(.1,.1,1.0,0x4a4a50,x,6.3,z));K.world(K.cyl(.18,.18,.5,0x5a5a60,x+.2,5.6,z,8))}
 for(const y of [6.85,6.35])for(let i=0;i<3;i++){const [x,z0]=poles[i],z1=poles[i+1][1];for(let k=0;k<8;k++){const u=k/8,u2=(k+1)/8,y1=y-Math.sin(u*Math.PI)*.4,y2=y-Math.sin(u2*Math.PI)*.4;const s=K.box(.03,.03,Math.hypot(z1-z0,0)/8+.01,0x1a1a1e,x,(y1+y2)/2,z0+(z1-z0)*(u+u2)/2);s.rotation.x=Math.atan2(y2-y1,(z1-z0)/8)*-1;K.world(s)}}
 // street lamps (tall, curved arms over the street)
 for(const [x,z] of [[-3.2,-3.1],[-3.2,3.1]]){K.world(K.cyl(.06,.08,5.8,0x3a3a40,x,2.9,z,6));K.world(K.box(1.2,.08,.08,0x3a3a40,x+.6,5.8,z));K.world(K.box(.5,.1,.24,0x2a2a2e,x+1.2,5.72,z));K.world(K.box(.4,.03,.18,0xfff0c8,x+1.2,5.66,z));
  const gl=new T.Mesh(new T.ConeGeometry(1.4,5.6,12,1,true),K.BM(0xfff0c8,.06));gl.position.set(x+1.2,2.9,z);gl.castShadow=false;K.world(gl);glows.push(gl)}
 // a parked car at the far kerb (life size: ~4.3 x 1.7 x 1.45)
 {const g=K.group();g.position.set(2.0,0,-5.9);g.userData.tag="car";K.world(g);g.add(K.box(1.7,.62,4.3,0x8a1e22,0,.55,0),K.box(1.5,.5,2.2,0x7a1a1e,0,1.1,-.2),K.box(1.52,.4,.02,0x2a3a4a,0,1.12,.91),K.box(1.52,.4,.02,0x2a3a4a,0,1.12,-1.31),K.box(1.512,.36,1.8,0x2a3a4a,0,1.12,-.2));
  for(const [x,z] of [[-.78,1.35],[.78,1.35],[-.78,-1.35],[.78,-1.35]])g.add(K.cyl(.32,.32,.22,0x141416,x,.32,z,10).rotateZ(Math.PI/2));for(const sd of [-1,1])g.add(K.box(.3,.12,.02,0xfff0d0,sd*.55,.66,2.16),K.box(.3,.1,.02,0xd82020,sd*.6,.7,-2.16))}
 // the embankment and the stopped commuter train behind the far buildings (-z), its windows lit
 K.world(K.box(40,1.6,3.4,0x3a3a40,-4,.8,-10.4));for(let x=-22;x<16;x+=1.1)K.world(K.box(.2,.08,2.4,0x4a3a2e,x,1.64,-10.4));for(const z of [-11,-9.8])K.world(K.box(40,.1,.1,0x8a8c94,-4,1.72,z));
 for(let c=0;c<3;c++){const x=-14+c*9.4;const g=K.group();g.position.set(x,1.7,-10.4);K.world(g);g.add(K.box(9,3,2.9,0xc8ccd4,0,1.7,0),K.box(9.02,.3,2.92,0x2a8a4a,0,1.0,0),K.box(9.02,.12,2.92,0x2a8a4a,0,2.7,0));
  for(let i=0;i<6;i++){const wx=-3.8+i*1.5;g.add(K.box(1.1,.8,.02,0x1a1c24,wx,2.0,1.46));if(i%2===0||r()<.5)g.add(K.box(1.0,.7,.02,0xe8e8c8,wx,2.0,1.47))}g.add(K.box(.04,.04,9,0x4a4a50,0,3.4,.6))}
 // far skyline (flat, darker with distance) and a red aviation light blinking on top
 for(let i=0;i<10;i++){const x=-26+i*5.4+r()*2,h=10+r()*12;K.world(K.box(4.2,h,3,[0x262a38,0x2a2e3e,0x22263a][i%3],x,h/2,-18-r()*4));for(let k=0;k<4;k++)if(r()<.6)K.world(K.box(.5,.5,.02,0xe8d890,x-1.5+r()*3,2+r()*(h-3),-16.4))}
 const blink=glowBox(K,.3,.3,.3,0xff3030,-6,20.6,-19);K.world(blink);
 // puddles, a manhole cover, kerbside litter
 const pud=[[-1.4,-2.8,.6],[1.2,2.4,.75],[-.9,-6.6,.5],[-1.8,4.4,.55],[-.2,6.2,.42],[.6,-.6,.4]];for(const [x,z,s] of pud){const p=new T.Mesh(new T.CircleGeometry(s,16),K.M(0x3a4458));p.rotation.x=-Math.PI/2;p.scale.y=.7;p.position.set(x,.06,z);K.world(p)}
 {const m=new T.Mesh(new T.CircleGeometry(.4,14),K.M(0x2a2a2e));m.rotation.x=-Math.PI/2;m.position.set(-.9,.05,1.6);K.world(m)}for(const [x,z] of [[2.9,-1.6],[-2.95,5.6]])K.world(K.box(.2,.1,.14,0xe8e8e0,x,.21,z));
 // ambient: rain, puddle rings, the store and lamp light breathing, the red light blinking
 {const rain=K.group();const geo=new T.BoxGeometry(.015,.45,.015),mat=K.BM(0xb8c4e0,.35);for(let c=0;c<2;c++){const m=new T.InstancedMesh(geo,mat,170),o=new T.Object3D();for(let i=0;i<170;i++){o.position.set((r()-.5)*16,r()*10,(r()-.5)*16);o.rotation.z=.08;o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.position.y=c*10;rain.add(m)}
  K.ambient(rain,(t)=>{rain.children.forEach((m,c)=>{m.position.y=((c*10-t*10)%20+20)%20-6})})}
 {const rg=K.group();const R=[];for(let i=0;i<12;i++){const m=new T.Mesh(new T.RingGeometry(.06,.09,12),K.BM(0xc8d4ec,.6));m.rotation.x=-Math.PI/2;m.castShadow=false;rg.add(m);R.push({m,o:i/12,p:pud[i%pud.length],a:r()*6,d:r()})}
  K.ambient(rg,(t)=>{for(const q of R){const k=(t*.9+q.o)%1;const [x,z,s]=q.p;q.m.position.set(x+Math.cos(q.a+Math.floor(t*.9+q.o))*s*q.d*.6,.07,z+Math.sin(q.a+Math.floor(t*.9+q.o))*s*q.d*.4);q.m.scale.setScalar(.5+k*2.2);q.m.material.opacity=.6*(1-k)}})}
 {const lg=K.group();K.ambient(lg,(t)=>{glows.forEach((g,i)=>{g.material.opacity=(i<2?.15:.06)+Math.sin(t*1.1+i)*.02});blink.material.opacity=Math.sin(t*2.4)>0?.95:.1})}};
S3.groundFor=Object.assign(S3.groundFor||{},{'Katana Man':'rainstreet'});

S3.meta=Object.assign(S3.meta||{},{katana_iai:{d:1.47,len:2.4,k:'big'},katana_draw:{d:.23,len:1.3},katana_goons:{d:1.03,len:2.6},katana_cord:{d:.4,len:1.4,k:'quick'},iaido:{d:.3,len:1.5}});
})();
