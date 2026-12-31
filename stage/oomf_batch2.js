// OOMF-1221 batch 2: Deku, Madara, Sukuna, Akaza, Levi, Aizen (Cero), DIO. Same approach as batch 1: each move keeps
// its own choreography, timing and hit (S3.oomf.wrap) and gets the layers its anime shows on top.
(function(){'use strict';const S3=window.STAGE3D;if(!S3||!S3.oomf)return;const O=S3.oomf,{wrap,burst,bolt,skid,stomp,spark,chargeIn,speedLines,shock,debris,dark,sprite,few}=O;const {clamp01,ease}=S3.fx;
const fwdOf=(K,me)=>K.other(me).pos.clone().sub(me.pos).setY(0).normalize();
// rising fire: additive flame blobs climbing and shrinking, with embers (used by the fire moves)
function blaze(K,p,S=1,dur=.8,col=0xff7a1a){for(let i=0;i<few(K,Math.round(14*S));i++)K.at(Math.random()*dur*.6,()=>{const s=sprite(K,i%3?col:0xffd060,.5*S,.8);const q=p.clone().add(K.V((Math.random()-.5)*1.2*S,Math.random()*.3,(Math.random()-.5)*1.2*S));const life=.4+Math.random()*.3,up=(2+Math.random()*2)*Math.sqrt(S);
  K.add(s,(e,dt)=>{const k=clamp01(e.t/life);s.position.copy(q).add(K.V(Math.sin(e.t*9+i)*.08,up*e.t,0));s.scale.setScalar(.5*S*(1.2-k*.8));s.material.opacity=.8*(1-k);return k<1});if(i%2)spark(K,q.clone(),K.V((Math.random()-.5)*2,3+Math.random()*3,(Math.random()-.5)*2),0xffb040,.6,.08,-1)})}
// a line of torn ground: debris and dust along a path
function plough(K,a,b,n,f,col=0x6e6252,dt=.02){for(let i=0;i<n;i++)K.at(i*dt,()=>{const p=a.clone().lerp(b,i/n).setY(.05);K.dust(p,few(K,2),.13,0xbcae94,.5);if(i%2)debris(K,p,few(K,2),col,.7,f)})}
// ---------- Deku: Detroit Smash ----------
// (My Hero Academia) green lightning crackles up his arm as he winds up; the punch lands with a hit-stop, and the wind
// pressure blasts on far past the enemy: rings of air punched out along the line, the ground torn up for metres behind
wrap('detroit',(K,me,foe,o,r,live)=>{const G=0x7dff8a;
 K.add(K.group(),(e)=>{if(!live())return false;if(e.t<.4&&Math.random()<.45){const h=K.hand(me,'aR'),c=K.chest(me);bolt(K,h,c.clone().add(K.V((Math.random()-.5)*.5,(Math.random()-.3)*.6,(Math.random()-.5)*.5)),G,{dur:.07,w:.015,branches:1,jag:.25})}return e.t<.42});
 K.at(.4,()=>{const f=fwdOf(K,me),c=K.chest(foe);burst(K,c,0xeaf6ff,{size:1.5,dir:f,core:0xffffff,hs:.16,shake:3.2,lamp:.5});
  for(let i=0;i<4;i++)K.at(.02+i*.05,()=>{const T=K.T,m=new T.Mesh(new T.RingGeometry(.85,1,36),K.BM(0xf0fbff,.6));m.material.side=T.DoubleSide;m.material.depthWrite=false;const p=c.clone().addScaledVector(f,.6+i*1.1);m.position.copy(p);m.lookAt(p.clone().add(f));K.add(m,(e)=>{const k=e.t/.4;m.scale.setScalar(.6+ease(Math.min(1,k))*(1.2+i*.5));m.material.opacity=.6*(1-k);return k<1})});
  for(let i=0;i<few(K,20);i++)spark(K,c.clone().add(K.V((Math.random()-.5)*.8,(Math.random()-.5)*.8,(Math.random()-.5)*.8)),f.clone().multiplyScalar(14+Math.random()*6).add(K.V((Math.random()-.5)*2,(Math.random()-.3)*2,(Math.random()-.5)*2)),0xffffff,.35,.5,0);
  plough(K,foe.pos.clone(),foe.pos.clone().addScaledVector(f,5),10,f)})}); // no extra knock or skid: detroit already moves both fighters its own way
// ---------- Madara: Majestic Destroyer Flame ----------
// (Naruto Shippuden) the torrent has heat: light blooms through the fire, embers stream up off it, it scorches the
// ground it rolls over, and black smoke boils off the top after it has passed
// Majestic Destroyer Flame, redone after the owner's review ("still looks like stacked clip art, as well as the shadows and
// explosion area"). The billows are now single boiling fireballs (S3.oomf.fireBall: noise-driven heat, soft torn edges)
// that swell and merge into one wall of fire, roll smoke off their tops and char from yellow to dark red as they age.
// No scorch ovals under the stream and no rock debris at the end: the fire itself spreads out over the ground round the
// enemy and leaves a scorched patch with soft edges. Same swing, timing and hit (.85) as madara.js.
if(S3.tj&&S3.tj.swing){const {swing,embers}=S3.tj;const {fireBall}=O;
if(S3.oomfOn&&S3.oomfOn.has('madara_fire'))MV_madara();function MV_madara(){S3.moves.madara_fire=(K,me,foe)=>{const o0=me.o,live=()=>me.o===o0;
 swing(K,me,[[0,{aR:-1.3,aRz:-.4,aRf:-1.8,aL:-1.2,aLz:.4,aLf:-1.7,look:.2,lean:-.12}],[.4,{aR:-1.3,aRz:-.4,aRf:-1.8,look:.25,lean:-.15}],[.5,{look:-.05,lean:.2,crouch:.1}],[1.4,{look:-.05,lean:.2,crouch:.1,aR:-1.25,aRf:-1.75}]],{hold:.1});
 K.at(.4,()=>{if(live())stomp(K,me,1)});
 // embers sucked into his mouth as he draws breath
 chargeIn(K,()=>live()&&K.head(me).add(K.V(0,-.12,0)),0xff8a1a,.38,{n:10,r:1,core:0xffd060,ground:false});
 const ball=(org,v,R,life)=>{const m=fireBall(K,.1);m.position.copy(org);K.add(m,(e,dt)=>{m.position.addScaledVector(v,dt);v.multiplyScalar(Math.pow(.3,dt));
   const k=Math.min(1,e.t/life),r=.12+R*Math.pow(k,.6);if(m.position.y-r*.55<.05)m.position.y=.05+r*.55;m.position.y+=dt*.25*k;m.scale.setScalar(r);
   m.tick(e.t,Math.pow(k,1.4),k>.8?(1-k)/.2:1);
   if(e.t>.25&&Math.random()<dt*3.5)dark(K,m.position.clone().add(K.V(0,r*.7,0)),0x2a1e1c,r*1.6,.9,.9);return k<1})};
 K.at(.5,()=>{if(!live())return;K.add(K.group(),(e)=>{if(!live())return false;const mouth=K.head(me).add(K.V(0,-.12,0)),dir=K.chest(foe).sub(mouth);dir.y=0;dir.normalize();mouth.addScaledVector(dir,.2);
   if(e.t<.75&&Math.random()<.8){const side=K.V(0,1,0).cross(dir).normalize();const v=dir.clone().multiplyScalar(6+Math.random()*1.5).addScaledVector(side,(Math.random()-.5)*1.8).add(K.V(0,-.4,0));ball(mouth.clone(),v,.95+Math.random()*.5,1.0+Math.random()*.25)}
   if(Math.random()<.5)embers(K,mouth.clone().addScaledVector(dir,1+Math.random()*3).add(K.V(0,Math.random(),0)),1);return e.t<.8})});
 K.lamp(0xff7a2a,(e)=>e.t<2.2&&[me.pos.clone().lerp(foe.pos,.6).add(K.V(0,1.2,0)),e.t<.5?0:e.t<.8?(e.t-.5)/.3*.9:e.t<1.6?.9:Math.max(0,.9-(e.t-1.6)/.5*.9)],1.8);
 K.at(.85,()=>{K.impact(.1,2.2);K.knock(foe,1.4,.3);const f=fwdOf(K,me),c=foe.pos.clone();
  // the wave breaks over the enemy and spreads out along the ground
  for(let i=0;i<7;i++){const a=i/7*6.283;const v=K.V(Math.cos(a),0,Math.sin(a)).multiplyScalar(2.6).addScaledVector(f,2);ball(c.clone().add(K.V(0,.5,0)),v,.8+Math.random()*.3,.9)}
  ball(c.clone().add(K.V(0,.7,0)),f.clone().multiplyScalar(1.5).add(K.V(0,.6,0)),1.5,1.1);
  shock(K,K.chest(foe),0xffa040,1.6,.2,.6)});
 for(let i=0;i<few(K,6);i++)K.at(1.2+i*.07,()=>dark(K,K.head(me).lerp(K.chest(foe),.4+Math.random()*.6).add(K.V((Math.random()-.5)*1.5,.9,(Math.random()-.5)*1.5)),0x241816,1.8,1.1,.8));
 return .85}}}
// ---------- Sukuna ----------
// Fuga: embers are drawn into the bow as he draws, he's rocked back when he looses, and the arrow detonates into a
// towering column of fire with a ring of flame racing across the ground
wrap('fuga',(K,me,foe,o,r,live)=>{
 // the owner 12-21: "sukuna isnt holding the fuga bow correctly". The fire bow was built lying along his forearm, so it read
 // as a flat streak through his head. Stand it upright in his left fist like an archer's bow (limbs up and down, belly
 // toward the enemy), and push the arrow forward so it runs from his drawing hand at the cheek, over the bow hand, to
 // the point; the original build, timing and release are untouched.
 const kids=new Set(me.b.aLf?me.b.aLf.children:[]);
 K.at(.31,()=>{if(!live()||!me.b.aLf)return;const bow=me.b.aLf.children.find(c=>!kids.has(c)&&c.isGroup);let arr=null;
  K.s.fxRoot&&K.s.fxRoot.children.forEach(g=>{if(g.isGroup&&g.children.length===10&&g.children[9].geometry&&g.children[9].geometry.type==='ConeGeometry')arr=g});
  if(arr&&!arr.userData.oomf){arr.userData.oomf=1;arr.children.forEach(m=>m.position.z+=.62)}
  if(!bow)return;const T=K.T,q=new T.Quaternion(),pq=new T.Quaternion(),m4=new T.Matrix4(),up=K.V(0,1,0);
  K.add(K.group(),()=>{if(!live()||!bow.parent)return false;const f=fwdOf(K,me),x=up.clone().cross(f.clone().negate()).normalize();
   m4.makeBasis(x,up,f.clone().negate());q.setFromRotationMatrix(m4);bow.parent.getWorldQuaternion(pq);bow.quaternion.copy(pq.invert().multiply(q));return true});
  // the drawn string: from both limb tips back to the drawing hand, straightening when he looses
  const geo=new T.BufferGeometry().setFromPoints([K.V(),K.V(),K.V()]),str=new T.Line(geo,new T.LineBasicMaterial({color:0xffe0a0,transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}));K.s.fxRoot.add(str);
  const e1=K.V(),e2=K.V(),mid=K.V();K.add(K.group(),(e)=>{if(!live()||!bow.parent){str.parent&&str.parent.remove(str);geo.dispose();return false}me.o.updateMatrixWorld(true);
   e1.set(0,.49,-.01);e2.set(0,-.49,-.01);bow.localToWorld(e1);bow.localToWorld(e2);if(e.t<1.17)mid.copy(K.hand(me,'aR'));else mid.lerpVectors(e1,e2,.5);
   geo.setFromPoints([e1,mid,e2]);str.material.opacity=.9*Math.min(1,e.t/.3);return true})});chargeIn(K,()=>live()&&K.hand(me,'aR'),0xff8a1a,1.1,{n:18,r:1.6,core:0xffe080,ground:false});
 K.at(1.45,()=>{if(!live())return;skid(K,me,.3,.3);stomp(K,me,1);speedLines(K,K.hand(me,'aL'),0xffd080,.7,8)});
 K.at(1.7,()=>{const c=K.chest(foe);burst(K,c,0xff6a14,{size:2.4,core:0xfff0b0,hs:.18,shake:3.6,lamp:.8,smokeCol:0x2a1c18,lines:false});blaze(K,foe.pos.clone(),2.4,.9);
  for(let i=0;i<10;i++)K.at(i*.05,()=>{const s=sprite(K,i%2?0xff7a1a:0xffc040,1.4,.7);const p=foe.pos.clone().add(K.V(0,.5+i*.45,0));s.position.copy(p);K.add(s,(e)=>{const k=e.t/.5;s.scale.setScalar(1.6*(1-k*.4));s.position.y+=.02;s.material.opacity=.7*(1-k);return k<1})});
  K.flatRing(foe.pos.clone().setY(.17),0xff8a2a,5,.6,.55);for(let i=0;i<few(K,6);i++)K.at(.2+i*.07,()=>dark(K,foe.pos.clone().add(K.V((Math.random()-.5)*2,1+Math.random()*2,(Math.random()-.5)*2)),0x241816,2,1.1,.8))})});
// Dismantle: invisible cuts, so the force shows in what they do: a thin white-red glint where each one lands, a
// splash of sparks along the cut, a jolt of hit-stop, and chips flicked off the ground
wrap('dismantle',(K,me,foe)=>{for(const t of [.42,.5,.74,.82])K.at(t,()=>{const c=K.chest(foe).add(K.V(0,(Math.random()-.5)*.4,0)),f=fwdOf(K,me);speedLines(K,c,0xffd0d0,.6,8);shock(K,c,0xff4040,1.4,.15,.7);
 const side=K.V(0,1,0).cross(f).normalize();for(let i=0;i<few(K,10);i++)spark(K,c.clone().addScaledVector(side,(Math.random()-.5)*.6),side.clone().multiplyScalar((Math.random()<.5?-1:1)*(4+Math.random()*4)).addScaledVector(f,2),i%2?0xffffff:0xff3a3a,.25,.3,0);debris(K,foe.pos.clone().setY(.05),few(K,2),0x6e6252,.5,f)})});
// ---------- Akaza: Destructive Death: Annihilation Type ----------
// (Demon Slayer, Mugen Train) the air shudders round him as the compass flares; he crosses the clearing in a blur that
// rips up the ground, and the double palm strike blasts out in a burst that throws rock and dust right across the stage
wrap('akaza_annihilation',(K,me,foe,o,r,live)=>{const W=0xb8e8ff;
 for(let i=0;i<4;i++)K.at(.15+i*.2,()=>{if(!live())return;K.flatRing(me.pos.clone().setY(.16),W,2.2,.35,.4);K.dust(me.pos.clone(),few(K,3),.12,0xbcae94,1.4)});
 K.at(.95,()=>{if(!live())return;const a=me.pos.clone(),b=foe.pos.clone(),f=fwdOf(K,me);plough(K,a,b,6,f,0x6e6252,.02);speedLines(K,K.chest(me),0xffffff,1,12)});
 K.at(1.1,()=>{const c=K.chest(foe),f=fwdOf(K,me);burst(K,c,W,{size:2.2,dir:f,core:0xffffff,hs:.12,shake:3.4,lamp:.6});plough(K,foe.pos.clone(),foe.pos.clone().addScaledVector(f,4.5),9,f)})});
// ---------- Levi: Thunder Spear ----------
// (Attack on Titan) the spear's blast is a real explosion: a fireball with a dark smoky body, a shock ring, rock and
// shrapnel thrown out, and a lingering black pall
wrap('thunder_spear',(K,me,foe)=>{K.at(1.0,()=>{const c=K.chest(foe).add(K.V(0,.15,0));burst(K,c,0xff8a2a,{size:1.9,core:0xffe0a0,hs:.14,shake:3.4,smokeCol:0x221c1c,lamp:.7,lines:false});blaze(K,c.clone().setY(.4),1.2,.4);
 for(let i=0;i<few(K,8);i++)K.at(.05+i*.05,()=>dark(K,c.clone().add(K.V((Math.random()-.5)*1.4,Math.random()*.8,(Math.random()-.5)*1.4)),0x1e1a1a,1.8,1.3,.6))})});
// ---------- Cero ----------
// (Bleach) red reishi is pulled into the mouth while it charges; the beam's release shoves the Hollow back, and the
// hit bursts red with the ground torn under it
wrap('cero',(K,me,foe,o,r,live)=>{const R=0xff2a3a;chargeIn(K,()=>live()&&K.head(me).addScaledVector(fwdOf(K,me),.4),R,.65,{n:16,r:1.6,core:0xffc0c0,feet:me});
 K.at(.78,()=>{if(live()){skid(K,me,.3,.4);stomp(K,me,1)}});
 K.at(.9,()=>{const c=K.chest(foe);burst(K,c,R,{size:1.7,dir:fwdOf(K,me),core:0xffd0d0,hs:.14,shake:3,lamp:.5,glow:.8,smokeCol:0x2a1418,lines:false})})});
// ---------- DIO: Road Roller ----------
// (JoJo Part 3) the roller lands like a bomb: a crater, a ring of rock and dust, and then every blow of The World's
// fists on top (MUDA MUDA) jolts the roller with sparks and shudders the ground
wrap('dio_roadroller',(K,me,foe)=>{K.at(1.25,()=>{const p=foe.pos.clone().setY(.4);burst(K,p,0xffd060,{size:2.4,core:0xfff4c0,hs:.2,shake:4,lamp:.4,glow:.5,lines:false});K.flatRing(foe.pos.clone().setY(.18),0xd8ccb4,6,.6,.6)});
 for(let i=0;i<14;i++)K.at(1.4+i*.09,()=>{const p=foe.pos.clone().add(K.V((Math.random()-.5)*.8,1.9+Math.random()*.4,(Math.random()-.5)*.8));K.impact(.02,1.1);shock(K,p,0xfff0c0,.9,.12,.8);for(let j=0;j<few(K,4);j++)spark(K,p.clone(),K.V((Math.random()-.5)*6,2+Math.random()*4,(Math.random()-.5)*6),j%2?0xffe080:0xffffff,.3,.15);if(i%3===0)K.dust(foe.pos.clone(),few(K,3),.15,0xbcae94,1.6)})});
})();
