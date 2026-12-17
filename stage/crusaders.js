// Jotaro's friends on the pixel stage: the Stardust Crusaders (Kakyoin, Polnareff, Joseph, Avdol, Iggy) and the Morioh
// crew (Josuke, Okuyasu, Koichi, Rohan, Shigechi, Yukako), plus Jolyne. Each one walks or runs in beside Jotaro, calls
// their Stand - which rises out of them and acts the way it does in the anime - and leaves in their own way.
// No text, no full-screen flashes. Harvest is a swarm of tiny striped Stands, not bees.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.jj||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fr||!S3.dn||!S3.jw||!S3.lev)return;const F=S3.figs,MV=S3.moves;
const {clamp01,ease,kiBall}=S3.fx;const {swing,spray,spawn,face,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;
const {streaks,REST}=S3.dk;const {sparkle,person,cap,healGlow}=S3.sai;const {glowBox,tongueG}=S3.jw;
const flame=(K,sc)=>{const mat=new K.T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.95,depthWrite:false});const m=new K.T.Mesh(tongueG(K,(Math.random()-.5)*.3,2,Math.random()*9),mat);m.scale.setScalar(sc);m.castShadow=false;return m};const {enter}=S3.lev;
const {standOut,standIn,standGlow,rush,POCKET}=S3.jj;
const beside=(K,me,foe,d)=>S3.dn.beside(K,me,foe,d);
const SK=0xf0d4bc,SK2=0xd8b496,BLK=0x16161c,WHITE=0xffffff,GOLD=0xe0b840;
const dirTo=(K,n,foe)=>{const d=foe.pos.clone().sub(n.o.position).setY(0);return d.lengthSq()>1e-6?d.normalize():K.V(0,0,1)};
const hand=(K,n,arm='aR',ex=0)=>{n.o.updateMatrixWorld(true);const fa=n.b[arm+'f'];return fa.localToWorld(K.V(0,-.4-ex,0))};
const nChest=(K,n)=>n.o.position.clone().add(K.V(0,(n.h||1.8)*.62,0));
// a small heart: two boxes leaned together
const heart=(K,col,x,y,z,s=1)=>{const g=K.group();for(const sd of [-1,1]){const m=K.box(.045*s,.07*s,.012,col,sd*.016*s,0,0);m.rotation.z=-sd*.6;g.add(m)}g.position.set(x,y,z);return g};
// a uniformed body: gakuran or shirt, trousers, shoes; o.coat adds the long gakuran skirt
function body(K,o){const {g,b}=person(K,{top:o.top,pants:o.pants||BLK,sleeve:o.sleeve||o.top,cuff:o.cuff||o.sleeve||o.top,hand:o.skin||SK,skin:o.skin||SK,shoe:o.shoe||0x2a2420,hip:o.hip||.86,legH:o.legH||.82,neck:o.neck||.7,eye:o.eye||0x3a3a4a,eh:o.eh||.035,brow:o.brow||BLK,browTilt:o.browTilt??-.06,mouth:o.mouth||0xa06a5a,mw:.06,bw:o.bw||.38,bd:o.bd||.23});
 if(o.coat)S3.jj.coatTails(K,b,o.top,o.top2||o.top,o.coat,.5);if(o.collar)b.body.add(K.box(.28,.14,.25,o.top2||o.top,0,.6,-.01));return {g,b}}
// a Stand body: one colour of skin with armour pieces; o.h height scale
function standBody(K,o){const {g,b}=person(K,{top:o.skin,pants:o.legs||o.skin,sleeve:o.skin,cuff:o.cuff||o.skin,hand:o.hand||o.skin,skin:o.skin,shoe:o.shoe||o.legs||o.skin,hip:o.hip||.92,legH:o.legH||.88,neck:o.neck||.74,eye:o.eye||WHITE,eh:o.eh||.03,brow:o.brow||o.skin,browTilt:-.1,mouth:o.mouth||o.skin,mw:.05,bw:o.bw||.42,bd:o.bd||.25});
 b.body.add(K.box((o.bw||.42)+.04,.3,(o.bd||.25)+.03,o.skin,0,.42,0));return {g,b}}

// ======================= Josuke Higashikata: Crazy Diamond =======================
// Josuke: his huge black pompadour swept up and forward, a long dark blue-violet gakuran worn open, gold heart and
// peace badges on the collar. Crazy Diamond: pink skin, teal-blue armour on chest, shoulders and forearms, hearts on the
// shoulders, pipes running back from its head
F.josuke={height:1.85,build:K=>{const C=0x2a2c5c,C2=0x343872;const {g,b}=body(K,{top:C,top2:C2,coat:.6,collar:1,eye:0x4a5aa8,shirt:1});b.body.add(K.box(.14,.4,.012,0x1a1a22,0,.3,.122),heart(K,GOLD,-.1,.58,.14,1.2),K.box(.05,.05,.02,GOLD,.1,.58,.14));
 const H=K.group(cap(K,BLK,1.04,.27));for(let i=0;i<7;i++){const x=-.1+i*.033;H.add(strand(K,i%2?BLK:0x22222c,[[x,.34,.0],[x*1.1,.44,.1],[x*1.1,.46,.24],[x*1,.4,.3]],.06,.03))}H.add(K.box(.24,.08,.12,BLK,0,.4,.22));
 for(const sd of [-1,1])H.add(strand(K,BLK,[[sd*.15,.28,.0],[sd*.16,.18,-.04],[sd*.15,.08,-.06]],.05,.02));b.hair=H;b.head.add(H);g.userData.b=b;return g}};
F.crazyd={height:1.9,build:K=>{const P=0xe8a8cc,B=0x3a6ac0;const {g,b}=standBody(K,{skin:P,legs:P,cuff:B,eye:0x4ad8f0});b.body.add(K.box(.36,.2,.285,B,0,.46,0),K.box(.3,.09,.255,B,0,.12,0),heart(K,0xf06ab0,0,.46,.148,1.6));
 for(const a of [b.aL,b.aR])a.add(K.box(.22,.12,.24,B,0,.0,0),heart(K,0xf06ab0,0,-.02,.125,1.3));for(const f of [b.aLf,b.aRf])f.add(K.box(.16,.14,.17,B,0,-.2,0));
 b.head.add(K.box(.3,.12,.29,B,0,.29,-.01),K.box(.06,.06,.02,0xf06ab0,0,.29,.135));for(const sd of [-1,1])b.head.add(K.cyl(.025,.025,.24,0xc8c8d0,sd*.08,.24,-.2,6).rotateX(-1.2));g.userData.b=b;return g}};
// Josuke: Crazy Diamond (the card: Crazy Diamond's fist mid-punch, Josuke behind it): Crazy Diamond surges out and pounds
// the enemy with a short furious rush; then it turns, lays a hand on Jotaro's shoulder and the scuffs and chips on him
// fly back into place - Josuke's power fixes what's broken
MV.josuke=(K,me,foe)=>{const ent=beside(K,me,foe,3.2),spot=beside(K,me,foe,1.15);const n=enter(K,'josuke',ent,spot,0,.5,22);n.full=true;let st=null;
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={aR:-.3,aRz:.2,aRf:-1.2,aL:-.3,aLz:-.2,aLf:-1.2,crouch:.05};st=standOut(K,n,'crazyd',foe,{f:dirTo(K,n,foe),fwd:.7,side:0,d:.2});st.pinned=false});
 K.at(.72,()=>{if(!st||!st.o.parent)return;st.pinned=true;const a=st.o.position.clone(),p=foe.pos.clone().addScaledVector(dirTo(K,n,foe),-1.3);K.add(K.group(),(e)=>{if(!st.o.parent)return false;st.o.position.lerpVectors(a,p,ease(clamp01(e.t/.15)));st.o.position.y=.15;return e.t<.9})});
 K.at(.8,()=>{if(st)rush(K,st,foe,0,.6,{ghost:0xf4b8dc,knuck:0x3a6ac0,cuff:0x3a6ac0,n:7,rate:9,hits:12,ring:0xffd0ea,spark:0xff9ad0})});
 // the fix: Crazy Diamond glides back to Jotaro and lays a hand on him; flecks of him fly back into place
 K.at(1.5,()=>{if(!st||!st.o.parent)return;const a=st.o.position.clone(),p=me.pos.clone().add(K.V(0,.15,0)).addScaledVector(fwd(K,me),.6);K.add(K.group(),(e)=>{if(!st.o.parent)return false;st.o.position.lerpVectors(a,p,ease(clamp01(e.t/.25)));face(st,K.chest(me));return e.t<.8});K.at(.25,()=>{st.pose={aR:-1.2,aRz:-.1,aRf:-.3,aL:-.2,aLz:-.2,lean:.1}})});
 K.at(1.8,()=>{const c=K.chest(me);for(let i=0;i<14;i++){const s=fxBox(K,.06,.06,.06,i%2?0xff9ad0:0xd8f0ff,.95);const p0=c.clone().add(K.V((Math.random()-.5)*2.4,Math.random()*1.4-.4,(Math.random()-.5)*2.4));s.position.copy(p0);K.add(s,(e)=>{const k=ease(clamp01(e.t/.4));s.position.lerpVectors(p0,c.clone().add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.6,0)),k);s.rotation.y+=.3;return e.t<.42})}healGlow(K,me,0xffb0d8,.3,.6);K.aura(me,.5,.25,0xffb0d8,0xffe8f4)});
 if(st);K.at(2.3,()=>{if(st)standIn(K,st,n,0,.25)});
 // he leaves running a comb through his pompadour, checking it's perfect
 K.at(2.45,()=>{n.pose={aR:-2.2,aRz:-.3,aRf:-2.2,aL:-.2,look:-.15}});S3.ex(K,n,me,2.9,'walk',{speed:3.4,tick:(n,t)=>{n.pose.aR=-2.2;n.pose.aRf=-2.2+Math.sin(t*6)*.25}});return .85};

