// Edward Elric on the pixel stage (Fullmetal Alchemist: Brotherhood): his figure, the friends who come in for their
// cards (Alphonse, Riza Hawkeye, Alex Louis Armstrong, Roy Mustang, Ling Yao, Izumi Curtis, Winry Rockbell, May Chang
// with Xiao-Mei, Olivier Mira Armstrong) and one staged move per card. Every move is its own animation.
// Look (fma.fandom.com, Brotherhood): golden-blond hair in a braid with the bangs parted and one strand standing up,
// gold eyes, a red hooded coat with the black Flamel (a cross with a snake and crown) on the back, black jacket and
// trousers, wide brown belt holding the silver State Alchemist watch, white gloves, black boots with red soles; his
// right arm and left leg are steel automail. Alchemy: he claps his palms together (he is his own circle) and touches
// the ground; the reaction is blue lightning. Others need a drawn circle. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.nar)return;const F=S3.figs,MV=S3.moves;
const {side,legs,spike,lerp,clamp01,ease}=S3.fx;
const {swing,trail,flameBody,stroke,embers,spray,spotBy,hold,bolt,enterRun,face,bye,spawn,fxBox}=S3.tj;const {shinobi,faceOn}=S3.nar;
const SKIN=0xf4cfa8,RED=0xc0201e,REDD=0x8a1414,BLK=0x1c1c24,GLOVE=0xf4f4f0,BLOND=0xf0c848,BLONDD=0xd8a830,GOLDEYE=0xd89a1a,
 STEEL=0x9aa4b0,STEELD=0x6a7480,BLUE=0x2a3a6a,BLUED=0x1e2a4e,ALC=0x6ab8ff,ALC2=0xd8f0ff,STONE=0x8a8478,STONED=0x6a665e,PSTONE=0xd8102a;

// ---------- Edward ----------
function hairOf(K,col,o={}){const h=K.group();h.add(K.box(.3,.1,.29,col,0,.31,-.01),K.box(.3,.2,.07,col,0,.2,-.135));
 for(const s of [-1,1])h.add(K.box(.06,.2,.24,col,s*.155,.2,-.01));return h}
function edBuild(K){const {g,b}=shinobi(K,{top:BLK,pants:BLK,sleeve:RED,cuff:RED,shoe:BLK,skin:GLOVE,hip:.7,legH:.66,neck:.64});
 // black jacket with silver edging, then the open red coat: long back to the calves, short open fronts, hood, belt
 b.body.add(K.box(.34,.48,.21,BLK,0,.3,0),K.box(.012,.44,.012,0xc8ccd4,.06,.3,.112),K.box(.012,.44,.012,0xc8ccd4,-.06,.3,.112));
 b.body.add(K.box(.42,.56,.04,RED,0,.34,-.135),K.box(.04,.54,.24,RED,-.2,.355,-.01),K.box(.04,.54,.24,RED,.2,.355,-.01));
 // the coat below the belt hangs from the hips as flaps (back + both sides) so it swings plumb and spreads on the floor
 // when he kneels (stage3d flapStep), instead of the rigid tail stabbing into the ground
 b.flaps=[];{const fb=K.group();fb.position.set(0,.06,-.135);fb.add(K.box(.42,.6,.04,RED,0,-.3,0));b.body.add(fb);b.flaps.push({g:fb,ax:'x',sg:1,len:.6});
  for(const sd of [-1,1]){const fs=K.group();fs.position.set(sd*.2,.085,-.01);fs.add(K.box(.04,.51,.24,RED,0,-.255,0));b.body.add(fs);b.flaps.push({g:fs,ax:'z',sg:sd,len:.51})}}
 b.body.add(K.box(.09,.78,.03,RED,-.155,.23,.125),K.box(.09,.78,.03,RED,.155,.23,.125),
  K.box(.3,.07,.27,RED,0,.6,-.005),K.box(.26,.13,.06,REDD,0,.6,-.165),K.box(.39,.055,.25,0x6a4a2a,0,.06,.0),K.box(.06,.06,.03,0xc8ccd4,.12,.06,.13));
 // the Flamel on the back: a cross, a crown and a snake winding round it, in black
 b.body.add(K.box(.035,.26,.012,BLK,0,.32,-.158),K.box(.15,.03,.012,BLK,0,.38,-.158),K.box(.08,.04,.012,BLK,0,.47,-.158));
 for(let i=0;i<5;i++){const m=K.box(.05,.022,.012,BLK,Math.sin(i*1.4)*.05,.24+i*.035,-.16);m.rotation.z=Math.cos(i*1.4)*.6;b.body.add(m)}
 for(const a of [b.aL,b.aR])a.add(K.box(.165,.14,.175,RED,0,-.05,0));
 faceOn(K,b,{skin:SKIN,eye:GOLDEYE,brow:0xb8902a,mouth:0x8a3a2a});
 b.hair=hairOf(K,BLOND);b.hair.add(K.box(.07,.16,.04,BLOND,-.07,.24,.14),K.box(.07,.16,.04,BLOND,.07,.24,.14));
 b.hair.add(spike(K,BLOND,[0,.36,.04,.2,1,.6,.16,.045]),spike(K,BLONDD,[-.1,.3,.12,-.5,-.3,.6,.12,.04]),spike(K,BLONDD,[.1,.3,.12,.5,-.3,.6,.12,.04]));
 // the braid: tight links from the back of the head to the shoulder blades, tied off
 for(let i=0;i<5;i++)b.hair.add(K.box(.075-i*.004,.075,.06,i%2?BLONDD:BLOND,0,.12-i*.07,-.175-i*.01));b.hair.add(K.box(.05,.04,.05,BLK,0,-.24,-.22),K.box(.05,.08,.04,BLOND,0,-.3,-.22));
 b.head.add(b.hair);g.userData.b=b;return {g,b}}
F.edward={height:1.55,build:K=>edBuild(K).g};

// ---------- friends ----------
function soldier(K,o){const {g,b}=shinobi(K,{top:o.top||BLUE,pants:o.pants||BLUE,sleeve:o.top||BLUE,cuff:o.cuff||o.top||BLUE,shoe:o.shoe||BLK,skin:o.hand||SKIN,hip:o.hip,legH:o.legH,neck:o.neck});
 b.body.add(K.box(.36,.5,.22,o.top||BLUE,0,.31,0),K.box(.26,.08,.24,o.top||BLUE,0,.62,0),K.box(.38,.05,.24,o.belt||BLK,0,.08,0));
 if(o.mil!==false)for(let i=0;i<3;i++)b.body.add(K.box(.025,.025,.012,0xd8c070,.07,.42-i*.1,.117));faceOn(K,b,{skin:o.skin||SKIN,eye:o.eye||0x3a2a1a,brow:o.brow||0x2a1a10,mouth:o.mouth||0x8a4a3a});
 g.userData.b=b;return {g,b}}
// Alphonse: the big suit of armour, spiked shoulders, helmet with a spike and a long white plume, red loincloth,
// a dark eye slit with two glowing points
F.alphonse={height:2.2,build:K=>{const {g,b}=shinobi(K,{top:STEEL,pants:STEEL,sleeve:STEEL,cuff:STEELD,shoe:STEELD,skin:STEEL,hip:.8,legH:.76});
 b.body.add(K.box(.44,.56,.3,STEEL,0,.32,0),K.box(.3,.16,.315,STEELD,0,.48,0),K.box(.46,.06,.32,STEELD,0,.08,0),K.box(.22,.42,.03,0xa8281e,0,-.12,.17),K.box(.2,.05,.32,STEELD,0,.62,0));
 for(const a of [b.aL,b.aR]){a.add(K.box(.26,.2,.26,STEEL,0,-.02,0));a.add(spike(K,STEELD,[0,.07,0,0,1,0,.16,.05]))}
 b.head.add(K.box(.3,.3,.3,STEEL,0,.15,0),K.box(.22,.045,.02,0x14141a,0,.16,.155),K.box(.03,.025,.02,0xff4a2a,-.05,.16,.168),K.box(.03,.025,.02,0xff4a2a,.05,.16,.168),
  K.box(.04,.14,.32,STEELD,0,.32,0),K.box(.31,.04,.31,STEELD,0,.05,0));b.head.add(spike(K,STEELD,[0,.34,.06,0,.3,1,.2,.05]));
 for(let i=0;i<4;i++)b.head.add(K.box(.07,.12,.05,0xf2f0ea,0,.28-i*.11,-.18-i*.02));g.scale.setScalar(1.3);g.userData.b=b;return g}};
F.riza={height:1.68,build:K=>{const {g,b}=soldier(K,{eye:0x7a4a2a,brow:0xc8a040});
 b.hair=K.group(K.box(.3,.1,.29,0xf0d070,0,.31,-.01),K.box(.3,.16,.07,0xf0d070,0,.22,-.135),K.box(.06,.18,.2,0xf0d070,-.155,.2,0),K.box(.06,.18,.2,0xf0d070,.155,.2,0),K.box(.14,.1,.08,0xf0d070,0,.28,-.18),K.box(.1,.03,.03,BLK,0,.3,-.225));b.head.add(b.hair);
 // her rifle, along the right forearm so it points where her arm aims; stock by the elbow
 const r=K.group(K.box(.06,.95,.07,0x2a2a2e,0,-.42,0),K.box(.07,.3,.09,0x6a4a2a,0,.08,0),K.box(.05,.14,.05,0x2a2a2e,0,-.2,.06));b.aRf.add(r);b.rifle=r;return g}};
F.armstrong={height:2.1,build:K=>{const {g,b}=soldier(K,{hip:.86,legH:.82,eye:0x4a6ab0,brow:0xf0d070,neck:.72});
 b.body.add(K.box(.46,.5,.28,BLUE,0,.32,0),K.box(.3,.2,.29,0xe8c8a0,0,.5,.0));for(const a of [b.aL,b.aR])a.add(K.box(.22,.2,.22,BLUE,0,-.05,0));
 for(const k of ['aLf','aRf']){b[k].add(K.box(.17,.14,.17,0x6a6e78,0,-.24,0));for(let i=0;i<3;i++)b[k].add(spike(K,0x8a8e98,[-.05+i*.05,-.27,.09,0,0,1,.1,.035]))}
 b.head.add(K.box(.3,.06,.29,0xe8c8a0,0,.3,0),spike(K,0xf0d070,[0,.33,.1,0,.6,1,.12,.04]),K.box(.2,.05,.03,0xf0d070,0,.1,.145));for(const s of [-1,1]){const m=K.box(.12,.04,.03,0xf0d070,s*.1,.09,.14);m.rotation.z=s*.35;b.head.add(m)}
 g.scale.setScalar(1.12);return g}};
F.roy={height:1.76,build:K=>{const {g,b}=soldier(K,{hand:GLOVE,eye:0x1a1a1a});b.hair=hairOf(K,0x14141c);b.hair.add(K.box(.12,.12,.04,0x14141c,.06,.24,.145),K.box(.1,.1,.04,0x14141c,-.08,.25,.145));b.head.add(b.hair);
 // ignition gloves: the red transmutation circle on the back of each hand
 for(const k of ['aLf','aRf']){const c=K.cyl(.045,.045,.012,0xd8201a,0,-.42,-.06,10);c.rotation.x=Math.PI/2;b[k].add(c)}return g}};
