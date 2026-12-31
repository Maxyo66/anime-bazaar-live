// Garou, the Hero Hunter (One-Punch Man), with the monsters that serve under him in the game: the Mystic Beast (rank 1)
// and Psykos, the Monster Association's strategist (rank 2). Garou and Psykos fight deep below, in the Monster
// Association's caverns under Z-City; the Mystic Beast on a wrecked Z-City shopping street.
// Garou (anime, S2): lean and wiry, a wild shock of silver-white hair swept up and back into two big spikes like a
// wolf's ears, sharp narrow eyes, a fierce grin; a black long-sleeved shirt and dark trousers, bandages on his
// forearms. Water Stream Rock Smashing Fist: his hands flow like water, round and round, then strike. Cosmic Fear Mode
// (manga, not yet animated): his body turned black and full of stars, a galaxy in his chest, white flame-like hair,
// spiked horns and shoulders, white eyes.
// Mystic Beast (card art): a towering lion monster with a huge pale-cream mane, a brown lion's face with red eyes and
// big fangs, a muscled brown body, gold bracelets patterned with diamonds, long clawed fingers.
// Psykos (anime S3 poster): long wavy pale-aquamarine hair, black glasses, a long lilac coat; an esper. Orochi, the
// Monster King, rises at her call: a giant, his back sprouting long dragon heads. No text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fr||!S3.dn||!S3.jw||!S3.zk||!S3.mz)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox}=S3.tj;const {fwd,zap}=S3.ed;const {strand}=S3.fr;const {REST,punchKeys,windCone,streaks}=S3.dk;const {person,cap,healGlow,after,sparkle}=S3.sai;
const {glowBox,slash}=S3.jw;const {runTo,beside}=S3.dn;const {surfOf,shell,fur,tuft,flush,bake}=S3.zk;const {chainG,layPts,track}=S3.mz;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
let SEED=11;const rnd=()=>{SEED=(SEED*16807)%2147483647;return SEED/2147483647};const pick=(...c)=>c[Math.floor(rnd()*c.length)];

// ---------------- Garou ----------------
const GSK=0xf0d4bc,GSK2=0xd8b49a,GHW=0xe8eaf0,GHW2=0xc4c8d4,GSH=0x18181c,GSH2=0x26262c,GPT=0x2a2a32,BAND=0xe8e2d4;
function hairG(K,par,col,col2,big){par.add(cap(K,col2,1.07,.25));
 // two big spikes rising off the crown and sweeping back, like a wolf's ears
 for(const sd of [-1,1])par.add(strand(K,col,[[sd*.06,.26,.03],[sd*.1,.4,0],[sd*.15,.54,-.06],[sd*.19,.66,-.14]],.1,.014));
 // spikes swept up and back all over the head, the sides flicking out past the ears
 for(let i=0;i<9;i++){const x=-.12+i*.03,z=.05-Math.abs(x)*.3;par.add(strand(K,i%2?col:col2,[[x,.27,z],[x*1.3,.38,z-.08],[x*1.5,.46,z-.22],[x*1.6,.46,z-.36]],.07,.01))}
 for(const sd of [-1,1])for(let i=0;i<3;i++){const y=.2-i*.06;par.add(strand(K,col,[[sd*.13,y,.02-i*.04],[sd*.21,y+.05,-.06-i*.03],[sd*.3,y+.12,-.16-i*.02]],.06,.01))}
 for(let i=0;i<5;i++){const x=-.1+i*.05;par.add(strand(K,i%2?col2:col,[[x,.22,-.12],[x*1.2,.24,-.2],[x*1.3,.29,-.29]],.055,.01))}
 // a few locks falling over the forehead
 for(const [x,l] of [[-.07,.09],[.0,.07],[.06,.1]])par.add(strand(K,col,[[x,.29,.1],[x+.015,.25,.14],[x+.03,.29-l,.148]],.035,.008));if(big)for(const sd of [-1,1])par.add(strand(K,col,[[sd*.05,.3,0],[sd*.08,.5,-.05],[sd*.1,.66,-.12]],.06,.008))}
F.garou={height:1.78,build:K=>{const {g,b}=person(K,{top:GSH,pants:GPT,sleeve:GSH,cuff:GSH,hand:GSK,skin:GSK,shoe:0x141416,hip:.88,legH:.84,neck:.74,eye:0x2a2a32,eh:.026,brow:GHW2,browTilt:-.24,mouth:0x7a3a34,mw:.07,bw:.34,bd:.21,nose:GSK2});
 // a wiry build in a black shirt: the creases of a tight shirt over the chest, a high round neck, dark trousers with a
 // belt; bandages wound round both forearms; a fierce grin (teeth showing at the corners)
 b.body.add(K.box(.2,.012,.012,GSH2,0,.5,.116),K.box(.012,.24,.012,GSH2,-.05,.34,.116),K.box(.012,.2,.012,GSH2,.06,.3,.116),K.box(.14,.05,.12,GSH,0,.6,0),K.box(.36,.05,.23,0x0e0e10,0,.07,0),K.box(.06,.04,.012,0x6a6a70,0,.07,.117));
 for(const f of [b.aLf,b.aRf])for(let i=0;i<4;i++){const w=K.box(.135,.035,.135,BAND,0,-.08-i*.06,0);w.rotation.y=i*.2;f.add(w)}
 b.head.add(K.box(.02,.012,.012,0xf4f0e8,-.035,.074,.144),K.box(.02,.012,.012,0xf4f0e8,.035,.074,.144),K.box(.024,.01,.012,GSK2,.0,.05,.14));
 for(const sd of [-1,1]){const ck=K.box(.012,.05,.012,GSK2,sd*.1,.1,.132);ck.rotation.z=sd*.3;b.head.add(ck)}
 const H=K.group();hairG(K,H,GHW,GHW2);b.head.add(H);b.hair=H;g.userData.b=b;return g}};
// Cosmic Fear Mode: black, full of stars, a galaxy swirling in the chest, white flame hair, horns and spiked shoulders
const CB=0x0c0e1c,CB2=0x1a1e34,CST=0xeaf2ff;
F.garou_cosmic={height:2.0,build:K=>{const {g,b}=person(K,{top:CB,pants:CB,sleeve:CB,cuff:CB,hand:CB2,skin:CB,shoe:CB,hip:.98,legH:.94,neck:.72,eye:0xffffff,white:0xffffff,eh:.03,brow:CB2,browTilt:-.3,mouth:0x6a8aff,mw:.08,bw:.42,bd:.26,nose:CB2});
 const glow=(w,h,d,col,x,y,z,o=.9)=>{const m=glowBox(K,w,h,d,col,x,y,z,o);m.castShadow=false;return m};
 // the galaxy: swirled bands of violet, blue and pink light across the chest and belly, a white core
 // the galaxy: a swirl of violet, blue and pink light round a white core, its arms trailing off over the chest and belly
 b.body.add(glow(.06,.06,.015,0xffffff,0,.33,.136),glow(.1,.09,.013,0xb89aff,0,.33,.134,.7));
 for(let i=0;i<26;i++){const a=i*.55,r=.03+i*.0065,x=Math.cos(a)*r,y=.33+Math.sin(a)*r*1.1;if(Math.abs(x)>.19)continue;const sz=.05-i*.0012;b.body.add(glow(sz*1.4,sz,.013,[0x7a4ad8,0x3a6ae8,0xe86ab8,0x9a7aff][i%4],x,y,.133,.85))}
 for(let i=0;i<26;i++){const a=i*.55+Math.PI,r=.03+i*.0065,x=Math.cos(a)*r,y=.33+Math.sin(a)*r*1.1;if(Math.abs(x)>.19)continue;const sz=.045-i*.0012;b.body.add(glow(sz*1.4,sz,.013,[0x3a6ae8,0x7a4ad8,0x9a7aff,0xe86ab8][i%4],x,y,.133,.75))}
 // stars all over the body
 const star=(par,x,y,z,s=.018)=>par.add(glow(s,s,.012,CST,x,y,z));for(let i=0;i<30;i++){const a=rnd()*6.28;star(b.body,Math.sin(a)*.22,.06+rnd()*.5,Math.cos(a)*.135)}
 for(const p of [b.aL,b.aR,b.aLf,b.aRf])for(let i=0;i<6;i++){const a=rnd()*6.28;star(p,Math.sin(a)*.075,-.04-rnd()*.24,Math.cos(a)*.075)}
 for(const p of [b.lL,b.lR])for(let i=0;i<6;i++){const a=rnd()*6.28;star(p,Math.sin(a)*.08,-.05-rnd()*.3,Math.cos(a)*.08)}
 // spiked shoulders and forearm fins, horns at the temples
 for(const [a,sd] of [[b.aL,-1],[b.aR,1]]){for(let i=0;i<3;i++){const s=K.box(.06,.26-i*.05,.06,CB2,sd*.05,.06+i*.02,-.04+i*.05);s.rotation.z=-sd*(.5+i*.2);a.add(s)}}
 for(const [f,sd] of [[b.aLf,-1],[b.aRf,1]]){const fin=K.box(.03,.22,.1,CB2,sd*.07,-.14,-.03);fin.rotation.x=-.3;f.add(fin)}
 for(const sd of [-1,1]){const h=K.box(.05,.2,.05,CB2,sd*.13,.3,.02);h.rotation.z=-sd*.6;b.head.add(h,K.box(.04,.012,.012,0xffffff,sd*.065,.2,.137))}
 // white flame hair streaming up
 const H=K.group();hairG(K,H,0xffffff,0xd8e4ff,true);H.traverse(m=>{if(m.isMesh){m.material=K.BM(m.material.color.getHex(),1);m.castShadow=false}});b.head.add(H);b.hair=H;g.userData.b=b;return g}};
