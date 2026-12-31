// Staged card moves for the pixel diorama fights. One function per card id: (K, me, foe, o) => seconds until the hit
// lands (damage numbers wait for it). Every move is its own animation (the owner 2026-12-07: never reuse or recolour), drawn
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
 return 1.5};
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
MV.blindfold=(K,me)=>{const X=S3.kit,T=K.T,o0=me.o,b=me.b,sd=me.key==='a'?-1:1;if(!b.blind)return 0;X.view(K,me,0,2.3,sd*.72);me.flags.hold=K.now()+2.3;const t0=K.now();
 S3.tj.body(K,me,[[.25,{lean:.04,look:.12}],[.6,{lean:.02,look:.14}],[1.05,{lean:-.05,look:-.04}],[1.75,{}]]);
 // a long strip of black cloth held out in both hands: it comes up over his bare eyes, both hands carry the ends round to
 // the back of his head and pull the knot tight, and the loose ends whip out behind him in the wind
 const ss=X.ss,up=t=>ss(.12,.42,t),wrap=t=>ss(.45,.85,t),tug=t=>ss(.95,1.03,t)*(1-ss(1.12,1.3,t));
 const at=(s,t)=>{const u=up(t),w=wrap(t),a=(.5+w*2.45)*s;return[Math.sin(a)*(.24+.05*(1-w))+s*.16*tug(t),-.32+.52*u,Math.cos(a)*.27+.12*(1-w)-.05*tug(t)]};
 for(const [arm,s] of [['aL',-1],['aR',1]])S3.reach(me,arm,()=>{const p=at(s,K.now()-t0);return X.onHead(K,me,p[0],p[1],p[2])},1.32);
 const N=26,geo=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array((N+1)*6),3),ix=[];for(let i=0;i<N;i++){const q=i*2;ix.push(q,q+1,q+2,q+1,q+3,q+2)}geo.setAttribute('position',pos);geo.setIndex(ix);
 const strip=()=>{const M=K.BM(0x14141b,1);M.side=T.DoubleSide;const m=X.mesh(geo.clone(),M);m.frustumCulled=false;return m};
 const lay=(m,f,h)=>{const p=m.geometry.attributes.position;for(let i=0;i<=N;i++){const q=f(i/N),hh=typeof h==='function'?h(i/N):h;p.setXYZ(i*2,q[0],q[1]-hh,q[2]);p.setXYZ(i*2+1,q[0],q[1]+hh,q[2])}p.needsUpdate=true;m.geometry.computeVertexNormals()};
 b.blind.visible=false;b.eyes.visible=true;const back=()=>{b.blind.visible=true;b.eyes.visible=false};
 const band=strip();b.head.add(band);let tied=0;const tails=[strip(),strip()];
 K.add(K.group(),e=>{const t=e.t;if(me.o!==o0){back();return false}
  if(t<.95){const A=at(-1,t),B=at(1,t),w=wrap(t),u=up(t);lay(band,k=>{const a=(k*2-1)*(.5+w*2.45),r=.24+.05*(1-w)-.05*w,c=1-Math.pow(k*2-1,2);return[Math.sin(a)*r,-.32+.52*u-.07*(1-w)*c+Math.sin(k*9+t*14)*.012*(1-w),Math.cos(a)*(.27-.075*w)+.12*(1-w)]},.07)}
  else if(!tied){tied=1;b.head.remove(band);band.geometry.dispose();back();tails.forEach(m=>b.head.add(m));K.add(K.group(),()=>false)}
  if(tied){const g=ss(.95,1.15,t)*(1-ss(1.72,1.95,t));tails.forEach((m,i)=>{const s=i?1:-1,L=(1.0-.2*i)*g+.001,w=t*13+i*1.7;lay(m,k=>[s*(.02+.1*k)+Math.sin(w-k*5)*.07*k,.2+(.1-.05*i)*k+Math.sin(w*.9-k*6)*.09*k-(1-g)*.1*k,-.17-L*k],k=>.075*(1-.2*k)*(g>.02?1:0))})}
  if(t>=1.98){tails.forEach(m=>{b.head.remove(m);m.geometry.dispose()});return false}return true});
 K.at(1.0,()=>{if(me.o!==o0)return;const f=K.V(0,0,1).applyAxisAngle(K.V(0,1,0),me.o.rotation.y);X.streaks(K,X.onHead(K,me,0,.1,.3),16,1.9,.5,0xe8ecf6,{dir:f.clone().negate(),cone:.35,w:.03,len:.7})});
 // done: hands down into his pockets, chin up
 K.at(1.34,()=>{if(me.o===o0)K.pose(me,{aL:.12,aLz:-.2,aLf:-.35,aR:.12,aRz:.2,aRf:-.35,look:-.1},.4)});
 return 0};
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
MV.six_eyes=(K,me,foe)=>{const X=S3.kit,o0=me.o,b=me.b;X.view(K,me,0,1.85);S3.tj.body(K,me,[[.2,{lean:-.06}],[1.5,{lean:-.06}],[1.8,{}]]);me.flags.hold=K.now()+1.85;
 // the blindfold comes up off his eyes with one hand while the other makes his sign: his own two eyes, wide and burning blue
 K.pose(me,{aL:-1.15,aLz:.25,aLf:-1.75},1.6);S3.reach(me,'aR',()=>X.onHead(K,me,.13,.24,.24),.42);
 K.at(.32,()=>{if(me.o!==o0||!b.eyes)return;b.blind.visible=false;b.eyes.visible=true;b.eyes.scale.set(1.15,1.7,1.3);K.at(1.4,()=>{b.eyes.scale.set(1,1,1);b.eyes.visible=false;b.blind.visible=true})});
 for(const x of [-.078,.078])K.at(.34,()=>{const at=()=>X.onHead(K,me,x,.2,.19);X.glint(K,at,.17,.4,[0x1a7af0,0x7fd0ff,0xffffff],{n:4,turn:.5});X.halo(K,at,.12,1.4,0x3aa8ff,{o:.7});});
 K.lamp(0x4ab4ff,(e)=>e.t<1.8&&[X.onHead(K,me,0,.2,.6),e.t<.35?0:.5*Math.max(0,1-(e.t-.35)/1.4)],.5);return 0};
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
function nbArm(K,b,key,w,pole){
 const a=b[key],e=b[key+'f'],V=K.V,d=w.clone().sub(a.position),l=.253,r=.224,D=Math.min(l+r-.005,Math.max(.05,d.length()));
 d.normalize();const u=(l*l-r*r+D*D)/(2*D),h=Math.sqrt(Math.max(0,l*l-u*u));
 const q=d.clone().multiplyScalar(u).addScaledVector(pole.clone().addScaledVector(d,-pole.dot(d)).normalize(),h),tail=d.clone().multiplyScalar(D).sub(q),down=V(0,-1,0);
 a.quaternion.setFromUnitVectors(down,q.normalize());e.quaternion.setFromUnitVectors(down,tail.normalize().applyQuaternion(a.quaternion.clone().invert()));
}
function nbStep(K,l,y,z,k,dip,pitch=0){
 const d=l.userData,p=d.stockings.geometry.attributes.position,A=d.rest;
 for(let i=0;i<p.count;i++){
  const j=i*3,t=clamp01(-A[j+1]/.625);const bend=4*t*(1-t)*k*Math.min(1,Math.max(0,(t-.26)/.20));
  p.setXYZ(i,A[j],A[j+1]+t*(y+dip),A[j+2]+t*z+bend);
 }
 p.needsUpdate=true;d.boot.rotation.x=pitch;
 // Rotate around her ankle rather than the shared hip frame. The toe can point down
 // naturally without pulling the whole shoe forward or snapping it off the foot.
 const ankle=K.V(0,-.664,.035),rotated=ankle.clone().applyAxisAngle(K.V(1,0,0),pitch);
 d.boot.position.set(0,y+dip,z).add(ankle).sub(rotated);
}
function nbStraw(K){
 const C=0xc7a16a,S=0xa9875c,Y=0xd9b780,B=0x876551,T=K.T;
 const g=K.group(K.box(.126,.133,.066,C,0,.095,0),K.box(.208,.062,.066,C,0,.122,0),
  K.box(.096,.089,.072,Y,0,.204,0),K.box(.110,.031,.074,B,0,.077,0),K.box(.09,.021,.076,S,0,.171,0));
 for(const s of [-1,1]){
  const leg=K.box(.052,.084,.067,C,s*.042,.02,0);leg.rotation.z=s*.16;
  g.add(leg,K.box(.027,.073,.07,S,s*.091,.122,.001));
 }
 const wrap=K.box(.026,.188,.012,B,0,.108,.039);wrap.rotation.z=.52;g.add(wrap);
 const nail=K.group(K.cyl(.027,.023,.122,0x476082,0,-.006,0,10),K.cyl(.042,.041,.024,0x40516c,0,.064,0,10),K.cyl(.032,.035,.011,0xe6eefa,0,.081,0,10));
 nail.userData.nobaraEffect='pin';nail.rotation.x=Math.PI*.5;nail.position.set(.015,.102,.069);g.add(nail);
 for(const x of nail.children){x.castShadow=false;x.material=K.BM(x.material.color.getHex());}
 const light=K.BM(0xcce9ff,.01);light.depthWrite=false;const rim=new T.Mesh(new T.RingGeometry(.036,.044,16),light);
 rim.position.y=.088;rim.rotation.x=-Math.PI/2;nail.add(rim);
 const pin=K.group();pin.position.set(0,.087,0);nail.add(pin);
 return {g,nail,pin,light};
}
// Resonance: the left hand presents and braces the straw effigy, the hammer
// rises above her shoulder, then strikes its actual nail. The target echoes it.
MV.nobara=(K,me,foe)=>{
 const spot=side(K,me,1.2,.1),sign=me.home.x>=0?1:-1,start=spot.clone().add(K.V(1.38,0,.45*K.toward(me)));
 const tw=K.toward(me),end=spot.clone().add(K.V(2.09*sign,0,.64*tw)),V=K.V,T=K.T;
 const n=summon(K,'nobara',start,tw),b=n.b; n.o.userData.nobaraReview=true;n.o.userData.noSep=true;
 const doll=nbStraw(K);b.body.add(doll.g);doll.g.userData.nobaraEffect='doll';
 const faceIn=Math.atan2(spot.x-start.x,spot.z-start.z),ritual=Math.atan2(foe.pos.x-spot.x,foe.pos.z-spot.z),faceOut=Math.atan2(end.x-spot.x,end.z-spot.z);
 const aBlend=(a,b,u)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*u;
 const sm=(a,b,t)=>{const x=clamp01((t-a)/(b-a));return x*x*(3-2*x);};
 const baseR=[.253,.075,.061],baseL=[-.224,.054,.100];
 const seq=[
  [.34,baseR,baseL,[.11,0,0],-.36,.033],
  [.45,[.366,.24,.103],[-.152,.213,.258],[.084,-.10,-.025],-.66,.045],
  [.55,[.392,.510,.085],[-.142,.251,.337],[-.055,-.14,-.065],-.39,.043],
  [.635,[.336,.750,-.112],[-.143,.255,.354],[-.16,-.21,-.105],-.37,.056],
  [.687,[.252,.675,.174],[-.143,.237,.365],[.065,-.11,-.075],.67,.084],
  [.745,[.117,.48,.223],[-.143,.226,.370],[.248,.06,.034],2.13,.132],
  [.803,[.097,.338,.298],[-.143,.220,.367],[.286,.1,.04],2.42,.135],
  [.88,[.144,.253,.322],[-.132,.206,.345],[.179,.05,.024],2.72,.103],
  [1.05,[.259,.133,.219],[-.184,.169,.192],[.04,-.045,-.012],.55,.051],
  [1.225,baseR,baseL,[.045,.06,0],.17,.025],
  [1.36,baseR,baseL,[.07,0,0],.14,.032]
 ];
 let hit=false;
 function pose(t){
  let w=0,dist=0,phase='arrive',hopOut=0;
  if(t<.34){const u=clamp01(t/.34);n.o.position.lerpVectors(start,spot,u);n.o.position.y=4*u*(1-u)*.37;n.o.rotation.y=aBlend(faceIn,ritual,sm(.08,.32,t));dist=start.distanceTo(spot)*u;phase=u<.91?'hop':'plant';}
  else if(t>=1.51){const u=clamp01((t-1.51)/.43);n.o.position.lerpVectors(spot,end,u);n.o.position.y=.37*4*u*(1-u);n.o.rotation.y=faceOut;hopOut=Math.sin(Math.PI*u);phase='leave';}
  else{n.o.position.copy(spot);n.o.rotation.y=aBlend(ritual,faceOut,sm(1.19,1.51,t));phase=t<.55?'set':t<.68?'windup':t<.81?'strike':'recover';}
  let j=1;while(j<seq.length-1&&t>seq[j][0])j++;
  const [A,B]=[seq[j-1],seq[j]],k=sm(A[0],B[0],t),mix=i=>A[i].map((v,j)=>lerp(v,B[i][j],k)),rz=lerp(A[4],B[4],k);
  const cycle=.72,plant=.65,walkDist=dist+.094,gait=walkDist/cycle*Math.PI*2,sw=Math.cos(gait-.73)*w,bob=(1-Math.cos(gait*2-.47))*.0066*w,
   tuck=t<.34?Math.sin(Math.PI*clamp01(t/.34)):hopOut,dip=lerp(A[5],B[5],k)-bob+.084*sm(.324,.369,t)*(1-sm(.369,.443,t));
  const lead=Math.cos(gait-.12)*w,lag=Math.sin(gait-.62)*w,pivot=phase==='recover'?sm(1.22,1.36,t)*(1-sm(1.40,1.52,t)):0;
  b.body.position.set(.027*lead+.013*pivot,.766-dip-.009*pivot,.015*lag);
  b.body.rotation.set(...mix(3));b.body.rotation.x-=.14*tuck+(.033+.012*Math.sin(gait*2-.3))*w;
  b.body.rotation.y+=.092*lag-.16*tuck;b.body.rotation.z+=.041*Math.cos(gait-.49)*w+.035*pivot;
  b.head.rotation.set(.20*sm(.36,.51,t)*(1-sm(.90,1.05,t))-.047*w+.021*Math.sin(gait*2-1.1)*w,
   -.08*sm(.41,.63,t)-.065*lag,-.03-.025*Math.cos(gait-.35)*w);
  b.hair.rotation.z=.041*Math.sin(gait-1.48)*w;
  const stride=[],stance=[];
  for(const [i,l] of [b.lL,b.lR].entries()){
   const u=(walkDist/cycle+i*.5)%1,p=clamp01((u-plant)/(1-plant)),strideHalf=cycle*plant*.5;
   // During contact the shoe moves backward locally at exactly the root's forward rate.
   const z=(u<plant?strideHalf-cycle*u:lerp(-strideHalf,strideHalf,sm(0,1,p)))*w+(i===0?.103:-.099)*(1-w);
   const lift=Math.pow(Math.sin(Math.PI*p),1.4)*w*.071;
   const pivotStep=i===0?pivot*.043:pivot*.008,lead=phase==='leave'?1-i:i;
   const knee=.026+lift*.59+tuck*(lead?.112:.088)+pivotStep*.6,swing=z+tuck*(lead?-.198:.167)+pivotStep*(i?-1:1);stride.push([swing,knee]);stance.push(u<plant&&w>.995);
   l.position.y=.766-dip;const pitch=hopOut*(lead?.047:-.062);
   nbStep(K,l,lift+tuck*(lead?.135:.080)+pivotStep,swing,knee,dip,pitch);
  }
  // Drape from the hips; follow the nearer thigh during the tuck so the skirt stays continuous.
  const sk=b.skirt,skp=sk.geometry.attributes.position,rest=b.skirtRest;sk.position.y=b.body.position.y;sk.position.x=b.body.position.x*.54;
  const sides=40;
  for(let j=0;j<skp.count;j++){
   const i=j*3,y=rest[i+1],q=(j%sides)/sides*2*Math.PI,c=Math.cos(q),s=Math.sin(q),w=sm(-.012,.235,-y);
   const a=Math.abs(c)>.06?rest[i]/c:Math.abs(rest[i-3]),d=(Math.abs(s)>.06?Math.abs((rest[i+2]-(y<-.20?.010:y<-.13?.008:0))/s):.15);
   const across=sm(-.75,.75,c),thigh=lerp(stride[0][0],stride[1][0],across),knee=lerp(stride[0][1],stride[1][1],across);
   // Rounded-square cross section opens softly over both knees during the hop.
   const x=Math.sign(c)*Math.pow(Math.abs(c),1-.36*w)*(a+.035*w+.026*tuck*w);
   const z=Math.sign(s)*Math.pow(Math.abs(s),1-.35*w)*(d+.039*w+.072*tuck*w)+w*(thigh*.49+knee*.55)+.019*w;
   skp.setXYZ(j,x,y,z);
  }
  skp.needsUpdate=true;
  doll.g.visible=t>=.365&&t<=1.21;
  const handover=sm(.365,.52,t)*(1-sm(.94,1.21,t));
  doll.g.position.set(-.16+.095*handover,.196+.026*handover,.15+.238*handover);
  doll.g.rotation.set(-1.18*handover,0,-.22-.43*handover);
  doll.nail.position.z=.069-(hit?.068*sm(.76,.84,t):0);
  doll.light.opacity=.6*sm(.40,.48,t)*(1-sm(.70,.83,t));
  doll.g.updateWorldMatrix(true,true);
  const nail=b.body.worldToLocal(doll.pin.getWorldPosition(V()));
  const poseQ=new T.Quaternion().setFromAxisAngle(V(1,0,0),rz);
  const aim=V(...mix(1)).add(V(.055*tuck+.048*hopOut+.014*w,.027*Math.abs(sw)+.198*tuck,-.077*tuck+.096*sw));
  const left=V(...mix(2)).add(V(-.10*tuck-.012*w,.051*Math.abs(sw)+.080*tuck,.16*tuck-.182*Math.cos(gait-.92)*w));
  nbArm(K,b,'aL',left,V(-.13,-.83,-.40));
  const match=sm(.693,.748,t)*(1-sm(.799,.86,t)),marker=V(0,.214,.110);
  if(match>0)aim.lerp(nail.clone().sub(marker.clone().applyQuaternion(poseQ)),match);
  const rightPole=V(.32,-.28,-.82).lerp(V(.44,-.9,-.32),sm(.692,.748,t));
  function aimHammer(){
   nbArm(K,b,'aR',aim,rightPole);b.aRf.updateWorldMatrix(true,false);
   const base=b.body.getWorldQuaternion(new T.Quaternion()),inv=b.aRf.getWorldQuaternion(new T.Quaternion()).invert();
   const elbow=b.body.worldToLocal(b.aRf.getWorldPosition(V())),grip=b.body.worldToLocal(b.hammerGrip.getWorldPosition(V()));
   const towardSleeve=elbow.sub(grip).normalize(),axis=V(0,1,0).applyQuaternion(poseQ),outward=axis.clone().add(V(.24+.065*hopOut+.13*sm(.34,.445,t)*(1-sm(.552,.64,t)),0,0)).normalize();
   const d=outward.dot(towardSleeve),limit=Math.max(-.50,Math.min(.23,d));
   const free=outward.clone().addScaledVector(towardSleeve,-d).normalize().multiplyScalar(Math.sqrt(1-limit*limit)).addScaledVector(towardSleeve,limit);
   const roll=new T.Quaternion().setFromUnitVectors(axis,free).multiply(poseQ);
   b.hammerGrip.quaternion.copy(inv.multiply(base).multiply(roll));
   b.hammerGrip.updateWorldMatrix(true,true);
   return b.body.worldToLocal(b.hammer.localToWorld(marker.clone()));
  }
  let strike=aimHammer();
  if(match>.07)for(let pass=0;pass<7;pass++){aim.addScaledVector(nail.clone().sub(strike),match*.77);strike=aimHammer();}
  // Clearance guard checks both sleeve volumes. Contact with the palm is intentional.
  const cuffs=[[b.aRf,-.167,-.024,.046],[b.aR,-.219,-.025,.050]];
  let clearance=Infinity,clipPoint=null;
  for(const [y,z,r] of [[-.055,0,.024],[-.027,0,.027],[.024,0,.027],[.071,0,.026],[.117,0,.025],[.159,0,.024],[.199,0,.025],[.211,.079,.040],[.209,-.035,.041],[.181,-.097,.028],[.165,-.132,.018]]){
   const p=b.hammer.localToWorld(V(0,y,z));
   for(const [arm,lo,hi,rad] of cuffs){const q=arm.worldToLocal(p.clone()),cy=Math.max(lo,Math.min(hi,q.y));const d=Math.hypot(q.x,q.y-cy,q.z)-rad-r;if(d<clearance){clearance=d;clipPoint=[arm===b.aRf?'fore':'upper',y,z,d];}}
  }
  const err=strike.distanceTo(nail);
  n.o.userData.nobaraPose={t,phase,err,clearance,clipPoint,head:strike.toArray(),pin:nail.toArray(),arm:b.body.worldToLocal(b.aRf.getWorldPosition(V())).toArray(),doll:doll.g.visible,stance,feet:[b.lL,b.lR].map(l=>l.userData.boot.getWorldPosition(V()).toArray()),nailShown:doll.g.visible&&doll.light.opacity>.4};
 }
 K.add(n.o,e=>{
  const t=e.t;if(t>=2.04)return false;pose(t);
  if(t>=.34&&!e.planted){e.planted=true;K.dust(spot.clone().setY(.035),4,.087,0xd2c7af,.36);}
  if(t>=1.94&&!e.exitPlanted){e.exitPlanted=true;K.dust(end.clone().setY(.026),3,.071,0xd2c7af,.28);}
  if(t>.75&&!hit){
   hit=true;const point=doll.pin.getWorldPosition(V()),c=K.chest(foe);
   n.o.userData.nobaraHit={contact:n.o.userData.nobaraPose.err};
   const p=K.glow(.114,0xd9e8ff,.79);p.position.copy(point);p.castShadow=false;p.userData.nobaraEffect='spark';p.material.depthWrite=false;
   K.add(p,e=>{const k=e.t/.15;p.scale.setScalar(1+1.9*k);p.material.opacity=.79*(1-k);return k<1;});
   for(let i=0;i<6;i++){
    const spark=K.glow(.036,0xa3adf4,.77),a=i*2.40; spark.castShadow=false;spark.material.depthWrite=false;spark.userData.nobaraEffect='spark';
    K.add(spark,e=>{const k=e.t/.21;spark.position.copy(point).add(V(Math.cos(a)*k*.28,.05+k*.35,Math.sin(a)*k*.28));spark.material.opacity=.77*(1-k);return k<1;});
   }
   for(let i=0;i<3;i++)K.at(i*.12,()=>K.ring(K.chest(foe),i===0?0xcbd0ff:0xa6b4ff,1.8,.45,.6));
   K.impact(.1,1.6);K.knock(foe,1.2);
  }
  return true;
 });
 return .75;
};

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
MV.gojo_shades=(K,me)=>{const X=S3.kit,o0=me.o,b=me.b;if(!b.shades)return 0;X.view(K,me,0,2.05,me.key==='a'?.12:-.12);me.flags.hold=K.now()+2.05;S3.tj.body(K,me,[[.3,{lean:-.03}],[.8,{lean:-.1,twist:.08}],[1.7,{lean:-.06}],[2,{}]]);K.pose(me,{aL:-.05,aLz:.1},1.9);
 // the round dark glasses ride up in his fingers, settle on his nose, and one finger pushes them home
 const sh=b.shades;S3.reach(me,'aR',()=>X.onHead(K,me,.02,sh.position.y+.17,.25),1.45);
 K.at(.12,()=>{if(me.o!==o0)return;b.blind.visible=false;b.eyes.visible=true;sh.visible=true;sh.scale.setScalar(1.2);K.add(K.group(),e=>{if(me.o!==o0)return false;const k=clamp01(e.t/.5),q=k*k*(3-2*k);sh.position.set(0,-.24*(1-q)-(e.t>.7&&e.t<.95?.03:0)-.04,.09*(1-q));sh.rotation.x=.5*(1-q);if(e.t>=1.75){sh.position.set(0,0,0);sh.rotation.x=0;sh.scale.setScalar(1);sh.visible=false;b.eyes.visible=false;b.blind.visible=true}return e.t<1.75})});
 K.at(1.0,()=>{for(const x of [-.075,.075])K.at(x>0?.08:0,()=>X.glint(K,()=>X.onHead(K,me,x+.03,.23,.2),.13,.4,[0x9fb8d8,0xe8f4ff,0xffffff],{n:4}));X.sweep(K,[X.onHead(K,me,-.15,.12,.22),X.onHead(K,me,0,.18,.24),X.onHead(K,me,.15,.26,.22)],.03,'rfire',[0xbfe0ff,0xffffff,0xffffff],.22,.4)});return 0};
