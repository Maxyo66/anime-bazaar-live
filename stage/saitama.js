// Saitama on the pixel stage (One-Punch Man): his figure, the heroes who come in for their cards (Genos, Silver Fang,
// Tatsumaki, Fubuki, Metal Bat, Mumen Rider, King, Atomic Samurai) and Dr. Kuseno, and one staged move per card, each
// checked against its card's anime frame (or manga panel where the scene isn't animated yet).
// Look (anime): bald, an egg-shaped head, a blank face with small dot eyes under heavy lids most of the time; when he
// gets serious the face sharpens (furrowed brows, real eyes, shading under the cheekbones). A yellow jumpsuit with a
// zip down the front, a black belt with a round buckle, red gloves to mid-forearm, red boots to mid-shin, and a white
// cape fastened at the collarbones by two round black buttons. Punches look casual: no wind-up worth the name, and the
// enemy simply goes. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.nar||!S3.ed||!S3.fr||!S3.dk||!S3.lev)return;const F=S3.figs,MV=S3.moves;
const {lerp,clamp01,ease,spike,beam}=S3.fx;const {swing,spray,spawn,enterRun,bye,face,fxBox,legsWalk,dash}=S3.tj;const {shinobi}=S3.nar;const {fwd}=S3.ed;const {strand}=S3.fr;const {windCone,streaks,punchKeys,REST}=S3.dk;const {FR,enter}=S3.lev;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const SK=0xf7dcc6,SK2=0xe6bea4,YEL=0xf4cc30,YEL2=0xd2a41c,RED=0xd8282a,RED2=0xa81c1e,CAPE=0xf8f8f4,CAPE2=0xdcdad4,BLK=0x1c1c20,SIL=0xc4c8d0,WHITE=0xffffff;

// ---------- Saitama ----------
// the egg-shaped bald head, ears, the calm face and the serious face (only one shows at a time: serious(K,me,on))
function saiHead(K,b){const sk=K.ball(.165,SK,0,.175,0,2);sk.scale.set(.92,1.06,.97);b.head.add(sk);
 for(const sd of [-1,1])b.head.add(K.box(.03,.065,.05,SK2,sd*.152,.155,-.005));
 b.head.add(K.box(.024,.032,.02,SK2,0,.13,.158),K.box(.05,.011,.012,0x9a5a48,0,.082,.14));
 b.calm=K.group();for(const sd of [-1,1])b.calm.add(K.box(.05,.016,.012,WHITE,sd*.056,.172,.148),K.box(.016,.016,.012,BLK,sd*.056,.172,.154),K.box(.06,.012,.012,0xb08a76,sd*.056,.184,.15),K.box(.05,.008,.012,0x8a6a5a,sd*.056,.212,.147));
 b.ser=K.group();b.ser.visible=false;for(const sd of [-1,1]){const br=K.box(.072,.02,.014,0x3a2a22,sd*.056,.205,.149);br.rotation.z=-sd*.32;b.ser.add(br,K.box(.054,.032,.012,WHITE,sd*.056,.168,.148),K.box(.022,.028,.012,0x2a2a30,sd*.05,.167,.154),K.box(.008,.06,.012,SK2,sd*.098,.1,.104))}
 b.ser.add(K.box(.064,.014,.012,0x6a3428,0,.08,.142),K.box(.06,.01,.012,0xc89880,0,.235,.13));b.head.add(b.calm,b.ser)}
function saiBuild(K){const {g,b}=shinobi(K,{top:YEL,pants:YEL,sleeve:YEL,cuff:RED,shoe:RED,skin:RED,wrap:RED,wrapLine:RED2,hip:.78,legH:.74,neck:.66});
 b.body.add(K.box(.36,.52,.22,YEL,0,.31,0),K.box(.016,.46,.012,YEL2,0,.33,.116),K.box(.38,.075,.24,BLK,0,.09,0),K.box(.25,.06,.2,YEL,0,.6,0));
 {const bk=K.cyl(.05,.05,.03,SIL,0,.09,.127,12);bk.rotation.x=Math.PI/2;const bi=K.cyl(.03,.03,.03,BLK,0,.09,.138,12);bi.rotation.x=Math.PI/2;b.body.add(bk,bi)}
 // red gloves flare at the cuff; red boots with a turned-down top
 for(const f of [b.aLf,b.aRf])f.add(K.box(.14,.07,.15,RED,0,-.03,0));for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.18,.06,.21,RED,0,-.74*.13,0));
 // the cape: over the shoulders, buttoned at the collarbones, three hinged panels down to the backs of his knees
 b.body.add(K.box(.44,.035,.2,CAPE,0,.627,-.035));for(const sd of [-1,1]){b.body.add(K.box(.07,.12,.03,CAPE,sd*.15,.56,.117));const fb=K.cyl(.036,.036,.02,BLK,sd*.15,.585,.142,10);fb.rotation.x=Math.PI/2;b.body.add(fb)}
 b.cape=K.group();b.cape.position.set(0,.62,-.135);b.body.add(b.cape);b.capeS=[];let par=b.cape;
 for(let i=0;i<3;i++){const s=K.group();if(i)s.position.y=-.3;par.add(s);const w=.44+i*.05;s.add(K.box(w,.31,.022,CAPE,0,-.15,0));if(i===2)s.add(K.box(w+.02,.035,.03,CAPE2,0,-.29,0));b.capeS.push(s);par=s}
 // a real neck (Max 12-12: the head sat on the collar with nothing joining it): a skin column rising out of the suit's
 // collar into the base of the skull, with the head lifted to show it
 b.head.position.y=.72;b.body.add(K.cyl(.064,.074,.17,SK,0,.66,0,12));b.body.add(K.cyl(.077,.082,.025,YEL2,0,.618,0,12));
 saiHead(K,b);g.userData.b=b;return {g,b}}
// the cape hangs straight in the world (it swings back as he leans forward) and streams out behind when he moves
function saiIdle(f,t,dt){const b=f.b;if(!b.capeS)return;const sp=Math.min(1.0,Math.hypot(f.vel.x,f.vel.z)/3+Math.abs(f.vel.y)*.12+(f.flags.wind||0));const ln=b.body?b.body.rotation.x:0;const k=1-Math.exp(-8*dt);
 const tg=[.05+sp*.55+Math.max(0,ln)*.8,.04+sp*.3,.03+sp*.25];b.capeS.forEach((s,i)=>{s.rotation.x+=(tg[i]+Math.sin(t*(1.7+i*.5)+i)*.025*(1+sp*5)-s.rotation.x)*k;s.rotation.z=Math.sin(t*(2.3+i)+i*2)*.03*sp})}
F.saitama={height:1.78,idle:saiIdle,build:K=>saiBuild(K).g};
const serious=(me,on)=>{if(me.b.ser){me.b.ser.visible=on;me.b.calm.visible=!on}};

// ---------- helpers ----------
// an afterimage: the fighter's current pose baked into ONE mesh (vertex colours, one draw call), left where he was
function ghostMesh(K,o,op,tint=0){o.updateMatrixWorld(true);const T=K.T,inv=new T.Matrix4().copy(o.matrixWorld).invert(),M=new T.Matrix4(),arr=[];let n=0;const c=new T.Color(),w=new T.Color(0xffffff);
 o.traverse(m=>{if(!m.isMesh)return;let v=m,vis=true;while(v&&v!==o){if(!v.visible)vis=false;v=v.parent}const mm=Array.isArray(m.material)?m.material.find(x=>x.visible!==false&&x.color):m.material;if(!vis||!mm||!mm.color||mm.transparent)return;const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();M.multiplyMatrices(inv,m.matrixWorld);g.applyMatrix4(M);
  c.copy(mm.color).lerp(w,tint);g.userData.c=c.clone();arr.push(g);n+=g.attributes.position.count});
 const P=new Float32Array(n*3),C=new Float32Array(n*3);let i=0;for(const g of arr){const k=g.attributes.position.count;P.set(g.attributes.position.array,i*3);for(let j=0;j<k;j++){C[(i+j)*3]=g.userData.c.r;C[(i+j)*3+1]=g.userData.c.g;C[(i+j)*3+2]=g.userData.c.b}i+=k;g.dispose()}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('color',new T.BufferAttribute(C,3));
 const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:op,depthWrite:false});mat.userData.own=true;const m=new T.Mesh(G,mat);m.castShadow=false;m.position.copy(o.position);m.quaternion.copy(o.quaternion);m.scale.copy(o.scale);return m}
function after(K,me,life=.4,op=.5,tint=.25){const m=ghostMesh(K,me.o,op,tint);K.add(m,(e)=>{m.material.opacity=op*(1-e.t/life);return e.t<life});return m}
// hold the fighter off his home spot for len seconds while a move moves him (S3.dk.dashTo without the import cycle)
function moveTo(K,me,to,t0,d,len,arc=0){const o0=me.o;me.flags.hold=Math.max(me.flags.hold||0,K.now()+len);const a=K.V();K.at(t0,()=>{a.copy(me.pos);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=ease(clamp01(e.t/d));me.pos.lerpVectors(a,to,k);me.pos.y=arc?Math.sin(k*Math.PI)*arc:me.pos.y;me.o.position.y=me.pos.y;me.vel.set(0,0,0);return e.t<d})})}
// one red-gloved fist with a bit of yellow sleeve, for punch afterimages (fades)
function fistFx(K,glove=RED,sleeve=YEL,op=.85){const g=K.group();const s=fxBox(K,.1,.1,.3,sleeve,op),f=fxBox(K,.13,.13,.13,glove,op);s.position.z=-.17;g.add(s,f);return g}
// a soft sparkle that pops up and fades (gold bargain sparkles, shield glints)
function sparkle(K,p,col,n=6,r=.4,life=.6){for(let i=0;i<n;i++){const s=fxBox(K,.06,.06,.06,col,.95);s.position.copy(p).add(K.V((Math.random()-.5)*r*2,(Math.random()-.3)*r,(Math.random()-.5)*r*2));s.rotation.set(.7,.7,0);const v=.4+Math.random()*.5;
  K.add(s,(e,dt)=>{s.position.y+=v*dt;s.rotation.y+=dt*6;const k=e.t/life;s.scale.setScalar(k<.3?k/.3:1-(k-.3)/.7);return k<1})}}
// heal glow: soft rising motes of col round the fighter, and a lamp
function healGlow(K,me,col,t0,dur,peak=.35){K.at(t0,()=>{K.add(K.group(),(e)=>{if(Math.random()<.5){const s=fxBox(K,.05,.1,.05,col,.9);s.position.copy(me.pos).add(K.V((Math.random()-.5)*.8,.2+Math.random()*1.2,(Math.random()-.5)*.8));K.add(s,(e2)=>{s.position.y+=.012;s.material.opacity=.9*(1-e2.t/.7);return e2.t<.7})}return e.t<dur});
 K.lamp(col,(e)=>e.t<dur&&[K.chest(me),Math.sin(clamp01(e.t/dur)*Math.PI)*peak],peak)})}
