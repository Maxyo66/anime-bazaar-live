// The Great Tomb of Nazarick on the pixel stage: Ainz's Floor Guardians and servants (Albedo, Cocytus, Sebas Tian, Aura &
// Mare, Demiurge, Narberal Gamma, Pandora's Actor) and the Ring of Shooting Star, one staged move per card, each
// checked against its card's anime frame. Friends stand to Ainz's right (absolute +x) and leave facing where they walk.
// No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.ovl||!S3.sai||!S3.tj||!S3.fr||!S3.dk||!S3.lev||!S3.jw)return;const F=S3.figs,MV=S3.moves;
const {lerp,clamp01,ease,spike,kiBall}=S3.fx;const {swing,spray,spawn,bye,face,fxBox,legsWalk}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;
const {windCone,streaks,punchKeys,REST}=S3.dk;const {FR,enter}=S3.lev;const {after,moveTo,sparkle,healGlow,person,cap}=S3.sai;const {glowBox}=S3.jw;
const {mcircle,showCircle,flatC,mist,clutch,curl,glowEyes}=S3.ovl;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const sideOf=(K,me)=>{const f=fwd(K,me);return K.V(f.z,0,-f.x)};
const WHITE=0xffffff,BLK=0x16161a;
// leave: walk off to the right-back of the field, facing the way they walk
const leave=(K,n,me,t0,d=.7)=>{K.at(t0,()=>{if(!n.o.parent)return;n.pose={...REST};const a=n.o.position.clone().setY(0),b=a.clone().add(a.clone().sub(me.pos).setY(0).normalize().multiplyScalar(3.2));bye(K,n,a,b,0,d)})};

// ---------- Albedo ----------
// Overseer of the Floor Guardians: long straight black hair to the waist, golden slit-pupilled eyes, two white goat horns
// curling from her temples, a white gown to the floor with a gold web-shaped collar piece, black feathered wings folded
// at her hips; Ginnungagap, her black bardiche, when she fights
function wing(K,col,col2,n=6,L=.7){const w=K.group();for(let i=0;i<n;i++){const f=K.group();f.rotation.z=-.15-i*.14;w.add(f);f.add(K.box(.05,L*(1-i*.09),.03,i%2?col:col2,0,-L*(1-i*.09)/2,-i*.004))}w.add(K.box(.08,.18,.05,col,0,-.05,0));return w}
F.albedo={height:1.72,build:K=>{const W=0xf4f2f4,W2=0xdcdae0,H=0x0e0e14,H2=0x1e1e2a,SK=0xf6e6dc,GO=0xd8b040;const {g,b}=person(K,{top:W,pants:W,sleeve:SK,cuff:SK,hand:SK,skin:SK,shoe:W2,hip:.8,legH:.76,neck:.66,eye:0xe8b820,white:0xfff8e0,brow:H,mouth:0xb05a6a,mw:.05});
 b.body.add(K.box(.36,.32,.22,W,0,.42,0),K.box(.32,.2,.2,W,0,.12,0));for(const [x,z,w,d] of [[0,-.12,.44,.03],[-.21,0,.03,.26],[.21,0,.03,.26],[0,.12,.42,.03]])b.body.add(K.box(w,.95,d,W2,x,-.32,z));b.body.add(K.box(.46,.04,.3,W,0,-.78,0));
 // the gold collar: a band round the neck and a web-shaped piece over the breastbone
 b.body.add(K.box(.2,.04,.2,GO,0,.6,0));for(const [x,y,r] of [[0,.53,0],[-.05,.5,.6],[.05,.5,-.6]]){const p=K.box(.03,.1,.02,GO,x,y,.122);p.rotation.z=r;b.body.add(p)}b.body.add(glowBox(K,.03,.03,.02,0x8ac8ff,0,.49,.128));
 // the hair: a cap over the crown, a parted fringe, two long locks in front of the shoulders, the curtain down her back
 const HR=K.group(cap(K,H,1.02,.27));for(let i=0;i<6;i++){const x=-.12+i*.048;HR.add(strand(K,i%2?H:H2,[[x,.33,.1],[x*1.2,.26,.15],[x*1.3,.14,.15]],.04,.02))}
 for(const sd of [-1,1])HR.add(strand(K,H,[[sd*.13,.25,.06],[sd*.16,.05,.08],[sd*.17,-.25,.08],[sd*.16,-.55,.06]],.05,.025));
 for(let i=0;i<7;i++){const x=-.15+i*.05;HR.add(strand(K,i%2?H:H2,[[x,.3,-.1],[x*1.1,.1,-.17],[x*1.2,-.3,-.18],[x*1.2,-.75,-.16],[x*1.1,-1.0,-.14]],.06,.03))}b.hair=HR;b.head.add(HR);
 // the horns: from each temple back and round, the tips curving forward
 for(const sd of [-1,1])b.head.add(strand(K,0xf4f0e4,[[sd*.12,.27,.02],[sd*.2,.33,-.04],[sd*.27,.3,-.1],[sd*.3,.2,-.06],[sd*.27,.12,.04],[sd*.23,.12,.1]],.045,.015));
 // the wings: folded black feathers at her hips; b.wL/b.wR open them (rotation)
 for(const sd of [-1,1]){const w=wing(K,0x101018,0x22222e,7,.75);w.position.set(sd*.14,.05,-.13);w.rotation.set(-.3,0,sd*.25);w.scale.x=sd;b.body.add(w);b[sd<0?'wL':'wR']=w}
 b.grip=K.group();b.grip.position.y=-.36;b.aRf.add(b.grip);const bd=K.group();bd.add(K.cyl(.025,.025,2.0,0x1a1a22,0,0,.3,6).rotateX(Math.PI/2),K.box(.05,.55,.22,0x14141c,0,.0,1.08),K.box(.04,.5,.04,0x8a2ad8,0,.0,1.2),K.box(.06,.06,.3,0x3a3a44,0,-.25,1.0));
 const tp=K.cone(.08,.25,0x14141c,0,.25,1.15,4);tp.scale.z=.4;bd.add(tp);bd.traverse(m=>{if(m.isMesh)m.castShadow=false});b.weapon=bd;bd.visible=false;b.grip.add(bd);return g}};
