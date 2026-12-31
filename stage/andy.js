// Andy & Fuuko on the pixel stage (Undead Unluck): Andy is the fighter; Fuuko comes in beside him for her own cards.
// Andy (anime): huge and muscular, usually shirtless in a fight, swept-back silver-white hair with a dark streak, red
// eyes, the Remember card stuck in his forehead, "1865" scrawled on his chest, black trousers, bare feet. He is Undead:
// he tears off his own body parts and fires them (Parts Bullet), and every wound regrows at once in a surge of blood.
// Fuuko: small, short dark navy hair with bangs, her red beanie, a white jacket over a white blouse with a red tie, a
// dark skirt, red gloves - she takes one off to touch someone and her Unluck brings disasters down: meteors, lightning,
// freak accidents. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fr||!S3.dn||!S3.jw||!S3.lev||!S3.ich)return;const F=S3.figs,MV=S3.moves;
const {clamp01,ease,kiBall}=S3.fx;const {swing,spray,spawn,face,fxBox}=S3.tj;const {fwd,zap}=S3.ed;const {strand,beam}=S3.fr;
const {streaks,punchKeys,REST}=S3.dk;const {after,sparkle,person,cap,healGlow,puff}=S3.sai;const {glowBox,tongueG,slash,burnAt}=S3.jw;const {enter}=S3.lev;const {runTo,bloodBurst}=S3.dn;
const beside=(K,me,foe,d)=>S3.dn.beside(K,me,foe,d);
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
const SK=0xe8c4a4,SK2=0xc8a080,HW=0xe8e8ec,HW2=0xc8c8d0,HD=0x4a4a52,PANTS=0x1e1e24,BLD=0xc8102e,BLD2=0x8a0a1e,WHITE=0xffffff;
const FSK=0xf8e4d4,FH=0x1e2440,FH2=0x2a3258,BEAN=0xd8282a,FJ=0xf0f0f2,TIE=0xc81e2a,GLV=0xc8202a;
const blood=(K,p,n=8,up=1)=>{for(let i=0;i<n;i++)spray(K,p,i%3?BLD:BLD2,up)};
const nHand=(K,n,arm='aR')=>{n.o.updateMatrixWorld(true);return n.b[arm+'f'].localToWorld(K.V(0,-.4,0))};

// ---------- Andy ----------
F.andy={height:1.92,build:K=>{const {g,b}=person(K,{top:SK,pants:PANTS,sleeve:SK,cuff:SK,hand:SK,skin:SK,shoe:SK,hip:.92,legH:.88,neck:.74,eye:0xc81e2a,eh:.03,brow:HW2,browTilt:-.18,mouth:0x8a5a4a,mw:.08,bw:.46,bd:.27});
 // a heavy bare torso: pecs, abs, obliques, the scrawled 1865 and old scars; a white belt over black trousers
 b.body.add(K.box(.5,.34,.29,SK,0,.42,0),K.box(.21,.13,.02,SK2,-.115,.47,.146),K.box(.21,.13,.02,SK2,.115,.47,.146));for(let i=0;i<3;i++)for(const sd of [-1,1])b.body.add(K.box(.09,.07,.02,SK2,sd*.05,.3-i*.08,.136));
 for(let i=0;i<4;i++)b.body.add(K.box(.025,.05,.012,0x2a2a2e,-.14+i*.035,.52,.152));b.body.add(K.box(.12,.015,.01,0xb07060,.12,.36,.146),K.box(.015,.1,.01,0xb07060,-.13,.25,.146));
 b.body.add(K.box(.47,.06,.28,PANTS,0,.08,0),K.box(.48,.04,.285,0xe8e4dc,0,.1,0));for(const a of [b.aL,b.aR])a.add(K.box(.2,.2,.21,SK,0,-.04,0));
 // the hair swept straight back with a dark streak through the middle; the card in his forehead
 const H=K.group(cap(K,HW,1.05,.28));for(let i=0;i<9;i++){const x=-.13+i*.033;H.add(strand(K,i===4||i===3?HD:(i%2?HW:HW2),[[x,.33,.12],[x*1.1,.4,.0],[x*1.05,.36,-.14],[x*.9,.26,-.2]],.045,.02))}
 for(const sd of [-1,1])H.add(strand(K,HW2,[[sd*.15,.26,.05],[sd*.16,.2,-.06],[sd*.14,.12,-.13]],.04,.02));H.add(K.box(.055,.075,.012,0xf4f0e8,.03,.25,.142));H.children[H.children.length-1].rotation.z=.3;
 b.hair=H;b.head.add(H);for(const sd of [-1,1])b.head.add(K.box(.035,.012,.01,0x8a4a3a,sd*.08,.12,.138));
 // his katana lives IN him: driven down into the top of his left shoulder, the black hilt and gold guard standing out
 // above it at a slant, a hand's width of blade showing, a crust of dried blood round the wound
 {const sw=K.group(K.box(.07,.26,.07,0x1a1a1e,0,.2,0),K.box(.075,.02,.075,0xc8a040,0,.33,0),K.box(.14,.035,.12,0xc8a040,0,.06,0),K.box(.06,.12,.022,0xe8ecf4,0,-.02,0),K.box(.11,.025,.1,0x7a1a22,0,-.07,0));for(let i=0;i<4;i++)sw.add(K.box(.075,.012,.075,0xd8d0b8,0,.1+i*.06,0));
  sw.position.set(.25,.6,0);sw.rotation.set(-.15,0,-.75);sw.traverse(m=>{if(m.isMesh)m.castShadow=false});b.body.add(sw);b.shSword=sw}
 // Fuuko rides on his shoulders the whole fight (one Fuuko, never a second one walking in): her figure sits astride the
 // back of his neck, legs over his shoulders, gloved hands resting on his head
 if(F.fuuko){const fg=F.fuuko.build(K),fb=fg.userData.b;fb.root=fg;fg.position.set(0,.1,-.38);b.body.add(fg);b.fk=fb;
  for(const l of ['lL','lR'])if(fb[l]){const sd=Math.sign(fb[l].position.x)||1;fb[l].rotation.set(-1.7,0,sd*.75);if(fb[l+"k"])fb[l+"k"].rotation.x=1.2}if(fb.sk){fb.sk.scale.y=.5;fb.sk.position.y=.04}/* the skirt rides up over raised thighs */fkApply(fb,FREST,1)}
 g.userData.b=b;return g}};
// Fuuko's riding pose and how it follows: target keys like a friend's pose (arms, elbows, look, lean)
const FREST={aR:-.55,aRz:-.1,aRf:-.9,aL:-.55,aLz:.1,aLf:-.9,look:.2,lean:-.04};
function fkApply(fb,P,k){for(const a of ['aL','aR']){if(!fb[a])continue;fb[a].rotation.x+=((P[a]??FREST[a])-fb[a].rotation.x)*k;fb[a].rotation.z+=((P[a+'z']??FREST[a+'z'])-fb[a].rotation.z)*k;const f=fb[a+'f'];if(f)f.rotation.x+=((P[a+'f']??FREST[a+'f'])-f.rotation.x)*k}
 if(fb.head)fb.head.rotation.x+=((P.look??FREST.look)-fb.head.rotation.x)*k;if(fb.body)fb.body.rotation.x+=((P.lean??FREST.lean)-fb.body.rotation.x)*k}
// the rider as a friend handle: same fields the Fuuko moves use (b, o, pose), but she never walks in or out
function rider(K,me){const fb=me.b&&me.b.fk;if(!fb)return null;const n={rider:true,b:fb,o:fb.root,fig:'fuuko'};
 const run=()=>{fb.until=K.now()+1.2;if(fb.loop)return;fb.loop=1;const o0=me.o;K.add(K.group(),(e,dt)=>{if(me.o!==o0){fb.loop=0;return false}fkApply(fb,fb.tgt||FREST,1-Math.exp(-20*(dt||.016)));if(K.now()>fb.until){fkApply(fb,fb.tgt||FREST,1);fb.loop=0;return false}return true})};
 Object.defineProperty(n,'pose',{get:()=>fb.tgt||(fb.tgt={}),set:v=>{fb.tgt=Object.assign({},v);run()}});n.pose={};return n}
const nW=(K,n)=>{const v=K.V();n.o.updateMatrixWorld(true);n.o.getWorldPosition(v);return v};
const fface=(n,p)=>{if(!n.rider)face(n,p)};
// her little reaction once a trick is done (a wave, a heart, a shrug...) and back to resting her hands on his head
const GEST={heart:{aR:-1.9,aRz:-.5,aRf:-1.4,aL:-1.9,aLz:.5,aLf:-1.4,look:0},wave:{aR:-2.7,aRz:-.3,aRf:-.4,look:0},thumb:{aR:-1.6,aRz:-.3,aRf:-1.3,look:-.05},shrug:{aR:-.4,aRz:.9,aRf:-1.4,aL:-.4,aLz:-.9,aLf:-1.4,look:-.1},bow:{look:.5,lean:.35},crouch:{look:.3,lean:.3,aR:-.9,aRz:-.2,aRf:-1.5,aL:-.9,aLz:.2,aLf:-1.5}};
const fexit=(K,n,me,t,kind,o={})=>{if(!n.rider)return S3.ex(K,n,me,t,kind,o);K.at(t,()=>{n.pose=GEST[o.pre]||{}});K.at(t+.5,()=>{n.pose={}})};
// Andy's katana: a long black-scabbarded blade (Fuuko's card "Andy": Andy in a suit, a katana over his shoulder)
const katana=K=>{const g=K.group(K.box(.07,.07,.26,0x1a1a1e,0,0,.02),K.box(.16,.04,.14,0xc8a040,0,0,.16),K.box(.075,.025,1.0,0xe8ecf4,0,0,.73),K.box(.03,.027,1.0,0xb8c0cc,-.024,0,.73),K.box(.075,.025,.08,0xe8ecf4,.0,0,1.27));g.userData.edge=K.V(1,0,0);g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g};

