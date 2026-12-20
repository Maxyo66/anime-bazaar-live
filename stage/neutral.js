// Neutral items on the pixel stage (the owner 12-12: "a lot of neutral items dont have animated effects either"). Every
// neutral card gets its own animation, played by whichever hero uses it: the item itself appears (the card name shown
// literally, built from the show's design) and does what it does in its show. No recolours of other cards' effects.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.fx||!S3.tj||!S3.dk||!S3.sai)return;const MV=S3.moves,F=S3.figs;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox,spawn,face}=S3.tj;const {REST}=S3.dk;const {healGlow,sparkle}=S3.sai;
const hold=(K,me,d)=>{me.flags.hold=K.now()+d;me._nHold=d};
const MV0=Object.assign({},MV);
const egg=(K,r,c,x,y,z,sx=1,sy=1,sz=1)=>{const m=K.ball(r,c,x,y,z,1);m.scale.set(sx,sy,sz);m.receiveShadow=false;return m};
const glow=(m,c,o=1)=>{const T=window.THREE;m.material=new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o>=1});m.material.userData.own=true;m.castShadow=false;return m};
const dirTo=(me,foe)=>foe.pos.clone().sub(me.pos).setY(0).normalize();const sideOf=d=>d.clone().set(d.z,0,-d.x);
// hold a prop in a hand for dur seconds: it rides the forearm at the palm; removed (and disposed) afterwards
function inHand(K,me,obj,dur,arm='aR',at=0){const f=me.b&&me.b[arm+'f'];K.at(at,()=>{if(!f)return;obj.position.set(0,-((f.userData&&f.userData.len)||.35)-.02,0);f.add(obj)});K.at(at+dur,()=>{if(obj.parent)obj.parent.remove(obj);obj.traverse(x=>{if(x.geometry)x.geometry.dispose()})});return obj}
// a prop that lives in the world for dur seconds with an updater
function prop(K,obj,dur,fn){K.add(obj,(e)=>{if(fn)fn(e,obj);return e.t<dur});return obj}
function fade(obj,o){obj.traverse(m=>{if(m.isMesh&&m.material&&!Array.isArray(m.material)){if(!m.userData.nm){m.material=m.material.clone();m.material.userData.own=true;m.material.transparent=true;m.userData.nm=1;m.userData.o0=m.material.opacity}m.material.opacity=m.userData.o0*o;m.material.depthWrite=o>.95;if(o>=.999&&m.userData.o0>=1)m.material.transparent=false;else m.material.transparent=true}})}
function step(K,me,foe,d,back,dur){const o0=me.o,a=me.pos.clone(),to=S3.tj.spotBy(K,me,foe,d);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.18),bk=clamp01((e.t-back)/.3);me.pos.lerpVectors(a,to,ease(k)).lerp(a,ease(bk));me.vel.set(0,0,0);return e.t<dur})}
function burst(K,p,col,n=8,sp=2.2,life=.45,sz=.06){for(let i=0;i<n;i++){const s=fxBox(K,sz,sz,sz*2.2,col,.95);s.position.copy(p);const v=new K.T.Vector3(Math.random()-.5,Math.random()*.9,Math.random()-.5).normalize().multiplyScalar(sp*(.6+Math.random()*.6));s.lookAt(p.clone().add(v));K.add(s,(e)=>{s.position.addScaledVector(v,e.dt);v.y-=6*e.dt;s.material.opacity=.95*(1-e.t/life);return e.t<life})}}
function shell(K,col,op){const m=new K.T.Mesh(new K.T.SphereGeometry(1,24,16),K.BM(col,op));m.material.depthWrite=false;m.castShadow=false;return m}

// ---------- batch 1 ----------
// Sakabato (Rurouni Kenshin): Kenshin's reverse-blade katana: the sharp edge faces the wielder. A battōjutsu: hand on
// the scabbard, a dash, one flashing draw that strikes with the blunt back: no cut, no blood, a heavy knock
MV.sword=(K,me,foe)=>{const d=dirTo(me,foe);hold(K,me,1.4);step(K,me,foe,1.0,1.0,1.3);const kat=K.group(K.box(.025,.05,.82,0xd8dde4,0,0,.47),K.box(.012,.018,.8,0x7a8088,0,-.03,.47),K.cyl(.05,.05,.015,0x3a3020,0,0,.06,10),K.box(.03,.04,.22,0x2a2430,0,0,-.06));kat.children[2].rotation.x=Math.PI/2;
 const sc=K.group(K.box(.04,.06,.9,0x7a2a20,0,0,.4));inHand(K,me,kat,1.3);
 swing(K,me,[[0,REST],[.12,{aR:-.3,aRz:-.6,aRf:-1.4,aL:-.3,aLz:.4,aLf:-1.2,crouch:.35,lean:.25,twist:.6}],[.3,{aR:-1.4,aRz:.9,aRf:-.1,aL:-.2,aLz:-.3,crouch:.3,lean:.35,twist:-.7},'snap'],[.9,{aR:-.5,aRz:.4,aRf:-.3,twist:-.3}],[1.25,REST]],{rate:28});
 K.at(.3,()=>{const c=K.chest(foe);K.impact(.08,2.0);const arc=new K.T.Mesh(new K.T.TorusGeometry(.75,.018,4,24,Math.PI*.8),K.BM(0xeef4ff,.9));arc.position.copy(c);arc.lookAt(c.clone().add(K.V(0,1,0)));arc.rotation.z=Math.atan2(d.x,d.z)+Math.PI*.6;K.add(arc,(e)=>{arc.material.opacity=.9*(1-e.t/.2);return e.t<.2});K.ring(c,0xffffff,.35,.06,.15);K.knock(foe,.3,.05)});return .3};
// Soldier Pill (Naruto): a small brown ninja ration pill from the hip pouch: tossed into the mouth, then a surge of
// renewed chakra rises round the hero (heal)
MV.potion=(K,me,foe)=>{hold(K,me,1.3);const pill=egg(K,.04,0x7a5030,0,0,0,1,1,1);K.pose(me,{aR:-.2,aRz:.3,aRf:-1.0},1.3);inHand(K,me,pill,.5);
 K.at(.3,()=>K.pose(me,{aR:-1.5,aRz:-.4,aRf:-2.2,look:.2},1.3));K.at(.55,()=>{K.pose(me,{aR:-.2,aRz:.2,aRf:-.3,crouch:.15,look:-.1},1.3);healGlow(K,me,0x8ad0ff,0,.8,.45);
  for(let i=0;i<3;i++)K.at(i*.15,()=>K.flatRing(me.pos.clone().setY(.05),0x9ad8ff,.6+i*.3,.12,.4))});K.at(1.0,()=>K.pose(me,REST,.3));return 0};
// Susanoo Ribcage (Naruto): the first stage of Susanoo: a translucent purple skeleton (spine, curved ribs and arm
// bones) builds up rib by rib round the hero and holds as a shield
MV.buckler=(K,me,foe)=>{hold(K,me,1.6);K.pose(me,{aR:-.3,aRz:.2,aL:-.3,aLz:-.2,crouch:.1,look:.05},1.6);const g=K.group(),C=0xa070e0,ribs=[];
 g.add(glow(K.cyl(.05,.06,1.5,C,0,1.0,-.38,8),C,.55));for(let i=0;i<6;i++){const y=.55+i*.2,r=.5-Math.abs(i-2.5)*.05;for(const sd of [-1,1]){const rb=new K.T.Mesh(new K.T.TorusGeometry(r,.035,5,14,Math.PI*.72),K.BM(C,.55));rb.material.depthWrite=false;rb.position.set(0,y,-.2);rb.rotation.set(Math.PI/2,0,sd>0?-Math.PI*.36:Math.PI*1.36-Math.PI*.72+Math.PI*.36);rb.scale.setScalar(.01);g.add(rb);ribs.push(rb)}}
 for(const sd of [-1,1]){const ab=glow(K.cyl(.05,.04,.9,C,sd*.7,1.2,-.2,7),C,.5);ab.rotation.z=sd*.5;g.add(ab)}g.add(glow(egg(K,.24,C,0,1.95,-.3,1,1.1,1),C,.4));
 prop(K,g,1.7,(e)=>{g.position.copy(me.pos).setY(0);g.rotation.y=me.o.rotation.y;ribs.forEach((r,i)=>r.scale.setScalar(Math.max(.01,ease(clamp01((e.t-i*.04)/.2)))));fade(g,1-clamp01((e.t-1.35)/.3))});K.at(.1,()=>K.dust(me.pos.clone().setY(0),8,.6,0x9a8a7a,.8));return 0};
// Explosion! (KonoSuba): Megumin's one daily spell: stacked crimson magic circles open in the sky over the enemy, a
// beam of light drops through them and the ground erupts in a towering fireball, a shockwave ring and a smoking crater
MV.bomb=(K,me,foe)=>{hold(K,me,2.6);K.pose(me,{aR:-2.9,aRz:.3,aRf:-.1,aL:-.4,aLz:-.3,look:.35},2.6);const C=foe.pos.clone().setY(0);
 for(let i=0;i<4;i++){const r=.7+i*.35,y=2.4+i*.55;const ring=new K.T.Mesh(new K.T.RingGeometry(r*.88,r,40),K.BM(0xff3a3a,0));ring.material.side=K.T.DoubleSide;ring.material.depthWrite=false;ring.rotation.x=-Math.PI/2;ring.position.copy(C).setY(y);
  const st=new K.T.Mesh(new K.T.RingGeometry(r*.45,r*.5,6),K.BM(0xffb070,0));st.material.side=K.T.DoubleSide;st.material.depthWrite=false;ring.add(st);K.add(ring,(e)=>{const o=clamp01((e.t-.15-i*.12)/.15)*(1-clamp01((e.t-1.25)/.2));ring.material.opacity=.85*o;st.material.opacity=.7*o;ring.rotation.z=e.t*(i%2?1.2:-1.2);return e.t<1.5})}
 K.at(1.1,()=>{const bm=K.cyl(.18,.18,5,0xffffff,0,0,0,12);bm.material=K.BM(0xfff0e0,.9);bm.position.copy(C).setY(2.5);K.add(bm,(e)=>{bm.scale.set(1+e.t*6,1,1+e.t*6);bm.material.opacity=.9*(1-e.t/.25);return e.t<.25})});
 K.at(1.25,()=>{K.impact(.35,5);const fb=shell(K,0xffa040,.85);fb.position.copy(C);K.add(fb,(e)=>{const k=ease(clamp01(e.t/.3));fb.scale.set(.3+k*2.2,.3+k*3.0,.3+k*2.2);fb.position.y=k*1.2;fb.material.color.setHSL(.08-.06*e.t,1,.62-.25*e.t);fb.material.opacity=.85*(1-clamp01((e.t-.3)/.6));return e.t<.9});
  K.flatRing(C.clone().setY(.06),0xffd0a0,3.2,.4,.6);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const sm=shell(K,0x5a4a44,.6);sm.position.copy(C).add(K.V(Math.sin(a)*1.4,.5,Math.cos(a)*1.4));K.add(sm,(e)=>{sm.position.y+=e.dt*1.4;sm.scale.setScalar(.4+e.t*.9);sm.material.opacity=.6*(1-e.t/1.6);return e.t<1.6})}
  S3.fin&&S3.fin.crater&&S3.fin.crater(K,C,1.4,0x3a3028,[0x5a4a3e,0x4a3e34,0x6a5a4c],1,.25);K.lamp(0xffa040,(e)=>e.t<1.2&&[C.clone().setY(1.5),1-e.t/1.2],2.2);spray(K,K.chest(foe),0x9a1020,1);K.knock(foe,.45,.2)});
 K.at(1.6,()=>K.pose(me,{aR:-.3,aRz:.2,crouch:.45,lean:.3,look:-.3},2.6));K.at(2.4,()=>K.pose(me,REST,.4));return 1.25};
// Death Note (Death Note): the hero opens the black notebook and writes the enemy's name; Ryuk, the shinigami who
// dropped it, looms behind them grinning with an apple; forty seconds later the enemy clutches their heart (dmg, poison)
function ryuk(K){const g=K.group(),BK=0x141418,SK=0x9aa4b4;
 g.add(K.box(.1,.75,.1,BK,-.09,.38,0),K.box(.1,.75,.1,BK,.09,.38,0),K.box(.38,.6,.24,BK,0,1.05,0),K.box(.4,.06,.26,0x3a3a44,0,.8,0));
 for(let i=0;i<7;i++){const f=K.cone(.045,.22,BK,-.17+i*.057,1.36,.06,4);f.rotation.x=.4;f.rotation.z=(i-3)*.18;g.add(f)}
 g.add(K.cyl(.06,.07,.12,SK,0,1.4,0,8));const hd=egg(K,.16,SK,0,1.58,0,1,1.15,.95);g.add(hd);
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const h=K.cone(.06,.26,BK,Math.sin(a)*.13,1.72+Math.cos(a)*.05,Math.cos(a)*.1-.02,4);h.rotation.set(Math.cos(a)*-.9,0,Math.sin(a)*-.9);g.add(h)}
 for(const s of [-1,1]){const e=glow(egg(K,.045,0xffe040,s*.065,1.62,.135,1,1,.4),0xffe040);g.add(e);g.add(glow(egg(K,.018,0xd01010,s*.065,1.62,.155,1,1,.3),0xd01010))}
 g.add(glow(K.box(.22,.045,.02,0x3a0a10,0,1.5,.15),0x3a0a10));for(let i=0;i<7;i++)g.add(glow(K.box(.022,.03,.02,0xf4f0e8,-.09+i*.03,1.5,.16),0xf4f0e8));
 const arm=(s)=>{const a=K.group();a.add(K.box(.08,.5,.08,BK,0,-.25,0),K.box(.07,.45,.07,SK,0,-.7,0));for(let i=0;i<3;i++){const c=K.cone(.015,.12,0x2a2a30,(i-1)*.025,-.97,0,4);c.rotation.x=Math.PI;a.add(c)}a.position.set(s*.24,1.32,0);a.rotation.z=s*.15;return a};
 const aR=arm(1),aL=arm(-1);g.add(aR,aL);g.userData.aR=aR;const ap=K.ball(.07,0xc81a24,0,-.98,.07,1);aR.add(ap);g.userData.apple=ap;
 for(const s of [-1,1]){const w=K.group();for(let i=0;i<4;i++){const f=K.box(.05,.5-i*.08,.02,BK,0,-.15,0);f.position.set(s*(.12+i*.11),.1-i*.07,0);f.rotation.z=s*(.5+i*.25);w.add(f)}w.add(K.box(.5,.05,.03,BK,s*.24,.12,0));w.children[w.children.length-1].rotation.z=s*-.3;w.position.set(s*.15,1.25,-.16);g.add(w)}
 g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
MV.dart=(K,me,foe)=>{hold(K,me,2.1);const d=dirTo(me,foe);const [cr,cf]=camAxes(K);const nb=K.group();const L=K.box(.22,.016,.3,0x0c0c0e,-.11,0,0),R=K.box(.22,.016,.3,0x0c0c0e,.11,0,0);L.add(K.box(.2,.006,.28,0xf2efe4,0,.011,0));R.add(K.box(.2,.006,.28,0xf2efe4,0,.011,0));nb.add(L,R);
 const pen=K.cyl(.008,.008,.13,0x202020,.05,.06,0,6);pen.rotation.z=.5;nb.add(pen);nb.scale.setScalar(1.9);inHand(K,me,nb,1.8,'aL');nb.rotation.x=-1.1;K.pose(me,{aL:-1.2,aLz:.3,aLf:-1.4,aR:-1.1,aRz:-.3,aRf:-1.5,look:-.3},1.9);
 K.add(K.group(),(e)=>{pen.position.x=.02+Math.sin(e.t*22)*.04;pen.position.z=Math.sin(e.t*7)*.05;for(let i=0;i<5;i++)if(e.t>.3+i*.12&&!nb.userData['w'+i]){nb.userData['w'+i]=1;R.add(K.box(.15,.004,.018,0x101010,0,.016,-.09+i*.045))}return e.t<1.0});
 const rk=ryuk(K);const RP=me.pos.clone().addScaledVector(cr,-.85).addScaledVector(d,-.35);
 prop(K,rk,2.0,(e,o)=>{o.position.copy(RP).setY(.25+Math.sin(e.t*2.5)*.05);o.rotation.y=Math.atan2(cf.x,cf.z)+.35;o.userData.aR.rotation.x=-1.0-.25*Math.sin(clamp01((e.t-.9)/.4)*Math.PI);if(e.t>1.1)o.userData.apple.scale.setScalar(Math.max(.4,1-(e.t-1.1)));fade(o,Math.min(1,e.t/.35)*(1-clamp01((e.t-1.7)/.3)))});
 K.at(1.2,()=>{K.pose(foe,{aR:-1.2,aRz:-.6,aRf:-1.9,aL:-.4,aLz:-.3,crouch:.45,lean:.45,look:-.35},.7);K.impact(.06,1.4);const c=K.chest(foe);K.ring(c,0x2a0a2a,.5,.06,.35);for(let i=0;i<3;i++)K.at(i*.18,()=>K.ring(K.chest(foe),0xa01020,.35+i*.12,.04,.25))});
 K.at(1.85,()=>{K.pose(me,REST,.3);K.pose(foe,REST,.5)});return 1.2};
// The World (JoJo): DIO's Stand rises behind the hero and stops time: the colours of the world invert in an expanding
// dome, the enemy freezes mid-motion, then time flows again
MV.hourglass=(K,me,foe)=>{hold(K,me,2.0);const d=dirTo(me,foe),sd=sideOf(d);const n=spawn(K,'theworld',me.pos.clone().addScaledVector(d,-.5).addScaledVector(sd,.35),K.toward(foe));n.full=true;n.float=.2;S3.ex&&S3.ex.fadeTo(n,.9);
 n.pose={aR:-.6,aRz:-.4,aRf:-1.3,aL:-.6,aLz:.4,aLf:-1.3,look:.15};prop(K,K.group(),2.0,(e)=>{if(!n.o.parent)return;const v=clamp01(e.t/.25)*(1-clamp01((e.t-1.7)/.25));S3.ex&&S3.ex.fadeTo(n,1-v);n.o.position.y=.2+Math.sin(e.t*2.4)*.04;if(e.t>1.95){n.o.parent.remove(n.o);n.gone=1}});
 K.pose(me,{aR:-1.4,aRz:-.3,aRf:-.3,look:.1},2.0);K.at(.35,()=>{const P=me.pos.clone().setY(0);const dm=shell(K,0xb0e080,0);dm.material.side=K.T.DoubleSide;dm.position.copy(P);
  K.add(dm,(e)=>{const k=e.t<.35?ease(e.t/.35):1;dm.scale.set(.3+k*7,.3+k*4,.3+k*7);dm.material.color.setHSL(.25+.5*clamp01(e.t/.35),.5,.55);dm.material.opacity=e.t<.35?.3:.16*(1-clamp01((e.t-1.05)/.3));return e.t<1.4});
  for(let i=0;i<3;i++)K.at(i*.1,()=>K.flatRing(P.clone().setY(.05),0xd0f0a0,3+i*1.5,.18,.45));K.impact(.06,1.4);K.pose(foe,{aR:-.9,aRz:.5,aRf:-.6,lean:.1},1.0)});return 0};
// Hyorinmaru (Bleach): Toshiro's ice zanpakutō: a crescent blade on a chain; a dragon of ice uncoils from the swing,
// strikes the enemy and leaves them sealed in a frozen crystal (freeze)
function iceDragon(K,S){const g=K.group(),segs=[];for(let i=0;i<30;i++){const r=(.2-i*.0045)*S;const s=egg(K,r,0xbfe8ff,0,0,0,1,1,1.4);s.material=K.BM(0xd8f4ff,.78);s.material.depthWrite=false;g.add(s);segs.push(s)}
 const head=K.group(egg(K,.24*S,0xd8f4ff,0,0,.05,1,.7,1.5));head.children[0].material=K.BM(0xe8faff,.85);for(const sd of [-1,1]){const h=K.cone(.05*S,.35*S,0xffffff,sd*.12*S,.14*S,-.2*S,5);h.material=K.BM(0xffffff,.85);h.rotation.x=-1.1;head.add(h)}g.add(head);
 return {g,lay(f){for(let i=0;i<segs.length;i++)segs[i].position.copy(f(1-i/segs.length));head.position.copy(f(1));head.lookAt(f(1).add(f(1).sub(f(.92)).multiplyScalar(3)))}}}