// steam puffs (hot pot)
function puff(K,p,col=0xf4f4f0,s=.12){const m=fxBox(K,s,s,s,col,.6);m.position.copy(p);const v=K.V((Math.random()-.5)*.2,.5+Math.random()*.3,(Math.random()-.5)*.2);K.add(m,(e,dt)=>{m.position.addScaledVector(v,dt);m.scale.setScalar(1+e.t*2);m.material.opacity=.6*(1-e.t/.8);return e.t<.8})}
const sideOf=(K,me)=>{const f=fwd(K,me);return K.V(f.z,0,-f.x)};

// ---------- the hero's own moves ----------
// Normal Punch (the card: Saitama mid-punch, cape flying, the city wrecked behind): no stance, no shout. He walks up
// with the same blank look, throws one plain straight right, and the enemy is simply gone across the field; he stands
// there a beat, arm out, then hops home
MV.normal_punch=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),a=me.pos.clone(),sp=spotBy(K,me,foe,.85);me.flags.hold=K.now()+1.6;
 dash(K,me,a,sp,0,.55);legsWalk(K,me,0,.55);swing(K,me,punchKeys(.55,{wind:.3,settle:.4}),{hold:.05,rate:30});
 K.at(.85,()=>{if(me.o!==o0)return;const p=K.hand(me,'aR',.05);windCone(K,p,f,4,0xffffff,1.8,.2,.9);K.impact(.1,2);K.knock(foe,3.2,1.2,3);K.dust(foe.pos,8,.3,0x9a9a92,1);spray(K,K.chest(foe),0xffffff,1)});return .85};
// Consecutive Normal Punches (the card: dozens of red fists filling the frame): he plants his feet and the punches come
// so fast the air in front of him fills with fists, a wall of them hammering the enemy for a long second, and the last
// one knocks it away
MV.cnp=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=sideOf(K,me),sp=spotBy(K,me,foe,.95);moveTo(K,me,sp,0,.18,1.5);
 const keys=[[0,{crouch:.15,lean:.1,aR:-.9,aRf:-1.4,aL:-.9,aLf:-1.4}]];for(let i=0;i<14;i++){const t=.2+i*.06,R=i%2===0;keys.push([t,R?{aR:-1.6,aRf:0,aRz:0,aL:-1.0,aLf:-1.5,twist:-.25,lean:.25}:{aL:-1.6,aLf:0,aLz:0,aR:-1.0,aRf:-1.5,twist:.25,lean:.25}])}
 keys.push([1.15,{aR:-1.6,aRf:0,aL:-.8,aLf:-1.4,twist:-.4,lean:.35}],[1.45,REST]);swing(K,me,keys,{hold:.05,rate:60});
 K.at(.2,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;for(let j=0;j<2;j++){const a=me.pos.clone().add(K.V(0,me.h*.72,0)).addScaledVector(sd,(Math.random()-.5)*.7).add(K.V(0,(Math.random()-.5)*.5,0)).addScaledVector(f,.25);
   const b=K.chest(foe).addScaledVector(sd,(Math.random()-.5)*.5).add(K.V(0,(Math.random()-.5)*.6,0)).addScaledVector(f,-.2);const fi=fistFx(K);fi.position.copy(a);fi.lookAt(b);
   K.add(fi,(e2)=>{const k=clamp01(e2.t/.07);fi.position.lerpVectors(a,b,k);if(e2.t>.07)fi.traverse(m=>{if(m.material)m.material.opacity=.85*(1-(e2.t-.07)/.1)});return e2.t<.17})}
  if(Math.random()<.3)spray(K,K.chest(foe).addScaledVector(f,-.2),0xffffff,.8);return e.t<.95}));
 for(let i=0;i<5;i++)K.at(.25+i*.18,()=>{K.impact(.03,.8);foe.vel.addScaledVector(f,.25)});K.at(1.15,()=>{K.impact(.08,1.8);K.knock(foe,2,.4,2);windCone(K,K.hand(me,'aR'),f,3,0xffffff,1.4,.2,.8)});return .45};
// Serious Series: Serious Punch (the card: his serious face over the fist; anime: against Boros's cannon, a punch so
// strong the shockwave split the beam and parted the clouds over the whole planet): the face goes serious, he sinks into
// a stance and draws the right fist back while the air starts to pull in round him; then one punch, and a vast cone of
// wind tears across the field and up into the sky, ripping the ground up along its path
MV.serious_punch=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=sideOf(K,me);me.flags.hold=K.now()+2.4;serious(me,true);
 swing(K,me,[[0,REST],[.3,{crouch:.22,twist:.4,lean:0,aR:-.55,aRz:.35,aRf:-1.95,aL:-1.25,aLz:.1,aLf:-1.2,lL:-.35,lR:.25,look:.05}],[.95,{crouch:.32,twist:.95,lean:-.05,aR:-.4,aRz:.45,aRf:-2.05,aL:-1.4,aLz:.12,aLf:-1.3,lL:-.4,lR:.3}],
  [1.08,{crouch:.18,twist:-.65,lean:.45,aR:-1.6,aRz:0,aRf:0,aL:-.15,aLz:.35,aLf:-.9,lL:-.55,lR:.5,look:-.02},'in'],[1.75,{crouch:.18,twist:-.6,lean:.42,aR:-1.58,aRf:0}],[2.15,REST]],{hold:.05,rate:34});
 K.at(.2,()=>{me.flags.wind=.6;K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.7){const a=Math.random()*6.28,r=1.4+Math.random()*.6,p=me.pos.clone().add(K.V(Math.cos(a)*r,.05+Math.random()*.6,Math.sin(a)*r));const s=fxBox(K,.04,.04,.35,0xf4f2ea,.7);s.position.copy(p);s.lookAt(me.pos.clone().setY(p.y));
   K.add(s,(e2,dt)=>{const to=me.pos.clone().setY(p.y).sub(s.position);s.position.addScaledVector(to,dt*4);s.material.opacity=.7*(1-e2.t/.4);return e2.t<.4})}if(Math.random()<.15)K.dust(me.pos,1,.2,0xb0aaa0,.5);return e.t<.85})});
 K.lamp(0xfff4dc,(e)=>e.t<2.2&&[K.chest(me).addScaledVector(f,1),e.t<.3?0:e.t<1.05?(e.t-.3)*.5:Math.max(0,.6-(e.t-1.1)*.6)],.6);
 K.at(1.08,()=>{if(me.o!==o0)return;me.flags.wind=1.6;const p=K.hand(me,'aR',.1);K.impact(.16,3.2);windCone(K,p,f,9,0xffffff,12,.3,4.2);windCone(K,p.clone().add(K.V(0,.6,0)),f.clone().add(K.V(0,.35,0)).normalize(),5,0xeaf2ff,12,.5,3);
  streaks(K,p.clone().addScaledVector(f,2),f,18,0xffffff,2);for(let i=0;i<14;i++)K.at(i*.03,()=>K.dust(me.pos.clone().addScaledVector(f,1+i*.6).addScaledVector(sd,(Math.random()-.5)*2),2,.35,0xa8a49a,1));
  K.knock(foe,5,1.6,5);K.scorch&&K.scorch(foe.pos.clone().setY(.03),1.2)});
 K.at(1.6,()=>{me.flags.wind=0});K.at(2.2,()=>serious(me,false));return 1.08};
// Serious Series: Serious Sneeze (manga, the Garou fight on Io: a sneeze that blew away half of Jupiter's gas): his
// nose tickles; his head tips back once, twice, sucking in air, his eyes squeezed - and he sneezes forward with his
// whole body, a storm of wind blasting the enemy off its feet and stripping the ground bare
MV.serious_sneeze=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+1.7;
 swing(K,me,[[0,REST],[.25,{look:-.35,lean:-.15,aR:-.6,aRz:-.2,aRf:-1.9,crouch:.02}],[.4,{look:-.1,lean:-.05,aR:-.5,aRf:-1.8}],[.7,{look:-.5,lean:-.22,aR:-.5,aRz:-.25,aRf:-2.0,aL:-.2,aLz:.3}],
  [.82,{look:.4,lean:.42,crouch:.14,aR:-.2,aRz:.1,aRf:-.6,aL:-.2,aLz:.4,aLf:-.4,lL:-.3,lR:.25},'in'],[1.2,{look:.3,lean:.32,crouch:.12}],[1.55,REST]],{hold:.05,rate:30});
 for(const t0 of [.15,.5])K.at(t0,()=>{if(me.o!==o0)return;const n=K.head(me).addScaledVector(f,.18).add(K.V(0,-.08,0));for(let i=0;i<6;i++){const s=fxBox(K,.03,.03,.16,0xeef6ff,.8),a=n.clone().add(K.V((Math.random()-.5)*.8,(Math.random()-.3)*.6,0)).addScaledVector(f,.5+Math.random()*.4);s.position.copy(a);s.lookAt(n);
  K.add(s,(e)=>{const k=clamp01(e.t/.25);s.position.lerpVectors(a,n,k);s.material.opacity=.8*(1-k);return k<1})}});
 K.at(.84,()=>{if(me.o!==o0)return;me.flags.wind=1.2;const p=K.head(me).addScaledVector(f,.25).add(K.V(0,-.1,0)),d=f.clone().add(K.V(0,-.08,0)).normalize();K.impact(.12,2.6);windCone(K,p,d,8,0xf6fbff,9,.25,3.6);streaks(K,p.clone().addScaledVector(f,1.5),f,16,0xffffff,1.6);
  for(let i=0;i<10;i++){const r=K.box(.08+Math.random()*.1,.06+Math.random()*.08,.08+Math.random()*.1,i%2?0x8a8478:0x6a665c);r.position.copy(foe.pos).add(K.V((Math.random()-.5)*1.4,.06,(Math.random()-.5)*1.4));const v=f.clone().multiplyScalar(5+Math.random()*4).add(K.V((Math.random()-.5)*2,2+Math.random()*2,(Math.random()-.5)*2));
   K.add(r,(e,dt)=>{v.y-=9.8*dt;r.position.addScaledVector(v,dt);r.rotation.x+=dt*6;return e.t<1.2&&r.position.y>-.2})}
  K.knock(foe,4.2,1.0,2);for(let i=0;i<8;i++)K.at(i*.04,()=>K.dust(me.pos.clone().addScaledVector(f,1.2+i*.7),2,.3,0xb0aaa0,1))});K.at(1.4,()=>{me.flags.wind=0});return .86};