// ---------- Fuuko ----------
F.fuuko={height:1.58,build:K=>{const {g,b}=person(K,{top:FJ,pants:FSK,sleeve:FJ,cuff:GLV,hand:GLV,skin:FSK,shoe:0x3a2a22,hip:.72,legH:.68,neck:.6,eye:0x8a3a1a,eh:.05,brow:FH,mouth:0xc87070,mw:.05,bw:.34,bd:.22});
 b.body.add(K.box(.35,.42,.23,FJ,0,.28,0),K.box(.12,.4,.012,0xf8f8f8,0,.3,.118),K.box(.05,.22,.014,TIE,0,.36,.124),K.box(.07,.04,.016,TIE,0,.47,.125));const sk=b.sk=K.box(.37,.22,.25,0x2a2a34,0,-.04,0);b.body.add(sk);
 const H=K.group(cap(K,FH,1.04,.27));for(let i=0;i<9;i++){const x=-.13+i*.033;H.add(strand(K,i%2?FH:FH2,[[x,.32,.11],[x*1.2,.26,.15],[x*1.25,.17,.155]],.04,.02))}for(let i=0;i<9;i++){const a=-1.5+i/8*3;H.add(strand(K,FH,[[Math.sin(a)*.15,.3,-Math.cos(a)*.1],[Math.sin(a)*.18,.14,-Math.cos(a)*.15],[Math.sin(a)*.17,.03,-Math.cos(a)*.14]],.05,.03))}
 // the red beanie with its folded brim and the white patch on the front
 const bn=K.group(K.cyl(.18,.2,.18,BEAN,0,.35,0,12),K.cyl(.21,.21,.07,0xb81e22,0,.28,0,12),K.ball(.18,BEAN,0,.43,0,1),K.box(.12,.06,.02,0xf4f0e8,.03,.3,.205));bn.children[2].scale.y=.5;H.add(bn);
 b.hair=H;b.head.add(H);for(const sd of [-1,1])b.head.add(K.box(.035,.018,.01,0xf0a0a0,sd*.085,.1,.138));
 // her gloves: b.gL/b.gR are the red glove covers (hidden when she bares a hand)
 for(const [f,k] of [[b.aLf,'gL'],[b.aRf,'gR']]){const gl=K.box(.13,.13,.14,GLV,0,-.38,0);gl.userData.blunt=true;f.add(gl);b[k]=gl}g.userData.b=b;return g}};
// one of her red gloves, off the hand: palm, four fingers, thumb and a folded cuff
const glove=(K,s=1.5)=>{const g=K.group(K.box(.12,.12,.045,GLV,0,0,0),K.box(.13,.045,.06,0x9a1218,0,-.08,0),K.box(.035,.08,.04,GLV,.078,.02,0));g.children[2].rotation.z=-.6;for(let i=0;i<4;i++)g.add(K.box(.026,.085-(i===3?.02:0),.038,GLV,-.045+i*.03,.1,0));g.scale.setScalar(s);g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g};
const gloveOff=(K,p,v,s)=>{const g=glove(K,s);g.position.copy(p);g.rotation.y=S3.kit.yaw();K.add(g,(e,dt)=>{v.y-=9*dt;if(g.position.y>.08){g.position.addScaledVector(v,dt);g.rotation.z+=5*dt;g.rotation.x+=2*dt}else{g.position.y=.08;g.rotation.x=-1.4}if(e.t>1)g.scale.setScalar(s*Math.max(.01,1-(e.t-1)/.25));return e.t<1.25})};
// bare a hand: glove off (skin shows), and back on
const bare=(n,R,on)=>{const b=n.b,gl=b&&b[R?'gR':'gL'],f=b&&b[R?'aRf':'aLf'];if(gl)gl.visible=!on;if(!f)return;f.traverse(m=>{if(!m.isMesh||m===gl||!m.material||!m.material.color||m.userData.coat)return;if(on&&!m.userData.glv&&m.material.color.getHex()===GLV){const c=m.material.clone();c.onBeforeCompile=m.material.onBeforeCompile;c.color.setHex(0xf2cfb4);c.userData.own=true;m.userData.glv=m.material;m.material=c}else if(!on&&m.userData.glv){m.material.dispose();m.material=m.userData.glv;m.userData.glv=null}})};
// Fuuko comes in beside Andy
const fuukoIn=(K,me,foe,d=1.1)=>{const r=rider(K,me);if(r)return r;const n=enter(K,'fuuko',beside(K,me,foe,3.0),beside(K,me,foe,d),0,.5,24);n.full=true;return n};

// ---------- shared ----------
// a part of Andy regrows: the bone grows back out of a burst of blood, flesh closing over it
function regrow(K,me,part,t0,d=.35){K.at(t0,()=>{const o0=me.o,p=me.b[part];if(!p)return;p.visible=true;p.scale.setScalar(.01);const c=K.chest(me);blood(K,c,6,.6);K.add(K.group(),(e)=>{if(me.o!==o0||!p.parent){if(p)p.scale.setScalar(1);return false}p.scale.setScalar(Math.max(.01,ease(clamp01(e.t/d))));return e.t<d})})}
// a burning head: Andy's own head, set alight, fired like a cannonball (Parts Bullet: Head)
function headBullet(K){const hd=K.group(K.box(.28,.29,.26,SK,0,0,0),K.box(.3,.12,.28,HW,0,.12,-.02),K.box(.05,.07,.012,0xf4f0e8,.03,.1,.14));const g=K.group(hd);g.userData.hd=hd;const mat=new K.T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.95,depthWrite:false});const fl=[];
 for(let i=0;i<8;i++){const m=new K.T.Mesh(tongueG(K,(Math.random()-.5)*.4,2+i%2,Math.random()*9),mat);const a=i/8*6.28;m.position.set(Math.cos(a)*.1,-.05,Math.sin(a)*.1);m.scale.setScalar(.9+Math.random()*.3);m.rotation.set(Math.sin(a)*.25,0,-Math.cos(a)*.25);g.add(m);fl.push(m)}
 g.traverse(m=>{if(m.isMesh)m.castShadow=false});g.userData.fl=fl;g.userData.tick=(t)=>{fl.forEach((m,i)=>{m.scale.y=(1.0+Math.sin(t*30+i*1.7)*.25)})};return g}
// a fan of blood lines (Dead Line): thin red threads from a fingertip, drawn taut through the target
function threads(K,a,b,n=6,life=.45,w=.04){for(let i=0;i<n;i++){const q=b.clone().add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.8,(Math.random()-.5)*.6)).addScaledVector(b.clone().sub(a).normalize(),.8);const s=fxBox(K,w,w,1,i%2?BLD:0xe82a3a,.95);
  K.add(s,(e)=>{const k=ease(clamp01(e.t/.12));const q2=a.clone().lerp(q,k);s.position.copy(a).lerp(q2,.5);s.scale.z=Math.max(.01,a.distanceTo(q2));s.lookAt(q2);s.material.opacity=.95*(e.t<life-.12?1:Math.max(0,(life-e.t)/.12));return e.t<life})}}
// a red crescent of blood (the Crimson Moons): reuse Ichigo's crescent in blood red
const redMoon=(K,from,to,o={})=>S3.ich.getsuga(K,from,to,Object.assign({col:0xe8203a,rim:0x8a0a1e,R:1.0,th:.32},o));
// Unluck: something wildly unlucky comes down on the target. Every disaster gets a little ring of falling
// four-leaf-clover-red sparks first, the tell in the anime that Fuuko's Unluck is at work
function unluckTell(K,p){for(let i=0;i<6;i++){const s=fxBox(K,.07,.07,.07,i%2?0xff4a5a:0xffd0d8,.9);const a=i/6*6.28;s.position.copy(p).add(K.V(Math.cos(a)*.5,1.8,Math.sin(a)*.5));K.add(s,(e)=>{s.position.y-=.03;s.rotation.y+=.2;s.material.opacity=.9*(1-e.t/.5);return e.t<.5})}}
// a meteor: a molten rock with a burning tail, arcing out of the sky
function meteor(K,R=.5){const g=K.group();const rock=new K.T.Mesh(new K.T.IcosahedronGeometry(R,0),K.M(0x6a2a18));const core=new K.T.Mesh(new K.T.IcosahedronGeometry(R*.85,0),K.BM(0xff6a1a,.6));g.add(rock,core);
 const mat=new K.T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.92,depthWrite:false});const fl=[];for(let i=0;i<12;i++){const t=new K.T.Mesh(tongueG(K,(Math.random()-.5)*.5,2+i%2,Math.random()*9),mat);const a=i/12*6.28;t.rotation.set(-Math.PI/2+Math.sin(a)*.22,0,Math.cos(a)*.18);t.position.set(Math.cos(a)*R*.35,Math.sin(a)*R*.35,-R*.2);t.userData.s=R*(3.5+Math.random()*3);t.scale.set(t.userData.s*.55,t.userData.s,t.userData.s*.55);g.add(t);fl.push(t)}
 g.traverse(m=>{if(m.isMesh)m.castShadow=false});g.userData.tick=(tt)=>fl.forEach((t,i)=>{t.scale.y=t.userData.s*(1+Math.sin(tt*28+i*2.1)*.22)});return g}
function meteorAt(K,foe,from,o={}){const m=meteor(K,o.R||.55);const tg=foe.pos.clone().add(K.V(0,.6,0));m.position.copy(from);m.lookAt(tg);const dur=o.d||.55;
 K.add(m,(e)=>{const k=clamp01(e.t/dur);m.position.lerpVectors(from,tg,k*k);m.children[0].rotation.x+=.2;m.userData.tick(e.t);if(Math.random()<.6){const s=fxBox(K,.18,.18,.18,0x4a3a32,.6);s.position.copy(m.position);K.add(s,(e2)=>{s.scale.setScalar(1+e2.t*3);s.material.opacity=.6*(1-e2.t/.6);return e2.t<.6})}if(k>=1){m.parent&&m.parent.remove(m);return false}return true});
 K.lamp(0xff7a2a,(e)=>e.t<dur+.7&&[tg.clone().add(K.V(0,1,0)),e.t<dur?.3*e.t/dur:Math.max(0,.6-(e.t-dur))],.6);
 K.at(dur,()=>{K.impact(o.hs||.16,o.sh||3);K.knock(foe,o.kb||1.6,.5,.3);burnAt(K,foe.pos.clone().setY(.03),o.fire||.8,1.6);for(let i=0;i<8;i++)K.at(i*.02,()=>K.dust(foe.pos.clone().add(K.V((Math.random()-.5)*1.6,.1,(Math.random()-.5)*1.6)),2,.3,0x6a5040,1.2));K.flatRing(foe.pos.clone().setY(.08),0xff8a3a,o.ring||2.2,.4,.6);K.scorch(foe.pos.clone().setY(.03),1.3)})}