// ======================= Okuyasu Nijimura: The Hand =======================
// Okuyasu: short black hair shaved at the sides with a lighter stripe, scars on his brow, open black gakuran over a
// black shirt, gold yen and dollar studs on the collar. The Hand: blue and white, a smooth helmet head, its right palm
// the eraser (lined, pale)
F.okuyasu={height:1.84,build:K=>{const C=0x1e2028;const {g,b}=body(K,{top:C,top2:0x2a2c36,coat:.5,collar:1,eye:0x3a3a3a,bw:.42,browTilt:-.2});b.body.add(K.box(.14,.42,.012,0x2a2a2e,0,.3,.122),K.box(.04,.05,.02,GOLD,-.1,.58,.14),K.box(.04,.05,.02,GOLD,.1,.58,.14));
 b.head.add(K.box(.06,.012,.01,0xa86a5a,-.06,.24,.134),K.box(.012,.05,.01,0xa86a5a,.07,.23,.134));const H=K.group(cap(K,BLK,1.0,.27));for(let i=0;i<10;i++){const a=i/10*6.28;H.add(strand(K,i%3?BLK:0x3a3a40,[[Math.sin(a)*.1,.34,Math.cos(a)*.1],[Math.sin(a)*.15,.42,Math.cos(a)*.14]],.04,.01))}b.hair=H;b.head.add(H);g.userData.b=b;return g}};
F.thehand={height:1.9,build:K=>{const BL=0x3a5ac0,W=0xeeeef4;const {g,b}=standBody(K,{skin:BL,legs:W,cuff:W,hand:W,eye:0x9ad8ff});b.body.add(K.box(.22,.34,.3,W,.12,.34,0),K.box(.06,.06,.02,GOLD,-.1,.45,.155));
 for(const a of [b.aL,b.aR])a.add(K.box(.22,.1,.24,W,0,.0,0));b.head.add(K.box(.3,.16,.29,W,0,.27,-.01));b.aRf.add(K.box(.2,.03,.2,0xdcdce8,0,-.42,0));for(let i=0;i<3;i++)b.aRf.add(K.box(.18,.01,.02,0x8a8aa0,0,-.425,-.05+i*.05));g.userData.b=b;return g}};
// a gap where space was scraped away: a black seam with a pale rim, which snaps shut
function erase(K,a,b,life=.5){const g=K.group();const core=glowBox(K,.16,.5,1,0x08080c,0,0,0,.95),rim=glowBox(K,.26,.62,1.04,0xe8eeff,0,0,0,.4);rim.renderOrder=2;core.renderOrder=3;g.add(rim,core);g.position.copy(a).lerp(b,.5);g.lookAt(b);const L=a.distanceTo(b);
 K.add(g,(e)=>{const k=e.t<.08?e.t/.08:e.t>life-.15?Math.max(.01,(life-e.t)/.15):1;g.scale.set(Math.max(.01,k),Math.max(.01,k),L);return e.t<life});return g}
// Okuyasu: The Hand (the card: The Hand's right palm raised): The Hand swipes its right palm through the air - the
// enemy's shield is scraped out of existence - then a second swipe erases the space between them, the enemy is yanked
// straight into reach (the space closes) and The Hand clubs it
MV.okuyasu=(K,me,foe)=>{const ent=beside(K,me,foe,3.2),spot=beside(K,me,foe,1.15);const n=enter(K,'okuyasu',ent,spot,0,.5,22);n.full=true;let st=null;
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={aR:-.3,aRz:.3,aRf:-1.0,aL:-.3,aLz:-.3,aLf:-1.0,lean:.05,look:-.05};st=standOut(K,n,'thehand',foe,{f:dirTo(K,n,foe),fwd:.8,side:0,d:.2})});
 // a hexagon shell round the enemy, then the swipe scrapes a black stripe through it and it's gone
 const sh=K.group();for(let i=0;i<10;i++){const a=i/10*6.28;const h=new K.T.Mesh(new K.T.CylinderGeometry(.25,.25,.03,6),K.BM(0x9ad0ff,.4));h.rotation.x=Math.PI/2;h.rotation.z=a;h.position.set(Math.cos(a)*.7,1.0+Math.sin(i*1.7)*.4,Math.sin(a)*.7);h.lookAt(0,1,0);h.castShadow=false;sh.add(h)}
 K.at(.6,()=>{sh.position.copy(foe.pos);K.add(sh,(e)=>e.t<.45)});
 K.at(.75,()=>{if(!st||!st.o.parent)return;st.pose={aR:-2.4,aRz:-.6,aRf:-.2,twist:.4,lean:-.05}});
 K.at(.92,()=>{if(!st||!st.o.parent)return;st.pose={aR:-.8,aRz:.7,aRf:-.2,twist:-.5,lean:.15};const c=K.chest(foe);erase(K,c.clone().add(K.V(-.2,.9,0)),c.clone().add(K.V(.3,-.9,0)),.4);K.at(.13,()=>{if(sh.parent)sh.parent.remove(sh)});K.ring(c,0x9ad0ff,.6,.2,.6)});
 // the second swipe: space between them is scraped out and the enemy is pulled in at once
 K.at(1.25,()=>{if(!st||!st.o.parent)return;st.pose={aR:-1.57,aRz:.8,aRf:0,twist:.5}});
 K.at(1.42,()=>{if(!st||!st.o.parent)return;st.pose={aR:-1.57,aRz:-.8,aRf:0,twist:-.5,lean:.1};const a=st.o.position.clone().add(K.V(0,1.2,0)),b2=K.chest(foe);erase(K,a,b2,.35);K.impact(.06,1.2);
  const d=foe.pos.clone().sub(st.o.position).setY(0);const pull=Math.max(0,d.length()-1.0)*.5;foe.pos.addScaledVector(d.normalize(),-pull);foe.o.position.copy(foe.pos);K.flag(foe,'hold',.5);foe.vel.set(0,0,0)});
 K.at(1.6,()=>{if(!st||!st.o.parent)return;st.pose={aR:-1.0,aRz:-.4,aRf:-1.3,aL:-1.57,aLf:0,twist:-.4,lean:.2};const p=K.chest(foe);K.impact(.1,2);K.knock(foe,1.6,.3,.2);K.ring(p,WHITE,.6,.22,.8);for(let i=0;i<6;i++)spray(K,p,i%2?0x9ad0ff:WHITE,.6)});
 K.at(2.0,()=>{if(st)standIn(K,st,n,0,.25)});
 // he leaves the way he got there: The Hand scrapes away the space in front of him and he lurches across it, twice
 K.at(2.35,()=>{if(!n.o.parent)return;n.full=true;const Y=(S3.view&&S3.view.yaw!=null)?S3.view.yaw:Math.PI/4,r=K.V(Math.cos(Y),0,-Math.sin(Y));const d=n.o.position.clone().sub(me.pos).setY(0).normalize().multiplyScalar(.5).addScaledVector(r,.5).normalize();n.o.rotation.y=Math.atan2(d.x,d.z);
  for(let i=0;i<2;i++)K.at(i*.4,()=>{if(!n.o.parent)return;n.pose={aR:-1.57,aRz:.7,aRf:0,twist:.4};K.at(.12,()=>{if(!n.o.parent)return;n.pose={aR:-1.57,aRz:-.7,aRf:0,twist:-.4};const a=n.o.position.clone(),b2=a.clone().addScaledVector(d,2.6);erase(K,a.clone().add(K.V(0,1,0)),b2.clone().add(K.V(0,1,0)),.3);S3.ex.ghost(K,n,.3,.4);n.o.position.copy(b2)})});
  K.at(.9,()=>{if(n.o.parent){n.gone=true;S3.ex.ghost(K,n,.3,.4);n.o.parent.remove(n.o)}})});return 1.6};

// ======================= Koichi Hirose: Echoes Act 3 =======================
// Koichi: small, short pale blond hair, the black gakuran. Echoes Act 3: a small white humanoid Stand with green trim,
// a rounded crested head, green eyes, floating at his shoulder
F.koichi={height:1.57,build:K=>{const C=0x1e2030;const {g,b}=body(K,{top:C,top2:0x262a3a,collar:1,hip:.72,legH:.7,neck:.6,eye:0x5a6a9a,eh:.045,bw:.34});const HC=0xd8d0b8,HC2=0xc8bea0;
 const H=K.group(cap(K,HC,1.03,.27));for(let i=0;i<8;i++){const x=-.12+i*.034;H.add(strand(K,i%2?HC:HC2,[[x,.34,.1],[x*1.2,.3,.15],[x*1.3,.22,.155]],.04,.02))}for(let i=0;i<9;i++){const a=-1.5+i/8*3;H.add(strand(K,HC,[[Math.sin(a)*.15,.31,-Math.cos(a)*.1],[Math.sin(a)*.17,.16,-Math.cos(a)*.15]],.05,.03))}b.hair=H;b.head.add(H);g.userData.b=b;return g}};
F.echoes3={height:1.05,build:K=>{const W=0xeeeee8,G=0x4ab858;const {g,b}=standBody(K,{skin:W,legs:W,cuff:G,eye:0x6aff8a,hip:.5,legH:.48,neck:.42,bw:.3,bd:.2});b.body.add(K.box(.32,.04,.22,G,0,.4,0),K.box(.06,.2,.02,G,0,.25,.115),K.box(.06,.2,.02,G,0,.25,-.115));
 b.head.add(K.box(.08,.18,.25,G,0,.33,0),K.box(.3,.04,.27,G,0,.17,0));for(const f of [b.aLf,b.aRf])f.add(K.box(.15,.05,.16,G,0,-.2,0));g.userData.b=b;return g}};
