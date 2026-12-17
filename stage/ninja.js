// Madara's monsters on the pixel stage (Naruto): the Rogue Ninja and Kisame Hoshigaki. Both fight on the Fourth
// Great Ninja War battlefield with Madara.
// Rogue Ninja: a missing-nin in a dark grey outfit and flak vest, a cloth mask over the lower face, his village's
// headband scratched through. Shuriken Volley: four-point shuriken thrown in fans, spinning flat. Explosive Tag: a
// kunai with a paper tag (cream, red border) thrown into the ground at the enemy's feet; the tag burns down and
// explodes. Smoke Bomb: a bound ball thrown down that bursts into a thick grey cloud.
// Kisame (anime): very tall; blue-grey skin, gill slits under his small round white eyes, a mouth of pointed teeth,
// spiky dark blue hair; the Akatsuki cloak (black, high collar, red clouds outlined in white), his Mist headband
// slashed through; Samehada, the great sword of shark scales with a mouth at its tip, that shaves chakra and feeds it
// to him. Thousand Feeding Sharks: a wall of water rising, and a thousand sharks of water streaking out of it.
// Water Prison: a sphere of water closing round the target, a water clone's hand inside it. No text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.nar||!S3.dn||!S3.jw||!S3.sword||!S3.mc||!S3.ich)return;const F=S3.figs,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox}=S3.tj;const {fwd}=S3.ed;const {REST}=S3.dk;const {person,healGlow,sparkle,after,ghostMesh}=S3.sai;const {glowBox}=S3.jw;const {runTo}=S3.dn;const {bakeLocal}=S3.mc;const {smear}=S3.ich;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
const PLATE=0xb8bcc8;
function band(K,b,y=.27,col=0x2a2a30){b.head.add(K.box(.3,.06,.28,col,0,y,0),K.box(.16,.065,.02,PLATE,0,y,.148),K.box(.13,.012,.012,0x4a4e5a,0,y,.16));const t=K.box(.05,.18,.03,col,.06,y-.07,-.15);t.rotation.z=.4;b.head.add(t)}

// ---------------- Rogue Ninja ----------------
const NG=0x3a3e48,NG2=0x2a2c34,NV=0x4a5244;
function ninjaBuild(K){const {g,b}=person(K,{top:NG,pants:NG,sleeve:NG,cuff:NG2,hand:0xe8c8a8,skin:0xe8c8a8,shoe:0x1e1e22,hip:.88,legH:.82,neck:.7,eye:0x1a1a1a,brow:0x1a1a1a,mouth:0xe8c8a8,bw:.36,bd:.22});
 // the flak vest with its scroll pouches, a cloth mask over nose and mouth, wrapped shins, a kunai holster
 b.body.add(K.box(.39,.36,.25,NV,0,.34,0),K.box(.39,.05,.25,0x3a4236,0,.53,0));for(const sd of [-1,1])b.body.add(K.box(.08,.11,.04,0x5a6250,sd*.1,.33,.13),K.box(.08,.11,.04,0x5a6250,sd*.1,.2,.13));
 b.head.add(K.box(.285,.13,.265,NG2,0,.08,0));band(K,b);
 const H=K.group();b.head.add(H);for(let i=0;i<7;i++){const a=i/7*Math.PI-Math.PI;const s=K.box(.07,.12,.07,0x1a1a1e,Math.cos(a)*.12,.34,-.02+Math.sin(a)*.1);s.rotation.z=-Math.cos(a)*.5;H.add(s)}H.add(K.box(.28,.06,.26,0x1a1a1e,0,.31,-.01));
 for(const l of [b.lLk,b.lRk])if(l)l.add(K.box(.14,.16,.16,0xd8d4c8,0,-.22,0));
 b.lR.add(K.box(.05,.12,.06,0x2a2a2e,.08,-.12,0));g.userData.b=b;return g}
F.rogueninja={height:1.75,build:K=>ninjaBuild(K)};
// a four-point shuriken: two crossed blades, flat, spinning in its own plane
function shuriken(K){const T=K.T;if(!K.s.shuG){const sh=new T.Shape();for(let i=0;i<8;i++){const a=i/8*Math.PI*2,r=i%2?.045:.17;const x=Math.cos(a)*r,y=Math.sin(a)*r;i?sh.lineTo(x,y):sh.moveTo(x,y)}sh.closePath();const h=new T.Path();h.absarc(0,0,.018,0,Math.PI*2,true);sh.holes.push(h);
  const g=new T.ExtrudeGeometry(sh,{depth:.008,bevelEnabled:true,bevelThickness:.004,bevelSize:.006,bevelSegments:1});g.rotateX(-Math.PI/2);g.translate(0,-.004,0);K.s.shuG=g}
 const g=K.group();const m=new T.Mesh(K.s.shuG,K.M(0xc4cad6));m.castShadow=false;g.add(m);const c=K.cyl(.026,.026,.02,0x2a2c34,0,0,0);c.castShadow=false;g.add(c);return g}
// kunai: a leaf-shaped blade with a raised spine, a cloth-wrapped grip and the ring pommel; the tag version has a
// white paper tag tied under the grip, red border and a red seal circle (no writing)
function kunai(K,tag){const T=K.T;if(!K.s.kunG){const sh=new T.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(.045,.05,0,.17);sh.quadraticCurveTo(-.045,.05,0,0);const g=new T.ExtrudeGeometry(sh,{depth:.006,bevelEnabled:true,bevelThickness:.005,bevelSize:.004,bevelSegments:1});g.rotateX(Math.PI/2);g.translate(0,.003,0);K.s.kunG=g}
 const g=K.group();const bl=new T.Mesh(K.s.kunG,K.M(0xb8bec8));bl.castShadow=false;bl.position.z=.02;g.add(bl);g.add(K.box(.012,.014,.15,0x8a909a,0,.006,.08));
 for(let i=0;i<5;i++){const w=K.box(.034,.034,.022,i%2?0x2a2a30:0x3a3a42,0,0,-.012-i*.026);w.rotation.z=.4;g.add(w)}const ring=new T.Mesh(new T.TorusGeometry(.03,.008,5,12),K.M(0x2a2a2e));ring.position.z=-.16;ring.rotation.y=Math.PI/2;g.add(ring);
 if(tag){const p=K.group();p.position.set(0,-.024,-.07);g.add(p);p.add(K.box(.1,.004,.26,0xf6f2e6,0,0,0));for(const sd of [-1,1])p.add(K.box(.008,.005,.24,0xc02828,sd*.042,.001,0));p.add(K.box(.09,.005,.008,0xc02828,0,.001,.118),K.box(.09,.005,.008,0xc02828,0,.001,-.118));
  const sl=new T.Mesh(new T.RingGeometry(.018,.026,14),K.BM(0xc02828,1));sl.rotation.x=-Math.PI/2;sl.position.set(0,.004,.02);p.add(sl);g.userData.tag=p}
 g.traverse(o=>{if(o.isMesh)o.castShadow=false});return g}