const isCosmic=me=>me.fig==='garou_cosmic';

// water-stream trail: soft blue-white droplets left behind the hands as they flow
function flow(K,me,arm,t0,t1,col=0xbfe8ff){const o0=me.o;let acc=0;K.at(t0,()=>{if(me.o!==o0)return;K.add(K.group(),(e,dt)=>{if(me.o!==o0)return false;acc+=dt;while(acc>.022){acc-=.022;const p=K.hand(me,arm);const s=glowBox(K,.1,.1,.1,Math.random()<.5?col:0xeaf8ff,0,0,0,.85);s.castShadow=false;s.position.copy(p);
  K.add(s,(e2,dt2)=>{s.position.y+=dt2*.12;s.scale.setScalar(Math.max(.05,1-e2.t/.32));s.material.opacity=.75*(1-e2.t/.32);return e2.t<.32})}return e.t<t1-t0})})}
// Water Stream Rock Smashing Fist (the card: Garou's hands a blur of flowing water): he slides in, both hands circling
// in front of him in smooth, unbroken loops like running water, then two open-handed strikes land, left then right
MV.garou_fist=(K,me,foe)=>{const f=fwd(K,me),home=me.pos.clone();hold(K,me,1.6);runTo(K,me,spotBy(K,me,foe,1.05),.02,.22,1.2);K.hop(me,home,1.2,.35,.4);
 swing(K,me,[[0,REST],[.14,{aR:-1.1,aRz:.55,aRf:-.7,aL:-.8,aLz:-.7,aLf:-1.0,crouch:.18,twist:.3,lean:.1}],[.28,{aR:-.7,aRz:-.4,aRf:-1.2,aL:-1.4,aLz:.45,aLf:-.4,twist:-.3,crouch:.2,lean:.12}],
  [.42,{aR:-1.45,aRz:.35,aRf:-.35,aL:-.75,aLz:-.55,aLf:-1.05,twist:.3,crouch:.2}],[.52,{aR:-.9,aRz:.6,aRf:-.9,aL:-1.3,aLz:.2,aLf:-.6,twist:.45,crouch:.22}],
  [.62,{aR:-.9,aRz:.5,aRf:-1.0,aL:-1.6,aLz:-.05,aLf:-.05,twist:-.45,lean:.22,crouch:.16},'out'],[.76,{aR:-1.62,aRz:.05,aRf:0,aL:-.8,aLz:.6,aLf:-1.1,twist:.5,lean:.25,crouch:.14},'out'],
  [1.0,{aR:-1.2,aRz:.4,aRf:-.6,aL:-1.0,aLz:-.5,aLf:-.8,crouch:.12,twist:0}],[1.25,REST]],{hold:.05,rate:26});
 for(const [t,last] of [[.62,0],[.76,1]])K.at(t,()=>{K.impact(last?.14:.07,last?2.6:1.5);K.knock(foe,last?1.3:.25,last?.3:.04,last?.25:0)});
 return .62};
// Martial Arts Adaptation (the card: Garou catching a fist bare-handed): he flows through the stances he has stolen -
// Bang's open water-stream guard, Bomb's raised whirlwind arms, the rock-smashing fist chambered low - each one
// leaving an after-image, and settles into his own with a cold blue glow round his hands
MV.garou_adapt=(K,me)=>{const o0=me.o;hold(K,me,1.3);
 swing(K,me,[[0,REST],[.16,{aR:-1.3,aRz:.3,aRf:-.5,aL:-.6,aLz:-.5,aLf:-1.2,crouch:.2,twist:.2}],[.4,{aR:-2.3,aRz:.6,aRf:-.9,aL:-2.3,aLz:-.6,aLf:-.9,crouch:.1,twist:-.15}],
  [.64,{aR:.3,aRz:.2,aRf:-1.9,aL:-1.4,aLz:-.2,aLf:-.2,crouch:.3,twist:.45,lean:.12}],[.9,{aR:-1.0,aRz:.5,aRf:-.9,aL:-1.25,aLz:-.2,aLf:-.6,crouch:.18,twist:-.2}],[1.2,REST]],{hold:.05,rate:22});
 for(const t of [.18,.42,.66])K.at(t,()=>{if(me.o===o0)after(K,me,.45,.4,.35)});
 flow(K,me,'aR',.75,1.1,0x9ad8ff);flow(K,me,'aL',.75,1.1,0x9ad8ff);
 K.at(.8,()=>{if(me.o!==o0)return;K.aura(me,.6,.22,0x6ab8ff,0xd8f2ff);const c=K.chest(me);streaks(K,c,K.V(0,1,0),8,0xd8f2ff,1.1)});return .3};
// Monster Cells (the card: a clutch of red-violet lumpy cells): a clutch of lumpy cells, red and violet, swells in his
// open palm; he crushes it and the pulp soaks into him - dark violet veins crawl over his arms and face, pulse, and
// his wounds knit with a red glow
MV.garou_cells=(K,me)=>{const o0=me.o;hold(K,me,1.35);
 swing(K,me,[[0,REST],[.2,{aR:-.6,aRz:-.2,aRf:-1.6,look:.25,crouch:.08}],[.55,{aR:-.6,aRz:-.2,aRf:-1.6,look:.2}],[.66,{aR:-.4,aRz:-.1,aRf:-1.2,look:.1,crouch:.18,lean:.1},'out'],[.95,{aR:-1.2,aRz:.6,aRf:-.8,aL:-1.2,aLz:-.6,aLf:-.8,crouch:.25,look:-.2}],[1.25,REST]],{hold:.05,rate:22});
 const cl=K.group();for(let i=0;i<6;i++){const r=.045+((i*3)%4)*.012;const m=new K.T.Mesh(new K.T.IcosahedronGeometry(r,0),K.M(i%2?0x9a1a4a:0x6a1a6a));m.position.set(Math.cos(i*1.1)*.05,Math.sin(i*1.7)*.04+.03,Math.sin(i*1.1)*.05);cl.add(m);
  for(let k=0;k<3;k++){const bmp=new K.T.Mesh(new K.T.IcosahedronGeometry(r*.4,0),K.M(0xc83a6a));bmp.position.copy(m.position).add(K.V(Math.cos(k*2+i)*r,Math.sin(k*2.3)*r,Math.sin(k*2+i)*r));cl.add(bmp)}}cl.traverse(m=>{if(m.isMesh)m.castShadow=false});cl.visible=false;
 K.at(.2,()=>{if(me.o!==o0)return;cl.visible=true;K.add(cl,(e)=>{if(me.o!==o0)return false;const p=K.hand(me,'aR');cl.position.copy(p).add(K.V(0,.08,0));const s=e.t<.3?ease(e.t/.3):e.t<.42?1+Math.sin(e.t*30)*.06:Math.max(.01,1-(e.t-.42)/.08);cl.scale.setScalar(s*1.5);cl.rotation.y+=.05;return e.t<.5})});
 K.at(.66,()=>{if(me.o!==o0)return;const p=K.hand(me,'aR');spray(K,p,0x9a1a4a,.8);
  // the veins: short violet lines that crawl over him and pulse
  for(let i=0;i<14;i++){const v=glowBox(K,.03,.16,.03,0x8a2ad8,0,0,0,.85);v.castShadow=false;const off=K.V((Math.random()-.5)*.36,.3+Math.random()*1.25,(Math.random()-.5)*.24);v.rotation.z=(Math.random()-.5)*1.4;
   K.add(v,(e)=>{if(me.o!==o0)return false;v.position.copy(me.pos).add(off);v.scale.y=Math.min(1,e.t/.15)*(1+Math.sin(e.t*16)*.2);v.material.opacity=.85*(1-clamp01((e.t-.45)/.25));return e.t<.7})}});
 healGlow(K,me,0xd84a7a,.75,.5);return .4};
// Counter Stance (the card: Garou meeting a strike, a blade of light cutting past him): he drops into a low guard, lead
// palm open, rear hand at his chin; a strike meets his palm and he turns it aside - a curved ripple of force sweeps off
// the deflection, the force of the blow sliding away past his shoulder
MV.garou_counter=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,1.3);
 swing(K,me,[[0,REST],[.2,{aR:-1.4,aRz:.25,aRf:-.4,aL:-.9,aLz:-.4,aLf:-1.9,crouch:.3,twist:-.3,lean:.08}],[.46,{aR:-1.4,aRz:.25,aRf:-.4,aL:-.9,aLz:-.4,aLf:-1.9,crouch:.32,twist:-.3}],
  [.56,{aR:-1.2,aRz:1.0,aRf:-.5,aL:-1.0,aLz:-.3,aLf:-1.8,crouch:.3,twist:.4,lean:.05},'out'],[.95,{aR:-1.2,aRz:.6,aRf:-.6,crouch:.2}],[1.2,REST]],{hold:.05,rate:24});
 K.at(.5,()=>{if(me.o!==o0)return;const p=K.hand(me,'aR');K.ring(p,0xd8f2ff,.6,.3,.8);sparkle(K,p,0xffffff,8,.35,.4);K.impact(.08,1.4);
  // the deflected force: a curved sheet of pale light sliding off past his shoulder
  for(let i=0;i<7;i++){const s=glowBox(K,.5,.06,.06,0xd8f2ff,0,0,0,.8);s.castShadow=false;const a=-.4+i*.25;const pt=p.clone().addScaledVector(side,Math.sin(a)*.7).addScaledVector(f,-Math.cos(a)*.4+.2).add(K.V(0,i*.04,0));s.position.copy(pt);s.rotation.y=Math.atan2(f.x,f.z)+a;
   K.add(s,(e)=>{s.position.addScaledVector(side,.02).addScaledVector(f,-.015);s.material.opacity=.8*(1-e.t/.4);return e.t<.4})}});
 K.at(.2,()=>{if(me.o===o0)K.aura(me,.9,.12,0x6ab8ff,0xd8f2ff)});return .4};