MV.talisman=(K,me,foe)=>{hold(K,me,1.7);const d=dirTo(me,foe),sd=sideOf(d);const kat=K.group(K.box(.025,.05,.75,0xe0eef8,0,0,.43),K.cyl(.05,.05,.015,0xd0b040,0,0,.05,4),K.box(.03,.04,.2,0x2a3a6a,0,0,-.06));kat.children[1].rotation.x=Math.PI/2;inHand(K,me,kat,1.5);
 swing(K,me,[[0,REST],[.15,{aR:-2.6,aRz:.3,aRf:-.4,twist:.4,lean:-.1}],[.35,{aR:-1.2,aRz:-.5,aRf:-.1,twist:-.4,lean:.25},'snap'],[1.4,REST]],{rate:22});
 const dr=iceDragon(K,1.0);const s0=me.pos.clone().setY(1.3);prop(K,dr.g,1.5,(e)=>{const t=e.t-.35;if(t<0){dr.g.visible=false;return}dr.g.visible=true;const C=K.chest(foe),k=clamp01(t/.45);
  dr.lay(u=>{const q=Math.min(1,u*k*1.15);const p=s0.clone().lerp(C,q);p.addScaledVector(sd,Math.sin(q*Math.PI*2)*.45);p.y+=Math.sin(q*Math.PI)*.8;return p});fade(dr.g,1-clamp01((t-.55)/.3))});
 K.at(.8,()=>{const c=K.chest(foe);K.impact(.08,1.8);const cry=K.group();for(let i=0;i<7;i++){const h=.6+((i*5)%4)*.25;const cr=K.cone(.18,h,0xbfe8ff,Math.sin(i*.9)*.3,h/2,Math.cos(i*.9)*.3,5);cr.material=K.BM(0xd0f0ff,.7);cr.rotation.set(Math.cos(i*.9)*.3,0,-Math.sin(i*.9)*.3);cry.add(cr)}
  cry.position.copy(foe.pos).setY(0);prop(K,cry,1.6,(e,o)=>{o.scale.setScalar(Math.min(1,e.t/.12));fade(o,1-clamp01((e.t-1.3)/.3))});burst(K,c,0xe0f8ff,10,2.4,.5);K.pose(foe,{lean:-.05,aR:-.5,aRz:.4,aL:-.5,aLz:-.4},1.3)});return .8};
// Hunter License (HxH): the black-and-white card with the Hunter emblem is flashed up like at a checkpoint; its
// privileges guard the holder: a pale card-shaped barrier glints in front of them (shield)
MV.pouch=(K,me,foe)=>{hold(K,me,1.3);const card=K.group(K.box(.16,.1,.008,0x111114,0,0,0),K.box(.15,.09,.01,0xf0f0f0,0,0,.001));const em=K.group();for(let i=0;i<4;i++){const s=K.box(.012,.05,.012,0x111114,Math.cos(i*Math.PI/2)*.02,0,.008);s.rotation.z=i*Math.PI/2;em.add(s)}em.add(egg(K,.02,0x111114,0,0,.008,1,1,.3));card.children[1].add(em);
 inHand(K,me,card,1.2);card.rotation.set(-Math.PI/2,0,0);K.pose(me,{aR:-1.5,aRz:-.15,aRf:-.6,look:.05},1.3);K.at(.3,()=>{const d=dirTo(me,foe);const sh=K.box(1.0,1.3,.02,0xf0f4ff,0,0,0);sh.material=K.BM(0xe8f0ff,.35);sh.material.depthWrite=false;sh.position.copy(me.pos).addScaledVector(d,.55).setY(1.0);sh.lookAt(sh.position.clone().add(d));
  K.add(sh,(e)=>{sh.material.opacity=.35*(1-e.t/.8);sh.scale.setScalar(1+e.t*.2);return e.t<.8});sparkle(K,K.hand(me,'aR'),0xffffff,6,.15)});K.at(1.1,()=>K.pose(me,REST,.3));return 0};
// Yukihira Special (Food Wars!): Soma's diner dish on a plate: the hero tastes it and the flavour hits: a burst of
// golden light and steam, robes-flying foodgasm (heal + regen)
MV.bento=(K,me,foe)=>{hold(K,me,1.7);const plate=K.group(K.cyl(.16,.12,.025,0xf4f2ec,0,0,0,16),egg(K,.09,0xc8803a,0,.04,0,1.2,.5,1),egg(K,.05,0xf4e070,.04,.07,.02,1,.6,1),egg(K,.04,0x6aa040,-.05,.07,-.02,1,.5,1));inHand(K,me,plate,1.3,'aL');K.pose(me,{aL:-1.2,aLz:.2,aLf:-1.5,aR:-1.3,aRf:-1.9,look:-.15},1.7);
 for(let i=0;i<4;i++)K.at(.1+i*.15,()=>{const p=K.hand(me,'aL').add(K.V(0,.15,0));const st=egg(K,.05,0xffffff,p.x,p.y,p.z);st.material=K.BM(0xffffff,.5);K.add(st,(e)=>{st.position.y+=e.dt*.6;st.scale.setScalar(1+e.t*2);st.material.opacity=.5*(1-e.t/.6);return e.t<.6})});
 K.at(.75,()=>{K.pose(me,{aR:-2.6,aRz:.6,aL:-2.6,aLz:-.6,look:.5,lean:-.2},1.7);const c=K.chest(me);for(let i=0;i<10;i++){const r=fxBox(K,.05,.05,1.6,0xffe080,.7);const a=i/10*Math.PI*2;r.position.copy(c);r.lookAt(c.clone().add(K.V(Math.cos(a),Math.sin(a),.2)));K.add(r,(e)=>{r.scale.set(1,1,.3+e.t*2);r.material.opacity=.7*(1-e.t/.5);return e.t<.5})}healGlow(K,me,0xffd070,0,.9,.5)});K.at(1.5,()=>K.pose(me,REST,.3));return 0};
// Kamina Shades (Gurren Lagann): Kamina's pointed red-orange shades drop onto the hero's face; they strike the pose
// (thumb at chest) and blazing fighting spirit flares behind them (haste all + shield)
MV.drum=(K,me,foe)=>{hold(K,me,1.6);const gl=K.group();for(const sd of [-1,1]){const l=K.cone(.09,.24,0xff5a20,sd*.09,0,0,3);l.material=K.BM(0xff6a2a,.9);l.rotation.set(Math.PI/2,0,sd*(Math.PI/2+.25));gl.add(l)}gl.add(K.box(.04,.01,.01,0x202020,0,0,0));const H=me.b&&me.b.head;
 if(H){gl.position.set(0,.6,.14);H.add(gl);K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.25));gl.position.y=.6-(.6-.17)*k;if(e.t>1.5&&gl.parent)gl.parent.remove(gl);return e.t<1.5})}
 K.at(.3,()=>{K.pose(me,{aR:-1.1,aRz:-.9,aRf:-2.1,aL:-.2,aLz:-.3,lean:-.15,look:.25,twist:.25},1.6);const p=me.pos.clone().setY(0);for(let i=0;i<5;i++){const f=S3.tj.flameBody(K,.28,1.6);f.position.copy(p).add(K.V(Math.sin(i*1.26)*.62,0,Math.cos(i*1.26)*.62));f.scale.setScalar(.01);K.add(f,(e)=>{f.userData.flick(e.t);f.scale.setScalar(Math.max(.01,Math.sin(Math.PI*clamp01(e.t/1.0))));return e.t<1.0})}K.impact(.05,1.2)});K.at(1.4,()=>K.pose(me,REST,.3));return 0};
// Dragonslayer (Berserk): Guts's sword: "too big to be called a sword": a huge slab of raw iron taller than the hero;
// hauled over the shoulder, then one horizontal cleave whose weight drags the hero round and kicks up the ground
MV.greatsword=(K,me,foe)=>{const d=dirTo(me,foe);hold(K,me,1.9);step(K,me,foe,1.5,1.4,1.8);const sw=K.group(K.box(.06,.3,1.95,0x3a3a40,0,0,1.15),K.box(.065,.08,1.9,0x5a5a62,0,.12,1.12),K.box(.2,.12,.1,0x2a2a2e,0,0,.15),K.cyl(.04,.04,.3,0x4a3020,0,0,-.05,8));sw.children[3].rotation.x=Math.PI/2;sw.traverse(m=>{if(m.isMesh)m.castShadow=false});inHand(K,me,sw,1.8);
 swing(K,me,[[0,REST],[.3,{aR:-2.9,aRz:-.5,aRf:-1.2,aL:-2.7,aLz:.3,aLf:-1.4,twist:.8,crouch:.2,lean:-.1}],[.55,{aR:-1.5,aRz:.9,aRf:-.1,aL:-1.4,aLz:.5,aLf:-.3,twist:-1.0,crouch:.35,lean:.35},'snap'],[1.0,{aR:-.9,aRz:.7,aRf:-.2,twist:-.8,crouch:.3,lean:.25}],[1.7,REST]],{rate:18});
 K.at(.55,()=>{const c=K.chest(foe);K.impact(.18,3.4);spray(K,c,0x9a1020,1.6);const arc=new K.T.Mesh(new K.T.TorusGeometry(1.6,.06,4,28,Math.PI*.9),K.BM(0xc8ccd8,.8));arc.position.copy(me.pos).setY(1.1);arc.rotation.x=Math.PI/2;arc.rotation.z=Math.atan2(d.x,d.z)-Math.PI*.95;K.add(arc,(e)=>{arc.material.opacity=.8*(1-e.t/.25);return e.t<.25});
  K.dust(foe.pos.clone().setY(0),10,.8,0x8a7a68,.7);K.knock(foe,.6,.15)});return .55};
// Ryuk's Apple (Death Note): a shiny red apple, the Shinigami's favourite: tossed up, caught, one crunching bite (bite
// mark left in it), then it's flicked away; the snack lifts the hero (heal + charge)
MV.tea=(K,me,foe)=>{hold(K,me,1.5);const ap=K.group(egg(K,.075,0xc81a1a,0,0,0,1,.92,1),K.cyl(.008,.006,.05,0x4a2a10,0,.08,0,5),egg(K,.03,0x3a8a2a,.03,.08,0,1.4,.4,.8));const bite=egg(K,.04,0xf8f0d0,.06,.01,.03,1,1,.6);bite.visible=false;ap.add(bite);
 const h0=()=>K.hand(me,'aR');let mode=0;prop(K,ap,1.45,(e)=>{if(e.t<.6){const k=e.t/.6;ap.position.copy(h0()).add(K.V(0,.1+Math.sin(k*Math.PI)*.7,0));ap.rotation.x=e.t*9}else if(e.t<1.15){ap.position.copy(h0()).add(K.V(0,.06,0))}else{const k=(e.t-1.15)/.3;ap.position.copy(h0()).add(K.V(.4*k,.3*k-1.2*k*k,0))}});
 K.pose(me,{aR:-.9,aRz:.1,aRf:-1.2},1.5);K.at(.6,()=>K.pose(me,{aR:-1.4,aRz:-.4,aRf:-2.2,look:.1},1.5));K.at(.85,()=>{bite.visible=true;burst(K,h0().add(K.V(0,.1,0)),0xfff4d8,5,1.2,.3,.03);healGlow(K,me,0xff8a8a,0,.6,.35)});K.at(1.15,()=>K.pose(me,REST,.3));return 0};

