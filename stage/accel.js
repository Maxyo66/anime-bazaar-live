// Accelerator (A Certain Scientific Railgun S, the Sisters arc), Misaka's story rival, and his ground: the night rail
// yard where he fights her under the floodlights.
// Look (anime): thin and pale, messy white hair to the jaw, red eyes; a dark long-sleeved shirt printed all over with
// a white zigzag pattern, light grey trousers, grey trainers. Vector Control: everything that touches him bounces off,
// a stomp sends the ground flying, and at the end he gathers the wind itself into a ball of plasma overhead.
// No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.jw||!S3.ed||!S3.ms)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {clamp01,ease,kiBall}=S3.fx;const {swing,spray,fxBox,bolt}=S3.tj;const {fwd,zap}=S3.ed;const {strand}=S3.fr;
const {REST,punchKeys,windCone,streaks}=S3.dk;const {after,person,cap,sparkle}=S3.sai;const {glowBox,tongueG}=S3.jw;const {strike,crackle}=S3.ms;
const SK=0xf6ece8,HW=0xf0f0f2,HW2=0xd4d4da,SHIRT=0x26262c,ZZ=0xe8e8ec,PANTS=0xc8c4bc,RED=0xd8283a,VIO=0xa88aff,WHITE=0xffffff;
const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
// hands in his trouser pockets, shoulders slouched: his resting stance whenever he can't be bothered
const POCKET={aR:.22,aRz:.16,aRf:-.6,aL:.22,aLz:-.16,aLf:-.6,lean:-.04,look:.08};

// ---------- Accelerator ----------
F.accel={height:1.68,build:K=>{const {g,b}=person(K,{top:SHIRT,pants:PANTS,sleeve:SHIRT,cuff:SHIRT,hand:SK,skin:SK,shoe:0x8a8a90,hip:.8,legH:.76,neck:.64,eye:RED,eh:.04,brow:HW2,browTilt:-.12,mouth:0xa86a6a,mw:.06,bw:.33});
 // the zigzag print: rows of white chevrons across the chest and back, and down the sleeves (each at least ~1.3 stage
 // pixels tall and 3 apart, so the print reads as a pattern instead of flickering speckle: Max 12-13; 12-14: three rows of
 // two-pixel chevrons, since 1-pixel diagonal stripes still broke into crawling dots as he moved)
 // (each part's chevrons are merged into one mesh: 76 separate little boxes made him the heaviest figure on any stage and
 // dropped the frame rate whenever he fought)
 const deco=par=>{const z=K.group();z.userData.deco=1;par.add(z);return z},merge=z=>{if(S3.zk&&S3.zk.bake){S3.zk.bake(K,z,new Set());z.traverse(m=>{if(m.isMesh){m.castShadow=false;m.userData.deco=1}})}};
 {const z=deco(b.body);for(const zz of [.121,-.121])for(let row=0;row<3;row++)for(let i=0;i<5;i++){const m=K.box(.07,.07,.012,ZZ,-.136+i*.068,.14+row*.14+(i%2)*.035,zz);m.rotation.z=0;z.add(m)}merge(z)}
 for(const a of [b.aL,b.aR]){const z=deco(a);for(let row=0;row<2;row++){const m=K.box(.165,.07,.175,ZZ,0,-.07-row*.13,0);m.rotation.z=(row%2?1:-1)*.25;z.add(m)}merge(z)}
 for(const f of [b.aLf,b.aRf]){const z=deco(f);for(let row=0;row<1;row++){const m=K.box(.135,.07,.145,ZZ,0,-.09,0);m.rotation.z=(row%2?1:-1)*.25;z.add(m)}merge(z)}
 // messy white hair: a full crown, ragged fringe locks hanging into his eyes, side locks to the jaw, a shaggy back
 const H=K.group(cap(K,HW,1.05,.27));for(let i=0;i<9;i++){const x=-.14+i*.035;H.add(strand(K,i%2?HW:HW2,[[x,.34,.1],[x*1.25,.27,.15],[x*1.3+(i%3-1)*.02,.15,.155]],.04,.018))}
 for(const sd of [-1,1])for(let j=0;j<2;j++)H.add(strand(K,j?HW2:HW,[[sd*(.14+j*.015),.28,.07-j*.06],[sd*(.17+j*.01),.14,.07-j*.06],[sd*(.16+j*.01),.0,.06-j*.06]],.05,.025));
 for(let i=0;i<11;i++){const a=-1.6+i/10*3.2;H.add(strand(K,i%2?HW:HW2,[[Math.sin(a)*.15,.31,-Math.cos(a)*.1],[Math.sin(a)*.19,.16,-Math.cos(a)*.17],[Math.sin(a)*.18+(i%2?.02:-.02),.02,-Math.cos(a)*.17]],.055,.02))}
 for(let i=0;i<6;i++){const a=i/6*6.28;H.add(strand(K,i%2?HW:HW2,[[Math.cos(a)*.06,.36,Math.sin(a)*.06-.02],[Math.cos(a)*.14,.38,Math.sin(a)*.12-.03]],.04,.015))}
 b.hair=H;b.head.add(H);if(S3.zk&&S3.zk.bake){S3.zk.bake(K,H,new Set());H.traverse(m=>{if(m.isMesh)m.userData.deco=1})}// the hair locks merged per colour (one mesh each, not ~35)
 b.head.add(K.box(.08,.012,.02,0x8a3a3a,0,.06,.138));g.userData.b=b;return g}};

