// Tomura Shigaraki (My Hero Academia), with the villains under him in the game: the Nomu (rank 1) and Himiko Toga
// (rank 2). Shigaraki fights in the ruins of Deika City after his Decay swallowed it, the Nomu on the central plaza
// of the USJ (the first attack), Toga at the forest training camp (her first fight with Ochaco and Tsuyu).
// Shigaraki (anime): thin and pale, dry cracked skin round his eyes and mouth; messy pale blue-grey hair; red eyes; a
// black long-sleeved shirt and black trousers, red trainers; severed hands clinging to him - "Father" over his face,
// others gripping his arms and neck. Decay: all five fingers touch, and whatever he touches crumbles to dust, the
// decay racing out along the ground and tearing it apart (the card: the city breaking into floating rubble). Nomu
// Army: High-End Nomu with bare brains and yellow eyes. All For One: his master's power through him - the masked man
// in black behind him, the arm swelling into a mass of quirks and a blast of air. League of Villains: Dabi (stitched
// skin, blue flames), Toga, Twice. Crumbling Touch: his hand closes on the enemy and their guard turns to dust.
// Nomu (USJ): black skin, a bare brain on top of its head, a beak of teeth, round staring eyes, huge; Shock
// Absorption (punches sink into it and ripple away), Super Regeneration (a lost arm grows back).
// Toga: blonde hair in two messy buns, yellow cat eyes, fangs, a beige cardigan over a sailor uniform, a mouth mask
// with blood tubes, a knife; Blood Drain (a syringe in the enemy, blood running up the tube); Transform (sludge
// over her and she takes the enemy's own shape). No text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fr||!S3.dn||!S3.jw||!S3.zk)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;const {REST,punchKeys}=S3.dk;const {person,cap,healGlow,after}=S3.sai;
const {glowBox}=S3.jw;const {beside,runTo}=S3.dn;const {surfOf,shell,flush,bake}=S3.zk;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
let SEED=17;const rnd=()=>{SEED=(SEED*16807)%2147483647;return SEED/2147483647};

// ---------------- Shigaraki ----------------
const SSK=0xe8e2dc,SHR=0xb8c8d0,SHR2=0x9aacb6,SHR3=0xd0dce2,SBK=0x1a1a1e,HND=0xd8d0c8;
// a severed hand: palm, four fingers and a thumb, ~same size as his own
function hand(K,col=HND){const g=K.group();g.add(K.box(.1,.11,.04,col,0,0,0));for(let i=0;i<4;i++)g.add(K.box(.022,.1,.03,col,-.036+i*.024,-.1,0));const th=K.box(.024,.07,.03,col,.06,-.03,0);th.rotation.z=.6;g.add(th);return g}
F.shig={height:1.75,build:K=>{const {g,b}=person(K,{top:SBK,pants:SBK,sleeve:SBK,cuff:SBK,hand:SSK,skin:SSK,shoe:0xc82a2a,hip:.88,legH:.84,neck:.72,eye:0xd81a1a,eh:.03,brow:SHR2,mouth:0xb08a88,mw:.06,bw:.3,bd:.18});
 // dry cracked skin round the eyes and lips
 for(const sd of [-1,1])b.head.add(K.box(.07,.012,.012,0xb8a8a0,sd*.065,.135,.137),K.box(.012,.05,.012,0xb8a8a0,sd*.1,.15,.137));b.head.add(K.box(.07,.012,.013,0xa08080,0,.06,.138));
 // Father: the hand over his face, fingers spread over his eyes, holding on by the thumb under his jaw
 const fa=hand(K);fa.position.set(.01,.2,.16);fa.rotation.set(0,0,Math.PI);b.head.add(fa);
 // hands clinging to his shoulders, forearms and throat
 for(const [p,x,y,z,rx,rz] of [[b.body,.15,.58,.02,0,.4],[b.body,-.16,.57,-.02,0,-.5],[b.aRf,0,-.15,.1,-1.57,0],[b.aLf,0,-.12,.1,-1.57,0],[b.body,0,.58,.12,0,0]]){const h=hand(K);h.position.set(x,y,z);h.rotation.set(rx,0,rz);p.add(h)}
 // messy pale blue-grey hair, long and uneven, falling over the forehead and down his neck
 const H=K.group(cap(K,SHR,1.07,.3));for(let i=0;i<14;i++){const a=-2.4+i/13*4.8,sx=Math.sin(a),cz=-Math.cos(a);const L=.12+((i*7)%4)*.06;H.add(strand(K,i%3?SHR:i%2?SHR2:SHR3,[[sx*.13,.3,cz*.1],[sx*.18,.18,cz*.15],[sx*.2+.02*Math.sin(i),.02,cz*.16],[sx*.2,-L,cz*.15]],.055,.016))}
 for(const x of [-.09,-.03,.04,.09])H.add(strand(K,SHR3,[[x,.36,.1],[x*1.2,.3,.155],[x*1.3+.01,.22,.158]],.04,.012));b.head.add(H);b.hair=H;g.userData.b=b;return g}};
// decay: cracks race out over the ground from a point, the ground breaks into slabs that tilt, lift and crumble to dust
function decayAt(K,p,R=3,slabs=14,t0=0){K.at(t0,()=>{for(let i=0;i<10;i++){const a=i/10*6.28+Math.random()*.3,L=R*(.6+Math.random()*.4);const cr=fxBox(K,.06,.02,1,0x2a2420,.95);cr.castShadow=false;
  K.add(cr,(e)=>{const k=ease(clamp01(e.t/.4));cr.scale.z=Math.max(.01,L*k);cr.position.copy(p).add(K.V(Math.cos(a)*L*k/2,.03,Math.sin(a)*L*k/2));cr.rotation.y=-a+Math.PI/2;cr.material.opacity=.95*(1-clamp01((e.t-1.2)/.4));return e.t<1.6})}
 for(let i=0;i<slabs;i++){const a=Math.random()*6.28,r=.5+Math.random()*(R-.5),w=.35+Math.random()*.4;const s=fxBox(K,w,.12,w*.8,[0x6a645c,0x7a746a,0x5a554e][i%3],1);s.castShadow=false;const at=p.clone().add(K.V(Math.cos(a)*r,0,Math.sin(a)*r));s.position.copy(at).setY(.05);const d0=r/R*.4,up=.3+Math.random()*1.2,sp=Math.random()*2;
  K.add(s,(e)=>{const t=e.t-d0;if(t<0)return true;const k=ease(clamp01(t/.5));s.position.y=.05+up*k;s.rotation.set(sp*k*.6,sp*k,sp*k*.4);const c=clamp01((t-.6)/.4);s.scale.setScalar(Math.max(.01,1-c));if(c>0&&Math.random()<.3){K.dust(s.position,1,.15,0x8a8278,.3)}return t<1.0})}
 K.dust(p,8,.35,0x8a8278,R*.6)})}
