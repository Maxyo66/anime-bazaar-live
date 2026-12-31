// Suirei (The Apothecary Diaries), Maomao's story rival, the Shi clan musketeers, and her ground: the courtyard of the
// Shi clan's fortress in the snowbound north, where the Emperor's army is at the gates.
// Look (anime, season 2): slight and pale, very long straight white hair, red eyes, a white robe with wide sleeves and a
// red cord sash tied in a knot at the front, red at the inner collar. She is an apothecary like Maomao: needles, powders,
// and the drug that stops a heart and starts it again. The musketeers: old Shi clan retainers in olive robes and white
// cloth caps with hanging flaps, carrying ornate matchlock muskets. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.lev||!S3.jw||!S3.ovl||!S3.mm)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,spawn,bye,face,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;
const {REST}=S3.dk;const {FR,enter}=S3.lev;const {sparkle,healGlow,person,cap,puff}=S3.sai;const {glowBox,tongueG}=S3.jw;const {mist}=S3.ovl;const {hanfu,held,vial,poisonOn,throwArc}=S3.mm;
const SK=0xfaeee8,HW=0xf4f2f0,HW2=0xdcdad8,ROBE=0xf4f2ee,ROBE2=0xdcd8d0,RED=0xc82a3a,WHITE=0xffffff,PALE=0xc8e0ff;

// ---------- Suirei ----------
F.suirei={height:1.62,build:K=>{const {g,b}=person(K,{top:ROBE,pants:ROBE2,sleeve:ROBE,cuff:RED,hand:SK,skin:SK,shoe:0xd8d4cc,hip:.76,legH:.72,neck:.62,eye:0xd8283a,eh:.04,brow:HW2,mouth:0xc88a8a,mw:.045});
 hanfu(K,b,{top:ROBE,sash:RED,collar:RED,skirt:ROBE2,skirt2:0xc8c4bc,sleeve:ROBE});b.body.add(K.box(.06,.06,.04,RED,0,.12,.13),K.box(.03,.16,.02,RED,-.03,.0,.13),K.box(.03,.14,.02,RED,.03,.01,.13));
 // very long straight white hair: crown, a parted fringe, side curtains to the chest, the back falling to the hips
 const H=K.group(cap(K,HW,1.03,.27));for(let i=0;i<8;i++){const x=-.13+i*.037;if(Math.abs(x)<.02)continue;H.add(strand(K,i%2?HW:HW2,[[x,.34,.1],[x*1.4,.27,.15],[x*1.6,.16,.15]],.035,.02))}
 for(const sd of [-1,1])for(let j=0;j<2;j++)H.add(strand(K,j?HW2:HW,[[sd*(.13+j*.02),.27,.06-j*.04],[sd*(.16+j*.02),.05,.08-j*.04],[sd*(.16+j*.02),-.25,.07-j*.04],[sd*(.15+j*.02),-.5,.05-j*.04]],.045,.03));
 for(let i=0;i<11;i++){const a=-1.5+i/10*3.0;H.add(strand(K,i%2?HW:HW2,[[Math.sin(a)*.15,.3,-Math.cos(a)*.1],[Math.sin(a)*.18,.1,-Math.cos(a)*.16],[Math.sin(a)*.18,-.3,-Math.cos(a)*.18],[Math.sin(a)*.16,-.75,-Math.cos(a)*.16],[Math.sin(a)*.14,-1.05,-Math.cos(a)*.14]],.05,.03))}
 b.hair=H;b.head.add(H);g.userData.b=b;return g}};