F.olivier={height:1.8,build:K=>{const {g,b}=soldier(K,{eye:0x4a7ad8,brow:0xe8d070});b.body.add(K.box(.42,.95,.05,BLUED,0,.05,-.14),K.box(.05,.9,.26,BLUED,-.2,.08,0),K.box(.05,.9,.26,BLUED,.2,.08,0),K.box(.32,.1,.27,0xe8e4dc,0,.6,0));
 b.hair=hairOf(K,0xf0dc80);b.hair.add(K.box(.32,.5,.07,0xf0dc80,0,.0,-.15),K.box(.13,.2,.04,0xf0dc80,.05,.19,.145));b.head.add(b.hair);
 const s=K.group(K.box(.035,.8,.08,0xdfe4ec,0,-.55,0),K.box(.12,.03,.07,0xc8a040,0,-.14,0));b.aRf.add(s);b.saber=s;s.visible=false;return g}};
F.ling={height:1.76,build:K=>{const {g,b}=soldier(K,{top:0x1a1a1e,pants:0x1a1a1e,mil:false,eye:0x1a1a1a,belt:0xc8a040});b.body.add(K.box(.2,.1,.24,0x1a1a1e,0,.66,0),K.box(.02,.42,.012,0xc8a040,.06,.33,.117));
 b.head.children.filter(m=>m.position.z>.13&&m.position.y>.15&&m.position.y<.2).forEach(m=>{m.scale.y=.3});
 b.hair=hairOf(K,0x14141a);b.hair.add(K.box(.08,.18,.05,0x14141a,0,.06,-.18),K.box(.06,.2,.05,0x14141a,0,-.12,-.2));b.head.add(b.hair);
 const d=K.group(K.box(.04,.62,.1,0xdfe4ec,0,-.62,.02),K.box(.12,.04,.1,0xc8a040,0,-.3,0),K.box(.04,.14,.05,0x3a1a10,0,-.2,0));d.children[0].rotation.x=.08;b.aRf.add(d);return g}};
F.izumi={height:1.72,build:K=>{const {g,b}=soldier(K,{top:0xf2f0e8,pants:0xb8b088,mil:false,shoe:0x5a4a3a,eye:0x2a1a10,belt:0x8a7a5a});for(const k of ['aLf','aRf'])b[k].children.forEach(m=>{});
 b.hair=hairOf(K,0x1a1418);for(let i=0;i<6;i++){const x=-.1+i*.04;b.hair.add(S3.fx.spike(K,0x1a1418,[x,.22,-.17,x*.5,-1,-.4,.36,.04]))}b.head.add(b.hair);b.head.add(K.box(.02,.05,.02,0xd8c070,-.15,.1,0),K.box(.02,.05,.02,0xd8c070,.15,.1,0));
 const c=K.cyl(.05,.05,.012,0x2a2a6a,0,-.3,.075,10);c.rotation.x=Math.PI/2;b.aLf.add(c);return g}};
F.winry={height:1.62,build:K=>{const {g,b}=soldier(K,{top:BLK,pants:0x4a6ab0,sleeve:SKIN,mil:false,eye:0x4a7ad8,brow:0xe8c860,belt:0x4a6ab0});
 b.body.add(K.box(.37,.12,.23,0x4a6ab0,0,.08,0),K.box(.12,.12,.05,0x4a6ab0,.14,.04,.12),K.box(.12,.12,.05,0x4a6ab0,-.14,.04,.12));
 b.hair=hairOf(K,0xf4dc80);b.hair.add(K.box(.08,.4,.07,0xf4dc80,0,.0,-.2),K.box(.32,.05,.3,0x4a6ab0,0,.33,0));b.head.add(b.hair);
 const w=K.group(K.box(.06,.4,.06,0x8a929e,0,-.52,0),K.box(.15,.08,.07,0x8a929e,0,-.74,0));b.aRf.add(w);return g}};
F.may={height:1.38,build:K=>{const {g,b}=soldier(K,{top:0xe86a9a,pants:0x7a3a8a,mil:false,shoe:BLK,eye:0x1a1a1a,belt:0xf0c040});b.body.add(K.box(.38,.2,.24,0xe86a9a,0,-.02,0));
 b.hair=hairOf(K,0x1a1418);for(const s of [-1,1]){b.hair.add(K.ball(.07,0x1a1418,s*.12,.36,-.04,1));b.hair.add(K.box(.04,.26,.04,0x1a1418,s*.16,.15,-.08))}b.head.add(b.hair);
 // Xiao-Mei: a palm-sized panda on her shoulder
 const p=K.group(K.box(.12,.1,.1,0xf4f4f0,0,0,0),K.box(.09,.08,.08,0xf4f4f0,0,.08,.02),K.box(.03,.03,.02,BLK,-.025,.09,.06),K.box(.03,.03,.02,BLK,.025,.09,.06),K.box(.03,.03,.03,BLK,-.04,.13,.02),K.box(.03,.03,.03,BLK,.04,.13,.02),K.box(.13,.04,.11,BLK,0,-.02,0));
 p.position.set(.2,.7,0);b.body.add(p);b.panda=p;g.scale.setScalar(.95);return g}};

// ---------- alchemy pieces ----------
// a burst of blue alchemic lightning round a point: short jagged arcs that crackle for a moment
function zap(K,p,r=.45,n=5,col=ALC,life=.16){for(let i=0;i<n;i++)K.at(i*.03,()=>{const d=K.V(Math.random()-.5,Math.random()*.7,Math.random()-.5).normalize();const g=bolt(K,p.clone(),p.clone().addScaledVector(d,r*(.6+Math.random()*.6)),col,4,.035);K.add(g,(e)=>{g.visible=Math.sin(e.t*90)>-.3;return e.t<life})})}
// a transmutation circle lying on the ground: rings, a triangle, a hexagram's lines, glyph ticks
function tcircle(K,r,col=ALC,sep=false){const T=K.T,g=K.group(),M=[];const MAT=K.BM(col,.95);const one=m=>{if(!sep&&m.material!==MAT){m.material.dispose();m.material=MAT}};const ringM=(a,b)=>{const m=new T.Mesh(new T.RingGeometry(a,b,40),sep?K.BM(col,.95):MAT);m.rotation.x=-Math.PI/2;m.castShadow=false;g.add(m);M.push(m)};
 ringM(r-.06,r);ringM(r*.8-.04,r*.8);const line=(a0,a1,rr)=>{const p=K.V(Math.cos(a0)*rr,0,Math.sin(a0)*rr),q=K.V(Math.cos(a1)*rr,0,Math.sin(a1)*rr);const l=fxBox(K,.045,.012,p.distanceTo(q),col,.95);one(l);l.position.copy(p).lerp(q,.5);l.lookAt(q.clone().setY(0));g.add(l);M.push(l)};
 for(let i=0;i<3;i++){line(i/3*Math.PI*2-Math.PI/2,(i+1)/3*Math.PI*2-Math.PI/2,r*.8);line(i/3*Math.PI*2+Math.PI/2,(i+1)/3*Math.PI*2+Math.PI/2,r*.8)}
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2,t=fxBox(K,.06,.012,.08,col,.95);one(t);t.position.set(Math.cos(a)*r*.9,0,Math.sin(a)*r*.9);t.rotation.y=-a;g.add(t);M.push(t)}
 if(!sep){g.updateMatrixWorld(true);const gs=[];let n=0;for(const m of M){const q=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();for(const k of Object.keys(q.attributes))if(k!=='position')q.deleteAttribute(k);q.applyMatrix4(m.matrix);gs.push(q);n+=q.attributes.position.count;g.remove(m);m.geometry.dispose()}
  const P=new Float32Array(n*3);let o=0;for(const q of gs){P.set(q.attributes.position.array,o*3);o+=q.attributes.position.count;q.dispose()}const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.computeBoundingSphere();const one1=new T.Mesh(G,MAT);one1.castShadow=false;g.add(one1);M.length=0;M.push(one1)}
 g.userData.M=M;g.userData.op=o=>{if(sep)M.forEach(m=>m.material.opacity=o);else MAT.opacity=o};return g}
// rubble or worked stone that rises out of the ground (the ground itself is what changes in this alchemy)
function rise(K,o,to,t0,d,life,sink=.3){o.visible=false;o.position.copy(to).add(K.V(0,-2,0));K.at(t0,()=>{o.visible=true;K.add(o,(e)=>{const k=ease(clamp01(e.t/d));const s=e.t>life?ease(clamp01((e.t-life)/sink)):0;o.position.y=to.y-o.userData.h*(1-k)-o.userData.h*s*1.05;if(e.t<d&&Math.random()<.4)K.dust(to.clone().setY(.05),1,.2,0xa09888,.6);return e.t<life+sink})})}
function stoneBox(K,w,h,d,c=STONE){const g=K.group(K.box(w,h,d,c,0,h/2,0));g.userData.h=h;return g}
const REST={aR:0,aRz:0,aRf:0,aL:0,aLz:0,aLf:0,twist:0,lean:0,crouch:0,look:0,lL:0,lR:0};
const PRE={aR:-1.0,aRz:.45,aRf:-.7,aL:-1.0,aLz:-.45,aLf:-.7,look:0,lean:0,crouch:0},CLAP={aR:-1.2,aRz:-.5,aRf:-1.15,aL:-1.2,aLz:.5,aLf:-1.15,look:.05,lean:.05,crouch:.05},
 DOWN={crouch:.5,lean:.6,aR:-.75,aRz:-.15,aRf:-.25,aL:-.75,aLz:.15,aLf:-.25,look:-.25},UP={crouch:0,lean:0,aR:0,aRz:0,aRf:0,aL:0,aLz:0,aLf:0,look:0};
// the clap: hands apart, then together with a crackle between the palms
function clapAt(K,me,t){K.at(t,()=>{const p=K.hand(me,'aR').lerp(K.hand(me,'aL'),.5);zap(K,p,.25,4,ALC,.12)})}
const fwd=(K,me)=>{const d=K.other(me).pos.clone().sub(me.pos).setY(0);return d.lengthSq()>1e-6?d.normalize():K.V(0,0,K.toward(me))};
const palm=(K,me)=>me.pos.clone().addScaledVector(fwd(K,me),.5).setY(.07);
// one flying thing, point first, from a to b along an arc
function fly(K,o,a,b,dur,arcH,onHit){o.position.copy(a);K.add(o,(e)=>{const k=Math.min(1,e.t/dur),p=a.clone().lerp(b,k);p.y+=Math.sin(k*Math.PI)*arcH;const k2=Math.min(1,k+.03),q=a.clone().lerp(b,k2);q.y+=Math.sin(k2*Math.PI)*arcH;
  o.position.copy(p);if(q.distanceTo(p)>1e-4)o.quaternion.setFromUnitVectors(K.V(0,1,0),q.sub(p).normalize());if(k>=1&&!o.userData.hit){o.userData.hit=1;if(onHit)onHit()}return e.t<dur})}