// Decay (the card: the city torn apart into rubble around him): he crouches and lays all five fingers on the ground;
// decay races out across it toward the enemy, the ground splitting into slabs that lift and crumble, and the
// enemy's own skin cracks where it reaches them
MV.decay=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.7);
 swing(K,me,[[0,REST],[.25,{crouch:.55,lean:.55,aR:-.9,aRz:.1,aRf:-.2,look:.3,aL:-.3,aLz:-.2}],[1.2,{crouch:.55,lean:.55,aR:-.9,aRz:.1,aRf:-.2,look:.25,aL:-.3,aLz:-.2}],[1.5,REST]],{hold:.05,rate:16});
 K.at(.35,()=>{if(me.o!==o0)return;const h=K.hand(me,'aR').setY(.02);K.flatRing(h,0x3a302a,.8,.3,.6);decayAt(K,h,1.5,8,0);
  // the decay front runs along the ground to the enemy
  const a=h.clone(),c=foe.pos.clone().setY(.02),n=6;for(let i=1;i<=n;i++)decayAt(K,a.clone().lerp(c,i/n),.9+i*.12,5,i*.07)});
 K.at(.85,()=>{decayAt(K,foe.pos.clone(),2.2,14,0);K.knock(foe,.1,.25,0);K.impact(.12,2.6);K.flag(foe,'hold',.6);
  const p=K.chest(foe);for(let i=0;i<10;i++){const s=fxBox(K,.08,.08,.08,0x8a8278,1);s.castShadow=false;s.position.copy(p).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.8,(Math.random()-.5)*.4));const v=K.V(Math.random()-.5,.6+Math.random(),Math.random()-.5);K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.scale.setScalar(Math.max(.01,1-e.t/.8));return e.t<.8})}});return .85};
// a High-End Nomu: towering, black muscle, a bare brain bulging from the top of its head, yellow glowing eyes and a
// grill of teeth, long arms
function nomuHE(K,s=1){const g=K.group(),c=0x24203a,c2=0x302a4a,B=0xe8a0a8;
 const body=K.group();body.position.y=1.3*s;g.add(body);body.add(K.box(.75*s,.8*s,.45*s,c,0,.2*s,0),K.box(.6*s,.4*s,.4*s,c2,0,-.35*s,0),K.box(.95*s,.25*s,.45*s,c,0,.55*s,0));
 const hd=K.group();hd.position.set(0,.95*s,.08*s);body.add(hd);hd.add(K.box(.42*s,.35*s,.38*s,c,0,0,0),K.box(.4*s,.24*s,.34*s,B,0,.27*s,-.02*s));for(let i=0;i<4;i++)hd.add(K.box(.42*s,.03*s,.02*s,0xc87884,0,.2*s+i*.05*s,.15*s));
 for(const sd of [-1,1])hd.add(glowBox(K,.1*s,.06*s,.02,0xf0e040,sd*.1*s,.04*s,.2*s,.95));hd.add(K.box(.3*s,.08*s,.02,0xe8e4d8,0,-.1*s,.2*s));
 const arms=[];for(const sd of [-1,1]){const a=K.group();a.position.set(sd*.5*s,.55*s,0);body.add(a);a.add(K.box(.24*s,.75*s,.26*s,c,0,-.35*s,0),K.box(.28*s,.25*s,.3*s,c2,0,-.85*s,.02*s));arms.push(a)}
 const legs=[];for(const sd of [-1,1]){const l=K.group();l.position.set(sd*.2*s,.85*s-.85*s+.0,0);l.position.y=.85*s;g.add(l);l.add(K.box(.26*s,.85*s,.28*s,c,0,-.42*s,0));legs.push(l)}
 g.traverse(m=>{if(m.isMesh)m.castShadow=true});g.userData={body,hd,arms,legs};return g}
// Nomu Army (the card: High-End Nomu crowding in, brains bare, eyes lit): he lifts a hand and black warp gates open
// beside the enemy; three High-End Nomu stride out of them and hammer the enemy one after another, then step back
// through the gates
function warpGate(K,p,face,life){const g=K.group();for(let i=0;i<10;i++){const m=glowBox(K,.5+Math.random()*.4,.35+Math.random()*.3,.06,i%3?0x1a0a2a:0x3a1a5a,0,0,0,.85);m.position.set((Math.random()-.5)*1.1,1.2+(Math.random()-.5)*2.0,(Math.random()-.5)*.15);g.add(m)}
 g.traverse(m=>{if(m.isMesh)m.castShadow=false});g.position.copy(p);g.rotation.y=face;K.add(g,(e)=>{const k=e.t<.25?ease(e.t/.25):e.t>life-.25?Math.max(.01,(life-e.t)/.25):1;g.scale.set(k,k,1);g.children.forEach((m,i)=>{m.position.x+=Math.sin(e.t*4+i)*.003});return e.t<life});return g}
MV.nomu_army=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,1.9);
 swing(K,me,[[0,REST],[.2,{aR:-1.3,aRz:-.2,aRf:-.4,look:.05}],[.6,{aR:-1.2,aRz:.2,aRf:-.2}],[1.5,REST]],{hold:.05,rate:16});
 const a0=Math.atan2(me.pos.z-foe.pos.z,me.pos.x-foe.pos.x);
 for(let i=0;i<3;i++){const ang=a0+(i-1)*1.1,gp=foe.pos.clone().add(K.V(Math.cos(ang)*3.2,0,Math.sin(ang)*3.2)),hit=foe.pos.clone().add(K.V(Math.cos(ang)*1.35,0,Math.sin(ang)*1.35));const t0=.25+i*.12,th=.75+i*.16;
  K.at(t0,()=>{warpGate(K,gp,Math.atan2(foe.pos.x-gp.x,foe.pos.z-gp.z),1.55-i*.1)});
  const n=nomuHE(K,1.25),{body,arms,legs}=n.userData;n.position.copy(gp);n.visible=false;
  K.at(t0+.15,()=>{n.visible=true;K.add(n,(e)=>{const t=e.t+t0+.15;const goIn=clamp01((t-t0-.15)/(th-.2-t0-.15)),back=clamp01((t-th-.3)/.35);const p=gp.clone().lerp(hit,ease(goIn)).lerp(gp,ease(back));n.position.copy(p);
    const d=back>0?gp.clone().sub(p):foe.pos.clone().sub(p);if(d.lengthSq()>1e-4)n.rotation.y=Math.atan2(d.x,d.z);const w=(goIn<1&&goIn>0)||(back>0&&back<1);legs[0].rotation.x=w?Math.sin(t*14)*.5:0;legs[1].rotation.x=-legs[0].rotation.x;
    const sw=t>th-.25&&t<th+.15?(t<th?-2.6*((t-th+.25)/.25):-2.6+2.0*((t-th)/.15)):0;arms[i%2].rotation.x=sw;body.rotation.x=t>th-.1&&t<th+.15?.25:0;n.visible=back<.98;return t<th+.7})});
  K.at(th,()=>{const p=K.chest(foe);K.impact(.12,2.6);K.knock(foe,i===2?1.2:.25,i===2?.3:.05,0);spray(K,p,0x9a1020,.8);K.dust(foe.pos,4,.3,0x6a645c,.6)})}
 return .75};
// All For One (the card: the masked man in black reaching out, his power tearing the air): his master's shape rises
// behind him, masked and black-suited; Shigaraki's right arm swells into a black mass of quirks veined in red, he
// thrusts it at the enemy and a blast of air tears across the stage; the power he takes back closes his wounds
function afoGhost(K){const {g,b}=person(K,{top:0x141416,pants:0x141416,sleeve:0x141416,cuff:0x141416,hand:0xd8d0c8,skin:0x101012,shoe:0x101012,hip:.96,legH:.92,neck:.74,eye:0x101012,brow:0x101012,mouth:0x101012,bw:.4,bd:.24});
 // the black mask with the tubes running back from it
 b.head.add(K.box(.3,.3,.28,0x0c0c0e,0,.16,0),K.box(.24,.05,.02,0x2a2a30,0,.2,.15));for(const sd of [-1,1]){const t=K.cyl(.025,.025,.3,0x3a3a40,sd*.12,.1,-.12,6);t.rotation.x=1.2;b.head.add(t)}
 b.body.add(K.box(.12,.4,.012,0xf0f0f0,0,.36,.125),K.box(.04,.3,.014,0x101012,0,.34,.13));return {g,b}}