// ---------- Andy's moves ----------
// Parts Bullet: Head (the card: Andy's own head, blazing, flying through the night): he grabs his own head in both hands,
// wrenches it off and hurls it - it bursts into flame in flight and slams into the enemy; a new head bursts out of his neck
MV.bone_spear=(K,me,foe)=>{const X=S3.kit,o0=me.o,f=fwd(K,me);hold(K,me,1.8);
 swing(K,me,[[0,REST],[.2,{aR:-2.6,aRz:-.35,aRf:-1.2,aL:-2.6,aLz:.35,aLf:-1.2,look:-.1}],[.36,{aR:-2.7,aRz:-.3,aRf:-1.0,aL:-2.7,aLz:.3,aLf:-1.0,lean:-.15,twist:.4}],[.5,{aR:-1.4,aRz:.1,aRf:-.2,aL:-1.4,aLz:-.1,aLf:-.2,lean:.25,twist:-.3},'out'],[1.2,{aR:-1.2,aL:-1.2,lean:.1}],[1.5,REST]],{hold:.05,rate:24});
 // both palms clamp on the sides of his own head until it comes off (hand IK)
 K.at(.12,()=>{if(me.o!==o0)return;for(const [arm,x] of [['aR',.15],['aL',-.15]])S3.reach(me,arm,()=>{if(!me.b.head.visible)return null;me.o.updateMatrixWorld(true);return me.b.head.localToWorld(K.V(x,.05,0))},.3)});
 // it is his own head that flies, face to us and laughing, with fire where the hair was
 K.at(.4,()=>{if(me.o!==o0)return;const hd=me.b.head.clone(true),hb=K.group(hd),a=K.head(me).addScaledVector(f,.25).add(K.V(0,.15,0)),tg=K.chest(foe).add(K.V(0,.25,0));hd.visible=true;hd.position.set(0,-.18,0);hd.rotation.set(0,0,0);hd.traverse(m=>{if(m.isMesh)m.castShadow=false});
  hd.add(K.box(.17,.075,.02,0x5a1014,0,.055,.142),K.box(.155,.026,.024,0xfff8ea,0,.075,.144),K.box(.13,.02,.024,0xfff8ea,0,.036,.144));for(let i=0;i<4;i++)hd.add(K.box(.006,.055,.026,0x5a1014,-.045+i*.03,.055,.145));
  const fr=X.mesh(X.quad(true),X.mat('fire',X.FIRE,{c:2.2}));fr.scale.set(.62,.85,1);fr.position.set(0,.02,-.16);fr.renderOrder=3;const hot=X.mesh(X.quad(true),X.mat('fire',[0xff7a14,0xffc030,0xfff4b0],{c:2.6}));hot.scale.set(.42,.42,1);hot.position.set(0,.12,.17);hot.renderOrder=5;hb.add(fr,hot);
  me.b.head.visible=false;blood(K,K.head(me),10,1.2);hb.position.copy(a);const T0=.52;let hit=false;
  K.add(hb,e=>{const k=clamp01(e.t/T0),q=k*k*.45+k*.55;hb.position.lerpVectors(a,tg,q).add(K.V(0,1.05*Math.sin(q*Math.PI),0)).addScaledVector(X.toCam(),.5*Math.sin(q*Math.PI));hb.rotation.set(.1,X.yaw(),.22*Math.sin(e.t*13));hb.scale.setScalar(1+1.1*Math.min(1,k*3));
   if(Math.random()<.5)X.streaks(K,hb.position.clone(),2,.4,.4,0xffb040,{up:1,cycle:.4,w:.04,len:.14});
   if(k>=1&&!hit){hit=true;K.impact(.12,2.2);K.knock(foe,1.4,.3,.3);burnAt(K,foe.pos.clone().setY(.03),.4,1);K.ring(tg,0xffa040,.7,.25,.8);for(let i=0;i<6;i++)spray(K,tg,i%2?0xff8a1a:BLD,.8)}return !hit})});
 K.at(.45,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.5)spray(K,K.head(me).add(K.V(0,-.15,0)),BLD,.5);return e.t<.5}));regrow(K,me,'head',1.0,.4);return .92};

// Undead Regeneration (the card: Andy shredded and bloody, already knitting back): the blow tears his flesh open in
// ragged wounds; he just stands there and the blood runs back into him, the wounds closing in a crawl of red
MV.und_regen=(K,me)=>{const o0=me.o;hold(K,me,1.5);swing(K,me,[[0,REST],[.15,{lean:-.2,look:-.25,crouch:.08}],[.5,{lean:.05,look:.05,aR:-.4,aRz:.4,aRf:-.6,aL:-.4,aLz:-.4,aLf:-.6}],[1.2,{lean:-.05,look:-.1,aR:-.2,aRz:.6,aL:-.2,aLz:-.6}],[1.4,REST]],{hold:.05,rate:20});
 const W=[];K.at(.1,()=>{if(me.o!==o0)return;for(let i=0;i<6;i++){const w=K.box(.08+Math.random()*.06,.025,.02,BLD2);w.castShadow=false;const p=K.V((Math.random()-.5)*.36,.2+Math.random()*.35,.15);me.b.body.add(w);w.position.copy(p);w.rotation.z=(Math.random()-.5)*1.5;W.push(w)}blood(K,K.chest(me),12,1)});
 K.at(.4,()=>K.add(K.group(),(e)=>{if(me.o!==o0){W.forEach(w=>w.parent&&w.parent.remove(w));return false}const k=clamp01(e.t/.7);W.forEach(w=>w.scale.set(Math.max(.01,1-k),1,1));if(Math.random()<.6){const s=fxBox(K,.05,.05,.05,BLD,.9);const p0=K.chest(me).add(K.V((Math.random()-.5)*1.4,-.8+Math.random()*.4,(Math.random()-.5)*1.4));K.add(s,(e2)=>{s.position.lerpVectors(p0,K.chest(me),clamp01(e2.t/.3));return e2.t<.3})}
  if(k>=1){W.forEach(w=>w.parent&&w.parent.remove(w));return false}return true}));healGlow(K,me,0xff5a6a,.4,.8);return .4};

// Dead Road (the card: Andy charging, blood streaming off him in long red lines): he drops low and launches like a
// cannon straight through the enemy, blood pouring off him in long red streaks - piercing it - and skids to a stop past it,
// torn up, already healing
MV.limb_shot=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,2.0);const past=foe.pos.clone().addScaledVector(f,1.6);
 swing(K,me,[[0,REST],[.3,{crouch:.35,lean:.5,aR:.6,aRz:.2,aL:.6,aLz:-.2,lL:-.5,lR:.4}],[.42,{crouch:.1,lean:.6,aR:.9,aRz:.1,aL:.9,aLz:-.1,lL:.3,lR:-.6}],[.85,{crouch:.25,lean:.2,aR:-.4,aL:-.4,lL:-.3,lR:.3}],[1.2,REST]],{hold:.05,rate:28});
 K.at(.42,()=>{if(me.o!==o0)return;const a=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.22),kk=k*(2-k);me.pos.lerpVectors(a,past,kk).add(K.V(-f.z,0,f.x).multiplyScalar(Math.sin(kk*Math.PI)*.85));me.vel.set(0,0,0);me.o.position.copy(me.pos);if(Math.random()<.9){const s=fxBox(K,.06,.06,1.2,Math.random()<.5?BLD:0xe82a3a,.9);s.position.copy(K.chest(me)).add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.8,0)).addScaledVector(f,-.5);s.lookAt(s.position.clone().add(f));K.add(s,(e2)=>{s.material.opacity=.9*(1-e2.t/.35);s.scale.z=1+e2.t*2;return e2.t<.35})}return k<1})});
 K.at(.53,()=>{const p=K.chest(foe);K.impact(.14,2.6);K.knock(foe,1.0,.3,.3);bloodBurst(K,p,12,f);K.ring(p,0xe82a3a,.7,.25,.8)});K.at(.66,()=>{if(me.o===o0)K.dust(me.pos.clone().setY(.1),5,.25,0x7a6a5a,1)});K.hop(me,home,1.25,.35,.35);return .53};

// Parts Bullet: Finger (the card: Andy shredding his own fingers off and firing them like a machine gun): he levels
// his hand at the enemy and his fingers rip off one after another and shoot out like bullets, regrowing between
// shots, a stream of red tracers
MV.flesh_barrage=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.6);swing(K,me,[[0,REST],[.25,{aR:-1.57,aRz:-.05,aRf:0,twist:-.3,lean:.05,aL:-.6,aLz:.3,aLf:-1.4}],[1.2,{aR:-1.57,aRz:-.05,aRf:0,twist:-.3}],[1.45,REST]],{hold:.05,rate:26});
 for(let i=0;i<12;i++)K.at(.32+i*.07,()=>{if(me.o!==o0)return;const a=K.hand(me,'aR').addScaledVector(f,.1),tg=K.chest(foe).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.5,(Math.random()-.5)*.3));const fg=K.box(.09,.09,.24,SK);fg.castShadow=false;const tip=K.box(.095,.095,.05,0xe8d8c8,0,0,.11);fg.add(tip);fg.position.copy(a);fg.lookAt(tg);
  const tr=fxBox(K,.09,.09,1,0xff3a4a,.9);K.add(tr,(e)=>{tr.position.copy(a).lerp(fg.position,.5);tr.scale.z=Math.max(.01,a.distanceTo(fg.position));tr.lookAt(fg.position);tr.material.opacity=.85*(1-e.t/.2);return e.t<.2});
  K.fly(fg,a,tg,.13,0,()=>{K.ring(tg,0xe82a3a,.25,.1,.8);spray(K,tg,BLD,.5);K.knock(foe,.12,0);if(i%4===0)K.impact(.03,.9)});K.add(fg,()=>!!fg.parent);spray(K,a,BLD,.4);me.vel.addScaledVector(f,-.15)});return .45};

