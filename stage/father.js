// Father (Fullmetal Alchemist: Brotherhood), the Dwarf in the Flask, with the monsters that serve under him in the game:
// the Chimera Ants (Hunter x Hunter, rank 1), the chimera soldiers of Laboratory 5 (rank 1) and Lust, the first
// homunculus (rank 2). Father fights in his chamber beneath Central over the Nationwide Circle; the Chimera Ant in the
// NGL jungle by its nest; the chimeras and Lust in the tunnels under Central.
// Father (anime): an old man in a white robe, long pale-blond hair and a full beard, Hohenheim's face, gold eyes. After
// he absorbs God: young, bare-chested, hair loose and long. Philosopher's Core: his stone glows through him and the
// souls in it form a red wall. Instant Alchemy: no circle, no clap - the floor obeys him. Eye of Truth: his first
// shape, a black shadow with one huge eye and grasping tendrils. Absorb God: a sun in the palm of his hand. Souls of
// Xerxes: the souls of a whole people spiralling up into him. No text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fr||!S3.dn||!S3.jw||!S3.shn||!S3.mz)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox}=S3.tj;const {fwd,zap,tcircle}=S3.ed;const {strand}=S3.fr;const {REST}=S3.dk;const {person,cap,healGlow}=S3.sai;const {glowBox,slash,burnAt}=S3.jw;const {runTo,beside}=S3.dn;const {flame,blast}=S3.shn;const {bez,chainG,lay,track}=S3.mz;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
const FSK=0xf0d4bc,FH=0xe6d6a6,FH2=0xc8b884,ROBE=0xeeeae0,ROBE2=0xd4d0c4,RED=0xd8202a,ALC=0x8ad0ff,STONE=0x8a8478;

// ---------------- Father ----------------
F.father={height:1.86,build:K=>{const {g,b}=person(K,{top:ROBE,pants:ROBE,sleeve:ROBE,cuff:ROBE2,hand:FSK,skin:FSK,shoe:0x6a5a4a,hip:.9,legH:.86,neck:.76,eye:0xc89a30,eh:.03,brow:FH2,browTilt:-.1,mouth:0x8a6050,mw:.05,bw:.38,bd:.24});
 // the robe: wide sleeves, a long skirt to the ankles, a sash, the collar crossed over
 b.body.add(K.box(.4,.52,.26,ROBE,0,.32,0),K.box(.42,.06,.27,ROBE2,0,.1,0));for(const sd of [-1,1]){const c=K.box(.06,.32,.02,ROBE2,sd*.06,.44,.135);c.rotation.z=sd*.4;b.body.add(c)}
 for(const l of [b.lL,b.lR])l.add(K.box(.22,.8,.26,ROBE,0,-.36,0));for(const fa of [b.aLf,b.aRf])fa.add(K.box(.16,.2,.16,ROBE,0,-.08,0));
 // long pale-blond hair and a full beard
 const H=K.group(cap(K,FH,1.05,.24));for(let i=0;i<12;i++){const a=-1.6+i/11*3.2;H.add(strand(K,i%2?FH:FH2,[[Math.sin(a)*.14,.28,-Math.cos(a)*.1],[Math.sin(a)*.18,.05,-Math.cos(a)*.17],[Math.sin(a)*.18,-.3,-Math.cos(a)*.18],[Math.sin(a)*.16,-.5,-Math.cos(a)*.16]],.05,.018))}
 for(const sd of [-1,1])H.add(strand(K,FH,[[sd*.06,.3,.12],[sd*.13,.22,.15],[sd*.15,.05,.13]],.035,.012));b.head.add(H);b.hair=H;
 for(let i=0;i<7;i++){const x=-.09+i*.03;b.head.add(strand(K,i%2?FH:FH2,[[x,.07,.13],[x*1.05,-.02,.15],[x*.8,-.14,.14],[x*.5,-.24,.11]],.03,.01))}b.head.add(K.box(.12,.018,.012,FH2,0,.105,.142));
 g.userData.b=b;return g}};
// after Absorb God: young, bare-chested and lean, the long hair loose down his back, white trousers
F.father_god={height:1.86,build:K=>{const {g,b}=person(K,{top:FSK,pants:ROBE,sleeve:FSK,cuff:FSK,hand:FSK,skin:FSK,shoe:0x6a5a4a,hip:.9,legH:.86,neck:.76,eye:0xc89a30,eh:.03,brow:FH2,browTilt:-.18,mouth:0x8a6050,mw:.05,bw:.38,bd:.22});
 b.body.add(K.box(.36,.06,.012,0xe0c0a8,0,.42,.116),K.box(.012,.22,.012,0xe0c0a8,0,.28,.116),K.box(.4,.07,.25,ROBE2,0,.06,0));for(const sd of [-1,1])b.body.add(K.box(.12,.012,.012,0xe0c0a8,sd*.06,.2,.116));
 const H=K.group(cap(K,FH,1.05,.24));for(let i=0;i<13;i++){const a=-1.7+i/12*3.4;H.add(strand(K,i%2?FH:0xf0e0b0,[[Math.sin(a)*.14,.28,-Math.cos(a)*.1],[Math.sin(a)*.2,.0,-Math.cos(a)*.18],[Math.sin(a)*.2,-.4,-Math.cos(a)*.2],[Math.sin(a)*.18,-.75,-Math.cos(a)*.18]],.05,.016))}
 for(const sd of [-1,1])H.add(strand(K,FH,[[sd*.04,.3,.12],[sd*.14,.18,.15],[sd*.16,-.05,.13],[sd*.15,-.25,.1]],.035,.012));b.head.add(H);b.hair=H;g.userData.b=b;return g}};
const FREST={aR:-.1,aRz:.05,aL:-.1,aLz:-.05,look:-.05};

// the red souls of a philosopher's stone: small pale-red faces with dark eyes and open mouths
function soulG(K,s=1){const g=K.group();g.add(K.box(.16*s,.2*s,.08*s,0xe84a4a,0,0,0),K.box(.035*s,.04*s,.01*s,0x2a0808,-.04*s,.03*s,.045*s),K.box(.035*s,.04*s,.01*s,0x2a0808,.04*s,.03*s,.045*s),K.box(.05*s,.06*s,.01*s,0x2a0808,0,-.05*s,.045*s));g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}

// Philosopher's Core (the card: a stone torn glowing red out of a body): he lays a hand on his chest; his stone glows
// red through him, red alchemy crackles over his body, and the souls inside pour out into a wall of red faces round him
MV.father_core=(K,me)=>{const o0=me.o;hold(K,me,1.6);
 swing(K,me,[[0,REST],[.25,{aR:-.9,aRz:-.75,aRf:-1.4,look:-.15,lean:-.05}],[1.2,{aR:-.9,aRz:-.75,aRf:-1.4,aL:-.5,aLz:-.4,look:-.1}],[1.5,FREST]],{hold:.05,rate:20});
 const st=glowBox(K,.14,.14,.05,0xff2a3a,0,0,0,.95);K.at(.2,()=>{if(me.o!==o0)return;K.add(st,(e)=>{if(me.o!==o0)return false;st.position.copy(K.chest(me)).addScaledVector(fwd(K,me),.15);st.scale.setScalar(1+Math.sin(e.t*12)*.2+e.t*.6);st.material.opacity=.95*(1-clamp01((e.t-1.1)/.3));return e.t<1.4})});
 for(let i=0;i<8;i++)K.at(.25+i*.1,()=>{if(me.o===o0)zap(K,K.chest(me).add(K.V(0,(Math.random()-.4)*.8,0)),.5,5,RED,.16)});
 const N=18,c=me.pos.clone();for(let i=0;i<N;i++){const sl=soulG(K,1.3);const a0=i/N*6.28,hy=.3+(i%3)*.55;K.at(.35+i*.015,()=>{if(me.o!==o0)return;K.add(sl,(e)=>{const R=.25+.75*ease(clamp01(e.t/.4));const a=a0+e.t*1.2;sl.position.set(c.x+Math.cos(a)*R,hy+Math.sin(e.t*4+i)*.05,c.z+Math.sin(a)*R);sl.lookAt(c.x+Math.cos(a)*3,hy,c.z+Math.sin(a)*3);sl.scale.setScalar(Math.max(.01,1-clamp01((e.t-1.0)/.3)));return e.t<1.3})})}
 const dome=S3.kit.mesh(new S3.kit.T.SphereGeometry(1.15,32,20,0,Math.PI*2,0,Math.PI/2),S3.kit.bubble(0xc81a2a,0));dome.material.depthWrite=false;dome.castShadow=false;dome.position.copy(c);K.at(.5,()=>K.add(dome,(e)=>{dome.material.opacity=Math.min(.22,e.t*.6)*(1-clamp01((e.t-.7)/.3));return e.t<1.0}));
 healGlow(K,me,0xff5a5a,.3,.9);K.lamp(0xd81a2a,(e)=>e.t<1.6&&[K.chest(me),e.t<.4?e.t/.4*.4:Math.max(0,.4-(e.t-1)*.7)],.5);return .5};

