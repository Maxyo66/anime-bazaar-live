// Levi Ackerman on the pixel stage (Attack on Titan): his figure, the Survey Corps friends who come in for their cards
// (Petra, Oluo, Eld and Gunther, Hange, Mikasa, Armin, Sasha, Erwin on horseback) and his uncle Kenny, and one staged
// move per card, each checked against its card's anime frame.
// Look (anime): short (160 cm), pale, narrow grey eyes with dark rings under them, a flat bored stare; black hair in an
// undercut, parted in the middle so the bangs fall to both sides of his forehead. Survey Corps uniform: a short tan
// jacket cropped at the ribs, a white shirt and his white cravat, white trousers, knee-high brown boots, the leather
// harness of the omni-directional mobility gear (straps across the chest, round the waist and both thighs), the gear
// itself at his hips (gas tanks, the blade boxes, the central unit with its reels at the small of his back) and the
// green hooded cloak with the Wings of Freedom on the back. He holds both blades in a REVERSE grip, the blades running
// back along his forearms. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.nar||!S3.ed||!S3.fr||!S3.dk)return;const F=S3.figs,MV=S3.moves;
const {lerp,clamp01,ease}=S3.fx;const {swing,spray,spawn,enterRun,bye,face,fxBox}=S3.tj;const {shinobi}=S3.nar;const {fwd}=S3.ed;const {strand}=S3.fr;const {streaks,REST}=S3.dk;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const SK=0xf2dccb,HAIR=0x131317,UND=0x4a464c,JKT=0x9c7446,JKT2=0x7a5632,SHIRT=0xeeece6,PANT=0xe8e3d4,BOOT=0x3c2618,BOOT2=0x2a1a10,BELT=0x30221a,BUCK=0xbcbcc4,
 MET=0x8e939c,MET2=0x5a5e68,CLOAK=0x37603f,CLOAK2=0x2a4c32,WB=0x2c4c94,BLADE=0xe2e8f0,BLADE2=0x9ca4b0;

// ---------- the Survey Corps uniform ----------
// the Wings of Freedom: two overlapping wings, the white one behind, the blue one in front (cloak back, jacket patches)
function wing(K,col,flip){const T=K.T,sh=new T.Shape();const P=[[0,0],[.5,.42],[.42,.24],[.62,.2],[.5,.08],[.66,-.02],[.48,-.1],[.54,-.24],[.12,-.16]];
 P.forEach(([x,y],i)=>sh[i?'lineTo':'moveTo'](flip?-x:x,y));const m=new T.Mesh(new T.ShapeGeometry(sh),K.M(col));m.material.side=T.DoubleSide;return m}
function wings(K,s=.2){const g=K.group();const w=wing(K,0xf4f4f0,true);w.position.x=.05;const b=wing(K,WB,false);b.position.set(-.05,0,.006);g.add(w,b);g.scale.setScalar(s);return g}
// a narrow face for the AoT cast: skin block, eyes (white + iris + a dark upper lid line), brows, nose, mouth
function aotFace(K,b,o){const S=o.skin||SK;b.head.add(K.box(.28,.29,.26,S,0,.15,0));const ew=o.ew||.07,eh=o.eh||.034;
 for(const sd of [-1,1]){const x=sd*.065;b.head.add(K.box(ew,eh,.02,0xffffff,x,.165,.135),K.box(.032,eh-.004,.022,o.eye||0x3a3a3a,x-sd*.01,.164,.138),K.box(ew+.01,.014,.024,o.lid||0x1a1416,x,.165+eh/2,.137));
  const br=K.box(.08,.016,.02,o.brow||0x1a1416,x,.21,.137);br.rotation.z=sd*(o.browTilt??.1);b.head.add(br);
  if(o.bags)b.head.add(K.box(.06,.01,.016,0xc8a69a,x,.143,.135))}
 b.head.add(K.box(.03,.04,.02,o.nose||0xe0bca8,0,.118,.14),K.box(o.mw||.06,.016,.02,o.mouth||0xa0645a,0,.072,.135))}
// the uniform on a shinobi body: shirt, short jacket, harness, mobility gear, boots; o.cloak adds the green cloak
function scout(K,o={}){const hip=o.hip||.76,legH=o.legH||.72;
 const {g,b}=shinobi(K,{top:o.jacket||JKT,pants:o.pants||PANT,sleeve:o.jacket||JKT,cuff:o.jacket||JKT,shoe:BOOT,skin:o.skin||SK,hip,legH,neck:o.neck||.68});
 const J=o.jacket||JKT,J2=o.jacket2||JKT2;b.body.add(K.box(.34,.52,.21,o.shirt||SHIRT,0,.32,0));
 // the jacket: cropped at the ribs, open down the front, the shirt and cravat showing; the Wings patch on the left breast
 b.body.add(K.box(.37,.24,.235,J,0,.47,-.005),K.box(.39,.1,.25,J,0,.6,-.005));for(const sd of [-1,1]){b.body.add(K.box(.125,.24,.012,J,sd*.123,.47,.118));const lp=K.box(.05,.14,.014,J2,sd*.08,.56,.122);lp.rotation.z=-sd*.35;b.body.add(lp)}
 b.body.add(K.box(.36,.02,.24,J2,0,.35,-.005));{const p=wings(K,.06);p.position.set(-.13,.5,.126);b.body.add(p)}
 if(o.cravat!==false)b.body.add(K.box(.08,.05,.03,0xffffff,0,.6,.12),K.box(.05,.1,.03,0xf4f4f2,0,.53,.122));
 // harness: a strap round the chest under the jacket, two down the front, the belt with its buckle, two bands round each thigh
 b.body.add(K.box(.352,.035,.222,BELT,0,.33,0),K.box(.355,.05,.225,BELT,0,.1,0),K.box(.06,.04,.012,BUCK,0,.1,.114));
 for(const sd of [-1,1]){const st=K.box(.03,.26,.012,BELT,sd*.07,.22,.112);st.rotation.z=sd*.08;b.body.add(st);b.body.add(K.box(.03,.2,.012,BELT,sd*.08,.24,-.112))}
 for(const l of [b.lL,b.lR]){l.add(K.box(.165,.03,.185,BELT,0,-.07,0),K.box(.165,.03,.185,BELT,0,-.22,0),K.box(.03,.2,.012,BELT,0,-.15,.094))}
 // knee-high boots with a darker sole and turn-over
 for(const k of [b.lLk,b.lRk])if(k){k.add(K.box(.155,legH*.42,.175,BOOT,0,-legH*.3,0),K.box(.162,.03,.182,BOOT2,0,-legH*.1,0));k.add(K.box(.155,.03,.25,BOOT2,0,-legH/2-.04,.04))}
 // the mobility gear: the central unit with its two reels at the small of the back, a gas tank on each hip pointing
 // back, the long blade boxes hanging below them along each thigh, the anchor launchers by the hips
 b.body.add(K.box(.2,.11,.1,MET,0,.12,-.17),K.cyl(.045,.045,.03,MET2,-.05,.12,-.225,8),K.cyl(.045,.045,.03,MET2,.05,.12,-.225,8));
 for(const c of b.body.children.slice(-2))c.rotation.x=Math.PI/2;
 for(const sd of [-1,1]){const tk=K.cyl(.048,.048,.34,MET,sd*.2,.12,-.12,8);tk.rotation.x=Math.PI/2+.25;b.body.add(tk);b.body.add(K.box(.07,.07,.05,MET2,sd*.2,.09,.06));
  const bx=K.box(.08,.13,.46,MET2,sd*.235,-.06,-.06);bx.rotation.x=-.3;b.body.add(bx);const lid=K.box(.085,.02,.46,MET,sd*.235,.005,-.04);lid.rotation.x=-.3;b.body.add(lid)}
 if(o.cloak!==false){// the green cloak from the shoulders to the hips, its hood folded at the neck, the Wings on the back
  const C=o.cloakCol||CLOAK;b.body.add(K.box(.44,.56,.035,C,0,.4,-.155),K.box(.3,.09,.12,o.cloakCol?C:CLOAK2,0,.66,-.1),K.box(.05,.05,.02,BUCK,0,.63,.125));
  for(const sd of [-1,1]){const sp=K.box(.035,.42,.16,C,sd*.22,.47,-.07);sp.rotation.z=sd*.08;b.body.add(sp)}
  for(let i=0;i<5;i++){const t=K.box(.088,.08,.035,C,-.176+i*.088,.1-(i%2)*.03,-.156);b.body.add(t)}
  const w=wings(K,.24);w.position.set(0,.42,-.175);w.rotation.y=Math.PI;b.body.add(w)}
 b.hair=K.group();b.head.add(b.hair);g.userData.b=b;return {g,b}}
// a blade on its mobility-gear handle: grip pivot at the fist (y=-.38 on the forearm). The handle sits in the fist, the
// long thin blade comes out of its front along -y (o.side moves the blade beside the forearm so a reverse grip lies
// along the outside of the arm). The blade is segmented by diagonal score lines and cut off square at a slant.
function odmBlade(K,side=1,L=.72){const g=K.group();g.position.y=-.38;const s=K.group();g.add(s);
 s.add(K.box(.05,.15,.06,MET2,0,.03,0),K.box(.056,.04,.07,MET,0,-.05,0),K.box(.03,.06,.02,MET,0,.0,.045),K.box(.035,.08,.03,0x3a3e46,0,.08,-.03));
 const bl=K.group();bl.position.set(side*.05,-.06,0);s.add(bl);
 bl.add(K.box(.03,L,.07,BLADE,0,-L/2,0),K.box(.032,L-.02,.014,0xffffff,0,-L/2-.01,.03),K.box(.032,L,.012,BLADE2,0,-L/2,-.03));
 for(let i=1;i<6;i++){const ln=K.box(.034,.012,.074,BLADE2,0,-i*L/6,0);ln.rotation.x=.5;bl.add(ln)}
 {const t=K.box(.031,.07,.07,BLADE,0,-L-.02,-.01);t.rotation.x=-.6;bl.add(t)}
 g.userData={s,blade:bl,len:L};return g}

// ---------- Levi ----------
function leviBuild(K){const {g,b}=scout(K,{hip:.72,legH:.68,neck:.64});
 aotFace(K,b,{eye:0x5a6470,ew:.072,eh:.026,lid:0x101014,brow:0x131317,browTilt:.16,bags:true,mouth:0x9a6a62,mw:.05});
 // undercut: the sides and back of the head shaved dark below the hair line
 b.head.add(K.box(.012,.15,.2,UND,-.142,.1,-.02),K.box(.012,.15,.2,UND,.142,.1,-.02),K.box(.27,.15,.012,UND,0,.1,-.132),K.box(.25,.05,.012,UND,0,.03,-.13));
 // the hair: a full cap over the crown, longer on top, falling to the ears at the sides and to the shaved line behind;
 // parted in the middle, the bangs falling in clumps to both sides of the forehead, one lock down between the eyes
 b.hair.add((()=>{const c=K.ball(.195,HAIR,0,.27,-.01,1);c.scale.set(1.07,.55,1.07);return c})(),(()=>{const c=K.ball(.18,0x1c1c22,0,.2,-.06,1);c.scale.set(1.08,.72,.9);return c})());
 for(const sd of [-1,1]){for(let i=0;i<4;i++)b.hair.add(strand(K,i%2?0x1c1c22:HAIR,[[sd*(.01+i*.03),.38,.11],[sd*(.06+i*.035),.32,.155],[sd*(.11+i*.025),.235-i*.02,.156]],.04,.014));
  b.hair.add(strand(K,HAIR,[[sd*.13,.33,.04],[sd*.16,.24,.06],[sd*.165,.14,.05]],.05,.018),strand(K,HAIR,[[sd*.1,.36,-.1],[sd*.15,.27,-.13],[sd*.16,.2,-.1]],.05,.02))}
 b.hair.add(strand(K,HAIR,[[.01,.37,.12],[.0,.3,.155],[-.005,.24,.153]],.026,.01));
 b.hair.add((()=>{const c=K.ball(.18,HAIR,0,.23,-.07,1);c.scale.set(1.08,.62,.98);return c})());
 // both blades in a reverse grip
 b.gripR=odmBlade(K,1);b.aRf.add(b.gripR);b.gripL=odmBlade(K,-1);b.aLf.add(b.gripL);b.grip=b.gripR;b.blade=b.gripR.userData.blade;b.bladeL=b.gripL.userData.blade;b.bladeLen=.72;
 b.gripR.rotation.x=b.gripL.rotation.x=LST.levi.sw;g.userData.b=b;return g}
// his stance (the Blade Set card and the anime): weight low, both arms loose and forward, the blades reversed so they
// run back along the outside of his forearms. Pose keys sw / swl turn the right / left blade in its grip (relative to
// the forearm: 0 = straight on from the fist, PI = back along the arm).
const LST={levi:{aR:-.35,aRz:.16,aRf:-.6,aL:-.35,aLz:-.16,aLf:-.6,sw:2.75,swl:2.75}};
function leviIdle(f,t,dt){const b=f.b,p=f.pose;if(!b.gripR)return;const tg=LST.levi;const k=1-Math.exp(-(f.prate||12)*dt);
 b.gripR.rotation.x+=((p.sw??tg.sw)-b.gripR.rotation.x)*k;b.gripL.rotation.x+=((p.swl??tg.swl)-b.gripL.rotation.x)*k;b.gripR.rotation.z+=((p.swz??0)-b.gripR.rotation.z)*k;b.gripL.rotation.z+=((p.swlz??0)-b.gripL.rotation.z)*k;
 if(p.aR!=null||p.aRf!=null||p.aL!=null||p.aLf!=null)return;
 for(const a of ['aR','aL']){b[a].rotation.x+=(tg[a]-b[a].rotation.x)*k;b[a].rotation.z+=(tg[a+'z']-b[a].rotation.z)*k;b[a+'f'].rotation.x+=(tg[a+'f']-b[a+'f'].rotation.x)*k}}