// Remember (the card: Andy's face in the dark, the card in his forehead catching the light): he presses two fingers to the
// card in his forehead; it gleams, and a calm red shell settles round him - he remembers who he is
MV.union_card=(K,me)=>{const X=S3.kit,o0=me.o;X.view(K,me,0,2.0,.1);S3.tj.body(K,me,[[.25,{lean:-.03}],[1.6,{lean:-.06}],[1.9,{}]]);hold(K,me,2.0);K.pose(me,{aL:-.2,aLz:-.15},1.8);const hc=me.b.hair&&me.b.hair.children,slot=hc&&hc[hc.length-1];
 // he works the card out of his forehead with two fingers, holds it up beside a big grin, and slides it home again
 const card=K.group(K.box(.15,.22,.014,0xf6f2ea),K.box(.09,.14,.018,0xd8cfc0),K.box(.05,.05,.022,0xc81e2a));card.children[2].rotation.z=Math.PI/4;card.traverse(m=>{if(m.isMesh)m.castShadow=false});
 const S=()=>X.onHead(K,me,.035,.27,.17),U=()=>X.onHead(K,me,.34,.2,.3),kk=t=>ease(clamp01((t-.5)/.2))*(1-ease(clamp01((t-1.4)/.2)));let t=0;S3.reach(me,'aR',()=>S().lerp(U(),kk(t)).add(K.V(.03,-.06,0)),1.75);
 K.add(card,e=>{t=e.t;if(me.o!==o0){if(slot)slot.visible=true;return false}if(slot)slot.visible=e.t<.3||e.t>1.68;card.visible=!slot||!slot.visible;const k=kk(e.t);card.position.copy(S().lerp(U(),k)).addScaledVector(X.toCam(),.05);card.quaternion.copy(K.s.cam.quaternion);card.rotateZ(.3-.35*k);card.scale.setScalar(.8+.55*k);if(e.t>=1.75&&slot)slot.visible=true;return e.t<1.75});
 // the grin, wide open
 const gr=K.group(K.box(.16,.055,.012,0x5a1418),K.box(.145,.024,.016,0xffffff,0,.012,0));gr.traverse(m=>{if(m.isMesh)m.castShadow=false});K.at(.55,()=>{if(me.o!==o0||!me.b.head)return;gr.position.set(0,.065,.15);me.b.head.add(gr);K.at(.95,()=>gr.parent&&gr.parent.remove(gr))});
 K.at(.72,()=>me.o===o0&&X.glint(K,()=>card.position.clone().add(K.V(0,.1,0)),.26,.45,[0xffd8a0,0xffffff,0xffffff],{n:4}));K.at(.5,()=>me.o===o0&&spray(K,S(),BLD,.5));return .6};

// Fuuko's Touch (the card: Fuuko kissing Andy's cheek): Fuuko runs in, peels off a glove and lays her bare hand on Andy's
// arm - her Unluck flows into his Undead; it ricochets out of him onto the enemy as a burst of red disaster sparks and
// Andy's next hit lands twice
MV.fuuko_touch=(K,me,foe)=>{const X=S3.kit,o0=me.o;X.view(K,me,0,1.12,.1);hold(K,me,1.12);const n=fuukoIn(K,me,foe,.85);if(!n.rider)K.at(.5,()=>fface(n,K.chest(me)));
 // both gloves come off, her bare hands close on his cheeks and she leans down over him; the bad luck passes through skin
 K.at(.1,()=>{n.pose={aR:-1.1,aRz:.25,aRf:-1.7,aL:-1.1,aLz:-.25,aLf:-1.7,look:.3,lean:.05}});K.at(.3,()=>{bare(n,true,true);bare(n,false,true);for(const h of ['aR','aL']){gloveOff(K,nHand(K,n,h),K.V((h==='aR'?1:-1)*1.3,2,.3),1.7)}});
 K.at(.42,()=>{n.pose={aR:-.62,aRz:-.18,aRf:-.35,aL:-.62,aLz:.18,aLf:-.35,look:.55,lean:.22}});
 K.at(.66,()=>{if(me.o!==o0)return;for(const x of [-.17,.17]){const h=()=>X.onHead(K,me,x,.1,.1);X.halo(K,h,.32,.6,0xff3a5a,{o:.95});X.glint(K,h,.13,.35,[0xff4a6a,0xffd0d8,0xffffff],{n:4})}});
 K.at(.88,()=>{unluckTell(K,K.chest(foe));const a=K.chest(me),b2=K.chest(foe);for(let i=0;i<6;i++)K.at(i*.03,()=>{const s=fxBox(K,.1,.1,.1,i%2?0xff4a5a:0xffd0d8,.95);K.fly(s,a,b2.clone().add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.5,0)),.25,.4,()=>{spray(K,b2,0xff4a5a,.4)})});
  K.at(.3,()=>{K.impact(.1,1.8);K.knock(foe,.8,.2);K.ring(b2,0xff4a5a,.6,.25,.8)})});K.at(1.5,()=>{bare(n,true,false);bare(n,false,false)});
 fexit(K,n,me,1.55,'run',{pre:'heart',speed:6});return 1.18};

// Crimson Crescent Moon (the card: Andy cleaving a giant through the middle with a red crescent): he wrenches out his
// own spine-blade of hardened blood, two hands on it, and with a huge overhead swing hurls a giant crescent of blood
// that splits the enemy
MV.death_blow=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,2.0);const bl=K.group(K.box(.06,.08,1.5,BLD,0,0,.75),K.box(.08,.04,1.5,0xe82a3a,0,.05,.75),K.box(.14,.14,.14,BLD2,0,0,0));bl.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.2,()=>{if(me.o!==o0)return;blood(K,K.chest(me),8,.8);me.b.aRf.add(bl);bl.position.set(0,-.4,0);bl.rotation.x=-1.57});
 S3.sword.cut(K,me,[[.2,{h:[.3,-.2,.5],d:[0,.2,1]}],[.55,{h:[.25,.75,-.15],d:[-.1,.4,-.9],two:1,ease:'io',lean:-.18,crouch:.05}],[.85,{h:[.1,.6,-.1],d:[0,.2,-1],two:1}],[1.0,{h:[.05,.2,.95],d:[0,-.3,1],two:1,ease:'snap',lean:.3,crouch:.25}],[1.15,{h:[.12,-.3,.7],d:[.1,-.85,.5],two:1,ease:'out',lean:.3,crouch:.25}],[1.7,{h:[.46,-.5,.2],d:[.3,-.9,.3]}]],{grip:bl,style:{w:.85}});
 K.at(1.0,()=>{if(me.o!==o0)return;redMoon(K,K.chest(me).addScaledVector(f,.6),K.chest(foe),{R:1.6,th:.45,tilt:1.5,dur:.3,over:2});K.lamp(0xe8203a,(e)=>e.t<.9&&[K.chest(foe),e.t<.3?e.t/.3*.5:Math.max(0,.5-(e.t-.3))],.5)});
 K.at(1.28,()=>{const p=K.chest(foe);K.impact(.2,3.4);K.knock(foe,2.2,.6,.5);bloodBurst(K,p,14,f);K.ring(p,0xe82a3a,1.0,.3,.8)});K.at(1.75,()=>{if(bl.parent)bl.parent.remove(bl)});return 1.28};

// Crimson Waxing Moon (the card: Andy leaping high over the city, slashing down): he springs high into the air,
// flips, and on the way down sweeps a rising crescent of blood off his arm across the enemy
MV.undead_rush=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,2.3);const spot=spotBy(K,me,foe,1.5);const kt=katana(K);
 // the draw: his right hand crosses to the hilt in his left shoulder and drags the blade up out of his own flesh
 const sh=on=>{if(me.b.shSword)me.b.shSword.visible=on};
 K.at(.28,()=>{if(me.o!==o0)return;sh(false);me.b.aRf.add(kt);kt.position.set(0,-.38,0);blood(K,K.chest(me).add(K.V(0,.3,0)),8,.7)});
 S3.sword.cut(K,me,[[0,{h:[-.35,.55,.15],d:[0,-1,-.3]}],[.28,{h:[-.32,.6,.1],d:[0,-1,-.3],crouch:.15}],[.45,{h:[.25,.75,.1],d:[.2,1,-.2],crouch:.3,lean:.15,ease:'out'}],
  // the leap: blade cocked back over his shoulder while he flies up and over
  [.8,{h:[.4,.65,-.15],d:[.15,.6,-.8],lean:-.1,twist:.4,ease:'io'}],
  // the waxing moon: a rising-to-falling sweep that leaves the crescent behind the blade
  [.95,{h:[-.1,.1,.95],d:[-.3,-.3,1],lean:.3,twist:-.3,ease:'snap'}],[1.08,{h:[-.4,-.35,.6],d:[-.7,-.6,.3],lean:.35,crouch:.2,ease:'out'}],
  // and back into the shoulder: point down, pushed home
  [1.55,{h:[-.3,.62,.15],d:[0,-1,-.3],ease:'io'}],[1.72,{h:[-.32,.52,.1],d:[0,-1,-.3]}],[2.0,{h:[.36,-.6,.04],d:[0,-1,.1]}]],{grip:kt,style:{w:.6}});
 K.at(.45,()=>{if(me.o!==o0)return;const a=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.6);me.pos.lerpVectors(a,spot,ease(k));me.pos.y=Math.sin(k*Math.PI)*2.4;me.vel.set(0,0,0);me.o.position.copy(me.pos);return k<1})});
 K.at(.95,()=>{if(me.o!==o0)return;me.o.updateMatrixWorld(true);const a=kt.localToWorld(K.V(0,0,1.0));redMoon(K,a,K.chest(foe),{R:1.25,th:.36,tilt:-.9,dur:.18,over:1});K.at(.12,()=>{const p=K.chest(foe);K.impact(.12,2.2);K.knock(foe,1.2,.4,.3);bloodBurst(K,p,10,f)})});
 K.at(1.7,()=>{if(kt.parent)kt.parent.remove(kt);if(me.o===o0){sh(true);blood(K,K.chest(me).add(K.V(0,.3,0)),5,.5)}else sh(true)});K.hop(me,home,1.15,.35,.35);return 1.07};