MV.all_for_one=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.9);
 const gh=afoGhost(K);const G0=gh.g;G0.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.transparent=true;m.material.opacity=0;m.castShadow=false}});G0.scale.setScalar(1.25);G0.visible=false;
 K.at(.05,()=>{if(me.o!==o0)return;G0.visible=true;K.add(G0,(e)=>{if(me.o!==o0)return false;G0.position.copy(me.pos).addScaledVector(f,-.85).add(K.V(0,.15,0));G0.rotation.y=Math.atan2(f.x,f.z);const op=e.t<.3?e.t/.3:e.t>1.4?Math.max(0,1-(e.t-1.4)/.3):1;
   G0.traverse(m=>{if(m.isMesh)m.material.opacity=.7*op});gh.b.aR.rotation.x=-1.4*Math.min(1,e.t/.5);gh.b.aR.rotation.z=.15;return e.t<1.7});K.aura(me,1.2,.3,0x1a0a0e,0xc02030)});
 swing(K,me,[[0,REST],[.3,{aR:-.6,aRz:.5,aRf:-1.2,twist:.45,crouch:.15,lean:-.05,lL:-.2,lR:.2}],[.62,{aR:-1.55,aRz:-.05,aRf:-.05,twist:-.3,lean:.25,crouch:.2,lL:-.45,lR:.4},'snap'],[1.3,{aR:-1.5,aRz:0,aRf:-.05,twist:-.2,lean:.15}],[1.6,REST]],{hold:.05,rate:22});
 // the arm swells into a mass of black flesh veined red, spikes jutting from it
 const mass=K.group();for(let i=0;i<9;i++){const m=K.box(.16+Math.random()*.08,.22,.16+Math.random()*.08,i%3?0x141016:0x2a1018,(Math.random()-.5)*.12,-.08-i*.06,(Math.random()-.5)*.12);m.rotation.set(Math.random(),Math.random(),Math.random());mass.add(m)}
 for(let i=0;i<5;i++){const v=glowBox(K,.02,.25,.02,0xd02030,(Math.random()-.5)*.14,-.1-i*.1,.1,.9);mass.add(v);const sp=new K.T.Mesh(new K.T.ConeGeometry(.04,.22,4),K.M(0x1a1418));sp.position.set((i%2?1:-1)*.12,-.15-i*.1,0);sp.rotation.z=(i%2?-1:1)*1.2;mass.add(sp)}
 mass.traverse(m=>{if(m.isMesh)m.castShadow=false});mass.scale.setScalar(.01);
 K.at(.3,()=>{if(me.o!==o0)return;me.b.aRf.add(mass);K.add(K.group(),(e)=>{if(me.o!==o0||!mass.parent){return false}mass.scale.setScalar(Math.max(.01,e.t<.3?ease(e.t/.3)*1.3:e.t>1.05?1.3*(1-clamp01((e.t-1.05)/.25)):1.3));if(e.t>1.3){mass.parent.remove(mass);return false}return true})});
 K.at(.62,()=>{if(me.o!==o0)return;const a=K.hand(me,'aR').addScaledVector(f,.3),c=K.chest(foe);const L=a.distanceTo(c);
  for(let i=0;i<5;i++)K.at(i*.04,()=>{const r=new K.T.Mesh(new K.T.TorusGeometry(.45+i*.05,.05,4,18),new K.T.MeshBasicMaterial({color:0xf0e8e8,transparent:true,opacity:.55,depthWrite:false}));r.position.copy(a);r.lookAt(c);K.add(r,(e)=>{const k=clamp01(e.t/.2);r.position.lerpVectors(a,c,k);r.scale.setScalar(1+k*1.2);r.material.opacity=.55*(1-k*.7);return k<1})});
  K.lamp(0xd02030,(e)=>e.t<.8&&[a,.3*(1-e.t/.8)],.35)});
 K.at(.84,()=>{const c=K.chest(foe);K.impact(.24,4.4);K.knock(foe,1.7,.4,.3);K.ring(c,0xf0e8e8,1.8,.4,.6);K.dust(foe.pos,14,.45,0x6a645c,1.8);for(let i=0;i<10;i++)spray(K,c,0x9a1020,1.2)});
 healGlow(K,me,0xc02030,.9,.6);return .84};
// League of Villains (the card: Shigaraki with Dabi, Toga and the rest behind him): his league steps out beside him -
// Dabi with blue fire licking up his stitched arm, Toga with her knife, Twice in his black-and-grey suit - each in his
// own stance; a dark red glow runs over all of them, then they turn and leave the way they came
function dabi(K){const {g,b}=person(K,{top:0x1a1a2a,pants:0x2a2a30,sleeve:0x1a1a2a,cuff:0x8a4a4a,hand:0x8a4a4a,skin:0xe8d8c8,shoe:0x1a1a1a,hip:.88,legH:.84,neck:.72,eye:0x3a8ad8,brow:0x101012,mouth:0x6a3a3a});
 b.head.add(K.box(.1,.1,.012,0x6a3a3a,-.08,.06,.137),K.box(.012,.12,.013,0x9a9a9a,-.03,.08,.138));const H=K.group(cap(K,0x141416,1.07,.3));for(let i=0;i<10;i++){const a=-2.2+i/9*4.4;H.add(strand(K,0x141416,[[Math.sin(a)*.13,.3,-Math.cos(a)*.1],[Math.sin(a)*.18,.18,-Math.cos(a)*.15],[Math.sin(a)*.19,.05,-Math.cos(a)*.15]],.05,.015))}b.head.add(H);b.body.add(K.box(.36,.15,.24,0x1a1a2a,0,.56,0));return {g,b}}
function twice(K){const {g,b}=person(K,{top:0x2a2a30,pants:0x2a2a30,sleeve:0x8a8a90,cuff:0x2a2a30,hand:0x2a2a30,skin:0x1a1a1e,shoe:0x1a1a1a,hip:.88,legH:.84,neck:.72,eye:0xe8e8e8,brow:0x1a1a1e,mouth:0x1a1a1e});
 b.head.add(K.box(.3,.31,.28,0x1a1a1e,0,.16,0));for(const sd of [-1,1])b.head.add(K.box(.08,.06,.012,0xe8e8e8,sd*.065,.17,.145));b.body.add(K.box(.12,.4,.012,0x8a8a90,-.08,.32,.112),K.box(.37,.06,.225,0x5a5a60,0,.35,0));return {g,b}}