// a flame tongue: a thin lathed taper bent to one side, white-yellow at the root, orange body, red tip
function tongueGeo(K,bend,seed){const T=K.T;const P=[];for(let k=0;k<=8;k++){const t=k/8;P.push(new T.Vector2(.12*Math.pow(Math.sin(Math.PI*Math.min(1,t*1.6)*.5),.8)*Math.pow(1-t,.9)+.002,t))}const g=new T.LatheGeometry(P,7);
 const pos=g.attributes.position,col=new Float32Array(pos.count*3),c=new T.Color(),S=[[0,0xfff4c0],[.22,0xffc040],[.5,0xff7418],[.78,0xe0400e],[1,0x9a1806]].map(([t,h])=>[t,new T.Color(h)]);
 for(let v=0;v<pos.count;v++){const y=pos.getY(v),a=Math.atan2(pos.getZ(v),pos.getX(v)),w=1+.35*Math.sin(a*3+seed+y*9);pos.setX(v,pos.getX(v)*w+bend*y*y);pos.setZ(v,pos.getZ(v)*w+Math.sin(seed)*.12*y*y);
  let i=0;while(i<S.length-2&&y>S[i+1][0])i++;c.copy(S[i][1]).lerp(S[i+1][1],Math.min(1,(y-S[i][0])/(S[i+1][0]-S[i][0])));col.set([c.r,c.g,c.b],v*3)}g.setAttribute('color',new T.BufferAttribute(col,3));return g}
function tongues(K){if(!K.s.ntg){const T=K.T;K.s.ntg=[tongueGeo(K,.05,0),tongueGeo(K,-.12,1.7),tongueGeo(K,.16,3.1),tongueGeo(K,-.05,4.4)];K.s.ntgPuff=new T.IcosahedronGeometry(1,1)}return K.s.ntg}
function puff(K,col,op){const T=K.T;tongues(K);const m=new T.Mesh(K.s.ntgPuff,K.BM(col,op));m.material.depthWrite=false;m.castShadow=false;m.scale.setScalar(.02);m.rotation.set(Math.random()*3,Math.random()*3,0);return m}
// Shuriken Volley: he springs back, draws, and throws a fan of shuriken overhand, then a second fan sidearm; they
// spin flat as they fly and bite into the enemy
MV.ninja_shuriken=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,1.6);
 swing(K,me,[[0,REST],[.2,{aR:-.5,aRz:.4,aRf:-1.4,twist:.4,crouch:.15},'io'],[.3,{aR:-2.6,aRf:-.6,twist:.35}],[.4,{aR:-1.1,aRf:-.1,twist:-.25,lean:.2},'snap'],[.55,{aL:-1.2,aLz:-1.0,aLf:-1.2,twist:-.5,aR:-.4}],[.68,{aL:-1.4,aLz:.4,aLf:-.1,twist:.35,lean:.15},'snap'],[1.0,{aL:-.6,aLz:.1,twist:.1}],[1.4,REST]],{rate:16});
 // each fan: five stars leave the fingers one after another; three bite into the body (sparks off the vest/armour,
 // a little blood), the two outer ones miss, skip past and stick slanted in the ground behind the enemy
 const volley=(t,hand,spread)=>K.at(t,()=>{if(me.o!==o0)return;const a=K.hand(me,hand);for(let i=0;i<5;i++){const s=shuriken(K);s.scale.setScalar(2.4);s.position.copy(a);const miss=i===0||i===4;
  const to=K.chest(foe).addScaledVector(side,(i-2)*spread*(miss?2.6:1)).add(K.V(0,((i*7)%3)*.12-.12,0));if(miss){to.addScaledVector(f,1.3+i*.08);to.y=.06}const fr=a.clone();const k0=i*.035,dur=miss?.36:.26;s.visible=false;s.rotation.x=(Math.random()-.5)*.3;
  K.add(s,(e)=>{const u=clamp01((e.t-k0)/dur);s.visible=e.t>=k0;if(!s.userData.hit){s.position.lerpVectors(fr,to,u);if(miss)s.position.y+=Math.sin(u*Math.PI)*.18;s.rotation.y+=.7;
    if(u>0&&u<1&&Math.random()<.6){const tr=fxBox(K,.06,.02,.32,0xe4e8f2,.5);tr.castShadow=false;tr.position.copy(s.position);tr.lookAt(to);K.add(tr,(e2)=>{tr.material.opacity=.5*(1-e2.t/.16);tr.scale.z=1-e2.t/.2;return e2.t<.16})}}
   if(u>=1&&!s.userData.hit){s.userData.hit=1;s.userData.t1=e.t;if(miss){s.rotation.set(.9*(i?1:-1),s.rotation.y,0);s.position.y=.1;K.dust(to,2,.12,0x8a7a64,.6)}
     else{if(i===2){K.impact(.05,1.3);K.knock(foe,.15,.02)}spray(K,to,0x9a1020,1);for(let j=0;j<4;j++){const sp=glowBox(K,.03,.03,.03,0xffe0a0,0,0,0,.95);sp.castShadow=false;sp.position.copy(to);const v=K.V((Math.random()-.5)*2,Math.random()*1.6,(Math.random()-.5)*2).addScaledVector(f,-1.2);K.add(sp,(e2,dt)=>{sp.position.addScaledVector(v,dt);v.y-=6*dt;sp.material.opacity=.95*(1-e2.t/.25);return e2.t<.25})}
      s.visible=false}}
   // a missed star stays stuck in the ground a moment, then fades out
   if(s.userData.hit&&miss){const k=e.t-s.userData.t1;if(k>1.0)s.traverse(o=>{if(o.material){o.material.transparent=true;o.material.opacity=Math.max(0,1-(k-1.0)/.4)}});return k<1.4}
   return e.t<k0+dur+.05||!s.userData.hit})}});
 volley(.4,'aR',.12);volley(.68,'aL',.1);return .66};