// Dead Line (the card: Andy, arm outstretched, red lines shooting off his fingertips through everything): he points two
// fingers; his blood shoots out in long taut red threads that slice through the enemy and hold it, slowing it
MV.blood_mist=(K,me,foe)=>{S3.tj.body(K,me,[[.2,{twist:-.15,lL:.1,lR:-.08}],[.5,{lean:.1,lL:-.2,lR:.16}],[1.0,{lean:.08,lL:-.18,lR:.14}],[1.3,{}]],{own:true});const o0=me.o;hold(K,me,1.4);swing(K,me,[[0,REST],[.25,{aR:-1.57,aRz:.3,aRf:0,twist:-.4,look:0}],[.5,{aR:-1.57,aRz:-.4,aRf:0,twist:.1}],[1.0,{aR:-1.57,aRz:-.4,aRf:0}],[1.25,REST]],{hold:.05,rate:24});
 K.at(.3,()=>{if(me.o!==o0)return;threads(K,K.hand(me,'aR'),K.chest(foe),7,.7,.045);K.at(.12,()=>{const p=K.chest(foe);K.impact(.08,1.6);K.knock(foe,.4,.05);blood(K,p,8,.6);K.flag(foe,'hold',.6);foe.vel.set(0,0,0);K.pose(foe,{lean:.1,crouch:.1},.6)})});return .42};

// Crimson Bullet (the card: a red ball of light blazing in front of Andy's hand): he gathers his blood into one dense
// glowing red sphere at his fingertip, then flicks it - it rips across the stage and bursts into a ring of blood
MV.regen_cannon=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,2.0);swing(K,me,[[0,REST],[.25,{aR:-1.57,aRz:0,aRf:-.3,twist:-.35,crouch:.1,lL:-.3,lR:.3}],[1.05,{aR:-1.57,aRz:0,aRf:-.3,twist:-.35,crouch:.12}],[1.15,{aR:-1.6,aRz:0,aRf:0,lean:-.15,crouch:.15},'out'],[1.7,REST]],{hold:.05,rate:24});
 const orb=kiBall(K,.16,0xff1a3a,0xffd0d8);K.at(.3,()=>{if(me.o!==o0)return;K.add(orb,(e)=>{if(me.o!==o0)return false;orb.position.copy(K.hand(me,'aR')).addScaledVector(f,.2);orb.scale.setScalar(.3+Math.min(1,e.t/.7)*1.0);if(Math.random()<.6){const s=fxBox(K,.05,.05,.05,BLD,.9);const p0=K.chest(me).add(K.V((Math.random()-.5)*1.2,(Math.random()-.5)*1.2,(Math.random()-.5)*1.2));K.add(s,(e2)=>{s.position.lerpVectors(p0,orb.position,clamp01(e2.t/.25));return e2.t<.25})}return e.t<.85})});
 K.lamp(0xff1a3a,(e)=>e.t<1.8&&[K.hand(me,'aR'),e.t<.3?0:e.t<1.15?(e.t-.3)*.4:Math.max(0,.35-(e.t-1.15)*.6)],.5);
 K.at(1.15,()=>{if(me.o!==o0)return;if(orb.parent)orb.parent.remove(orb);const a=K.hand(me,'aR').addScaledVector(f,.2),b2=K.chest(foe);const o2=kiBall(K,.32,0xff1a3a,0xffd0d8);K.fly(o2,a,b2,.18,0,()=>{if(o2.parent)o2.parent.remove(o2);K.impact(.18,3);K.knock(foe,2.0,.5,.4);bloodBurst(K,b2,14,f);K.ring(b2,0xff3a4a,1.1,.3,.8);K.flatRing(foe.pos.clone().setY(.08),BLD,1.6,.4,.6)});K.add(o2,()=>!!o2.parent);beam(K,a,b2,.06,0xff3a4a,.2,0xffd0d8)});return 1.33};

// Unluck x Undead (the card: Andy carrying Fuuko as they fly up through the clouds): Fuuko jumps onto Andy's back; he
// launches them both sky-high on a blast of his own blood, she slips off a glove and taps him - and a red meteor of Unluck
// rains down onto the enemy as they drop back down, freezing it in the shock
MV.unluck_undead=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,3.0);const n=fuukoIn(K,me,foe,.8);
 if(!n.rider)K.at(.5,()=>{if(!n.o.parent)return;n.pinned=true;const a=nW(K,n);K.add(K.group(),(e)=>{if(!n.o.parent||me.o!==o0)return false;const back=me.pos.clone().addScaledVector(f,-.3).add(K.V(0,1.0,0));if(e.t<.25){n.o.position.lerpVectors(a,back,ease(e.t/.25));n.o.position.y+=Math.sin(e.t/.25*Math.PI)*.4}else n.o.position.copy(back);n.o.rotation.y=me.o.rotation.y;n.pose={crouch:.3,aR:-1.6,aRz:-.4,aL:-1.6,aLz:.4,lL:-1,lR:-1};return e.t<2.3})});
 if(n.rider)K.at(.6,()=>{n.pose={aR:-.9,aRz:-.3,aRf:-1.2,aL:-.9,aLz:.3,aLf:-1.2,lean:.02,look:.25}});
 swing(K,me,[[0,REST],[.7,{crouch:.3,lean:.1,aR:.3,aL:.3}],[.85,{crouch:0,lean:-.1,aR:-.4,aL:-.4}],[2.3,{aR:-.4,aL:-.4}],[2.7,REST]],{hold:.05,rate:22});
 K.at(.85,()=>{if(me.o!==o0)return;bloodBurst(K,me.pos.clone().add(K.V(0,.2,0)),14);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const y=e.t<.5?Math.sin(e.t/.5*Math.PI/2)*5:e.t<1.1?5:Math.max(0,5*(1-ease(clamp01((e.t-1.1)/.5))));me.pos.copy(home);me.pos.y=y;me.vel.set(0,0,0);me.o.position.copy(me.pos);if(e.t<.5&&Math.random()<.8)spray(K,me.pos.clone(),BLD,-.6);return e.t<1.6})});
 K.at(1.4,()=>{bare(n,true,true);unluckTell(K,K.chest(foe));sparkle(K,nW(K,n).add(K.V(0,.5,0)),0xff6a7a,6,.3,.5)});
 K.at(1.55,()=>{const from=foe.pos.clone().add(K.V(-3,10,-3));meteorAt(K,foe,from,{R:.85,d:.6,hs:.22,sh:3.6,kb:1.0,fire:1.2,ring:3});K.at(.62,()=>{K.flag(foe,'hold',1.5);foe.vel.set(0,0,0)})});
 K.at(2.3,()=>{bare(n,true,false);if(n.rider){n.pose={};return}if(!n.o.parent)return;n.pinned=false;n.o.position.copy(beside(K,me,foe,.9));n.pose={...REST}});fexit(K,n,me,2.45,'run',{pre:'thumb',speed:6});healGlow(K,me,0xff5a6a,2.3,.5);return 2.15};

// Arm Launcher (the card: Andy's arm torn off and flying like a rocket): he grabs his right arm at the shoulder, rips it
// off and throws it - it shoots across the stage fist first on a jet of blood and smashes into the enemy; the arm
// regrows from the stump
MV.arm_launch=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.7);swing(K,me,[[0,REST],[.25,{aR:-.3,aRz:.2,aL:-1.3,aLz:-.9,aLf:-1.4,twist:.4,look:-.1}],[.45,{aL:-1.2,aLz:-.5,aLf:-.2,twist:-.3,lean:.12},'out'],[1.2,{aL:-.5,aLz:-.5}],[1.4,REST]],{hold:.05,rate:26});
 const arm=K.group(K.box(.18,.6,.2,SK,0,-.3,0),K.box(.17,.17,.18,SK,0,-.66,0),K.box(.19,.06,.19,BLD,0,0,0));arm.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.45,()=>{if(me.o!==o0)return;me.b.aR.visible=false;blood(K,K.chest(me).add(K.V(0,.25,0)),10,1);const a=K.hand(me,'aL'),tg=K.chest(foe);arm.position.copy(a);
  K.add(arm,(e)=>{const k=clamp01(e.t/.25);arm.position.lerpVectors(a,tg,k);arm.lookAt(tg);arm.rotateX(Math.PI/2);if(Math.random()<.9){const s=fxBox(K,.08,.08,.08,Math.random()<.5?BLD:0xe82a3a,.9);s.position.copy(arm.position).addScaledVector(f,-.3);K.add(s,(e2)=>{s.position.addScaledVector(f,-.02);s.material.opacity=.9*(1-e2.t/.3);return e2.t<.3})}
   if(k>=1){arm.parent&&arm.parent.remove(arm);K.impact(.12,2.4);K.knock(foe,1.6,.4,.3);bloodBurst(K,tg,10,f);K.ring(tg,0xe82a3a,.7,.25,.8);return false}return true})});
 regrow(K,me,'aR',.95,.4);return .7};

