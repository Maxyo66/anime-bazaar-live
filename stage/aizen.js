// Sosuke Aizen (Bleach), with the Hollows that serve under him in the game: a Hollow (rank 1) and Ulquiorra Cifer
// (rank 2). Aizen fights in Fake Karakura Town (the Winter War), the Hollow in the white desert of Hueco Mundo, and
// Ulquiorra on top of the dome of Las Noches under the crescent moon (his fight with Ichigo).
// Aizen (anime, Arrancar arc): tall; brown hair slicked back with a single lock falling over his forehead; brown eyes;
// a long white robe with a high collar over a black inner kimono, a broad black sash; Kyoka Suigetsu, a katana with a
// green-wrapped hilt and an oval guard, held low and loose. Kyoka Suigetsu (the card: the world shattering round him
// like glass): Complete Hypnosis - what the enemy sees breaks apart. Zanpakuto: an effortless one-handed cut after a
// flash step. Hogyoku (the card: a blue orb inside a faceted crystal cage). Kurohitsugi (the card: a tower of black
// slabs with violet fire on its crown): Hado 90, a black coffin closes round the target and spears stab in.
// Hollow (the card: a huge grey crab-like Hollow with a white spiked bone mask, yellow eyes, a grin of teeth): claws,
// regeneration (white bone crust closing over a wound), and a red Cero charged in front of its mouth.
// Ulquiorra (anime): slight and pale; black hair to the jaw; green eyes with green tear lines down his cheeks; the
// broken helmet on the left of his head with one horn; a long white coat with a high collar over the hollow hole at
// his throat; hands in his pockets. Cero Oscuras: a black Cero rimmed in green from one fingertip. Hierro: his bare
// skin stops a blade. Lanza del Relampago (Resurreccion, Murcielago: huge black bat wings, a horned helmet): a spear
// of green light thrown point-first, a vast green explosion. Segunda Etapa: black fur from the waist down, long hair,
// a tail, larger wings, instant regeneration. No text, no flashes, no manji.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fr||!S3.dn||!S3.jw||!S3.zk||!S3.ich||!S3.sword)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox}=S3.tj;const {fwd,zap}=S3.ed;const {strand}=S3.fr;const {REST,punchKeys}=S3.dk;const {person,cap,healGlow,sparkle,after}=S3.sai;
const {glowBox}=S3.jw;const {surfOf,shell,flush,bake}=S3.zk;const {smear}=S3.ich;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
let SEED=11;const rnd=()=>{SEED=(SEED*16807)%2147483647;return SEED/2147483647};

// a quick flash step (canon for Aizen and Ulquiorra's Sonido): after-images where he leaves, a short blur of travel
function flashTo(K,me,to,t0,d=.1){const o0=me.o;const a=K.V();K.at(t0,()=>{if(me.o!==o0)return;a.copy(me.pos);after(K,me,.35,.45,.2);
 K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=ease(clamp01(e.t/d));me.pos.lerpVectors(a,to,k);const dd=to.clone().sub(a);me.o.rotation.y=Math.atan2(dd.x,dd.z);return e.t<d})})}

// ---------------- Aizen ----------------
const ASK=0xf4dcc8,AH=0x6a3a22,AH2=0x7e4a2c,AW=0xf4f2ec,AW2=0xdcd8d0,ABK=0x18161a;
// the grip pivot sits in the MIDDLE of the fist (the hand box is centred 32 cm down the forearm), so the hilt turns
// inside the closed hand instead of swinging out of it; the fist rides just above the guard, the pommel end beyond
function kyokaG(K){const g=K.group();g.position.y=-.32;const s=K.group();s.position.y=-.01;g.add(s);
 // the hilt: green wrap with diamond gaps over white, a gold pommel, an oval guard, the habaki
 s.add(K.box(.045,.26,.045,0x2a6a3a,0,.06,0),K.box(.05,.03,.05,0xd8c070,0,.2,0));for(let i=0;i<4;i++)s.add(K.box(.02,.02,.05,0xf0ece0,0,-.04+i*.06,.001));
 const gd=K.cyl(.07,.07,.025,0xc8b060,0,-.08,0,10);gd.scale.z=.7;s.add(gd);s.add(K.box(.04,.04,.04,0xd8c890,0,-.11,0));
 const bl=K.group();bl.position.y=-.13;s.add(bl);const L=.95;bl.add(K.box(.04,L,.018,0xd8dce8,0,-L/2,0),K.box(.012,L-.04,.022,0xffffff,.016,-L/2-.01,0));
 s.rotation.y=Math.PI/2;g.userData={s,blade:bl,len:L,edge:K.V(0,0,-1)};return g}
F.aizen={height:1.86,idle:aiIdle,build:K=>{const {g,b}=person(K,{top:AW,pants:AW,sleeve:AW,cuff:AW,hand:ASK,skin:ASK,shoe:0x1a1a1a,hip:.92,legH:.88,neck:.74,eye:0x5a3a22,eh:.034,brow:AH,browTilt:.05,mouth:0xa86a5a,mw:.05,bw:.36,bd:.22});
 // the robe: a black inner kimono showing in a V, a high white collar, the broad black sash; long skirts hinged at the waist
 for(const sd of [-1,1]){const v=K.box(.06,.26,.012,ABK,sd*.04,.43,.111);v.rotation.z=-sd*.3;b.body.add(v);const lp=K.box(.07,.28,.016,AW2,sd*.085,.42,.114);lp.rotation.z=-sd*.3;b.body.add(lp)}
 b.body.add(K.box(.3,.09,.24,AW,0,.6,-.01),K.box(.38,.12,.24,ABK,0,.12,0),K.box(.1,.08,.02,ABK,.12,.04,.125));
 for(const [sd,z] of [[-1,1],[1,1],[0,-1]]){const pv=K.group();pv.position.set(sd*.09,.07,z*.09);b.body.add(pv);pv.add(K.box(sd?.17:.36,.72,.03,AW,0,-.36,z*.028),K.box(sd?.17:.36,.03,.034,AW2,0,-.7,z*.028))}
 for(const a of [b.aL,b.aR])a.add(K.box(.2,.3,.22,AW,0,-.14,0));for(const f of [b.aLf,b.aRf])f.add(K.box(.2,.18,.22,AW,0,-.14,0),K.box(.205,.03,.225,AW2,0,-.22,0));
 // hair slicked straight back, brown, with the single lock falling over his forehead
 const H=K.group(cap(K,AH,1.05,.26));for(let i=0;i<9;i++){const x=-.14+i*.035;H.add(strand(K,i%2?AH:AH2,[[x*.8,.36,.1],[x,.36,-.04],[x*1.05,.25,-.16],[x*1.1,.1,-.17]],.045,.016))}
 for(const sd of [-1,1])H.add(strand(K,AH,[[sd*.14,.3,.04],[sd*.155,.2,-.06],[sd*.15,.08,-.1]],.045,.016));
 H.add(strand(K,AH2,[[.02,.37,.11],[.04,.3,.15],[.03,.22,.152],[.05,.15,.15]],.025,.01));b.head.add(H);b.hair=H;
 b.grip=kyokaG(K);b.aRf.add(b.grip);b.blade=b.grip.userData.blade;b.bladeLen=b.grip.userData.len;b.grip.rotation.x=-.5;g.userData.b=b;return g}};
const AST={aR:-.12,aRz:.1,aRf:-.35,aL:-.05,aLz:-.1,aLf:-.25,sw:-.55};
function aiIdle(f,t,dt){const b=f.b,p=f.pose;if(!b.grip)return;const k=1-Math.exp(-(f.prate||12)*dt);if(!(f.cutLock&&f.cutLock.aR)){b.grip.rotation.x+=((p.sw??AST.sw)-b.grip.rotation.x)*k;b.grip.rotation.z+=((p.swz??0)-b.grip.rotation.z)*k;b.grip.rotation.y+=((p.swy??0)-b.grip.rotation.y)*k;}
 if(!(f.cutLock&&f.cutLock.aR))b.aRf.rotation.y-=b.aRf.rotation.y*k;if(p.aR!=null||p.aRf!=null||p.aL!=null||p.aLf!=null)return;for(const a of ['aR','aL']){b[a].rotation.x+=(AST[a]-b[a].rotation.x)*k;b[a].rotation.z+=(AST[a+'z']-b[a].rotation.z)*k;b[a+'f'].rotation.x+=(AST[a+'f']-b[a+'f'].rotation.x)*k}}
S3.sword.STYLE.aizen={w:.2,step:.12,back:.3,off:false,wrist:true};
// glass shards: thin white panes flung outward, spinning, then dropping and fading
function shards(K,p,n,R=1.6,life=1.1,up=1.6){for(let i=0;i<n;i++){const w=.1+Math.random()*.16,h=.08+Math.random()*.14;const s=glowBox(K,w,h,.02,i%3?0xf4f8ff:0xd8e8ff,0,0,0,.9);s.castShadow=false;
 const v=K.V(Math.random()-.5,Math.random()*.7,Math.random()-.5).normalize().multiplyScalar(R*(.5+Math.random()*.8));v.y+=up*.4;const sp=K.V(Math.random()*8,Math.random()*8,Math.random()*8);s.position.copy(p).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.9,(Math.random()-.5)*.5));
 K.add(s,(e,dt)=>{v.y-=3.2*dt;s.position.addScaledVector(v,dt);if(s.position.y<.03){s.position.y=.03;v.multiplyScalar(.5);v.y=Math.abs(v.y)*.3}s.rotation.x+=sp.x*dt;s.rotation.y+=sp.y*dt;s.rotation.z+=sp.z*dt;s.material.opacity=.9*(1-clamp01((e.t-life*.6)/(life*.4)));return e.t<life})}}
// Kyoka Suigetsu (the card: Aizen raising his sword as the world around him shatters like glass): he lifts the sword
// upright before his face; the image of him beside the enemy - the one they were watching - cracks and shatters into
// panes of glass, and the air round the enemy breaks apart with it; they reel, looking about for the real one
MV.kyoka=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,1.5);
 S3.sword.cut(K,me,[[0,{h:[.15,-.35,.25],d:[0,-.6,.8]}],[.3,{h:[.08,.12,.4],d:[0,1,.1],look:.05,ease:'io'}],[1.1,{h:[.08,.13,.42],d:[0,1,.08]}],[1.4,{h:[.15,-.35,.25],d:[0,-.6,.8],look:0}]],{blend:.1});
 // the false Aizen: a pale copy of him standing just beside the enemy, which cracks and falls apart
 K.at(.1,()=>{if(me.o!==o0)return;me.o.updateMatrixWorld(true);const gm=S3.sai.ghostMesh(K,me.o,.75,.1);const p=foe.pos.clone().addScaledVector(f,-1.0).addScaledVector(side,.7);gm.position.copy(p);const d=foe.pos.clone().sub(p);gm.rotation.y=Math.atan2(d.x,d.z);
  K.add(gm,(e)=>{gm.material.opacity=e.t<.6?.75:Math.max(0,.75*(1-(e.t-.6)/.08));return e.t<.7});
  K.at(.6,()=>{const c=p.clone().add(K.V(0,.95,0));shards(K,c,26,1.3,1.1,1.2);for(let i=0;i<8;i++){const cr=fxBox(K,.02,.5,.02,0xffffff,.9);cr.castShadow=false;cr.position.copy(c).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.9,(Math.random()-.5)*.3));cr.rotation.z=Math.random()*3;K.add(cr,(e)=>e.t<.08)}})});
 K.at(.66,()=>{const c=K.chest(foe);shards(K,c,30,2.0,1.3,1.4);K.flag(foe,'hold',1.0);K.pose(foe,{look:.15,twist:.6,lean:-.05,aR:-.6,aRz:.3,aL:-.3,aLz:-.2},.4);K.at(.4,()=>K.pose(foe,{look:.1,twist:-.6,lean:-.05,aR:-.3,aL:-.6,aLz:-.3},.5));K.lamp(0xd8e4ff,(e)=>e.t<.8&&[c,.2*(1-e.t/.8)],.25)});return .66};
// Zanpakuto (the card: Kyoka Suigetsu's blade): a flash step to the enemy's side and one unhurried cut across them
// with one hand, walking on past; blood follows a beat later
MV.aizen_blade=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,1.3);const to=spotBy(K,me,foe,.95).addScaledVector(side,.35);
 flashTo(K,me,to,.08,.09);
 S3.sword.cut(K,me,[[0,{h:[.15,-.35,.25],d:[0,-.6,.8]}],[.2,{h:[-.25,.15,.35],d:[-.85,.15,-.4],twist:-.35,ease:'io'}],[.3,{h:[-.1,.12,.6],d:[-.7,.1,.7],ease:'in'}],[.36,{h:[.45,.08,.75],d:[.9,0,.35],twist:.35,lean:.1,ease:'snap'}],[.44,{h:[.65,.05,.35],d:[.85,-.1,-.4],twist:.45,ease:'out'}],[.75,{h:[.4,-.2,.3],d:[.3,-.7,.6],twist:.15}],[1.05,{h:[.15,-.35,.25],d:[0,-.6,.8],twist:0,lean:0}]],{blend:.08});
 smear(K,me,.31,.44,0xf0f4ff,.12,.85,.25);
 K.at(.36,()=>{K.impact(.1,2.2);K.knock(foe,.3,.05,0)});K.at(.55,()=>{const p=K.chest(foe);for(let i=0;i<10;i++)spray(K,p,0x9a1020,1);K.pose(foe,{crouch:.25,lean:.35,aR:-.4,aRz:-.3},.5)});return .36};
