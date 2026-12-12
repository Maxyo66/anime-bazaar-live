// Igris the Bloodred, Jinwoo's story boss (Solo Leveling), and the ground: the empty throne hall at the heart of the
// Job Change dungeon's castle.
// Look (anime ep. 11-12, wiki): a tall knight sealed in blood-red full plate, a closed helm with a slit visor and a long
// red horsehair plume, a red cape, a longsword; the eyes burn through the visor. He guards an empty throne. Fights
// with a knight's discipline and terrible speed; parries everything. Body shared with Shadow Igris (jinwoo.js).
// No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.jw||!S3.fx||!S3.tj||!S3.dk||!S3.ed)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {lerp,clamp01,ease}=S3.fx;const {swing,spray,fxBox,dash,legsWalk}=S3.tj;const {fwd}=S3.ed;const {REST,streaks,windCone}=S3.dk;const {igrisBuild,igIdle,tongueG,slash,glowBox,shadowAt}=S3.jw;const {after}=S3.sai;
const RED=0xff3a3a,RED2=0xff8a7a;
F.igris={height:2.0,idle:igIdle,rest:{aR:-.32,aRz:.06,aRf:-.6},build:K=>igrisBuild(K,false).g};
const sideOf=(K,me)=>{const f=fwd(K,me);return K.V(f.z,0,-f.x)};
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const I0={...REST,sw:-.45};