// ---------- batch 2 ----------
// Elucidator & Dark Repulser (SAO): Kirito's two swords, the black Elucidator and the pale-blue Dark Repulser:
// Starburst Stream: a sixteen-hit dual-wield sword skill: alternating cuts, each leaving a cyan light streak
function blade(K,L,c,c2){const g=K.group(K.box(.028,.055,L,c,0,0,L/2+.08),K.box(.012,.02,L*.95,c2,0,.03,L/2+.08),K.box(.16,.025,.03,0x3a3a40,0,0,.08),K.box(.03,.035,.16,0x1a1a1e,0,0,-.02));g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
MV.dual_blades=(K,me,foe)=>{hold(K,me,1.9);step(K,me,foe,1.05,1.5,1.8);inHand(K,me,blade(K,.78,0x16161a,0x3a3a44),1.8);inHand(K,me,blade(K,.76,0x9ad4ea,0xe8f8ff),1.8,'aL');
 const ks=[[0,REST]];for(let i=0;i<8;i++){const t=.18+i*.13,R=i%2===0;ks.push([t-.06,R?{aR:-2.5,aRz:.6,aRf:-.6,aL:-.6,aLz:-.4,twist:.4}:{aL:-2.5,aLz:-.6,aLf:-.6,aR:-.6,aRz:.4,twist:-.4}],[t,R?{aR:-1.0,aRz:-.6,aRf:-.1,aL:-1.3,aLz:-.2,lean:.3,twist:-.4,crouch:.2}:{aL:-1.0,aLz:.6,aLf:-.1,aR:-1.3,aRz:.2,lean:.3,twist:.4,crouch:.2},'snap'])}ks.push([1.75,REST]);swing(K,me,ks,{rate:30});
 for(let i=0;i<8;i++)K.at(.18+i*.13,()=>{const c=K.chest(foe);K.impact(.03,i===7?2.2:1.0);const ln=fxBox(K,.03,.03,1.1,i%2?0xe8f8ff:0x6ad8ff,.95);ln.position.copy(c);ln.lookAt(c.clone().add(K.V(Math.sin(i*1.9),Math.cos(i*1.9)*.8,.3)));K.add(ln,(e)=>{ln.material.opacity=.95*(1-e.t/.16);ln.scale.set(1,1,1+e.t*2);return e.t<.16});if(i%3===2)spray(K,c,0x9a1020,.5);K.knock(foe,i===7?.35:.04,0)});return .18};
// Chain Jail (HxH): Kurapika's middle-finger chain: a chain with a heavy hook-ball end flies from his hand, coils round
// the enemy and cinches tight, binding them (freeze); the remaining chain hangs between them (shield)
MV.chain_jail=(K,me,foe)=>{hold(K,me,2.0);K.pose(me,{aR:-1.5,aRz:-.1,aRf:-.1,look:.05},2.0);const n=72,links=[];const g=K.group();for(let i=0;i<n;i++){const l=new K.T.Mesh(new K.T.TorusGeometry(.065,.022,5,10),K.M(0xc8ccd4));l.castShadow=false;g.add(l);links.push(l)}const ball=egg(K,.1,0x9aa0a8,0,0,0,1,1,1);g.add(ball);
 prop(K,g,1.9,(e)=>{const h=K.hand(me,'aR'),fc=foe.pos.clone().setY(0),k=ease(clamp01(e.t/.3)),coil=clamp01((e.t-.3)/.35),tight=1-.35*clamp01((e.t-.65)/.15);
  const P=u=>{if(u<.45){const tg=fc.clone().setY(1.0);return h.clone().lerp(tg,u/.45*k)}const a=(u-.45)/.55*Math.PI*6,r=.42*tight;return fc.clone().add(K.V(Math.sin(a)*r,.35+(u-.45)/.55*1.0,Math.cos(a)*r)).lerp(fc.clone().setY(1.0),1-coil)};
  for(let i=0;i<n;i++){const u=i/n;links[i].position.copy(P(u));links[i].lookAt(P(Math.min(1,u+.02)));links[i].rotation.z+=i%2?Math.PI/2:0}ball.position.copy(P(1));fade(g,1-clamp01((e.t-1.6)/.3))});
 K.at(.65,()=>{K.impact(.06,1.6);K.pose(foe,{aR:-.15,aRz:.05,aL:-.15,aLz:-.05,lean:-.05,look:.15},1.1)});return .65};
// Geass (Code Geass): Lelouch's power: the red bird-shaped sigil lights in the hero's eye; the command flies as a red
// sigil and lands in the enemy's eyes, ringing them red: they obey (slow)
function geassSigil(K,s,o){const g=K.group();const mk=(m)=>{m.material=K.BM(0xff2a3a,o);m.material.side=K.T.DoubleSide;m.material.depthWrite=false;m.castShadow=false;return m};
 g.add(mk(new K.T.Mesh(new K.T.RingGeometry(.11*s,.13*s,20))));for(const sd of [-1,1]){const w=mk(new K.T.Mesh(new K.T.CircleGeometry(.16*s,3)));w.scale.set(1.5,.5,1);w.position.x=sd*.17*s;w.rotation.z=sd>0?0:Math.PI;g.add(w)}const b=mk(new K.T.Mesh(new K.T.CircleGeometry(.07*s,3)));b.rotation.z=-Math.PI/2;b.position.y=-.02*s;g.add(b);return g}
MV.geass=(K,me,foe)=>{hold(K,me,1.6);K.pose(me,{aL:-1.7,aLz:.6,aLf:-1.9,aR:-1.3,aRz:-.3,aRf:-.2,look:.05,twist:.15},1.6);const H=me.b&&me.b.head;let ey=null;if(H){ey=geassSigil(K,.18,1);ey.position.set(-.05,.18,.16);H.add(ey);K.at(1.5,()=>{if(ey.parent)ey.parent.remove(ey)})}
 K.at(.35,()=>{const s0=K.chest(me).add(K.V(0,.55,0)),tg=K.chest(foe).add(K.V(0,.55,0));const sg=geassSigil(K,4.5,.9);K.add(sg,(e)=>{const k=clamp01(e.t/.35);sg.position.lerpVectors(s0,tg,k);sg.lookAt(s0);sg.scale.setScalar(1-.7*k);sg.material;sg.traverse(m=>{if(m.material)m.material.opacity=.85*(1-clamp01((e.t-.3)/.1))});return e.t<.42})});
 K.at(.78,()=>{const fh=foe.b&&foe.b.head;if(fh)for(const sd of [-1,1]){const r=new K.T.Mesh(new K.T.RingGeometry(.018,.03,14),K.BM(0xff2a3a,1));r.position.set(sd*.05,.18,.15);fh.add(r);K.at(1.0,()=>{if(r.parent)r.parent.remove(r)})}K.pose(foe,{aR:-.1,aRz:.05,aL:-.1,aLz:-.05,look:0,lean:0,crouch:0},.2)});return .77};
// Dragon Slayer Lacrima (Fairy Tail): the crystal Laxus had implanted: a glowing green lacrima pressed into the
// hero's chest sinks in; draconic scale patterns flare across their arms and a crackle runs to their weapon hand
MV.lacrima=(K,me,foe)=>{hold(K,me,1.4);const cr=K.group();const o=new K.T.Mesh(new K.T.OctahedronGeometry(.08,0),K.BM(0x6affb0,.9));o.scale.y=1.6;cr.add(o);inHand(K,me,cr,.55);K.pose(me,{aR:-1.2,aRz:-.7,aRf:-1.9,look:-.2},1.4);
 K.at(.55,()=>{K.pose(me,{aR:-.4,aRz:.4,aRf:-.6,aL:-.4,aLz:-.4,aLf:-.6,crouch:.25,look:.2},1.4);K.impact(.05,1.3);healGlow(K,me,0x6affb0,0,.6,.35);for(const arm of ['aR','aL']){const f=me.b&&me.b[arm+'f'];if(!f)continue;for(let i=0;i<5;i++){const sc=K.cone(.03,.06,0x6affb0,0,-.05-i*.06,.06,3);sc.material=K.BM(0x8affc0,.9);sc.rotation.x=Math.PI/2;f.add(sc);K.at(.8,()=>{if(sc.parent)sc.parent.remove(sc)})}}
  for(let i=0;i<14;i++)K.at(i*.05,()=>{const h=K.chest(me);const z=fxBox(K,.035,.035,.55,0xd0ffe0,.95);z.position.copy(h).add(K.V((Math.random()-.5)*.7,(Math.random()-.5)*1.2,(Math.random()-.5)*.5));z.rotation.set(Math.random()*3,Math.random()*3,0);K.add(z,(e)=>{z.material.opacity=.95*(1-e.t/.12);return e.t<.12})})});K.at(1.3,()=>K.pose(me,REST,.3));return 0};
// Nen: Ten (HxH): the basic technique of keeping the aura round the body: the hero settles into a calm stance and a
// smooth, steady layer of aura wraps their outline, rising gently like heat (empower apparel)
MV.nen_ten=(K,me,foe)=>{hold(K,me,1.7);K.pose(me,{aR:-.3,aRz:.25,aRf:-.4,aL:-.3,aLz:-.25,aLf:-.4,crouch:.18,look:0},1.7);const g=K.group();const h=(me.h||1.8);for(let i=0;i<3;i++){const s=shell(K,0xe8f0ff,0);s.scale.set(.42+i*.06,h*.55+i*.05,.32+i*.05);s.position.y=h*.5;g.add(s)}
 prop(K,g,1.6,(e)=>{g.position.copy(me.pos).setY(0);g.children.forEach((s,i)=>{s.material.opacity=(.26-.06*i)*Math.sin(Math.PI*clamp01(e.t/1.6));s.position.y=h*.5+Math.sin(e.t*3+i)*.03;s.scale.x=(.42+i*.06)*(1+Math.sin(e.t*4+i*2)*.03)})});
 for(let i=0;i<8;i++)K.at(.2+i*.15,()=>{const p=me.pos.clone().add(K.V(Math.sin(i*2.3)*.3,.3+Math.random()*1.2,Math.cos(i*2.3)*.2));const w=egg(K,.05,0xffffff,p.x,p.y,p.z,1,2.4,1);w.material=K.BM(0xf0f4ff,.4);w.material.depthWrite=false;K.add(w,(e)=>{w.position.y+=e.dt*.7;w.material.opacity=.4*(1-e.t/.6);return e.t<.6})});K.at(1.6,()=>K.pose(me,REST,.3));return 0};
// Shokugeki Plate (Food Wars!): a dish served under a silver cloche for the judges: the lid is lifted, light and steam
// pour out; a bite, and allies are fired up (heal + empower friends)
MV.shokugeki=(K,me,foe)=>{hold(K,me,1.6);const d=dirTo(me,foe);const pl=K.group(K.cyl(.2,.16,.03,0xf8f6f0,0,0,0,18),egg(K,.11,0xd08840,0,.05,0,1.3,.5,1.1),egg(K,.05,0xf0d060,-.06,.08,.03,1,.6,1));const lid=K.group(egg(K,.19,0xd8dce4,0,0,0,1,.75,1),K.cyl(.025,.025,.05,0xd8dce4,0,.16,0,8));lid.position.y=.02;pl.add(lid);
 const P=me.pos.clone().addScaledVector(d,.6).setY(1.0);prop(K,pl,1.5,(e)=>{pl.position.copy(P);const k=ease(clamp01((e.t-.35)/.25));lid.position.set(-.15*k,.02+.4*k,0);lid.rotation.z=.8*k;fade(pl,1-clamp01((e.t-1.25)/.25))});K.pose(me,{aR:-1.2,aRz:-.2,aRf:-.6,look:-.1},1.6);
 K.at(.4,()=>{K.pose(me,{aR:-1.8,aRz:-.4,aRf:-.4,look:.1},1.6);for(let i=0;i<9;i++){const r=fxBox(K,.04,.04,.8,0xfff0b0,.75);const a=i/9*Math.PI-.0;r.position.copy(P);r.lookAt(P.clone().add(K.V(Math.cos(a)*.6,1,Math.sin(a)*.3)));K.add(r,(e)=>{r.scale.set(1,1,.4+e.t*2);r.material.opacity=.75*(1-e.t/.6);return e.t<.6})}healGlow(K,me,0xffe090,.2,.7,.35)});K.at(1.4,()=>K.pose(me,REST,.3));return 0};
// Mana Crystal (Re:Zero): a faceted blue magic crystal: held up, it cracks and its stored mana streams into the hero as
// glowing motes, swirling up their arms into the next spell (empower spell)
MV.mana_crystal=(K,me,foe)=>{hold(K,me,1.5);const cr=new K.T.Mesh(new K.T.OctahedronGeometry(.16,0),K.BM(0x7ab0ff,.9));cr.scale.set(.8,1.4,.8);const g=K.group(cr);inHand(K,me,g,.9,'aL');K.pose(me,{aL:-1.6,aLz:.3,aLf:-.4,look:.2},1.5);
 K.at(.5,()=>{burst(K,K.hand(me,'aL').add(K.V(0,.1,0)),0xa0d0ff,6,1.0,.3,.03);for(let i=0;i<14;i++)K.at(i*.04,()=>{const s=egg(K,.035,0x9ac8ff,0,0,0);s.material=K.BM(0xb0d8ff,.9);const a0=Math.random()*6;K.add(s,(e)=>{const k=clamp01(e.t/.6),h=K.hand(me,'aL').add(K.V(0,.1,0)),c=K.chest(me);const p=h.clone().lerp(c,k);p.x+=Math.cos(a0+e.t*8)*.15*(1-k);p.z+=Math.sin(a0+e.t*8)*.15*(1-k);s.position.copy(p);s.material.opacity=.9*(1-k*.6);return k<1})});
  K.at(.6,()=>healGlow(K,me,0x7ab0ff,0,.5,.3))});K.at(1.4,()=>K.pose(me,REST,.3));return 0};
// Amol Saiqa (Magi): Alibaba's Djinn metal vessel, Amon's knife: the short blade bursts into a long sword of flame
// (Amon's blade), swept once in an arc of fire; the flame stays on the hero's weapons (empower burn)
MV.ifrit_ember=(K,me,foe)=>{hold(K,me,1.6);const kn=K.group(K.box(.03,.05,.28,0xd8c8a0,0,0,.2),K.box(.1,.03,.03,0xc89a30,0,0,.06),K.box(.03,.035,.12,0x5a3020,0,0,0));const fl=S3.tj.flameBody(K,.08,1.0);fl.rotation.x=Math.PI/2;fl.position.z=.3;fl.scale.setScalar(.01);kn.add(fl);inHand(K,me,kn,1.5);
 K.add(K.group(),(e)=>{fl.userData.flick(e.t);fl.scale.setScalar(Math.max(.01,ease(clamp01((e.t-.25)/.25))*(1-clamp01((e.t-1.25)/.2))));return e.t<1.5});
 swing(K,me,[[0,REST],[.2,{aR:-1.6,aRz:-.2,aRf:-.3,look:.05}],[.6,{aR:-2.5,aRz:.6,aRf:-.4,twist:.4}],[.8,{aR:-1.1,aRz:-.7,aRf:-.1,twist:-.5,lean:.2},'snap'],[1.4,REST]],{rate:20});
 K.at(.8,()=>{const d=dirTo(me,foe);const arc=new K.T.Mesh(new K.T.TorusGeometry(1.1,.07,5,24,Math.PI*.8),K.BM(0xff8a30,.85));arc.position.copy(me.pos).setY(1.2).addScaledVector(d,.3);arc.rotation.x=Math.PI/2;arc.rotation.z=Math.atan2(d.x,d.z)-Math.PI*.9;K.add(arc,(e)=>{arc.material.opacity=.85*(1-e.t/.35);return e.t<.35});K.lamp(0xff8a30,(e)=>e.t<.5&&[K.hand(me,'aR'),1-e.t/.5],1.0)});return 0};
// Grenade Gauntlet (MHA): Bakugo's grenade-shaped gauntlet, stored sweat in the tank: he aims, pulls the pin and a
// cone of explosion roars from the gauntlet, blowing the enemy back
MV.grenade_gauntlet=(K,me,foe)=>{hold(K,me,1.4);const d=dirTo(me,foe);const gg=K.group(egg(K,.11,0x3a4a2a,0,-.02,0,1,1.3,1),K.box(.16,.04,.16,0xb0a060,0,.08,0),K.cyl(.012,.012,.06,0xd0d0d0,.06,.12,0,6),new K.T.Mesh(new K.T.TorusGeometry(.03,.008,4,10),K.M(0xd0d0d0)));gg.children[3].position.set(.06,.17,0);inHand(K,me,gg,1.3);gg.position.y=-.3;
 K.pose(me,{aR:-1.55,aRz:-.05,aRf:0,aL:-1.3,aLz:-.5,aLf:-1.6,crouch:.2,lean:.1,look:.05},1.4);K.at(.35,()=>{const pin=gg.children[3];if(pin.parent)pin.parent.remove(pin)});
 K.at(.45,()=>{const h=K.hand(me,'aR');K.impact(.12,2.6);for(let i=0;i<18;i++){const s=shell(K,i<5?0xfff0c0:0xff8a30,.85);const v=d.clone().add(K.V((Math.random()-.5)*.5,(Math.random()-.3)*.4,(Math.random()-.5)*.5)).normalize().multiplyScalar(4+Math.random()*3);s.position.copy(h);s.scale.setScalar(.2);K.add(s,(e)=>{s.position.addScaledVector(v,e.dt);s.scale.setScalar(.2+e.t*2.4);s.material.color.setHSL(.08-.07*e.t*2,1,.6-.5*e.t);s.material.opacity=.85*(1-e.t/.5);return e.t<.5})}
  K.pose(me,{aR:-1.3,aRz:.1,lean:-.2,crouch:.25},1.4);K.at(.12,()=>{spray(K,K.chest(foe),0x9a1020,.8);K.knock(foe,.5,.1)})});K.at(1.2,()=>K.pose(me,REST,.3));return .57};
// Murasame (Akame ga Kill!): the One-Cut Killer: Akame's black katana with its curse: one cut, and black-red curse
// marks spread across the enemy from the wound like cracks (break)
MV.murasame=(K,me,foe)=>{hold(K,me,1.7);step(K,me,foe,1.0,1.3,1.6);const kt=blade(K,.85,0x1a1a1e,0x8a1020);inHand(K,me,kt,1.6);
 swing(K,me,[[0,REST],[.25,{aR:-.4,aRz:-.8,aRf:-1.5,aL:-.4,aLz:.4,aLf:-1.3,crouch:.4,lean:.3,twist:.7}],[.42,{aR:-1.5,aRz:.95,aRf:-.05,aL:-.3,crouch:.35,lean:.45,twist:-.8},'snap'],[1.2,{aR:-.5,aRz:.3,aRf:-.5,crouch:.1}],[1.5,REST]],{rate:30});
 K.at(.42,()=>{const c=K.chest(foe);K.impact(.1,2.4);spray(K,c,0x9a1020,1.4);const sl=fxBox(K,.04,.04,1.3,0xffffff,.95);sl.position.copy(c);sl.lookAt(c.clone().add(K.V(1,.5,0)));K.add(sl,(e)=>{sl.material.opacity=.95*(1-e.t/.15);return e.t<.15});
  const fb=foe.b&&foe.b.body;if(fb){const mk=[];for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const l=K.box(.02,.15+Math.random()*.15,.01,0x2a0008,Math.cos(a)*.1,.25+Math.sin(a)*.15,.2);l.rotation.z=a;l.scale.y=.01;fb.add(l);mk.push(l)}K.add(K.group(),(e)=>{mk.forEach((l,i)=>l.scale.y=Math.max(.01,clamp01((e.t-i*.04)/.3)));if(e.t>1.4)mk.forEach(l=>l.parent&&l.parent.remove(l));return e.t<1.4})}K.knock(foe,.25,0)});return .42};
// Bingo Book (Naruto): the ninja world's bounty book: flipped open, the enemy's wanted page swells up beside the hero
// (portrait, bounty band, notes), their mark is circled, and the hero settles into guard with a chakra ward (shield)
MV.bingo_book=(K,me,foe)=>{hold(K,me,1.7);const [cr,cf]=camAxes(K);const bk=K.group();const cv=K.box(.2,.02,.26,0x5a3a20,0,0,0);bk.add(cv);const pages=[];for(let i=0;i<5;i++){const pg=K.group();pg.add(K.box(.09,.004,.24,0xece4cc,.045,0,0));pg.position.set(0,.014+i*.003,0);bk.add(pg);pages.push(pg)}
 bk.scale.setScalar(1.8);inHand(K,me,bk,1.4,'aL');bk.rotation.x=-1.0;K.pose(me,{aL:-1.2,aLz:.3,aLf:-1.4,aR:-.4,aRz:-.2,look:-.3},1.0);K.add(K.group(),(e)=>{pages.forEach((p,i)=>p.rotation.z=Math.PI*clamp01((e.t-.15-i*.08)/.12));return e.t<1.0});
 const pg=K.group();const fl=(m)=>glow(m,m.material.color.getHex());pg.add(fl(K.box(.62,.84,.01,0xece2c4,0,0,0)),fl(K.box(.4,.34,.012,0x4a4a52,0,.16,.002)),fl(egg(K,.08,0xd8c8b0,0,.2,.01,1,1.1,.2)),fl(K.box(.22,.1,.014,0xd8c8b0,0,.06,.009)),fl(K.box(.52,.07,.012,0xb01a1a,0,-.1,.002)));
 for(let i=0;i<4;i++)pg.add(fl(K.box(.42-i*.06,.025,.012,0x2a2a2a,-.03*i,-.22-i*.06,.002)));
 const PP=me.pos.clone().addScaledVector(cr,.8).addScaledVector(cf,.35).setY(1.45);
 K.at(.35,()=>prop(K,pg,1.1,(e,o)=>{const cm=S3._st&&S3._st().cam;if(cm)o.quaternion.copy(cm.quaternion);o.position.copy(PP);o.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.2))));fade(o,1-clamp01((e.t-.8)/.3))}));
 K.at(.75,()=>{const r=new K.T.Mesh(new K.T.TorusGeometry(.42,.04,4,28,Math.PI*1.85),K.BM(0xc01818,.9));r.material.depthWrite=false;K.add(r,(e)=>{r.position.copy(K.chest(foe)).setY(.06);r.rotation.x=-Math.PI/2;r.rotation.z=e.t*2;r.scale.setScalar(.6+.4*ease(clamp01(e.t/.2)));r.material.opacity=.9*(1-clamp01((e.t-.6)/.3));return e.t<.9})});
 K.at(1.0,()=>{K.pose(me,{aR:-1.6,aRz:-.6,aRf:-1.8,aL:-1.6,aLz:.6,aLf:-1.8,crouch:.3,look:.1},.6);const s=shell(K,0x7ac8ff,.28);K.add(s,(e)=>{s.position.copy(me.pos).setY(1);s.scale.set(.75,1.15,.75).multiplyScalar(.8+.25*ease(clamp01(e.t/.2)));s.material.opacity=.28*(1-clamp01((e.t-.4)/.3));return e.t<.7})});K.at(1.6,()=>K.pose(me,REST,.3));return 0};
// Giga Drill Break (Gurren Lagann): a colossal spiralling drill bursts from the hero's arm, spinning, and they launch
// along it straight through the enemy; spiral energy rings trail behind and the ground is torn up in a line
MV.giga_drill=(K,me,foe)=>{hold(K,me,2.0);const o0=me.o,d=dirTo(me,foe);const dr=K.group();const cone=K.cone(.45,1.5,0x8a8e98,0,0,0,10);cone.rotation.x=Math.PI/2;cone.position.z=.82;dr.add(cone);for(let i=0;i<5;i++){const r=new K.T.Mesh(new K.T.TorusGeometry(.41-i*.08,.035,4,16),K.M(0x5a5e68));r.position.z=.14+i*.28;r.rotation.z=i*.4;r.scale.y=.9;dr.add(r)}
 dr.scale.setScalar(.01);const a=me.pos.clone(),to=foe.pos.clone().addScaledVector(d,-2.0);if(a.distanceTo(foe.pos)<2.1)to.copy(a);
 prop(K,dr,1.9,(e)=>{const h=K.hand(me,'aR').addScaledVector(d,.12);dr.position.copy(h);dr.lookAt(h.clone().add(d));{const k=Math.max(.01,ease(clamp01(e.t/.4))*(1-clamp01((e.t-1.5)/.3)));const room=h.distanceTo(K.chest(foe).setY(h.y))-.3;dr.scale.set(k,k,Math.max(.01,Math.min(k,room/1.6)))}cone.rotation.y=e.t*30;dr.children.forEach((c,i)=>{if(i)c.rotation.z=e.t*20+i})});
 K.pose(me,{aR:-1.55,aRz:-.05,aRf:0,aL:-.6,aLz:-.3,crouch:.3,lean:.4,look:.05},2.0);
 K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01((e.t-.5)/.35),bk=clamp01((e.t-1.4)/.4);me.pos.lerpVectors(a,to,ease(k)).lerp(a,ease(bk));me.vel.set(0,0,0);if(k>0&&k<1&&e.t%.05<e.dt){K.flatRing(me.pos.clone().setY(1.0),0x9affa0,.5,.08,.25);K.dust(me.pos.clone().setY(0),3,.3,0x8a7a68,.6)}return e.t<1.85});
 K.at(.78,()=>{const c=K.chest(foe);K.impact(.25,4.2);spray(K,c,0x9a1020,1.8);burst(K,c,0xc8ccd8,10,3,.5);K.knock(foe,.7,.25)});K.at(1.6,()=>K.pose(me,REST,.3));return .78};

// ---------- batch 3 ----------
// Philosopher's Stone (FMA): a small blood-red stone held in the palm: alchemy without a circle: red transmutation
// lightning crawls over the hero and walls of ground rise and lock in front of them (shield)
function zap(K,a,b,col,life=.14,w=.025){const n=6,pts=[];for(let i=0;i<=n;i++){const p=a.clone().lerp(b,i/n);if(i&&i<n)p.add(K.V((Math.random()-.5)*.18,(Math.random()-.5)*.18,(Math.random()-.5)*.18));pts.push(p)}for(let i=0;i<n;i++){const s=fxBox(K,w,w,pts[i].distanceTo(pts[i+1])+.02,col,.95);s.position.copy(pts[i]).lerp(pts[i+1],.5);s.lookAt(pts[i+1]);K.add(s,(e)=>{s.material.opacity=.95*(1-e.t/life);return e.t<life})}}
MV.philosopher_stone=(K,me,foe)=>{hold(K,me,1.6);const st=K.group(new K.T.Mesh(new K.T.DodecahedronGeometry(.06,0),K.BM(0xd01020,.95)));inHand(K,me,st,1.4);K.pose(me,{aR:-1.3,aRz:-.2,aRf:-.8,look:-.1},1.6);
 for(let i=0;i<10;i++)K.at(.15+i*.06,()=>{const c=K.chest(me);zap(K,c.clone().add(K.V((Math.random()-.5)*.6,(Math.random()-.4)*1.2,(Math.random()-.5)*.4)),c.clone().add(K.V((Math.random()-.5)*.8,(Math.random()-.4)*1.4,(Math.random()-.5)*.4)),0xff3030)});
 K.at(.5,()=>{K.pose(me,{aR:-.6,aRz:.3,aRf:-.3,aL:-.6,aLz:-.3,crouch:.4,lean:.3,look:-.2},1.6);const d=dirTo(me,foe),sd=sideOf(d);K.impact(.08,1.8);for(let i=-1;i<=1;i++){const w=K.box(.6,1.3,.25,0x8a7a68,0,.65,0);w.position.copy(me.pos).addScaledVector(d,.8).addScaledVector(sd,i*.55).setY(-.7);w.lookAt(w.position.clone().add(d));
  K.add(w,(e)=>{w.position.y=-.7+.7*ease(clamp01(e.t/.18))-.8*clamp01((e.t-.9)/.3);return e.t<1.2})}K.dust(me.pos.clone().addScaledVector(d,.8).setY(0),8,.6,0x8a7a68,.8)});K.at(1.4,()=>K.pose(me,REST,.3));return 0};