// Hogyoku (the card: a blue orb inside a cage of white crystal facets): he opens his left hand at his chest; the
// Hogyoku rises out of his chest, blue light caged in white crystal, turning; its light runs over him and a faceted
// shell of pale crystal closes round him, then fades as his wounds close
function cage(K,r,col=0xf0f4ff,th=.035,op=.95){const g=K.group(),geo=new K.T.IcosahedronGeometry(r,0).toNonIndexed(),P=geo.attributes.position,pts=[];for(let i=0;i<P.count;i++)pts.push(new K.T.Vector3().fromBufferAttribute(P,i));
 const seen=new Set();for(let i=0;i<pts.length;i+=3)for(const [a,c] of [[0,1],[1,2],[2,0]]){const A=pts[i+a],B=pts[i+c];const key=[A,B].map(v=>v.toArray().map(x=>x.toFixed(3)).join()).sort().join('|');if(seen.has(key))continue;seen.add(key);
  const m=glowBox(K,th,th,A.distanceTo(B),col,0,0,0,op);m.castShadow=false;m.position.copy(A).lerp(B,.5);m.lookAt(g.localToWorld(B.clone()));g.add(m)}
 geo.dispose();return g}
MV.hogyoku=(K,me)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.6);
 swing(K,me,[[0,REST],[.25,{aL:-.6,aLz:.55,aLf:-1.3,look:.12,lean:-.04}],[1.2,{aL:-.6,aLz:.55,aLf:-1.3,look:.1}],[1.45,REST]],{hold:.05,rate:18});
 const H=K.group();const core=new K.T.Mesh(new K.T.IcosahedronGeometry(.13,1),new K.T.MeshBasicMaterial({color:0x5a8aff}));const halo=new K.T.Mesh(new K.T.IcosahedronGeometry(.2,1),new K.T.MeshBasicMaterial({color:0x8ab0ff,transparent:true,opacity:.35,depthWrite:false}));
 const cg=cage(K,.3);H.add(core,halo,cg);H.traverse(m=>{if(m.isMesh)m.castShadow=false});H.visible=false;
 K.at(.25,()=>{if(me.o!==o0)return;H.visible=true;K.add(H,(e)=>{if(me.o!==o0)return false;const k=e.t<.3?ease(e.t/.3):e.t>1.0?Math.max(.02,1-(e.t-1.0)/.25):1;H.position.copy(K.chest(me)).addScaledVector(f,.25+.25*k).add(K.V(0,.15*k,0));H.scale.setScalar(k);cg.rotation.y+=.03;cg.rotation.x+=.012;halo.material.opacity=.3+.12*Math.sin(e.t*9);return e.t<1.25});
  K.lamp(0x6a9aff,(e)=>e.t<1.1&&[K.chest(me).addScaledVector(f,.5),.35*Math.min(1,e.t/.3)*(1-clamp01((e.t-.8)/.3))],.4)});
 K.at(.55,()=>{if(me.o!==o0)return;const sh=cage(K,1.15,0xd8e8ff,.05,.6);sh.visible=false;sh.position.copy(me.pos).add(K.V(0,me.h*.5,0));sh.visible=true;
  K.add(sh,(e)=>{const k=e.t<.25?ease(e.t/.25):1;sh.scale.set(k,k*1.05,k);sh.rotation.y+=.01;sh.traverse(m=>{if(m.isMesh)m.material.opacity=.6*(1-clamp01((e.t-.7)/.3))});return e.t<1.0})});
 healGlow(K,me,0x8ab0ff,.6,.6);return .55};
// Kurohitsugi (the card: a tower of black slabs with violet fire on its crown): Hado 90. He raises his free hand; black
// walls rise out of the ground round the enemy and close into a coffin, violet fire licking its rim; black spears
// stab into it from every side; then the slabs crack apart and fall away from a bloodied enemy
MV.kurohitsugi=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);
 swing(K,me,[[0,REST],[.25,{aL:-1.6,aLz:.15,aLf:-.25,look:-.05}],[.9,{aL:-1.65,aLz:.1,aLf:-.15,look:-.05}],[1.0,{aL:-1.3,aLz:.15,aLf:-.6},'out'],[1.6,REST]],{hold:.05,rate:16});
 const H=(foe.h||1.8)+.55,W=1.3,c=foe.pos.clone();const coffin=K.group();coffin.position.copy(c);const ang=Math.atan2(K.toward(foe),0);coffin.rotation.y=0;
 const walls=[];const add=(w,d,x,z,h)=>{const g=K.group();g.position.set(x,0,z);coffin.add(g);const m=fxBox(K,w,h,d,0x0a080e,1);m.position.y=h/2;g.add(m);
  // dark violet seams down the slab faces
  for(let i=0;i<3;i++){const s=glowBox(K,w>d?.03:w+.012,h*.85,w>d?d+.012:.03,0x5a2a8a,0,0,0,.7);s.castShadow=false;if(w>d)s.position.set(-w/2+.25+i*(w-.5)/2,h*.5,0);else s.position.set(0,h*.5,-d/2+.25+i*(d-.5)/2);g.add(s)}
  g.scale.y=.01;walls.push(g);return g};
 add(W,.09,0,W/2,H);add(W,.09,0,-W/2,H);add(.09,W-.2,W/2-.06,0,H-.02);add(.09,W-.2,-W/2+.06,0,H-.02);const lid=K.group();lid.position.y=H+1.2;coffin.add(lid);lid.add(fxBox(K,W+.06,.1,W+.06,0x0a080e,1));lid.visible=false;
 // violet fire on the crown: thin bent tongues flickering on their own
 const fire=K.group();fire.position.y=H+.05;coffin.add(fire);const tongues=[];for(let i=0;i<14;i++){const tg=glowBox(K,.08,.3+Math.random()*.25,.08,i%2?0xa050e8:0x6a2ab0,0,0,0,.8);tg.castShadow=false;const a=i/14*6.28;tg.position.set(Math.cos(a)*W*.42,.15,Math.sin(a)*W*.42);fire.add(tg);tongues.push(tg)}fire.visible=false;
 coffin.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.3,()=>{K.add(coffin,(e)=>{const t=e.t+.3;
   walls.forEach((g,i)=>{const r=clamp01((t-.3-i*.05)/.3);g.scale.y=Math.max(.01,ease(r));if(t>1.55){const k=clamp01((t-1.55)/.4);g.rotation[(i<2?'x':'z')]=(i%2?-1:1)*(i<2?1:-1)*k*k*1.4;g.position.y=-k*.4}});
   if(t>.75){lid.visible=t<1.55;lid.position.y=H+.05+Math.max(0,1.2*(1-ease(clamp01((t-.75)/.2))))}
   fire.visible=t>.95&&t<1.6;tongues.forEach((tg,i)=>{tg.scale.y=.7+.4*Math.sin(t*22+i*1.7);tg.rotation.z=Math.sin(t*9+i)*.25});return t<2.05});
  K.dust(c,10,.4,0x2a2030,1.2);K.flag(foe,'hold',1.4);K.lamp(0x8a4ad8,(e)=>e.t<1.6&&[c.clone().setY(H),.3*Math.min(1,e.t/.4)*(1-clamp01((e.t-1.2)/.4))],.35)});
 // the spears: black lances driven into the coffin from every side, point first
 for(let i=0;i<8;i++){const a=i/8*6.28+.2,y=.4+(i%4)*.38;const sp=K.group(fxBox(K,.08,.08,1.6,0x141018,1));const tip=new K.T.Mesh(new K.T.ConeGeometry(.08,.3,4),K.BM(0x2a1a3a,1));tip.rotation.x=Math.PI/2;tip.position.z=.95;sp.add(tip);sp.traverse(m=>{if(m.isMesh)m.castShadow=false});
  const out=c.clone().add(K.V(Math.cos(a)*2.4,y,Math.sin(a)*2.4)),inn=c.clone().add(K.V(Math.cos(a)*1.25,y,Math.sin(a)*1.25));sp.position.copy(out);sp.lookAt(c.clone().setY(y));sp.visible=false;
  K.at(1.12+i*.035,()=>{sp.visible=true;K.add(sp,(e)=>{const k=e.t<.07?ease(e.t/.07):1;sp.position.lerpVectors(out,inn,k);sp.material;if(e.t>.35){sp.position.lerp(out,.15)}return e.t<.5})})}
 K.at(1.2,()=>{K.impact(.18,3.4);K.knock(foe,.05,0,0)});
 K.at(1.6,()=>{const p=K.chest(foe);for(let i=0;i<14;i++)spray(K,p,0x9a1020,1.1);K.knock(foe,1.0,.25,.3);K.dust(c,10,.35,0x2a2030,1.3);for(let i=0;i<10;i++){const s=fxBox(K,.16,.16,.08,0x0a080e,1);s.castShadow=false;s.position.copy(c).add(K.V((Math.random()-.5)*1.2,.4+Math.random()*H,(Math.random()-.5)*1.2));const v=s.position.clone().sub(c).setY(0).normalize().multiplyScalar(2+Math.random()*2);v.y=1.5;
   K.add(s,(e,dt)=>{v.y-=9*dt;s.position.addScaledVector(v,dt);if(s.position.y<.08){s.position.y=.08;v.set(0,0,0)}s.rotation.x+=dt*6;return e.t<1.1})}});
 return 1.2};

// ---------------- the Hollow ----------------
const HG=0x7a7a74,HG2=0x5e5e5a,HG3=0x8e8e86,HM=0xf2eee2,HM2=0xd8d2c2;
function hollowBuild(K){SEED=13;const g=K.group(),b={};const bones=new Set(),acc=new Map();
 b.body=K.group();b.body.position.y=1.11;g.add(b.body);bones.add(b.body);
 // the low, wide carapace (one faceted shell), studded with knobs along its rim, and the hole through its back
 const cp=surfOf(K,[[0,-.35],[.55,-.32],[.8,-.2],[.9,0],[.82,.18],[.6,.32],[.3,.4],[0,.42]],1.25,1,(p,u,a)=>{p.y+=.04*Math.sin(a*5)*Math.sin(u*Math.PI)});shell(K,acc,(u,a)=>u>.45&&u<.6?HG3:HG,cp,10,16,.02);flush(K,acc,b.body);
 for(let i=0;i<12;i++){const a=i/12*6.28;b.body.add(K.box(.14,.1,.14,HG2,Math.cos(a)*1.0,.12,Math.sin(a)*.8))}
 b.body.add(K.cyl(.18,.18,.05,0x101012,0,.425,-.2,10));
 // the bone mask on its front: a broad flat face with spikes fanning up, slanted yellow eyes, a grin of square teeth
 b.head=K.group();b.head.position.set(0,.05,.78);b.body.add(b.head);bones.add(b.head);
 b.head.add(K.box(.95,.42,.14,HM,0,.05,0),K.box(.7,.2,.13,HM2,0,-.22,.0));
 for(const [x,y,r,h] of [[0,.55,0,.6],[-.3,.38,.5,.42],[.3,.38,-.5,.42],[-.58,.22,1.0,.34],[.58,.22,-1.0,.34]]){const s=new K.T.Mesh(new K.T.ConeGeometry(.11,h,4),K.M(HM));s.position.set(x,y-.12,0);s.rotation.z=r;b.head.add(s)}
 for(const sd of [-1,1]){const e=K.box(.17,.07,.02,0x1a1810,sd*.2,.1,.071);e.rotation.z=-sd*.25;b.head.add(e);const ir=glowBox(K,.11,.05,.02,0xf0c020,sd*.2,.1,.075,.95);ir.rotation.z=-sd*.25;ir.castShadow=false;b.head.add(ir)}
 b.jaw=K.group();b.jaw.position.set(0,-.13,.0);b.head.add(b.jaw);bones.add(b.jaw);b.jaw.add(K.box(.62,.14,.13,HM,0,-.12,.005),K.box(.5,.05,.08,0x2a0a0a,0,-.02,.02));
 for(let i=0;i<8;i++){b.head.add(K.box(.05,.06,.02,0xfffff4,-.2+i*.057,-.07,.072));b.jaw.add(K.box(.05,.05,.02,0xfffff4,-.2+i*.057,-.06,.078))}
 // the two front claws it strikes with (pose keys aR/aRf, aL/aLf) and six legs bent like a crab's
 for(const [sd,k] of [[-1,'L'],[1,'R']]){const a=K.group();a.position.set(sd*.75,0,.45);b.body.add(a);const up=surfOf(K,[[0,-.6],[.1,-.55],[.13,-.3],[.13,-.05],[.09,.05],[0,.07]],1,1);shell(K,acc,HG,up,6,7,.01);flush(K,acc,a);
  const fo=K.group();fo.position.y=-.58;a.add(fo);const lo=surfOf(K,[[0,-.6],[.07,-.5],[.1,-.25],[.11,-.05],[.08,.04],[0,.06]],1,1);shell(K,acc,HG2,lo,6,7,.01);flush(K,acc,fo);
  const cl=new K.T.Mesh(new K.T.ConeGeometry(.09,.4,4),K.M(HM));cl.position.y=-.78;cl.rotation.x=Math.PI;fo.add(cl);const cl2=new K.T.Mesh(new K.T.ConeGeometry(.06,.26,4),K.M(HM2));cl2.position.set(0,-.66,.1);cl2.rotation.x=Math.PI*.8;fo.add(cl2);
  b['a'+k]=a;b['a'+k+'f']=fo;bones.add(a).add(fo)}
 b.legs=[];for(let i=0;i<6;i++){const sd=i<3?-1:1,j=i%3,z=.3-j*.35;const l=K.group();l.position.set(sd*.82,-.05,z);b.body.add(l);const th=K.box(.13,.13,.7,HG2,0,0,0);th.position.set(sd*.3,.18,0);th.rotation.z=sd*-.6;th.rotation.y=sd*(.5-j*.35);l.add(th);
  const sh=K.group();sh.position.set(sd*.58,.38,0);l.add(sh);const s=K.box(.1,1.25,.1,HG,0,-.6,0);s.rotation.z=sd*.25;sh.add(s);const tp=new K.T.Mesh(new K.T.ConeGeometry(.06,.25,4),K.M(HM2));tp.position.set(sd*.16,-1.3,0);tp.rotation.x=Math.PI;sh.add(tp);l.userData.sd=sd;b.legs.push(l)}
 for(const bn of bones)bake(K,bn,bones);g.traverse(m=>{if(m.isMesh){m.castShadow=true}});g.scale.setScalar(1.15);g.userData.b=b;return g}