MV.paper_bomb=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.9);
 swing(K,me,[[0,REST],[.2,{aR:-.3,aRz:.6,aRf:-1.6,twist:.5,crouch:.1},'io'],[.35,{aR:-1.0,aRz:-.1,aRf:-.1,twist:-.3,lean:.15},'snap'],[.7,{aR:-.8,aRf:-.2,twist:-.2}],[1.0,{aR:-.3,aRz:.1,aRf:-.4,crouch:.25,lean:-.1}],[1.6,REST]],{rate:16});
 // the kunai flies point first and sticks slanted into the ground just in front of the enemy, tag fluttering; the
 // tag's far end catches, a glowing edge eats down it with sparks and a thread of smoke; then it goes off
 K.at(.35,()=>{if(me.o!==o0)return;const a=K.hand(me,'aR'),to=foe.pos.clone().addScaledVector(f,-.4);to.y=.05;const kn=kunai(K,true);kn.scale.setScalar(2.6);kn.position.copy(a);const mid=a.clone().lerp(to,.5).add(K.V(0,.4,0));
  const at=u=>a.clone().lerp(mid,u).lerp(mid.clone().lerp(to,u),u);let stuck=false;
  K.add(kn,(e)=>{const u=clamp01(e.t/.25),tg=kn.userData.tag;if(!stuck){kn.position.copy(at(u));kn.lookAt(at(Math.min(1,u+.05)).add(u>=.95?K.V(0,-.05,0).addScaledVector(f,.03):K.V(0,0,0)));tg.rotation.z=Math.sin(e.t*40)*.25;
    if(Math.random()<.7){const tr=fxBox(K,.04,.04,.04,0xf6f2e6,.6);tr.castShadow=false;tr.position.copy(kn.position);K.add(tr,(e2)=>{tr.material.opacity=.6*(1-e2.t/.15);return e2.t<.15})}
    if(u>=1){stuck=true;kn.position.copy(to).add(K.V(0,.18,0));kn.lookAt(to.clone().addScaledVector(f,.25).add(K.V(0,-.4,0)));tg.rotation.z=0;K.dust(to,2,.12,0x8a7a64,.6)}}
   if(e.t>.3&&e.t<.95){const k=(e.t-.3)/.65;tg.scale.z=Math.max(.05,1-k*.9);tg.position.z=-.07+.13*k*.9;
    const edge=kn.localToWorld(K.V(0,-.024,-.07+.13*k*.9-.13*(1-k*.9)));if(Math.random()<.7){const sp=glowBox(K,.035,.035,.035,Math.random()<.5?0xffa030:0xffe080,0,0,0,.95);sp.castShadow=false;sp.position.copy(edge);const v=K.V((Math.random()-.5)*.8,.8+Math.random(),(Math.random()-.5)*.8);K.add(sp,(e2,dt)=>{sp.position.addScaledVector(v,dt);v.y-=3*dt;sp.material.opacity=.95*(1-e2.t/.3);return e2.t<.3})}
    if(Math.random()<.35){const sm=puff(K,0x6a6460,.45);sm.scale.setScalar(.05);sm.position.copy(edge);K.add(sm,(e2,dt)=>{sm.position.y+=.5*dt;sm.position.x+=.1*dt;sm.scale.setScalar(.05+e2.t*.14);sm.material.opacity=.45*(1-e2.t/.9);return e2.t<.9})}}
   return e.t<.97});
  K.at(.95,()=>{const c=to.clone().add(K.V(0,.45,0));K.impact(.12,2.8);K.knock(foe,.5,.12);K.pose(foe,{crouch:.3,lean:.35,aR:-.5,aL:-.5},.7);const TG=tongues(K);
   // fireball: hot core puffs swell and darken into rolling smoke while flame tongues lick up through them
   for(let i=0;i<12;i++){const fb=puff(K,i%3?0xff8a2a:0xffc860,.9);const d=K.V(Math.random()-.5,Math.random()*.8,Math.random()-.5).normalize();fb.position.copy(c);const r0=.25+Math.random()*.2,dist=.35+Math.random()*.5;
    K.add(fb,(e)=>{const k=clamp01(e.t/.55);fb.position.copy(c).addScaledVector(d,dist*ease(Math.min(1,e.t/.25)));fb.position.y+=e.t*.5;fb.scale.setScalar(r0*(1+k*1.3));fb.material.color.setHex(k<.35?(i%3?0xff8a2a:0xffc860):(k<.7?0xa0401a:0x3a3230));fb.material.opacity=.9*(1-clamp01((e.t-.4)/.5));return e.t<.9})}
   for(let i=0;i<14;i++){const m=new K.T.Mesh(TG[i%4],K.s.ntgMat||(K.s.ntgMat=new K.T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.9,depthWrite:false})));m.castShadow=false;const an=Math.random()*6.28,rr=Math.random()*.55;m.position.set(to.x+Math.cos(an)*rr,.05,to.z+Math.sin(an)*rr);m.rotation.y=Math.random()*6.28;const h=1.1+Math.random()*1.1,ph=Math.random()*6;
    K.add(m,(e)=>{const g=e.t<.12?e.t/.12:1-clamp01((e.t-.2)/.5);const fl=1+Math.sin(e.t*30+ph)*.15;m.scale.set(1.6*g,h*g*fl,1.6*g);m.rotation.z=Math.sin(e.t*14+ph)*.15;return e.t<.7})}
   for(let i=0;i<9;i++){const s=puff(K,i%2?0x3a3432:0x4e4844,.7);s.position.copy(c).add(K.V((Math.random()-.5)*.6,.3+Math.random()*.4,(Math.random()-.5)*.6));K.add(s,(e,dt)=>{if(e.t<.35){s.visible=false;return true}s.visible=true;const k=e.t-.35;s.position.y+=.6*dt;s.position.x+=.15*dt;s.scale.setScalar(.35+k*.7);s.material.opacity=.7*(1-k/1.3);return k<1.3})}
   // clods of earth thrown out of the blast point fall back and settle (they don't float)
   for(let i=0;i<8;i++){const cl=K.box(.08+Math.random()*.06,.06,.08,i%2?0x6a5a46:0x54483a,0,0,0);cl.position.copy(to).setY(.1);const v=K.V((Math.random()-.5)*3,2+Math.random()*2,(Math.random()-.5)*3);let rest=false;
    K.add(cl,(e,dt)=>{if(!rest){cl.position.addScaledVector(v,dt);v.y-=9.8*dt;cl.rotation.x+=.2;cl.rotation.z+=.15;if(cl.position.y<=.04&&v.y<0){cl.position.y=.04;rest=true;cl.rotation.set(0,cl.rotation.y,0)}}return e.t<3.5})}
   K.scorch(to.clone().setY(.03),.75,0x2a2622,.6);K.dust(foe.pos,8,.24,0x6a5a4a,1.0);K.lamp(0xff9040,(e)=>e.t<.6&&[c,.6*(1-e.t/.6)],.5)})});return .95};
// Smoke Bomb: he flicks a bound paper ball down at the enemy's feet; it bursts into a thick grey cloud that rolls
// round them and hangs, dragging at their movements, then thins away
MV.smoke_bomb=(K,me,foe)=>{const o0=me.o;hold(K,me,1.4);
 swing(K,me,[[0,REST],[.18,{aR:-.2,aRz:.4,aRf:-1.2,twist:.3,crouch:.15}],[.3,{aR:-.9,aRz:0,aRf:-.1,twist:-.2,lean:.1},'snap'],[.7,{aR:-.6,aRf:-.3}],[1.2,REST]],{rate:16});
 K.at(.3,()=>{if(me.o!==o0)return;const a=K.hand(me,'aR'),to=foe.pos.clone();to.y=.1;const ball=K.group(K.ball(.11,0xd8c8a0,0,0,0,1));ball.add(K.box(.23,.025,.05,0xa8986a,0,0,0),K.box(.05,.025,.23,0xa8986a,0,0,0),K.box(.03,.08,.03,0x6a5a3a,0,.13,0));ball.position.copy(a);const mid=a.clone().lerp(to,.5).add(K.V(0,.5,0));
  K.add(ball,(e)=>{const u=clamp01(e.t/.3);ball.position.copy(a.clone().lerp(mid,u).lerp(mid.clone().lerp(to,u),u));ball.rotation.x+=.3;return u<1});
  // the ball bursts with a pop of paper scraps; round billows roll outward low along the ground and pile up into a
  // thick cloud round the enemy (he shields his eyes and coughs), hang, then thin and drift away
  K.at(.3,()=>{K.knock(foe,.05,0);K.pose(foe,{look:-.1,aR:-1.2,aRf:-1.4,lean:-.1},1.4);K.flatRing(to.clone().setY(.06),0xd0d0d4,1.0,.3,.5);
   for(let i=0;i<6;i++){const sc=K.box(.05,.005,.04,0xe8dcc0,0,0,0);sc.position.copy(to);const v=K.V((Math.random()-.5)*2.4,1.5+Math.random(),(Math.random()-.5)*2.4);K.add(sc,(e,dt)=>{sc.position.addScaledVector(v,dt);v.y=Math.max(-.8,v.y-6*dt);v.x*=.97;v.z*=.97;sc.rotation.x+=.2;sc.rotation.y+=.1;if(sc.position.y<.02){sc.position.y=.02;v.set(0,0,0)}return e.t<1.6})}
   for(let i=0;i<30;i++){const low=i<14;const s=puff(K,i%3?0xa6a6aa:0xc4c4c8,.85);const a2=Math.random()*6.28,r=(low?.6:.2)+Math.random()*(low?1.1:.7),y=low?.15+Math.random()*.3:.4+Math.random()*1.5,sz=low?.32+Math.random()*.2:.38+Math.random()*.3,dl=Math.random()*.12;s.visible=false;
    K.add(s,(e)=>{const t=e.t-dl;if(t<0)return true;s.visible=true;const k=ease(clamp01(t/.55));s.position.set(to.x+Math.cos(a2+t*.25)*r*k,y*k+.12,to.z+Math.sin(a2+t*.25)*r*k);s.position.x+=Math.max(0,t-1.1)*.25;s.rotation.y+=.01;s.rotation.x+=.006;s.scale.setScalar(sz*(.4+k*.9+t*.08));s.material.opacity=.85*(1-clamp01((t-1.3)/.6));return t<1.9})}})});return .6};