F.levi={height:1.62,idle:leviIdle,build:K=>leviBuild(K)};
const L0={aR:-.35,aRz:.16,aRf:-.6,aL:-.35,aLz:-.16,aLf:-.6,sw:2.75,swl:2.75,twist:0,lean:0,crouch:0,look:0,lL:0,lR:0};

// ---------- helpers ----------
const FR=(K,me,dx=1.2,df=0)=>me.pos.clone().add(K.V(dx,0,0)).addScaledVector(fwd(K,me),df);
const tipOf=(K,me,side='R',at=1)=>{me.o.updateMatrixWorld(true);const bl=side==='R'?me.b.blade:me.b.bladeL;return bl?bl.localToWorld(K.V(0,-.72*at,0)):K.hand(me,side==='R'?'aR':'aL')};
// a pale wake behind one blade (side 'R' / 'L') from t0 to t1
function smear(K,me,side,t0,t1,col=0xeef6ff,at=1,life=.2){const o0=me.o;let last=null;K.at(t0,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const p=tipOf(K,me,side,at),q=tipOf(K,me,side,at*.35);
  if(last){const m=new K.T.Mesh(new K.T.BufferGeometry(),K.BM(col,.8));const v=new Float32Array([...last[0].toArray(),...last[1].toArray(),...p.toArray(),...last[1].toArray(),...q.toArray(),...p.toArray()]);m.geometry.setAttribute('position',new K.T.BufferAttribute(v,3));
   m.material.side=K.T.DoubleSide;m.material.depthWrite=false;m.castShadow=false;K.add(m,(e2)=>{m.material.opacity=.8*(1-e2.t/life);if(e2.t>=life){m.geometry.dispose();return false}return true})}
  last=[p,q];return e.t<t1-t0}))}
// the anchor launcher on his hip (sd -1 left, 1 right) in world space
const hip=(K,f,sd=1)=>{f.o.updateMatrixWorld(true);return f.b.body.localToWorld(K.V(sd*.2,.09,.08))};
// a cable from a to b (functions giving world points) for dur seconds, with the anchor's barbed head at b
function wire(K,fa,fb,t0,dur){K.at(t0,()=>{const w=fxBox(K,.04,.04,1,0x24242a,1),hd=fxBox(K,.09,.09,.14,0x6a6e78,1);const p0=fa(),q0=fb();if(!p0||!q0)return;w.position.copy(p0);hd.position.copy(q0);
  const out=.07;K.add(w,(e)=>{const p=fa(),q=fb();if(!p||!q)return false;const k=clamp01(e.t/out),qq=p.clone().lerp(q,k);w.position.copy(p).lerp(qq,.5);w.scale.z=Math.max(.01,p.distanceTo(qq));w.lookAt(qq);hd.position.copy(qq);hd.lookAt(qq.clone().add(qq.clone().sub(p)));return e.t<dur});K.add(hd,(e)=>e.t<dur)})}
// a puff of gas from the mobility gear (white, swelling, drifting, fading)
function gas(K,p,n=1,s=.09){for(let i=0;i<n;i++){const m=fxBox(K,s,s,s,0xf2f2ee,.65);m.position.copy(p).add(K.V((Math.random()-.5)*.12,(Math.random()-.5)*.12,(Math.random()-.5)*.12));const v=K.V((Math.random()-.5)*.6,.25+Math.random()*.3,(Math.random()-.5)*.6);
  K.add(m,(e,dt)=>{m.position.addScaledVector(v,dt);m.scale.setScalar(1+e.t*5);m.material.opacity=.65*(1-e.t/.45);return e.t<.45})}}
// titan steam: big soft white puffs rising off a wound
function steam(K,p,n=6,s=.2){for(let i=0;i<n;i++){const m=fxBox(K,s,s,s,0xf4f2ee,.55);m.position.copy(p).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.3,(Math.random()-.5)*.4));const v=K.V((Math.random()-.5)*.4,.8+Math.random()*.8,(Math.random()-.5)*.4);m.rotation.set(Math.random()*3,Math.random()*3,0);
  K.add(m,(e,dt)=>{m.position.addScaledVector(v,dt);v.multiplyScalar(.97);m.scale.setScalar(1+e.t*3);m.material.opacity=.55*(1-e.t/1.1);return e.t<1.1})}}
const blood=(K,p,n=6)=>{for(let i=0;i<n;i++)spray(K,p,i%2?0x8a1414:0xb02020,.8)};
// fly on the mobility gear: from wherever he is at t0 to `to` (a world point, y = height) over d seconds along an arc
// that rises h above the straight line; the cable runs from his hip to o.anchor (a point or a function) and gas puffs
// out behind him; he faces where he is going unless o.face===false. He keeps whatever height `to` has at the end.
function zip(K,me,to,t0,d,o={}){const o0=me.o,a=K.V();me.flags.hold=Math.max(me.flags.hold||0,K.now()+t0+d+(o.extra??.15));const h=o.h??.6;
 K.at(t0,()=>{if(me.o!==o0)return;a.copy(me.pos);const T=typeof to==='function'?to():to.clone();
  K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/d),q=o.lin?k:ease(k);me.pos.lerpVectors(a,T,q);me.pos.y=lerp(a.y,T.y,q)+Math.sin(q*Math.PI)*h;me.o.position.y=me.pos.y;me.vel.set(0,0,0);
   if(o.face!==false){const dx=T.x-a.x,dz=T.z-a.z;if(Math.hypot(dx,dz)>.05){let y=Math.atan2(dx,dz);const c=me.o.rotation.y;while(y-c>Math.PI)y-=Math.PI*2;while(y-c<-Math.PI)y+=Math.PI*2;me.o.rotation.y=y}}
   if(Math.random()<.55)gas(K,hip(K,me,Math.random()<.5?-1:1).add(K.V(0,0,0)),1);return k<1})});
 if(o.anchor){const an=typeof o.anchor==='function'?o.anchor:()=>o.anchor;wire(K,()=>me.o===o0?hip(K,me,1):null,an,t0-(o.lead??.06),d+(o.lead??.06)-.02);if(o.two)wire(K,()=>me.o===o0?hip(K,me,-1):null,()=>an().add(K.V(.25,0,.1)),t0-(o.lead??.06),d+(o.lead??.06)-.02)}}
// drop from a height back onto the ground at `to` in d seconds (a short fall, knees soaking it up)
function drop(K,me,to,t0,d){const o0=me.o,a=K.V();K.at(t0,()=>{if(me.o!==o0)return;a.copy(me.pos);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/d);me.pos.lerpVectors(a,to,ease(k));me.pos.y=a.y*(1-k*k);me.o.position.y=me.pos.y;me.vel.set(0,0,0);if(k>=1)K.dust(me.pos,4,.2,0xb8a888,.5);return k<1})})}
// spin the fighter's whole body (a quaternion about an axis through his middle), keeping his feet point as the
// rotation's pivot; reset() puts him upright again
function tumble(K,me,axisFn,angFn,t0,d){const o0=me.o;K.at(t0,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/d);const q=new K.T.Quaternion().setFromAxisAngle(axisFn(),angFn(k));
  const yaw=new K.T.Quaternion().setFromAxisAngle(K.V(0,1,0),me.o.rotation.y);me.o.quaternion.copy(q.multiply(yaw));if(k>=1){me.o.rotation.set(0,me.o.rotation.y,0)}return k<1}))}
// Face the opponent from the landing spot before a queued support pose can lock
// our heading again. A victory finisher takes over orientation immediately.
function faceAfterCrossing(K,me,foe,start,d){
 const actor=me.o;
 K.at(start,()=>{if(me.o!==actor||me.won||me.flags.gone)return;
 const from=actor.rotation.y;
 const x=foe.pos.x-me.home.x,z=foe.pos.z-me.home.z;
 const yaw=Math.hypot(x,z)>.1?Math.atan2(x,z):me.face;
 const delta=Math.atan2(Math.sin(yaw-from),Math.cos(yaw-from));
 K.add(K.group(),(e)=>{if(me.o!==actor||me.won||me.flags.gone)return false;
  const k=clamp01(e.t/d);actor.rotation.y=from+delta*k*k*(3-2*k);return k<1;
 });
 });
}
const nape=(K,foe,f)=>foe.pos.clone().add(K.V(0,foe.h*.86,0)).addScaledVector(f,.18*(foe.h/1.8));
const hideBlades=(me,v)=>{if(me.b.gripR){me.b.gripR.visible=v;me.b.gripL.visible=v}};

// ---------- moves ----------
// Blade Set (the card: Levi in the air, both blades out, a white streak of steel): a short hop on the gear straight at
// the enemy, a backhand cut across with the right blade and the left one following the other way, then back
MV.blades=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),big=foe.h>2.4,sp=foe.pos.clone().addScaledVector(f,-(.45+.5*foe.h/1.8)).setY(big?foe.h*.42:.25);zip(K,me,sp,.0,.2,{h:.35,anchor:()=>K.chest(foe),extra:.6});drop(K,me,me.home.clone().lerp(sp.clone().setY(0),.6),.5,big?.3:.18);
 swing(K,me,[[0,{...L0}],[.16,{aR:-1.5,aRz:-.95,aRf:-1.3,sw:1.9,aL:-.6,aLz:.3,aLf:-1.2,swl:2.4,twist:.55,lean:.2,crouch:.15,lL:-.9,lR:-.3}],
  [.27,{aR:-1.45,aRz:.95,aRf:-.15,sw:1.7,twist:-.55,lean:.25},'in'],[.36,{aL:-1.45,aLz:-.95,aLf:-.15,swl:1.7,twist:.5,aR:-.8,aRz:.4,aRf:-.6},'in'],[.6,{twist:0,lean:.1,crouch:.25,lL:-.2,lR:.15}],[.85,L0]],{hold:.1,rate:38});
 smear(K,me,'R',.18,.3);smear(K,me,'L',.28,.38);
 K.at(.27,()=>{const p=K.chest(foe);K.impact(.06,1.4);K.knock(foe,.3,.05);blood(K,p,4);spray(K,p,0xffffff,1)});K.at(.37,()=>{const p=K.chest(foe).add(K.V(0,.15,0));K.impact(.05,1.1);blood(K,p,3)});
 K.hop(me,null,big?.9:.8);return .27};
// ODM Gear (the card: the gear in its case - the handles, blade boxes, tanks): he fires both anchors into the enemy's
// shoulder, the reels yank him up and round its flank in a wide swing high over the field, he lets go at the top and
// drops back to his place, gas streaming
MV.odm=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=K.V(f.z,0,-f.x),home=me.pos.clone();const sh=()=>foe.pos.clone().add(K.V(0,foe.h*.8,0));
 const p1=foe.pos.clone().addScaledVector(f,-.9).addScaledVector(sd,1.5).setY(foe.h*.6+.4),p2=foe.pos.clone().addScaledVector(f,.6).addScaledVector(sd,1.2).setY(foe.h*.9+.6);
 swing(K,me,[[0,{...L0}],[.1,{aR:-2.6,aRz:.3,aRf:-.2,aL:-2.6,aLz:-.3,aLf:-.2,crouch:.3,lean:-.1}],[.25,{aR:-.6,aRz:.4,aRf:-.9,aL:-.6,aLz:-.4,aLf:-.9,crouch:0,lL:-1.3,lR:-.5,lean:.35}],[.9,{lL:-1.1,lR:-.7,lean:.2}],[1.15,{lL:-.2,lR:.1,lean:0,crouch:.3}],[1.45,L0]],{hold:.1,rate:22});
 zip(K,me,p1,.12,.36,{h:.5,anchor:sh,two:true,extra:1.3});zip(K,me,p2,.48,.32,{h:.4,anchor:sh,two:true,face:false});
 K.at(.5,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const d=foe.pos.clone().sub(me.pos).setY(0);me.o.rotation.y=Math.atan2(d.x,d.z)+Math.PI/2*Math.sign(sd.x||1);return e.t<.3}));
 K.at(.82,()=>{if(me.o!==o0)return;gas(K,hip(K,me,1),6,.14);streaks(K,me.pos.clone().add(K.V(0,.8,0)),sd,6,0xffffff)});drop(K,me,home,.82,.4);
 K.at(.82,()=>{if(me.o===o0)tumble(K,me,()=>sd.clone().cross(K.V(0,1,0)).normalize(),k=>k*Math.PI*2,0,.38)});return 0};