// Resurrection Drug (the card: Suirei holding her hand out, calm, in the fortress hall): she uncorks a small vial and
// drinks it; her colour drains to a deathly pale-blue stillness for a heartbeat, then a slow breath of cold white mist
// rises off her and she is whole, a faint frost-pale shell around her
MV.suirei_drug=(K,me)=>{const o0=me.o;me.flags.hold=K.now()+1.9;const v=vial(K,0xd8e8ff);
 swing(K,me,[[0,REST],[.3,{aR:-.5,aRz:-.45,aRf:-1.95,look:.1}],[.6,{aR:-.5,aRz:-.45,aRf:-2.15,look:-.3}],[.95,{aR:-.3,aRz:.1,aRf:-.2,look:.15,crouch:.12,lean:.15}],[1.35,{look:-.2,lean:-.05,crouch:0}],[1.7,REST]],{hold:.05,rate:22});
 held(K,me,v,'aR',K.V(0,.05,0),.15,.75);K.at(.95,()=>{if(me.o!==o0)return;K.ring(K.chest(me),PALE,.5,.3,.5);mist(K,me.pos.clone().add(K.V(0,.9,0)),5,0xe8f0ff,.4,1.0)});
 K.at(1.3,()=>{if(me.o!==o0)return;K.aura(me,.6,.3,0xc8dcff,0xf0f6ff);for(let i=0;i<8;i++)K.at(i*.06,()=>{if(me.o===o0)puff(K,K.head(me).add(K.V((Math.random()-.5)*.2,-.1,(Math.random()-.5)*.2)),0xf0f4ff,.1)})});healGlow(K,me,PALE,1.3,.5,.3);return 1.3};

// Herbal Medicine (the card: a physician reading by the medicine shelves): she slips a long needle from her sleeve, dips
// its point in a vial and flicks it at the enemy - it flies point-first and sticks, and the poison spreads
MV.suirei_needle=(K,me,foe)=>{const o0=me.o;me.flags.hold=K.now()+1.4;
 swing(K,me,[[0,REST],[.25,{aR:-.5,aRz:-.6,aRf:-1.2,aL:-.5,aLz:.5,aLf:-1.15,look:.2}],[.55,{aR:-1.9,aRz:.4,aRf:-.9,aL:-.3,twist:.3,look:0}],[.68,{aR:-1.45,aRz:-.05,aRf:-.05,twist:-.25,lean:.12},'out'],[1.2,REST]],{hold:.05,rate:30});
 const nd=K.group(K.box(.012,.012,.26,0xe8ecf4,0,0,0),K.box(.02,.02,.03,0x8a6ab8,0,0,-.13));nd.traverse(m=>{if(m.isMesh)m.castShadow=false});held(K,me,nd,'aR',K.V(0,.02,0),.15,.5);
 K.at(.68,()=>{if(me.o!==o0)return;nd.visible=false;const n2=K.group(K.box(.014,.014,.26,0xe8ecf4,0,0,0),K.box(.024,.024,.03,0x8a6ab8,0,0,-.13));n2.traverse(m=>{if(m.isMesh)m.castShadow=false});const tg=K.chest(foe);
  throwArc(K,n2,K.hand(me,'aR'),tg,.16,.04,()=>{K.impact(.05,1.1);K.at(.4,()=>{if(n2.parent)n2.parent.remove(n2)});poisonOn(K,foe,0x8a6ab8)})});return 1};

// Burning Powder Trap (the card: jars of powder bursting into flame in a cellar): she drops a lit stick of incense into a
// ring of powder jars round the enemy's feet; one after another the jars catch and go up in tall flickering fire, a
// bitter violet smoke rising off them
MV.suirei_incense=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+1.6;
 swing(K,me,[[0,REST],[.3,{aR:-.9,aRz:-.3,aRf:-1.2,look:.25}],[.55,{aR:-1.3,aRz:.1,aRf:-.3,look:.1,lean:.1},'out'],[1.2,REST]],{hold:.05,rate:24});
 const jars=[];for(let i=0;i<5;i++){const a=i/5*6.28+.3;const p=foe.pos.clone().add(K.V(Math.cos(a)*.7,0,Math.sin(a)*.7));const j=K.group(K.cyl(.13,.1,.26,0x8a6a4a,0,.13,0,8),K.cyl(.09,.09,.04,0x6a4a32,0,.28,0,8));j.traverse(m=>{if(m.isMesh)m.castShadow=false});j.position.copy(p);j.scale.setScalar(.01);jars.push([j,p]);
  K.add(j,(e)=>{j.scale.setScalar(Math.max(.01,e.t<.2?ease(e.t/.2):e.t>2.0?Math.max(.01,1-(e.t-2)/.3):1));return e.t<2.3})}
 const st=K.group(K.box(.015,.015,.16,0x6a3a2a),glowBox(K,.03,.03,.03,0xff8a3a,0,0,.09));K.at(.55,()=>{if(me.o!==o0)return;throwArc(K,st,K.hand(me,'aR'),jars[0][1].clone().setY(.3),.25,.4,()=>{if(st.parent)st.parent.remove(st)},.3)});
 jars.forEach(([j,p],i)=>K.at(.82+i*.08,()=>{const T=K.T;for(let k=0;k<4;k++){const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.9,depthWrite:false});mat.userData.own=true;const m=new T.Mesh(tongueG(K,(Math.random()-.5)*.3,2+k%3,k*1.7+i),mat);m.castShadow=false;
  const h=(.7+Math.random()*.5),w=(.9+Math.random()*.5),ph=Math.random()*6;m.position.copy(p).add(K.V((Math.random()-.5)*.12,.3,(Math.random()-.5)*.12));m.scale.set(.01,.01,.01);K.add(m,(e)=>{const k2=Math.min(1,e.t/.12)*(e.t>1.0?Math.max(0,(1.3-e.t)/.3):1),fl=1+Math.sin(e.t*13+ph)*.15;m.scale.set(w*k2,h*k2*fl,w*k2);m.rotation.z=Math.sin(e.t*5+ph)*.15;return e.t<1.3})}
  mist(K,p.clone().add(K.V(0,1.0,0)),2,0x5a4a6a,.3,1.0)}));
 K.at(.9,()=>{K.impact(.08,1.6);K.lamp(0xff8a3a,(e)=>e.t<1.2&&[K.chest(foe),Math.max(0,.45-e.t*.35)],.45);K.knock(foe,.3,.1)});K.at(1.3,()=>poisonOn(K,foe,0x6a4a8a));return .9};