// ---------- Fuuko's cards ----------
// Skin Contact (the card: Fuuko pressing her bare hand to someone): Fuuko runs in, peels off a glove and reaches her
// bare hand toward the enemy - and at once a street sign tears loose from above and clangs down on its head
MV.skin_contact=(K,me,foe)=>{const X=S3.kit,o0=me.o,f=fwd(K,me),home=me.pos.clone(),n=fuukoIn(K,me,foe,1.0),sp=foe.pos.clone().addScaledVector(f,-.8);sp.y=0;hold(K,me,1.25);if(!n.rider)K.at(.5,()=>fface(n,K.chest(foe)));
 // glove off on the way in; Andy carries her right up to the enemy and she puts her bare palm on his skin
 K.at(.02,()=>{bare(n,true,true);bare(n,false,true);gloveOff(K,nHand(K,n,'aR'),K.V(-.9,2.2,.4),1.9);n.pose={aR:-1.65,aRz:-.05,aRf:-.1,aL:-.55,aLz:.1,aLf:-.9,lean:.15}});
 K.at(.06,()=>{if(me.o!==o0)return;S3.hopTo(me,sp,.3,.12);K.pose(me,{lean:.22,aR:.3,aL:.3,crouch:.08},.45)});
 K.at(.36,()=>{n.pose={aR:-1.45,aRz:-.05,aRf:0,aL:-.55,aLz:.1,aLf:-.9,lean:.5,look:.1}});
 K.at(.46,()=>{if(me.o!==o0)return;const p=()=>nHand(K,n,'aR').addScaledVector(X.toCam(),.15);K.impact(.05,.6);X.halo(K,p,.55,.55,0xff3a5a,{o:.95});X.glint(K,p,.5,.4,[0xff4a6a,0xffd0d8,0xffffff],{n:4});K.flag(foe,'hold',.7);X.coat(K,foe,0xff5a7a,.35,.7)});
 K.at(.66,()=>{n.pose={}});K.hop(me,home,.68,.26,.3);
 // and at once something wildly unlucky finds him: a road sign drops out of the sky onto his head
 K.at(.8,()=>{unluckTell(K,K.chest(foe));const sg=K.group(K.cyl(.05,.05,2.2,0x8a8a94,0,-.9,0,10),K.cyl(.52,.52,.05,0xd81e2a,0,.35,0,28),K.cyl(.43,.43,.06,0xf6f6f2,0,.35,0,28),K.box(.62,.14,.08,0xd81e2a,0,.35,0));for(const i of [1,2])sg.children[i].rotation.x=Math.PI/2;sg.traverse(m=>{if(m.isMesh)m.castShadow=false});const a=foe.pos.clone().add(K.V(.4,5.2,0)),b2=K.head(foe).add(K.V(0,.3,0));let v=K.V(.9,1.6,.4),hit=false;
  K.add(sg,(e,dt)=>{const k=clamp01(e.t/.32);if(!hit){sg.position.lerpVectors(a,b2,k*k);sg.rotation.set(0,X.yaw(),k*2.6);if(k>=1){hit=true;K.impact(.1,2);K.knock(foe,.6,.1);K.pose(foe,{look:.5,crouch:.25,lean:.25},.5);K.ring(b2,0xffe08a,.7,.25,.8)}}else{v.y-=9*dt;sg.position.addScaledVector(v,dt);sg.rotation.z+=dt*4;if(sg.position.y<.15){sg.position.y=.15;v.set(0,0,0);sg.rotation.z=Math.PI/2}}return e.t<1.2})});
 K.at(1.45,()=>{bare(n,true,false);bare(n,false,false)});fexit(K,n,me,1.55,'run',{pre:'bow',speed:6});return 1.12};

// Fuuko's Gloves (the card: Fuuko holding up her red gloves): she pulls her red gloves on tight, finger by finger, and
// a soft red shell closes over both of them - nobody gets hurt by accident
MV.fuuko_gloves=(K,me,foe)=>{const n=fuukoIn(K,me,foe,1.0);K.at(.5,()=>{fface(n,K.chest(me));bare(n,true,true);bare(n,false,true);n.pose={aR:-1.2,aRz:-.4,aRf:-1.3,aL:-1.2,aLz:.4,aLf:-1.3,look:.2}});
 K.at(.7,()=>{bare(n,false,false);n.pose={aR:-1.2,aRz:-.3,aRf:-1.4,aL:-1.3,aLz:.2,aLf:-1.2,look:.25}});K.at(.9,()=>{bare(n,true,false);n.pose={aR:-1.0,aRz:-.2,aRf:-1.6,aL:-1.0,aLz:.2,aLf:-1.6,look:0}});
 K.at(1.05,()=>{K.aura(me,.6,.3,0xd8283a,0xffd0d8);K.ring(K.chest(me),0xff8a9a,.8,.3,.6);sparkle(K,nW(K,n).add(K.V(0,1,0)),0xff8a9a,5,.3,.4)});fexit(K,n,me,1.45,'walk',{pre:'wave',speed:3});return 1.05};

// Falling Meteorite (the card: a burning meteorite crashing down): Fuuko slips her glove off and taps Andy - and far up
// in the night sky a meteorite flares and comes screaming down onto the enemy in a huge burning crater
MV.unluck_meteor=(K,me,foe)=>{const n=fuukoIn(K,me,foe,.9);K.at(.5,()=>{fface(n,K.chest(me));bare(n,true,true);n.pose={aR:-1.1,aRz:-.3,aRf:-.4}});K.at(.65,()=>{K.ring(K.chest(me),0xff6a7a,.5,.25,.6);unluckTell(K,K.chest(foe))});
 K.at(.7,()=>{const sky=foe.pos.clone().add(K.V(-5,14,-6));meteorAt(K,foe,sky,{R:.95,d:.85,hs:.24,sh:3.8,kb:2.0,fire:1.4,ring:3.2})});
 K.at(1.2,()=>{n.pose={aR:-.6,aRz:-.4,aRf:-1.2,aL:-.6,aLz:.4,aLf:-1.2,look:-.3,lean:-.1}});K.at(1.7,()=>bare(n,true,false));fexit(K,n,me,1.8,'run',{pre:'crouch',speed:7});return 1.55};

// Lightning Unluck (the card: a purple bolt striking down in a dark hall): a dark cloud boils up over the enemy out of a
// clear sky and a single violet bolt cracks straight down onto it
MV.unluck_lightning=(K,me,foe)=>{const n=fuukoIn(K,me,foe,1.0);K.at(.5,()=>{fface(n,K.chest(foe));bare(n,true,true);n.pose={aR:-1.3,aRz:-.1,aRf:-.2}});K.at(.6,()=>unluckTell(K,K.chest(foe)));
 const cl=K.group();for(let i=0;i<9;i++){const c=K.box(.9+Math.random()*.6,.4,.8,i%2?0x2a2438:0x3a3248);c.position.set((Math.random()-.5)*2,(Math.random()-.5)*.3,(Math.random()-.5)*1.4);cl.add(c)}cl.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.6,()=>{cl.position.copy(foe.pos).add(K.V(0,5.5,0));cl.scale.setScalar(.01);K.add(cl,(e)=>{cl.scale.setScalar(Math.max(.01,e.t<.35?ease(e.t/.35):e.t>1.1?Math.max(.01,1-(e.t-1.1)/.3):1));return e.t<1.4})});
 K.at(1.05,()=>{const sky=foe.pos.clone().add(K.V(0,5.3,0)),tp=foe.pos.clone().setY(.1);S3.ms&&S3.ms.strike?S3.ms.strike(K,sky,tp,0xb88aff,.22,.4,4):zap(K,tp,1,6,0xb88aff,.3);beam(K,sky,tp,.16,0xb88aff,.3,WHITE);K.impact(.18,3);K.knock(foe,.9,.4,.3);K.scorch(tp.clone().setY(.03),1.0);K.flatRing(tp.clone().setY(.08),0xc8a8ff,1.8,.4,.6);
  K.lamp(0xb88aff,(e)=>e.t<.7&&[K.chest(foe),Math.max(0,.6-e.t)],.6)});K.at(1.6,()=>bare(n,true,false));fexit(K,n,me,1.75,'run',{pre:'crouch',speed:7});return 1.05};

// Freak Accident (the card: a crashed airship among the buildings): the freakiest luck there is - an airship's engine
// dies high over the street, it noses over trailing smoke, dives and crashes nose-first onto the enemy, crumpling and
// catching fire
const airship=K=>{const T=K.T,P=[];const prof=[[0,0],[.55,.35],[1.0,1.2],[1.25,2.6],[1.3,4.2],[1.18,5.8],[.85,7.2],[.45,8.2],[0,8.7]];for(const [r,y] of prof)P.push(new T.Vector2(r,y-4.35));
 const env=new T.Mesh(new T.LatheGeometry(P,10),new T.MeshLambertMaterial({color:0xd8ccb0,flatShading:true}));env.rotation.x=Math.PI/2;env.castShadow=true;env.receiveShadow=false;
 const g=K.group(env);for(let i=0;i<7;i++){const z=-3.6+i*1.2,rr=prof.reduce((m,[r,y])=>Math.abs(y-4.35-z)<1.5?Math.max(m,r):m,0)+.02;const band=K.cyl(rr,rr,.08,0x8a7a5a,0,0,z,10);band.rotation.x=Math.PI/2;g.add(band)}
 g.add(K.box(.6,.55,2.4,0x5a3e28,0,-1.55,.4),K.box(.62,.18,2.42,0x3a2818,0,-1.25,.4),K.box(.04,.3,1.8,0x2a3a4a,.31,-1.5,.4),K.box(.04,.3,1.8,0x2a3a4a,-.31,-1.5,.4));for(const x of [-.25,.25])g.add(K.box(.04,.4,.04,0x3a3a3a,x,-1.1,-.4),K.box(.04,.4,.04,0x3a3a3a,x,-1.1,1.2));
 for(const [rx,rz] of [[0,1],[0,-1],[1,0],[-1,0]]){const fin=K.box(rx?.08:1.3,rz?.08:1.3,1.4,0xb83a2a,rx*.9,rz*.9,-3.6);g.add(fin)}
 const prop=K.group(K.box(.06,1.0,.06,0x2a2a2a,0,0,0),K.box(1.0,.06,.06,0x2a2a2a,0,0,0));prop.position.set(0,-1.55,-.9);g.add(prop);g.userData.prop=prop;return g};