// ---------------- Kisame ----------------
const KSK=0x7a98a8,KSK2=0x5e7a8a,KHR=0x24345a,KHR2=0x34466a,CLK=0x121216,CLK2=0x1c1c22,CLR=0xc41e2a,CLW=0xf2f2ee,SAM=0x2e3a56,SAM2=0x41507a,SAM3=0x5a6c98,BAND=0xe8e2d2;
// Samehada (anime): a great sword as long as he is tall, the blade broadening toward a rounded tip and covered all
// over in rows of hooked shark-skin scales pointing back toward the hilt; a long grip bound in pale wrap, a spiked
// pommel. On his back it rides wrapped in bandages and strapped; drawn, the scales stand out bare.
function samehada(K,wrapped){const g=K.group();g.position.y=-.32;const s=K.group();s.position.y=-.01;g.add(s);
 s.add(K.cyl(.032,.032,.42,0x2a2a32,0,.15,0,8));for(let i=0;i<7;i++){const w=K.cyl(.037,.037,.035,BAND,0,-.02+i*.055,0,8);w.rotation.z=(i%2?.18:-.18);s.add(w)}
 s.add(K.cyl(.06,.045,.05,0x3a3a44,0,.38,0,8));for(let i=0;i<6;i++){const a=i/6*6.28;const c=K.cone(.022,.07,0x6a7aa0,Math.cos(a)*.05,.41,Math.sin(a)*.05,4);c.rotation.set(Math.sin(a)*.9,0,-Math.cos(a)*.9);s.add(c)}
 s.add(K.cyl(.09,.09,.04,0x2a2a32,0,-.07,0,10));
 const bl=K.group();bl.position.y=-.09;s.add(bl);const L=1.45;
 // blade body: tapered faceted slab, wider at the tip
 const N=8;for(let i=0;i<N;i++){const u=i/N,w=.16+.1*u,d=.09+.02*u,h=L/N+.01;bl.add(K.box(w,h,d,SAM,0,-(i+.5)*L/N,0))}
 const tip=K.cyl(.13,.13,.11,SAM2,0,-L,0,10);tip.rotation.x=Math.PI/2;tip.scale.set(1,1,1);bl.add(tip);
 if(wrapped){for(let i=0;i<16;i++){const u=i/16,w=.17+.1*u;const b=K.box(w+.03,.095,.12+.02*u,BAND,0,-.05-i*L/16,0);b.rotation.z=(i%2?.22:-.22);bl.add(b)}
  for(const y of [-.35,-.95]){bl.add(K.box(.3,.035,.16,0x3a2a22,0,y,0))}}
 else{for(let i=0;i<13;i++){const y=-.08-i*(L-.12)/12,u=-y/L,w=.16+.1*u;
   for(const sd of [-1,1]){const e=K.cone(.035,.11,SAM3,sd*(w/2+.035),y,0,4);e.rotation.z=sd*-2.4;bl.add(e)}
   for(const fz of [-1,1])for(const x of [-.045,.045]){const c=K.cone(.03,.08,i%2?SAM3:0x4c5c88,x*(1+u),y-.03,fz*(.05+.01*u),4);c.rotation.x=fz*2.5;bl.add(c)}}}
 g.userData={s,blade:bl,len:L+.06,edge:K.V(0,0,1)};return g}
// a red cloud with its white rim: three round lobes over a flat base, discs facing out (+z of the group)
function cloud(K,par,x,y,z,s=1,ry=0){const c=K.group();c.position.set(x,y,z);c.rotation.y=ry;c.scale.setScalar(s);par.add(c);
 const lob=[[-.045,.015,.035],[0,.035,.042],[.048,.018,.034],[0,-.012,.03],[-.065,-.012,.024],[.068,-.012,.024]];
 for(const [lx,ly,r] of lob){const w=K.cyl(r+.02,r+.02,.008,CLW,lx,ly,0,10);w.rotation.x=Math.PI/2;const rd=K.cyl(r,r,.008,CLR,lx,ly,.011,10);rd.rotation.x=Math.PI/2;c.add(w,rd)}
 const bw=K.box(.19,.05,.008,CLW,0,-.03,0),br=K.box(.15,.03,.008,CLR,0,-.025,.011);c.add(bw,br);return c}