// Shi Clan Musketeer: an old retainer, white cloth cap with flaps hanging past the ears, grey goatee, olive robe
F.shimusket={height:1.72,build:K=>{const O=0x6a6a3a,O2=0x55552e;const {g,b}=person(K,{top:O,pants:O2,sleeve:O,cuff:0x8a8a5a,hand:0xd8b090,skin:0xd8b090,shoe:0x2a2218,hip:.8,legH:.76,neck:.64,eye:0x3a2a1a,eh:.025,brow:0x9a9a9a,mouth:0x7a4a3a,mw:.06});
 hanfu(K,b,{top:O,sash:0x3a3a22,collar:0xe8e4d8,skirt:O2,sleeve:O});b.head.add(K.box(.06,.08,.03,0x9a9a9a,0,.03,.14),K.box(.12,.02,.02,0x9a9a9a,0,.085,.138));
 const C=K.group(cap(K,0xece8dc,1.05,.28));for(const sd of [-1,1]){const fl=K.box(.04,.16,.12,0xe0dccc,sd*.17,.2,-.02);fl.rotation.z=sd*.25;C.add(fl)}C.add(K.box(.04,.04,.05,0xd8d4c4,0,.46,.0));b.hair=C;b.head.add(C);
 // the matchlock: a long dark barrel, a carved wooden stock, a brass lock plate; held level along the right forearm
 b.gun=K.group();b.gun.position.y=-.36;b.aRf.add(b.gun);b.gun.add(K.box(.07,.09,.4,0x6a4226,0,0,-.18),K.box(.035,.035,.95,0x3a3a40,0,.03,.4),K.box(.05,.05,.08,0xc8a04a,.03,.02,-.02),K.box(.045,.045,.03,0x2a2a2e,0,.03,.88));
 b.gun.rotation.x=-1.5;b.gun.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}};