// Cosmic Fear Mode (the card: Garou black and full of stars): the first time, he drops into a crouch and the dark
// rushes up over him - stars igniting all over his body - and he rises black and starlit, white hair streaming. Then
// he crosses the stage in a single bound and drives a straight punch into the enemy; the impact blows out a ring of
// starry dark that rolls over the ground and the light of it washes the stage violet
MV.garou_cosmic=(K,me,foe)=>{const f=fwd(K,me),first=!isCosmic(me),T=first?.9:0,home=me.pos.clone();hold(K,me,T+1.7);
 if(first){const o1=me.o;swing(K,me,[[0,REST],[.3,{crouch:.4,lean:.35,aR:-.6,aRz:-.5,aRf:-1.2,aL:-.6,aLz:.5,aLf:-1.2,look:-.3}],[.6,{crouch:.42,lean:.38,aR:-.6,aRz:-.5,aRf:-1.2,aL:-.6,aLz:.5,aLf:-1.2,look:-.35}]],{hold:.05,rate:22});
  for(let i=0;i<26;i++)K.at(.05+i*.022,()=>{if(me.o!==o1)return;const s=glowBox(K,.09,.09,.09,i%3?0x1a1e44:0x6a5ad8,0,0,0,.85);s.castShadow=false;const a=Math.random()*6.28,r=.5+Math.random()*.4;s.position.copy(me.pos).add(K.V(Math.cos(a)*r,.05,Math.sin(a)*r));
   K.add(s,(e,dt)=>{s.position.lerp(K.chest(me),dt*4);s.position.y+=dt*.8;s.material.opacity=.85*(1-e.t/.5);return e.t<.5})});
  K.at(.62,()=>{if(me.o!==o1)return;K.setFig(me,'garou_cosmic');const c=K.chest(me);sparkle(K,c,0xeaf2ff,16,1.0,.8);K.ring(c,0x6a5ad8,1.2,.4,.8);K.impact(.12,2.2);K.dust(me.pos,10,.4,0x2a2440,1.2);
   K.lamp(0x6a4ad8,(e)=>e.t<.8&&[c,e.t<.2?e.t/.2*.5:.5*(1-(e.t-.2)/.6)],.5);K.pose(me,{look:-.25,lean:-.1,aR:-.4,aRz:.5,aL:-.4,aLz:-.5},.25)})}
 K.at(T+.01,()=>{const o0=me.o;const spot=spotBy(K,me,foe,1.0);K.hop(me,spot,0,.3,.6);K.hop(me,home,.95,.35,.5);
  swing(K,me,punchKeys(.15,{wind:.25,big:1,settle:.35}),{hold:.05,rate:34});
  K.at(.02,()=>{if(me.o===o0)after(K,me,.3,.45,.4)});K.at(.16,()=>{if(me.o===o0)after(K,me,.3,.45,.4)});
  K.at(.45,()=>{const c=K.chest(foe);K.impact(.24,4.2);K.knock(foe,2.2,.6,.5);sparkle(K,c,0xeaf2ff,20,1.2,.9);K.ring(c,0x6a5ad8,1.8,.45,.85);K.flatRing(foe.pos.clone().setY(.04),0x2a2060,3.2,.6,.7);
   // a ball of starry dark bursting out of the impact
   const ico=new K.T.Mesh(new K.T.IcosahedronGeometry(.6,1),new K.T.MeshBasicMaterial({color:0x1a1a4a,transparent:true,opacity:.75,depthWrite:false}));ico.position.copy(c);K.add(ico,(e)=>{ico.scale.setScalar(1+e.t*5);ico.material.opacity=.75*(1-e.t/.5);return e.t<.5});
   for(let i=0;i<24;i++){const s=glowBox(K,.06,.06,.06,i%4?0xeaf2ff:0xb89aff,0,0,0,.95);s.castShadow=false;const v=K.V(Math.random()-.5,Math.random()*.8,Math.random()-.5).normalize().multiplyScalar(3+Math.random()*3);s.position.copy(c);K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);v.multiplyScalar(.95);s.material.opacity=.95*(1-e.t/.7);return e.t<.7})}
   K.lamp(0x7a5ae8,(e)=>e.t<.9&&[c,e.t<.15?e.t/.15*.7:.7*(1-(e.t-.15)/.75)],.7);K.dust(foe.pos,12,.5,0x3a3448,1.6)})});
 return T+.45};

// ---------------- the Mystic Beast ----------------
// sculpted like the Beast Titan: each part one faceted surface; short tawny fur, a huge mane of long cream locks
const LB=0x9a6234,LB2=0x7a4a24,LB3=0xb87a44,MN=0xe8dcb0,MN2=0xd4c490,MN3=0xf2ead0,MN4=0xc0ae78,GLD=0xd0a840,GLD2=0x8a6a24;
const maneCol=()=>pick(MN,MN,MN2,MN3,MN4);
function paw(K,par,sd){const g=K.group();g.position.set(0,-.55,.02);par.add(g);g.add(K.box(.2,.1,.2,LB,0,-.02,.04));
 for(let i=0;i<4;i++){const x=(-.07+i*.047)*sd,f1=K.group();f1.position.set(x,-.05,.12);f1.rotation.x=.5;g.add(f1);f1.add(K.box(.045,.045,.1,LB3,0,0,.05));const f2=K.group();f2.position.set(0,0,.1);f2.rotation.x=.6;f1.add(f2);f2.add(K.box(.04,.04,.07,LB3,0,0,.035));
  const cl=new K.T.Mesh(new K.T.ConeGeometry(.022,.1,4),K.M(0xf2eee4));cl.rotation.x=Math.PI/2+.4;cl.position.set(0,-.01,.1);f2.add(cl)}
 const th=K.group();th.position.set(.1*sd,-.02,.04);th.rotation.set(.3,0,-sd*.7);g.add(th);th.add(K.box(.05,.05,.11,LB3,0,0,.055));const tc=new K.T.Mesh(new K.T.ConeGeometry(.02,.08,4),K.M(0xf2eee4));tc.rotation.x=Math.PI/2;tc.position.set(0,0,.13);th.add(tc);return g}