function kisameBuild(K){const {g,b}=person(K,{top:CLK,pants:CLK,sleeve:CLK,cuff:CLK,hand:KSK,skin:KSK,shoe:0x3a3a40,hip:1.0,legH:.95,neck:.8,white:0xf4f4f0,eye:0xf4f4f0,eh:.034,brow:KSK2,mouth:0x2a3a48,mw:.14,bw:.42,bd:.26,nose:KSK2});
 // shark face: tiny pupils in round white eyes, three gill slits curving under each eye, a wide grin of triangle teeth
 for(const sd of [-1,1]){b.head.add(K.box(.016,.016,.02,0x101418,sd*.065,.165,.146));for(let i=0;i<3;i++){const gl=K.box(.045,.009,.012,0x3e5868,sd*(.085+i*.008),.128-i*.02,.139);gl.rotation.z=sd*(.25+i*.1);b.head.add(gl)}}
 for(let i=0;i<8;i++){const t=K.box(.014,.014,.01,0xf4f4f0,-.056+i*.016,.066,.144);t.rotation.z=Math.PI/4;b.head.add(t)}
 // the Mist headband, its plate scratched through (missing-nin)
 b.head.add(K.box(.3,.06,.28,0x2a2a30,0,.27,0),K.box(.17,.066,.02,0xb8bcc8,0,.27,.148));for(let i=0;i<4;i++){const w=K.box(.008,.04,.012,0x4a4e5a,-.036+i*.024,.27,.159);w.rotation.z=.15*(i%2?1:-1);b.head.add(w)}
 const scr=K.box(.15,.006,.012,0x2a2a30,0,.272,.166);scr.rotation.z=.06;b.head.add(scr);for(const sd of [-1,1]){const t=K.box(.04,.2,.02,0x2a2a30,sd*.05,.2,-.15);t.rotation.z=sd*.35;b.head.add(t)}
 // hair: blue spikes swept up and back off the crown
 const H=K.group();b.head.add(H);H.add(K.box(.28,.08,.26,KHR,0,.32,-.01));
 for(let i=0;i<13;i++){const a=i/13*Math.PI*2;const r=i%2?.09:.12;const c=K.cone(.05,.22,i%3?KHR:KHR2,Math.sin(a)*r,.4,Math.cos(a)*r*.9-.03,4);c.rotation.set(Math.cos(a)*.55-.35,0,-Math.sin(a)*.55);H.add(c)}
 // the Akatsuki cloak: black, ankle length and flaring, high stand collar lined in red that hides his chin,
 // wide sleeves, red clouds rimmed in white scattered over it
 b.body.add(K.box(.46,.62,.3,CLK,0,.3,0),K.box(.4,.22,.31,CLK,0,.72,-.01));
 b.collar=K.group();b.collar.position.y=.8;b.body.add(b.collar);
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;if(Math.cos(a)>.86)continue;const R=.19,x=Math.sin(a)*R,z=Math.cos(a)*R*.9;const p=K.box(.11,.15,.025,CLK,x,.06,z);p.rotation.y=a;p.rotation.x=-.28;b.collar.add(p);
  const ln=K.box(.1,.13,.012,CLR,x*.92,.06,z*.92);ln.rotation.y=a;ln.rotation.x=p.rotation.x;b.collar.add(ln)}
 for(const sd of [-1,1]){const l=K.box(.09,.15,.025,CLK,sd*.13,.06,.16);l.rotation.y=sd*.8;l.rotation.x=-.28;b.collar.add(l);}
 // skirt: eight flaring panels from the waist to the ankles, a split up the front
 for(let i=0;i<8;i++){const a=(i+.5)/8*Math.PI*2;const pv=K.group();pv.position.set(Math.sin(a)*.2,.04,Math.cos(a)*.14);pv.rotation.y=a;b.body.add(pv);const fl=K.group();fl.rotation.x=.12;pv.add(fl);
  fl.add(K.box(.17,.8,.03,i%2?CLK:CLK2,0,-.4,0));b['skirt'+i]=fl}
 cloud(K,b['skirt0'],0,-.45,.024,1.1);cloud(K,b['skirt7'],0,-.2,.024,.9);cloud(K,b['skirt3'],0,-.5,.024,1.2);cloud(K,b['skirt5'],0,-.3,.024,1.0);
 cloud(K,b.body,.1,.48,.162,1.1);cloud(K,b.body,-.13,.2,.162,1.0);cloud(K,b.body,0,.42,-.162,1.5,Math.PI);cloud(K,b.body,-.05,.12,-.162,1.1,Math.PI);
 // wide sleeves, a cloud on each
 for(const [a,f,sd] of [[b.aL,b.aLf,-1],[b.aR,b.aRf,1]]){a.add(K.box(.22,.34,.22,CLK,0,-.14,0));f.add(K.box(.21,.18,.21,CLK,0,-.08,0),K.box(.25,.05,.25,CLK2,0,-.18,0));cloud(K,a,sd*.122,-.15,0,.8,sd*Math.PI/2)}
 // purple nails on the hands, the Akatsuki ring
 for(const f of [b.aLf,b.aRf])f.add(K.box(.1,.012,.03,0x6a3a8a,0,-.33,.06));b.aLf.add(K.box(.02,.02,.02,0x8a6a1a,-.03,-.3,.065));
 // Samehada: wrapped and strapped on his back while idle, bare in his right hand to fight; the strap across his chest
 const back=samehada(K,true);back.position.set(.2,.66,-.25);back.rotation.set(0,0,-.45);b.body.add(back);b.sameBack=back;
 const st=K.box(.04,.68,.02,0x3a2a22,0,.4,.162);st.rotation.z=.75;b.body.add(st);const st2=K.box(.04,.68,.02,0x3a2a22,0,.4,-.162);st2.rotation.z=-.75;b.body.add(st2);
 b.grip=samehada(K,false);b.grip.visible=false;b.aRf.add(b.grip);b.blade=b.grip.userData.blade;b.bladeLen=b.grip.userData.len;g.userData.b=b;return g}
function kisIdle(f,t,dt){const b=f.b,p=f.pose;const k=1-Math.exp(-(f.prate||12)*dt);if(b.grip&&!(f.cutLock&&f.cutLock.aR)){b.grip.rotation.x+=((p.sw??0)-b.grip.rotation.x)*k;b.grip.rotation.z+=((p.swz??0)-b.grip.rotation.z)*k;b.grip.rotation.y+=((p.swy??0)-b.grip.rotation.y)*k;b.aRf.rotation.y-=b.aRf.rotation.y*k}}
F.kisame={height:2.0,idle:kisIdle,build:K=>kisameBuild(K)};
S3.sword.STYLE.kisame={w:.85,step:.25,back:.45,off:true,wrist:true};
// draw Samehada from his back into his hand (and put it back)
function draw(K,me,t,put){const o0=me.o;K.at(t,()=>{if(me.o!==o0)return;me.b.sameBack.visible=!!put;me.b.grip.visible=!put})}
// Samehada: he reaches over his shoulder and draws the sword, steps in and brings it down in a heavy diagonal; the
// scales bite, and the enemy's chakra streams off them into the sword and through it into him
MV.kisame_same=(K,me,foe)=>{const o0=me.o;hold(K,me,2.4);
 draw(K,me,.32);
 K.at(.34,()=>{if(me.o!==o0)return;runTo(K,me,spotBy(K,me,foe,1.9),0,.35,2.0)});
 // pose keys, not an IK path: the arm stays out to his right so the broad blade never crosses his own head or body
 swing(K,me,[[0,REST],[.3,{aR:-2.85,aRz:.28,aRf:-.25,sw:0,look:-.1}],[.5,{aR:-2.8,aRz:.3,aRf:-.3,sw:0,lean:.05}],[.76,{aR:-2.95,aRz:.32,aRf:-.55,sw:.55,twist:.3,lean:-.12,look:-.12},'out'],
  [.92,{aR:-1.0,aRz:.22,aRf:-.12,sw:-.15,twist:-.35,lean:.38,crouch:.22,look:.15},'snap'],[1.08,{aR:-.55,aRz:.32,aRf:-.1,sw:-.35,twist:-.45,lean:.32,crouch:.24},'out'],[1.6,{aR:-.6,aRz:.32,aRf:-.1,sw:-.3,twist:-.3,lean:.2,crouch:.12}],
  [1.95,{aR:-2.85,aRz:.28,aRf:-.25,sw:0,twist:0,lean:0,crouch:0,look:0}],[2.25,REST]],{rate:14});
 smear(K,me,.82,1.05,0x6a8ab8,.2,.9,.3);
 K.at(.92,()=>{if(me.o!==o0)return;K.impact(.12,2.8);K.knock(foe,.4,.06);spray(K,K.chest(foe),0x9a1020,1);
  // chakra shaved off: blue motes flying from the enemy into the scales, then rising off Kisame
  K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.8){const s=glowBox(K,.06,.06,.06,0x5ab0ff,0,0,0,.9);s.castShadow=false;const fr=K.chest(foe).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.6,(Math.random()-.5)*.3));const to=me.b.blade.localToWorld(K.V(0,-me.b.bladeLen*(.3+Math.random()*.6),0));s.position.copy(fr);
   K.add(s,(e2)=>{s.position.lerpVectors(fr,to,ease(clamp01(e2.t/.3)));s.material.opacity=.9*(1-clamp01((e2.t-.3)/.1));return e2.t<.4})}return e.t<.7})});
 K.at(1.4,()=>healGlow(K,me,0x5ab0ff,0,.8,.3));draw(K,me,2.0,true);return .92};