const wingsOpen=(n,k)=>{if(n.b.wL){n.b.wL.rotation.z=-.25-k*1.25;n.b.wR.rotation.z=.25+k*1.25;n.b.wL.rotation.x=n.b.wR.rotation.x=-.3+k*.1;n.b.wL.scale.y=n.b.wR.scale.y=1+k*.6}};
// Albedo (the card: Albedo's calm face, horns and black hair against the night): she sweeps in on her black wings and
// lands in front of Ainz, Ginnungagap appearing in her hand; she plants it and throws her wings wide, and a wall of
// violet-black light rises before them both and takes the next blows
MV.albedo=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,3,-1.2).setY(1.6),spot=me.pos.clone().addScaledVector(f,1.05).add(K.V(.35,0,0));const n=spawn(K,'albedo',ent,1);n.rate=18;n.full=true;n.o.rotation.y=Math.atan2(spot.x-ent.x,spot.z-ent.z);
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.55);n.o.position.lerpVectors(ent,spot,ease(k));n.o.position.y=1.6*(1-ease(k))+Math.sin(k*Math.PI)*.4;wingsOpen(n,e.t<.55?.7+Math.sin(e.t*16)*.3:Math.max(0,.7-(e.t-.55)*3));return e.t<.8});
 K.at(.55,()=>{K.dust(spot,4,.2,0x8a8a92,.5);face(n,K.chest(foe));n.b.weapon.visible=true;sparkle(K,spot.clone().setY(1.2),0xa070ff,6,.4,.5);n.pose={aR:-.35,aRz:.15,aRf:-1.25,gx:0,aL:-.4,aLz:-.3,aLf:-.3}});
 K.at(.85,()=>{n.pose={aR:-.6,aRz:.2,aRf:-1.0,gx:0,aL:-1.2,aLz:-.6,aLf:-.2,crouch:.1,lean:.05};K.add(K.group(),(e)=>{if(!n.o.parent)return false;wingsOpen(n,ease(clamp01(e.t/.25))*1.15);return e.t<1.1});K.impact(.04,1);K.dust(spot,3,.18,0x8a8a92,.4)});
 K.at(.9,()=>{const wl=K.group();const T=K.T;const p=new T.Mesh(new T.PlaneGeometry(2.4,2.2),K.BM(0x5a2aa0,.3));p.material.side=T.DoubleSide;p.material.depthWrite=false;p.castShadow=false;wl.add(p);for(let i=0;i<5;i++){const l=glowBox(K,2.4,.03,.02,0xc8a0ff,0,-.9+i*.45,0,.6);wl.add(l)}
  const c=spot.clone().addScaledVector(f,.55).setY(1.1);wl.position.copy(c);wl.lookAt(c.clone().add(f));wl.scale.set(1,.01,1);K.add(wl,(e)=>{wl.scale.y=Math.max(.01,e.t<.2?ease(e.t/.2):e.t>1.0?Math.max(.01,1-(e.t-1)/.25):1);p.material.opacity=.3+Math.sin(e.t*8)*.05;return e.t<1.25})});
 K.at(.9,()=>K.aura(me,1.0,.3,0x7a4ad8,0xc8a0ff));
 K.at(2.0,()=>{if(n.o.parent)n.b.weapon.visible=false});S3.ex(K,n,me,2.05,'fly',{h:5.5,dist:6.5,d:1.5,tilt:.2,pose:{lean:.15,aR:.2,aL:.2},flap:(n,t)=>wingsOpen(n,.85+Math.sin(t*9)*.3)});return .9};