function mbBuild(K){SEED=23;const g=K.group(),b={};const hip=.8;b.legH=.76;const bones=new Set(),acc=new Map();
 const furC=(u,a)=>Math.cos(a)>.35?pick(LB3,LB):pick(LB,LB2,LB);
 for(const [sd,k] of [[-1,'L'],[1,'R']]){const l=K.group();l.position.set(sd*.19,hip,0);g.add(l);
  const th=surfOf(K,[[0,-.42],[.12,-.38],[.15,-.26],[.17,-.1],[.18,.03],[.12,.12],[0,.14]],1,1.05);shell(K,acc,LB2,th,7,10,.01);fur(K,acc,th,{u0:.2,u1:.9,rows:4,per:12,len:.07,out:.05,col:furC});flush(K,acc,l);
  const sh=K.group();sh.position.y=-.38;l.add(sh);const shin=surfOf(K,[[0,-.34],[.07,-.32],[.1,-.2],[.115,-.06],[.1,.05],[0,.08]],1,1.05);shell(K,acc,LB2,shin,5,9,.008);flush(K,acc,sh);
  const ft=K.group();ft.position.y=-.36;sh.add(ft);ft.add(K.box(.18,.07,.3,LB,0,-.01,.06));for(let i=0;i<4;i++){ft.add(K.box(.04,.05,.07,LB3,-.06+i*.04,-.015,.23));const c=new K.T.Mesh(new K.T.ConeGeometry(.016,.06,4),K.M(0xf2eee4));c.rotation.x=Math.PI/2;c.position.set(-.06+i*.04,-.02,.28);ft.add(c)}
  b['l'+k]=l;b['l'+k+'k']=sh;bones.add(l).add(sh)}
 b.body=K.group();b.body.position.y=hip;g.add(b.body);bones.add(b.body);
 // a muscled trunk leaning forward: narrow waist, broad chest and lats, slabs of pectoral, a ridged belly
 const torso=surfOf(K,[[0,-.04],[.2,-.02],[.25,.1],[.27,.22],[.32,.36],[.4,.5],[.44,.62],[.42,.72],[.32,.8],[.16,.86],[0,.88]],1,.68,(p,u,a)=>{const c=Math.cos(a);if(c>0){const pec=Math.max(0,Math.sin((u-.5)*Math.PI/.25))*(u>.5&&u<.75?1:0);p.z+=.05*pec*c;p.z+=.02*c*Math.sin(u*40)*(u>.12&&u<.45?1:0)}p.z+=.12*p.y*p.y});
 shell(K,acc,(u,a)=>Math.cos(a)>.4&&u<.6?LB3:LB,torso,12,14,.01);fur(K,acc,torso,{u0:.08,u1:.55,rows:5,per:16,len:.07,out:.05,col:furC,skip:(u,a)=>Math.cos(a)>.4});
 // the mane: long cream locks over the shoulders, chest and back, longest down the back
 fur(K,acc,torso,{u0:.6,u1:.96,rows:6,per:22,len:(u,a)=>.26+.16*Math.max(0,-Math.cos(a))+.08*(1-u),w:.11,out:.25,col:maneCol});flush(K,acc,b.body);
 // arms: heavy shoulders, thick forearms banded with gold bracelets (a lattice of diamonds), clawed hands
 for(const [sd,k] of [[-1,'L'],[1,'R']]){const u=K.group();u.position.set(sd*.47,.7,0);b.body.add(u);
  const ua=surfOf(K,[[0,-.56],[.1,-.5],[.13,-.38],[.15,-.22],[.17,-.06],[.17,.06],[.1,.15],[0,.17]],1,1.05);shell(K,acc,LB,ua,8,10,.01);fur(K,acc,ua,{u0:.5,u1:.95,rows:3,per:14,len:.18,w:.08,out:.25,col:maneCol});flush(K,acc,u);
  const lo=K.group();lo.position.y=-.5;u.add(lo);const fa=surfOf(K,[[0,-.52],[.09,-.48],[.12,-.36],[.14,-.2],[.13,-.05],[.1,.04],[0,.07]],1.05,1);shell(K,acc,LB,fa,7,10,.01);flush(K,acc,lo);
  const br=K.cyl(.15,.15,.14,GLD,0,-.38,0,10);lo.add(br);for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const d=K.box(.05,.05,.012,GLD2,Math.sin(a)*.152,-.38,Math.cos(a)*.152);d.rotation.set(0,a,Math.PI/4);lo.add(d)}lo.add(K.cyl(.155,.155,.025,GLD2,0,-.315,0,10),K.cyl(.155,.155,.025,GLD2,0,-.445,0,10));
  b['a'+k]=u;b['a'+k+'f']=lo;lo.userData.len=.55;b['hand'+k]=paw(K,lo,sd);bones.add(u).add(lo).add(b['hand'+k])}
 b.aL.userData.len=b.aR.userData.len=.52;
 // the lion's head thrust forward: broad skull, heavy brow, a long muzzle with a dark nose, red eyes under the brow,
 // fangs; the lower jaw drops for the roar
 b.head=K.group();b.head.position.set(0,.84,.2);b.body.add(b.head);bones.add(b.head);
 const skull=surfOf(K,[[0,0],[.11,.02],[.15,.09],[.16,.17],[.15,.25],[.1,.31],[0,.33]],1,.95);shell(K,acc,LB,skull,7,12);flush(K,acc,b.head);
 const muz=K.group();muz.position.set(0,.11,.13);b.head.add(muz);muz.add(K.box(.17,.1,.16,LB3,0,0,.04),K.box(.13,.06,.06,LB3,0,-.02,.13),K.box(.08,.05,.05,0x3a2014,0,.035,.15),K.box(.022,.08,.012,0x5a3020,0,-.02,.162));
 for(const sd of [-1,1]){muz.add(K.box(.06,.05,.06,0xc89a64,sd*.05,-.04,.11));const f=new K.T.Mesh(new K.T.ConeGeometry(.016,.07,4),K.M(0xf4f0e4));f.rotation.x=Math.PI;f.position.set(sd*.04,-.08,.14);muz.add(f)}
 const brow=K.box(.26,.04,.06,LB2,0,.2,.13);brow.rotation.x=-.3;b.head.add(brow);
 b.eyes=[];for(const sd of [-1,1]){const w=K.box(.05,.025,.012,0xf0e0c0,sd*.065,.17,.15);const e=K.box(.026,.022,.012,0xc8301a,sd*.065,.17,.157);b.head.add(w,e);b.eyes.push(e)}
 b.jaw=K.group();b.jaw.position.set(0,.06,.12);b.head.add(b.jaw);bones.add(b.jaw);b.jaw.add(K.box(.13,.04,.16,LB3,0,-.02,.06),K.box(.11,.02,.12,0x6a1a1a,0,.005,.05));for(const sd of [-1,1]){const f=new K.T.Mesh(new K.T.ConeGeometry(.014,.05,4),K.M(0xf4f0e4));f.position.set(sd*.04,.02,.12);b.jaw.add(f)}
 // the mane round the face: a great ruff of long cream locks flaring out from behind the face and over the crown
 b.hair=K.group();b.head.add(b.hair);bones.add(b.hair);
 const hs=surfOf(K,[[0,-.03],[.13,0],[.18,.08],[.19,.17],[.18,.27],[.13,.34],[0,.37]],1,1,p=>{p.z-=.03});const face=(u,a)=>Math.cos(a)>.5&&u>.12&&u<.75;
 fur(K,acc,hs,{u0:.05,u1:.95,rows:7,per:18,len:(u,a)=>.2+.14*Math.max(0,-Math.cos(a)),w:.1,out:.35,back:K.V(0,-.5,-1),skip:face,col:maneCol});
 for(let i=0;i<22;i++){const t=i/22*Math.PI*2;const R=K.V(Math.sin(t)*.16,.17+Math.cos(t)*.19,.08);const n=K.V(Math.sin(t),Math.cos(t),.25).normalize();const d=K.V(Math.sin(t),Math.cos(t)-.35,-.2).normalize();tuft(K,acc,maneCol(),R,n,d,.24+rnd()*.1,.1)}
 for(let i=0;i<8;i++){const x=-.12+i*.034;tuft(K,acc,maneCol(),K.V(x,.32,.06),K.V(0,.7,.7).normalize(),K.V(x*.8,.6,.8).normalize(),.16,.08)}
 flush(K,acc,b.hair);
 // the tail: a tawny rope ending in a cream tuft
 const tl=K.group();tl.position.set(0,.02,-.2);b.body.add(tl);for(let i=0;i<7;i++){const s=K.box(.06,.06,.16,LB,0,-.05-i*.05,-.06-i*.12);s.rotation.x=.4-i*.08;tl.add(s)}tl.add(K.box(.14,.14,.18,MN2,0,-.42,-.92));
 for(const bn of bones)bake(K,bn,bones);
 g.scale.setScalar(2.25);g.userData.b=b;return g}
function mbIdle(f,t,dt){const b=f.b,p=f.pose;if(!b.aR)return;const k=1-Math.exp(-10*dt);const br=Math.sin(t*1.4)*.03;
 for(const [a,sd] of [['aR',1],['aL',-1]]){if(p[a]==null)b[a].rotation.x+=((-.3+br)-b[a].rotation.x)*k;if(p[a+'z']==null)b[a].rotation.z+=(sd*.2-b[a].rotation.z)*k;if(p[a+'f']==null)b[a+'f'].rotation.x+=(-.4-b[a+'f'].rotation.x)*k}
 if(b.jaw)b.jaw.rotation.x+=((p.jaw??0)-b.jaw.rotation.x)*k;if(b.hair){const s=1+(p.mane??0);b.hair.scale.x+=(s-b.hair.scale.x)*k;b.hair.scale.y=b.hair.scale.z=b.hair.scale.x}
 if(b.eyes){const on=(p.jaw??0)>.3;for(const e of b.eyes)e.material.emissive&&e.material.emissive.setHex(on?0x8a1a0a:0)}}
F.mbeast={height:4.4,idle:mbIdle,build:K=>mbBuild(K)};
// Disaster Roar (the card: the beast's face, mane flared, roaring): he rears back, then thrusts his head forward and
// roars: the jaw drops, the mane flares out, his eyes burn red; rings of sound roll across the stage, tearing up dust,
// and the enemy is pinned flinching where they stand
MV.beast_roar=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.6);
 swing(K,me,[[0,REST],[.25,{lean:-.15,look:-.35,aR:-.6,aRz:.6,aL:-.6,aLz:-.6,crouch:.05}],[.4,{lean:.25,look:.1,aR:-.5,aRz:.9,aRf:-.6,aL:-.5,aLz:-.9,aLf:-.6,crouch:.2,jaw:.75,mane:.22},'out'],[1.15,{lean:.25,look:.12,aR:-.5,aRz:.9,aRf:-.6,aL:-.5,aLz:-.9,aLf:-.6,crouch:.2,jaw:.75,mane:.22}],[1.45,REST]],{hold:.05,rate:16});
 for(let i=0;i<6;i++)K.at(.42+i*.12,()=>{if(me.o!==o0)return;const p=K.head(me).addScaledVector(f,.5);const rg=new K.T.Mesh(new K.T.TorusGeometry(.6,.05,4,20),new K.T.MeshBasicMaterial({color:0xd8e8ff,transparent:true,opacity:.6,depthWrite:false}));rg.position.copy(p);rg.lookAt(p.clone().add(f));
  K.add(rg,(e,dt)=>{rg.position.addScaledVector(f,dt*7).add(K.V(0,-dt*1.4,0));rg.scale.setScalar(1+e.t*3.5);rg.material.opacity=.6*(1-e.t/.55);return e.t<.55});
  const g0=me.pos.clone().addScaledVector(f,1.6+i*.4);K.dust(g0,4,.35,0x8a7a6a,.9)});
 K.at(.55,()=>{K.flag(foe,'hold',.9);K.pose(foe,{aR:-1.2,aRz:-.5,aRf:-1.6,aL:-1.2,aLz:.5,aLf:-1.6,crouch:.15,look:.25,lean:-.15},.9);K.impact(.06,2)});
 K.lamp(0xc83a2a,(e)=>me.o===o0&&e.t<1.1&&[K.head(me),e.t<.4?0:.25],.35);return .5};