// Instant Alchemy (the card: Father with power gathering in his open hand): no circle, no clap - he only lifts a hand;
// blue alchemic light races across the floor to the enemy and a great stone fist bursts up out of it, uppercutting them
MV.father_alch=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.6);
 swing(K,me,[[0,REST],[.25,{aR:-1.2,aRz:.1,aRf:-.6,look:-.1}],[.5,{aR:-1.5,aRz:0,aRf:-.1,look:0},'out'],[1.2,{aR:-1.4,aRf:-.15}],[1.5,FREST]],{hold:.05,rate:22});
 const a=me.pos.clone().addScaledVector(f,.5).setY(.03),b=foe.pos.clone().setY(.03);
 for(let i=0;i<10;i++)K.at(.35+i*.03,()=>{const p=a.clone().lerp(b,(i+1)/10);zap(K,p.clone().add(K.V(0,.05,0)),.45,4,ALC,.2);const l=glowBox(K,.55,.012,.06,ALC,0,0,0,.9);l.position.copy(p).setY(.028);l.rotation.y=Math.atan2(f.x,f.z)+Math.PI/2+(Math.random()-.5)*.8;K.add(l,(e)=>{l.material.opacity=.9*(1-e.t/.5);return e.t<.5})});
 // the fist: a forearm of grey stone with blocky knuckles, rising out of the floor under the enemy
 const fist=K.group(),c=foe.pos.clone();fist.add(K.box(.8,2.4,.8,STONE,0,-1.2,0),K.box(1.1,.7,.9,0x9a9488,0,.3,0),K.box(.26,.24,.3,0x7a746a,-.35,.75,.2),K.box(.26,.26,.3,0x7a746a,-.08,.78,.2),K.box(.26,.26,.3,0x7a746a,.19,.78,.2),K.box(.24,.22,.3,0x7a746a,.44,.72,.2),K.box(.3,.4,.3,0x8a8478,.62,.35,.15));
 fist.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=false}});fist.position.copy(c).add(K.V(0,-3.4,0));fist.rotation.y=Math.atan2(f.x,f.z);
 K.at(.66,()=>{K.add(fist,(e)=>{const k=e.t<.18?ease(e.t/.18):e.t<.8?1:1-ease(clamp01((e.t-.8)/.35));fist.position.y=-3.4+3.9*k;if(e.t<.2&&Math.random()<.6)K.dust(c.clone().add(K.V((Math.random()-.5)*1.2,0,(Math.random()-.5)*1.2)),2,.35,0x8a8478,1.1);return e.t<1.15})});
 K.at(.8,()=>{K.impact(.18,3.2);K.knock(foe,.6,1.6,.4);K.ring(c.clone().setY(.05),ALC,.7,.3,1.4);for(let i=0;i<10;i++){const s=fxBox(K,.16,.16,.16,i%2?STONE:0x6a6458,.95);const v=K.V((Math.random()-.5)*3,2+Math.random()*2,(Math.random()-.5)*3);s.position.copy(c).setY(.2);K.add(s,(e,dt)=>{v.y-=9*dt;s.position.addScaledVector(v,dt);s.rotation.x+=.2;return s.position.y>-.1&&e.t<1.4})}});return .8};

// Eye of Truth (the card: a black shadow with one great eye in the dark): the dark gathers behind him into his first
// shape - a black shadow with one huge eye that opens and stares; black tendrils with eyes of their own slither from it
// along the floor and wind round the enemy's legs, holding them
MV.father_eye=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,1.8);
 swing(K,me,[[0,REST],[.3,{aR:-.4,aRz:.4,aL:-.4,aLz:-.4,look:-.2,lean:-.05}],[1.5,{aR:-.4,aRz:.4,aL:-.4,aLz:-.4,look:-.2}],[1.75,FREST]],{hold:.05,rate:18});
 const sh=K.group(),body=K.group();sh.add(body);body.add(K.box(1.6,2.2,.6,0x08080c,0,1.5,0),K.box(1.2,.8,.55,0x08080c,0,2.9,0),K.box(2.2,.6,.5,0x0a0a10,0,2.3,0));for(const m of body.children){m.material=K.BM(0x08080c,.9)}
 const eye=K.group();eye.position.set(0,2.2,.32);sh.add(eye);const wh=new K.T.Mesh(new K.T.CircleGeometry(.5,20),K.BM(0xf4f4f0,1));wh.scale.set(1,.01,1);const ir=new K.T.Mesh(new K.T.CircleGeometry(.2,16),K.BM(0x6a6a70,1));ir.position.z=.01;const pu=new K.T.Mesh(new K.T.CircleGeometry(.09,12),K.BM(0x050505,1));pu.position.z=.02;eye.add(wh,ir,pu);
 sh.traverse(m=>{if(m.isMesh)m.castShadow=false});const at=me.pos.clone().addScaledVector(f,-1.4).addScaledVector(side,.2);sh.position.copy(at);sh.rotation.y=Math.atan2(f.x,f.z);sh.scale.setScalar(.01);
 K.at(.15,()=>K.add(sh,(e)=>{const k=e.t<.35?ease(e.t/.35):e.t<1.35?1:1-ease(clamp01((e.t-1.35)/.3));sh.scale.setScalar(Math.max(.01,k*1.1));const op=e.t<.45?0:e.t<.6?(e.t-.45)/.15:e.t<1.3?1:1-clamp01((e.t-1.3)/.15);wh.scale.y=Math.max(.01,op*.75);ir.scale.y=pu.scale.y=Math.max(.01,op);ir.visible=pu.visible=op>.3;return e.t<1.65}));
 // tendrils with small eyes along them, slithering to the enemy and coiling round their legs
 for(let i=0;i<3;i++){const g=chainG(K,14,(j,n)=>{const r=.12*(1-j/n*.6);const m=K.box(r,r,1,0x0a0a10,0,0,0);if(j%4===2){const ey=K.box(.07,.04,.04,0xf0f0e8,0,r*.5,0);m.add(ey)}return m});
  const base=()=>at.clone().add(K.V(0,.3,0)).addScaledVector(side,(i-1)*.4),tg=()=>foe.pos.clone().add(K.V(Math.cos(i*2.1)*.3,.25+i*.15,Math.sin(i*2.1)*.3));
  K.at(.45+i*.05,()=>K.add(g,(e)=>{const t=e.t;const B=base(),T=tg();const C=B.clone().lerp(T,.5).setY(.15);const grow=t<.4?Math.max(.05,ease(t/.4)):t>.95?Math.max(.03,1-ease(clamp01((t-.95)/.3))):1;lay(g,B,C,T,grow);return t<1.25}))}
 K.at(.9,()=>{K.flag(foe,'slow',1.5);K.impact(.08,1.6);K.pose(foe,{crouch:.1,lean:.1},.6);K.ring(foe.pos.clone().setY(.1),0x3a3a4a,.6,.3,.8)});return .9};

