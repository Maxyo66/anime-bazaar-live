// OOMF-1221 batch 1: extra depth and force laid over Naruto, Ichigo, Misaka and Frieren's signature moves. Each move
// keeps its own choreography, timing and hit (S3.oomf.wrap); these only add the layers the anime shows.
(function(){'use strict';const S3=window.STAGE3D;if(!S3||!S3.oomf)return;const O=S3.oomf,{wrap,burst,bolt,skid,stomp,spark,chargeIn,flowBeam,speedLines,shock,debris,dark,sprite,few}=O;const {clamp01,ease,aimAt}=S3.fx;
const fwdOf=(K,me)=>K.other(me).pos.clone().sub(me.pos).setY(0).normalize();
// ---------- Naruto ----------
// Rasengan (Naruto Shippuden): wind whips round him while the ball is churned; on contact the sphere grinds into the
// target for a beat, chakra spraying off it in a spiral, before it bursts and spins the enemy away, gouging the ground
wrap('rasengan',(K,me,foe,o,r,live)=>{const CH=0x5ab8ff,CH2=0xc8ecff;
 chargeIn(K,()=>live()&&K.hand(me,'aR',.09),CH,.6,{n:16,r:1.3,core:CH2,feet:me,dustCol:0xc8bca8});
 // the grind: spiral sparks thrown tangentially off the ball at the point of contact
 K.at(.9,()=>{const c=K.chest(foe),d=c.clone().sub(K.hand(me,'aR')).normalize(),side=K.V(0,1,0).cross(d).normalize(),up=d.clone().cross(side);
  K.impact(.06,1.2);for(let i=0;i<few(K,22);i++)K.at(i*.006,()=>{const a=i*.9,v=side.clone().multiplyScalar(Math.cos(a)).addScaledVector(up,Math.sin(a)).multiplyScalar(5).addScaledVector(d,1.5);spark(K,c.clone().addScaledVector(d,-.15),v,i%2?CH:CH2,.3,.2,1)})});
 K.at(.95,()=>{const c=K.chest(foe),d=c.clone().sub(K.hand(me,'aR')).normalize();burst(K,c,CH,{size:1.25,dir:d,core:CH2,hs:.1,shake:2.6,crater:false});
  // three wind rings spun open along the blow
  for(let i=0;i<3;i++)K.at(i*.05,()=>{const T=K.T,m=new T.Mesh(new T.TorusGeometry(.5,.035,4,28),K.BM(i%2?CH2:CH,.8));m.material.blending=T.AdditiveBlending;m.material.depthWrite=false;m.position.copy(c).addScaledVector(d,.2+i*.25);m.lookAt(m.position.clone().add(d));
   K.add(m,(e)=>{const k=e.t/.35;m.scale.setScalar(.5+ease(Math.min(1,k))*(2+i));m.rotateZ(.3);m.material.opacity=.8*(1-k);return k<1})});
  K.knock(foe,1.2,.5);
  // the ground torn up under the enemy as it's driven back
  for(let i=0;i<4;i++)K.at(.05+i*.06,()=>{const p=foe.pos.clone().setY(.05);K.dust(p,few(K,3),.14,0xc8bca8,.5);if(i%2)debris(K,p,few(K,2),0x6e6252,.7,d)})})});
// Rasenshuriken: the blades shriek (white wind streaks flung off the spinning rim), he plants and hurls it, it leaves a
// wake of torn air, and on contact it swells into a sphere of wind needles: a storm of white streaks, the ground
// scoured in a wide ring, debris lifted and the enemy hoisted up inside it
wrap('rasenshuriken',(K,me,foe,o,r,live)=>{const W=0xf4fbff,CH=0x8ad8ff;
 K.add(K.group(),(e)=>{if(!live())return false;if(e.t>.25&&Math.random()<.6){const c=K.hand(me,'aR',.4),a=Math.random()*6.28,R=.9*Math.min(1.7,.3+e.t/.4*1.4)/1.7;const p=c.clone().add(K.V(Math.cos(a)*R,0,Math.sin(a)*R));spark(K,p,K.V(-Math.sin(a)*6,.3,Math.cos(a)*6),Math.random()<.5?W:CH,.18,.3,0)}return e.t<.8});
 K.at(.7,()=>{if(live())stomp(K,me,1)});
 K.at(.8,()=>{if(!live())return;skid(K,me,.25,.35);const a=K.hand(me,'aR',.4),b=K.chest(foe);speedLines(K,a,W,.7,8);
  for(let i=0;i<8;i++)K.at(i*.027,()=>{const p=a.clone().lerp(b,i/8);for(let j=0;j<2;j++)spark(K,p,K.V((Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3),W,.35,.25,0)})});
 K.at(1.02,()=>{const c=K.chest(foe);burst(K,c,CH,{size:2.1,core:W,hs:.16,shake:3.2,lineCol:W});
  // the storm of needles: long white streaks flying out in every direction for a moment
  for(let w=0;w<3;w++)K.at(w*.07,()=>{for(let i=0;i<few(K,18);i++){const d=K.V(Math.random()-.5,Math.random()-.3,Math.random()-.5).normalize();spark(K,c.clone().addScaledVector(d,.3+w*.3),d.multiplyScalar(9+Math.random()*5),Math.random()<.7?W:CH,.25,.6,0)}});
  K.flatRing(foe.pos.clone().setY(.16),W,5.5,.6,.5);K.at(.1,()=>K.flatRing(foe.pos.clone().setY(.17),CH,4,.5,.45));
  K.knock(foe,.5,1.6);for(let i=0;i<5;i++)K.at(i*.08,()=>dark(K,foe.pos.clone().add(K.V((Math.random()-.5)*2,.3,(Math.random()-.5)*2)),0xd8e4ee,1.4,.9,.6))})});
// ---------- Ichigo ----------
// Getsuga Tensho (Bleach, Bankai): black reiatsu boils off him and roils round the blade as he raises it, he plants
// and cuts down, the crescent rips a trench along the ground throwing up rock, and the hit bursts black and red
wrap('getsuga',(K,me,foe,o,r,live)=>{const BLK=0x120a10,RED=0xd0202a,tip=S3.ich&&S3.ich.tipOf;
 // black reiatsu pouring off him (dark clouds with a red rim of light)
 for(let i=0;i<few(K,9);i++)K.at(.15+i*.05,()=>{if(!live())return;const p=me.pos.clone().add(K.V((Math.random()-.5)*.6,.3+Math.random()*1.3,(Math.random()-.5)*.6));dark(K,p,BLK,.7,.5,1.6);const g=sprite(K,RED,.6,.35);g.position.copy(p);K.add(g,(e)=>{g.material.opacity=.35*(1-e.t/.35);return e.t<.35})});
 if(tip)K.at(.25,()=>K.add(K.group(),(e)=>{if(!live())return false;if(Math.random()<.8){const p=tip(K,me,Math.random());spark(K,p,K.V((Math.random()-.5)*1.5,1.5+Math.random()*2,(Math.random()-.5)*1.5),Math.random()<.5?RED:0xff8080,.3,.15,-1)}return e.t<.38}));
 K.at(.6,()=>{if(live())stomp(K,me,1.3,0x5a4a4a)});
 K.at(.64,()=>{if(!live())return;const f=fwdOf(K,me),a=me.pos.clone().addScaledVector(f,.6),b=foe.pos.clone();speedLines(K,K.chest(me).addScaledVector(f,.5),0xff6060,.9,10);
  // the trench: rock chunks flung up along the crescent's path, a dark gash left behind
  const n=7;for(let i=0;i<n;i++)K.at(i*.025,()=>{const p=a.clone().lerp(b,i/n).setY(.05);debris(K,p,few(K,2),0x4e4440,.8,f);K.dust(p,few(K,2),.16,0x5a4a4a,.4);const g=K.box(.18,.01,.42,0x140c0c);g.material=K.BM(0x140c0c,.6);g.castShadow=false;g.position.copy(p).setY(.155);g.lookAt(p.clone().add(f).setY(.155));K.add(g,(e)=>{if(e.t>2.5)g.material.opacity=.6*(3-e.t)/.5;return e.t<3})})});
 K.at(.82,()=>{const c=K.chest(foe);burst(K,c,RED,{size:1.6,dir:fwdOf(K,me),core:0xffb0b0,hs:.15,shake:3,smokeCol:0x1a1014,lineCol:0xff5050,glow:.55,lamp:.35});for(let i=0;i<few(K,6);i++)K.at(i*.03,()=>dark(K,c.clone().add(K.V((Math.random()-.5)*1.2,(Math.random()-.5)*.8,(Math.random()-.5)*1.2)),BLK,1.6,.8,.5));K.knock(foe,1.2,.5)})});
// ---------- Misaka ----------
// Railgun (A Certain Scientific Railgun): electricity crawls over her and arcs to the ground while she lines up the
// coin; the shot tears the air, an orange trail burns in the air, the road is ploughed up beneath it, she is rocked
// back by the release, and the hit erupts orange with sparks of electricity
wrap('railgun',(K,me,foe,o,r,live)=>{const EL=(S3.ms&&S3.ms.EL)||0x6ab8ff,OR=0xff8a2a,big=!!(o&&o.big);
 K.add(K.group(),(e)=>{if(!live())return false;if(e.t>.35&&e.t<.95&&Math.random()<.35){const h=K.hand(me,'aR'),a=Math.random()*6.28;const g=me.pos.clone().add(K.V(Math.cos(a)*(.5+Math.random()*.7),.02,Math.sin(a)*(.5+Math.random()*.7)));bolt(K,h,g,EL,{dur:.09,w:.018,branches:1,jag:.2});if(Math.random()<.5)K.flatRing(g.clone().setY(.16),EL,.5,.15,.5)}return e.t<.95});
 K.at(.55,()=>{if(!live())return;const g=sprite(K,EL,.5,0);K.add(g,(e)=>{if(!live())return false;g.position.copy(K.hand(me,'aR'));g.scale.setScalar(.5+e.t*1.6+Math.random()*.2);g.material.opacity=.5;return e.t<.4})});
 K.at(.95,()=>{if(!live())return;const f=fwdOf(K,me),a=K.hand(me,'aR'),b=K.chest(foe);skid(K,me,big?.55:.35,.4);stomp(K,me,1);shock(K,a,OR,1.6,.2,.8);K.at(.03,()=>shock(K,a,0xffd0a0,2.6,.3,.5));speedLines(K,a,0xffd0a0,.8,10);
  // a burning trail hanging in the air for a moment
  const tr=flowBeam(K,big?.14:.07,OR,0xfff0d8,{wave:.03,corona:false,flare:false,sparks:big?40:20});aimAt(tr,a,b);const L=a.distanceTo(b);tr.setLen(L);K.add(tr,(e,dt)=>{tr.updateMatrixWorld(true);tr.setR(Math.max(.001,1-e.t/.45));tr.tick(e.t,dt);return e.t<.45});
  // the ground ploughed up along the shot
  for(let i=0;i<8;i++)K.at(i*.012,()=>{const p=a.clone().lerp(b,.15+i/9).setY(.05);K.dust(p,few(K,2),.12,0xbcae94,.5);if(i%2)debris(K,p,few(K,2),0x6e6252,.6,f)});
  burst(K,b,OR,{size:big?2.2:1.4,dir:f,core:0xfff0d8,hs:.14,shake:big?3.4:2.6,lamp:.6,glow:.8,lines:false});for(let i=0;i<few(K,4);i++)K.at(.05+i*.05,()=>bolt(K,b,b.clone().add(K.V((Math.random()-.5)*2,(Math.random()-.3)*1.5,(Math.random()-.5)*2)),EL,{dur:.12,w:.025,branches:2}));K.knock(foe,.8,.3)})});
// ---------- Frieren ----------
// Zoltraak (Frieren: Beyond Journey's End): mana is drawn in to the staff's head while the circle opens; the beam is
// clean and straight (no churning, it is precise magic) with a white core and a pale blue sheath, the release nudges
// her back a step, and the hit punches straight through with a sharp pale-blue pop
wrap('zoltraak',(K,me,foe,o,r,live)=>{const M=0xdff2ff,M2=0x9ad0ff,tip=S3.fr&&S3.fr.tipOf;if(!tip)return;
 chargeIn(K,()=>live()&&tip(K,me),M2,.42,{n:14,r:1.4,core:M,ground:false});
 K.at(.45,()=>{if(!live())return;const a=tip(K,me),b=K.chest(foe),d=b.clone().sub(a).normalize();skid(K,me,.18,.25);const bm=flowBeam(K,.21,0xeef3ff,0xffffff,{wave:.01,corona:false,sparks:25,rim:2.2,halo:.28});aimAt(bm,a,b.clone().addScaledVector(d,.6));const L=a.distanceTo(b)+.6;
  K.add(bm,(e,dt)=>{bm.updateMatrixWorld(true);bm.setLen(L*ease(clamp01(e.t/.05)));bm.setR(e.t<.22?1:Math.max(.001,1-(e.t-.22)/.12));bm.tick(e.t,dt);return e.t<.34})});
 K.at(.47,()=>{const c=K.chest(foe),d=c.clone().sub(tip(K,me)).normalize();burst(K,c,M2,{size:.9,dir:d,core:M,ground:false,smoke:false,hs:.08,shake:1.6});
  // the beam punches out of the far side: a cone of sparks behind the target
  for(let i=0;i<few(K,14);i++)spark(K,c.clone().addScaledVector(d,.2),d.clone().add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.6,(Math.random()-.5)*.6)).normalize().multiplyScalar(7+Math.random()*4),i%2?M:M2,.3,.3,0);K.knock(foe,.6,.1)})});
})();