// Demon-Level Crush (the card: the beast's clawed hand slammed down on the street, the pavement cracking): he rears up
// with one great arm raised, lunges in and brings the paw crashing down on the enemy - claws first - the pavement
// cracks in a star round the blow and chunks of it fly
MV.beast_crush=(K,me,foe)=>{const f=fwd(K,me),side=K.V(-f.z,0,f.x),home=me.pos.clone();hold(K,me,1.9);const spot=spotBy(K,me,foe,3.0,0);K.hop(me,spot,.3,.4,.5);K.hop(me,home,1.25,.45,.6);
 swing(K,me,[[0,REST],[.3,{lean:-.25,look:-.2,aR:-2.9,aRz:.3,aRf:-.5,aL:-.6,aLz:-.5,crouch:.1}],[.62,{lean:-.2,look:-.1,aR:-3.0,aRz:.25,aRf:-.4,aL:-.8,aLz:-.5,crouch:.05}],
  [.76,{lean:.55,look:.3,aR:-1.4,aRz:.1,aRf:-.1,aL:-.9,aLz:-.4,aLf:-.5,crouch:.45},'out'],[1.1,{lean:.5,look:.25,aR:-1.3,aRz:.1,aRf:-.1,aL:-1.2,aLz:-.4,aLf:-.3,crouch:.4}],[1.32,{lean:.1,look:.1,aR:-.6,aL:-.6,aLz:-.3,aLf:-.3,crouch:.15}],[1.6,REST]],{hold:.05,rate:24});
 K.at(.76,()=>{const c=foe.pos.clone().setY(.03);K.impact(.3,4.6);K.knock(foe,1.4,.2,.3);K.dust(c,16,.6,0x8a7a6a,1.8);K.flatRing(c,0x6a5a4a,2.4,.5,.7);
  for(let i=0;i<9;i++){const a=i/9*6.28+Math.random()*.3;for(let k=0;k<4;k++){const cr=K.box(.4,.03,.06,0x2a2420,0,0,0);cr.castShadow=false;const r=.35+k*.38;cr.position.copy(c).add(K.V(Math.cos(a+k*.08)*r,.012,Math.sin(a+k*.08)*r));cr.rotation.y=-a-k*.08;K.add(cr,(e)=>e.t<2.2)}}
  for(let i=0;i<14;i++){const s=fxBox(K,.18+Math.random()*.16,.1,.18,i%2?0xa07070:0x8a8478,1);const v=K.V(Math.random()-.5,1.2+Math.random(),Math.random()-.5).normalize().multiplyScalar(4+Math.random()*3);s.position.copy(c);K.add(s,(e,dt)=>{v.y-=12*dt;s.position.addScaledVector(v,dt);s.rotation.x+=dt*8;return e.t<1.1&&s.position.y>-.2})}});
 return .76};

// ---------------- Psykos ----------------
const PH=0x8ad8c8,PH2=0x6ac0b0,PH3=0xa8e8da,PSK=0xf6e6dc,PC=0xd8cce8,PC2=0xb8a8d0,PTR=0xd8b048;
F.psykos={height:1.62,build:K=>{const {g,b}=person(K,{top:PC,pants:PC,sleeve:PC,cuff:PC2,hand:PSK,skin:PSK,shoe:0x5a4a78,hip:.8,legH:.76,neck:.68,eye:0x3a8a5a,eh:.03,brow:PH2,browTilt:-.1,mouth:0xc05a6a,mw:.045,bw:.3,bd:.19});
 // the long lilac coat: a high collar, gold trim down the front, a sash at the waist; skirts hinged at the waist
 b.body.add(K.box(.2,.06,.17,PC2,0,.56,0),K.box(.03,.42,.012,PTR,.04,.3,.101),K.box(.32,.05,.2,PC2,0,.08,0),K.box(.04,.04,.012,PTR,.04,.42,.104),K.box(.04,.04,.012,PTR,.04,.28,.104));
 for(const [sd,z] of [[-1,1],[1,1],[0,-1]]){const pv=K.group();pv.position.set(sd*.08,.05,z*.08);b.body.add(pv);pv.add(K.box(sd?.15:.3,.62,.03,PC,0,-.31,z*.025),K.box(sd?.15:.3,.03,.035,PTR,0,-.6,z*.025));if(sd)pv.add(K.box(.02,.62,.036,PTR,-sd*.065,-.31,z*.025))}
 // black glasses: two frames and a bridge over the eyes
 for(const sd of [-1,1]){const x=sd*.065;b.head.add(K.box(.085,.012,.012,0x141414,x,.188,.151),K.box(.085,.012,.012,0x141414,x,.142,.151),K.box(.012,.058,.012,0x141414,x-.042,.165,.151),K.box(.012,.058,.012,0x141414,x+.042,.165,.151),K.box(.012,.012,.15,0x141414,sd*.14,.18,.07))}
 b.head.add(K.box(.04,.012,.012,0x141414,0,.175,.151));
 // long wavy pale-aquamarine hair: a full crown, a side-parted fringe, and waving locks falling to the waist
 const H=K.group(cap(K,PH2,1.08,.25));for(let i=0;i<16;i++){const a=-1.9+i/15*3.8;const sx=Math.sin(a),cz=-Math.cos(a);const L=i%2?.95:.8;const w=(k)=>.03*Math.sin(k*2.4+i);
  H.add(strand(K,pick(PH,PH2,PH3),[[sx*.14,.27,cz*.11],[sx*.2+w(1),.05,cz*.18],[sx*.22+w(2),-.25,cz*.2],[sx*.21+w(3),-.55,cz*.2],[sx*.2+w(4),-L,cz*.18]],.06,.016))}
 for(const [x,y] of [[-.1,.06],[-.05,.04],[.02,.08],[.08,.1]])H.add(strand(K,PH3,[[x,.3,.1],[x+.03,.24,.145],[x+.05,y+.1,.15],[x+.06,y,.142]],.04,.01));
 b.head.add(H);b.hair=H;g.userData.b=b;return g}};
// Psychic Barrage (the card: blasts of psychic force streaking across a ruined city): she lifts a hand; slabs of rubble
// tear out of the ground round her, glowing violet, and she hurls them at the enemy in volleys, each with a streak of
// violet force
MV.psykos_barrage=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,1.5);
 swing(K,me,[[0,REST],[.2,{aR:-2.2,aRz:.4,aRf:-.3,look:-.1,lean:-.05,twist:.15}],[.5,{aR:-1.5,aRz:.1,aRf:-.1,look:.05,lean:.05,twist:-.1},'out'],[1.0,{aR:-1.5,aRz:.1,aRf:-.1}],[1.3,REST]],{hold:.05,rate:22});
 for(let i=0;i<9;i++){const sd=i%2?1:-1,row=i%3;const rw=.26+((i*5)%3)*.08,rh=.16+((i*3)%3)*.06;const rb=fxBox(K,rw,rh,.22,i%3?0x8a8478:0x6a6660,1);rb.castShadow=false;const glow=glowBox(K,rw+.08,rh+.08,.3,0xb06aff,0,0,0,.4);glow.castShadow=false;rb.add(glow);
  const st=me.pos.clone().addScaledVector(side,sd*(.7+row*.35)).addScaledVector(f,-.3+row*.25),hover=st.clone().add(K.V(0,1.3+row*.35,0));let tg=null;const ht=.55+Math.floor(i/3)*.15+(i%3)*.03;rb.position.copy(st).setY(-.2);rb.visible=false;
  K.at(.12+i*.02,()=>{if(me.o!==o0)return;rb.visible=true;K.dust(st,2,.25,0x6a6660,.4);K.add(rb,(e)=>{const t=e.t+.12+i*.02;rb.rotation.x+=.03;rb.rotation.y+=.02;
   if(t<ht-.18){rb.position.lerpVectors(st.clone().setY(-.2),hover,ease(clamp01((t-.12-i*.02)/.3))).add(K.V(0,Math.sin(t*6+i)*.05,0));return true}
   if(!tg)tg=K.chest(foe).add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.4,(Math.random()-.5)*.3));const k=clamp01((t-ht+.18)/.18);rb.position.lerpVectors(hover,tg,k*k).add(K.V(0,Math.sin(k*Math.PI)*.3,0));if(k>=1){return false}return true})});
  K.at(ht,()=>{const p=K.chest(foe);for(let k=0;k<5;k++){const s=fxBox(K,.1,.1,.1,0x8a8478,1);const v=K.V(Math.random()-.5,Math.random()*.8,Math.random()-.5).normalize().multiplyScalar(3);s.position.copy(p);K.add(s,(e,dt)=>{v.y-=9*dt;s.position.addScaledVector(v,dt);return e.t<.5})}
   const bm=glowBox(K,.1,.1,1,0xc89aff,0,0,0,.7);bm.castShadow=false;bm.position.copy(hover).lerp(p,.5);bm.lookAt(p);bm.scale.z=hover.distanceTo(p);K.add(bm,(e)=>{bm.material.opacity=.7*(1-e.t/.2);return e.t<.2});
   if(i%3===2){K.impact(.06,1.6);K.knock(foe,i===8?1.2:.3,i===8?.25:.03,i===8?.2:0)}})}
 K.lamp(0x9a5ae8,(e)=>me.o===o0&&e.t<1.2&&[K.chest(me),.2],.35);return .61};
