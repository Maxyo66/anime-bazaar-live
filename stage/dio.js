// DIO (JoJo's Bizarre Adventure: Stardust Crusaders), Jotaro's story boss, his Stand The World, and his ground: a
// night street in Cairo near his mansion.
// Look (anime): tall, pale, blond hair to the shoulders swept back with loose bangs, amber eyes; a short yellow jacket
// with the sleeves cut high, a tight black top with green heart pieces, a headband with green hearts, yellow trousers
// with heart-shaped knee guards, brown boots. The World: a powerful golden Stand with dark trim, a helmet-like head with
// a plate over its mouth and pipes running back from its head, hearts on its knees and hands. ZA WARUDO stops time: a
// soft sepia-gold wash; no text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.jj||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fr||!S3.jw)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,spawn,face,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;
const {streaks,REST}=S3.dk;const {after,sparkle,person,cap,healGlow}=S3.sai;const {glowBox}=S3.jw;
const {standOut,standIn,standGlow,rush,timeStop,spotBy,hold}=S3.jj;const {heart}=S3.jjf||{};
const SK=0xf6e8dc,HB=0xf0d060,HB2=0xd8b440,JK=0xe8c030,JK2=0xc8a020,BLK=0x16161c,GRN=0x3aa85a,BOOT=0x6a4022,WHITE=0xffffff;
const TW=0xe8c040,TW2=0xb8902a,TWD=0x2a2a30;
const hrt=(K,col,x,y,z,s)=>heart?heart(K,col,x,y,z,s):K.box(.05*s,.05*s,.012,col,x,y,z);

// ---------- DIO ----------
F.dio={height:1.95,build:K=>{const {g,b}=person(K,{top:BLK,pants:JK,sleeve:JK,cuff:BOOT,hand:SK,skin:SK,shoe:BOOT,hip:.92,legH:.88,neck:.74,eye:0xd89a2a,eh:.03,brow:HB2,browTilt:-.18,mouth:0x7a4a5a,mw:.06,bw:.4,bd:.24});
 // the black top, bare between the open jacket; the cropped yellow jacket with high-cut sleeves; green hearts
 b.body.add(K.box(.41,.5,.245,BLK,0,.3,0),K.box(.13,.42,.255,JK,-.15,.32,0),K.box(.13,.42,.255,JK,.15,.32,0),K.box(.43,.14,.26,JK,0,.6,-.01),K.box(.12,.06,.03,JK2,-.12,.58,.13),K.box(.12,.06,.03,JK2,.12,.58,.13));
 b.body.add(hrt(K,GRN,0,.47,.13,1.3),hrt(K,GRN,0,.04,.13,1.1),K.box(.42,.05,.25,BOOT,0,.06,0));for(const a of [b.aL,b.aR])a.add(K.box(.2,.18,.21,JK,0,-.02,0));
 for(const k of ['lLk','lRk'])if(b[k]){b[k].add(K.box(.16,.18,.03,GRN,0,-.04,.095),K.box(.17,.3,.18,BOOT,0,-.27,0))}
 // blond hair: a full crown swept back, loose bangs falling over the brow, the back to the shoulders; a heart headband
 const H=K.group(cap(K,HB,1.05,.27));for(let i=0;i<8;i++){const x=-.13+i*.037;H.add(strand(K,i%2?HB:HB2,[[x,.34,.08],[x*1.4,.3,.15],[x*1.6,.2,.16],[x*1.5,.1,.15]],.04,.018))}
 for(let i=0;i<12;i++){const a=-1.65+i/11*3.3;H.add(strand(K,i%2?HB:HB2,[[Math.sin(a)*.15,.32,-Math.cos(a)*.1],[Math.sin(a)*.2,.2,-Math.cos(a)*.18],[Math.sin(a)*.22,0,-Math.cos(a)*.2],[Math.sin(a)*.2,-.15,-Math.cos(a)*.18]],.055,.025))}
 H.add(K.box(.32,.04,.29,GRN,0,.26,0),hrt(K,0x4ac86a,0,.27,.15,1.2));b.hair=H;b.head.add(H);g.userData.b=b;return g}};

