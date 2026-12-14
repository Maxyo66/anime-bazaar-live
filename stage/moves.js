// Staged card moves for the pixel diorama fights. One function per card id: (K, me, foe, o) => seconds until the hit
// lands (damage numbers wait for it). Every move is its own animation (Max 2026-12-07: never reuse or recolour), drawn
// from the researched notes of the 2D card animations in index.html. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3)return;const MV=S3.moves;
// ---------- helpers ----------
const fwd=(K,f,d,y=0)=>f.pos.clone().add(K.V(0,y,K.toward(f)*d));
const side=(K,f,x,d=0,y=0)=>f.pos.clone().add(K.V(x,y,K.toward(f)*d));
// a friend figure who walks/runs in for one card, then leaves (built fresh, removed when done)
function summon(K,fig,pos,faceZ){const o=S3.figs[fig].build(K);o.userData.fighter=1;o.userData.h=S3.figs[fig].height;o.traverse(m=>{if(m.isMesh){m.castShadow=true}});o.position.copy(pos);o.rotation.y=faceZ>0?0:Math.PI;const b=o.userData.b;return {o,b,h:S3.figs[fig].height}}
function legs(b,t,amt){if(b.lL){b.lL.rotation.x=Math.sin(t*16)*.7*amt;b.lR.rotation.x=-Math.sin(t*16)*.7*amt}if(b.legs)b.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*16+(i%2?Math.PI:0)+(i>1?1:0))*.7*amt)}
const lerp=(a,b,k)=>a+(b-a)*k,clamp01=k=>Math.max(0,Math.min(1,k)),ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
function jag(K,from,to,col,w=.05){const T=K.T,d=from.distanceTo(to),m=new T.Mesh(new T.BoxGeometry(w,w,d),K.BM(col));m.position.lerpVectors(from,to,.5);m.lookAt(to);return m}
// Infinity blocks projectiles a little short of Gojo while it is up
const stopShort=(K,f,from,to)=>K.blocked(f)?to.clone().sub(from).setLength(Math.max(.1,from.distanceTo(to)-.7)).add(from):to;

// =================== Satoru Gojo ===================
// Infinity: rock chunks hurled at Gojo slow down the closer they get and stop dead against a faint rippling shell, hang,
// then drop. Gojo keeps Infinity up for a while, so later hits stop short too.
MV.infinity=(K,me,foe)=>{K.flag(me,'infinity',9);K.pose(me,{aL:-.5},.8);
 for(let i=0;i<3;i++){const r=K.box(.28+Math.random()*.18,.22+Math.random()*.15,.3,0x8a7d62);const from=foe.pos.clone().add(K.V((i-1)*.9,1.4+i*.3,0)),to=K.chest(me).add(K.V((i-1)*.45,(i-1)*.25,K.toward(me)*.8));
  r.position.copy(from);let st=0,t0=0,v=K.V();K.add(r,(e,dt)=>{if(st===0){const k=clamp01((e.t-i*.15)/.9);const s=1-Math.pow(1-k,4);r.position.lerpVectors(from,to,s);r.rotation.x+=dt*(1-s)*8;
    if(k>=1){st=1;t0=e.t;K.ring(to.clone().add(K.V(0,0,-K.toward(me)*.08)),0x9fd8ff,.9,.5,.5)}}
   else if(st===1){if(e.t-t0>.55){st=2}}else{v.y-=9.8*dt;r.position.addScaledVector(v,dt);if(r.position.y<.15){r.position.y=.15;return e.t-t0<2.2}}return true})}
 return 0};
// Gojo's hand signs (researched: JJK anime; his Domain Expansion seal is the right hand raised in front of his face with
// the middle finger hooked over the index finger, both pointing up; Blue and Red form at his raised fingertips; for
// Hollow Purple, Blue sits in one hand and Red in the other, arms apart, then he brings them together in front of him
// and fires). fingers(me,mode,dur): 'point' = index and middle together, 'cross' = crossed seal.
const fingers=(K,me,mode,dur)=>{const f=me.b.fR;if(!f)return;f.visible=true;const [a,b]=f.children;a.rotation.z=mode==='cross'?-.35:0;b.rotation.z=mode==='cross'?.35:0;a.position.x=mode==='cross'?.0:-.025;b.position.x=mode==='cross'?.0:.025;b.position.z=mode==='cross'?.05:.02;const o0=me.o;K.at(dur,()=>{if(me.o===o0)f.visible=false})};
const SEAL={aR:-1.45,aRz:.1,aRf:-1.6,aL:.1,look:.05,twist:.5};
// Lapse: Blue: a blue sphere of attraction swells over Gojo's raised hand, pulling rubble into an orbit, and is thrown at
// the enemy, dragging them toward it before it implodes.
MV.blue=(K,me,foe)=>{S3.tj.body(K,me,[[.3,{lean:-.08,twist:.3,lL:.18,lR:-.12}],[.85,{lean:-.12,twist:.4,crouch:.05,lL:.22,lR:-.15}],[1.0,{lean:.14,twist:-.2,crouch:.08,lL:-.12,lR:.2}],[1.45,{lean:.05,twist:-.05}],[1.8,{}]]);K.pose(me,{aR:-2.6,aRf:-.2},1.1);fingers(K,me,'point',1.1);const o=K.glow(.05,0x2f6dff),core=K.glow(.03,0x0b1a55);o.add(core);let st=0,from;
 const rocks=[];for(let i=0;i<10;i++){const r=K.box(.1+Math.random()*.1,.1,.12,0x8a7d62);r.userData.a=Math.random()*6.28;r.userData.d=1.2+Math.random();K.s.fxRoot.add(r);rocks.push(r)}
 K.add(o,(e,dt)=>{if(st===0){o.position.copy(K.hand(me)).add(K.V(0,.4,0));o.scale.setScalar(Math.min(8.5,1+e.t*13));core.scale.setScalar(.6);
   rocks.forEach(k=>{k.userData.a+=dt*5;k.userData.d=Math.max(.3,k.userData.d-dt*1.3);k.position.set(o.position.x+Math.cos(k.userData.a)*k.userData.d,o.position.y+Math.sin(k.userData.a*1.3)*.2,o.position.z+Math.sin(k.userData.a)*k.userData.d);k.rotation.x+=dt*8});
   if(e.t>.95){st=1;e.t0=e.t;from=o.position.clone();K.pose(me,{aR:-1.5},.4)}}
  else if(st===1){const k=clamp01((e.t-e.t0)/.45),to=K.chest(foe);o.position.lerpVectors(from,to,k);o.position.y+=Math.sin(k*Math.PI)*.6;
   rocks.forEach((r,i)=>r.position.copy(o.position).add(K.V(Math.cos(e.t*9+i)*.3,Math.sin(e.t*7+i)*.25,Math.sin(e.t*9+i)*.3)));
   if(k>=1){st=2;e.t0=e.t;foe.vel.z+=K.toward(foe)*2.2;foe.vel.y+=1.2;K.impact(.08,1.5);K.dust(foe.pos,5)}}
  else{o.scale.multiplyScalar(.82);rocks.forEach(r=>{r.position.lerp(o.position,.3);r.scale.multiplyScalar(.85)});if(e.t-e.t0>.35){rocks.forEach(r=>{K.s.fxRoot.remove(r);r.geometry.dispose()});return false}}return true});
 return 1.4};