// the airship hits the enemy and the street and goes up: a fireball of flame tongues rolling up into black smoke, the
// envelope's skin, ribs, gondola and fins thrown out on real arcs, bouncing and burning where they land
function shipBoom(K,sh,hit,dir){const p=hit.clone();sh.parent&&sh.parent.remove(sh);K.impact(.26,4.2);
 const sb=S3.shn&&S3.shn.blast;if(sb){sb(K,p,3.0,{smoke:0x2a2624,ring:0xffa040});K.at(.12,()=>sb(K,p.clone().addScaledVector(dir,-2.2).setY(1.6),2.2,{smoke:0x2a2624}))}
 burnAt(K,p.clone().setY(.03),2.2,2.6);K.lamp(0xff7a2a,(e)=>e.t<1.6&&[p.clone().add(K.V(0,1,0)),Math.max(0,.75-e.t*.45)],.7);K.flatRing(p.clone().setY(.08),0xffb060,3.4,.5,.6);
 const parts=[];for(let i=0;i<8;i++)parts.push([.6+Math.random()*.5,.4+Math.random()*.4,.05,0xd8ccb0]);for(let i=0;i<4;i++)parts.push([1.0,.08,.08,0x8a7a5a]);parts.push([.6,.5,.9,0x5a3e28],[1.0,.9,.08,0xb83a2a],[.9,.08,.9,0xb83a2a],[.06,.9,.06,0x2a2a2a]);
 parts.forEach(([w,h,d,c],i)=>{const m=K.box(w,h,d,c,0,0,0);m.material=m.material.clone();m.position.copy(p).add(K.V((Math.random()-.5)*1.2,Math.random()*.8,(Math.random()-.5)*1.2));const a=Math.atan2(-dir.z,-dir.x)+(Math.random()-.5)*2.6,sp=2+Math.random()*3.5;const v=K.V(Math.cos(a)*sp,4+Math.random()*4,Math.sin(a)*sp);const w0=K.V(Math.random()*9-4.5,Math.random()*9-4.5,Math.random()*9-4.5);let bn=false;
  K.add(m,(e,dt)=>{v.y-=12*dt;m.position.addScaledVector(v,dt);m.rotation.x+=w0.x*dt;m.rotation.y+=w0.y*dt;m.rotation.z+=w0.z*dt;const fl=Math.min(w,h,d)/2+.02;if(m.position.y<fl){m.position.y=fl;if(!bn&&v.y<-2){bn=true;v.y*=-.3;v.x*=.5;v.z*=.5;w0.multiplyScalar(.4)}else{v.set(0,0,0);w0.set(0,0,0)}}
   if(e.t>1.8){m.material.transparent=true;m.material.opacity=Math.max(0,1-(e.t-1.8)/.6)}return e.t<2.4})});
 for(let i=0;i<12;i++)K.at(i*.03,()=>K.dust(p.clone().add(K.V((Math.random()-.5)*3,-.6,(Math.random()-.5)*3)),3,.45,0x3a3430,1.5))}
MV.unluck_crash=(K,me,foe)=>{const f=fwd(K,me),Y=(S3.view&&S3.view.yaw!=null)?S3.view.yaw:Math.PI/4,r=K.V(Math.cos(Y),0,-Math.sin(Y));const n=fuukoIn(K,me,foe,1.0);K.at(.5,()=>{fface(n,K.chest(foe));bare(n,true,true);n.pose={aR:-1.3,aRz:-.1,aRf:-.2}});K.at(.6,()=>unluckTell(K,K.chest(foe)));
 const sh=airship(K);sh.visible=false;
 K.at(.4,()=>{const away=K.V(-r.x,0,-r.z).addScaledVector(f,.6).normalize();const a=foe.pos.clone().addScaledVector(away,16).setY(17),hit=foe.pos.clone().setY(1.3);const dir=hit.clone().sub(a).normalize();
  sh.position.copy(a);sh.visible=true;const q0=new K.T.Quaternion().setFromUnitVectors(K.V(0,0,1),K.V(dir.x,0,dir.z).normalize()),q1=new K.T.Quaternion().setFromUnitVectors(K.V(0,0,1),dir);sh.quaternion.copy(q0);
  K.add(sh,(e)=>{const t=e.t;sh.userData.prop.rotation.z+=t<.3?.5:.08;
   if(t<.78){const k=t/.78,kk=k*k;sh.position.lerpVectors(a,hit,kk);sh.quaternion.copy(q0).slerp(q1,Math.min(1,k*2));if(Math.random()<.8){const s=fxBox(K,.5,.5,.5,0x4a4440,.5);s.position.copy(sh.position).addScaledVector(dir,-3.5).add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.6,0));K.add(s,(e2)=>{s.scale.setScalar(1+e2.t*3);s.position.y+=.02;s.material.opacity=.5*(1-e2.t);return e2.t<1})}}
   else{shipBoom(K,sh,hit,dir);return false}return true})});
 K.at(1.18,()=>{K.knock(foe,2.4,.7,.6);for(let i=0;i<10;i++)K.at(i*.02,()=>K.dust(foe.pos.clone().add(K.V((Math.random()-.5)*2.4,.2,(Math.random()-.5)*2.4)),2,.35,0x9a8a72,1.3));K.flag(foe,'slow',1.5)});K.at(1.7,()=>bare(n,true,false));fexit(K,n,me,1.85,'run',{pre:'crouch',speed:7});return 1.18};

// Favorite Shojo Manga (the card: Fuuko hugging her manga, blissful): Fuuko sits down beside Andy with her favourite
// shojo manga, flips the pages, hugs the book and sighs happily; little pink hearts float up and soothe them both
MV.fuuko_manga=(K,me,foe)=>{const n=fuukoIn(K,me,foe,1.1);const bk=K.group(K.box(.2,.28,.04,0xf07ab0,0,0,0),K.box(.19,.27,.05,0xf8f4ec,.005,0,0),K.box(.1,.1,.042,0xffffff,0,.05,0));bk.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.5,()=>{fface(n,K.chest(foe));n.pose={crouch:.45,lean:.1,aR:-1.0,aRz:-.2,aRf:-1.3,aL:-1.0,aLz:.2,aLf:-1.3,look:.25,lL:-1.2,lR:-1.2};n.b.aRf.add(bk);bk.scale.setScalar(1.7);bk.position.set(-.08,-.42,.12)});
 K.at(1.0,()=>{n.pose={crouch:.45,lean:.05,aR:-1.4,aRz:-.6,aRf:-1.9,aL:-1.4,aLz:.6,aLf:-1.9,look:-.1,lL:-1.2,lR:-1.2}});
 K.at(1.0,()=>{for(let i=0;i<8;i++)K.at(i*.08,()=>{const h=S3.jjf&&S3.jjf.heart?S3.jjf.heart(K,0xff7ab0,0,0,0,2.5):fxBox(K,.1,.1,.03,0xff7ab0,.9);h.traverse(m=>{if(m.isMesh){m.castShadow=false;m.material=K.BM(0xff7ab0,.9)}});const p=nW(K,n).add(K.V((Math.random()-.5)*.6,1.0,(Math.random()-.5)*.4));h.position.copy(p);K.add(h,(e)=>{h.position.y=p.y+e.t*.8;h.position.x=p.x+Math.sin(e.t*6+i)*.08;h.lookAt(h.position.clone().add(K.V(1,0,1)));h.traverse(m=>{if(m.isMesh)m.material.opacity=.9*(1-e.t/.9)});return e.t<.9})});healGlow(K,me,0xff9ac8,.3,.6)});
 K.at(1.9,()=>{if(bk.parent)bk.parent.remove(bk);n.pose=n.rider?{}:{...REST}});fexit(K,n,me,2.0,'walk',{pre:'heart',speed:2.8});return 1.2};

// Andy (Fuuko's card: Andy in his suit, a katana over his shoulder, grinning): Andy draws the katana he keeps for the
// Union and cuts a crimson cross through the enemy - two fast diagonal cuts, blood-red, that cross on it
MV.fuuko_andy=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,1.9);const kt=katana(K);runTo(K,me,spotBy(K,me,foe,1.2),.15,.25,1.7);K.hop(me,home,1.5,.3,.3);
 K.at(.1,()=>{if(me.o!==o0)return;if(me.b.shSword)me.b.shSword.visible=false;me.b.aRf.add(kt);kt.position.set(0,-.38,0);blood(K,K.chest(me).add(K.V(0,.3,0)),6,.6)});
 S3.sword.cut(K,me,[[0,{h:[-.32,.6,.1],d:[0,-1,-.3]}],[.1,{h:[-.32,.6,.1],d:[0,-1,-.3]}],[.25,{h:[.4,.3,-.1],d:[.1,1,-.4]}],[.42,{h:[.45,.55,.25],d:[.4,.6,-.65],two:1,ease:'io'}],[.55,{h:[-.3,-.25,.8],d:[-.6,-.6,.5],two:1,ease:'snap',lean:.2}],[.72,{h:[-.4,.55,.25],d:[-.4,.6,-.65],two:1,ease:'io'}],[.85,{h:[.35,-.25,.8],d:[.6,-.6,.5],two:1,ease:'snap',lean:.2}],[1.25,{h:[-.3,.62,.15],d:[0,-1,-.3],ease:'io'}],[1.42,{h:[-.32,.52,.1],d:[0,-1,-.3]}],[1.7,{h:[.36,-.6,.04],d:[0,-1,.1]}]],{grip:kt,style:{w:.5}});
 for(const [t,a] of [[.55,.8],[.85,-.8]])K.at(t,()=>{if(me.o!==o0)return;slash(K,K.chest(foe),f,a,0xe8203a,2.0,.5,.12);K.impact(.08,1.6);K.knock(foe,.4,.1);bloodBurst(K,K.chest(foe),6,f)});
 K.at(1.42,()=>{if(kt.parent)kt.parent.remove(kt);if(me.b.shSword)me.b.shSword.visible=true});return .85};