// a shark of water (Kisame's Suiton sharks): a real shark's body, not blocks - a smooth spindle (lathed, faceted), pointed
// snout, the gaping jaw hinged open with rows of white teeth round a dark gullet, five gill slits each side, a tall
// swept-back dorsal fin, low pectoral fins, a crescent tail that sweeps side to side as it swims. The body is clear
// blue water with a paler belly, a bright rim of foam along the back and white spray coming off it.
let SHARKG=null;
function sharkGeo(K){if(SHARKG)return SHARKG;const T=K.T;
 const prof=[[0,-.78],[.035,-.74],[.06,-.62],[.1,-.45],[.15,-.22],[.175,0],[.168,.18],[.135,.33],[.09,.44],[.045,.52],[0,.56]].map(([r,y])=>new T.Vector2(r,y));
 const body=new T.LatheGeometry(prof,10);body.rotateX(Math.PI/2);body.scale(.86,1,1);
 const tri=(pts,th)=>{const sh=new T.Shape();sh.moveTo(pts[0][0],pts[0][1]);pts.slice(1).forEach(([x,y])=>sh.lineTo(x,y));const g=new T.ExtrudeGeometry(sh,{depth:th,bevelEnabled:false});g.translate(0,0,-th/2);return g};
 const dorsal=tri([[0,0],[-.2,0],[-.2,.0],[-.26,.28],[-.04,.04]],.025);dorsal.rotateY(Math.PI/2);dorsal.translate(0,.13,.02);
 const pecs=[-1,1].map(sd=>{const g=tri([[0,0],[.16,0],[.02,-.2]],.02);g.rotateX(Math.PI/2);g.rotateZ(sd*.45);g.rotateY(sd>0?-.6:.6);g.translate(sd*.12,-.08,.14);return g});
 const pelv=[-1,1].map(sd=>{const g=tri([[0,0],[.07,0],[0,-.08]],.015);g.rotateX(Math.PI/2);g.rotateZ(sd*.4);g.translate(sd*.06,-.1,-.38);return g});
 const jaw=tri([[0,0],[.3,0],[.27,-.05],[.02,-.03]],.18);jaw.rotateY(-Math.PI/2);jaw.rotateX(.45);jaw.translate(0,-.06,.18);
 const parts=[body,dorsal,...pecs,...pelv,jaw].map(g=>g.index?g.toNonIndexed():g);parts.forEach(g=>{g.deleteAttribute('uv');g.deleteAttribute('normal')});
 const merged=S3.mergeGeos?S3.mergeGeos(parts):mergeG(T,parts);merged.computeVertexNormals();SHARKG=merged;return SHARKG}
function mergeG(T,gs){let n=0;gs.forEach(g=>n+=g.attributes.position.count);const a=new Float32Array(n*3);let o=0;gs.forEach(g=>{a.set(g.attributes.position.array,o);o+=g.attributes.position.array.length});const m=new T.BufferGeometry();m.setAttribute('position',new T.BufferAttribute(a,3));return m}
let TAILG=null;function tailGeo(K){if(TAILG)return TAILG;const T=K.T;const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(-.1,.28);sh.lineTo(-.04,.27);sh.lineTo(.05,.02);sh.lineTo(-.03,-.16);sh.lineTo(-.08,-.15);sh.lineTo(0,0);
 const g=new T.ExtrudeGeometry(sh,{depth:.02,bevelEnabled:false});g.translate(0,0,-.01);g.rotateY(Math.PI/2);TAILG=g;return g}
function shark(K,s=1){const T=K.T,m=new T.Mesh(sharkGeo(K),K.BM(0x3a8ad8,.75));m.material.userData.own=true;m.castShadow=false;m.scale.setScalar(s);
 const add=(geo,col,op,fn)=>{const c=new T.Mesh(geo,K.BM(col,op));c.material.userData.own=true;c.material.userData.k=op/.75;c.castShadow=false;if(fn)fn(c);m.add(c);return c};
 // pale belly, dark gullet, teeth, eyes, gill slits, foam along the back
 add(sharkGeo(K),0xbfe4ff,.6,c=>{c.scale.set(.9,.62,.92);c.position.set(0,-.045,0)});
 add(new T.BoxGeometry(.13,.06,.12),0x0a2440,.9,c=>c.position.set(0,-.035,.4));
 const teeth=K.group();for(const [y,rot,n] of [[-.005,0,7],[-.075,Math.PI,6]])for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*2.2,t=new T.Mesh(new T.ConeGeometry(.012,.04,3),K.BM(0xffffff,.95));t.material.userData.own=true;t.material.userData.k=1.25;t.position.set(Math.sin(a)*.065,y,.42+Math.cos(a)*.06-(y<-.05?.05:0));t.rotation.x=rot;teeth.add(t)}m.add(teeth);
 for(const sd of [-1,1]){add(new T.SphereGeometry(.022,6,4),0x061220,.95,c=>c.position.set(sd*.105,.05,.33));for(let g=0;g<5;g++)add(new T.BoxGeometry(.006,.07,.012),0x1a4a8a,.85,c=>{c.position.set(sd*.145,.0,.2-g*.035);c.rotation.x=.15})}
 add(new T.BoxGeometry(.03,.025,.55),0xf0f8ff,.75,c=>c.position.set(0,.16,-.08));
 // the tail fin swings side to side
 const tail=add(tailGeo(K),0x3a8ad8,.75,c=>c.position.set(0,0,-.74));const ph=Math.random()*6;
 m.onBeforeRender=()=>{const t=performance.now()/1000;tail.rotation.y=Math.sin(t*13+ph)*.45;m.children.forEach(c=>{const ms=c.isGroup?c.children:[c];ms.forEach(x=>{if(x.material&&x.material.userData.k!=null)x.material.opacity=Math.min(1,m.material.opacity*x.material.userData.k);x.visible=m.visible})})};
 return m}