// Reversal: Red: a red sphere of repulsion pulses at Gojo's fingertips and blasts the enemy backwards across the ground.
MV.red=(K,me,foe)=>{S3.tj.body(K,me,[[.3,{lean:-.1,twist:.4,crouch:.08,lL:.22,lR:-.1}],[.45,{lean:.24,twist:-.5,crouch:.14,lL:-.38,lR:.28}],[.8,{lean:.12,twist:-.28,crouch:.06,lL:-.22,lR:.16}],[1.15,{}]]);K.pose(me,{aR:-1.5,aRz:-.15,aRf:-.15,aL:.15,twist:-.2},.9);fingers(K,me,'point',.9);const o=K.glow(.06,0xe0242b),core=K.glow(.04,0xffb0a0);o.add(core);let st=0,from;
 K.add(o,(e)=>{if(st===0){o.position.copy(K.hand(me)).add(K.V(0,0,K.toward(me)*.25));o.scale.setScalar(Math.min(5.5,1+e.t*12)*(1+Math.sin(e.t*30)*.08));if(e.t>.45){st=1;e.t0=e.t;from=o.position.clone()}}
  else if(st===1){const k=clamp01((e.t-e.t0)/.25);o.position.lerpVectors(from,K.chest(foe),k);
   if(k>=1){st=2;e.t0=e.t;K.knock(foe,7.5,2.4);K.impact(.11,2.2);K.flatRing(foe.pos.clone().setY(.16),0xe0242b,2.2,.5);K.dust(foe.pos,8,.28)}}
  else{o.scale.multiplyScalar(.75);if(e.t-e.t0>.3)return false}return true});
 return .7};
// Hollow Purple: Gojo holds his arms apart, Blue in his left hand and Red in his right, and brings them together in
// front of him; they merge into an imaginary purple mass that is fired
// straight ahead, erasing a trench in the ground and launching the enemy.
MV.purple=(K,me,foe,o={})=>{S3.tj.body(K,me,[[.9,{crouch:.18,lean:-.06,twist:.32,lL:.26,lR:-.2}],[1.2,{crouch:.22,lean:-.12,twist:.48,lL:.3,lR:-.22}],[1.35,{crouch:.14,lean:.26,twist:-.38,lL:-.42,lR:.32}],[2.0,{crouch:.06,lean:.1,twist:-.16,lL:-.2,lR:.15}],[2.4,{}]]);K.pose(me,{aL:-1.4,aR:-1.4,aLz:-.9,aRz:.9,aLf:-.15,aRf:-.15},2);K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.9));me.pose.aLz=-.9+k*.75;me.pose.aRz=.9-k*.75;return e.t<.9});K.at(1.25,()=>{K.pose(me,{aR:-1.5,aRz:-.1,aRf:0,aL:.2,aLz:0,twist:-.15},.8);fingers(K,me,'point',.8)});const b=K.glow(.3,0x2f6dff),r=K.glow(.3,0xe0242b);K.s.fxRoot.add(r);let st=0,P,from,trench,edge;
 K.add(b,(e)=>{const c=K.chest(me).add(K.V(0,.1,K.toward(me)*.8));
  if(st===0){const k=clamp01(e.t/.9);b.position.copy(K.hand(me,'aL')).lerp(c,k*k);r.position.copy(K.hand(me,'aR')).lerp(c,k*k);
   if(k>=1){st=1;e.t0=e.t;K.s.fxRoot.remove(r);r.geometry.dispose();b.visible=false;P=K.glow(.5,0x8a3cff);P.add(K.glow(.32,0x2a0a55));P.position.copy(c);K.s.fxRoot.add(P);from=c.clone();K.impact(.06,0)}}
  else if(st===1){const k=clamp01((e.t-e.t0)/.35);P.scale.setScalar(1+k*.9+Math.sin(e.t*40)*.04);if(k>=1){st=2;e.t0=e.t}}
  else if(st===2){const k=clamp01((e.t-e.t0)/.55),to=K.V(from.x,from.y,K.toward(me)*7.5);P.position.lerpVectors(from,to,k);
   if(!trench&&!o.noTrench){trench=K.decal(K.box(1.3,.03,1,0x241a20));edge=K.decal(K.box(1.5,.08,1,0x4e3d30));edge.castShadow=false;K.at(8,()=>{K.s.decals.remove(trench);K.s.decals.remove(edge)})}
   const L=Math.abs(P.position.z-from.z);if(trench)for(const [m,y] of [[trench,.14],[edge,.1]]){m.scale.z=Math.max(.01,L);m.position.set(from.x,y,(P.position.z+from.z)/2)}
   if(!e.hit&&Math.abs(P.position.z-me.pos.z)>=Math.abs(foe.pos.z-me.pos.z)-.4){e.hit=1;foe.vel.set(0,5.5,K.toward(foe)*3);foe.spin=-9*K.toward(foe);K.impact(.14,2.6);K.dust(foe.pos,10,.3)}
   if(Math.random()<.5)K.dust(K.V(from.x,.05,P.position.z),1,.2,0x6d5a44,.9);
   if(k>=1){K.s.fxRoot.remove(P);P.traverse(x=>x.geometry&&x.geometry.dispose());return false}}return true});
 return 1.65};