// Predator (Tensura): Rimuru's unique skill: a wave of translucent blue slime pours out from the hero, swallows the
// enemy's weapon in a gulp and draws back into them carrying a glowing copy of it
MV.predator=(K,me,foe)=>{hold(K,me,1.9);K.pose(me,{aR:-1.4,aRz:-.4,aRf:-.3,aL:-1.4,aLz:.4,aLf:-.3,lean:.15},1.9);const sl=shell(K,0x5ab0ff,.55);const a=me.pos.clone(),b=foe.pos.clone();
 K.add(sl,(e)=>{const go=ease(clamp01(e.t/.45)),bk=ease(clamp01((e.t-.9)/.45));const k=go-bk;const p=a.clone().lerp(b,k);sl.position.copy(p).setY(.35+.15*Math.sin(e.t*9));const w=.35+.5*Math.sin(Math.PI*clamp01(e.t/1.35));sl.scale.set(w*1.3,w*.9,w*1.3);sl.material.opacity=.55*(1-clamp01((e.t-1.3)/.1));return e.t<1.4});
 K.at(.45,()=>{K.impact(.05,1.3);K.ring(K.chest(foe),0x5ab0ff,.6,.08,.25);K.pose(foe,{lean:-.15,aR:-.4,aRz:.4,look:.2},.4)});
 K.at(.9,()=>{const orb=egg(K,.08,0xb0e0ff,0,0,0);orb.material=K.BM(0xd8f0ff,1);K.add(orb,(e)=>{const k=clamp01(e.t/.45);orb.position.copy(b.clone().lerp(K.chest(me),k)).setY(.6+k*.5);return k<1})});K.at(1.4,()=>{healGlow(K,me,0x5ab0ff,0,.4,.3);K.pose(me,REST,.3)});return .45};
// Adventurer's Card (fantasy guild cards, e.g. Konosuba): held up, the guild card throws its status window into the
// air beside the hero: stat bars fill one by one, the card flares gold, and the hero's guard rises with every type (shield)
MV.guild_card=(K,me,foe)=>{hold(K,me,1.6);const [cr,cf]=camAxes(K);const cd=K.group(K.box(.15,.1,.01,0xd8b060,0,0,0),K.box(.13,.08,.012,0xf4ecd0,0,0,.001));cd.scale.setScalar(1.8);inHand(K,me,cd,1.4);cd.rotation.x=-Math.PI/2;K.pose(me,{aR:-1.6,aRz:-.1,aRf:-.5,look:.1},1.4);
 const win=K.group();const fl=(m,o=1)=>glow(m,m.material.color.getHex(),o);win.add(fl(K.box(.78,.5,.01,0xc89838),.95),fl(K.box(.72,.44,.012,0x1a2a48),.85),fl(K.box(.16,.16,.014,0xd8b060,-.24,.09,.004)));
 const cols=[0xff5a5a,0x5ab0ff,0x6ae07a,0xffd05a,0xc07aff],bars=cols.map((c,i)=>{const b=fl(K.box(.4,.035,.014,c,.06,.14-i*.065,.004));b.position.x=-.14;b.geometry.translate(.2,0,0);win.add(b);return b});
 const WP=me.pos.clone().addScaledVector(cr,.75).addScaledVector(cf,.3).setY(1.55);
 K.at(.25,()=>prop(K,win,1.15,(e,o)=>{const cm=S3._st&&S3._st().cam;if(cm)o.quaternion.copy(cm.quaternion);o.position.copy(WP);o.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.18))));bars.forEach((b,i)=>b.scale.x=Math.max(.01,ease(clamp01((e.t-.2-i*.08)/.2))));if(e.t>.75&&e.t<.85)o.children[0].material.color.setHex(0xfff0a0);fade(o,1-clamp01((e.t-.9)/.25))}));
 K.at(1.0,()=>{K.ring(WP,0xfff0a0,.6,.05,.3);const s=shell(K,0xfff0c0,.3);K.add(s,(e)=>{s.position.copy(me.pos).setY(1);s.scale.set(.75,1.15,.75).multiplyScalar(1+e.t*.3);s.material.opacity=.3*(1-e.t/.5);return e.t<.5})});K.at(1.45,()=>K.pose(me,REST,.3));return 0};
// Wings of Freedom (AoT): the Survey Corps emblem, white and blue crossed wings, flares behind the hero as they reel
// in on their ODM wires and cut with both blades: one cut for each kind of gear they carry
MV.wings_freedom=(K,me,foe)=>{hold(K,me,1.6);const d=dirTo(me,foe);const em=K.group();for(const [c,x] of [[0xf4f4f4,-.18],[0x2a5ab0,.18]]){const w=K.group();for(let i=0;i<4;i++){const f=egg(K,.24,c,0,.12-i*.1,0,1.4-i*.15,.32,.15);f.rotation.z=(x<0?-1:1)*(.3+i*.15);f.material=K.BM(c,.85);w.add(f)}w.position.x=x;em.add(w)}
 prop(K,em,1.0,(e)=>{em.position.copy(me.pos).addScaledVector(d,-.4).setY(1.5);em.lookAt(em.position.clone().add(d));em.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.2))*1.5));fade(em,1-clamp01((e.t-.7)/.3))});
 inHand(K,me,blade(K,.55,0xd8dce4,0xffffff),1.5);inHand(K,me,blade(K,.55,0xd8dce4,0xffffff),1.5,'aL');step(K,me,foe,1.0,1.2,1.5);
 swing(K,me,[[0,REST],[.3,{aR:-2.2,aRz:.6,aL:-2.2,aLz:-.6,lean:-.1,crouch:.15}],[.5,{aR:-.8,aRz:-.5,aL:-.8,aLz:.5,lean:.35,crouch:.3},'snap'],[.7,{aR:-1.8,aRz:.4,aL:-1.8,aLz:-.4,twist:.5}],[.85,{aR:-.8,aRz:-.6,aL:-.8,aLz:.6,twist:-.5,lean:.3},'snap'],[1.4,REST]],{rate:26});
 for(const t of [.5,.85])K.at(t,()=>{const c=K.chest(foe);K.impact(.05,1.6);spray(K,c,0x9a1020,.8);const x=fxBox(K,.03,.03,1.0,0xffffff,.95);x.position.copy(c);x.lookAt(c.clone().add(K.V(1,t>.6?-.6:.6,0)));K.add(x,(e)=>{x.material.opacity=.95*(1-e.t/.15);return e.t<.15});K.knock(foe,.1,0)});
 return .5};
// Sky Dragon's Roar (Fairy Tail): Wendy's breath attack: the hero gulps in air (soft healing light), then roars a
// spiralling tornado of pale wind at the enemy that spins them
MV.sky_roar=(K,me,foe)=>{hold(K,me,1.8);K.pose(me,{aR:-.4,aRz:.6,aL:-.4,aLz:-.6,lean:-.2,look:.4},1.8);healGlow(K,me,0xd0f8ff,.1,.6,.35);const d=dirTo(me,foe);
 K.at(.6,()=>{K.pose(me,{aR:-.6,aRz:.9,aL:-.6,aLz:-.9,lean:.3,look:-.05,crouch:.2},1.8);const h=me.b&&me.b.head?(()=>{const v=K.V(0,.1,.15);me.b.head.localToWorld(v);return v})():K.chest(me).add(K.V(0,.4,0));const L=h.distanceTo(K.chest(foe))+.4;
  for(let j=0;j<4;j++){const tw=new K.T.Mesh(new K.T.TorusGeometry(.3,.04,4,18),K.BM(0xe8fbff,.8));tw.material.depthWrite=false;K.add(tw,(e)=>{const k=clamp01((e.t+j*.12)%0.48/.48);tw.position.copy(h).addScaledVector(d,k*L);tw.lookAt(tw.position.clone().add(d));tw.scale.setScalar(.6+k*1.8);tw.rotation.z+=e.dt*12;tw.material.opacity=.8*(1-k)*(1-clamp01((e.t-.8)/.2));return e.t<1.0})}
  const core=fxBox(K,.25,.25,L,0xd8f4ff,.35);core.position.copy(h).addScaledVector(d,L/2);core.lookAt(h.clone().add(d.clone().multiplyScalar(L)));K.add(core,(e)=>{core.material.opacity=.35*(1-e.t/1.0);core.rotation.z+=e.dt*8;return e.t<1.0})});
 K.at(.75,()=>{K.impact(.08,1.8);K.knock(foe,.45,.1);K.pose(foe,{twist:1.2,lean:-.2,aR:-1,aRz:.8,aL:-1,aLz:-.8},.5)});K.at(1.6,()=>K.pose(me,REST,.3));return .75};
// Full Counter (Seven Deadly Sins): Meliodas's sword technique: the hero waits with the blade raised; the guard they
// had built up gathers on the edge as a spinning disc of light and is swung back at the enemy, doubled
MV.full_counter=(K,me,foe)=>{hold(K,me,1.6);const d=dirTo(me,foe);inHand(K,me,blade(K,.55,0xd8dce4,0x9ac0ff),1.5);K.pose(me,{aR:-2.0,aRz:-.4,aRf:-1.0,aL:-.4,crouch:.25,look:.05},1.6);
 const disc=new K.T.Mesh(new K.T.RingGeometry(.15,.42,24),K.BM(0xa0d0ff,.75));disc.material.side=K.T.DoubleSide;disc.material.depthWrite=false;prop(K,disc,.75,(e)=>{disc.position.copy(K.hand(me,'aR')).addScaledVector(d,.35);disc.lookAt(disc.position.clone().add(d));disc.rotation.z+=e.dt*14;disc.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.3))))});
 swing(K,me,[[0,{aR:-2.0,aRz:-.4,aRf:-1.0}],[.7,{aR:-2.3,aRz:-.6,aRf:-1.1,twist:.4}],[.82,{aR:-1.1,aRz:.6,aRf:-.1,twist:-.5,lean:.3},'snap'],[1.4,REST]],{rate:24});
 K.at(.82,()=>{const s0=K.hand(me,'aR');const bolt=shell(K,0xc8e8ff,.9);K.add(bolt,(e)=>{const k=clamp01(e.t/.12);bolt.position.copy(s0).lerp(K.chest(foe),k);bolt.scale.set(.25,.25,.25+k*.6);bolt.lookAt(K.chest(foe));return k<1});
  K.at(.12,()=>{const c=K.chest(foe);K.impact(.14,3.0);K.ring(c,0xffffff,.9,.12,.3);burst(K,c,0xc8e8ff,10,2.8,.4);K.knock(foe,.5,.1)})});return .94};
// Fire Dragon's Iron Fist (Fairy Tail): Natsu's signature: the hero's fist erupts in flame and drives into the enemy,
// the fire bursting through on impact (scales with the enemy's burn)
MV.fire_fist=(K,me,foe)=>{hold(K,me,1.3);step(K,me,foe,.85,1.0,1.25);const fl=S3.tj.flameBody(K,.16,.5);fl.scale.setScalar(.01);inHand(K,me,fl,1.1);fl.rotation.x=Math.PI;K.add(K.group(),(e)=>{fl.userData.flick(e.t);fl.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.2))*(1-clamp01((e.t-.9)/.2))));return e.t<1.1});
 swing(K,me,[[0,REST],[.22,{aR:-.4,aRz:-.2,aRf:-1.8,twist:.6,crouch:.2,lean:-.05}],[.36,{aR:-1.55,aRz:0,aRf:0,twist:-.4,lean:.4,crouch:.25},'snap'],[1.1,REST]],{rate:26});
 K.at(.36,()=>{const c=K.chest(foe);K.impact(.1,2.4);for(let i=0;i<3;i++){const f=S3.tj.flameBody(K,.3,.9);const dd=dirTo(me,foe);f.position.copy(c).addScaledVector(dd,.2+i*.25).add(K.V(0,-.4,0));f.scale.setScalar(.01);K.add(f,(e)=>{f.userData.flick(e.t);f.scale.setScalar(Math.max(.01,Math.sin(Math.PI*clamp01(e.t/.5))));return e.t<.5})}K.knock(foe,.4,.08)});return .36};
// Poison Cooking (Reborn!): Bianchi's lethal home cooking: a plate of purple bubbling glop with fumes that rot the air;
// the hero hurls it and it splatters across the enemy's face (pierces shield)
MV.poison_cooking=(K,me,foe)=>{hold(K,me,1.5);const pl=K.group(K.cyl(.15,.12,.02,0xf2f0ea,0,0,0,14),egg(K,.11,0x7a2a9a,0,.05,0,1.2,.55,1.2),egg(K,.04,0x4a8a2a,.05,.09,.02,1,1,1),egg(K,.035,0xa04ad0,-.05,.1,-.02,1,1,1));inHand(K,me,pl,.55);K.pose(me,{aR:-1.2,aRz:-.3,aRf:-1.0},1.5);
 const fume=()=>{const p=K.hand(me,'aR').add(K.V(0,.15,0));const s=egg(K,.05,0x8a3aaa,p.x,p.y,p.z);s.material=K.BM(0x9a4aba,.6);s.material.depthWrite=false;K.add(s,(e)=>{s.position.y+=e.dt*.5;s.scale.setScalar(1+e.t*2);s.material.opacity=.6*(1-e.t/.5);return e.t<.5})};for(let i=0;i<4;i++)K.at(.05+i*.1,fume);
 swing(K,me,[[0,{aR:-1.2,aRz:-.3,aRf:-1.0}],[.4,{aR:-2.6,aRz:.2,aRf:-.6,twist:.4}],[.55,{aR:-1.2,aRz:-.2,aRf:-.1,twist:-.3,lean:.25},'snap'],[1.3,REST]],{rate:22});
 K.at(.55,()=>{const s0=K.hand(me,'aR');const gl=K.group(egg(K,.13,0x7a2a9a,0,0,0,1.1,.7,1.1));K.add(gl,(e)=>{const k=clamp01(e.t/.3),c=K.chest(foe).add(K.V(0,.35,0));gl.position.copy(s0).lerp(c,k);gl.position.y+=Math.sin(k*Math.PI)*.4;gl.rotation.x+=e.dt*10;return k<1});
  K.at(.3,()=>{const c=K.chest(foe).add(K.V(0,.35,0));K.impact(.06,1.4);burst(K,c,0x8a3aaa,12,1.8,.5,.07);for(let i=0;i<5;i++)K.at(i*.1,()=>{const s=egg(K,.12,0x8a3aaa,c.x,c.y,c.z);s.material=K.BM(0x6a2a8a,.5);s.material.depthWrite=false;K.add(s,(e)=>{s.position.y+=e.dt*.6;s.scale.setScalar(1+e.t*2);s.material.opacity=.5*(1-e.t/.7);return e.t<.7})});K.pose(foe,{look:-.3,aR:-1.4,aRz:-.4,aRf:-2.0,aL:-1.4,aLz:.4,aLf:-2.0,lean:-.1},.7)})});return .85};
// Kakuja (Tokyo Ghoul): Kaneki's kakuja: crimson armoured kagune tendrils with segmented centipede-like plates burst
// from the hero's lower back, whip over and spear the enemy; the hero feeds on it (regen)
function kagTail(K,n,col,col2){const g=K.group(),seg=[];for(let i=0;i<n;i++){const r=.09*(1-i/n*.6);const s=egg(K,r,i%2?col:col2,0,0,0,1,1,1.6);s.userData.r=r;g.add(s);seg.push(s)}return {g,seg}}
// GAPS-1219 (the owner 12-19: "rinkaku kagunes animation is missing parts of the tails, it looks like a bunch of dots"): the
// moves lay the scales out as points along a curve up to ~5 m long, but each scale was only ~0.1-0.3 m, so the tail
// broke into separate beads. Each scale now spans the stretch from the point before it to its own point (a little
// overlap), so the tail is one unbroken scaled rope however far it reaches.
function kagBridge(T){const P=T.seg.map(s=>s.position.clone());for(let i=1;i<P.length;i++){const s=T.seg[i],a=P[i-1],b=P[i],L=a.distanceTo(b);
  s.position.copy(a).lerp(b,.5);if(L>1e-4)s.lookAt(a);s.scale.z=Math.max(1.6,L*1.2/(2*s.userData.r))}}
MV.kakuja=(K,me,foe)=>{hold(K,me,1.8);const d=dirTo(me,foe),sd=sideOf(d);K.pose(me,{crouch:.35,lean:.3,aR:-.6,aRz:.5,aL:-.6,aLz:-.5,look:.1},1.8);const tails=[0,1,2].map(()=>kagTail(K,18,0xb01020,0x5a0810));
 tails.forEach((T,j)=>prop(K,T.g,1.6,(e)=>{const root=me.pos.clone().addScaledVector(d,-.32).setY(1.0),tg=K.chest(foe).add(K.V(0,(j-1)*.15,0)),k=ease(clamp01((e.t-.15-j*.08)/.35)),bk=clamp01((e.t-1.05)/.4),r=k*(1-bk);
  T.seg.forEach((s,i)=>{const u=i/(T.seg.length-1);const up=root.clone().addScaledVector(sd,(j-1)*.5*u).add(K.V(0,Math.sin(u*Math.PI)*1.3,0)).addScaledVector(d,-.7*Math.sqrt(u));const C=root.clone().add(K.V(0,2.2,0)).addScaledVector(d,-.3).addScaledVector(sd,(j-1)*.7);const hit=root.clone().multiplyScalar((1-u)*(1-u)).addScaledVector(C,2*u*(1-u)).addScaledVector(tg,u*u);s.position.copy(up.lerp(hit,r))});kagBridge(T)}));
 K.at(.55,()=>{const c=K.chest(foe);K.impact(.12,2.6);spray(K,c,0x9a1020,1.6);K.knock(foe,.3,.05)});K.at(1.0,()=>healGlow(K,me,0xc01020,0,.5,.3));K.at(1.6,()=>K.pose(me,REST,.3));return .55};
// Berserker Armor (Berserk): the cursed armour closes over the hero: dark plates and the snarling wolf-snouted helm
// with glowing red eyes; it drives them in a frenzy of heavy blows, ignoring wounds
MV.berserker_armor=(K,me,foe)=>{hold(K,me,2.0);const ar=K.group();ar.userData.worn=1;const h=me.h||1.8;ar.add(egg(K,.28,0x1e1e24,0,h*.55,0,1.35,1.2,1.15));const helm=K.group(egg(K,.17,0x1e1e24,0,0,0,1.05,1.1,1.15),K.cone(.08,.22,0x1e1e24,0,-.04,.16,5));helm.children[1].rotation.x=Math.PI/2;for(const sd of [-1,1]){const e=egg(K,.025,0xff2020,sd*.06,.03,.12,1.3,.6,.5);e.material=K.BM(0xff3030,1);helm.add(e)}helm.position.y=h*.9;ar.add(helm);
 for(const sd of [-1,1])ar.add(egg(K,.12,0x2a2a30,sd*.27,h*.76,0,1.2,.8,1));
 prop(K,ar,1.9,(e,o)=>{o.position.copy(me.pos).setY(0);o.rotation.y=me.o.rotation.y;o.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.25))));fade(o,1-clamp01((e.t-1.6)/.3))});step(K,me,foe,.95,1.4,1.8);
 const ks=[[0,REST]];for(let i=0;i<4;i++){const t=.4+i*.22;ks.push([t-.1,{aR:-2.6,aRz:.4,aRf:-.6,aL:-.6,lean:-.1,twist:.5}],[t,{aR:-.9,aRz:-.5,aRf:-.1,lean:.45,crouch:.3,twist:-.5},'snap'])}ks.push([1.7,REST]);swing(K,me,ks,{rate:24});
 for(let i=0;i<4;i++)K.at(.4+i*.22,()=>{const c=K.chest(foe);K.impact(.07,2.0);spray(K,c,0x9a1020,.9);K.dust(foe.pos.clone().setY(0),3,.4,0x7a6a5a,.5);K.knock(foe,.12,0)});return .4};