// the sun in his hand: a blazing core with tongues of flame lashing round it
function sunG(K){const g=K.group();const core=new K.T.Mesh(new K.T.IcosahedronGeometry(.35,1),K.BM(0xfff4c0,1));const glow=new K.T.Mesh(new K.T.IcosahedronGeometry(.5,1),K.BM(0xffb030,.45));glow.material.depthWrite=false;g.add(core,glow);
 const fl=[];for(let i=0;i<14;i++){const m=flame(K,.45,i%2?0xffa020:0xffe070);const a=i/14*6.28,b=(i%3)*.8;m.position.set(Math.cos(a)*.3,Math.sin(b)*.2,Math.sin(a)*.3);m.lookAt(Math.cos(a)*2,Math.sin(b)*2+.5,Math.sin(a)*2);m.rotateX(Math.PI/2);g.add(m);fl.push(m)}g.userData={core,glow,fl};g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
// Absorb God (the card: young Father holding a blazing sun in his palm): the first time, the dark closes round him in a
// black sphere and splits open on his young body; then he holds up his palm, a small sun swells in it, and he hurls it -
// it bursts over the enemy in a vast explosion
MV.father_god=(K,me,foe)=>{const f=fwd(K,me),first=me.fig!=='father_god',T=first?.9:0;hold(K,me,T+2.2);
 if(first){const o1=me.o;swing(K,me,[[0,REST],[.3,{aR:-.6,aRz:.6,aL:-.6,aLz:-.6,look:-.3,crouch:.15}]],{hold:.05,rate:20});
  const sp=new K.T.Mesh(new K.T.IcosahedronGeometry(1.1,1),K.BM(0x06060a,.95));sp.castShadow=false;sp.scale.setScalar(.01);K.at(.1,()=>K.add(sp,(e)=>{sp.position.copy(me.pos).add(K.V(0,1,0));const k=e.t<.35?ease(e.t/.35):e.t<.6?1:1+(e.t-.6)*3;sp.scale.setScalar(Math.max(.01,k));sp.material.opacity=.95*(1-clamp01((e.t-.6)/.2));return e.t<.8}));
  K.at(.55,()=>{if(me.o!==o1)return;K.setFig(me,'father_god');K.impact(.12,2.4);K.ring(K.chest(me),0xfff0c0,1,.35,1);for(let i=0;i<14;i++){const s=fxBox(K,.25,.25,.25,0x0a0a10,.9);const v=K.V((Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4);s.position.copy(K.chest(me));K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.material.opacity=.9*(1-e.t/.5);return e.t<.5})}K.pose(me,{look:-.15,lean:-.1},.3)})}
 const sun=sunG(K);sun.visible=false;
 K.at(T+.01,()=>{const o0=me.o;
  swing(K,me,[[0,REST],[.3,{aR:-2.6,aRz:-.1,aRf:-.2,look:-.25,lean:-.08}],[1.0,{aR:-2.7,aRz:-.1,aRf:-.25,look:-.2,lean:-.1}],[1.15,{aR:-1.9,aRz:-.2,aRf:-.4,lean:-.15,twist:.25}],[1.35,{aR:-1.35,aRz:0,aRf:0,lean:.15,twist:-.2},'out'],[1.9,FREST]],{hold:.05,rate:22});
  K.at(.25,()=>{if(me.o!==o0)return;sun.visible=true;K.add(sun,(e)=>{if(me.o!==o0)return false;if(!sun.userData.go){me.o.updateMatrixWorld(true);sun.position.copy(K.hand(me,'aR')).add(K.V(0,.5,0))}const g=Math.min(1,e.t/.8)*(sun.userData.go?1.2:1);sun.scale.setScalar(Math.max(.01,g*1.6));sun.userData.fl.forEach((m,i)=>m.scale.y=1+Math.sin(e.t*30+i)*.35);sun.rotation.y+=.05;return !sun.userData.done})});
  K.lamp(0xffb040,(e)=>e.t<2.6&&[sun.position.clone(),e.t<.25?0:e.t<1.35?(e.t-.25)*.4:Math.max(0,.45-(e.t-1.35)*.5)],.7);
  K.at(1.3,()=>{if(me.o!==o0){sun.userData.done=1;return}sun.userData.go=1;const a=sun.position.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.3);sun.position.lerpVectors(a,K.chest(foe),ease(k));if(k>=1){sun.userData.done=1;return false}return true})});
  K.at(1.62,()=>{const p=K.chest(foe),c=foe.pos.clone().setY(0);K.impact(.4,6);K.knock(foe,3,1,.8);blast(K,p,4,{col:0xffd060,smoke:0x3a2a20,ring:0xffb040});K.at(.12,()=>blast(K,p.clone().add(K.V(0,1.5,0)),3.4,{col:0xffa030,smoke:0x2a2220}));burnAt(K,c.clone().setY(.03),3,2.6);
   K.lamp(0xffa040,(e)=>e.t<2&&[c.clone().add(K.V(0,2,0)),e.t<.25?e.t/.25*.8:Math.max(0,.8-(e.t-.25)*.45)],.8)})});
 return T+1.62};

// Souls of Xerxes (the card: the Nationwide Circle glowing red across the whole country): a red transmutation circle
// opens under him; from it the red souls of a whole people rise in a spiral, crying out, and pour into his body
MV.father_souls=(K,me)=>{const o0=me.o;hold(K,me,1.7);
 swing(K,me,[[0,REST],[.3,{aR:-.6,aRz:.9,aL:-.6,aLz:-.9,look:-.35,lean:-.1}],[1.3,{aR:-.7,aRz:1.0,aL:-.7,aLz:-1.0,look:-.4,lean:-.12}],[1.6,FREST]],{hold:.05,rate:18});
 const tc=tcircle(K,1.6,RED);const c=me.pos.clone();tc.position.copy(c).setY(.025);K.at(.1,()=>K.add(tc,(e)=>{tc.rotation.y+=.01;tc.scale.setScalar(Math.min(1,e.t/.25));tc.traverse(m=>{if(m.material&&m.material.opacity!=null)m.material.opacity=.9*(1-clamp01((e.t-1.2)/.3))});return e.t<1.5}));
 for(let i=0;i<22;i++){const sl=soulG(K,.9+Math.random()*.4);const a0=Math.random()*6.28,R0=1.2+Math.random()*.6;K.at(.25+i*.04,()=>{if(me.o!==o0)return;K.add(sl,(e)=>{const k=clamp01(e.t/.7);const a=a0+k*4,R=R0*(1-ease(k));sl.position.set(c.x+Math.cos(a)*R,.1+k*1.2,c.z+Math.sin(a)*R);sl.lookAt(c.x,1.2,c.z);sl.scale.setScalar(Math.max(.01,1-k*.7));return e.t<.7})})}
 K.at(.4,()=>{if(me.o===o0)K.aura(me,1.0,.3,0x8a1a24,0xff6a6a)});K.lamp(0xd81a2a,(e)=>e.t<1.7&&[c.clone().add(K.V(0,.5,0)),e.t<.3?e.t/.3*.45:Math.max(0,.45-(e.t-1.1)*.7)],.5);return .4};

// ---------------- the Chimera Ant ----------------
// the card: a soldier ant of the Chimera Ant colony - a purple-pink insect head with huge dark compound eyes, a grin of
// square teeth, antennae, a hard purple shell, long thin limbs
const AP=0x7a4a7a,AP2=0x5a2e5e,AP3=0xb07ab0,AE=0x1a1a22;
F.chimant={height:2.0,build:K=>{const {g,b}=person(K,{top:AP,pants:AP2,sleeve:AP2,cuff:AP2,hand:AP2,skin:AP3,shoe:AP2,hip:.95,legH:.92,neck:.8,eye:AE,eh:.07,brow:AP2,browTilt:0,mouth:0xf0f0e0,mw:.12,bw:.34,bd:.22});
 b.body.add(K.box(.38,.3,.26,AP,0,.48,0),K.box(.3,.2,.24,AP2,0,.2,0),K.box(.26,.16,.22,AP,0,.04,0));for(let i=0;i<3;i++)b.body.add(K.box(.4-i*.04,.025,.27,AP2,0,.38-i*.14,0));
 for(const fa of [b.aLf,b.aRf]){fa.add(K.box(.08,.3,.08,AP2,0,-.15,0));for(let i=0;i<2;i++){const c=K.box(.03,.1,.03,AP2,(i-.5)*.05,-.36,.03);c.rotation.x=.5;fa.add(c)}}
 const h=b.head;h.add(K.box(.3,.3,.28,AP3,0,.15,0),K.box(.14,.11,.03,AE,-.08,.17,.13),K.box(.14,.11,.03,AE,.08,.17,.13),K.box(.04,.03,.032,0x6a6a8a,-.1,.2,.131),K.box(.04,.03,.032,0x6a6a8a,.06,.2,.131),K.box(.18,.06,.02,0x1a0a1a,0,.05,.141));
 for(let i=0;i<5;i++)h.add(K.box(.026,.04,.022,0xf0f0e0,-.06+i*.03,.055,.146));for(const sd of [-1,1]){h.add(strand(K,AP2,[[sd*.06,.3,.08],[sd*.12,.45,.12],[sd*.22,.55,.2]],.018,.008));const m=K.box(.04,.05,.12,AP2,sd*.11,.03,.14);m.rotation.y=-sd*.4;h.add(m);b['mand'+(sd>0?'R':'L')]=m}
 g.userData.b=b;return g}};