function hlIdle(f,t,dt){const b=f.b,p=f.pose;const k=1-Math.exp(-10*dt);if(b.jaw)b.jaw.rotation.x+=((p.jaw??0)-b.jaw.rotation.x)*k;
 for(const [a,sd] of [['aR',1],['aL',-1]]){if(p[a]==null)b[a].rotation.x+=((-.5+Math.sin(t*1.6+sd)*.06)-b[a].rotation.x)*k;if(p[a+'z']==null)b[a].rotation.z+=(sd*.25-b[a].rotation.z)*k;if(p[a+'f']==null)b[a+'f'].rotation.x+=(-.9-b[a+'f'].rotation.x)*k}
 // the legs stay planted under it: they counter the carapace's lean/roll and only lift a little as they shift
 if(b.legs){const ln=b.body.rotation.x,rl=b.body.rotation.z||0;b.legs.forEach((l,i)=>{l.rotation.x=-ln+Math.max(0,Math.sin(t*2.2+i*1.3))*.05;l.rotation.z=-rl+Math.sin(t*2.2+i)*.03*l.userData.sd})}}
F.hollow={height:2.6,idle:hlIdle,build:K=>hollowBuild(K)};
// Hollow Claws (the card: the Hollow crouched on its legs, claws spread): it rears, scuttles in and rakes with one
// claw and then the other; three torn gashes open on the ground
// Combo cue only. This displays already-earned Cero charge, never an early firing.
const hollowPrime=new WeakMap();
function clearHollowPrime(me){const old=hollowPrime.get(me);if(old)old.visible=false;hollowPrime.delete(me);}
function hollowPrimeCue(K,me,foe,source,target){
 if(me.o!==source||foe.o!==target||(!me.b.jaw&&!me.b.head&&!me.b.body)||!source.visible||!target.visible||
   me.flags.gone||foe.flags.gone||!source.parent||!target.parent)return;
 clearHollowPrime(me);
 const T=K.T,g=K.group(),color=(val,opacity=1)=>{const m=new T.MeshBasicMaterial({color:val,transparent:opacity<1,opacity,depthWrite:opacity===1});m.userData.own=true;return m;};
 const body=new T.Mesh(new T.IcosahedronGeometry(.245,2),color(0xef343c,.83));
 const inner=new T.Mesh(new T.IcosahedronGeometry(.126,1),color(0xffd1ab));
 const shell=new T.Mesh(new T.TorusGeometry(.257,.013,4,22,Math.PI*1.45),color(0xfa7058,.83));
 body.add(inner);shell.rotation.set(.27,.31,.3);g.add(body,shell);
 const motes=[],geo=new T.ConeGeometry(.018,.17,5),hot=color(0xff735a,.86),dim=color(0xf13e49,.74);
 for(let i=0;i<8;i++){const q=new T.Mesh(geo,i%3?hot:dim);q.castShadow=false;g.add(q);motes.push(q);}
 [body,inner,shell].forEach(m=>{m.castShadow=false;});g.userData.clawsCero=true;g.userData.clawsCeroOwner=source.uuid;
 const forward=K.V(),base=K.V(),ax=K.V(0,1,0),zero=K.V();
 function attach(){
  const jaw=me.b.jaw, anchor=jaw||me.b.head||me.b.body;anchor.updateWorldMatrix(true,false);anchor.getWorldPosition(base);if(!jaw)base.y+=me.b.head?-.135:.42;
  forward.copy(foe.pos).sub(me.pos).setY(0);if(forward.lengthSq()<.001)forward.set(0,0,K.toward(me));else forward.normalize();
  g.position.copy(base).addScaledVector(forward,jaw?.49:.43).add(K.V(0,jaw?.035:-.042,0));g.quaternion.setFromAxisAngle(ax,Math.atan2(forward.x,forward.z));
 }
 attach();g.scale.setScalar(.21);hollowPrime.set(me,g);
 K.add(g,e=>{
  if(hollowPrime.get(me)!==g||me.o!==source||foe.o!==target||!source.visible||!target.visible||
   !source.parent||!target.parent||me.flags.gone||foe.flags.gone||e.t>=.88){if(hollowPrime.get(me)===g)clearHollowPrime(me);return false;}
  attach();const t=e.t,inward=ease(clamp01(t/.32)),fade=1-ease(clamp01((t-.63)/.25));
  g.scale.setScalar(.19+.81*inward);body.scale.setScalar(1+.08*Math.sin(t*32));body.rotation.y=t*1.65;
  shell.rotation.z=.30+t*2.2;body.material.opacity=.83*fade;inner.material.transparent=fade<1;inner.material.opacity=fade;shell.material.opacity=.77*fade;
  motes.forEach((o,i)=>{const a=i*Math.PI/4+t*2.8+(.7-inward)*.72,off=i*.028;const s=clamp01((t-off)/.39),r=.28+(1-ease(s))*.52;
   o.position.set(Math.cos(a)*r,Math.sin(a)*r*.74,(i%3-1)*(.28-.22*s));
   o.quaternion.setFromUnitVectors(ax,zero.copy(o.position).negate().normalize());o.visible=t>=off&&s<.995;
   o.scale.setScalar(Math.min(.95,1-s*.48));});
  return true;
 });
}
// Hollow Claws animates a pair of bone extensions from behind the user's shoulders.
// These are stage props only; precisely the stock callbacks below own both hits.
function hollowClawPair(K,me,foe,fallback){
 if(!me.o?.parent||!foe?.o?.parent||!me.o.visible||!foe.o.visible||me.flags.gone||foe.flags.gone)return;
 const source=me.o,target=foe.o,T=K.T,g=K.group(),mark=me.fig==='hollow',bone=new T.MeshBasicMaterial({color:HM,transparent:true,depthWrite:true}),rim=new T.MeshBasicMaterial({color:HG2,transparent:true,depthWrite:true}),
 plate=new T.MeshBasicMaterial({color:HG3,transparent:true,depthWrite:true}),skin=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:true});
 for(const m of [bone,rim,plate,skin])m.userData.own=true;
 const mesh=(geom,mat,holder=g)=>{const o=new T.Mesh(geom,mat);o.castShadow=false;holder.add(o);return o;};
 const ball=(r,mat,host=g)=>mesh(new T.IcosahedronGeometry(r,1),mat,host);
 const NR=21,NC=9,gray=new T.Color(HG2),shell=new T.Color(HG3),ridge=new T.Color(HM2);
 const tube=()=>{
  const geo=new T.BufferGeometry(),p=new T.Float32BufferAttribute(new Float32Array(NR*NC*3),3),c=[],ix=[];
  p.setUsage(T.DynamicDrawUsage);geo.setAttribute('position',p);
  for(let i=0;i<NR;i++)for(let j=0;j<NC;j++){
   const u=i/(NR-1),crest=j===0||j===1||j===NC-1,k=.89+.10*Math.cos(j/NC*Math.PI*2);
   const tint=gray.clone().lerp(shell,Math.min(1,u*3.1));if(crest)tint.lerp(ridge,u>.34&&u<.91?.38:.19);tint.multiplyScalar(k);c.push(tint.r,tint.g,tint.b);
   if(i<NR-1){const A=i*NC+j,B=i*NC+(j+1)%NC;ix.push(A,A+NC,B,B,A+NC,B+NC);}
  }
  for(let j=1;j<NC-1;j++){ix.push(0,j+1,j);const n=(NR-1)*NC;ix.push(n,n+j,n+j+1);}
  geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.setIndex(ix);
  const o=mesh(geo,skin);o.frustumCulled=false;o.userData.hollowSleeve=true;return o;
 };
 const UP=K.V(0,1,0),tangent=K.V(),uAxis=K.V(),vAxis=K.V(),P=K.V();
 function setTube(o,path,w){
  const attr=o.geometry.attributes.position;
  for(let i=0;i<NR;i++){
   const k=i/(NR-1),center=path.getPoint(k),rad=(k<.18?(.12+.077*k/.18):(.197-.073*(k-.18)/.82))*.96*w;
   tangent.copy(path.getTangent(k));uAxis.crossVectors(UP,tangent);
   if(uAxis.lengthSq()<.02)uAxis.crossVectors(K.V(0,0,1),tangent);uAxis.normalize();vAxis.crossVectors(tangent,uAxis).normalize();
   for(let j=0;j<NC;j++){const a=j/NC*Math.PI*2;
    P.copy(center).addScaledVector(uAxis,rad*Math.sin(a)*(1+.10*Math.cos(a*3)))
     .addScaledVector(vAxis,rad*Math.cos(a)*.81);
    attr.setXYZ(i*NC+j,P.x,P.y,P.z);}
  }
  attr.needsUpdate=true;
 }
 const members=[];
 for(const side of [-1,1]){
  const chain=tube(),root=ball(.18,rim),collar=ball(.175,plate);
  const plates=[ball(.127,plate),ball(.113,plate),ball(.102,plate)];
  const wrist=K.group();g.add(wrist);
  const palm=ball(.150,rim,wrist);palm.scale.set(1.39,.74,1.20);
  const knuckle=ball(.128,plate,wrist);knuckle.scale.set(1.44,.52,.87);knuckle.position.set(0,.052,.027);
  const talons=[];
  for(const i of [-1,0,1]){
   // Each curved digit has a stout proximal hook and a tapered ivory tip.
   const digit=K.group();digit.position.set(i*.163,-.025,.085);digit.rotation.y=i*.25;wrist.add(digit);
   const d1=mesh(new T.CylinderGeometry(.063,.086,.262,6),bone,digit);d1.rotation.x=-Math.PI/2;d1.position.z=.115;d1.material=plate;
   const d2=mesh(new T.ConeGeometry(.071,.31,6),bone,digit);d2.rotation.x=Math.PI*.81;d2.position.set(0,-.102,.321);
   talons.push(digit);
  }
  members.push({side,chain,root,collar,plates,wrist,talons});
 }
 const dir=K.V(),across=K.V(),body=K.V(),chest=K.V(),end=K.V(),elbow=K.V(),origin=K.V(),aim=K.V(),anchor=K.V(),lip=K.V();
 const lo=mark?-.08:.35;g.userData.hollowClawPair=true;g.userData.hollowClawOwner=source.uuid;
 function draw(t){
  if(me.o!==source||foe.o!==target||!source.visible||!target.visible||!source.parent||!target.parent||me.flags.gone||foe.flags.gone||t>=1.18)return false;
  const inK=ease(clamp01(t/.13)),out=1-ease(clamp01((t-.94)/.24)),w=Math.max(.06,inK*out)*(mark?1.20:1.0);
  dir.copy(foe.pos).sub(me.pos).setY(0);if(dir.lengthSq()<.002)dir.copy(fallback);else dir.normalize();across.set(dir.z,0,-dir.x);
  const trunk=me.b.body||source;trunk.updateWorldMatrix(true,false);trunk.getWorldPosition(body);body.y+=lo;
  chest.copy(K.chest(foe));
  for(const m of members){
   const s=m.side,contact=s===1?.42:.68,phase=clamp01((t-(contact-.19))/.19);
   const load=ease(clamp01((t-(contact-.32))/.13)),pull=ease(clamp01((t-contact)/.25)),
     reach=ease(phase)*(1-pull),sweep=(1-phase)*.63-phase*.24;
   origin.copy(body).addScaledVector(dir,mark?-.61:-.28).addScaledVector(across,s*(mark?.66:.36));
   const folded=origin.clone().addScaledVector(across,s*(.57+.36*load)).addScaledVector(dir,-.28+.47*inK);folded.y+=.52+.59*load;
   const strike=chest.clone().addScaledVector(across,s*sweep).addScaledVector(dir,-.37);strike.y+=.34*(1-phase)-.14;
   end.copy(folded).lerp(strike,reach);end.lerp(origin,1-out);
   elbow.copy(origin).lerp(end,.48).addScaledVector(across,s*(.15+.28*load-.08*reach));elbow.y+=.42+.22*load-.08*reach;
   // Start inside the old rig and emerge out through its back, not through a screen-space point.
   const start=mark?[s*.43,.11,-.47]:[s*.135,.487,-.072],outside=mark?[s*.48,.15,-.68]:[s*.18,.50,-.187];
   anchor.copy(trunk.localToWorld(K.V(...start)));lip.copy(trunk.localToWorld(K.V(...outside)));
   const path=new T.CatmullRomCurve3([anchor.clone(),lip.clone(),origin.clone(),elbow.clone(),end.clone()]);
   setTube(m.chain,path,w);
   m.chain.userData.rootLocal=start;m.chain.userData.jointCount=NR;
   m.root.position.copy(anchor).lerp(lip,.58);m.root.scale.set(w*1.05,w*.78,w*.96);
   m.collar.position.copy(lip);m.collar.scale.set(w*1.10,w*.87,w*.91);
   m.plates.forEach((o,i)=>{const n=.31+i*.115;o.position.copy(path.getPoint(n));o.position.y+=w*(.076-i*.009);
    o.scale.set(w*1.16,w*.63,w*.92);});
   m.wrist.position.copy(end);m.wrist.scale.setScalar(w);
   aim.copy(chest).addScaledVector(across,s*(.16-.30*phase));aim.y-=.18*phase;
   if(reach<.22)aim.copy(end).addScaledVector(dir,.57).add(K.V(0,-.42,0));m.wrist.lookAt(aim);m.wrist.rotateY(s*(.46-.10*reach));m.wrist.rotateZ(s*.23);
   m.talons.forEach((q,i)=>{q.rotation.x=.11+(1-reach)*.29;q.rotation.y=(i-1)*(.21+.18*(1-phase));});
   m.wrist.userData.clawReach=reach;
  }
  bone.opacity=out*inK;rim.opacity=out*inK;plate.opacity=out*inK;skin.opacity=out*inK;
  return true;
 }
 // The oversized Zangetsu blade obscured the claws on a borrowed move. Temporarily blank
 // only the trusted blade mesh's render layers. Leave visibility, pose, IK and item data alone.
 const sword=me.b.grip?.userData.blade,masks=[];
 if(/^ichigo(?:_|$)/.test(me.fig)&&sword&&sword===me.b.blade&&sword.parent){
  sword.traverse(o=>{if(o.isMesh&&o.layers.mask!==0){masks.push([o,o.layers.mask]);o.layers.mask=0;}});
  const sentinel=members[0].root.geometry;
  const restore=()=>{for(const [mesh,mask] of masks)if(mesh.layers.mask===0)mesh.layers.mask=mask;masks.length=0;
   source.removeEventListener('removed',restore);g.removeEventListener('removed',restore);sentinel.removeEventListener('dispose',restore);};
  source.addEventListener('removed',restore);g.addEventListener('removed',restore);sentinel.addEventListener('dispose',restore);
 }
 draw(0);K.add(g,e=>draw(e.t));
}
MV.hollow_claw=(K,me,foe,o={})=>{const f=fwd(K,me);hold(K,me,1.4);hollowClawPair(K,me,foe,f);const to=spotBy(K,me,foe,1.6);S3.dn.runTo(K,me,to,.05,.3,1.4);
 swing(K,me,[[0,REST],[.2,{aR:-2.2,aRz:.5,aRf:-.4,aL:-.5,aLz:-.2,aLf:-.6,jaw:.3,lean:-.1}],[.42,{aR:-.3,aRz:-.3,aRf:-.2,aL:-.5,aLz:-.2,aLf:-.6,lean:.15},'out'],[.5,{aR:-.3,aRz:-.3,aRf:-.2,aL:-2.2,aLz:-.5,aLf:-.4}],[.68,{aL:-.3,aLz:.3,aLf:-.2,aR:-.5,aRz:.25,aRf:-.9,lean:.15},'out'],[1.1,{aR:-.5,aRz:.25,aRf:-.9,aL:-.5,aLz:-.25,aLf:-.9,lean:0,jaw:0}]],{hold:.05,rate:24});
 if(o.comboKind==='clawsCero'&&foe?.o){const source=me.o,target=foe.o;K.at(.42,()=>hollowPrimeCue(K,me,foe,source,target));}
 for(const t of [.42,.68])K.at(t,()=>{const p=K.chest(foe);spray(K,p,0x9a1020,.9);K.impact(.08,2.2);K.knock(foe,t>.6?.8:.2,.05,0);const side=K.V(-f.z,0,f.x).multiplyScalar(t>.6?-1:1);
  for(let i=-1;i<=1;i++){const a=foe.pos.clone().addScaledVector(side,.6).addScaledVector(f,i*.15),bb=foe.pos.clone().addScaledVector(side,-.6).addScaledVector(f,i*.15+.2);S3.ich.gouge(K,a,bb)}});return .42};