// ---------- Cocytus ----------
// Fifth Floor Guardian: a towering insect warrior of pale ice-blue armour-shell, a mantis-like head with great mandibles
// and blue eyes, four arms, ridged spikes down his back, a long spiked tail; frost hangs round him. He fights with a
// halberd (Frost Pain) in his upper right hand
const IC=0xbfe6ee,IC2=0x8cc4d4,IC3=0x5a94a8,IB=0x3a8adf;
F.cocytus={height:2.5,build:K=>{const {g,b}=S3.nar.shinobi(K,{top:IC,pants:IC2,sleeve:IC,cuff:IC2,shoe:IC3,skin:IC2,wrap:IC2,wrapLine:IC3,hip:.82,legH:.78,neck:.7});
 // Fully 3D build on the stock joints (the boxes are stripped, the joint groups kept): smooth ice-blue armour plates,
 // dark segmented joints, the dark round core on the belly, a domed head with the two great ice crystals rising from it,
 // four long arms with flared bracers and three hooked claws each, armoured thighs over thin digitigrade shins.
 const L1=0xc6e6ee,L2=0x94c8d6,L3=0x5a92a8,DK=0x3c4652,CORE=0x181c24,CRY=0xdaeeff,CRY2=0x9cc4f0;
 const strip=o=>o.children.slice().filter(m=>m.isMesh).forEach(m=>o.remove(m));
 for(const k of ['body','head','aL','aR','aLf','aRf','lL','lR','lLk','lRk','lLft','lRft'])if(b[k])strip(b[k]);
 b.aL.position.x=-.42;b.aR.position.x=.42;b.aL.position.y=b.aR.position.y=.6;b.lL.position.x=-.17;b.lR.position.x=.17;
 const B=b.body,claws=(par,y,spread)=>{for(let c=0;c<3;c++){const a=(c-1)*spread;par.add(K.tube([[Math.sin(a)*.05,y,Math.cos(a)*.02],[Math.sin(a)*.11,y-.15,.03+Math.cos(a)*.02],[Math.sin(a)*.1,y-.32,.08],[Math.sin(a)*.03,y-.4,.15]],.036,.006,c===1?L1:L2,7))}par.add(K.ell(.075,.05,.07,L2,0,y+.02,.01))};
 // pelvis plates, a dark narrow waist, the core
 B.add(K.loft([[-.08,.14,.1],[.02,.27,.16],[.13,.25,.16],[.2,.17,.12]],L2,18,.8));
 for(const sd of [-1,1])B.add(K.ell(.15,.14,.13,L1,sd*.15,.04,.04));B.add(K.ell(.1,.1,.06,DK,0,-.04,.06));
 B.add(K.loft([[.18,.13,.1],[.26,.12,.1],[.33,.15,.11]],DK,14));
 B.add(K.ell(.07,.07,.03,L1,0,.25,.12),K.ell(.05,.05,.02,CORE,0,.25,.145));
 // thorax: a broad carapace with a centre seam, a dark band at its lower edge
 B.add(K.loft([[.28,.22,.15,.01],[.36,.31,.19,.02],[.48,.36,.2,.02],[.58,.34,.18,0],[.66,.26,.14,-.02],[.7,.14,.09,-.03]],L1,22,.8));B.add(K.loft([[.18,.2,.13],[.3,.27,.16]],L2,20,.8));
 B.add(K.loft([[.28,.225,.155,.012],[.34,.29,.18,.018]],L3,22,.8,false));for(const sd of [-1,1])B.add(K.ell(.1,.07,.1,DK,sd*.3,.38,.02));
 B.add(K.tube([[0,.38,.2],[0,.5,.215],[0,.62,.19]],.008,.006,L3,5));
 // shoulder pads with a backward spike, over the upper arms
 for(const sd of [-1,1]){const sp=K.group();sp.position.set(sd*.42,.68,0);sp.rotation.z=-sd*.45;sp.add(K.ell(.22,.11,.2,L1,0,0,0),K.ell(.2,.06,.18,L3,0,-.06,0));const sk=K.cone(.07,.32,L1,sd*.17,.06,-.08,6);sk.rotation.set(-.7,0,-sd*1.0);sp.add(sk);B.add(sp)}
 // head: a low dome, as wide as the top of the chest, a ridge over the crown, a dark jaw band, two ice crystals
 const H=b.head;const HD=K.group();HD.position.set(0,-.2,.05);H.add(HD);HD.add(K.loft([[-.06,.16,.13,.03],[0,.27,.19,.04],[.09,.32,.22,.04],[.2,.31,.21,.03],[.3,.23,.16,.01],[.38,.1,.08,0],[.4,0,0,0]],L1,24));
 HD.add(K.loft([[-.07,.16,.13,.035],[.01,.275,.195,.045]],L3,24,1,false),K.tube([[0,.36,0],[0,.3,.14],[0,.15,.22],[0,0,.22]],.014,.012,L2,6),K.cone(.045,.08,L1,0,.42,-.01,5));
 for(const sd of [-1,1]){const c=K.group();c.position.set(sd*.11,.12,.2);c.rotation.set(-.3,sd*.2,-sd*.36);c.scale.set(1,1.15,1);c.add(K.loft([[0,.05,.035],[.12,.13,.055],[.34,.13,.05],[.52,.075,.035],[.62,0,0]],CRY,6,1),K.loft([[.06,.06,.04,.018,-sd*.03],[.34,.06,.03,.018,-sd*.03],[.46,0,0,.018,-sd*.03]],CRY2,6,1),K.loft([[.15,.035,.02,.026,sd*.05],[.3,.03,.02,.026,sd*.05],[.38,0,0,.026,sd*.05]],0xffffff,6,1));HD.add(c);
  HD.add(K.ell(.045,.03,.02,IB,sd*.13,.03,.23))}
 // upper arms: segmented, dark joint at the shoulder; forearms: big flared bracers with fins, clawed hands
 for(const sd of [-1,1]){const a=b[sd<0?'aL':'aR'],f=b[sd<0?'aLf':'aRf'];f.position.x=sd*.12;const ua=K.group();ua.rotation.z=sd*.4;a.add(ua);ua.add(K.ell(.08,.08,.08,DK,0,-.02,0),K.loft([[-.03,.085,.09],[-.15,.1,.1],[-.28,.08,.085]],L2,14),K.ell(.07,.07,.07,DK,0,-.31,0));
  f.add(K.loft([[0,.09,.09],[-.08,.14,.13],[-.22,.14,.13],[-.32,.09,.1]],L1,16,.85));for(let k=0;k<2;k++){const fin=K.cone(.035,.22-k*.05,L1,sd*.12,-.08-k*.08,-.02,5);fin.rotation.z=-sd*(1.1+k*.2);fin.rotation.x=.3;f.add(fin)}
  claws(f,-.33,.55)}
 // the lower pair, hanging inside the upper: same build, a little smaller
 for(const sd of [-1,1]){const a=K.group();a.position.set(sd*.32,.36,.08);a.rotation.set(-.12,0,sd*.3);a.add(K.ell(.06,.06,.06,DK,0,0,0),K.loft([[-.02,.065,.07],[-.14,.075,.075],[-.26,.06,.065]],L2,14));const fo=K.group();fo.position.y=-.28;fo.rotation.x=-.25;fo.add(K.ell(.055,.055,.055,DK,0,0,0),K.loft([[0,.07,.07],[-.07,.1,.095],[-.18,.1,.095],[-.27,.07,.08]],L1,16,.85));claws(fo,-.3,.5);a.add(fo);B.add(a);b[sd<0?'a2L':'a2R']=a;b[sd<0?'a2Lf':'a2Rf']=fo}
 // legs: big armoured thighs with dark inner padding, knee plates, thin digitigrade shins, clawed feet
 for(const sd of [-1,1]){const l=b[sd<0?'lL':'lR'],k=b[sd<0?'lLk':'lRk'],ft=b[sd<0?'lLft':'lRft'];
  l.add(K.loft([[.02,.16,.14],[-.12,.2,.16],[-.26,.16,.14],[-.37,.11,.1]],L1,16,.85),K.ell(.07,.17,.1,DK,-sd*.1,-.15,.03));
  if(k){k.add(K.ell(.11,.1,.1,L2,0,0,.03),K.loft([[-.02,.075,.075],[-.14,.065,.07,-.02],[-.3,.06,.065,0],[-.37,.075,.08,.01]],L1,12),K.cone(.04,.14,L2,0,.0,.1,5).rotateX(1.3))}
  if(ft){ft.add(K.ell(.09,.06,.09,L2,0,0,0));for(let c=0;c<3;c++){const a=(c-1)*.6;ft.add(K.tube([[0,-.01,0],[Math.sin(a)*.12,-.03,.08+Math.cos(a)*.04],[Math.sin(a)*.18,-.045,.17+Math.cos(a)*.03]],.04,.008,L1,6))}ft.add(K.tube([[0,0,-.02],[0,-.03,-.1]],.025,.006,L2,6))}}
 for(const k of [b.lLk,b.lRk])if(k)k.children.forEach(m=>m.castShadow=true);
 // the tail: tapering segments
 let par=B;b.tail=[];for(let i=0;i<6;i++){const t=K.group();t.position.set(0,i?0:.06,i?-.19:-.15);t.rotation.x=i?.12:.9;const r=.075-i*.009;t.add(K.ell(r,r,.12,i%2?L1:L2,0,0,-.09));par.add(t);b.tail.push(t);par=t}const tip=K.cone(.04,.24,L3,0,0,-.22,6);tip.rotation.x=-Math.PI/2;par.add(tip);
 b.grip=K.group();b.grip.position.y=-.36;b.aRf.add(b.grip);const hb=K.group();hb.add(K.cyl(.03,.03,2.2,0xd8f0ff,0,0,.3,8).rotateX(Math.PI/2),K.box(.05,.5,.3,0xe8f8ff,0,-.18,1.15),K.box(.03,.46,.02,0x8ae8ff,0,-.18,1.31),K.cone(.06,.35,0xe8f8ff,0,0,1.5,6).rotateX(Math.PI/2),K.box(.04,.2,.1,0xe8f8ff,0,.15,1.1));
 hb.traverse(m=>{if(m.isMesh)m.castShadow=false});b.grip.add(hb);b.grip.rotation.x=0;g.scale.setScalar(1.3);g.userData.b=b;return g}};