// Serious Series: Serious Side Hops (manga, against Sonic: he hops from side to side so fast he leaves a wall of
// afterimages, advancing as he hops, and the shockwaves knock his opponent out): face serious, he springs side to side
// across the field toward the enemy, every hop leaving a copy of himself, until a whole wall of Saitamas stands there
MV.side_hops=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=sideOf(K,me),a=me.pos.clone(),end=spotBy(K,me,foe,1.0);me.flags.hold=K.now()+1.6;serious(me,true);K.pose(me,{crouch:.2,aR:-.5,aRz:.3,aRf:-1.2,aL:-.5,aLz:-.3,aLf:-1.2,lean:.15},1.2);
 const N=7;K.at(.15,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.8),i=Math.min(N-1,Math.floor(k*N)),q=k*N-i;const qq=Math.min(1,q*1.4),off=(i%2?1:-1)*.95*(2*qq-1);
   me.pos.copy(a).lerp(end,k).addScaledVector(sd,off);me.pos.y=Math.sin(q*Math.PI)*.12;me.o.position.y=me.pos.y;me.vel.set(0,0,0);
   if(!e.last||e.last!==i){e.last=i;after(K,me,.9,.6,.15);K.dust(me.pos,1,.15,0xb0aaa0,.5)}return k<1}));
 K.at(.98,()=>{if(me.o!==o0)return;K.impact(.12,2.2);for(let i=0;i<3;i++)K.at(i*.06,()=>K.ring(K.chest(foe).addScaledVector(f,-.4),0xffffff,.6+i*.4,.25,.35));K.knock(foe,2.6,.6,3);streaks(K,K.chest(foe),f,10,0xffffff,1.2)});
 K.at(1.5,()=>serious(me,false));return 1.0};
// Serious Series: Serious Table Flip (the card: Saitama tearing up a slab of ground as big as a stadium): he crouches,
// sinks his fingers into the ground in front of him, and heaves; the ground between him and the enemy tears free in one
// slab and comes up over his head like a table being flipped, turns right over and slams down on the enemy
MV.table_flip=(K,me,foe)=>{const o0=me.o,T=K.T,f=fwd(K,me),near=me.pos.clone().addScaledVector(f,.5),far=foe.pos.clone().addScaledVector(f,-.35);const L=Math.max(1.2,far.clone().sub(near).dot(f)),W=2.6;me.flags.hold=K.now()+2.6;serious(me,true);
 swing(K,me,[[0,REST],[.3,{crouch:.42,lean:.85,aR:-1.3,aRz:-.15,aRf:-.2,aL:-1.3,aLz:.15,aLf:-.2,look:.2}],[.7,{crouch:.45,lean:.9,aR:-1.25,aRf:-.1,aL:-1.25,aLf:-.1,look:.25}],
  [1.0,{crouch:.15,lean:-.1,aR:-2.6,aRz:-.15,aRf:-.4,aL:-2.6,aLz:.15,aLf:-.4,look:-.2,lL:-.2,lR:.15},'out'],[1.5,{crouch:.05,lean:-.15,aR:-2.95,aRf:-.1,aL:-2.95,aLf:-.1,look:-.25}],[2.2,REST]],{hold:.05,rate:24});
 // the slab: hinged at its far edge (in front of the enemy), the near edge where his hands are
 const base=K.group();base.position.copy(far).setY(0);base.lookAt(far.clone().add(f));const hinge=K.group();base.add(hinge);const slab=K.group();slab.position.z=-L/2;hinge.add(slab);
 slab.add(K.box(W,.34,L,0x6a5a44,0,-.15,0),K.box(W+.02,.05,L+.02,0x8a8a82,0,.02,0));for(let i=0;i<7;i++){const r=K.box(.2+Math.random()*.3,.12+Math.random()*.15,.2+Math.random()*.3,i%2?0x9a968c:0x7a766c,(Math.random()-.5)*W*.8,.1,(Math.random()-.5)*L*.8);r.rotation.y=Math.random()*3;slab.add(r)}
 for(let i=0;i<3;i++)slab.add(K.box(.1,.12+Math.random()*.1,.5,0xe8e4d8,(i-1)*.8,.08,(Math.random()-.5)*L*.5));
 const pit=K.box(W-.05,.03,L-.05,0x2a2018);pit.position.copy(far).addScaledVector(f,-L/2).setY(.02);pit.lookAt(pit.position.clone().add(f));pit.visible=false;
 K.at(.55,()=>{if(me.o!==o0)return;K.impact(.05,1);for(let i=0;i<6;i++){const c=fxBox(K,.06,.03,L*(.3+Math.random()*.6),0x2a2018,1);c.position.copy(near).addScaledVector(f,L/2).addScaledVector(sideOf(K,me),(i/5-.5)*W).setY(.025);c.lookAt(c.position.clone().add(f));K.add(c,(e)=>e.t<.3)}});
 K.at(.7,()=>{if(me.o!==o0)return;K.add(base,(e)=>{const k=clamp01(e.t/.72);hinge.rotation.x=Math.PI*k*k*(1.2-.2*k);if(e.t>.45&&!e.push){e.push=1;K.knock(foe,2.4,.6,2)}if(e.t>.72&&e.t<.76&&!e.hit){e.hit=1;K.impact(.16,3.2);
    for(let i=0;i<14;i++)K.dust(far.clone().addScaledVector(f,L*Math.random()).addScaledVector(sideOf(K,me),(Math.random()-.5)*W),2,.4,0x8a7a62,1.2)}
   if(e.t>1.3)base.position.y-=.01+(e.t-1.3)*.02;return e.t<1.8});K.add(pit,(e)=>{pit.visible=true;return e.t<1.8});K.dust(near,6,.3,0x8a7a62,1)});
 K.at(1.6,()=>serious(me,false));return 1.43};
// Serious Series: Serious Headbutt (the card: Saitama's head driving into Garou): face serious, he darts in, draws his
// head back and drives his forehead into the enemy; the air cracks out in a ring from the blow
MV.serious_headbutt=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,.62);moveTo(K,me,sp,.1,.3,1.3);serious(me,true);
 swing(K,me,[[0,REST],[.3,{lean:-.4,look:-.35,crouch:.15,aR:-.4,aRz:.3,aRf:-.9,aL:-.4,aLz:-.3,aLf:-.9}],[.55,{lean:-.5,look:-.4,crouch:.2}],[.68,{lean:.75,look:.5,crouch:.1,aR:.3,aRz:.2,aL:.3,aLz:-.2,lL:-.4,lR:.3},'in'],[1.0,{lean:.55,look:.3}],[1.3,REST]],{hold:.05,rate:34});
 K.at(.69,()=>{if(me.o!==o0)return;const p=K.head(me).addScaledVector(f,.25);K.impact(.14,2.6);K.ring(p,0xffffff,1.1,.25,.4);K.ring(p,0xfff0c0,.7,.2,.3);streaks(K,p,f,10,0xffffff,1);K.knock(foe,3.4,1.2,4);spray(K,p,0xffffff,1)});
 K.at(1.4,()=>serious(me,false));return .69};
// Bargain Sale Flyer (the card: a supermarket flyer, the hot-pot ingredients marked down): he unfolds the flyer in
// both hands and reads it, the printed side toward him - then his face goes serious (a sale!), he lowers it and clenches
// a fist; gold sparkles pop round him and he feels better
MV.flyer=(K,me)=>{S3.tj.body(K,me,[[.3,{lean:.12,crouch:.05}],[.95,{lean:.14,crouch:.05}],[1.2,{lean:-.05}],[1.6,{}]]);const o0=me.o;me.flags.hold=K.now()+1.9;const T=K.T;
 const fl=K.group();const pg=K.box(.34,.44,.014,0xf6f4ec);fl.add(pg,K.box(.34,.09,.02,0xd8302a,0,.17,0),K.box(.12,.1,.02,0x7ac04a,-.08,.04,0),K.box(.12,.1,.02,0xf0c040,.08,.04,0),K.box(.12,.1,.02,0xe88a6a,-.08,-.1,0),K.box(.12,.1,.02,0xd84a3a,.08,-.1,0),K.box(.1,.05,.02,0xf0d020,.1,-.19,0));
 fl.scale.setScalar(.01);swing(K,me,[[0,REST],[.3,{aR:-1.25,aRz:-.4,aRf:-1.0,aL:-1.25,aLz:.4,aLf:-1.0,look:.15,lean:.05}],[.95,{aR:-1.25,aRz:-.4,aRf:-1.0,aL:-1.25,aLz:.4,aLf:-1.0,look:.18}],
  [1.15,{aR:-2.4,aRz:-.2,aRf:-1.3,aL:-.4,aLz:.2,aLf:-.6,look:0,lean:-.05}],[1.6,{aR:-2.4,aRz:-.2,aRf:-1.3}],[1.85,REST]],{hold:.05,rate:24});
 K.at(.2,()=>K.add(fl,(e)=>{if(me.o!==o0)return false;me.o.updateMatrixWorld(true);const a=K.hand(me,'aR'),b=K.hand(me,'aL'),hd=K.head(me);if(e.t<1.0){fl.position.copy(a).lerp(b,.5).add(K.V(0,.12,0));fl.scale.setScalar(Math.min(1,e.t*6))}
   else{fl.position.copy(b).add(K.V(0,.05,0));fl.scale.setScalar(Math.max(.01,1-(e.t-1.0)*3))}fl.lookAt(hd);return e.t<1.35}));
 K.at(1.0,()=>{if(me.o!==o0)return;serious(me,true);K.ring(K.head(me),0xfff0a0,.5,.2,.3)});K.at(1.2,()=>{if(me.o!==o0)return;sparkle(K,K.hand(me,'aR'),0xffd84a,10,.5,.7);sparkle(K,K.chest(me),0xffe890,6,.6,.8)});
 healGlow(K,me,0xb8f0a0,1.1,.8,.3);K.at(1.8,()=>serious(me,false));return 0};