// High-Speed Regeneration (the card: a wound swallowed by white bone foaming over it): a torn red wound opens on its
// shell, then white bone crust foams up and spreads over it until it is whole, steam rising off it
MV.hollow_regen=(K,me)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.4);swing(K,me,[[0,REST],[.2,{jaw:.5,lean:-.1}],[1.0,{jaw:.2,lean:0}],[1.2,REST]],{hold:.05,rate:14});
 K.at(.1,()=>{if(me.o!==o0)return;const at=me.b.body;const W=K.group();W.position.set(.35,.3,.4);at.add(W);W.add(K.box(.36,.06,.3,0x8a1018,0,0,0),K.box(.2,.07,.18,0x5a0a10,0,.005,0));const crust=[];
  for(let i=0;i<10;i++){const c=K.box(.11+Math.random()*.08,.06,.11+Math.random()*.08,i%2?HM:HM2,(Math.random()-.5)*.3,.03,(Math.random()-.5)*.24);c.scale.setScalar(.01);W.add(c);crust.push(c)}
  K.add(K.group(),(e)=>{if(me.o!==o0){W.parent&&W.parent.remove(W);return false}crust.forEach((c,i)=>{const k=clamp01((e.t-.3-i*.05)/.2);c.scale.setScalar(Math.max(.01,ease(k)*1.1))});if(e.t>1.1)W.scale.setScalar(Math.max(.01,1-(e.t-1.1)/.25));if(e.t>1.35){W.parent&&W.parent.remove(W);return false}return true});
  for(let i=0;i<8;i++)K.at(.35+i*.07,()=>{if(me.o!==o0)return;const s=glowBox(K,.12,.12,.12,0xe8e8e0,0,0,0,.5);s.castShadow=false;W.updateMatrixWorld(true);s.position.setFromMatrixPosition(W.matrixWorld);K.add(s,(e)=>{s.position.y+=.012;s.scale.setScalar(1+e.t*3);s.material.opacity=.5*(1-e.t/.6);return e.t<.6})})});
 healGlow(K,me,0xf0ece0,.5,.6);return .35};
// Exact local mouth surfaces from the current player rigs, never body/hand guesses.
// A shared face family has a real lip mesh; bespoke rigs use the center of sculpted lips.
// For an unverified or sealed face the existing target burst is the safe visual fallback.
const CERO_MOUTH={
 goku:[.070,.165],goku_ssj:[.070,.165],goku_ui:[.070,.165],
 vegeta:[.070,.155],vegeta_super:[.070,.155],vegeta_blue:[.070,.155],vegeta_majin:[.070,.155],vegeta_ego:[.070,.155],
 luffy:[.070,.146],luffy_g2:[.070,.146],luffy_g4:[.070,.146],luffy_g5:[.070,.146],
 tanjiro:[.070,.145],deku:[.070,.145],frieren:[.070,.145],
 edward:[.058,.111],levi:[.072,.145],saitama:[.080,.100],jinwoo:[.075,.140],
 denji:[.070,.151],csm:[.100,.165],maomao:[.072,.147],misaka:[.066,.122],
 ryuko:[.072,.147],ryuko_kamui:[.072,.147],ryuko_kisaragi:[.072,.147],ryuko_junketsu:[.072,.147],
 jotaro:[.072,.147],andy:[.072,.147],fuuko:[.072,.147],shinra:[.061,.137],
};
function ceroMouth(K,me,front,lower){
 const {head,jaw,mask}=me.b,fig=me.fig;if(!head)return null;
 if(fig==='hollow'&&jaw){
  jaw.localToWorld(lower.set(0,-.035,.088));head.worldToLocal(lower);
  return head.localToWorld(front.set(0,(-.100+lower.y)*.5,.090));
 }
 if(fig==='ainz'&&jaw){
  head.localToWorld(front.set(0,.043,.152));jaw.localToWorld(lower.set(0,.008,.130));
  return front.lerp(lower,.5);
 }
 if(fig==='misaka_l6')return head.localToWorld(front.set(0,.066,.122));
 if(fig==='ichigo_mugetsu'&&!mask?.visible)return head.localToWorld(front.set(0,.070,.149));
 if(/^ichigo(?:_|$)/.test(fig)&&mask?.visible&&mask.scale.y>.15)return mask.localToWorld(front.set(0,.075,.174));
 // Gojo has no stock lip decal; only the Cero windup will temporarily reveal its tiny, fitted opening.
 if(fig==='gojo')return head.localToWorld(front.set(0,.078,.157));
 const fit=CERO_MOUTH[fig];
 if(fit && !(fig==='tanjiro'&&me.b.tanFace))return head.localToWorld(front.set(0,fit[0],fit[1]+.002));
 // Same stock lip geometry from S3.nar.faceOn, including Naruto variants and borrowed opponent mesh builds.
 const lip=head.children.find(m=>m.visible&&m.geometry?.type==='BoxGeometry'&&
  m.position.x===0&&m.position.y===.07&&m.position.z===.135&&m.geometry.parameters?.height===.02&&
  m.geometry.parameters?.depth===.02&&[.06,.09].includes(m.geometry.parameters?.width));
 return lip?lip.localToWorld(front.set(0,0,.012)):null;
}

// Cero (the card: a Hollow firing a red beam from its mouth): its jaw drops, red light gathers into a ball in front
// of its mouth, swelling, and a thick red beam fires across the stage into the enemy and bursts
MV.cero=(K,me,foe)=>{clearHollowPrime(me);const o0=me.o;hold(K,me,1.6);
 swing(K,me,[[0,REST],[.2,{jaw:.7,lean:-.15,aR:-.9,aL:-.9}],[.7,{jaw:.8,lean:-.12,aR:-.9,aL:-.9}],[.78,{jaw:.8,lean:.08},'out'],[1.2,{jaw:.6,lean:.05}],[1.45,REST]],{hold:.05,rate:16});
 const T=K.T,front=K.V(),lower=K.V(),victim=foe.o;
 const valid=()=>me.o===o0&&foe.o===victim&&o0.visible&&victim.visible&&o0.parent&&victim.parent&&!me.flags.gone&&!foe.flags.gone;
 const mouth=()=>valid()?ceroMouth(K,me,front,lower):null;
 const mat=opts=>{const m=new T.MeshBasicMaterial(opts);m.userData.own=true;return m;};
 K.at(.2,()=>{
  if(!mouth())return;
  const orb=new T.Mesh(new T.IcosahedronGeometry(.3,1),mat({color:0xff2a2a,transparent:true,opacity:.9}));
  const core=new T.Mesh(new T.IcosahedronGeometry(.17,1),mat({color:0xffd0c8}));orb.add(core);
  orb.userData.ceroPhase='charge';
  const next=K.V();let chargeTime=0;
  function track(){const p=mouth();orb.visible=!!p;if(p){
   next.copy(K.chest(foe)).sub(p).normalize();orb.position.copy(p).addScaledVector(next,.025+.19*ease(clamp01(chargeTime/.55)));
  }}
  orb.userData.regularCeroTrack=track;track();
  K.add(orb,e=>{chargeTime=e.t;track();const k=e.t<.55?ease(e.t/.55):1;orb.scale.setScalar(.2+k*(1+.08*Math.sin(e.t*30)));return orb.visible&&e.t<.62});
  // Put the cast light in this move's own effect group so a stage clear removes it immediately.
  const lightRig=K.group(),light=new T.PointLight(0xff3030,0,3,2);lightRig.add(light);
  const followLight=()=>{const p=mouth();lightRig.visible=!!p;if(p)lightRig.position.copy(p);};
  lightRig.userData.regularCeroTrack=followLight;
  K.add(lightRig,e=>{followLight();light.intensity=.18*Math.min(1,e.t/.4)*(1-clamp01((e.t-1)/.3));return lightRig.visible&&e.t<1.3});
  for(let i=0;i<14;i++)K.at(i*.035,()=>{
   const m0=mouth();if(!m0)return;
   const s=glowBox(K,.07,.07,.07,0xff6040,0,0,0,.9);s.castShadow=false;
   const st=m0.clone().add(K.V((Math.random()-.5)*1.6,(Math.random()-.5)*1.2,(Math.random()-.5)*1.6));s.position.copy(st);
   K.add(s,e=>{const p=mouth();if(!p)return false;s.position.lerpVectors(st,p,ease(clamp01(e.t/.25)));return e.t<.25});
  });
 });
 K.at(.8,()=>{
  if(!mouth())return;
  const beam=K.group(),V2=T.Vector2,c=K.V();let firingTime=0;
  // Small root at the lips, then the original strong body of the beam. Origin stays exactly at mouth.
  const profile=(r0,r)=>new T.LatheGeometry([new V2(0,0),new V2(r0,0),new V2(r,.12),new V2(r,.94),new V2(.7*r,1),new V2(0,1)],14);
  const outer=new T.Mesh(profile(.026,.32),mat({color:0xff2020,transparent:true,opacity:.8,depthWrite:false}));
  const inner=new T.Mesh(profile(.012,.14),mat({color:0xffd8d0}));
  beam.add(outer,inner);outer.rotation.x=inner.rotation.x=Math.PI/2;beam.userData.ceroPhase='beam';
  function track(){
   const p=mouth();beam.visible=!!p;if(!p)return;
   c.copy(K.chest(foe));let L=p.distanceTo(c)+.3;
   beam.position.copy(p);beam.lookAt(c);
   const k=clamp01(firingTime/.1),w=firingTime>.45?Math.max(.02,1-(firingTime-.45)/.2):1;
   const l=L*k;outer.scale.set(w,l,w);inner.scale.set(w,l,w);outer.material.opacity=.8*w;
  }
  beam.userData.regularCeroTrack=track;track();
  K.add(beam,e=>{firingTime=e.t;track();return beam.visible&&e.t<.65});
 });
 if(['gojo','misaka_l6','ichigo_mugetsu'].includes(me.fig))K.at(.18,()=>{
  if(!mouth())return;
  const lip=new T.Mesh(new T.SphereGeometry(1,16,12),mat({color:0x552f34}));
  lip.name='regularCeroMouth';lip.scale.set(.026,.009,.005);if(me.fig!=='gojo')lip.material.color.setHex(0xb62532);
  const track=()=>{const p=mouth();lip.visible=!!p;if(p){lip.position.copy(p);me.b.head.getWorldQuaternion(lip.quaternion);}};
  lip.userData.regularCeroTrack=track;track();
  K.add(lip,e=>{track();return lip.visible&&e.t<1.22});
 });
 K.at(.9,()=>{const c=K.chest(foe);K.impact(.2,4);K.knock(foe,1.3,.3,.2);K.ring(c,0xff3a30,1.6,.4,.7);K.dust(foe.pos,10,.4,0x6a3a30,1.3);for(let i=0;i<10;i++)spray(K,c,0x9a1020,1.1)});return .9};