// Thunder Spear (the card: Hange with the spear and its plans): he swings in close on the gear, levels his arm and the
// spear launches off it, point first, trailing its cord; it buries itself in the enemy, he peels away, and a beat
// later it blows: a fireball, black smoke and embers
MV.thunder_spear=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,1.6).setY(.9);zip(K,me,sp,0,.28,{h:.4,anchor:()=>K.chest(foe).add(K.V(0,.3,0)),extra:1.1});
 swing(K,me,[[0,{...L0}],[.25,{aR:-1.55,aRz:.05,aRf:-.05,sw:2.9,aL:-.5,aLz:-.3,aLf:-.8,lL:-1,lR:-.4,lean:.15}],[.48,{aR:-1.6,aRf:0}],[.6,{aR:-.8,aRf:-.6,lL:-.3,lR:.2,lean:-.1}],[1.0,L0]],{hold:.1,rate:30});
 const spear=K.group(K.cyl(.045,.045,.5,0x6a6e78,0,0,0,6),K.cone(.06,.16,0xb8bcc4,0,.32,0,6),K.box(.12,.1,.02,0x3a3e46,0,-.22,0),K.box(.02,.1,.12,0x3a3e46,0,-.22,0));spear.visible=false;
 K.at(.4,()=>{if(me.o!==o0)return;const a=K.hand(me,'aR').addScaledVector(f,.25),b=K.chest(foe).add(K.V(0,.15,0)).addScaledVector(f,-.12*(foe.h/1.8));spear.position.copy(a);spear.visible=true;spear.quaternion.setFromUnitVectors(K.V(0,1,0),b.clone().sub(a).normalize());
  K.add(spear,(e)=>{const k=clamp01(e.t/.14);spear.position.lerpVectors(a,b,k);if(k<1&&Math.random()<.8)gas(K,spear.position,1,.06);return e.t<.6});wire(K,()=>me.o===o0?K.hand(me,'aR'):null,()=>spear.position.clone(),0,.5);
  K.at(.15,()=>{K.impact(.04,1);K.knock(foe,.15,0);spray(K,b,0x8a1414,1)})});
 zip(K,me,spotBy(K,me,foe,2.6).setY(.4),.62,.22,{h:.3,face:false});drop(K,me,me.home.clone(),.86,.25);
 K.at(1.0,()=>{const p=spear.position.clone();K.impact(.12,2.6);K.knock(foe,1.1,.3);K.ring(p,0xffb040,1.5,.3,.7);
  const T=K.T,fb=new T.Mesh(new T.SphereGeometry(.75,12,9),K.BM(0xffb040,.95)),core=new T.Mesh(new T.SphereGeometry(.45,10,8),K.BM(0xfff2b0,1));fb.position.copy(p);core.position.copy(p);fb.castShadow=core.castShadow=false;fb.renderOrder=5;core.renderOrder=6;
  K.add(fb,(e)=>{fb.scale.setScalar(.4+e.t*3);fb.material.opacity=.95*(1-e.t/.45);fb.material.color.lerpColors(new T.Color(0xffc050),new T.Color(0xc0401a),clamp01(e.t/.4));return e.t<.45});K.add(core,(e)=>{core.scale.setScalar(.5+e.t*2.4);core.material.opacity=1-e.t/.25;return e.t<.25});
  for(let i=0;i<10;i++){const m=fxBox(K,.26,.26,.26,i%2?0x2a2624:0x3e3834,.85);m.position.copy(p).add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.5,(Math.random()-.5)*.6));const v=K.V((Math.random()-.5)*1.6,.6+Math.random()*1.2,(Math.random()-.5)*1.6);
   K.add(m,(e,dt)=>{m.position.addScaledVector(v,dt);v.multiplyScalar(.95);m.scale.setScalar(1+e.t*2.5);m.material.opacity=.85*(1-e.t/1.2);return e.t<1.2})}
  for(let i=0;i<14;i++)spray(K,p,Math.random()<.5?0xffb040:0xff6a1a,1.4);K.scorch&&K.scorch(foe.pos.clone().setY(.06),1,0x2a1a14,.5,3)});
 K.lamp(0xffa040,(e)=>e.t<1.6&&[K.chest(foe),e.t<1.0?0:Math.max(0,.55-(e.t-1.0)*.9)],.6);return 1.0};
// Cleaning Kit (the card: the squad on their knees scrubbing the floor, Levi with his kerchief): blades away, kerchief
// tied over his hair and a cloth over his mouth, he kneels and scrubs the ground in hard little circles, dust
// lifting off; he stands, inspects the rag with disgust and flicks it away; the spot around him gleams
MV.cleaning=(K,me)=>{const o0=me.o;me.flags.hold=K.now()+2.0;const b=me.b;
 const scarf=K.group(K.box(.31,.12,.29,0xf4f2ec,0,.31,-.01),K.box(.3,.06,.3,0xf4f2ec,0,.37,-.02),K.box(.08,.06,.06,0xe8e6de,0,.28,-.17),K.box(.06,.12,.02,0xe8e6de,0,.2,-.185));
 const mask=K.box(.3,.1,.03,0xf4f2ec,0,.09,.142),mk2=K.box(.3,.1,.03,0xf4f2ec,0,.09,-.122);const rag=K.box(.14,.03,.12,0xd8d0b8,0,-.44,.03);
 K.at(.15,()=>{if(me.o!==o0)return;hideBlades(me,false);b.hair.visible=false;b.head.add(scarf,mask,mk2);b.aRf.add(rag)});
 swing(K,me,[[0,{...L0}],[.15,{aR:-1.2,aRz:-.3,aRf:-1.8,aL:-1.2,aLz:.3,aLf:-1.8,look:.05}],[.4,{aR:-.9,aRz:.05,aRf:-.6,aL:-.3,aLz:-.1,aLf:-.3,crouch:.5,lean:.55,lL:-1.0,lR:.3,look:-.35}],
  [1.25,{aR:-.9,crouch:.5,lean:.55}],[1.45,{aR:-1.3,aRz:-.1,aRf:-1.4,crouch:0,lean:0,lL:0,lR:0,look:-.15,aL:-.1,aLf:-.1}],[1.7,{aR:-1.0,aRz:.8,aRf:-.4}],[1.95,L0]],{hold:.1,rate:20});
 K.at(.45,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.pose.aRz=Math.sin(e.t*20)*.25;me.pose.aRf=-.6+Math.cos(e.t*20)*.15;if(Math.random()<.5){const p=K.hand(me,'aR');const m=fxBox(K,.07,.07,.07,0xb8aa90,.7);m.position.copy(p).setY(.1);K.add(m,(e2,dt)=>{m.position.y+=dt*.6;m.scale.setScalar(1+e2.t*3);m.material.opacity=.7*(1-e2.t/.6);return e2.t<.6})}return e.t<.75}));
 K.at(1.75,()=>{if(me.o!==o0)return;b.aRf.remove(rag);const p=K.hand(me,'aR');rag.position.copy(p);const v=fwd(K,me).multiplyScalar(-1).add(K.V(1.2,1.4,0));K.add(rag,(e,dt)=>{v.y-=9.8*dt;rag.position.addScaledVector(v,dt);rag.rotation.x+=dt*8;return rag.position.y>.03&&e.t<1})});
 K.at(1.3,()=>{K.flatRing(me.pos.clone().setY(.07),0xfff8e0,1.2,.5,.5);for(let i=0;i<10;i++){const s=fxBox(K,.04,.12,.04,0xffffff,.9);s.position.copy(me.pos).add(K.V((Math.random()-.5)*1.4,.1+Math.random()*.6,(Math.random()-.5)*1.4));K.add(s,(e)=>{s.scale.setScalar(Math.sin(Math.min(1,e.t/.4)*Math.PI));s.rotation.y=e.t*6;return e.t<.4})}});
 K.at(1.95,()=>{if(me.o!==o0)return;b.head.remove(scarf,mask,mk2);b.hair.visible=true;hideBlades(me,true)});return 1.3};
// Survey Corps Cloak (the card: the green cloak laid over a fallen comrade): he turns his back to the enemy, sweeps the
// cloak round himself, hood up, the Wings of Freedom spread across it, and braces; it settles back over his shoulders
MV.cloak=(K,me)=>{const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+1.5;const T=K.T;
 swing(K,me,[[0,{...L0}],[.25,{aR:-.9,aRz:.9,aRf:-1.2,aL:-.9,aLz:-.9,aLf:-1.2,twist:.6,crouch:.15}],[.55,{aR:-.6,aRz:-.5,aRf:-1.8,aL:-.6,aLz:.5,aLf:-1.8,twist:0,crouch:.25,look:.2}],[1.1,{crouch:.25}],[1.4,L0]],{hold:.1,rate:22});
 const cl=K.group();const c=new T.Mesh(new T.CylinderGeometry(.3,.5,1.05,14,1,true,-Math.PI*.95,Math.PI*1.9),K.M(CLOAK));c.material.side=T.DoubleSide;c.position.y=.55;cl.add(c);
 const hood=new T.Mesh(new T.SphereGeometry(.19,10,8,0,Math.PI*2,0,Math.PI*.6),K.M(CLOAK2));hood.position.y=1.42;hood.scale.set(1.05,1.05,1.12);cl.add(hood);const w=wings(K,.36);w.position.set(0,.72,-.5);w.rotation.y=Math.PI;cl.add(w);
 cl.position.copy(me.pos);cl.visible=false;
 K.at(.3,()=>{if(me.o!==o0)return;cl.visible=true;K.add(cl,(e)=>{if(me.o!==o0)return false;cl.position.copy(me.pos);cl.rotation.y=me.o.rotation.y;const k=clamp01(e.t/.25),out=e.t>.85?clamp01((e.t-.85)/.2):0;const s=(1-out);
   c.scale.set(s*(.6+.4*k)+(1-s)*.01,1,s*(.6+.4*k)+.01);c.rotation.y=(1-k)*2.5;hood.visible=out<.5;w.visible=k>.6&&out<.5;w.position.z=-.5*(.6+.4*k);return e.t<1.05})});
 K.at(.55,()=>{K.ring(K.chest(me),0xa8d8b0,1,.3,.5);K.impact(.03,.8)});K.lamp(0x9ad8a8,(e)=>e.t<1.4&&[K.chest(me),e.t<.4?0:e.t<1?.28:Math.max(0,.28-(e.t-1)*.7)],.3);return 0};
// Black Tea (the card: his cup and saucer): he puts the blades away and lifts the cup the way he always does - fingers
// round the RIM from above, not by the handle - takes a slow sip, steam curling off it, and lowers it
MV.black_tea=(K,me)=>{S3.tj.body(K,me,[[.3,{lean:-.05,twist:.1,lL:-.08,lR:.06}],[1.0,{lean:-.1,twist:.1,lL:-.08,lR:.06}],[1.85,{lean:-.04}],[2.1,{}]]);const o0=me.o;me.flags.hold=K.now()+1.9;const b=me.b;
 const cup=K.group(K.cyl(.06,.045,.08,0xf4f2ec,0,-.02,0,10),K.cyl(.054,.054,.012,0x6a3a1a,0,.018,0,10),K.box(.02,.04,.03,0xf4f2ec,.065,-.02,0));cup.position.set(0,-.43,.06);cup.scale.setScalar(1.6);
 const sauc=K.cyl(.14,.12,.02,0xf4f2ec,0,-.4,.05,10);
 K.at(.15,()=>{if(me.o!==o0)return;hideBlades(me,false);b.aRf.add(cup);b.aLf.add(sauc)});
 swing(K,me,[[0,{...L0}],[.3,{aR:-.9,aRz:-.15,aRf:-1.2,aL:-.6,aLz:.2,aLf:-1.1,look:0}],[.75,{aR:-.75,aRz:-.32,aRf:-2.35,look:.22,aL:-.6,aLz:.2,aLf:-1.1}],[1.25,{aR:-.75,aRz:-.32,aRf:-2.35,look:.25}],[1.55,{aR:-.9,aRz:-.15,aRf:-1.2,look:0}],[1.85,L0]],{hold:.1,rate:16});
 K.at(.2,()=>K.add(K.group(),(e)=>{if(me.o!==o0||!cup.parent)return false;cup.rotation.x=e.t>.8&&e.t<1.3?-.5:0;if(Math.random()<.25){me.o.updateMatrixWorld(true);const p=cup.localToWorld(K.V(0,.05,0));const s=fxBox(K,.04,.08,.04,0xffffff,.45);s.position.copy(p);K.add(s,(e2)=>{s.position.y+=.006;s.position.x+=Math.sin(e2.t*9)*.004;s.material.opacity=.45*(1-e2.t/.7);return e2.t<.7})}return e.t<1.6}));
 K.at(1.0,()=>{for(let i=0;i<8;i++){const s=fxBox(K,.05,.05,.05,i%2?0xa8e8a0:0xfff0c0,.85);s.position.copy(me.pos).add(K.V((Math.random()-.5)*.6,Math.random()*.4,(Math.random()-.5)*.6));K.add(s,(e)=>{s.position.y+=.012;s.material.opacity=.85*(1-e.t/.8);return e.t<.8})}});
 K.at(1.85,()=>{if(me.o!==o0)return;b.aRf.remove(cup);b.aLf.remove(sauc);hideBlades(me,true)});return 1.0};