MV.league=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,1.9);
 swing(K,me,[[0,REST],[.25,{aR:-.4,aRz:.5,aRf:-.3,aL:-.4,aLz:-.5,aLf:-.3,look:-.05,lean:-.05}],[1.4,{aR:-.4,aRz:.5,aRf:-.3,aL:-.4,aLz:-.5,aLf:-.3}],[1.65,REST]],{hold:.05,rate:16});
 const mk=[dabi,(K)=>{const t=togaBuild(K);return {g:t,b:t.userData.b}},twice];
 mk.forEach((m,i)=>{const {g,b}=m(K);if(S3.addNeck)S3.addNeck(K,g);g.traverse(x=>{if(x.isMesh)x.castShadow=true});const sd=i===1?-1:1;const spot=beside(K,me,foe,.95+(i===2?.9:0)*1).addScaledVector(side,i===1?-1.9:0).addScaledVector(f,i===2?-.2:.05);
  const from=spot.clone().addScaledVector(f,-2.4);g.position.copy(from);g.visible=false;const t0=.15+i*.12;
  K.at(t0,()=>{g.visible=true;K.add(g,(e)=>{const t=e.t;const k=ease(clamp01(t/.45)),out=ease(clamp01((t-1.15)/.45));const p=from.clone().lerp(spot,k).lerp(from,out);g.position.copy(p);
    const d=out>0?from.clone().sub(spot):t<.45?spot.clone().sub(from):foe.pos.clone().sub(p);g.rotation.y=Math.atan2(d.x,d.z);const wk=(k>0&&k<1)||(out>0&&out<1);b.lL.rotation.x=wk?Math.sin(t*14)*.5:0;b.lR.rotation.x=-b.lL.rotation.x;
    if(t>.45&&t<1.15){if(i===0){b.aR.rotation.x=-1.2;b.aRf.rotation.x=-.8}else if(i===1){b.aR.rotation.x=-1.0;b.aRf.rotation.x=-.4;b.body.rotation.x=.2}else{b.aR.rotation.x=-.3;b.aR.rotation.z=.6;b.aL.rotation.x=-.3;b.aL.rotation.z=-.6}}else{b.aR.rotation.x=b.aRf.rotation.x=b.body.rotation.x=0;b.aR.rotation.z=0;b.aL.rotation.x=b.aL.rotation.z=0}
    if(i===0&&t>.5&&t<1.1&&Math.random()<.5){const fl=glowBox(K,.07,.14,.07,Math.random()<.5?0x3a8aff:0x8ad0ff,0,0,0,.9);fl.castShadow=false;b.aRf.updateMatrixWorld(true);fl.position.setFromMatrixPosition(b.aRf.matrixWorld).add(K.V((Math.random()-.5)*.15,(Math.random()-.5)*.2,(Math.random()-.5)*.15));K.add(fl,(e2)=>{fl.position.y+=.008;fl.scale.y=1-e2.t/.3;return e2.t<.3})}
    return t<1.62})})});
 K.at(.6,()=>{if(me.o===o0)K.aura(me,.9,.18,0x3a0a14,0xd04050)});return .6};
// Crumbling Touch (the card: his hand on an arm, the flesh crumbling under his fingers): he darts in and closes his
// hand on the enemy's arm, all five fingers; cracks spread from his grip and what guards them flakes away to dust
MV.shig_crumble=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.6);const to=spotBy(K,me,foe,.6);K.flag(me,'touch',1.4);runTo(K,me,to,.05,.25,1.6);
 // all five fingers close on the enemy's arm (hand IK onto the nearer elbow, following it as they flinch)
 K.at(.3,()=>{if(me.o===o0)S3.reach(me,'aR',S3.grabAt(me,foe,'elbow',null,'aR'),.75)});
 swing(K,me,[[0,REST],[.2,{aR:-.9,aRz:.3,aRf:-.6,lean:.25,crouch:.15,lL:-.4,lR:.3}],[.36,{aR:-1.35,aRz:-.15,aRf:-.3,lean:.3,crouch:.18},'snap'],[1.0,{aR:-1.35,aRz:-.15,aRf:-.3,lean:.25,crouch:.15}],[1.3,REST]],{hold:.05,rate:24});
 K.at(.38,()=>{K.flag(foe,'hold',.8);K.pose(foe,{aR:-.6,aRz:.3,aL:-.2,look:.2,lean:-.1,crouch:.1},.8);const p=K.chest(foe);
  // the guard flaking off: a pale shell round them cracking into flakes that drift down to dust
  const sh=new K.T.Mesh(new K.T.IcosahedronGeometry(1,1),new K.T.MeshBasicMaterial({color:0x9ad0ff,transparent:true,opacity:.35,depthWrite:false}));sh.position.copy(foe.pos).add(K.V(0,(foe.h||1.8)*.5,0));sh.scale.set(.6,(foe.h||1.8)*.55,.6);K.add(sh,(e)=>{sh.material.opacity=.35*(1-e.t/.25);return e.t<.25});
  for(let i=0;i<26;i++){const fl=fxBox(K,.09,.09,.02,i%2?0x9ad0ff:0x8a8278,.9);fl.castShadow=false;const a=Math.random()*6.28,y=Math.random()*(foe.h||1.8);fl.position.copy(foe.pos).add(K.V(Math.cos(a)*.55,y,Math.sin(a)*.55));const v=K.V(Math.cos(a)*.3,-.2,Math.sin(a)*.3),sp=Math.random()*6;
   K.at(i*.02,()=>K.add(fl,(e,dt)=>{v.y-=1.5*dt;fl.position.addScaledVector(v,dt);fl.rotation.x+=sp*dt;fl.rotation.y+=sp*dt;fl.material.opacity=.9*(1-e.t/.9);if(fl.position.y<.03)fl.position.y=.03;return e.t<.9}))}
  for(let i=0;i<6;i++){const cr=fxBox(K,.02,.22,.02,0x2a2420,.95);cr.castShadow=false;cr.position.copy(p).add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.4,0)).addScaledVector(f,-.14);cr.rotation.z=Math.random()*3;K.add(cr,(e)=>e.t<.7)}K.impact(.08,1.8)});
 return .38};