// Thousand Feeding Sharks: he plants his hands together; a wall of water heaves up behind him and sharks of water pour
// out of it in waves, streaking low over the ground and slamming into the enemy one after another
MV.kisame_sharks=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,2.6);
 swing(K,me,[[0,REST],[.3,{aR:-1.3,aRz:-.6,aRf:-1.1,aL:-1.3,aLz:.6,aLf:-1.1,crouch:.15,look:-.05}],[.55,{aR:-2.6,aRz:.3,aRf:-.2,aL:-2.6,aLz:-.3,aLf:-.2,lean:-.12,look:.1},'io'],[.85,{aR:-1.5,aRz:.1,aRf:-.1,aL:-1.5,aLz:-.1,aLf:-.1,lean:.12},'snap'],[2.1,{aR:-1.45,aL:-1.45,lean:.1}],[2.5,REST]],{rate:12});
 // the wall of water behind him: one continuous heaving sheet (not blocks) - deep blue at the foot, lighter as it thins
 // toward the top, a churning white crest, the face rippling as it rises; spray and drops shed off the crest
 K.at(.4,()=>{if(me.o!==o0)return;const T=K.T,c=me.pos.clone().addScaledVector(f,-1.4);const W=K.group();W.position.copy(c);W.rotation.y=Math.atan2(f.x,f.z);K.add(W,()=>!!W.parent);
  const NX=36,NY=10,geo=new T.PlaneGeometry(6,1,NX,NY);const pos=geo.attributes.position,col=new Float32Array(pos.count*3);geo.setAttribute('color',new T.BufferAttribute(col,3));
  const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.82,side:T.DoubleSide,depthWrite:false});mat.userData.own=true;const sheet=new T.Mesh(geo,mat);sheet.castShadow=false;W.add(sheet);
  const back=new T.Mesh(geo,new T.MeshBasicMaterial({color:0x1a4a8a,transparent:true,opacity:.5,side:T.DoubleSide,depthWrite:false}));back.material.userData.own=true;back.position.z=-.25;back.castShadow=false;W.add(back);
  const X0=[],Y0=[];for(let i=0;i<pos.count;i++){X0.push(pos.getX(i));Y0.push(pos.getY(i)+.5)}const cD=new T.Color(0x1a5aa8),cM=new T.Color(0x3a8ad8),cL=new T.Color(0x8ac8f4),cW=new T.Color(0xf0f8ff),cc=new T.Color();
  K.add(K.group(),(e)=>{const t=e.t;const h=t<.4?ease(t/.4)*3:t<1.7?3+Math.sin(t*4)*.1:3*(1-ease(clamp01((t-1.7)/.4)));
   for(let i=0;i<pos.count;i++){const x=X0[i],v=Y0[i],edge=1-Math.pow(Math.abs(x)/3,2.4),hh=Math.max(.01,h*edge*(1+.06*Math.sin(x*2.3+t*5)));const y=v*hh,ripple=Math.sin(x*3.1+t*7+v*4)*.06+Math.sin(x*1.3-t*4)*.05;
    pos.setXYZ(i,x,y,ripple+v*v*.35*Math.sin(t*3+x));const k=v;if(k>.9)cc.copy(cL).lerp(cW,(k-.9)/.1);else if(k>.45)cc.copy(cM).lerp(cL,(k-.45)/.45);else cc.copy(cD).lerp(cM,k/.45);if(Math.sin(x*9+v*13+t*6)>.93)cc.lerp(cW,.6);col[i*3]=cc.r;col[i*3+1]=cc.g;col[i*3+2]=cc.b}
   pos.needsUpdate=true;geo.attributes.color.needsUpdate=true;
   if(t>.3&&t<1.8&&Math.random()<.8){const sp=fxBox(K,.07,.07,.07,0xe8f4ff,.85);sp.castShadow=false;const x=(Math.random()-.5)*5;sp.position.copy(c).addScaledVector(side,-x).add(K.V(0,h*(1-Math.pow(Math.abs(x)/3,2.4)),0));const v=K.V((Math.random()-.5),1+Math.random(),(Math.random()-.5)).addScaledVector(f,.8);K.add(sp,(e2,dt)=>{v.y-=6*dt;sp.position.addScaledVector(v,dt);sp.material.opacity=.85*(1-e2.t/.6);return e2.t<.6&&sp.position.y>0})}
   if(t>=2.1){W.parent&&W.parent.remove(W);return false}return true})});
 // four waves of sharks
 for(let w=0;w<4;w++)K.at(.85+w*.28,()=>{if(me.o!==o0)return;for(let i=0;i<4;i++){const sh=shark(K,1.1+Math.random()*.4);const fr=me.pos.clone().addScaledVector(f,-1.3).addScaledVector(side,(Math.random()-.5)*3.5).add(K.V(0,.6+Math.random()*1.6,0));const to=K.chest(foe).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.6,(Math.random()-.5)*.4));
  const mid=fr.clone().lerp(to,.5).addScaledVector(side,(Math.random()-.5)*1.2).add(K.V(0,.2,0));sh.position.copy(fr);const k0=i*.05;sh.visible=false;
  K.add(sh,(e)=>{const u=clamp01((e.t-k0)/.4),uu=ease(u);sh.visible=e.t>=k0;const p=fr.clone().lerp(mid,uu).lerp(mid.clone().lerp(to,uu),uu);const q=fr.clone().lerp(mid,Math.min(1,uu+.05)).lerp(mid.clone().lerp(to,Math.min(1,uu+.05)),Math.min(1,uu+.05));sh.position.copy(p);if(u<1){sh.lookAt(q);if(Math.random()<.5){const fm=fxBox(K,.06,.06,.06,0xe8f4ff,.7);fm.castShadow=false;fm.position.copy(p);K.add(fm,(e3)=>{fm.position.y-=.004;fm.material.opacity=.7*(1-e3.t/.35);return e3.t<.35})}}sh.rotation.z=Math.sin(e.t*20)*.08;
   if(u>=1&&!sh.userData.hit){sh.userData.hit=1;if(i===0){K.impact(.06,1.6);K.knock(foe,.18,.03)}for(let j=0;j<5;j++){const d=fxBox(K,.07,.07,.07,0xd8ecff,.85);d.castShadow=false;d.position.copy(to);const v=K.V((Math.random()-.5)*2,Math.random()*2,(Math.random()-.5)*2);K.add(d,(e2,dt)=>{v.y-=6*dt;d.position.addScaledVector(v,dt);d.material.opacity=.85*(1-e2.t/.4);return e2.t<.4})}}
   if(u>=1){sh.material.opacity=Math.max(0,.75-(e.t-k0-.4)*6);sh.scale.multiplyScalar(1.03)}return e.t<k0+.52})}});
 return .85};