// Domain Expansion: Gojo raises his right hand in front of his face in his crossed-finger seal; a black void opens over the enemy and spreads into a dark dome of stars with galaxy rings turning
// inside, thin streams of light pour into the enemy, then the dome closes back to a point. Dark, never a bright wash.
MV.domain=(K,me,foe)=>{S3.tj.body(K,me,[[.3,{crouch:.1,lL:-.12,lR:.12}],[1.6,{crouch:.1,lL:-.12,lR:.12}],[1.9,{}]],{own:true});const T=K.T;K.pose(me,SEAL,1.6);fingers(K,me,'cross',1.6);const g=K.group();const dome=new T.Mesh(new T.SphereGeometry(1,16,12,0,Math.PI*2,0,Math.PI/2),K.BM(0x0a0a1e,.8));dome.material.side=T.DoubleSide;g.add(dome);
 const stars=[];for(let i=0;i<40;i++){const s=new T.Mesh(new T.BoxGeometry(.05,.05,.05),K.BM(i%5?0xdfe8ff:0x9fc3ff));const a=Math.random()*6.28,el=Math.random()*1.4;s.position.set(Math.cos(a)*Math.cos(el)*.95,Math.sin(el)*.95,Math.sin(a)*Math.cos(el)*.95);g.add(s);stars.push(s)}
 const rings=[0,1].map(i=>{const r=new T.Mesh(new T.TorusGeometry(.5+i*.2,.015,4,32),K.BM(i?0x8a7dff:0x6fb8ff,.8));r.rotation.x=Math.PI/2+.3*i;r.position.y=.6;g.add(r);return r});
 g.position.copy(foe.pos);
 K.add(g,(e,dt)=>{const k=e.t<.4?e.t/.4:e.t>1.6?Math.max(0,1-(e.t-1.6)/.3):1;g.scale.setScalar(Math.max(.01,2.4*ease(k)));g.position.copy(foe.pos);
  rings[0].rotation.z+=dt*1.5;rings[1].rotation.z-=dt*1.1;
  if(e.t>.5&&e.t<1.5&&Math.random()<.6){const a=Math.random()*6.28,from=foe.pos.clone().add(K.V(Math.cos(a)*2,1+Math.random()*1.2,Math.sin(a)*2)),to=K.chest(foe);const l=jag(K,from,to,0xcfe0ff,.025);l.material.transparent=true;K.add(l,(e2)=>{l.material.opacity=1-e2.t/.25;return e2.t<.25})}
  return e.t<1.9});
 return .9};
// Unlimited Void: Gojo's own domain, opened with the same crossed-finger seal held in front of his face. The enemy is pulled into the centre of a vast turning galaxy while endless streams
// of information rush into them from every direction; everything stops dead, then the streams spring back out.
MV.unlimited_void=(K,me,foe)=>{const T=K.T;K.pose(me,SEAL,2.4);fingers(K,me,'cross',2.4);const g=K.group();
 const arms=[];for(let a=0;a<3;a++)for(let i=0;i<26;i++){const s=new T.Mesh(new T.BoxGeometry(.07,.03,.07),K.BM([0xbfd4ff,0x8a7dff,0xffffff][i%3]));const r=.3+i*.12,th=a*2.09+i*.28;s.position.set(Math.cos(th)*r,0,Math.sin(th)*r);g.add(s);arms.push(s)}
 const core=K.glow(.25,0xe8ecff,.6);g.add(core);g.position.copy(foe.pos).setY(1);g.rotation.x=.35;const streams=[];let frozen=false,out=false;
 foe.flags.hold=1e9;K.add(g,(e,dt)=>{const k=e.t<.4?e.t/.4:1;g.scale.setScalar(Math.max(.01,k));if(!frozen)g.rotation.y+=dt*1.4;
  foe.pos.y=lerp(foe.pos.y,.6,.05);foe.vel.set(0,0,0);foe.hover=.6;
  if(e.t>.3&&e.t<1.6&&!frozen&&streams.length<26){const a=Math.random()*6.28,b=(Math.random()-.3)*1.2,from=K.chest(foe).add(K.V(Math.cos(a)*3*Math.cos(b),Math.sin(b)*2,Math.sin(a)*3*Math.cos(b)));
   const l=jag(K,from,K.chest(foe),0xe6eeff,.02);l.material.transparent=true;l.material.opacity=.8;l.userData.from=from;K.s.fxRoot.add(l);streams.push(l)}
  if(e.t>1.6&&!frozen){frozen=true;K.impact(.3,0)}
  if(e.t>1.95&&!out){out=true}
  if(out){const q=(e.t-1.95)/.45;streams.forEach(l=>{l.scale.z=Math.max(.01,1+q*2);l.material.opacity=.8*(1-q)});g.scale.setScalar(Math.max(.01,1-q));
   if(q>=1){streams.forEach(l=>{K.s.fxRoot.remove(l);l.geometry.dispose()});foe.hover=0;delete foe.flags.hold;return false}}
  return true});
 return 1.6};
// Blindfold: Gojo hooks the blindfold down, uncovering the two Six Eyes, bright blue and crackling with information;
// they narrow and the cloth goes back up.
MV.blindfold=(K,me)=>{S3.tj.body(K,me,[[.08,{lean:-.05}],[.35,{lean:-.18,crouch:.05}],[.9,{lean:-.08}],[1.4,{}]]);const b=me.b;if(!b.blind)return 0;K.pose(me,{aR:-2.9},.5);
 K.at(.35,()=>{b.blind.position.y=.1;b.blind.scale.y=.6;b.eyes.visible=true});
 const crack=K.group();K.add(crack,(e)=>{crack.position.copy(K.head(me)).add(K.V(0,.02,K.toward(me)*.16));if(e.t>.4&&e.t<1.5&&Math.random()<.5){const a=Math.random()*6.28;const l=jag(K,K.V(0,0,0),K.V(Math.cos(a)*.22,Math.sin(a)*.12,0),0x8fe0ff,.015);crack.add(l);K.at(.08,()=>{crack.remove(l);l.geometry.dispose()})}return e.t<1.6});
 K.at(1.5,()=>{b.eyes.visible=false;b.blind.position.y=.2;b.blind.scale.y=1});return 0};
// Kikufuku: a wooden sweets box appears at Gojo's feet, the lid slides off on four pale-green mochi, he lifts one and eats
// it in two bites, a little sugar sparkle, and the box sinks away.
MV.kikufuku=(K,me)=>{S3.tj.body(K,me,[[.2,{crouch:.1}],[.4,{lean:-.12,lL:-.1,lR:.1}],[1.2,{lean:-.1}],[1.5,{}]]);const box=K.group(K.box(.5,.16,.32,0x9b6b3f,0,.08,0));box.scale.setScalar(1.7);const lid=K.box(.52,.04,.34,0xb5834f,0,.18,0);box.add(lid);const mochi=[];for(let i=0;i<4;i++){const m=K.ball(.07,0xc8e6a0,-.18+i*.12,.2,0,1);m.scale.y=.75;box.add(m);mochi.push(m)}
 box.position.copy(fwd(K,me,.7));box.position.x+=.45;box.position.y=-.3;let eaten=null;
 K.add(box,(e,dt)=>{box.position.y=e.t<.3?lerp(-.3,0,e.t/.3):e.t>2.4?lerp(0,-.4,(e.t-2.4)/.4):0;if(e.t>.35)lid.position.x=Math.min(.6,(e.t-.35)*2);
  if(e.t>.7&&!eaten){eaten=mochi[0];K.pose(me,{aR:-.4},.2);K.at(.2,()=>K.pose(me,{aR:-2.2},1))}
  if(eaten){const p=box.worldToLocal(K.hand(me));if(e.t<1.1)eaten.position.lerp(p,.25);else{eaten.position.copy(p);eaten.scale.setScalar(e.t<1.5?.7:e.t<1.8?.35:.01)}}
  if(e.t>1.8&&e.t<2.2&&Math.random()<.4)K.dust(K.head(me),1,.05,0xfff6d0,.4);return e.t<2.8});
 return 0};