// ---------------- Ulquiorra ----------------
const USK=0xf6f6f2,UHR=0x101014,UW=0xf4f4f0,UW2=0xd8d8d4,UGR=0x2ab86a,UGR2=0x7af0a0;
function ulqHead(K,b,o={}){// green eyes with the green tear lines running down from them; the broken horned helmet on his left
 for(const sd of [-1,1]){b.head.add(K.box(.022,.12,.012,UGR,sd*.065,.08,.137))}
 const hm=K.group();hm.position.set(-.12,.37,0);b.head.add(hm);hm.add(K.box(.14,.1,.28,0xf2f2ec,0,0,0),K.box(.1,.06,.2,0xe2e2da,-.02,.06,0));
 const hn=new K.T.Mesh(new K.T.ConeGeometry(.04,o.horn||.24,5),K.M(0xf2f2ec));hn.position.set(-.06,.12+(o.horn||.24)/2-.05,.02);hn.rotation.z=.35;hm.add(hn);
 if(o.horn2){const h2=new K.T.Mesh(new K.T.ConeGeometry(.04,o.horn2,5),K.M(0xf2f2ec));h2.position.set(.26,.12+o.horn2/2-.05,.02);h2.rotation.z=-.35;hm.add(h2)}
 const H=K.group(cap(K,UHR,1.06,.31));const L=o.long||.2;for(let i=0;i<10;i++){const a=-1.6+i/9*3.2,sx=Math.sin(a),cz=-Math.cos(a);H.add(strand(K,i%2?UHR:0x1c1c22,[[sx*.13,.26,cz*.1],[sx*.17,.1,cz*.15],[sx*.17,-.04,cz*.16],[sx*.16,-L,cz*.14]],.055,.018))}
 for(const x of [-.07,0,.06])H.add(strand(K,UHR,[[x,.33,.1],[x+.02,.29,.145],[x+.025,.23,.15]],.04,.01));b.head.add(H);b.hair=H}
function ulqBase(K,o={}){const {g,b}=person(K,{top:o.top||UW,pants:o.pants||UW,sleeve:o.top||UW,cuff:o.top||UW,hand:USK,skin:USK,shoe:0x1a1a1a,hip:.86,legH:.82,neck:.72,eye:UGR2,eh:.034,brow:UHR,browTilt:0,mouth:0x8a8a8a,mw:.04,bw:.32,bd:.2});ulqHead(K,b,o);return {g,b}}
F.ulq={height:1.69,idle:ulIdle,build:K=>{const {g,b}=ulqBase(K);
 // the long white coat: a high open collar showing the black hollow hole at the base of his throat, a black sash, the
 // coat's skirts hinged at the waist and falling to his shins
 b.body.add(K.box(.24,.14,.22,UW,0,.6,-.01),K.cyl(.035,.035,.03,0x101012,0,.57,.115,10),K.box(.34,.07,.22,0x1a1a1e,0,.12,0));b.body.children[b.body.children.length-2].rotation.x=Math.PI/2;
 for(const sd of [-1,1]){const c=K.box(.06,.16,.02,UW2,sd*.1,.6,.08);c.rotation.z=sd*.25;b.body.add(c)}
 for(const [sd,z] of [[-1,1],[1,1],[0,-1]]){const pv=K.group();pv.position.set(sd*.08,.08,z*.08);b.body.add(pv);pv.add(K.box(sd?.15:.32,.6,.03,UW,0,-.3,z*.026),K.box(sd?.15:.32,.03,.034,UW2,0,-.59,z*.026))}
 g.userData.b=b;return g}};
// Murcielago (first release): white, a high-collared long white robe, the horned helmet with both horns, green lines
// running from his eyes, huge black bat wings
function wings(K,b,s=1,col=0x141418){b.wings=[];for(const sd of [-1,1]){const w=K.group();w.position.set(sd*.1,.5,-.14);b.body.add(w);
 // the wing bone rising up and out from his shoulder blade, a claw at its tip, and the black membrane hanging from it
 // in scalloped panels that fan outward and down (seen broad-on from front and back)
 const bone=K.box(1.15*s,.06,.06,0x0e0e12,sd*.52*s,.36*s,0);bone.rotation.z=sd*.6;w.add(bone);const cl=new K.T.Mesh(new K.T.ConeGeometry(.04,.16,4),K.M(0x2a2a30));cl.position.set(sd*1.0*s,.72*s,0);cl.rotation.z=-sd*.9;w.add(cl);
 for(let i=0;i<5;i++){const x=sd*(.12+i*.2)*s,top=Math.abs(x)*.68+.02,L=(.75+i*.12)*s;const p=K.box(.24*s,L,.025,i%2?col:0x1e1e24,x,top-L/2,-.03-i*.012);p.rotation.z=sd*(.05+i*.07);w.add(p)}
 b.wings.push(w)}}
F.ulq_res={height:1.69,idle:ulIdle,build:K=>{const {g,b}=ulqBase(K,{horn:.3,horn2:.3,long:.25});
 b.body.add(K.box(.26,.16,.22,UW,0,.6,-.01),K.box(.03,.4,.012,0x2a2a2e,0,.34,.111));for(const sd of [-1,1])b.body.add(K.box(.02,.3,.012,UGR,sd*.08,.36,.112));
 for(const [sd,z] of [[-1,1],[1,1],[0,-1]]){const pv=K.group();pv.position.set(sd*.08,.08,z*.08);b.body.add(pv);pv.add(K.box(sd?.15:.32,.78,.03,UW,0,-.39,z*.026))}
 wings(K,b,1);g.userData.b=b;return g}};
// Segunda Etapa: black fur from the waist down ending in clawed feet, long black hair, a long tail, bigger wings, the
// green lines across his bare white chest, horns pointing forward
F.ulq_seg={height:1.9,idle:ulIdle,build:K=>{const {g,b}=ulqBase(K,{top:0xf2f2ee,pants:0x141418,horn:.34,horn2:.34,long:.6});
 // Fully 3D: a lean bare white torso with the hollow hole at his sternum; black-furred arms with long claws; black fur
 // from the waist down on long digitigrade legs ending in clawed feet; a ruff of black fur spikes round the shoulders;
 // long black hair, a smooth face with the green tear lines, the helmet's two long horns sweeping up; a long thin tail
 // with a tuft; and big bat wings - a bone arm to a clawed tip with the membrane scalloped between finger bones
 const BK=0x141418,BK2=0x22222a,FUR=0x1a1a20;
 // keep only the rig: every mesh, and any loose group that is not itself a joint, comes off
 const rig=new Set(Object.values(b).filter(v=>v&&v.isObject3D));
 const strip=o=>o.children.slice().filter(m=>m.isMesh||!rig.has(m)).forEach(m=>o.remove(m));
 for(const k of ['body','aL','aR','aLf','aRf','lL','lR','lLk','lRk','lLft','lRft'])strip(b[k]);
 b.head.children.slice().forEach(c=>{if(!rig.has(c)||c===b.hair)b.head.remove(c)});
 const B=b.body,spike=(p,x,y,z,rx,rz,l=.12,r=.025,c=FUR)=>{const s=K.cone(r,l,c,x,y,z,5);s.rotation.set(rx,0,rz);p.add(s)};
 B.add(K.loft([[.02,.12,.09],[.12,.11,.085],[.24,.125,.09],[.36,.15,.1],[.46,.165,.105],[.54,.15,.095],[.6,.1,.07],[.64,.05,.045]],USK,18,.9));
 B.add(K.ell(.035,.04,.02,0x08080a,0,.42,.1),K.loft([[.66,.045,.04],[.74,.04,.038]],USK,12));
 
 // black fur from the waist: a shaggy band and spikes hanging over the hips
 B.add(K.loft([[-.06,.15,.11],[.02,.13,.1],[.08,.12,.09]],FUR,18,.9));
 for(let k=0;k<8;k++){const a=k/8*Math.PI*2;spike(B,Math.sin(a)*.14,.02,Math.cos(a)*.1,Math.cos(a)*2.6,-Math.sin(a)*2.6,.15,.04)}
 // the ruff of black spikes round the shoulders and wing roots
 for(let k=0;k<8;k++){const a=-1.9+k/7*3.8;spike(B,Math.sin(a)*.13,.58,Math.cos(a)*.08-.02,-Math.cos(a)*.6,-Math.sin(a)*1.1,.13,.035)}
 // head: smooth face, green eyes and tear lines, long black hair, helmet with two long horns
 const H=b.head;H.add(K.loft([[.33,.06,.065,-.015],[.3,.1,.1,-.012],[.26,.118,.115,-.006],[.2,.122,.124,0],[.15,.118,.122,0],[.1,.108,.112,.01],[.06,.085,.095,.02],[.025,.055,.07,.03],[.005,.03,.04,.03]],USK,18,.85));
 for(const sd of [-1,1]){H.add(K.ell(.026,.016,.01,0xffffff,sd*.045,.17,.115),K.ell(.017,.016,.006,UGR2,sd*.045,.17,.122),K.tube([[sd*.05,.15,.122],[sd*.054,.1,.12],[sd*.056,.05,.105]],.012,.01,UGR,5))}
 const HR=K.group();HR.add(K.loft([[.16,.132,.13,-.015],[.26,.13,.13,-.015],[.32,.1,.1,-.02],[.355,.05,.05,-.02],[.365,0,0,-.02]],UHR,18,.9));
 for(let k=0;k<11;k++){const a=-1.75+k/10*3.5,sx=Math.sin(a),cz=-Math.cos(a);HR.add(K.tube([[sx*.12,.3,cz*.1],[sx*.15,.15,cz*.14],[sx*.15,-.05,cz*.15],[sx*.14,-.3,cz*.13]],.03,.006,k%2?UHR:0x1c1c22,6))}
 for(const x of [-.05,0,.05])HR.add(K.tube([[x,.34,.08],[x+.015,.28,.125],[x+.02,.2,.13]],.025,.006,UHR,6));
 H.add(HR);b.hair=HR;
 const HM=K.group();HM.position.set(0,.3,-.01);H.add(HM);HM.add(K.loft([[0,.14,.135],[.05,.12,.12],[.08,.07,.08]],UW,16,.9,false));
 for(const sd of [-1,1])HM.add(K.tube([[sd*.1,.04,0],[sd*.14,.16,.0],[sd*.15,.32,.02],[sd*.12,.44,.06]],.035,.004,UW,8));
 // arms: lean, furred black, long clawed hands
 for(const sd of [-1,1]){const a=b[sd<0?'aL':'aR'],f=b[sd<0?'aLf':'aRf'];a.add(K.loft([[.03,.048,.05],[-.08,.044,.046],[-.22,.036,.038],[-.29,.032,.034]],BK,14));spike(a,sd*.05,-.12,-.02,0,-sd*1.9,.1,.035);
  f.add(K.loft([[0,.034,.036],[-.14,.032,.034],[-.27,.025,.027]],BK,14),K.ell(.035,.045,.025,BK2,0,-.31,0));for(let k=0;k<4;k++)f.add(K.tube([[(k-1.5)*.014,-.33,.0],[(k-1.5)*.018,-.39,.015],[(k-1.5)*.02,-.43,.04]],.013,.008,0x2a2a30,5))}
 // legs: black fur, a lean thigh, the shin angled back to a high heel, the clawed foot
 for(const sd of [-1,1]){const l=b[sd<0?'lL':'lR'],k=b[sd<0?'lLk':'lRk'],ft=b[sd<0?'lLft':'lRft'];
  l.add(K.loft([[.04,.08,.08],[-.1,.085,.085],[-.26,.065,.07],[-.4,.05,.055]],BK,14));for(let q=0;q<3;q++)spike(l,sd*.08,-.06-q*.12,-.02,.3,-sd*2.6,.15,.04)
  k.add(K.loft([[0,.05,.055],[-.12,.045,.05,-.04],[-.26,.035,.04,-.05],[-.4,.03,.035,0]],BK,12));for(let q=0;q<2;q++)spike(k,sd*.05,-.06-q*.14,-.03,.3,-sd*2.7,.13,.035)
  ft.add(K.ell(.05,.035,.08,BK2,0,0,.04));for(let q=0;q<3;q++)ft.add(K.tube([[(q-1)*.03,0,.1],[(q-1)*.04,-.01,.16],[(q-1)*.045,-.035,.19]],.016,.01,0x2a2a30,5))}
 // tail: long and thin, curling down behind him to the ground, a tuft at the end
 const tl=K.group();tl.position.set(0,.05,-.12);B.add(tl);const TP=[[0,0,0],[.05,-.2,-.15],[.12,-.5,-.25],[.25,-.78,-.2],[.45,-.86,0],[.6,-.84,.15]];tl.add(K.tube(TP,.03,.008,BK,8,40));
 for(let q=0;q<3;q++)spike(tl,.6,-.84,.15,(q-1)*.5,-1.3,.11,.03);b.tail=tl;
 // wings: a bone from the shoulder blade up to the wrist, a long finger to the clawed tip above his head, shorter
 // fingers fanning down; the membrane stretched between them, scalloped
 b.wings=[];const WM=K.M(BK).clone();WM.side=K.T.DoubleSide;
 for(const sd of [-1,1]){const w=K.group();w.position.set(sd*.1,.5,-.12);B.add(w);
  const R=[0,0,0],E=[sd*.3,.3,-.05],T=[sd*.78,.92,-.08],F1=[sd*.9,.3,-.08],F2=[sd*.62,.06,-.06],F3=[sd*.34,-.06,-.04],W=[sd*.06,-.12,-.02];
  w.add(K.tube([R,[sd*.15,.2,-.03],E],.03,.022,0x0e0e12,8),K.tube([E,[sd*.48,.66,-.07],T],.022,.008,0x0e0e12,8));
  for(const F of [F1,F2,F3])w.add(K.tube([E,[(E[0]+F[0])/2,(E[1]+F[1])/2,F[2]],F],.014,.004,0x0e0e12,6));
  const cl=K.cone(.025,.1,0x2a2a30,T[0],T[1]+.04,T[2],4);cl.rotation.z=-sd*.5;w.add(cl);
  // membrane: fan triangles from the elbow joint along a scalloped outer edge
  const edge=[T],seg=(A,Bp,n,d)=>{for(let q=1;q<=n;q++){const u=q/n,s=Math.sin(u*Math.PI)*d;edge.push([A[0]+(Bp[0]-A[0])*u-sd*s*.0,A[1]+(Bp[1]-A[1])*u+s,A[2]])}};
  seg(T,F1,6,-.06);seg(F1,F2,6,.08);seg(F2,F3,6,.08);seg(F3,W,6,.07);edge.push(R);
  const pos=[],ix=[];pos.push(...E);edge.forEach(p=>pos.push(...p));for(let q=1;q<edge.length;q++)ix.push(0,q,q+1);ix.pop();ix.pop();ix.pop();
  for(let q=1;q<edge.length-1;q++){}const geo=new K.T.BufferGeometry();geo.setAttribute('position',new K.T.Float32BufferAttribute(pos,3));
  const ii=[];for(let q=1;q<edge.length;q++){ii.push(0,q,q+1);ii.push(0,q+1,q)}geo.setIndex(ii);geo.computeVertexNormals();
  const mm=new K.T.Mesh(geo,WM);mm.castShadow=true;w.add(mm);b.wings.push(w)}
 g.userData.b=b;return g}};