// ---------- The World ----------
F.theworld={height:2.1,build:K=>{const {g,b}=person(K,{top:TW,pants:TW,sleeve:TW,cuff:TWD,hand:TW,skin:TW,shoe:TW2,hip:1.0,legH:.96,neck:.8,eye:0x2ad8c0,eh:.03,brow:TW2,browTilt:-.2,mouth:TW2,mw:.02,bw:.46,bd:.27});
 b.body.add(K.box(.5,.34,.3,TW,0,.42,0),K.box(.2,.12,.02,TW2,-.11,.47,.155),K.box(.2,.12,.02,TW2,.11,.47,.155));for(let i=0;i<3;i++)b.body.add(K.box(.2,.06,.02,TW2,0,.27-i*.08,.14));b.body.add(K.box(.47,.08,.29,TWD,0,.07,0),hrt(K,TWD,0,.07,.15,1.4));
 for(const a of [b.aL,b.aR])a.add(K.box(.24,.1,.26,TW2,0,.02,0),K.box(.06,.12,.27,TWD,0,.0,0));for(const f of [b.aLf,b.aRf])f.add(K.box(.16,.07,.17,TWD,0,-.26,0),hrt(K,TWD,0,-.38,.085,1));
 for(const k of ['lLk','lRk'])if(b[k])b[k].add(hrt(K,TWD,0,-.04,.1,1.6),K.box(.17,.05,.19,TW2,0,-.12,0));
 // the helmet head: a smooth crown, a plate over its mouth, a dark band across the eyes, pipes running back
 b.head.add(K.box(.3,.2,.29,TW,0,.24,-.01),K.box(.29,.08,.03,TWD,0,.17,.135),K.box(.2,.09,.03,TW2,0,.06,.14));for(const sd of [-1,1]){b.head.add(K.cyl(.03,.03,.32,TW2,sd*.07,.3,-.22,6).rotateX(-1.25));b.head.add(K.box(.04,.2,.04,TWD,sd*.155,.18,0))}
 g.userData.b=b;return g}};

// ---------- shared ----------
const ZW={col:0xd8c890,lamp:0xa89868,shell:0xd8cca4};
// a throwing knife, chunky enough to read: a silver blade with a dark grip, point along +z
function knife(K){const g=K.group(K.box(.05,.02,.34,0xe8ecf4,0,0,.12),K.box(.04,.02,.1,0xd8dce8,0,0,.32),K.box(.12,.03,.03,0x8a8a92,0,0,-.06),K.box(.04,.04,.14,0x3a2a22,0,0,-.14));g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
// the road roller: a yellow steamroller, cab and engine, the big steel drum in front
function roller(K){const g=K.group();const Y=0xe8b820,Y2=0xc89a18;g.add(K.box(1.8,1.1,2.2,Y,0,1.1,-.5),K.box(1.6,1.0,1.2,Y2,0,2.1,-.9),K.box(1.4,.8,.04,0x8ab8d8,0,2.1,-.28),K.box(1.9,.1,1.4,0x2a2a2e,0,2.65,-.9));
 const dr=K.cyl(.75,.75,1.9,0x8a8a92,0,.75,1.25,14);dr.rotation.z=Math.PI/2;g.add(dr,K.box(1.9,.35,.3,Y,0,1.55,.95));for(const sd of [-1,1]){const w=K.cyl(.62,.62,.35,0x2a2a2e,sd*.95,.62,-1.1,12);w.rotation.z=Math.PI/2;g.add(w)}g.add(K.cyl(.1,.1,.9,0x3a3a40,.5,3.0,-1.2,6));return g}

// ---------- DIO's moves ----------
// The World: MUDA Rush (the card: The World's golden fists in a blur): DIO stands back with his arms folded; The World
// rises out of him and unleashes a golden storm of fists, finishing with a big straight punch
MV.dio_muda=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,1.9);K.at(0,()=>S3.dn&&S3.dn.runTo&&S3.dn.runTo(K,me,spotBy(K,me,foe,2.3),0,.3,1.7));K.hop(me,home,1.6,.3,.3);
 swing(K,me,[[0,REST],[.3,{aR:-1.3,aRz:-.7,aRf:-1.7,aL:-1.3,aLz:.7,aLf:-1.7,look:-.15,lean:-.05}],[1.5,{aR:-1.3,aRz:-.7,aRf:-1.7,aL:-1.3,aLz:.7,aLf:-1.7,look:-.15}],[1.7,REST]],{hold:.05,rate:22});
 const n=standOut(K,me,'theworld',foe,{fwd:1.1,side:.25,d:.2});K.at(.32,()=>{if(!n.o.parent)return;n.pinned=true;const a=n.o.position.clone(),p=foe.pos.clone().addScaledVector(f,-1.35);K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.position.lerpVectors(a,p,ease(clamp01(e.t/.12)));n.o.position.y=.15;return e.t<1.2})});
 rush(K,n,foe,.4,.8,{ghost:0xf4d868,knuck:0x9a7420,cuff:TWD,n:8,rate:9,hits:12,ring:0xfff0b0,spark:0xffe080});K.at(1.22,()=>{n.pose={aR:-1.57,aRz:.05,aRf:0,aL:-.6,aLz:-.3,aLf:-1.3,twist:-.5,lean:.22}});
 K.at(1.26,()=>{const p=K.chest(foe);K.impact(.12,2.2);K.knock(foe,1.6,.4,.3);K.ring(p,0xfff0b0,.7,.25,.8);streaks(K,p,f,6,0xfff0c0,1.2)});standIn(K,n,me,1.5,.25);return .5};