// Cocytus (the card: Cocytus looming, halberd raised, frost breath): he strides in, all four arms moving, sets his feet
// and brings the halberd down two-handed in one huge chop; frost blooms from the blow - a spreading ring of ice spikes
// that locks the enemy's feet in place
MV.cocytus=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,3,-.6),spot=spotBy(K,me,foe,1.35,.4);const n=enter(K,'cocytus',ent,spot,0,.6,16);n.full=true;n.h=2.5;
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(Math.random()<.3){const s=fxBox(K,.05,.05,.05,0xe8f8ff,.8);s.position.copy(n.o.position).add(K.V((Math.random()-.5)*1.2,.3+Math.random()*2.6,(Math.random()-.5)*1.2));K.add(s,(e2)=>{s.position.y-=.01;s.material.opacity=.8*(1-e2.t/.6);return e2.t<.6})}
  if(n.b.tail)n.b.tail.forEach((s,i)=>{s.rotation.y=Math.sin(e.t*2.5-i*.6)*.15});return e.t<2.3});
 K.at(.6,()=>{face(n,K.chest(foe));n.pose={aR:-2.9,aRz:.1,aRf:-.4,gx:-.3,aL:-2.6,aLz:-.3,aLf:-.6,lean:-.15,look:-.1,crouch:.05}});
 K.at(.95,()=>{n.pose={aR:-1.0,aRz:-.2,aRf:-.3,gx:.9,aL:-1.1,aLz:.3,aLf:-.6,lean:.35,crouch:.3,look:.2}});
 K.at(1.05,()=>{const p=foe.pos.clone().setY(0);K.impact(.16,3);K.knock(foe,.9,.2);K.dust(p,6,.3,0xd8f0ff,1);K.ring(K.chest(foe),0xe8f8ff,.9,.3,.7);for(let i=0;i<8;i++)spray(K,K.chest(foe),i%2?0xe8f8ff:0x8ae8ff,.8);
  for(let i=0;i<14;i++){const a=i/14*6.28+Math.random()*.2,r=.5+Math.random()*.7;const c=K.cone(.08+Math.random()*.05,.5+Math.random()*.5,i%2?0xd8f4ff:0xa8e0f0,0,0,0,5);c.material=K.BM(i%2?0xd8f4ff:0xa8e0f0,.92);c.castShadow=false;
   c.position.copy(p).add(K.V(Math.cos(a)*r,0,Math.sin(a)*r));c.rotation.set(Math.sin(a)*.4,0,-Math.cos(a)*.4);K.add(c,(e)=>{const k=clamp01(e.t/.15);c.scale.set(1,Math.max(.01,ease(k)),1);c.position.y=0;if(e.t>1.2)c.material.opacity=.92*Math.max(0,1-(e.t-1.2)/.3);return e.t<1.5})}
  const fr=new K.T.Mesh(new K.T.CircleGeometry(1.4,20),K.BM(0xe0f6ff,.55));fr.rotation.x=-Math.PI/2;fr.position.copy(p).setY(.07);fr.castShadow=false;K.add(fr,(e)=>{fr.scale.setScalar(Math.min(1,e.t*5));fr.material.opacity=.55*(e.t<1.2?1:Math.max(0,1-(e.t-1.2)/.3));return e.t<1.5});K.flag(foe,'hold',1.1)});
 K.at(1.6,()=>{n.pose={aR:-.3,aRf:-.6,gx:0,aL:-.2,lean:0,crouch:0}});S3.ex(K,n,me,1.9,'walk',{speed:2.6,bob:.06,dust:true,rate:7});return 1.05};

// ---------- Sebas Tian ----------
// the head butler: tall and straight-backed, swept-back grey-white hair, a short white beard and moustache, sharp eyes; a
// black tailcoat over a white shirt and black tie, white gloves
F.sebas={height:1.84,build:K=>{const BC=0x16161c,GR=0xdedede,SK=0xecd2bc;const {g,b}=person(K,{top:BC,pants:BC,sleeve:BC,cuff:BC,hand:0xf6f6f4,skin:SK,shoe:0x0c0c10,hip:.84,legH:.8,neck:.68,eye:0x4a5a6a,brow:GR,browTilt:-.12,mouth:0x8a5a4a,nose:0xd8b8a0});
 b.body.add(K.box(.16,.3,.02,0xf6f6f4,0,.44,.113),K.box(.04,.24,.022,0x202024,0,.42,.118),K.box(.4,.06,.23,0x202028,0,.6,0));for(const sd of [-1,1]){const l=K.box(.06,.26,.03,0x24242c,sd*.09,.46,.118);l.rotation.z=sd*.2;b.body.add(l)}
 for(const sd of [-1,1]){const t=K.box(.12,.55,.025,BC,sd*.08,-.22,-.12);t.rotation.x=.08;b.body.add(t)}
 b.head.add(K.box(.2,.06,.03,GR,0,.07,.14),K.box(.14,.05,.03,0xf0f0f0,0,.035,.14),K.box(.1,.04,.04,GR,0,.105,.142));for(const sd of [-1,1])b.head.add(K.box(.03,.12,.06,GR,sd*.13,.08,.08));
 const H=K.group(cap(K,GR,1.0,.28));for(let i=0;i<7;i++){const x=-.12+i*.04;H.add(strand(K,i%2?GR:0xc8c8cc,[[x,.33,.08],[x,.37,-.02],[x*1.1,.33,-.12],[x*1.1,.24,-.17]],.035,.02))}b.hair=H;b.head.add(H);return g}};
// Sebas Tian (the card: Sebas's stern face, the white beard): he walks up unhurried, gloves white, and in a blink drives
// a straight right into the enemy's body that folds it in half; it staggers up and he finishes with a high spinning kick
// that cracks the air; then he straightens his cuff
MV.sebas=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.6,-.8),spot=spotBy(K,me,foe,.85,.3);const n=enter(K,'sebas',ent,spot,0,.5,18);n.full=true;n.rate=30;
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={aR:-.3,aRf:-1.6,aL:-.9,aLf:-1.4,crouch:.15,twist:.35,lL:-.3,lR:.35}});
 K.at(.62,()=>{n.pose={aR:-1.57,aRz:-.05,aRf:0,aL:-.4,aLf:-1.6,crouch:.2,twist:-.4,lean:.25,lL:-.4,lR:.4}});
 K.at(.66,()=>{const p=K.chest(foe);K.impact(.12,2);windCone(K,p.clone().addScaledVector(f,-.3),f,5,0xf4f4f4,3,.2,1.2);K.ring(p,WHITE,.6,.22,.7);clutch(K,foe,.4);K.knock(foe,.5,.1);for(let i=0;i<5;i++)spray(K,p,0xf4f4f4,.7)});
 K.at(.85,()=>{n.pose={aR:-.6,aRz:.4,aL:-.6,aLz:-.4,twist:1.6,lean:-.3,lR:-1.8,crouch:.05}});K.at(.85,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.rotation.y+=(e.t<.2?18:0)*.016;return e.t<.2}));
 K.at(1.02,()=>{face(n,K.chest(foe));const p=K.head(foe);K.impact(.14,2.4);K.knock(foe,2.2,.6,.6);streaks(K,p,f,8,0xffffff,1.4);K.ring(p,0xf4f4f4,.8,.25,.7);for(let i=0;i<6;i++)spray(K,p,0xf4f4f4,.8)});
 K.at(1.25,()=>{n.pose={aR:-.6,aRz:-.4,aRf:-1.4,aL:-.8,aLz:.3,aLf:-1.5,twist:0,lean:0,lR:0,crouch:0,look:.15}});S3.ex(K,n,me,1.75,'walk',{pre:'bowDeep',speed:3.6});return .66};