// Vector Reflection (the card: lightning hitting Accelerator and sliding off him): hands in his pockets, he doesn't
// even look up; bolts and shrapnel fly at him and each one hits an invisible shell a hand's width off his skin - a pale
// ripple spreads over it - and bounces straight back the way it came
MV.accel_reflect=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.9);K.pose(me,{...POCKET,look:.15},1.7);
 const shell=new K.T.Mesh(new K.T.IcosahedronGeometry(.95,1),K.BM(0xe8f0ff,.0));shell.castShadow=false;shell.material.depthWrite=false;let hitT=-9;
 K.add(shell,(e)=>{if(me.o!==o0)return false;shell.position.copy(K.chest(me)).add(K.V(0,-.1,0));shell.scale.set(1,1.25,1);const k=e.t-hitT;shell.material.opacity=k<.3?.22*(1-k/.3):.0;shell.rotation.y+=.01;return e.t<1.8});
 for(let i=0;i<5;i++)K.at(.2+i*.26,()=>{if(me.o!==o0)return;const c=K.chest(me),src=K.chest(foe).add(K.V((Math.random()-.5)*.8,(Math.random()-.3)*.6,(Math.random()-.5)*.8));const dir=c.clone().sub(src).normalize();const hit=c.clone().addScaledVector(dir,-.95).add(K.V(0,(Math.random()-.5)*.5,0));
  const bolty=i%2===0;const p=bolty?null:fxBox(K,.12,.1,.14,0x8a8a86,1);
  if(bolty){strike(K,src,hit,S3.ms.EL,.06,.14,1)}else{p.position.copy(src);K.add(p,(e)=>{p.position.lerpVectors(src,hit,clamp01(e.t/.16));p.rotation.x+=.3;return e.t<.16})}
  K.at(.15,()=>{if(me.o!==o0)return;const n=hit.clone().sub(c).normalize(),back=dir.clone().sub(n.clone().multiplyScalar(2*dir.dot(n))).normalize();const to=hit.clone().addScaledVector(back,6);
   K.ring(hit,0xe8f0ff,.35,.2,.7);if(bolty)strike(K,hit,to,WHITE,.05,.12,0);else{const q=fxBox(K,.12,.1,.14,0x8a8a86,1);q.position.copy(hit);K.add(q,(e)=>{q.position.lerpVectors(hit,to,clamp01(e.t/.3));q.rotation.z+=.4;return e.t<.3})}for(let j=0;j<3;j++)spray(K,hit,j%2?WHITE:0xc8d8ff,.4)})});
 // restart the ripple clock from the shell's own time on every hit
 K.add(K.group(),(e)=>{if(me.o!==o0)return false;for(let i=0;i<5;i++){const tt=.35+i*.26;if(Math.abs(e.t-tt)<.02)hitT=e.t}return e.t<1.8});
 K.at(.35,()=>{if(me.o===o0)K.aura(me,1.3,.25,0xd8e4ff,WHITE)});return .35};