// Mandible Bite (the card: a chimera ant lunging, jaws wide): it rushes in low, its mandibles spread wide - and they snap
// shut on the enemy twice
MV.ant_mandible=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,1.5);runTo(K,me,spotBy(K,me,foe,.95),.05,.22,1.1);K.hop(me,home,1.05,.35,.4);
 swing(K,me,[[0,REST],[.2,{lean:.45,crouch:.2,aR:.5,aL:.5,look:.15}],[.4,{lean:.4,look:-.2,aR:-.8,aRz:.5,aL:-.8,aLz:-.5}],[.5,{lean:.5,look:.15,aR:-1.2,aRz:-.2,aL:-1.2,aLz:.2},'out'],[.7,{lean:.4,look:-.15}],[.8,{lean:.5,look:.15},'out'],[1.0,REST]],{hold:.05,rate:28});
 const md=()=>[me.b.mandL,me.b.mandR];K.add(K.group(),(e)=>{if(me.o!==o0)return false;const t=e.t;const o=t<.35?ease(t/.35):t<.5?1-ease((t-.35)/.15):t<.65?ease((t-.5)/.15):t<.8?1-ease((t-.65)/.15):0;md().forEach((m,i)=>{if(m)m.rotation.y=(i?1:-1)*(-.4+o*1.1)});return t<1.0});
 for(const [t,s] of [[.5,1.6],[.8,2.6]])K.at(t,()=>{const p=K.chest(foe).add(K.V(0,.2,0));K.impact(t>.6?.14:.07,s);K.knock(foe,t>.6?1.2:.25,t>.6?.3:.05,0);spray(K,p,0x8a1a2a,.8);K.ring(p,0xf0e0f0,.4,.2,.8)});return .5};
// Ant Swarm (the card: soldier ants of the colony charging together): it shrieks and the floor boils with worker ants -
// dozens of them pour out of the ground and run in streams across to the enemy, swarm up their body and bite
MV.ant_swarm=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,1.6);
 swing(K,me,[[0,REST],[.2,{aR:-2.2,aRz:.5,aL:-2.2,aLz:-.5,look:-.35,lean:-.15}],[.9,{aR:-2.2,aRz:.6,aL:-2.2,aLz:-.6,look:-.35}],[1.2,{aR:.2,aL:.2,lean:.3,look:.1}],[1.45,REST]],{hold:.05,rate:24});
 const a=me.pos.clone().addScaledVector(f,.4);for(let i=0;i<30;i++){const ant=K.group(),sc=.5+Math.random()*.25;ant.add(K.box(.09*sc,.07*sc,.12*sc,0x2a1a22,0,.04,-.08*sc),K.box(.07*sc,.06*sc,.07*sc,0x3a2430,0,.04,0),K.box(.07*sc,.06*sc,.08*sc,0x2a1a22,0,.045,.08*sc));for(const sd of [-1,1])for(let k=0;k<3;k++)ant.add(K.box(.12*sc,.012,.012,0x1a1014,sd*.05*sc,.02,(k-1)*.05*sc));ant.traverse(m=>{if(m.isMesh)m.castShadow=false});
  const lane=(i%5-2)*.3,off=Math.random()*.25,climb=.1+Math.random()*1.2,ang=Math.random()*6.28;
  K.at(.25+off+i*.012,()=>K.add(ant,(e)=>{const t=e.t;const st=a.clone().addScaledVector(side,lane);const tg=foe.pos.clone().add(K.V(Math.cos(ang)*.22,0,Math.sin(ang)*.22));const k=clamp01(t/.55);const p=st.clone().lerp(tg,k).addScaledVector(side,Math.sin(t*14+i)*.06);
   p.y=k<1?.01:Math.min(climb,(t-.55)*2.4);ant.position.copy(p);if(k<1)ant.lookAt(tg.x,0,tg.z);else{ant.rotation.set(-Math.PI/2,ang,0)}if(t>1.0)ant.scale.setScalar(Math.max(.01,1-(t-1.0)/.2));return t<1.2}))}
 for(const t of [.85,.95,1.05,1.15])K.at(t,()=>{K.impact(.04,1);K.knock(foe,.15,0,0);spray(K,K.chest(foe).add(K.V((Math.random()-.5)*.4,(Math.random()-.6)*.8,0)),0x8a1a2a,.4)});return .85};
// Royal Brood (the card: glowing yellow cocoons in the dark of the nest): it lets out a cloud of yellow-green pheromone;
// big glowing cocoons swell up out of the ground round it, pulsing, and the colony is driven faster
MV.ant_pheromone=(K,me)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,1.6);
 swing(K,me,[[0,REST],[.25,{lean:-.15,look:-.3,aR:-.7,aRz:.8,aL:-.7,aLz:-.8}],[1.2,{lean:-.12,look:-.25,aR:-.6,aRz:.7,aL:-.6,aLz:-.7}],[1.5,REST]],{hold:.05,rate:20});
 for(let i=0;i<14;i++)K.at(.2+i*.05,()=>{if(me.o!==o0)return;const s=fxBox(K,.35,.35,.35,i%2?0xd8e070:0xb0c850,.45);const p0=K.head(me);const v=K.V((Math.random()-.5)*1.5,.4+Math.random()*.6,(Math.random()-.5)*1.5);s.position.copy(p0);K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.scale.setScalar(1+e.t*2.5);s.material.opacity=.45*(1-e.t/1.2);return e.t<1.2})});
 for(let i=0;i<3;i++){const cc=K.group();const shell=new K.T.Mesh(new K.T.IcosahedronGeometry(.42,1),K.BM(0xe0e880,.8));const inner=K.box(.22,.36,.2,0x8a8a3a,0,-.02,0);inner.castShadow=false;cc.add(inner,shell);const p=me.pos.clone().addScaledVector(side,(i-1)*1.2).addScaledVector(f,-.9-(i%2)*.3);cc.position.copy(p).setY(.42);cc.scale.setScalar(.01);
  K.at(.3+i*.12,()=>K.add(cc,(e)=>{const k=e.t<.35?ease(e.t/.35):e.t<1.0?1:1-ease(clamp01((e.t-1.0)/.25));cc.scale.set(k*(1+Math.sin(e.t*8+i)*.05),k*1.2,k);shell.material.opacity=.8*(.75+.25*Math.sin(e.t*7+i));return e.t<1.25}))}
 K.at(.6,()=>{if(me.o===o0)K.aura(me,.8,.25,0xa0b040,0xf0f0a0)});return .6};

// ---------------- the chimera soldiers ----------------
// the card: a lion chimera of Laboratory 5 - a man fused with a lion: tawny fur, a great shaggy mane round a lion's
// face with a heavy muzzle and fangs, clawed hands, ragged trousers, and a snake for a tail
const LT=0xc89a58,LT2=0xa87a40,LM=0x8a5a28,LM2=0x6a4220;
F.chimera={height:2.1,build:K=>{const {g,b}=person(K,{top:LT,pants:0x4a4038,sleeve:LT,cuff:LT,hand:LT2,skin:LT,shoe:LT2,hip:.92,legH:.86,neck:.74,eye:0xe8c040,eh:.03,brow:LM,browTilt:-.3,mouth:0x3a1a14,mw:.08,bw:.46,bd:.28});
 b.body.add(K.box(.5,.44,.3,LT,0,.4,0),K.box(.3,.25,.02,0xe0c090,0,.36,.152));for(const fa of [b.aLf,b.aRf]){fa.add(K.box(.12,.3,.12,LT,0,-.16,0));for(let i=0;i<4;i++){const c=K.box(.022,.03,.09,0xf0e8d8,-.045+i*.03,-.35,.06);c.rotation.x=.8;fa.add(c)}}
 // the lion head: muzzle, nose, fangs, and a mane of thick locks all round it
 const h=b.head;h.add(K.box(.16,.11,.1,0xe0c090,0,.07,.16),K.box(.07,.05,.04,0x3a2018,0,.12,.21),K.box(.02,.05,.02,0xf8f4e8,-.04,.03,.2),K.box(.02,.05,.02,0xf8f4e8,.04,.03,.2));
 for(let i=0;i<22;i++){const a=i/22*6.28;const r0=.16,r1=.3;h.add(strand(K,i%2?LM:LM2,[[Math.cos(a)*r0,.15+Math.sin(a)*r0,-.02],[Math.cos(a)*r1,.15+Math.sin(a)*r1*.95,-.08],[Math.cos(a)*(r1+.06),.08+Math.sin(a)*r1,-.16]],.06,.02))}
 for(let i=0;i<6;i++){const x=-.2+i*.08;b.body.add(strand(K,i%2?LM:LM2,[[x,.62,-.12],[x*1.1,.5,-.18],[x,.3,-.17]],.06,.025))}
 // the snake tail: green, scaled, with a head of its own
 const tail=strand(K,0x5a7a3a,[[0,.0,-.15],[0,-.15,-.45],[.1,-.1,-.8],[.25,.15,-1.0],[.3,.35,-.95]],.06,.04);b.body.add(tail);const sh=K.box(.09,.07,.14,0x4a6a2a,.3,.4,-.9);sh.rotation.x=-.6;b.body.add(sh,K.box(.02,.02,.02,0xe8d040,.33,.43,-.84));
 g.userData.b=b;return g}};