// Falling Crate of Bananas (the card: a banana crate exploding over someone): a crate falls off a passing cargo plane
// out of nowhere, bursts on the enemy and bananas tumble everywhere; Andy's disasters recharge with the luck
MV.unluck_rebound=(K,me,foe)=>{const n=fuukoIn(K,me,foe,1.0);K.at(.5,()=>{fface(n,K.chest(foe));bare(n,true,true);n.pose={aR:-1.3,aRz:-.1,aRf:-.2}});K.at(.6,()=>unluckTell(K,K.chest(foe)));
 const cr=K.group();for(let i=0;i<4;i++)cr.add(K.box(.8,.06,.8,0xa8804a,0,-.3+i*.2,0));for(const [x,z] of [[-.38,0],[.38,0],[0,-.38],[0,.38]])cr.add(K.box(x?.06:.8,.8,x?.8:.06,0x8a6a3a,x,0,z));cr.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.7,()=>{const a=foe.pos.clone().add(K.V(.3,6,0)),b2=K.head(foe).add(K.V(0,.4,0));cr.position.copy(a);K.add(cr,(e)=>{const k=clamp01(e.t/.4);cr.position.lerpVectors(a,b2,k*k);cr.rotation.y+=.1;if(k>=1){cr.parent&&cr.parent.remove(cr);return false}return true})});
 K.at(1.1,()=>{K.impact(.1,1.8);K.knock(foe,.5,.1);K.pose(foe,{crouch:.25,look:.35},.5);const p=K.head(foe);for(let i=0;i<10;i++){const s=fxBox(K,.08,.08,.08,0x8a6a3a,.95);s.position.copy(p);const v=K.V((Math.random()-.5)*3,1+Math.random()*2,(Math.random()-.5)*3);K.add(s,(e,dt)=>{v.y-=8*dt;s.position.addScaledVector(v,dt);s.rotation.x+=.2;return s.position.y>.05&&e.t<1})}
  for(let i=0;i<9;i++){const bn=K.group(K.box(.09,.09,.32,0xf4d83a,0,0,0),K.box(.07,.07,.05,0x4a3a1a,0,0,.18));bn.traverse(m=>{if(m.isMesh)m.castShadow=false});bn.position.copy(p);const v=K.V((Math.random()-.5)*2.6,1.4+Math.random()*1.8,(Math.random()-.5)*2.6);K.add(bn,(e,dt)=>{v.y-=8*dt;bn.position.addScaledVector(v,dt);bn.rotation.x+=.15;bn.rotation.y+=.1;if(bn.position.y<.04){bn.position.y=.04;v.set(0,0,0)}return e.t<1.6})}K.aura(me,.4,.2,0xffe060,0xfff4c8)});
 K.at(1.6,()=>bare(n,true,false));fexit(K,n,me,1.75,'run',{pre:'shrug',speed:6});return 1.1};

// The Unluckiest Day (the card: a towering pillar of light over a red-roofed city, the sky darkening): the sky over the
// stage darkens and rain sheets down; in the gloom Andy and Fuuko move faster, everything else slows
MV.unlucky_day=(K,me,foe)=>{const n=fuukoIn(K,me,foe,1.0);K.at(.5,()=>{fface(n,K.chest(foe));n.pose={aR:-.3,aRz:.2,aL:-.3,aLz:-.2,look:-.35}});
 K.lamp(0x4a5a8a,(e)=>e.t<2.6&&[me.pos.clone().add(K.V(0,6,0)),e.t<.6?e.t/.6*.6:e.t<2.0?.6:Math.max(0,.6-(e.t-2)*1)],.3);
 K.at(.3,()=>{const R=[];for(let i=0;i<60;i++){const d=fxBox(K,.03,.5,.03,0xb8c8e8,.6);d.position.copy(me.pos).add(K.V((Math.random()-.5)*10,Math.random()*7,(Math.random()-.5)*10));R.push(d);K.add(d,(e)=>{d.position.y-=.28;if(d.position.y<0){d.position.y=7;K.ring&&Math.random()<.1&&K.flatRing(d.position.clone().setY(.07),0xb8c8e8,.2,.2,.5)}d.material.opacity=.6*Math.min(1,e.t/.3,(2.2-e.t)/.3);return e.t<2.2})}});
 K.at(.9,()=>{K.aura(me,.6,.3,0x8ab0ff,0xe0ecff);after(K,me,.35,.4,.3)});fexit(K,n,me,1.6,'run',{pre:'shrug',speed:6});return .9};

// Meteor Shower Unluck (the card: a fireball pouring down out of a blue sky onto towers): Fuuko lays both bare hands on
// Andy and three blazing meteors streak down one after another onto the enemy
MV.meteor_shower=(K,me,foe)=>{const n=fuukoIn(K,me,foe,.85);K.at(.5,()=>{fface(n,K.chest(me));bare(n,true,true);bare(n,false,true);n.pose={aR:-1.1,aRz:-.3,aRf:-.4,aL:-1.1,aLz:.3,aLf:-.4}});K.at(.6,()=>{K.ring(K.chest(me),0xff6a7a,.6,.25,.6);unluckTell(K,K.chest(foe))});
 for(let i=0;i<3;i++)K.at(.7+i*.3,()=>{const sky=foe.pos.clone().add(K.V(-4+i*1.5,13,-5+i*2));meteorAt(K,foe,sky,{R:.6,d:.6,hs:.12,sh:2.4,kb:.8,fire:.9,ring:2})});
 K.at(1.9,()=>{bare(n,true,false);bare(n,false,false)});fexit(K,n,me,2.0,'run',{pre:'crouch',speed:7});return 1.3};

// Unluck: Ragnarok (the card: a red burst of cosmic fire): Fuuko throws off both gloves and wraps her arms round Andy;
// the sky splits red, and a colossal burning star drops into the stage - a huge red blast that engulfs the enemy and
// freezes everything in its shockwave
MV.unluck_ragnarok=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,3.0);const n=fuukoIn(K,me,foe,.7);K.at(.5,()=>{fface(n,K.chest(me));bare(n,true,true);bare(n,false,true);n.pose={aR:-1.5,aRz:-.5,aRf:-.5,aL:-1.5,aLz:.5,aLf:-.5,lean:.15}});
 swing(K,me,[[0,REST],[.6,{look:-.4,aR:-.3,aRz:.4,aL:-.3,aLz:-.4}],[2.4,{look:-.4}],[2.7,REST]],{hold:.05,rate:20});
 K.lamp(0xe82a2a,(e)=>e.t<3&&[foe.pos.clone().add(K.V(0,3,0)),e.t<.7?0:e.t<1.6?(e.t-.7)*.6:e.t<2.2?.6:Math.max(0,.6-(e.t-2.2)*.7)],.7);
 // the sky splits: a long red tear opening high over the stage
 K.at(.7,()=>{const t=glowBox(K,.3,.3,12,0xff4a3a,0,0,0,.9);t.position.copy(foe.pos).add(K.V(-4,14,-4));t.rotation.y=Math.atan2(f.x,f.z)+1.2;t.rotation.x=.2;K.add(t,(e)=>{t.scale.x=t.scale.y=1+e.t*4;t.material.opacity=.9*Math.min(1,e.t/.3)*(e.t>1.4?Math.max(0,1-(e.t-1.4)/.4):1);return e.t<1.8})});
 K.at(1.1,()=>{const sky=foe.pos.clone().add(K.V(-4,14,-4));meteorAt(K,foe,sky,{R:1.05,d:.75,hs:.3,sh:4.4,kb:2.2,fire:2,ring:5})});
 K.at(1.88,()=>{const c=foe.pos.clone().add(K.V(0,1,0));const sp=S3.kit.mesh(new S3.kit.T.SphereGeometry(1,32,20),S3.kit.bubble(0xff4a2a,.55));sp.castShadow=false;sp.position.copy(c);K.add(sp,(e)=>{sp.scale.setScalar(1+e.t*6);sp.material.opacity=.55*(1-e.t/.8);return e.t<.8});K.flag(foe,'hold',1.0);foe.vel.set(0,0,0)});
 K.at(2.5,()=>{bare(n,true,false);bare(n,false,false)});fexit(K,n,me,2.6,'run',{pre:'crouch',speed:7});return 1.85};

// win: Andy throws his head back and laughs, arms wide, blood still steaming off him; Fuuko's beanie flaps in the wind
S3.wins=S3.wins||{};S3.wins.andy=(K,me)=>{const o0=me.o;K.pose(me,{aR:-.5,aRz:1.1,aRf:-.6,aL:-.5,aLz:-1.1,aLf:-.6,look:-.35,lean:-.12});K.add(K.group(),(e)=>{if(me.o!==o0||!me.b)return false;me.b.head.rotation.z=Math.sin(e.t*12)*.04;if(Math.random()<.15)spray(K,K.chest(me),BLD,.4);return e.t<3})};

S3.meta=Object.assign(S3.meta||{},{bone_spear:{d:.92,len:1.8},und_regen:{d:.4,len:1.5,k:'quick'},limb_shot:{d:.53,len:2.0},flesh_barrage:{d:.45,len:1.6},union_card:{d:.6,len:1.4,k:'quick'},fuuko_touch:{d:1.18,len:2.1},death_blow:{d:1.28,len:2.0,k:'big'},undead_rush:{d:1.07,len:1.9},blood_mist:{d:.42,len:1.4},
 regen_cannon:{d:1.33,len:2.0,k:'big'},unluck_undead:{d:2.15,len:3.0,k:'big'},arm_launch:{d:.7,len:1.7},skin_contact:{d:1.12,len:2.0},fuuko_gloves:{d:1.05,len:1.9,k:'quick'},unluck_meteor:{d:1.55,len:2.3,k:'big'},unluck_lightning:{d:1.05,len:2.2},unluck_crash:{d:1.18,len:2.3},fuuko_manga:{d:1.2,len:2.3},fuuko_andy:{d:.85,len:1.9},
 unluck_rebound:{d:1.1,len:2.2},unlucky_day:{d:.9,len:2.2},meteor_shower:{d:1.3,len:2.6,k:'big'},unluck_ragnarok:{d:1.85,len:3.0,k:'big'}});
S3.uu={fuukoIn,fface,fexit,meteor,meteorAt,regrow,threads,redMoon,blood,unluckTell,headBullet,katana,bare};
})();