// Koichi: Echoes Act 3 (the card: Act 3 floating beside Koichi, fist raised): Act 3 zips over to the enemy and drives
// its fist into it - "Three Freeze" - and the enemy becomes so heavy it sinks into the ground, cracks spreading round
// its feet; it can barely lift its arms
MV.koichi=(K,me,foe)=>{const ent=beside(K,me,foe,3.0),spot=beside(K,me,foe,1.1);const n=enter(K,'koichi',ent,spot,0,.5,24);n.full=true;let st=null;
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={aR:-1.57,aRz:0,aRf:-.1,look:.05};st=standOut(K,n,'echoes3',foe,{f:dirTo(K,n,foe),fwd:.4,side:-.35,y:.7,d:.2})});
 K.at(.75,()=>{if(!st||!st.o.parent)return;st.pinned=true;const a=st.o.position.clone(),p=foe.pos.clone().addScaledVector(dirTo(K,n,foe),-.95).add(K.V(0,.6,0));K.add(K.group(),(e)=>{if(!st.o.parent)return false;st.o.position.lerpVectors(a,p,ease(clamp01(e.t/.25)));st.o.position.y+=Math.sin(e.t*8)*.03;return e.t<1.1});st.pose={aR:-.8,aRz:.4,aRf:-1.8,twist:.5}});
 K.at(1.05,()=>{if(!st||!st.o.parent)return;st.pose={aR:-1.4,aRz:-.1,aRf:-.1,twist:-.5,lean:.25};const c=K.chest(foe);K.impact(.1,1.6);K.ring(c,0x8aff9a,.5,.2,.7);
  // three freeze: the enemy is pressed down, the ground cracks in a ring, heavy green weight-lines bear down on it
  K.flag(foe,'hold',1.2);foe.vel.set(0,0,0);K.pose(foe,{crouch:.35,lean:.3,look:.3,aR:.2,aL:.2},1.2);K.scorch(foe.pos.clone().setY(.03),.9,0x2a2418,.6);for(let i=0;i<8;i++){const a=i/8*6.28;const c2=K.box(.06,.02,.6,0x2a2418,0,0,0);c2.castShadow=false;c2.position.copy(foe.pos).add(K.V(Math.cos(a)*.6,.04,Math.sin(a)*.6));c2.rotation.y=-a+Math.PI/2;K.add(c2,(e)=>e.t<1.6)}
  for(let i=0;i<6;i++){const s=fxBox(K,.06,.6,.06,0x6ad87a,.6);const p=foe.pos.clone().add(K.V((Math.random()-.5)*.9,2.4,(Math.random()-.5)*.9));K.add(s,(e)=>{s.position.copy(p);s.position.y-=e.t*3;s.material.opacity=.6*(1-e.t/.6);return e.t<.6})}
  const y0=foe.o.position.y;K.add(K.group(),(e)=>{if(!foe.o)return false;foe.o.position.y=-Math.sin(clamp01(e.t/.2)*Math.PI/2)*.14*(e.t<1?1:Math.max(0,1-(e.t-1)/.3));return e.t<1.3});K.dust(foe.pos.clone().setY(.1),6,.22,0x8a8070,1.1)});
 K.at(1.75,()=>{if(st)standIn(K,st,n,0,.3)});S3.ex(K,n,me,2.1,'run',{pre:'thumb',speed:7});return 1.05};

// ======================= Rohan Kishibe: Heaven's Door =======================
// Rohan: spiky black hair under a jagged green headband, a pale high-collared top with green trim, dark trousers; a pen.
// Heaven's Door: a small boy in a broad-brimmed hat and long coat
F.rohan={height:1.76,build:K=>{const T=0xe8e4d4,G=0x4aa85a;const {g,b}=body(K,{top:T,top2:G,pants:0x2a2e3a,collar:1,eye:0x3a5a4a,browTilt:-.12,bw:.36});b.body.add(K.box(.37,.04,.24,G,0,.15,0),K.box(.06,.3,.012,G,0,.35,.122));
 const H=K.group(cap(K,0x1e2228,1.04,.27));for(let i=0;i<8;i++){const a=-1.4+i/7*2.8;H.add(strand(K,0x1e2228,[[Math.sin(a)*.15,.3,-Math.cos(a)*.1],[Math.sin(a)*.2,.22,-Math.cos(a)*.16],[Math.sin(a)*.22,.1,-Math.cos(a)*.18]],.05,.015))}
 for(let i=0;i<7;i++){const x=-.12+i*.04;const z=K.box(.05,.05,.03,G,x,.29+(i%2?.04:0),.14);z.rotation.z=i%2?.7:-.7;H.add(z)}H.add(K.box(.32,.035,.29,G,0,.27,0));b.hair=H;b.head.add(H);
 b.grip=K.group();b.grip.position.y=-.38;b.aRf.add(b.grip);b.grip.add(K.cyl(.018,.018,.18,0x2a2a2e,0,0,.06,6).rotateX(Math.PI/2),K.box(.03,.03,.03,GOLD,0,0,.15));g.userData.b=b;return g}};
F.heavensdoor={height:1.05,build:K=>{const W=0xf4f0e8,P=0xe89ab8;const {g,b}=standBody(K,{skin:0xf4e0d0,legs:W,cuff:P,hand:0xf4e0d0,eye:0x3a3a4a,hip:.48,legH:.46,neck:.42,bw:.28,bd:.18});b.body.add(K.box(.34,.42,.24,W,0,.22,0),K.box(.36,.08,.26,P,0,.03,0));
 b.head.add(K.box(.5,.03,.46,W,0,.31,0),K.box(.26,.12,.24,W,0,.37,0),K.box(.27,.03,.25,P,0,.32,0));g.userData.b=b;return g}};
// Rohan: Heaven's Door (the card: a face opened up into pages): Rohan sketches in the air with his pen; little Heaven's
// Door steps out and touches the enemy, and the enemy's face and chest peel open into fluttering book pages; Rohan
// writes an order on one with a flick - "you cannot move" - and the enemy stands frozen until the pages close
MV.rohan=(K,me,foe)=>{const ent=beside(K,me,foe,3.2),spot=beside(K,me,foe,1.2);const n=enter(K,'rohan',ent,spot,0,.55,20);n.full=true;let st=null;
 K.at(.55,()=>{face(n,K.chest(foe));n.pose={aR:-1.4,aRz:-.1,aRf:-.4,gx:-.3,look:.05}});K.at(.6,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.pose.aRz=-.1+Math.sin(e.t*14)*.3;n.pose.aRf=-.4+Math.cos(e.t*11)*.25;if(Math.random()<.4){const s=fxBox(K,.04,.04,.04,0x2a2a2e,.9);s.position.copy(hand(K,n,'aR',.12));K.add(s,(e2)=>{s.material.opacity=.9*(1-e2.t/.3);return e2.t<.3})}return e.t<.5}));
 K.at(.75,()=>{st=standOut(K,n,'heavensdoor',foe,{f:dirTo(K,n,foe),fwd:.5,side:-.3,y:0,d:.2});st.full=true});
 K.at(.95,()=>{if(!st||!st.o.parent)return;st.pinned=true;const a=st.o.position.clone(),p=foe.pos.clone().addScaledVector(dirTo(K,n,foe),-.6);K.add(K.group(),(e)=>{if(!st.o.parent)return false;st.o.position.lerpVectors(a,p,ease(clamp01(e.t/.3)));const w=Math.sin(e.t*18)*.5*(1-clamp01(e.t/.3));st.pose.lL=w;st.pose.lR=-w;return e.t<.9});K.at(.3,()=>{if(st.o.parent)st.pose={aR:-1.9,aRz:0,aRf:-.2}})});
 // the pages: a fan of white leaves opening out of the enemy's face and chest, fluttering
 const pg=K.group();for(let i=0;i<9;i++){const p=K.box(.26,.34,.012,i%2?0xf8f4e8:0xeee8d8,0,0,0);p.geometry.translate(.13,0,0);const r=K.group(p);r.userData.i=i;pg.add(r);for(let j=0;j<3;j++)p.add(K.box(.18,.012,.014,0x6a6a72,.13,.1-j*.08,0))}pg.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(1.3,()=>{K.flag(foe,'hold',1.3);foe.vel.set(0,0,0);K.pose(foe,{look:-.35,lean:-.15,aR:.15,aL:.15},1.3);pg.scale.setScalar(.01);K.add(pg,(e)=>{const c=K.head(foe).add(K.V(0,-.15,0)).addScaledVector(dirTo(K,n,foe),-.2);pg.position.copy(c);pg.lookAt(c.clone().addScaledVector(dirTo(K,n,foe),-1));const k=e.t<.25?ease(e.t/.25):e.t>1.05?Math.max(.01,1-(e.t-1.05)/.25):1;pg.scale.setScalar(Math.max(.01,k*1.3));
  pg.children.forEach(r=>{const i=r.userData.i;r.rotation.y=(i<4.5?-1:1)*(.3+Math.abs(i-4)*.28)*k+Math.sin(e.t*9+i)*.08;r.position.z=-i*.005});return e.t<1.3})});
 K.at(1.55,()=>{n.pose={aR:-1.57,aRz:.3,aRf:-.2,gx:-.4};K.at(.15,()=>{if(n.o.parent)n.pose={aR:-1.4,aRz:-.4,aRf:-.3,gx:-.4}});const p=K.head(foe);for(let i=0;i<6;i++){const s=fxBox(K,.05,.05,.05,0x2a2a2e,.95);s.position.copy(p).add(K.V(-.1+i*.04,-.1,0));K.add(s,(e)=>e.t<.8)}K.ring(p,0xf4e8d8,.5,.25,.6)});
 K.at(2.0,()=>{if(st)standIn(K,st,n,0,.3)});
 // he walks off still drawing in his sketchbook, not looking where he goes
 K.at(2.2,()=>{n.pose={aR:-1.1,aRz:-.2,aRf:-1.3,aL:-1.1,aLz:.3,aLf:-1.4,look:.35}});S3.ex(K,n,me,2.35,'walk',{speed:2.6,tick:(n,t)=>{n.pose.aR=-1.1;n.pose.aRf=-1.3+Math.sin(t*12)*.2;n.pose.aL=-1.1;n.pose.aLf=-1.4;n.pose.look=.35}});return 1.3};