// Chimera Claw (the card: a lion's paw seizing Ed by the arm): it springs at the enemy and rakes them with its claws -
// four parallel cuts, then a backhand from the other paw
MV.chim_claw=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,1.5);runTo(K,me,spotBy(K,me,foe,1.0),.05,.22,1.05);K.hop(me,home,1.05,.35,.45);
 swing(K,me,[[0,REST],[.22,{lean:.4,crouch:.3,aR:-2.4,aRz:.5,aRf:-.6,aL:.4,look:.1}],[.42,{lean:.35,aR:-.6,aRz:-.5,aRf:-.1,twist:-.4,look:-.1},'out'],[.55,{lean:.3,aL:-2.3,aLz:-.5,aLf:-.6,aR:.3,twist:-.2}],[.72,{lean:.35,aL:-.6,aLz:.5,aLf:-.1,twist:.4},'out'],[1.0,REST]],{hold:.05,rate:28});
 K.at(.42,()=>{const p=K.chest(foe);for(let i=0;i<4;i++)slash(K,p.clone().add(K.V(0,(i-1.5)*.1,0)),f,.9,0xf8f0e0,1.3,.28,.06);spray(K,p,0x8a1a2a,.9);K.knock(foe,.3,.05);K.impact(.08,1.8)});
 K.at(.72,()=>{const p=K.chest(foe);for(let i=0;i<4;i++)slash(K,p.clone().add(K.V(0,(i-1.5)*.1,0)),f,-.9,0xf8f0e0,1.3,.28,.06);spray(K,p,0x8a1a2a,1);K.knock(foe,1.3,.3,.3);K.impact(.14,2.6)});return .42};
// Armored Hide (the card: a chimera bristling with spines): it hunches and its hide hardens - grey plates rise across
// its back and arms and a crest of long spines bristles up out of them; then they settle into an armoured shell
MV.chim_hide=(K,me)=>{const o0=me.o;hold(K,me,1.5);
 swing(K,me,[[0,REST],[.25,{crouch:.3,lean:.45,aR:.4,aL:.4,look:-.2}],[1.0,{crouch:.3,lean:.45,aR:.3,aL:.3,look:-.25}],[1.3,REST]],{hold:.05,rate:20});
 K.at(.2,()=>{if(me.o!==o0)return;const b=me.b,arm=K.group();const pl=[];for(let i=0;i<6;i++){const p=K.box(.5-i*.03,.05,.16,0x8a8a84,0,.55-i*.1,-.17);p.rotation.x=-.3;arm.add(p);pl.push(p);for(let k=0;k<3;k++){const sp=new K.T.Mesh(new K.T.ConeGeometry(.03,.38,4),K.M(0xe0dcd0));sp.position.set(-.16+k*.16,.55-i*.1,-.24);sp.rotation.x=-1.0;arm.add(sp);pl.push(sp)}}
  arm.traverse(m=>{if(m.isMesh)m.castShadow=false});b.body.add(arm);K.add(K.group(),(e)=>{if(me.o!==o0){return false}const k=e.t<.35?ease(e.t/.35):e.t<1.0?1:1-ease(clamp01((e.t-1.0)/.25));arm.scale.setScalar(Math.max(.01,k));if(e.t>=1.25){b.body.remove(arm);return false}return true})});
 K.at(.35,()=>{if(me.o===o0){K.aura(me,.8,.25,0x8a8a84,0xf0f0e8);K.impact(.05,1.2)}});return .35};
// Feral Howl (the card: a lion chimera roaring): it rears back and roars - the sound rolls out in rings, dust and grit
// blowing away along the floor, and the chimeras are driven into a frenzy
MV.chim_howl=(K,me)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.6);
 swing(K,me,[[0,REST],[.3,{lean:-.25,look:-.45,aR:-.5,aRz:.8,aRf:-.6,aL:-.5,aLz:-.8,aLf:-.6,crouch:.1}],[1.2,{lean:-.3,look:-.5,aR:-.6,aRz:.9,aL:-.6,aLz:-.9}],[1.5,REST]],{hold:.05,rate:20});
 for(let i=0;i<5;i++)K.at(.35+i*.14,()=>{if(me.o!==o0)return;const p=K.head(me).addScaledVector(f,.25);const r=new K.T.Mesh(new K.T.RingGeometry(.3,.38,24),K.BM(0xf0e0c0,.55));r.material.side=K.T.DoubleSide;r.position.copy(p);r.lookAt(p.clone().add(f));K.add(r,(e)=>{r.position.addScaledVector(f,.06);r.scale.setScalar(1+e.t*5);r.material.opacity=.55*(1-e.t/.6);return e.t<.6})});
 for(let i=0;i<10;i++)K.at(.4+i*.06,()=>{const p=me.pos.clone().addScaledVector(f,.8+Math.random()*1.5).add(K.V((Math.random()-.5)*1.5,0,(Math.random()-.5)*1.5));K.dust(p,2,.3,0x7a6a5a,1)});
 K.at(.4,()=>{if(me.o===o0){K.aura(me,.9,.3,0xc87a2a,0xffd090);K.impact(.08,1.6)}});return .4};

// ---------------- Lust ----------------
// the card: Lust, the first homunculus - long wavy black hair to her waist, pale, violet eyes, red lips, a black dress
// cut low with the red Ouroboros tattoo on her chest, long black gloves
const LS=0xf2e2dc,LB=0x121014,LD=0x1c181e;
F.lust={height:1.8,build:K=>{const {g,b}=person(K,{top:LD,pants:LD,sleeve:LB,cuff:LB,hand:LB,skin:LS,shoe:LB,hip:.9,legH:.86,neck:.75,eye:0x9a5ab0,eh:.03,brow:LB,browTilt:.05,mouth:0xa01a30,mw:.05,bw:.32,bd:.2});
 b.body.add(K.box(.14,.14,.012,LS,0,.5,.106),K.box(.07,.06,.014,0xc02030,0,.5,.112),K.box(.04,.03,.016,LS,0,.5,.115));for(const l of [b.lL,b.lR])l.add(K.box(.2,.78,.22,LD,0,-.34,0));
 const H=K.group(cap(K,LB,1.06,.24));for(let i=0;i<14;i++){const a=-1.7+i/13*3.4;H.add(strand(K,i%2?LB:0x24202a,[[Math.sin(a)*.14,.28,-Math.cos(a)*.1],[Math.sin(a)*.2+.03*Math.sin(i),.0,-Math.cos(a)*.18],[Math.sin(a)*.19-.03*Math.sin(i),-.35,-Math.cos(a)*.2],[Math.sin(a)*.2,-.7,-Math.cos(a)*.18],[Math.sin(a)*.17,-.95,-Math.cos(a)*.15]],.05,.015))}
 H.add(strand(K,LB,[[.04,.3,.13],[.14,.2,.16],[.17,.02,.15],[.16,-.2,.12]],.045,.015));b.head.add(H);b.hair=H;g.userData.b=b;return g}};