// Zeroth Destruction Fist (Fairy Tail): Gray's Ice Devil Slayer magic: black devil-slayer marks spread up his arm,
// the fist sheathes in dark-cored ice and a single punch bursts into a spray of ice shards (scales with chill)
MV.ice_devil=(K,me,foe)=>{hold(K,me,1.4);step(K,me,foe,.85,1.05,1.3);const f=me.b&&me.b.aRf;const mk=[];if(f)for(let i=0;i<6;i++){const m=K.box(.015,.09,.005,0x101014,(i%2?.03:-.03),-.04-i*.05,.075);m.rotation.z=(i%2?.6:-.6);f.add(m);mk.push(m)}K.at(1.2,()=>mk.forEach(m=>m.parent&&m.parent.remove(m)));
 const ice=K.group(new K.T.Mesh(new K.T.IcosahedronGeometry(.13,0),K.BM(0xc8ecff,.85)),new K.T.Mesh(new K.T.IcosahedronGeometry(.07,0),K.BM(0x1a1a2a,.9)));inHand(K,me,ice,1.1,'aR',.15);
 swing(K,me,[[0,REST],[.3,{aR:-.5,aRz:-.3,aRf:-1.8,twist:.6,crouch:.2}],[.45,{aR:-1.55,aRf:0,twist:-.4,lean:.4,crouch:.25},'snap'],[1.1,REST]],{rate:26});
 K.at(.45,()=>{const c=K.chest(foe);K.impact(.1,2.4);burst(K,c,0xe0f8ff,16,3,.5,.08);burst(K,c,0x2a2a3a,5,2,.4,.06);K.ring(c,0xc8ecff,.7,.08,.3);K.knock(foe,.4,.08)});return .45};
// Walking Mushroom Hot Pot (Delicious in Dungeon): Laios's first dungeon meal: a steaming pot of broth with sliced
// walking mushroom and scorpion; ladled into a bowl and eaten (heal, more for every other food)
MV.walking_mushroom=(K,me,foe)=>{hold(K,me,1.8);const d=dirTo(me,foe),sd=sideOf(d);const pot=K.group(K.cyl(.28,.24,.26,0x3a3a40,0,.13,0,16),K.cyl(.26,.26,.02,0xc89a50,0,.24,0,16),egg(K,.06,0xe8d8c0,.08,.26,.02,1.3,.6,1),egg(K,.05,0xb06a3a,-.08,.26,.05,1.2,.5,1),egg(K,.05,0xe8d8c0,-.02,.26,-.1,1.3,.6,1),K.cyl(.32,.32,.04,0x2a2a2e,0,.0,0,16));
 const P=me.pos.clone().addScaledVector(d,.55).addScaledVector(sd,.35).setY(0);prop(K,pot,1.7,(e)=>{pot.position.copy(P);pot.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.2))));fade(pot,1-clamp01((e.t-1.45)/.25))});
 for(let i=0;i<6;i++)K.at(.1+i*.18,()=>{const s=egg(K,.07,0xffffff,P.x,.35,P.z);s.material=K.BM(0xffffff,.45);s.material.depthWrite=false;K.add(s,(e)=>{s.position.y+=e.dt*.7;s.scale.setScalar(1+e.t*2.2);s.material.opacity=.45*(1-e.t/.8);return e.t<.8})});
 const bowl=K.group(egg(K,.08,0xe8e0d0,0,0,0,1.2,.6,1.2),egg(K,.06,0xc89a50,0,.03,0,1.1,.3,1.1));inHand(K,me,bowl,1.1,'aL',.35);K.pose(me,{crouch:.3,lean:.25,aR:-1.0,aRz:-.4,aRf:-.6,look:-.3},1.8);
 K.at(.4,()=>K.pose(me,{aL:-1.2,aLz:.2,aLf:-1.5,aR:-1.3,aRf:-1.9,look:-.15,crouch:0,lean:0},1.8));K.at(.9,()=>healGlow(K,me,0xffd090,0,.7,.4));K.at(1.6,()=>K.pose(me,REST,.3));return 0};

// ---------- batch 4 ----------
// a dish that appears on a small table-height tray beside the hero and is eaten from: shared by the food cards below,
// each with its own dish built from the show
function camAxes(K){const cm=S3._st&&S3._st().cam;if(!cm)return [K.V(1,0,0),K.V(0,0,1)];return [K.V().setFromMatrixColumn(cm.matrixWorld,0).setY(0).normalize(),K.V().setFromMatrixColumn(cm.matrixWorld,2).setY(0).normalize()]}
function dishBy(K,me,foe,dish,dur){const [cr,cf]=camAxes(K);const P=me.pos.clone().addScaledVector(cr,.6).addScaledVector(cf,.3).setY(.95);prop(K,dish,dur,(e,o)=>{o.position.copy(P);o.scale.setScalar(Math.max(.01,2.2*ease(clamp01(e.t/.2))));fade(o,1-clamp01((e.t-dur+.3)/.3))});return P}
function steam(K,P,n,col=0xffffff){for(let i=0;i<n;i++)K.at(.1+i*.16,()=>{const s=egg(K,.06,col,P.x+(Math.random()-.5)*.15,P.y+.15,P.z);s.material=K.BM(col,.45);s.material.depthWrite=false;K.add(s,(e)=>{s.position.y+=e.dt*.6;s.scale.setScalar(1+e.t*2.2);s.material.opacity=.45*(1-e.t/.8);return e.t<.8})})}
function eat(K,me,H,t0=.35){K.at(t0,()=>K.pose(me,{aR:-1.35,aRz:-.3,aRf:-2.1,aL:-.9,aLz:.2,aLf:-1.2,look:-.1},H-t0-.3));K.at(H-.3,()=>K.pose(me,REST,.3))}
// Century Soup (Toriko): the legendary clear soup that glows faintly with an aurora over its surface: a sip and the
// glow spreads to every other dish the hero carries (empower food heal)
MV.century_soup=(K,me,foe)=>{hold(K,me,1.7);const bowl=K.group(K.cyl(.14,.09,.09,0xe8e0cc,0,0,0,16),K.cyl(.125,.125,.01,0xd8f0ff,0,.04,0,16));bowl.children[1].material=K.BM(0xe8f8ff,.85);const au=new K.T.Mesh(new K.T.CylinderGeometry(.12,.12,.25,16,1,true),K.BM(0x9affd0,.3));au.material.side=K.T.DoubleSide;au.material.depthWrite=false;au.position.y=.17;bowl.add(au);
 const P=dishBy(K,me,foe,bowl,1.6);K.add(K.group(),(e)=>{au.material.color.setHSL((.4+e.t*.3)%1,.8,.7);au.material.opacity=.3+Math.sin(e.t*6)*.1;return e.t<1.6});eat(K,me,1.7);K.at(.9,()=>healGlow(K,me,0xa0ffe0,0,.7,.4))};
// Bell Peppers and Beef (Cowboy Bebop): Jet's bounty-hunter dinner, a plate of green peppers with (barely any) beef;
// eaten in a hurry when hurt (heal)
MV.bell_pepper_beef=(K,me,foe)=>{hold(K,me,1.6);const pl=K.group(K.cyl(.16,.13,.02,0xf4f2ec,0,0,0,16));for(let i=0;i<7;i++)pl.add(egg(K,.035,0x3a9a2a,Math.sin(i*2.1)*.08,.025,Math.cos(i*2.1)*.08,1.6,.5,.7));pl.add(egg(K,.03,0x7a4020,.02,.035,-.02,1.4,.5,1));
 const P=dishBy(K,me,foe,pl,1.5);steam(K,P,3);eat(K,me,1.6);K.at(.8,()=>healGlow(K,me,0x9aff9a,0,.5,.3))};
// Hungry Bug Gyoza (Dorohedoro): the Hungry Bug restaurant's famous gyoza, pan-fried in a row, eaten straight off the
// pan (heal)
MV.hungry_bug_gyoza=(K,me,foe)=>{hold(K,me,1.5);const pan=K.group(K.cyl(.17,.15,.03,0x2a2a2e,0,0,0,16),K.box(.04,.02,.2,0x3a2a1a,0,.01,-.26));for(let i=0;i<5;i++){const g=egg(K,.045,0xe8c890,(i-2)*.06,.03,0,.7,.55,1.4);g.add(egg(K,.03,0xb07a3a,0,-.02,0,1.1,.4,1.05));pan.add(g)}
 const P=dishBy(K,me,foe,pan,1.4);steam(K,P,3);eat(K,me,1.5);K.at(.8,()=>healGlow(K,me,0xffd8a0,0,.5,.3))};
// Elixir of Immortality (Hell's Paradise): the Tan, the elixir of Shinsenkyo: a golden pill that is half poison: the
// hero swallows it, sickly purple veins spread then a green regrowth glow takes over (poison + regen)
MV.tao_elixir=(K,me,foe)=>{hold(K,me,1.7);const pl=egg(K,.05,0xe0b040,0,0,0);pl.material=K.BM(0xf0c850,1);inHand(K,me,pl,.55);K.pose(me,{aR:-1.0,aRz:-.2,aRf:-1.3},.5);K.at(.45,()=>K.pose(me,{aR:-1.5,aRz:-.4,aRf:-2.2,look:.2},.3));
 K.at(.75,()=>{K.pose(me,{crouch:.35,lean:.35,aR:-.6,aRz:-.5,aRf:-1.8,aL:-.4,look:-.3},.5);const c=K.chest(me);for(let i=0;i<6;i++){const v=fxBox(K,.03,.03,.4,0x8a2a9a,.9);v.position.copy(c).add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.5,.15));v.rotation.set(Math.random()*3,0,Math.random()*3);K.add(v,(e)=>{v.material.opacity=.9*(1-e.t/.5);return e.t<.5})}});
 K.at(1.25,()=>{healGlow(K,me,0x7affa0,0,.5,.4);K.pose(me,REST,.3)});return 0};
// Black Powder Smoke (Dorohedoro): a sorcerer's black smoke, used here as a weapon: a thick black cloud puffs from
// the hero's palm over the enemy, choking and slowing them (poison + slow)
MV.black_powder=(K,me,foe)=>{hold(K,me,1.5);K.pose(me,{aR:-1.5,aRz:-.1,aRf:-.1,look:.05},1.2);const d=dirTo(me,foe);
 for(let i=0;i<12;i++)K.at(.2+i*.05,()=>{const h=K.hand(me,'aR');const s=egg(K,.12,0x141416,h.x,h.y,h.z);s.material=K.BM(0x18181c,.75);s.material.depthWrite=false;const tg=K.chest(foe).add(K.V((Math.random()-.5)*.5,(Math.random()-.4)*.6,(Math.random()-.5)*.5));K.add(s,(e)=>{const k=ease(clamp01(e.t/.5));s.position.copy(h).lerp(tg,k);s.scale.setScalar(1+e.t*2.5);s.material.opacity=.75*(1-clamp01((e.t-.6)/.5));return e.t<1.1})});
 K.at(.7,()=>K.pose(foe,{lean:.2,crouch:.2,aR:-1.2,aRz:-.5,aRf:-2.0,look:-.3},.7));return .7};
// Curse of the Abyss (Made in Abyss): the strain of ascending: the curse's invisible force field shown as rising pale
// lines; it twists the hero (nausea, a nosebleed: self damage) and the same strain is turned on the enemy (poison)
MV.abyss_curse=(K,me,foe)=>{hold(K,me,1.6);for(const f of [me,foe]){const p=f.pos.clone();for(let i=0;i<10;i++)K.at(.1+i*.08,()=>{const l=fxBox(K,.015,.015,.7,0xe0e8ff,.6);l.position.copy(p).add(K.V((Math.random()-.5)*.7,.2,(Math.random()-.5)*.7));l.rotation.x=Math.PI/2;K.add(l,(e)=>{l.position.y+=e.dt*2.2;l.material.opacity=.6*(1-e.t/.6);return e.t<.6})})}
 K.at(.5,()=>{K.pose(me,{crouch:.25,lean:.3,aR:-.9,aRz:-.4,aRf:-1.9,look:-.25},.7);K.pose(foe,{crouch:.3,lean:.35,aR:-.6,aRz:.4,aL:-.6,aLz:-.4,look:-.3},.8);spray(K,K.chest(foe).add(K.V(0,.4,0)),0x9a1020,.4);spray(K,K.chest(me).add(K.V(0,.4,0)),0x9a1020,.25)});K.at(1.3,()=>K.pose(me,REST,.3));return .5};
// Nital Revival Fluid (Dr. Stone): Senku's nitric acid and alcohol mix in a glass flask: poured over the petrified
// crack lines, which crumble away as fresh skin shows through (heal, repairs first)
MV.revival_fluid=(K,me,foe)=>{hold(K,me,1.6);const fl=K.group(egg(K,.06,0xe8f0f8,0,0,0,1,1.1,1),K.cyl(.02,.025,.09,0xe8f0f8,0,.09,0,8));fl.children.forEach(m=>{m.material=K.BM(0xe0f0ff,.6)});fl.add(egg(K,.05,0xf0f4c0,0,-.01,0,.95,.8,.95));inHand(K,me,fl,1.1);K.pose(me,{aR:-2.7,aRz:-.35,aRf:-.35,look:.3},.9);
 for(let i=0;i<10;i++)K.at(.3+i*.05,()=>{const h=K.hand(me,'aR');const dr=egg(K,.025,0xf0f4c0,h.x,h.y,h.z);dr.material=K.BM(0xf4f8d0,.85);const v=K.V(0,0,0);K.add(dr,(e)=>{v.y-=9*e.dt;dr.position.addScaledVector(v,e.dt);return dr.position.y>.6&&e.t<.6})});
 K.at(.6,()=>{const c=K.chest(me);for(let i=0;i<8;i++){const ck=K.box(.12,.02,.01,0x9a9a90,0,0,0);ck.position.copy(c).add(K.V((Math.random()-.5)*.4,(Math.random()-.3)*.9,.16));ck.rotation.z=Math.random()*3;K.add(ck,(e)=>{ck.position.y-=e.dt*.6;ck.material.opacity=1;return e.t<.5})}healGlow(K,me,0xf0f8ff,0,.7,.4)});K.at(1.3,()=>K.pose(me,REST,.3));return 0};
// Clow Card: The Windy (Cardcaptor Sakura): the Clow magic circle (sun and moon) opens under the hero, the card floats up
// and spins, the sealing wand strikes it and the Windy, a woman of wind with streaming hair, flies out and winds round
// the enemy, binding them (slow), then a breeze lifts the hero's side (haste)
MV.clow_windy=(K,me,foe)=>{hold(K,me,2.0);const d=dirTo(me,foe);const [cr,cf]=camAxes(K);const wand=K.group(K.cyl(.012,.012,.45,0xf8c0d0,0,.22,0,6),egg(K,.05,0xf8d040,0,.47,0,1,1,.6));for(const sd of [-1,1])wand.add(egg(K,.05,0xffffff,sd*.06,.47,0,1.2,.5,.2));wand.scale.setScalar(1.6);inHand(K,me,wand,1.8);wand.rotation.x=Math.PI/2;
 const ci=K.group();const fl=(m,o)=>{m.material=K.BM(0xffd25a,o);m.material.depthWrite=false;m.material.side=K.T.DoubleSide;return m};ci.add(fl(new K.T.Mesh(new K.T.RingGeometry(.86,.92,40)),.8),fl(new K.T.Mesh(new K.T.RingGeometry(.6,.64,40)),.8),fl(new K.T.Mesh(new K.T.CircleGeometry(.2,20)),.75));
 const mo=fl(new K.T.Mesh(new K.T.RingGeometry(.1,.2,20,1,0,Math.PI)),.8);mo.position.set(.4,0,0);ci.add(mo);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const t=fl(new K.T.Mesh(new K.T.PlaneGeometry(.05,.2)),.8);t.position.set(Math.cos(a)*.75,Math.sin(a)*.75,0);t.rotation.z=a+Math.PI/2;ci.add(t)}
 prop(K,ci,1.9,(e,o)=>{o.position.copy(me.pos).setY(.03);o.rotation.set(-Math.PI/2,0,e.t*.8);o.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.3))));fade(o,1-clamp01((e.t-1.6)/.3))});
 const card=K.group();card.add(glow(K.box(.42,.64,.012,0xe8b040),0xe8b040),glow(K.box(.36,.58,.014,0xc0303a),0xc0303a),glow(new K.T.Mesh(new K.T.RingGeometry(.09,.13,20),K.M(0xffd25a)),0xffd25a));card.children[2].position.z=.01;card.scale.setScalar(1.5);
 const CP=me.pos.clone().addScaledVector(cr,.6).addScaledVector(cf,.35).addScaledVector(d,.2).setY(1.5);
 K.pose(me,{aR:-1.6,aRz:-.3,aRf:-.4,look:.1},.5);K.at(.5,()=>K.pose(me,{aR:-2.3,aRz:.2,aRf:-.2,look:.15},.25));K.at(.75,()=>K.pose(me,{aR:-1.2,aRz:-.4,aRf:-.1,lean:.2,look:.1},.9));
 prop(K,card,1.0,(e,o)=>{const cm=S3._st&&S3._st().cam;if(cm)o.quaternion.copy(cm.quaternion);o.rotateY(e.t<.75?e.t*9:0);o.position.copy(CP).setY(1.1+.4*ease(clamp01(e.t/.4)));o.scale.setScalar(Math.max(.01,1.5*ease(clamp01(e.t/.25))));fade(o,1-clamp01((e.t-.8)/.2))});
 K.at(.8,()=>{K.ring(CP,0xfff4c0,.6,.05,.3);const sp=K.group();const W=(m,o)=>{m.material=K.BM(0xdff6ff,o);m.material.depthWrite=false;return m};sp.add(W(egg(K,.11,0,0,1.0,0,1,1.15,1),.75),W(K.cone(.2,.6,0,0,.6,0,8),.5));const hair=[];for(let i=0;i<4;i++){const h=W(K.box(.06,.025,.7,0,(i-1.5)*.06,1.02,-.4),.55);sp.add(h);hair.push(h)}
  const a0=CP.clone().setY(.4);K.add(sp,(e)=>{const k=clamp01(e.t/.4),c=foe.pos.clone();if(k<1){sp.position.copy(a0).lerp(c,ease(k))}else{const a=(e.t-.4)*7;sp.position.copy(c).add(K.V(Math.cos(a)*.55,.1+(e.t-.4)*.3,Math.sin(a)*.55))}sp.lookAt(sp.position.clone().add(k<1?d:K.V(-Math.sin((e.t-.4)*7),0,Math.cos((e.t-.4)*7))));hair.forEach((h,i)=>h.rotation.x=Math.sin(e.t*12+i)*.25);sp.traverse(m=>{if(m.material)m.material.opacity=Math.min(m.material.opacity,.75*(1-clamp01((e.t-1.0)/.25)))});return e.t<1.25});
  for(let i=0;i<4;i++){const r=new K.T.Mesh(new K.T.TorusGeometry(.5+i*.05,.035,4,24,Math.PI*1.4),K.BM(0xe8f8ff,.55));r.material.depthWrite=false;K.add(r,(e)=>{if(e.t<.4){r.visible=false;return true}r.visible=true;r.position.copy(foe.pos).setY(.4+i*.35);r.rotation.x=Math.PI/2;r.rotation.z=e.t*6+i;r.material.opacity=.55*(1-clamp01((e.t-1.0)/.25));return e.t<1.25})}
  K.at(.45,()=>K.pose(foe,{aR:-.15,aRz:.05,aL:-.15,aLz:-.05,lean:-.05,look:.1},.8))});
 K.at(1.4,()=>{for(let i=0;i<3;i++){const r=new K.T.Mesh(new K.T.TorusGeometry(.45,.03,4,24,Math.PI*1.2),K.BM(0xc8ffd8,.6));r.material.depthWrite=false;K.add(r,(e)=>{r.position.copy(me.pos).setY(.3+i*.4+e.t*.4);r.rotation.x=Math.PI/2;r.rotation.z=-e.t*8-i*2;r.material.opacity=.6*(1-e.t/.45);return e.t<.45})}K.pose(me,REST,.3)});return .9};