const heal=(K,p,n=10,col=0x8af0aa)=>{for(let i=0;i<n;i++)K.at(i*.06,()=>{const s=fxBox(K,.05,.05,.05,col,.9);s.position.copy(p).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.6,(Math.random()-.5)*.4));K.add(s,(e)=>{s.position.y+=.012;s.material.opacity=.9*(1-e.t/.5);return e.t<.5})})};
const nf=n=>({o:n.o,b:n.b,pos:n.o.position});

// ---------- moves ----------
// Transmutation Circle (FMA: ordinary alchemists must draw a circle before they transmute): Ed kneels and chalks a
// circle on the ground, round and round with his right hand, then presses both palms on it; it lights up blue and a
// wall of stone rises between him and the enemy, holds, and sinks back
MV.circle=(K,me,foe)=>{const f=fwd(K,me),c=me.pos.clone().addScaledVector(f,.6).setY(.07);
 swing(K,me,[[0,{crouch:.5,lean:.55,aR:-.8,aRz:.35,aRf:-.3,aL:-.3,look:-.3}],[.2,{aRz:-.35,twist:.2}],[.4,{aRz:.35,twist:-.2}],[.6,{aRz:-.35,twist:.15}],[.75,{aRz:0,twist:0}],[.9,DOWN],[1.6,DOWN],[1.8,UP]],{hold:.05,rate:18});
 const tc=tcircle(K,.42,0xe8e8e0,true);tc.position.copy(c);tc.userData.op(0);const M=tc.userData.M;
 K.at(.1,()=>K.add(tc,(e)=>{M.forEach((m,i)=>{const show=e.t>i/M.length*.62;if(e.t<.9)m.material.opacity=show?.9:0});
  if(e.t>.9&&e.t<1.0)M.forEach(m=>m.material.color.lerp(new K.T.Color(ALC),.4));if(e.t>1.6)tc.userData.op(Math.max(0,.9-(e.t-1.6)*2.5));return e.t<2}));
 K.at(1.0,()=>{zap(K,c.clone().setY(.12),.5,6);K.flatRing(c.clone().setY(.1),ALC,.9,.3,.6)});
 const w=K.group(),W=K.group();W.userData.h=1.15;for(let i=0;i<4;i++)for(let j=0;j<3;j++){const bk=K.box(.33,.36,.28,(i+j)%2?STONE:STONED,-.51+i*.34+(j%2)*.08,.19+j*.37,0);w.add(bk)}W.add(w);
 const wp=me.pos.clone().addScaledVector(f,1.1).setY(0);W.rotation.y=Math.atan2(f.x,f.z);rise(K,W,wp,1.05,.25,.85,.3);return 0};
// Statue of Leto (FMA ch.2 / Brotherhood ep.3: in Lior Ed transmutes the huge statue of the sun god Leto to knock the
// false prophet Cornello out): a clap, palms to the floor, and a giant robed stone statue with a sun halo rises
// behind the enemy and brings its great stone fist down on it, twice, then crumbles back into the ground
MV.spikes=(K,me,foe)=>{const f=fwd(K,me);swing(K,me,[[0,PRE],[.15,CLAP],[.3,CLAP],[.45,DOWN],[1.0,DOWN],[1.2,UP]],{hold:.05,rate:22});clapAt(K,me,.15);
 const st=K.group(),P={};const sp=foe.pos.clone().addScaledVector(f,1.3).setY(0);st.position.copy(sp);{const d=f.clone().negate().addScaledVector(K.s.camBase.clone().setY(0).normalize(),1.1);st.rotation.y=Math.atan2(d.x,d.z)}
 st.add(K.box(1.3,.35,1.1,STONED,0,.17,0),K.cyl(.45,.62,1.6,STONE,0,1.15,0,8),K.box(.95,.5,.6,STONE,0,1.95,0),K.ball(.3,STONE,0,2.45,.02,1),K.box(.3,.3,.12,STONED,0,2.3,.22));
 {const h=new K.T.Mesh(new K.T.TorusGeometry(.5,.06,4,16),K.M(0xb8a888));h.position.set(0,2.5,-.12);st.add(h);for(let i=0;i<8;i++){const a=i/8*Math.PI*2,r=K.box(.07,.25,.06,0xb8a888,Math.cos(a)*.66,2.5+Math.sin(a)*.66,-.12);r.rotation.z=a-Math.PI/2;st.add(r)}}
 P.arm=K.group();P.arm.position.set(.55,2.05,0);P.arm.add(K.box(.3,.95,.3,STONE,0,-.4,0),K.box(.4,.38,.4,STONED,0,-.95,0));st.add(P.arm);P.arm.rotation.x=-2.4;
 st.add(K.group(K.box(.26,.8,.26,STONE,-.6,1.7,.1)));st.userData.h=3.0;
 K.at(.45,()=>{const a=palm(K,me);zap(K,a,.4,5);for(let i=0;i<8;i++){const p=a.clone().lerp(sp,i/7);K.at(i*.02,()=>zap(K,p.setY(.08),.3,2))}});
 rise(K,st,sp,.5,.4,1.55,.4);
 // two blows: the arm swings from raised to down on the enemy and back
 const blow=(t0)=>{K.at(t0,()=>K.add(K.group(),(e)=>{const k=e.t<.18?ease(e.t/.18):1-ease(clamp01((e.t-.25)/.2))*.85;P.arm.rotation.x=lerp(-2.4,-.35,k);return e.t<.45}))};
 blow(.95);blow(1.32);
 const hit=(big)=>{K.impact(big?.12:.08,big?2.2:1.6);K.knock(foe,big?.9:.3,big?.2:0);K.dust(foe.pos,big?10:6,.35,0xa09888,1);K.ring(foe.pos.clone().setY(.2),0xd8d0c0,1.2,.3,.6)};
 K.at(1.13,()=>hit(false));K.at(1.5,()=>hit(true));
 K.at(1.95,()=>{for(let i=0;i<10;i++){const c=K.box(.25,.25,.25,STONE);c.castShadow=false;const v=K.V((Math.random()-.5)*3,2+Math.random()*2,(Math.random()-.5)*3);c.position.copy(sp).add(K.V((Math.random()-.5),1+Math.random()*1.5,(Math.random()-.5)));K.add(c,(e,dt)=>{v.y-=9.8*dt;c.position.addScaledVector(v,dt);c.rotation.x+=dt*4;return e.t<.9&&c.position.y>-.1})}});
 return 1.13};
// Alchemic Cannon (FMA anime, "Fullmetal vs. Flame": in his duel with Roy Mustang, Ed claps and a giant cannon
// heaves up out of the ground right under his feet, carrying him up on its back; he rides it and fires): clap, palms
// to the ground, and the street swells into a great round stone cannon beneath him, lifting him high on its breech;
// he points, it fires with a roar of smoke and a heavy recoil, a big iron ball arcs onto the enemy, and the cannon
// sinks back into the street with him still on it
MV.alch_cannon=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+2.4;
 swing(K,me,[[0,PRE],[.12,CLAP],[.25,CLAP],[.38,DOWN],[.6,DOWN],[.75,{crouch:.35,lean:.15,aR:-.6,aRz:.3,aL:-.6,aLz:-.3,look:0}],[.95,{crouch:.45,lean:.15,aR:-1.5,aRz:-.05,aRf:0,aL:-.6,aLz:-.2,aLf:-.9,look:.1}],[1.5,{crouch:.45,lean:.15,aR:-1.5,aRf:0,aL:-.6,aLf:-.9}],[1.62,{crouch:.2,lean:-.12,aR:-1.1,aRf:-.4,aL:-.6,aLz:-.7}],[1.85,{crouch:.3,aR:-.4,aL:-.4,aLz:-.3}],[2.2,UP]],{hold:.05,rate:20});clapAt(K,me,.12);
 const base=me.pos.clone().setY(0),aim=foe.pos.clone().sub(base).setY(0).normalize();const RS=STONE,RD=STONED;
 const cn=K.group(),bar=K.group();cn.position.copy(base);cn.rotation.y=Math.atan2(aim.x,aim.z);
 // as in the card's frame: a tall, narrow carved pedestal flaring out at the foot with fins down each side, carrying a
 // short, fat, ornate barrel with a thick rim and a wide dark bore; Ed rides on the back of the barrel
 const PC=0xd0ccc2,PD=0x8e8a82;
 cn.add(K.box(1.0,.22,1.1,PC,0,.11,0),K.box(.8,.3,.9,PC,0,.33,-.02),K.box(.5,.75,.6,PC,0,.85,-.05),K.box(.42,.5,.5,PC,0,1.45,.0));
 {const nk=K.box(.4,.45,.42,PC,0,1.45,.12);nk.rotation.x=-.3;cn.add(nk)}
 for(const sx of [-1,1]){const fin=K.box(.08,1.7,.42,PC,sx*.3,.95,-.12);fin.rotation.x=.12;cn.add(fin);const ft=K.box(.1,.35,.75,PC,sx*.33,.2,0);cn.add(ft);cn.add(K.box(.1,.2,.2,PD,sx*.33,1.72,-.25))}
 for(let i=0;i<7;i++)cn.add(K.box(.52,.03,.02,PD,0,.5+i*.17,.31-(i>3?.02:0)));
 // rubble heaped round the foot
 for(let i=0;i<9;i++){const a=i/9*Math.PI*2,c=K.box(.25+Math.random()*.15,.15+Math.random()*.15,.22,[0x9a8a74,0x7a6a58,0xa89880][i%3],Math.cos(a)*.65,.08,Math.sin(a)*.7);c.rotation.y=a;c.rotation.z=(Math.random()-.5)*.4;cn.add(c)}
 bar.position.set(0,1.75,0);bar.rotation.x=-.35;cn.add(bar);
 bar.add(K.ball(.5,PC,0,0,-.2,2),K.ball(.16,PD,0,0,-.72,1));
 const tube=(r1,r2,len,c,z)=>{const t=K.cyl(r1,r2,len,c,0,0,z,16);t.rotation.x=Math.PI/2;bar.add(t);return t};
 tube(.5,.52,1.0,PC,.3);tube(.6,.6,.24,PC,.88);tube(.62,.56,.12,PD,1.04);tube(.54,.54,.1,PD,.0);tube(.53,.53,.06,PD,.5);tube(.44,.44,.05,0x141418,1.08);
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const sw=K.box(.12,.03,.18,PD,Math.cos(a)*.515,Math.sin(a)*.515,.25+(i%2)*.22);sw.rotation.z=a+Math.PI/2;bar.add(sw)}
 const H=2.3,TOP=1.75+.5;let cy=-H;
 const lift=(e)=>{if(me.o!==o0)return;const y=Math.max(0,cy+TOP);me.pos.y=y;me.vel.set(0,0,0);me.o.position.y=y};
 K.at(.36,()=>{const a=palm(K,me);zap(K,a,.6,7);K.flatRing(base.clone().setY(.1),ALC,1.6,.35,.6);
  K.add(cn,(e)=>{const t=e.t;cy=t<.55?-H*(1-ease(t/.55)):t<1.4?0:-H*1.08*ease(clamp01((t-1.4)/.45));cn.position.y=cy;lift(e);
   if(t<.55&&Math.random()<.5){K.dust(base.clone().add(K.V((Math.random()-.5)*2,0,(Math.random()-.5)*2)).setY(.05),1,.3,0xa09888,.8);K.impact(.01,.6)}
   if(t>1.4&&t<1.85&&Math.random()<.4)K.dust(base.clone().setY(.05),1,.3,0xa09888,.8);if(t>=1.85){me.pos.y=0;return false}return true})});
 K.at(.36,()=>{K.add(K.group(),(e)=>{if(me.o!==o0)return false;bar.rotation.x=e.t<.6?-.65:lerp(-.65,-.35,ease(clamp01((e.t-.6)/.3)));return e.t<.9})});
 const muzzle=()=>{cn.updateMatrixWorld(true);return bar.localToWorld(K.V(0,0,1.1))};
 K.at(1.36,()=>{const m=muzzle(),dir=m.clone().sub(bar.localToWorld(K.V(0,0,0))).normalize();K.impact(.12,2.2);
  for(let i=0;i<16;i++){const sm=K.glow(.3,i<4?0xffd080:i<7?0xffa040:0xd8d4cc,.85);sm.castShadow=false;sm.position.copy(m);const v=dir.clone().multiplyScalar(1.5+Math.random()*2).add(K.V((Math.random()-.5)*1.4,Math.random()*.8,(Math.random()-.5)*1.4));K.add(sm,(e,dt)=>{sm.position.addScaledVector(v,dt);v.multiplyScalar(Math.pow(.2,dt));sm.scale.setScalar(1+e.t*3.5);sm.material.opacity=.85*(1-e.t/.9);return e.t<.9})}
  const ball=K.group(K.ball(.38,0x3a3a3e,0,0,0,1));fly(K,ball,m,K.chest(foe),.26,.6,()=>{ball.parent&&ball.parent.remove(ball)});
  K.add(K.group(),(e)=>{bar.position.z=-Math.sin(clamp01(e.t/.3)*Math.PI)*.3;return e.t<.3})});
 K.at(1.62,()=>{const c=K.chest(foe);K.impact(.16,2.8);K.knock(foe,1.6,.5);K.ring(c,0xffc080,1.8,.35,.6);K.dust(foe.pos,16,.45,0x9a9080,1.4);embers(K,c,12);K.scorch(foe.pos,1.1,0x2a2018,.6,6)});
 K.lamp(0xffc080,(e)=>e.t<2.1&&[K.chest(foe),e.t<1.62?(e.t>1.36&&e.t<1.5?.6:0):Math.max(0,1.2-(e.t-1.62)/.4*1.2)],1.5);return 1.62};