// ---------------- the Nomu (USJ) ----------------
const NB=0x1e1a24,NB2=0x2a2432,NBR=0xe8a8b0,NBR2=0xc8808c,NBK=0xf0e8d0;
function nomuBuild(K){SEED=21;const g=K.group(),b={};const bones=new Set(),acc=new Map();const hip=.95;b.legH=.9;
 for(const [sd,k] of [[-1,'L'],[1,'R']]){const l=K.group();l.position.set(sd*.2,hip,0);g.add(l);const th=surfOf(K,[[0,-.48],[.13,-.44],[.16,-.25],[.18,-.05],[.13,.08],[0,.1]],1,1.05);shell(K,acc,NB,th,6,9,.015);flush(K,acc,l);
  const sh=K.group();sh.position.y=-.46;l.add(sh);const sn=surfOf(K,[[0,-.46],[.1,-.42],[.12,-.22],[.12,-.04],[.1,.05],[0,.07]],1,1.05);shell(K,acc,NB,sn,5,8,.015);flush(K,acc,sh);sh.add(K.box(.18,.07,.3,0x3a3440,0,-.46,.05),K.box(.32,.04,.12,0xd8d0c0,0,.52,.12));b['l'+k]=l;b['l'+k+'k']=sh;bones.add(l).add(sh)}
 // yellow-tan trousers (torn shorts) as in the anime
 for(const k of ['lL','lR'])b[k].add(K.box(.3,.4,.34,0xd8c890,0,-.16,0));
 b.body=K.group();b.body.position.y=hip;g.add(b.body);bones.add(b.body);
 const tr=surfOf(K,[[0,-.05],[.22,-.02],[.27,.12],[.3,.28],[.38,.44],[.46,.58],[.5,.7],[.42,.8],[.22,.86],[0,.88]],1,.68,(p,u,a)=>{const c=Math.cos(a);if(c>0&&u>.2&&u<.6)p.z+=.02*Math.sin(u*40)});shell(K,acc,(u,a)=>Math.cos(a)>.4&&u>.25&&u<.55?NB2:NB,tr,12,14,.02);flush(K,acc,b.body);
 for(const [sd,k] of [[-1,'L'],[1,'R']]){const u=K.group();u.position.set(sd*.52,.72,0);b.body.add(u);const ua=surfOf(K,[[0,-.55],[.12,-.5],[.15,-.35],[.17,-.18],[.18,-.03],[.13,.1],[0,.12]],1,1.05);shell(K,acc,NB,ua,7,9,.015);flush(K,acc,u);
  const lo=K.group();lo.position.y=-.52;u.add(lo);const fa=surfOf(K,[[0,-.52],[.1,-.46],[.13,-.32],[.14,-.18],[.12,-.05],[.1,.04],[0,.06]],1.05,1);shell(K,acc,NB,fa,6,9,.015);flush(K,acc,lo);
  const hd=K.group();hd.position.y=-.55;lo.add(hd);hd.add(K.box(.2,.14,.2,NB2,0,-.04,.02));for(let i=0;i<4;i++)hd.add(K.box(.04,.14,.05,NB2,-.07+i*.047,-.16,.06));b['a'+k]=u;b['a'+k+'f']=lo;bones.add(u).add(lo).add(hd)}
 b.aL.userData.len=b.aR.userData.len=.55;
 // the head: a broad beak of a jaw full of square teeth, round staring eyes, and the bare brain bulging out on top
 b.head=K.group();b.head.position.set(0,.88,.1);b.body.add(b.head);bones.add(b.head);const nk=K.cyl(.15,.19,.16,NB,0,-.04,0,8);b.head.add(nk);b.neck=nk;
 b.head.add(K.box(.36,.22,.34,NB,0,.12,0));const br=surfOf(K,[[0,0],[.18,.02],[.21,.1],[.18,.2],[.1,.25],[0,.26]],1,1.1,(p,u,a)=>{p.y+=.015*Math.sin(a*7)*Math.sin(u*Math.PI)});shell(K,acc,(u,a)=>(Math.floor(a*3)%2)?NBR:NBR2,br,7,12,.01);const brg=K.group();brg.position.set(0,.2,-.02);b.head.add(brg);flush(K,acc,brg);bones.add(brg);
 for(const sd of [-1,1])b.head.add(K.box(.09,.09,.02,0xf0f0e8,sd*.1,.15,.172),K.box(.035,.035,.022,0x2a2010,sd*.1,.15,.174));
 b.jaw=K.group();b.jaw.position.set(0,.02,.1);b.head.add(b.jaw);bones.add(b.jaw);b.jaw.add(K.box(.4,.12,.2,NB,0,-.04,.02),K.box(.3,.03,.12,0x4a0a12,0,.02,.04));
 for(let i=0;i<7;i++){b.head.add(K.box(.04,.05,.02,NBK,-.12+i*.04,.05,.175));b.jaw.add(K.box(.04,.04,.02,NBK,-.12+i*.04,.04,.125))}
 for(const bn of bones)bake(K,bn,bones);g.scale.setScalar(1.3);g.userData.b=b;return g}
function nomuIdle(f,t,dt){const b=f.b,p=f.pose;if(!b.aR)return;const k=1-Math.exp(-10*dt);for(const [a,sd] of [['aR',1],['aL',-1]]){if(p[a]==null)b[a].rotation.x+=((-.1+Math.sin(t*1.1)*.03)-b[a].rotation.x)*k;if(p[a+'z']==null)b[a].rotation.z+=(sd*.18-b[a].rotation.z)*k;if(p[a+'f']==null)b[a+'f'].rotation.x+=(-.3-b[a+'f'].rotation.x)*k}if(b.jaw)b.jaw.rotation.x+=(((p.jaw??0)+.12)-b.jaw.rotation.x)*k}
F.nomu={height:2.5,idle:nomuIdle,build:K=>nomuBuild(K)};
// Nomu Smash (the card: the Nomu's fist driving into All Might): it lumbers in two strides and throws a huge
// right hook with all its weight; the shock bursts out round the enemy
MV.nomu_smash=(K,me,foe)=>{const f=fwd(K,me);hold(K,me,1.6);const to=spotBy(K,me,foe,1.45);runTo(K,me,to,.05,.3,1.6);
 swing(K,me,punchKeys(.3,{wind:.32,big:1,settle:.35}),{hold:.05,rate:28});K.at(.25,()=>K.pose(me,{jaw:.6},.6));
 K.at(.62,()=>{const c=K.chest(foe);K.impact(.22,4);K.knock(foe,1.6,.35,.2);K.ring(c,0xf0e8e0,1.5,.35,.6);K.dust(foe.pos,10,.4,0x6a645c,1.4);for(let i=0;i<8;i++)spray(K,c,0x9a1020,1)});return .62};
// Shock Absorption (the card: Deku's punch sinking into the Nomu's body): the enemy's blow lands on its chest and
// sinks in; the shock ripples away across its body in rings and it doesn't even step back
MV.nomu_absorb=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.4);
 swing(K,me,[[0,REST],[.2,{aR:-.3,aRz:.7,aL:-.3,aLz:-.7,lean:-.08,jaw:.3}],[1.0,{aR:-.3,aRz:.7,aL:-.3,aLz:-.7,lean:-.05,jaw:.3}],[1.25,REST]],{hold:.05,rate:16});
 K.at(.15,()=>{K.pose(foe,{aR:-1.5,aRz:-.05,aRf:-.05,lean:.25,twist:-.3},.45)});
 K.at(.4,()=>{if(me.o!==o0)return;const c=K.chest(me).addScaledVector(f,.42);K.impact(.08,1.5);
  for(let i=0;i<5;i++)K.at(i*.07,()=>{const r=new K.T.Mesh(new K.T.TorusGeometry(.15,.035,4,20),new K.T.MeshBasicMaterial({color:0xd8d0f0,transparent:true,opacity:.7,depthWrite:false}));r.position.copy(c);r.lookAt(c.clone().add(f));K.add(r,(e)=>{r.scale.setScalar(1+e.t*6);r.material.opacity=.7*(1-e.t/.45);return e.t<.45})});
  // its chest dents in where the blow lands, then swells back
  const bd=me.b.body;K.add(K.group(),(e)=>{if(me.o!==o0)return false;bd.scale.z=1-.18*Math.sin(clamp01(e.t/.5)*Math.PI);if(e.t>=.5){bd.scale.z=1;return false}return true})});return .4};
// Super Regeneration (the card: the Nomu's torn body growing back): its arm, torn away, grows straight back out of
// the stump in raw red muscle that darkens to black skin
MV.nomu_regen=(K,me)=>{const o0=me.o;hold(K,me,1.4);swing(K,me,[[0,REST],[.2,{jaw:.4,lean:-.1}],[1.0,{jaw:.2}],[1.2,REST]],{hold:.05,rate:14});
 K.at(.05,()=>{if(me.o!==o0)return;const fa=me.b.aLf;fa.scale.setScalar(.01);const red=K.group();for(let i=0;i<6;i++)red.add(K.box(.14+i*.01,.1,.14,i%2?0xb02a30:0xd84a4a,(Math.random()-.5)*.04,-.05-i*.08,(Math.random()-.5)*.04));red.scale.setScalar(.01);me.b.aL.add(red);red.position.y=-.52;
  K.add(K.group(),(e)=>{if(me.o!==o0){red.parent&&red.parent.remove(red);return false}const k=clamp01((e.t-.15)/.45);red.scale.setScalar(Math.max(.01,ease(k)*1.2));if(e.t>.6){const j=clamp01((e.t-.6)/.3);fa.scale.setScalar(Math.max(.01,j));red.scale.setScalar(Math.max(.01,1.2*(1-j)))}if(e.t>.95){fa.scale.setScalar(1);red.parent&&red.parent.remove(red);return false}return true});
  for(let i=0;i<8;i++)K.at(.2+i*.06,()=>{if(me.o!==o0)return;const s=glowBox(K,.1,.1,.1,0xe8a0a0,0,0,0,.6);s.castShadow=false;me.b.aL.updateMatrixWorld(true);s.position.setFromMatrixPosition(me.b.aL.matrixWorld).add(K.V(0,-.5,0));K.add(s,(e)=>{s.position.y+=.01;s.scale.setScalar(1+e.t*3);s.material.opacity=.6*(1-e.t/.5);return e.t<.5})})});
 healGlow(K,me,0xd84a4a,.4,.6);return .35};