// ======================= Jolyne Cujoh: Stone Free =======================
// Jolyne: dark hair in two buns on top with a long braid, green-dyed bangs; a green and yellow top with a web pattern,
// green trousers. Stone Free: blue with a woven string texture, goggled eyes
F.jolyne={height:1.74,build:K=>{const T=0x6ab840,T2=0xd8c83a,HJ=0x2a2a26,GH=0x3aa858;const {g,b}=body(K,{top:T,pants:0x3a6a3a,sleeve:SK,cuff:SK,eye:0x4a8a6a,bw:.35,bd:.21});b.body.add(K.box(.37,.38,.23,T,0,.3,0));for(let i=0;i<4;i++){const w=K.box(.36,.015,.012,T2,0,.18+i*.09,.118);w.rotation.z=(i%2?.3:-.3);b.body.add(w)}for(let i=0;i<3;i++)b.body.add(K.box(.015,.36,.012,T2,-.1+i*.1,.3,.118));
 const H=K.group(cap(K,HJ,1.03,.27));for(const sd of [-1,1])H.add(K.ball(.07,HJ,sd*.09,.4,-.02,1));for(let i=0;i<6;i++){const x=-.1+i*.04;H.add(strand(K,i<3?GH:HJ,[[x,.33,.1],[x*1.3,.26,.15],[x*1.4,.16,.155]],.035,.02))}
 H.add(strand(K,HJ,[[0,.3,-.12],[0,.15,-.2],[0,-.1,-.2],[0,-.4,-.17],[0,-.6,-.15]],.045,.03));b.hair=H;b.head.add(H);g.userData.b=b;return g}};
F.stonefree={height:1.85,build:K=>{const B=0x3a7ad0,B2=0x2a5aa8,S=0xa8c8f0;const {g,b}=standBody(K,{skin:B,legs:B2,cuff:S,eye:0x1a1a22,eh:.05});for(let i=0;i<3;i++)b.body.add(K.box(.47,.05,.29,S,0,.15+i*.17,0));
 for(const a of [b.aLf,b.aRf])for(let i=0;i<2;i++)a.add(K.box(.155,.05,.165,S,0,-.07-i*.16,0));b.head.add(K.box(.28,.06,.04,0x1a1a22,0,.165,.13),K.box(.3,.04,.28,S,0,.28,0));g.userData.b=b;return g}};
// a run of string: a chain of thin segments from a to b, sagging a little
function string(K,a,b,col=0xa8c8f0,sag=.15){const N=8,g=K.group();for(let i=0;i<N;i++){const s=K.box(.035,.035,1,col);s.castShadow=false;g.add(s)}const set=(a,b,k=1)=>{let p=a.clone();for(let i=0;i<N;i++){const u=(i+1)/N*k;const q=a.clone().lerp(b,u);q.y-=Math.sin(u*Math.PI)*sag;const s=g.children[i];s.position.copy(p).lerp(q,.5);s.scale.z=Math.max(.01,p.distanceTo(q));s.lookAt(q);p=q}};set(a,b,.01);g.userData.set=set;return g}
// Jolyne: Stone Free (the card: Stone Free mid-punch, strings trailing off its arms): Jolyne's arm unravels into string;
// the strings shoot out and lace a web round the enemy, pulling it tight; Stone Free rides the string in and finishes
// with a short ORA rush, then everything winds back into her arm
MV.jolyne=(K,me,foe)=>{const ent=beside(K,me,foe,3.2),spot=beside(K,me,foe,1.15);const n=enter(K,'jolyne',ent,spot,0,.5,22);n.full=true;let st=null;
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={aR:-1.57,aRz:-.05,aRf:0,aL:-.4,aLz:.3,aLf:-.9}});const strs=[];
 K.at(.6,()=>{for(let i=0;i<5;i++){const s=string(K,K.V(),K.V());strs.push(s);const off=K.V(Math.cos(i*1.26)*.45,Math.sin(i*1.26)*.55,0);K.add(s,(e)=>{if(!n.o.parent)return false;const a=hand(K,n,'aR'),b2=K.chest(foe).add(off);const k=e.t<.2?ease(e.t/.2):e.t>1.1?Math.max(.01,1-(e.t-1.1)/.25):1;s.userData.set(a,b2,k);return e.t<1.35})}});
 const web=K.group();for(let i=0;i<4;i++){const r=new K.T.Mesh(new K.T.TorusGeometry(.42+i*.06,.018,4,18),K.BM(0xa8c8f0,.9));r.rotation.x=Math.PI/2;r.position.y=.4+i*.35;r.castShadow=false;web.add(r)}
 K.at(.82,()=>{web.position.copy(foe.pos);web.scale.set(1.4,1,1.4);K.add(web,(e)=>{const k=1.4-.4*ease(clamp01(e.t/.25));web.scale.set(k,1,k);return e.t<1.1});K.flag(foe,'hold',1.0);foe.vel.set(0,0,0);K.pose(foe,{aR:.1,aRz:.25,aL:.1,aLz:-.25},1.0)});
 K.at(.9,()=>{st=standOut(K,n,'stonefree',foe,{f:dirTo(K,n,foe),fwd:.6,side:0,d:.15});st.pinned=true;const a=n.o.position.clone().add(K.V(0,.1,0)),p=foe.pos.clone().addScaledVector(dirTo(K,n,foe),-1.3);K.add(K.group(),(e)=>{if(!st.o.parent)return false;st.o.position.lerpVectors(a,p,ease(clamp01(e.t/.2)));st.o.position.y=.15;return e.t<.9})});
 K.at(1.1,()=>{if(st)rush(K,st,foe,0,.5,{ghost:0x6a9ae8,knuck:0x2a4a98,cuff:0xa8c8f0,n:6,rate:9,hits:10,ring:0xd0e4ff,spark:0xa8c8f0})});
 K.at(1.65,()=>{if(!st||!st.o.parent)return;st.pose={aR:-1.57,aRz:.05,aRf:0,twist:-.4,lean:.2};const p=K.chest(foe);K.impact(.1,2);K.knock(foe,1.4,.3,.2);K.ring(p,WHITE,.6,.2,.8)});K.at(1.9,()=>{if(st)standIn(K,st,n,0,.25)});
 // she leaves on her string: a line shoots off to the side, snaps tight, and she swings away along it
 S3.ex(K,n,me,2.2,'odm',{dist:8,h:4.5,d:.95,cable:0xa8c8f0});return 1.65};

// ======================= Noriaki Kakyoin: Hierophant Green =======================
// Kakyoin: wavy red-brown hair with one long curled lock hanging over his face, cherry earrings, a long green gakuran.
// Hierophant Green: a slim green Stand with ribbed melon-like plating, glowing eyes and long ribbon tendrils
F.kakyoin={height:1.78,build:K=>{const G=0x2a7a4a,G2=0x226a3e,HR=0xa8402a,HR2=0x8a3422;const {g,b}=body(K,{top:G,top2:G2,coat:.66,collar:1,eye:0x7a3a5a,eh:.03,bw:.36});b.body.add(K.box(.14,.4,.012,0x1e3a2a,0,.3,.122));for(let i=0;i<5;i++)b.body.add(K.box(.03,.03,.02,GOLD,0,.45-i*.09,.13));
 for(const sd of [-1,1])b.head.add(K.box(.03,.03,.03,0xd8283a,sd*.15,.08,.02),K.box(.03,.03,.03,0xd8283a,sd*.15,.04,.03));const H=K.group(cap(K,HR,1.04,.27));for(let i=0;i<10;i++){const a=-1.5+i/9*3;H.add(strand(K,i%2?HR:HR2,[[Math.sin(a)*.15,.31,-Math.cos(a)*.1],[Math.sin(a)*.2,.18,-Math.cos(a)*.16],[Math.sin(a)*.19,.06,-Math.cos(a)*.17]],.055,.025))}
 for(let i=0;i<6;i++){const x=-.11+i*.04;H.add(strand(K,HR,[[x,.34,.1],[x*1.2,.27,.15],[x*1.3,.2,.155]],.035,.02))}H.add(strand(K,HR,[[-.06,.3,.13],[-.09,.18,.17],[-.08,.04,.17],[-.04,-.04,.17],[-.03,.02,.18]],.03,.015));b.hair=H;b.head.add(H);g.userData.b=b;return g}};
F.hiero={height:1.85,build:K=>{const G=0x3ac06a,G2=0x2a8a4a;const {g,b}=standBody(K,{skin:G,legs:G,cuff:G2,eye:0xfff4a0,eh:.045,bw:.36,bd:.22});for(let i=0;i<3;i++)b.body.add(K.box(.41,.08,.258,G2,0,.15+i*.17,0));for(const a of [b.aLf,b.aRf])for(let i=0;i<2;i++)a.add(K.box(.155,.075,.165,G2,0,-.07-i*.16,0));
 for(let i=0;i<4;i++)b.head.add(K.box(.02,.3,.27,G2,-.09+i*.06,.15,0));for(const [f,sd] of [[b.aLf,-1],[b.aRf,1]])f.add(strand(K,G,[[0,-.35,0],[sd*.05,-.55,-.05],[sd*.03,-.8,-.08]],.03,.015));g.userData.b=b;return g}};