// Hero License (the card: his C-class Hero License card): he takes out his license and looks at it, pleased with
// himself, the card held toward his own face; it glints and a gold sheen settles over him like a guard
MV.license=(K,me)=>{S3.tj.body(K,me,[[.3,{lean:.1,twist:-.15,lL:-.1,lR:.08}],[1.2,{lean:.1,twist:-.15,lL:-.1,lR:.08}],[1.5,{}]]);const o0=me.o;me.flags.hold=K.now()+1.6;const c=K.group();c.add(K.box(.2,.13,.014,0xf4f4ee),K.box(.2,.03,.018,0x2a5aa8,0,.05,0),K.box(.06,.07,.018,0xe8c8a8,-.06,-.012,0),K.box(.08,.014,.018,0x8a8a92,.04,-.005,0),K.box(.08,.014,.018,0x8a8a92,.04,-.035,0));
 swing(K,me,[[0,REST],[.3,{aR:-1.35,aRz:-.3,aRf:-1.35,look:.2,aL:-.15,aLz:.15}],[1.2,{aR:-1.35,aRz:-.3,aRf:-1.35,look:.22}],[1.5,REST]],{hold:.05,rate:24});
 K.at(.2,()=>K.add(c,(e)=>{if(me.o!==o0)return false;c.position.copy(K.hand(me,'aR',.06));c.lookAt(K.head(me));c.scale.setScalar(e.t<.15?Math.max(.01,e.t/.15):e.t>1.05?Math.max(.01,1-(e.t-1.05)/.15):1);return e.t<1.2}));
 K.at(.6,()=>{if(me.o!==o0)return;sparkle(K,K.hand(me,'aR',.06),0xffffff,4,.1,.4);K.aura(me,.9,1.0,0xfff0a0,0xffffff);K.flatRing(me.pos.clone().setY(.06),0xffe070,1.2,.4,.5)});return 0};
// Hot Pot (the card: the friends round the hot pot at Saitama's flat): a low table appears with the pot bubbling on
// it; he kneels, picks noodles out with his chopsticks and eats, steam rolling up; warmth spreads through him
MV.noodles=(K,me)=>{const o0=me.o,f=fwd(K,me),T=K.T;me.flags.hold=K.now()+2.3;const tp=me.pos.clone().addScaledVector(f,.55);
 const tb=K.group();tb.add(K.box(.8,.05,.55,0x8a5a32,0,.32,0));for(const [x,z] of [[-.34,-.22],[.34,-.22],[-.34,.22],[.34,.22]])tb.add(K.box(.05,.3,.05,0x6a4224,x,.15,z));
 tb.add(K.cyl(.19,.16,.14,0x3a3a40,0,.42,0,12),K.cyl(.17,.17,.02,0xc8884a,0,.48,0,12));for(let i=0;i<5;i++)tb.add(K.box(.06,.03,.06,[0x7ac04a,0xf0e0c0,0xe86a4a,0xf4f0e0,0x9a6a3a][i],Math.cos(i*1.3)*.09,.5,Math.sin(i*1.3)*.09));
 tb.position.copy(tp);tb.scale.setScalar(.01);const cs=K.group(K.box(.025,.025,.32,0x8a5a2a,-.015,0,.1),K.box(.025,.025,.32,0x8a5a2a,.015,0,.1));const nd=fxBox(K,.04,.18,.04,0xf2e0a0,1);nd.position.set(0,-.08,.25);cs.add(nd);nd.visible=false;
 K.add(tb,(e)=>{tb.scale.setScalar(e.t<.25?Math.max(.01,e.t/.25):e.t>1.95?Math.max(.01,1-(e.t-1.95)/.25):1);if(Math.random()<.25)puff(K,tb.position.clone().add(K.V((Math.random()-.5)*.2,.55,(Math.random()-.5)*.2)),0xf4f4f0,.1);return e.t<2.2});
 const dip={aR:-1.0,aRz:-.15,aRf:-.7,look:.35},eat={aR:-1.15,aRz:-.35,aRf:-2.15,look:0};swing(K,me,[[0,REST],[.3,{crouch:.42,lean:.15,aL:-.6,aLz:.1,aLf:-1.0,...dip}],[.7,{crouch:.42,...dip}],[.9,{crouch:.42,...eat}],[1.15,{crouch:.42,...eat}],[1.3,{crouch:.42,...dip}],[1.5,{crouch:.42,...eat}],[1.75,{crouch:.42,...eat}],[2.1,REST]],{hold:.05,rate:22});
 K.at(.3,()=>K.add(cs,(e)=>{if(me.o!==o0)return false;me.o.updateMatrixWorld(true);me.b.aRf.updateMatrixWorld(true);cs.position.copy(K.hand(me,'aR',.02));cs.quaternion.setFromRotationMatrix(me.b.aRf.matrixWorld);cs.rotateX(-1.2);nd.visible=(e.t>.45&&e.t<.85)||(e.t>1.05&&e.t<1.45);return e.t<1.6}));
 for(const t0 of [.95,1.55])K.at(t0,()=>{if(me.o===o0)for(let i=0;i<3;i++)puff(K,K.head(me).add(K.V(0,-.1,0)).addScaledVector(f,.2),0xffffff,.08)});healGlow(K,me,0xffd8a0,.9,1.1,.35);return 0};
// 100 Push-Ups a Day (the card: the training that made him: 100 push-ups, 100 sit-ups, 100 squats, a 10 km run every
// day): he drops flat and pumps out push-ups, springs up and does squats, then stands and clenches a fist, a little
// stronger than before
MV.pushups=(K,me)=>{const o0=me.o;me.flags.hold=K.now()+2.4;const tw=K.toward(me);
 K.at(.1,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const t=e.t;let ang=0,drop=0,bob=0;if(t<.25){ang=t/.25;drop=ang}else if(t<1.35){ang=1;drop=1;bob=(1-Math.cos((t-.25)/1.1*4*2*Math.PI))/2}else if(t<1.55){ang=1-(t-1.35)/.2;drop=ang}
   me.flags.flip=ang>0?1:0;me.o.rotation.x=ang*1.38*tw;me.o.position.y-=drop*.6+bob*.1;if(ang>0){me.pose.aR=me.pose.aL=-1.45+bob*.45;me.pose.aRf=me.pose.aLf=-bob*.9;me.pose.aRz=-.25;me.pose.aLz=.25}
   if(t>=1.55){me.flags.flip=0;me.o.rotation.x=0;for(const k of ['aR','aL','aRf','aLf','aRz','aLz'])delete me.pose[k];return false}return true}));
 K.at(1.6,()=>swing(K,me,[[0,{crouch:0,aR:-1.5,aRf:0,aL:-1.5,aLf:0}],[.2,{crouch:.45,aR:-1.5,aL:-1.5}],[.4,{crouch:0}],[.6,{crouch:.45}],[.75,{crouch:0,aR:-.6,aRz:-.1,aRf:-1.9,aL:-.2,aLf:-.4,look:.05}],[1.0,REST]],{hold:.05,rate:26}));
 K.at(2.35,()=>{if(me.o!==o0)return;K.ring(K.hand(me,'aR'),0xffe070,.5,.2,.3);sparkle(K,K.hand(me,'aR'),0xffe890,5,.25,.5)});K.at(1.65,()=>K.dust(me.pos,3,.2,0xb0aaa0,.6));return 0};

// ---------- friends ----------
function person(K,o){const {g,b}=shinobi(K,{top:o.top,pants:o.pants,sleeve:o.sleeve||o.top,cuff:o.cuff||o.sleeve||o.top,shoe:o.shoe||BLK,skin:o.hand||o.skin||SK,wrap:o.wrap,hip:o.hip,legH:o.legH,neck:o.neck});
 b.body.add(K.box(o.bw||.36,.5,o.bd||.22,o.top,0,.31,0));b.head.add(K.box(.28,.29,.26,o.skin||SK,0,.15,0));
 for(const sd of [-1,1]){const x=sd*.065;b.head.add(K.box(.065,o.eh||.04,.02,o.white||WHITE,x,.165,.135),K.box(.03,(o.eh||.04)-.004,.022,o.eye||0x3a2a1a,x-sd*.01,.164,.139));const br=K.box(.08,.016,.02,o.brow||0x3a2a1a,x,.205,.137);br.rotation.z=sd*(o.browTilt??.08);b.head.add(br)}
 b.head.add(K.box(.03,.04,.02,o.nose||SK2,0,.118,.142),K.box(o.mw||.06,.016,.02,o.mouth||0xa0645a,0,.072,.137));g.userData.b=b;return {g,b}}
const cap=(K,col,s=1,y=.28)=>{const c=K.ball(.2*s,col,0,y,-.01,1);c.scale.set(1.04,.62,1.03);const n=K.ball(.185*s,col,0,y-.14,-.07,1);n.scale.set(1,.9,.85);return K.group(c,n)};
const GENA=0x24252a,GENA2=0x4a4c54,GENO=0xf08a2a,GBL=0xf2d44a,GBL2=0xd8b030;
// Genos: blond spiky hair, black sclerae with yellow irises, a white T-shirt and jeans; both arms black cyborg metal
// with orange-lit joints and the incineration core in each palm
F.genos={height:1.78,build:K=>{const {g,b}=person(K,{top:0xf2f2ee,pants:0x3a5a8a,sleeve:GENA,cuff:GENA,hand:GENA,shoe:0x2a2a2e,hip:.8,legH:.76,neck:.66,white:0x141416,eye:0xf0c020,brow:0xc8a030,mouth:0x9a5a4a});
 for(const a of [b.aL,b.aR])a.add(K.box(.17,.12,.18,GENA2,0,-.02,0),K.box(.16,.025,.17,GENO,0,-.16,0),K.box(.15,.15,.165,GENA,0,-.25,0));for(const f of [b.aLf,b.aRf])f.add(K.box(.14,.04,.15,GENO,0,-.02,0),K.box(.135,.08,.145,GENA2,0,-.2,0),K.box(.06,.06,.012,GENO,0,-.33,.07));
 b.body.add(K.box(.37,.15,.23,0xf2f2ee,0,.5,0));for(const sd of [-1,1])b.body.add(K.box(.08,.12,.24,0xe8e8e4,sd*.16,.56,0));b.body.add(K.box(.36,.09,.23,0x5a4a3a,0,.08,0));
 for(const sd of [-1,1])b.head.add(K.box(.03,.05,.03,GENA,sd*.142,.14,0));const H=K.group(cap(K,GBL));for(let i=0;i<14;i++){const a=i/14*Math.PI*2;H.add(spike(K,i%2?GBL:GBL2,[Math.cos(a)*.13,.3+Math.sin(i*1.9)*.03,Math.sin(a)*.12,Math.cos(a)*.8,.6,Math.sin(a)*.8,.14,.05]))}
 for(let i=0;i<5;i++)H.add(spike(K,GBL,[-.1+i*.05,.33,.1,(-.1+i*.05)*2,-.1,1,.12,.035]));b.hair=H;b.head.add(H);
 b.core=[];for(const f of [b.aLf,b.aRf]){const c=K.cyl(.035,.035,.015,GENO,0,-.36,.05,8);c.rotation.x=Math.PI/2;f.add(c);b.core.push(c)}return g}};