// Yuji Itadori: Black Flash. Yuji sprints in from Gojo's side and, the instant his punch lands, space around the hit
// distorts: a dark core with a red rim pops and jagged black lightning edged in red bursts out.
MV.yuji=(K,me,foe)=>{const start=side(K,me,1.6,-.3),hitAt=side(K,foe,.4,-.7);const y=summon(K,'yuji',start,K.toward(me));let hit=false;
 K.add(y.o,(e,dt)=>{const k=clamp01(e.t/.55);if(e.t<.55){y.o.position.lerpVectors(start,hitAt,ease(k));legs(y.b,e.t,1);y.b.aR.rotation.x=-.4}
  else if(e.t<.8){legs(y.b,0,0);y.b.aR.rotation.x=-1.6;y.b.body.rotation.x=.2;if(!hit){hit=true;const c=K.chest(foe).add(K.V(.2,0,0));K.impact(.12,2);K.knock(foe,2.5,.8);
    const core=K.glow(.25,0x120408);const rim=K.glow(.32,0xb3121c,.6);core.add(rim);core.position.copy(c);K.add(core,(e2)=>{core.scale.setScalar(1+e2.t*3);rim.material.opacity=.6*(1-e2.t/.35);return e2.t<.35});
    for(let i=0;i<7;i++){const a=i/7*6.28;let p=c.clone();const grp=K.group();for(let s=0;s<3;s++){const q=p.clone().add(K.V(Math.cos(a)*(.25+Math.random()*.2),Math.sin(a)*(.25+Math.random()*.2),(Math.random()-.5)*.2));
      const bolt=jag(K,p,q,0x0a0a0a,.06);const edge=jag(K,p,q,0xd0202a,.1);edge.material.transparent=true;edge.material.opacity=.7;grp.add(edge,bolt);p=q}K.add(grp,(e3)=>e3.t<.3)}}}
  else{if(!e.ex){e.ex=1;y.b.aR.rotation.x=0;y.b.body.rotation.x=0;S3.ex(K,y,me,0,'leap',{h:3.5,dist:7})}return !!y.o.parent&&!y.gone}return true});
 return .55};
// Megumi's Divine Dogs: a pool of shadow spreads at Gojo's side; the white dog runs in low along the ground, the black dog
// leaps from above, they bite into the enemy leaving claw marks, then sink back into the shadow.
MV.megumi=(K,me,foe)=>{const T=K.T;const pool=new T.Mesh(new T.CircleGeometry(.8,14),K.BM(0x07070c,.85));pool.rotation.x=-Math.PI/2;pool.position.copy(side(K,me,1.2,.2)).setY(.16);
 K.add(pool,(e)=>{pool.scale.setScalar(e.t<.3?e.t/.3:e.t>2?Math.max(.01,1-(e.t-2)/.3):1);return e.t<2.3});
 const mk=(fig,dx,delay,leap)=>{const s=pool.position.clone().add(K.V(dx,-1.2,0)),tgt=(()=>{const dm=K.V(me.pos.x-foe.pos.x,0,me.pos.z-foe.pos.z).normalize(),lt=K.V(-dm.z,0,dm.x);return foe.pos.clone().addScaledVector(dm,.62).addScaledVector(lt,dx*1.1).setY(0)})();const d=summon(K,fig,s,K.toward(me));let bit=false;
  K.add(d.o,(e)=>{const t=e.t-delay;if(t<0){d.o.visible=false;return true}d.o.visible=true;
   if(t<.3){d.o.position.y=lerp(-1.2,0,t/.3);legs(d.b,t,.3)}
   else if(t<.85){const k=(t-.3)/.55;d.o.position.lerpVectors(K.V(s.x,0,s.z),tgt,ease(k));d.o.position.y=leap?Math.sin(k*Math.PI)*1.4:0;legs(d.b,t,1)}
   else if(t<1.2){d.b.head.rotation.x=Math.sin(t*30)*.3;if(!bit){bit=true;K.impact(.05,1.2);K.knock(foe,.8);const c=K.chest(foe);for(let i=0;i<3;i++){const cl=K.box(.04,.5,.04,0x2a0c10);cl.position.copy(c).add(K.V(-.12+i*.12,0,K.toward(foe)*.25));cl.rotation.z=.5;K.add(cl,(e2)=>e2.t<.6)}}}
   else{if(!d.sank){d.sank=1;const pl=new T.Mesh(new T.CircleGeometry(.55,14),K.BM(0x07070c,.85));pl.rotation.x=-Math.PI/2;pl.position.copy(d.o.position).setY(.16);K.add(pl,(e2)=>{pl.scale.setScalar(e2.t<.15?Math.max(.01,e2.t/.15):e2.t>.5?Math.max(.01,1-(e2.t-.5)/.25):1);return e2.t<.75})}const k=(t-1.2)/.4;d.o.position.y=-1.3*k;if(k>=1)return false}return true})};
 mk('dog_white',-.35,.25,false);mk('dog_black',.45,.45,true);return 1.1};
// Six Eyes Insight: one huge Six Eyes eye opens above Gojo, its bright blue iris turning, rings of fine readout lines
// circling it and thin threads of sight reaching across the field; then it closes.
MV.six_eyes=(K,me,foe)=>{const T=K.T;const g=K.group();const white=new T.Mesh(new T.SphereGeometry(.5,14,8),K.BM(0xf2f6ff,.9));white.scale.set(1.5,.6,.2);const iris=new T.Mesh(new T.CircleGeometry(.22,16),K.BM(0x2f9bff));iris.position.z=.11;
 const pupil=new T.Mesh(new T.CircleGeometry(.07,10),K.BM(0x0a1a30));pupil.position.z=.12;const lids=K.box(1.6,.02,.24,0xf4f7fc);g.add(white,iris,pupil);
 const rings=[0,1].map(i=>{const r=new T.Mesh(new T.TorusGeometry(.85+i*.18,.012,4,40),K.BM(0x9fd8ff,.7));g.add(r);return r});
 K.add(g,(e,dt)=>{g.position.copy(K.head(me)).add(K.V(0,1.1,0));g.quaternion.copy(K.s.cam.quaternion);const open=e.t<.3?e.t/.3:e.t>1.6?Math.max(.01,1-(e.t-1.6)/.25):1;g.scale.set(1,open,1);
  rings[0].rotation.z+=dt*1.2;rings[1].rotation.z-=dt*.8;iris.rotation.z+=dt*3;
  if(e.t>.4&&e.t<1.4&&Math.random()<.25){const l=jag(K,g.position.clone(),K.chest(foe).add(K.V((Math.random()-.5),(Math.random()-.5),0)),0x8fd0ff,.012);l.material.transparent=true;K.add(l,(e2)=>{l.material.opacity=.7*(1-e2.t/.4);return e2.t<.4})}
  return e.t<1.9});return 0};