// Moon Tiara Action (Sailor Moon): Usagi pulls off her tiara, it lights into a spinning golden disc and is thrown,
// curving into the enemy (more if they are slowed)
MV.moon_tiara=(K,me,foe)=>{hold(K,me,1.4);K.pose(me,{aR:-2.2,aRz:-.5,aRf:-1.8,look:.15},.4);K.at(.4,()=>K.pose(me,{aR:-1.3,aRz:.5,aRf:-.1,twist:-.4,lean:.25},.6));const d=dirTo(me,foe),sd=sideOf(d);
 const disc=new K.T.Mesh(new K.T.TorusGeometry(.2,.04,5,24),K.BM(0xffe070,1));disc.add(egg(K,.04,0xff3a6a,0,.0,0,1,1,.4));let s0=null;
 prop(K,disc,1.0,(e)=>{if(e.t<.4){disc.position.copy(me.b&&me.b.head?(()=>{const v=K.V(0,.25,.12);me.b.head.localToWorld(v);return v})():K.chest(me));disc.rotation.set(Math.PI/2,0,0);disc.scale.setScalar(.6);return}if(!s0)s0=disc.position.clone();const k=clamp01((e.t-.4)/.35);disc.scale.setScalar(1.3);disc.position.copy(s0).lerp(K.chest(foe),k).addScaledVector(sd,Math.sin(k*Math.PI)*.8);disc.rotation.x=Math.PI/2;disc.rotation.z+=e.dt*25;if(k>=1)disc.visible=false});
 K.at(.75,()=>{const c=K.chest(foe);K.impact(.06,1.6);K.ring(c,0xffe070,.6,.08,.25);burst(K,c,0xfff0a0,8,2,.35);K.knock(foe,.2,0)});return .75};
// ???% (Mob Psycho 100): Mob's emotions overflow to 100%: the counter becomes ???: he goes still, white light pours
// from him, the ground lifts in floating slabs round him and a pillar of psychic force crushes the enemy
MV.mob_hundred=(K,me,foe)=>{hold(K,me,2.4);K.pose(me,{aR:-.15,aRz:.25,aL:-.15,aLz:-.25,look:0,lean:0},2.0);const P=me.pos.clone().setY(0);const C=foe.pos.clone().setY(0);
 const aura=shell(K,0xffffff,0);aura.position.copy(P);K.add(aura,(e)=>{aura.position.copy(me.pos);aura.position.y=1;aura.scale.set(.55,1.1,.55).multiplyScalar(1+Math.sin(e.t*10)*.04);aura.material.opacity=.4*Math.sin(Math.PI*clamp01(e.t/2.2));return e.t<2.2});
 const slabs=[];for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const s=K.box(.35+Math.random()*.2,.12,.3,0x7a6a5a,0,0,0);s.position.copy(P).add(K.V(Math.sin(a)*1.1,0,Math.cos(a)*1.1));slabs.push(s);K.add(s,(e)=>{const up=ease(clamp01((e.t-.2-i*.04)/.5)),dn=clamp01((e.t-1.9)/.3);s.position.y=up*(1.1+Math.sin(e.t*2+i)*.15)*(1-dn);s.rotation.set(e.t*(.5+i*.1),e.t*.3,0);return e.t<2.2})}
 K.at(1.1,()=>{K.impact(.3,4.5);const col=K.cyl(.9,.9,6,0xffffff,0,0,0,24);col.material=K.BM(0xf8f8ff,.8);col.material.depthWrite=false;col.position.copy(C).setY(3);K.add(col,(e)=>{col.scale.set(1+e.t*.8,1,1+e.t*.8);col.material.opacity=.8*(1-e.t/.5);return e.t<.5});
  S3.fin&&S3.fin.crater&&S3.fin.crater(K,C,1.3,0x3a3028,[0x5a4a3e,0x4a3e34,0x6a5a4c],1,.2);K.dust(C,14,1.3,0x8a7a68,1.2);spray(K,K.chest(foe),0x9a1020,1.4);K.knock(foe,.5,.25)});K.at(2.2,()=>K.pose(me,REST,.3));return 1.1};
// Unlimited Blade Works (Fate): "I am the bone of my sword": the Reality Marble: a burning ring sweeps out over the
// ground and swords rise from it; the hero arms themselves from the field (empower weapons + haste)
MV.blade_works=(K,me,foe)=>{hold(K,me,2.0);K.pose(me,{aR:-1.5,aRz:-.2,aRf:-.1,aL:-.2,look:.1},1.7);const P=me.pos.clone().setY(0);
 K.at(.15,()=>{const r=new K.T.Mesh(new K.T.RingGeometry(.2,.35,40),K.BM(0xff8a30,.9));r.material.side=K.T.DoubleSide;r.material.depthWrite=false;r.rotation.x=-Math.PI/2;r.position.copy(P).setY(.04);K.add(r,(e)=>{const k=ease(clamp01(e.t/.5));r.scale.setScalar(1+k*9);r.material.opacity=.9*(1-clamp01((e.t-.4)/.3));return e.t<.7})});
 for(let i=0;i<14;i++){const a=i*2.4,rr=.9+(i%5)*.45;const sw=K.group(K.box(.035,.06,.8,0xc8ccd8,0,0,.4),K.box(.14,.03,.03,0x8a6a3a,0,0,-.02),K.box(.03,.035,.16,0x3a2a1a,0,0,-.12));sw.rotation.x=-Math.PI/2+(Math.random()-.5)*.4;sw.rotation.z=(Math.random()-.5)*.4;
  sw.position.copy(P).add(K.V(Math.sin(a)*rr,-.8,Math.cos(a)*rr));K.add(sw,(e)=>{const up=ease(clamp01((e.t-.3-i*.03)/.25)),dn=clamp01((e.t-1.7)/.3);sw.position.y=-.8+.75*up-.8*dn;return e.t<2.0})}
 K.at(.6,()=>K.lamp(0xff8a30,(e)=>e.t<1.2&&[P.clone().setY(1),.6*(1-e.t/1.2)],2));K.at(1.8,()=>K.pose(me,REST,.3));return 0};
// A.T. Field (Evangelion): the Absolute Terror Field: an orange octagonal barrier flashes into being in front of the
// hero in rings of hexagonal light (stronger while already shielded)
MV.at_field=(K,me,foe)=>{hold(K,me,1.4);K.pose(me,{aR:-1.4,aRz:-.3,aRf:-.2,aL:-1.4,aLz:.3,aLf:-.2,crouch:.15},1.1);const d=dirTo(me,foe);
 for(let i=0;i<4;i++)K.at(.12+i*.07,()=>{const o=new K.T.Mesh(new K.T.RingGeometry(.3+i*.32,.36+i*.32,8),K.BM(0xffa040,.9));o.material.side=K.T.DoubleSide;o.material.depthWrite=false;o.position.copy(me.pos).addScaledVector(d,.7).setY(1.1);o.lookAt(o.position.clone().add(d));o.rotation.z=Math.PI/8;K.add(o,(e)=>{o.material.opacity=.9*(1-e.t/.6);o.scale.setScalar(1+e.t*.15);return e.t<.6})});
 K.at(.1,()=>K.impact(.05,1.3));K.at(1.2,()=>K.pose(me,REST,.3));return 0};

// ---------- batch 5 ----------
// Thermoptic Camouflage (Ghost in the Shell): the Major's optical camo: a shimmer ripples down the hero and they turn
// glassy and near-invisible, an outline of refracted light walking where they stand (dodge)
MV.thermoptic=(K,me,foe)=>{hold(K,me,1.8);K.pose(me,{crouch:.15,aR:-.3,aL:-.3},1.4);const h=me.h||1.8;const band=new K.T.Mesh(new K.T.CylinderGeometry(.42,.42,.06,20,1,true),K.BM(0xc8f0ff,.8));band.material.side=K.T.DoubleSide;band.material.depthWrite=false;
 K.add(band,(e)=>{band.position.copy(me.pos).setY(h*(1-clamp01(e.t/.4)));band.material.opacity=.8*(1-clamp01((e.t-.35)/.1));return e.t<.45});
 K.add(K.group(),(e)=>{const v=e.t<.4?1-.85*e.t/.4:e.t<1.3?.15+.05*Math.sin(e.t*30):.15+.85*clamp01((e.t-1.3)/.4);fade(me.o,v);if(e.t>=1.7){fade(me.o,1);return false}return true});return 0};
// Humanoid Typhoon's Red Coat (Trigun): Vash's long red coat flares in the wind: he sidesteps a strike with a flick of
// the coattails (no crit), the coat wraps round as a guard and a gust follows (shield + slow)
MV.typhoon_coat=(K,me,foe)=>{hold(K,me,1.6);const h=me.h||1.8;const coat=K.group();for(const sd of [-1,1]){const hg=K.group();hg.position.set(sd*.14,h*.69,-.24);hg.add(K.box(.26,h*.62,.03,0xc81a1a,0,-h*.31,0));hg.rotation.x=-.15;coat.add(hg)}coat.add(K.box(.5,h*.3,.04,0xc81a1a,0,h*.6,-.26),K.box(.18,.05,.06,0xc8c8d0,0,h*.48,-.28));
 prop(K,coat,1.5,(e,o)=>{o.position.copy(me.pos).setY(0);o.rotation.y=me.o.rotation.y;o.children[0].rotation.x=-.15-Math.max(0,Math.sin(e.t*7))*.6;o.children[1].rotation.x=-.15-Math.max(0,Math.sin(e.t*7+.6))*.6;o.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.2))));fade(o,1-clamp01((e.t-1.2)/.3))});
 const a=me.pos.clone(),d=dirTo(me,foe),sd=sideOf(d);K.add(K.group(),(e)=>{const k=Math.sin(Math.PI*clamp01((e.t-.2)/.6));me.pos.copy(a).addScaledVector(sd,.5*k);return e.t<.85});K.pose(me,{twist:.6,lean:-.1,aR:-.4,aRz:.6,aL:-.4,aLz:-.6},.8);
 K.at(.5,()=>{K.dust(me.pos.clone().setY(0),6,.5,0x9a8a7a,.8);K.ring(K.chest(foe),0xffffff,.5,.05,.3);K.pose(foe,{lean:-.15,look:.2},.6)});K.at(1.3,()=>K.pose(me,REST,.3));return .5};
// Robe of the Fire-Rat (Inuyasha): Inuyasha's red robe woven from fire-rat fur: he holds a sleeve up and flame and
// blows break harmlessly on it; it guards best against afflictions (shield)
MV.fire_rat_robe=(K,me,foe)=>{hold(K,me,1.5);K.pose(me,{aL:-1.6,aLz:.5,aLf:-1.5,aR:-.5,aRz:-.4,crouch:.2,lean:.1},1.2);const d=dirTo(me,foe);const sl=K.box(.55,.7,.04,0xb81818,0,0,0);sl.material=K.M(0xb81818).clone();
 prop(K,sl,1.3,(e,o)=>{o.position.copy(me.pos).addScaledVector(d,.45).setY(1.2);o.lookAt(o.position.clone().add(d));o.rotation.z=Math.sin(e.t*8)*.06;o.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.2))));fade(o,1-clamp01((e.t-1.0)/.3))});
 K.at(.4,()=>{const p=me.pos.clone().addScaledVector(d,.55).setY(1.2);for(let i=0;i<3;i++){const f=S3.tj.flameBody(K,.18,.45);f.position.copy(p).add(K.V((i-1)*.2,-.2,0));f.scale.setScalar(.01);K.add(f,(e)=>{f.userData.flick(e.t);f.scale.setScalar(Math.max(.01,Math.sin(Math.PI*clamp01(e.t/.45))));return e.t<.45})}K.impact(.04,1.0)});K.at(1.3,()=>K.pose(me,REST,.3));return 0};
// Sandevistan (Cyberpunk: Edgerunners): David's spine implant: the world slows; the hero moves through it leaving a
// trail of coloured afterimages (green, then magenta), and the strain shows (haste + self damage)
MV.sandevistan=(K,me,foe)=>{hold(K,me,1.8);const a=me.pos.clone(),d=dirTo(me,foe),sd=sideOf(d);const ghosts=[];
 K.add(K.group(),(e)=>{const k=Math.sin(Math.PI*clamp01((e.t-.2)/1.2));me.pos.copy(a).addScaledVector(sd,.9*k).addScaledVector(d,.4*Math.sin(e.t*3));if(e.t>.2&&e.t<1.4&&e.t%.08<e.dt){const g=new K.T.Mesh(new K.T.BoxGeometry(.4,(me.h||1.8)*.95,.25),K.BM(ghosts.length%2?0xff3ad0:0x3affa0,.45));g.material.depthWrite=false;g.position.copy(me.pos).setY((me.h||1.8)*.48);g.rotation.y=me.o.rotation.y;ghosts.push(g);K.add(g,(q)=>{g.material.opacity=.45*(1-q.t/.4);return q.t<.4})}return e.t<1.45});
 K.pose(me,{crouch:.3,lean:.3,aR:-.8,aRz:.4,aL:-.8,aLz:-.4},1.4);K.at(1.4,()=>{spray(K,K.chest(me).add(K.V(0,.45,0)),0x9a1020,.25);K.pose(me,REST,.3)});return 0};
// Subaru's Tracksuit (Re:Zero): Subaru's grey-and-orange tracksuit jacket, the one he arrived in: zipped up tight
// (shield); if he is low, it's the jacket he gets back up in (heal)
MV.subaru_tracksuit=(K,me,foe)=>{hold(K,me,1.3);const h=me.h||1.8;const jk=K.group(K.box(.48,h*.3,.3,0x5a5a62,0,h*.62,0),K.box(.05,h*.3,.31,0xf08a2a,.16,h*.62,0),K.box(.05,h*.3,.31,0xf08a2a,-.16,h*.62,0),K.box(.02,h*.28,.32,0xd8d8d8,0,h*.62,0));
 prop(K,jk,1.2,(e,o)=>{o.position.copy(me.pos).setY(0);o.rotation.y=me.o.rotation.y;o.scale.set(1.05,Math.max(.01,ease(clamp01(e.t/.3))),1.05);fade(o,1-clamp01((e.t-.9)/.3))});K.pose(me,{aR:-.9,aRz:-.6,aRf:-1.6,look:-.2},.8);K.at(.5,()=>healGlow(K,me,0xffb060,0,.5,.3));return 0};
// Umbilical Cable (Evangelion): the Eva's power cable: a thick black-and-white cable plugs into the hero's back with a
// clunk and power surges down it into the item beside them (charge + haste right)
S3.sai.legacyUmbilicalCable=(K,me,foe)=>{hold(K,me,1.4);const d=dirTo(me,foe),sd=sideOf(d);const n=20,seg=[];const g=K.group();for(let i=0;i<n;i++){const s=K.cyl(.05,.05,.16,i%3?0x1a1a1e:0xe8e8e8,0,0,0,8);g.add(s);seg.push(s)}
 prop(K,g,1.3,(e)=>{const b=me.pos.clone().addScaledVector(d,-.2).setY(1.25),src=me.pos.clone().addScaledVector(d,-2.4).addScaledVector(sd,1.4).setY(0),k=ease(clamp01(e.t/.3));for(let i=0;i<n;i++){const u=i/(n-1);const p=src.clone().lerp(b,u*k+(1-k)*0);p.y=src.y+(b.y-src.y)*u*k+Math.sin(u*Math.PI)*.3;seg[i].position.copy(p);if(i)seg[i].lookAt(seg[i-1].position);seg[i].rotateX(Math.PI/2)}fade(g,1-clamp01((e.t-1.0)/.3))});
 K.at(.35,()=>{K.impact(.04,1.0);for(let i=0;i<5;i++)K.at(i*.08,()=>{const s=egg(K,.06,0x9ae0ff,0,0,0);s.material=K.BM(0xb8f0ff,1);const src=me.pos.clone().addScaledVector(d,-2.4).addScaledVector(sd,1.4).setY(0),b=me.pos.clone().addScaledVector(d,-.2).setY(1.25);K.add(s,(e)=>{const k=clamp01(e.t/.3);s.position.copy(src).lerp(b,k);s.position.y+=Math.sin(k*Math.PI)*.3;return k<1})});K.at(.45,()=>healGlow(K,me,0x9ae0ff,0,.4,.3))});return 0};
// Stun-Gun Wristwatch (Detective Conan): Conan flips up the watch's sight and fires a tranquilliser needle: a tiny glint
// across the gap, the enemy's knees buckle and they freeze in a daze (freeze, no crit)
MV.stun_watch=(K,me,foe)=>{hold(K,me,1.4);const w=K.group(K.cyl(.04,.04,.025,0xd0d0d8,0,0,0,12),K.box(.05,.01,.035,0x3a3a40,0,.02,0));w.scale.setScalar(2.4);inHand(K,me,w,1.2,'aL');K.pose(me,{aL:-1.55,aLz:.1,aLf:-.4,aR:-1.1,aRz:-.3,aRf:-1.4,look:.05},1.0);
 K.at(.4,()=>{const s0=K.hand(me,'aL'),tg=K.chest(foe).add(K.V(0,.3,0));const nd=fxBox(K,.03,.03,.3,0xf0f0ff,1);K.add(nd,(e)=>{const k=clamp01(e.t/.12);nd.position.copy(s0).lerp(tg,k);nd.lookAt(tg);return k<1});K.at(.12,()=>{K.ring(tg,0xffffff,.45,.05,.3);for(let i=0;i<3;i++){const st=egg(K,.07,0xfff6a0,0,0,0);st.material=K.BM(0xfff6a0,1);const hd=K.chest(foe).add(K.V(0,.75,0));K.add(st,(e)=>{const a=e.t*5+i*2.09;st.position.copy(hd).add(K.V(Math.cos(a)*.3,0,Math.sin(a)*.3));return e.t<1.0})}K.pose(foe,{crouch:.35,lean:.25,aR:-.1,aL:-.1,look:-.35},.9)})});return .52};
// White Whistle (Made in Abyss): the white whistle of a legendary delver, carved from a relic: it's blown, a clear
// note rings out in pale rings, and the hero steadies (regen)
MV.white_whistle=(K,me,foe)=>{hold(K,me,1.4);const wh=K.group(K.cyl(.02,.025,.16,0xf4f4ee,0,0,0,8),egg(K,.03,0xf4f4ee,0,-.09,0,1,1,1));wh.scale.setScalar(2.2);inHand(K,me,wh,1.0);K.pose(me,{aR:-1.5,aRz:-.4,aRf:-2.3,look:.15},.9);
 for(let i=0;i<4;i++)K.at(.35+i*.12,()=>{const p=me.b&&me.b.head?(()=>{const v=K.V(0,.08,.18);me.b.head.localToWorld(v);return v})():K.chest(me);K.ring(p,0xf8f8ff,.6+i*.3,.06,.6)});K.at(.7,()=>healGlow(K,me,0xf8f8ff,0,.5,.3));return 0};