// Throwing Knives (the card: knives fanned between DIO's fingers): DIO fans knives between his fingers, stops time, and
// in the stillness throws them - they hang in the air in a ring round the enemy, points in; time starts and they all
// strike at once
MV.dio_knives=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,2.4);const fan=K.group();for(let i=0;i<4;i++){const k=knife(K);k.rotation.y=(i-1.5)*.25;k.position.x=(i-1.5)*.03;fan.add(k)}
 swing(K,me,[[0,REST],[.25,{aR:-1.2,aRz:-.6,aRf:-1.8,look:-.05,twist:.3}],[.7,{aR:-1.2,aRz:-.6,aRf:-1.8,twist:.4}],[.95,{aR:-1.5,aRz:.4,aRf:-.1,twist:-.4,lean:.12},'out'],[1.4,{aR:-2.0,aRz:-.3,aRf:-1.0,aL:-2.0,aLz:.3,aLf:-1.0,look:-.2}],[2.0,REST]],{hold:.05,rate:24});
 K.at(.25,()=>{if(me.o!==o0)return;K.add(fan,(e)=>{if(me.o!==o0)return false;fan.position.copy(K.hand(me,'aR'));fan.lookAt(fan.position.clone().addScaledVector(f,1).add(K.V(0,.6,0)));return e.t<.7})});
 timeStop(K,me,foe,.55,1.45,ZW);
 const ks=[];K.at(.95,()=>{for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const c=K.chest(foe),p=c.clone().add(K.V(Math.cos(a)*1.1,Math.sin(a)*.8+.1,Math.sin(a)*.4)).addScaledVector(f,-.4*Math.abs(Math.cos(a)));const k=knife(K);k.scale.setScalar(1.6);const a0=K.hand(me,'aR');k.position.copy(a0);ks.push([k,p]);
  K.add(k,(e)=>{if(e.t<.25){k.position.lerpVectors(a0,p,ease(e.t/.25));k.lookAt(c)}else if(e.t<1.05){k.position.copy(p);k.lookAt(K.chest(foe))}else{const kk=clamp01((e.t-1.05)/.1);k.position.lerpVectors(p,K.chest(foe),kk);if(kk>=1)return false}return true})}});
 K.at(2.05,()=>{const p=K.chest(foe);K.impact(.12,2);K.knock(foe,1.2,.2,.2);for(let i=0;i<8;i++)spray(K,p,i%2?0xe8ecf4:0xd8283a,.6);K.ring(p,WHITE,.6,.25,.8)});return 2.05};