// Ackerman Power (the card: an Ackerman feeling the power wake): he doubles over clutching his head as it hits him,
// white streaks shooting out from it, then straightens with his eyes lit and drops into his stance; for a moment he
// moves so fast he leaves afterimages, stepping left and right
MV.ackerman_awaken=(K,me)=>{const o0=me.o,f=fwd(K,me),sd=K.V(f.z,0,-f.x),home=me.pos.clone();me.flags.hold=K.now()+1.7;
 swing(K,me,[[0,{...L0}],[.2,{aR:-2.4,aRz:-.5,aRf:-1.9,aL:-1.2,aLz:.4,aLf:-1.6,lean:.45,crouch:.25,look:-.3}],[.6,{lean:.5,crouch:.28}],[.8,{...L0,crouch:.32,lean:.15,look:.05,aR:-.2,aRz:.3,aRf:-.4,aL:-.2,aLz:-.3,aLf:-.4,sw:2.95,swl:2.95}],[1.5,{crouch:.32,lean:.15}],[1.7,L0]],{hold:.1,rate:26});
 K.at(.3,()=>{if(me.o!==o0)return;const c=K.head(me);for(let i=0;i<14;i++){const a=i/14*Math.PI*2,d=K.V(Math.cos(a),Math.sin(a)*.7+.2,Math.sin(a*1.3)*.4).normalize();const s=fxBox(K,.03,.03,.5,i%3?0xffffff:0xcfe0ff,.9);s.position.copy(c).addScaledVector(d,.3);s.lookAt(c.clone().addScaledVector(d,2));K.add(s,(e)=>{s.position.addScaledVector(d,.04);s.material.opacity=.9*(1-e.t/.3);return e.t<.3})}K.ring(c,0xffffff,.7,.25,.6)});
 K.at(.8,()=>{if(me.o!==o0)return;me.o.updateMatrixWorld(true);for(const sx of [-1,1]){const g=fxBox(K,.05,.025,.02,0xe8f0ff,1);g.position.copy(me.b.head.localToWorld(K.V(sx*.065,.165,.16)));K.add(g,(e)=>{me.o.updateMatrixWorld(true);g.position.copy(me.b.head.localToWorld(K.V(sx*.065,.165,.16)));g.material.opacity=Math.max(0,1-e.t/.6);return e.t<.6})}});
 const ghost=(t,to)=>K.at(t,()=>{if(me.o!==o0)return;S3.ich&&S3.ich.ghostOf?S3.ich.ghostOf(K,me,.35,.45):0;const a=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.07);me.pos.lerpVectors(a,to,k);return k<1});K.dust(me.pos,3,.18,0xb8a888,.4)});
 ghost(1.0,home.clone().addScaledVector(sd,.7));ghost(1.18,home.clone().addScaledVector(sd,-.7));ghost(1.36,home);
 K.lamp(0xc8d8ff,(e)=>e.t<1.7&&[K.head(me),e.t<.25?0:e.t<1.3?.3:Math.max(0,.3-(e.t-1.3)*.8)],.35);return 0};
// Nape Cut (the card: Levi carving through a titan's nape, blue-white slashes): he fires into the enemy's back, the
// reels whip him up over its shoulder, he turns over in the air and comes down on the nape spinning, both blades
// carving a block out of it; it tears away in a gout of steam; he kicks off and drops home
MV.nape_cut=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=K.V(f.z,0,-f.x);const N=()=>nape(K,foe,f);
 const up=foe.pos.clone().addScaledVector(f,.55).addScaledVector(sd,.35).setY(foe.h+.5);
 zip(K,me,up,0,.4,{h:.6,anchor:N,two:true,extra:1.4});
 swing(K,me,[[0,{...L0}],[.3,{aR:-2.7,aRz:.2,aRf:-.3,sw:1.6,aL:-2.7,aLz:-.2,aLf:-.3,swl:1.6,crouch:.3,lL:-1.4,lR:-1.2,lean:.4}],[.62,{aR:-1.0,aRz:.3,aRf:-.5,sw:1.4,aL:-1.0,aLz:-.3,aLf:-.5,swl:1.4,lean:.7},'in'],[.8,{aR:-.6,aL:-.6,lean:.5}],[1.25,{...L0,lL:-.2,lR:.1}],[1.45,L0]],{hold:.1,rate:30});
 K.at(.42,()=>{if(me.o===o0)tumble(K,me,()=>sd.clone(),k=>k*Math.PI*2*K.toward(me)*(f.z>=0?1:-1),0,.28)});
 zip(K,me,()=>N().addScaledVector(f,.25).add(K.V(0,.15,0)),.42,.2,{h:.15,face:false,lin:true});
 smear(K,me,'R',.5,.68,0xd8ecff);smear(K,me,'L',.52,.7,0xd8ecff);
 K.at(.66,()=>{if(me.o!==o0)return;const p=N();K.impact(.1,2.2);K.knock(foe,.2,0);K.pose(foe,{lean:.5,crouch:.2,look:.4},.6);blood(K,p,8);steam(K,p,8,.18);
  const chunk=K.group(K.box(.34*(foe.h/1.8)**.5,.14,.22,0xb85a52),K.box(.3*(foe.h/1.8)**.5,.04,.2,0xe8a8a0,0,.08,0));chunk.position.copy(p);const v=f.clone().multiplyScalar(2).add(K.V(0,2.5,0)).addScaledVector(sd,.6);
  K.add(chunk,(e,dt)=>{v.y-=9.8*dt;chunk.position.addScaledVector(v,dt);chunk.rotation.x+=dt*7;chunk.rotation.z+=dt*4;if(Math.random()<.4)steam(K,chunk.position,1,.12);return chunk.position.y>.08&&e.t<1.4})});
 K.at(.72,()=>{if(me.o!==o0)return;gas(K,hip(K,me,1),5,.13)});drop(K,me,me.home.clone(),.78,.45);faceAfterCrossing(K,me,foe,.80,.38);
 K.at(.66,()=>K.add(K.group(),(e)=>{if(e.t>.9)return false;steam(K,N(),1,.16);return true}));return .66};
// Spinning Slash (the card: Levi spinning like a drill toward the Beast Titan, a vortex of blade light round him):
// he fires an anchor deep into the enemy, lies flat along the cable and spins along it like a drill, both blades out
// sweeping a spiral; four cuts tear across the enemy as he bores past, and he comes out the far side and lands
MV.spin_slash=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=K.V(f.z,0,-f.x);const a0=me.pos.clone().setY(.7),mid=K.chest(foe).addScaledVector(sd,.25),out=foe.pos.clone().addScaledVector(f,1.4).addScaledVector(sd,.5).setY(Math.min(1.6,foe.h*.7));
 zip(K,me,a0,0,.14,{h:.2,extra:1.6});
 swing(K,me,[[0,{...L0}],[.14,{aR:-1.4,aRz:1.35,aRf:-.1,sw:1.6,aL:-1.4,aLz:-1.35,aLf:-.1,swl:1.6,lL:-.1,lR:.1,crouch:0,lean:0}],[1.0,{aR:-1.4,aRz:1.35,aL:-1.4,aLz:-1.35}],[1.25,{...L0,crouch:.3,lL:-.4,lR:.2}],[1.5,L0]],{hold:.1,rate:30});
 // lying along the cable (body axis = flight direction), the whole body rolling round that axis
 let dir=f.clone();K.at(.14,()=>{if(me.o!==o0)return;dir=mid.clone().sub(me.pos).normalize()});
 K.at(.14,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.8);const q=new K.T.Quaternion().setFromUnitVectors(K.V(0,1,0),dir);const roll=new K.T.Quaternion().setFromAxisAngle(dir,k*Math.PI*9);me.o.quaternion.copy(roll.multiply(q));
   if(k>=1){me.o.rotation.set(0,Math.atan2(-f.x,-f.z),0)}return k<1}));
 zip(K,me,mid,.16,.34,{h:0,anchor:()=>K.chest(foe).addScaledVector(f,.3),lin:true,face:false});zip(K,me,out,.5,.44,{h:.2,face:false,lin:true});
 smear(K,me,'R',.16,.94,0xa8d4ff,1,.2);smear(K,me,'L',.16,.94,0xa8d4ff,1,.2);
 for(const [t,dy] of [[.36,-.25],[.46,.0],[.56,.25],[.66,.5]])K.at(t,()=>{const p=K.chest(foe).add(K.V(0,dy*(foe.h/1.8),0));K.impact(.04,1.3);K.knock(foe,.12,0);blood(K,p,3);spray(K,p,0xffffff,1)});
 drop(K,me,out.clone().setY(0),.96,.25);K.at(1.15,()=>{if(me.o===o0)me.o.rotation.set(0,me.o.rotation.y,0)});K.hop(me,null,1.35);faceAfterCrossing(K,me,foe,1.38,.23);return .36};
// Humanity's Strongest (the card: Levi's face, blood-spattered, eyes cold): the Beast Titan fight. He comes out of
// nowhere on the cable and in a blur of passes takes the enemy apart: up the arm, across the eyes, through the backs of
// the knees, and lands behind it with the enemy falling forward onto its knees; he flicks the blood off his blades
MV.strongest=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=K.V(f.z,0,-f.x),H=foe.h,F0=foe.pos.clone();me.flags.hold=K.now()+2.5;
 const P=[F0.clone().addScaledVector(f,-.7).addScaledVector(sd,.9).setY(H*.55),F0.clone().addScaledVector(f,.6).addScaledVector(sd,-.8).setY(H*.85),F0.clone().addScaledVector(f,-.5).addScaledVector(sd,-.9).setY(H*.95),
  F0.clone().addScaledVector(f,.7).addScaledVector(sd,.8).setY(H*.3),F0.clone().addScaledVector(f,1.5).setY(.0)];
 const D=[.2,.16,.16,.16,.22];let t=.1;P.forEach((p,i)=>{zip(K,me,p,t,D[i],{h:i===4?.5:.1,anchor:()=>K.chest(foe).add(K.V(0,(i%2?.3:-.2)*H/1.8,0)),lin:i<4,extra:1});smear(K,me,'R',t,t+D[i],0xcfe8ff,1,.3);smear(K,me,'L',t,t+D[i],0xcfe8ff,1,.3);
  if(i<4)K.at(t+D[i]*.6,()=>{const pp=K.chest(foe).add(K.V(0,[-.1,.35,.4,-.45][i]*H/1.8,0));K.impact(.05,1.2+i*.2);blood(K,pp,4);if(H>2.4)steam(K,pp,2,.16);spray(K,pp,0xffffff,1)});t+=D[i]});
 swing(K,me,[[0,{...L0}],[.1,{aR:-2.2,aRz:.8,aRf:-.4,sw:1.6,aL:-.8,aLz:-.8,aLf:-.3,swl:1.6,lL:-1.2,lR:-.6,lean:.45,crouch:.1}],[.3,{aR:-.6,aRz:1.1,aL:-2.2,aLz:-1.1,twist:-.6}],[.46,{aR:-2.4,aRz:-.4,aL:-.5,aLz:.6,twist:.6}],[.62,{aR:-.4,aRz:1.2,aL:-2.4,aLz:-.5,twist:-.5}],
  [.78,{aR:-1.5,aRz:.6,aL:-1.5,aLz:-.6,twist:0,lean:.5}],[1.02,{...L0,crouch:.4,lean:.3,lL:-.5,lR:.4}],[1.4,{aR:-.3,aRz:.9,aRf:-.1,sw:2.95,aL:-.3,aLz:-.9,aLf:-.1,swl:2.95,crouch:.2,lean:0,look:.12}],[1.9,{look:.12}],[2.2,L0]],{hold:.1,rate:34});
 K.at(.1,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(e.t>.6)return false;me.o.rotation.x=Math.sin(e.t*16)*.6;return true}));K.at(.72,()=>{if(me.o===o0)me.o.rotation.x=0});
 K.at(1.0,()=>{K.impact(.12,2.6);K.pose(foe,{crouch:.45,lean:.45,look:.3,aR:-.4,aL:-.4},1.2);K.knock(foe,.3,0);K.dust(foe.pos,10,.4,0xb8a888,1.2)});
 K.at(1.45,()=>{if(me.o!==o0)return;for(const s of ['R','L']){const p=tipOf(K,me,s,.8);for(let i=0;i<5;i++){const d=fxBox(K,.04,.04,.04,0x9a1414,1);d.position.copy(p);const v=K.V((Math.random()-.5)*1.2,.6+Math.random(),(Math.random()-.5)*1.2).addScaledVector(s==='R'?sd:sd.clone().negate(),1.5);K.add(d,(e,dt)=>{v.y-=9.8*dt;d.position.addScaledVector(v,dt);return d.position.y>.03&&e.t<.8})}}});
 K.lamp(0x5a6a8a,(e)=>e.t<2.2&&[K.chest(foe),e.t<.1?0:e.t<1.2?.35:Math.max(0,.35-(e.t-1.2)*.5)],.3);K.hop(me,null,2.1);return .3};