// Vector Strike (the card: Accelerator's fist driving into the camera): he plants a foot and the ground under it
// explodes backwards as he redirects the force; he crosses the gap in a white streak and slams his fist into the enemy
// with a crooked grin
MV.accel_strike=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.6);const home=me.pos.clone(),to=foe.pos.clone().addScaledVector(f,-.85);
 swing(K,me,[[0,POCKET],[.25,{aR:-.3,aRz:.3,aRf:-.9,aL:-.2,aLz:-.3,aLf:-.8,crouch:.3,lean:.35,lL:-.5,lR:.5,look:.1}],...punchKeys(.45,{wind:.2,big:1.4,settle:.35,tail:false}),[1.4,REST]],{hold:.05,rate:34});
 K.at(.42,()=>{if(me.o!==o0)return;const p=home.clone().setY(.05);K.flatRing(p,0xd8d0c4,1.4,.35,.7);K.dust(p,5,.35,0x8a8070,1);K.scorch(p.clone().setY(.03),.7,0x2a2622,.5);
  for(let i=0;i<7;i++){const s=fxBox(K,.12+Math.random()*.1,.08,.12+Math.random()*.1,i%2?0x7a746a:0x5a564e,1);const v=K.V((Math.random()-.5)*2,2+Math.random()*2.5,0).addScaledVector(f,-2-Math.random()*2);s.position.copy(p);K.add(s,(e,dt)=>{v.y-=9.8*dt;s.position.addScaledVector(v,dt);s.rotation.x+=.2;return s.position.y>-.1&&e.t<1.2})}});
 K.at(.42,()=>{if(me.o!==o0)return;const a=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=ease(clamp01(e.t/.18));me.pos.lerpVectors(a,to,k);me.vel.set(0,0,0);if(e.t<.18&&Math.random()<.6)after(K,me,.25,.4,.4);return e.t<.2});streaks(K,K.chest(me),f,4,0xf4f4f4,1)});
 K.at(.65,()=>{if(me.o!==o0)return;const p=K.chest(foe);K.impact(.18,3.2);K.knock(foe,2.4,.7,.6);K.ring(p,WHITE,.6,.25,.8);K.ring(p,0xd8d0ff,1.0,.3,.5);streaks(K,p,f,7,0xe8e8f4,1.4);for(let i=0;i<6;i++)spray(K,p,i%2?WHITE:0xc8c8d8,.7)});return .65};