// his rest: both hands in his coat pockets, shoulders square, looking straight at the enemy
const UREST={aR:.12,aRz:.18,aRf:-.55,aL:.12,aLz:-.18,aLf:-.55};
function ulIdle(f,t,dt){const b=f.b,p=f.pose;const k=1-Math.exp(-10*dt);
 if(p.aR==null&&p.aL==null)for(const a of ['aR','aL']){b[a].rotation.x+=(UREST[a]-b[a].rotation.x)*k;b[a].rotation.z+=(UREST[a+'z']-b[a].rotation.z)*k;b[a+'f'].rotation.x+=(UREST[a+'f']-b[a+'f'].rotation.x)*k}
 if(b.wings)b.wings.forEach((w,i)=>{const sp=p.wing??0;w.rotation.y+=(((i?-1:1)*(-.25+sp*.25))+Math.sin(t*1.5)*.03-w.rotation.y)*k});if(b.tail)b.tail.rotation.y=Math.sin(t*1.2)*.25}
const fingerTip=(K,me)=>K.hand(me,'aR').addScaledVector(fwd(K,me),.12);
// Cero Oscuras (the card: Ulquiorra with a black orb rimmed in green at his fingertip): he lifts one arm and points a
// finger; a black ball with a green rim swells at the tip, and a black beam edged in green tears across to the enemy
MV.ulq_cero=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.5);
 swing(K,me,[[0,REST],[.25,{aR:-1.5,aRz:.05,aRf:-.05,look:.03,aL:.12,aLz:-.18,aLf:-.55}],[1.2,{aR:-1.5,aRz:.05,aRf:-.05,aL:.12,aLz:-.18,aLf:-.55}],[1.45,REST]],{hold:.05,rate:18});
 const orb=new K.T.Mesh(new K.T.IcosahedronGeometry(.24,1),new K.T.MeshBasicMaterial({color:0x0a0a0c}));const rim=new K.T.Mesh(new K.T.IcosahedronGeometry(.3,1),new K.T.MeshBasicMaterial({color:0x3aff9a,transparent:true,opacity:.45,depthWrite:false}));orb.add(rim);orb.visible=false;
 K.at(.3,()=>{if(me.o!==o0)return;orb.position.copy(fingerTip(K,me).addScaledVector(f,.25));orb.visible=true;K.add(orb,(e)=>{if(me.o!==o0)return false;orb.position.copy(fingerTip(K,me).addScaledVector(f,.25));const k=ease(clamp01(e.t/.4));orb.scale.setScalar(.15+k*(1+.06*Math.sin(e.t*25)));return e.t<.48});
  K.lamp(0x3aff9a,(e)=>e.t<1.0&&[fingerTip(K,me),.3*Math.min(1,e.t/.3)*(1-clamp01((e.t-.7)/.3))],.35)});
 K.at(.8,()=>{if(me.o!==o0)return;const a=fingerTip(K,me).addScaledVector(f,.25),c=K.chest(foe),L=a.distanceTo(c)+.3;const beam=K.group();const outer=new K.T.Mesh(new K.T.CylinderGeometry(.32,.32,1,12,1,true),new K.T.MeshBasicMaterial({color:0x2ae88a,transparent:true,opacity:.3,depthWrite:false}));const inner=new K.T.Mesh(new K.T.CylinderGeometry(.24,.24,1,10),new K.T.MeshBasicMaterial({color:0x08080a}));
  inner.renderOrder=1;outer.renderOrder=2;beam.add(outer,inner);outer.rotation.x=inner.rotation.x=Math.PI/2;beam.position.copy(a);beam.lookAt(c);
  K.add(beam,(e)=>{const k=clamp01(e.t/.1),w=e.t>.4?Math.max(.02,1-(e.t-.4)/.2):1;const l=L*k;outer.scale.set(w,l,w);inner.scale.set(w,l,w);outer.position.z=inner.position.z=l/2;return e.t<.6})});
 K.at(.9,()=>{const c=K.chest(foe);K.impact(.16,3.2);K.knock(foe,1.1,.25,.15);K.ring(c,0x2ae88a,1.4,.4,.6);K.dust(foe.pos,8,.35,0x3a3a40,1.1);for(let i=0;i<8;i++)spray(K,c,0x9a1020,1)});return .9};
// Hierro (the card: a blade stopped dead against Ulquiorra's bare skin): the enemy's strike comes in - he does not move
// but to lift one forearm, and it stops against his skin with a spray of sparks; a pale sheen runs over him
MV.ulq_hierro=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.3);
 swing(K,me,[[0,REST],[.25,{aL:-1.4,aLz:-.2,aLf:-1.2,aR:.12,aRz:.18,aRf:-.55,look:.02}],[.95,{aL:-1.4,aLz:-.2,aLf:-1.2,aR:.12,aRz:.18,aRf:-.55}],[1.2,REST]],{hold:.05,rate:20});
 // the blow: a ghostly blade swung down at him from the enemy's side
 // the blow: a ghostly blade swung down from the enemy's side, pivoting from above in front of him onto his forearm
 const blm=glowBox(K,.11,.035,1,0xf4f8ff,0,0,.5,.95);blm.castShadow=false;const bl=K.group(blm);bl.visible=false;
 K.at(.25,()=>{if(me.o!==o0)return;K.pose(foe,{aR:-2.3,aRz:.2,aRf:-.3,lean:-.05},.25);K.at(.25,()=>K.pose(foe,{aR:-1.2,aRz:-.1,aRf:-.1,lean:.25},.4));
  bl.visible=true;K.add(bl,(e)=>{if(me.o!==o0)return false;const H=K.hand(me,'aL'),tf=foe.pos.clone().sub(me.pos).setY(0).normalize(),P=H.clone().addScaledVector(tf,.7).add(K.V(0,.8,0));const to=H.clone().sub(P),L=to.length()+.08;to.normalize();
   const k=ease(clamp01(e.t/.32)),d=K.V(0,1,0).lerp(to,k).normalize();bl.position.copy(P);bl.lookAt(P.clone().add(d));blm.scale.z=L;blm.position.z=L/2;blm.material.opacity=.85*(e.t>.55?Math.max(0,1-(e.t-.55)/.2):1);return e.t<.75})});
 K.at(.57,()=>{if(me.o!==o0)return;const p=K.hand(me,'aL');for(let i=0;i<14;i++){const s=glowBox(K,.05,.05,.05,i%2?0xfff0b0:0xffffff,0,0,0,.95);s.castShadow=false;s.position.copy(p);const v=K.V(Math.random()-.5,Math.random()*.8,Math.random()-.5).normalize().multiplyScalar(2.4);K.add(s,(e,dt)=>{v.y-=6*dt;s.position.addScaledVector(v,dt);return e.t<.3})}K.impact(.06,1.4);
  const sh=new K.T.Mesh(new K.T.IcosahedronGeometry(1,1),new K.T.MeshBasicMaterial({color:0xe8f4ff,transparent:true,opacity:.25,depthWrite:false}));sh.position.copy(me.pos).add(K.V(0,me.h*.5,0));sh.scale.set(.5,me.h*.55,.5);K.add(sh,(e)=>{sh.material.opacity=.25*(1-e.t/.5);return e.t<.5})});return .57};
// Lanza del Relampago (the card: Ulquiorra in his released form holding a long spear of green light across his body):
// the first time he releases - black bat wings unfold and the helmet grows its horns; he draws a spear of green light
// into his hand, rears back and throws it point-first; it strikes and a vast green explosion swallows the enemy
function lanzaG(K){const g=K.group();g.add(glowBox(K,.08,.08,2.0,0xc8ffe0,0,0,0,.95),glowBox(K,.16,.16,1.9,0x3aff9a,0,0,0,.45));for(const sd of [-1,1]){const t=new K.T.Mesh(new K.T.ConeGeometry(.14,.4,4),new K.T.MeshBasicMaterial({color:0x8affc0}));t.rotation.x=sd*Math.PI/2;t.position.z=sd*1.15;g.add(t)}
 for(const sd of [-1,1])for(const s2 of [-1,1]){const fl=glowBox(K,.05,.05,.35,0x3aff9a,s2*.1,0,sd*.85,.8);fl.rotation.y=s2*sd*.5;g.add(fl)}g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
MV.ulq_lanza=(K,me,foe)=>{let o0=me.o;const f=fwd(K,me);hold(K,me,2.0);const first=me.fig==='ulq';let T=0;
 if(first){T=.6;K.at(.05,()=>{K.aura(me,.6,.35,0x1a1a1e,0x2ae88a)});K.at(.45,()=>{K.setFig(me,'ulq_res');K.ring(me.pos.clone().setY(.05),0x2ae88a,1.4,.4,.5)})}
 K.at(T+.01,()=>{o0=me.o;
  swing(K,me,[[0,REST],[.25,{aR:-1.2,aRz:.4,aRf:-.7,wing:.4,look:.02}],[.55,{aR:-2.6,aRz:.3,aRf:-.6,twist:.5,lean:-.12,wing:.8,lL:-.2,lR:.25}],[.68,{aR:-1.3,aRz:-.1,aRf:-.05,twist:-.35,lean:.25,lL:-.45,lR:.45},'snap'],[1.1,{aR:-.7,aRz:0,aRf:-.2,twist:0,lean:.05,lL:0,lR:0,wing:.2}],[1.35,{...REST,wing:0}]],{hold:.05,rate:24});
  const sp=lanzaG(K);sp.visible=false;let thrown=false;
  K.at(.2,()=>{if(me.o!==o0)return;sp.visible=true;sp.scale.setScalar(.01);K.add(sp,(e)=>{if(me.o!==o0)return false;if(thrown)return false;const h=K.hand(me,'aR');sp.position.copy(h);sp.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.25))));sp.lookAt(K.chest(foe));sp.position.addScaledVector(fwd(K,me),.1);return true})});
  K.at(.66,()=>{if(me.o!==o0)return;thrown=true;const a=K.hand(me,'aR'),c=K.chest(foe);const s2=lanzaG(K);s2.position.copy(a);s2.lookAt(c);K.add(s2,(e)=>{const k=clamp01(e.t/.14);s2.position.lerpVectors(a,c,k);return k<1})});
  K.at(.8,()=>{const c=K.chest(foe);K.impact(.3,5);K.knock(foe,1.6,.45,.3);K.lamp(0x3aff9a,(e)=>e.t<1.3&&[c,.6*(1-e.t/1.3)],.6);
   const dome=S3.kit.mesh(new K.T.SphereGeometry(1,32,20),S3.kit.bubble(0x3aff9a,.8)),core=S3.kit.mesh(new K.T.SphereGeometry(.01,8,6),S3.kit.bubble(0xd8ffe8,.1));dome.position.copy(c);core.position.copy(c);
   K.add(dome,(e)=>{const k=ease(clamp01(e.t/.35));dome.scale.setScalar(.3+k*3.6);dome.material.opacity=.55*(1-clamp01((e.t-.35)/.6));return e.t<.95});K.add(core,(e)=>{core.scale.setScalar(.2+e.t*3.2);core.material.opacity=.8*(1-clamp01(e.t/.45));return e.t<.45});
   
   K.dust(foe.pos,16,.5,0x4a4a50,2.2);K.flatRing(foe.pos.clone().setY(.03),0x2a3a30,2.6,.6,.7);for(let i=0;i<12;i++)spray(K,c,0x9a1020,1.3)})});
 return T+.8};