// Yuji: Divergent Fist: Yuji's punch lands with just a dent ripple; a beat passes, then his lagging cursed energy catches
// up and hits a second time from inside.
MV.divergent_fist=(K,me,foe)=>{const f=foe.pos.clone().sub(me.pos).setY(0).normalize(),r=K.V(f.z,0,-f.x),start=me.pos.clone().addScaledVector(r,-1.5).addScaledVector(f,-.4),at=foe.pos.clone().addScaledVector(f,-.98).addScaledVector(r,-.12);
 // he runs up in front of the enemy, plants, and drives the right straight home; the fist lands first and small, and the
 // cursed energy catches up a beat later through the same spot
 const y=summon(K,'yuji',start,K.toward(me)),b=y.b,b0=b.body.position.y;let h1=false,h2=false;y.o.rotation.y=Math.atan2(at.x-start.x,at.z-start.z);
 K.add(y.o,(e)=>{const t=e.t;if(t<.4){y.o.position.lerpVectors(start,at,ease(t/.4));legs(b,t,1);b.aR.rotation.x=.6;b.aL.rotation.x=-.7;b.body.rotation.y=.35*t/.4}
  else if(t<1.2){legs(b,0,0);y.o.rotation.y=Math.atan2(foe.pos.x-y.o.position.x,foe.pos.z-y.o.position.z);b.lL.rotation.x=-.45;b.lR.rotation.x=.5;b.body.position.y=b0-.06;const w=clamp01((t-.4)/.1),k=ease(clamp01((t-.5)/.07));b.body.rotation.y=.35+.3*w-1.2*k;b.body.rotation.x=.22*k;b.aR.rotation.x=.6+.5*w*(1-k)-2.2*k;b.aL.rotation.x=-.7+1.2*k;if(b.aRf)b.aRf.rotation.x=-1.6*w*(1-k);if(b.aLf)b.aLf.rotation.x=-1.4*k;const c=K.chest(foe);
   if(t>.57&&!h1){h1=true;K.impact(.05,.8);K.ring(c,0xffffff,.5,.2,.6);S3.kit.streaks(K,c,8,.8,.2,0xffffff,{w:.04,len:.3});K.pose(foe,{lean:.25,crouch:.1},.25)}
   if(t>.85&&!h2){h2=true;K.impact(.12,2.2);K.knock(foe,2.4,.7);K.dust(foe.pos,6,.24)}}
  else{if(!e.ex){e.ex=1;b.aL.rotation.x=b.aR.rotation.x=0;if(b.aRf)b.aRf.rotation.x=0;if(b.aLf)b.aLf.rotation.x=0;b.body.rotation.set(0,0,0);b.body.position.y=b0;b.lL.rotation.x=b.lR.rotation.x=0;S3.ex(K,y,me,.1,'run',{speed:8})}return !!y.o.parent&&!y.gone}return true});
 return .85};