// Beast Titan Takedown (the card: the Beast Titan among the giant trees of the forest): the great trees of the forest
// rise round the enemy; he fires from trunk to trunk, cutting on every pass - four cuts from four sides - while the
// enemy staggers and slows; then the trees sink away and he drops home
MV.beast_takedown=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=K.V(f.z,0,-f.x),H=foe.h,F0=foe.pos.clone();me.flags.hold=K.now()+3;
 // the trees stand on the far side of the enemy from the camera (the camera looks in from +x +z), so they frame the
 // fight instead of hiding it
 const TR=[[-2.1,1.1],[1.1,-2.1],[-2.3,-1.0],[-1.0,-2.4],[-2.7,.3]].map(([x,z])=>F0.clone().add(K.V(x,0,z)));const trees=[];
 for(const p of TR){const g=K.group();const tr=K.cyl(.26,.36,8,0x5a3e2a,0,4,0,8);g.add(tr,K.cyl(.3,.4,.6,0x4a3222,0,.3,0,8));for(let i=0;i<5;i++){const r=K.box(.06,1.2+Math.random(),.08,0x3e2a1c,Math.cos(i*1.3)*.34,3+i*.8,Math.sin(i*1.3)*.34);g.add(r)}
  for(let i=0;i<3;i++){const br=K.box(1.4,.14,.14,0x4a3222,.6,5.4+i*.9,0);br.rotation.y=i*2.1;br.rotation.z=.2;g.add(br);const lf=K.box(1.3,.5,1.1,i%2?0x2e5a2a:0x3a6a30,1.1,5.7+i*.9,0);lf.rotation.y=i*2.1;g.add(lf)}
  g.position.copy(p).setY(-8.5);g.traverse(m=>{if(m.isMesh)m.castShadow=false});trees.push(g)}
 K.at(0,()=>{trees.forEach((g,i)=>K.add(g,(e)=>{const up=clamp01((e.t-i*.05)/.35),dn=e.t>2.3?clamp01((e.t-2.3)/.4):0;g.position.y=-8.5*(1-ease(up))-8.5*ease(dn);if(up>0&&up<1&&Math.random()<.3)K.dust(g.position.clone().setY(0),2,.3,0x8a7a5a,.8);return e.t<2.75}))});
 const tp=(i,y)=>TR[i].clone().setY(y);
 const legs=[[TR[0],H*.5],[TR[1],H*.8],[TR[2],H*.35],[TR[3],H*.9]];let t=.45;
 const way=[F0.clone().addScaledVector(f,-.4).addScaledVector(sd,.4).setY(H*.5),F0.clone().addScaledVector(f,.3).addScaledVector(sd,-.4).setY(H*.75),F0.clone().addScaledVector(f,-.2).addScaledVector(sd,-.45).setY(H*.3),F0.clone().addScaledVector(f,.35).addScaledVector(sd,.45).setY(H*.9)];
 zip(K,me,tp(0,1.6),.2,.25,{h:.4,anchor:tp(0,3.4),extra:2.6});
 way.forEach((w,i)=>{const nx=TR[i+1];zip(K,me,w,t,.14,{h:.1,anchor:nx.clone().setY(2.8+i*.3),lin:true});zip(K,me,nx.clone().addScaledVector(nx.clone().sub(F0).setY(0).normalize(),-.5).setY(1.4+i*.25),t+.14,.16,{h:.2,anchor:nx.clone().setY(2.8+i*.3)});
  smear(K,me,i%2?'L':'R',t+.04,t+.2,0xd8ecff,1,.25);K.at(t+.12,()=>{const pp=K.chest(foe).add(K.V(0,[-.2,.3,-.45,.5][i]*H/1.8,0));K.impact(.05,1.4);K.knock(foe,.1,0);blood(K,pp,4);if(H>2.4)steam(K,pp,3,.16)});t+=.36});
 swing(K,me,[[0,{...L0}],[.3,{aR:-2.0,aRz:.6,aRf:-.4,sw:1.6,aL:-2.0,aLz:-.6,aLf:-.4,swl:1.6,lL:-1.2,lR:-.8,lean:.3}],[.75,{aR:-.6,aRz:1.1,aL:-2.2,aLz:-1.0,twist:-.5}],[1.1,{aR:-2.3,aRz:-.4,aL:-.6,aLz:.9,twist:.5}],[1.45,{aR:-.6,aRz:1.1,aL:-2.2,aLz:-1.0,twist:-.5}],[1.8,{aR:-2.0,aRz:.4,aL:-2.0,aLz:-.4,twist:0}],[2.3,{...L0,crouch:.3}],[2.6,L0]],{hold:.1,rate:26});
 K.at(.9,()=>K.pose(foe,{crouch:.3,lean:.3},1.6));drop(K,me,me.home.clone(),t+.1,.5);return .57};
// Flare Gun (the card: a scout firing a signal flare from horseback): Erwin's charge - the scouts fired their flares
// straight at the Beast Titan's face to spoil its aim. He draws the wide-barrelled flare pistol, levels it at the
// enemy's head and fires: a red flare streaks over trailing thick red smoke and bursts over its face in a red cloud
MV.flare_gun=(K,me,foe)=>{S3.tj.body(K,me,[[.12,{lean:-.1,twist:.15,lL:.12,lR:-.08}],[.55,{lean:-.18,twist:.2,lL:.14,lR:-.1}],[.88,{lean:-.12,lL:.1}],[1.3,{lean:-.06}],[1.6,{}]],{own:true});const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+1.6;const b=me.b;
 const gun=K.group(K.box(.06,.12,.06,0x3a2a1e,0,-.02,0),K.box(.07,.07,.2,0x2a2a2e,0,.04,.08),K.cyl(.045,.045,.06,0x2a2a2e,0,.04,.2,8),K.box(.02,.04,.02,0x8a8e98,0,-.02,.04));gun.children[2].rotation.x=Math.PI/2;gun.position.set(0,-.4,.02);
 K.at(.12,()=>{if(me.o!==o0)return;b.gripR.visible=false;b.aRf.add(gun)});
 swing(K,me,[[0,{...L0}],[.25,{aR:-1.75,aRz:.05,aRf:-.05,look:.05,twist:-.15,aL:-.3,aLz:-.2,aLf:-.6}],[.55,{aR:-1.8}],[.62,{aR:-2.15,aRf:-.2},'out'],[.9,{aR:-1.8,aRf:-.05}],[1.4,L0]],{hold:.1,rate:26});
 K.at(.55,()=>{if(me.o!==o0)return;me.o.updateMatrixWorld(true);const a=gun.localToWorld(K.V(0,.04,.25)),hd=K.head(foe).addScaledVector(f,-.1);K.ring(a,0xffd0a0,.25,.15,.8);gas(K,a,3,.08);
  const fl=fxBox(K,.12,.12,.12,0xff4a3a,1),fg=K.glow?K.glow(.16,0xff5a3a,.7):null;fl.position.copy(a);if(fg){fg.position.copy(a);K.add(fg,(e)=>{fg.position.copy(fl.position);return e.t<.35})}
  K.add(fl,(e)=>{const k=clamp01(e.t/.32);fl.position.lerpVectors(a,hd,k);fl.position.y+=Math.sin(k*Math.PI)*.35;const s=fxBox(K,.16,.16,.16,Math.random()<.5?0xd83a30:0xe85a48,.75);s.position.copy(fl.position);K.add(s,(e2,dt)=>{s.position.y+=dt*.25;s.scale.setScalar(1+e2.t*2.5);s.material.opacity=.75*(1-e2.t/1.4);return e2.t<1.4});return k<1})});
 K.at(.88,()=>{const hd=K.head(foe);K.impact(.05,1.2);K.ring(hd,0xff6a4a,.9,.25,.6);K.pose(foe,{look:.3,lean:-.15,aR:-2.2,aRz:-.4,aRf:-1.6},.8);for(let i=0;i<16;i++){const s=fxBox(K,.3,.3,.3,i%2?0xc83a30:0xe0645a,.7);s.position.copy(hd).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.4,(Math.random()-.5)*.5));const v=K.V((Math.random()-.5)*1.2,(Math.random()-.2)*.8,(Math.random()-.5)*1.2);
   K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);v.multiplyScalar(.94);s.scale.setScalar(1+e.t*1.6);s.material.opacity=.7*(1-e.t/1.8);return e.t<1.8})}for(let i=0;i<8;i++)spray(K,hd,0xff8a40,.8)});
 K.lamp(0xff5a3a,(e)=>e.t<2&&[K.head(foe),e.t<.6?0:e.t<1.2?.4:Math.max(0,.4-(e.t-1.2)*.5)],.4);
 K.at(1.3,()=>{if(me.o!==o0)return;b.aRf.remove(gun);b.gripR.visible=true});return .88};

// ---------- friends ----------
// a scout with a face and hair; hair(K,b) builds the hair into b.hair
function scoutOf(K,o){const {g,b}=scout(K,o);aotFace(K,b,o);if(o.hairFn)o.hairFn(K,b);if(o.blades!==false){b.gripR=odmBlade(K,1,.7);b.aRf.add(b.gripR);b.gripL=odmBlade(K,-1,.7);b.aLf.add(b.gripL);b.gripR.rotation.x=b.gripL.rotation.x=-1.2;b.blade=b.gripR.userData.blade;b.bladeL=b.gripL.userData.blade;b.grip=b.gripR}return g}
const cap=(K,col,s=1,y=.28)=>{const c=K.ball(.2*s,col,0,y,-.01,1);c.scale.set(1.05,.62,1.04);const n=K.ball(.185*s,col,0,y-.14,-.07,1);n.scale.set(1.04,.95,.86);return K.group(c,n)};
// Petra Ral: ginger-brown hair in a straight bob to the jaw with a fringe, amber eyes, a gentle face
F.petra={height:1.58,build:K=>scoutOf(K,{hip:.72,legH:.68,neck:.63,eye:0x8a5a2a,brow:0xa8662a,browTilt:-.05,mouth:0xc07a6a,lid:0x4a2a1a,hairFn:(K,b)=>{const H=0xb86e34,H2=0xa05e2a;b.hair.add(cap(K,H));
 for(let i=0;i<12;i++){const a=-1.75+i*(3.5/11);const x=Math.sin(a)*.17,z=Math.cos(a)*.15-.02;if(z>.08)continue;b.hair.add(strand(K,i%2?H2:H,[[x*.9,.32,z*.9],[x*1.12,.18,z*1.1],[x*1.18,.0,z*1.12],[x*1.15,-.04,z*1.08]],.06,.03))}
 for(let i=0;i<6;i++)b.hair.add(strand(K,i%2?H2:H,[[-.12+i*.048,.37,.1],[-.12+i*.048,.3,.15],[-.12+i*.05,.225,.155]],.035,.014))}})};
// Oluo Bozado: copies Levi - ash-blond undercut, the same cravat - but older-faced, a long chin, heavy-lidded eyes
F.oluo={height:1.75,build:K=>scoutOf(K,{hip:.8,legH:.76,neck:.68,eye:0x6a5a3a,ew:.07,eh:.026,brow:0x8a7a5a,browTilt:.2,bags:true,mouth:0x8a5a4a,mw:.07,hairFn:(K,b)=>{const H=0xb8a478,H2=0xa08c62;b.head.add(K.box(.2,.06,.1,0xf0d8c4,0,.02,.07));
 b.head.add(K.box(.012,.14,.2,0x8a8270,-.142,.1,-.02),K.box(.012,.14,.2,0x8a8270,.142,.1,-.02),K.box(.27,.14,.012,0x8a8270,0,.1,-.132));
 b.hair.add((()=>{const c=K.ball(.2,H,0,.27,-.01,1);c.scale.set(1.06,.6,1.06);return c})());for(const sd of [-1,1])for(let i=0;i<3;i++){const x=sd*(.03+i*.045);b.hair.add(strand(K,i%2?H2:H,[[x*.6,.37,.1],[x*1.2,.31,.15],[x*1.5+sd*.02,.22,.15]],.045,.016))}}})};
// Eld Jinn (blond, hair tied back in a small bun, a short beard) and Gunther Schultz (dark hair combed back, long face)
F.eld={height:1.86,build:K=>scoutOf(K,{hip:.84,legH:.8,neck:.7,eye:0x3a4a6a,brow:0xc8a858,mouth:0x9a6a5a,hairFn:(K,b)=>{const H=0xd8b860,H2=0xc0a04a;b.hair.add(cap(K,H));b.hair.add(K.ball(.07,H2,0,.26,-.22,0));
 for(let i=0;i<5;i++)b.hair.add(strand(K,i%2?H2:H,[[-.1+i*.05,.38,.08],[-.11+i*.055,.36,-.05],[-.1+i*.05,.28,-.18]],.04,.02));for(const sd of [-1,1])b.hair.add(strand(K,H,[[sd*.15,.3,.06],[sd*.16,.2,.06],[sd*.15,.12,.05]],.04,.015));
 b.head.add(K.box(.2,.06,.04,H2,0,.03,.12),K.box(.1,.05,.04,H2,0,-.01,.12),K.box(.03,.11,.04,H2,-.12,.08,.11),K.box(.03,.11,.04,H2,.12,.08,.11))}})};
F.gunther={height:1.84,build:K=>scoutOf(K,{hip:.84,legH:.8,neck:.7,eye:0x2a2a2a,brow:0x1a1410,browTilt:.15,mouth:0x8a5a4a,hairFn:(K,b)=>{const H=0x1e1814,H2=0x2a221c;b.hair.add(cap(K,H));
 for(let i=0;i<7;i++){const x=-.13+i*.043;b.hair.add(strand(K,i%2?H2:H,[[x*.8,.37,.11],[x,.39,0],[x*1.05,.33,-.14],[x,.2,-.19]],.045,.02))}b.head.add(K.box(.04,.04,.02,H,0,.3,.14))}})};