// Millennium Eye (Yu-Gi-Oh!): Pegasus's golden eye with the Eye of Wdjat: it glows and reads the enemy's mind: a
// golden Wdjat flashes over them and their guard peels away (strip shield + slow)
MV.millennium_eye=(K,me,foe)=>{hold(K,me,1.5);K.pose(me,{look:.1,aR:-.3,aRz:-.3},1.2);const H=me.b&&me.b.head;let ey=null;if(H){ey=K.group(egg(K,.04,0xe8c040,0,0,0,1,1,.4),egg(K,.02,0x2a2a2a,0,0,.015,1,1,.4));ey.children[0].material=K.BM(0xffd040,1);ey.scale.setScalar(1.8);ey.position.set(.05,.18,.14);H.add(ey);K.at(1.3,()=>ey.parent&&ey.parent.remove(ey))}
 K.at(.4,()=>{const [ecr,ecf]=camAxes(K);const p=K.chest(foe).add(K.V(0,1.15,0)).addScaledVector(ecf,.45);const w=K.group();const mk=(m)=>{m.material=K.BM(0xffd040,.9);m.material.depthWrite=false;m.material.side=K.T.DoubleSide;return m};w.add(mk(new K.T.Mesh(new K.T.RingGeometry(.12,.16,20))),mk(new K.T.Mesh(new K.T.CircleGeometry(.07,16))));
  const brow=mk(new K.T.Mesh(new K.T.PlaneGeometry(.5,.04)));brow.position.y=.22;w.add(brow);const tear=mk(new K.T.Mesh(new K.T.PlaneGeometry(.04,.25)));tear.position.set(.02,-.25,0);w.add(tear);w.position.copy(p);
  K.add(w,(e)=>{const cm=S3._st&&S3._st().cam;if(cm)w.quaternion.copy(cm.quaternion);w.scale.setScalar(3.0*ease(clamp01(e.t/.2)));w.traverse(m=>{if(m.material)m.material.opacity=.9*(1-clamp01((e.t-.7)/.3))});return e.t<1.0});K.ring(K.chest(foe),0xffd040,.6,.05,.3);K.pose(foe,{look:.2,lean:-.1},.6)});return .4};
// Avalon (Fate): Saber's scabbard, the golden-blue sheath of Excalibur: it rises beside the hero, unfolds into a ward
// of countless gleaming plates and heals every wound (heal + shield + regen)
MV.avalon=(K,me,foe)=>{hold(K,me,1.9);const d=dirTo(me,foe);const sc=K.group(K.box(.11,.9,.06,0x2a4ab0,0,0,0),K.box(.12,.06,.07,0xe8c040,0,.3,0),K.box(.12,.06,.07,0xe8c040,0,-.1,0),K.box(.12,.06,.07,0xe8c040,0,-.38,0));
 const P=me.pos.clone().addScaledVector(d,.5).setY(1.0);prop(K,sc,1.8,(e,o)=>{o.position.copy(P).setY(.8+.2*ease(clamp01(e.t/.3)));o.rotation.y=e.t*.8;fade(o,1-clamp01((e.t-1.5)/.3))});
 K.at(.5,()=>{const pl=[];for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const p=new K.T.Mesh(new K.T.PlaneGeometry(.3,.45),K.BM(i%2?0xffe8a0:0xa0c8ff,.6));p.material.side=K.T.DoubleSide;p.material.depthWrite=false;pl.push(p);K.add(p,(e)=>{const k=ease(clamp01(e.t/.3));p.position.copy(me.pos).add(K.V(Math.sin(a+e.t)*.9*k,1+Math.sin(i)*.4,Math.cos(a+e.t)*.9*k));p.lookAt(me.pos.clone().setY(1));p.material.opacity=.6*(1-clamp01((e.t-.9)/.3));return e.t<1.2})}healGlow(K,me,0xffe8a0,0,.9,.5)});K.pose(me,{aR:-.4,aRz:.3,aL:-.4,aLz:-.3,look:.1},1.6);return 0};
// Jericho 941 (Cowboy Bebop): Spike's pistol: two quick shots from the hip, muzzle flashes, the second aimed when the
// enemy staggers (more against a weakened enemy). The pistol is built barrel along +z, grip down; turned a quarter about x
// so in the hand the barrel runs out along the forearm and the grip hangs down (the owner 12-20: "jericho 941 looks upside down")
MV.jericho=(K,me,foe)=>{hold(K,me,1.2);const gun=K.group(K.box(.04,.08,.2,0x2a2a2e,0,0,.08),K.box(.035,.1,.05,0x3a2a1a,0,-.06,-.01));gun.scale.setScalar(1.7);gun.rotation.x=Math.PI/2;inHand(K,me,gun,1.1);K.pose(me,{aR:-1.55,aRz:-.05,aRf:0,twist:-.2,look:.05},.9);
 for(const t of [.3,.55])K.at(t,()=>{const h=K.hand(me,'aR').addScaledVector(dirTo(me,foe),.25);const fl=egg(K,.16,0xffd070,h.x,h.y,h.z,1.6,1,1);fl.material=K.BM(0xffe090,1);K.add(fl,(e)=>{fl.scale.setScalar(1-e.t/.08);return e.t<.08});const tg=K.chest(foe);const tr=fxBox(K,.03,.03,h.distanceTo(tg),0xfff0b0,.8);tr.position.copy(h).lerp(tg,.5);tr.lookAt(tg);K.add(tr,(e)=>{tr.material.opacity=.8*(1-e.t/.07);return e.t<.07});K.impact(.03,1.0);spray(K,tg,0x9a1020,.4);K.knock(foe,.08,0)});return .3};
// Tessaiga: Wind Scar (Inuyasha): Inuyasha's fang-sword transforms into its huge fanged blade; he finds the seam where
// the winds clash and swings: five rending claws of yellow light tear along the ground through the enemy
MV.wind_scar=(K,me,foe)=>{hold(K,me,2.0);const d=dirTo(me,foe),sd=sideOf(d);const ts=K.group(K.box(.07,.24,1.1,0xe8e8e0,0,0,.65),K.box(.06,.08,.4,0xd8c890,0,-.1,.95),K.box(.03,.05,.22,0x8a2a2a,0,0,0),egg(K,.08,0xf4f0e0,0,0,.1,1.3,1.6,.6));inHand(K,me,ts,1.9);
 swing(K,me,[[0,REST],[.4,{aR:-2.9,aRz:.2,aRf:-.5,aL:-2.7,aLz:-.2,aLf:-.6,lean:-.2,crouch:.1}],[.7,{aR:-1.0,aRz:0,aRf:-.1,aL:-1.0,aLf:-.2,lean:.45,crouch:.35},'snap'],[1.8,REST]],{rate:20});
 K.at(.7,()=>{K.impact(.2,3.6);const s0=me.pos.clone().addScaledVector(d,.8);for(let j=-2;j<=2;j++){const tr=fxBox(K,.12,.04,.4,0xfff080,.95);tr.material=K.BM(0xfff4a0,.95);K.add(tr,(e)=>{const k=clamp01(e.t/.4);const p=s0.clone().addScaledVector(d,k*3.4).addScaledVector(sd,j*.22*(1+k));p.y=.2+Math.sin(k*Math.PI)*.4+j*.05;tr.position.copy(p);tr.lookAt(p.clone().add(d));tr.scale.set(1+k,1+k*3,1+k*4);tr.material.opacity=.95*(1-clamp01((e.t-.35)/.2));return e.t<.55})}
  S3.fin&&S3.fin.cracks&&0;K.dust(foe.pos.clone().setY(0),12,1.0,0x8a7a68,1.0)});K.at(.92,()=>{spray(K,K.chest(foe),0x9a1020,1.6);K.knock(foe,.6,.2)});return .92};

// ---------- batch 6 ----------
// Gravity Training Room (Dragon Ball): Capsule Corp's gravity chamber at 100x: the air presses down in heavy rings,
// the hero sinks into a straining crouch, the floor cracks, and their weapons come out charged
MV.gravity_room=(K,me,foe)=>{hold(K,me,1.6);K.pose(me,{crouch:.55,lean:.3,aR:-.5,aRz:.6,aRf:-1.2,aL:-.5,aLz:-.6,aLf:-1.2,look:-.3},1.3);const P=me.pos.clone().setY(0);
 for(let i=0;i<5;i++)K.at(.05+i*.2,()=>{const r=new K.T.Mesh(new K.T.RingGeometry(.7,.8,32),K.BM(0xff4a3a,.6));r.material.side=K.T.DoubleSide;r.material.depthWrite=false;r.rotation.x=-Math.PI/2;K.add(r,(e)=>{r.position.copy(me.pos).setY(2.4-2.3*clamp01(e.t/.5));r.material.opacity=.6*(1-clamp01(e.t/.5));return e.t<.5})});
 K.at(.4,()=>{K.impact(.06,1.6);S3.fin&&S3.fin.cracks&&S3.fin.cracks(K,P,1.0);K.dust(P,8,.6,0x9a8a7a,.6)});K.at(1.3,()=>{K.pose(me,REST,.3);healGlow(K,me,0xff8a6a,0,.4,.25)});return 0};
// Spirit Gun (Yu Yu Hakusho): Yusuke's Rei Gun: finger pointed like a pistol, spirit energy gathers at the fingertip in a
// blue ball and fires as a beam-bullet that blasts the enemy (more when charged)
MV.spirit_gun=(K,me,foe)=>{hold(K,me,1.6);K.pose(me,{aR:-1.55,aRz:-.05,aRf:0,aL:-1.1,aLz:.5,aLf:-1.4,crouch:.15,look:.05},1.3);const ball=shell(K,0x6ac8ff,.9);
 K.add(ball,(e)=>{const h=K.hand(me,'aR').addScaledVector(dirTo(me,foe),.12);ball.position.copy(h);ball.scale.setScalar(.03+.14*ease(clamp01(e.t/.55)));return e.t<.6});K.at(.15,()=>K.lamp(0x6ac8ff,(e)=>e.t<.6&&[K.hand(me,'aR'),e.t/.6],1.0));
 K.at(.6,()=>{const s0=K.hand(me,'aR');const b=shell(K,0xbfe8ff,.95);b.add(shell(K,0x4ab0ff,.5));b.children[0].scale.setScalar(1.5);K.add(b,(e)=>{const k=clamp01(e.t/.18);b.position.copy(s0).lerp(K.chest(foe),k);b.scale.setScalar(.22);return k<1});K.pose(me,{aR:-1.75,lean:-.2},.3);
  K.at(.18,()=>{const c=K.chest(foe);K.impact(.18,3.4);const bl=shell(K,0x9ad8ff,.85);bl.position.copy(c);K.add(bl,(e)=>{bl.scale.setScalar(.3+e.t*3);bl.material.opacity=.85*(1-e.t/.4);return e.t<.4});burst(K,c,0xd8f4ff,12,3,.4);K.knock(foe,.6,.2)})});return .78};
// Bakudō #61: Six Rods Prison of Light (Bleach): the hero points; six blades of yellow light slam into the enemy's
// waist from all sides and pin them motionless (freeze + slow)
MV.six_rods=(K,me,foe)=>{hold(K,me,1.5);K.pose(me,{aR:-1.5,aRz:-.1,aRf:-.1,aL:-.6,aLz:.4,aLf:-1.6,look:.05},1.2);
 for(let i=0;i<6;i++)K.at(.3+i*.04,()=>{const a=i/6*Math.PI*2;const rod=K.box(.12,.4,.95,0xfff070,0,0,0);rod.material=K.BM(0xfff490,.9);K.add(rod,(e)=>{const c=foe.pos.clone().setY(.95),k=ease(clamp01(e.t/.12));const dir=K.V(Math.sin(a),0,Math.cos(a));rod.position.copy(c).addScaledVector(dir,1.6-1.1*k);rod.lookAt(c);rod.material.opacity=.9*(1-clamp01((e.t-.95)/.25));return e.t<1.2})});
 K.at(.42,()=>{K.impact(.08,1.8);K.pose(foe,{aR:-.1,aRz:.05,aL:-.1,aLz:-.05,lean:0,crouch:0,look:.15},1.0)});return .42};
// Flying Thunder God Kunai (Naruto): Minato's three-pronged marked kunai: thrown beside an ally, and the hero is
// instantly there in a yellow flash (haste adjacent)
MV.hiraishin=(K,me,foe)=>{hold(K,me,1.4);const d=dirTo(me,foe),sd=sideOf(d);const kn=K.group(K.box(.02,.04,.22,0xb0b4bc,0,0,.12),K.box(.02,.04,.16,0xb0b4bc,.06,0,.08),K.box(.02,.04,.16,0xb0b4bc,-.06,0,.08),K.box(.025,.03,.12,0x3a3a40,0,0,-.04),new K.T.Mesh(new K.T.TorusGeometry(.03,.01,4,8),K.M(0x3a3a40)));kn.children[1].rotation.y=.4;kn.children[2].rotation.y=-.4;kn.children[4].position.z=-.12;
 const tgt=me.pos.clone().addScaledVector(sd,1.4).addScaledVector(d,.2).setY(0);let s0=null;K.pose(me,{aR:-2.2,aRz:-.3,aRf:-1.5,twist:.3},.3);K.at(.3,()=>K.pose(me,{aR:-1.2,aRz:.6,aRf:-.1,twist:-.4},.4));
 prop(K,kn,1.4,(e)=>{if(e.t<.3){kn.position.copy(K.hand(me,'aR'));return}if(!s0)s0=kn.position.clone();const k=clamp01((e.t-.3)/.2);kn.position.copy(s0).lerp(tgt.clone().setY(.05),k);kn.position.y+=Math.sin(k*Math.PI)*.4;kn.lookAt(tgt.clone().setY(-1).addScaledVector(d,.4));if(k<1)kn.rotation.z+=e.dt*20});
 K.at(.65,()=>{const a=me.pos.clone();const fl=shell(K,0xfff070,.9);fl.position.copy(a).setY(1);K.add(fl,(e)=>{fl.scale.set(.5,1.1,.5).multiplyScalar(1+e.t*2);fl.material.opacity=.9*(1-e.t/.2);return e.t<.2});me.pos.copy(tgt.clone().addScaledVector(sd,-.3));const f2=shell(K,0xfff070,.9);f2.position.copy(me.pos).setY(1);K.add(f2,(e)=>{f2.scale.set(.5,1.1,.5).multiplyScalar(1.5-e.t*2);f2.material.opacity=.9*(1-e.t/.25);return e.t<.25})});
 K.at(1.1,()=>{S3.hopTo?S3.hopTo(me,me.home,.2):me.pos.copy(me.home)});return 0};
// Lake Tōya Bokutō (Gintama): Gintoki's wooden sword from a souvenir shop: a lazy swagger, then a fast, heavy
// overhead whack with a loud crack of wood (more when hasted)
MV.bokuto=(K,me,foe)=>{hold(K,me,1.3);step(K,me,foe,.95,1.0,1.25);const bk=K.group(K.box(.04,.05,.8,0xb08a5a,0,0,.45),K.box(.12,.02,.12,0x2a2a2a,0,0,.06),K.box(.035,.045,.2,0x8a6a40,0,0,-.04));inHand(K,me,bk,1.2);
 swing(K,me,[[0,REST],[.15,{aR:-.3,aRz:.4,aRf:-1.8,lean:-.1}],[.32,{aR:-2.9,aRz:.1,aRf:-.4,aL:-2.6,aLz:-.1,aLf:-.5,lean:-.15}],[.45,{aR:-1.1,aRf:-.1,aL:-1.1,aLf:-.2,lean:.4,crouch:.3},'snap'],[1.1,REST]],{rate:26});
 K.at(.45,()=>{const c=K.chest(foe).add(K.V(0,.4,0));K.impact(.1,2.2);burst(K,c,0xd8b080,6,1.8,.3,.04);K.ring(c,0xffffff,.4,.05,.15);K.pose(foe,{crouch:.25,lean:.3,look:-.35},.45);K.knock(foe,.15,0)});return .45};
// Fairy Tail Guild Mark (Fairy Tail): the guild's fairy emblem glows on the hero's shoulder; the mark flashes up large
// over them and the call goes out to their comrades (haste friends + shield)
MV.guild_mark=(K,me,foe)=>{hold(K,me,1.4);K.pose(me,{aR:-2.8,aRz:.2,aRf:-.1,look:.35},1.1);const em=K.group();const mk=(m,c)=>{m.material=K.BM(c,.85);m.material.side=K.T.DoubleSide;m.material.depthWrite=false;return m};
 const body=mk(new K.T.Mesh(new K.T.CircleGeometry(.18,3)),0xff5a3a);body.rotation.z=-Math.PI/2;em.add(body);const tail=mk(new K.T.Mesh(new K.T.PlaneGeometry(.08,.4)),0xff5a3a);tail.position.set(-.12,-.22,0);tail.rotation.z=.6;em.add(tail);const wing=mk(new K.T.Mesh(new K.T.CircleGeometry(.14,3)),0xff5a3a);wing.position.set(.05,.16,0);wing.rotation.z=.4;em.add(wing);
 K.at(.25,()=>{K.add(em,(e)=>{const cm=S3._st&&S3._st().cam;em.position.copy(me.pos).setY((me.h||1.8)+.6);if(cm)em.quaternion.copy(cm.quaternion);em.scale.setScalar(3*ease(clamp01(e.t/.25)));em.traverse(m=>{if(m.material)m.material.opacity=.85*(1-clamp01((e.t-.8)/.3))});return e.t<1.1});K.ring(me.pos.clone().setY(1),0xff8a5a,1.1,.05,.4)});return 0};
// Fire Release: Great Fireball Technique (Naruto): the Uchiha rite: hand signs, a deep breath, and a huge ball of fire
// blown from the mouth rolls into the enemy and bursts
MV.great_fireball=(K,me,foe)=>{hold(K,me,1.8);K.pose(me,{aR:-1.3,aRz:-.6,aRf:-1.9,aL:-1.3,aLz:.6,aLf:-1.9,look:-.05},.6);K.at(.6,()=>K.pose(me,{aR:-.8,aRz:-.5,aRf:-2.1,aL:-.2,aLz:.3,lean:.25,look:.05},.8));const d=dirTo(me,foe);
 K.at(.65,()=>{const s0=me.b&&me.b.head?(()=>{const v=K.V(0,.08,.18);me.b.head.localToWorld(v);return v})():K.chest(me).add(K.V(0,.4,0));const fb=S3.tj.flameBody(K,.5,1.0);const core=shell(K,0xffb040,.85);const g=K.group(fb,core);core.position.y=.45;core.scale.setScalar(.45);
  K.add(g,(e)=>{fb.userData.flick(e.t);const k=clamp01(e.t/.45);g.position.copy(s0).lerp(K.chest(foe),k).add(K.V(0,-.45,0));g.scale.setScalar(.4+k*.9);return k<1});
  K.at(.45,()=>{const c=K.chest(foe);K.impact(.16,3);for(let i=0;i<5;i++){const f=S3.tj.flameBody(K,.35,.9);f.position.copy(c).add(K.V(Math.sin(i*1.3)*.4,-.9,Math.cos(i*1.3)*.4));f.scale.setScalar(.01);K.add(f,(e)=>{f.userData.flick(e.t);f.scale.setScalar(Math.max(.01,Math.sin(Math.PI*clamp01(e.t/.7))));return e.t<.7})}K.lamp(0xff8a30,(e)=>e.t<.7&&[c,1-e.t/.7],1.6);K.knock(foe,.4,.1)})});return 1.1};
// Fire Dragon's Roar (Fairy Tail): Natsu inhales and roars a torrent of fire: a long cone of flame washes over the
// enemy and sets them burning (more if already burning)
MV.dragon_roar=(K,me,foe)=>{hold(K,me,2.0);K.pose(me,{lean:-.3,aR:-.4,aRz:.7,aL:-.4,aLz:-.7,look:.4},.6);K.at(.6,()=>K.pose(me,{lean:.35,crouch:.2,aR:-.6,aRz:.9,aL:-.6,aLz:-.9,look:-.05},1.1));const d=dirTo(me,foe);
 K.at(.65,()=>{const s0=me.b&&me.b.head?(()=>{const v=K.V(0,.08,.18);me.b.head.localToWorld(v);return v})():K.chest(me).add(K.V(0,.4,0));for(let i=0;i<26;i++)K.at(i*.035,()=>{const f=S3.tj.flameBody(K,.25,.6);const dir=d.clone().add(K.V((Math.random()-.5)*.25,(Math.random()-.5)*.15,(Math.random()-.5)*.25)).normalize();f.rotation.x=Math.PI/2;const holder=K.group(f);holder.position.copy(s0);holder.lookAt(s0.clone().add(dir));K.add(holder,(e)=>{f.userData.flick(e.t);holder.position.copy(s0).addScaledVector(dir,e.t*7);holder.scale.setScalar(.4+e.t*3.2);return e.t<.5})});
  K.lamp(0xff8a30,(e)=>e.t<1.2&&[K.chest(foe),Math.sin(Math.PI*e.t/1.2)],2)});K.at(.9,()=>{K.impact(.2,3.2);spray(K,K.chest(foe),0x9a1020,1.2);K.knock(foe,.5,.1)});return .9};