// ---------------- Himiko Toga ----------------
const TSK=0xfae6d8,TH=0xf0d070,TH2=0xd8b050,TCD=0xe0cca8,TSL=0x2a3a5a;
function togaBuild(K){const {g,b}=person(K,{top:TCD,pants:TSL,sleeve:TCD,cuff:TCD,hand:TSK,skin:TSK,shoe:0x3a2a20,hip:.8,legH:.76,neck:.66,eye:0xe8b020,eh:.036,brow:TH2,browTilt:-.12,mouth:0xc04050,mw:.06,bw:.3,bd:.19});
 // the sailor uniform under the cardigan: the navy collar and red neckerchief, the pleated navy skirt
 b.body.add(K.box(.31,.06,.2,TSL,0,.55,-.005),K.box(.08,.1,.02,0xc82a3a,0,.48,.106),K.box(.34,.24,.23,TSL,0,.0,0));for(let i=0;i<5;i++)b.body.add(K.box(.02,.22,.012,0x1a2a48,-.12+i*.06,0,.118));
 // the fanged grin and the mask: a black muzzle across her mouth with blood tubes running back to the tank on her back
 b.head.add(K.box(.2,.09,.04,0x1a1a1e,0,.07,.13));for(const sd of [-1,1])b.head.add(K.box(.015,.03,.02,0xffffff,sd*.03,.04,.155));
 for(const sd of [-1,1]){const t=K.cyl(.02,.02,.32,0xb02030,sd*.14,.05,-.04,6);t.rotation.x=1.3;b.head.add(t)}b.body.add(K.box(.18,.24,.1,0x6a6a72,0,.36,-.15),K.box(.05,.18,.05,0xb02030,.05,.36,-.205));
 // messy blonde hair tied up in two buns with loose strands sticking out, and a fringe over the forehead
 const H=K.group(cap(K,TH,1.05,.3));for(const sd of [-1,1]){const bn=K.group();bn.position.set(sd*.11,.37,-.02);H.add(bn);bn.add(K.box(.12,.12,.12,TH,0,0,0));for(let i=0;i<6;i++){const s=K.box(.03,.09,.03,i%2?TH:TH2,0,0,0);const a=i/6*6.28;s.position.set(Math.cos(a)*.08,.04+Math.sin(a)*.05,Math.sin(a)*.08);s.rotation.set(Math.sin(a)*.8,0,Math.cos(a)*.8);bn.add(s)}}
 for(const x of [-.1,-.05,0,.05,.1])H.add(strand(K,x%.1?TH2:TH,[[x,.33,.1],[x*1.1,.28,.15],[x*1.15,.21,.152]],.04,.012));for(const sd of [-1,1])H.add(strand(K,TH,[[sd*.13,.28,.07],[sd*.15,.14,.08],[sd*.14,.02,.07]],.045,.014));
 b.head.add(H);b.hair=H;
 // her knife, gripped in the right hand
 const kn=K.group();kn.position.set(0,-.37,.02);kn.add(K.box(.04,.1,.04,0x2a2a2a,0,0,0),K.box(.03,.04,.2,0xd8dce4,0,-.02,.13));b.aRf.add(kn);b.knife=kn;g.userData.b=b;return g}
F.toga={height:1.57,build:K=>togaBuild(K)};
// Toga's Knives (the card: Toga lunging with a knife in each hand): she skips in low, slashes across with the knife
// in her right hand, spins and stabs with the left following, and bounds back out
MV.toga_knives=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.4);const to=spotBy(K,me,foe,1.0);runTo(K,me,to,.02,.22,1.4);
 swing(K,me,[[0,REST],[.18,{aR:-1.6,aRz:.8,aRf:-.6,crouch:.3,lean:.35,twist:.4,lL:-.5,lR:.4}],[.32,{aR:-1.3,aRz:-.6,aRf:-.1,twist:-.45,lean:.3,crouch:.25},'snap'],[.44,{aL:-1.5,aLz:.3,aLf:-.2,aR:-.6,aRz:.3,twist:.35,lean:.35},'snap'],[.62,{aL:-.4,aR:-.6,twist:0,lean:.1,crouch:.15}],[.9,REST]],{hold:.05,rate:30});
 for(const t of [.32,.44])K.at(t,()=>{const p=K.chest(foe);spray(K,p,0x9a1020,.9);K.impact(.06,1.6);K.knock(foe,t>.4?.6:.15,.03,0);
  const sl=glowBox(K,.9,.05,.03,0xffffff,0,0,0,.85);sl.castShadow=false;sl.position.copy(p).addScaledVector(f,-.25);sl.lookAt(sl.position.clone().add(K.V(-f.z,0,f.x)));sl.rotation.z=t>.4?-.6:.5;K.add(sl,(e)=>{sl.material.opacity=.85*(1-e.t/.2);return e.t<.2})});return .32};
// Blood Drain (the card: her hand on a syringe, blood running up its tube): she darts in and drives a syringe into the
// enemy's arm; blood runs up the tube into her tank, she skips away licking her lips, a little healed
MV.toga_drain=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.6);const to=spotBy(K,me,foe,1.0);runTo(K,me,to,.02,.22,1.6);
 swing(K,me,[[0,REST],[.2,{aL:-1.4,aLz:.2,aLf:-.4,crouch:.2,lean:.3,lL:-.4,lR:.3}],[.32,{aL:-1.5,aLz:-.1,aLf:-.15,lean:.35},'snap'],[.95,{aL:-1.5,aLz:-.1,aLf:-.15,lean:.3}],[1.2,{aL:-.6,aLz:-.3,aLf:-1.9,look:.1,lean:0,crouch:0}],[1.45,REST]],{hold:.05,rate:26});
 // the syringe: a clear barrel filling red, a steel needle
 const sy=K.group();const bar=glowBox(K,.07,.07,.22,0xe8f0f8,0,0,0,.6),fill=K.box(.055,.055,.2,0x9a1020,0,0,0),nd=K.box(.015,.015,.14,0xd8dce4,0,0,.17);fill.scale.z=.01;sy.add(bar,fill,nd);sy.traverse(m=>{if(m.isMesh)m.castShadow=false});sy.visible=false;
 K.at(.15,()=>{if(me.o!==o0)return;sy.visible=true;K.add(sy,(e)=>{if(me.o!==o0)return false;const h=K.hand(me,'aL');sy.position.copy(h).addScaledVector(f,.1);sy.lookAt(K.chest(foe));fill.scale.z=Math.max(.01,clamp01((e.t-.25)/.6));fill.position.z=-.1+.1*fill.scale.z;return e.t<1.05})});
 K.at(.34,()=>{K.flag(foe,'hold',.6);K.pose(foe,{look:.15,lean:-.08,aR:-.4,aRz:.3},.6);spray(K,K.chest(foe),0x9a1020,.6);K.impact(.05,1.3)});
 healGlow(K,me,0xd04060,1.1,.4);return .34};