// Mikasa Ackerman: black hair to the chin, grey eyes, the red scarf wound round her neck with its ends trailing
F.mikasa={height:1.7,build:K=>{const g=scoutOf(K,{hip:.78,legH:.74,neck:.66,eye:0x4a4a52,lid:0x101014,brow:0x131317,mouth:0xb06a62,hairFn:(K,b)=>{const H=0x121216,H2=0x1e1e24;b.hair.add(cap(K,H));
 for(let i=0;i<12;i++){const a=-1.75+i*(3.5/11);const x=Math.sin(a)*.17,z=Math.cos(a)*.15-.02;if(z>.08)continue;b.hair.add(strand(K,i%2?H2:H,[[x*.9,.32,z*.9],[x*1.12,.16,z*1.1],[x*1.15,.02,z*1.1]],.055,.025))}
 b.hair.add(strand(K,H,[[.02,.37,.11],[.0,.28,.155],[-.02,.2,.156]],.03,.012));for(let i=0;i<4;i++)b.hair.add(strand(K,i%2?H2:H,[[-.12+i*.05,.36,.1],[-.13+i*.05,.28,.15],[-.14+i*.055,.21,.152]],.035,.012))}});
 const b=g.userData.b;const R=0xb8282a,R2=0x9a1e20;b.body.add(K.box(.3,.09,.26,R,0,.66,0),K.box(.32,.08,.28,R2,0,.6,0));b.scarf=strand(K,R,[[.05,.62,-.1],[.1,.55,-.24],[.14,.4,-.32],[.17,.22,-.36]],.07,.05);b.body.add(b.scarf,strand(K,R2,[[-.02,.6,.12],[-.03,.45,.16],[-.02,.32,.15]],.06,.045));return g}};
// Armin Arlert: blond bowl cut to the chin, big blue eyes, a slight build
F.armin={height:1.63,build:K=>scoutOf(K,{hip:.74,legH:.7,neck:.64,eye:0x3a7ac8,ew:.075,eh:.045,lid:0x2a2a2a,brow:0xd8c070,browTilt:-.1,mouth:0xb87a6a,hairFn:(K,b)=>{const H=0xeccd74,H2=0xd8b860;b.hair.add(cap(K,H));
 for(let i=0;i<13;i++){const a=-1.8+i*(3.6/12);const x=Math.sin(a)*.17,z=Math.cos(a)*.15-.02;if(z>.1)continue;b.hair.add(strand(K,i%2?H2:H,[[x*.9,.33,z*.9],[x*1.12,.18,z*1.1],[x*1.16,.06,z*1.1]],.055,.03))}
 for(let i=0;i<7;i++)b.hair.add(strand(K,i%2?H2:H,[[-.13+i*.043,.37,.1],[-.14+i*.046,.3,.15],[-.14+i*.047,.225,.153]],.035,.013))}})};
// Sasha Braus: brown hair in a high ponytail, parted bangs, amber eyes; a hunting bow; always hungry (a potato)
F.sasha={height:1.68,build:K=>{const g=scoutOf(K,{hip:.78,legH:.74,neck:.66,blades:false,eye:0x8a5a2a,brow:0x5a3a1e,mouth:0xb06a5a,hairFn:(K,b)=>{const H=0x6a4426,H2=0x5a3820;b.hair.add(cap(K,H));
 b.hair.add(strand(K,H,[[0,.4,-.1],[0,.44,-.2],[0,.3,-.3],[0,.05,-.3],[0,-.15,-.26]],.07,.025),K.ball(.05,0xd8c8a0,0,.4,-.16,0));for(const sd of [-1,1])for(let i=0;i<3;i++)b.hair.add(strand(K,i%2?H2:H,[[sd*(.02+i*.04),.37,.11],[sd*(.04+i*.05),.29,.155],[sd*(.06+i*.05),.2,.152]],.035,.013))}});
 const b=g.userData.b;const bow=K.group();const T=K.T,arc=new T.Mesh(new T.TorusGeometry(.5,.025,4,16,Math.PI*.8),K.M(0x6a4a2a));// the grip sits in her fist and the bow's back bulges toward the target (forearm -y), the tips curving back toward
 // her, the string strung across the tips on her side
 arc.rotation.z=-Math.PI/2-Math.PI*.4;arc.position.y=.5;bow.add(arc);
 const st=K.box(.95,.02,.02,0xe8e4d8,0,.345,0);bow.add(st);bow.userData={arc,st};bow.position.set(0,-.42,0);bow.rotation.set(0,Math.PI/2,0);b.aLf.add(bow);b.bow=bow;return g}};
// Hange Zoë: brown hair in a messy ponytail, rectangular glasses, an excited grin
F.hange={height:1.72,build:K=>{const g=scoutOf(K,{hip:.8,legH:.76,neck:.66,eye:0x6a4a2a,brow:0x5a3a22,browTilt:-.1,mouth:0x8a3a3a,mw:.09,hairFn:(K,b)=>{const H=0x6a4832,H2=0x5a3a28;b.hair.add(cap(K,H));
 b.hair.add(strand(K,H,[[0,.3,-.18],[.02,.2,-.3],[.06,.0,-.32],[.05,-.2,-.28]],.07,.03));for(let i=0;i<8;i++){const x=-.15+i*.043;b.hair.add(strand(K,i%2?H2:H,[[x*.8,.36,.11],[x*1.15,.28,.15],[x*1.4+(i%3-1)*.02,.16,.14]],.035,.012))}
 for(const sd of [-1,1])b.hair.add(strand(K,H,[[sd*.15,.3,.05],[sd*.18,.18,.06],[sd*.2,.06,.04]],.04,.014))}});
 const b=g.userData.b;for(const sd of [-1,1])b.head.add(K.box(.085,.06,.014,0x3a2a22,sd*.065,.165,.152),K.box(.07,.045,.016,0xd8eef4,sd*.065,.165,.153));b.head.add(K.box(.04,.014,.016,0x3a2a22,0,.17,.152));return g}};
// Kenny Ackerman (the card: hat, stubble, the anti-personnel gear): tall and lean, a black wide-brimmed hat, long black
// hair to the neck, stubble, a long dark coat, and the Interior Police's anti-personnel mobility gear - the gas tanks
// upright on his back and a pistol with two barrels on each handle instead of blades
F.kenny={height:1.92,build:K=>{const C=0x413a33,C2=0x55493e;const {g,b}=shinobi(K,{top:C,pants:0x2a2622,sleeve:C,cuff:C,shoe:0x1a1410,skin:0xe8c8a8,hip:.86,legH:.82,neck:.7});
 b.body.add(K.box(.36,.52,.22,0x5a4a3a,0,.32,0),K.box(.12,.3,.012,0xe8e4da,0,.44,.112),K.box(.4,.58,.26,C,0,.33,-.01));for(const sd of [-1,1]){b.body.add(K.box(.13,.5,.012,C2,sd*.13,.33,.122));const tl=K.box(.2,.6,.04,C,sd*.1,-.22,-.1);tl.rotation.x=.12;b.body.add(tl)}
 b.body.add(K.box(.38,.05,.24,BELT,0,.1,0));for(const sd of [-1,1]){const tk=K.cyl(.05,.05,.4,MET,sd*.09,.36,-.2,8);b.body.add(tk)}b.body.add(K.box(.22,.1,.1,MET2,0,.12,-.2));
 aotFace(K,b,{skin:0xe8c8a8,eye:0x4a4a3a,ew:.07,eh:.026,brow:0x141410,browTilt:.2,mouth:0x7a4a3a,mw:.08});b.head.add(K.box(.16,.03,.016,0x9a8270,0,.04,.132),K.box(.05,.04,.016,0x7a6252,0,.02,.133),K.box(.02,.08,.016,0x9a8270,-.11,.07,.132),K.box(.02,.08,.016,0x9a8270,.11,.07,.132));
 b.hair=K.group(cap(K,0x141210));for(let i=0;i<9;i++){const x=-.17+i*.042;b.hair.add(strand(K,0x141210,[[x,.26,-.1],[x*1.1,.12,-.17],[x*1.1,-.02,-.17]],.05,.025))}b.head.add(b.hair);
 b.hat=K.group(K.cyl(.36,.36,.025,0x121214,0,0,0,16),K.cyl(.16,.18,.2,0x121214,0,.11,0,12),K.cyl(.185,.185,.03,0x3a2a22,0,.04,0,12));b.hat.position.set(0,.33,-.01);b.hat.rotation.x=-.12;b.head.add(b.hat);
 for(const [a,sd] of [[b.aRf,1],[b.aLf,-1]]){const p=K.group(K.box(.05,.14,.06,MET2,0,.0,0),K.box(.07,.08,.24,0x2a2a30,0,.05,.13),K.box(.03,.03,.24,MET,-.018,.09,.15),K.box(.03,.03,.24,MET,.018,.09,.15));p.position.y=-.4;a.add(p);b[sd>0?'gunR':'gunL']=p}
 g.userData.b=b;return g}};
// Erwin Smith (the card: leading the charge, shouting): tall, blond hair neatly parted, heavy brows, blue eyes, a bolo
// tie; at Shiganshina his right arm is gone, the empty sleeve pinned, the sword raised in his left
F.erwin={height:1.88,build:K=>{const g=scoutOf(K,{hip:.84,legH:.8,neck:.7,cravat:false,blades:false,eye:0x3a6ab8,brow:0xa88a3a,browTilt:.12,mouth:0x6a2a2a,mw:.09,hairFn:(K,b)=>{const H=0xe0c470,H2=0xc8aa58;b.hair.add(cap(K,H));
 for(let i=0;i<7;i++){const x=-.14+i*.045;b.hair.add(strand(K,i%2?H2:H,[[-.08,.39,.06],[x,.38,.1],[x*1.2,.3,.14],[x*1.3,.24,.1]],.04,.02))}b.hair.add(strand(K,H,[[-.15,.3,.02],[-.17,.18,.05]],.05,.02),strand(K,H,[[.15,.3,.02],[.17,.18,.05]],.05,.02))}});
 const b=g.userData.b;b.body.add(K.box(.025,.14,.02,0x2a2a2a,0,.5,.122),K.box(.05,.05,.025,0x2a7a5a,0,.58,.124));b.head.add(K.box(.1,.05,.02,0x5a1a1a,0,.07,.14));
 b.aR.visible=false;b.body.add(K.box(.14,.2,.15,JKT,.25,.48,0));const sw=odmBlade(K,1,.8);sw.rotation.x=0;b.aLf.add(sw);b.blade=sw.userData.blade;b.grip=sw;return g}};
// a horse for Erwin: a bay with a black mane and tail, saddle and bridle; legs are groups for the gallop
F.horse={height:1.6,build:K=>{const g=K.group(),b={};const BR=0x6a4228,BR2=0x5a3820,BK=0x1a1412;b.body=K.group();b.body.position.y=1.05;g.add(b.body);
 b.body.add(K.box(.42,.5,1.25,BR,0,0,0),K.box(.44,.46,.4,BR2,0,.02,-.45),K.box(.46,.08,.5,0x3a2a1a,0,.27,.05),K.box(.48,.03,.52,0x6a1e1e,0,.235,.05),K.box(.03,.4,.03,0x2a1a10,.24,.0,.15),K.box(.03,.4,.03,0x2a1a10,-.24,.0,.15));
 const nk=K.group();nk.position.set(0,.18,.55);nk.rotation.x=-.75;b.body.add(nk);nk.add(K.box(.26,.7,.32,BR,0,.3,0),K.box(.06,.72,.1,BK,0,.32,-.17));const hd=K.group();hd.position.set(0,.66,0);nk.add(hd);
 hd.add(K.box(.24,.26,.3,BR,0,0,.05),K.box(.2,.18,.36,BR,0,-.1,.32),K.box(.06,.12,.06,BR2,-.08,.16,-.04),K.box(.06,.12,.06,BR2,.08,.16,-.04),K.box(.04,.04,.03,0x101010,-.125,.0,.12),K.box(.04,.04,.03,0x101010,.125,.0,.12),K.box(.22,.03,.3,0x2a1a10,0,-.05,.3),K.box(.12,.06,.02,0xf2f0e8,0,.02,.22));
 hd.rotation.x=1.05;const tl=strand(K,BK,[[0,.1,-.62],[0,.0,-.8],[0,-.25,-.9],[0,-.5,-.88]],.07,.03);b.body.add(tl);
 b.legs=[];for(const [x,z] of [[-.14,.48],[.14,.48],[-.14,-.48],[.14,-.48]]){const l=K.group();l.position.set(x,-.15,z);l.add(K.box(.13,.5,.16,BR,0,-.25,0));const lo=K.group();lo.position.y=-.5;l.add(lo);lo.add(K.box(.09,.42,.1,BR2,0,-.21,0),K.box(.12,.07,.13,BK,0,-.44,.01));l.userData.lo=lo;b.body.add(l);b.legs.push(l)}
 b.lL=null;b.lR=null;g.userData.b=b;return g}};

// a friend comes in: spawn at ent facing the way in, glide to spot
const enter=(K,fig,ent,spot,t0,d,rate=22)=>{const n=spawn(K,fig,ent,1);n.rate=rate;n.o.rotation.y=Math.atan2(spot.x-ent.x,spot.z-ent.z);enterRun(K,n,ent,spot,t0,d);return n};
// a friend flies in on the gear: anchors into a point high up, arcs over and lands at spot
function flyIn(K,n,from,to,t0,d,h=1.2,anchor){K.at(t0,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/d),q=ease(k);n.o.position.lerpVectors(from,to,q);n.o.position.y=lerp(from.y,to.y,q)+Math.sin(q*Math.PI)*h;
  const dx=to.x-from.x,dz=to.z-from.z;if(Math.hypot(dx,dz)>.05)n.o.rotation.y=Math.atan2(dx,dz);if(Math.random()<.5)gas(K,n.o.position.clone().add(K.V(0,.85,0)),1);return k<1}));
 if(anchor)wire(K,()=>n.o.parent?n.o.position.clone().add(K.V(0,.85,0)):null,typeof anchor==='function'?anchor:()=>anchor,t0,d)}