// her nails: five long thin black blades growing out of her fingertips
function lanceG(K){const g=K.group(),bl=[];for(let i=0;i<5;i++){const m=K.box(.05,.035,1,0x101014,(i-2)*.05,0,.5);m.add(K.box(.012,.037,1,0xb0b0c0,.026,0,0));g.add(m);bl.push(m)}g.userData.bl=bl;g.userData.held=1;g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
// Ultimate Lance (the card: Lust's fingers shooting out as blades): she points her hand at the enemy and her nails shoot
// out across the stage as five long black blades - they skewer the enemy, then snap back to her fingertips
MV.lust_lance=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.4);
 swing(K,me,[[0,REST],[.2,{aR:-1.3,aRz:.3,aRf:-1.0,twist:.3,look:-.1}],[.38,{aR:-1.55,aRz:0,aRf:0,twist:-.15,lean:.05},'out'],[1.0,{aR:-1.5,aRf:-.05}],[1.3,REST]],{hold:.05,rate:28});
 const L=lanceG(K);K.at(.36,()=>{if(me.o!==o0)return;me.b.aRf.add(L);L.position.set(0,-.48,0);L.rotation.x=Math.PI/2;
  K.add(K.group(),(e)=>{if(me.o!==o0||!L.parent)return false;me.o.updateMatrixWorld(true);const d=Math.max(.3,K.hand(me,'aR').distanceTo(K.chest(foe))-.06);const k=e.t<.08?ease(e.t/.08):e.t<.5?1:1-ease(clamp01((e.t-.5)/.15));L.userData.bl.forEach((m,i)=>{m.scale.z=Math.max(.02,d*k);m.position.z=m.scale.z/2;m.rotation.y=(i-2)*.012*k});if(e.t>=.66){L.parent.remove(L);return false}return true})});
 K.at(.44,()=>{const p=K.chest(foe);K.impact(.12,2.6);K.knock(foe,.6,.1,.1);spray(K,p,0x8a1a2a,1);for(let i=0;i<5;i++)spray(K,p.clone().addScaledVector(f,-.3),0x8a1a2a,.5)});return .44};
// Philosopher's Stone Core (the card: a red stone held between two hands): red light glows from her chest; red alchemy
// lightning crawls over her as her body closes its wounds, and the glow sinks back into her
MV.lust_core=(K,me)=>{const o0=me.o;hold(K,me,1.4);
 swing(K,me,[[0,REST],[.25,{aR:-.6,aRz:-.6,aRf:-1.2,aL:-.6,aLz:.6,aLf:-1.2,look:-.15,lean:-.05}],[1.0,{aR:-.6,aRz:-.6,aRf:-1.2,aL:-.6,aLz:.6,aLf:-1.2,look:-.1}],[1.3,REST]],{hold:.05,rate:20});
 const st=glowBox(K,.1,.13,.04,0xff2a3a,0,0,0,.95);K.at(.2,()=>{if(me.o!==o0)return;K.add(st,(e)=>{if(me.o!==o0)return false;st.position.copy(K.chest(me)).addScaledVector(fwd(K,me),.22);st.scale.setScalar(1+Math.sin(e.t*10)*.25);st.material.opacity=.95*(1-clamp01((e.t-.8)/.3));return e.t<1.1})});
 for(let i=0;i<10;i++)K.at(.25+i*.08,()=>{if(me.o===o0)zap(K,me.pos.clone().add(K.V(0,.3+Math.random()*1.3,0)),.45,5,RED,.16)});
 healGlow(K,me,0xff5a5a,.3,.8);K.lamp(0xd81a2a,(e)=>e.t<1.3&&[K.chest(me),e.t<.3?e.t/.3*.35:Math.max(0,.35-(e.t-.9)*.8)],.45);return .35};
// Piercing Nails (the card: Lust slashing, her nails streaking white): she glides in, her nails lengthen into a short
// fan of blades, and she rakes them across the enemy - down one way, back the other - then they shrink back
MV.lust_nails=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,1.5);runTo(K,me,spotBy(K,me,foe,1.25),.05,.25,1.1);K.hop(me,home,1.1,.35,.35);
 swing(K,me,[[0,REST],[.25,{aR:-2.4,aRz:.6,aRf:-.3,twist:.4,look:-.1}],[.42,{aR:-.5,aRz:-.4,aRf:0,twist:-.35,lean:.15},'out'],[.58,{aR:-.6,aRz:.7,aRf:-.2,twist:.3,lean:.1}],[.72,{aR:-1.8,aRz:-.5,aRf:-.1,twist:-.3,lean:.12},'out'],[1.0,REST]],{hold:.05,rate:28});
 const L=lanceG(K);K.at(.2,()=>{if(me.o!==o0)return;me.b.aRf.add(L);L.position.set(0,-.48,0);L.rotation.x=Math.PI/2;K.add(K.group(),(e)=>{if(me.o!==o0||!L.parent)return false;const k=e.t<.12?ease(e.t/.12):e.t<.62?1:1-ease(clamp01((e.t-.62)/.15));L.userData.bl.forEach((m,i)=>{m.scale.z=Math.max(.02,.55*k);m.position.z=m.scale.z/2;m.rotation.y=(i-2)*.12*k});if(e.t>=.8){L.parent.remove(L);return false}return true})});
 for(const [t,a,s] of [[.42,.9,1.8],[.72,-.9,2.8]])K.at(t,()=>{const p=K.chest(foe);for(let i=0;i<5;i++)slash(K,p.clone().add(K.V(0,(i-2)*.08,0)),f,a,0xf0f0ff,1.5,.26,.05);spray(K,p,0x8a1a2a,.9);K.knock(foe,t>.6?1.3:.3,t>.6?.3:.05,t>.6?.3:0);K.impact(t>.6?.14:.07,s)});return .42};

S3.wins=S3.wins||{};
S3.wins.father=(K,me)=>{K.pose(me,{aR:-1.4,aRz:.2,aRf:-.6,aL:-.1,aLz:-.1,look:-.2,lean:-.05})};
S3.wins.chimant=(K,me)=>{K.pose(me,{aR:-2.4,aRz:.6,aL:-2.4,aLz:-.6,look:-.35,lean:-.15})};
S3.wins.chimera=(K,me)=>{K.pose(me,{lean:-.3,look:-.5,aR:-.6,aRz:.9,aRf:-.6,aL:-.6,aLz:-.9,aLf:-.6})};
S3.wins.lust=(K,me)=>{K.pose(me,{aR:-1.6,aRz:-.3,aRf:-2.0,aL:.2,aLz:.5,aLf:-1.4,look:-.15,twist:.2})};

// ---------- grounds ----------
// Father's chamber beneath Central: a round, dim stone hall, the floor carved with the great transmutation circle in
// faint red, his raised seat at the back with a forest of pipes climbing out of it into the dark, pillars round the walls
G.fatherlair=K=>{const T=K.T,r=K.rnd;K.floor(.05);K.bg(0x0c0c0e);K.sun(0xd8d8e0,.55,[-3,10,4]);K.hemi(0x6a6a7a,0x1a1414,.8);
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0x141416));far.rotation.x=-Math.PI/2;far.position.y=-.3;K.world(far);K.world(K.box(30,.3,34,0x4a4846,-4,-.15,0));
 {const c=[];for(let i=0;i<220;i++){const w=.8+r()*.8;c.push([w,.015,w*.6,[0x524e4a,0x4a4644,0x5a5652][Math.floor(r()*3)],-14+r()*24,.008,-16+r()*32])}K.scatter(c)}
 const tc=tcircle(K,9,0x8a1a22);tc.position.set(-2,.02,0);tc.userData.tag='gcircle';tc.traverse(m=>{if(m.material){m.material=m.material.clone();m.material.opacity=.6}});K.world(tc);
 // his seat: a stepped dais, a stone chair, and pipes rising from it in a fan into the dark ceiling
 {const g=K.group();g.position.set(-8,0,-8);g.rotation.y=Math.PI/4;K.world(g);for(let i=0;i<3;i++)g.add(K.box(6-i*1.4,.4,4-i*.9,0x5a5652,0,.2+i*.4,0));g.add(K.box(1.4,1.2,1,0x6a6662,0,1.8,0),K.box(1.4,2.6,.3,0x6a6662,0,2.5,-.4));
  for(let i=0;i<16;i++){const a=-1.3+i/15*2.6;const p=K.cyl(.12,.14,14,0x3a3a3e,Math.sin(a)*1.5,8,-.6-Math.cos(a)*.6,8);p.rotation.z=-a*.35;g.add(p);g.add(K.box(.36,.3,.36,0x2a2a2e,Math.sin(a)*1.5,1.6,-.6-Math.cos(a)*.6))}}
 for(let i=0;i<9;i++){const a=Math.PI*.55+i/8*Math.PI*.95,R=10.5;const x=-2+Math.cos(a)*R,z=Math.sin(a)*R;K.world(K.box(1.1,14,1.1,0x3a3836,x,7,z));K.world(K.box(1.5,.4,1.5,0x4a4644,x,.2,z));K.world(K.box(1.5,.3,1.5,0x4a4644,x,6,z))}
 {const c=[];for(let i=0;i<60;i++){const x=-12+r()*18,z=-12+r()*24;if(Math.abs(x+1)<3&&Math.abs(z)<4)continue;const s=.15+r()*.35;c.push([s,s*.7,s,[0x6a6662,0x5a5652,0x7a7470][i%3],x,s*.3,z])}for(let i=0;i<24;i++){const x=-10+r()*14,z=-10+r()*20;c.push([1+r()*1.5,.012,.04,0x1a1818,x,.012,z])}K.scatter(c)}
 for(let k=0;k<4;k++){const p=K.cyl(.18,.18,16,0x3a3a3e,-9+k*.5,.18,-2+k*.8,8);p.rotation.x=Math.PI/2;p.rotation.z=.6;K.world(p)}
 for(const [x,z] of [[-8,-2],[-4,-8],[-9,6]]){K.world(K.box(.3,1.2,.3,0x3a3a3e,x,.6,z));K.world(glowBox(K,.35,.4,.35,0xd8a060,x,1.4,z,.6))}};