// ---------- Aura & Mare ----------
// the twin dark elves of the Sixth Floor: Aura - short spiky blonde hair, one green eye and one blue, a red-and-white
// tailored jacket over white trousers, a whip; Mare - a blonde bob, the same odd eyes, a green cape with a white collar
// over a white dress and white stockings, holding a gnarled dark staff
const DE=0xb07a52,DE2=0x8e5e3e,BL=0xf2d24a,BL2=0xd8b030;
function elfFace(K,b){for(const sd of [-1,1]){const ear=K.cone(.04,.16,DE,sd*.17,.16,0,4);ear.rotation.z=-sd*1.25;b.head.add(ear);b.head.add(K.box(.04,.04,.022,sd<0?0x3ac86a:0x3a8adf,sd*.065,.164,.142))}}
F.aurabf={height:1.28,build:K=>{const R=0xc8282e,Wt=0xf4f2ee;const {g,b}=person(K,{top:Wt,pants:Wt,sleeve:Wt,cuff:R,hand:DE,skin:DE,shoe:0x5a3a22,hip:.6,legH:.56,neck:.52,eye:0x2a2a2a,brow:BL2,mouth:0x8a4a3a,mw:.05});
 b.body.add(K.box(.3,.4,.2,R,0,.32,0),K.box(.32,.2,.03,Wt,0,.36,.105),K.box(.06,.12,.03,0xd8b040,0,.46,.12),K.box(.3,.05,.21,0x5a3a22,0,.12,0));elfFace(K,b);
 const H=K.group(cap(K,BL,1.0,.27));for(let i=0;i<10;i++){const a=i/10*Math.PI*2;H.add(spike(K,i%2?BL:BL2,[Math.cos(a)*.12,.3,Math.sin(a)*.1-.03,Math.cos(a)*.8,.4,Math.sin(a)*.6-.4,.13,.045]))}for(let i=0;i<4;i++)H.add(spike(K,BL,[-.07+i*.045,.32,.1,0,-.4,1,.12,.035]));b.hair=H;b.head.add(H);
 b.whip=K.group();b.whip.position.y=-.36;b.aRf.add(b.whip);b.whip.add(K.box(.04,.14,.04,0x3a2a1a,0,0,0));g.userData.b=b;return g}};
F.mare={height:1.26,build:K=>{const G=0x2a8a4a,G2=0x1e6a38,Wt=0xf6f4f0;const {g,b}=person(K,{top:Wt,pants:Wt,sleeve:Wt,cuff:0x3a6ad8,hand:DE,skin:DE,shoe:0x5a3a22,hip:.6,legH:.56,neck:.52,eye:0x2a2a2a,brow:BL2,mouth:0x8a4a3a,mw:.04});
 b.body.add(K.box(.3,.4,.2,Wt,0,.32,0),K.box(.42,.26,.32,Wt,0,-.06,0),K.box(.2,.05,.02,0x3a6ad8,0,.5,.105));elfFace(K,b);for(const l of [b.lL,b.lR])l.add(K.box(.15,.3,.17,0xfafafa,0,-.38,0));
 b.body.add(K.box(.36,.06,.24,Wt,0,.6,0));const cp=K.group();cp.position.set(0,.6,-.13);b.body.add(cp);cp.add(K.box(.42,.62,.03,G,0,-.3,0),K.box(.06,.62,.2,G2,-.21,-.3,.09),K.box(.06,.62,.2,G2,.21,-.3,.09));
 const H=K.group(cap(K,BL,1.02,.27));for(let i=0;i<8;i++){const x=-.14+i*.04;H.add(strand(K,i%2?BL:BL2,[[x,.33,.08],[x*1.1,.25,.15],[x*1.15,.16,.15]],.04,.025))}
 for(let i=0;i<9;i++){const a=-1.6+i/8*3.2;H.add(strand(K,i%2?BL:BL2,[[Math.sin(a)*.13,.3,Math.cos(a)*-.1],[Math.sin(a)*.18,.15,Math.cos(a)*-.14],[Math.sin(a)*.19,.02,Math.cos(a)*-.14]],.045,.03))}b.hair=H;b.head.add(H);
 b.grip=K.group();b.grip.position.y=-.36;b.aRf.add(b.grip);const st=K.group();st.add(strand(K,0x4a3020,[[0,0,-.35],[.02,0,0],[-.02,.01,.4],[.03,0,.75],[0,0,.95]],.035,.028));for(let i=0;i<4;i++){const a=i/4*6.28;st.add(strand(K,0x5a3a24,[[0,0,.92],[Math.cos(a)*.08,Math.sin(a)*.08,1.02],[Math.cos(a)*.05,Math.sin(a)*.05,1.12]],.025,.012))}
 const lf=K.glow(.06,0x7aff8a,.9);lf.position.z=1.06;st.add(lf);st.traverse(m=>{if(m.isMesh)m.castShadow=false});b.grip.add(st);b.grip.rotation.x=0;g.userData.b=b;return g}};
// Aura & Mare (the card: the twins side by side, Aura grinning, Mare shy behind her staff): the twins hurry in together;
// Mare raises her staff and drives its foot into the ground - the earth splits in a line toward the enemy and spires of
// rock burst up under it - while Aura's whip cracks out and lashes round its legs to hold it there
function whipLine(K,a,b2,col,life=.3){const g=K.group();const n=10;const segs=[];for(let i=0;i<n;i++){const s=fxBox(K,.035,.035,1,col,1);g.add(s);segs.push(s)}K.add(g,(e)=>{const k=clamp01(e.t/.12);const P=[];for(let i=0;i<=n;i++){const u=i/n*k;const p=a.clone().lerp(b2,u);p.y+=Math.sin(u*Math.PI)*(.4*(1-k))+Math.sin(u*9+e.t*20)*.04*(1-k);P.push(p)}
 segs.forEach((s,i)=>{const A=P[i],B=P[i+1];s.position.copy(A).lerp(B,.5);s.scale.z=Math.max(.01,A.distanceTo(B));s.lookAt(B);s.material.opacity=e.t<life-.1?1:Math.max(0,(life-e.t)/.1)});return e.t<life});return g}