// Automail Blade (Brotherhood: he claps and transmutes the plate of his automail forearm into a blade): clap, blue
// sparks run down his right forearm and a steel blade slides out of it; he dashes in, cuts up and across, and the
// blade folds back into the arm
MV.automail=(K,me,foe)=>{me.flags.hold=K.now()+1.0;const o0=me.o,f=fwd(K,me);const bl=K.group(K.box(.035,.62,.1,0xd8dee8,0,-.45,.04),K.box(.03,.5,.03,0xffffff,0,-.42,.09));const tip=K.cone(.05,.12,0xd8dee8,0,-.82,.04,4);tip.rotation.x=Math.PI;bl.add(tip);bl.scale.set(1,.01,1);
 K.at(.25,()=>{if(me.o!==o0||!me.b.aRf)return;me.b.aRf.add(bl);K.add(K.group(),(e)=>{bl.scale.y=Math.max(.01,ease(clamp01(e.t/.2)));if(e.t>.85)bl.scale.y=Math.max(.01,1-(e.t-.85)/.2);if(e.t>=1.05){bl.parent&&bl.parent.remove(bl);return false}return true});
  for(let i=0;i<4;i++)K.at(i*.04,()=>zap(K,K.hand(me,'aR',-.1*i),.2,2))});
 swing(K,me,[[0,PRE],[.12,CLAP],[.22,{aR:-1.3,aRz:0,aRf:-.4,aL:-.3,aLz:0,aLf:-.4,look:.05}],[.45,{aR:-.3,aRz:.6,aRf:-.3,twist:.5,crouch:.2,lean:.3}],[.6,{aR:-2.4,aRz:-.6,aRf:-.1,twist:-.5,lean:.25}],[.72,{aR:-1.5,aRz:1.1,aRf:-.2,twist:.6}],[.88,{aR:-1.4,aRz:-1.0,aRf:-.1,twist:-.7}],[1.15,UP]],{hold:.05});clapAt(K,me,.12);
 const sp=spotBy(K,me,foe,.85);K.at(.4,()=>{const a=me.pos.clone();K.add(K.group(),(e)=>{me.pos.lerpVectors(a,sp,ease(clamp01(e.t/.15)));me.vel.set(0,0,0);return e.t<.15})});
 trail(K,me,.5,.62,{kind:'calm',r:.07,at:.8});trail(K,me,.72,.88,{kind:'calm',r:.07,at:.8});
 K.at(.62,()=>{K.impact(.06,1.3);K.knock(foe,.2,0);spray(K,K.chest(foe),0xffffff,1)});K.at(.88,()=>{K.impact(.08,1.6);K.knock(foe,.7,.1);K.ring(K.chest(foe),0xd8e8ff,1,.25,.5)});return .62};
// Transmuted Lance (Brotherhood: his trademark spear, pulled out of the ground with a clap, ornate head with side
// prongs): clap, palm to the ground, the spear rises beside his hand; he pulls it free, spins it once over his head,
// then lunges and drives it into the enemy
MV.alchemy_lance=(K,me,foe)=>{me.flags.hold=K.now()+1.3;const o0=me.o,f=fwd(K,me);const sp=K.group(K.cyl(.035,.035,1.7,0x9a9a96,0,0,0,6),K.cone(.08,.32,0xc8ccd4,0,1.0,0,4),K.box(.3,.05,.05,0xc8ccd4,0,.82,0),K.cone(.04,.14,0xc8ccd4,-.16,.88,0,4),K.cone(.04,.14,0xc8ccd4,.16,.88,0,4),K.box(.09,.09,.09,0x6a6a66,0,-.86,0));
 sp.children.forEach(m=>m.castShadow=false);
 swing(K,me,[[0,PRE],[.12,CLAP],[.22,CLAP],[.36,{crouch:.45,lean:.5,aR:-.6,aRz:.2,aRf:-.2,aL:-.3,look:-.2}],[.55,{crouch:0,lean:0,aR:-2.9,aRz:.1,aRf:0,aL:-.4,look:.1}],[.85,{aR:-2.9,aRf:0}],[.95,{aR:-.9,aRz:.1,aRf:-1.4,aL:-1.1,aLz:.3,aLf:-.6,lean:.1,twist:.4}],[1.08,{aR:-1.5,aRz:0,aRf:0,aL:-1.4,aLf:-.2,lean:.45,crouch:.25,twist:-.1}],[1.35,UP]],{hold:.05});clapAt(K,me,.12);
 const gp=me.pos.clone().addScaledVector(K.V(f.z,0,-f.x),.35).addScaledVector(f,.3);
 K.at(.36,()=>{zap(K,gp.clone().setY(.08),.35,4);sp.position.copy(gp).setY(-.8);sp.quaternion.identity();K.add(sp,(e)=>{if(me.o!==o0)return false;
   if(e.t<.2){sp.position.y=-.85+e.t/.2*1.6;sp.quaternion.identity()}
   else{const h=K.hand(me,'aR');me.o.updateMatrixWorld(true);const q=new K.T.Quaternion();me.b.aRf.getWorldQuaternion(q);
    if(e.t<.5){// spun over the head, held at the middle
     const sq=new K.T.Quaternion().setFromAxisAngle(K.V(0,1,0),(e.t-.2)*16);const lay=new K.T.Quaternion().setFromUnitVectors(K.V(0,1,0),f.clone());sp.quaternion.copy(sq).multiply(new K.T.Quaternion().setFromAxisAngle(K.V(1,0,0),Math.PI/2));sp.position.copy(h)}
    else{const d=K.chest(foe).sub(h).normalize();sp.quaternion.setFromUnitVectors(K.V(0,1,0),d);sp.position.copy(h).addScaledVector(d,.25)}}
   return e.t<1.05})});
 const a0=K.V();K.at(.95,()=>{a0.copy(me.pos);const to=spotBy(K,me,foe,1.25);K.add(K.group(),(e)=>{me.pos.lerpVectors(a0,to,ease(clamp01(e.t/.13)));me.vel.set(0,0,0);return e.t<.13})});
 K.at(1.08,()=>{K.impact(.1,1.8);K.knock(foe,1.0,.15);K.ring(K.chest(foe),0xffffff,1.1,.25,.55);spray(K,K.chest(foe),0xffffff,1)});return 1.08};
// Alphonse (Brotherhood: Al's huge armour is Ed's shield and partner): Al clanks in between Ed and the enemy, crosses
// his arms to take the hit for his brother, then steps in and lands a huge armoured punch
MV.alphonse=(K,me,foe)=>{const f=fwd(K,me),spot=me.pos.clone().addScaledVector(f,.9).addScaledVector(K.V(1,0,0),.45),ent=spot.clone().addScaledVector(f,-3.2);const n=spawn(K,'alphonse',ent,K.toward(me));n.rate=16;enterRun(K,n,ent,spot,0,.42);
 K.at(.44,()=>{face(n,foe.pos);n.pose={aR:-1.5,aRz:-.7,aRf:-1.0,aL:-1.5,aLz:.7,aLf:-1.0,crouch:.15}});
 K.at(.5,()=>{const sh=K.glow(.9,0x9ad0ff,.3);sh.castShadow=false;sh.scale.set(1,1.3,.5);K.add(sh,(e)=>{sh.position.copy(n.o.position).add(K.V(0,1.4,0)).addScaledVector(f,.4);sh.material.opacity=.3*(1-e.t/.5);return e.t<.5});K.impact(.04,.8);K.dust(n.o.position,4,.25,0xa09888,.6)});
 const hit=spotBy(K,me,foe,1.35);K.at(.8,()=>{n.rate=26;n.pose={aR:.6,aRz:0,aRf:-1.4,aL:-1.2,aLz:.3,aLf:-1.2,twist:.5,crouch:.2,lean:.1};const a=n.o.position.clone();K.add(K.group(),(e)=>{n.o.position.lerpVectors(a,hit,ease(clamp01(e.t/.16)));legs(n.b,e.t,1);return e.t<.16})});
 K.at(.97,()=>{n.rate=40;n.pose={aR:-1.6,aRz:0,aRf:0,aL:-.4,aLf:-1.0,twist:-.6,lean:.35,crouch:.1}});
 K.at(1.03,()=>{K.impact(.12,2.2);K.knock(foe,1.2,.25);K.ring(K.chest(foe),0xffffff,1.3,.3,.6);K.dust(foe.pos,6,.3,0xa09888,.8)});
 K.at(1.4,()=>{n.rate=14;n.pose=Object.assign({},REST)});S3.ex(K,n,me,1.5,'walk',{pre:'nod',speed:3,bob:.04,dust:true,rate:8});return 1.03};