// Shi Clan Musket (the card: an ornate matchlock levelled at the viewer): a musketeer steps out from behind Suirei,
// shoulders the matchlock, aims along it - the match fizzes on the pan - and it fires with a boom and a big drifting
// cloud of white powder smoke; then he lowers it and steps back
MV.shi_musket=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.4,-1.0),spot=FR(K,me,1.1,.15);const n=enter(K,'shimusket',ent,spot,0,.55,18);n.full=true;
 K.at(.55,()=>{face(n,K.chest(foe));n.pose={aR:-1.57,aRz:-.15,aRf:-.05,aL:-1.45,aLz:.5,aLf:-.4,look:.05,lean:.05}});
 K.at(.85,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(Math.random()<.6){n.o.updateMatrixWorld(true);const p=n.b.gun.localToWorld(K.V(.03,.06,-.02));const s=glowBox(K,.03,.03,.03,0xffc060);s.position.copy(p);K.add(s,(e2)=>{s.position.y+=.01;s.material.opacity=.95*(1-e2.t/.2);return e2.t<.2})}return e.t<.35}));
 K.at(1.2,()=>{if(!n.o.parent)return;n.o.updateMatrixWorld(true);const m=n.b.gun.localToWorld(K.V(0,.03,.95));const fl=glowBox(K,.14,.14,.14,0xffd890);fl.position.copy(m);K.add(fl,(e)=>{fl.scale.setScalar(1+e.t*6);fl.material.opacity=.9*(1-e.t/.12);return e.t<.12});
  for(let i=0;i<9;i++){const s=S3.kit.cloud(.34+Math.random()*.2,0xf0eee8,.75);s.castShadow=false;s.position.copy(m).addScaledVector(f,i*.06);const v=f.clone().multiplyScalar(.6+Math.random()*.6).add(K.V((Math.random()-.5)*.3,.15+Math.random()*.2,(Math.random()-.5)*.3));K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt*(1-e.t*.6));s.scale.setScalar(1+e.t*3);s.material.opacity=.75*(1-e.t/1.4);return e.t<1.4})}
  n.pose={...n.pose,aR:-1.9,aRf:-.2,lean:-.12};const tg=K.chest(foe);const ball=fxBox(K,.09,.09,.09,0xffd890,1);K.add(ball,(e)=>{ball.position.lerpVectors(m,tg,clamp01(e.t/.06));return e.t<.06});
  K.at(.06,()=>{K.impact(.12,2.2);K.knock(foe,1.2,.3,.3);for(let i=0;i<5;i++)spray(K,tg,i%2?0xd8d8d8:0x8a1a1a,.6);K.ring(tg,0xe8e8e8,.4,.2,.6)})});
 K.at(1.6,()=>{n.pose={aR:-.4,aRz:.1,aRf:-.8,aL:-.4}});leave(K,n,me,1.8,.7);return 1.26};

// False Death (story, once at 20% health: she collapses and her items freeze for 3 s, then she wakes with health back):
// she sways, her knees give and she slumps to the ground, head bowed, white hair spilling, a frost-pale stillness over
// her; three seconds later a slow breath of mist rises and she stands back up
const leave=(K,n,me,t0,d=.7)=>{K.at(t0,()=>{if(!n.o.parent)return;n.pose={...REST};const a=n.o.position.clone().setY(0),b=a.clone().add(a.clone().sub(me.pos).setY(0).normalize().multiplyScalar(3.2));bye(K,n,a,b,0,d)})};
S3.hooks=S3.hooks||{};S3.hooks.false_death=(K,me)=>{if(!me||!me.b)return;const o0=me.o;me.flags.hold=K.now()+3.8;
 swing(K,me,[[0,REST],[.3,{lean:-.15,look:-.2,aR:-.2,aRz:.3,aL:-.2,aLz:-.3}],[.7,{crouch:.32,lean:.38,look:.4,aR:.05,aRz:.2,aRf:-.1,aL:.05,aLz:-.2,aLf:-.1},'in'],[3.0,{crouch:.34,lean:.4,look:.42,aR:.05,aRz:.2,aRf:-.1,aL:.05,aLz:-.2,aLf:-.1}],[3.5,{crouch:.1,lean:-.1,look:-.25}],[3.8,REST]],{hold:.05,rate:20});
 K.at(.75,()=>{if(me.o!==o0)return;K.dust(me.pos,3,.2,0xe8eef4,.6);K.flatRing(me.pos.clone().setY(.08),PALE,1.2,.6,.4)});
 K.lamp(0xa8c8ff,(e)=>e.t<3.6&&[K.chest(me),e.t<.7?e.t/.7*.15:e.t<3.0?.15:Math.max(0,.15+(e.t-3.0)*.5-(e.t>3.2?(e.t-3.2)*1.5:0))],.3);
 K.at(3.0,()=>{if(me.o!==o0)return;mist(K,me.pos.clone().add(K.V(0,.8,0)),6,0xf0f4ff,.4,1.0);K.aura(me,.6,.3,0xc8dcff,0xf0f6ff);healGlow(K,me,PALE,0,.6,.3)})};
MV.false_death=(K,me)=>{S3.hooks.false_death(K,me);return .3};