// the roller blows apart once The World is done with it: a fireball of flame tongues and black smoke, the yellow body
// panels, the drum and the cab glass flung out on real arcs, bouncing once and burning where they land
function rollerBoom(K,rr){const p=rr.position.clone().add(K.V(0,1.1,0));rr.parent&&rr.parent.remove(rr);K.impact(.26,4.2);
 if(S3.shn&&S3.shn.blast)S3.shn.blast(K,p,2.4,{smoke:0x2a2624,ring:0xffa040});if(S3.jw&&S3.jw.burnAt)S3.jw.burnAt(K,p.clone().setY(.03),1.8,2.2);
 K.lamp(0xff7a2a,(e)=>e.t<1.4&&[p.clone().add(K.V(0,.8,0)),Math.max(0,.7-e.t*.5)],.7);K.flatRing(p.clone().setY(.08),0xffb060,3,.5,.6);
 const parts=[[.7,.5,.08,0xe8b820],[.6,.4,.08,0xc89a18],[.8,.3,.08,0xe8b820],[.5,.5,.5,0xc89a18],[.6,.08,.5,0x2a2a2e],[.5,.4,.04,0x8ab8d8],[.4,.3,.08,0xe8b820],[.3,.3,.3,0x3a3a40],[.7,.12,.12,0x5a5a62],[.45,.45,.08,0xe8b820]];
 parts.forEach(([w,h,d,c],i)=>{const m=K.box(w,h,d,c,0,0,0);m.position.copy(p).add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.4,(Math.random()-.5)*.6));const a=i/parts.length*6.28+Math.random()*.4,sp=2.5+Math.random()*2.5;const v=K.V(Math.cos(a)*sp,4+Math.random()*3,Math.sin(a)*sp);const w0=K.V(Math.random()*8-4,Math.random()*8-4,Math.random()*8-4);let bounced=false;
  K.add(m,(e,dt)=>{v.y-=12*dt;m.position.addScaledVector(v,dt);m.rotation.x+=w0.x*dt;m.rotation.y+=w0.y*dt;m.rotation.z+=w0.z*dt;const fl=Math.min(w,h,d)/2+.02;if(m.position.y<fl){m.position.y=fl;if(!bounced&&v.y<-2){bounced=true;v.y*=-.3;v.x*=.5;v.z*=.5;w0.multiplyScalar(.4)}else{v.set(0,0,0);w0.set(0,0,0)}}
   if(e.t>1.6){if(!m.userData.own){m.material=m.material.clone();m.material.transparent=true;m.userData.own=1}m.material.opacity=Math.max(0,1-(e.t-1.6)/.6)}return e.t<2.2})});
 // the drum rolls off on its own
 const dr=K.cyl(.55,.55,1.6,0x6a6a72,0,0,0,12);dr.rotation.z=Math.PI/2;dr.position.copy(p).setY(.6);const dv=K.V(Math.random()-.5,0,Math.random()-.5).normalize().multiplyScalar(2.2);let dy=3.5;
 K.add(dr,(e,dt)=>{dy-=12*dt;dr.position.addScaledVector(dv,dt);dr.position.y+=dy*dt;if(dr.position.y<.55){dr.position.y=.55;dy=Math.abs(dy)>2?-dy*.25:0}dv.multiplyScalar(1-dt*.8);dr.rotation.x+=dv.length()*dt/.55;if(e.t>1.8){if(!dr.userData.own){dr.material=dr.material.clone();dr.material.transparent=true;dr.userData.own=1}dr.material.opacity=Math.max(0,1-(e.t-1.8)/.5)}return e.t<2.3});
 for(let i=0;i<10;i++)K.at(i*.03,()=>K.dust(p.clone().add(K.V((Math.random()-.5)*2,-.8,(Math.random()-.5)*2)),3,.4,0x3a3430,1.4))}