// Petra Ral (the card: Petra in her cloak; anime: the Special Operations Squad, Levi's own): she flies down on the gear
// beside him, lands light, gives the Survey Corps salute - right fist over the heart, left hand behind her back - and a
// warm gold lifts off Levi and the friends beside him; then she's away on the gear
MV.petra=(K,me)=>{const f=fwd(K,me),spot=FR(K,me,1.4,-.5),ent=spot.clone().add(K.V(1.8,2.4,-f.z*1.4));const n=spawn(K,'petra',ent,1);n.rate=20;n.full=true;
 flyIn(K,n,ent,spot,0,.45,.5,spot.clone().add(K.V(-.4,3.5,f.z)));K.at(.45,()=>{face(n,me.pos.clone().addScaledVector(f,3));n.pose={crouch:.3,lL:-.4,lR:.2,aR:-.4,aRz:.3,aL:-.4,aLz:-.3}});
 K.at(.6,()=>{n.pose={aR:-1.2,aRz:-.75,aRf:-1.85,aL:.35,aLz:.1,aLf:-.8,crouch:0,lL:0,lR:0,look:-.05}});
 K.at(.8,()=>{for(const p of [K.chest(me),n.o.position.clone().add(K.V(0,1,0))]){K.ring(p,0xffe0a0,.8,.3,.5);for(let i=0;i<8;i++){const s=fxBox(K,.05,.1,.05,0xffe8b0,.9);s.position.copy(p).add(K.V((Math.random()-.5)*.6,(Math.random()-.6)*.8,(Math.random()-.5)*.6));K.add(s,(e)=>{s.position.y+=.012;s.material.opacity=.9*(1-e.t/.7);return e.t<.7})}}});
 K.lamp(0xffd890,(e)=>e.t<1.8&&[K.chest(me),e.t<.6?0:e.t<1.4?.3:Math.max(0,.3-(e.t-1.4)*.8)],.3);
 K.at(1.6,()=>{n.pose={...REST};S3.ex(K,n,me,0,'odm',{pre:'heart'})});return 0};
// Oluo Bozado (the card: Oluo with his smug face, mid-sentence): he swoops at the enemy on the gear and cuts, lands,
// starts boasting the way he always does - and bites his tongue; blood from his mouth, both hands to his face
MV.oluo=(K,me,foe)=>{const f=fwd(K,me),sd=K.V(f.z,0,-f.x),ent=FR(K,me,1.6,-1.2).setY(1.6),hit=spotBy(K,me,foe,.9,.4).setY(.6),land=FR(K,me,1.5,.1);const n=spawn(K,'oluo',ent,1);n.rate=26;n.full=true;
 flyIn(K,n,ent,hit,0,.3,.5,K.chest(foe).add(K.V(0,.4,0)));K.at(.05,()=>{n.pose={aR:-2.2,aRz:.4,aRf:-.4,aL:-2.2,aLz:-.4,aLf:-.4,gx:-1.6,lL:-1.0,lR:-.5,lean:.3}});
 K.at(.28,()=>{n.pose={aR:-.6,aRz:-.6,aRf:-.2,aL:-.6,aLz:.6,aLf:-.2,lean:.5,lL:-.6,lR:-.3}});
 K.at(.32,()=>{const p=K.chest(foe);K.impact(.07,1.5);K.knock(foe,.35,.05);blood(K,p,5);spray(K,p,0xffffff,1)});
 K.at(.4,()=>{flyIn(K,n,n.o.position.clone(),land,0,.35,.5)});K.at(.78,()=>{face(n,me.pos);n.pose={aR:-.2,aRz:.4,aL:-.6,aLz:-.2,aLf:-1.4,look:.15,lean:-.1,lL:0,lR:0,crouch:0}});
 K.at(1.1,()=>{n.pose={aR:-1.4,aRz:-.4,aRf:-2.0,aL:-1.4,aLz:.4,aLf:-2.0,look:-.25,lean:.3,crouch:.15};n.o.updateMatrixWorld(true);const p=n.b.head.localToWorld(K.V(0,.07,.16));for(let i=0;i<6;i++)spray(K,p,0xb01818,.5)});
 K.at(1.75,()=>{n.pose={...REST};S3.ex(K,n,me,0,"odm",{d:1.1})});return .32};
// Eld & Gunther (the card: the two of them in their cloaks): a pincer - one swings in high from each side, they cross
// over the enemy at the same moment, an X of blade light across it, and swing out the far sides
MV.eld_gunther=(K,me,foe)=>{const f=fwd(K,me),sd=K.V(f.z,0,-f.x),c=K.chest(foe);const A=[['eld',1],['gunther',-1]].map(([fig,s])=>{const ent=me.pos.clone().addScaledVector(sd,s*2.2).addScaledVector(f,.6).setY(1.6);const n=spawn(K,fig,ent,1);n.rate=26;n.full=true;return [n,s,ent]});
 for(const [n,s,ent] of A){const mid=c.clone().addScaledVector(sd,s*.6).addScaledVector(f,-.3*(foe.h/1.8)),out=foe.pos.clone().addScaledVector(sd,-s*2.2).addScaledVector(f,.8).setY(1.2);
  flyIn(K,n,ent,mid,0,.32,.6,K.head(foe));K.at(.05,()=>{n.pose={aR:-2.4,aRz:s*.5,aRf:-.3,aL:-2.4,aLz:-s*.5,aLf:-.3,gx:-1.6,lL:-1.0,lR:-.6,lean:.35}});
  K.at(.3,()=>{n.pose={aR:-.6,aRz:-.7,aRf:-.1,aL:-.6,aLz:.7,aLf:-.1,lean:.6,twist:s*.4}});flyIn(K,n,mid,out,.36,.4,.4);
  K.at(.8,()=>{n.pose={...REST};bye(K,n,out,out.clone().addScaledVector(sd,-s*1.8).setY(1.8),0,.4)})}
 K.at(.34,()=>{K.impact(.1,2.1);K.knock(foe,.5,.1);blood(K,c,7);for(const r of [.8,-.8]){const m=fxBox(K,1.5*(foe.h/1.8)**.5,.06,.06,0xeaf4ff,.95);m.position.copy(c);m.rotation.set(0,Math.atan2(f.x,f.z)+Math.PI/2,r);K.add(m,(e)=>{m.scale.x=1+e.t*1.2;m.material.opacity=.95*(1-e.t/.3);return e.t<.3})}});return .34};
// Kenny Ackerman (the card: Kenny with his hat and the anti-personnel gear): he drops in on a cable, lands, swings
// both pistols up and fires both barrels - two blasts of buckshot, smoke - then flicks the spent barrels off
MV.kenny=(K,me,foe)=>{const f=fwd(K,me),spot=FR(K,me,1.8,-.5),ent=spot.clone().add(K.V(.6,3.2,-f.z*.5));const n=spawn(K,'kenny',ent,1);n.rate=24;n.full=true;
 flyIn(K,n,ent,spot,0,.4,.2,spot.clone().add(K.V(-.5,4,f.z*.6)));K.at(.4,()=>{face(n,foe.pos);n.pose={crouch:.35,lL:-.5,lR:.25,aR:-.5,aRz:.4,aL:-.5,aLz:-.4}});
 K.at(.55,()=>{n.pose={aR:-1.58,aRz:-.05,aRf:-.05,aL:-1.58,aLz:.05,aLf:-.05,crouch:.1,lL:-.3,lR:.25,look:0}});
 const fire=(t,gun)=>K.at(t,()=>{if(!n.o.parent)return;n.o.updateMatrixWorld(true);const a=n.b[gun].localToWorld(K.V(0,.07,.28)),p=K.chest(foe);K.ring(a,0xffd890,.3,.12,.9);for(let i=0;i<4;i++){const s=fxBox(K,.12,.12,.12,0xd8d4cc,.7);s.position.copy(a);const v=fwd(K,me).multiplyScalar(.6).add(K.V((Math.random()-.5)*.4,.3,(Math.random()-.5)*.4));K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.scale.setScalar(1+e.t*3);s.material.opacity=.7*(1-e.t/.6);return e.t<.6})}
  for(let i=0;i<9;i++){const pel=fxBox(K,.05,.05,.12,0xfff0c0,1);pel.position.copy(a);const to=p.clone().add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.6,(Math.random()-.5)*.6));pel.lookAt(to);K.add(pel,(e)=>{pel.position.lerpVectors(a,to,Math.min(1,e.t/.08));return e.t<.1})}
  K.at(.08,()=>{K.impact(.07,1.6);K.knock(foe,.4,.05);blood(K,p,4)});n.pose.aR=gun==='gunR'?-2.0:n.pose.aR;n.pose.aL=gun==='gunL'?-2.0:n.pose.aL});
 fire(.72,'gunR');fire(.95,'gunL');K.at(.85,()=>{n.pose.aR=-1.58});K.at(1.1,()=>{n.pose.aL=-1.58});
 K.at(1.3,()=>{n.pose={aR:-.3,aRz:.6,aRf:-.3,aL:-.3,aLz:-.6,aLf:-.3};n.o.updateMatrixWorld(true);for(const gun of ['gunR','gunL']){const p=n.b[gun].localToWorld(K.V(0,.07,.12));const br=fxBox(K,.08,.06,.2,0x2a2a30,1);br.position.copy(p);const v=K.V((Math.random()-.5),1,(Math.random()-.5));K.add(br,(e,dt)=>{v.y-=9.8*dt;br.position.addScaledVector(v,dt);br.rotation.x+=dt*9;return br.position.y>.04&&e.t<1})}});
 K.at(1.7,()=>{n.pose={...REST};S3.ex(K,n,me,0,'odm',{h:7,dist:10})});return .8};
// Hange (the card: Hange in the field, glasses on): Hange runs up to Levi bursting with excitement, slaps a fresh
// thunder spear into his hand (it glows as it charges), then lobs one of the lab's glass vials at the enemy - it
// shatters in a sickly green cloud that clings to it
MV.hange=(K,me,foe)=>{S3.tj.body(K,me,[[.45,{twist:.15,lean:.05}],[.95,{twist:.1}],[1.3,{}]]);const f=fwd(K,me),ent=FR(K,me,2.6,-1.6),spot=FR(K,me,1.05,-.1);const n=enter(K,'hange',ent,spot,0,.45,22);n.full=true;
 K.at(.45,()=>{face(n,me.pos);n.pose={aR:-1.3,aRz:-.3,aRf:-.6,aL:-.4,aLz:-.2,aLf:-.6,lean:.15,look:.05}});
 const sp=K.group(K.cyl(.04,.04,.5,0x6a6e78,0,0,0,6),K.cone(.055,.14,0xb8bcc4,0,.31,0,6));sp.position.set(0,-.42,.05);sp.rotation.x=Math.PI/2;
 K.at(.5,()=>{if(n.o.parent)n.b.aRf.add(sp);K.pose(me,{aL:-1.1,aLz:.2,aLf:-.6},.6)});
 K.at(.75,()=>{if(sp.parent)sp.parent.remove(sp);me.b.aLf.add(sp);sp.rotation.x=Math.PI/2+.4;K.ring(K.hand(me,'aL'),0xffc060,.4,.25,.7);for(let i=0;i<6;i++){const s=fxBox(K,.04,.04,.04,0xffd080,1);s.position.copy(K.hand(me,'aL'));const v=K.V((Math.random()-.5),.8+Math.random(),(Math.random()-.5));K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.material.opacity=1-e.t/.4;return e.t<.4})}});
 K.at(1.3,()=>{if(sp.parent)sp.parent.remove(sp)});
 K.at(.95,()=>{face(n,foe.pos);n.pose={aR:-2.6,aRz:.2,aRf:-.6,aL:-.8,aLz:-.3,aLf:-.4,twist:.4,lean:-.1}});
 K.at(1.12,()=>{n.pose={aR:-1.2,aRz:-.1,aRf:-.1,twist:-.4,lean:.25};if(!n.o.parent)return;const a=K.hand(n,'aR'),b=K.chest(foe);const v=K.group(K.cyl(.04,.05,.12,0xb8e0c8,0,0,0,6),K.box(.03,.04,.03,0x6a4a2a,0,.08,0));v.position.copy(a);
  K.add(v,(e)=>{const k=clamp01(e.t/.4);v.position.lerpVectors(a,b,k);v.position.y+=Math.sin(k*Math.PI)*.9;v.rotation.x+=.4;return k<1})});
 K.at(1.52,()=>{const p=K.chest(foe);K.impact(.04,1);for(let i=0;i<8;i++)spray(K,p,0xc8f0d8,1);for(let i=0;i<14;i++){const s=fxBox(K,.24,.24,.24,i%2?0x7ab84a:0x9acc5a,.55);s.position.copy(p).add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.8,(Math.random()-.5)*.6));const v=K.V((Math.random()-.5)*.5,(Math.random()-.4)*.4,(Math.random()-.5)*.5);
   K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.scale.setScalar(1+e.t*1.4);s.material.opacity=.55*(1-e.t/1.6);return e.t<1.6})}});
 K.lamp(0x9ad85a,(e)=>e.t<2.6&&[K.chest(foe),e.t<1.5?0:e.t<2.2?.3:Math.max(0,.3-(e.t-2.2)*.8)],.3);
 K.at(1.95,()=>{n.pose={...REST};S3.ex(K,n,me,0,"odm",{pre:"wave"})});return 1.52};