// Philosopher's Stone (Brotherhood: a blood-red stone of human souls; it amplifies alchemy with red lightning and has a
// terrible cost): a red stone appears in Ed's open palm, pulses, and red lightning crawls over him; he flinches at
// the cost, then the stone's power runs into his alchemy and fades
MV.stone=(K,me)=>{const o0=me.o;swing(K,me,[[0,{aR:-1.2,aRz:-.2,aRf:-.7,look:-.15,aL:-.2}],[.5,{aR:-1.2,aRf:-.7,look:-.15}],[.6,{crouch:.18,lean:-.1,aL:-.8,aLz:.6,aLf:-1.4,look:-.3}],[1.0,{crouch:.18,aL:-.8,aLf:-1.4}],[1.3,UP]],{hold:.05,rate:16});
 const st=K.group();const m=new K.T.Mesh(new K.T.OctahedronGeometry(.1,0),K.BM(PSTONE,1));m.castShadow=false;const gl=K.glow(.2,0xff2a3a,.5);gl.castShadow=false;st.add(m,gl);
 K.at(.15,()=>K.add(st,(e)=>{if(me.o!==o0)return false;st.position.copy(K.hand(me,'aR',.06)).add(K.V(0,.12+Math.sin(e.t*6)*.03,0));m.rotation.y+=.08;const s=Math.min(1,e.t/.2)*(1+Math.sin(e.t*12)*.1)*(e.t>1.05?Math.max(.01,1-(e.t-1.05)/.2):1);st.scale.setScalar(s);return e.t<1.25}));
 for(let i=0;i<7;i++)K.at(.45+i*.08,()=>{if(me.o!==o0)return;const a=st.position.clone(),b=K.chest(me).add(K.V((Math.random()-.5)*.5,(Math.random()-.3)*.9,(Math.random()-.5)*.3));const g=bolt(K,a,b,0xff2a3a,4,.035);K.add(g,(e)=>{g.visible=Math.sin(e.t*80)>-.2;return e.t<.12})});
 K.at(.6,()=>{K.flatRing(me.pos.clone().setY(.1),0xff2a3a,1.0,.35,.5);K.impact(.03,.6)});
 K.lamp(0xff2a3a,(e)=>e.t<1.4&&[K.chest(me),e.t<.3?e.t/.3*.5:e.t<1.1?.5+Math.sin(e.t*10)*.12:Math.max(0,.5-(e.t-1.1)*2)],.55);return 0};
// Equivalent Exchange (the first law of alchemy: to obtain, something of equal value must be lost): Ed spreads his
// hands; on his left a heap of rubble comes apart into blue motes, they stream over him, and on his right they build
// into a neat stone column of exactly the same bulk
MV.exchange=(K,me)=>{S3.tj.body(K,me,[[.3,{crouch:.2,lean:.2,lL:-.12,lR:.12}],[1.2,{crouch:.2,lean:.2,lL:-.12,lR:.12}],[1.6,{}]]);const o0=me.o,f=fwd(K,me),r=K.V(1,0,0);swing(K,me,[[0,{aR:-.9,aRz:1.1,aRf:-.3,aL:-.9,aLz:-1.1,aLf:-.3,look:.05}],[1.2,{aR:-.9,aRz:1.1,aL:-.9,aLz:-1.1}],[1.4,UP]],{hold:.05,rate:12});
 const L=me.pos.clone().addScaledVector(r,-.75).addScaledVector(f,.55),R=me.pos.clone().addScaledVector(r,.95).addScaledVector(f,.1);
 const heap=K.group();for(let i=0;i<9;i++){const c=K.box(.13+Math.random()*.08,.1+Math.random()*.08,.13,i%2?STONE:STONED,(Math.random()-.5)*.35,.05+(i%3)*.08,(Math.random()-.5)*.3);c.rotation.y=Math.random()*3;heap.add(c)}heap.position.copy(L).setY(0);heap.scale.setScalar(1.7);
 const col=K.group();const N=6;for(let i=0;i<N;i++){const b=K.box(.24,.1,.24,i%2?STONE:STONED,0,.05+i*.1,0);b.visible=false;col.add(b)}col.position.copy(R).setY(0);col.scale.setScalar(1.7);
 K.add(heap,(e)=>{const k=clamp01((e.t-.35)/.5);heap.children.forEach((c,i)=>{c.visible=k<(i+1)/heap.children.length?true:false;if(k>i/heap.children.length)c.position.y+=.004});return e.t<1.6&&me.o===o0});
 K.add(col,(e)=>{const k=clamp01((e.t-.75)/.5);col.children.forEach((b,i)=>b.visible=k>i/N);return e.t<1.7&&me.o===o0});
 for(let i=0;i<22;i++)K.at(.35+i*.025,()=>{const a=L.clone().add(K.V((Math.random()-.5)*.3,.15+Math.random()*.2,(Math.random()-.5)*.3)),b=R.clone().add(K.V((Math.random()-.5)*.2,.1+Math.random()*.5,(Math.random()-.5)*.2));const s=fxBox(K,.06,.06,.06,i%3?ALC:ALC2,1);s.position.copy(a);
  K.add(s,(e)=>{const k=clamp01(e.t/.5);s.position.lerpVectors(a,b,k);s.position.y+=Math.sin(k*Math.PI)*.9;return k<1})});
 K.at(.35,()=>zap(K,L.clone().setY(.15),.35,4));K.at(1.2,()=>zap(K,R.clone().setY(.4),.35,4));
 K.at(1.6,()=>{K.dust(R,4,.25,0xa09888,.5)});return 0};
// State Alchemist Watch (Brotherhood: the silver pocket watch with the Amestris dragon on the lid, an amplifier and
// proof of rank): he draws the watch from his belt on its chain, flips the lid open with his thumb; a glint, and a
// clock face of light spins up round his feet, its hand sweeping round fast
MV.watch=(K,me)=>{S3.tj.body(K,me,[[.2,{lean:.1,crouch:.03}],[1.1,{lean:.1,crouch:.03}],[1.4,{}]]);const o0=me.o;swing(K,me,[[0,{aR:-.3,aRz:-.2,aRf:-1.2}],[.2,{aR:-.9,aRz:-.3,aRf:-1.5,look:-.2}],[1.1,{aR:-.9,aRf:-1.5,look:-.2}],[1.3,UP]],{hold:.05,rate:16});
 const w=K.group();const disc=K.cyl(.13,.13,.05,0xdfe4ec,0,0,0,14);disc.rotation.x=Math.PI/2;const lid=K.group();const ld=K.cyl(.13,.13,.025,0xc8ccd4,0,.13,0,14);ld.rotation.x=Math.PI/2;lid.add(ld);lid.position.y=0;w.add(disc,lid);
 const face=K.cyl(.11,.11,.012,0xf6f4ea,0,0,.022,14);face.rotation.x=Math.PI/2;w.add(face);w.children.forEach(m=>m.castShadow=false);
 K.at(.12,()=>K.add(w,(e)=>{if(me.o!==o0)return false;w.position.copy(K.hand(me,'aR',.05));w.lookAt(K.s.cam.position);lid.rotation.x=-ease(clamp01((e.t-.25)/.15))*1.9;return e.t<1.15}));
 K.at(.42,()=>{const g=K.glow(.12,0xffffff,.9);g.castShadow=false;g.position.copy(K.hand(me,'aR',.1));K.add(g,(e)=>{g.scale.setScalar(1+e.t*4);g.material.opacity=.9*(1-e.t/.25);return e.t<.25})});
 const cf=K.group();const ringm=new K.T.Mesh(new K.T.RingGeometry(.72,.8,40),K.BM(0xe8ecf4,.8));ringm.rotation.x=-Math.PI/2;cf.add(ringm);for(let i=0;i<12;i++){const t=fxBox(K,.04,.012,.14,0xe8ecf4,.85),a=i/12*Math.PI*2;t.position.set(Math.cos(a)*.64,0,Math.sin(a)*.64);t.rotation.y=-a+Math.PI/2;cf.add(t)}
 const hand=fxBox(K,.06,.012,.55,0xffffff,.95);hand.position.z=.27;const hp=K.group(hand);cf.add(hp);
 K.at(.5,()=>K.add(cf,(e)=>{cf.position.copy(me.pos).setY(.08);hp.rotation.y=-e.t*14;const o=e.t<.15?e.t/.15:e.t>.75?Math.max(0,1-(e.t-.75)/.25):1;cf.traverse(m=>{if(m.material)m.material.opacity=.85*o});cf.scale.setScalar(.6+Math.min(1,e.t/.15)*.4);return e.t<1}));return 0};
// Riza Hawkeye (Brotherhood: the Hawk's Eye, a sharpshooter who fires from far back): she takes a firing stance well
// behind Ed, rifle at her shoulder, one shot, the round streaks straight into the enemy, the casing spins away
MV.riza=(K,me,foe)=>{const f=fwd(K,me),spot=me.pos.clone().addScaledVector(f,-1.3).addScaledVector(K.V(1,0,0),1.0),ent=spot.clone().add(K.V(2.2,0,0));const n=spawn(K,'riza',ent,K.toward(me));enterRun(K,n,ent,spot,0,.38);
 K.at(.4,()=>{face(n,foe.pos);n.rate=18;n.pose={aR:-1.57,aRz:-.15,aRf:0,aL:-1.45,aLz:.6,aLf:-.6,look:0,crouch:.1}});
 K.at(.66,()=>{n.o.updateMatrixWorld(true);const mz=n.b.rifle.localToWorld(K.V(0,-.92,0)),t=K.chest(foe);const fl=K.glow(.12,0xffe0a0,.9);fl.castShadow=false;fl.position.copy(mz);K.add(fl,(e)=>{fl.scale.setScalar(1+e.t*4);fl.material.opacity=.9*(1-e.t/.08);return e.t<.08});
  const tr=fxBox(K,.04,.04,mz.distanceTo(t),0xfff0c0,.9);tr.position.copy(mz).lerp(t,.5);tr.lookAt(t);K.add(tr,(e)=>{tr.material.opacity=.9*(1-e.t/.1);return e.t<.1});
  const cs=K.box(.03,.06,.03,0xd8b040);cs.castShadow=false;cs.position.copy(n.b.rifle.localToWorld(K.V(.05,-.2,0)));const v=K.V(1.2,1.6,0);K.add(cs,(e,dt)=>{v.y-=9.8*dt;cs.position.addScaledVector(v,dt);cs.rotation.z+=.4;return e.t<.35});
  K.add(K.group(),(e)=>{n.pose.aR=-1.57-Math.sin(clamp01(e.t/.12)*Math.PI)*.2;return e.t<.12})});
 K.at(.68,()=>{K.impact(.06,1.4);K.knock(foe,.35,0);spray(K,K.chest(foe),0xffffff,1);K.ring(K.chest(foe),0xffe0a0,.7,.2,.6)});
 K.at(1.1,()=>{n.pose=Object.assign({},REST)});S3.ex(K,n,me,1.15,'walk',{pre:'salute',speed:4});return .68};