// Reverse Cursed Technique: a torn wound on Gojo's chest is healed by positive energy: pale blue-white light spirals in
// and the gash closes from both ends.
MV.rct=(K,me)=>{const gash=K.box(.5,.07,.03,0x7a1018);const g=K.group(gash);K.add(g,(e)=>{g.position.copy(K.chest(me)).add(K.V(0,.05,K.toward(me)*.17));g.rotation.z=.5;
  const k=clamp01((e.t-.5)/.9);gash.scale.x=Math.max(.01,1-k);
  if(e.t<1.3){const a=Math.random()*6.28,p=K.glow(.06,0xe6f6ff);const r0=.9;K.add(p,(e2)=>{const r=r0*(1-e2.t/.5),th=a+e2.t*8;p.position.copy(g.position).add(K.V(Math.cos(th)*r,Math.sin(th)*r*.8,0));return e2.t<.5})}
  return e.t<1.6});return 0};
// Blue: Teleport: Gojo collapses into a small Blue that twists shut, and at the same instant space tears open in a twisted
// ring beside the enemy and he steps out of it; a shimmer stays on him that turns the next blow aside, then he blinks home.
MV.blue_teleport=(K,me,foe,o)=>{const twist=(p)=>{const r=K.ring(p,0x4a86ff,1.2,.35,.8);r.rotation.z=1;const o=K.glow(.18,0x2f6dff);o.position.copy(p);K.add(o,(e)=>{o.scale.setScalar(Math.max(.01,1-e.t/.25));return e.t<.25})};
 twist(K.chest(me));K.flag(me,'braced',.9);
 // mid-move (o.busy) Gojo can't leave his spot, so the card is only the blue twist + dodge shimmer where he stands
 const shimmer=()=>{const sh=K.glow(.6,0x9fd8ff,.18);sh.scale.set(.7,1.3,.7);K.add(sh,(e)=>{sh.position.copy(K.chest(me));sh.material.opacity=.18*(1-e.t/.7);return e.t<.7})};
 if(o&&o.busy){shimmer();K.at(.2,()=>twist(K.chest(me)));return 0}
 // a short blink-step to the side and back, so it never crowds the other fighter's moves
 const to=me.home.clone().add(K.V(me.home.x>0?-1.4:1.4,0,0));
 K.at(.12,()=>{me.pos.copy(to);me.vel.set(0,0,0);me.flags.hold=K.now()+.6;twist(K.chest(me));shimmer()});
 K.at(.72,()=>{twist(K.chest(me));me.pos.copy(me.home);delete me.flags.hold;twist(K.chest(me))});return 0};
// Nobara: Resonance: Nobara steps in at Gojo's side with a straw doll, swings her hammer down onto the nail in it, and the
// same blow lands on the enemy as a giant nail of cursed energy punching in with ringing resonance waves.
MV.nobara=(K,me,foe)=>{const p=side(K,me,1.2,.1);const n=summon(K,'nobara',p.clone().add(K.V(1.2,0,0)),K.toward(me));
 const doll=K.group(K.box(.12,.24,.08,0xd7b56d,0,.12,0),K.ball(.07,0xd7b56d,0,.3,0),K.box(.26,.05,.05,0xd7b56d,0,.18,0));doll.position.copy(p).add(K.V(-.35,.35,K.toward(me)*.35));K.add(doll,(e)=>e.t<1.6);
 let hit=false;K.add(n.o,(e)=>{if(e.t<.35){n.o.position.lerpVectors(p.clone().add(K.V(1.2,0,0)),p,e.t/.35);legs(n.b,e.t,1)}
  else if(e.t<.8){legs(n.b,0,0);n.b.aR.rotation.x=e.t<.6?-2.9:lerp(-2.9,-.6,(e.t-.6)/.2);
   if(e.t>.75&&!hit){hit=true;K.impact(.1,1.6);const c=K.chest(foe);const shaft=K.cyl(.07,.07,1.4,0xbfc8ff,0,0,0,5);shaft.rotation.x=Math.PI/2;const tip=K.cone(.07,.3,0xbfc8ff,0,0,-.85,5);tip.rotation.x=-Math.PI/2;const nail=K.group(shaft,K.box(.26,.26,.06,0xbfc8ff,0,0,.72),tip);
    nail.rotation.y=K.toward(foe)>0?0:Math.PI;nail.position.copy(c).add(K.V(0,0,K.toward(foe)*1.4));K.add(nail,(e2)=>{const k=clamp01(e2.t/.12);nail.position.copy(c).add(K.V(0,0,K.toward(foe)*(1.4-.85*k)));return e2.t<.7});
    for(let i=0;i<3;i++)K.at(i*.12,()=>K.ring(K.chest(foe),0xa6b4ff,1.8,.45,.6));K.knock(foe,1.2)}}
  else{if(!e.ex){e.ex=1;S3.ex(K,n,me,.0,'walk',{speed:3.4})}return !!n.o.parent&&!n.gone}return true});
 return .75};