// ---------- the ground: the throne hall ----------
// a long hall of dark blue-grey flagstones; a red carpet runs from the fight up to a dais and an empty high-backed
// throne flanked by two kneeling stone knights; square pillars nine metres tall march down the side, tall arched
// windows let in a cold pale light with dust hanging in the shafts, red banners hang between them, and iron braziers
// burn on tripods; the armour and blades of the knights Jinwoo already cut down lie scattered on the stones
G.jobcastle=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x1c1c28);K.sun(0xd8e0ff,.85,[-5,9,4]);K.hemi(0x9a9ab8,0x3a3034,.68);
 const far=new T.Mesh(new T.PlaneGeometry(140,140),K.M(0x2a2a32));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);
 K.world(K.box(24,.3,30,0x3e3e48,-4,-.15,0));
 // flagstones: one instanced draw, each stone its own shade, slightly proud of the bed
 const ST=[];for(let i=0;i<20;i++)for(let j=0;j<25;j++){const x=-15+i*1.2,z=-14.4+j*1.2;if(x<-12.5)continue;const c=[0x4a4a56,0x52525e,0x464650,0x56565f,0x4e4e5a][Math.floor(r()*5)];ST.push([1.14,.04,1.14,c,x,.02,z])}K.scatter(ST);
 // the carpet: from the throne's steps out across the hall, gold-edged
 K.world(K.box(15.5,.03,2.6,0x7a1420,-5,.055,0));for(const sd of [-1,1])K.world(K.box(15.5,.035,.12,0xc8a040,-5,.06,sd*1.24));
 // the dais, the throne, the kneeling stone knights
 for(let i=0;i<3;i++)K.world(K.box(4.2-i*.8,.3,7-i*1.2,i%2?0x3a3a44:0x44444e,-11.5+i*.4,.15+i*.3,0));
 {const th=K.group();th.position.set(-11.4,.9,0);K.world(th);const S1=0x2e2e38,S2=0x3a3a46,CU=0x8a1420;th.add(K.box(1.4,.6,1.6,S1,0,.3,0),K.box(1.2,.14,1.4,CU,.05,.66,0),K.box(.35,3.4,1.8,S1,-.55,1.7,0),K.box(.1,2.6,1.2,CU,-.36,1.75,0));
  for(const sd of [-1,1]){th.add(K.box(1.3,.18,.22,S2,0,1.0,sd*.8),K.box(.22,.5,.22,S1,.55,.75,sd*.8),K.box(.3,.5,.3,S2,-.55,3.5,sd*.75));const sp=K.cone(.16,.7,S2,-.55,4.05,sd*.75,4);th.add(sp)}const top=K.cone(.3,1.2,S2,-.55,4.0,0,4);th.add(top);}
 const statue=(z)=>{const g=K.group();g.position.set(-10.2,.6,z);K.world(g);const S=0x5a5a66,S2=0x4a4a56;g.add(K.box(1.4,.5,1.4,S2,0,.25,0),K.box(.6,.8,.8,S,0,.9,0),K.box(.7,.9,.55,S,.05,1.7,0),K.box(.4,.4,.4,S,.1,2.35,0),K.box(.06,.16,.3,S2,.31,2.4,0));
  for(const sd of [-1,1])g.add(K.box(.25,.6,.25,S,.25,1.6,sd*.32));g.add(K.box(.08,2.0,.16,S2,.55,1.0,0),K.box(.1,.1,.6,S2,.55,2.0,0),K.box(.6,.5,.3,S,.25,.3,sd(z)*.25));g.rotation.y=Math.PI/2*0;return g};const sd=z=>Math.sign(z);statue(-3.6);statue(3.6);
 // pillars: square bases, shafts, capitals, nine metres up into the dark
 const pillar=(x,z)=>{K.world(K.box(1.6,.5,1.6,0x3a3a44,x,.25,z));K.world(K.box(1.1,9,1.1,0x4a4a56,x,4.9,z));K.world(K.box(1.5,.6,1.5,0x3a3a44,x,9.5,z));for(const [dx,dz] of [[.56,0],[-.56,0],[0,.56],[0,-.56]])K.world(K.box(dx?.04:.5,8.6,dz?.04:.5,0x40404a,x+dx,4.9,z+dz))};
 for(const z of [-7,-3.2,3.2,7])pillar(-6.5,z);for(const x of [-2,2.5])pillar(x,-9.5);
 // the walls, the arched windows with their light shafts, the banners
 K.world(K.box(.6,14,30,0x2e2e38,-14,7,0));K.world(K.box(30,14,.6,0x2a2a34,-1,7,-13));
 for(const z of [-9,-5.5,5.5,9]){K.world(glowBox(K,.08,5.5,1.4,0xa8b8e0,-13.66,6.5,z,.9));K.world(glowBox(K,.08,.7,.8,0xa8b8e0,-13.66,9.5,z,.9));K.world(K.box(.12,5.6,.12,0x2a2a34,-13.62,6.5,z))}
 for(const x of [-9,-4.5,3,7.5]){K.world(glowBox(K,1.4,5.5,.08,0x9aa8d0,x,6.5,-12.66,.9));K.world(K.box(.12,5.6,.12,0x22222c,x,6.5,-12.6))}
 for(const z of [-7.2,-3.4,3.4,7.2]){const bn=K.box(.06,5,1.3,0x8a1420,-13.62,7.4,z);K.world(bn);K.world(K.box(.07,.6,.6,0xc8a040,-13.6,8.4,z),K.box(.08,.1,1.5,0x3a2a1e,-13.6,9.95,z))}
 {const sh=K.group();for(const z of [-9,-5.5,5.5,9]){const p=new T.Mesh(new T.PlaneGeometry(1.3,9),K.BM(0xc8d8ff,.06));p.material.side=T.DoubleSide;p.position.set(-10.5,4.5,z);p.rotation.set(0,Math.PI/2,-.62);p.castShadow=false;sh.add(p)}K.world(sh)}
 // braziers on tripods, each with a living fire
 const FL=[],fg=K.group();const TG=[tongueG(K,.05,3,0),tongueG(K,-.12,2,1.7),tongueG(K,.16,3,3.1),tongueG(K,-.05,4,4.4)];const FM=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.9,depthWrite:false});FM.userData.own=true;
 for(const [x,z] of [[-8.6,-2],[-8.6,2],[-6.5,-5.1],[-6.5,5.1],[0.2,-9.5]]){const g=K.group();g.position.set(x,0,z);K.world(g);for(let i=0;i<3;i++){const a=i/3*Math.PI*2,l=K.box(.06,1.2,.06,0x2a2a2e,Math.cos(a)*.22,.55,Math.sin(a)*.22);l.rotation.set(Math.sin(a)*.18,0,-Math.cos(a)*.18);g.add(l)}
  g.add(K.cyl(.42,.22,.3,0x34343a,0,1.15,0,8),K.cyl(.36,.36,.04,0x1a1210,0,1.29,0,8));const gl=new T.Mesh(new T.CircleGeometry(1.4,16),K.BM(0xff8a3a,.1));gl.material.depthWrite=false;gl.rotation.x=-Math.PI/2;gl.position.set(x,.08,z);gl.castShadow=false;K.world(gl);
  for(let i=0;i<8;i++){const m=new T.Mesh(TG[i%4],FM);m.castShadow=false;const a=r()*6.28,rr=i?.08+r()*.18:0;m.position.set(x+Math.cos(a)*rr,1.3,z+Math.sin(a)*rr);m.rotation.y=r()*6;fg.add(m);FL.push([m,r()*6,(i?.35+r()*.35:.7),1.1+r()*.6])}}
 // dust hanging in the light
 const DU=[];for(let i=0;i<40;i++){const m=new T.Mesh(new T.BoxGeometry(.04,.04,.04),K.BM(0xdce4ff,.5));m.castShadow=false;fg.add(m);DU.push([m,-12+r()*5,r()*8,-10+r()*20,r()*6])}
 K.ambient(fg,(t)=>{for(const [m,ph,h,w] of FL){const f=1+Math.sin(t*11+ph)*.14+Math.sin(t*17+ph*2.3)*.08;m.scale.set(w*(1-.12*(f-1)),h*f,w*(1-.12*(f-1)));m.rotation.z=Math.sin(t*4+ph)*.12;m.rotation.y+=.01}
  for(const [m,x,y,z,q] of DU){m.position.set(x+Math.sin(t*.2+q)*.4,1+((y+t*.08)%8),z+Math.cos(t*.17+q)*.4);m.material.opacity=.25+.25*Math.sin(t+q)}});
 // the fallen castle knights: helms, breastplates, broken blades and shields on the stones (off the fight line)
 const AR=0x5a5e68,AR2=0x44474f;for(const [x,z,s] of [[-4.2,-4.6,1],[-3.4,4.8,.9],[3.6,-5.2,1],[-2,6.4,1],[4.4,5.8,.9],[-5.6,0.9,1],[1.4,-6.8,1]]){const g=K.group();g.position.set(x,.05,z);g.rotation.y=r()*6;K.world(g);
  g.add(K.box(.5*s,.22*s,.36*s,AR,0,.11*s,0),K.box(.3*s,.3*s,.3*s,AR2,.5*s,.15*s,.2*s),K.box(.06,.04,1.1*s,0x8a8e98,-.2,.03,-.6*s),K.box(.24,.05,.06,AR2,-.2,.04,-.02));const sh=K.box(.5*s,.06,.7*s,0x3a3e48,-.6*s,.04,.3*s);sh.rotation.y=.4;g.add(sh)}};