// Rubble Barrage (the card: Accelerator stamping down, concrete bursting up round his foot): he stamps once; three
// slabs of concrete and a sleeper burst out of the ground in front of him, hang in the air, and fire at the enemy one
// after another
MV.accel_rubble=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.8);const sd=K.V(f.z,0,-f.x);
 swing(K,me,[[0,POCKET],[.2,{...POCKET,lR:-.7,look:.2}],[.35,{...POCKET,lR:.05,crouch:.12,look:.15},'out'],[.9,{aR:-1.2,aRz:-.1,aRf:-.4,aL:.22,aLz:-.16,aLf:-.6,look:-.05}],[1.5,{aR:-1.2,aRz:-.1,aRf:-.4,look:-.05}],[1.75,REST]],{hold:.05,rate:30});
 const S=[];K.at(.35,()=>{if(me.o!==o0)return;const p=me.pos.clone().setY(.05);K.flatRing(p,0xd8d0c4,1.1,.3,.6);K.dust(p.clone().addScaledVector(f,.6),4,.3,0x8a8070,.8);
  for(let i=0;i<3;i++){const sl=i===1?K.box(1.5,.26,.42,0x8a8a86):K.box(.9,.52,.72,i?0x7e7a72:0x6e6a62);sl.castShadow=false;const at=me.pos.clone().addScaledVector(f,.75).addScaledVector(sd,(i-1)*1.0);sl.position.copy(at).setY(.05);const up=1.1+i*.3;S.push(sl);
   K.add(sl,(e)=>{if(me.o!==o0)return false;if(sl.userData.go)return false;const k=ease(clamp01(e.t/.35));sl.position.y=.05+k*up+Math.sin(e.t*5+i)*.03*k;sl.rotation.x=k*(.6+i*.3);sl.rotation.z=k*.3;return e.t<2})}});
 for(let i=0;i<3;i++)K.at(.95+i*.18,()=>{const sl=S[i];if(!sl||me.o!==o0)return;sl.userData.go=true;const a=sl.position.clone(),tg=K.chest(foe).add(K.V((i-1)*.2,(Math.random()-.5)*.2,0));const q=sl.clone();q.castShadow=false;q.position.copy(a);if(sl.parent)sl.parent.remove(sl);
  K.add(q,(e)=>{q.position.lerpVectors(a,tg,clamp01(e.t/.28));q.rotation.x+=.35;if(Math.random()<.7)K.dust(q.position.clone(),1,.15,0x9a9488,.4);return e.t<.28});K.at(.28,()=>{K.impact(.06,1.4);K.knock(foe,.5,.1);for(let j=0;j<5;j++)spray(K,tg,j%2?0x8a8a86:0x6e6a62,.6);K.dust(tg,2,.2,0x9a9488,.6)})});return 1.23};

// Wind Vector (the card: a violet whirlwind spinning round a figure): he lifts a hand lazily and turns a finger; the air
// round the enemy starts to spin, a violet-white vortex of wind rings and dust climbing round it, dragging at every
// step it takes
MV.accel_wind=(K,me,foe)=>{const o0=me.o;hold(K,me,1.9);
 swing(K,me,[[0,POCKET],[.3,{aR:-1.3,aRz:.1,aRf:-.6,aL:.22,aLz:-.16,aLf:-.6,look:-.05}],[1.4,{aR:-1.3,aRz:.1,aRf:-.6,look:-.05}],[1.7,REST]],{hold:.05,rate:24});
 K.at(.3,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.3){me.o.updateMatrixWorld(true);sparkle(K,K.hand(me,'aR'),0xd8c8ff,1,.1,.3)}return e.t<1.1}));
 K.at(.45,()=>{if(me.o!==o0)return;const c=foe.pos.clone();const vg=K.group();vg.position.copy(c);const R=[];
  for(let i=0;i<7;i++){const r=new K.T.Mesh(new K.T.TorusGeometry(.5+i*.07,.035,4,22,4.6),K.BM(i%2?VIO:0xe8e0ff,.6));r.rotation.x=Math.PI/2;r.position.y=.1+i*.32;r.castShadow=false;vg.add(r);R.push(r)}
  const D=[];for(let i=0;i<14;i++){const d=fxBox(K,.06,.06,.06,i%3?0xb8a890:0xd8c8ff,.9);vg.add(d);D.push([d,Math.random()*6.28,.4+Math.random()*.5,Math.random()*2.2])}
  K.add(vg,(e)=>{const k=e.t<.25?ease(e.t/.25):e.t>1.05?Math.max(.01,1-(e.t-1.05)/.25):1;vg.position.copy(foe.pos);vg.scale.set(k,1,k);R.forEach((r,i)=>{r.rotation.z+=.22+i*.02;r.material.opacity=.6*k});D.forEach(([d,a,rr,h])=>{const aa=a+e.t*9;d.position.set(Math.cos(aa)*rr,(h+e.t*1.2)%2.3,Math.sin(aa)*rr)});return e.t<1.3});
  K.pose(foe,{crouch:.18,lean:.2,look:.25,aR:-.4,aRz:.5,aL:-.4,aLz:-.5},1.1);K.flag(foe,'hold',.6);K.dust(c,3,.3,0xb8a890,.8)});return .6};