// Alex Louis Armstrong (Brotherhood: the Strong Arm Alchemist; his spiked gauntlets carry the circle, and he punches
// stone into flying spikes; sparkles when he flexes): he arrives, flexes in a burst of pink sparkle, then drives his
// fist into the ground and a row of sharpened stone spikes bursts up, racing to the enemy
MV.armstrong=(K,me,foe)=>{const f=fwd(K,me),spot=me.pos.clone().addScaledVector(f,.35).addScaledVector(K.V(1,0,0),.95),ent=spot.clone().add(K.V(2.6,0,0));const n=spawn(K,'armstrong',ent,K.toward(me));enterRun(K,n,ent,spot,0,.38);
 K.at(.4,()=>{face(n,foe.pos);n.rate=14;n.pose={aR:-1.4,aRz:1.3,aRf:-1.9,aL:-1.4,aLz:-1.3,aLf:-1.9,look:.1}});
 for(let i=0;i<12;i++)K.at(.42+i*.03,()=>{const s=fxBox(K,.06,.06,.06,i%2?0xffb8d8:0xffe8f2,1);s.rotation.z=.78;s.position.copy(n.o.position).add(K.V((Math.random()-.5)*1.2,.9+Math.random()*1.2,(Math.random()-.5)*.6));K.add(s,(e)=>{s.scale.setScalar(Math.sin(clamp01(e.t/.4)*Math.PI)*1.6+.01);return e.t<.4})});
 K.at(.85,()=>{n.rate=26;n.pose={crouch:.5,lean:.55,aR:-.6,aRz:0,aRf:-.1,aL:-.4,aLf:-.6,look:-.2}});
 K.at(.98,()=>{const a=n.o.position.clone().addScaledVector(f,.5);K.impact(.06,1.4);K.dust(a,6,.3,0xa09888,.8);zap(K,a.clone().setY(.1),.4,4,ALC);
  const b=foe.pos.clone();for(let i=0;i<7;i++){const k=(i+1)/7,p=a.clone().lerp(b,k);p.y=0;K.at(i*.035,()=>{const sp=K.cone(.16+k*.06,.7+k*.6,i%2?STONE:STONED,0,0,0,5);sp.castShadow=true;const g=K.group(sp);sp.position.y=(.7+k*.6)/2;g.position.copy(p);g.rotation.set((Math.random()-.5)*.3+.25*(i===6?0:1),0,(Math.random()-.5)*.3);
   K.add(g,(e)=>{const s=e.t<.1?e.t/.1:e.t>.6?Math.max(.01,1-(e.t-.6)/.25):1;g.scale.set(1,s,1);return e.t<.85})})}});
 K.at(1.2,()=>{K.impact(.1,2);K.knock(foe,1.0,.6);K.ring(K.chest(foe),0xd8d0c0,1.1,.3,.6)});
 K.at(1.45,()=>{n.pose={aR:-.2,aL:-.2}});S3.ex(K,n,me,1.55,'walk',{pre:'flex',speed:3.5,tick:(n)=>{if(Math.random()<.2)S3.ex.puff(K,n.o.position.clone().add(K.V((Math.random()-.5)*.8,.8+Math.random()*.9,(Math.random()-.5)*.8)),0xfff4d0,.05,.5,K.V(0,.2,0))}});return 1.2};
// Roy comes in for the flame cards: at Ed's right, facing the enemy
function royIn(K,me,foe){const f=fwd(K,me),spot=me.pos.clone().add(K.V(1.0,0,0)).addScaledVector(f,.15),ent=spot.clone().addScaledVector(f,-2.8).add(K.V(.6,0,0));const n=spawn(K,'roy',ent,K.toward(me));enterRun(K,n,ent,spot,0,.36);K.at(.37,()=>{face(n,foe.pos);n.rate=22});return {n,spot,ent,f}}
const fingers=(K,n)=>K.hand(nf(n),'aR',.07);
// Flame Alchemy Snap (Brotherhood: Roy snaps his ignition glove; the spark is carried along a channel of oxygen he
// controls with alchemy, and the target explodes in a burst of fire, his signature attack): Roy strides in, raises
// his right hand toward the enemy and snaps; a line of spark streaks across, and the enemy blows up in one rolling
// fireball that swells, then rises away as smoke
MV.flame_snap=(K,me,foe)=>{const {n,spot,ent}=royIn(K,me,foe);
 K.at(.4,()=>{n.pose={aR:-1.5,aRz:-.15,aRf:-.35,aL:-.15,look:.05}});K.at(.58,()=>{n.rate=40;n.pose={aR:-1.52,aRz:-.15,aRf:-.05,aL:-.15,look:.05}});
 K.at(.6,()=>{const a=fingers(K,n),b=K.chest(foe);zap(K,a,.12,3,0xffd040,.08);const sk=K.glow(.07,0xfff0a0,1);sk.castShadow=false;sk.position.copy(a);
  K.add(sk,(e)=>{const k=clamp01(e.t/.12);sk.position.lerpVectors(a,b,k);const t=fxBox(K,.035,.035,.035,0xffc040,1);t.position.copy(sk.position);K.add(t,(e2)=>{t.material.opacity=1-e2.t/.18;return e2.t<.18});return k<1})});
 const fire=K.group(),T=K.T,geo=new T.IcosahedronGeometry(1,1);const LAY=[[1,0xb8280e,.55],[.8,0xff6a14,.85],[.55,0xffc838,.95],[.3,0xfff0a0,1]];const B=[];
 for(let i=0;i<7;i++){const g=K.group();for(const [k,c,o] of LAY){const m=new T.Mesh(geo,K.BM(c,o));m.castShadow=false;m.material.depthWrite=k<.6;m.scale.setScalar(k);g.add(m)}const a=i/7*Math.PI*2;g.userData.d=i?K.V(Math.cos(a)*.45,.2+Math.random()*.5,Math.sin(a)*.45):K.V(0,.4,0);fire.add(g);B.push(g)}
 K.at(.73,()=>{K.add(fire,(e)=>{fire.position.copy(foe.pos).add(K.V(0,.7,0));const s=e.t<.15?.2+ease(e.t/.15)*.9:1.1+e.t*.2;B.forEach((g,i)=>{g.position.copy(g.userData.d).multiplyScalar(.5*s*(1+e.t*.5));g.position.y+=e.t*1.0;g.scale.setScalar((i?.6:.8)*s*(1+Math.sin(e.t*18+i)*.07));const f=e.t>.45?Math.max(0,1-(e.t-.45)/.35):1;g.children.forEach((m,q)=>m.material.opacity=[.55,.85,.95,1][q]*Math.pow(f,1+q))});
   if(e.t>.3&&Math.random()<.5){const sm=new T.Mesh(geo,K.BM(0x3a2a26,.5));sm.castShadow=false;sm.material.depthWrite=false;sm.position.copy(fire.position).add(K.V((Math.random()-.5)*.8,1+e.t,(Math.random()-.5)*.8));sm.scale.setScalar(.3);K.add(sm,(e2,dt)=>{sm.position.y+=dt*1.2;sm.scale.multiplyScalar(1+dt);sm.material.opacity=.5*(1-e2.t/.9);return e2.t<.9})}return e.t<.8});
  K.impact(.14,2.4);K.knock(foe,1.0,.3);K.ring(K.chest(foe),0xffa040,1.6,.3,.6);K.scorch(foe.pos,1.1,0x2a1a10,.6,6);embers(K,K.chest(foe),12)});
 K.lamp(0xff8a2a,(e)=>e.t<1.7&&[K.chest(foe),e.t<.73?0:e.t<1.2?1.3:Math.max(0,1.3-(e.t-1.2)/.4*1.3)],1.6);
 K.at(1.2,()=>{n.rate=14;n.pose=Object.assign({},REST)});bye(K,n,spot,ent,1.3,.45);return .73};
// Ignition Cloth Gloves (Brotherhood: Roy's white gloves are woven from ignition cloth, the red flame array stitched on
// the back; he tugs them on before a fight, and a light flick throws precise little flames): Roy pulls the glove on
// tight at the wrist, the red array on the back of his hand glows, then he flicks his fingers and a small, exact flame
// darts across and sets the enemy alight
MV.ignition_gloves=(K,me,foe)=>{const {n,spot,ent}=royIn(K,me,foe);
 K.at(.38,()=>{n.rate=18;n.pose={aR:-1.0,aRz:-.35,aRf:-1.1,aL:-1.1,aLz:.55,aLf:-1.3,look:-.25}});K.at(.55,()=>{n.pose={aR:-1.0,aRz:-.35,aRf:-1.1,aL:-.9,aLz:.55,aLf:-1.55,look:-.25}});K.at(.68,()=>{n.pose={aR:-1.0,aRz:-.35,aRf:-1.1,aL:-1.1,aLz:.5,aLf:-1.3,look:-.2}});
 const c=new K.T.Mesh(new K.T.RingGeometry(.035,.06,16),K.BM(0xff3a1a,.95));c.castShadow=false;const cr=fxBox(K,.06,.012,.012,0xff3a1a,.95);c.add(cr);
 K.at(.4,()=>K.add(c,(e)=>{if(!n.o.parent)return false;n.o.updateMatrixWorld(true);c.position.copy(n.b.aRf.localToWorld(K.V(0,-.42,-.075)));c.lookAt(K.s.cam.position);c.material.opacity=.35+.6*clamp01((e.t-.3)/.15);cr.material.opacity=c.material.opacity;c.scale.setScalar(1+Math.sin(e.t*12)*.12);return e.t<1.0}));
 K.at(.85,()=>{n.rate=34;n.pose={aR:-1.45,aRz:-.2,aRf:-.4,aL:-.2,look:.05}});K.at(.95,()=>{n.pose={aR:-1.5,aRz:-.25,aRf:-.1,aL:-.2,look:.05}});
 K.at(.97,()=>{const a=fingers(K,n);for(let i=0;i<4;i++)spray(K,a.clone(),i%2?0xffd040:0xff6a1a,.5);const fl=flameBody(K,.08,.24);fl.position.copy(a);fly(K,fl,a,K.chest(foe),.22,.35,()=>{fl.parent&&fl.parent.remove(fl)});K.add(K.group(),(e)=>{fl.userData.flick(e.t);return e.t<.22})});
 const fb=flameBody(K,.32,.85);K.at(1.19,()=>{K.add(fb,(e)=>{fb.position.copy(K.chest(foe)).add(K.V(0,-.3,0));fb.userData.flick(e.t);fb.scale.setScalar(e.t<.1?e.t/.1:Math.max(.01,1-(e.t-.4)/.25));return e.t<.65});K.knock(foe,.15,0);embers(K,K.chest(foe),5)});
 K.at(1.35,()=>{n.rate=14;n.pose=Object.assign({},REST)});bye(K,n,spot,ent,1.45,.45);return 1.19};