// Silver Fang (Bang): old, slightly hunched, spiky white hair, thick white brows and moustache, tan; a black
// long-sleeved martial-arts top, light trousers and tai chi slippers
F.bang={height:1.7,build:K=>{const T2=0xd8b090;const {g,b}=person(K,{top:0x1e1e22,pants:0xe4ddcc,sleeve:0x1e1e22,cuff:0x1e1e22,hand:T2,skin:T2,shoe:0x2a2a2a,hip:.76,legH:.72,neck:.62,eye:0x6aa8d8,eh:.03,brow:WHITE,browTilt:-.15,mouth:0x6a3a2a,nose:0xc89a78});
 b.head.add(K.box(.18,.05,.03,0xf4f4f0,0,.09,.145));for(const sd of [-1,1]){const m=K.box(.08,.04,.03,0xf4f4f0,sd*.1,.065,.14);m.rotation.z=-sd*.5;b.head.add(m);const br=K.box(.09,.035,.03,WHITE,sd*.07,.21,.14);br.rotation.z=sd*.2;b.head.add(br)}
 for(const sd of [-1,1])b.body.add(K.box(.025,.3,.012,0x3a3a40,sd*.05,.4,.116));b.body.add(K.box(.37,.05,.23,0x3a3a40,0,.12,0));
 const H=K.group(cap(K,0xe8e8e8,.98));for(let i=0;i<13;i++){const a=-.4+i/12*(Math.PI+.8);H.add(spike(K,i%2?0xf4f4f4:0xd8d8dc,[Math.cos(a)*.12,.3,-Math.abs(Math.sin(a))*.1-.02,Math.cos(a)*.7,.8,-.4,.17,.05]))}b.hair=H;b.head.add(H);b.body.rotation.x=.12;return g}};
// Tatsumaki: small, curly green hair that flares out at the ends, green eyes, a black long dress with high slits,
// always floating, a green glow round her when her power is up
F.tatsumaki={height:1.36,build:K=>{const D=0x18181c,GR=0x3ac87a,GR2=0x2aa060;const {g,b}=person(K,{top:D,pants:D,sleeve:D,cuff:D,hand:0xf8e2d0,skin:0xf8e2d0,shoe:D,hip:.62,legH:.58,neck:.52,eye:0x2ab06a,eh:.05,brow:GR2,mouth:0xb0605a,mw:.045});
 b.body.add(K.box(.4,.62,.26,D,0,-.1,0));for(const sd of [-1,1])b.body.add(K.box(.06,.5,.012,0xf8e2d0,sd*.12,-.2,.132));
 const H=K.group(cap(K,GR));for(let i=0;i<12;i++){const a=i/12*Math.PI*2;H.add(strand(K,i%2?GR:GR2,[[Math.cos(a)*.13,.3,Math.sin(a)*.12],[Math.cos(a)*.2,.18,Math.sin(a)*.18],[Math.cos(a)*.24,.12,Math.sin(a)*.22],[Math.cos(a+.6)*.21,.16,Math.sin(a+.6)*.2]],.05,.02))}
 for(let i=0;i<4;i++)H.add(strand(K,GR,[[-.08+i*.055,.34,.1],[-.08+i*.06,.28,.15],[-.07+i*.06,.24,.15]],.035,.012));b.hair=H;b.head.add(H);return g}};
// Fubuki: straight black bob cut at the jaw, green eyes, a long dark-green dress, a white fur coat over the shoulders,
// a pearl necklace
F.fubuki={height:1.72,build:K=>{const DG=0x1e3a2a,FUR=0xf4f2ee,FUR2=0xdcdad4,BK=0x141418;const {g,b}=person(K,{top:DG,pants:DG,sleeve:FUR,cuff:FUR,hand:0xf6dcc8,skin:0xf6dcc8,shoe:BK,hip:.8,legH:.76,neck:.66,eye:0x2a8a5a,brow:BK,mouth:0xb04a4a,mw:.05});
 b.body.add(K.box(.42,.9,.28,DG,0,-.2,0),K.box(.46,.3,.3,FUR,0,.48,-.01),K.box(.5,.7,.06,FUR,0,.15,-.15));for(const sd of [-1,1])b.body.add(K.box(.1,.75,.06,FUR,sd*.19,.15,.13),K.box(.12,.1,.3,FUR2,sd*.2,.62,0));
 for(let i=0;i<7;i++)b.body.add(K.ball(.022,WHITE,-.09+i*.03,.52-Math.sin(i/6*Math.PI)*.06,.13,0));
 const H=K.group(cap(K,BK));for(let i=0;i<9;i++){const a=-Math.PI*.9+i/8*Math.PI*1.8;H.add(strand(K,BK,[[Math.sin(a)*.15,.3,Math.cos(a)*.13-.02],[Math.sin(a)*.17,.16,Math.cos(a)*.15-.02],[Math.sin(a)*.16,.05,Math.cos(a)*.15-.02]],.06,.04))}
 for(let i=0;i<5;i++)H.add(strand(K,BK,[[-.1+i*.05,.34,.1],[-.1+i*.05,.27,.15],[-.1+i*.05,.22,.15]],.035,.02));b.hair=H;b.head.add(H);return g}};
// Metal Bat: a tall black pompadour, a black long school jacket worn open over a red shirt, dark trousers, and his
// metal bat in his right hand
F.metalbat={height:1.82,build:K=>{const BK=0x18181c,RD=0xb8222a;const {g,b}=person(K,{top:RD,pants:0x222226,sleeve:BK,cuff:BK,hand:0xf0d0b4,skin:0xf0d0b4,shoe:0x3a2a1e,hip:.82,legH:.78,neck:.68,eye:0x2a2a2a,brow:BK,browTilt:.25,mouth:0x8a4a3a});
 b.body.add(K.box(.39,.55,.24,BK,0,.3,-.01),K.box(.4,.3,.25,BK,0,-.08,-.01));for(const sd of [-1,1])b.body.add(K.box(.1,.8,.03,BK,sd*.13,.15,.125));b.body.add(K.box(.18,.5,.012,RD,0,.33,.124));
 const H=K.group(cap(K,BK));H.add(strand(K,BK,[[0,.34,.06],[0,.42,.16],[0,.4,.26],[0,.34,.3]],.11,.05));for(const sd of [-1,1])H.add(strand(K,BK,[[sd*.08,.32,.06],[sd*.07,.4,.15],[sd*.06,.37,.24]],.07,.03));b.hair=H;b.head.add(H);
 b.grip=K.group();b.grip.position.set(0,-.34,.02);b.aRf.add(b.grip);const bat=K.group(K.cyl(.032,.03,.22,0x3a3a40,0,.02,0,8),K.cyl(.04,.05,.6,0xc8ccd4,0,-.38,0,8),K.ball(.05,0xc8ccd4,0,-.68,0,1));bat.rotation.x=Math.PI;b.grip.add(bat);b.grip.rotation.x=-1.4;return g}};
// Mumen Rider: a green bicycle helmet, dark goggles, light-brown armour over the chest and shoulders on a black suit,
// black gauntlets and knee pads; and his bicycle
F.mumen={height:1.72,build:K=>{const BK=0x1c1c20,AR=0xa8784a,AR2=0x8a5e38,GH=0x3aa84a;const {g,b}=person(K,{top:BK,pants:BK,sleeve:BK,cuff:BK,hand:BK,skin:0xf2d4bc,shoe:BK,hip:.78,legH:.74,neck:.66,eye:0x3a2a1a,brow:0x2a1a10,mouth:0x9a5a4a});
 b.body.add(K.box(.38,.3,.24,AR,0,.42,0),K.box(.2,.04,.012,AR2,0,.42,.126));for(const a of [b.aL,b.aR])a.add(K.box(.18,.14,.19,AR,0,-.03,0));for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.17,.12,.2,0x2a2a30,0,-.03,.02));
 b.body.add(K.box(.38,.06,.24,0x2a2a30,0,.09,0),K.box(.07,.06,.02,0xc83a2a,0,.09,.13));const hm=K.ball(.2,GH,0,.29,-.01,1);hm.scale.set(1.02,.72,1.05);b.head.add(hm,K.box(.3,.04,.27,0x2e8a3c,0,.24,-.01),K.box(.26,.07,.03,0x1a1a20,0,.17,.15),K.box(.3,.02,.26,0x2a2a2a,0,.17,0));
 const bike=K.group();for(const z of [-.42,.42]){const w=new K.T.Mesh(new K.T.TorusGeometry(.27,.03,6,18),K.M(0x1a1a1e));w.rotation.y=Math.PI/2;w.position.set(0,.29,z);bike.add(w,K.box(.03,.06,.06,0xb8bcc4,0,.29,z))}
 const bar=(a,c,col=0xd8dce4)=>{const m=K.box(.05,.05,a.distanceTo(c),col);m.position.copy(a).lerp(c,.5);m.lookAt(c);bike.add(m)};const P=(y,z)=>K.V(0,y,z);
 bar(P(.29,-.42),P(.62,-.12));bar(P(.29,-.42),P(.3,.02));bar(P(.3,.02),P(.62,-.12));bar(P(.3,.02),P(.66,.32));bar(P(.62,-.12),P(.66,.32));bar(P(.29,.42),P(.74,.36));bike.add(K.box(.36,.04,.04,0x1a1a1e,0,.76,.36),K.box(.1,.04,.2,0x1a1a1e,0,.66,-.14),K.box(.12,.12,.1,0x6a6e78,0,.3,.02));
 g.userData.bike=bike;return g}};
// King: tall and lean, slicked-back blond hair to the nape, three scars over his left eye, a casual dark top and jeans;
// when the "King Engine" starts (his heart pounding with fear) his eyes seem to glow
F.king_opm={height:1.86,build:K=>{const BL=0xe8cc70,BL2=0xc8a850;const {g,b}=person(K,{top:0x2a2a30,pants:0x3a4a6a,sleeve:0x2a2a30,cuff:0x2a2a30,hand:0xf2d4bc,skin:0xf2d4bc,shoe:0x2a2a2e,hip:.86,legH:.82,neck:.7,eye:0x3a5a8a,eh:.032,brow:BL2,browTilt:.25,mouth:0x8a5a4a});
 for(let i=0;i<3;i++)b.head.add(K.box(.01,.09,.012,0xb06a5a,.04+i*.018,.17,.15));const H=K.group(cap(K,BL));for(let i=0;i<7;i++){const x=-.13+i*.043;H.add(strand(K,i%2?BL:BL2,[[x,.33,.06],[x*1.1,.32,-.08],[x*1.15,.2,-.16],[x*1.1,.06,-.17]],.045,.02))}b.hair=H;b.head.add(H);
 b.eyes=[];for(const sd of [-1,1]){const e=K.box(.06,.03,.012,0xff2a2a);e.material=K.BM(0xff3a2a,1);e.position.set(sd*.065,.165,.15);e.visible=false;b.head.add(e);b.eyes.push(e)}return g}};