// Plasma (story, once at 25 s: the end of the rail yard fight): he throws both arms up; the wind of the whole yard
// streams inward, rings closing on a point high above his head, and a white-hot ball of plasma grows there, crackling
// violet; then he swings his arms down and hurls it - it burns across the yard and bursts on the enemy
S3.hooks=S3.hooks||{};S3.hooks.plasma=(K,me,foe)=>{if(!me||!me.b)return;const o0=me.o;hold(K,me,3.2);const f=fwd(K,me);
 swing(K,me,[[0,REST],[.4,{aR:-2.9,aRz:.35,aRf:-.1,aL:-2.9,aLz:-.35,aLf:-.1,look:-.4,lean:-.1}],[2.0,{aR:-3.0,aRz:.3,aRf:-.1,aL:-3.0,aLz:-.3,aLf:-.1,look:-.45,lean:-.12}],[2.25,{aR:-1.3,aRz:-.1,aRf:-.1,aL:-1.3,aLz:.1,aLf:-.1,lean:.25,look:0},'out'],[2.9,{aR:-1.2,aL:-1.2,lean:.1}],[3.2,REST]],{hold:.05,rate:24});
 const top=()=>me.pos.clone().add(K.V(0,3.3,0));
 for(let i=0;i<10;i++)K.at(.4+i*.14,()=>{if(me.o!==o0)return;const r=new K.T.Mesh(new K.T.TorusGeometry(1,.05,4,24),K.BM(i%2?0xe8f0ff:VIO,.6));r.castShadow=false;r.rotation.x=Math.PI/2;const c=top();K.add(r,(e)=>{const k=clamp01(e.t/.5);r.position.copy(c);r.scale.setScalar(3.5*(1-k)+.2);r.material.opacity=.6*k*(1-k)*4;return k<1})});
 const ball=kiBall(K,.75,0xc8b8ff,WHITE);ball.traverse(m=>{if(m.isMesh)m.castShadow=false});ball.position.copy(top());ball.scale.setScalar(.01);let fired=false;
 K.at(.5,()=>K.add(ball,(e)=>{if(me.o!==o0)return false;if(!fired){ball.position.copy(top());ball.scale.setScalar(Math.max(.01,Math.min(1,e.t/1.4))*(1+Math.sin(e.t*30)*.05));if(Math.random()<.5)zap(K,ball.position.clone(),.7*ball.scale.x,1,Math.random()<.5?VIO:WHITE,.1)}return !ball.userData.done}));
 K.lamp(0xd8ccff,(e)=>e.t<3.2&&[top(),e.t<.5?0:e.t<2.1?Math.min(.45,(e.t-.5)*.3):Math.max(0,.45-(e.t-2.1)*.6)],.8);
 K.at(2.2,()=>{if(me.o!==o0||!foe)return;fired=true;const a=ball.position.clone(),tg=K.chest(foe);K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);ball.position.lerpVectors(a,tg,k);ball.position.y+=Math.sin(k*Math.PI)*.4;if(Math.random()<.8)spray(K,ball.position,Math.random()<.5?0xe8e0ff:VIO,.3);
   if(k>=1){ball.userData.done=true;K.impact(.22,3.6);K.knock(foe,2.4,.8,.7);K.flatRing(foe.pos.clone().setY(.08),0xe8e0ff,2.2,.5,.7);K.scorch(foe.pos.clone().setY(.03),1.3);K.ring(tg,WHITE,.8,.3,.8);K.dust(foe.pos,6,.4,0x8a8070,1);for(let i=0;i<10;i++)spray(K,tg,i%2?WHITE:VIO,.8);
    K.lamp(0xe8e0ff,(e2)=>e2.t<.7&&[tg,Math.max(0,.6-e2.t)],.7);return false}return true})});};