S3.groundFor=Object.assign(S3.groundFor||{},{'Igris':'jobcastle'});

// ---------- moves ----------
// Crimson Knight Strike (the card: Igris in blood-red plate lunging out of the dark, red light streaming off him; anime
// ep. 12: when Jinwoo fights him bare-handed, the knight drives his own sword into the floor and meets him with his
// fists): he stabs the longsword point-down into the stones beside him and lets it stand, closes the distance in a
// blink with red afterimages trailing, and buries a gauntleted right straight in the enemy - a crimson shockwave
// bursts out behind it; then he steps back and pulls the sword from the floor
MV.igris_crimson=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=sideOf(K,me),a=me.pos.clone(),sp=spotBy(K,me,foe,.78);me.flags.hold=K.now()+2.2;const {punchKeys}=S3.dk;
 const keys=[[0,{...I0,aR:-.32,aRf:-.6,sw:-.1}],[.22,{aR:-1.75,aRz:.1,aRf:-.55,sw:2.25,aL:-.2,aLz:-.1,crouch:.05,look:.15}],[.38,{aR:-.75,aRz:.18,aRf:-.35,sw:1.1,crouch:.25,lean:.25,look:.25},'in'],[.52,{aR:-.3,aRz:.1,aRf:-.4,crouch:.12,lean:.05,look:0}]];
 for(const k of punchKeys(.7,{wind:.36,big:1,settle:.4}))keys.push(k);keys.push([1.55,{...REST,sw:-.1}]);swing(K,me,keys,{hold:.05,rate:30});
 let planted=null;K.at(.4,()=>{if(me.o!==o0)return;const h=K.hand(me,'aR',.05);me.b.sword.visible=false;planted=S3.jw.longsword(K,1.1,0x5a5e6c,0xd8dce8,0x3e060a,0x6a0c12);planted.scale.setScalar(1.12);
  planted.position.set(h.x,0,h.z).addScaledVector(sd,.35);planted.position.y=1.1*1.12+.1*1.12-.3;planted.rotation.set(.12,Math.random(),.08);K.add(planted,()=>me.o===o0&&!!planted.parent&&planted.visible);
  K.impact(.05,1.2);for(let i=0;i<6;i++)spray(K,K.V(planted.position.x,.05,planted.position.z),i%2?0xffe08a:0xb8b8c0,.8);K.dust(planted.position.clone().setY(0),4,.18,0x5a5a62,.5)});
 K.lamp(0xff3a2a,(e)=>e.t<1.9&&[K.chest(me),e.t<.55?0:e.t<1.4?.38:Math.max(0,.38-(e.t-1.4))],.42);
 K.at(.55,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.6){const s=fxBox(K,.06,.2,.06,Math.random()<.5?RED:0xa81420,.7);s.position.copy(me.pos).add(K.V((Math.random()-.5)*.9,.1+Math.random()*2,(Math.random()-.5)*.9));K.add(s,(e2)=>{s.position.y+=.02;s.material.opacity=.7*(1-e2.t/.35);return e2.t<.35})}return e.t<.65}));
 K.at(.78,()=>{if(me.o!==o0)return;const b=me.pos.clone();K.dust(b,5,.25,0x5a5a62,.8);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.26);me.pos.lerpVectors(b,sp,ease(k));me.vel.set(0,0,0);if(Math.random()<.7)after(K,me,.3,.38,.05);return k<1})});
 K.at(1.06,()=>{if(me.o!==o0)return;const h=K.hand(me,'aR',.05);K.impact(.16,3);windCone(K,h,f,7,0xff6a5a,4,.25,1.8);K.ring(h.clone().addScaledVector(f,.2),RED2,1.1,.28,.75);streaks(K,K.chest(foe),f,10,0xff8a7a,1.6);
  for(let i=0;i<8;i++)spray(K,K.chest(foe),i%2?0xc81a28:0xffd0c8,1.2);K.knock(foe,3,.8,1.5);K.dust(foe.pos,6,.3,0x5a5a62,1)});
 K.hop(me,me.home,1.6,.4,.5);
 K.at(2.05,()=>{if(me.o!==o0){if(planted&&planted.parent)planted.parent.remove(planted);return}if(planted&&planted.parent)planted.parent.remove(planted);me.b.sword.visible=true;K.ring(K.hand(me,'aR',.1),RED2,.4,.15,.6)});
 K.at(2.4,()=>{if(me.b&&me.b.sword)me.b.sword.visible=true});return 1.06};