// Atomic Samurai: long dark hair tied back, stubble, a black samurai jacket over grey hakama, his katana sheathed at
// the left hip
F.atomic={height:1.84,build:K=>{const BK=0x1a1a20,GY=0x6a6a72,HR=0x3a2a22;const {g,b}=person(K,{top:BK,pants:GY,sleeve:BK,cuff:BK,hand:0xe8c8a8,skin:0xe8c8a8,shoe:0x3a2a1e,hip:.84,legH:.8,neck:.7,eye:0x2a2a2a,eh:.03,brow:HR,browTilt:.2,mouth:0x7a4a3a});
 b.body.add(K.box(.4,.3,.25,BK,0,-.05,0),K.box(.22,.06,.012,0xd8d4c8,-.06,.5,.118),K.box(.38,.06,.24,0xd8d4c8,0,.12,0));b.head.add(K.box(.2,.06,.02,0x4a3a32,0,.06,.135),K.box(.16,.03,.02,0x4a3a32,0,.1,.14));
 const H=K.group(cap(K,HR));for(let i=0;i<6;i++){const x=-.12+i*.048;H.add(strand(K,HR,[[x,.3,-.08],[x*1.1,.16,-.17],[x,.0,-.18]],.05,.02))}H.add(strand(K,HR,[[0,.34,-.12],[0,.36,-.24],[0,.2,-.3]],.05,.03));b.hair=H;b.head.add(H);
 const sh=K.group(K.cyl(.035,.035,.8,0x2a2a32,0,0,0,6));sh.position.set(-.2,.12,.08);sh.rotation.set(1.1,0,-.3);b.body.add(sh);b.sheath=sh;
 const kt=K.group(K.box(.04,.2,.05,0x2a2026,0,.1,0),K.box(.1,.02,.1,0xb8a050,0,0,0),K.box(.03,.8,.05,0xe8eef4,0,-.4,0));kt.position.set(0,-.34,.04);kt.rotation.x=-Math.PI/2;b.aRf.add(kt);b.katana=kt;kt.visible=false;return g}};
// Dr. Kuseno: old, a big nose, a wide pale straw hat, a white lab coat over a pink shirt; he carries a heavy tool case
F.kuseno={height:1.64,build:K=>{const LC=0xf2f2ee;const {g,b}=person(K,{top:0xe89aa0,pants:0x8a8478,sleeve:LC,cuff:LC,hand:0xf0d4c0,skin:0xf0d4c0,shoe:0x4a3a2a,hip:.72,legH:.68,neck:.62,eye:0x5a7aa8,eh:.03,brow:0xd8d8d8,mouth:0x9a6a5a,nose:0xe0b8a0});
 b.body.add(K.box(.4,.6,.25,LC,0,.24,-.005),K.box(.42,.3,.26,LC,0,-.12,-.005),K.box(.12,.5,.012,0xe89aa0,0,.32,.128));b.head.add(K.box(.05,.06,.05,0xe0b8a0,0,.115,.16));
 b.head.add(K.cyl(.3,.32,.025,0xe4dcc4,0,.3,0,14),K.cyl(.15,.2,.12,0xe4dcc4,0,.36,0,12));for(const sd of [-1,1])b.head.add(K.box(.04,.12,.18,0xd8d8d8,sd*.145,.17,-.03));
 const cs=K.group(K.box(.3,.2,.12,0x6a6e78),K.box(.1,.04,.03,0x2a2a2e,0,.12,0));cs.position.set(0,-.46,0);b.aLf.add(cs);b.case=cs;return g}};

// ---------- friends' moves ----------
// Genos (the card: Genos's face, lightning off his cyborg eye): Machine Gun Blows: he blasts in on the thrusters in his
// elbows, a storm of punches with both metal arms too fast to follow, then kicks off on the thrusters and away
const thrust=(K,n,arm)=>{n.o.updateMatrixWorld(true);const p=n.b[arm].localToWorld(K.V(0,-.27,-.1));const s=fxBox(K,.08,.08,.08,Math.random()<.5?0xffb040:0xff6a1a,.9);s.position.copy(p);K.add(s,(e)=>{s.scale.setScalar(1+e.t*4);s.material.opacity=.9*(1-e.t/.2);return e.t<.2})};
MV.genos=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.4,-1.2),spot=spotBy(K,me,foe,.85,.35),out=FR(K,me,2.6,.4);const n=spawn(K,'genos',ent,1);n.rate=40;n.full=true;n.o.rotation.y=Math.atan2(spot.x-ent.x,spot.z-ent.z);
 K.at(0,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.3);n.o.position.lerpVectors(ent,spot,ease(k));n.o.position.y=Math.sin(k*Math.PI)*.3;if(e.t<.3||e.t>.95){thrust(K,n,'aR');thrust(K,n,'aL')}return e.t<.95}));
 K.at(.3,()=>{face(n,K.chest(foe));n.pose={crouch:.15,lean:.2}});for(let i=0;i<12;i++)K.at(.32+i*.05,()=>{if(!n.o.parent)return;const R=i%2===0;n.pose=R?{aR:-1.6,aRf:0,aL:-.9,aLf:-1.5,twist:-.3,lean:.25,crouch:.15}:{aL:-1.6,aLf:0,aR:-.9,aRf:-1.5,twist:.3,lean:.25,crouch:.15};
  const a=n.o.position.clone().add(K.V(0,1.2,0)),b=K.chest(foe).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.5,0));const fi=fistFx(K,GENA,GENA2,.8);fi.position.copy(a);fi.lookAt(b);K.add(fi,(e)=>{fi.position.lerpVectors(a,b,clamp01(e.t/.06));if(e.t>.06)fi.traverse(m=>{if(m.material)m.material.opacity=.8*(1-(e.t-.06)/.08)});return e.t<.14});
  if(i%3===0){K.impact(.03,.9);spray(K,b,0xffb040,.6)}});
 K.at(.92,()=>{K.knock(foe,1.6,.4,1);K.impact(.07,1.6);for(let i=0;i<5;i++)spray(K,K.chest(foe),i%2?0xffb040:0xff5a1a,.8)});
 K.at(.98,()=>{n.pose={...REST};const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.45);n.o.position.lerpVectors(a,out,k);n.o.position.y=Math.sin(k*Math.PI)*.9;n.o.rotation.y=Math.atan2(out.x-a.x,out.z-a.z);thrust(K,n,'aR');thrust(K,n,'aL');if(k>=1)n.o.parent.remove(n.o);return k<1})});return .5};
// Incineration Cannon (the card: Genos with his palm out, the core blazing): Genos lands beside Saitama and braces -
// feet wide, left hand clamped on his right forearm, right palm open toward the enemy - the core in his palm glows
// white-hot, and a torrent of fire roars out across the field
MV.incineration_cannon=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.0,-1.5),spot=FR(K,me,1.25,.1);const n=spawn(K,'genos',ent,1);n.rate=24;n.full=true;
 K.at(0,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.35);n.o.position.lerpVectors(ent,spot,ease(k));n.o.position.y=Math.sin(k*Math.PI)*.6;n.o.rotation.y=Math.atan2(spot.x-ent.x,spot.z-ent.z);if(k<1){thrust(K,n,'aR');thrust(K,n,'aL')}return k<1}));
 K.at(.38,()=>{face(n,K.chest(foe));n.pose={crouch:.22,lL:-.45,lR:.4,aR:-1.57,aRz:0,aRf:0,aL:-1.35,aLz:-.62,aLf:-.55,twist:-.15,lean:.1};K.dust(n.o.position,4,.2,0xb0aaa0,.6)});
 const palm=()=>{n.o.updateMatrixWorld(true);return n.b.aRf.localToWorld(K.V(0,-.4,.02))};let orb=null;
 K.at(.45,()=>{orb=K.glow(.06,0xfff0c0,.95);orb.add(K.glow(.11,GENO,.5));K.add(orb,(e)=>{if(!n.o.parent)return false;orb.position.copy(palm());orb.scale.setScalar(.5+Math.min(1.6,e.t*3)+Math.sin(e.t*40)*.1);return e.t<1.1})});
 K.lamp(0xff9a40,(e)=>e.t<2&&n.o.parent&&[palm(),e.t<.45?0:e.t<.95?(e.t-.45)*.8:e.t<1.6?.6:Math.max(0,.6-(e.t-1.6)*1.5)],.7);
 K.at(.95,()=>{if(!n.o.parent)return;const p=palm(),to=K.chest(foe).addScaledVector(f,.6),L=p.distanceTo(to)+.8,bm=beam(K,.28,0xff6a1a,0xfff0b0);bm.position.copy(p);bm.lookAt(to);n.pose={...n.pose,lean:-.05,crouch:.26};
  K.add(bm,(e)=>{if(!n.o.parent)return false;bm.position.copy(palm());bm.setLen(Math.min(L,e.t*24));const r=e.t<.55?1+Math.sin(e.t*37)*.12+Math.sin(e.t*23)*.08:Math.max(.01,1-(e.t-.55)/.2);bm.setR(r);
   if(Math.random()<.8){const q=bm.position.clone().lerp(to,Math.random());for(let i=0;i<2;i++)spray(K,q.add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.3,(Math.random()-.5)*.3)),Math.random()<.5?0xffb040:0xff4a1a,.5)}return e.t<.75});
  K.at(.08,()=>{K.impact(.08,1.8);K.knock(foe,1.4,.2);K.scorch&&K.scorch(foe.pos.clone().setY(.03),.8)})});
 K.at(1.75,()=>{n.pose={...REST};const a=n.o.position.clone(),b=a.clone().add(K.V(1.8,0,0)).addScaledVector(f,-1.5);K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.4);n.o.position.lerpVectors(a,b,k);n.o.position.y=Math.sin(k*Math.PI)*.8;n.o.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);thrust(K,n,'aR');if(k>=1)n.o.parent.remove(n.o);return k<1})});return 1.03};