// Transform (the card: Toga melting out of Ochaco's shape): sludge pours up over her and she takes the enemy's own
// shape - a perfect copy of them that walks up, grabs their arm and holds them still; then the copy melts away and
// Toga is herself again
MV.toga_transform=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,2.0);
 let copy=null;const sludge=(p,up)=>{for(let i=0;i<14;i++){const s=fxBox(K,.12,.12,.12,i%2?0xb8b0a0:0xd8a890,1);s.castShadow=false;const a=Math.random()*6.28;s.position.copy(p).add(K.V(Math.cos(a)*.25,up?Math.random()*.4:1.6*Math.random(),Math.sin(a)*.25));const v=K.V(0,up?2.4:-1.6,0);K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.scale.setScalar(Math.max(.01,1-e.t/.5));return e.t<.5})}};
 K.at(.1,()=>{if(me.o!==o0)return;sludge(me.pos,true)});
 K.at(.4,()=>{if(me.o!==o0)return;foe.o.updateMatrixWorld(true);{const sv=[];foe.o.traverse(m=>{sv.push([m,m.userData]);m.userData={}});try{copy=foe.o.clone(true)}finally{sv.forEach(([m,u])=>m.userData=u)}}copy.traverse(m=>{if(m.isMesh){m.material=m.material.clone()}});copy.position.copy(me.pos);me.o.visible=false;const a=me.pos.clone(),to=spotBy(K,me,foe,.7);me.flags.hold=K.now()+1.6;
  K.add(copy,(e)=>{if(me.o!==o0){return false}const k=ease(clamp01((e.t-.1)/.4));copy.position.lerpVectors(a,to,k);const d=foe.pos.clone().sub(copy.position);copy.rotation.set(0,Math.atan2(d.x,d.z),0);
   if(e.t>1.0){const m=clamp01((e.t-1.0)/.3);copy.scale.set(1,Math.max(.01,1-m),1)}if(e.t>1.3){me.o.visible=true;return false}return true});
  K.at(.5,()=>{K.flag(foe,'hold',.8);K.pose(foe,{look:.1,aR:-.2,aRz:.1,lean:-.05},.8)})});
 K.at(1.4,()=>{if(me.o!==o0)return;me.o.visible=true;sludge(me.pos,false)});
 K.at(1.75,()=>{if(me.o!==o0)return;me.o.visible=true});return .6};

S3.wins=S3.wins||{};
S3.wins.shig=(K,me)=>{K.pose(me,{aR:-.9,aRz:-.3,aRf:-1.9,look:.1,lean:.1,aL:-.1,aLz:-.2})};
S3.wins.nomu=(K,me)=>{K.pose(me,{aR:-2.6,aRz:.4,aL:-2.6,aLz:-.4,jaw:.8,look:-.4,lean:-.15})};
S3.wins.toga=(K,me)=>{K.pose(me,{aR:-1.2,aRz:-.4,aRf:-1.6,aL:-.4,aLz:-.5,look:.15,crouch:.1,lean:.1})};

// ---------- grounds ----------
// Deika City after the Decay: the city crumbled to dust and rubble - stumps of buildings sheared off, slabs tilted
// and heaped, broken roads, dust drifting under an overcast sky
G.deika=K=>{const T=K.T,r=K.rnd;K.floor(.05);K.bg(0xa8a8a4);K.sun(0xf4ece0,.75,[-4,10,3]);K.hemi(0xc0c0bc,0x5a554e,.85);
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0x7a746a));far.rotation.x=-Math.PI/2;far.position.y=-.3;K.world(far);K.world(K.box(30,.3,40,0x8a847a,-4,-.15,0));
 {const c=[];for(let i=0;i<220;i++){const s=.2+r()*.6;c.push([s,.04+r()*.06,s*.8,[0x8a847a,0x7a746a,0x9a948a,0x6a645c][Math.floor(r()*4)],-12+r()*20,.03,-18+r()*36])}
  for(let i=0;i<40;i++){const w=.5+r()*1.4;c.push([w,.2+r()*.4,w*.7,[0x6a645c,0x8a8478,0x5a554e][i%3],-14+r()*9,.15,-18+r()*36])}
  for(let i=0;i<10;i++)c.push([.12,.012,1.6,0xd8d4c8,-3+r()*3,.07,-16+i*3.4]);K.scatter(c)}
 // sheared-off stumps of buildings with jagged tops, rebar sticking out, and tilted slabs heaped against them
 const stump=(x,z,w,d,h,col)=>{const g=K.group();g.position.set(x,0,z);g.rotation.y=r()*.3;K.world(g);g.add(K.box(w,h,d,col,0,h/2,0));for(let i=0;i<4;i++){const hh=.6+r()*1.2;g.add(K.box(w/4,hh,d,col,-w/2+w/8+i*w/4,h+hh/2-.1,0))}for(let i=0;i<5;i++){const rb=K.box(.05,.9+r()*.6,.05,0x5a3a2a,-w/2+r()*w,h+.6,-d/2+r()*d);rb.rotation.z=(r()-.5)*.6;g.add(rb)}
  for(let i=0;i<Math.floor(h/3);i++)for(let j=0;j<Math.floor(w/2);j++)g.add(K.box(1,1.1,.06,0x1a1c20,-w/2+1+j*2,1.6+i*3,d/2+.03));for(let i=0;i<3;i++){const s=K.box(2+r()*2,.3,1.5+r(),0x7a746a,(r()-.5)*w,.5,d/2+1.2);s.rotation.set(r()*.6,r()*.5,r()*.4);g.add(s)}};
 stump(-12,-12,6,6,6,0x8a8680);stump(-13,-3,7,6,4,0x9a948a);stump(-12,6,6,6,8,0x7a7670);stump(-13,14,6,5,3,0x8a847a);stump(-2,-22,9,6,5,0x8a8680);stump(-24,-6,8,8,10,0x7a7670);
 // dust drifting
 const motes=[];for(let i=0;i<30;i++){const m=glowBox(K,.12,.12,.12,0xb8b0a4,0,0,0,.35);m.castShadow=false;m.position.set(-12+r()*18,.3+r()*3,-14+r()*28);motes.push(m);K.ambient(m,()=>{})}
 K.ambient(null,(t,dt)=>{for(const [i,m] of motes.entries()){m.position.x+=.15*(dt||.016);m.position.y+=Math.sin(t+i)*.002;if(m.position.x>6)m.position.x=-12}})};
// MID-1214: the middle of the fight view was bare floor (the arena's dressing sits outside the camera); low detail
// from the show here, kept off the line between the fighters
S3.dress('deika',K=>{const T=K.T,r=K.rnd,c=[];
 /* more of the Decay up close: heaps of crumbled concrete, a road sign pole lying in the dust, broken lane markings */
 const heap=(x,z,n)=>{for(let i=0;i<n;i++){const w=.14+r()*.32,a=r()*6.3,d=r()*.8;c.push([w,.1+r()*.2,w*.8,[0x8a847a,0x7a746a,0x9a948a,0x6a645c][i%4],x+Math.cos(a)*d,.06+(1-d)*.12,z+Math.sin(a)*d,r()*3,(r()-.5)*.4,(r()-.5)*.4])}};
 heap(-6.0,-2.2,16);heap(-3.2,-7.0,14);heap(3.4,-2.2,10);
 {const g=K.group();g.position.set(2.6,0,1.4);g.rotation.y=-.8;K.world(g);const pole=K.cyl(.04,.04,2.2,0x8a8a8a,0,.06,0,6);pole.rotation.z=Math.PI/2;g.add(pole);g.add(K.box(.04,.5,.5,0x2a5aa8,1.2,.06,0).rotateZ(Math.PI/2))}
 for(let i=0;i<4;i++)c.push([.12,.012,.8,0xd8d4c8,-1.6+(r()-.5)*.3,.06,3.6+i*1.1,(r()-.5)*.3]);K.crack(c,-5.0,.2,2.4,.9,0x5a554e,.06,.06);
 K.scatter(c)});