// Toge Inumaki: Cursed Speech: Inumaki steps in, unzips his collar to show the snake-eye-and-fang seal at his mouth, and
// his voice rolls out in waves that lock the enemy in place (no text).
MV.inumaki=(K,me,foe)=>{const p=side(K,me,1.2,.2);const n=summon(K,'inumaki',p.clone().add(K.V(1.2,0,0)),K.toward(me));


 const b=n.b,P=b.collar.geometry.attributes.position,rest=new Float32Array(P.array),V=K.V;
 const ramp=(a,b,t)=>{const u=clamp01((t-a)/(b-a));return u*u*(3-2*u);},T=K.T;
 const start=p.clone().add(V(1.2,0,0)),face0=n.o.rotation.y,axis0=V(0,1,0),out=p.clone().sub(me.pos).setY(0).normalize(),outYaw=Math.atan2(out.x,out.z);
 const turn=(a,b,u)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*u;
 const limb=[b.lR,b.lL].map(l=>{const g=l.userData.trousers.geometry;return {l,g,skin:g.attributes.position,base:new Float32Array(g.attributes.position.array),boot:l.userData.boot};});
 function foot(f,z,y,tilt,k){
  const body=b.body.position,hip=V(body.x*.68,body.y-.79,body.z).applyAxisAngle(V(1,0,0),-f.l.rotation.x),ank=V(0,-.695,.018),toe=V(0,y,z),goal=ank.clone().add(toe);
  const d=goal.clone().sub(hip),len=Math.max(.01,d.length()),unit=d.clone().multiplyScalar(1/len),pole=V(0,0,1).addScaledVector(unit,-unit.z).normalize(),knee=hip.clone().lerp(goal,.48).addScaledVector(pole,Math.min(.23,Math.sqrt(Math.max(0,.365**2-(len*.5)**2))*.68+k*.34));
  const mid=hip.clone().lerp(ank,.48);
  for(let i=0;i<f.skin.count;i++){
   const j=i*3,u=clamp01(-f.base[j+1]/.695),v=u<.48?hip.clone().lerp(knee,u/.48):knee.clone().lerp(goal,(u-.48)/.52),ref=u<.48?V(0,0,0).lerp(ank,u):ank.clone().multiplyScalar(u);
   f.skin.setXYZ(i,f.base[j]+v.x-ref.x,f.base[j+1]+v.y-ref.y,f.base[j+2]+v.z-ref.z);
  }
  f.skin.needsUpdate=true;f.g.computeVertexNormals();
  f.boot.rotation.x=tilt;f.boot.position.copy(toe).add(ank).sub(ank.clone().applyAxisAngle(V(1,0,0),tilt));
 }
 function arms(key,w,pole){
  const a=b[key],e=b[key+'f'],d=w.clone().sub(a.position),A=.228,B=.22,r=Math.max(.044,Math.min(A+B-.004,d.length()));d.normalize();
  const u=(A*A-B*B+r*r)/(2*r),bend=pole.addScaledVector(d,-pole.dot(d)).normalize(),q=d.clone().multiplyScalar(u).addScaledVector(bend,Math.sqrt(Math.max(0,A*A-u*u))),v=d.multiplyScalar(r).sub(q),down=V(0,-1,0);
  a.quaternion.setFromUnitVectors(down,q.normalize());e.quaternion.setFromUnitVectors(down,v.normalize().applyQuaternion(a.quaternion.clone().invert()));
  return a.position.clone().add(q.multiplyScalar(A)).add(v.applyQuaternion(a.quaternion).multiplyScalar(B));
 }
 // Contact -> loaded low -> passing -> toe-off/high. Distances are authored in world stride space.
 // Keys map gait phase to lift, boot pitch, knee bend and lateral swing; contact is locked by -distance.
 const gaitBody=[[0,-.005,.22,.018],[.12,-.025,.70,.048],[.29,-.009,1,.027],[.44,.014,.70,.013],[.54,.009,.15,.022],[.63,-.021,-.65,.042],[.79,-.006,-1,.025],[.93,.011,-.58,.012],[1,-.005,.22,.018]];
 const flightKeys=[[0,.006,.18,.015],[.17,.061,.29,.055],[.43,.108,.10,.074],[.71,.058,-.13,.032],[1,0,-.12,.007]];
 function keys(ps,u){let i=1;while(i<ps.length-1&&u>ps[i][0])i++;const a=ps[i-1],z=ps[i],k=ramp(a[0],z[0],u);return a.slice(1).map((v,j)=>lerp(v,z[j+1],k));}
 const stride=1.48,steps=[{start:.537,plant:.56},{start:.037,plant:.59}];
 function stepFoot(i,dist){const {start,plant}=steps[i],q=(dist/stride+start)%1,front=(i===0?.355:.427),rear=front-plant*stride;
  if(q<plant){const pitch=q<.09?-.12*(1-ramp(0,.09,q)):.18*ramp(plant-.096,plant,q);
   const rise=(pitch>=0?.12:.055)*Math.abs(Math.sin(pitch));return [front-q*stride,rise,pitch,.024+.071*ramp(.015,.13,q)*(1-ramp(.14,.34,q))];}
  const u=(q-plant)/(1-plant),[lift,pitch,bend]=keys(flightKeys,u);return [lerp(rear,front,ramp(0,1,u)),lift,pitch,bend];}
 function pose(t,kind='',dist=0,amp=0){
  const open=ramp(.539,.634,t)*(1-ramp(1.11,1.36,t)),reach=ramp(.518,.560,t)*(1-ramp(.635,.782,t)),close=ramp(1.01,1.13,t)*(1-ramp(1.29,1.43,t)),grip=Math.max(reach,close),voice=ramp(.565,.68,t)*(1-ramp(.99,1.23,t));
  for(let i=0;i<P.count;i++){const j=i*3,x=rest[j],y=rest[j+1],z=rest[j+2],f=clamp01((z+.016)/.146),r=clamp01((y-.483)/.158);P.setXYZ(i,x+Math.sign(x)*.014*open*r*f,y-.134*open*r*f,z+.029*open*r*f);}
  P.needsUpdate=true;b.collar.geometry.computeVertexNormals();b.zip.visible=grip>.02||open>.02;b.zip.position.set(.018,.619-.119*open,.128+.023*open);b.seal.visible=open>.71;
  const gait=kind==='exit',phase=(dist/stride+.53)*2*Math.PI,sw=Math.cos(phase),[rise,shift,lean]=keys(gaitBody,(dist/stride+.037)%1),dip=.023*reach+.033*voice-(gait?rise*amp:0);
  b.body.position.set((gait?.022*shift*amp:0)-.021*grip+.025*voice,.79-dip,.025*voice);
  b.body.rotation.set((gait?(.095+lean)*amp:0)+.07*reach+.122*voice,.069*amp*sw-.15*grip+.18*voice,.030*amp*shift-.045*grip);
  b.head.rotation.set(.14*reach-.23*voice-.045*amp,-b.body.rotation.y*.74+.07*voice,-b.body.rotation.z*.55);
  for(let i=0;i<2;i++)foot(limb[i],...(gait?stepFoot(i,dist):[i?.066:-.04,0,0,.018]));
  const free=V(.231,.057+.087*amp*Math.abs(sw),.044+.120*amp*sw+.10*voice),target=b.zip.position.clone().add(V(.009,-.007,.036));
  const hand=arms('aR',free.lerp(target,grip),V(-.76,-.61,-.26));
  arms('aL',V(-.235-.032*voice,.054+.13*voice+.07*amp*Math.abs(sw),.053-.098*amp*sw+.085*voice),V(.18,-.48,-1));
  n.o.userData.toge={open,reach,voice,seal:b.seal.visible,gait:kind,grab:grip>.995,handGap:hand.distanceTo(target)};
 }
 K.add(n.o,e=>{let t=e.t;
  if(t<.525){
   const real=t;t=t*.35/.525;
   const q=clamp01((t-.045)/.247),u=ramp(.033,.304,t);
   const yaw=turn(-Math.PI*.5,face0,ramp(.218,.334,t));
   const launch=ramp(.045,.093,t),extend=1-ramp(.222,.283,t),tuck=launch*extend;
   const spin=2*Math.PI*(q+.077*Math.sin(Math.PI*2*q));
   const bounce=.49*4*q*(1-q),drop=.055*ramp(.283,.305,t)+.042*Math.sin(Math.PI*ramp(.29,.345,t))+.047*Math.sin(Math.PI*ramp(0,.054,t));
   pose(Math.min(.285,t),t<.045?'ready':t<.292?'flip':'land',0,0);
   b.body.position.y-=drop;
   b.body.rotation.x+=.18*tuck+.16*ramp(.28,.325,t);
   b.head.rotation.x+=.16*tuck;
   for(let i=0;i<2;i++){
    const f=limb[i];f.l.rotation.x=-.70*tuck-(i?.14:.04)*tuck;
    foot(f,(i?.066:-.04)+.30*tuck,.13*tuck+drop,0,.15*tuck);
   }
   if(t<.303){
    arms('aR',V(.235-.08*tuck,.030+.43*tuck,.067+.244*tuck),V(-.9,-.58,-.2));
    arms('aL',V(-.236+.05*tuck,.042+.36*tuck,.071+.229*tuck),V(.9,-.57,-.2));
   }
   n.o.rotation.set(0,yaw,0);
   n.o.quaternion.multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),spin));
   const waist=V(0,.84,0),pivot=waist.clone().applyQuaternion(n.o.quaternion);
   n.o.position.lerpVectors(start,p,u).add(waist).sub(pivot);n.o.position.y+=bounce;
   n.o.userData.toge.inverted=Math.cos(spin)<-.25;
  }else if(t<1.4){n.o.position.copy(p);n.o.rotation.set(0,turn(face0,outYaw,ramp(1.18,1.40,t)),0);
   for(const f of limb)f.l.rotation.x=0;
   pose(t);
   const recover=.073*(1-ramp(.525,.580,t));b.body.position.y-=recover;
   for(let i=0;i<2;i++){const u=i?ramp(1.275,1.4,t):ramp(1.18,1.36,t),q=stepFoot(i,0);foot(limb[i],lerp(i?.066:-.04,q[0],u),.046*Math.sin(Math.PI*u)+q[1]*u,q[2]*u,.025);}
   if(e.t>.65&&!e.w){e.w=1;for(let i=0;i<4;i++)K.at(i*.14,()=>{const from=K.head({pos:n.o.position,h:n.h}),to=K.chest(foe);const r=K.ring(from,0xd6c6ff,.6,.5,.55);K.add(K.group(),(e2)=>{r.position.lerpVectors(from,to,clamp01(e2.t/.45));return e2.t<.45})});
    K.at(.45,()=>{foe.flags.hold=K.now()+1;foe.vel.set(0,0,0);K.pose(foe,{aL:0,aR:0,lean:.05},1);K.flatRing(foe.pos.clone().setY(.16),0xd6c6ff,1.6,.5)})}}


  else{
   const dt=t-1.4,k=clamp01(dt/(5.5/7));if(k>=1)return false;
   const u=k<.23?k*k/.46:k-.115,dist=3.35*u/.885;
   n.o.position.copy(p).addScaledVector(out,dist);n.o.rotation.y=outYaw;
   pose(t,'exit',dist,ramp(.006,.175,dt));
  }return true});
 return .9};