// Panda: a weighty approach, a visible Gorilla Core change, then a single Drumming Beat strike.
// Pose and effects only: preserve the .68 hit time, impact, knockback and card rules.
MV.panda=(K,me,foe)=>{
 const start=side(K,me,1.58,-.23),forward=K.V(0,0,K.toward(me));forward.subVectors(foe.pos,start).setY(0).normalize();
 const at=foe.pos.clone().addScaledVector(forward,-1.04),p=summon(K,'panda',start,K.toward(me)),b=p.b;
 if(S3.addNeck)S3.addNeck(K,p.o);
 let hit=false,shift=false;
 const pose=(t)=>{
  const run=clamp01(t/.41),k=1-Math.pow(1-run,2),step=ease(clamp01((t-.44)/.23)),rec=ease(clamp01((t-.71)/.21));
  p.o.position.lerpVectors(start,at,k).addScaledVector(forward,.20*step);p.o.position.y=run<1?Math.abs(Math.sin(run*Math.PI*2))*.08*(1-run):0;
  const target=K.chest(foe),v=target.clone().sub(p.o.position);p.o.rotation.y=Math.atan2(v.x,v.z);
  const crouch=Math.sin(Math.PI*clamp01((t-.35)/.45));b.body.position.y=.72-.106*crouch;
  b.body.rotation.set(.12*(1-run)+.11*crouch,0,-.042*Math.sin(run*4*Math.PI)*(1-run));
  const gait=Math.sin(run*3.82*Math.PI)*(1-run);b.lL.rotation.x=.71*gait;b.lR.rotation.x=-.71*gait;
  b.lL.rotation.z=-.12*step*(1-rec);b.lR.rotation.z=.12*step*(1-rec);
  const coil=ease(clamp01((t-.36)/.17))*(1-rec);
  b.head.rotation.set(-.12*crouch,0,0);
  b.aL.rotation.set(.43*gait-.54*coil,0,-.15-.27*coil);b.aLf.rotation.x=-.20-.91*coil;
  b.aR.rotation.set(-.43*gait+.38*coil,0,.15+.30*coil);b.aRf.rotation.x=-.27-.99*coil;
  if(t>=.49){
   const w=ease(clamp01((t-.49)/.18))*(1-rec);
   p.o.updateMatrixWorld(true);const q=K.chest(foe).addScaledVector(forward,-.16),end=b.body.worldToLocal(q);
   const U=b.aR.position,axis=end.clone().sub(U),d=Math.max(.16,Math.min(.827,axis.length()));axis.normalize();
   const u=.365,f=.489,reach=(u*u-f*f+d*d)/(2*d),r=Math.sqrt(Math.max(0,u*u-reach*reach));
   const pole=K.V(.84,-.36,.03);pole.addScaledVector(axis,-axis.dot(pole)).normalize();
   const E=U.clone().addScaledVector(axis,reach).addScaledVector(pole,r),W=U.clone().addScaledVector(axis,d),down=K.V(0,-1,0);
   const qa=b.aR.quaternion.clone().setFromUnitVectors(down,E.clone().sub(U).normalize());
   const qe=b.aRf.quaternion.clone().setFromUnitVectors(down,W.sub(E).normalize());
   b.aR.quaternion.slerp(qa,w);b.aRf.quaternion.slerp(qa.clone().invert().multiply(qe),w);
  }
 };
 K.add(p.o,(e)=>{
  if(e.t<.96){
   if(e.t>=.40&&!shift){shift=true;b.setPandaCore(true);
    const fx=K.glow(.49,0x826095,.34);fx.castShadow=false;fx.position.copy(p.o.position).add(K.V(0,1.17,0));
    K.add(fx,x=>{fx.scale.setScalar(.80+x.t*4);fx.material.opacity=.34*Math.max(0,1-x.t/.19);return x.t<.19});
   }
   pose(e.t);
   if(e.t>=.68&&!hit){hit=true;p.o.updateMatrixWorld(true);
    const contact=b.fistR.getWorldPosition(K.V());p.o.userData.pandaImpact=contact.toArray();p.o.userData.pandaTarget=K.chest(foe).addScaledVector(forward,-.16).toArray();
    K.impact(.13,2.4);K.knock(foe,4,1);
    for(let i=0;i<4;i++)K.at(.05*i,()=>K.ring(contact.clone().addScaledVector(forward,.14+i*.32),0xe0c9e6,1+i*.4,.35,.45));
    K.dust(foe.pos.clone().addScaledVector(forward,.8),8,.30);
   }
  }else{if(!e.ex){e.ex=1;b.setPandaCore(false);b.body.position.y=.72;b.body.rotation.set(0,0,0);b.head.rotation.x=0;
   b.aL.rotation.set(0,0,-.14);b.aR.rotation.set(0,0,.14);b.aLf.rotation.x=b.aRf.rotation.x=-.16;b.lL.rotation.z=b.lR.rotation.z=0;
   S3.ex(K,p,me,0,'walk',{speed:2.8,bob:.07,dust:true,rate:8});
  }return !!p.o.parent&&!p.gone}
  return true;
 });
 return .68;
};
// Maximum Output: Blue: a huge Blue swells over the enemy, space bending in toward it, and tears great slabs of ground up
// that spiral in and are crushed into it before it collapses shut.
MV.max_blue=(K,me,foe)=>{S3.tj.body(K,me,[[.4,{lean:-.15,twist:.3,crouch:.1,lL:.2,lR:-.15}],[1.12,{lean:-.2,twist:.42,crouch:.16,lL:.26,lR:-.18}],[1.28,{lean:.22,twist:-.32,crouch:.1,lL:-.32,lR:.26}],[1.85,{}]]);K.pose(me,{aR:-2.0,aRf:-.2},1.4);fingers(K,me,'point',1.4);const o=K.glow(.1,0x2f6dff,.92);o.add(K.glow(.06,0x061238));const slabs=[];
 for(let i=0;i<7;i++){const s=K.box(.5+Math.random()*.3,.14,.4+Math.random()*.3,0x6d5a44);const a=i/7*6.28;s.userData.a=a;s.userData.r=1.6+Math.random()*.5;s.position.copy(foe.pos).add(K.V(Math.cos(a)*s.userData.r,.05,Math.sin(a)*s.userData.r));K.s.fxRoot.add(s);slabs.push(s)}
 K.add(o,(e,dt)=>{const c=foe.pos.clone().add(K.V(0,2.1,0));o.position.copy(c);o.scale.setScalar(e.t<.5?1+e.t*14:e.t<1.2?8:Math.max(.01,8*(1-(e.t-1.2)/.25)));
  slabs.forEach((s,i)=>{const k=clamp01((e.t-.3-i*.05)/.8);s.userData.a+=dt*3*k;const r=s.userData.r*(1-k*.85);s.position.set(c.x+Math.cos(s.userData.a)*r,lerp(.05,c.y,k),c.z+Math.sin(s.userData.a)*r);s.rotation.x+=dt*4*k;s.scale.setScalar(Math.max(.01,1-k*.7))});
  if(!e.hit&&e.t>1.15){e.hit=1;K.impact(.12,2.2);foe.vel.y+=3;K.dust(foe.pos,8,.3,0x6d5a44,1.4)}
  if(e.t>1.45){slabs.forEach(s=>{K.s.fxRoot.remove(s);s.geometry.dispose()});return false}return true});
 return 1.15};