// Water Prison (Suirou no Jutsu, as on Zabuza's and Kisame's fights): a water clone wells up out of the ground beside the
// enemy, stands, and thrusts its arm out; water swirls up round the enemy from the feet and closes into a big clear ball
// of water around the whole body, lifting it just off the ground, the clone's hand still sunk in the ball's skin holding
// it. Inside, the enemy floats slow - hair and limbs drifting, struggling in slow motion, bubbles streaming up from the
// mouth - while the surface wobbles and catches the light. Then the clone lets go: the ball loses its shape and falls as
// a sheet of water, splashing out over the ground in a spreading puddle that soaks away, and the enemy drops coughing.
MV.kisame_prison=(K,me,foe)=>{const o0=me.o,T=K.T,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,2.6);
 swing(K,me,[[0,REST],[.2,{aR:-1.2,aRz:-.7,aRf:-1.2,aL:-1.2,aLz:.7,aLf:-1.2,look:-.05}],[.5,{aR:-1.25,aRz:-.75,aRf:-1.25,aL:-1.25,aLz:.75,aLf:-1.25}],[2.3,REST]],{rate:12});
 const H=(foe.h||1.8),R=H*.62,A=foe.pos.clone().setY(0),C=A.clone().setY(H*.5+.22);let cpos=null,clone=null;
 // the water clone, arm out toward the ball (posed on Kisame for one frame to take the copy)
 K.at(.2,()=>{if(me.o!==o0)return;const b=me.b,sv=[b.aR&&b.aR.rotation.clone(),b.aRf&&b.aRf.rotation.clone()];if(b.aR){b.aR.rotation.set(-1.35,0,.15)}if(b.aRf)b.aRf.rotation.set(-.1,0,0);me.o.updateMatrixWorld(true);
  clone=ghostMesh(K,me.o,.7,0);if(b.aR)b.aR.rotation.copy(sv[0]);if(b.aRf)b.aRf.rotation.copy(sv[1]);clone.material.color&&clone.material.color.setHex(0x8ac0ff);
  const toC=side.clone();cpos=A.clone().addScaledVector(toC,-(R+.55));const d=A.clone().sub(cpos);clone.position.copy(cpos);clone.rotation.y=Math.atan2(d.x,d.z);clone.scale.y=.01;
  K.add(clone,(e)=>{clone.scale.y=Math.max(.01,ease(clamp01(e.t/.4)))*me.o.scale.y;clone.material.opacity=.7*(1-clamp01((e.t-2.0)/.35));if(e.t<.45&&Math.random()<.6){const sp=fxBox(K,.06,.06,.06,0xb8dcff,.7);sp.castShadow=false;sp.position.copy(cpos).add(K.V((Math.random()-.5)*.6,.05,(Math.random()-.5)*.6));K.add(sp,(e2)=>{sp.position.y+=.012;sp.material.opacity=.7*(1-e2.t/.35);return e2.t<.35})}return e.t<2.4})});
 // water spirals up round the enemy from the ground and closes into the ball
 K.at(.55,()=>{for(let i=0;i<3;i++){const rib=new T.Mesh(new T.TorusGeometry(1,.035,4,28,Math.PI*1.6),K.BM(0x7ab8f0,.75));rib.material.userData.own=true;rib.castShadow=false;rib.rotation.x=Math.PI/2;
  K.add(rib,(e)=>{const k=clamp01(e.t/.35);rib.position.copy(A).setY(.1+k*H*(.4+i*.25));rib.scale.setScalar(Math.max(.05,R*(.7+.3*Math.sin(k*Math.PI))));rib.rotation.z=e.t*9+i*2;rib.material.opacity=.75*(1-k*.6);return e.t<.35})}});
 let ball=null;
 K.at(.88,()=>{if(me.o!==o0)return;K.flag(foe,'hold',1.7);foe.flags.gone=foe.flags.gone||0;
  const g=K.group();g.position.copy(C);K.add(g,()=>!g.userData.done);
  const geo=new T.IcosahedronGeometry(1,3),P0=geo.attributes.position.array.slice();const water=new T.Mesh(geo,new T.MeshLambertMaterial({color:0x3a8ad8,transparent:true,opacity:.38,depthWrite:false}));water.material.userData.own=true;water.castShadow=false;g.add(water);
  const rim=new T.Mesh(new T.SphereGeometry(1.02,24,16),new T.MeshBasicMaterial({color:0xbfe4ff,transparent:true,opacity:.22,side:T.BackSide,depthWrite:false,blending:T.AdditiveBlending}));rim.material.userData.own=true;rim.castShadow=false;g.add(rim);
  const hi=K.glow(.12,0xffffff,.8);hi.castShadow=false;hi.position.set(-.45,.55,.45);g.add(hi);const hi2=K.glow(.05,0xffffff,.7);hi2.castShadow=false;hi2.position.set(-.3,.7,.35);g.add(hi2);
  const caus=[];for(let i=0;i<3;i++){const r=new T.Mesh(new T.TorusGeometry(.98,.012,3,40),K.BM(0xe8f6ff,.35));r.material.userData.own=true;r.castShadow=false;r.rotation.set(Math.random()*3,Math.random()*3,0);g.add(r);caus.push(r)}
  ball={g,water,rim,caus};g.scale.setScalar(.05);
  K.add(K.group(),(e)=>{const t=e.t,k=(x=>1-(1-x)*(1-x))(clamp01(t/.3));g.scale.setScalar(Math.max(.05,R*k));const pa=geo.attributes.position.array;for(let i=0;i<pa.length;i+=3){const x=P0[i],y=P0[i+1],z=P0[i+2],w=1+.035*Math.sin(x*5+t*4)+.03*Math.sin(y*6-t*5)+.025*Math.sin(z*7+t*6);pa[i]=x*w;pa[i+1]=y*w;pa[i+2]=z*w}geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();
   caus.forEach((r,i)=>{r.rotation.x+=.01*(i+1);r.rotation.y+=.013;r.material.opacity=.25+.15*Math.sin(t*3+i)});
   // the enemy floats in it, struggling slowly, held just off the ground
   foe.pos.copy(A).setY(.22*k);foe.o.position.copy(foe.pos);foe.vel.set(0,0,0);const sl=Math.sin(t*2.2),s2=Math.sin(t*1.7+1);Object.assign(foe.pose,{aR:-1.2+sl*.4,aRz:.6+s2*.2,aRf:-.6,aL:-1.0-sl*.4,aLz:-.6-s2*.2,aLf:-.7,lL:-.4+s2*.3,lR:.1-s2*.3,lean:.1+sl*.06,look:.25+sl*.1,crouch:.1});
   if(Math.random()<.35){const bb=K.glow(.03+Math.random()*.03,0xffffff,.7);bb.castShadow=false;bb.position.copy(K.head(foe)).add(K.V((Math.random()-.5)*.1,-.05,(Math.random()-.5)*.1));K.add(bb,(e2)=>{bb.position.y+=.012;bb.position.x+=Math.sin(e2.t*12)*.003;bb.material.opacity=.7*(1-e2.t/.8);return e2.t<.8&&bb.position.y<C.y+R*.95})}
   if(Math.random()<.2){const bb=K.glow(.02,0xe8f6ff,.6);bb.castShadow=false;bb.position.copy(C).add(K.V((Math.random()-.5)*R,-R*.8,(Math.random()-.5)*R));K.add(bb,(e2)=>{bb.position.y+=.01;bb.material.opacity=.6*(1-e2.t/1);return e2.t<1&&bb.position.y<C.y+R*.9})}
   return t<1.55&&!g.userData.done})});
 // released: the ball slumps and pours down, splashing out over the ground; the enemy drops onto hands and knees
 K.at(2.45,()=>{if(!ball)return;ball.g.userData.done=1;K.knock(foe,.15,.02);
  const sheet=new T.Mesh(new T.CylinderGeometry(1,1,1,20,1,true),K.BM(0x5aa0e8,.5));sheet.material.userData.own=true;sheet.material.side=T.DoubleSide;sheet.castShadow=false;K.add(sheet,(e)=>{const k=clamp01(e.t/.3);sheet.position.copy(A).setY(Math.max(.05,(C.y)*(1-k))*.5+.02);sheet.scale.set(R*(1+k*.8),Math.max(.02,C.y*(1-k)+.04),R*(1+k*.8));sheet.material.opacity=.5*(1-k*.7);return k<1});
  const pud=new T.Mesh(new T.CircleGeometry(1,28),K.BM(0x2a6ab8,.55));pud.material.userData.own=true;pud.rotation.x=-Math.PI/2;pud.castShadow=false;K.add(pud,(e)=>{pud.position.copy(A).setY(.025);pud.scale.setScalar(Math.max(.05,R*2.2*(x=>1-(1-x)*(1-x))(clamp01(e.t/.4))));pud.material.opacity=.55*(1-clamp01((e.t-.8)/1.6));return e.t<2.4});
  for(let j=0;j<30;j++){const d=fxBox(K,.06+Math.random()*.05,.06,.06,0xc8e4ff,.85);d.castShadow=false;const a=Math.random()*6.28,rr=R*(.6+Math.random()*.5);d.position.copy(A).add(K.V(Math.cos(a)*rr,.1+Math.random()*C.y,Math.sin(a)*rr));const v=K.V(Math.cos(a)*(1+Math.random()*1.5),Math.random()*2,Math.sin(a)*(1+Math.random()*1.5));K.add(d,(e2,dt)=>{v.y-=8*dt;d.position.addScaledVector(v,dt);d.material.opacity=.85*(1-e2.t/.7);return e2.t<.7&&d.position.y>.03})}
  for(let i=0;i<3;i++)K.at(i*.12,()=>K.flatRing(A.clone().setY(.04),0xd8ecff,R*(1.2+i*.6),.18,.7));
  K.pose(foe,{crouch:.55,lean:.55,look:-.3,aR:-.9,aRz:.2,aRf:-.3,aL:-.9,aLz:-.2,aLf:-.3,lL:-1.1,lR:.4},.6)});
 return .9};

S3.nin={shuriken,kunai,puff,tongues,shark,draw};
S3.wins.rogueninja=(K,me)=>{K.pose(me,{aR:-1.5,aRz:-.3,aRf:-1.7,aL:-.3,aLz:-.1,look:.05,crouch:.1})};
S3.wins.kisame=(K,me)=>{K.pose(me,{aR:-2.9,aRz:-.3,aRf:-1.2,look:.15,lean:-.08,aL:-.2,aLz:-.2})};
S3.groundFor=Object.assign(S3.groundFor||{},{'Rogue Ninja':'war','Kisame Hoshigaki':'war'});
S3.meta=Object.assign(S3.meta||{},{ninja_shuriken:{d:.66,len:1.4},paper_bomb:{d:.95,len:1.6},smoke_bomb:{d:.6,len:1.3,k:'quick'},kisame_same:{d:.92,len:2.3},kisame_sharks:{d:.85,len:2.5,k:'big'},kisame_prison:{d:.9,len:3.2}});
})();