// the NGL jungle by the Chimera Ant nest: thick trees with buttress roots and hanging vines, ferns and broad leaves, a
// worn dirt clearing, and the great earthen mound of the nest rising behind
G.ngl=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x8ab0c8);K.sun(0xfff0d0,1.0,[-4,10,3]);K.hemi(0xa8c8a0,0x3a3a22,.9);
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0x3a5a28));far.rotation.x=-Math.PI/2;far.position.y=-.3;K.world(far);K.world(K.box(30,.3,34,0x6a5a3a,-4,-.15,0));
 const BU=[];{const c=[];for(let i=0;i<260;i++){const s=.15+r()*.35;c.push([s,.04,s,[0x7a6a48,0x6a5a3a,0x5a4a32][Math.floor(r()*3)],-14+r()*24,.02,-16+r()*32])}for(let i=0;i<70;i++){const x=-16+r()*26,z=-18+r()*36;if(Math.abs(x+1)<4&&Math.abs(z)<5)continue;const s=.4+r()*.5;for(let k=0;k<3;k++)BU.push([x+(r()-.5)*s*.9,z+(r()-.5)*s*.9,s*(.75-k*.12)*(.85+r()*.3),(i+k)%4])}for(let i=0;i<160;i++){const x=-16+r()*26,z=-18+r()*36;if(Math.abs(x+1)<3&&Math.abs(z)<4)continue;for(let k=0;k<4;k++){const h=.15+r()*.25;c.push([.05,h,.05,[0x4a7a32,0x5a8a3a,0x3a6a2a][k%3],x+(r()-.5)*.2,h/2,z+(r()-.5)*.2])}}K.scatter(c)}
 /* bushes: low faceted leaf clumps, three overlapping per bush, one instanced mesh per green */
 {const geo=new T.IcosahedronGeometry(1,0),GC=[0x3a6a2a,0x2e5a22,0x4a7a32,0x24481a],o=new T.Object3D();for(let ci=0;ci<4;ci++){const L=BU.filter(b=>b[3]===ci);if(!L.length)continue;const m=new T.InstancedMesh(geo,K.M(GC[ci]),L.length);L.forEach((b,j)=>{o.position.set(b[0],b[2]*.55,b[1]);o.scale.set(b[2],b[2]*.75,b[2]);o.rotation.set(0,j*1.3,0);o.updateMatrix();m.setMatrixAt(j,o.matrix)});m.castShadow=true;m.receiveShadow=false;K.world(m)}}
 /* a dirt track worn through the grass, a fallen log, rocks and a termite-like mound of red earth */
 {const ang=Math.atan2(-1,6);for(let i=0;i<10;i++){const p=K.box(1.3+Math.sin(i*1.9)*.2,.012,1.2,i%2?0x7a6440:0x806a46,-9+i*1.4,.045,6.5-i*.24+Math.sin(i*2.1)*.15);p.rotation.y=-ang+Math.sin(i)*.1;p.castShadow=false;p.receiveShadow=false;K.world(p)}
  const lg=K.cyl(.28,.32,3.4,0x5a4632,4.2,.3,-8.4,8);lg.rotation.z=Math.PI/2;lg.rotation.y=.6;K.world(lg);
  for(const [x,z,sz] of [[-6.2,3.8,.6],[5.6,-6,.45],[-3.5,-8.2,.7],[2.4,8,.5]]){const b=K.ball(sz,0x7a7266,x,sz*.4,z,0);b.scale.y=.6;b.receiveShadow=false;K.world(b)}
  const md=K.cone(1.3,2.8,0x8a5a3a,-7.5,1.4,-5.5,7);md.receiveShadow=false;K.world(md);K.world(K.cone(.6,1.6,0x8a5a3a,-6.6,.8,-4.8,6))}
 const tree=(x,z,h,s)=>{const g=K.group();g.position.set(x,0,z);K.world(g);g.add(K.cyl(.35*s,.5*s,h,0x5a4a3a,0,h/2,0,7));for(let i=0;i<4;i++){const b=K.box(.18*s,.8*s,1.2*s,0x4a3a2a,0,.4*s,0);b.rotation.y=i*1.57;b.position.set(Math.sin(i*1.57)*.5*s,.4*s,Math.cos(i*1.57)*.5*s);g.add(b)}
  for(let i=0;i<5;i++)g.add(K.box((3.5-i*.4)*s,.8*s,(3.5-i*.4)*s,[0x2e5a22,0x3a6a2a,0x24481a][i%3],(r()-.5)*.6,h-.4+i*.5*s,(r()-.5)*.6));for(let i=0;i<5;i++)g.add(K.box(.04,2+r()*2,.04,0x3a5a22,(r()-.5)*3*s,h-1.5-r(),(r()-.5)*3*s))};
 tree(-9,-7,8,1.2);tree(-12,3,9,1.3);tree(-6,-13,7,1.1);tree(-13,11,8,1.2);tree(1,-14,7,1);tree(-17,-4,10,1.4);
 {const g=K.group();g.position.set(-18,0,-16);K.world(g);for(let i=0;i<6;i++)g.add(K.cyl(6-i*.9,6.5-i*.9,2.2,[0x8a6a44,0x7a5a3a][i%2],0,1.1+i*2,0,9));g.add(K.box(1.6,1.4,.3,0x2a1a10,2.6,1.2,4.6))}K.fog(0x8ab0c8,44,100)};
// MID-1214: the middle of the fight view was bare floor (the arena's dressing sits outside the camera); low detail
// from the show here, kept off the line between the fighters
S3.dress('ngl',K=>{const T=K.T,r=K.rnd,c=[];
 /* the jungle floor near the fight: a mossy fallen log, leaf litter, small stones, a cluster of mushrooms */
 {const g=K.group();g.position.set(-6.2,0,-2.2);g.rotation.y=.55;K.world(g);const lg=K.cyl(.26,.3,2.6,0x5a4632,0,.26,0,8);lg.rotation.z=Math.PI/2;g.add(lg);const ms=K.box(1.8,.08,.36,0x4a7a32,0,.52,0);g.add(ms);const ed=K.cyl(.22,.22,.02,0x9a7a52,1.31,.26,0,8);ed.rotation.z=Math.PI/2;g.add(ed)}
 for(let i=0;i<40;i++){const x=-7+r()*11,z=-8+r()*13;if(Math.abs(x)<1.4&&z>-3.6&&z<3.6)continue;const w=.12+r()*.12;c.push([w,.012,w*.6,[0x6a7a32,0x8a6a32,0x5a6a2a,0x9a7a3a][i%4],x,.05,z,r()*3])}
 for(let i=0;i<7;i++){const w=.12+r()*.2;c.push([w,.08+r()*.08,w*.8,[0x7a7a72,0x6a6a62][i%2],3.2+(r()-.5)*1.4,.06,-2.0+(r()-.5)*1.2,r()*3])}
 {const g=K.group();g.position.set(-3.2,0,-6.8);K.world(g);for(let k=0;k<4;k++){const x=(r()-.5)*.5,z=(r()-.5)*.5,h=.1+r()*.1;g.add(K.cyl(.025,.03,h,0xe8e0c8,x,h/2,z,6),K.cyl(.02,.09,.05,0xb86a3a,x,h+.02,z,8))}}
 K.scatter(c)});