MV.aura_mare=(K,me,foe)=>{const f=fwd(K,me),sd=sideOf(K,me);const sA=FR(K,me,1.15,.75),sM=FR(K,me,2.4,-.15);const a=enter(K,'aurabf',FR(K,me,3.2,-.4),sA,0,.5,20),m=enter(K,'mare',FR(K,me,3.6,-.9),sM,.05,.55,20);a.full=m.full=true;
 K.at(.6,()=>{face(a,K.chest(foe));face(m,K.chest(foe));m.pose={aR:-1.2,aRz:.1,aRf:-.6,gx:-.5,aL:-1.1,aLz:-.4,aLf:-.6,look:-.1}});
 K.at(.85,()=>{m.pose={aR:-.4,aRz:0,aRf:-.9,gx:.35,aL:-.4,aLz:-.2,aLf:-.9,crouch:.15,lean:.15,look:.2}});
 K.at(.9,()=>{const st=m.o.position.clone().setY(0),end=foe.pos.clone().setY(0),L=st.distanceTo(end);K.impact(.08,2);K.dust(st,5,.25,0x7a6a5a,.7);
  for(let i=0;i<10;i++){K.at(i*.03,()=>{const p=st.clone().lerp(end,(i+1)/10);const cr=K.box(.5,.03,.18,0x2a2018,p.x,.06,p.z);cr.rotation.y=Math.atan2(end.x-st.x,end.z-st.z)+Math.PI/2;cr.castShadow=false;K.add(cr,(e)=>{cr.material.opacity=1;return e.t<1.2});K.dust(p,1,.18,0x7a6a5a,.4)})}
  K.at(.32,()=>{for(let i=0;i<7;i++){const a2=i/7*6.28;const p=end.clone().add(K.V(Math.cos(a2)*.55,0,Math.sin(a2)*.55));const s=K.cone(.18,1.0+Math.random()*.6,i%2?0x7a6a58:0x8a7a66,0,0,0,5);s.position.copy(p);s.rotation.set(-Math.sin(a2)*.4,0,Math.cos(a2)*.4);
    K.add(s,(e)=>{s.scale.set(1,Math.max(.01,e.t<.12?ease(e.t/.12):e.t>1.0?Math.max(.01,1-(e.t-1)/.3):1),1);return e.t<1.3})}K.impact(.12,2.2);K.knock(foe,.3,.8);K.dust(end,6,.3,0x7a6a5a,1)})});
 K.at(1.0,()=>{a.pose={aR:-2.6,aRz:.3,aRf:-.5,twist:.3,lean:-.1}});K.at(1.2,()=>{a.pose={aR:-1.3,aRz:-.2,aRf:-.1,twist:-.3,lean:.15}});
 K.at(1.25,()=>{a.o.updateMatrixWorld(true);const h=a.b.whip.localToWorld(K.V(0,-.05,0)),t=foe.pos.clone().setY(.35);whipLine(K,h,t,0x5a3a22,.7);K.impact(.05,1);
  const rg=K.group();for(let i=0;i<3;i++){const r=new K.T.Mesh(new K.T.TorusGeometry(.32,.025,4,16),K.BM(0x5a3a22));r.rotation.x=Math.PI/2;r.position.y=.25+i*.12;rg.add(r)}rg.position.copy(foe.pos);K.add(rg,(e)=>{rg.position.copy(foe.pos);rg.rotation.y+=.1;return e.t<.9});K.flag(foe,'hold',.9)});
 K.at(2.0,()=>{a.pose={...REST};m.pose={...REST,gx:0}});S3.ex(K,a,me,2.1,'leap',{h:3,dist:7,spin:1});S3.ex(K,m,me,2.15,'walk',{pre:'bow',speed:2.6});return .9};

// ---------- Demiurge ----------
// Seventh Floor Guardian: tall and slim, black hair slicked back, round glasses over closed jewel eyes, pointed ears; an
// orange pinstriped three-piece suit, a red tie, a long silver segmented tail ending in a spray of spikes
F.demiurge={height:1.86,build:K=>{const OR=0xd8642a,OR2=0xb84e1e,SK=0xe8c8a8,BH=0x121216;const {g,b}=person(K,{top:OR,pants:OR,sleeve:OR,cuff:OR2,hand:SK,skin:SK,shoe:0x2a1a14,hip:.86,legH:.82,neck:.68,eye:0xc8d8e0,eh:.02,brow:BH,browTilt:-.18,mouth:0x8a4a3a,nose:0xd8b090});
 b.body.add(K.box(.14,.3,.02,0xf6f6f4,0,.44,.113),K.box(.04,.26,.022,0xc81a22,0,.42,.118));for(const sd of [-1,1]){const l=K.box(.07,.3,.03,OR2,sd*.1,.45,.118);l.rotation.z=sd*.25;b.body.add(l)}for(let i=0;i<5;i++)b.body.add(K.box(.008,.5,.225,OR2,-.14+i*.07,.31,0));
 for(const sd of [-1,1]){const ear=K.cone(.035,.13,SK,sd*.16,.17,0,4);ear.rotation.z=-sd*1.2;b.head.add(ear);b.head.add(K.box(.075,.07,.012,0xc0c4cc,sd*.065,.165,.145),K.box(.065,.06,.014,0xe0f0ff,sd*.065,.165,.148))}b.head.add(K.box(.06,.012,.014,0xc0c4cc,0,.18,.148));
 const H=K.group(cap(K,BH,1.0,.28));for(let i=0;i<7;i++){const x=-.12+i*.04;H.add(strand(K,i%2?BH:0x24242c,[[x,.34,.1],[x,.38,0],[x*1.1,.33,-.12],[x*1.1,.22,-.17]],.035,.02))}b.hair=H;b.head.add(H);
 let par=b.body;b.tail=[];for(let i=0;i<8;i++){const s=K.group();s.position.set(0,i?0:-.02,i?-.13:-.13);s.rotation.x=i?.1:1.4;s.add(K.box(.06,.06,.14,i%2?0xc8ccd4:0xa8acb4,0,0,-.06));par.add(s);b.tail.push(s);par=s}for(let i=0;i<5;i++){const a=i/5*6.28;par.add(spike(K,0xe0e4ec,[0,0,-.13,Math.cos(a)*.6,Math.sin(a)*.6,-1,.15,.025]))}
 g.userData.b=b;return g}};
// Demiurge (the card: Demiurge in his orange suit, smiling behind his glasses): he strolls in with his tail swaying,
// pushes up his glasses, raises one hand and speaks - Commanding Voice: a ring of violet pressure rolls over the enemy
// and it is forced down onto its knees and held there
MV.demiurge=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.8,-.9),spot=FR(K,me,1.55,.45);const n=enter(K,'demiurge',ent,spot,0,.55,16);n.full=true;
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(n.b.tail)n.b.tail.forEach((s,i)=>{s.rotation.y=Math.sin(e.t*2.2-i*.5)*.18});return e.t<2.4});
 K.at(.55,()=>{face(n,K.chest(foe));n.pose={aR:-2.2,aRz:-.55,aRf:-2.2,look:.05}});K.at(.85,()=>{n.pose={aR:-1.4,aRz:.2,aRf:-.3,aL:-.2,look:-.05,lean:-.04}});
 K.at(.92,()=>{n.o.updateMatrixWorld(true);const h=n.b.head.localToWorld(K.V(0,.08,.25));for(let i=0;i<3;i++)K.at(i*.1,()=>{K.ring(h.clone().lerp(K.chest(foe),.15+i*.3),0xa060e0,.5+i*.3,.3,.6)});
  K.at(.25,()=>{K.impact(.1,1.4);K.pose(foe,{crouch:.55,lean:.35,lL:-1.2,lR:.2,aR:-.3,aL:-.3,look:.4},1.2);K.flag(foe,'hold',1.2);foe.vel.set(0,0,0);K.dust(foe.pos,5,.25,0x6a5a6a,.8);
   const fr=flatC(K,foe.pos.clone().setY(.07),.9,0xa060e0,{runes:12,star:5,op:.6});showCircle(K,fr.inner,0,1.1,1.2);K.add(fr,(e)=>e.t<1.15);
   K.add(K.group(),(e)=>{if(Math.random()<.5){const s=fxBox(K,.05,.22,.05,0x8a4ad8,.8);s.position.copy(foe.pos).add(K.V((Math.random()-.5)*1.2,2.2,(Math.random()-.5)*1.2));K.add(s,(e2)=>{s.position.y-=.06;s.material.opacity=.8*(1-e2.t/.35);return e2.t<.35})}return e.t<1.0})})});
 K.lamp(0x8a4ad8,(e)=>e.t<2.2&&[K.chest(foe),e.t<1.1?0:e.t<1.4?(e.t-1.1)*1:e.t<2?.3:Math.max(0,.3-(e.t-2)*1.5)],.3);
 K.at(2.0,()=>{n.pose={...REST}});S3.ex(K,n,me,2.1,'gate',{pre:'bow'});return 1.17};