MV.plasma=(K,me,foe)=>{S3.hooks.plasma(K,me,foe);return 2.6};

// win: hands back in his pockets, he tips his head back and laughs, then slouches and turns half away, bored
S3.wins=S3.wins||{};S3.wins.accel=(K,me)=>{const o0=me.o;K.pose(me,{...POCKET,look:-.45,lean:-.12});K.add(K.group(),(e)=>{if(me.o!==o0||!me.b)return false;me.b.head.rotation.x=-.4+Math.sin(e.t*16)*.04*(e.t<1.2?1:0);if(e.t>1.4)K.pose(me,{...POCKET,look:.2,twist:.5,lean:-.04});return e.t<3})};

// ---------- ground: the night rail yard ----------
// ballast gravel under floodlights, four lines of track running the length of the yard (concrete sleepers, steel rails),
// a long freight train of container wagons on the far line, stacks of shipping containers beyond, catenary masts with
// their wires, a signal, relay cabinets and cable troughs; Academy City behind - lit towers and its white wind turbines
// turning slowly in the dark
// merge every plain opaque mesh under a static group into one mesh per colour (the yard's containers, ribs and lattice
// towers are hundreds of little boxes: one draw call each, twice with shadows, which dragged the frame rate)
function bakeStatic(K,root){const T=K.T;root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),by=new Map(),kill=[];
 root.traverse(c=>{if(!c.isMesh||c.isInstancedMesh||Array.isArray(c.material)||c.material.type!=='MeshToonMaterial'||c.material.transparent)return;const g=(c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone());g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,c.matrixWorld));
  const col=c.material.color.getHex();if(!by.has(col))by.set(col,[]);by.get(col).push(g);kill.push(c)});
 for(const c of kill)c.parent.remove(c);
 for(const [col,gs] of by){let n=0;for(const g of gs)n+=g.attributes.position.count;const P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;for(const g of gs){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);o+=g.attributes.position.count;g.dispose()}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N,3));G.computeBoundingSphere();const m=new T.Mesh(G,K.M(col));m.castShadow=true;m.receiveShadow=false;root.add(m)}
 root.updateMatrixWorld(true)}