// Silver Fang (the card: Bang's stern old face): Water Stream Rock Smashing Fist: he walks up to the enemy and his
// hands begin to flow - slow, circling, never stopping, like water round a stone, leaving pale trails - then two
// short, piercing strikes slip through and the enemy reels
MV.silverfang=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.4,-.8),spot=spotBy(K,me,foe,.85,.3);const n=enter(K,'bang',ent,spot,0,.55,20);n.full=true;
 const hand=(a)=>{n.o.updateMatrixWorld(true);return n.b[a+'f'].localToWorld(K.V(0,-.36,0))};
 K.at(.55,()=>{face(n,K.chest(foe));K.add(K.group(),(e)=>{if(!n.o.parent)return false;const t=e.t;if(t<.75){n.pose={crouch:.25,lean:.08,aR:-1.1+Math.sin(t*9)*.35,aRz:-.3+Math.cos(t*9)*.35,aRf:-1.0+Math.sin(t*9+1)*.3,aL:-1.1+Math.sin(t*9+Math.PI)*.35,aLz:.3-Math.cos(t*9+Math.PI)*.35,aLf:-1.0+Math.sin(t*9+4)*.3,twist:Math.sin(t*4.5)*.25,lL:-.3,lR:.2}}
   for(const a of ['aR','aL']){const p=hand(a);const s=fxBox(K,.06,.06,.06,0xd8f0ff,.7);s.position.copy(p);K.add(s,(e2)=>{s.material.opacity=.7*(1-e2.t/.35);s.scale.setScalar(1-e2.t*1.5);return e2.t<.35})}return t<1.2})});
 for(const [t,R] of [[1.32,1],[1.55,0]])K.at(t,()=>{if(!n.o.parent)return;n.pose=R?{aR:-1.6,aRz:0,aRf:0,aL:-.9,aLf:-1.3,twist:-.35,lean:.3,crouch:.2,lL:-.4,lR:.35}:{aL:-1.6,aLz:0,aLf:0,aR:-.9,aRf:-1.3,twist:.35,lean:.3,crouch:.2,lL:-.4,lR:.35};
  K.at(.08,()=>{const p=K.chest(foe).addScaledVector(f,-.3);K.impact(.06,1.4);K.knock(foe,.9,.1);K.ring(p,0xd8f0ff,.5,.2,.3);spray(K,p,0xffffff,1)})});
 K.at(1.95,()=>{n.pose={...REST};S3.ex(K,n,me,0,'walk',{pre:'bow',speed:2.8})});return 1.4};
// Tatsumaki (the card: Tatsumaki floating in a green glow, the city's buildings torn up round her): she floats in
// beside Saitama glowing green, lifts a hand, and the ground round the enemy comes up in chunks wrapped in green; they
// hang, then drive into the enemy from every side, and a green grip holds it in place
MV.tatsumaki=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.2,-1.4).setY(1.2),spot=FR(K,me,1.5,-.3).setY(.5);const n=spawn(K,'tatsumaki',ent,1);n.rate=18;n.full=true;const GR=0x5aff9a;
 K.at(0,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.5);n.o.position.lerpVectors(ent,spot,ease(k));n.o.position.y+=Math.sin(e.t*3)*.04;if(k<1)n.o.rotation.y=Math.atan2(spot.x-ent.x,spot.z-ent.z);
   if(Math.random()<.5){const s=fxBox(K,.05,.12,.05,GR,.8);s.position.copy(n.o.position).add(K.V((Math.random()-.5)*.6,.2+Math.random()*1.1,(Math.random()-.5)*.6));K.add(s,(e2)=>{s.position.y+=.01;s.material.opacity=.8*(1-e2.t/.5);return e2.t<.5})}return e.t<2.1}));
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={aR:-2.2,aRz:-.4,aRf:-.3,aL:-.3,aLz:.2,lean:-.05}});K.lamp(GR,(e)=>e.t<2&&n.o.parent&&[n.o.position.clone().add(K.V(0,.8,0)),e.t<.4?0:.35],.35);
 const rocks=[];K.at(.55,()=>{for(let i=0;i<8;i++){const a=i/8*Math.PI*2,r=K.group(K.box(.3+Math.random()*.2,.25+Math.random()*.15,.3+Math.random()*.2,i%2?0x8a867c:0x6a665e));const sh=fxBox(K,.52,.44,.52,GR,.16);r.add(sh);const p0=foe.pos.clone().add(K.V(Math.cos(a)*1.3,.05,Math.sin(a)*1.3)),p1=p0.clone().add(K.V(0,1.4+Math.random()*.6,0));r.position.copy(p0);rocks.push(r);K.dust(p0,2,.2,0x8a8478,.6);
  K.add(r,(e)=>{if(e.t<.4){r.position.lerpVectors(p0,p1,ease(e.t/.4))}else if(e.t<.62){r.rotation.y+=.05;r.rotation.x+=.03}else{const k=clamp01((e.t-.62)/.12);r.position.lerpVectors(p1,K.chest(foe),k*k)}return e.t<.76})}});
 K.at(1.32,()=>{K.impact(.1,2.2);K.knock(foe,.3,0);for(let i=0;i<6;i++)spray(K,K.chest(foe),i%2?0x8a867c:GR,1);K.ring(K.chest(foe),GR,1,.25,.4)});
 K.at(1.4,()=>{K.flatRing(foe.pos.clone().setY(.06),GR,1.2,.6,.5);K.pose(foe,{crouch:.15,aR:-.2,aRz:.2,aL:-.2,aLz:-.2},.7);const sh=fxBox(K,1.0,foe.h,1.0,GR,.22);sh.position.copy(foe.pos).add(K.V(0,foe.h/2,0));K.add(sh,(e)=>{sh.material.opacity=.22*(1-e.t/.7);return e.t<.7})});
 S3.ex(K,n,me,1.9,'float',{col:0x5af08a,spin:.9,h:5.5});return 1.32};
// Fubuki (the card: Fubuki in her white fur coat, arms folded): she steps up beside Saitama, unfolds her arms and
// raises one hand; a green psychic barrier closes round him and a ring of green pressure settles on the enemy
MV.fubuki=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.4,-1.3),spot=FR(K,me,1.35,-.3);const n=enter(K,'fubuki',ent,spot,0,.5,20);n.full=true;const GR=0x6aff9a;
 K.at(.5,()=>{face(n,me.pos.clone().addScaledVector(f,2));n.pose={aR:-1.2,aRz:-.7,aRf:-1.6,aL:-1.2,aLz:.7,aLf:-1.6}});
 K.at(.85,()=>{n.pose={aR:-1.5,aRz:-.3,aRf:-.2,aL:-1.15,aLz:.7,aLf:-1.6,lean:.05};const s=new K.T.Mesh(new K.T.IcosahedronGeometry(1,1),K.BM(GR,.0));s.material.depthWrite=false;s.scale.set(.75,1.05,.75);
  K.add(s,(e)=>{s.position.copy(me.pos).add(K.V(0,.9,0));const k=e.t;s.material.opacity=k<.2?k/.2*.22:k>.9?Math.max(0,.22*(1-(k-.9)/.3)):.22;s.rotation.y+=.01;return k<1.2});K.flatRing(me.pos.clone().setY(.06),GR,1.1,.5,.6);
  K.add(K.group(),(e)=>{if(Math.random()<.5){const s2=fxBox(K,.05,.14,.05,GR,.8);s2.position.copy(n.o.position).add(K.V((Math.random()-.5)*.7,.3+Math.random()*1.2,(Math.random()-.5)*.7));K.add(s2,(e2)=>{s2.position.y+=.01;s2.material.opacity=.8*(1-e2.t/.5);return e2.t<.5})}return e.t<1})});
 K.at(1.05,()=>{K.flatRing(foe.pos.clone().setY(.06),GR,1.3,.5,.5);K.ring(K.chest(foe),GR,.8,.3,.4);K.pose(foe,{crouch:.12},.5)});K.lamp(GR,(e)=>e.t<1.9&&[n.o.position.clone().add(K.V(0,.9,0)),e.t<.8?0:Math.max(0,.3-Math.max(0,e.t-1.5))],.3);
 K.at(1.75,()=>{n.pose={...REST};S3.ex(K,n,me,0,'float',{pre:'hips',col:0x6ae0a0,spin:.5,h:5})});return 0};
// Metal Bat (the card: Metal Bat in a red haze of fighting spirit, bat in hand): he strides in swinging the bat,
// cracks it down on the enemy's head, then brings it round in a full home-run swing, the red haze round him growing
MV.metal_bat=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.4,-1.0),spot=spotBy(K,me,foe,1.0,.35);const n=enter(K,'metalbat',ent,spot,0,.5,26);n.full=true;
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(Math.random()<.4+e.t*.3){const s=fxBox(K,.08,.16,.08,Math.random()<.5?0xd8282a:0xff5a3a,.5);s.position.copy(n.o.position).add(K.V((Math.random()-.5)*.8,.2+Math.random()*1.5,(Math.random()-.5)*.8));K.add(s,(e2)=>{s.position.y+=.015;s.material.opacity=.5*(1-e2.t/.4);return e2.t<.4})}return e.t<1.7});
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={aR:-2.9,aRz:-.2,aRf:-.6,gx:-2.4,aL:-2.7,aLz:.3,aLf:-.8,lean:-.15,crouch:.1}});
 K.at(.72,()=>{n.pose={aR:-1.2,aRz:-.1,aRf:-.2,gx:-1.6,aL:-1.1,aLz:.3,aLf:-.4,lean:.4,crouch:.2,lL:-.4,lR:.3}});K.at(.8,()=>{K.impact(.08,2);K.knock(foe,.5,0);K.ring(K.head(foe),0xff6a4a,.6,.2,.3);spray(K,K.head(foe),0xffffff,1)});
 K.at(1.0,()=>{n.pose={aR:-1.4,aRz:.9,aRf:-.3,gx:-1.5,aL:-1.3,aLz:.9,aLf:-.6,twist:.9,lean:0,crouch:.15}});K.at(1.15,()=>{n.pose={aR:-1.4,aRz:-.9,aRf:-.1,gx:-1.5,aL:-1.3,aLz:-.5,aLf:-.4,twist:-1.0,lean:.15,crouch:.15}});
 K.at(1.2,()=>{K.impact(.1,2.4);K.knock(foe,2.2,.6,2);windCone(K,K.chest(foe).addScaledVector(f,-.3),f,3,0xffe0d8,1.5,.2,.8)});K.at(1.5,()=>{n.pose={...REST};S3.ex(K,n,me,0,'walk',{pre:'shrug',speed:3.4})});return .8};