// Road Roller (the card: a road roller dropping out of the sky): time stops; DIO leaps high into the air and comes
// down out of the sky riding a road roller, slams it onto the enemy, and pounds it with The World's fists from on top
// before leaping clear as time starts again
MV.dio_roadroller=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,3.4);K.flag(me,'touch',3.4);timeStop(K,me,foe,.2,3.0,{...ZW,shellEnd:.7});
 // the leap up: a crouch, then straight up off the top of the stage
 swing(K,me,[[0,REST],[.3,{crouch:.3,lean:.2,aR:.4,aL:.4}],[.45,{crouch:0,lean:-.1,aR:-2.6,aRz:-.3,aL:-2.6,aLz:.3}],[1.0,{aR:-2.6,aL:-2.6}],[1.3,{aR:-1.6,aRz:-.5,aRf:-.3,aL:-1.6,aLz:.5,aLf:-.3,crouch:.25,lean:.3}],[2.6,{aR:-1.6,aRz:-.5,aL:-1.6,aLz:.5,crouch:.25,lean:.3}],[3.0,REST]],{hold:.05,rate:22});
 const top=foe.pos.clone().add(K.V(0,1.8,0));const rr=roller(K);rr.scale.setScalar(.95);rr.traverse(m=>{if(m.isMesh)m.castShadow=true});const sky=foe.pos.clone().add(K.V(0,11,0)).addScaledVector(f,-1);
 K.add(K.group(),(e)=>{if(me.o!==o0&&e.t>3.2)return false;let p;if(e.t<.4)return true;if(e.t<.8){p=home.clone().lerp(sky,ease((e.t-.4)/.4));p.y=home.y+(sky.y-home.y)*ease((e.t-.4)/.4)}else if(e.t<1.25){p=sky.clone().lerp(top.clone().add(K.V(0,.75,0)),ease((e.t-.8)/.45))}else if(e.t<2.75){p=top.clone().add(K.V(0,.75+Math.abs(Math.sin(e.t*12))*.05,0))}
  else{const k=clamp01((e.t-2.75)/.45);p=top.clone().add(K.V(0,.75,0)).lerp(home,ease(k));p.y+=Math.sin(k*Math.PI)*1.5}me.pos.copy(p);me.vel.set(0,0,0);me.o.position.copy(p);if(e.t>=3.2){me.pos.copy(home);return false}return true});
 // the roller: appears over DIO's head at the top of the leap and comes down with him onto the enemy
 K.at(.75,()=>{rr.position.copy(sky).add(K.V(0,-1.2,0));rr.rotation.set(.4,Math.atan2(f.x,f.z),0);K.add(rr,(e)=>{if(e.t<.5){const k=ease(e.t/.5);rr.position.lerpVectors(sky.clone().add(K.V(0,-1.2,0)),foe.pos.clone().add(K.V(0,-.4,0)),k);rr.rotation.x=.4*(1-k)}else if(e.t<2.1){rr.position.copy(foe.pos).add(K.V(0,-.4-Math.min(.25,(e.t-.5)*.4),0));rr.position.y+=Math.sin(e.t*40)*.02*(e.t>.8?1:0)}
  else{if(!rr.userData.boom){rr.userData.boom=1;rollerBoom(K,rr)}return false}return true})});
 K.at(1.25,()=>{K.impact(.2,3.6);{const hid=[];foe.o.traverse(m=>{if(m.isMesh&&m.visible){m.visible=false;hid.push(m)}});K.at(1.6,()=>hid.forEach(m=>m.visible=true))}K.flag(foe,'hold',1.8);K.pose(foe,{crouch:.5,lean:.4},1.8);for(let i=0;i<10;i++)K.at(i*.02,()=>K.dust(foe.pos.clone().add(K.V((Math.random()-.5)*2,.1,(Math.random()-.5)*2)),2,.3,0x9a8a70,1.2));K.flatRing(foe.pos.clone().setY(.08),0xd8c890,2.5,.4,.6);K.scorch(foe.pos.clone().setY(.03),1.6)});
 // MUDA MUDA: The World pounds the roller from on top
 K.at(1.35,()=>{const sd=K.V(f.z,0,-f.x),spot=top.clone().add(K.V(0,.6,0)).addScaledVector(f,1.25).addScaledVector(sd,.35);const n=standOut(K,me,'theworld',null,{to:spot,d:.15});n.noFace=true;n.o.rotation.y=Math.atan2(f.x,f.z);n.pinned=true;n.o.position.copy(spot);
  // DIO pounds the roller himself on his side of it, out of step with The World's fists beside him
  K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=Math.floor(e.t*12+.5)%2;Object.assign(me.pose,{aR:k?-1.9:-1.0,aRz:-.3,aRf:k?-.1:-1.3,aL:k?-1.0:-1.9,aLz:.3,aLf:k?-1.3:-.1,lean:.5,crouch:.25});return e.t<1.25});
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=Math.floor(e.t*14)%2;n.pose={aR:k?-2.0:-1.1,aRz:-.2,aRf:k?0:-1.4,aL:k?-1.1:-2.0,aLz:.2,aLf:k?-1.4:0,lean:.6,crouch:.1};if(Math.random()<.35){const who=Math.random()<.5?n:me,p=K.hand(who,(Math.random()<.5)?'aR':'aL');p.y=Math.min(p.y,top.y+.45);K.ring(p,0xfff0b0,.22,.1,.6)}return e.t<1.3});standIn(K,n,me,1.35,.2)});
 K.at(2.9,()=>{K.knock(foe,2.2,.6,.5);for(let i=0;i<8;i++)spray(K,K.chest(foe),i%2?0xe8b820:0x8a8a92,.8)});return 2.9};

// Vampiric Drain (the card: DIO's hand gripping a head): DIO steps in and clamps his hand over the enemy's head; his
// fingers sink in and red veins of blood draw up his arm into him; he lets go, flushed and restored
MV.dio_blood=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,2.2);S3.dn.runTo(K,me,spotBy(K,me,foe,1.0),0,.3,2.0);K.hop(me,home,1.85,.3,.3);
 swing(K,me,[[0,REST],[.3,{aR:-1.9,aRz:-.1,aRf:-.4,look:-.05,lean:.1}],[.45,{aR:-1.85,aRz:-.05,aRf:-.5,lean:.12}],[1.5,{aR:-1.85,aRz:-.05,aRf:-.5,lean:.12,look:-.2}],[1.75,REST]],{hold:.05,rate:24});
 K.at(.45,()=>{K.flag(foe,'hold',1.2);foe.vel.set(0,0,0);K.pose(foe,{look:-.4,lean:-.15,aR:-.6,aRz:.3,aRf:-1.2,aL:-.6,aLz:-.3,aLf:-1.2},1.2)});
 K.at(.5,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.8){const a=K.head(foe),b=K.chest(me);const s=fxBox(K,.06,.06,.06,Math.random()<.6?0xc81a2a:0x8a0e1a,.95);K.add(s,(e2)=>{const k=clamp01(e2.t/.35);s.position.lerpVectors(a,b,k);s.position.y+=Math.sin(k*Math.PI)*.15;return k<1})}return e.t<1.0}));
 K.lamp(0xc81a2a,(e)=>e.t<1.8&&[K.chest(me),e.t<.5?0:e.t<1.2?(e.t-.5)*.5:Math.max(0,.35-(e.t-1.2)*.6)],.4);K.at(1.4,()=>{if(me.o===o0){healGlow(K,me,0xff6a7a,0,.6);K.aura(me,.6,.3,0xc81a2a,0xffb0b8)}});return .5};