G.railyard=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x161a26);K.sun(0xfff0dc,.85,[-3,9,-4]);K.hemi(0x8890a8,0x2a2824,.95);
 const far=new T.Mesh(new T.PlaneGeometry(120,120),K.M(0x2a2826));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);
 K.world(K.box(26,.3,30,0x4a4640,-4,-.15,0));
 // ballast: scattered stones of a few greys/browns (one merged scatter)
 {const c=[];for(let i=0;i<900;i++){const x=-13+r()*20,z=-13+r()*26,s=.06+r()*.08;c.push([s,.04,s*1.2,[0x5a564e,0x6a645a,0x4e4a44,0x76706a][Math.floor(r()*4)],x,.02+r()*.015,z])}K.scatter(c)}
 // track: concrete sleepers every .6 m, two steel rails with bright running tops
 const track=(x)=>{const c=[];for(let z=-15;z<=15;z+=.6)c.push([2.0,.1,.26,0x7a7872,x,.06,z]);K.scatter(c);for(const sd of [-1,1]){K.world(K.box(.1,.13,30,0x6a6a72,x+sd*.54,.175,0));K.world(K.box(.12,.03,30,0xa8acb4,x+sd*.54,.255,0))}};
 for(const x of [2.6,-2.2,-4.8,-7.4])track(x);
 // cable troughs (concrete with lids) along the line, relay cabinets beside them
 K.world(K.box(.4,.2,28,0x6e6a64,-3.5,.1,0));{const c=[];for(let z=-13;z<=13;z+=1)c.push([.42,.03,.98,0x7a766e,-3.5,.215,z]);K.scatter(c)}
 for(const [x,z] of [[-3.5,-5.2],[-3.5,-9.4],[-9.6,-3]]){K.world(K.box(.7,1.3,.5,0x8a9a8a,x,.65,z));K.world(K.box(.72,.06,.52,0x6a7a6a,x,1.33,z));K.world(K.box(.02,.9,.4,0x5a6a5a,x+.36,.65,z))}
 // signal: a mast with a hooded head showing red over green
 {const g=K.group();g.position.set(-3.3,0,-3.4);K.world(g);g.add(K.cyl(.07,.08,3.4,0x6a6a72,0,1.7,0,8),K.box(.36,.8,.24,0x1e1e22,0,3.5,0),K.box(.4,.06,.32,0x1e1e22,0,3.92,.04));g.add(glowBox(K,.16,.16,.04,0xff3a3a,0,3.7,.13),glowBox(K,.16,.16,.04,0x2a4a2a,0,3.3,.13,.9))}
 // catenary masts along the yard with cross-arms and the wires over each line
 for(let z=-12;z<=0;z+=6){K.world(K.box(.22,6.2,.22,0x7a7a82,-9.0,3.1,z));K.world(K.box(9.6,.18,.18,0x6a6a72,-4.4,6.0,z));for(const x of [-2.2,-4.8,-7.4])K.world(K.box(.06,.6,.06,0x5a5a62,x,5.65,z))}
 for(const x of [-2.2,-4.8,-7.4]){const w=K.box(.06,.06,30,0x3a3a42,x,5.35,0);w.castShadow=false;K.world(w)}
 // freight train on the far line: flat wagons carrying containers, bogies and wheels underneath
 const CC=[0xa83a2a,0x2a5a8a,0x3a7a4a,0xd87a2a,0x8a8a92,0x6a3a7a];
 const box=(x,y,z,L,col,g)=>{g.add(K.box(2.44,2.59,L,col,x,y+1.3,z));for(let i=0;i<Math.floor(L/.5);i++)for(const sd of [-1,1])g.add(K.box(.04,2.4,.18,col-0x101010,x+sd*1.235,y+1.3,z-L/2+.3+i*.5));g.add(K.box(2.46,.1,L+.02,col-0x181818,x,y+2.56,z))};
 {const g=K.group();K.world(g);for(let w=0;w<3;w++){const z=-12+w*9.6;g.add(K.box(2.6,.3,9.2,0x2a2a2e,-7.4,1.0,z));for(const dz of [-3,3])for(const sd of [-1,1]){g.add(K.cyl(.42,.42,.14,0x2a2a2e,-7.4+sd*.6,.68,z+dz-.55,10).rotateZ(Math.PI/2),K.cyl(.42,.42,.14,0x2a2a2e,-7.4+sd*.6,.68,z+dz+.55,10).rotateZ(Math.PI/2))}
  box(-7.4,1.15,z-2.2,4.4,CC[w*2%6],g);box(-7.4,1.15,z+2.4,4.2,CC[(w*2+1)%6],g)}bakeStatic(K,g)}
 // container stacks beyond the train
 {const g=K.group();K.world(g);for(let i=0;i<5;i++)for(let j=0;j<1+Math.floor(r()*3);j++){box(-11.2,j*2.62,-12+i*6.2,6,CC[Math.floor(r()*6)],g)}for(let i=0;i<4;i++)for(let j=0;j<1+Math.floor(r()*2);j++)box(-14,j*2.62,-10+i*6.2,6,CC[Math.floor(r()*6)],g);bakeStatic(K,g)}
 // floodlight towers: lattice masts with a bank of lamps, faint light cones falling on the yard
 const flood=(x,z,ry)=>{const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;K.world(g);for(const [a,b] of [[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]])g.add(K.box(.1,12,.1,0x7a7a82,a,6,b));for(let y=1;y<12;y+=1.2){g.add(K.box(.7,.06,.06,0x6a6a72,0,y,.3),K.box(.7,.06,.06,0x6a6a72,0,y,-.3),K.box(.06,.06,.7,0x6a6a72,.3,y,0),K.box(.06,.06,.7,0x6a6a72,-.3,y,0))}
  g.add(K.box(2.2,1.2,.2,0x2a2a2e,0,12.4,.4));for(let i=0;i<4;i++)for(let j=0;j<2;j++)g.add(glowBox(K,.42,.42,.04,0xfff4d8,-.75+i*.5,12.1+j*.55,.52));
  const cone=new T.Mesh(new T.ConeGeometry(4.5,11,14,1,true),K.BM(0xfff4d8,.05));cone.material.depthWrite=false;cone.material.side=T.DoubleSide;cone.castShadow=false;cone.position.set(0,6.4,3.2);cone.rotation.x=-.32;g.add(cone);bakeStatic(K,g)};
 flood(-9.6,-8,0.6);flood(-10.4,7,2.2);flood(-1,-14,0.1);
 // Academy City behind: dark towers with lit windows, and its white three-bladed wind turbines
 {const c=[];for(let i=0;i<26;i++){const x=-24-r()*16,z=-30+r()*60,w=3+r()*4,h=10+r()*30;c.push([w,h,w,[0x242836,0x2a3040,0x1e2230][Math.floor(r()*3)],x,h/2,z]);for(let k=0;k<12;k++)c.push([.5,.35,.1,r()<.5?0xffe8a8:0x9ab8e8,x+w/2+.06,2+r()*(h-3),z+(r()-.5)*(w-.6)])}K.scatter(c)}
 {const c=[];for(let i=0;i<14;i++){const x=-30+r()*30,z=-26-r()*12,w=3+r()*4,h=10+r()*26;c.push([w,h,w,[0x242836,0x2a3040,0x1e2230][Math.floor(r()*3)],x,h/2,z]);for(let k=0;k<10;k++)c.push([.5,.35,.1,r()<.5?0xffe8a8:0x9ab8e8,x+(r()-.5)*(w-.6),2+r()*(h-3),z+w/2+.06])}K.scatter(c)}
 const blades=[];for(const [x,z,s] of [[-20,-6,1],[-18,6,.9],[-12,-20,1.1],[-22,14,.8],[-6,-22,.85]]){const g=K.group();g.position.set(x,0,z);g.scale.setScalar(s);K.world(g);g.add(K.cyl(.2,.32,12,0xe8e8ec,0,6,0,8),K.box(.5,.5,1.0,0xf0f0f4,0,12.1,.1));const h=K.group();h.position.set(0,12.1,.65);
  for(let i=0;i<3;i++){const bl=K.box(.3,4.2,.08,0xf4f4f8,0,2.1,0);const p=K.group(bl);p.rotation.z=i/3*6.28;h.add(p)}h.add(K.cone(.2,.4,0xf0f0f4,0,0,.1,8).rotateX(Math.PI/2));g.add(h);blades.push(h);
  g.add(glowBox(K,.14,.14,.14,0xff3a3a,0,12.42,.1))}
 {const sp=K.group();blades.forEach(b=>{sp.add(b.parent)});}
 K.ambient(K.group(),(t)=>{blades.forEach((b,i)=>{b.rotation.z=t*(.6+i*.08)})});
 // stars over the city
 {const geo=new T.BoxGeometry(.18,.18,.18),m=new T.InstancedMesh(geo,K.BM(0xd8e0ff,.8),80),o=new T.Object3D();for(let i=0;i<80;i++){const a=-Math.PI*.9+r()*Math.PI*.9;o.position.set(Math.cos(a)*55-6,26+r()*20,Math.sin(a)*55);o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.castShadow=false;K.world(m)}};
S3.groundFor=Object.assign(S3.groundFor||{},{'Accelerator':'railyard'});

S3.meta=Object.assign(S3.meta||{},{accel_reflect:{d:.35,len:1.9,k:'quick'},accel_strike:{d:.65,len:1.6},accel_rubble:{d:1.23,len:1.8},accel_wind:{d:.6,len:1.9},plasma:{d:2.6,len:3.2,k:'big'}});
})();