// Gojo's Sunglasses: Gojo swaps the blindfold for his small round dark glasses, pushes them down with one finger, and
// blue light spills out of the Six Eyes in soft rippling rings.
MV.gojo_shades=(K,me)=>{S3.tj.body(K,me,[[.3,{lean:-.08}],[.7,{lean:-.12,twist:.1}],[1.1,{}]]);const b=me.b;if(!b.shades)return 0;K.pose(me,{aR:-2.7},.9);K.at(.3,()=>{b.blind.visible=false;b.shades.visible=true;b.eyes.visible=true});
 K.at(.7,()=>{b.shades.position.y=-.05;for(let i=0;i<3;i++)K.at(i*.18,()=>K.ring(K.head(me).add(K.V(0,.04,K.toward(me)*.2)),0x5ec4ff,.9,.5,.5))});
 K.at(2,()=>{b.shades.position.y=0;b.shades.visible=false;b.eyes.visible=false;b.blind.visible=true});return 0};
// Yuji: Divergent Fist: Yuji's punch lands with just a dent ripple; a beat passes, then his lagging cursed energy catches
// up and hits a second time from inside.
MV.divergent_fist=(K,me,foe)=>{const start=side(K,me,1.6,-.3),at=side(K,foe,.35,-.7);const y=summon(K,'yuji',start,K.toward(me));let h1=false,h2=false;
 K.add(y.o,(e)=>{if(e.t<.5){y.o.position.lerpVectors(start,at,ease(e.t/.5));legs(y.b,e.t,1)}
  else if(e.t<1.1){legs(y.b,0,0);y.b.aL.rotation.x=-1.6;const c=K.chest(foe);
   if(!h1){h1=true;K.impact(.05,.8);const d=K.ring(c,0xd8d8e8,.6,.25,.5)}
   if(e.t>.85&&!h2){h2=true;K.impact(.1,1.8);K.knock(foe,2.2,.6);const burst=K.glow(.2,0x4f7dff,.55);burst.position.copy(c);K.add(burst,(e2)=>{burst.scale.setScalar(1+e2.t*6);burst.material.opacity=.55*(1-e2.t/.35);return e2.t<.35});K.dust(foe.pos,6,.24)}}
  else{if(!e.ex){e.ex=1;y.b.aL.rotation.x=0;S3.ex(K,y,me,0,'run',{speed:8})}return !!y.o.parent&&!y.gone}return true});
 return .85};
// Toge Inumaki: Cursed Speech: Inumaki steps in, unzips his collar to show the snake-eye-and-fang seal at his mouth, and
// his voice rolls out in waves that lock the enemy in place (no text).
MV.inumaki=(K,me,foe)=>{const p=side(K,me,1.2,.2);const n=summon(K,'inumaki',p.clone().add(K.V(1.2,0,0)),K.toward(me));
 K.add(n.o,(e)=>{if(e.t<.35){n.o.position.lerpVectors(p.clone().add(K.V(1.2,0,0)),p,e.t/.35);legs(n.b,e.t,1)}
  else if(e.t<1.4){legs(n.b,0,0);n.b.aR.rotation.x=e.t<.55?-2.6:0;if(e.t>.55){n.b.collar.position.y=.0;n.b.collar.scale.y=.4;n.b.seal.visible=true}
   if(e.t>.65&&!e.w){e.w=1;for(let i=0;i<4;i++)K.at(i*.14,()=>{const from=K.head({pos:n.o.position,h:n.h}),to=K.chest(foe);const r=K.ring(from,0xd6c6ff,.6,.5,.55);K.add(K.group(),(e2)=>{r.position.lerpVectors(from,to,clamp01(e2.t/.45));return e2.t<.45})});
    K.at(.45,()=>{foe.flags.hold=K.now()+1;foe.vel.set(0,0,0);K.pose(foe,{aL:0,aR:0,lean:.05},1);K.flatRing(foe.pos.clone().setY(.16),0xd6c6ff,1.6,.5)})}}
  else{if(!e.ex){e.ex=1;n.b.seal.visible=false;n.b.collar.position.y=.06;n.b.collar.scale.y=1;S3.ex(K,n,me,0,'run',{speed:7})}return !!n.o.parent&&!n.gone}return true});
 return .9};
// Domain Amplification: a clear pale-blue shell closes around the enemy; the sparks of their technique inside it go out
// one by one, and the shell holds them still, then shrinks away.
MV.domain_amp=(K,me,foe)=>{S3.tj.body(K,me,[[.1,{crouch:.12,lean:.05,lL:-.12,lR:.12}],[.6,{crouch:.1,lean:.05,lL:-.12,lR:.12}],[.9,{}]]);const T=K.T;const sh=new T.Mesh(new T.SphereGeometry(1,14,10),K.BM(0xbfe6ff,.22));sh.material.side=T.DoubleSide;const sparks=[];
 for(let i=0;i<6;i++){const s=K.glow(.05,0xffc86b);sh.add(s);sparks.push(s);s.position.set(Math.cos(i)*.4,Math.sin(i*2)*.4,Math.sin(i)*.4)}
 K.pose(me,{aL:-1.4},.6);foe.flags.hold=K.now()+1.6;
 K.add(sh,(e)=>{sh.position.copy(K.chest(foe));const k=e.t<.3?e.t/.3:e.t>1.5?Math.max(.01,1-(e.t-1.5)/.3):1;sh.scale.set(.75*k,1.05*k,.75*k);
  sparks.forEach((s,i)=>{s.visible=e.t<.45+i*.17;s.position.y+=Math.sin(e.t*8+i)*.003});return e.t<1.8});return 0};

// =================== Frieza ===================
// Death Beam: Frieza points one finger and fires a thin pink beam. Against Gojo's Infinity it stops just short.
MV.death_beam=(K,me,foe)=>{K.pose(me,{aR:-1.55},.75);K.at(.3,()=>{const a=K.hand(me);const tgt=K.chest(foe),stop=stopShort(K,foe,a,tgt);const T=K.T;
 const beam=new T.Mesh(new T.CylinderGeometry(.035,.035,1,6),K.BM(0xff6fd8));const len=a.distanceTo(stop);let hit=false;
 K.add(beam,(e)=>{const k=clamp01(e.t/.12);const end=a.clone().lerp(stop,k);beam.position.lerpVectors(a,end,.5);beam.lookAt(end);beam.rotateX(Math.PI/2);beam.scale.y=Math.max(.01,len*k);
  if(k>=1&&!hit){hit=true;if(K.blocked(foe))K.ring(stop,0x9fd8ff,.6,.45);else{K.dust(K.chest(foe),3,.12,0xff9ce6,.3);K.impact(.04,.6)}}return e.t<.4})});
 return .42};