// Kakyoin: Emerald Splash (the card: a spray of green gems bursting from Hierophant Green's hands): Hierophant Green
// rises beside him and brings its hands together; green light gathers between them, then a spray of emerald shards
// bursts out in a wide fan and rains into the enemy
MV.kakyoin=(K,me,foe)=>{const ent=beside(K,me,foe,3.2),spot=beside(K,me,foe,1.15);const n=enter(K,'kakyoin',ent,spot,0,.55,20);n.full=true;let st=null;
 K.at(.55,()=>{face(n,K.chest(foe));n.pose={aR:-1.2,aRz:-.3,aRf:-1.3,aL:-.3,aLz:.2,aLf:-.8,look:.05};st=standOut(K,n,'hiero',foe,{f:dirTo(K,n,foe),fwd:.6,side:.3,y:.3,d:.3})});
 K.at(.85,()=>{if(!st||!st.o.parent)return;st.pose={aR:-1.3,aRz:-.5,aRf:-.5,aL:-1.3,aLz:.5,aLf:-.5,lean:.1}});const ball=new K.T.Mesh(new K.T.IcosahedronGeometry(.16,0),K.BM(0x6aff9a,.9));ball.castShadow=false;
 K.at(.9,()=>{if(!st)return;K.add(ball,(e)=>{if(!st.o.parent)return false;ball.position.copy(hand(K,st,'aR')).lerp(hand(K,st,'aL'),.5);ball.scale.setScalar(.5+e.t*1.5);ball.rotation.y+=.2;return e.t<.4})});
 K.lamp(0x4aff8a,(e)=>e.t<1.9&&[foe.pos.clone().add(K.V(0,1,0)),e.t<.9?0:e.t<1.4?(e.t-.9)*.5:Math.max(0,.25-(e.t-1.4)*.5)],.4);
 // the splash: chunky faceted green gems, each tumbling along its own arc into and around the enemy
 K.at(1.3,()=>{if(!st||!st.o.parent)return;st.pose={aR:-1.57,aRz:.3,aRf:0,aL:-1.57,aLz:-.3,aLf:0,lean:.15};const a=ball.position.clone();for(let i=0;i<22;i++)K.at(i*.018,()=>{const gm=new K.T.Mesh(new K.T.OctahedronGeometry(.1,0),K.M(i%3?0x3ae07a:0x9affc0));gm.castShadow=false;gm.scale.set(1,1.5,1);
  const tg=K.chest(foe).add(K.V((Math.random()-.5)*1.2,(Math.random()-.5)*1.3,(Math.random()-.5)*1.2));gm.position.copy(a);const tr=fxBox(K,.04,.04,.04,0x9affc0,.6);K.fly(gm,a,tg,.25+Math.random()*.08,.2+Math.random()*.3,()=>{K.ring(tg,0x6aff9a,.2,.12,.7);spray(K,tg,0x6aff9a,.4)});K.add(gm,()=>{gm.rotation.x+=.4;return !!gm.parent})})});
 K.at(1.58,()=>{K.impact(.1,1.8);K.knock(foe,1.0,.2);K.pose(foe,{lean:-.2,look:-.2},.4)});K.at(2.0,()=>{if(st)standIn(K,st,n,0,.3)});
 // he leaves with a flick of his long fringe, walking unhurried
 K.at(2.25,()=>{n.pose={aR:-2.0,aRz:-.4,aRf:-2.3,look:-.1}});S3.ex(K,n,me,2.65,'walk',{speed:3.2});return 1.58};

// ======================= Jean Pierre Polnareff: Silver Chariot =======================
// Polnareff: very tall straight-up white flat-top hair, heart earrings, a black sleeveless top, light trousers with a
// belt. Silver Chariot: a slim knight in silver armour, a crested helmet, a long rapier
F.polnareff={height:1.86,build:K=>{const HW=0xf2f2f4,HW2=0xdcdce4;const {g,b}=body(K,{top:0x1a1a20,pants:0x8a9ab4,sleeve:SK,cuff:SK,eye:0x3a5a9a,browTilt:-.14,bw:.4});b.body.add(K.box(.41,.38,.24,0x1a1a20,0,.32,0),K.box(.42,.05,.25,0x6a4a2a,0,.07,0),K.box(.06,.06,.02,0xc8c8d0,0,.07,.13));
 for(const sd of [-1,1])b.head.add(heart(K,0xf0c040,sd*.15,.04,.02,1.1));const H=K.group(cap(K,HW,1.04,.27));for(let i=0;i<5;i++)for(let j=0;j<4;j++)H.add(K.box(.08,.5-Math.abs(j-1.5)*.04,.07,(i+j)%2?HW:HW2,-.14+i*.07,.56,-.1+j*.065));H.add(K.box(.36,.06,.3,HW2,0,.3,0));b.hair=H;b.head.add(H);g.userData.b=b;return g}};
F.chariot={height:1.82,build:K=>{const S=0xc8ccd8,S2=0x9aa0b0;const {g,b}=standBody(K,{skin:S,legs:S2,cuff:S2,eye:0x2a2a30,eh:.02,bw:.34,bd:.22});b.body.add(K.box(.38,.44,.27,S,0,.3,0),K.box(.06,.4,.02,S2,0,.3,.14));for(const a of [b.aL,b.aR])a.add(K.box(.24,.14,.26,S2,0,.0,0));
 b.head.add(K.box(.3,.32,.29,S,0,.15,0),K.box(.22,.03,.02,0x1a1a22,0,.17,.148),K.box(.05,.18,.32,S2,0,.36,-.02));b.grip=K.group();b.grip.position.y=-.38;b.aRf.add(b.grip);b.grip.add(K.box(.18,.03,.04,S2,0,0,.0),K.box(.035,.035,1.0,0xe8ecf4,0,0,.52),K.box(.06,.06,.08,S2,0,0,-.05));g.userData.b=b;return g}};
// Polnareff: Silver Chariot (the card: Silver Chariot lunging, its rapier a silver blur): Silver Chariot steps out in a
// fencer's stance and fires a storm of lightning-fast thrusts - silver lines stabbing in from every angle - then
// flicks its rapier up in a salute
MV.polnareff=(K,me,foe)=>{const ent=beside(K,me,foe,3.2),spot=beside(K,me,foe,1.15);const n=enter(K,'polnareff',ent,spot,0,.45,24);n.full=true;let st=null;
 K.at(.45,()=>{face(n,K.chest(foe));n.pose={aR:-1.4,aRz:-.2,aRf:-.3,look:0};st=standOut(K,n,'chariot',foe,{f:dirTo(K,n,foe),fwd:.7,side:0,y:.05,d:.2})});
 K.at(.65,()=>{if(!st||!st.o.parent)return;st.pinned=true;const a=st.o.position.clone(),p=foe.pos.clone().addScaledVector(dirTo(K,n,foe),-1.35);K.add(K.group(),(e)=>{if(!st.o.parent)return false;st.o.position.lerpVectors(a,p,ease(clamp01(e.t/.2)));st.o.position.y=.05;return e.t<1.1});st.pose={aR:-1.3,aRz:-.1,aRf:-.4,gx:.1,aL:-2.4,aLz:.4,aLf:-1.2,lean:.05,crouch:.15,lL:-.4,lR:.3}});
 // the thrusts: the real arm pumps, and silver needle-streaks stab in from many angles round the enemy
 K.at(.85,()=>{if(!st)return;K.add(K.group(),(e)=>{if(!st.o.parent)return false;const k=Math.floor(e.t*18)%2;st.pose.aR=k?-1.57:-1.3;st.pose.aRf=k?0:-.5;st.pose.lean=k?.2:.05;return e.t<.7});
  for(let i=0;i<20;i++)K.at(i*.035,()=>{const tg=K.chest(foe).add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.8,(Math.random()-.5)*.4));const a=tg.clone().addScaledVector(dirTo(K,st,foe),-1.2).add(K.V((Math.random()-.5)*.7,(Math.random()-.5)*.7,(Math.random()-.5)*.7));
   const s=fxBox(K,.05,.05,1,0xf0f4ff,.85);s.position.copy(a).lerp(tg,.5);s.lookAt(tg);s.scale.z=a.distanceTo(tg);K.add(s,(e)=>{s.material.opacity=.85*(1-e.t/.12);return e.t<.12});if(i%3===0){K.ring(tg,0xe8eeff,.2,.1,.8);K.knock(foe,.12,0)}})});
 K.at(1.6,()=>{if(!st||!st.o.parent)return;st.pose={aR:-2.2,aRz:-.2,aRf:-1.6,gx:-.8,aL:-.4,lean:-.05,crouch:0,lL:0,lR:0};K.impact(.08,1.4);for(let i=0;i<6;i++)spray(K,K.chest(foe),i%2?0xe8eeff:WHITE,.5)});K.at(2.0,()=>{if(st)standIn(K,st,n,0,.25)});
 // he dashes off with a grin and a thumbs-up over his shoulder, flat-top bouncing
 S3.ex(K,n,me,2.25,'run',{pre:'thumb',speed:8});return 1.0};

// ======================= Joseph Joestar: Hermit Purple =======================
// Joseph (Stardust Crusaders): a big old man, grey beard, a brown fedora, a fitted blue-green shirt, a scarf, khaki
// trousers, gloves. Hermit Purple: thorny purple vines that pour out of his hand
F.joseph={height:1.95,build:K=>{const T=0x4a7a8a,HT=0x6a4a2a,BE=0xc8c4bc;const {g,b}=body(K,{top:T,pants:0xb8a47a,sleeve:T,cuff:T,hand:0x6a4a2a,eye:0x3a6a8a,brow:BE,bw:.44,bd:.26,mouth:0x8a6a5a});b.body.add(K.box(.45,.4,.27,T,0,.32,0),K.box(.3,.12,.28,0xd8d0b8,0,.55,0),K.box(.46,.075,.28,0x5a3a22,0,.07,0));
 b.head.add(K.box(.26,.1,.06,BE,0,.03,.12),K.box(.2,.03,.04,BE,0,.085,.14));const H=K.group(cap(K,BE,1.02,.26));H.add(K.cyl(.17,.18,.14,HT,0,.36,0,10),K.cyl(.28,.28,.03,HT,0,.29,0,12),K.cyl(.175,.175,.03,0x3a2a1a,0,.31,0,10));b.hair=H;b.head.add(H);g.userData.b=b;return g}};
// a thorny vine from a to b: a chain of purple segments with little thorns, wiggling
function vine(K,col=0x8a4ac0,N=10){const g=K.group();for(let i=0;i<N;i++){const s=K.box(.06,.06,1,col);const t=K.cone(.025,.07,0x6a2a9a,0,0,0,4);t.rotation.x=Math.PI/2;t.position.set(.04,0,.2);s.add(t);s.castShadow=false;g.add(s)}
 g.userData.set=(a,b,k,t,amp=.15)=>{let p=a.clone();const d=b.clone().sub(a);const sd=K.V(d.z,0,-d.x).normalize();for(let i=0;i<N;i++){const u=(i+1)/N*k;const q=a.clone().lerp(b,u).addScaledVector(sd,Math.sin(u*9+t*12)*amp*Math.sin(u*Math.PI)).add(K.V(0,Math.cos(u*7+t*10)*amp*.6,0));const s=g.children[i];s.position.copy(p).lerp(q,.5);s.scale.z=Math.max(.01,p.distanceTo(q));s.lookAt(q);p=q}};return g}