// Psykos and Orochi (the card: Psykos rising out of Orochi): she spreads her hands; behind her Orochi, the Monster
// King, rises out of the ground - a dark grey-green giant whose back sprouts long dragon heads - the heads curl round
// her (never through her) and fan out in front of her as a wall, jaws open at the enemy, while a violet barrier closes
// round her; then he sinks back into the ground
const OR=0x3a4a3a,OR2=0x2a362c,OR3=0x5a6a4a;
function dragonHead(K){const h=K.group();h.add(K.box(.36,.26,.5,OR,0,0,0),K.box(.3,.1,.34,OR3,0,-.1,.3),K.box(.34,.08,.06,OR2,0,.14,.1));const jaw=K.group();jaw.position.set(0,-.12,.05);h.add(jaw);jaw.add(K.box(.28,.08,.4,OR2,0,-.04,.2));
 for(const sd of [-1,1]){h.add(K.box(.07,.05,.02,0xe8c030,sd*.12,.06,.22),K.box(.05,.22,.05,OR2,sd*.12,.18,-.18));for(let i=0;i<3;i++){const t=new K.T.Mesh(new K.T.ConeGeometry(.02,.07,4),K.M(0xf0ece0));t.rotation.x=Math.PI;t.position.set(sd*.1,-.14,.2+i*.09);h.add(t)}}
 h.userData.jaw=jaw;h.traverse(m=>{if(m.isMesh)m.castShadow=false});return h}
function neckG(K,n=14){return chainG(K,n,(i,n)=>{const r=.24*(1-i/n*.35);const m=K.box(r,r,1,i%2?OR:OR2,0,0,0);if(i%3===0)m.add(K.box(r*.5,r*.4,.6,OR3,0,r*.5,0));return m})}
// Orochi's upper body: one faceted muscular trunk (no boxes), heavy shoulders, a head with long black hair falling
// over the shoulders, yellow eyes, a ridge of horn-like spines down the back where the dragon necks grow from
function orochiBody(K){SEED=41;const g=K.group(),acc=new Map();
 const tr=surfOf(K,[[0,-.2],[.75,0],[.85,.4],[.95,.8],[1.15,1.15],[1.2,1.4],[.9,1.62],[.45,1.75],[0,1.8]],1,.6,(p,u,a)=>{const c=Math.cos(a);if(c>0&&u>.45&&u<.8)p.z+=.12*c;p.z-=.25*Math.max(0,-c)*Math.sin(u*Math.PI)});
 shell(K,acc,(u,a)=>Math.cos(a)>.3&&u>.3&&u<.8?OR3:OR,tr,10,16,.03);flush(K,acc,g);
 for(const sd of [-1,1]){const sh=surfOf(K,[[0,-.5],[.35,-.4],[.45,-.1],[.42,.2],[0,.35]],1,1);const sg=K.group();sg.position.set(sd*1.2,1.35,0);g.add(sg);shell(K,acc,OR,sh,5,10,.02);flush(K,acc,sg)}
 const hd=K.group();hd.position.set(0,1.9,.15);g.add(hd);const sk=surfOf(K,[[0,0],[.28,.05],[.36,.25],[.34,.45],[.22,.6],[0,.65]],1,1);shell(K,acc,OR3,sk,6,10,.01);flush(K,acc,hd);
 for(const sd of [-1,1])hd.add(K.box(.14,.05,.02,0xe8c030,sd*.13,.34,.36),K.box(.16,.04,.04,OR2,sd*.13,.41,.35));hd.add(K.box(.22,.04,.03,0x1a1010,0,.14,.34));
 for(let i=0;i<14;i++){const a=-2.2+i/13*4.4;const x=Math.sin(a)*.32,z=-Math.cos(a)*.3;hd.add(strand(K,i%2?0x141814:0x1e241e,[[x,.55,z],[x*1.4,.25,z*1.3],[x*1.7,-.3,z*1.4],[x*1.8,-.9,z*1.3]],.12,.03))}
 for(let i=0;i<7;i++){const s=K.box(.14,.7-i*.05,.14,0x1a1e1a,0,1.45-i*.22,-.75+i*.05);s.rotation.x=-.6;g.add(s)}
 g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
MV.psykos_shield=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x),up=K.V(0,1,0);hold(K,me,1.9);
 swing(K,me,[[0,REST],[.25,{aR:-1.2,aRz:.9,aRf:-.3,aL:-1.2,aLz:-.9,aLf:-.3,look:-.15,lean:-.05}],[1.5,{aR:-1.2,aRz:.9,aRf:-.3,aL:-1.2,aLz:-.9,aLf:-.3,look:-.1}],[1.8,REST]],{hold:.05,rate:18});
 // Orochi's shoulders and head rising out of the ground behind her
 const back=me.pos.clone().addScaledVector(f,-2.4);const bod=orochiBody(K);
bod.traverse(m=>{if(m.isMesh)m.castShadow=false});bod.position.copy(back).setY(-3);bod.rotation.y=Math.atan2(f.x,f.z);
 K.at(.15,()=>{if(me.o!==o0)return;K.dust(back,10,.5,0x3a3a34,1.6);K.add(bod,(e)=>{if(me.o!==o0)return false;const k=e.t<.4?ease(e.t/.4):e.t<1.3?1:1-ease(clamp01((e.t-1.3)/.35));bod.position.y=-3+3*k;return e.t<1.68})});
 // five dragon heads on long necks from his back: up over her head and round her sides, fanned out in front of her
 for(let i=0;i<5;i++){const sp=i-2;const nk=neckG(K,14),hd=dragonHead(K);
  const B=()=>back.clone().setY(bod.position.y+1.6).addScaledVector(side,sp*.3).addScaledVector(f,-.5);
  const over=()=>me.pos.clone().addScaledVector(f,-.6).addScaledVector(side,sp*.55+(sp===0?.0:0)).setY(2.6+Math.abs(sp)*.1);
  const out=()=>me.pos.clone().addScaledVector(f,1.1+(2-Math.abs(sp))*.15).addScaledVector(side,sp*.6).setY(1.0+(i%2)*.4);
  K.at(.3+i*.05,()=>{if(me.o!==o0)return;K.add(nk,(e)=>{if(me.o!==o0)return false;const t=e.t,grow=t<.45?Math.max(.05,ease(t/.45)):t>1.0?Math.max(.03,1-ease(clamp01((t-1.0)/.3))):1;
    const b0=B(),o=over(),T=out().lerp(o,1-Math.min(1,grow*1.2));const pts=[b0,b0.clone().lerp(o,.5).add(K.V(0,.4,0)),o,T];layPts(K,nk,pts,grow);
    if(!hd.parent)K.add(hd,()=>nk.parent!=null);const tip=nk.userData.cv.getPoint(grow),pre=nk.userData.cv.getPoint(Math.max(0,grow-.05));hd.position.copy(tip);hd.lookAt(tip.clone().multiplyScalar(2).sub(pre));
    hd.userData.jaw.rotation.x=t>.45&&t<1.0?.5+Math.sin(t*12+i)*.15:.1;return t<1.35})})}
 // the barrier: a faceted violet shell closing round her
 const sh=new K.T.Mesh(new K.T.IcosahedronGeometry(1.0,1),new K.T.MeshLambertMaterial({color:0xb08aff,transparent:true,opacity:.22,flatShading:true,depthWrite:false}));sh.castShadow=false;
 K.at(.5,()=>{if(me.o!==o0)return;K.add(sh,(e)=>{if(me.o!==o0)return false;sh.position.copy(K.chest(me));const k=e.t<.25?ease(e.t/.25):1;sh.scale.setScalar(Math.max(.05,k*(1+Math.sin(e.t*9)*.03)));sh.material.opacity=.22*(1-clamp01((e.t-.9)/.3));sh.rotation.y+=.01;return e.t<1.2})});
 K.at(.75,()=>{if(me.o===o0)K.ring(K.chest(me),0xc8a8ff,1.1,.35,.6)});return .6};
// Psychokinetic Crush (the card: a sphere of force with the enemy caught inside): she points; a violet sphere of force
// closes round the enemy and lifts them off the ground, then her hand clenches and the sphere crushes in, crackling,
// and slams them down into the ground
MV.psykos_crush=(K,me,foe)=>{const o0=me.o;hold(K,me,1.9);
 swing(K,me,[[0,REST],[.2,{aR:-1.6,aRz:.1,aRf:-.1,look:.05}],[.5,{aR:-2.1,aRz:.1,aRf:-.4,look:-.1}],[.85,{aR:-2.2,aRz:.1,aRf:-1.2,look:-.1,lean:.05},'out'],[1.1,{aR:-1.2,aRz:.1,aRf:-.2,lean:.12,crouch:.1},'out'],[1.5,REST]],{hold:.05,rate:24});
 const sp=new K.T.Mesh(new K.T.IcosahedronGeometry(.85,1),new K.T.MeshLambertMaterial({color:0xa06aff,transparent:true,opacity:.35,flatShading:true,depthWrite:false}));sp.castShadow=false;
 K.at(.2,()=>{K.flag(foe,'hold',1.2);K.pose(foe,{aR:-.5,aRz:.6,aL:-.5,aLz:-.6,crouch:.25,look:.2},1.0);let base=null;
  K.add(sp,(e)=>{const t=e.t;const lift=t<.6?ease(clamp01(t/.5))*1.2:t<.9?1.2:Math.max(0,1.2-(t-.9)*12);foe.o.position.y+=lift;sp.position.copy(foe.pos).add(K.V(0,foe.h*.5+lift,0));
   const s=t<.2?ease(t/.2):t<.65?1:t<.9?1-.4*ease((t-.65)/.25):.6;sp.scale.setScalar(Math.max(.05,s*(foe.h/1.8)*1.1));sp.rotation.y+=.04;sp.material.opacity=t<.95?.35:Math.max(0,.35-(t-.95)*2);return t<1.15})});
 for(let i=0;i<8;i++)K.at(.7+i*.03,()=>zap(K,K.chest(foe).add(K.V(0,1.2,0)),.55,5,0xd8b8ff,.14));
 K.at(.72,()=>{K.impact(.06,1.8);sparkle(K,K.chest(foe).add(K.V(0,1.2,0)),0xd8b8ff,10,.5,.4)});
 K.at(1.0,()=>{const c=foe.pos.clone().setY(.03);K.impact(.22,3.8);K.knock(foe,.4,.1,0);K.dust(c,14,.5,0x5a5048,1.5);K.flatRing(c,0x8a6ad8,2.0,.45,.7);for(let i=0;i<8;i++){const cr=K.box(.5,.03,.06,0x1a1618,0,0,0);cr.castShadow=false;const a=i/8*6.28;cr.position.copy(c).add(K.V(Math.cos(a)*.6,.01,Math.sin(a)*.6));cr.rotation.y=-a;K.add(cr,(e)=>e.t<2)}});
 K.lamp(0x9a5ae8,(e)=>e.t<1.3&&[K.chest(foe),e.t<.3?e.t:.3],.4);return 1.0};