// win: she folds her hands into her sleeves and inclines her head with a faint, unreadable smile, her hair stirring
S3.wins=S3.wins||{};S3.wins.suirei=(K,me)=>{K.pose(me,{aR:-.4,aRz:-.5,aRf:-1.3,aL:-.4,aLz:.5,aLf:-1.3,look:.25});const o0=me.o;K.add(K.group(),(e)=>{if(me.o!==o0||!me.b||!me.b.hair)return false;me.b.hair.rotation.z=Math.sin(e.t*2)*.03;return e.t<3})};

// ---------- ground: the Shi clan fortress courtyard in the snow ----------
// snow over flagstones, the fortress wall with crenellations and a red gate behind, a tiered tower with grey-blue tiled
// roofs, snowy mountains beyond, braziers burning, kegs of gunpowder stacked by the wall, stone lanterns, snowdrifts;
// snow falling slowly and drifting sideways
// lit lower and the snow drawn blue-grey: white-robed Suirei vanished on the snow
G.shifort=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x9aa6b8);K.sun(0xf0f4ff,.68,[4,9,2]);K.hemi(0xb8c4d8,0x4a4a56,.72);
 const far=new T.Mesh(new T.PlaneGeometry(120,120),K.M(0xdce4ec));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);K.world(K.box(30,.3,30,0xd8e0ea,-3,-.15,0));K.world(K.box(10,.04,13,0x8e929c,-1.2,.0,-.8));
 // flagstones peeking through the snow (bare patches near the fighters, where feet have cleared it)
 {const c=[];for(let x=-6;x<=3.6;x+=.62)for(let z=-7;z<=5.4;z+=.62){if(r()<.35)continue;c.push([.56,.025,.56,[0x7e828c,0x8a8e98,0x969aa4,0x747882][Math.floor(r()*4)],x+(r()-.5)*.04,.033,z+(r()-.5)*.04])}K.scatter(c)}
 {const c=[];for(let i=0;i<40;i++){const a=r()*6.28,d=4.6+r()*2.2;c.push([.4+r()*.8,.03,.4+r()*.8,0xd2dae6,-1.2+Math.cos(a)*d*.9,.05,-.8+Math.sin(a)*d*1.1])}K.scatter(c)}
 const drift=(x,z,s)=>{const m=new T.Mesh(new T.IcosahedronGeometry(s,1),K.M(0xd2dae6));m.position.set(x,0,z);m.scale.set(1.6,.32,1.1);m.rotation.y=r()*3;m.castShadow=false;m.receiveShadow=false;K.world(m)};
 for(const [x,z,s] of [[-4.6,-4.4,1.2],[-4.4,3.6,1.0],[3.8,-5.6,.9],[-2.2,-6.4,.8],[4.2,5.0,.7],[-5.2,0,1.1]])drift(x,z,s);
 // the fortress wall along the back (-x) and far end (-z): grey stone, a walkway lip, crenellations, snow on the top
 const wall=(x,z,w,d)=>{K.world(K.box(w,4.2,d,0x7a7880,x,2.1,z));K.world(K.box(w+.1,.12,d+.1,0xd2dae6,x,4.26,z));const n=Math.floor(Math.max(w,d)/.8);for(let i=0;i<n;i++){const u=-Math.max(w,d)/2+.4+i*.8;K.world(K.box(.42,.5,.42,0x6a6870,x+(w>d?u:0),4.55,z+(w>d?0:u)));K.world(K.box(.44,.06,.44,0xd2dae6,x+(w>d?u:0),4.83,z+(w>d?0:u)))}
  const L=Math.max(w,d);for(let row=0;row<8;row++)for(let i=0;i<L/1.1;i++){if(r()<.45)continue;const u=-L/2+.55+i*1.1+(row%2)*.55,y=.26+row*.52;const bw=.9+r()*.3;const m=K.box(w>d?bw:.02,.42,w>d?.02:bw,[0x84828a,0x6e6c74,0x76747c][Math.floor(r()*3)],x+(w>d?u:w/2+.011),y,z+(w>d?d/2+.011:u));m.castShadow=false;m.receiveShadow=true;K.world(m)}};
 wall(-7.2,0,.7,16);wall(-4.6,-8.2,4.8,.7);wall(2.4,-8.2,5.2,.7);
 // the gateway through the far wall: a real opening (the gate leaves stand in it), stone lintel over it
 K.world(K.box(2.0,1.4,.7,0x7a7880,-1.2,3.5,-8.2));K.world(K.box(2.1,.12,.8,0xd2dae6,-1.2,4.26,-8.2));for(const x of [-1.8,-.6]){K.world(K.box(.42,.5,.42,0x6a6870,x,4.55,-8.2));K.world(K.box(.44,.06,.44,0xd2dae6,x,4.83,-8.2))}
 K.world(K.box(2.0,.04,.7,0x6a6870,-1.2,.02,-8.2));
 // the red gate in the far wall, studded, under a small tiled roof
 {const g=K.group();g.position.set(-1.2,0,-7.92);g.userData.tag="gate";K.world(g);g.add(K.box(2.0,2.8,.1,0x9a2a22,0,1.4,0),K.box(.04,2.8,.12,0x5a1a14,0,1.4,0),K.box(2.4,.25,.6,0x4a5a6a,0,3.0,.1),K.box(2.5,.06,.7,0xd2dae6,0,3.16,.1));for(let i=0;i<4;i++)for(let j=0;j<5;j++)g.add(K.box(.05,.05,.02,0xd8b04a,-.75+i*.5,.5+j*.5,.06))}
 // the tower: three tiers, each a block with a wide flared grey-blue roof edged in snow, behind the wall corner
 {const g=K.group();g.position.set(-9.5,0,-11);K.world(g);let y=0;for(let i=0;i<3;i++){const w=5-i*1.2,h=2.4-i*.3;g.add(K.box(w,h,w,i?0x8a3a2a:0x7a7880,0,y+h/2,0));for(let k=0;k<Math.floor(w/.8);k++)g.add(K.box(.3,.5,.02,0x2a2a30,-w/2+.5+k*.8,y+h*.55,w/2+.01));
  const rf=new T.Mesh(new T.ConeGeometry(w*.85,.9,4),K.M(0x4a5a6a));rf.rotation.y=Math.PI/4;rf.position.y=y+h+.45;g.add(rf);const sn=new T.Mesh(new T.ConeGeometry(w*.7,.5,4),K.M(0xd2dae6));sn.rotation.y=Math.PI/4;sn.position.y=y+h+.75;g.add(sn);y+=h+.8}}
 // snowy mountains far behind
 for(const [x,z,s] of [[-40,-30,18],[-22,-44,22],[-50,-4,14],[-4,-52,16],[-34,-52,12]]){const m=new T.Mesh(new T.ConeGeometry(s,s*.9,7),K.M(0x8a96a8));m.position.set(x,s*.42,z);K.world(m);const c=new T.Mesh(new T.ConeGeometry(s*.45,s*.4,7),K.M(0xf4f8fc));c.position.set(x,s*.42+s*.27,z);K.world(c)}
 // the clan's war banners, gunpowder kegs, a weapon rack
 for(const [x,z] of [[-5.4,-5.6],[-5.4,4.6],[3.4,-7]]){K.world(K.box(.44,.16,.44,0x5a5a62,x,.08,z),K.cyl(.045,.055,3.6,0x4a3424,x,1.8,z,7),K.box(.05,.05,.9,0x4a3424,x,3.35,z+.4),K.box(.04,2.1,.76,0x1e2c4a,x,2.26,z+.44),K.box(.045,.14,.76,0xc8a048,x,3.2,z+.44),K.box(.045,.1,.76,0xc8a048,x,1.28,z+.44),K.ell(.03,.2,.2,0xc8a048,x+.02,2.4,z+.44,14),K.cone(.06,.26,0xc8ccd4,x,3.72,z,6))}
 for(const [x,z] of [[-5.6,-2.4],[-5.1,-2.6],[-5.4,-1.9],[-5.35,-2.3]]){const y=(x===-5.35)?.62:0;K.world(K.cyl(.26,.24,.56,0x6a4a2e,x,y+.29,z,9));K.world(K.cyl(.27,.27,.04,0x2a2a2e,x,y+.12,z,9));K.world(K.cyl(.27,.27,.04,0x2a2a2e,x,y+.46,z,9))}
 {const g=K.group();g.position.set(-5.7,0,2.0);K.world(g);g.add(K.box(.08,1.6,.08,0x5a3a22,0,.8,-.6),K.box(.08,1.6,.08,0x5a3a22,0,.8,.6),K.box(.08,.08,1.3,0x5a3a22,0,1.5,0),K.box(.08,.08,1.3,0x5a3a22,0,.6,0));for(let i=0;i<4;i++){const sp=K.box(.03,1.9,.03,0x6a4a2a,.05,1.0,-.45+i*.3);sp.rotation.x=.08;g.add(sp);g.add(K.cone(.04,.14,0xc8ccd4,.05,1.98,-.45+i*.3+.07,4))}}
 // watch-fires: an iron basket hung on a tall forked pole, pine logs in it, one tall flame in three shells
 const FL=[];const brz=(x,z)=>{K.world(K.cyl(.05,.07,1.9,0x4a3424,x,.95,z,7));for(const s of [-1,1]){const p=K.box(.05,.5,.05,0x2a2a2e,x+s*.16,1.98,z);p.rotation.z=-s*.5;K.world(p)}for(let i=0;i<3;i++){const a=i*2.09+.4,l=K.box(.05,.9,.05,0x4a3424,x+Math.cos(a)*.22,.42,z+Math.sin(a)*.22);l.rotation.set(-Math.sin(a)*.5,0,Math.cos(a)*.5);K.world(l)}
  for(let i=0;i<8;i++){const a=i/8*6.283;K.world(K.box(.035,.36,.035,0x2a2a2e,x+Math.cos(a)*.3,2.3,z+Math.sin(a)*.3))}for(const y of [2.14,2.46]){const h=new T.Mesh(new T.TorusGeometry(.3,.025,5,18),K.M(0x2a2a2e));h.rotation.x=Math.PI/2;h.position.set(x,y,z);K.world(h)}for(let i=0;i<4;i++){const l=K.cyl(.06,.06,.5,0x5a3a24,x,2.25+i*.05,z,6);l.rotation.set(Math.PI/2,0,i*.8);K.world(l)}
  for(const [q,col,o] of [[1,0xe8501c,.85],[.68,0xff9a2c,.95],[.38,0xffe08a,1]]){const m=new T.Mesh(new T.LatheGeometry([[.001,0],[.17,.08],[.24,.26],[.21,.5],[.12,.78],[.04,1],[.001,1.1]].map(p=>new T.Vector2(p[0]*q,p[1]*(.35+q*.65))),14),K.BM(col,o));m.castShadow=false;m.renderOrder=q<.5?3:q<.8?2:1;m.position.set(x,2.28,z);FL.push([m,x+q*.6,1,1])}
  const gl=new T.Mesh(new T.CircleGeometry(1.2,16),K.BM(0xffa050,.1));gl.material.depthWrite=false;gl.rotation.x=-Math.PI/2;gl.position.set(x,.07,z);gl.castShadow=false;K.world(gl)};
 brz(-4.2,-3.4);brz(-4.2,2.6);brz(2.6,-6.2);
 {const fg=K.group();FL.forEach(([m])=>fg.add(m));K.ambient(fg,(t)=>{for(const [m,ph,h,w] of FL){const f=1+Math.sin(t*11+ph)*.15+Math.sin(t*17+ph*2)*.08;m.scale.set(w,h*f,w);m.rotation.z=Math.sin(t*2.6+ph)*.1}})}
 // falling snow: two instanced layers falling slowly, swaying
 {const sn=K.group();const geo=new T.BoxGeometry(.05,.05,.05),mat=K.BM(0xffffff,.85);for(let c=0;c<2;c++){const m=new T.InstancedMesh(geo,mat,150),o=new T.Object3D();for(let i=0;i<150;i++){o.position.set((r()-.5)*18,r()*10,(r()-.5)*18);o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.position.y=c*10;sn.add(m)}
  K.ambient(sn,(t)=>{sn.children.forEach((m,c)=>{m.position.y=((c*10-t*1.1)%20+20)%20-6;m.position.x=Math.sin(t*.5+c)*.4})})}};
S3.groundFor=Object.assign(S3.groundFor||{},{'Suirei':'shifort'});

S3.meta=Object.assign(S3.meta||{},{suirei_drug:{d:1.3,len:1.9,k:'quick'},suirei_needle:{d:1,len:1.4},suirei_incense:{d:.9,len:2.3},shi_musket:{d:1.26,len:2.5},false_death:{d:.3,len:3.8}});
})();