// Ki Blast Barrage: Frieza rises off the ground and fires a rapid volley of small ki blasts from alternating hands that
// pepper the ground around the enemy; the target hops back.
MV.frieza_ki=(K,me,foe)=>{me.vel.y=3.6;me.hover=.75;let n=0;
 K.at(.45,()=>{K.add(K.group(),(e)=>{while(n<8&&e.t>n*.12){n++;const arm=n%2?'aR':'aL';K.pose(me,{aR:n%2?-1.5:-.2,aL:n%2?-.2:-1.5});
   const bl=K.glow(.12,0xffd56b);bl.add(K.glow(.07,0xfff2c4));const a=K.hand(me,arm);const tgt=foe.pos.clone().add(K.V((Math.random()-.5)*1.6,0,(Math.random()-.5)*1.2-.4*K.toward(foe)));const end=stopShort(K,foe,a,tgt);
   K.fly(bl,a,end,.28,0,()=>{K.dust(end,4,.2);K.impact(.03,.6)})}
   if(n>=8&&e.t>1.2){me.pose={};me.hover=0;return false}return true});
  K.at(.5,()=>{if(!K.blocked(foe)){foe.vel.z-=K.toward(foe)*1.6;foe.vel.y+=2.6}})});
 return .73};
// Supernova: Frieza raises one finger and a huge orange-red sphere of energy grows above it, then he hurls it down at the
// enemy. It meets Infinity (or the ground) in a ring of dust and a scorch mark, no bright flash.
MV.supernova=(K,me,foe)=>{me.hover=.15;K.pose(me,{aR:-3});const o=K.glow(.1,0xff7a2a);const shell=K.glow(.12,0xb8321a,.55);o.add(shell);shell.scale.setScalar(1.18);let st=0,from,to;
 K.at(.4,()=>K.add(o,(e,dt)=>{if(st===0){o.position.copy(K.hand(me)).add(K.V(0,.15+Math.min(.4,e.t*.4),0));o.scale.setScalar(Math.min(7,1+e.t*6));o.rotation.y+=dt*2;if(e.t>1.25){st=1;e.t0=e.t;from=o.position.clone();K.pose(me,{aR:-1.2});to=K.blocked(foe)?K.chest(foe).add(K.V(0,.4,-K.toward(foe)*1.1)):foe.pos.clone().add(K.V(0,.3,0))}}
  else if(st===1){const k=clamp01((e.t-e.t0)/.7);o.position.lerpVectors(from,to,k*k);o.rotation.y+=dt*3;
   if(k>=1){st=2;e.t0=e.t;K.impact(.13,2.5);const p=foe.pos.clone();for(let i=0;i<3;i++)K.at(i*.12,()=>K.flatRing(p.clone().setY(.16),0xd8b48a,3.2+i,.7));if(K.blocked(foe))K.ring(to,0x9fd8ff,1.4,.6);else K.knock(foe,2,2);
    K.dust(p,12,.32,0xbfa98a,2.2);K.scorch(p.clone().add(K.V(0,0,-K.toward(foe))),1.4)}}
  else{o.scale.multiplyScalar(.86);if(e.t-e.t0>.5){me.pose={};me.hover=0;return false}}return true}));
 return 2.35};
// Final Form: the first time, Frieza's armour breaks off inside one rising aura shell and he becomes his final form. Every
// later use is a power flare: the shell flares, a shockwave and dust roll out, he lifts a little off the ground.
MV.frieza_final=(K,me)=>{K.pose(me,{aL:-.5,aR:-.5,crouch:.06},1.3);
 if(me.fig==='frieza1'){K.aura(me,1.3,1.25,0xc9a6ff);K.at(.55,()=>{const p=K.chest(me);
   for(let i=0;i<8;i++){const s=K.box(.14,.08,.16,i%2?0xb8963e:0xe9e4ee);s.position.copy(p).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.4,(Math.random()-.5)*.4));const v=K.V((Math.random()-.5)*5,2+Math.random()*3,(Math.random()-.5)*5);
    K.add(s,(e,dt)=>{v.y-=9.8*dt;s.position.addScaledVector(v,dt);s.rotation.x+=dt*9;s.rotation.z+=dt*7;if(s.position.y<.05){s.position.y=.05;v.set(0,0,0)}return e.t<1.6})}
   K.setFig(me,'frieza');K.impact(.1,1.2);K.flatRing(me.pos.clone().setY(.16),0xd8c8ff,2.4,.6);K.dust(me.pos,8,.26)})}
 else{K.aura(me,.9,1.1,0xd8b8ff);K.at(.25,()=>{K.flatRing(me.pos.clone().setY(.16),0xe6d8ff,2.8,.55);K.dust(me.pos,7,.24);K.impact(.05,.8);me.vel.y+=1.4})}
 return 0};
// How each move uses the stage (see S3.use in stage3d.js): d = seconds until it lands, len = seconds the fighter's body is
// taken, k:'quick' = small self effect that can overlap other moves, k:'big' = never overlaps another big move.
const Q={k:'quick'};
Object.assign(S3.meta,{infinity:Q,blindfold:Q,kikufuku:Q,six_eyes:Q,rct:Q,blue_teleport:Q,gojo_shades:Q,domain_amp:Q,
 blue:{d:1.4,len:1.5},red:{d:.7,len:1},purple:{k:'big',d:1.65,len:2.6},domain:{k:'big',d:.9,len:2.2},unlimited_void:{k:'big',d:1.6,len:2.5},
 yuji:{d:.55,len:1.5},megumi:{d:1.1,len:2},nobara:{d:.75,len:1.3},panda:{d:.68,len:1.2},max_blue:{k:'big',d:1.15,len:1.8},
 divergent_fist:{d:.85,len:1.6},inumaki:{d:.9,len:1.8},
 death_beam:{d:.42,len:.8},frieza_ki:{d:.73,len:1.6},supernova:{k:'big',d:2.35,len:3},
 // first use transforms (takes the body, never overlaps a big move); later uses are a quick power flare
 frieza_final:(K,me)=>me.fig==='frieza1'?{k:'big',d:0,len:1.4}:Q});
// win poses (the loser has just been sent flying): Gojo flashes a cheeky peace sign by his face, other hand in his pocket
S3.wins=S3.wins||{};
S3.wins.gojo=(K,me)=>{K.pose(me,{aR:-2.5,aRz:-.55,aRf:-1.5,aL:.12,aLz:.12,aLf:-.35,look:.12,twist:-.15});fingers(K,me,'point',60)};
// Frieza: hand raised to his mouth as he laughs, tail lashing behind him
S3.wins.frieza=(K,me)=>{K.pose(me,{aR:-1.75,aRz:-.7,aRf:-1.95,aL:-.35,aLz:.25,aLf:-.6,look:.3,lean:-.08});const t0=K.now();K.add(K.group(),e=>{if(!me.o.parent)return false;me.b.head&&(me.b.head.rotation.x=.3+Math.sin((K.now()-t0)*16)*.05);return e.t<4})};
S3.wins.frieza1=S3.wins.frieza;
})();