S3.wins=S3.wins||{};
S3.wins.garou=(K,me)=>{K.pose(me,{aR:-1.3,aRz:.4,aRf:-.6,aL:-.6,aLz:-.6,aLf:-1.4,crouch:.2,twist:-.25,look:-.15,lean:.05})};
S3.wins.mbeast=(K,me)=>{K.pose(me,{aR:-2.6,aRz:.6,aRf:-.3,aL:-2.6,aLz:-.6,aLf:-.3,look:-.5,lean:-.2,jaw:.7,mane:.2})};
S3.wins.psykos=(K,me)=>{K.pose(me,{aR:-1.1,aRz:-.75,aRf:-2.3,aL:-.25,aLz:.6,aLf:-1.2,look:-.1,twist:.15})};

// ---------- grounds ----------
// the Monster Association's caverns deep under Z-City: a dark rock floor split by cracks, slabs of the city's concrete
// fallen from above with bent rebar, stalagmites and great rock columns, violet crystal clusters glowing in the rock,
// egg sacs of monsters, an old sewer pipe broken open, and glowing spores drifting in the gloom
G.mahq=K=>{const T=K.T,r=K.rnd;K.floor(.05);K.bg(0x0a0810);K.sun(0xd8c8f8,.85,[-3,10,4]);K.hemi(0x7a6a9a,0x241e2a,1.05);
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0x16121c));far.rotation.x=-Math.PI/2;far.position.y=-.3;K.world(far);K.world(K.box(30,.3,34,0x3a3642,-4,-.15,0));
 {const c=[];for(let i=0;i<240;i++){const s=.3+r()*.6;c.push([s,.03,s*.7,[0x34303a,0x2a2630,0x3a3440][Math.floor(r()*3)],-14+r()*24,.015,-16+r()*32])}
  for(let i=0;i<26;i++){const x=-12+r()*18,z=-15+r()*30;if(Math.abs(x+1)<3&&Math.abs(z)<4.5)continue;const a=r()*3;for(let k=0;k<5;k++)c.push([.5,.012,.05,0x121016,x+Math.cos(a+k*.4)*k*.45,.032,z+Math.sin(a+k*.4)*k*.45])}
  // rubble round the edges and stalagmites
  for(let k=0;k<10;k++){const cx=-11+r()*7,cz=-15+r()*30;for(let i=0;i<10;i++){const sz=.15+r()*.35;c.push([sz,sz*.7,sz,[0x3a3640,0x4a4650,0x2e2a34][i%3],cx+(r()-.5)*1.6,sz*.35,cz+(r()-.5)*1.6])}}
  for(let i=0;i<22;i++){const x=-14+r()*8,z=-17+r()*34,h=.8+r()*2.2;for(let k=0;k<4;k++){const w=(.7-k*.15)*(.6+r()*.5);c.push([w,h/4,w,[0x3a3640,0x34303a][k%2],x,h/8+k*h/4,z])}}
  for(let i=0;i<18;i++){const x=i<10?-2+r()*8:1.5+r()*6,z=i<10?-17+r()*3:-12+r()*4,h=.6+r()*1.4;for(let k=0;k<3;k++){const w=(.5-k*.12);c.push([w,h/3,w,0x3a3640,x,h/6+k*h/3,z])}}K.scatter(c)}
 // great rock columns rising into the dark
 for(const [x,z,w] of [[-12,-6,2.2],[-9,-14,1.8],[-14,5,2.6],[-6,-18,2],[-13,13,2.2],[4.2,-11.5,1.9],[7.5,-7.8,1.4]]){K.world(K.box(w,14,w*.9,0x2a2630,x,7,z));K.world(K.box(w*1.4,1.2,w*1.3,0x34303a,x,.6,z));K.world(K.box(w*1.2,1.2,w*1.1,0x34303a,x,12.5,z))}
 // fallen slabs of the city above: concrete with road paint and bent rebar sticking out
 for(const [x,z,ry,rz] of [[-8,-9,.4,.25],[-9.5,3,1.2,-.3],[-4,-13,-.3,.18]]){const g=K.group();g.position.set(x,.5,z);g.rotation.set(0,ry,rz);g.userData.tag='slab';K.world(g);g.add(K.box(3,.4,2,0x6a6866,0,0,0),K.box(2.6,.012,.12,0xd8d0a0,0,.21,.3));for(let i=0;i<5;i++){const rb=K.box(.05,.05,.9,0x6a3a2a,-1.2+i*.6,.05,1.2);rb.rotation.x=.3+(i%2)*.4;g.add(rb)}}
 // violet crystal clusters glowing in the rock
 for(const [x,z,s] of [[-7,-6,1],[-10,-1,1.3],[-5,-15,.9],[-11,9,1.1],[2,-16,.8],[-6,8,.8],[3.4,-7.6,.9],[-1.5,-10.5,.7],[5.6,-4.2,.6]]){const g=K.group();g.position.set(x,0,z);g.userData.tag='crystal';K.world(g);for(let i=0;i<6;i++){const h=(.5+r()*.8)*s;const c=new T.Mesh(new T.ConeGeometry(.12*s,h,4),K.BM(i%2?0x9a6aff:0xc8a8ff,.9));c.position.set((r()-.5)*.6*s,h/2,(r()-.5)*.6*s);c.rotation.set((r()-.5)*.6,r(),(r()-.5)*.6);c.castShadow=false;g.add(c)}{const gl=new T.Mesh(new T.CircleGeometry(.85*s,12),K.BM(0x8a5ae8,.22));gl.rotation.x=-Math.PI/2;gl.position.y=.03;gl.castShadow=false;gl.receiveShadow=false;g.add(gl)}}
 // monster egg sacs clustered by the walls
 for(const [x,z] of [[-12,-2],[-11.5,-1],[-12.2,0],[-10,-16],[-9,-16.5]]){const e=new T.Mesh(new T.IcosahedronGeometry(.45,1),K.M(0x5a3a4a));e.scale.set(1,1.3,1);e.position.set(x,.5,z);K.world(e);K.world(K.box(.3,.02,.3,0x8a3a5a,x,.98,z))}
 // a broken sewer pipe
 {const p=K.cyl(.7,.7,8,0x4a4846,-12,1,-10,10);p.rotation.x=Math.PI/2;K.world(p);const p2=K.cyl(.72,.72,.3,0x2a2826,-12,1,-6,10);p2.rotation.x=Math.PI/2;K.world(p2);K.world(K.box(1.6,.02,2,0x2a3a2a,-11,.016,-5))}
 // glowing spores drifting up through the gloom (moving: added outside the static world)
 {const sp=[];for(let i=0;i<26;i++){const m=glowBox(K,.05,.05,.05,i%2?0xc8a8ff:0x9aff9a,0,0,0,.7);m.castShadow=false;m.position.set(-12+r()*16,r()*5,-14+r()*26);m.userData.p=r()*6.28;sp.push(m);K.ambient(m,()=>{})}
  K.ambient(null,(t,dt)=>{for(const m of sp){m.position.y+=dt*.18;m.position.x+=Math.sin(t*.7+m.userData.p)*dt*.1;if(m.position.y>5.5)m.position.y=0}})}K.fog(0x0a0810,40,90)};
// MID-1214: the middle of the fight view was bare floor (the arena's dressing sits outside the camera); low detail
// from the show here, kept off the line between the fighters
S3.dress('mahq',K=>{const T=K.T,r=K.rnd,c=[];
 /* closer to the fight: fallen concrete with bent rebar, a low cluster of violet crystal, a dark seep puddle and loose rock */
 for(const [x,z,w,ry] of [[-6.0,-2.0,1.0,.4],[3.3,-2.4,.8,-.5]]){c.push([w,.22,w*.7,0x6a6866,x,.12,z,ry,.1,.06]);const rb=K.cyl(.02,.02,.9,0x6a4a3a,x+.2,.4,z,4);rb.rotation.set(.5,ry,.9);K.world(rb)}
 {const g=K.group();g.position.set(-3.4,0,-6.6);K.world(g);for(let k=0;k<6;k++){const h=.25+r()*.4,cr=K.cone(.07+r()*.05,h,k%2?0x9a6ae0:0x7a4ac8,(r()-.5)*.5,h/2,(r()-.5)*.5,5);cr.rotation.set((r()-.5)*.7,r()*3,(r()-.5)*.7);cr.material=K.BM(k%2?0xb07af0:0x8a5ad8,1);g.add(cr)}}
 c.push([1.4,.012,.9,0x141018,-1.4,.035,4.7,.3],[.8,.012,.6,0x141018,-.8,.035,4.4,-.4]);
 for(let i=0;i<12;i++){const w=.1+r()*.22;c.push([w,.06+r()*.1,w*.8,[0x3a3640,0x4a4650,0x2e2a34][i%3],(i<6?-5.4:2.4)+(r()-.5)*2,.05,(i<6?-3.6:-1.0)+(r()-.5)*1.4,r()*3])}
 K.scatter(c)});