// ZA WARUDO (story hook): DIO flings his arms wide; time stops across the whole stage and The World pounds the frozen
// enemy before time runs again
S3.hooks=S3.hooks||{};S3.hooks.zawarudo=(K,me,foe)=>{if(!me||!me.b)return;const o0=me.o,f=fwd(K,me);hold(K,me,2.6);
 swing(K,me,[[0,REST],[.3,{aR:-.4,aRz:1.3,aRf:-.3,aL:-.4,aLz:-1.3,aLf:-.3,look:-.25,lean:-.12}],[2.1,{aR:-.4,aRz:1.3,aRf:-.3,aL:-.4,aLz:-1.3,aLf:-.3,look:-.25}],[2.4,REST]],{hold:.05,rate:20});
 const n=standOut(K,me,'theworld',foe,{fwd:.4,side:.25,y:.3,d:.3});standGlow(K,n,0xffe080,2.4);K.at(.3,()=>{n.pose={aR:-.3,aRz:1.3,aRf:-.6,aL:-.3,aLz:-1.3,aLf:-.6,lean:-.18,look:-.2}});
 timeStop(K,me,foe,.4,2.2,ZW);K.at(.9,()=>{if(!n.o.parent)return;n.pinned=true;const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.position.lerpVectors(a,foe.pos.clone().addScaledVector(f,-1.35).setY(.15),ease(clamp01(e.t/.3)));return e.t<1.3})});
 rush(K,n,foe,1.25,.8,{ghost:0xf4d868,knuck:0x9a7420,cuff:TWD,n:8,rate:9,hits:4,ring:0xfff0b0,spark:0xffe080});K.at(2.5,()=>{K.impact(.14,2.4);K.knock(foe,1.4,.3,.3)});standIn(K,n,me,2.2,.25)};
MV.zawarudo=(K,me,foe)=>{S3.hooks.zawarudo(K,me,foe);return 2.5};

// win: DIO's signature pose - he turns side-on, leans back, one hand spread over his face and the other flung out
S3.wins=S3.wins||{};S3.wins.dio=(K,me)=>{const o0=me.o;K.pose(me,{aR:-2.2,aRz:-.4,aRf:-2.3,aL:-.8,aLz:-1.0,aLf:-.4,twist:.45,lean:-.18,look:-.25});
 const n=standOut(K,me,'theworld',null,{fwd:-.55,side:-.2,y:.35,d:.5});n.noFace=true;n.o.rotation.y=me.o.rotation.y;K.at(.5,()=>{n.pose={aR:-1.4,aRz:-.75,aRf:-1.6,aL:-1.4,aLz:.75,aLf:-1.6,look:-.1,lean:-.05}});standGlow(K,n,0xffe080,3)};