// Roy Mustang (Brotherhood: the Flame Alchemist; a snap of the ignition glove and a long stream of fire snakes through
// the air at his target): Roy strides in beside Ed, raises his gloved hand and snaps; a serpent of flame uncoils from
// his fingers, winds across the field and wraps the enemy in fire
MV.mustang=(K,me,foe)=>{const f=fwd(K,me),r=K.V(1,0,0),spot=me.pos.clone().addScaledVector(r,1.0).addScaledVector(f,.2),ent=spot.clone().add(K.V(2.4,0,0));const n=spawn(K,'roy',ent,K.toward(me));enterRun(K,n,ent,spot,0,.36);
 K.at(.38,()=>{face(n,foe.pos);n.rate=20;n.pose={aR:-1.45,aRz:-.15,aRf:-.2,aL:-.1,look:.05}});
 K.at(.55,()=>{n.o.updateMatrixWorld(true);const a=K.hand(nf(n),'aR',.06),b=K.chest(foe),be=b.clone().addScaledVector(b.clone().sub(a).setY(0).normalize(),-.5);zap(K,a,.15,3,0xffd040,.1);const pts=[];for(let i=0;i<=8;i++){const k=i/8;const p=a.clone().lerp(be,k);p.addScaledVector(r,Math.sin(k*Math.PI*2)*.55*(1-k*.4));p.y+=Math.sin(k*Math.PI)*.5;pts.push(p)}
  for(let i=0;i<6;i++){const aa=i/6*Math.PI*2;pts.push(b.clone().add(K.V(Math.cos(aa)*.55,-.4+i*.12,Math.sin(aa)*.55)))}stroke(K,pts,{kind:'fire',r:.16,seg:70},.4,1.0)});
 K.at(.88,()=>{K.impact(.1,1.8);K.knock(foe,.7,.15);K.scorch(foe.pos,1,0x2a1a10,.55,6);embers(K,K.chest(foe),10)});
 K.lamp(0xff7a2a,(e)=>e.t<1.8&&[K.chest(foe),e.t<.55?0:e.t<1.4?1.2:Math.max(0,1.2-(e.t-1.4)/.4*1.2)],1.5);
 K.at(1.4,()=>{n.pose=Object.assign({},REST)});S3.ex(K,n,me,1.5,'walk',{pre:'wave',speed:3.4});return .88};
// Ling Yao (Brotherhood: the Xingese prince, a swift swordsman with a dao): he sprints in, leaps and cuts down on the
// enemy, cuts back across on landing, and back-flips clear out of reach
MV.ling=(K,me,foe)=>{const f=fwd(K,me),r=K.V(1,0,0),spot=spotBy(K,me,foe,1.0,.25),ent=me.pos.clone().addScaledVector(r,2.4);const n=spawn(K,'ling',ent,K.toward(me));n.rate=30;
 K.at(0,()=>K.add(K.group(),(e)=>{const k=clamp01(e.t/.45);n.o.position.lerpVectors(ent,spot,ease(k));n.o.position.y=Math.sin(clamp01((e.t-.25)/.25)*Math.PI)*.8;face(n,foe.pos);if(e.t<.25)legs(n.b,e.t,1);else legs(n.b,0,0);return e.t<.5}));
 K.at(.2,()=>{n.pose={aR:-2.8,aRz:.2,aRf:-.6,aL:-1.2,aLz:-.4,lL:-1.0,lR:.5}});K.at(.42,()=>{n.pose={aR:-.6,aRz:-.3,aRf:-.1,aL:-.5,lean:.4,crouch:.25}});
 K.at(.62,()=>{n.pose={aR:-1.5,aRz:1.2,aRf:-.2,twist:.6,lean:.2,crouch:.2}});K.at(.72,()=>{n.pose={aR:-1.4,aRz:-1.1,aRf:-.1,twist:-.7,lean:.3,crouch:.15}});
 K.at(.5,()=>{K.impact(.06,1.4);K.knock(foe,.25,0);spray(K,K.chest(foe),0xffffff,1)});K.at(.78,()=>{K.impact(.07,1.5);K.knock(foe,.5,0);K.ring(K.chest(foe),0xffffff,.9,.2,.5)});
 const back=spot.clone().addScaledVector(f,-1.5);K.at(.9,()=>{n.pose={crouch:.3,aR:-.3,aRz:.4,aL:-.3,aLz:-.4};K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);n.o.position.lerpVectors(spot,back,k);n.o.position.y=Math.sin(k*Math.PI)*.9;n.pose.lL=n.pose.lR=-1.2*Math.sin(k*Math.PI);return k<1})});
 S3.ex(K,n,me,1.35,'leap',{h:4.5,dist:9});return .5};
// Izumi Curtis (Brotherhood: Ed's teacher; she claps like Ed, slams the ground and works it at speed): she strides in,
// claps, slams both palms down, and a ring of blue alchemy rushes out under Ed; stone pillars spring up round him in a
// circle and sink again, a lesson at full speed
MV.izumi=(K,me)=>{const f=fwd(K,me),r=K.V(1,0,0),spot=me.pos.clone().addScaledVector(r,1.0).addScaledVector(f,-.3),ent=spot.clone().add(K.V(2.4,0,0));const n=spawn(K,'izumi',ent,K.toward(me));enterRun(K,n,ent,spot,0,.36);
 K.at(.38,()=>{face(n,me.pos);n.rate=24;n.pose={aR:-1.2,aRz:-.5,aRf:-1.1,aL:-1.2,aLz:.5,aLf:-1.1}});K.at(.45,()=>zap(K,K.hand(nf(n),'aR').lerp(K.hand(nf(n),'aL'),.5),.2,3));
 K.at(.55,()=>{n.pose={crouch:.5,lean:.6,aR:-.75,aRf:-.25,aL:-.75,aLf:-.25,look:-.25}});
 K.at(.68,()=>{const c=n.o.position.clone().setY(.08);const rg=new K.T.Mesh(new K.T.RingGeometry(.9,1,40),K.BM(ALC,.8));rg.rotation.x=-Math.PI/2;rg.castShadow=false;K.add(rg,(e)=>{rg.position.copy(c).lerp(me.pos.clone().setY(.08),clamp01(e.t/.25));rg.scale.setScalar(.2+clamp01(e.t/.25)*.9);rg.material.opacity=.8*(1-clamp01((e.t-.3)/.2));return e.t<.5});zap(K,c,.4,4)});
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2,p=me.pos.clone().add(K.V(Math.cos(a)*.95,0,Math.sin(a)*.95));const pl=stoneBox(K,.26,.9+(i%2)*.25,.26,i%2?STONE:STONED);rise(K,pl,p,.88+i*.03,.15,.55,.25)}
 K.at(1.1,()=>{K.impact(.03,.7);K.dust(me.pos,6,.25,0xa09888,1)});K.at(1.35,()=>{n.pose={aR:-.3,aRz:.6,aRf:-1.6,aL:-.3,aLz:-.6,aLf:-1.6}});S3.ex(K,n,me,1.6,'walk',{pre:'hips',speed:3.2});return 0};
// Winry's Wrench (Brotherhood: Winry, Ed's automail mechanic, never without her big wrench): she hurries in, sets the
// wrench to the bolt at Ed's automail shoulder and cranks it round, sparks and a fresh shine; Ed rolls the arm, good
// as new
MV.winry=(K,me)=>{S3.tj.body(K,me,[[1.05,{lean:-.1,twist:.35,lL:.2,lR:-.1}],[1.2,{lean:.2,twist:-.35,lL:-.3,lR:.25}],[1.5,{lean:.08}],[1.8,{}]]);const f=fwd(K,me),r=K.V(1,0,0),spot=me.pos.clone().addScaledVector(r,.55).addScaledVector(f,-.15),ent=spot.clone().add(K.V(2.4,0,0));const n=spawn(K,'winry',ent,K.toward(me));enterRun(K,n,ent,spot,0,.38);
 K.at(.4,()=>{face(n,me.pos);n.rate=20});for(let i=0;i<3;i++){K.at(.45+i*.2,()=>{n.pose={aR:-1.9,aRz:-.4,aRf:-.6,aL:-1.2,aLz:.2,aLf:-.8}});K.at(.55+i*.2,()=>{n.pose={aR:-1.3,aRz:.3,aRf:-1.2,aL:-1.2,aLz:.2,aLf:-.8};const p=K.hand(me,'aR').lerp(K.chest(me),.5).add(K.V(0,.25,0));for(let j=0;j<3;j++)spray(K,p.clone(),0xffe080,.5)})}
 K.at(.5,()=>heal(K,K.chest(me),10));
 swing(K,me,[[0,{}],[1.05,{aR:-.4,aRf:-1.6,aRz:.3}],[1.2,{aR:-1.6,aRf:-.2,aRz:-.2}],[1.35,{aR:-.4,aRf:-1.6}],[1.5,UP]],{hold:.05,rate:20});
 K.at(1.15,()=>{n.pose={aR:-2.4,aRz:.2,aRf:-.3}});S3.ex(K,n,me,1.4,'run',{pre:'wave',speed:6.5});return 0};