// a Z-City shopping street, wrecked: pink brick pavement with a yellow tactile strip along the kerb, a cracked asphalt
// road with lane lines and a crossing, shop buildings of three and four storeys (real scale), street lamps, trees in
// planters, a fallen shop sign, a delivery van on its side, a fallen lamp post and rubble
G.zcity=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x9ac0e0);K.sun(0xfff0d8,1.0,[-4,10,3]);K.hemi(0xc8d8f0,0x6a6060,.9);
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0x5a5a5e));far.rotation.x=-Math.PI/2;far.position.y=-.3;K.world(far);K.world(K.box(34,.3,40,0x4a4a50,-4,-.15,0));
 {const c=[];
  // pavement: rows of pink bricks on the -x side, kerb, yellow tactile strip
  for(let ix=0;ix<10;ix++)for(let iz=0;iz<40;iz++){const x=-12+ix*.5,z=-20+iz*1+(ix%2)*.5;c.push([.48,.02,.98,[0xb07a7c,0xa46e72,0xb88488][(ix+iz)%3],x,.01,z])}
  c.push([.3,.18,40,0x9a9894,-6.85,.09,0],[.3,.025,40,0xe0c030,-7.5,.022,0]);for(let i=0;i<80;i++)c.push([.3,.012,.05,0xc8a020,-7.5,.04,-20+i*.5]);
  // road: lane lines, a zebra crossing, cracks and potholes
  for(let i=0;i<10;i++)c.push([.15,.012,2,0xe8e8e0,-1,.005,-18+i*4]);for(let i=0;i<8;i++)c.push([3.4,.012,.45,0xe8e8e0,-3.6+3.4,.006,8+i*.9]);
  for(let i=0;i<30;i++){const x=-6+r()*12,z=-18+r()*36;if(Math.abs(x+1)<3&&Math.abs(z)<4)continue;const a=r()*3;for(let k=0;k<4;k++)c.push([.4,.01,.04,0x2a2a2e,x+Math.cos(a+k*.5)*k*.35,.008,z+Math.sin(a+k*.5)*k*.35])}
  for(let k=0;k<6;k++){const cx=-6+r()*10,cz=-16+r()*32;if(Math.abs(cx+1)<3&&Math.abs(cz)<4.5)continue;for(let i=0;i<10;i++){const sz=.12+r()*.35;c.push([sz,sz*.6,sz,[0x8a8478,0xa07070,0x6a6660][i%3],cx+(r()-.5)*1.4,sz*.3,cz+(r()-.5)*1.4])}}
  K.scatter(c)}
 // shop buildings: three and four storeys (3 m each), shop fronts with awnings, rows of windows
 const bld=(x,z,w,fl,col,ry)=>{const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;K.world(g);const H=fl*3;g.add(K.box(w,H,8,col,0,H/2,0),K.box(w+.2,.4,8.2,0x5a5a60,0,H+.2,0));
  g.add(K.box(w-.6,2.4,.06,0x2a3a4a,0,1.4,4.03),K.box(w-.4,.25,1.2,[0xc83a3a,0x3a7ac8,0x3a9a5a][Math.floor(r()*3)],0,2.8,4.5));for(let f=1;f<fl;f++)for(let i=0;i<Math.floor(w/1.6);i++){const wx=-w/2+.9+i*1.6;g.add(K.box(1.0,1.3,.06,0x6a8aa8,wx,f*3+1.5,4.03),K.box(1.1,.08,.1,0xd8d8d0,wx,f*3+.82,4.05))}
  g.add(K.box(1.6,.8,.08,[0xe8e0c0,0xf0d0d8,0xd8e8f0][Math.floor(r()*3)],w/2-1.2,3.4,4.06))};
 bld(-15,-14,9,4,0xd8ccb8,Math.PI/2);bld(-15,-4,8,3,0xc8b8a8,Math.PI/2);bld(-15,5,9,4,0xb8c0c8,Math.PI/2);bld(-15,14,8,3,0xd0c0b0,Math.PI/2);bld(-5,-24,9,5,0xc0b8b0,0);bld(5,-24,8,4,0xd8d0c0,0);
 // street lamps (6 m), trees in planters, a fallen sign, a traffic light
 const lamp=(x,z,fallen)=>{const g=K.group();g.position.set(x,0,z);K.world(g);if(fallen){g.rotation.z=Math.PI/2-.1;g.position.y=.1}g.add(K.cyl(.09,.12,6,0x5a5e66,0,3,0,6),K.box(.08,.08,1.2,0x5a5e66,0,5.9,.55),K.box(.3,.14,.5,0xe8e8e0,0,5.82,1.05))};
 lamp(-7.3,-12,0);lamp(-7.3,-2,0);lamp(-7.3,12,0);lamp(-5,4,1);
 for(const z of [-16,-7,7,16]){K.world(K.box(1.2,.5,1.2,0x8a8a86,-9.5,.25,z));K.world(K.cyl(.12,.16,2.4,0x5a4030,-9.5,1.5,z,6));for(let i=0;i<3;i++)K.world(K.box(1.8-i*.4,.7,1.8-i*.4,[0x4a7a3a,0x5a8a44,0x3a6a2e][i],-9.5,2.8+i*.6,z))}
 {const g=K.group();g.position.set(-10.5,0,-10);g.rotation.y=Math.PI/2;K.world(g);/* a shop's round sign broken off its bracket, leaning on the kerb, and two baskets of rubble-dusted fruit */
  const s=K.cyl(.75,.75,.16,0xe8e2d0,0,.72,.3,24);s.rotation.x=Math.PI/2-.25;g.add(s);const s2=K.cyl(.52,.52,.18,0xd8742a,0,.72,.31,24);s2.rotation.x=Math.PI/2-.25;g.add(s2);g.add(K.cyl(.3,.22,.3,0x9a7a4a,1.1,.15,.2,10),K.cyl(.3,.22,.3,0x9a7a4a,1.7,.15,0,10));for(let i=0;i<8;i++)g.add(K.ell(.1,.1,.1,i%2?0xd84a34:0xe8a030,1.1+(i>3?.6:0)+Math.cos(i*1.6)*.13,.33,(i>3?0:.2)+Math.sin(i*1.6)*.13,8))}
 {const g=K.group();g.position.set(-7.2,0,6.5);K.world(g);g.add(K.cyl(.08,.08,4,0x5a5e66,0,2,0,6),K.box(.3,.9,.3,0x2a2a2e,0,3.6,.15));for(let i=0;i<3;i++)g.add(K.box(.18,.18,.04,[0xc83a3a,0xd8a030,0x3ac85a][i],0,3.9-i*.28,.32))}
 // a delivery van tipped on its side
 {const g=K.group();g.position.set(-4.5,0,-8);g.rotation.y=.3;K.world(g);/* on its left side: the wheels and chassis face the road, the back doors hang open, parcels have slid out */
  const v=K.group();v.position.y=.95;v.rotation.z=Math.PI;g.add(v);v.add(K.box(1.8,1.9,3.1,0x6a9a8a,.25,0,-.5),K.box(1.4,1.86,1.2,0x7aaa9a,.02,0,1.6),K.box(.62,1.7,.06,0x24323a,.42,0,2.2),K.box(.2,1.7,4.4,0x2c2c30,-.72,0,.1),K.box(1.82,.3,3.12,0xe8e4d4,.5,0,-.5));for(const z of [1.5,-1.3])for(const y of [-.82,.82]){const w=K.cyl(.36,.36,.24,0x17181a,-.72,y,z,14);v.add(w,K.cyl(.17,.17,.26,0x9a9a96,-.72,y,z,10))}
  const d1=K.box(.05,1.6,.95,0x5a8a7a,.7,.75,-2.5);d1.rotation.y=.5;g.add(d1);const d2=K.box(1.5,.05,.9,0x5a8a7a,0,.05,-2.6);g.add(d2);for(const [x,y,z,s,a] of [[.3,.2,-2.7,.4,.3],[-.5,.16,-3.2,.32,1],[.9,.14,-3.4,.28,.6],[.3,.55,-2.6,.3,.9]])g.add(K.box(s*1.3,s,s,0xb08a5a,x,y,z).rotateY(a),K.box(s*1.32,s*.12,s*.3,0xe0d0a8,x,y,z).rotateY(a))}};
S3.groundFor=Object.assign(S3.groundFor||{},{'Garou':'mahq','Psykos':'mahq','Mystic Beast':'zcity'});
S3.meta=Object.assign(S3.meta||{},{garou_fist:{d:.62,len:1.6},garou_adapt:{d:.3,len:1.3,k:'quick'},garou_cells:{d:.4,len:1.35,k:'quick'},garou_counter:{d:.4,len:1.3,k:'quick'},garou_cosmic:{d:1.35,len:2.4,k:'big'},
 beast_roar:{d:.5,len:1.6},beast_crush:{d:.76,len:1.9,k:'big'},psykos_barrage:{d:.61,len:1.5},psykos_shield:{d:.6,len:1.9},psykos_crush:{d:1.0,len:1.9,k:'big'}});
})();