// Mikasa (the card: Mikasa, scarf at her throat): she swings in high from behind Levi, red scarf streaming, turns a
// full somersault over the enemy's head and brings both blades down through it in one cut; lands beyond and is gone
MV.mikasa=(K,me,foe)=>{const f=fwd(K,me),sd=K.V(f.z,0,-f.x),ent=me.pos.clone().addScaledVector(f,-1).add(K.V(.6,1.4,0)),top=foe.pos.clone().addScaledVector(f,-.5*(foe.h/1.8)).setY(foe.h+.4),out=foe.pos.clone().addScaledVector(f,1.4).add(K.V(.8,0,0));
 const n=spawn(K,'mikasa',ent,1);n.rate=28;n.full=true;flyIn(K,n,ent,top,0,.4,.6,K.head(foe).add(K.V(0,.6,0)));
 K.at(.05,()=>{n.pose={aR:-2.8,aRz:.2,aRf:-.2,aL:-2.8,aLz:-.2,aLf:-.2,gx:-1.4,lL:-1.4,lR:-1.2,crouch:.3,lean:.4}});
 K.at(.4,()=>{const a=n.o.position.clone(),q0=n.o.rotation.y;K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.3);n.o.position.lerpVectors(a,K.chest(foe).addScaledVector(f,.6).setY(foe.h*.45),ease(k));n.o.rotation.set(k*Math.PI*2,q0,0);if(k>=1)n.o.rotation.set(0,q0,0);return k<1})});
 K.at(.55,()=>{n.pose={aR:-.5,aRz:-.2,aRf:-.1,aL:-.5,aLz:.2,aLf:-.1,gx:-1.2,lean:.6,crouch:.3}});
 K.at(.66,()=>{const p=K.chest(foe).add(K.V(0,.2,0));K.impact(.09,1.9);K.knock(foe,.45,.05);blood(K,p,6);const m=fxBox(K,.06,1.6*(foe.h/1.8)**.5,.06,0xeaf4ff,.95);m.position.copy(p);K.add(m,(e)=>{m.scale.y=1+e.t;m.material.opacity=.95*(1-e.t/.3);return e.t<.3})});
 K.at(.72,()=>{flyIn(K,n,n.o.position.clone(),out,0,.3,.3)});K.at(1.05,()=>{n.pose={...REST};S3.ex(K,n,me,0,"odm",{d:.7,h:7})});
 K.at(0,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;const s=n.b.scarf;if(s)s.rotation.x=Math.sin(e.t*20)*.15-.3;return true}));return .66};
// Armin Arlert (the card: Armin thinking): he runs up beside Levi with the plan, points out across the field, and the
// scouts' green smoke signals go up and roll over the enemy, blinding and slowing it; a calm green shimmer settles over
// Levi as cover
MV.armin=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.6,-1.5),spot=FR(K,me,1.4,-.3);const n=enter(K,'armin',ent,spot,0,.4,22);n.full=true;
 K.at(.4,()=>{face(n,foe.pos);n.pose={aR:-1.55,aRz:.1,aRf:0,aL:-.3,aLz:-.2,aLf:-.9,look:.05,lean:.1}});
 for(const [t,dx] of [[.55,-1.4],[.7,1.4]])K.at(t,()=>{const a=me.pos.clone().add(K.V(dx,.2,0)),b=foe.pos.clone().add(K.V(dx*.4,foe.h*.7,0));const s=fxBox(K,.08,.08,.08,0x6aff8a,1);s.position.copy(a);
  K.add(s,(e)=>{const k=clamp01(e.t/.5);s.position.lerpVectors(a,b,k);s.position.y+=Math.sin(k*Math.PI)*2.2;const m=fxBox(K,.15,.15,.15,0x6ab86a,.6);m.position.copy(s.position);K.add(m,(e2,dt)=>{m.position.y+=dt*.2;m.scale.setScalar(1+e2.t*2.5);m.material.opacity=.6*(1-e2.t/1.5);return e2.t<1.5});return k<1})});
 K.at(1.15,()=>{const c=foe.pos.clone().add(K.V(0,foe.h*.6,0));K.pose(foe,{look:.2,lean:-.1},.8);for(let i=0;i<18;i++){const m=fxBox(K,.32,.32,.32,i%2?0x5aa85a:0x7ac47a,.6);m.position.copy(c).add(K.V((Math.random()-.5)*1.4,(Math.random()-.5)*foe.h*.6,(Math.random()-.5)*1.4));const v=K.V((Math.random()-.5)*.6,.1,(Math.random()-.5)*.6);
  K.add(m,(e,dt)=>{m.position.addScaledVector(v,dt);m.scale.setScalar(1+e.t*1.2);m.material.opacity=.6*(1-e.t/1.8);return e.t<1.8})}});
 K.at(1.0,()=>{const T=K.T,m=new T.Mesh(new T.SphereGeometry(.65,14,10),K.BM(0xb8f0c8,.18));m.material.depthWrite=false;m.castShadow=false;m.position.copy(K.chest(me));K.add(m,(e)=>{m.position.copy(K.chest(me));m.scale.setScalar(Math.min(1,e.t/.2)*(1+Math.sin(e.t*6)*.03));m.material.opacity=.18*(e.t>1?Math.max(0,1-(e.t-1)/.3):1);return e.t<1.3})});
 K.lamp(0x8ad890,(e)=>e.t<2.4&&[K.chest(foe),e.t<1.1?0:e.t<2?.3:Math.max(0,.3-(e.t-2)*.8)],.3);
 K.at(1.9,()=>{n.pose={...REST};S3.ex(K,n,me,0,"odm",{pre:"nod",d:1.0})});return 1.15};
// Sasha Braus (the card: Sasha drawing her bow in the forest): she stands well back, draws to her cheek and looses -
// two arrows, point first, into the enemy's eyes; then she pulls a potato from her pocket and takes a big bite
MV.sasha=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,3.2,-1.6),spot=FR(K,me,2.0,-.4);const n=enter(K,'sasha',ent,spot,0,.45,22);n.full=true;
 K.at(.45,()=>{face(n,foe.pos);n.o.rotation.y-=.5;n.pose={aL:-1.55,aLz:-.5,aLf:0,aR:-1.5,aRz:-.9,aRf:-1.2,twist:-.5,look:0}});
 const st=()=>n.b.bow&&n.b.bow.userData.st;const shoot=(t,dy)=>{K.at(t-.2,()=>{n.pose.aRf=-2.3;n.pose.aRz=-.6;if(st())st().position.y=.56});K.at(t,()=>{if(!n.o.parent)return;n.pose.aRf=-.8;n.pose.aRz=-.3;if(st())st().position.y=.345;const a=K.hand(n,'aL'),b=K.head(foe).add(K.V(0,dy,0));const ar=K.group(K.box(.025,.025,.6,0x8a6a42,0,0,0),K.cone(.04,.1,0xb8bcc4,0,0,.34,4),K.box(.08,.06,.02,0xe8e4d8,0,0,-.28));ar.children[1].rotation.x=Math.PI/2;ar.position.copy(a);ar.lookAt(b);
  K.add(ar,(e)=>{const k=clamp01(e.t/.22);ar.position.lerpVectors(a,b,k);ar.lookAt(b.clone().add(b.clone().sub(a)));return e.t<.5});K.at(.22,()=>{K.impact(.04,1.2);K.knock(foe,.2,0);blood(K,b,4);K.pose(foe,{look:-.2},.4)})})};
 shoot(.8,.05);shoot(1.2,-.05);
 const pot=K.group(K.ball(.07,0xb8925a,0,0,0,0),K.box(.03,.02,.02,0x8a6a3a,.03,.04,.05));pot.position.set(0,-.44,.05);
 K.at(1.55,()=>{n.pose={aR:-.8,aRz:-.2,aRf:-2.1,aL:-.2,aLz:-.2,aLf:-.4,twist:0,look:.1};if(n.o.parent)n.b.aRf.add(pot);n.o.rotation.y+=.8});
 K.at(1.9,()=>{pot.scale.set(1,.7,1);n.o.updateMatrixWorld(true);const p=n.b.head.localToWorld(K.V(0,.08,.16));for(let i=0;i<4;i++)spray(K,p,0xe8d8a8,.4)});
 K.at(2.3,()=>{n.pose={...REST};S3.ex(K,n,me,0,"odm",{pre:"sip"})});return 1.02};
// Erwin's Charge (the card: Erwin leading the charge, shouting): Erwin gallops across the field past Levi, his one arm
// raised with the sword, roaring the order to advance; the charge sweeps Levi and his friends forward (haste)
MV.erwin=(K,me)=>{const f=fwd(K,me),sd=K.V(f.z,0,-f.x);const a=me.pos.clone().add(K.V(2.4,0,0)).addScaledVector(f,-3.2),b=me.pos.clone().add(K.V(2.4,0,0)).addScaledVector(f,3.2);
 const hr=spawn(K,'horse',a,1),n=spawn(K,'erwin',a,1);n.rate=24;const yaw=Math.atan2(f.x,f.z);hr.o.rotation.y=yaw;n.o.rotation.y=yaw;hr.o.scale.setScalar(1.05);
 n.pose={aL:-2.9,aLz:-.2,aLf:-.2};K.at(0,()=>{n.b.lL.rotation.set(-1.3,0,-.45);n.b.lR.rotation.set(-1.3,0,.45);if(n.b.lLk)n.b.lLk.rotation.x=1.6;if(n.b.lRk)n.b.lRk.rotation.x=1.6;n.b.head.add(K.box(.1,.06,.02,0x4a1010,0,.06,.142))});
 K.at(0,()=>K.add(K.group(),(e)=>{if(!hr.o.parent)return false;const k=clamp01(e.t/1.5);hr.o.position.lerpVectors(a,b,k);const g=e.t*13;hr.b.body.position.y=1.05+Math.abs(Math.sin(g))*.08;hr.b.body.rotation.x=Math.sin(g)*.06;
   hr.b.legs.forEach((l,i)=>{const ph=g+[0,.6,2.6,3.2][i];l.rotation.x=Math.sin(ph)*.7;l.userData.lo.rotation.x=Math.max(0,Math.cos(ph))*1.1});
   n.o.position.copy(hr.o.position).add(K.V(0,hr.b.body.position.y-.5,0)).addScaledVector(f,-.05);n.b.body.rotation.x=.25+Math.sin(g)*.05;
   if(Math.random()<.6)K.dust(hr.o.position.clone().addScaledVector(f,-.5),1,.25,0xb8a888,.6);if(k>=1){hr.o.parent.remove(hr.o);n.o.parent&&n.o.parent.remove(n.o)}return k<1}));
 K.at(.55,()=>{for(const p of [K.chest(me)]){K.ring(p,0xffe8a0,.9,.3,.6);streaks(K,p,f,10,0xfff0c0)}});
 K.lamp(0xffd890,(e)=>e.t<1.8&&[K.chest(me),e.t<.4?0:e.t<1.2?.35:Math.max(0,.35-(e.t-1.2)*.6)],.35);return 0};

Object.assign(S3.meta,{blades:{k:'quick',d:.27,len:.9},odm:{d:0,len:1.5},thunder_spear:{k:'big',d:1.0,len:1.7},cleaning:{d:0,len:2.0},cloak:{d:0,len:1.4},black_tea:{d:0,len:1.9},ackerman_awaken:{d:0,len:1.7},
 nape_cut:{d:.66,len:1.5},spin_slash:{d:.36,len:1.5},strongest:{k:'big',d:.3,len:2.3},beast_takedown:{k:'big',d:.57,len:2.8},flare_gun:{d:.88,len:1.5},
 petra:{d:0,len:2.1},oluo:{d:.32,len:2.3},eld_gunther:{d:.34,len:1.3},kenny:{d:.8,len:2.2},hange:{d:1.52,len:2.4},mikasa:{d:.66,len:1.5},armin:{d:1.15,len:2.3},sasha:{d:1.02,len:2.8},erwin:{k:'big',d:0,len:1.6}});
// win: he flicks the blood off both blades with a sharp outward snap, then stands with them reversed, chin up, bored
S3.wins=S3.wins||{};S3.wins.levi=(K,me)=>{const sd=K.V(1,0,0);K.pose(me,{aR:-.9,aRz:1.0,aRf:-.2,sw:2.0,aL:-.9,aLz:-1.0,aLf:-.2,swl:2.0,twist:.1},.35);
 K.at(.35,()=>{for(const s of ['R','L']){const p=tipOf(K,me,s,.8);for(let i=0;i<5;i++){const d=fxBox(K,.04,.04,.04,0x9a1414,1);d.position.copy(p);const v=K.V((Math.random()-.5)*.8,.4+Math.random()*.6,(Math.random()-.5)*.8).addScaledVector(sd,s==='R'?1.4:-1.4);K.add(d,(e,dt)=>{v.y-=9.8*dt;d.position.addScaledVector(v,dt);return d.position.y>.03&&e.t<.8})}}});
 K.at(.5,()=>K.pose(me,{aR:-.15,aRz:.25,aRf:-.25,sw:2.25,aL:-.15,aLz:-.25,aLf:-.25,swl:2.25,look:.12,twist:.15}))};
S3.wins.levi.faceOpponent=true;
S3.lev={scout,scoutOf,aotFace,odmBlade,wings,zip,drop,wire,gas,steam,blood,hip,smear,tipOf,flyIn,enter,FR,cap};
})();