// ---------- ground: a night street in Cairo ----------
// sandy paving under a deep blue night; old stone houses three storeys tall on both sides with arched windows, wooden
// mashrabiya balconies, lit windows and shuttered shops at street level; flat roofs with water tanks and laundry lines;
// palms, a lamp post every few metres; minarets and domes behind, and the tall dark bulk of DIO's mansion at the end of
// the street; a few stalls and crates
G.cairo=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x141a30);K.sun(0xc8d0f0,.7,[-4,10,-3]);K.hemi(0x7a82a8,0x3a3226,.95);
 const far=new T.Mesh(new T.PlaneGeometry(120,120),K.M(0x5a4e3e));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);
 K.world(K.box(26,.3,30,0x8a7a62,-4,-.15,0));
 // paving: worn sandstone slabs of a few shades (one scatter), a stone gutter
 {const c=[];for(let x=-14;x<6;x+=.9)for(let z=-14;z<14;z+=.9){if(r()<.12)continue;c.push([.86,.04,.86,[0x9a8a70,0x8e7e66,0xa8987c,0x84765e][Math.floor(r()*4)],x+(r()-.5)*.05,.02,z+(r()-.5)*.05])}K.scatter(c)}
 K.world(K.box(.4,.08,28,0x6a5e4c,-5.6,.04,0));
 // houses: a row along the far side (-x) and a few on the near side further back
 const SAND=[0xb89c74,0xa88c66,0xc4a880,0x9c8462],WIN=0xffd890;
 const house=(x,z,w,d,h,col,ry=0)=>{const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;K.world(g);g.add(K.box(d,h,w,col,0,h/2,0),K.box(d+.2,.2,w+.2,col-0x101010,0,h+.1,0));
  const fl=Math.floor(h/3.1);for(let f=0;f<fl;f++)for(let i=0;i<Math.floor(w/2.2);i++){const zz=-w/2+1.1+i*2.2,yy=f*3.1+1.6;const lit=r()<.45;g.add(K.box(.06,1.3,.8,f===0&&i%2?0x4a3a2a:(lit?0x2a2418:0x1a1a24),d/2+.02,yy,zz));if(lit&&f>0)g.add(glowBox(K,.03,1.1,.62,WIN,d/2+.05,yy-.05,zz,.85));
   g.add(K.box(.08,.4,.9,col-0x0c0c0c,d/2+.03,yy+.78,zz));if(f>0&&r()<.3){g.add(K.box(.7,1.5,1.2,0x6a4a2a,d/2+.36,yy,zz));for(let k=0;k<4;k++)g.add(K.box(.72,.05,1.22,0x4a3220,d/2+.36,yy-.6+k*.4,zz))}}
  // roof clutter: a water tank, a laundry line, a parapet
  g.add(K.cyl(.5,.5,1.0,0x7a7a80,0,h+.7,w*.25,10));if(r()<.6){g.add(K.box(.04,.04,w*.6,0x3a3a3a,-d*.2,h+1.2,0));for(let i=0;i<4;i++)g.add(K.box(.02,.5,.4,[0xd8d0c0,0xa83a2a,0x3a6aa8,0xe8c050][i%4],-d*.2,h+.95,-w*.25+i*w*.15))}return g};
 for(let i=0;i<5;i++)house(-8.8,-12+i*5.6,5.2,4,6.2+Math.floor(r()*3)*3.1,SAND[i%4]);
 for(let i=0;i<3;i++)house(-14.8,-10+i*7,6.6,5,12+Math.floor(r()*2)*3.1,SAND[(i+2)%4]);
 house(2,-15.5,6,4,9.3,SAND[1],Math.PI/2);house(-4,-17.5,6,4,12.4,SAND[2],Math.PI/2);
 // DIO's mansion at the end of the street: a tall dark block with a tower, narrow lit windows
 {const g=K.group();g.position.set(-20,0,-22);K.world(g);g.add(K.box(12,16,14,0x2a2430,0,8,0),K.box(4,24,4,0x221e28,-3,12,-3),K.cone(3,4,0x1a1620,-3,26,-3,4));for(let i=0;i<6;i++)for(let j=0;j<4;j++)g.add(glowBox(K,.05,1.4,.5,r()<.3?0xffb860:0x1a1820,6.03,3+j*3.4,-5+i*2,.85))}
 // minarets and domes behind
 for(const [x,z,h] of [[-26,4,22],[-24,-8,18],[-30,14,20]]){K.world(K.cyl(.9,1.1,h,0xc8b088,x,h/2,z,8));K.world(K.cyl(1.4,1.4,.4,0xb89c74,x,h*.72,z,8));K.world(K.cone(.9,2.4,0xb89c74,x,h+1.2,z,8))}
 for(const [x,z,rr] of [[-22,10,4],[-28,-2,5]]){K.world(K.box(rr*2,rr*1.2,rr*2,0xb89c74,x,rr*.6,z));const d=K.ball(rr*.9,0xa89070,x,rr*1.2,z,1);d.scale.y=.8;K.world(d)}
 // palms: segmented trunks leaning a little, a crown of drooping fronds
 const palm=(x,z,h)=>{const g=K.group();g.position.set(x,0,z);K.world(g);for(let i=0;i<8;i++)g.add(K.cyl(.2-i*.01,.22-i*.01,h/8,i%2?0x6a5438:0x7a6242,i*.03,h/16+i*h/8,0,7));for(let i=0;i<8;i++){const a=i/8*6.28;const fr=K.box(.3,.06,2.2,i%2?0x2e5a2a:0x3a6a32,.24+Math.cos(a)*1.0,h+.1,Math.sin(a)*1.0);fr.rotation.y=-a+Math.PI/2;fr.rotation.x=.45;g.add(fr)}};
 palm(-6.6,-9,7);palm(-6.4,6,6.5);palm(3.5,-11,7.5);palm(-13,-1,8);
 // street lamps (~5 m) with warm globes and their pools of light
 for(const z of [-10,-3,4,11]){const g=K.group();g.position.set(-5.4,0,z);K.world(g);g.add(K.cyl(.08,.12,5,0x2a2a30,0,2.5,0,8),K.box(.9,.06,.06,0x2a2a30,.4,4.9,0),glowBox(K,.32,.36,.32,0xffd890,.8,4.65,0,.95));const pool=new T.Mesh(new T.CircleGeometry(2.2,16),K.BM(0xffd890,.08));pool.rotation.x=-Math.PI/2;pool.position.set(.8,.07,0);g.add(pool)}
 // a market stall with an awning, crates and baskets, a parked limousine
 {const g=K.group();g.position.set(-6.8,0,1.4);K.world(g);g.add(K.box(1.2,.9,2.4,0x6a4a2a,0,.45,0),K.box(1.6,.06,2.8,0xa83a2a,.2,2.2,0));for(let i=0;i<4;i++)g.add(K.box(.06,2.2,.06,0x5a3a22,(i%2?.8:-.6),1.1,(i<2?-1.3:1.3)));for(let i=0;i<6;i++)g.add(K.box(.3,.2,.3,[0xe8a030,0xd84a2a,0x8ab83a][i%3],-.2+(i%2)*.3,1.0,-.9+i*.36))}
 for(const [x,z] of [[-7,8.5],[-7.3,9.2],[-6.6,9.4]])K.world(K.box(.6,.6,.6,0x8a6a42,x,.3,z));
 {const g=K.group();g.position.set(-6.9,0,-5.6);K.world(g);/* the senator's limousine DIO takes: six metres long, black, chrome strip, whitewall tyres, a pennant on each wing */
  g.add(K.box(1.8,.62,6.2,0x16161c,0,.68,0),K.box(1.74,.2,1.7,0x1c1c24,0,1.05,2.1),K.box(1.74,.18,1.1,0x1c1c24,0,1.04,-2.5),K.box(1.56,.56,3.1,0x222a34,0,1.3,-.35),K.box(1.52,.08,2.9,0x16161c,0,1.6,-.35),K.box(1.84,.05,6.24,0xb8bcc4,0,.74,0),K.box(1.2,.34,.06,0xc8ccd4,0,.8,3.12),K.box(1.86,.16,.16,0xc8ccd4,0,.48,3.14),K.box(1.86,.16,.16,0xc8ccd4,0,.48,-3.14));
  for(const z of [-1.3,-.35,.6])g.add(K.box(1.6,.5,.07,0x16161c,0,1.3,z));for(const s of [-1,1])g.add(glowBox(K,.26,.2,.05,0xffe8b0,s*.72,.82,3.13,.95),K.cyl(.012,.012,.4,0xc8ccd4,s*.8,1.3,2.8,5),K.box(.02,.14,.24,s>0?0xb83a3a:0x3a5ab8,s*.8,1.44,2.68));
  for(const [x,z] of [[-.86,2],[.86,2],[-.86,-2],[.86,-2]]){const w=K.cyl(.36,.36,.22,0x141416,x,.36,z,16),ww=K.cyl(.25,.25,.235,0xd8d4c8,x,.36,z,16),h=K.cyl(.13,.13,.25,0x9a9ea6,x,.36,z,12);for(const q of [w,ww,h])q.rotation.z=Math.PI/2;g.add(w,ww,h)}}
 // stars and a crescent moon
 {const geo=new T.BoxGeometry(.18,.18,.18),m=new T.InstancedMesh(geo,K.BM(0xe8ecff,.8),90),o=new T.Object3D();for(let i=0;i<90;i++){const a=-Math.PI*.9+r()*Math.PI*.9;o.position.set(Math.cos(a)*55-6,24+r()*22,Math.sin(a)*55);o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.castShadow=false;K.world(m)}
 {const mo=K.group();mo.position.set(-40,34,-30);K.world(mo);mo.add(glowBox(K,3,3,.3,0xf4f0d8,0,0,0,.95));const sh=K.box(3,3,.32,0x141a30,.9,.4,.05);mo.add(sh);mo.lookAt(0,0,0)}};
S3.groundFor=Object.assign(S3.groundFor||{},{'DIO':'cairo'});

S3.meta=Object.assign(S3.meta||{},{dio_muda:{d:.5,len:1.9},dio_knives:{d:2.05,len:2.4},dio_roadroller:{d:2.9,len:3.4,k:'big'},dio_blood:{d:.5,len:2.2},zawarudo:{d:2.5,len:2.6,k:'big'}});
})();