// the tunnels under Central: a long brick vault with arched ribs, a stone walkway along a dark water channel, pipes
// running along the walls, iron lamps giving a dim yellow light
G.undercentral=K=>{const T=K.T,r=K.rnd;K.floor(.05);K.bg(0x0e0c0a);K.sun(0xd8c8a8,.55,[-3,10,4]);K.hemi(0x7a6a5a,0x1a1612,.8);
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0x1a1612));far.rotation.x=-Math.PI/2;far.position.y=-.3;K.world(far);K.world(K.box(30,.3,34,0x5a5048,-4,-.15,0));
 {const c=[];for(let i=0;i<260;i++){const w=.4+r()*.3;c.push([w,.015,w*.5,[0x625850,0x58504a,0x6a6058][Math.floor(r()*3)],-14+r()*24,.008,-16+r()*32])}
  for(let y=0;y<9;y++)for(let i=0;i<40;i++){const z=-18+i*.9+(y%2)*.45;c.push([.3,.34,.84,[0x7a4a34,0x6a3e2c,0x84523a][Math.floor(r()*3)],-12,.2+y*.38,z])}
  for(let y=0;y<9;y++)for(let i=0;i<30;i++){const x=-12+i*.9+(y%2)*.45;c.push([.84,.34,.3,[0x7a4a34,0x6a3e2c,0x84523a][Math.floor(r()*3)],x,.2+y*.38,-18])}K.scatter(c)}
 K.world(K.box(2.4,.4,40,0x0e1418,-9,-.05,0));K.world(K.box(.2,.9,40,0x3a3836,-7.7,.45,0));for(let i=0;i<9;i++)K.world(K.box(.6,5,.6,0x5a3a2a,-11.6,2.5,-16+i*4.2));
 for(let k=0;k<3;k++){const p=K.cyl(.14,.14,40,[0x5a5a5e,0x6a5a3a,0x4a4a4e][k],-11.5,2.2+k*.5,0,8);p.rotation.x=Math.PI/2;K.world(p)}
 for(const z of [-12,-4,4,12]){K.world(K.box(.12,.5,.12,0x2a2a2a,-11.4,3.6,z));K.world(glowBox(K,.3,.35,.3,0xf0c070,-11.2,3.3,z,.6))}
 // the tunnel floor: worn flagstone joints, puddles, rubble fallen from the vault, old crates and barrels, a rusted
 // cart on rails, broken pipe sections and the arched brick ribs of the vault crossing overhead at the back
 {const c=[];for(let i=0;i<12;i++){const w=.8+r()*1.4,px=-8+r()*14,pz=-14+r()*28;for(let k=0;k<3;k++){const pd=K.cyl(.5,.5,.01,0x22282c,px+(r()-.5)*w*.6,.016+k*.001,pz+(r()-.5)*w*.5,9);pd.scale.set(w*(.5+r()*.4),1,w*(.4+r()*.3));pd.rotation.y=r()*3;pd.castShadow=false;pd.receiveShadow=false;K.world(pd)}}
  for(let k=0;k<6;k++){const cx=-10+r()*5,cz=-15+r()*30;if(Math.abs(cx+1)<3&&Math.abs(cz)<4)continue;for(let i=0;i<14;i++){const sz=.12+r()*.3;c.push([sz,sz*.7,sz,[0x6a3e2c,0x5a5048,0x7a4a34][i%3],cx+(r()-.5)*1.4,sz*.35+(i>9?.2:0),cz+(r()-.5)*1.4])}}
  for(const [x,z] of [[-10,-8],[-10.4,-7],[-9.6,-6.8],[-10,6],[-9.5,9]]){c.push([.8,.8,.8,0x6a5032,x,.4,z],[.82,.06,.82,0x4a3a24,x,.8,z],[.06,.82,.82,0x4a3a24,x,.4,z])}
  for(const [x,z] of [[-10.6,2],[-10,2.6],[-10.8,11]])c.push([.55,.9,.55,0x4a3a30,x,.45,z],[.57,.06,.57,0x2a2a2a,x,.25,z],[.57,.06,.57,0x2a2a2a,x,.7,z]);
  for(let i=0;i<30;i++)c.push([1.4,.06,.18,0x3a2a1e,-5.2,.03,-15+i*1.1]);c.push([.08,.08,34,0x6a6a6e,-5.8,.08,1],[.08,.08,34,0x6a6a6e,-4.6,.08,1]);
  c.push([1.3,.7,2,0x5a3a28,-5.2,.55,-11],[1.36,.08,2.06,0x3a2a1e,-5.2,.92,-11]);K.scatter(c)}
 /* the far side of the tunnel: square brick piers carrying the vault, one of them broken off with its fallen courses lying where it came down, an old iron lamp standard, a rusted pipe valve and a drain grate */
 {for(const [x,z,h] of [[3.2,-9.5,5],[-1.6,-12.6,5],[6.2,-6.2,1.6]]){const g=K.group();g.position.set(x,0,z);g.rotation.y=Math.PI/4;K.world(g);g.add(K.box(.9,h,.9,0x6a3e2c,0,h/2,0),K.box(1.1,.3,1.1,0x5a5048,0,.15,0));if(h>3)g.add(K.box(1.1,.25,1.1,0x5a5048,0,h-.1,0));else{for(let i=0;i<5;i++){const b=K.box(.84,.34,.4,[0x7a4a34,0x6a3e2c][i%2],0,0,0);b.position.set(-1.1-i*.42,.17,(r()-.5)*.5);b.rotation.y=r()*.6-.3;g.add(b)}}}
  const lp=K.group();lp.position.set(1.8,0,-7.4);K.world(lp);lp.add(K.cyl(.06,.09,3.2,0x2a2a2e,0,1.6,0,8),K.box(.3,.4,.3,0x2a2a2e,0,3.3,0),glowBox(K,.22,.3,.22,0xf0c070,0,3.3,0,.6));
  const gr=K.box(.9,.02,.9,0x1a1a1c,4.4,.03,-3.6);gr.castShadow=false;K.world(gr);for(let i=0;i<4;i++)K.world(K.box(.05,.025,.82,0x3a3a3e,4.1+i*.2,.04,-3.6));
  const vp=K.cyl(.14,.14,3,0x6a5a3a,7.2,.3,-8.5,8);vp.rotation.x=Math.PI/2;K.world(vp);K.world(K.cyl(.32,.32,.06,0x8a3a2a,7.2,.7,-8.5,10));K.world(K.box(.08,.4,.08,0x6a5a3a,7.2,.48,-8.5))}
 for(const [x,z] of [[-6.5,-15],[-6.5,-11.5],[-7,7]]){const w=K.box(.36,.36,.36,0x2a2a2a,x,.16,z);w.rotation.y=r();K.world(w);K.world(K.box(.24,.36,.24,0x2a2a2a,x+.5,.18,z+.3))}
};
S3.groundFor=Object.assign(S3.groundFor||{},{'Father':'fatherlair','Chimera Ant':'ngl','Chimera Soldiers':'undercentral','Lust':'undercentral'});
S3.meta=Object.assign(S3.meta||{},{father_core:{d:.5,len:1.6,k:'quick'},father_alch:{d:.8,len:1.6},father_eye:{d:.9,len:1.8},father_god:{d:2.5,len:3.4,k:'big'},father_souls:{d:.4,len:1.7,k:'quick'},ant_mandible:{d:.5,len:1.5},ant_swarm:{d:.85,len:1.6},ant_pheromone:{d:.6,len:1.6,k:'quick'},chim_claw:{d:.42,len:1.5},chim_hide:{d:.35,len:1.5,k:'quick'},chim_howl:{d:.4,len:1.6,k:'quick'},lust_lance:{d:.44,len:1.4},lust_core:{d:.35,len:1.4,k:'quick'},lust_nails:{d:.42,len:1.5}});
})();