// the USJ (Unforeseen Simulation Joint): the paved central plaza with its round fountain, the wide steps up to the
// entrance, the domed roof's frame overhead in the distance and the training zones beyond (shipwreck lake, landslide)
G.usj=K=>{const T=K.T,r=K.rnd;K.floor(.05);K.bg(0x8ab4d8);K.sun(0xfff4e4,.66,[-4,10,3]);K.hemi(0xbcd0e4,0x4a4a44,.7);
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0x6a8a5a));far.rotation.x=-Math.PI/2;far.position.y=-.3;K.world(far);K.world(K.box(30,.3,40,0xb8b4aa,-4,-.15,0));
 {const c=[];for(let iz=0;iz<20;iz++)for(let ix=0;ix<11;ix++)c.push([1.9,.02,1.9,(ix+iz)%2?0xc0bcb2:0xaaa69c,-12+ix*2,.012,-19+iz*2]);
  for(let i=0;i<24;i++){const a=i/24*6.28;c.push([.6,.03,.3,0x8a8a92,Math.cos(a)*6.5-2,.02,Math.sin(a)*6.5])}K.scatter(c)}
 // the fountain, the steps, the entrance gate
 {const g=K.group();g.position.set(-7,0,-5.2);K.world(g);/* a modern splash fountain: a low dark ring with a sheet of water in it, twelve jets arching in to a steel ball */g.add(K.cyl(2.7,2.8,.22,0x4a525c,0,.11,0,40),K.cyl(2.45,2.45,.02,0x5aa8d8,0,.225,0,40),K.cyl(.5,.62,.3,0x4a525c,0,.3,0,20),K.ell(.55,.55,.55,0xc4ced8,0,.95,0,24));for(let i=0;i<12;i++){const a=i/12*6.283,q=[];for(let k=0;k<=5;k++){const u=k/5,R=2.25-u*1.6;q.push([Math.cos(a)*R,.22+Math.sin(u*Math.PI*.86)*1.25,Math.sin(a)*R])}const j=K.tube(q,.05,.03,0xd4ecfa,6);j.castShadow=false;g.add(j)}}
 for(let i=0;i<6;i++)K.world(K.box(12,.35,.9,0xc8c4bc,-14-i*.9,.17+i*.35,-6));K.world(K.box(10,6,1,0x3a4a6a,-20,5,-6));K.world(K.box(6,4,.06,0x8ab4d8,-19.5,4,-6));
 // the dome frame arching overhead in the distance, and the zones beyond: the shipwreck lake and a landslide
 for(let i=0;i<7;i++){const a=K.cyl(.25,.25,40,0x9aa4b0,-30,14,-30+i*10,6);a.rotation.z=Math.PI/2.4;K.world(a)}
 {const w=new T.Mesh(new T.PlaneGeometry(16,12),K.M(0x3a7ab0));w.rotation.x=-Math.PI/2;w.position.set(-22,.02,14);K.world(w);const sh=K.box(6,2.2,2,0x8a5a3a,-22,1,14);sh.rotation.y=.4;K.world(sh)}
 for(let i=0;i<8;i++){const s=K.box(2+r()*2,1+r()*2,2+r()*2,0x8a7a5a,-20+r()*6,.5,-22+r()*6);s.rotation.y=r()*3;K.world(s)} /* round the plaza: lamp standards on the tiled ring, benches, clipped evergreens in round planters, and past the plaza edge the glass Downpour Zone dome with its rain-dark buildings inside */
 for(const [x,z] of [[-9.8,3.4],[-5,-10],[2.4,-10.2],[6.8,-6.5]]){const g=K.group();g.position.set(x,0,z);K.world(g);g.add(K.cyl(.07,.1,4.2,0x5a6470,0,2.1,0,8),K.box(.5,.1,.3,0x5a6470,0,4.25,0),glowBox(K,.4,.06,.22,0xf0f4ff,0,4.17,0,.8))}
 for(const [x,z,ry] of [[-6.6,3.2,.3],[3.6,-7.2,-1.2],[-3.4,-8.6,-.6]]){const b=K.group();b.position.set(x,0,z);b.rotation.y=ry;K.world(b);b.add(K.box(1.6,.08,.5,0x8a6a44,0,.45,0),K.box(1.6,.4,.06,0x8a6a44,0,.7,-.22),K.box(.08,.42,.46,0x5a5a62,-.7,.21,0),K.box(.08,.42,.46,0x5a5a62,.7,.21,0))}
 for(const [x,z] of [[-8.8,5.6],[6.4,-9],[1.6,-12.4],[-10,-1]]){const g=K.group();g.position.set(x,0,z);K.world(g);g.add(K.cyl(.8,.85,.5,0xd8d4cc,0,.25,0,12),K.cyl(.72,.72,.04,0x5a4a32,0,.5,0,12));/* clipped evergreens: a short stem and three tiers of round-cut green */g.add(K.cyl(.08,.1,.7,0x6a4a34,0,.8,0,8));for(const [y,q,h] of [[1.35,.72,.42],[2.05,.54,.36],[2.62,.34,.3]])g.add(K.ell(q,h,q,y>2?0x4a8a4a:0x3a7a40,0,y,0,16));g.add(K.cyl(.05,.05,2,0x6a4a34,0,1.6,0,6))}
 {const d=new T.Mesh(new T.SphereGeometry(9,18,9,0,Math.PI*2,0,Math.PI/2),K.BM(0x9ab4c8,.45));d.material.side=T.DoubleSide;d.position.set(4,0,-24);d.castShadow=false;K.world(d);for(let i=0;i<9;i++){const a=i/9*Math.PI;const rib=new T.Mesh(new T.TorusGeometry(9,.12,4,24,Math.PI),K.M(0x8a96a4));rib.position.set(4,0,-24);rib.rotation.y=a;K.world(rib)}
  for(const [x,z,h] of [[1,-24,6],[6,-21,4.5],[5,-27,5.4],[2,-20,3.2]])K.world(K.box(2,h,2,0x5a6470,x,h/2,z))}
 K.fog(0x8ab4d8,44,100)};
S3.groundFor=Object.assign(S3.groundFor||{},{'Tomura Shigaraki':'deika','Nomu':'usj','Himiko Toga':'forestcamp'});
S3.meta=Object.assign(S3.meta||{},{decay:{d:.85,len:1.7},nomu_army:{d:.75,len:1.9,k:'big'},all_for_one:{d:.84,len:1.9,k:'big'},league:{d:.6,len:1.9},shig_crumble:{d:.38,len:1.6},
 nomu_smash:{d:.62,len:1.6},nomu_absorb:{d:.4,len:1.4},nomu_regen:{d:.35,len:1.4,k:'quick'},toga_knives:{d:.32,len:1.4},toga_drain:{d:.34,len:1.6},toga_transform:{d:.6,len:2.0}});
})();