// Mumen Rider (the card: Mumen Rider in his helmet and goggles, ready): he pedals up on his bicycle, jumps off, and
// plants himself between Saitama and the enemy, arms spread - no chance against it, standing there anyway - and the
// justice in it covers Saitama like a guard; then he pedals off
MV.mumen=(K,me,foe)=>{const f=fwd(K,me),sd=sideOf(K,me),ent=me.pos.clone().add(K.V(2.6,0,0)).addScaledVector(f,-1.4),spot=me.pos.clone().addScaledVector(f,.95).add(K.V(.15,0,0));const n=spawn(K,'mumen',ent,1);n.rate=22;n.full=true;const bike=n.o.userData.bike;
 const ride={crouch:.05,lean:.35,aR:-1.3,aRf:-.3,aL:-1.3,aLf:-.3,lL:-1.0,lR:-1.0};const bk=K.group();bk.add(bike);K.add(bk,(e)=>!!n.o.parent||e.t<.1);
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;const t=e.t;if(t<.6){const k=ease(t/.6);n.o.position.lerpVectors(ent,spot,k);n.o.position.y=.28;n.o.rotation.y=Math.atan2(spot.x-ent.x,spot.z-ent.z);n.pose={...ride,lL:-1.0+Math.sin(t*16)*.5,lR:-1.0-Math.sin(t*16)*.5}}
   if(t<1.55||t>1.65){bk.position.copy(n.o.position).setY(0);bk.rotation.y=n.o.rotation.y}if(t>=.6&&t<.75)n.o.position.y=.28*(1-(t-.6)/.15);return t<2.4});
 K.at(.75,()=>{n.o.position.y=0;n.o.position.addScaledVector(sd,.35);face(n,K.chest(foe));n.pose={aR:-.3,aRz:-1.3,aRf:-.1,aL:-.3,aLz:1.3,aLf:-.1,crouch:.12,lL:-.35,lR:.3,look:-.05};K.dust(n.o.position,3,.15,0xb0aaa0,.5)});
 K.at(.95,()=>{K.aura(me,.9,1.0,0xd8ffd8,0xffffff);K.flatRing(me.pos.clone().setY(.06),0xe8ffe0,1.1,.4,.5);sparkle(K,K.chest(me),0xffffff,5,.5,.6)});
 K.at(1.6,()=>{n.o.position.copy(bk.position).setY(.28);n.o.rotation.y=bk.rotation.y;n.pose={...ride}});
 K.at(1.65,()=>{const a=n.o.position.clone(),b=ent.clone().setY(.28);K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.7);n.o.position.lerpVectors(a,b,ease(k));n.o.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);n.pose={...ride,lL:-1.0+Math.sin(e.t*16)*.5,lR:-1.0-Math.sin(e.t*16)*.5};if(k>=1)n.o.parent.remove(n.o);return k<1})});return 0};
// King (the card: King in shadow, eyes burning red, fire behind him): King walks up and simply stands there, staring;
// then the King Engine starts - his heart pounding so hard everyone can hear it, the beats going out in red pulses -
// and the enemy hesitates, pinned by a menace that isn't there (King, under it all, is sweating)
MV.king=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.6,-1.4),spot=FR(K,me,1.45,0);const n=enter(K,'king_opm',ent,spot,0,.7,16);n.full=true;
 K.at(.7,()=>{face(n,K.chest(foe));n.pose={aR:-.05,aRz:-.12,aL:-.05,aLz:.12,look:.12}});K.at(.85,()=>{for(const e of n.b.eyes)e.visible=true});
 K.lamp(0xff3020,(e)=>e.t<2.3&&n.o.parent&&[n.o.position.clone().add(K.V(0,1.6,0)),e.t<.85?0:.22+Math.max(0,Math.sin((e.t-.85)*14))*.12],.35);
 for(let i=0;i<4;i++)for(const dt of [0,.16])K.at(.95+i*.32+dt,()=>{if(!n.o.parent)return;const c=n.o.position.clone().add(K.V(0,1.25,0));K.ring(c,0xff3a2a,dt?.9:1.2,.22,.45);K.flatRing(n.o.position.clone().setY(.05),0xb81a1a,dt?.8:1.1,.3,.45);if(!dt){K.impact(.02,.6);K.pose(foe,{crouch:.18,lean:-.2,aR:-.6,aRz:.3,aRf:-1.2,aL:-.6,aLz:-.3,aLf:-1.2},.3)}});
 K.at(1.1,()=>{for(let i=0;i<5;i++)K.at(i*.2,()=>{if(!n.o.parent)return;n.o.updateMatrixWorld(true);const p=n.b.head.localToWorld(K.V((Math.random()-.5)*.3,.25,.12));const d=fxBox(K,.04,.06,.04,0xa8d8ff,.9);d.position.copy(p);K.add(d,(e,dt)=>{d.position.y-=dt*.6;d.material.opacity=.9*(1-e.t/.5);return e.t<.5})})});
 K.at(2.25,()=>{for(const e of n.b.eyes)e.visible=false;n.pose={...REST};S3.ex(K,n,me,0,'walk',{speed:2.5,tick:(n,t)=>{n.o.rotation.z=Math.sin(t*60)*.04}})});return 0};
// Atomic Samurai: Atomic Slash (the card: blue sword lines criss-crossing the monster, the samurai already past it):
// he drops into a draw stance with his hand on the hilt, vanishes, and is standing on the far side of the enemy with
// the blade out; a lattice of blue cuts lights up across it all at once, and he slides the sword home
MV.atomic_samurai=(K,me,foe)=>{const f=fwd(K,me),sd=sideOf(K,me),ent=FR(K,me,2.4,-.6),spot=spotBy(K,me,foe,1.6,.5),past=foe.pos.clone().addScaledVector(f,1.2).add(K.V(.4,0,0));const n=enter(K,'atomic',ent,spot,0,.45,24);n.full=true;
 K.at(.45,()=>{face(n,K.chest(foe));n.pose={crouch:.3,lean:.25,twist:.35,aR:-1.0,aRz:.7,aRf:-1.2,aL:-.6,aLz:.6,aLf:-1.0,lL:-.45,lR:.35}});
 K.at(.75,()=>{if(!n.o.parent)return;const a=n.o.position.clone();for(let i=0;i<4;i++){const s=fxBox(K,.05,.05,1,0xbfe0ff,.8);s.position.copy(a).lerp(past,.5).add(K.V(0,.6+i*.25,0));s.lookAt(past.clone().add(K.V(0,.6+i*.25,0)));s.scale.z=a.distanceTo(past);K.add(s,(e)=>{s.material.opacity=.8*(1-e.t/.25);return e.t<.25})}
  n.o.position.copy(past);n.o.rotation.y=Math.atan2(f.x,f.z);n.b.katana.visible=true;n.pose={crouch:.2,lean:.3,twist:-.3,aR:-1.3,aRz:-.9,aRf:-.1,aL:-.3,aLz:.3,lL:-.4,lR:.35}});
 K.at(.85,()=>{const c=K.chest(foe);for(let i=0;i<10;i++){const s=fxBox(K,.06,.06,1.5,i%2?0x6ab8ff:0xbfe4ff,.95);s.position.copy(c).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.9,(Math.random()-.5)*.3));s.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);const cr=fxBox(K,.025,.025,1.52,WHITE,1);s.add(cr);
  K.add(s,(e)=>{s.scale.z=Math.min(1,e.t/.06);s.material.opacity=.95*(e.t<.35?1:1-(e.t-.35)/.25);cr.material.opacity=s.material.opacity;return e.t<.6})}K.lamp(0x8ac8ff,(e)=>e.t<.6&&[c,.4*(1-e.t/.6)],.4)});
 K.at(1.2,()=>{n.pose={crouch:0,lean:0,twist:0,aR:-.6,aRz:.6,aRf:-1.3,aL:-.3,aLz:.4,aLf:-.8}});K.at(1.4,()=>{n.b.katana.visible=false;K.impact(.12,2.4);K.knock(foe,1.2,.3,1);for(let i=0;i<6;i++)spray(K,K.chest(foe),0xbfe4ff,1)});
 K.at(1.65,()=>{n.pose={...REST};const a=n.o.position.clone(),b=a.clone().add(K.V(2.6,0,0));S3.ex(K,n,me,0,'shunpo',{col:0xf4f4f0,d:.2})});return .85};
// Dr. Kuseno (the card: the old professor at his monitors): he trots over with his tool case, kneels at Saitama's side
// and works quickly - a wrench, sparks, a part fitted - patching him up, then hurries off
MV.kuseno=(K,me)=>{const f=fwd(K,me),ent=FR(K,me,2.4,-1.2),spot=FR(K,me,.85,-.15);const n=enter(K,'kuseno',ent,spot,0,.6,20);n.full=true;
 K.at(.6,()=>{face(n,K.chest(me));n.pose={crouch:.35,lean:.35,aL:-.4,aLz:.3,aLf:-.4};n.b.case.position.set(0,-.38,.12)});
 for(let i=0;i<6;i++)K.at(.8+i*.18,()=>{if(!n.o.parent)return;n.pose={crouch:.35,lean:.4,aR:-1.2+(i%2)*.4,aRz:-.2,aRf:-.6-(i%2)*.5,aL:-.4,aLz:.3,aLf:-.4};const p=K.chest(me).add(K.V(.15,-.2+(Math.random()-.5)*.3,0));for(let j=0;j<3;j++)spray(K,p,j%2?0xfff0a0:0x9affb0,.6)});
 healGlow(K,me,0x9affb0,.8,1.2,.3);K.at(2.0,()=>{n.pose={...REST};S3.ex(K,n,me,0,'walk',{pre:'nod',speed:2.1,legs:.5,rate:8})});return 0};

// a win: thumbs up, the blank face: "OK."
S3.wins=S3.wins||{};S3.wins.saitama=(K,me)=>{serious(me,false);const th=K.box(.04,.08,.04,RED);th.position.set(-.04,-.3,.06);me.b.aRf.add(th);K.pose(me,{aR:-1.3,aRz:-.25,aRf:-1.3,aL:-.1,aLz:.1,look:.05})};
Object.assign(S3.meta,{normal_punch:{d:.85,len:1.6},cnp:{d:.45,len:1.5},serious_punch:{k:'big',d:1.08,len:2.3},serious_sneeze:{k:'big',d:.86,len:1.7},side_hops:{d:1.0,len:1.6},table_flip:{k:'big',d:1.43,len:2.6},
 serious_headbutt:{d:.69,len:1.4},flyer:{d:0,len:1.9},license:{d:0,len:1.5},noodles:{d:0,len:2.2},pushups:{d:0,len:2.5},
 genos:{d:.5,len:1.5},incineration_cannon:{k:'big',d:1.03,len:2.2},silverfang:{d:1.4,len:2.5},tatsumaki:{d:1.32,len:2.4},fubuki:{d:0,len:2.3},metal_bat:{d:.8,len:2.1},mumen:{d:0,len:2.4},king:{d:0,len:3.0},atomic_samurai:{d:.85,len:2.3},kuseno:{d:0,len:2.6}});
S3.sai={saiBuild,serious,ghostMesh,after,moveTo,fistFx,sparkle,healGlow,puff,person,cap};
})();