// Domain Amplification: a clear pale-blue shell closes around the enemy; the sparks of their technique inside it go out
// one by one, and the shell holds them still, then shrinks away.
MV.domain_amp=(K,me,foe)=>{S3.tj.body(K,me,[[.1,{crouch:.12,lean:.05,lL:-.12,lR:.12}],[.6,{crouch:.1,lean:.05,lL:-.12,lR:.12}],[.9,{}]]);const T=K.T;const sh=S3.kit.mesh(new S3.kit.T.SphereGeometry(1,32,20),S3.kit.bubble(0xbfe6ff,.22));sh.material.side=T.DoubleSide;const sparks=[];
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
MV.supernova=(K,me,foe)=>{me.hover=.15;K.pose(me,{aR:-3});const o=K.group(),sun=S3.kit.mesh(new K.T.SphereGeometry(.17,32,22),S3.kit.magma([0xb81404,0xf4500c,0xffd050])),hal=S3.kit.facing(S3.kit.sprite('halo',.75,.75,[0xff4a10,0xffa040],{o:.75}));o.add(hal,sun);let st=0,from,to;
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
 blue:{d:1.4,len:1.5},red:{d:.7,len:1},purple:{k:'big',d:1.5,len:2.6},domain:{k:'big',d:.9,len:2.2},unlimited_void:{k:'big',d:1.6,len:2.5},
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