// Resurreccion: Segunda Etapa (the card: Ulquiorra in his second release, black-winged, long-haired, glowing green):
// the first time, darkness pours down over him and he rises in his second release; after that, a torn arm grows
// straight back out of the stump in a rush of green, whole again
MV.ulq_regen=(K,me)=>{let o0=me.o;hold(K,me,1.8);const first=me.fig!=='ulq_seg';let T=0;
 if(first){T=.7;K.at(.05,()=>{K.aura(me,.7,.45,0x0a0a0c,0x2ae88a);for(let i=0;i<16;i++){const s=glowBox(K,.1,.25,.1,0x0a0a0c,0,0,0,.85);s.castShadow=false;const a=i/16*6.28;s.position.copy(me.pos).add(K.V(Math.cos(a)*.6,2.4,Math.sin(a)*.6));K.add(s,(e)=>{s.position.y-=.06;s.position.x+=(me.pos.x-s.position.x)*.05;s.position.z+=(me.pos.z-s.position.z)*.05;s.material.opacity=.85*(1-e.t/.55);return e.t<.55})}});
  K.at(.55,()=>{K.setFig(me,'ulq_seg');K.ring(me.pos.clone().setY(.05),0x2ae88a,1.6,.45,.5)})}
 K.at(T+.01,()=>{o0=me.o;swing(K,me,[[0,REST],[.2,{wing:.9,look:-.15,aL:-.4,aLz:.5,aLf:-.5}],[.8,{wing:.6,aL:-.5,aLz:.4,aLf:-.3}],[1.05,{...REST,wing:0}]],{hold:.05,rate:16});
  // the arm torn off at the elbow grows back: the left forearm hidden, then a green rush builds it back from the stump
  K.at(.05,()=>{if(me.o!==o0)return;const fa=me.b.aLf;fa.scale.setScalar(.01);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01((e.t-.25)/.35);fa.scale.setScalar(Math.max(.01,ease(k)));if(k>=1){fa.scale.setScalar(1);return false}return true});
   for(let i=0;i<12;i++)K.at(.2+i*.03,()=>{if(me.o!==o0)return;const s=glowBox(K,.06,.06,.06,0x3aff9a,0,0,0,.9);s.castShadow=false;me.b.aLf.updateMatrixWorld(true);const p=K.V().setFromMatrixPosition(me.b.aLf.matrixWorld);s.position.copy(p).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.4,(Math.random()-.5)*.4));K.add(s,(e)=>{s.position.lerp(p,.12);s.material.opacity=.9*(1-e.t/.3);return e.t<.3})})});
  healGlow(K,me,0x3aff9a,.3,.7)});return T+.35};

S3.wins=S3.wins||{};
S3.wins.aizen=(K,me)=>{K.pose(me,{aL:-2.6,aLz:.35,aLf:-1.6,look:.12,lean:-.04,aR:-.12,aRz:.1,aRf:-.35,sw:-.55})};
S3.wins.hollow=(K,me)=>{K.pose(me,{aR:-2.4,aRz:.6,aRf:-.3,aL:-2.4,aLz:-.6,aLf:-.3,jaw:.8,lean:-.15})};
S3.wins.ulq=(K,me)=>{K.pose(me,{look:.18,aR:.12,aRz:.18,aRf:-.55,aL:.12,aLz:-.18,aLf:-.55})};

// ---------- grounds ----------
// Fake Karakura Town (the Winter War): a quiet Japanese town under a clear sky - two-storey houses and blocks of flats,
// a road with white lines, power poles and wires, a convenience store - and far off at the edge of town one of the four
// giant pillars that hold it, the street broken here and there from the fighting
G.fakekarakura=K=>{const T=K.T,r=K.rnd;K.floor(.05);K.bg(0x9ac4e8);K.sun(0xfff4e4,.85,[-4,10,3]);K.hemi(0xc8dcf0,0x5a5a52,.85);
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0x5a6a5a));far.rotation.x=-Math.PI/2;far.position.y=-.3;K.world(far);K.world(K.box(30,.3,40,0x5a5c62,-4,-.15,0));
 {const c=[];for(let i=0;i<160;i++){const s=.3+r()*.5;c.push([s,.012,s*.6,[0x62646a,0x55575d,0x6a6c72][Math.floor(r()*3)],-12+r()*20,.008,-18+r()*36])}
  for(let i=0;i<10;i++)c.push([.12,.012,2,0xe8e8e0,-6.5,.01,-18+i*4]);c.push([.1,.012,40,0xe8e8e0,-6.8,.01,0],[.1,.012,40,0xe8e8e0,3.6,.01,0]);
  // sidewalk kerb on the far side and broken asphalt
  c.push([1.6,.14,40,0x9a9a96,-7.8,.07,0]);for(let i=0;i<7;i++){const w=.25+r()*.35;c.push([w,.1,w*.8,0x4a4c52,-4+r()*5,.05,-9+r()*18])}K.scatter(c)}
 const house=(x,z,w,d,hS,col,roof,ry=0)=>{const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;K.world(g);const H=hS*3;g.add(K.box(w,H,d,col,0,H/2,0),K.box(w+.4,.25,d+.4,roof,0,H+.12,0));for(let s=0;s<hS;s++)for(let i=0;i<Math.floor(w/1.8);i++)g.add(K.box(1.0,1.1,.06,0x3a5a7a,-w/2+1.1+i*1.8,1.6+s*3,d/2+.03));g.add(K.box(1.1,2.1,.06,0x5a3a2a,w/2-1,1.05,d/2+.03));return g};
 house(-11.6,-13,6,6,2,0xe8e0d0,0x5a4a44,Math.PI/2);house(-11.6,-5.5,7,6,2,0xd8d8d0,0x3a4a5a,Math.PI/2);house(-12.6,3.5,9,8,4,0xc8c4bc,0x6a6a6a,Math.PI/2);house(-11.6,12.5,6,6,2,0xe8d8c0,0x6a3a2a,Math.PI/2);house(-3,-24,9,6,3,0xd0ccc4,0x4a4a52);
 // a parked farm truck, a telephone box, a bicycle by the kerb
 {const g=K.group();g.position.set(-5.4,0,8.5);g.rotation.y=.08;K.world(g);/* a little farm truck: a snub cab over the front wheels, a flat bed with drop sides, two crates of leeks in it */
  g.add(K.box(1.4,1.25,1.1,0xeef0f0,0,1.02,1.1),K.box(1.42,.5,.9,0x26343e,0,1.36,1.18),K.box(1.3,.52,.04,0x26343e,0,1.36,1.66),K.box(1.44,.08,1.14,0xf4f6f6,0,1.67,1.1),K.box(1.4,.1,2.3,0xdfe2e2,0,.6,-.6),K.box(1.4,.3,.05,0xeef0f0,0,.8,-1.73),K.box(.05,.3,2.3,0xeef0f0,-.69,.8,-.6),K.box(.05,.3,2.3,0xeef0f0,.69,.8,-.6),K.box(1.36,.18,3.3,0x3a3c40,0,.44,0));for(const s of [-1,1])g.add(K.cyl(.09,.09,.04,0xf6ecc8,s*.5,.8,1.67,10).rotateX(Math.PI/2));for(const z of [-.2,-1.1]){g.add(K.box(.9,.3,.6,0x9a7a4e,0,.8,z));for(let i=0;i<5;i++)g.add(K.box(.08,.1,.7,i%2?0x5a9a4a:0xe8f0d8,-.3+i*.15,.98,z))}
  for(const [x,z] of [[-.6,1.05],[.6,1.05],[-.6,-1.05],[.6,-1.05]]){const w=K.cyl(.27,.27,.18,0x17181a,x,.27,z,12);w.rotation.z=Math.PI/2;g.add(w)}}
 {const g=K.group();g.position.set(-8.3,0,-2.5);g.rotation.y=Math.PI/2;K.world(g);/* a telephone box: aluminium frame, glass, the green card phone on its shelf */
  g.add(K.box(1,.1,1,0x8a9094,0,.05,0),K.box(1.06,.2,1.06,0xc8ced0,0,2.2,0),K.box(.9,2,.03,0x8ab0b8,0,1.1,-.46),K.box(.03,2,.9,0x8ab0b8,-.46,1.1,0),K.box(.5,.05,.3,0xb8bec0,0,.95,-.28),K.box(.36,.44,.22,0x3a9a4a,0,1.22,-.3),K.box(.2,.12,.02,0xd8e8d0,.04,1.32,-.18),K.box(.08,.34,.1,0x2a7a3a,-.2,1.22,-.2));for(const [x,z] of [[-.46,-.46],[.46,-.46],[-.46,.46],[.46,.46]])g.add(K.box(.08,2.1,.08,0xc8ced0,x,1.1,z))}
 {const g=K.group();g.position.set(-7.4,0,3);K.world(g);g.add(K.cyl(.33,.33,.06,0x2a2a2a,0,.33,.5,10),K.cyl(.33,.33,.06,0x2a2a2a,0,.33,-.5,10),K.box(.05,.05,.9,0x3a6aa8,0,.55,0),K.box(.05,.5,.05,0x3a6aa8,0,.6,-.3));g.children[0].rotation.z=g.children[1].rotation.z=Math.PI/2}
 for(const z of [-14,-4,6,16]){const g=K.group();g.position.set(-8.2,0,z);K.world(g);g.add(K.cyl(.13,.16,9,0x7a7a72,0,4.5,0,6),K.box(1.4,.12,.12,0x5a5a56,0,8,0),K.box(.3,.4,.3,0x8a8a86,.4,7.6,0))}
 for(let i=0;i<3;i++)K.world(K.box(.02,.02,30,0x2a2a2a,-8.2+(i-1)*.5,8-i*.05,1));
 /* the near side of the street: a kerb and pavement, a concrete-block garden wall with gateways, an orange curve mirror at the corner and a red post box */
 {const c=[];c.push([.2,.14,40,0x9a9a96,5.6,.07,-2]);for(let x=5.8;x<7.4;x+=.5)for(let z=-22;z<18;z+=.5)c.push([.48,.06,.48,(Math.floor(x*2)+Math.floor(z*2))%2?0xa4a4a0:0x9a9a96,x+.25,.03,z+.25]);
  for(let z=-22;z<18;z+=.42){if((z>-9.6&&z<-8.2)||(z>2.6&&z<4))continue;for(let y=0;y<4;y++)c.push([.4,.3,.4,(y+Math.floor(z*2.4))%2?0xb8b4ac:0xaca8a0,7.6,.15+y*.3,z])}c.push([.46,.08,40,0x8a8680,7.6,1.24,-2]);K.scatter(c);
  for(const z of [-9.8,-8,2.4,4.2])K.world(K.box(.5,1.5,.5,0xc8c4bc,7.6,.75,z));

  const cm=K.group();cm.position.set(6.2,0,-11.4);K.world(cm);cm.add(K.cyl(.05,.05,2.8,0xe87a2a,0,1.4,0,6),K.box(.1,.1,.5,0xe87a2a,0,2.8,-.2));const mr=K.cyl(.36,.36,.06,0xe87a2a,0,2.8,-.5,12);mr.rotation.x=Math.PI/2;mr.rotation.y=-.6;cm.add(mr);const mg=K.cyl(.3,.3,.02,0xc8d8e8,0,2.8,-.54,12);mg.rotation.x=Math.PI/2;mg.rotation.y=-.6;cm.add(mg);
  const pb=K.group();pb.position.set(6.4,0,-1.4);K.world(pb);pb.add(K.box(.45,1.1,.4,0xc8302a,0,.75,0),K.box(.5,.08,.45,0xa82a24,0,1.32,0),K.box(.1,.2,.1,0x5a5a56,0,.1,0))}
 // one of the four great pillars at the edge of town, rising into the sky
 {const g=K.group();g.position.set(-34,0,-30);K.world(g);g.add(K.cyl(3.2,3.6,60,0xd8d0c0,0,30,0,10),K.cyl(3.8,3.8,1.2,0xb8b0a0,0,.6,0,10));for(let i=0;i<6;i++)g.add(K.cyl(3.3,3.3,.3,0xb8b0a0,0,8+i*9,0,10))}
 // a crater and broken slabs where a blow landed
 for(let i=0;i<8;i++){const s=K.box(.8+r()*.6,.12,.6+r()*.5,0x5a5c62,-4.5+r()*2,.15,8+r()*2);s.rotation.set(r()*.4,r()*3,r()*.4);K.world(s)}K.fog(0x9ac4e8,44,100)};
// MID-1214: the middle of the fight view was bare floor (the arena's dressing sits outside the camera); low detail
// from the show here, kept off the line between the fighters
S3.dress('fakekarakura',K=>{const T=K.T,r=K.rnd,c=[];
 /* a zebra crossing and stop line behind the far fighter, a manhole, a storm drain, cracks from the fight, a traffic cone */
 for(let x=-6.2;x<=2.5;x+=.9)c.push([.46,.012,2.4,0xe8e8e0,x,.02,-8.2]);c.push([9.4,.012,.26,0xe8e8e0,-1.9,.02,-6.4]);
 K.world(K.cyl(.44,.44,.03,0x3a3a3e,-4.4,.02,-.9,14));K.world(K.cyl(.36,.36,.034,0x48484e,-4.4,.022,-.9,14));for(let k=0;k<4;k++)c.push([.6,.012,.04,0x2e2e32,-4.4,.042,-1.12+k*.15]);
 c.push([.38,.02,.95,0x26262a,3.0,.02,2.0]);for(let k=0;k<5;k++)c.push([.34,.022,.05,0x5a5a60,3.0,.024,1.62+k*.19]);
 K.crack(c,-6.9,-1.0,2.6,.45,0x34363c,.06);K.crack(c,2.0,-1.3,2.0,-2.6,0x34363c,.05);K.crack(c,-3.4,-4.6,2.2,1.25,0x34363c,.05);
 for(let i=0;i<6;i++){const w=.14+r()*.2;c.push([w,.06,w*.8,[0x4a4c52,0x55575d][i%2],2.4+r()*1.4,.03,-2.2+r()*1.2,r()*3])}
 {const g=K.group();g.position.set(3.5,0,-3.0);K.world(g);g.add(K.box(.42,.05,.42,0xd8602a,0,.025,0),K.cone(.17,.56,0xe8702a,0,.33,0,10),K.cyl(.11,.13,.08,0xf0f0ea,0,.3,0,10))}
 K.scatter(c)});