// Joseph: Hermit Purple (the card: purple vines streaming from Joseph's hand): Joseph thrusts out his gloved hand and
// purple thorny vines pour out of it, snake across to Jotaro and coil up his arm, crackling with Joseph's golden Hamon -
// Jotaro's fists charge up
MV.joseph=(K,me,foe)=>{S3.tj.body(K,me,[[.5,{twist:.2,lean:.05}],[.9,{twist:.2}],[1.3,{}]]);const ent=beside(K,me,foe,3.4),spot=beside(K,me,foe,1.2);const n=enter(K,'joseph',ent,spot,0,.5,20);n.full=true;
 K.at(.5,()=>{face(n,K.chest(me));n.pose={aR:-1.57,aRz:-.05,aRf:0,aL:-.4,aLz:.3,aLf:-.6,lean:.05}});const vs=[];
 K.at(.6,()=>{for(let i=0;i<3;i++){const v=vine(K);vs.push(v);K.add(v,(e)=>{if(!n.o.parent)return false;const a=hand(K,n,'aR'),b2=K.hand(me,'aR').add(K.V(0,i*.15,0));const k=e.t<.3?ease(e.t/.3):e.t>1.2?Math.max(.01,1-(e.t-1.2)/.25):1;v.userData.set(a,b2,k,e.t+i,.12);return e.t<1.45})}});
 // the vines coil round Jotaro's arm: rings of purple and golden ripples of Hamon running up them
 K.at(.9,()=>{const R=K.group();for(let i=0;i<4;i++){const r=new K.T.Mesh(new K.T.TorusGeometry(.12,.03,4,10),K.M(0x8a4ac0));r.castShadow=false;R.add(r)}K.add(R,(e)=>{me.o.updateMatrixWorld(true);const fa=me.b.aRf||me.b.aR;R.children.forEach((r,i)=>{r.position.copy(fa.localToWorld(K.V(0,-.05-i*.08,0)));r.lookAt(fa.localToWorld(K.V(0,-1,0)));r.rotation.z+=e.t*3});return e.t<.9});
  K.add(K.group(),(e)=>{if(Math.random()<.5){const p=K.hand(me,'aR').add(K.V((Math.random()-.5)*.3,Math.random()*.4,(Math.random()-.5)*.3));S3.ed.zap(K,p,.2,1,Math.random()<.5?0xffd860:0xfff0a0,.1)}return e.t<.8});K.aura(me,.7,.25,0xffd860,0xfff4c8);K.pose(me,{aR:-.6,aRz:.1,aRf:-1.6},.8)});
 // "nigerundayo!": he turns and runs for it, arms flailing
 S3.ex(K,n,me,1.7,'run',{speed:10,lean:.3,tick:(n,t)=>{n.pose.aR=-2.6+Math.sin(t*22)*.4;n.pose.aL=-2.6-Math.sin(t*22)*.4;n.pose.aRz=-.5;n.pose.aLz=.5}});return .9};

// ======================= Muhammad Avdol: Magician's Red =======================
// Avdol: dark skin, his hair in thick braids gathered under a headband, a long dark-red robe with a wide sash, bead
// necklaces. Magician's Red: a muscular fiery Stand with the head of a bird of prey, beak and feathered crest
F.avdol={height:1.88,build:K=>{const SKA=0x6a4228,R=0x8a2a22,R2=0x6a2018,HB=0x1e1a18;const {g,b}=body(K,{top:R,top2:R2,coat:.8,skin:SKA,pants:R2,eye:0x2a1a12,brow:HB,bw:.42,bd:.26,mouth:0x5a3020});S3.jj.coatTails(K,b,R,R2,.85,.25);b.body.add(K.box(.44,.08,.27,0xd8b050,0,.1,0));for(let i=0;i<7;i++)b.body.add(K.box(.04,.04,.03,[0xd8b050,0xe8e0c8,0x3a8a8a][i%3],-.12+i*.04,.52-Math.sin(i/6*Math.PI)*.08,.13));
 const H=K.group(cap(K,HB,1.03,.27));H.add(K.box(.31,.06,.29,0xd8b050,0,.25,0));for(let i=0;i<9;i++){const a=-1.5+i/8*3;H.add(strand(K,HB,[[Math.sin(a)*.15,.27,-Math.cos(a)*.11],[Math.sin(a)*.2,.15,-Math.cos(a)*.2],[Math.sin(a)*.2,-.05,-Math.cos(a)*.24]],.04,.035))}b.hair=H;b.head.add(H);g.userData.b=b;return g}};
F.magred={height:2.0,build:K=>{const R=0xd8502a,R2=0xb83a1e,O=0xffa040;const {g,b}=standBody(K,{skin:R,legs:R2,cuff:O,eye:0xfff070,eh:.035,bw:.44,bd:.26});b.body.add(K.box(.5,.08,.3,O,0,.08,0),K.box(.2,.14,.02,R2,-.11,.46,.15),K.box(.2,.14,.02,R2,.11,.46,.15));
 b.head.add(K.cone(.07,.24,0xe8c050,0,.12,.22,4).rotateX(Math.PI/2),K.box(.3,.18,.28,R,0,.22,0));for(let i=0;i<5;i++){const c=K.cone(.05,.3,i%2?O:R2,0,.32,-.06-i*.05,4);c.rotation.x=-1.0-i*.15;b.head.add(c)}g.userData.b=b;return g}};
// Avdol: Magician's Red (the card: Magician's Red spreading its fiery arms): Magician's Red rises over Avdol with a
// screech; it spreads its arms and throws out ropes of fire - Red Bind - that lash round the enemy and burn
MV.avdol=(K,me,foe)=>{const ent=beside(K,me,foe,3.2),spot=beside(K,me,foe,1.2);const n=enter(K,'avdol',ent,spot,0,.55,20);n.full=true;let st=null;
 K.at(.55,()=>{face(n,K.chest(foe));n.pose={aR:-1.57,aRz:-.1,aRf:-.6,aL:-1.57,aLz:.1,aLf:-.6,look:.05};st=standOut(K,n,'magred',foe,{f:dirTo(K,n,foe),fwd:.6,side:.1,y:.3,d:.3});S3.jw.burnAt(K,n.o.position.clone().setY(.05),.3,1.4)});
 K.at(.85,()=>{if(!st||!st.o.parent)return;st.pose={aR:-.5,aRz:1.2,aRf:-.4,aL:-.5,aLz:-1.2,aLf:-.4,look:-.3,lean:-.1};K.add(K.group(),(e)=>{if(!st.o.parent)return false;if(Math.random()<.6){const p=st.o.position.clone().add(K.V((Math.random()-.5)*.6,.5+Math.random()*1.4,(Math.random()-.5)*.4));const s=fxBox(K,.08,.08,.08,Math.random()<.5?0xff8a2a:0xffd060,.9);s.position.copy(p);K.add(s,(e2)=>{s.position.y+=.02;s.material.opacity=.9*(1-e2.t/.4);return e2.t<.4})}return e.t<1.1})});
 // Red Bind: flaming ropes - chains of flame tongues - from its hands to the enemy, then coiling round it
 K.lamp(0xff7a2a,(e)=>e.t<2.2&&[foe.pos.clone().add(K.V(0,1,0)),e.t<1.1?0:e.t<1.5?(e.t-1.1)*1.5:Math.max(0,.6-(e.t-1.5)*.8)],.6);
 K.at(1.15,()=>{if(!st||!st.o.parent)return;st.pose={aR:-1.57,aRz:.4,aRf:0,aL:-1.57,aLz:-.4,aLf:0,lean:.15};for(const arm of ['aR','aL']){const N=9,ts=[];for(let i=0;i<N;i++){const t=flame(K,.45);t.castShadow=false;ts.push(t);K.add(t,()=>!!t.parent)}
   K.add(K.group(),(e)=>{if(!st.o.parent){ts.forEach(t=>t.parent&&t.parent.remove(t));return false}const a=hand(K,st,arm),b2=K.chest(foe);const k=ease(clamp01(e.t/.25));ts.forEach((t,i)=>{const u=(i+1)/N;let p;if(e.t<.35){p=a.clone().lerp(b2,u*k);p.y+=Math.sin(u*Math.PI)*.4}else{const an=u*Math.PI*4+e.t*6+(arm==='aL'?Math.PI:0);p=foe.pos.clone().add(K.V(Math.cos(an)*.45,.3+u*1.2,Math.sin(an)*.45))}t.position.copy(p);t.rotation.y=e.t*8+i;t.scale.setScalar(.8+Math.sin(e.t*20+i)*.2)});
    if(e.t>=1.0){ts.forEach(t=>t.parent&&t.parent.remove(t));return false}return true})}});
 K.at(1.5,()=>{K.flag(foe,'hold',.6);foe.vel.set(0,0,0);K.pose(foe,{aR:.1,aRz:.2,aL:.1,aLz:-.2,lean:-.1},.6);K.impact(.08,1.4);S3.jw.burnAt(K,foe.pos.clone().setY(.03),.5,1.2);for(let i=0;i<6;i++)spray(K,K.chest(foe),i%2?0xff8a2a:0xffd060,.6)});
 K.at(2.15,()=>{K.knock(foe,.8,.2);if(st)standIn(K,st,n,0,.3)});
 // he bows, fist in palm, and walks off through a curtain of heat shimmer
 S3.ex(K,n,me,2.5,'walk',{pre:'bow',speed:3});return 1.5};