// Gate of Truth (Brotherhood: a vast stone double door carved with the Tree of Life; it opens on a huge eye and black
// arms that drag the alchemist in and take a toll): the Gate rises behind Ed; its doors swing open on a giant eye,
// small black hands reach out and clutch at him, take their toll, and a pale light floods over him as it closes
MV.gate_truth=(K,me)=>{const o0=me.o,f=fwd(K,me);const gp=me.pos.clone().addScaledVector(f,.7).add(K.V(-1.5,0,0)).setY(0);const G=K.group();G.position.copy(gp);{const d=K.s.camBase.clone().setY(0).normalize().addScaledVector(f,.35);G.rotation.y=Math.atan2(d.x,d.z)}
 const DC=0xb8b0a0,DD=0x8a8274;G.add(K.box(2.3,.25,.5,DD,0,3.05,0),K.box(.22,3.0,.5,DD,-1.06,1.5,0),K.box(.22,3.0,.5,DD,1.06,1.5,0),K.box(2.4,.12,.6,DD,0,.06,0));
 const inner=K.box(1.9,2.8,.06,0x08080c,0,1.45,-.05);G.add(inner);const eye=K.group(K.ball(.42,0xf2f0ea,0,0,0,1),K.ball(.2,0x14141a,0,0,.32,1));eye.position.set(0,1.6,-.02);eye.children[0].scale.z=.5;G.add(eye);
 const door=(s)=>{const d=K.group();d.position.set(s*.95,0,.12);const p=K.box(.95,2.8,.12,DC,-s*.475,1.45,0);d.add(p);for(let i=0;i<5;i++)d.add(K.box(.7,.04,.02,DD,-s*.475,.4+i*.55,.07));d.add(K.box(.04,2.4,.02,DD,-s*.475,1.45,.07));G.add(d);return d};
 const dL=door(-1),dR=door(1);G.userData.h=3.2;
 rise(K,G,gp,.05,.4,1.95,.35);
 K.at(.55,()=>K.add(K.group(),(e)=>{const k=e.t<.3?ease(e.t/.3):e.t>1.0?1-ease(clamp01((e.t-1.0)/.3)):1;dL.rotation.y=k*1.4;dR.rotation.y=-k*1.4;eye.children[1].position.x=Math.sin(e.t*3)*.06;return e.t<1.35}));
 const arms=[];for(let j=0;j<6;j++){const a=K.group();for(let i=0;i<8;i++){const s=K.box(.07,.07,.07,0x0a0a0e);s.castShadow=false;a.add(s)}const h=K.group(K.box(.14,.12,.05,0x0a0a0e,0,0,0));for(let q=0;q<4;q++)h.add(K.box(.025,.1,.025,0x0a0a0e,-.045+q*.03,.09,0));a.add(h);arms.push(a)}
 K.at(.8,()=>arms.forEach((a,j)=>{const st=gp.clone().add(K.V((j%3-1)*.5,1.0+Math.floor(j/3)*.9,0)).addScaledVector(f,.1);const tg=K.chest(me).add(K.V((j%3-1)*.18,(Math.floor(j/3)-.5)*.4,0));const ph=j*1.3;
  K.add(a,(e)=>{if(me.o!==o0)return false;const k=e.t<.3?ease(e.t/.3):e.t>.55?1-ease(clamp01((e.t-.55)/.25)):1;const end=st.clone().lerp(tg,k);a.children.forEach((s,i)=>{const u=i/8,p=st.clone().lerp(end,u);p.y+=Math.sin(u*Math.PI*2+e.t*8+ph)*.12*(1-u*.5);p.addScaledVector(K.V(f.z,0,-f.x),Math.cos(u*Math.PI*1.5+e.t*6+ph)*.1);s.position.copy(p)});a.children[8].position.copy(end);a.children[8].lookAt(K.chest(me));return e.t<.85})}));
 K.at(1.05,()=>{K.impact(.04,.8);K.pose(me,{crouch:.2,lean:-.15,look:-.1},.3)});
 K.at(1.25,()=>{heal(K,K.chest(me),14,0xffffff);K.aura(me,.6,1.0,0xf4f0e0,0xffffff)});
 K.lamp(0xe8e4ff,(e)=>e.t<2.2&&[gp.clone().add(K.V(0,1.6,0)),e.t<.55?0:e.t<1.6?.8:Math.max(0,.8-(e.t-1.6)*2)],1.1);return 0};
// Transmutation Circle, the mirrored array (Brotherhood: a circle can be drawn to flip a reaction's direction): Ed
// claps and presses the ground; a circle blazes up under him and its mirror image under the enemy; they turn against
// each other, and arcs of alchemy run from the enemy's circle across the ground into Ed's
MV.mirror_trans=(K,me,foe)=>{const o0=me.o;swing(K,me,[[0,PRE],[.12,CLAP],[.25,CLAP],[.4,DOWN],[1.3,DOWN],[1.5,UP]],{hold:.05,rate:22});clapAt(K,me,.12);
 const A=tcircle(K,.75),B=tcircle(K,.75,0x9ad8ff);
 const show=(c,p,dir)=>K.add(c,(e)=>{c.position.copy(p()).setY(.08);c.rotation.y=dir*e.t*2.2;const o=e.t<.15?e.t/.15:e.t>1.0?Math.max(0,1-(e.t-1.0)/.25):1;c.userData.op(.9*o);c.scale.setScalar(.6+Math.min(1,e.t/.15)*.4);return e.t<1.25});
 K.at(.42,()=>{show(A,()=>me.pos,1);zap(K,me.pos.clone().setY(.1),.5,4)});K.at(.5,()=>{show(B,()=>foe.pos,-1);zap(K,foe.pos.clone().setY(.1),.5,4)});
 for(let i=0;i<4;i++)K.at(.7+i*.14,()=>{const a=foe.pos.clone().setY(.12),b=me.pos.clone().setY(.12);const g=bolt(K,a,b,ALC,9,.045);K.add(g,(e)=>{g.visible=Math.sin(e.t*70)>-.3;return e.t<.12});K.flatRing(me.pos.clone().setY(.1),ALC,.9,.2,.5)});
 K.lamp(ALC,(e)=>e.t<1.7&&[me.pos.clone().lerp(foe.pos,.5).add(K.V(0,.5,0)),e.t<.42?0:e.t<1.4?.7:Math.max(0,.7-(e.t-1.4)*2.5)],1);return 0};
// May Chang: Alkahestry (Brotherhood: Xingese alkahestry heals through the earth's flow; she throws kunai to mark a
// circle from a distance; Xiao-Mei rides on her shoulder): May dashes in and flings five kunai that stick in the ground
// round Ed; a golden-green five-point circle joins them and healing light rises through him
MV.may_chang=(K,me)=>{const f=fwd(K,me),r=K.V(1,0,0),spot=me.pos.clone().addScaledVector(r,1.2).addScaledVector(f,-.4),ent=spot.clone().add(K.V(2.4,0,0));const n=spawn(K,'may',ent,K.toward(me));enterRun(K,n,ent,spot,0,.34);
 K.at(.36,()=>{face(n,me.pos);n.rate=26;n.pose={aR:-2.2,aRz:.4,aRf:-.6,aL:-.4}});K.at(.46,()=>{n.pose={aR:-1.1,aRz:-.5,aRf:-.1,aL:-.4,lean:.2}});
 const pts=[];for(let i=0;i<5;i++){const a=i/5*Math.PI*2-Math.PI/2;pts.push(me.pos.clone().add(K.V(Math.cos(a)*.85,.05,Math.sin(a)*.85)))}
 K.at(.48,()=>{const h=K.hand(nf(n),'aR');pts.forEach((p,i)=>{const k=K.group(K.cone(.06,.22,0x4a4e5a,0,0,0,4),K.box(.04,.12,.04,0xd8c070,0,-.16,0));k.children.forEach(m=>m.castShadow=false);K.at(i*.03,()=>fly(K,k,h.clone(),p.clone().add(K.V(0,.1,0)),.24,.4,()=>K.dust(p,1,.12)))})});
 const lines=K.group();K.at(.85,()=>{for(let i=0;i<5;i++){const a=pts[i],b=pts[(i+2)%5];const l=fxBox(K,.05,.012,a.distanceTo(b),0xb8f070,.9);l.position.copy(a).lerp(b,.5).setY(.09);l.lookAt(b.clone().setY(.09));lines.add(l)}
  const rg=new K.T.Mesh(new K.T.RingGeometry(.82,.9,40),K.BM(0xf0e060,.9));rg.rotation.x=-Math.PI/2;rg.position.copy(me.pos).setY(.085);lines.add(rg);K.add(lines,(e)=>{const o=e.t<.1?e.t/.1:Math.max(0,1-(e.t-.55)/.25);lines.children.forEach(m=>m.material.opacity=.9*o);return e.t<.8});heal(K,K.chest(me),14,0xc8f080);K.flatRing(me.pos.clone().setY(.1),0xc8f080,1,.3,.5)});
 K.at(1.0,()=>{n.pose={aR:-2.6,aRz:.3,aRf:-.2}});K.at(1.0,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.b.panda.rotation.z=Math.sin(e.t*16)*.3;n.b.panda.position.y=.7+Math.abs(Math.sin(e.t*12))*.05;return e.t<.4}));
 S3.ex(K,n,me,1.35,'leap',{h:3.2,dist:6.5,spin:1});return 0};
// Olivier Mira Armstrong (Brotherhood: the Northern Wall of Briggs, a lightning-fast sabre): she strides in, draws
// her sabre and in one lunge pierces the enemy's guard; its shield breaks apart like ice; she flicks the blade clean
MV.olivier=(K,me,foe)=>{const f=fwd(K,me),r=K.V(1,0,0),spot=me.pos.clone().addScaledVector(r,.9).addScaledVector(f,.3),ent=spot.clone().add(K.V(2.4,0,0));const n=spawn(K,'olivier',ent,K.toward(me));enterRun(K,n,ent,spot,0,.36);
 K.at(.38,()=>{face(n,foe.pos);n.rate=22;n.pose={aR:-.3,aRz:-.9,aRf:-.6,aL:-.3,aLz:.2,twist:-.3}});K.at(.5,()=>{n.b.saber.visible=true;n.pose={aR:-1.0,aRz:.7,aRf:-.4,twist:.2}});
 const hit=spotBy(K,me,foe,1.25,.15);K.at(.62,()=>{n.rate=40;n.pose={aR:-1.57,aRz:0,aRf:0,aL:.4,lean:.4,crouch:.25,lL:-.7,lR:.4};const a=n.o.position.clone();K.add(K.group(),(e)=>{n.o.position.lerpVectors(a,hit,ease(clamp01(e.t/.12)));return e.t<.12})});
 K.at(.75,()=>{K.impact(.08,1.6);K.knock(foe,.5,0);const c=K.chest(foe);for(let i=0;i<14;i++){const s=fxBox(K,.1,.1,.02,0xbfe4ff,.85);s.position.copy(c).add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.8,(Math.random()-.5)*.4));const v=K.V((Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3);
   K.add(s,(e,dt)=>{v.y-=6*dt;s.position.addScaledVector(v,dt);s.rotation.x+=.3;s.rotation.y+=.2;s.material.opacity=.85*(1-e.t/.5);return e.t<.5})}K.ring(c,0xbfe4ff,1.1,.25,.6)});
 K.at(1.0,()=>{n.rate=18;n.pose={aR:-.6,aRz:.5,aRf:-.2,aL:-.2}});K.at(1.25,()=>{n.b.saber.visible=false;n.pose=Object.assign({},REST)});S3.ex(K,n,me,1.3,'walk',{pre:'nod',speed:4.3,legs:1,rate:9});return .75};

Object.assign(S3.meta,{circle:{d:0,len:2.0},spikes:{k:'big',d:1.13,len:2.3},alch_cannon:{k:'big',d:1.62,len:2.4},automail:{d:.62,len:1.3},alchemy_lance:{d:1.08,len:1.5},alphonse:{d:1.03,len:2.0},
 stone:{d:0,len:1.4},exchange:{d:0,len:1.6},watch:{d:0,len:1.4},riza:{d:.68,len:1.6},armstrong:{d:1.2,len:2.0},flame_snap:{k:'big',d:.73,len:1.8},ignition_gloves:{d:1.19,len:1.9},mustang:{k:'big',d:.88,len:1.9},
 ling:{d:.5,len:1.7},izumi:{d:0,len:2.0},winry:{d:0,len:1.8},gate_truth:{k:'big',d:0,len:2.3},mirror_trans:{d:0,len:1.6},may_chang:{d:0,len:1.7},olivier:{d:.75,len:1.7}});
// win pose: Ed punches his right fist up into the air, left hand on his hip, grinning up at it
S3.wins=S3.wins||{};S3.wins.edward=(K,me)=>{K.pose(me,{aR:-2.9,aRz:-.15,aRf:-.3,aL:-.4,aLz:-.9,aLf:-1.6,look:.25,lean:-.05})};
S3.ed={edBuild,soldier,zap,tcircle,rise,stoneBox,fly,fwd,palm};
})();