// Knight's Parry (story, every 10 s: he parries and the player's leftmost weapon freezes): he snaps the longsword up
// across his body, edge out; the blow rings off it in a shower of sparks and a ring of red light, and the enemy is
// thrown back a step
MV.knight_parry=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+1.0;swing(K,me,[[0,I0],[.12,{aR:-1.25,aRz:-.75,aRf:-.6,sw:-1.0,swz:.9,aL:-1.1,aLz:.5,aLf:-.9,twist:-.3,crouch:.15,lean:-.08}],[.6,{aR:-1.2,aRz:-.7,aRf:-.6,crouch:.12}],[.95,I0]],{hold:.05,rate:40});
 K.at(.16,()=>{if(me.o!==o0)return;const p=K.chest(me).addScaledVector(f,.45);K.impact(.08,1.4);K.ring(p,RED2,.8,.25,.8);for(let i=0;i<10;i++)spray(K,p,i%2?0xffe08a:0xffffff,1.1);K.knock(foe,.6,0);K.pose(foe,{lean:-.25,aR:-.4,aRz:.4},.4)});return .16};
S3.hooks=S3.hooks||{};S3.hooks.knight_parry=(K,me)=>{if(!me)return;MV.knight_parry(K,me,K.other(me))};
Object.assign(S3.meta,{igris_crimson:{k:'big',d:1.06,len:2.2},knight_parry:{d:.16,len:1.0,k:'quick'}});
// win: he plants the sword point-down before him, both gauntlets on the pommel, head high, the plume stirring
S3.wins=S3.wins||{};S3.wins.igris=(K,me)=>{K.pose(me,{aR:-.55,aRz:-.3,aRf:-.6,sw:.75,aL:-.55,aLz:.32,aLf:-.65,look:-.05,lean:-.03})};
})();