// Crossfire Hurricane (the card: a blazing ankh of fire): Avdol steps up and Magician's Red crosses its arms, then flings
// them open - burning ankhs, one after another, spin through the air and explode on the enemy
function ankh(K){const g=K.group();const parts=[[.07,.5,0,-.05],[.36,.07,0,.12],[.07,.07,-.08,.32],[.07,.07,.08,.32],[.07,.1,-.12,.24],[.07,.1,.12,.24],[.07,.08,0,.38]];
 parts.forEach(([w,h,x,y])=>{const m=K.box(w,h,.07,0xffa030);m.material=K.BM(0xffa030,.95);m.position.set(x,y,0);m.castShadow=false;g.add(m)});for(let i=0;i<6;i++){const t=flame(K,.28);t.castShadow=false;t.position.set((Math.random()-.5)*.2,-.2+i*.1,0);g.add(t)}return g}
MV.crossfire_hurricane=(K,me,foe)=>{const ent=beside(K,me,foe,3.2),spot=beside(K,me,foe,1.2);const n=enter(K,'avdol',ent,spot,0,.5,20);n.full=true;let st=null;
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={aR:-1.4,aRz:-.6,aRf:-1.2,aL:-1.4,aLz:.6,aLf:-1.2};st=standOut(K,n,'magred',foe,{f:dirTo(K,n,foe),fwd:.6,side:.1,y:.3,d:.25})});
 K.at(.75,()=>{if(!st||!st.o.parent)return;st.pose={aR:-1.3,aRz:-.8,aRf:-1.3,aL:-1.3,aLz:.8,aLf:-1.3,lean:.05}});
 K.lamp(0xff8a2a,(e)=>e.t<2&&[foe.pos.clone().add(K.V(0,1,0)),e.t<1?0:e.t<1.3?(e.t-1)*2:Math.max(0,.6-(e.t-1.3)*.8)],.6);
 K.at(1.0,()=>{if(!st||!st.o.parent)return;st.pose={aR:-1.4,aRz:.9,aRf:-.2,aL:-1.4,aLz:-.9,aLf:-.2,lean:.15};for(let i=0;i<3;i++)K.at(i*.12,()=>{if(!st.o.parent)return;const a=st.o.position.clone().add(K.V(0,1.3,0)),tg=K.chest(foe).add(K.V((i-1)*.3,(i-1)*.15,0));const an=ankh(K);an.scale.setScalar(1.5);an.position.copy(a);
  K.fly(an,a,tg,.35,.4,()=>{K.impact(.06,1.2);K.ring(tg,0xffa040,.6,.25,.7);S3.jw.burnAt(K,foe.pos.clone().setY(.03),.45,1.2);for(let j=0;j<5;j++)spray(K,tg,j%2?0xff7a1a:0xffd060,.7);K.knock(foe,.5,.1)});K.add(an,(e)=>{an.lookAt(K.cam?K.cam.position:an.position.clone().add(K.V(1,0,1)));an.rotation.z=e.t*8;return !!an.parent})})});
 K.at(1.85,()=>{if(st)standIn(K,st,n,0,.3)});S3.ex(K,n,me,2.15,'walk',{pre:'bow',speed:3});return 1.35};

// ======================= Iggy: The Fool =======================
// Iggy: a small black-and-white Boston Terrier with a scruffy look. The Fool: a Stand of grey sand - a beast's mask with
// a crest of feathers, forelegs, and wheels behind
F.iggy={height:.45,build:K=>{const B=0x1e1e22,W=0xeeeee8;const g=K.group();const b={};const bd=K.group();bd.position.y=.24;g.add(bd);bd.add(K.box(.2,.18,.42,B,0,0,0),K.box(.18,.12,.2,W,0,-.04,.1));const hd=K.group();hd.position.set(0,.1,.24);bd.add(hd);
 hd.add(K.box(.2,.17,.17,B,0,0,0),K.box(.1,.08,.08,W,0,-.04,.1),K.box(.05,.04,.03,0x101010,0,-.01,.14),K.box(.06,.06,.06,W,0,.04,.07));for(const sd of [-1,1])hd.add(K.box(.06,.11,.03,B,sd*.07,.12,-.02),K.box(.035,.035,.02,0x3a2a1a,sd*.05,.03,.087));
 const legs=[];for(const [x,z] of [[-.07,.14],[.07,.14],[-.07,-.15],[.07,-.15]]){const l=K.group();l.position.set(x,-.07,z);l.add(K.box(.05,.17,.05,z>0?W:B,0,-.085,0));bd.add(l);legs.push(l)}bd.add(K.box(.04,.04,.08,B,0,.06,-.24));b.body=bd;b.head=hd;b.legs=legs;g.userData.b=b;return g}};
F.thefool={height:1.4,build:K=>{const S=0x8a8274,S2=0x6a6458,MK=0xb4ac9c;const g=K.group();const b={};const bd=K.group();bd.position.y=.7;g.add(bd);bd.add(K.box(.5,.5,.9,S,0,0,0),K.box(.4,.3,.5,S2,0,.3,.1));const hd=K.group();hd.position.set(0,.4,.5);bd.add(hd);
 hd.add(K.box(.36,.38,.3,MK,0,0,0),K.box(.3,.06,.04,0x2a2a2a,0,.04,.16),K.box(.24,.08,.2,MK,0,-.12,.18));for(let i=0;i<7;i++){const f=K.box(.06,.34,.03,i%2?0xd8d0c0:S2,-.18+i*.06,.3,-.05);f.rotation.z=(i-3)*.12;hd.add(f)}
 for(const sd of [-1,1]){bd.add(K.box(.12,.6,.14,S2,sd*.2,-.4,.35));const w=K.cyl(.22,.22,.1,0x4a463e,sd*.3,-.5,-.35,10);w.rotation.z=Math.PI/2;bd.add(w)}b.body=bd;b.head=hd;g.userData.b=b;return g}};
// Iggy: The Fool (the card: The Fool's sand body rearing up): Iggy trots in beside Jotaro, sneers, and The Fool rises out
// of a whirl of sand in front of them both; it spreads into a curved sand wall that takes the next blow and crumbles
MV.iggy=(K,me,foe)=>{const f=fwd(K,me),ent=beside(K,me,foe,3.0),spot=beside(K,me,foe,.9);const n=enter(K,'iggy',ent,spot,0,.45,24);let fool=null;
 K.at(.45,()=>{face(n,K.chest(foe))});K.at(.5,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.b.head.rotation.x=Math.sin(e.t*16)*.08;n.b.body.position.y=.24-Math.abs(Math.sin(e.t*16))*.01;return e.t<.4}));
 K.at(.6,()=>{const p=me.pos.clone().addScaledVector(f,.9);fool=spawn(K,'thefool',p.clone().add(K.V(0,-1.2,0)),1);fool.o.scale.setScalar(1.35);fool.o.rotation.y=Math.atan2(f.x,f.z);const a=fool.o.position.clone();K.add(K.group(),(e)=>{if(!fool.o.parent)return false;fool.o.position.lerpVectors(a,p,ease(clamp01(e.t/.35)));return e.t<.4});
  for(let i=0;i<14;i++){const s=fxBox(K,.08,.08,.08,i%2?0x9a9282:0xb4ac9c,.9);const an=Math.random()*6.28;K.add(s,(e)=>{const r=.6+e.t*.6;s.position.copy(p).add(K.V(Math.cos(an+e.t*8)*r,.1+e.t*1.4,Math.sin(an+e.t*8)*r));s.material.opacity=.9*(1-e.t/.6);return e.t<.6})}});
 // the wall: The Fool spreads into a curved shield of sand between them and the enemy
 const wall=K.group();for(let i=0;i<9;i++)for(let j=0;j<6;j++){const s=K.box(.3,.3,.2,(i+j)%2?0x9a9282:0x8a8274,(i-4)*.28,.15+j*.3,-Math.abs(i-4)*.1);s.castShadow=false;wall.add(s)}
 K.at(1.05,()=>{if(fool&&fool.o.parent){const p=fool.o.position.clone();fool.o.parent.remove(fool.o);wall.position.copy(p);wall.rotation.y=Math.atan2(f.x,f.z);wall.scale.set(1,.01,1);K.add(wall,(e)=>{wall.scale.y=Math.max(.01,e.t<.25?ease(e.t/.25):1);if(e.t>1.0)wall.children.forEach((s,i)=>{s.position.y-=.03*(1+i%3);s.scale.setScalar(Math.max(.01,s.scale.x-.04))});return e.t<1.5});K.dust(p.clone().setY(.1),5,.25,0xa89c84,1)}});
 K.at(1.4,()=>{K.aura(me,.4,.2,0xc8bca4,0xf0e8d8)});
 // he leaves the way he gets around: The Fool spreads sand wings under him and he glides off
 K.at(2.2,()=>{if(!n.o.parent)return;const wg=K.group();for(const sd of [-1,1])for(let i=0;i<3;i++){const w=K.box(.6-i*.12,.04,.22,0x9a9282,sd*(.35+i*.1),.35,-.05-i*.12);w.rotation.z=sd*.25;wg.add(w)}n.o.add(wg);wg.traverse(m=>{if(m.isMesh)m.castShadow=false});
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;wg.children.forEach((w,i)=>w.rotation.z=(w.position.x>0?1:-1)*(.25+Math.sin(e.t*10)*.2));return true})});S3.ex(K,n,me,2.35,'fly',{h:3.5,dist:7,d:1.3,pose:{}});return 1.1};

// ======================= Shigekiyo "Shigechi" Yangu: Harvest =======================
// Shigechi: a round, heavy boy with a big bald dome of a head, a black gakuran buttoned tight. Harvest: a swarm of tiny
// Stands, each a little striped body with a round head, two feelers and needle-pointed arms (not bees)
F.shigechi={height:1.66,build:K=>{const C=0x1e2030;const {g,b}=body(K,{top:C,top2:0x262a3a,collar:1,hip:.74,legH:.7,neck:.62,eye:0x2a2a2a,eh:.03,bw:.5,bd:.36});b.body.add(K.box(.56,.46,.4,C,0,.25,0));for(let i=0;i<4;i++)b.body.add(K.box(.03,.03,.02,GOLD,0,.42-i*.1,.205));
 b.head.add(K.ball(.19,SK,0,.24,0,1),K.box(.04,.04,.02,0x2a2a2a,-.05,.17,.15),K.box(.04,.04,.02,0x2a2a2a,.05,.17,.15));b.head.add(K.box(.08,.04,.02,0x2a2a2a,0,.31,.16));g.userData.b=b;return g}};