// Adamantine Armor (Fairy Tail): Erza requips: a flash of light and the heavy black-and-gold armour with its twin
// tower-shield halves forms on her; joined, the shields stop any blow (shield + ward against slow)
MV.adamantine=(K,me,foe)=>{hold(K,me,1.6);const d=dirTo(me,foe),sd=sideOf(d);const flash=shell(K,0xffffff,.9);flash.position.copy(me.pos).setY(1);K.add(flash,(e)=>{flash.scale.set(.5,1.1,.5).multiplyScalar(1+e.t*1.5);flash.material.opacity=.9*(1-e.t/.25);return e.t<.25});
 const halves=[];for(const s of [-1,1]){const h=K.group(K.box(.45,1.2,.08,0x1e1e26,0,0,0),K.box(.45,.06,.09,0xd8b040,0,.55,.0),K.box(.45,.06,.09,0xd8b040,0,-.55,.0),K.box(.06,1.1,.09,0xd8b040,s*-.2,0,0));halves.push(h);
  prop(K,h,1.5,(e,o)=>{const k=ease(clamp01((e.t-.25)/.25));o.position.copy(me.pos).addScaledVector(d,.6).addScaledVector(sd,s*(.6-.37*k)).setY(.95);o.lookAt(o.position.clone().add(d));o.scale.setScalar(Math.max(.01,ease(clamp01((e.t-.1)/.2))));fade(o,1-clamp01((e.t-1.2)/.3))})}
 K.pose(me,{aR:-1.5,aRz:-.5,aRf:-.3,aL:-1.5,aLz:.5,aLf:-.3,crouch:.2},1.2);K.at(.5,()=>{K.impact(.06,1.6);K.ring(me.pos.clone().addScaledVector(d,.7).setY(.95),0xffe080,.8,.05,.3)});return 0};
// Five-Leaf Grimoire (Black Clover): Asta's tattered black grimoire with the five-leaf clover floats open beside him;
// from its pages rises the Demon-Slayer Sword, a huge black broad blade; he grabs it and raises it, anti-magic smoking
// off it, and the black power floods into the spell next to the item (charge adjacent Spell)
MV.five_leaf=(K,me,foe)=>{hold(K,me,1.9);const d=dirTo(me,foe);const [cr,cf]=camAxes(K);const bk=K.group();const cvL=K.box(.24,.32,.04,0x1c1c20,-.12,0,0),cvR=K.box(.24,.32,.04,0x1c1c20,.12,0,0);const pgs=K.box(.44,.29,.03,0xcfc6aa,0,0,.03);bk.add(cvL,cvR,pgs);
 const cl=K.group();for(let i=0;i<5;i++){const a=i*1.256;const lf=egg(K,.035,0x2a6a3a,Math.sin(a)*.045,Math.cos(a)*.045,0,1,1.3,.3);lf.rotation.z=-a;cl.add(lf)}cl.position.set(.12,0,-.03);cl.rotation.y=Math.PI;bk.add(cl);bk.scale.setScalar(1.5);
 const BP=me.pos.clone().addScaledVector(cr,.8).addScaledVector(cf,.25).setY(1.25);
 prop(K,bk,1.2,(e,o)=>{const cm=S3._st&&S3._st().cam;if(cm)o.quaternion.copy(cm.quaternion);o.rotateX(-1.0);o.position.copy(BP).setY(1.25+Math.sin(e.t*3)*.04);const op=ease(clamp01((e.t-.15)/.3));cvL.rotation.y=-op*.3;cvR.rotation.y=op*.3;fade(o,1-clamp01((e.t-.95)/.25))});
 const sw=K.group(K.box(.2,.06,1.25,0x121216,0,0,.7),K.box(.12,.065,1.15,0x2a2a30,0,0,.67),K.box(.26,.07,.08,0x3a3a40,0,0,.06),K.box(.05,.05,.24,0x6a5a40,0,0,-.08));sw.children[0].geometry.translate(0,0,0);const tip=K.box(.2,.06,.12,0x121216,.04,0,1.33);tip.rotation.y=.5;sw.add(tip);sw.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.4,()=>{const fly=sw.clone();fly.traverse(m=>{if(m.isMesh)m.castShadow=false});K.add(fly,(e)=>{const k=clamp01(e.t/.35);fly.position.copy(BP).add(K.V(0,.2+k*.8,0)).lerp(K.hand(me,'aR'),clamp01((e.t-.25)/.15));fly.rotation.set(-Math.PI/2,0,0);fly.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.25))));return e.t<.4});
  K.at(.4,()=>{inHand(K,me,sw,1.0);K.pose(me,{aR:-2.7,aRz:.1,aRf:-.2,look:.25,crouch:.15},.9);for(let i=0;i<10;i++)K.at(i*.08,()=>{const p=me.b&&me.b.aRf?(()=>{const v=K.V(0,-.4,.4+Math.random()*.9);sw.localToWorld(v);return v})():K.chest(me);const s=egg(K,.12,0x101014,p.x,p.y,p.z);s.material=K.BM(0x18181c,.65);s.material.depthWrite=false;K.add(s,(e)=>{s.position.y+=e.dt*.7;s.scale.setScalar(1+e.t*2);s.material.opacity=.65*(1-e.t/.6);return e.t<.6})})})});
 K.at(1.3,()=>{const a=me.pos.clone().setY(1.2),b=a.clone().addScaledVector(cr,-1.6);const s=fxBox(K,.12,.12,1.6,0x18181c,.8);s.position.copy(a).lerp(b,.5);s.lookAt(b);K.add(s,(e)=>{s.material.opacity=.8*(1-e.t/.3);return e.t<.3});K.pose(me,REST,.3)});
 K.pose(me,{aR:-1.4,aRz:-.3,aRf:-.4,look:.2},.8);return 0};
// Book of Zeref (Fairy Tail): the Book of E.N.D., bound in crimson leather, floats open beside the hero; black pages tear
// free and whirl round it as Zeref's curse gathers into a black death-orb ringed in violet that swallows the enemy
// (dmg, more per Spell)
MV.book_zeref=(K,me,foe)=>{hold(K,me,1.9);const d=dirTo(me,foe);const [cr,cf]=camAxes(K);const bk=K.group(K.box(.5,.06,.6,0xa81c30,0,0,0),K.box(.46,.05,.56,0xd8d0c0,0,.045,0),K.box(.03,.07,.6,0x3a0810,0,.05,0),K.box(.12,.07,.12,0xd8b050,0,.05,-.18));const P=me.pos.clone().addScaledVector(cr,.75).addScaledVector(cf,.25).setY(1.3);
 prop(K,bk,1.8,(e,o)=>{o.position.copy(P).setY(1.3+Math.sin(e.t*3)*.04);o.rotation.x=-.7;o.rotation.y=Math.atan2(cf.x,cf.z);fade(o,1-clamp01((e.t-1.5)/.3))});
 for(let i=0;i<9;i++)K.at(.2+i*.06,()=>{const pg=K.group(K.box(.2,.008,.28,0x16121a,0,0,0),K.box(.17,.01,.012,0x8a2a9a,0,.006,-.06),K.box(.17,.01,.012,0x8a2a9a,0,.006,.04));const a0=Math.random()*6;K.add(pg,(e)=>{pg.position.copy(P).add(K.V(Math.cos(a0+e.t*5)*(.35+e.t*.4),.15+e.t*.7,Math.sin(a0+e.t*5)*(.35+e.t*.4)));pg.rotation.set(e.t*6,e.t*4,0);return e.t<.9})});
 K.pose(me,{aR:-1.3,aRz:-.4,aRf:-.4,look:.1},1.6);
 K.at(.7,()=>{const w=shell(K,0x0a0a10,.9);const rg=new K.T.Mesh(new K.T.TorusGeometry(1,.06,4,28),K.BM(0x8a3aaa,.85));w.add(rg);const rg2=rg.clone();rg2.rotation.y=Math.PI/2;w.add(rg2);const a0=P.clone().setY(1.6);K.add(w,(e)=>{const k=clamp01((e.t-.15)/.35);w.position.copy(a0).lerp(K.chest(foe),k);w.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.15))*.45));rg.rotation.x=e.t*8;rg2.rotation.z=e.t*6;return e.t<.5});
  K.at(.5,()=>{const c=K.chest(foe);K.impact(.14,2.8);const bl=shell(K,0x14081c,.8);bl.position.copy(c);K.add(bl,(e)=>{bl.scale.setScalar(.4+e.t*3);bl.material.opacity=.8*(1-e.t/.5);return e.t<.5});K.ring(c,0x8a3aaa,.9,.06,.4);K.knock(foe,.45,.1)})});return 1.2};
// Summoning Scroll (Naruto): the scroll rolls out on the ground beside the hero, a palm slams the seal, ink lines race
// out and a burst of white smoke brings out a summoned toad, orange with dark eye markings, who hops and croaks
// ready to fight alongside (charge Friends)
function toad(K){const g=K.group(),OR=0xe8823a,DK=0x7a2a1a;const bd=egg(K,.42,OR,0,.38,0,1.15,.8,1.1);g.add(bd,egg(K,.3,0xf4d8a8,0,.3,.22,1,.7,.6));
 for(const s of [-1,1]){g.add(egg(K,.11,OR,s*.2,.72,.12,1,1,1),glow(egg(K,.075,0xffe050,s*.22,.76,.2,1,1,.7),0xffe050),glow(K.box(.02,.09,.02,0x101010,s*.22,.76,.25),0x101010),K.box(.16,.035,.03,DK,s*.24,.86,.15));
  const lg=egg(K,.14,OR,s*.36,.14,-.12,1.2,.8,1.6);g.add(lg);const ft=egg(K,.08,OR,s*.3,.04,.28,1.4,.5,1.2);g.add(ft)}
 g.add(K.box(.44,.025,.03,DK,0,.47,.42));const th=egg(K,.16,0xf4d8a8,0,.36,.32,1.2,.8,.7);g.add(th);g.userData.th=th;g.traverse(m=>{if(m.isMesh)m.castShadow=true});return g}
MV.summon_scroll=(K,me,foe)=>{hold(K,me,1.9);const [cr,cf]=camAxes(K);const P=me.pos.clone().addScaledVector(cr,.95).addScaledVector(cf,-.15).setY(.03);const sc=K.group(K.box(1.2,.015,.32,0xf0e6c8,0,0,0),K.cyl(.05,.05,.36,0xb04030,.6,.03,0,10),K.cyl(.05,.05,.36,0xb04030,-.6,.03,0,10));sc.children[1].rotation.x=Math.PI/2;sc.children[2].rotation.x=Math.PI/2;sc.scale.set(1,1.6,1.6);
 prop(K,sc,1.8,(e,o)=>{o.position.copy(P);o.rotation.y=Math.atan2(cr.x,cr.z)+Math.PI/2;o.scale.x=Math.max(.05,ease(clamp01(e.t/.3)));fade(o,1-clamp01((e.t-1.5)/.3))});
 const d=dirTo(me,foe);K.pose(me,{crouch:.55,lean:.5,aR:-1.0,aRz:.1,aRf:-.2,look:-.4},1.0);
 K.at(.45,()=>{K.impact(.06,1.4);for(let i=0;i<6;i++){const ln=K.box(.5,.01,.03,0x101010,0,0,0);const a=i/6*Math.PI*2;K.add(ln,(e)=>{ln.scale.x=Math.max(.01,ease(clamp01(e.t/.2)));ln.rotation.y=a;ln.position.copy(P).setY(.045).add(K.V(Math.cos(a)*.25*ln.scale.x,0,-Math.sin(a)*.25*ln.scale.x));return e.t<.9})}
  for(let i=0;i<9;i++){const s=egg(K,.38,0xf4f4f4,P.x+(Math.random()-.5)*.9,.4,P.z+(Math.random()-.5)*.9);s.material=K.BM(0xf4f4f4,.85);s.material.depthWrite=false;K.add(s,(e)=>{s.position.y+=e.dt*.8;s.scale.setScalar(1+e.t*2.5);s.material.opacity=.85*(1-e.t/.9);return e.t<.9})}
  const tg=toad(K);const T0=P.clone().setY(0);prop(K,tg,1.3,(e,o)=>{const hop=clamp01((e.t-.35)/.3);o.position.copy(T0).addScaledVector(d,.35*ease(hop)).setY(Math.sin(hop*Math.PI)*.35);o.rotation.y=Math.atan2(d.x,d.z);o.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.15))));tg.userData.th.scale.setScalar(1+.6*Math.max(0,Math.sin(clamp01((e.t-.7)/.3)*Math.PI*2)));if(e.t>1.05&&!o.userData.pf){o.userData.pf=1;for(let i=0;i<5;i++){const s=egg(K,.3,0xf4f4f4,o.position.x+(Math.random()-.5)*.6,.4,o.position.z+(Math.random()-.5)*.6);s.material=K.BM(0xf4f4f4,.8);s.material.depthWrite=false;K.add(s,(e2)=>{s.position.y+=e2.dt*.6;s.scale.setScalar(1+e2.t*2);s.material.opacity=.8*(1-e2.t/.5);return e2.t<.5})}}if(e.t>1.1)o.visible=false})});
 K.at(1.35,()=>K.pose(me,REST,.3));return 0};
// Rinkaku Kagune (Tokyo Ghoul): Kaneki's rinkaku: four crimson scaled tentacles from the lower back, glowing at the
// tips; they whip in together and crush the enemy (more per food; self damage)
MV.kagune=(K,me,foe)=>{hold(K,me,1.7);const d=dirTo(me,foe),sd=sideOf(d);K.pose(me,{crouch:.2,lean:.25,aR:-.5,aRz:.4,aL:-.5,aLz:-.4,look:.1},1.4);const tails=[0,1,2,3].map(()=>kagTail(K,16,0xc81828,0xe0283a));
 tails.forEach((T,j)=>prop(K,T.g,1.5,(e)=>{const root=me.pos.clone().addScaledVector(d,-.32).setY(.95),k=ease(clamp01((e.t-.15)/.35)),bk=clamp01((e.t-1.0)/.4),r=k*(1-bk),off=(j-1.5)*.35;
  T.seg.forEach((s,i)=>{const u=i/(T.seg.length-1);const up=root.clone().addScaledVector(sd,off*u*2).add(K.V(0,u*1.5,0)).addScaledVector(d,-.6*Math.sqrt(u));const C=root.clone().add(K.V(0,2.2,0)).addScaledVector(d,-.3).addScaledVector(sd,off*1.8);const hit=root.clone().multiplyScalar((1-u)*(1-u)).addScaledVector(C,2*u*(1-u)).addScaledVector(K.chest(foe),u*u);s.position.copy(up.lerp(hit,r))});kagBridge(T)}));
 K.at(.5,()=>{const c=K.chest(foe);K.impact(.14,2.8);spray(K,c,0x9a1020,1.4);K.knock(foe,.4,.1)});return .5};
// Medical Pod (Dragon Ball): the Saiyan healing tank: the hero floats in a glass pod of green fluid with a breathing
// mask, bubbles rising, then it drains and they step out restored (heal + regen)
MV.healing_pod=(K,me,foe)=>{hold(K,me,1.9);const pod=K.group();const gl=new K.T.Mesh(new K.T.CylinderGeometry(.5,.5,2.1,20,1,true),K.BM(0xd8f0ff,.25));gl.material.side=K.T.DoubleSide;gl.material.depthWrite=false;gl.position.y=1.05;const fl=new K.T.Mesh(new K.T.CylinderGeometry(.48,.48,2.0,20),K.BM(0x6affa0,.3));fl.material.depthWrite=false;fl.position.y=1.0;pod.add(gl,fl,K.cyl(.56,.6,.15,0xe8e8e8,0,.07,0,20),K.cyl(.56,.5,.2,0xe8e8e8,0,2.15,0,20));
 prop(K,pod,1.8,(e,o)=>{o.position.copy(me.pos).setY(0);const drain=clamp01((e.t-1.2)/.4);fl.scale.y=Math.max(.01,1-drain);fl.position.y=1.0*(1-drain)+.07;fade(o,Math.min(1,e.t/.2)*(1-clamp01((e.t-1.55)/.25)))});
 for(let i=0;i<10;i++)K.at(.2+i*.09,()=>{const b=egg(K,.035,0xe8fff0,me.pos.x+(Math.random()-.5)*.6,.3,me.pos.z+(Math.random()-.5)*.6);b.material=K.BM(0xe8fff0,.7);K.add(b,(e)=>{b.position.y+=e.dt*1.6;return e.t<.9})});K.pose(me,{aR:-.2,aRz:.25,aL:-.2,aLz:-.25,look:-.1},1.3);K.at(.6,()=>healGlow(K,me,0x6affa0,0,.8,.4));return 0};
// Ashisogi Jizō (Bleach): Mayuri's Bankai's shikai form: the trident-like blade with its baby face guard; a cut, and
// the paralytic poison stains the wound purple (more per toxin)
MV.ashisogi=(K,me,foe)=>{hold(K,me,1.4);step(K,me,foe,1.0,1.05,1.35);const ab=K.group(K.box(.03,.05,.55,0xe0d8a0,0,0,.4),K.box(.03,.05,.25,0xe0d8a0,.09,0,.55),K.box(.03,.05,.25,0xe0d8a0,-.09,0,.55),egg(K,.07,0xe8d8b0,0,0,.12,1.2,1.2,.5),K.box(.03,.04,.18,0x6a3a8a,0,0,-.02));ab.children[1].rotation.y=-.3;ab.children[2].rotation.y=.3;ab.scale.setScalar(1.8);inHand(K,me,ab,1.3);
 swing(K,me,[[0,REST],[.2,{aR:-2.4,aRz:.5,aRf:-.6,twist:.4}],[.38,{aR:-1.1,aRz:-.6,aRf:-.1,twist:-.4,lean:.3},'snap'],[1.2,REST]],{rate:26});
 K.at(.38,()=>{const c=K.chest(foe);K.impact(.07,1.6);spray(K,c,0x9a1020,.6);for(let i=0;i<5;i++){const s=egg(K,.08,0x7a2a9a,c.x+(Math.random()-.5)*.25,c.y+(Math.random()-.5)*.3,c.z);s.material=K.BM(0x8a3aaa,.7);s.material.depthWrite=false;K.add(s,(e)=>{s.scale.setScalar(1+e.t*1.5);s.material.opacity=.7*(1-e.t/.7);return e.t<.7})}K.pose(foe,{crouch:.2,lean:.2,aR:-.2,aL:-.2,look:-.2},.7)});return .38};
// empty hands while a neutral item plays (the owner 12-12: "if the character ... already have something in their hand. To empty
// it while the neutral item is going on so there are no overlaps of models"): the hero's own weapon or held prop is put
// away for the whole move and comes back when it ends (fistStep shows the open hand while the grip is hidden)
const HELD=['grip','grip2','gripR','gripL','dR','dL','para','gun','gR','gL','shield','staff','cane','scythe','book','weapon','sword','excal'];
const stow=(K,me,d)=>{const b=me.b;if(!b)return;const hid=[];for(const k of HELD){const o=b[k];if(o&&o.isObject3D&&o.visible&&!hid.includes(o)){o.visible=false;hid.push(o)}}
 if(hid.length)K.at(d,()=>{for(const o of hid)if(me.b===b)o.visible=true})};
const NIDS=Object.keys(MV).filter(k=>MV[k]!==MV0[k]);
for(const id of NIDS){const fn=MV[id];MV[id]=(K,me,foe,...a)=>{me._nHold=0;const r=fn(K,me,foe,...a);stow(K,me,Math.max(.6,me._nHold||1.2));return r}}
S3.neutralIds=NIDS;
})();