// Hueco Mundo: endless white sand under a black sky and a pale crescent moon, low dunes, white quartz trees with bare
// crystal branches, bone-white rocks; the dome of Las Noches far off on the horizon
G.hueco=K=>{const T=K.T,r=K.rnd;K.floor(.05);K.bg(0x08080e);K.sun(0xdde4ff,.62,[-4,10,3]);K.hemi(0x7078a0,0x3a3a42,.7);
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0xb8b4aa));far.rotation.x=-Math.PI/2;far.position.y=-.3;K.world(far);K.world(K.box(30,.3,40,0xc4c0b4,-4,-.15,0));
 {const c=[];for(let i=0;i<220;i++){const s=.4+r()*.9;c.push([s,.015,s*.5,[0xbcb8ac,0xd0ccc0,0xb0aca0][Math.floor(r()*3)],-12+r()*20,.01,-18+r()*36])}
  for(let i=0;i<14;i++){const x=-14+r()*8,z=-20+r()*40,w=3+r()*4;c.push([w,.35+r()*.4,w*.6,0xc8c4b8,x,.15,z])}K.scatter(c);
  for(let i=0;i<13;i++){const s=.2+r()*.4,x=-10+r()*16,z=-14+r()*28;if(Math.abs(x)<1.6&&Math.abs(z)<4.5)continue;const b=K.ball(s,[0xdcd8cc,0xc8c4b8][i%2],x,s*.15,z,1);b.scale.set(1.5+r(),.55,1);b.rotation.y=r()*3;K.world(b)}}
 // quartz trees: white crystal trunks forking into bare angular branches
 const tree=(x,z,s)=>{const g=K.group();g.position.set(x,0,z);g.rotation.y=r()*6;K.world(g);const tr=K.cyl(.12*s,.18*s,2.2*s,0xf0f2f8,0,1.1*s,0,5);g.add(tr);for(let i=0;i<5;i++){const b=K.cyl(.04*s,.08*s,1.3*s,0xe8ecf4,0,0,0,4);const a=i/5*6.28;b.position.set(Math.cos(a)*.4*s,2.3*s+i*.12*s,Math.sin(a)*.4*s);b.rotation.set(Math.sin(a)*.8,0,-Math.cos(a)*.8);g.add(b);
  const tw=K.cyl(.02*s,.04*s,.6*s,0xf4f6fc,0,0,0,4);tw.position.set(Math.cos(a)*.8*s,2.9*s+i*.12*s,Math.sin(a)*.8*s);tw.rotation.set(Math.sin(a)*.3,0,-Math.cos(a)*.3);g.add(tw)}};
 for(const [x,z,s] of [[-7,-7,1.3],[-9,4,1.1],[-6,11,1.5],[-12,-14,1.6],[-4,-15,1.0],[-11,14,1.2],[-14,0,1.8]])tree(x,z,s);
 /* low wind-shaped dunes of white sand, more quartz trees standing in them, and half-buried bone-white rocks */
 {const geo=new T.IcosahedronGeometry(1,1);for(const [x,z,a,b,h] of [[-6,6.5,3.2,2.2,.7],[4.6,-9.5,3.6,2.4,.8],[-4,-10.5,2.6,1.8,.5],[6.8,-3.8,2.2,1.6,.45],[-9.5,-3,3,2.2,.6]]){const d=new T.Mesh(geo,K.M(0xccc8bc));d.position.set(x,-.05,z);d.scale.set(a,h,b);d.rotation.y=r()*3;d.castShadow=true;d.receiveShadow=false;K.world(d)}}
 for(const [x,z,s] of [[4.2,-8.6,1.1],[-5.6,6,.9],[6.4,-4.8,.8],[-2.6,-11,1.2]])tree(x,z,s);
 for(const [x,z,sz] of [[2.6,-6.2,.35],[-4.2,4.2,.3],[1,-9.5,.45],[5.5,-1.8,.28]]){const b=K.ball(sz,0xe8e4d8,x,sz*.3,z,0);b.scale.set(1.3,.7,1);b.receiveShadow=false;K.world(b)}
 // the crescent moon and the far dome of Las Noches on the horizon
 {const m=K.group();m.position.set(-50,26,-40);K.world(m);m.add(K.cyl(4,4,.3,0xf4f4e8,0,0,0,24));m.children[0].rotation.x=Math.PI/2;m.add(K.cyl(3.6,3.6,.31,0x08080e,1.6,.8,.05,24));m.children[1].rotation.x=Math.PI/2;m.lookAt(0,0,0)}
 {const d=new T.Mesh(new T.SphereGeometry(18,16,8,0,Math.PI*2,0,Math.PI/2),K.M(0xe8e4d8));d.position.set(-70,-2,10);d.scale.y=.45;K.world(d)}K.fog(0x14141c,42,95)};
// MID-1214: the middle of the fight view was bare floor (the arena's dressing sits outside the camera); low detail
// from the show here, kept off the line between the fighters
S3.dress('hueco',K=>{const T=K.T,r=K.rnd,c=[];
 /* wind ripples in the white sand, small clusters of quartz crystal pushing up, a bone-white rock */
 for(let i=0;i<22;i++){const x=-8+r()*11,z=-9+r()*7;if(x+z>-3.6)continue;c.push([1.2+r()*1.6,.012,.05,0xb0aca0,x,.02,z,.7+(r()-.5)*.2])}
 for(let i=0;i<10;i++){const x=1.8+r()*2.4,z=1.2+r()*2.2;c.push([1+r()*1.2,.012,.04,0xb0aca0,x,.02,z,.7+(r()-.5)*.2])}
 const qz=(x,z,n)=>{const g=K.group();g.position.set(x,0,z);K.world(g);for(let k=0;k<n;k++){const h=.4+r()*.6,cr=K.cone(.1+r()*.06,h,k%2?0xe4ecfa:0xc8d6f0,(r()-.5)*.4,h/2,(r()-.5)*.4,5);cr.rotation.set((r()-.5)*.6,r()*3,(r()-.5)*.6);g.add(cr)}};
 qz(-6.1,-1.9,5);qz(3.3,-2.1,4);qz(-3.0,-7.2,6);
 {const rk=K.ball(.45,0xdcd8cc,-1.6,.2,5.0,0);rk.scale.set(1.3,.6,1);K.world(rk)}
 K.scatter(c)});
// the roof of Las Noches, where Ulquiorra takes Ichigo: great white plates high above everything (UNIQUE-1231; it used to
// read as a second Hueco Mundo desert). The roof ends at a broken lip; beyond it only black sky, tower tops and the moon
G.lasnoches=K=>{const T=K.T,r=K.rnd;K.floor(0);K.bg(0x030308);K.sun(0xf0f4ff,.85,[-5,9,2]);K.hemi(0x8890b8,0x2c2c38,.62);
 // the roof is a stage in the sky: past its broken lip there is only black, the tops of white towers and the moon
 /* wider than 30 m on purpose (the extra lies outside the view): finishers that blow away everything standing leave ground sheets of that size alone; at 17x26 the whole roof was thrown up over the fight */
 K.world(K.box(32,9,32,0x8d8e9c,10.9,-4.5,8.8));
 {const c=[];
  // the dome's great plates, laid in rings: each a hair lighter or darker, black joints between them
  for(let i=0;i<8;i++)for(let j=0;j<12;j++){const x=-3.6+i*2.1+(j%2)*1.05,z=-6.1+j*2.1;if(x>11)continue;c.push([2.02,.012,2.02,[0x9293a1,0x888996,0x8d8e9c,0x828391][Math.floor(r()*4)],Math.max(-4.05,x),.008,z])}
  for(let j=0;j<13;j++)c.push([17,.012,.07,0x4a4a5c,3.4,.012,-7.15+j*2.1]);
  // where the lip has broken away: loose plates tilting over the edge
  for(let i=0;i<9;i++){const u=i/8;c.push([.9+r()*.7,.28,.8+r()*.6,[0x858692,0x787888][i%2],-5+(r()-.5)*.5,-.12-r()*.12,-5.5+u*13,r()*.6,(r()-.5)*.25,.12+r()*.2])}
  for(let i=0;i<8;i++){const u=i/7;c.push([.8+r()*.6,.28,.9+r()*.6,[0x858692,0x787888][i%2],-3.6+u*13,-.12-r()*.12,-7.15+(r()-.5)*.4,r()*.6,-.12-r()*.2,(r()-.5)*.25])}
  K.scatter(c)}
 // towers of Las Noches standing up out of the dark round the dome, round and square, with black window slits
 const tower=(x,z,rad,top,cap)=>{const g=K.group();g.position.set(x,0,z);K.world(g);const H=26;g.add(K.cyl(rad,rad*1.08,H,0x848498,0,top-H/2,0,20),K.cyl(rad*1.22,rad*1.05,.5,0x9192a1,0,top,0,20));
  if(cap)g.add(K.cyl(rad*.2,rad*.95,rad*1.5,0x78788e,0,top+.25+rad*.75,0,20));else for(let i=0;i<8;i++){const a=i/8*6.283;const m=K.box(rad*.42,.45,rad*.26,0x8b8c9c,Math.sin(a)*rad*1.02,top+.45,Math.cos(a)*rad*1.02);m.rotation.y=a;g.add(m)}
  for(let i=0;i<4;i++){const a=.35+i*.45,s=K.box(.2,.9,.08,0x15151f,Math.sin(a)*rad*1.02,top-1.5-(i%2)*1.6,Math.cos(a)*rad*1.02);s.rotation.y=a;g.add(s)}};
 tower(-8.6,-1.6,1.25,-.2,0);tower(-10.4,4.2,1.7,-2.2,1);tower(-5.9,-9.2,1.05,.7,1);tower(-1,-12,1.5,-1.4,0);tower(5.6,-10.6,1.2,.4,1);tower(-13.5,-7.5,2,-1,0);
 // a needle spire on the roof itself, sheared through: the stump, and the shaft lying where it fell
 {const g=K.group();g.position.set(-2.9,0,-5.4);K.world(g);g.add(K.cyl(.82,.95,1.5,0x9293a1,0,.75,0,18),K.cyl(1.2,1.25,.22,0x7c7d8e,0,.11,0,18));const t=K.cyl(.05,.8,.7,0x878898,.12,1.7,.05,7);t.rotation.z=.5;g.add(t)}
 {const s=K.cyl(.5,.74,4.2,0x9293a1,.6,.66,-6,18);s.rotation.set(Math.PI/2,0,-1.42);K.world(s);const t=K.cyl(.02,.48,1.5,0x878898,3.6,.42,-5.62,18);t.rotation.set(Math.PI/2,0,-1.3);K.world(t)}
 // Murcielago's feathers: black, driven into the white stone round where Ulquiorra came down
 for(const [x,z,a] of [[-3.5,-2.5,.3],[-3.1,-1.9,-.4],[-4,-1.6,.1],[3.3,-3.7,.5],[3.8,-3.1,-.2],[-3.4,3.6,.2]]){const g=K.group();g.position.set(x,0,z);g.rotation.set(a*.6,a*4,a);K.world(g);g.add(K.box(.13,.75,.03,0x14141c,0,.34,0),K.box(.03,.95,.05,0x2c2c3a,0,.45,0))}
 // a thin crescent hung low behind the towers, and a few still stars (drawn flat toward the camera)
 {const face=o=>{o.rotation.order='YXZ';o.rotation.set(-Math.PI/6,Math.PI/4,0);o.material.fog=false;o.castShadow=o.receiveShadow=false;K.world(o);return o};const sh=new T.Shape();sh.absarc(0,0,1.5,.9,5.4,false);sh.absarc(.62,-.05,1.24,5.05,1.22,true);const m=face(new T.Mesh(new T.ShapeGeometry(sh,40),K.BM(0xf6f4e4)));m.position.set(-19.5,-9.1,-14);m.rotation.z=.35;
  for(let i=0;i<34;i++){const u=-9+r()*18,v=-6+r()*20,q=face(new T.Mesh(new T.PlaneGeometry(.07,.07),K.BM(i%4?0x8890b0:0xe8ecff)));q.position.set(-20+u*.707,-10+v,-20-u*.707)}}};
// MID-1214: the middle of the fight view was bare floor (the arena's dressing sits outside the camera); low detail
// from the show here, kept off the line between the fighters
S3.dress('lasnoches',K=>{const r=K.rnd,c=[];
 /* what the fight has done to the plates: long black cracks running out from the middle, one scorched scar from a cero, white chips */
 K.crack(c,-3.7,-.6,2.6,.5,0x3a3a4a,.08);K.crack(c,1.9,-.9,2.6,-.9,0x3a3a4a,.07);K.crack(c,-1.2,4.2,2.4,2.4,0x3a3a4a,.06);K.crack(c,3.2,2,1.8,1.1,0x3a3a4a,.05);
 for(let i=0;i<11;i++)c.push([.5,.012,.34-i*.018,i%2?0x55585a:0x3c4442,2.1+i*.34,.022,-1.9-i*.3,.72]);
 for(let i=0;i<16;i++){const w=.1+r()*.22;c.push([w,.06+r()*.12,w*.8,[0x9293a1,0x828391][i%2],(i<8?2.7:-2.9)+(r()-.5)*1.8,.05,(i<8?-3.6:-4)+(r()-.5)*1.4,r()*3,(r()-.5)*.5,(r()-.5)*.5])}
 K.scatter(c)});
S3.groundFor=Object.assign(S3.groundFor||{},{'Sosuke Aizen':'fakekarakura','Hollow':'hueco','Ulquiorra':'lasnoches'});
S3.meta=Object.assign(S3.meta||{},{kyoka:{d:.66,len:1.5},aizen_blade:{d:.36,len:1.3},hogyoku:{d:.55,len:1.6},kurohitsugi:{d:1.2,len:2.0,k:'big'},
 hollow_claw:{d:.42,len:1.4},hollow_regen:{d:.35,len:1.4,k:'quick'},cero:{d:.9,len:1.6,k:'big'},
 ulq_cero:{d:.9,len:1.5},ulq_hierro:{d:.57,len:1.3},ulq_lanza:{d:1.4,len:2.0,k:'big'},ulq_regen:{d:1.05,len:1.8}});
})();