// ---------- Narberal Gamma ----------
// a battle maid of the Pleiades: long black hair in a high ponytail, pale, cool dark eyes; a black maid dress with a white
// apron and collar, a white frilled headband, silver armour at the shoulders, gauntlets and greaves
F.narberal={height:1.68,build:K=>{const BK=0x18181e,WT=0xf8f8f6,SV=0xb8bcc8,SK=0xf6e4d8,H=0x101016;const {g,b}=person(K,{top:BK,pants:BK,sleeve:BK,cuff:SV,hand:SK,skin:SK,shoe:SV,hip:.78,legH:.74,neck:.64,eye:0x2a2a34,brow:H,mouth:0xb06a6a,mw:.045});
 b.body.add(K.box(.34,.4,.22,BK,0,.36,0),K.box(.22,.32,.02,WT,0,.3,.112),K.box(.18,.06,.21,WT,0,.58,.0));for(const [x,z,w,d] of [[0,-.12,.42,.03],[-.2,0,.03,.25],[.2,0,.03,.25],[0,.12,.4,.03]])b.body.add(K.box(w,.5,d,BK,x,-.12,z));b.body.add(K.box(.3,.46,.02,WT,0,-.1,.135));
 for(const a of [b.aL,b.aR]){const p=K.box(.2,.08,.2,SV,0,.0,0);a.add(p)}for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.16,.22,.17,SV,0,-.18,.01));
 const HR=K.group(cap(K,H,1.02,.27));for(let i=0;i<6;i++){const x=-.12+i*.048;HR.add(strand(K,i%2?H:0x1e1e2a,[[x,.33,.1],[x*1.2,.26,.15],[x*1.3,.12,.15]],.04,.02))}HR.add(K.box(.3,.04,.05,WT,0,.33,.06));
 for(const sd of [-1,1])HR.add(strand(K,H,[[sd*.13,.25,.05],[sd*.15,.05,.07],[sd*.15,-.12,.06]],.045,.025));HR.add(K.box(.07,.08,.07,H,0,.36,-.12));HR.add(strand(K,H,[[0,.37,-.14],[0,.3,-.24],[0,.0,-.28],[0,-.35,-.26],[0,-.65,-.22]],.06,.03));b.hair=HR;b.head.add(HR);g.userData.b=b;return g}};
// Narberal Gamma (the card: Narberal in a blaze of white lightning, her arm thrown out): she steps in beside Ainz, levels
// one hand at the enemy and calls Chain Dragon Lightning - a crackling dragon of white-blue lightning leaps from her palm,
// writhes through the air and drives straight through the enemy
MV.narberal=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.8,-.9),spot=FR(K,me,1.4,.25);const n=enter(K,'narberal',ent,spot,0,.5,20);n.full=true;
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={aR:-1.0,aRz:.3,aRf:-1.0,aL:-.3,crouch:.08}});K.at(.7,()=>{n.pose={aR:-1.57,aRz:.05,aRf:0,aL:-.5,aLz:-.5,twist:-.2,lean:.08,crouch:.12}});
 const palm=()=>{n.o.updateMatrixWorld(true);return n.b.aRf.localToWorld(K.V(0,-.4,0))};
 K.at(.45,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(Math.random()<.8){const p=palm();const s=fxBox(K,.04,.04,.16,Math.random()<.5?0xffffff:0x8ad8ff,.95);s.position.copy(p).add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.3,(Math.random()-.5)*.3));s.rotation.set(Math.random()*3,Math.random()*3,0);K.add(s,(e2)=>{s.material.opacity=.95*(1-e2.t/.1);return e2.t<.1})}return e.t<.5}));
 K.at(.88,()=>{const a=palm(),b2=K.chest(foe).addScaledVector(f,.6);const N=24,body=[];const g=K.group();for(let i=0;i<N;i++){const s=fxBox(K,.07,.07,1,i%3?0xa8e8ff:0xffffff,.95);g.add(s);body.push(s)}const head=K.group();const hj=fxBox(K,.22,.12,.32,0xe8f8ff,.95),jw=fxBox(K,.18,.05,.28,0x8ad8ff,.9);jw.position.set(0,-.1,.02);head.add(hj,jw);for(const sd of [-1,1]){const hn=fxBox(K,.03,.03,.22,0xffffff,.95);hn.position.set(sd*.07,.08,-.15);hn.rotation.x=.5;head.add(hn)}g.add(head);
  const path=(u,t)=>{const p=a.clone().lerp(b2,u);const side=K.V(f.z,0,-f.x);p.addScaledVector(side,Math.sin(u*Math.PI*2+t*14)*.35*(1-u*.6)).add(K.V(0,Math.sin(u*Math.PI)*.7+Math.cos(u*Math.PI*3+t*11)*.15,0));return p};
  K.add(g,(e)=>{const hk=clamp01(e.t/.28);const P=[];for(let i=0;i<=N;i++){const u=Math.max(0,hk-(i/N)*.45);P.push(path(u,e.t).add(K.V((Math.random()-.5)*.05,(Math.random()-.5)*.05,(Math.random()-.5)*.05)))}
   body.forEach((s,i)=>{const A=P[i],B=P[i+1];s.position.copy(A).lerp(B,.5);s.scale.z=Math.max(.01,A.distanceTo(B)+.02);s.lookAt(B);s.material.opacity=e.t<.45?.95:Math.max(0,.95-(e.t-.45)*4)});head.position.copy(P[0]);head.lookAt(path(Math.min(1,hk+.02),e.t));head.visible=e.t<.45;return e.t<.7});
  K.lamp(0x9ad8ff,(e2)=>e2.t<.8&&[K.chest(foe),e2.t<.3?.5:Math.max(0,.5-(e2.t-.3))],.6)});
 K.at(1.12,()=>{const p=K.chest(foe);K.impact(.14,2.4);K.knock(foe,1.8,.5,.4);K.ring(p,0xe8f8ff,.9,.25,.8);for(let i=0;i<10;i++)spray(K,p,i%2?0xffffff:0x8ad8ff,1);streaks(K,p,f,8,0xc8f0ff,1.4)});
 K.at(1.6,()=>{n.pose={...REST}});S3.ex(K,n,me,1.75,'fly',{h:5,dist:6,d:1.4,tilt:.25,pose:{lean:.2,aR:.15,aL:.15}});return 1.12};

