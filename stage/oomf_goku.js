// OOMF-1221 Goku: Kamehameha with depth and force (prototype; overrides MV.kamehameha from goku.js, same timing).
// Anime (DBZ): Goku cups both hands at his hip, the blue light swells and leaks between his fingers while the air
// pulls in and pebbles lift off the ground; on "HA!" he steps in and thrusts, a beam with a white-hot core and a
// bulging head pours out, his feet are driven back across the ground, and the hit blows up into a dome of light.
(function(){'use strict';const S3=window.STAGE3D;if(!S3||!S3.oomf||!S3.moves.kamehameha)return;const MV=S3.moves,O=S3.oomf;const {clamp01,ease,aimAt}=S3.fx;
const kameCharge=(K,me,dur,extra={})=>{const sd=me.home.x>=0?1:-1;K.pose(me,{twist:sd*.95,lLz:-.35,lRz:.35,crouch:.14,aR:.5,aRz:-.2,aRf:-1.3,aL:.35,aLz:1.15,aLf:-.7,lean:-.05,...extra},dur)};
const kameFire=(K,me,dur,extra={})=>K.pose(me,{twist:0,lLz:-.3,lRz:.3,aL:-1.25,aR:-1.25,aLf:-.2,aRf:-.2,aLz:.45,aRz:-.45,crouch:.1,lean:.1,...extra},dur);
const BLUE=0x2f7dff,CORE=0xe8f6ff;
if(S3.oomfOn&&S3.oomfOn.has('kamehameha'))S3.moves.kamehameha=(K,me,foe)=>{const tw=K.toward(me);const palms=()=>K.hand(me,'aL').lerp(K.hand(me,'aR'),.5);
 K.lamp(0x4aa0ff,(e)=>e.t<2.2&&[(e.t<1.3?K.chest(me):K.chest(me).lerp(K.chest(foe),.5)),e.t<1?e.t*.6:e.t<1.3?.6+(e.t-1)*1.3:e.t<1.8?1:Math.max(0,1-(e.t-1.8)/.35)],2.8);
 // charge: the ball swells between his palms, energy is drawn in, the ground under him starts to give
 kameCharge(K,me,1);K.at(.75,()=>kameCharge(K,me,.25,{crouch:.22,lean:-.1}));
 const ball=O.orb(K,.06,BLUE,CORE,{halo:7});K.add(ball,(e)=>{ball.position.copy(palms());const k=clamp01(e.t/1);ball.scale.setScalar(1+ease(k)*4.6*(1+Math.sin(e.t*34)*.07));ball.tick(e.t);if(e.t>=1){ball.visible=false;return false}return true});
 O.chargeIn(K,palms,0x6ab4ff,1,{n:26,r:2.4,feet:me});
 for(let i=0;i<O.few(K,8);i++){const r=K.box(.09+Math.random()*.08,.08,.1,0x7d7060);const a=Math.random()*6.28,d=.45+Math.random()*.6;r.position.copy(me.pos).add(K.V(Math.cos(a)*d,.05,Math.sin(a)*d));const sp=.5+Math.random()*.9,t0=.2+Math.random()*.3;
  K.add(r,(e,dt)=>{if(e.t<t0)return true;if(e.t<1.05){r.position.y+=dt*sp*(1+Math.sin(e.t*40)*.3);r.rotation.x+=dt*4;r.rotation.z+=dt*3}else r.position.y=Math.max(.05,r.position.y-dt*6);return e.t<1.5})}
 // release: he plants and thrusts, the beam pours out, his feet are shoved back
 K.at(1,()=>{kameFire(K,me,1.2,{crouch:.16,lean:.18});O.stomp(K,me,1.3);O.skid(K,me,.45,.9);
  const from=K.chest(me).add(K.V(0,-.05,tw*.55)),to=K.chest(foe);const L=from.distanceTo(to);const bm=O.flowBeam(K,.4,BLUE,CORE,{sparks:60,wave:.12});aimAt(bm,from,to);
  K.add(bm,(e,dt)=>{bm.updateMatrixWorld(true);const k=clamp01(e.t/.22);bm.setLen(L*ease(k));
   const R=e.t<.08?.55+e.t*5:e.t<.85?1+Math.sin(e.t*45)*.07:Math.max(.001,1-(e.t-.85)/.3);bm.setR(R);bm.tick(e.t,dt);
   if(e.t>=.22&&!e.hit){e.hit=1;O.burst(K,to.clone(),0x4a9cff,{size:1.7,dir:to.clone().sub(from),core:CORE,hs:.14,shake:3});K.knock(foe,3.4,.9)}
   // while the beam holds him, it keeps tearing at the point of contact
   if(e.hit&&e.t<.85&&Math.random()<.5){const p=bm.userData.head.getWorldPosition(K.V());O.spark(K,p,K.V((Math.random()-.5)*6,Math.random()*4,(Math.random()-.5)*6),Math.random()<.5?CORE:0x6ab4ff,.3,.2)}
   return e.t<1.15});
  // the push of the beam ripples the ground beneath it
  for(let i=0;i<3;i++)K.at(.05+i*.12,()=>K.flatRing(from.clone().lerp(to,.25+i*.25).setY(.16),0xa8d0ff,1.4,.35,.35))});
 return 1.3};
// Spirit Bomb: both arms raised, streams of energy pour in from every side of the stage and the sky into a great
// pale-blue sphere that keeps swelling, the wind of it pulling dust toward him; he hurls it, it sinks onto the enemy
// grinding him into the ground, then detonates into a dome of light with a shockwave rolling across the floor
const SB=0x8fd0ff,SB2=0xe6f8ff;
if(S3.oomfOn&&S3.oomfOn.has('spirit_bomb'))S3.moves.spirit_bomb=(K,me,foe)=>{S3.tj.body(K,me,[[.4,{lL:-.15,lR:.15,crouch:.06}],[1.9,{lL:-.18,lR:.18,crouch:.1}],[2.15,{lL:-.3,lR:.22,twist:-.2,lean:.2}],[2.6,{lL:-.25,lR:.18,lean:.1}],[2.9,{}]],{own:true});
 let sbPos=null;K.lamp(0x9fd8ff,(e)=>e.t<3.9&&[sbPos||K.head(me),e.t<1.9?e.t/1.9*.8:e.t<3.1?.8+(e.t-1.9)*.17:Math.max(0,1-(e.t-3.1)/.8)],3);K.pose(me,{aL:-3,aR:-3,aLz:.25,aRz:-.25},2.3);
 const bomb=O.orb(K,1,SB,SB2,{halo:2.6,haloOp:.35,hot:1.1,hotOp:.45,wave:.05,rim:2.5});let sc=.05;bomb.scale.setScalar(sc);const top=()=>K.head(me).add(K.V(0,.55+sc,0));
 // energy pouring in from everywhere: long streaks converging on the sphere
 for(let i=0;i<O.few(K,40);i++)K.at(i*.045,()=>{const m=O.sprite(K,i%3?0xc8ecff:0xffffff,.22,.95);const a=Math.random()*6.28,from=me.pos.clone().add(K.V(Math.cos(a)*7,1.5+Math.random()*4,Math.sin(a)*7));const life=.55+Math.random()*.25;
  K.add(m,(e)=>{const k=clamp01(e.t/life);m.position.lerpVectors(from,top(),k*k);if(Math.random()<.3)O.spark(K,m.position.clone(),K.V(0,0,0),0xc8ecff,.2,.05,0);return k<1})});
 O.chargeIn(K,top,SB,1.9,{n:20,r:3,core:SB2,feet:me});for(let i=0;i<O.few(K,6);i++)K.at(.3+i*.25,()=>K.dust(me.pos.clone().add(K.V((Math.random()-.5)*3,0,(Math.random()-.5)*3)),2,.15,0xbcae94,.4));
 let from;K.add(bomb,(e,dt)=>{const t=e.t;sbPos=bomb.position;bomb.tick(t);
  if(t<1.9){sc=.05+ease(clamp01(t/1.9))*1.6;bomb.position.copy(top())}
  else if(t<2.6){if(!from){from=bomb.position.clone();K.pose(me,{aL:-1.9,aR:-1.9,lean:.2},.5);O.skid(K,me,.25,.4);O.stomp(K,me,1.2)}const k=ease((t-1.9)/.7);bomb.position.lerpVectors(from,K.chest(foe).add(K.V(0,.6,0)),k);if(Math.random()<.6)O.spark(K,bomb.position.clone().add(K.V((Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2)),K.V(0,-1,0),SB2,.3,.2,0)}
  else if(t<3.1){if(!e.hit){e.hit=1;K.impact(.2,3);K.knock(foe,.6,-1);O.burst(K,foe.pos.clone().setY(.4),SB,{size:1.4,core:SB2,lines:false,smoke:false})}bomb.position.copy(K.chest(foe)).add(K.V(0,.4-(t-2.6)*.8,0));sc=1.6+(t-2.6)*.5;
   // the ground giving way under the weight: cracks of light, dust squeezed out, rocks lifting
   if(Math.random()<.5)K.dust(foe.pos.clone().add(K.V((Math.random()-.5)*2,0,(Math.random()-.5)*2)),1,.18,0xbcae94,.3);if(Math.random()<.25)O.debris(K,foe.pos.clone().setY(.05),1,0x6e6252,.8)}
  else{if(!e.burst){e.burst=1;const c=foe.pos.clone().setY(.6);O.burst(K,c,SB,{size:3,core:SB2,hs:.2,shake:4,smokeCol:0x9aa8b8});K.flatRing(foe.pos.clone().setY(.18),SB2,7,1,.55);K.at(.12,()=>K.flatRing(foe.pos.clone().setY(.19),SB,5,.8,.45));K.scorch(foe.pos,2,0x2a2a3a,.5,6);for(let i=0;i<O.few(K,8);i++)K.at(i*.04,()=>O.dark(K,c.clone().add(K.V((Math.random()-.5)*3,Math.random(),(Math.random()-.5)*3)),0xc8d4e0,2.2,1.1,.6))}
   const k=(t-3.1)/.6;sc=1.85+k*2.2;bomb.traverse(m=>{if(m.material){if(m.material.uniforms)m.material.uniforms.uOp.value=.9*(1-k);else m.material.opacity=Math.min(m.material.opacity,.9*(1-k))}});if(k>=1)return false}
  bomb.scale.setScalar(sc);return true});
 return 2.6};
})();