function harvestOne(K){const g=K.group();const Y=0xf0d040,P=0xf07ab0,B=0x1e1e22;g.add(K.box(.1,.12,.08,Y,0,.12,0),K.box(.105,.03,.085,B,0,.1,0),K.box(.105,.03,.085,P,0,.15,0),K.box(.09,.08,.08,Y,0,.22,0),K.box(.03,.03,.02,B,-.02,.23,.04),K.box(.03,.03,.02,B,.02,.23,.04));
 for(const sd of [-1,1]){const f=K.box(.012,.08,.012,B,sd*.03,.3,0);f.rotation.z=-sd*.4;g.add(f);const a=K.box(.025,.1,.025,Y,sd*.07,.1,.02);a.rotation.z=sd*.3;g.add(a);g.add(K.box(.025,.06,.025,B,sd*.03,.03,0))}g.traverse(m=>{if(m.isMesh)m.castShadow=false});g.scale.setScalar(1.5);return g}
// Shigechi: Harvest (the card: a swarm of little Harvests): Shigechi grins and points; a swarm of tiny Harvests pours out
// round his feet, scurries across the ground and swarms the enemy, jabbing it with their needle arms over and over;
// then they scurry back with a coin each for him
MV.harvest=(K,me,foe)=>{const ent=beside(K,me,foe,3.2),spot=beside(K,me,foe,1.25);const n=enter(K,'shigechi',ent,spot,0,.55,18);n.full=true;
 K.at(.55,()=>{face(n,K.chest(foe));n.pose={aR:-1.57,aRz:-.05,aRf:0,look:.05}});const H=[];
 K.at(.65,()=>{const o=n.o.position.clone();for(let i=0;i<22;i++){const h=harvestOne(K);const p0=o.clone().add(K.V((Math.random()-.5)*.8,0,(Math.random()-.5)*.8));h.position.copy(p0);H.push(h);const ph=Math.random()*6.28,an=Math.random()*6.28,r=.35+Math.random()*.35,hy=.2+Math.random()*1.2;
  K.add(h,(e)=>{const fp=foe.pos.clone();let p;if(e.t<.45){p=p0.clone().lerp(fp.clone().add(K.V(Math.cos(an)*r,0,Math.sin(an)*r)),ease(e.t/.45))}else if(e.t<1.25){p=fp.clone().add(K.V(Math.cos(an+e.t*3)*r*.8,Math.min(hy,(e.t-.45)*4),Math.sin(an+e.t*3)*r*.8))}else{const k=ease(clamp01((e.t-1.25)/.45));p=fp.clone().add(K.V(Math.cos(an)*r,0,Math.sin(an)*r)).lerp(n.o.position.clone(),k);p.y=Math.max(0,hy*(1-k*2))}
   h.position.copy(p);h.position.y+=Math.abs(Math.sin(e.t*30+ph))*.03;const tg=e.t<1.25?fp:n.o.position;h.rotation.y=Math.atan2(tg.x-p.x,tg.z-p.z);if(e.t>.45&&e.t<1.25)h.children[13]&&(h.children[13].rotation.x=Math.sin(e.t*30+ph)*.8);return e.t<1.7})}});
 for(let i=0;i<5;i++)K.at(1.15+i*.14,()=>{const p=K.chest(foe).add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.8,(Math.random()-.5)*.5));K.ring(p,0xf0d040,.25,.12,.7);spray(K,p,0xf07ab0,.4);K.knock(foe,.1,0);if(!i)K.impact(.05,1)});
 K.at(1.95,()=>{n.pose={aR:-2.4,aRz:-.4,aRf:-.3,aL:-2.4,aLz:.4,aLf:-.3,look:-.15};sparkle(K,nChest(K,n),0xf0d040,6,.4,.5)});
 // he leaves riding on a carpet of Harvests that carry him off
 K.at(2.3,()=>{if(!n.o.parent)return;const cr=K.group();for(let i=0;i<14;i++){const h=harvestOne(K);h.position.set((Math.random()-.5)*.7,-.02,(Math.random()-.5)*.6);cr.add(h)}n.o.add(cr);n.pose={...REST,crouch:.05,aR:-.3,aL:-.3}});
 S3.ex(K,n,me,2.4,'walk',{speed:5,tick:(n,t)=>{n.o.position.y=.32+Math.abs(Math.sin(t*25))*.02}});return 1.15};

// ======================= Yukako Yamagishi: Love Deluxe =======================
// Yukako: very long straight black hair to her knees, a pale school uniform with a navy collar and skirt. Love Deluxe:
// her own hair, which she can stretch and control
F.yukako={height:1.7,build:K=>{const HB=0x18181e,HB2=0x24242c;const {g,b}=body(K,{top:0xe0e4ea,pants:SK,sleeve:0xe0e4ea,cuff:0xe0e4ea,shoe:0x2a2a30,eye:0x5a3a5a,eh:.04,bw:.33,bd:.21,hip:.8,legH:.76,neck:.66});b.body.add(K.box(.35,.12,.23,0x2a3060,0,.48,-.01),K.box(.08,.1,.02,0xd8283a,0,.4,.118));
 const sk=K.box(.4,.3,.27,0x2a3060,0,-.06,0);b.body.add(sk);for(const k of ['lLk','lRk'])if(b[k])b[k].add(K.box(.14,.14,.16,0x2a2a30,0,-.6,0));
 const H=K.group(cap(K,HB,1.04,.27));for(let i=0;i<8;i++){const x=-.13+i*.037;H.add(strand(K,i%2?HB:HB2,[[x,.34,.1],[x*1.2,.28,.15],[x*1.3,.18,.155]],.035,.02))}
 const long=K.group();for(let i=0;i<11;i++){const a=-1.5+i/10*3;long.add(strand(K,i%2?HB:HB2,[[Math.sin(a)*.15,.3,-Math.cos(a)*.1],[Math.sin(a)*.19,.1,-Math.cos(a)*.17],[Math.sin(a)*.2,-.4,-Math.cos(a)*.2],[Math.sin(a)*.19,-.9,-Math.cos(a)*.2],[Math.sin(a)*.17,-1.15,-Math.cos(a)*.19]],.055,.03))}H.add(long);b.long=long;b.hair=H;b.head.add(H);g.userData.b=b;return g}};
// Yukako: Love Deluxe (the card: Yukako's hair whipping out like living ropes): she glares, her long hair lifts off her
// back and shoots across the stage in thick black ropes that coil round the enemy's arms and legs and squeeze, then
// whip back to her
MV.yukako=(K,me,foe)=>{const ent=beside(K,me,foe,3.2),spot=beside(K,me,foe,1.2);const n=enter(K,'yukako',ent,spot,0,.5,20);n.full=true;
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={aR:-.3,aRz:.3,aRf:-.3,aL:-.3,aLz:-.3,aLf:-.3,look:.12,lean:.05}});const ropes=[];
 K.at(.65,()=>{if(!n.o.parent)return;for(let i=0;i<6;i++){const N=10,g=K.group();for(let j=0;j<N;j++){const s=K.box(.08-j*.004,.08-j*.004,1,j%2?0x18181e:0x24242c);s.castShadow=false;g.add(s)}ropes.push(g);
  K.add(g,(e)=>{if(!n.o.parent)return false;n.o.updateMatrixWorld(true);const a=n.b.head.localToWorld(K.V((i-2.5)*.05,.1,-.2));const k=e.t<.3?ease(e.t/.3):e.t>1.15?Math.max(.01,1-(e.t-1.15)/.25):1;let p=a.clone();
   for(let j=0;j<N;j++){const u=(j+1)/N;let q;const out=a.clone().lerp(K.chest(foe),u*Math.min(1,k*1.2));out.y+=Math.sin(u*Math.PI)*.5*(1-u)+Math.sin(u*8+e.t*10+i)*.08;if(e.t>.3&&u>.6){const an=u*14+i*1.05+e.t*2;const ww=(u-.6)/.4;q=out.lerp(foe.pos.clone().add(K.V(Math.cos(an)*.32,.2+((i%3)*.45)+ww*.3,Math.sin(an)*.32)),ww)}else q=out;
    const s=g.children[j];s.position.copy(p).lerp(q,.5);s.scale.z=Math.max(.01,p.distanceTo(q)*k);s.lookAt(q);p=q}return e.t<1.4})}if(n.b.long)n.b.long.visible=false});
 K.at(.95,()=>{K.flag(foe,'hold',.8);foe.vel.set(0,0,0);K.pose(foe,{aR:.05,aRz:.15,aL:.05,aLz:-.15,crouch:.05,look:-.1},.8)});K.at(1.2,()=>{K.impact(.06,1.2);K.knock(foe,.3,0);K.pose(foe,{lean:-.15,look:-.3},.3)});
 K.at(2.05,()=>{if(n.o.parent&&n.b.long)n.b.long.visible=true});
 // she tosses her hair over her shoulder and walks off without looking back
 S3.ex(K,n,me,2.1,'walk',{pre:'hips',speed:3.2});return 1.2};

S3.meta=Object.assign(S3.meta||{},{josuke:{d:.85,len:2.4},okuyasu:{d:1.6,len:2.4},koichi:{d:1.05,len:2.1},rohan:{d:1.3,len:2.3},jolyne:{d:1.65,len:2.2},kakyoin:{d:1.58,len:2.5},polnareff:{d:1.0,len:2.2},joseph:{d:.9,len:1.8},avdol:{d:1.5,len:2.4},
 crossfire_hurricane:{d:1.35,len:2.1},iggy:{d:1.1,len:2.3},harvest:{d:1.15,len:2.4},yukako:{d:1.2,len:2.1}});
S3.jjf={vine,string,erase,ankh,heart};
})();