// ---------- Pandora's Actor ----------
// the Treasury's guardian and Ainz's own creation, a doppelganger: a smooth pinkish egg-like head with three black holes
// for eyes and mouth; a mustard-yellow officer's long coat with dark trim, a cap with a black visor and a plain round
// badge, black boots, white gloves; everything he does is theatre
F.pandora={height:1.8,build:K=>{const Y=0xd8b048,Y2=0xb89030,FC=0xf0d8cc,BK=0x1a1a1e;const {g,b}=S3.nar.shinobi(K,{top:Y,pants:Y2,sleeve:Y,cuff:BK,shoe:BK,skin:0xf6f6f4,wrap:BK,wrapLine:BK,hip:.84,legH:.8,neck:.68});
 b.body.add(K.box(.38,.52,.23,Y,0,.31,0),K.box(.16,.26,.02,0xd8582a,0,.46,.116),K.box(.04,.22,.022,BK,0,.44,.12),K.box(.4,.05,.24,BK,0,.12,0),K.box(.08,.06,.03,0xc8a040,0,.12,.122));for(const sd of [-1,1]){b.body.add(K.box(.02,.5,.03,0xc83a2a,sd*.1,.3,.117))}
 for(const [x,z,w,d] of [[0,-.125,.42,.03],[-.2,0,.03,.26],[.2,0,.03,.26],[-.12,.122,.16,.03],[.12,.122,.16,.03]])b.body.add(K.box(w,.6,d,Y,x,-.25,z));for(const l of [b.lL,b.lR])l.add(K.box(.17,.34,.19,BK,0,-.58,0));
 const hd=b.head;const eg=K.box(.26,.32,.26,FC,0,.17,0);hd.add(eg,K.box(.22,.06,.22,FC,0,.35,0),K.box(.22,.06,.22,FC,0,-.0,0));for(const [x,y,w,h] of [[-.06,.2,.06,.07],[.06,.2,.06,.07],[0,.08,.07,.09]])hd.add(K.box(w,h,.02,0x0a0a0e,x,y,.132));
 const cp=K.group();cp.position.y=.36;hd.add(cp);cp.add(K.box(.3,.1,.32,Y,0,.03,0),K.box(.34,.04,.36,Y2,0,.1,-.01),K.box(.28,.02,.14,BK,0,-.02,.2),K.box(.32,.03,.33,BK,0,-.01,0),K.box(.06,.06,.02,0xc8a040,0,.05,.162));g.userData.b=b;return g}};
// Pandora's Actor (the card: his crisp salute in the yellow uniform): he marches in, clicks his heels and throws a crisp
// salute; then he spins on his heel in a swirl of light and comes out of it as a perfect copy of Ainz, who sweeps up a
// violet ward round his master - then the copy melts back into Pandora's Actor, who bows deeply and marches off
MV.pandoras_actor=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.8,-1.0),spot=FR(K,me,1.4,.1);const n=enter(K,'pandora',ent,spot,0,.55,24);n.full=true;
 K.at(.55,()=>{n.o.rotation.y=S3.ovl.camYaw(K,spot);n.pose={aR:-2.4,aRz:-.55,aRf:-2.0,aL:0,look:-.05}});
 K.at(.6,()=>{K.dust(spot,2,.15,0x8a8a92,.3)});let cp=null;
 K.at(1.0,()=>{n.pose={...REST};K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.rotation.y+=.35;return e.t<.3});sparkle(K,spot.clone().setY(1),0xffe07a,10,.6,.5);K.ring(spot.clone().setY(1),0xffe07a,.8,.3,.6)});
 K.at(1.3,()=>{if(!n.o.parent)return;n.o.visible=false;cp=spawn(K,'ainz',spot,1);face(cp,K.chest(foe));cp.pose={aR:-1.1,aRz:.6,aRf:-.3,aL:-1.1,aLz:-.6,aLf:-.3};const w=flatC(K,me.pos.clone().setY(.07),1.1,0x9a6ae0,{runes:16,star:5,op:.6});showCircle(K,w.inner,0,1.0,1);K.add(w,(e)=>e.t<1.05);K.aura(me,.9,.3,0x8a5ad8,0xd0b0ff)});
 K.at(2.2,()=>{if(cp&&cp.o.parent)cp.o.parent.remove(cp.o);sparkle(K,spot.clone().setY(1),0xffe07a,8,.6,.5);if(!n.o.parent)return;n.o.visible=true;n.pose={lean:.6,aR:-1.2,aRz:-.4,aRf:-1.4,aL:.3,aLz:-.3}});
 K.at(2.65,()=>{n.pose={...REST}});S3.ex(K,n,me,2.75,'gate',{pre:'bowDeep'});return 1.3};

// ---------- Ring of Shooting Star ----------
// (the card: the silver ring with three blue diamonds on Ainz's finger) he raises his right hand; the ring's three blue
// stones light one by one, shooting stars streak down out of the sky round him, and a blue shell of starlight settles
MV.shooting_star=(K,me,foe)=>{S3.tj.body(K,me,[[.3,{lean:-.12,crouch:.1}],[1.6,{lean:-.2,crouch:.08,lL:-.1,lR:.1}],[2.0,{}]]);const o0=me.o;me.flags.hold=K.now()+2.0;glowEyes(me,true);
 swing(K,me,[[0,REST],[.3,{aR:-2.3,aRz:.2,aRf:-.5,look:-.2}],[1.6,{aR:-2.3,aRz:.2,aRf:-.5}],[1.9,REST]],{hold:.05,rate:20});curl(me,'R',.6);K.at(1.9,()=>curl(me,'R',0));
 for(let i=0;i<3;i++)K.at(.4+i*.18,()=>{if(me.o!==o0)return;const p=K.hand(me,'aR',.02);const s=K.glow(.07,0x5ae0ff,.95);s.position.copy(p);K.add(s,(e)=>{if(me.o!==o0)return false;s.position.copy(K.hand(me,'aR',.02)).add(K.V((i-1)*.06,.05,0));s.scale.setScalar(1+Math.sin(e.t*20)*.15);return e.t<1.3-i*.18});K.ring(p,0x8ae8ff,.25,.2,.8)});
 for(let i=0;i<7;i++)K.at(.8+i*.1,()=>{if(me.o!==o0)return;const a=Math.random()*6.28,r=.8+Math.random()*1.6;const end=me.pos.clone().add(K.V(Math.cos(a)*r,0,Math.sin(a)*r)),st=end.clone().add(K.V(-2,7,1));const s=K.group(fxBox(K,.08,.08,.8,0xe8fbff,.95),fxBox(K,.16,.16,.16,0x8ae8ff,.9));s.children[0].position.z=-.4;s.position.copy(st);s.lookAt(end);
  K.add(s,(e)=>{const k=clamp01(e.t/.25);s.position.lerpVectors(st,end,k);if(k>=1){K.ring(end.clone().setY(.1),0x8ae8ff,.4,.2,.6);sparkle(K,end.clone().setY(.2),0xe8fbff,3,.3,.4);return false}return true})});
 K.lamp(0x6ad0ff,(e)=>e.t<2&&[K.hand(me,'aR'),e.t<.6?e.t/.6*.3:e.t<1.6?.3:Math.max(0,.3-(e.t-1.6)*.8)],.35);K.at(1.5,()=>K.aura(me,.45,.35,0x6ad0ff,0xe8fbff));K.at(1.9,()=>glowEyes(me,false));return .6};

S3.meta=Object.assign(S3.meta||{},{albedo:{d:.9,len:2.9,k:'quick'},cocytus:{d:1.05,len:2.7,k:'big'},sebas:{d:.66,len:2.45},aura_mare:{d:.9,len:2.9},demiurge:{d:1.17,len:2.85},narberal:{d:1.12,len:2.4},pandoras_actor:{d:1.3,len:3.35,k:'quick'},shooting_star:{d:.6,len:2.0,k:'quick'}});
})();
