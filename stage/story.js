// Story-arc enemies on the pixel stage (the owner 12-12: "some of the fights are still not animated, I just fought Cell Jr"):
// the first fight of each hero's story arc. Each group gets its own figures, a move for every card, its home ground and
// its own KO finisher.
//
// The Cell Juniors (DBZ, the Cell Games): seven small copies of Perfect Cell, about a quarter of his size, coloured BLUE
// where Cell is green and without his stinger. Pale face, neck and belly, purple cheek stripes, magenta eyes, the
// two-pointed head crest, spotted shoulder and thigh plates, black ribbed sides and shins, folded wings on the back.
// In the anime they swarm the Z Fighters, beating them in turns while laughing, fire ki blasts, and heal.
// Zarbon and Dodoria (DBZ, Namek): Zarbon has pale blue skin, a long dark green braid, a gold tiara and round gold
// earrings, white armour with a cape; his monster form is bulky with a lumpy, toad-like face. Dodoria is round and
// pink with red spikes on his head and arms; he fires a red blast from his mouth. Both wear scouters.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.fx||!S3.tj||!S3.dk||!S3.ed||!S3.sai||!S3.jw||!S3.dn)return;const F=S3.figs,MV=S3.moves,G=S3.grounds,FIN=S3.finish=S3.finish||{};
const {clamp01,ease,kiBall,beam,aimAt}=S3.fx;const {swing,spray,fxBox,spawn,enterRun,face}=S3.tj;const {fwd}=S3.ed;const {REST}=S3.dk;const {person,healGlow,sparkle}=S3.sai;const {glowBox}=S3.jw;const {beside}=S3.dn;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
const side=(K,me)=>{const f=fwd(K,me);return K.V(f.z,0,-f.x)};
// an ellipsoid (rounded body part): radius r scaled by sx,sy,sz
const egg=(K,r,c,x,y,z,sx=1,sy=1,sz=1,det=1)=>{const m=K.ball(r,c,x,y,z,det);m.scale.set(sx,sy,sz);m.receiveShadow=false;return m};
// a flat oval patch laid on a surface (spots, markings): always >= 1 cm proud of what is under it
const patch=(K,w,h,c,x,y,z,ry=0,rx=0)=>{const m=K.ball(.5,c,x,y,z,1);m.scale.set(w,h,.012);m.rotation.set(rx,ry,0);m.castShadow=false;m.receiveShadow=false;return m};
// a short ki blast: a glowing ball from p to q, then a burst
function kiShot(K,p,q,col=0xfff2a0,core=0xffffff,r=.09,d=.22,onHit){const b=kiBall(K,r,col,core);b.position.copy(p);K.add(b,(e)=>{const u=clamp01(e.t/d);b.position.lerpVectors(p,q,u);if(Math.random()<.7){const t=glowBox(K,r*1.1,r*1.1,r*1.1,col,b.position.x,b.position.y,b.position.z,.5);t.castShadow=false;K.add(t,(e2)=>{t.material.opacity=.5*(1-e2.t/.15);t.scale.setScalar(1-e2.t*3);return e2.t<.15})}
  if(u>=1){const x=glowBox(K,r*2,r*2,r*2,col,q.x,q.y,q.z,.85);x.castShadow=false;K.add(x,(e2)=>{x.scale.setScalar(1+e2.t*9);x.material.opacity=.85*(1-e2.t/.22);return e2.t<.22});if(onHit)onHit(q);return false}return true})}

// ================= The Cell Juniors =================
const CB=0x5a9ad8,CB2=0x3f7cc0,CSP=0x1c2c52,CPL=0xeeeaf0,CPL2=0xd8d2de,CPU=0x8a46b4,CBK=0x24242e,CWG=0x2a3f78,CEY=0xc0308a;
function cjBuild(K){const T=K.T,g=K.group(),b={};
 // legs: spotted blue thighs, a round knee, black ribbed shins, pale three-toed feet
 b.legA=.3;b.legB=.28;for(const sd of [-1,1]){const l=K.group();l.position.set(sd*.1,.62,0);g.add(l);l.add(egg(K,.09,CB,0,-.13,0,1,1.7,1),patch(K,.075,.06,CSP,sd*.02,-.1,.089));
  const kn=K.group();kn.position.y=-.3;l.add(kn);kn.add(egg(K,.065,CB2,0,0,.01),K.cyl(.06,.05,.26,CBK,0,-.14,0,8));for(let i=0;i<3;i++)kn.add(K.cyl(.064,.064,.016,0x3a3a48,0,-.07-i*.06,0,8));
  kn.add(egg(K,.07,CPL,0,-.29,.04,1,.55,1.5));b[sd<0?'lL':'lR']=l;b[sd<0?'lLk':'lRk']=kn}
 const body=K.group();body.position.y=.62;g.add(body);b.body=body;
 // torso: a blue chest shell over a pale belly, black ribbed sides, the hip plate
 body.add(egg(K,.17,CB,0,.27,0,1,1.05,.78),egg(K,.12,CPL,0,.16,.06,.95,1.1,.7),egg(K,.13,CBK,0,.08,0,1.05,.6,.85));
 body.add(patch(K,.085,.065,CSP,-.085,.34,.122,-.45),patch(K,.085,.065,CSP,.085,.34,.122,.45));
 // the wings: two dark blue beetle-wing plates folded down the back
 for(const sd of [-1,1]){const w=K.group();w.position.set(sd*.06,.42,-.1);body.add(w);const p=egg(K,.16,CWG,0,-.14,0,.45,1.05,.12);p.rotation.z=sd*.12;w.add(p);w.rotation.x=.18;b[sd<0?'wL':'wR']=w}
 // arms: spotted round shoulders, blue upper arm, black ribbed forearm, pale hand
 for(const sd of [-1,1]){const a=K.group();a.position.set(sd*.2,.4,0);body.add(a);a.add(egg(K,.085,CB,0,0,0,1.1,.95,1.05),patch(K,.065,.055,CSP,sd*.055,.02,.06,sd*.7),K.cyl(.05,.045,.2,CB2,0,-.12,0,8));
  const f=K.group();f.position.y=-.22;a.add(f);f.add(egg(K,.05,CB2,0,0,0),K.cyl(.045,.04,.18,CBK,0,-.1,0,8),egg(K,.05,CPL,0,-.22,.01,.9,1.1,.8));
  b[sd<0?'aL':'aR']=a;b[sd<0?'aLf':'aRf']=f;a.userData.len=.24;f.userData.len=.24}
 // neck and head: pale neck, a pale face, the blue two-pointed crest sweeping back from the brow
 body.add(K.cyl(.045,.055,.12,CPL,0,.5,0,10));const head=K.group();head.position.y=.55;body.add(head);b.head=head;
 head.add(egg(K,.11,CPL,0,.11,.01,.92,1.08,.98));
 for(const sd of [-1,1]){const e=egg(K,.022,0xffffff,sd*.04,.125,.095,1.1,.75,.4);const i=egg(K,.013,CEY,sd*.038,.124,.104,1,1,.3);const br=K.box(.045,.01,.01,CSP,sd*.04,.152,.1);br.rotation.z=sd*-.35;
  const ch=K.box(.012,.05,.008,CPU,sd*.062,.085,.092);ch.rotation.z=sd*.25;head.add(e,i,br,ch)}
 head.add(K.box(.04,.008,.01,0x6a2a6a,0,.055,.104));
 {const cr=K.group();head.add(cr);cr.add(egg(K,.1,CB,0,.18,-.02,1,.55,1.05));for(const sd of [-1,1]){const h=egg(K,.05,CB,sd*.06,.21,-.1,.55,.5,1.6);h.rotation.x=.35;h.rotation.y=sd*.3;cr.add(h);const tip=egg(K,.03,CB2,sd*.075,.24,-.2,.45,.45,1.4);tip.rotation.x=.55;cr.add(tip)}
  b.crest=cr}
 g.userData.b=b;return g}
function cjIdle(f,t,dt){const b=f.b;if(!b||!b.wL)return;const fl=(f.pose.wing||0);b.wL.rotation.z=-fl*1.1+Math.sin(t*3)*.02;b.wR.rotation.z=fl*1.1-Math.sin(t*3)*.02;b.wL.rotation.x=b.wR.rotation.x=.18-fl*.5}
F.celljr={height:1.12,idle:cjIdle,build:K=>cjBuild(K)};F.celljr.rest={};
// a little Cell Jr. runs in, does its part and darts off (the other six of the brood)
function junior(K,me,to,t0,{from}={}){const sd=side(K,me),f=fwd(K,me);const st=from||to.clone().addScaledVector(sd,Math.random()<.5?3:-3).addScaledVector(f,-1.5);const n=spawn(K,'celljr',st,K.toward(me));n.full=true;n.pose={...REST};enterRun(K,n,st,to,t0,.28);return n}
// Cell Jr. Ki Blast: it hops, turns side-on and flicks a yellow ki blast off one palm, laughing as it lands
MV.celljr_beam=(K,me,foe)=>{const o0=me.o;hold(K,me,1.2);
 swing(K,me,[[0,REST],[.15,{crouch:.3,lean:.1,aR:-.4}],[.3,{aR:-1.55,aRz:-.15,aRf:-.05,twist:-.45,lean:-.05,lL:-.4,lR:.3,crouch:.1},'snap'],[.55,{aR:-1.5,aRf:0,twist:-.4}],[.62,{aR:-1.25,aRf:.1,twist:-.1,lean:-.1}],[1.05,REST]],{rate:18});
 K.at(.3,()=>{if(me.o!==o0)return;const p=K.hand(me,'aR');const q=K.chest(foe).add(K.V((Math.random()-.5)*.2,(Math.random()-.5)*.2,0));kiShot(K,p,q,0xffe874,0xffffff,.08,.2,(q)=>{K.impact(.04,1);K.knock(foe,.12,.02);K.dust(q.clone().setY(0),2,.12)})});return .5};
// Cell Jr. Swarm Strike (the card: the brood falling on one fighter): three more juniors dash in round the enemy and
// all four beat on them in turn, a kick, an elbow, a knee, and the last one's double-hand blow drives them down
MV.celljr_kame=(K,me,foe)=>{const o0=me.o;hold(K,me,2.4);const home=me.pos.clone(),f=fwd(K,me),sd=side(K,me);
 const spots=[spotBy(K,me,foe,.62,.5),spotBy(K,me,foe,.62,-.5)].map(p=>p);const C=foe.pos.clone().setY(0);
 const rear=C.clone().addScaledVector(f,.62),l=C.clone().addScaledVector(sd,.62),r=C.clone().addScaledVector(sd,-.62);
 const js=[junior(K,me,rear,.05),junior(K,me,l,.1),junior(K,me,r,.15)];
 // the leader dashes in too
 K.at(.1,()=>{if(me.o!==o0)return;const a=me.pos.clone(),to=spotBy(K,me,foe,.6);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.25);me.pos.lerpVectors(a,to,ease(k));me.vel.set(0,0,0);return k<1})});
 swing(K,me,[[0,REST],[.1,{lean:.35,aR:.5,aL:.5,crouch:.2}],[.45,{lean:.1}],[.55,{lR:-1.9,lean:-.25,aR:-.6,aL:-.9,twist:.3},'snap'],[.85,{lR:-.2}],[1.45,{aR:-2.9,aL:-2.9,aRf:-.4,aLf:-.4,lean:-.2}],[1.62,{aR:-.9,aL:-.9,aRf:0,aLf:0,lean:.45,crouch:.25},'snap'],[2.1,REST]],{rate:18});
 const hits=[[.55,null,'kick'],[.8,0,'elbow'],[1.02,1,'knee'],[1.22,2,'punch'],[1.62,null,'down']];
 for(const [t,ji,kind] of hits)K.at(t,()=>{if(me.o!==o0)return;const n=ji==null?null:js[ji];if(n&&n.o.parent){face(n,foe.pos);n.pose=kind==='elbow'?{aR:-1.6,aRz:.8,aRf:-2.2,twist:.6,lean:.2}:kind==='knee'?{lR:-1.6,lRk:0,lean:-.1,aR:-.8,aL:-.8}:{aR:-1.6,aRf:0,twist:-.5,lean:.25};K.at(.18,()=>{if(n.o.parent)n.pose={...REST}})}
  const c=K.chest(foe);K.impact(kind==='down'?.14:.05,kind==='down'?2.6:1.3);spray(K,c,0x9a1020,kind==='down'?2:1);K.ring(c,0xffffff,.35,.12,.18);
  if(kind==='down'){K.knock(foe,.2,-.05);K.pose(foe,{crouch:.45,lean:.5,aR:-.4,aL:-.4},.7);K.dust(C,6,.25);K.flatRing(K.V(C.x,.04,C.z),0xc8b890,1.1,.35,.4)}else{K.knock(foe,.05,.02);K.pose(foe,{lean:kind==='knee'?.4:-.2,look:.2,crouch:.1},.25)}});
 // the brood laughs and scatters, the leader hops back
 js.forEach((n,i)=>S3.ex(K,n,me,1.85+i*.06,'run'));
 K.at(1.95,()=>{if(me.o!==o0)return;const a=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.35);me.pos.lerpVectors(a,home,ease(k));me.pos.y=Math.sin(k*Math.PI)*.5;me.o.position.y=me.pos.y;me.vel.set(0,0,0);if(k>=1)me.pos.y=0;return k<1})});
 return .55};
// Cell Jr. Brood (heal): it hunches, its wings flare open, and the cuts on it close: pale-blue light runs over its body
// from the feet up while it laughs; a second junior drops in beside it to guard it
MV.celljr_regen=(K,me,foe)=>{const o0=me.o;hold(K,me,1.8);
 swing(K,me,[[0,REST],[.2,{crouch:.35,lean:.35,aR:-.3,aRz:-.5,aL:-.3,aLz:.5,wing:.2,look:.2}],[.55,{crouch:.2,lean:-.15,aR:-.6,aRz:-.9,aL:-.6,aLz:.9,wing:1,look:-.2},'io'],[1.3,{crouch:.05,lean:-.1,wing:.9,aRz:-.7,aLz:.7}],[1.75,{...REST,wing:0}]],{rate:12});
 healGlow(K,me,0x9ad8ff,1.1,1.0,.3);K.at(.3,()=>{if(me.o!==o0)return;sparkle(K,K.chest(me),0xc8ecff,10,.45,.7)});
 const n=junior(K,me,beside(K,me,foe,.75),.25);K.at(.6,()=>{if(n.o.parent){face(n,foe.pos);n.pose={aR:-1.5,aRz:-.3,aL:-1.5,aLz:.3,crouch:.2,lean:.15}}});S3.ex(K,n,me,1.6,'run');
 return .6};
// KO finisher (the juniors win): the whole brood of seven surrounds the hero and bats them back and forth through the
// air between them, laughing, until the last one spikes them into the ground with both fists and they all pile on in a
// ring of ki blasts that leaves a crater (DBZ Cell Games, the juniors toying with the Z Fighters)
FIN.celljr=(K,me,foe)=>{const f=fwd(K,me),sd=side(K,me),C=foe.pos.clone().setY(0);me.flags.hold=K.now()+6.5;foe.flags.fin=1;const js=[];const ck=S3.finKit&&S3.finKit.camZoom;if(ck)ck(K,.1,.8,.6,1);
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const to=C.clone().addScaledVector(f,Math.cos(a)*1.7).addScaledVector(sd,Math.sin(a)*1.7);js.push(junior(K,me,to,.05+i*.05))}
 K.at(.1,()=>{const a=me.pos.clone(),to=C.clone().addScaledVector(f,-1.7);K.add(K.group(),(e)=>{const k=clamp01(e.t/.3);me.pos.lerpVectors(a,to,ease(k));me.vel.set(0,0,0);return k<1})});
 // the juggle: the hero is knocked up and passed round the ring, each junior leaping to meet them
 const ring=[me,...js];const path=[];for(let i=0;i<6;i++)path.push(ring[(i*2)%ring.length]);
 let P=K.chest(foe);foe.flags.gone=1;
 K.at(.55,()=>{K.pose(foe,{aR:-.6,aRz:.9,aL:-.6,aLz:-.9,lean:-.4,lL:-.5,lR:.4},.4);K.impact(.08,2)});
 path.forEach((n,i)=>{const t0=.55+i*.42;K.at(t0,()=>{if(!n.o||!n.o.parent&&n!==me)return;const q=n===me?me.pos.clone():n.o.position.clone();const hit=q.clone().lerp(C,.45).add(K.V(0,2.1+Math.sin(i)*.3,0));
   // the junior leaps to the meeting point and strikes (a kick or a punch), the hero tumbles on to the next
   const a=q.clone();const stand=hit.clone().setY(0).addScaledVector(q.clone().sub(hit).setY(0).normalize(),.55);const up=K.group();K.add(up,(e)=>{const k=clamp01(e.t/.2);const p=a.clone().lerp(stand,k);const y=Math.sin(k*Math.PI*.5)*(hit.y-.6);if(n===me){me.pos.set(p.x,y,p.z);me.o.position.y=y;me.vel.set(0,0,0)}else{n.o.position.set(p.x,y,p.z)}return e.t<.38});
   K.at(.2,()=>{K.impact(.06,1.6);K.ring(hit,0xffffff,.4,.12,.2);spray(K,hit,0x9a1020,1);if(n!==me){face(n,hit);n.pose=i%2?{lR:-1.9,lean:-.3,aR:-.5,aL:-.8}:{aR:-1.7,aRf:0,twist:-.5,lean:.3}}else K.pose(me,i%2?{lR:-1.9,lean:-.3}:{aR:-1.7,aRf:0,twist:-.5},.25)});
   K.at(.4,()=>{if(n===me){const p=me.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.2);me.pos.y=(1-k)*p.y;me.o.position.y=me.pos.y;return k<1})}else{const p=n.o.position.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.2);n.o.position.y=(1-k)*p.y;return k<1});n.pose={...REST}}})});
  // the hero's flight between strikes, tumbling
  K.at(t0+.2,()=>{const a=P.clone(),nx=path[i+1]||me;const b=i<path.length-1?(nx===me?me.pos.clone():nx.o.position.clone()).lerp(C,.45).add(K.V(0,2.1+Math.sin(i+1)*.3,0)):C.clone().add(K.V(0,2.6,0));
   K.add(K.group(),(e)=>{const k=clamp01(e.t/.42);P=a.clone().lerp(b,k);P.y+=Math.sin(k*Math.PI)*.35;foe.pos.copy(P).sub(K.V(0,(foe.h||1.8)*.55,0));foe.o.position.copy(foe.pos);foe.o.rotation.x+=.12;foe.o.rotation.z+=.04;return k<1})})});
 // the spike: the leader leaps over the hero and brings both fists down; the hero hits the ground in a crater and the
 // brood fires a ring of ki blasts into it
 const tS=.55+path.length*.42+.1;
 K.at(tS,()=>{const a=me.pos.clone(),top=C.clone().add(K.V(0,2.6,0));K.pose(me,{aR:-2.9,aL:-2.9,aRf:-.5,aLf:-.5,lean:-.3,lL:-.8,lR:-.6},.15);K.add(K.group(),(e)=>{const k=clamp01(e.t/.25);me.pos.lerpVectors(a,top,ease(k));me.o.position.y=me.pos.y;me.vel.set(0,0,0);return k<1})});
 K.at(tS+.3,()=>{K.pose(me,{aR:-.8,aL:-.8,aRf:0,aLf:0,lean:.6,crouch:.2},.1);K.impact(.16,3);const a=foe.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.18);foe.pos.lerpVectors(a,C,k);foe.o.position.copy(foe.pos);foe.o.rotation.x=-Math.PI/2*k;foe.o.rotation.z=0;return k<1});
  K.at(.18,()=>{const S=S3.fin||{};K.flatRing(K.V(C.x,.04,C.z),0xd8c8a0,1.8,.5,.5);K.dust(C,14,.4,0x9a8a70,1.4);if(S.crater)S.crater(K,C,1.3)});
  const b0=me.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);const p=b0.clone().lerp(C.clone().addScaledVector(f,-1.1),k);me.pos.set(p.x,Math.max(0,b0.y*(1-k)),p.z);me.o.position.y=me.pos.y;me.vel.set(0,0,0);return k<1})});
 K.at(tS+.75,()=>{js.forEach((n,i)=>{if(!n.o.parent)return;face(n,C);n.pose={aR:-1.5,aRf:0,aL:-1.5,aLf:0,lean:.1};K.at(.1+i*.07,()=>{if(!n.o.parent)return;const p=n.b.aRf.localToWorld(K.V(0,-.24,.03));kiShot(K,p,C.clone().add(K.V(0,.2,0)),0xffe874,0xffffff,.07,.2,(q)=>{K.impact(.04,1);K.dust(q.clone().setY(0),2,.15)})})})});
 K.at(tS+1.6,()=>{js.forEach((n,i)=>{if(n.o.parent){n.pose={aR:-2.6,aRz:.3,aL:-2.6,aLz:-.3,lean:-.15};K.at(.25,()=>{if(n.o.parent)n.pose={...REST}})}})});
 return tS+2.2};

// ================= Cell Games arena =================
// the stone ring of the Cell Games: square white tiles, raised, on a flat desert of tan rock and low mesas, the TV crews'
// vans and the cliff the Z Fighters watched from in the distance
G.cellgames=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x8ab4d8);K.fog(0x9ab8d0,44,110);K.sun(0xfff2dc,.82,[-4,10,3]);K.hemi(0xd4dce8,0x5a4c3a,.48);
 const S2=Math.SQRT1_2,W=(u,v)=>[(u+v)*S2,(u-v)*S2];
 const ground=new T.Mesh(new T.PlaneGeometry(320,320),K.M(0xc8a878));ground.rotation.x=-Math.PI/2;ground.position.y=-.02;ground.receiveShadow=true;K.world(ground);
 // the ring: 8 x 8 tiles of white stone (tiles touch: no dotted seams), a step down all round
 // one slab with the tiles painted on (a canvas texture): separate tile blocks alias into dotted seams at pixel scale
 const R=7.2,n=8;{const cv=document.createElement('canvas');cv.width=cv.height=512;const x=cv.getContext('2d'),s=512/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){x.fillStyle=(i+j)%2?'#b9b3a6':'#afa99c';x.fillRect(i*s,j*s,s,s)}
  x.strokeStyle='#8e887b';x.lineWidth=6;for(let i=0;i<=n;i++){x.beginPath();x.moveTo(i*s,0);x.lineTo(i*s,512);x.stroke();x.beginPath();x.moveTo(0,i*s);x.lineTo(512,i*s);x.stroke()}
  const tx=new T.CanvasTexture(cv);tx.magFilter=T.LinearFilter;tx.minFilter=T.LinearMipmapLinearFilter;const top=new T.Mesh(new T.PlaneGeometry(2*R,2*R),new T.MeshToonMaterial({map:tx,gradientMap:S3._st().grad}));top.rotation.x=-Math.PI/2;top.position.y=.061;top.receiveShadow=true;K.world(top);K.world(K.box(2*R,.5,2*R,0xbcb6a8,0,-.19,0))}
 K.world(K.box(2*R+.6,.3,2*R+.6,0xa8a296,0,-.31,0));
 // the corners: low pillars of the same stone
 for(const sx of [-1,1])for(const sz of [-1,1]){K.world(K.box(.5,.7,.5,0xbab4a8,sx*(R+.05),.1,sz*(R+.05)))}
 // desert dressing: rock patches, boulders, sparse dry grass, mesas on the horizon
 const free=(x,z)=>Math.max(Math.abs(x),Math.abs(z))>R+.8;
 {const c=[];for(let i=0;i<180;i++){const u=-10+r()*24,v=(r()-.5)*44,[x,z]=W(u,v);if(!free(x,z))continue;c.push([.6+r()*1.6,.02,.5+r()*1.4,[0xbea070,0xd2b688,0xb8986a][i%3],x,-.01,z])}K.scatter(c)}
 for(let i=0;i<40;i++){const u=-10+r()*22,v=(r()-.5)*40,[x,z]=W(u,v);if(!free(x,z))continue;const sc=.15+r()*.45;const b=new T.Mesh(new T.DodecahedronGeometry(sc,0),K.M([0xa88a64,0x9a7e5a,0xb49470][i%3]));b.position.set(x,sc*.4,z);b.rotation.set(r()*3,r()*3,r()*3);b.castShadow=true;b.receiveShadow=false;K.world(b)}
 const mesa=(x,z,h,w,d)=>{const m=new T.Mesh(new T.CylinderGeometry(w*.8,w,h,7),K.M(0xb08a5e));m.position.set(x,h/2,z);m.scale.z=d/w;m.castShadow=true;m.receiveShadow=false;K.world(m);const cap=new T.Mesh(new T.CylinderGeometry(w*.82,w*.82,.3,7),K.M(0xc49a68));cap.position.set(x,h+.15,z);cap.scale.z=d/w;cap.receiveShadow=false;K.world(cap);for(let k=1;k<3;k++){const s=new T.Mesh(new T.CylinderGeometry(w*(1-k*.07)+.02,w*(1-k*.07)+.02,.12,7),K.M(0x9a7650));s.position.set(x,h*k/3,z);s.scale.z=d/w;s.receiveShadow=false;K.world(s)}};
 for(let i=0;i<22;i++){const u=-14-r()*40,v=(r()-.5)*(60+i*2),[x,z]=W(u,v);mesa(x,z,3+r()*9,2+r()*4,2+r()*4)}
 // the watchers' cliff and the news vans off to one side
 {const [x,z]=W(-9,-12);mesa(x,z,2.2,4,6)}
 for(const [u,v,rot] of [[-8.6,9.5,.4],[-9.4,11.8,1.2]]){const [x,z]=W(u,v);const van=K.group(K.box(1.6,.9,.8,0xf2f0ea,0,.55,0),K.box(.5,.5,.78,0x5a7ab8,.55,.85,0),K.cyl(.14,.14,.82,0x222226,-.5,.14,0,8),K.cyl(.14,.14,.82,0x222226,.5,.14,0,8),K.cyl(.05,.05,.5,0x8a8a90,-.3,1.2,0,6),K.ball(.18,0xe0e0e6,-.3,1.5,0,1));van.children[2].rotation.x=van.children[3].rotation.x=Math.PI/2;van.position.set(x,0,z);van.rotation.y=rot;K.world(van)}};

// MID-1214: the middle of the fight view was bare floor (the arena's dressing sits outside the camera); low detail
// from the show here, kept off the line between the fighters
S3.dress('cellgames',K=>{const T=K.T,r=K.rnd,c=[];
 /* the ring takes the fight: cracked tiles, a few broken and lifted, chips of stone, a scorch where a ki blast hit */
 K.crack(c,-6.0,-1.4,2.6,.5,0x8a8478,.06,.07);K.crack(c,2.2,-1.0,2.2,-2.4,0x8a8478,.05,.07);K.crack(c,-4.2,-5.4,2.4,1.1,0x8a8478,.05,.07);
 for(const [x,z,ry,rx] of [[3.3,-2.4,.2,.12],[-5.6,-3.2,-.3,-.1]]){c.push([1.1,.24,1.1,0xc4beb0,x,.12,z,ry,rx,.08])}
 for(let i=0;i<10;i++){const w=.1+r()*.18;c.push([w,.07,w*.8,[0xd8d2c4,0xc8c2b4][i%2],(i<5?2.7:-6.2)+(r()-.5)*1.4,.1,(i<5?-1.6:-2.4)+(r()-.5)*1.4,r()*3])}
 for(let i=0;i<6;i++){const w=.4+r()*.5;c.push([w,.012,w*.7,[0x6a645a,0x7a7468][i%2],-2.9+(r()-.5)*1.1,.075,-7.1+(r()-.5)*1.1,r()*3])}
 K.scatter(c)});
// ================= Zarbon and Dodoria =================
const ZSK=0x8ec8e0,ZHR=0x1f5a3a,ZHR2=0x2a7048,GOLD=0xe8c040,ZAR=0xf2f0e8,ZAR2=0xd0ccc0,ZBL=0x3a5aa8,ZCP=0xf4f2ec,ZMON=0x5a8a6a,SCG=0x3ad870;
const noTorsoBox=(b,w)=>{for(const m of b.body.children)if(m.isMesh&&m.geometry.type==='BoxGeometry'&&Math.abs(m.geometry.parameters.width-w)<1e-6&&Math.abs(m.geometry.parameters.height-.5)<1e-6)m.visible=false};
function scouter(K,b,sd=1,col=SCG){const s=K.group();s.add(K.box(.03,.1,.12,0xd8d8d0,sd*.15,.16,0),K.box(.05,.05,.02,col,sd*.12,.19,.13));const l=s.children[1];l.material=K.BM(col,.7);b.head.add(s);b.scouter=s;b.scLens=l;return s}
function zarbonBuild(K){const {g,b}=person(K,{top:0x2a3a6a,pants:0x2a3a6a,sleeve:ZSK,cuff:GOLD,hand:ZSK,skin:ZSK,shoe:ZAR,hip:.98,legH:.92,neck:.76,white:0xffffff,eye:0x2a4a2a,brow:ZHR,mouth:0x6a5a7a,mw:.05,bw:.38,bd:.24});
 // white armour: rounded chest plate, short shoulder guards, gold armbands; a white cape off the shoulders
 b.body.add(K.box(.41,.34,.27,ZAR,0,.42,0),K.box(.35,.08,.28,ZAR2,0,.24,0),K.box(.3,.06,.2,ZBL,0,.6,0));for(const sd of [-1,1]){const p=egg(K,.11,ZAR,sd*.23,.58,0,1.1,.55,1.2);b.body.add(p)}
 for(const a of [b.aL,b.aR])a.add(K.cyl(.078,.078,.05,GOLD,0,-.12,0,10));
 b.cape=K.group();b.cape.position.set(0,.62,-.14);b.body.add(b.cape);b.cape.add(K.box(.5,.9,.02,ZCP,0,-.45,0));
 // the face: soft, handsome; a long dark green braid down the back, the gold tiara with a round stone, gold earrings
 b.head.add(K.box(.3,.08,.28,ZHR,0,.3,-.01),K.box(.3,.2,.08,ZHR,0,.2,-.11));for(const sd of [-1,1])b.head.add(K.box(.04,.16,.18,ZHR,sd*.15,.2,-.03));
 b.head.add(K.box(.3,.03,.02,GOLD,0,.27,.135),egg(K,.025,0x3ad0a0,0,.275,.15,1,1,.5));for(const sd of [-1,1])b.head.add(egg(K,.035,GOLD,sd*.155,.07,.0,.4,1,1));
 {const br=K.group();br.position.set(0,.14,-.14);b.head.add(br);let par=br;for(let i=0;i<6;i++){const s=K.group();s.position.y=i?-.11:0;par.add(s);s.add(egg(K,.05-i*.003,i%2?ZHR2:ZHR,0,-.05,0,1,1.3,1));par=s}par.add(K.cyl(.03,.03,.03,GOLD,0,-.1,0,8));b.braid=br}
 scouter(K,b,-1);g.userData.b=b;return g}
// his transformed form: bigger and bulkier, the face swollen into a lumpy, toad-like mask with spines
function zarbonMonster(K,o,b){if(b.zm)return;b.zm=K.group();b.head.add(b.zm);
 b.zm.add(egg(K,.18,ZMON,0,.13,.04,1.05,.95,1));for(const [x,y,z,s] of [[-.08,.06,.15,.04],[.08,.06,.15,.04],[-.11,.15,.13,.035],[.11,.15,.13,.035],[0,.02,.17,.035]])b.zm.add(egg(K,s,0x4a7a5a,x,y,z,1,.8,.6));
 for(const sd of [-1,1]){b.zm.add(egg(K,.022,0xf0e060,sd*.06,.17,.17,1.2,.7,.4),K.box(.08,.014,.012,0x1a2a1a,sd*.06,.2,.17));const sp=K.cone(.03,.12,0x6a9a7a,sd*.16,.2,.0);sp.rotation.z=-sd*1.1;b.zm.add(sp)}
 b.zm.add(K.box(.12,.03,.02,0x3a1a2a,0,.04,.185));b.zm.visible=false}
function dodoriaBuild(K){const PK=0xe87aa0,PK2=0xc85a82,SPK=0xd05a8a;const {g,b}=person(K,{top:0x3a2a4a,pants:0x3a2a4a,sleeve:PK,cuff:PK,hand:PK,skin:PK,shoe:ZAR,hip:.78,legH:.72,neck:.62,white:0xfff0a0,eye:0x1a1a1a,eh:.03,brow:PK2,mouth:0x5a1a2a,mw:.09,bw:.5,bd:.36});
 // Fully 3D (anime model): one big round body in Frieza Force armour - a navy chest plate with white trim, the gold
 // striped belly panel, huge flared gold shoulder pads with white rims; thick pink arms with spiked forearms and big
 // fists; wide dark purple trousers; white boots with gold rings and gold toe caps; a round spiked head with small
 // pointed ears, a sly face with dark lips, and his scouter
 const NAVY=0x3e4288,NAVY2=0x2c2f66,GOLD=0xd39a44,GOLD2=0xa8732c,WH=0xf2f2f2,PANT=0x30283a,LIP=0x2c2c40;
 const strip=o=>o.children.slice().filter(m=>m.isMesh).forEach(m=>o.remove(m));
 for(const k of ['body','head','aL','aR','aLf','aRf','lL','lR','lLk','lRk','lLft','lRft'])if(b[k])strip(b[k]);
 b.aL.position.x=-.47;b.aR.position.x=.47;b.aL.position.y=b.aR.position.y=.44;b.lL.position.x=-.21;b.lR.position.x=.21;
 const B=b.body;
 // the round belly and chest (pink shows only at the neck), the armour over it
 B.add(K.loft([[-.1,.22,.17],[-.02,.4,.3],[.1,.47,.35],[.26,.46,.35],[.4,.42,.31],[.52,.33,.25],[.6,.2,.17],[.64,.1,.1]],PK,24));B.add(K.loft([[-.14,.2,.16],[-.06,.44,.31],[.06,.47,.34]],PANT,24));
 B.add(K.loft([[.08,.475,.355],[.14,.48,.36],[.28,.47,.36],[.42,.43,.32],[.54,.34,.26],[.6,.24,.19]],NAVY,24,.95));
 B.add(K.loft([[.06,.48,.36],[.11,.49,.37]],WH,24,1,false));
 // belly panel: a gold arch with stripes, white edge; a white line up the middle of the chest plate
 const PNL=[[-.17,.1],[-.17,.24],[-.12,.31],[0,.335],[.12,.31],[.17,.24],[.17,.1]];
 B.add(K.loft([[.11,.17,.04,.345],[.24,.17,.04,.352],[.31,.12,.035,.348],[.335,0,0,.34]],GOLD,14,.5));for(let k=0;k<2;k++)B.add(K.loft([[.15+k*.09,.165,.042,.35],[.19+k*.09,.165,.042,.353]],GOLD2,14,.5));
 B.add(K.loft([[.1,.19,.03,.34],[.24,.19,.03,.347],[.322,.135,.026,.343],[.35,0,0,.334]],WH,14,.5));
 
 // collar: a white ring round the neck opening
 B.add(K.loft([[.585,.2,.17],[.62,.19,.16]],WH,20,1,false));
 // shoulder pads: a broad gold wedge flaring up and out from the neck, ribbed, rimmed in white
 for(const sd of [-1,1]){const P=K.group();P.position.set(sd*.17,.62,-.02);P.rotation.z=sd*(Math.PI/2-.62);P.scale.set(1,1.12,1);B.add(P);
  // rows run out along the pad; x across them is the pad's height seen from the front, z its depth
  const R=[[0,.17,.14],[-.12,.2,.13],[-.28,.18,.11],[-.44,.13,.08],[-.56,.07,.05],[-.62,0,0]];
  P.add(K.loft(R,GOLD,18,.55));const at=y=>{for(let q=0;q<R.length-1;q++){const a=R[q],c=R[q+1];if(y<=a[0]&&y>=c[0]){const t=(a[0]-y)/(a[0]-c[0]);return [a[1]+(c[1]-a[1])*t,a[2]+(c[2]-a[2])*t]}}return [0,0]};
  for(let k=1;k<5;k++){const y=-.12*k,[w,d]=at(y),[w2,d2]=at(y-.045);P.add(K.loft([[y,w*1.02,d*1.03],[y-.045,w2*1.02,d2*1.03]],GOLD2,18,.55,false))}
  // the white rim: a slightly bigger, thinner white pad behind the gold one, showing round its edge
  P.add(K.loft(R.map(([y,w,d])=>[y-.01,w+.018,Math.max(0,d-.035)]),WH,18,.55))}
 // head: round and pink, small pointed ears, spikes, white eyes, a broad dark-lipped mouth
 const H=b.head;b.head.position.y-=.06;H.add(K.ell(.18,.2,.18,PK,0,.13,.03));H.add(K.ell(.17,.09,.14,PK,0,.02,.06));
 for(const sd of [-1,1]){const e=K.cone(.035,.1,PK,sd*.17,.18,.0,6);e.rotation.z=-sd*1.1;H.add(e);H.add(K.ell(.042,.026,.015,0xfffbe8,sd*.07,.17,.192),K.ell(.02,.022,.01,0x1a1a1a,sd*.062,.17,.203));H.add(K.ell(.045,.018,.012,PK2,sd*.07,.2,.19))}
 H.add(K.ell(.09,.022,.02,LIP,0,.05,.205),K.ell(.03,.025,.025,PK2,0,.11,.21));
 for(const [x,y,z,rx,rz] of [[0,.33,.02,0,0],[-.1,.3,.02,0,.5],[.1,.3,.02,0,-.5],[-.06,.27,-.1,-.6,.3],[.06,.27,-.1,-.6,-.3],[0,.22,-.15,-1.1,0],[-.15,.2,-.05,-.4,.9],[.15,.2,-.05,-.4,-.9],[0,.3,.12,.5,0]]){const c=K.cone(.038,.08,SPK,x,y,z,6);c.rotation.set(rx,0,rz);H.add(c)}
 // arms: thick pink upper arms; spiked forearms; big round fists
 for(const sd of [-1,1]){const a=b[sd<0?'aL':'aR'],f=b[sd<0?'aLf':'aRf'];a.add(K.loft([[-.02,.1,.1],[-.08,.13,.13],[-.2,.12,.12],[-.3,.1,.1]],PK,16));
  f.add(K.loft([[.02,.1,.1],[-.1,.12,.12],[-.22,.1,.1]],PK,16),K.ell(.1,.09,.1,PK,0,-.29,.02),K.ell(.05,.03,.04,PK2,0,-.27,.1));for(let k=0;k<3;k++){const c=K.cone(.035,.08,SPK,sd*.11,-.04-k*.07,-.02,6);c.rotation.z=-sd*1.3;f.add(c)}}
 // legs: wide dark trousers, white boots with a gold ring and gold toe caps
 for(const sd of [-1,1]){const l=b[sd<0?'lL':'lR'],k=b[sd<0?'lLk':'lRk'],ft=b[sd<0?'lLft':'lRft'];if(k)k.position.x+=sd*.07;if(ft)ft.position.x+=sd*.03;
  l.add(K.loft([[.06,.2,.19,0,0],[-.08,.23,.21,0,sd*.02],[-.22,.19,.19,0,sd*.045],[-.36,.14,.15,0,sd*.07]],PANT,16));
  if(k){k.add(K.loft([[.02,.15,.16],[-.12,.13,.14],[-.2,.12,.13]],PANT,16),K.loft([[-.18,.14,.15],[-.36,.13,.14]],WH,16),K.loft([[-.23,.145,.155],[-.28,.145,.155]],GOLD,16))}
  if(ft){ft.add(K.ell(.13,.07,.17,WH,0,-.02,.05),K.ell(.11,.06,.09,GOLD,0,-.01,.15))}}
 scouter(K,b,1,0xe84a4a);g.scale.setScalar(1.05);g.userData.b=b;return g}
F.zarbon={height:1.95,build:K=>{const g=zarbonBuild(K);zarbonMonster(K,g,g.userData.b);return g}};
F.dodoria={height:1.9,build:K=>dodoriaBuild(K)};
// Zarbon's Monster Form: he lets the transformation take him, the body swells and the face turns monstrous, then he
// charges and drives a huge right into the enemy, and his face settles back
MV.zd_monster=(K,me,foe)=>{const o0=me.o;hold(K,me,2.2);const b=me.b,home=me.pos.clone();
 swing(K,me,[[0,REST],[.2,{crouch:.3,lean:.35,aR:-.4,aRz:-.6,aL:-.4,aLz:.6,look:.3}],[.6,{crouch:.15,lean:-.2,aR:-.9,aRz:-1.1,aL:-.9,aLz:1.1,look:-.25},'io'],[.85,{lean:.4,aR:.6,aL:-.6,crouch:.2}],[1.05,{lean:.45,aR:-1.65,aRf:0,twist:-.6,aL:.3,lL:.3,lR:-.5},'snap'],[1.45,{lean:.2,aR:-1.4,twist:-.3}],[2.0,REST]],{rate:14});
 K.at(.4,()=>{if(me.o!==o0)return;if(b.zm){b.zm.visible=true}const s0=me.o.scale.x;K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.3);me.o.scale.setScalar(s0*(1+.14*ease(k)));return k<1});K.impact(.06,1.4);K.dust(me.pos,6,.25)});
 K.at(.85,()=>{if(me.o!==o0)return;const a=me.pos.clone(),to=spotBy(K,me,foe,.85);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.2);me.pos.lerpVectors(a,to,ease(k));me.vel.set(0,0,0);return k<1})});
 K.at(1.05,()=>{if(me.o!==o0)return;const c=K.chest(foe);K.impact(.14,2.8);K.ring(c,0xffffff,.5,.16,.24);spray(K,c,0x9a1020,2);K.knock(foe,1.1,.25);K.pose(foe,{lean:-.5,look:.4,aR:.4,aL:.4},.5)});
 K.at(1.55,()=>{if(me.o!==o0)return;const a=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.35);me.pos.lerpVectors(a,home,ease(k));me.vel.set(0,0,0);return k<1})});
 K.at(1.75,()=>{if(me.o!==o0)return;const s1=me.o.scale.x;K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.3);me.o.scale.setScalar(s1/(1+.14*ease(k))*(1+.14*0));if(k>=1&&b.zm)b.zm.visible=false;return k<1})});
 return 1.05};
// Frieza's Orders: a call comes over the scouter; Zarbon touches it, listens, smirks and gives the order, his hand cutting
// forward (his allies' weapons speed up)
MV.zd_orders=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const b=me.b;
 swing(K,me,[[0,REST],[.2,{aL:-2.5,aLz:.7,aLf:-2.2,look:.1}],[.9,{aL:-2.5,aLz:.7,aLf:-2.2,look:-.05,lean:-.05}],[1.05,{aL:-1.4,aLf:0,aLz:.1,lean:.1},'snap'],[1.5,REST]],{rate:14});
 K.at(.25,()=>{if(me.o!==o0||!b.scLens)return;const l=b.scLens;K.add(K.group(),(e)=>{l.material.opacity=.5+.4*(Math.sin(e.t*30)>0?1:0)*Math.max(0,1-e.t/.6);return e.t<.7})});
 K.at(1.05,()=>{if(me.o!==o0)return;const p=K.hand(me,'aL');for(let i=0;i<4;i++){const s=fxBox(K,.03,.03,.5,0xe8e0ff,.6);s.castShadow=false;s.position.copy(p).add(K.V(0,(i-1.5)*.08,0));s.lookAt(K.chest(foe));K.add(s,(e,dt)=>{s.translateZ(dt*6);s.material.opacity=.6*(1-e.t/.25);return e.t<.25})}});return .3};
// Dodoria's Mouth Blast: Dodoria barges in beside Zarbon, plants his feet, throws his head back and fires a red blast
// from his mouth that bursts on the enemy and leaves them burning, then lumbers off
MV.zd_blast=(K,me,foe)=>{const o0=me.o;hold(K,me,1.9);const to=beside(K,me,foe,.95),sd=side(K,me),from=to.clone().addScaledVector(sd,me.pos.x*sd.x+me.pos.z*sd.z>=0?2.4:-2.4);
 const n=spawn(K,'dodoria',from,K.toward(me));n.full=true;n.pose={...REST};enterRun(K,n,from,to,.05,.4);
 swing(K,me,[[0,REST],[.3,{aR:-.4,aRz:-.3,look:.15,lean:-.05}],[1.5,REST]],{rate:10});
 K.at(.5,()=>{if(!n.o.parent)return;face(n,foe.pos);n.pose={crouch:.25,lean:-.3,look:.35,aR:-.5,aRz:-.7,aL:-.5,aLz:.7}});
 K.at(.8,()=>{if(!n.o.parent)return;n.pose={crouch:.15,lean:.25,look:-.15,aR:-.3,aRz:-.9,aL:-.3,aLz:.9};n.o.updateMatrixWorld(true);const p=n.b.head.localToWorld(K.V(0,.07,.2)),q=K.chest(foe);
  const bm=beam(K,.09,0xe8304a,0xffd0d0);aimAt(bm,p,q);const L=p.distanceTo(q);K.add(bm,(e)=>{bm.setLen(Math.min(L,e.t*30));bm.setR(e.t<.35?1:Math.max(.01,1-(e.t-.35)/.15));return e.t<.5});
  K.at(L/30,()=>{K.impact(.1,2);K.ring(q,0xff6a5a,.5,.16,.3);K.knock(foe,.35,.06);for(let i=0;i<8;i++){const s=fxBox(K,.08,.12,.08,i%2?0xff8a3a:0xffc860,.85);s.castShadow=false;s.position.copy(q).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.5,0));K.add(s,(e,dt)=>{s.position.y+=dt*.7;s.scale.y=1+e.t*2;s.material.opacity=.85*(1-e.t/.5);return e.t<.5})}})});
 K.at(1.3,()=>{if(n.o.parent)n.pose={...REST}});S3.ex(K,n,me,1.45,'run');return .82};
// Scouter Lock-On: Zarbon taps the scouter; its lens lights and a green reticle closes in round the enemy and locks
// with a ring, the numbers reading their power (shown as bars, no text); the enemy is pinned under its gaze (Slow)
MV.zd_scouter=(K,me,foe)=>{const o0=me.o;hold(K,me,1.5);const b=me.b;
 swing(K,me,[[0,REST],[.2,{aL:-2.5,aLz:.7,aLf:-2.2,look:.05}],[1.1,{aL:-2.5,aLz:.7,aLf:-2.2}],[1.45,REST]],{rate:14});
 K.at(.3,()=>{if(me.o!==o0)return;const c=K.chest(foe);const T=K.T;
  for(let i=0;i<2;i++){const rg=new T.Mesh(new T.TorusGeometry(.5-i*.15,.015,4,32),K.BM(SCG,.8));rg.castShadow=false;K.add(rg,(e)=>{const k=clamp01(e.t/.45);rg.position.copy(K.chest(foe));rg.quaternion.copy(ST3().cam.quaternion);rg.scale.setScalar(1.8-.8*ease(k));rg.rotation.z+=i?-.05:.05;rg.material.opacity=.8*(e.t<.9?1:1-(e.t-.9)/.3);return e.t<1.2})}
  for(let i=0;i<4;i++){const bar=fxBox(K,.04,.04+i*.03,.02,SCG,.8);bar.castShadow=false;K.add(bar,(e)=>{const s=ST3(),c=K.chest(foe);bar.position.copy(c).addScaledVector(s.camRight,.55+i*.06).addScaledVector(s.camUp,.15+i*.015);bar.quaternion.copy(s.cam.quaternion);bar.material.opacity=e.t<.45+i*.08?0:.8*(e.t<1?1:1-(e.t-1)/.2);return e.t<1.2})}
  if(b.scLens){const l=b.scLens;K.add(K.group(),(e)=>{l.material.opacity=.6+.35*Math.max(0,Math.sin(e.t*20));return e.t<1})}});
 K.at(.75,()=>{if(me.o!==o0)return;K.pose(foe,{crouch:.12,lean:.15,look:.1},.6);K.ring(K.chest(foe),SCG,.55,.1,.3)});return .75};
const ST3=()=>S3._st();
// KO finisher (Zarbon and Dodoria win): Zarbon transforms, grabs the hero in a bear hug and crushes them, lifts and
// slams them face-down, then Dodoria finishes it with his mouth blast from point blank; the scouter beeps the power
// reading down to nothing (Namek: Zarbon crushing Vegeta, Dodoria's ambush)
FIN.zarbon=(K,me,foe)=>{const b=me.b,f=fwd(K,me),sd=side(K,me),C=foe.pos.clone().setY(0);me.flags.hold=K.now()+6;foe.flags.fin=1;
 K.pose(me,{crouch:.3,lean:.35,aR:-.6,aRz:-.8,aL:-.6,aLz:.8,look:.3},.4);
 K.at(.35,()=>{if(b.zm)b.zm.visible=true;const s0=me.o.scale.x;K.add(K.group(),(e)=>{const k=clamp01(e.t/.35);me.o.scale.setScalar(s0*(1+.16*ease(k)));return k<1});K.impact(.08,1.6);K.dust(me.pos,8,.3)});
 K.at(.8,()=>{const a=me.pos.clone(),to=C.clone().addScaledVector(f,-.55);K.add(K.group(),(e)=>{const k=clamp01(e.t/.22);me.pos.lerpVectors(a,to,ease(k));me.vel.set(0,0,0);return k<1})});
 // the bear hug: both arms round the hero's chest, squeezing; the hero arches back, arms pinned
 K.at(1.05,()=>{K.pose(me,{aR:-1.5,aRz:.85,aRf:-1.0,aL:-1.5,aLz:-.85,aLf:-1.0,lean:.1,crouch:.1},.12);K.pose(foe,{lean:-.45,look:.5,aR:-.25,aRz:.15,aL:-.25,aLz:-.15},.2);K.flag(foe,'hold',2);K.impact(.08,1.6)});
 for(const t of [1.4,1.75,2.1])K.at(t,()=>{K.impact(.05,1.2);K.ring(K.chest(foe),0xffffff,.45,.1,.18);K.pose(me,{aRz:1.0,aLz:-1.0,crouch:.15},.08);K.at(.15,()=>K.pose(me,{aRz:.85,aLz:-.85,crouch:.1},.1))});
 // lift and slam
 K.at(2.4,()=>{foe.flags.gone=1;const a=foe.pos.clone();K.pose(me,{aR:-2.6,aL:-2.6,aRz:.3,aLz:-.3,lean:-.3},.2);K.add(K.group(),(e)=>{const k=clamp01(e.t/.25);foe.pos.copy(a).add(K.V(0,.9*ease(k),0));foe.o.position.copy(foe.pos);return k<1})});
 K.at(2.7,()=>{K.pose(me,{aR:-.6,aL:-.6,aRz:.1,aLz:-.1,lean:.6,crouch:.3},.1);const a=foe.pos.clone(),L=C.clone().addScaledVector(f,.3);K.add(K.group(),(e)=>{const k=clamp01(e.t/.15);foe.pos.lerpVectors(a,L,k);foe.o.position.copy(foe.pos);foe.o.rotation.order='YXZ';foe.o.rotation.x=Math.PI/2*k;return k<1});
  K.at(.15,()=>{K.impact(.16,3);K.dust(L,12,.35,0x9aa880,1.2);K.flatRing(K.V(L.x,.04,L.z),0xb8c8a0,1.4,.4,.5);const S=S3.fin||{};if(S.crater)S.crater(K,L,1)})});
 // Dodoria steps in and fires point blank
 const to=C.clone().addScaledVector(sd,1.7).addScaledVector(f,-.4),from=to.clone().addScaledVector(sd,2.6);let n={o:{parent:null}};K.at(2.75,()=>{n=spawn(K,'dodoria',from,K.toward(me));n.full=true;n.pose={...REST};enterRun(K,n,from,to,.02,.45)});
 K.at(3.0,()=>{const a=me.pos.clone(),bk=me.pos.clone().addScaledVector(f,-.9);K.pose(me,{lean:-.1,aR:-.3,aL:-.3,crouch:0},.3);K.add(K.group(),(e)=>{const k=clamp01(e.t/.3);me.pos.lerpVectors(a,bk,ease(k));me.vel.set(0,0,0);return k<1})});
 K.at(3.4,()=>{if(!n.o.parent)return;face(n,foe.pos);n.pose={crouch:.25,lean:-.3,look:.35,aR:-.5,aRz:-.7,aL:-.5,aLz:.7}});
 K.at(3.7,()=>{if(!n.o.parent)return;n.pose={crouch:.15,lean:.45,look:-.4,aR:-.3,aRz:-.9,aL:-.3,aLz:.9};n.o.updateMatrixWorld(true);const p=n.b.head.localToWorld(K.V(0,.07,.2)),q=foe.pos.clone().add(K.V(0,.2,0));const bm=beam(K,.11,0xe8304a,0xffd0d0);aimAt(bm,p,q);const L=p.distanceTo(q);
  K.add(bm,(e)=>{bm.setLen(Math.min(L,e.t*30));bm.setR(e.t<.45?1:Math.max(.01,1-(e.t-.45)/.15));return e.t<.6});K.at(L/30,()=>{K.impact(.16,3.2);K.ring(q,0xff6a5a,.8,.2,.4);K.dust(q.clone().setY(0),10,.3,0x8a7a6a,1);const S=S3.fin||{};if(S.crater)S.crater(K,q.clone().setY(0),1.4);for(let i=0;i<12;i++){const s=fxBox(K,.1,.16,.1,i%2?0xff8a3a:0xffc860,.85);s.castShadow=false;s.position.copy(q).add(K.V((Math.random()-.5)*.6,(Math.random())*.3,(Math.random()-.5)*.6));K.add(s,(e,dt)=>{s.position.y+=dt*.8;s.scale.y=1+e.t*2;s.material.opacity=.85*(1-e.t/.7);return e.t<.7})}})});
 // the scouter reading drains: Zarbon taps it, the bars fall away one by one; he settles back to his normal face
 K.at(4.4,()=>{K.pose(me,{aL:-2.5,aLz:.7,aLf:-2.2,look:.1,lean:-.05},.3);if(n.o.parent)n.pose={aR:-2.4,aRz:.4,aL:-2.4,aLz:-.4,lean:-.2}});
 K.at(4.5,()=>{for(let i=0;i<4;i++){const bar=fxBox(K,.06,.06+i*.04,.02,SCG,.8);bar.castShadow=false;K.add(bar,(e)=>{const s=ST3(),c=foe.pos.clone().add(K.V(0,.5,0));bar.position.copy(c).addScaledVector(s.camRight,.5+i*.08).addScaledVector(s.camUp,.3+i*.02);bar.quaternion.copy(s.cam.quaternion);bar.material.opacity=e.t>.2+(3-i)*.18?0:.8;return e.t<1.2})}});
 K.at(5.2,()=>{const s1=me.o.scale.x;K.add(K.group(),(e)=>{const k=clamp01(e.t/.3);me.o.scale.setScalar(s1*(1-.138*ease(k)));if(k>=1&&b.zm)b.zm.visible=false;return k<1});K.pose(me,{aL:-.3,aLz:.2,aLf:0,look:0,lean:0},.4)});
 return 5.6};

// ================= UMA Autumn's cards (Andy's story fight; the figure is S3.figs.umabeast) =================
// Autumn's leaves: flat five-lobed maple leaves in reds and oranges (a flat five-sided cone, big enough to read at
// pixel scale, never tiny specks)
const LEAF=[0xd8461e,0xe8702a,0xc0302a,0xf09a2a];
function leaf(K,s=.22,c){const m=new K.T.Mesh(new K.T.ConeGeometry(s,s*.25,5),K.BM(c??LEAF[Math.floor(Math.random()*4)],.95));m.scale.y=.25;m.castShadow=false;return m}
const AU=()=>(S3.uma&&S3.uma.AREST)||{};const AUK=o=>({...AU(),...o});
// Maple Storm: it rears up and opens its pincers; a spiral of maple leaves pours off its shell, wheels round the
// enemy and slices through them again and again
MV.autumn_maple=(K,me,foe)=>{const o0=me.o;hold(K,me,2.4);
 swing(K,me,[[0,AU()],[.35,AUK({aR:-2.4,aRz:.9,aL:-2.4,aLz:-.9,look:-.2,lean:-.08})],[1.6,AUK({aR:-2.2,aRz:1.1,aL:-2.2,aLz:-1.1,look:-.1})],[2.1,AU()]],{rate:10});
 K.at(.4,()=>{if(me.o!==o0)return;const src=K.chest(me);for(let i=0;i<34;i++){const l=leaf(K,.32+Math.random()*.12);const a0=Math.random()*6.28,r0=.4+Math.random()*.5,dl=i*.025;l.visible=false;
  K.add(l,(e)=>{const tt=e.t-dl;if(tt<0)return true;l.visible=true;const c=K.chest(foe),k=clamp01(tt/.45);const a=a0+tt*9,r=(1-k)*1.6+r0;const base=src.clone().lerp(c,ease(k));l.position.copy(base).add(K.V(Math.cos(a)*r,Math.sin(a*1.3)*.4,Math.sin(a)*r));l.rotation.set(tt*7,a,tt*5);
   if(tt>1.1){l.material.opacity=Math.max(0,.95*(1-(tt-1.1)/.3))}return tt<1.4})}});
 for(const t of [.85,1.05,1.25,1.45])K.at(t,()=>{if(me.o!==o0)return;const c=K.chest(foe);K.impact(.05,1.2);K.knock(foe,.08,.02);spray(K,c,0x9a1020,1);const s=fxBox(K,.02,.6,.02,0xffd0a0,.9);s.castShadow=false;s.position.copy(c);s.rotation.z=Math.random()*3;K.add(s,(e)=>{s.material.opacity=.9*(1-e.t/.15);return e.t<.15})});
 return .85};
// Autumn Gale: one pincer sweeps flat across; the gust it throws carries a sheet of leaves that slams into the enemy,
// shoves them back and wraps round their legs, weighing them down
MV.autumn_gale=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const f=fwd(K,me);
 swing(K,me,[[0,AU()],[.3,AUK({aL:-1.6,aLz:-1.6,aLf:-.4,twist:.35})],[.6,AUK({aL:-1.3,aLz:.5,aLf:-.2,twist:-.4,lean:.08}),'snap'],[1.6,AU()]],{rate:12});
 K.at(.6,()=>{if(me.o!==o0)return;const p=K.hand(me,'aL'),c=K.chest(foe);const {windCone,streaks}=S3.dk;if(windCone)windCone(K,p,c.clone().sub(p).normalize(),6,0xf8e8d0,6,.3,2);
  for(let i=0;i<22;i++){const l=leaf(K,.32);const off=K.V((Math.random()-.5)*1.2,(Math.random()-.5)*1.2,(Math.random()-.5)*1.2);K.add(l,(e)=>{const k=clamp01(e.t/.35);const fp=foe.pos.clone();const tgt=k<1?p.clone().lerp(c,k).add(off.clone().multiplyScalar(1-k*.5)):fp.clone().add(K.V(Math.cos(e.t*6+i)*.35,.15+(i%5)*.08,Math.sin(e.t*6+i)*.35));l.position.copy(tgt);l.rotation.set(e.t*8,i,e.t*4);if(e.t>1.1)l.material.opacity=Math.max(0,.95*(1-(e.t-1.1)/.4));return e.t<1.5})}
  K.at(.35,()=>{K.impact(.08,1.6);K.knock(foe,.6,.05);K.pose(foe,{lean:-.3,crouch:.2,aR:-.6,aRz:.5,aL:-.6,aLz:-.5},.6)})});
 return .95};
// Harvest Moon: it lifts its skull to the sky and a huge orange full moon rises behind it; in its light the cracks in
// its shell close up and leaves drift down around it, then the moon sinks
MV.autumn_harvest=(K,me,foe)=>{const o0=me.o;hold(K,me,2.6);const T=K.T,s=S3._st();
 swing(K,me,[[0,AU()],[.4,AUK({look:-.5,lean:-.15,aR:-.6,aRz:.6,aL:-.6,aLz:-.6})],[2.1,AUK({look:-.4,lean:-.1})],[2.5,AU()]],{rate:8});
 const moon=new T.Mesh(new T.CircleGeometry(1,28),K.BM(0xffb84a,.0));moon.castShadow=false;moon.renderOrder=-3;moon.material.depthWrite=false;const halo=new T.Mesh(new T.CircleGeometry(1,28),K.BM(0xffd890,0));halo.material.depthWrite=false;halo.renderOrder=-4;moon.add(halo);halo.scale.setScalar(1.35);halo.position.z=-.01;
 K.add(moon,(e)=>{const k=clamp01(e.t/.8),out=clamp01((e.t-2.0)/.5);const base=me.pos.clone().addScaledVector(fwd(K,me),-3);moon.position.copy(base).addScaledVector(s.camRight,3.5).add(K.V(0,(me.h||10)*.35+k*1.5-out*1.5,0));moon.quaternion.copy(s.cam.quaternion);moon.scale.setScalar(2.6);moon.material.opacity=.9*k*(1-out);halo.material.opacity=.25*k*(1-out);return e.t<2.5});
 healGlow(K,me,0xffc070,1.6,1.4,.5);
 for(let i=0;i<14;i++){const l=leaf(K,.36);l.visible=false;const x0=(Math.random()-.5)*4,z0=(Math.random()-.5)*4,dl=.4+Math.random()*1.2;K.add(l,(e)=>{const tt=e.t-dl;if(tt<0)return true;l.visible=true;l.position.copy(me.pos).add(K.V(x0+Math.sin(tt*3)*.4,Math.max(.05,(me.h||10)*.7-tt*2.2),z0));l.rotation.set(Math.sin(tt*4)*.6,tt,Math.cos(tt*3)*.5);if(l.position.y<=.06)l.material.opacity=Math.max(0,.95-(tt-((me.h||10)*.7-.05)/2.2)*2);return tt<5})}
 return .9};
// Falling Leaf: a single great leaf breaks from its shell, sways down through the air and turns edge-on at the last
// moment, slicing the enemy as it passes
MV.autumn_leaf=(K,me,foe)=>{const o0=me.o;hold(K,me,1.4);
 swing(K,me,[[0,AU()],[.2,AUK({look:.15,lean:.05})],[1.2,AU()]],{rate:10});
 const l=leaf(K,.7,0xd8461e);let p0=null;K.add(l,(e)=>{if(!p0)p0=K.chest(me).add(K.V(0,(me.h||10)*.2,0));const c=K.chest(foe),k=clamp01(e.t/.7);const p=p0.clone().lerp(c,ease(k));p.x+=Math.sin(e.t*9)*.5*(1-k);l.position.copy(p);l.rotation.set(k>.8?Math.PI/2:Math.sin(e.t*8)*.6,e.t*3,0);
  if(k>=1){if(!l.userData.hit){l.userData.hit=1;K.impact(.05,1.2);K.knock(foe,.1,.02);spray(K,c,0x9a1020,1);const s=fxBox(K,.02,.7,.02,0xffd0a0,.9);s.castShadow=false;s.position.copy(c);s.rotation.z=.8;K.add(s,(e2)=>{s.material.opacity=.9*(1-e2.t/.15);return e2.t<.15})}
   l.position.y=Math.max(.05,c.y-(e.t-.7)*2.5);l.rotation.x=Math.PI/2;l.material.opacity=Math.max(0,.95*(1-(e.t-1.2)/.4))}return e.t<1.6});
 return .7};

// ================= Queen the Plague (One Piece, Onigashima; Luffy's story fight) =================
// Design (wiki): a huge, round, top-heavy man (thick arms, small legs), tan skin; blond hair in one thick queue braid
// with eight ties and a stinger tuft at the end; blond Fu Manchu moustache drooping to the chest; no brows; small hook
// nose; a fat cigar; sunglasses with blue lenses and grey oval rims held on by black tape crossed in an X on his
// forehead; high-waisted black-and-white striped overalls with gold-clasped suspenders; a stitched scar across the right
// chest; a cyborg LEFT arm (metal rings, bolted plates, a gauge, orange glove); brown ankle boots. His Ancient Zoan form is
// a Brachiosaurus (long neck and tail) that keeps the braid and sunglasses. Moves: Brachio Bomber (launches himself
// skyward as the Brachiosaurus and drops onto the enemy: crater, sparking), Gatling bullets loaded with plague (Excite
// Bullets), the Ice Oni virus (frost crawls over the victim, horns of ice), Black Coffee (laser from his mouth), Bridal
// Grapper (his heated braid claws and grabs).
const QSK=0xc8945e,QSK2=0xa8784a,QBL=0xf0cc4a,QBL2=0xc8a030,QST=0x1e1e24,QWH=0xf2f0ea,QMT=0x8a9098,QMT2=0x5a6068,QOR=0xf08a2a,QDN=0x7a8e4a,QDN2=0xb8c088;
function queenBuild(K){const {g,b}=person(K,{top:QST,pants:QST,sleeve:QSK,cuff:QSK,hand:QSK,skin:QSK,shoe:0x6a4628,hip:.74,legH:.7,neck:.74,white:0xffffff,eye:0x2a2a2a,brow:QSK,mouth:0x5a2a1a,bw:.4,bd:.3});
 noTorsoBox(b,.4);b.head.children.forEach(m=>{if(m.isMesh)m.visible=false});
 // the belly: a barrel of black and white stripes (the overalls), widest at the waist; bare chest on top
 const prof=y=>.4*Math.sqrt(Math.max(.06,1-((y-.22)/.34)**2));
 for(let i=0;i<8;i++){const y0=-.06+i*.07,y1=y0+.07;const c=K.cyl(prof(y1),prof(y0),.07,i%2?QWH:QST,0,(y0+y1)/2,.02,18);c.scale.z=.84;c.receiveShadow=false;b.body.add(c)}
 b.body.add(egg(K,.3,QSK,0,.55,.0,1.12,.55,.82),egg(K,.22,QSK2,0,.62,-.02,1.25,.45,.8));
 // gold-clasped suspenders from the bib to the shoulders, the stitched scar on the right chest
 for(const sd of [-1,1]){const s=K.box(.05,.26,.03,QST,sd*.13,.6,.235);s.rotation.x=-.35;s.rotation.z=-sd*.12;b.body.add(s,egg(K,.03,0xe8c040,sd*.12,.5,.29,1,1,.5))}
 {const sc=K.box(.18,.014,.012,0x6a3a2a,-.12,.6,.25);sc.rotation.z=-.5;sc.rotation.x=-.3;b.body.add(sc);for(let i=0;i<4;i++){const st=K.box(.008,.04,.012,0x6a3a2a,-.18+i*.04,.565+i*.022,.255);st.rotation.z=-.5;st.rotation.x=-.3;b.body.add(st)}}
 // wide, heavy shoulders: the arms hang outside the belly
 for(const [sd,a] of [[-1,b.aL],[1,b.aR]]){a.position.x=sd*.44;a.position.y+=.02;b.body.add(egg(K,.16,sd<0?QMT:QSK,sd*.4,.6,0,1.1,.9,1))}
 // right arm: thick and muscled, bare; left arm: the cyborg arm in metal rings and plates, a gauge, orange glove,
 // a Gatling cluster built into the forearm (it turns out for his bullets)
 b.aR.add(egg(K,.11,QSK,0,-.12,0,1,1.4,1));b.aRf.add(egg(K,.095,QSK,0,-.1,0,1,1.4,1));
 b.aL.add(egg(K,.11,QMT,0,-.12,0,1,1.4,1));for(let i=0;i<3;i++)b.aL.add(K.cyl(.112,.112,.03,QMT2,0,-.04-i*.08,0,12));b.aL.add(egg(K,.035,0xf4f4e8,.0,-.12,.105,1,1,.4),egg(K,.03,QST,0,-.12,.115,.5,.5,.3));
 b.aLf.add(K.cyl(.1,.09,.26,QMT,0,-.11,0,12),K.cyl(.104,.104,.025,QMT2,0,-.03,0,12),K.cyl(.104,.104,.025,QMT2,0,-.17,0,12));
 {const gat=K.group();gat.position.set(0,-.12,.09);b.aLf.add(gat);for(let i=0;i<4;i++){const a=i*Math.PI/2;const br=K.cyl(.018,.018,.24,0x3a3e46,Math.cos(a)*.035,0,Math.sin(a)*.035,6);gat.add(br)}gat.add(K.cyl(.05,.05,.03,QMT2,0,-.1,0,8));gat.rotation.x=0;b.gat=gat}
 {const gl=egg(K,.085,QOR,0,-.27,0,1,1.1,.9);b.aLf.add(gl)}
 // head: a round tan head, small hook nose, no brows, blue sunglasses with grey oval rims, the black tape X
 const H=b.head;H.add(egg(K,.17,QSK,0,.15,0,1,1.08,1),egg(K,.04,QSK2,0,.12,.165,.8,1,.9));
 for(const sd of [-1,1]){H.add(egg(K,.052,QMT,sd*.068,.17,.15,1.15,.82,.35),egg(K,.044,0x3a7ad0,sd*.068,.17,.162,1.15,.8,.3))}H.add(K.box(.04,.012,.02,QMT,0,.18,.17));
 for(const sd of [-1,1]){const t=K.box(.03,.2,.012,0x141418,sd*.0,.27,.135);t.rotation.z=sd*.7;t.rotation.x=-.4;H.add(t)}
 // the fat cigar, a glowing tip; the moustache: two long blond strands from under the nose drooping to the chest
 {const cg=K.cyl(.022,.022,.18,0x6a3a1a,.05,.07,.22,8);cg.rotation.x=Math.PI/2-.2;cg.rotation.z=.3;H.add(cg);const tip=egg(K,.024,0xff7a2a,.075,.08,.31,1,1,.8);tip.material=K.BM(0xff7a2a,1);H.add(tip);b.cigTip=tip}
 b.must=[];for(const sd of [-1,1]){const m=K.group();m.position.set(sd*.045,.095,.17);H.add(m);let par=m;for(let i=0;i<5;i++){const s=K.group();s.position.y=i?-.07:0;s.rotation.z=i?sd*.04:sd*.5;par.add(s);s.add(egg(K,.022-i*.002,i%2?QBL2:QBL,0,-.035,0,1,2,1));par=s}b.must.push(m)}
 H.add(egg(K,.06,QBL,0,.08,.17,1.3,.4,.4));
 // the queue braid: from the crown, out behind, eight dark ties, ending in a stinger tuft
 {const br=K.group();br.position.set(0,.28,-.1);br.rotation.x=-1.0;H.add(br);let par=br;b.braidSeg=[];for(let i=0;i<8;i++){const s=K.group();s.position.y=i?.1:0;s.rotation.x=i?-.12:0;par.add(s);s.add(egg(K,.06-i*.003,i%2?QBL2:QBL,0,.05,0,1,1.25,1),K.cyl(.05-i*.003,.05-i*.003,.02,0x2a2a2e,0,.1,0,10));par=s;b.braidSeg.push(s)}
  const tf=K.cone(.05,.16,QBL,0,.18,0,6);par.add(tf);b.braid=br}
 g.scale.setScalar(1.42);g.userData.b=b;return g}
function queenIdle(K,me,t){const b=me.b;if(!b)return;if(b.braid)b.braid.rotation.x=-1.0+Math.sin(t*1.6)*.06;if(b.braidSeg)b.braidSeg.forEach((s,i)=>{if(i)s.rotation.x=-.12+Math.sin(t*1.6-i*.5)*.05});if(b.must)b.must.forEach((m,i)=>{m.rotation.x=Math.sin(t*1.3+i)*.08});if(b.cigTip)b.cigTip.material.opacity=.75+.25*Math.sin(t*3)}
F.queen={height:2.75,idle:queenIdle,rest:{aRz:.22,aLz:-.22,aRf:-.25,aLf:-.25},build:K=>queenBuild(K)};
// his Brachiosaurus form (a prop that stands in for him while he is transformed): olive body, pale belly, four pillar
// legs, a long neck with his small head on top (sunglasses, the braid), a long tail; a Gatling pair under the jaw
function brachio(K,s=1){const g=K.group();
 g.add(egg(K,.9,QDN,0,1.5,0,1.05,.8,1.6),egg(K,.8,QDN2,0,1.25,.1,.95,.55,1.4));
 g.legs=[];for(const [x,z] of [[-.5,.75],[.5,.75],[-.5,-.75],[.5,-.75]]){const l=K.group();l.position.set(x,1.4,z);g.add(l);l.add(K.cyl(.22,.26,1.4,QDN,0,-.7,0,10),egg(K,.27,QDN,0,-1.36,.06,1,.4,1.15));g.legs.push(l)}
 const nk=K.group();nk.position.set(0,1.9,1.1);g.add(nk);let par=nk;g.neck=[];for(let i=0;i<6;i++){const sg=K.group();sg.position.y=i?.38:0;sg.rotation.x=i?.1:.55;par.add(sg);sg.add(egg(K,.24-i*.02,QDN,0,.2,0,1,1.3,1),egg(K,.18-i*.016,QDN2,0,.2,.06,.9,1.2,.8));par=sg;g.neck.push(sg)}
 const hd=K.group();hd.position.y=.4;hd.rotation.x=1.2;par.add(hd);hd.add(egg(K,.26,QDN,0,.05,.12,.95,.8,1.4));
 for(const sd of [-1,1])hd.add(egg(K,.07,QMT,sd*.15,.12,.22,.5,.8,1.1),egg(K,.06,0x3a7ad0,sd*.17,.12,.22,.4,.7,1));
 {let p2=hd,bs=K.group();bs.position.set(0,.22,-.15);bs.rotation.x=-1.4;hd.add(bs);p2=bs;for(let i=0;i<5;i++){const s=K.group();s.position.y=i?.14:0;s.rotation.x=i?.2:0;p2.add(s);s.add(egg(K,.08,i%2?QBL2:QBL,0,.07,0,1,1.2,1));p2=s}}
 hd.add(K.cyl(.03,.03,.2,0x3a3e46,-.06,-.12,.25,6),K.cyl(.03,.03,.2,0x3a3e46,.06,-.12,.25,6));g.head=hd;
 const tl=K.group();tl.position.set(0,1.5,-1.3);g.add(tl);par=tl;for(let i=0;i<7;i++){const sg=K.group();sg.position.z=i?-.36:0;sg.rotation.x=i?.07:-.25;par.add(sg);sg.add(egg(K,.3*(1-i/8),QDN,0,0,-.18,1,.9,1.3));par=sg}
 g.traverse(m=>{if(m.isMesh)m.castShadow=true});g.scale.setScalar(s);return g}
// swap Queen for the dinosaur and back, with a puff of smoke and a scale-up so the change reads
function toDino(K,me,s=1.05){const d=brachio(K,s*.01);d.position.copy(me.pos);d.rotation.y=me.o.rotation.y;me.o.visible=false;K.dust(me.pos,14,.5,0xd0d0c8,1.6);K.add(d,(e)=>{if(!d.userData.done){const k=clamp01(e.t/.25);d.scale.setScalar(s*(.4+.6*ease(k)))}return !d.userData.gone});return d}
function fromDino(K,me,d){K.dust(d.position.clone().setY(0),14,.5,0xd0d0c8,1.6);d.userData.gone=1;me.o.visible=true}
// Brachio Bomber: Queen turns into the Brachiosaurus, crouches on all four legs, and LAUNCHES himself skyward; the
// huge body drops out of the sky onto the enemy's head: crater, sparks of lightning crackling round the impact
MV.queen_brachio=(K,me,foe)=>{const o0=me.o;hold(K,me,3.2);const home=me.pos.clone(),f=fwd(K,me);let d=null;
 swing(K,me,[[0,REST],[.2,{crouch:.3,lean:.2,aR:-.4,aL:-.4}],[.4,REST]],{rate:12});
 K.at(.3,()=>{if(me.o!==o0)return;d=toDino(K,me);d.userData.done=0});
 K.at(.75,()=>{if(!d)return;d.userData.done=1;const a=home.clone();let T0=null;
  K.add(K.group(),(e)=>{const tgt=foe.pos.clone().setY(0);const crouch=clamp01(e.t/.2)*(1-clamp01((e.t-.2)/.05));const k=clamp01((e.t-.25)/1.0);
   const p=a.clone().lerp(tgt,ease(k));p.y=Math.max(0,Math.sin(Math.PI*k)*7-crouch*.3)+(k>=1?0:0);d.position.copy(p);d.rotation.x=k>0&&k<1?(k<.5?-.25:.35)*Math.sin(Math.PI*k):0;d.scale.y=1.05*(1-crouch*.12);
   return e.t<1.25})});
 K.at(2.0,()=>{if(!d)return;const c=foe.pos.clone().setY(0);K.impact(.22,4);K.dust(c,22,.6,0x8a7a6a,2.2);K.flatRing(K.V(c.x,.04,c.z),0xd8c8a8,2.6,.5,.6);const S=S3.fin||{};if(S.crater)S.crater(K,c,1.6);K.knock(foe,.3,.02);K.pose(foe,{crouch:.55,lean:.5,aR:-2.4,aL:-2.4,look:.4},.8);
  for(let i=0;i<7;i++){const a=i/7*6.28;const z=K.group();z.position.copy(c).add(K.V(Math.cos(a)*1.3,.4+Math.random()*.6,Math.sin(a)*1.3));let pp=K.V(0,0,0);for(let j=0;j<4;j++){const q=K.V((Math.random()-.5)*.5,.25+Math.random()*.2,(Math.random()-.5)*.5);const s=fxBox(K,.04,.04,pp.distanceTo(pp.clone().add(q)),0xfff27a,.95);s.castShadow=false;s.position.copy(pp).addScaledVector(q,.5);s.lookAt(z.localToWorld(pp.clone().add(q)));z.add(s);pp.add(q)}
   K.add(z,(e)=>{z.children.forEach(s=>s.material.opacity=e.t<.3&&Math.sin(e.t*60)>-.3?.95:0);return e.t<.4})}});
 K.at(2.5,()=>{if(!d)return;const a=d.position.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.5);const p=a.clone().lerp(home,ease(k));p.y=Math.sin(Math.PI*k)*1.2;d.position.copy(p);return k<1})});
 K.at(3.05,()=>{if(d&&me.o===o0)fromDino(K,me,d);else if(d)d.userData.gone=1});
 return 2.0};
// Cyborg Arm Blaster: he swings the metal left arm up, the forearm locks out level and fires three heavy blasts in a
// row; each kicks the arm back
MV.queen_arm=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const b=me.b;
 swing(K,me,[[0,REST],[.25,{aL:-1.55,aLz:-.05,aLf:-.05,twist:.3,lean:-.05,look:.05}],[1.2,{aL:-1.55,aLz:-.05,aLf:-.05,twist:.3}],[1.5,REST]],{rate:14});
 [.45,.65,.85].forEach((t,i)=>K.at(t,()=>{if(me.o!==o0)return;const p=K.hand(me,'aL'),q=K.chest(foe).add(K.V(0,(i-1)*.12,0));kiShot(K,p,q,0xff8a3a,0xfff0c0,.12,.16,(qq)=>{K.impact(.06,1.4);K.knock(foe,.18,.03);spray(K,qq,0x9a1020,1)});K.ring(p,0xffd090,.25,.08,.12);K.pose(me,{aL:-1.85,aLf:-.4},.04);K.at(.08,()=>{if(me.o===o0)K.pose(me,{aL:-1.55,aLf:-.05},.06)})}));
 return .6};
// Plague Rounds: the Gatling in his forearm spins up and sprays bullets; each that hits bursts in a sickly green puff,
// the enemy doubles over coughing as the plague takes hold (Poison)
MV.queen_plague=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const b=me.b;
 swing(K,me,[[0,REST],[.25,{aL:-1.5,aLz:.05,aLf:-.1,twist:.2,lean:.05}],[1.4,{aL:-1.45,aLz:-.05,aLf:-.1,twist:.2}],[1.7,REST]],{rate:14});
 K.add(K.group(),(e)=>{if(me.o!==o0||!b.gat)return false;b.gat.rotation.y+=Math.min(1,e.t*2)*.7;return e.t<1.5});
 for(let i=0;i<14;i++)K.at(.4+i*.06,()=>{if(me.o!==o0)return;const p=K.hand(me,'aL'),q=K.chest(foe).add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.4,(Math.random()-.5)*.3));const tr=fxBox(K,.03,.03,.3,0xfff0a0,.95);tr.castShadow=false;
  K.add(tr,(e)=>{const k=clamp01(e.t/.1);tr.position.lerpVectors(p,q,k);tr.lookAt(q);if(k>=1){const pf=egg(K,.08,0x8ac03a,q.x,q.y,q.z);pf.material=K.BM(0x8ac03a,.75);pf.castShadow=false;K.add(pf,(e2,dt)=>{pf.scale.setScalar(1+e2.t*4);pf.position.y+=dt*.4;pf.material.opacity=.75*(1-e2.t/.6);return e2.t<.6});if(i%3===0){K.impact(.03,.8);K.knock(foe,.05,.01)}return false}return true})});
 K.at(1.35,()=>{K.pose(foe,{crouch:.3,lean:.55,look:.4,aR:-1.6,aRz:-.5,aRf:-1.8,aL:-.4,aLz:.3},.7);for(let i=0;i<8;i++){const pf=egg(K,.12,0x7aa83a,0,0,0);pf.material=K.BM(0x7aa83a,.6);pf.castShadow=false;const o=K.V((Math.random()-.5)*.5,0,(Math.random()-.5)*.5),dl=i*.1;pf.visible=false;K.add(pf,(e,dt)=>{const tt=e.t-dl;if(tt<0)return true;pf.visible=true;pf.position.copy(foe.pos).add(o).add(K.V(0,.9+tt*.6,0));pf.scale.setScalar(1+tt*2);pf.material.opacity=.6*(1-tt/.9);return tt<.9})}});
 return .55};
// Ice Oni Virus: a single fat Excite Bullet from the arm; it bursts cold on the enemy, frost crawls up their limbs and
// ice spikes push out of them like oni horns; they stiffen (Slow), then the ice cracks and falls away
MV.queen_iceoni=(K,me,foe)=>{const o0=me.o;hold(K,me,1.7);
 swing(K,me,[[0,REST],[.25,{aL:-1.55,aLf:-.05,twist:.3,look:.05}],[.55,{aL:-1.75,aLf:-.4,twist:.3}],[1.4,REST]],{rate:14});
 K.at(.5,()=>{if(me.o!==o0)return;const p=K.hand(me,'aL'),q=K.chest(foe);const bl=egg(K,.06,0xa8e8ff,p.x,p.y,p.z,1,1,2.2);bl.castShadow=false;K.add(bl,(e)=>{const k=clamp01(e.t/.2);bl.position.lerpVectors(p,K.chest(foe),k);bl.lookAt(K.chest(foe));if(k>=1){hitIce();return false}return true})});
 function hitIce(){K.impact(.07,1.4);const c=K.chest(foe);K.ring(c,0xd8f4ff,.6,.14,.3);K.pose(foe,{crouch:.25,lean:.15,aR:-.5,aRz:-.4,aL:-.5,aLz:.4,look:-.1},.4);
  const ice=K.group();const sh=[];const fh=(foe.h||1.6);for(let i=0;i<12;i++){const y=.1+i*fh*.07,a=i*2.4;const s=K.cone(.08+Math.random()*.04,.3+Math.random()*.18,i%2?0xd8f4ff:0xa8dcf8,Math.cos(a)*.28,y,Math.sin(a)*.28,5);s.rotation.set(Math.sin(a)*.9,0,-Math.cos(a)*.9);s.scale.setScalar(.01);s.castShadow=false;ice.add(s);sh.push([s,i*.05])}
  for(const sd of [-1,1]){const h=K.cone(.05,.25,0xeaf8ff,sd*.1,fh*.95,0,5);h.rotation.z=-sd*.3;h.scale.setScalar(.01);h.castShadow=false;ice.add(h);sh.push([h,.5])}
  K.add(ice,(e)=>{ice.position.copy(foe.pos);ice.rotation.y=foe.o.rotation.y;for(const [s,dl] of sh){const k=clamp01((e.t-dl)/.15);s.scale.setScalar(e.t<1.6?Math.max(.01,ease(k)):Math.max(.01,1-(e.t-1.6)/.3));if(e.t>1.6)s.position.y-=.02}return e.t<1.9})}
 return .7};
// KO finisher (Queen wins): Bridal Grapper: his braid glows red-hot, shoots out as a claw, snatches the hero and reels
// them in to his face; Black Coffee: a laser from his mouth point blank, the blast hurls the hero down smoking; then he
// cuts loose in his funk dance, the showman he is
FIN.queen=(K,me,foe)=>{const b=me.b,sd=side(K,me);const f=foe.pos.clone().sub(me.pos).setY(0).normalize();me.flags.hold=K.now()+6;foe.flags.fin=1;const T=K.T;
 K.pose(me,{lean:-.1,look:.25,aR:-.5,aRz:.6,aL:-.5,aLz:-.6},.4);
 // the braid heats up, glowing orange from the root to the tuft
 K.at(.2,()=>{if(!b.braidSeg)return;for(const s of b.braidSeg)for(const m of s.children)if(m.isMesh&&m.material){m.userData.c0=m.material.color.getHex();K.add(K.group(),(e)=>{const k=clamp01(e.t/.5);m.material.color.setHex(QBL).lerp(new T.Color(0xff5a1a),k*.8);return e.t<.6})}});
 // the claw shoots out: a chain of glowing braid links from his head to the hero, three hooked prongs close round them
 const claw=K.group();const links=[];for(let i=0;i<10;i++){const l=egg(K,.07,i%2?0xff8a3a:0xffb040,0,0,0,1,1,1.4);l.castShadow=false;claw.add(l);links.push(l)}
 const pr=[];for(let i=0;i<3;i++){const p=K.cone(.05,.32,0xff7a2a,0,0,0,5);p.castShadow=false;claw.add(p);pr.push(p)}
 let pull=0,lift=0,out=0;
 K.at(.8,()=>{K.add(claw,(e)=>{me.o.updateMatrixWorld(true);const h0=b.head.localToWorld(K.V(0,.3,-.12));const tgt=K.chest(foe);const k=clamp01(e.t/.25);const tip=h0.clone().lerp(tgt,ease(k));
   links.forEach((l,i)=>{const u=(i+1)/10;const p=h0.clone().lerp(tip,u);p.y+=Math.sin(Math.PI*u)*.5*(1-pull);l.position.copy(p);l.visible=out<1});
   pr.forEach((p,i)=>{const a=i/3*6.28;p.position.copy(tip).add(K.V(Math.cos(a)*.18,Math.sin(a)*.18,0).applyQuaternion(S3._st().cam.quaternion));p.lookAt(tip);p.rotateX(-Math.PI/2+(k>=1?.6:-.3));p.visible=out<1});return out<1})});
 K.at(1.05,()=>{K.impact(.08,1.6);K.flag(foe,'hold',3);K.pose(foe,{lean:-.2,aR:-.2,aRz:.2,aL:-.2,aLz:-.2,look:.3},.15);foe.flags.gone=1;const a=foe.pos.clone();const to=me.pos.clone().addScaledVector(f,.95).setY(1.9);
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.5);pull=k;if(out)return false;foe.pos.lerpVectors(a,to,ease(k));foe.o.position.copy(foe.pos);foe.vel.set(0,0,0);return e.t<1.6})});
 // Black Coffee: he leans in, jaw drops, a red-black laser from his mouth point blank
 K.at(1.75,()=>{K.pose(me,{lean:.15,look:.15,aR:-.8,aRz:.9,aL:-.8,aLz:-.9},.2)});
 K.at(2.05,()=>{me.o.updateMatrixWorld(true);const p=b.head.localToWorld(K.V(0,.08,.2)),q=K.chest(foe);const end=p.clone().addScaledVector(q.clone().sub(p).normalize(),6);end.y=Math.max(.3,end.y-2.5);
  const bm=beam(K,.16,0x3a1a14,0xff6a3a);aimAt(bm,p,end);const L=p.distanceTo(end);K.add(bm,(e)=>{bm.setLen(Math.min(L,e.t*40));bm.setR(e.t<.45?1:Math.max(.01,1-(e.t-.45)/.15));return e.t<.6});
  K.at(.05,()=>{out=1;K.impact(.2,3.6);K.ring(q,0xff8a4a,1.1,.3,.45);for(let i=0;i<14;i++){const s=egg(K,.14,i%2?0xff7a2a:0x3a2a24,q.x,q.y,q.z);s.material=K.BM(i%2?0xff7a2a:0x3a2a24,.9);s.castShadow=false;const v=K.V((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2);K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.scale.setScalar(1+e.t*3);s.material.opacity=.9*(1-e.t/.6);return e.t<.6})}
   // the blast drives the hero down and back onto the ground, smoking
   const a=foe.pos.clone(),L2=me.pos.clone().addScaledVector(f,3.2).setY(0);K.add(K.group(),(e)=>{const k=clamp01(e.t/.35);foe.pos.lerpVectors(a,L2,k);foe.pos.y=Math.max(0,a.y*(1-k)+Math.sin(Math.PI*k)*.3);foe.o.position.copy(foe.pos);foe.o.rotation.order='YXZ';foe.o.rotation.x=-Math.PI/2*Math.min(1,k*1.2);return k<1});
   K.at(.35,()=>{K.impact(.12,2.4);K.dust(L2,14,.4,0x7a6a5a,1.2);const S=S3.fin||{};if(S.crater)S.crater(K,L2,1);for(let i=0;i<6;i++){const sm=egg(K,.12,0x4a4448,0,0,0);sm.material=K.BM(0x4a4448,.5);sm.castShadow=false;const dl=i*.25;sm.visible=false;K.add(sm,(e)=>{const tt=e.t-dl;if(tt<0)return true;sm.visible=true;sm.position.copy(L2).add(K.V(Math.sin(i)*.2,.2+tt*.7,Math.cos(i)*.2));sm.scale.setScalar(1+tt*2);sm.material.opacity=.5*(1-tt/1.4);return tt<1.4})}})})});
 // the braid cools and swings home; Queen dances: hips sway, the metal arm thrown high, the other on his belly
 K.at(2.8,()=>{if(b.braidSeg)for(const s of b.braidSeg)for(const m of s.children)if(m.isMesh&&m.userData.c0!=null){const c0=m.userData.c0;K.add(K.group(),(e)=>{const k=clamp01(e.t/.6);m.material.color.lerp(new T.Color(c0),k);return k<1})}});
 [[3.0,{aL:-2.9,aLz:-.3,aLf:-.2,aR:-.6,aRz:.9,aRf:-1.6,twist:.25,lean:-.08,crouch:.1,look:-.1}],[3.4,{aL:-2.7,aLz:-.5,aLf:-.4,aR:-.6,aRz:.8,aRf:-1.7,twist:-.25,lean:-.05,crouch:.2,look:-.15}],[3.8,{aL:-2.9,aLz:-.3,aLf:-.2,aR:-.6,aRz:.9,aRf:-1.6,twist:.25,lean:-.1,crouch:.08,look:-.05}],[4.2,{aL:-3.0,aLz:-.2,aLf:0,aR:-.7,aRz:.7,aRf:-1.6,twist:0,lean:-.15,crouch:.25,look:-.2}]].forEach(([t,p])=>K.at(t,()=>K.pose(me,p,.25)));
 return 4.8};

// ================= Enmu, Lower Moon One (Demon Slayer, Mugen Train; Tanjiro's story fight) =================
// Design (wiki/anime): slim and pale; chin-length black hair fading to pink-red at the ends, two longer strands tipped
// blue; blue down-slanted eyes (one with the Lower One mark, drawn as a plain ring, no text), square cheek marks shading
// green to yellow; a long black coat split at the sides over a white dress shirt, pale pinstriped trousers, white heeled
// shoes. A mouth and an eye on the back of his left hand. Blood Demon Art: forced sleep (the hand-mouth whispers, the
// punched ticket), dreams; flesh tendrils, bony awls, the train's flesh as his body. Mugen Train: the sleeping
// passengers attack Tanjiro's spiritual core with awls.
const EMS=0xece2e6,EMH=0x18161e,EMP=0xe85a7a,EMB=0x4a8ad8,EMC=0x1a1a22,EMT=0xc4c2cc,EFL=0xc86a8a,EFL2=0x9a4a6a;
function enmuBuild(K){const {g,b}=person(K,{top:EMC,pants:EMT,sleeve:EMC,cuff:EMC,hand:EMS,skin:EMS,shoe:0xf4f4f0,wrap:EMT,hip:.9,legH:.86,neck:.72,white:0xf4f6ff,eye:EMB,eh:.03,brow:EMH,browTilt:-.18,mouth:0x6a3a5a,bw:.32,bd:.2});
 // white shirt front and collar under the open black coat; the coat skirts split at the sides, hanging to the shins
 b.body.add(K.box(.12,.46,.012,0xf4f4f2,0,.33,.111),K.box(.13,.05,.03,0xf4f4f2,0,.585,.1));
 for(const sd of [-1,1]){const l=K.box(.1,.46,.03,EMC,sd*.11,.33,.112);l.rotation.z=sd*.04;b.body.add(l)}
 b.flapsE=[];for(const [x,z,ry] of [[-.11,.125,.25],[.11,.125,-.25],[-.11,-.125,-.25],[.11,-.125,.25]]){const fl=K.group();fl.position.set(x,.1,z);fl.rotation.y=ry;b.body.add(fl);fl.add(K.box(.17,.66,.025,EMC,0,-.33,0));b.flapsE.push(fl)}
 for(const sd of [-1,1]){const fl=K.group();fl.position.set(sd*.175,.1,0);b.body.add(fl);fl.add(K.box(.02,.4,.2,EMC,0,-.2,0));b.flapsE.push(fl)}
 for(const f of [b.aLf,b.aRf])f.add(K.cyl(.07,.07,.025,0xf2f2f2,0,-.25,0,10));
 // faint pinstripes down the pale trousers (long thin lines, never dots)
 for(const l of [b.lL,b.lR])if(l)for(const x of [-.04,.04])l.add(K.box(.006,.5,.006,0x9a98a8,x,-.28,.078));
 // cheek squares, the ring mark in the left eye
 for(const sd of [-1,1]){b.head.add(K.box(.03,.03,.012,sd<0?0x5ac88a:0xd8d04a,sd*.1,.11,.137))}
 b.head.add(K.box(.016,.016,.012,0xf4f6ff,-.06,.165,.155));
 // hair: a chin-length black bob, the ends fading pink then red, two long strands at the front tipped blue
 b.hair=K.group();b.head.add(b.hair);b.hair.add(egg(K,.17,EMH,0,.25,-.01,1.02,.62,1.04),egg(K,.16,EMH,0,.17,-.06,1.05,.85,.95));
 for(let i=0;i<9;i++){const a=-1.25+i*.31;const x=Math.sin(a)*.16,z=Math.cos(a)*.15-.03;if(z>.1&&Math.abs(x)<.08)continue;const lk=K.group();lk.position.set(x,.2,z);lk.rotation.y=a;b.hair.add(lk);lk.add(K.box(.07,.16,.04,EMH,0,-.08,0),K.box(.065,.05,.038,0xb84a6a,0,-.18,0),K.box(.055,.04,.034,EMP,0,-.22,0))}
 for(const sd of [-1,1]){const s=K.group();s.position.set(sd*.07,.24,.13);s.rotation.z=sd*.08;b.hair.add(s);s.add(K.box(.04,.26,.03,EMH,0,-.12,0),K.box(.036,.06,.028,EMB,0,-.27,0))}
 b.hair.add(K.box(.22,.05,.04,EMH,0,.29,.12));
 // the mouth and eye on the back of the left hand: dark lips with teeth, a pale eye above
 {const hm=K.group();hm.position.set(0,-.26,-.055);b.aLf.add(hm);hm.add(egg(K,.03,0x5a2a4a,0,-.01,0,1.3,.7,.4),K.box(.04,.008,.01,0xf4f0e8,0,-.01,-.012),egg(K,.018,0xf4f6ff,0,.035,0,1.2,.8,.4),egg(K,.008,EMB,0,.035,-.006,1,1,.4));b.handMouth=hm}
 g.userData.b=b;return g}
function enmuIdle(K,me,t){const b=me.b;if(!b||!b.flapsE)return;b.flapsE.forEach((f,i)=>{f.rotation.x=Math.sin(t*1.4+i)*.04})}
F.enmu={height:1.7,idle:enmuIdle,rest:{aL:-.15,aLz:-.05,aLf:-.6},build:K=>enmuBuild(K)};
// a fleshy tendril rising out of the ground: a chain of pink segments that grows from the ground point p, bends
// toward the target and ends in a hand (open or a fist); returns the group and its tip
function tendril(K,p,n=7,r=.09,hand=true){const g=K.group();g.position.copy(p);let par=g;const seg=[];for(let i=0;i<n;i++){const s=K.group();s.position.y=i?.2:0;par.add(s);s.add(egg(K,r*(1-i*.06),i%2?EFL2:EFL,0,.1,0,1,1.9,1));par=s;seg.push(s)}
 let tip=K.group();tip.position.y=.2;par.add(tip);if(hand){tip.add(egg(K,r*1.1,EFL,0,.06,0,1.2,.9,.7));for(let i=0;i<4;i++){const fg=K.cyl(.018,.014,.1,EFL,(i-1.5)*.032,.14,0,6);tip.add(fg)}tip.add(K.cyl(.02,.016,.08,EFL,-.07,.06,.0,6))}
 g.seg=seg;g.tip=tip;return g}
// Dream Hands: he lifts a hand and flesh tendrils burst up through the ground round the enemy, each ending in a pale
// hand; two of them lunge in and strike, then sink back into the ground
MV.enmu_hands=(K,me,foe)=>{const o0=me.o;hold(K,me,1.8);const sd=side(K,me);
 swing(K,me,[[0,REST],[.25,{aL:-1.8,aLz:-.2,aLf:-.3,look:-.1,lean:-.05}],[1.3,{aL:-1.6,aLf:-.4}],[1.6,REST]],{rate:12});
 const Ts=[];K.at(.3,()=>{if(me.o!==o0)return;for(const [s,dl] of [[-1,0],[1,.08],[-.4,.15]]){const p=foe.pos.clone().setY(0).addScaledVector(sd,s*.75).addScaledVector(fwd(K,me),-.25);const t=tendril(K,p);t.scale.setScalar(.01);Ts.push(t);K.dust(p,6,.2,0x6a4a4a,.8);
   K.add(t,(e)=>{const tt=e.t-dl;const up=clamp01(tt/.25),down=clamp01((tt-1.05)/.3);t.scale.setScalar(Math.max(.01,1.6*ease(up)*(1-down)));const c=K.chest(foe);const dx=c.clone().sub(p);
    const lunge=s===-.4?0:clamp01((tt-(s<0?.35:.6))/.12)*(1-clamp01((tt-(s<0?.5:.75))/.2));t.seg.forEach((sg,i)=>{sg.rotation.x=0;sg.rotation.z=0});const ang=Math.atan2(dx.x,dx.z);t.rotation.y=ang;t.seg.forEach((sg,i)=>{sg.rotation.x=(.1+lunge*.35)*(i/t.seg.length)+Math.sin(e.t*5+i)*.05});return down<1})}});
 for(const t of [.65,.9])K.at(t,()=>{if(me.o!==o0)return;const c=K.chest(foe);K.impact(.06,1.4);K.knock(foe,.15,.03);K.ring(c,0xe8b0c8,.35,.1,.14)});
 return .65};
// Flesh of the Train: the ground swells into a wall of pink flesh round him, veined and pulsing; it shields him and
// his wounds close in a sickly pink glow, then the flesh sinks back
MV.enmu_flesh=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);
 swing(K,me,[[0,REST],[.3,{aR:-.5,aRz:.5,aL:-.5,aLz:-.5,look:-.2,lean:-.08}],[1.6,{aR:-.4,aRz:.4,aL:-.4,aLz:-.4}],[1.9,REST]],{rate:10});
 const w=K.group();const lumps=[];for(let i=0;i<14;i++){const a=i/14*6.28;const m=egg(K,.2+(i%3)*.04,[EFL,EFL2,0xa85a74][i%3],Math.cos(a)*.62,0,Math.sin(a)*.62,.8,2.6,.8);m.rotation.z=Math.cos(a)*.25;m.rotation.x=-Math.sin(a)*.25;w.add(m);lumps.push([m,a,i*.03])}
 for(let i=0;i<7;i++){const a=i/7*6.28+.2;const v=K.cyl(.022,.022,.7,0x6a1a3a,Math.cos(a)*.8,.45,Math.sin(a)*.8,5);v.rotation.z=.3;w.add(v)}
 K.at(.3,()=>{if(me.o!==o0)return;K.dust(me.pos,10,.3,0x6a4a4a,1.2);K.add(w,(e)=>{w.position.copy(me.pos);const up=clamp01(e.t/.4),dn=clamp01((e.t-1.4)/.35);for(const [m,a,dl] of lumps){const k=clamp01((e.t-dl)/.3);m.position.y=(-.35+.75*ease(k))*(1-dn)-.35*dn;m.scale.y=2.6*(1+.06*Math.sin(e.t*7+a*3))}w.children.forEach(c=>{if(c.geometry&&c.geometry.type==='CylinderGeometry')c.visible=up>.9&&dn<.3});return dn<1});healGlow(K,me,0xe88ab0,1.4,1.2,.45)});
 return .5};
// Forced Slumber: he raises the back of his left hand; the mouth on it opens and whispers, the eye on it stares;
// slow violet rings roll out of it over the enemy, their eyes close, their knees give and they sag asleep on their feet
MV.enmu_slumber=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const b=me.b;
 swing(K,me,[[0,REST],[.3,{aL:-1.6,aLz:-.1,aLf:-.9,look:-.05}],[1.5,{aL:-1.6,aLz:-.1,aLf:-.9}],[1.8,REST]],{rate:12});
 K.at(.5,()=>{if(me.o!==o0||!b.handMouth)return;const hm=b.handMouth;K.add(K.group(),(e)=>{hm.children[0].scale.y=.7+.5*Math.max(0,Math.sin(e.t*14));return e.t<.9})});
 for(let i=0;i<4;i++)K.at(.55+i*.18,()=>{if(me.o!==o0)return;const T=K.T;const p=K.hand(me,'aL');const r=new T.Mesh(new T.TorusGeometry(.2,.02,4,28),K.BM(0xa07ad8,.7));r.castShadow=false;K.add(r,(e)=>{const k=clamp01(e.t/.6);r.position.lerpVectors(p,K.chest(foe),k);r.lookAt(K.chest(foe));r.scale.setScalar(1+k*2.2);r.material.opacity=.7*(1-Math.max(0,k-.7)/.3);return k<1})});
 K.at(1.2,()=>{K.pose(foe,{crouch:.35,lean:.35,look:.6,aR:.1,aRz:-.05,aL:.1,aLz:.05},.9);for(let i=0;i<6;i++){const m=egg(K,.06,0xc0a8f0,0,0,0);m.material=K.BM(0xc0a8f0,.55);m.castShadow=false;const dl=i*.15;m.visible=false;K.add(m,(e)=>{const tt=e.t-dl;if(tt<0)return true;m.visible=true;m.position.copy(foe.pos).add(K.V(Math.sin(tt*3+i)*.25,(foe.h||1.7)+.1+tt*.4,Math.cos(tt*3+i)*.25));m.scale.setScalar(1+tt);m.material.opacity=.55*(1-tt/1);return tt<1})}});
 return .9};
// Nightmare Ticket: he flicks a train ticket; it spins across, the punched hole glowing violet with his blood ink;
// it sticks to the enemy and dark ink tendrils crawl down from it and wind round their legs (Slow)
MV.enmu_ticket=(K,me,foe)=>{const o0=me.o;hold(K,me,1.5);
 swing(K,me,[[0,REST],[.2,{aR:-1.2,aRz:.6,aRf:-1.2,twist:-.3}],[.45,{aR:-1.5,aRz:-.3,aRf:-.1,twist:.25},'snap'],[1.2,REST]],{rate:14});
 K.at(.45,()=>{if(me.o!==o0)return;const p=K.hand(me,'aR');const tk=K.group(K.box(.5,.25,.012,0xf0e6c8,0,0,0),K.box(.46,.035,.014,0xb83a3a,0,.07,0),egg(K,.045,0x8a4ad8,.14,-.03,.01,1,1,.4));tk.children[2].material=K.BM(0xb07af8,1);
  K.add(tk,(e)=>{const k=clamp01(e.t/.3);const c=K.chest(foe);if(k<1){tk.position.lerpVectors(p,c,k);tk.rotation.set(e.t*14,e.t*9,0)}else{const s=S3._st();tk.position.copy(K.chest(foe)).add(s.cam.position.clone().sub(K.chest(foe)).normalize().multiplyScalar(.3));tk.quaternion.copy(s.cam.quaternion);if(!tk.userData.h){tk.userData.h=1;inkLegs()}}return e.t<1.3})});
 function inkLegs(){K.impact(.04,1);K.pose(foe,{crouch:.2,lean:.1},.5);const T=K.T;for(let i=0;i<4;i++){const r=new T.Mesh(new T.TorusGeometry(.34,.04,6,20),K.BM(0x8a3ac8,.9));r.rotation.x=Math.PI/2;r.castShadow=false;r.scale.setScalar(.01);const y=(foe.h||1.7)*(.52-i*.13);K.add(r,(e)=>{const k=clamp01((e.t-i*.08)/.15);r.position.copy(foe.pos).add(K.V(0,y,0));r.scale.setScalar(Math.max(.01,ease(k)*(e.t<1.1?1:Math.max(.01,1-(e.t-1.1)/.25))));r.rotation.z=e.t*2;return e.t<1.35})}}
 return .75};
// KO finisher (Enmu wins): the hero drops into forced sleep where they stand; the world dims to his dream; a glowing
// glass orb, their spiritual core, rises over the sleeper; flesh tendrils climb out of the ground, one twists into a
// bony awl and drives into the core, which shatters; the shards fall and settle, and the hero slumps empty to the ground
FIN.enmu=(K,me,foe)=>{const b=me.b;me.flags.hold=K.now()+6;foe.flags.fin=1;K.flag(foe,'hold',6);const T=K.T,C=foe.pos.clone().setY(0);
 K.pose(me,{aL:-1.6,aLz:-.1,aLf:-.9,look:-.05},.35);
 if(S3.cine&&S3.cine.dim)S3.cine.dim(K,.7,3.6,.45,0x8a6ad8);
 for(let i=0;i<5;i++)K.at(.4+i*.16,()=>{const p=K.hand(me,'aL');const r=new T.Mesh(new T.TorusGeometry(.2,.02,4,28),K.BM(0xa07ad8,.7));r.castShadow=false;K.add(r,(e)=>{const k=clamp01(e.t/.6);r.position.lerpVectors(p,K.chest(foe),k);r.lookAt(K.chest(foe));r.scale.setScalar(1+k*2.4);r.material.opacity=.7*(1-Math.max(0,k-.7)/.3);return k<1})});
 // asleep on their feet: knees buckle, head drops, they kneel
 K.at(1.1,()=>K.pose(foe,{crouch:.45,lean:.35,look:.6,aR:.15,aL:.15},1.2));
 K.at(1.9,()=>K.pose(foe,{crouch:.75,lean:.45,look:.7,aR:.2,aL:.2,kn:1},.8));
 // the spiritual core: a pale glass sphere with a warm light inside, floating over the sleeper
 const core=K.group();const shell=egg(K,.4,0xbfe8ff,0,0,0);shell.material=K.BM(0xbfe8ff,.55);const glow=egg(K,.2,0xfff2c0,0,0,0);glow.material=K.BM(0xfff2c0,.95);core.add(shell,glow);let broke=0;
 K.at(1.6,()=>K.add(core,(e)=>{core.position.copy(C).add(K.V(0,(foe.h||1.7)+.75+Math.sin(e.t*2)*.05,0));core.scale.setScalar(Math.min(1,e.t/.4));glow.scale.setScalar(1+.1*Math.sin(e.t*5));return !broke}));
 // flesh tendrils climb out round it; the tallest twists into a bony awl
 const tl=[];K.at(2.1,()=>{for(const [a,dl] of [[.5,0],[2.3,.1],[4.1,.18]]){const p=C.clone().add(K.V(Math.cos(a)*.85,0,Math.sin(a)*.85));const t=tendril(K,p,8,.085,false);t.scale.setScalar(.01);tl.push(t);K.dust(p,5,.2,0x6a4a4a,.8);
   K.add(t,(e)=>{const tt=e.t-dl;const k=clamp01(tt/.4),dn=clamp01((tt-2.0)/.4);t.scale.setScalar(Math.max(.01,1.7*ease(k)*(1-dn)));const to=core.position.clone().sub(p);t.rotation.y=Math.atan2(to.x,to.z);t.seg.forEach((sg,i)=>{sg.rotation.x=.16*(i/8)+Math.sin(e.t*4+i+a)*.04});return dn<1})}
  const aw=K.cone(.07,.5,0xf0e8d8,0,.25,0,6);tl[0].tip.add(aw)});
 K.at(3.0,()=>{const t=tl[0];if(!t)return;const p0=t.position.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.15);t.seg.forEach((sg,i)=>{sg.rotation.x=.16*(i/8)+.18*k*(i/8)});return k<1})});
 K.at(3.15,()=>{broke=1;const c=core.position.clone();K.impact(.1,2);K.ring(c,0xe0f4ff,.8,.2,.3);
  for(let i=0;i<14;i++){const s=K.box(.06+Math.random()*.05,.06+Math.random()*.05,.012,0xbfe8ff,c.x,c.y,c.z);s.material=K.BM(0xd0f0ff,.8);s.castShadow=false;const v=K.V((Math.random()-.5)*1.8,Math.random()*1.2,(Math.random()-.5)*1.8);let land=0;
   K.add(s,(e,dt)=>{if(!land){v.y-=9.8*dt;s.position.addScaledVector(v,dt);s.rotation.x+=dt*8;s.rotation.y+=dt*6;if(s.position.y<=.07){s.position.y=.07;land=1;s.rotation.set(-Math.PI/2,0,Math.random()*3)}}s.material.opacity=e.t<2.4?.8:.8*(1-(e.t-2.4)/.6);return e.t<3})}
  const g2=egg(K,.2,0xfff2c0,c.x,c.y,c.z);g2.material=K.BM(0xfff2c0,.9);g2.castShadow=false;K.add(g2,(e)=>{g2.scale.setScalar(1+e.t*5);g2.material.opacity=.9*(1-e.t/.35);return e.t<.35})});
 // the body slumps forward, empty; Enmu turns the hand-mouth to his own ear, smiling
 K.at(3.4,()=>{foe.flags.gone=1;const a=foe.pos.clone();const d=me.pos.clone().sub(foe.pos).setY(0).normalize();K.add(K.group(),(e)=>{const k=clamp01(e.t/.5);foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(d.x,d.z);foe.o.rotation.x=Math.PI/2*ease(k);foe.o.position.copy(a);return k<1});K.at(.5,()=>{K.impact(.05,1.2);K.dust(a,8,.25,0x6a5a4a,1)})});
 K.at(3.7,()=>K.pose(me,{aL:-2.4,aLz:.3,aLf:-2.3,look:.15,lean:-.06,aR:-.2,aRz:.15},.4));
 K.at(4.4,()=>{if(b.handMouth){const hm=b.handMouth;K.add(K.group(),(e)=>{hm.children[0].scale.y=.7+.5*Math.max(0,Math.sin(e.t*16));return e.t<.8})}});
 return 5.0};

// ================= Shi Clan Musketeers (The Apothecary Diaries; Maomao's story fight; figure S3.figs.shimusket) =====
// The Shi clan's rebellion at their northern fortress: rows of matchlock musketeers in olive coats and white caps behind
// grey stone walls in the snow, powder kegs, the clan head's orders. Moves: a volley by rank, a wall of pavise shields,
// a rolled powder keg, the clan head's orders to reload (Haste).
// fire musketeer n's matchlock at the target point getter tg(): aim pose, flash, powder smoke, the ball, onHit(point)
function musketFire(K,n,tg,onHit,kneel){if(!n.o.parent)return;face(n,tg());n.pose={aR:-1.57,aRz:-.15,aRf:-.05,aL:-1.45,aLz:.5,aLf:-.4,look:.05,lean:.05,crouch:kneel?.55:0};
 K.at(.3,()=>{if(!n.o.parent||!n.b.gun)return;n.o.updateMatrixWorld(true);const m=n.b.gun.localToWorld(K.V(0,.03,.95));const d=tg().sub(m).normalize();const fl=glowBox(K,.16,.16,.16,0xffd890);fl.castShadow=false;fl.position.copy(m);K.add(fl,(e)=>{fl.scale.setScalar(1+e.t*6);fl.material.opacity=.9*(1-e.t/.12);return e.t<.12});
  for(let i=0;i<6;i++){const s=new K.T.Mesh(new K.T.IcosahedronGeometry(.13+Math.random()*.07,0),K.BM(0xf0eee8,.7));s.castShadow=false;s.position.copy(m).addScaledVector(d,i*.06);const v=d.clone().multiplyScalar(.5+Math.random()*.5).add(K.V((Math.random()-.5)*.3,.15+Math.random()*.2,(Math.random()-.5)*.3));K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt*(1-e.t*.6));s.scale.setScalar(1+e.t*3);s.material.opacity=.7*(1-e.t/1.3);return e.t<1.3})}
  n.pose={...n.pose,aR:-1.85,aRf:-.2,lean:-.1};const q=tg();const ball=fxBox(K,.08,.08,.08,0xffd890,1);ball.castShadow=false;K.add(ball,(e)=>{ball.position.lerpVectors(m,q,clamp01(e.t/.07));return e.t<.07});K.at(.07,()=>onHit&&onHit(q))})}
// a musketeer steps in from the side to stand beside the leader; returns him
function shiMan(K,me,foe,sdo,back=0,t=.0){const sd=side(K,me),f=fwd(K,me);const to=me.pos.clone().setY(0).addScaledVector(sd,sdo).addScaledVector(f,back),from=to.clone().addScaledVector(sd,Math.sign(sdo||1)*2.2).addScaledVector(f,-1);const n=spawn(K,'shimusket',from,K.toward(me));n.full=true;n.pose={...REST};enterRun(K,n,from,to,t,.45);return n}
// Musket Volley: two more musketeers fall in beside him; they shoulder their matchlocks and fire one after another,
// rank by rank, each ball striking home, the smoke drifting over the line
MV.shi_volley=(K,me,foe)=>{const o0=me.o;hold(K,me,2.4);const ns=[shiMan(K,me,foe,-1.1,-.15),shiMan(K,me,foe,1.1,-.15)];const tg=()=>K.chest(foe);
 const hit=q=>{K.impact(.07,1.5);K.knock(foe,.25,.05);spray(K,q,0x8a1a1a,.8);K.ring(q,0xe8e8e8,.3,.12,.3)};
 K.at(.55,()=>{if(me.o===o0)musketFire(K,me,tg,hit)});K.at(.8,()=>musketFire(K,ns[0],tg,hit));K.at(1.05,()=>musketFire(K,ns[1],tg,hit));
 K.at(1.7,()=>{if(me.o===o0)me.pose={...REST}});for(const n of ns)S3.ex(K,n,me,1.9,'run');return .92};
// Fortress Wall: he barks and a rank of tall wooden pavise shields is thrust up out of the snow in front of him, iron
// studded, braced; shots that would reach him thud into them; then they are pulled down again
MV.shi_wall=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const f=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(f.z,0,-f.x);
 swing(K,me,[[0,REST],[.2,{aL:-2.3,aLz:.4,aLf:-.4,look:-.1}],[.5,{aL:-.6,aLz:.2,crouch:.2}],[1.6,{crouch:.2}],[1.9,REST]],{rate:12});
 const pv=[];K.at(.35,()=>{for(let i=-2;i<=2;i++){const p=me.pos.clone().setY(0).addScaledVector(f,.85).addScaledVector(sd,i*.5);const g=K.group(K.box(.46,1.15,.06,0x8a6a3e,0,.58,0),K.box(.46,.08,.07,0x5a4428,0,1.1,0),K.box(.46,.08,.07,0x5a4428,0,.12,0),K.box(.06,1.1,.07,0x5a4428,0,.58,0));
   for(const [x,y] of [[-.15,.35],[.15,.35],[-.15,.85],[.15,.85]])g.add(egg(K,.022,0x3a3a40,x,y,.04,1,1,.5));g.position.copy(p);g.lookAt(p.clone().add(f));g.rotation.x=-.12;pv.push(g);
   const dl=(i+2)*.06;g.scale.y=.01;K.add(g,(e)=>{const k=clamp01((e.t-dl)/.18),dn=clamp01((e.t-1.45)/.25);g.scale.y=Math.max(.01,ease(k)*(1-dn));g.position.y=-.02;if(k>0&&k<.2&&!g.userData.d){g.userData.d=1;K.dust(p,4,.2,0xf0f4fa,.8)}return dn<1})}});
 for(const t of [.8,1.0,1.15])K.at(t,()=>{const g=pv[Math.floor(Math.random()*pv.length)];if(!g)return;const p=g.position.clone().add(K.V(0,.7,0)).addScaledVector(f,.05);K.ring(p,0xe8d8b8,.22,.08,.18);const s=glowBox(K,.05,.05,.05,0xffe0a0);s.castShadow=false;s.position.copy(p);K.add(s,(e)=>{s.material.opacity=.9*(1-e.t/.15);return e.t<.15})});
 return .55};
// Gunpowder Kegs: he sets a powder keg on its side and kicks it rolling at the enemy, the fuse fizzing; it rolls to
// their feet and goes up in a ball of fire and smoke, the enemy left burning
MV.shi_powder=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const d=foe.pos.clone().sub(me.pos).setY(0).normalize();
 swing(K,me,[[0,REST],[.25,{crouch:.45,lean:.45,aL:-.9,aR:-.9}],[.5,{crouch:.1,lean:0,lR:-1.2,aL:-.4,aR:.3}],[.7,{lR:0}],[1.6,REST]],{rate:14});
 const keg=K.group(K.cyl(.17,.17,.36,0x7a5230,0,0,0,10),K.cyl(.18,.18,.04,0x3a3a40,0,.12,0,10),K.cyl(.18,.18,.04,0x3a3a40,0,-.12,0,10),K.cyl(.12,.12,.37,0x6a4428,0,0,0,10));keg.children.forEach(m=>m.castShadow=true);const fuse=glowBox(K,.03,.03,.03,0xffc060);fuse.castShadow=false;
 K.at(.3,()=>{if(me.o!==o0)return;const a=me.pos.clone().setY(.18).addScaledVector(d,.5),b=foe.pos.clone().setY(.18).addScaledVector(d,-.3);keg.position.copy(a);keg.rotation.set(0,Math.atan2(d.x,d.z),Math.PI/2);keg.add(fuse);fuse.position.set(0,.2,0);
  K.add(keg,(e)=>{const k=clamp01((e.t-.2)/.7);keg.position.lerpVectors(a,b,k);keg.rotation.x=-k*14;fuse.material.opacity=Math.random()<.5?1:.5;if(e.t>=.95){boom(b);return false}return true})});
 function boom(p){K.impact(.14,2.6);K.ring(p,0xffd080,.9,.25,.4);K.knock(foe,.6,.2);const S=S3.fin||{};if(S.crater)S.crater(K,p.clone().setY(0),.7);
  if(S3.finKit&&S3.finKit.fireBlast)S3.finKit.fireBlast(K,p,1);else for(let i=0;i<12;i++){const s=egg(K,.16,i%3?0xff8a2a:0xffd060,p.x,p.y,p.z);s.material=K.BM(i%3?0xff8a2a:0xffd060,.9);s.castShadow=false;const v=K.V((Math.random()-.5)*2,Math.random()*2.2,(Math.random()-.5)*2);K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.scale.setScalar(1+e.t*2.5);s.material.opacity=.9*(1-e.t/.55);return e.t<.55})}
  for(let i=0;i<7;i++){const s=egg(K,.2,0x4a4448,p.x,p.y+.3,p.z);s.material=K.BM(0x4a4448,.55);s.castShadow=false;const v=K.V((Math.random()-.5)*.6,.8+Math.random()*.6,(Math.random()-.5)*.6);K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.scale.setScalar(1+e.t*2);s.material.opacity=.55*(1-e.t/1.4);return e.t<1.4})}
  embers()}
 function embers(){for(let i=0;i<8;i++){const s=glowBox(K,.05,.08,.05,i%2?0xff8a2a:0xffc860,.9);s.castShadow=false;const o=K.V((Math.random()-.5)*.4,Math.random()*(foe.h||1.7)*.8,(Math.random()-.5)*.4),dl=i*.1;s.visible=false;K.add(s,(e,dt)=>{const tt=e.t-dl;if(tt<0)return true;s.visible=true;s.position.copy(foe.pos).add(o).add(K.V(0,tt*.6,0));s.material.opacity=.9*(1-tt/.6);return tt<.6})}}
 return .95};
// Shishou's Orders: the clan head's order comes down the line: he raises the red command flag and sweeps it forward;
// the line reloads at a run: the ramrod rams down the barrel, the pan is primed (their weapons speed up)
MV.shi_orders=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const b=me.b;
 const flag=K.group(K.cyl(.015,.015,1.1,0x5a4428,0,.55,0,6),K.box(.02,.34,.5,0xc8302a,0,.9,.26),K.box(.022,.06,.5,0xe8c040,0,1.05,.26));let fg=null;
 K.at(.1,()=>{if(me.o!==o0)return;fg=K.group();fg.position.y=-.36;b.aLf.add(fg);fg.add(flag);flag.rotation.x=-1.4;flag.position.z=.1});
 swing(K,me,[[0,REST],[.2,{aL:-2.8,aLz:.3,aLf:-.1,look:-.1}],[.7,{aL:-2.9,aLz:.2,aLf:-.1}],[.95,{aL:-1.2,aLz:.1,aLf:-.1,lean:.15},'snap'],[1.15,{aL:-.5,aR:-1.2,aRz:-.3,aRf:-1.2}],[1.6,{aL:-.5,aR:-1.4,aRf:-1.4}],[1.9,REST]],{rate:14});
 K.add(K.group(),(e)=>{flag.children[1].rotation.y=Math.sin(e.t*9)*.25;flag.children[2].rotation.y=Math.sin(e.t*9)*.25;return e.t<1.9});
 K.at(1.15,()=>{if(me.o!==o0||!b.gun)return;const rod=K.cyl(.01,.01,.8,0x8a8a90,0,0,0,5);rod.castShadow=false;K.add(rod,(e)=>{me.o.updateMatrixWorld(true);const m=b.gun.localToWorld(K.V(0,.03,.95-((Math.sin(e.t*24)+1)*.3)));rod.position.copy(m);rod.quaternion.copy(b.gun.getWorldQuaternion(new K.T.Quaternion())).multiply(new K.T.Quaternion().setFromAxisAngle(K.V(1,0,0),Math.PI/2));return e.t<.5});
  K.at(.55,()=>{if(!b.gun)return;me.o.updateMatrixWorld(true);const p=b.gun.localToWorld(K.V(.03,.06,-.02));K.ring(p,0xffd080,.15,.08,.15);healGlow(K,me,0xffd080,.6,.6,.3)})});
 K.at(1.85,()=>{if(fg&&fg.parent)fg.parent.remove(fg)});return .95};
// KO finisher (the musketeers win): the firing line: a front rank kneels and a back rank stands beside him, and he
// gives the word; the front rank fires, then the back, the enemy driven back by each volley into the powder kegs stacked
// by the wall; one last shot into the kegs, and the stack goes up, the enemy thrown down in the snow
FIN.shimusket=(K,me,foe)=>{me.flags.hold=K.now()+6;foe.flags.fin=1;K.flag(foe,'hold',6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 const line=[];for(const [s,bk,kn] of [[-1.7,.35,1],[1.7,.35,1],[-.95,-.3,0],[.95,-.3,0]]){const to=me.pos.clone().setY(0).addScaledVector(sd,s).addScaledVector(d,bk),from=to.clone().addScaledVector(sd,Math.sign(s)*2.4).addScaledVector(d,-1.2);const n=spawn(K,'shimusket',from,K.toward(me));n.full=true;n.pose={...REST};enterRun(K,n,from,to,.05+line.length*.08,.45);n.kn=kn;line.push(n)}
 K.pose(me,{aL:-2.6,aLz:.4,aLf:-.2,look:-.1},.3);
 const tg=()=>K.chest(foe);let push=0;const hit=q=>{K.impact(.08,1.6);spray(K,q,0x8a1a1a,.8);K.ring(q,0xe8e8e8,.3,.12,.3);push++;const a=foe.pos.clone(),b=a.clone().addScaledVector(d,.35);K.add(K.group(),(e)=>{const k=clamp01(e.t/.15);foe.pos.lerpVectors(a,b,ease(k));foe.o.position.copy(foe.pos);return k<1});K.pose(foe,{lean:-.35-push*.05,look:.3,aR:.3,aRz:.4,aL:.3,aLz:-.4,crouch:.1},.12)};
 K.at(1.1,()=>{K.pose(me,{aL:-1.2,aLz:.1,lean:.1},.15);musketFire(K,line[0],tg,hit,1);K.at(.04,()=>musketFire(K,line[1],tg,hit,1))});
 K.at(1.75,()=>{musketFire(K,line[2],tg,hit);K.at(.04,()=>musketFire(K,line[3],tg,hit))});
 // the leader kicks a powder keg rolling to the enemy's feet while the line forms (the same kegs as his card)
 const kp=foe.pos.clone().setY(0).addScaledVector(d,.45);const kegs=K.group(K.cyl(.19,.19,.4,0x7a5230,0,0,0,10),K.cyl(.2,.2,.04,0x3a3a40,0,.13,0,10),K.cyl(.2,.2,.04,0x3a3a40,0,-.13,0,10));const fz=glowBox(K,.035,.035,.035,0xffc060);fz.castShadow=false;fz.position.set(0,.22,0);kegs.add(fz);
 K.at(.2,()=>{K.pose(me,{crouch:.1,lR:-1.1,aL:-.4,aR:.3},.15);K.at(.25,()=>K.pose(me,{lR:0},.2));const a=me.pos.clone().setY(.19).addScaledVector(d,.5),b=kp.clone().setY(.19);kegs.position.copy(a);kegs.rotation.set(0,Math.atan2(d.x,d.z),Math.PI/2);K.add(kegs,(e)=>{const k=clamp01((e.t-.15)/.75);kegs.position.lerpVectors(a,b,ease(k));kegs.rotation.x=-k*16;fz.material.opacity=Math.random()<.5?1:.5;return !kegs.userData.gone})});
 K.at(2.6,()=>{if(me.o.parent)musketFire(K,me,()=>kp.clone().setY(.35),(q)=>{kegs.userData.gone=1;K.impact(.24,4.2);K.ring(q,0xffd080,1.6,.4,.55);K.flatRing(K.V(kp.x,.04,kp.z),0x3a3430,1.8,.4,.6);const S=S3.fin||{};if(S.crater)S.crater(K,kp,1.3);
   for(let i=0;i<22;i++){const s=egg(K,.2,i%3?0xff8a2a:0xffd060,q.x,q.y,q.z);s.material=K.BM(i%3?0xff8a2a:0xffd060,.9);s.castShadow=false;const v=K.V((Math.random()-.5)*3,Math.random()*3,(Math.random()-.5)*3);K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.scale.setScalar(1+e.t*3);s.material.opacity=.9*(1-e.t/.7);return e.t<.7})}
   for(let i=0;i<10;i++){const s=egg(K,.26,0x6a6468,q.x,q.y+.3,q.z);s.material=K.BM(0x6a6468,.4);s.castShadow=false;const v=K.V((Math.random()-.5)*.8,.9+Math.random()*.7,(Math.random()-.5)*.8);K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.scale.setScalar(1+e.t*2);s.material.opacity=.55*(1-e.t/1.8);return e.t<1.8})}
   // staves fly out, fall and lie still on the snow
   for(let i=0;i<8;i++){const st=K.box(.06,.34,.03,0x7a5230,q.x,q.y,q.z);const v=K.V((Math.random()-.5)*3,1.5+Math.random()*2,(Math.random()-.5)*3);let land=0;K.add(st,(e,dt)=>{if(!land){v.y-=9.8*dt;st.position.addScaledVector(v,dt);st.rotation.x+=dt*9;st.rotation.z+=dt*7;if(st.position.y<=.04){st.position.y=.04;land=1;st.rotation.set(-Math.PI/2,0,Math.random()*3)}}return e.t<4})}
   // the blast throws the enemy forward, face down in the snow, back toward the line
   foe.flags.gone=1;const a=foe.pos.clone(),L=a.clone().addScaledVector(d,-1.4).setY(0);K.add(K.group(),(e)=>{const k=clamp01(e.t/.45);foe.pos.lerpVectors(a,L,k);foe.pos.y=Math.sin(Math.PI*k)*.8;foe.o.position.copy(foe.pos);foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(-d.x,-d.z);foe.o.rotation.x=Math.PI/2*Math.min(1,k*1.3);return k<1});K.at(.45,()=>{K.impact(.08,1.6);K.dust(L,10,.3,0xf0f4fa,1.2)})},0)});
 // the line lowers its muskets; the leader rests the butt in the snow
 K.at(3.6,()=>{for(const n of line)if(n.o.parent)n.pose={aR:-.4,aRz:.1,aRf:-.8,aL:-.4,crouch:0};K.pose(me,{aR:-.3,aRf:-.6,aL:-.3,look:0,lean:0},.4)});
 return 4.4};

// ================= White Zetsu Army (Naruto, Fourth Shinobi World War; Naruto's story fight) =================
// Design: a man-sized, hairless figure of smooth white plant flesh, no clothes, a round bald head, small dark eyes and a
// wide grin of square teeth; they rise out of the ground like sprouts by the thousand, can turn into copies, latch on
// with the Spore technique (white buds growing on the victim, draining chakra) and are made of Hashirama's cells (wood).
const WZ=0xeeeee6,WZ2=0xd6d6cc,WZ3=0xbcbcb0;
function wzetsuBuild(K){const {g,b}=person(K,{top:WZ,pants:WZ,sleeve:WZ,cuff:WZ,hand:WZ,skin:WZ,shoe:WZ2,wrap:WZ,hip:.86,legH:.82,neck:.7,white:0x141414,eye:0x141414,eh:.03,brow:WZ,mouth:WZ,bw:.34,bd:.22});
 noTorsoBox(b,.34);b.head.traverse(m=>{if(m.isMesh)m.visible=false});
 // a smooth, slightly hunched torso: chest, belly and a faint seam down the middle like a plant stem
 b.body.add(egg(K,.2,WZ,0,.45,0,1.0,.85,.72),egg(K,.17,WZ,0,.22,.0,.98,.95,.72),K.box(.014,.36,.01,WZ3,0,.36,.15));
 for(const sd of [-1,1])b.body.add(egg(K,.09,WZ,sd*.2,.56,0,1.1,.8,1));
 // the head: round, bald, small black eyes set wide, the big grin: a dark mouth with a row of square white teeth
 const H=b.head;H.add(egg(K,.155,WZ,0,.16,0,1,1.07,1),egg(K,.12,WZ2,0,.08,.03,1.05,.6,1));
 for(const sd of [-1,1])H.add(egg(K,.026,0x141414,sd*.06,.19,.14,1,1,.4));
 H.add(egg(K,.075,0x2a1a1a,0,.085,.132,1.4,.45,.35));for(let i=0;i<7;i++)H.add(K.box(.014,.022,.01,0xf8f8f0,(i-3)*.018,.089,.158));
 g.userData.b=b;return g}
F.wzetsu={height:1.75,rest:{aR:.05,aRz:.12,aRf:-.3,aL:.05,aLz:-.12,aLf:-.3},build:K=>wzetsuBuild(K)};
// one Zetsu rising out of the ground at p: the head breaks the soil first, then the body grows up out of it
function zetsuRise(K,me,p,t0=0,face0){const n=spawn(K,'wzetsu',p,face0||K.toward(me));n.full=true;n.pose={crouch:.6,lean:.4,aR:-.4,aL:-.4,look:.3};n.o.position.y=-1.6;
 K.at(t0,()=>{K.dust(p,8,.25,0x6a5a46,1);K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.45);n.o.position.y=-1.6*(1-ease(k));if(k>=1){n.pose={...REST}}return k<1})});return n}
// White Zetsu Clone: a second Zetsu grows out of the ground beside the enemy, grinning, and drives a kick into them
// while the first one closes in with a punch, then the clone sinks back into the earth
MV.zetsu_clone=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 const p=foe.pos.clone().setY(0).addScaledVector(sd,.8).addScaledVector(d,.2);const n=zetsuRise(K,me,p,.15,K.toward(foe));K.at(.65,()=>{if(n.o.parent)face(n,foe.pos)});
 K.at(.75,()=>{if(!n.o.parent)return;n.pose={lR:-1.6,lean:-.2,aR:-.6,aRz:-.4,aL:-.6,aLz:.4,twist:.3}});
 K.at(.9,()=>{const c=K.chest(foe);K.impact(.06,1.4);K.knock(foe,.2,.03);K.ring(c,0xffffff,.3,.1,.14)});
 swing(K,me,[[0,REST],[.6,{crouch:.2,lean:.25,aR:-.6}],[.95,{lean:.4,aR:-1.6,aRf:0,twist:-.4},'snap'],[1.4,REST]],{rate:14});
 K.at(.8,()=>{if(me.o!==o0)return;const a=me.pos.clone(),to=spotBy(K,me,foe,.8);K.add(K.group(),(e)=>{const k=clamp01(e.t/.15);me.pos.lerpVectors(a,to,ease(k));me.vel.set(0,0,0);return k<1})});
 K.at(1.0,()=>{const c=K.chest(foe);K.impact(.07,1.5);K.knock(foe,.3,.05);spray(K,c,0x9a1020,1)});
 K.at(1.4,()=>{if(!n.o.parent)return;n.pose={crouch:.6,lean:.3};K.dust(p,6,.2,0x6a5a46,.8);K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.4);n.o.position.y=-1.7*ease(k);if(k>=1){n.o.parent.remove(n.o);n.gone=1}return k<1})});
 return .9};
// Spore Technique: he leaps onto the enemy and clings to their back; white buds swell all over them and grow into small
// Zetsu-like sprouts that feed on their chakra; the enemy staggers under the weight (Slow); he drops off grinning
MV.zetsu_spore=(K,me,foe)=>{const o0=me.o;hold(K,me,2.2);const home=me.pos.clone();
 swing(K,me,[[0,REST],[.2,{crouch:.5,lean:.3,aR:-.8,aL:-.8}],[.4,{crouch:0,lean:.6,aR:-2.6,aL:-2.6,aRz:.3,aLz:-.3}],[1.5,{lean:.5,aR:-1.4,aRz:.8,aRf:-1.2,aL:-1.4,aLz:-.8,aLf:-1.2,crouch:.4}],[1.8,REST]],{rate:12});
 K.at(.35,()=>{if(me.o!==o0)return;const a=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.3);const to=foe.pos.clone().addScaledVector(foe.pos.clone().sub(a).setY(0).normalize(),.3);me.pos.lerpVectors(a,to,k);me.pos.y=Math.sin(Math.PI*k)*.6+(k>=1?.25:0)*k;me.vel.set(0,0,0);me.hover=1;return e.t<1.25});});
 K.at(.7,()=>{K.impact(.05,1.2);K.pose(foe,{crouch:.35,lean:.35,look:.2,aR:-.6,aRz:-.4,aL:-.6,aLz:.4},.4);
  const buds=[];for(let i=0;i<9;i++){const g=K.group(egg(K,.07,WZ,0,.07,0,1,1.3,1),egg(K,.045,WZ,0,.17,0),egg(K,.012,0x141414,.02,.18,.04,1,1,.5),egg(K,.012,0x141414,-.02,.18,.04,1,1,.5));g.scale.setScalar(.01);const y=.35+(i%5)*.25,a=i*2.3;buds.push(g);
   K.add(g,(e)=>{const k=clamp01((e.t-i*.05)/.25);g.position.copy(foe.pos).add(K.V(Math.cos(a)*.2,y*((foe.h||1.7)/1.7),Math.sin(a)*.2));g.rotation.set(Math.sin(a)*.8,0,-Math.cos(a)*.8);g.scale.setScalar(Math.max(.01,ease(k)*(e.t<1.5?1:Math.max(.01,1-(e.t-1.5)/.3))));return e.t<1.8})}
  healGlow(K,me,0xd8f0c0,.8,.8,.35)});
 K.at(1.5,()=>{if(me.o!==o0)return;me.hover=0;const a=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.35);me.pos.lerpVectors(a,home,ease(k));me.pos.y=Math.max(0,Math.sin(Math.PI*k)*.5);me.vel.set(0,0,0);return k<1})});
 return .7};
// Hashirama Cell Graft: the First Hokage's cells in him wake: roots spread from his feet, bark plates grow over his
// shoulders and chest like armour (Shield) and his wounds close in green (Heal), then the bark flakes off
MV.zetsu_graft=(K,me,foe)=>{const o0=me.o;hold(K,me,2.2);
 swing(K,me,[[0,REST],[.3,{crouch:.35,aR:-.3,aRz:.6,aL:-.3,aLz:-.6,look:-.3,lean:-.1}],[1.8,{crouch:.2,aR:-.3,aRz:.5,aL:-.3,aLz:-.5}],[2.1,REST]],{rate:10});
 const roots=K.group();for(let i=0;i<7;i++){const a=i/7*6.28;const r=K.group();r.rotation.y=-a;roots.add(r);for(let j=0;j<4;j++){const s=K.cyl(.05-j*.01,.06-j*.01,.32,0x6a4a2e,0,.04,.16+j*.28,6);s.rotation.x=Math.PI/2;s.rotation.z=(j%2-.5)*.3;r.add(s)}}
 K.at(.3,()=>{if(me.o!==o0)return;roots.position.copy(me.pos).setY(.0);roots.scale.setScalar(.01);K.add(roots,(e)=>{const k=clamp01(e.t/.4),dn=clamp01((e.t-1.5)/.4);roots.scale.set(Math.max(.01,ease(k)),1,Math.max(.01,ease(k)));roots.position.y=-.06*dn;roots.visible=dn<1;return dn<1})});
 const bark=[];K.at(.55,()=>{if(me.o!==o0)return;const b=me.b;for(const [par,x,y,z,sx,sy] of [[b.body,0,.45,.14,1.4,1],[b.body,-.18,.56,.05,.8,.7],[b.body,.18,.56,.05,.8,.7],[b.body,0,.24,.13,1.2,.8],[b.aL,0,-.1,0,.6,1.2],[b.aR,0,-.1,0,.6,1.2]]){const m=egg(K,.12,0x7a5a36,x,y,z,sx,sy,.45);m.scale.multiplyScalar(.01);par.add(m);bark.push([m,sx,sy])}
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.4),dn=clamp01((e.t-1.25)/.3);for(const [m,sx,sy] of bark){const s=Math.max(.01,ease(k)*(1-dn));m.scale.set(sx*s,sy*s,.45*s)}if(dn>=1)for(const [m] of bark)if(m.parent)m.parent.remove(m);return dn<1});healGlow(K,me,0x8ad86a,1.4,1.2,.5)});
 return .6};
// KO finisher (the Zetsu win): the army rises: Zetsu after Zetsu grow out of the ground in a ring round the hero, grinning;
// they rush in and pile on, a heap of white bodies; the heap hardens and turns to wood, a twisted trunk of fused Zetsu
// with the hero sealed inside, and the last of them stand round it grinning
FIN.wzetsu=(K,me,foe)=>{me.flags.hold=K.now()+6;foe.flags.fin=1;K.flag(foe,'hold',6);const C=foe.pos.clone().setY(0);const ring=[];
 for(let i=0;i<8;i++){const a=i/8*6.28+.2,r=1.5+(i%2)*.4;const p=C.clone().add(K.V(Math.cos(a)*r,0,Math.sin(a)*r));ring.push(zetsuRise(K,me,p,.1+i*.09,K.toward(foe)));K.at(.8+i*.09,()=>{const n=ring[i];if(n.o.parent)face(n,foe.pos)})}
 K.pose(me,{aR:-.4,aRz:.6,aL:-.4,aLz:-.6,look:-.2},.3);
 // the rush: each runs in to the hero and grabs on, the heap builds up round them
 K.at(1.7,()=>{K.pose(foe,{crouch:.3,lean:-.2,aR:-1.2,aRz:.5,aL:-1.2,aLz:-.5,look:.2},.3);ring.forEach((n,i)=>{if(!n.o.parent)return;const a=n.o.position.clone().setY(0);const dir=C.clone().sub(a).setY(0).normalize();const to=C.clone().addScaledVector(dir,-.38);
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01((e.t-i*.05)/.3);n.o.position.lerpVectors(a,to,ease(k));n.o.position.y=k>=1?(i%3)*.35:Math.sin(Math.PI*k)*.4;if(k>=1&&!n.lat){n.lat=1;n.pose={lean:.7,crouch:.3,aR:-1.7,aRz:.6,aL:-1.7,aLz:-.6,look:.3};K.impact(.03,.8)}return e.t<3})})});
 // the heap hardens into wood: bark creeps up over the bodies, they all turn brown, the hero sealed inside
 K.at(2.6,()=>{K.impact(.1,2);const T=K.T,tgt=new T.Color(0x7a5a36);const meshes=[];for(const n of ring)if(n.o.parent)n.o.traverse(m=>{if(m.isMesh&&m.material&&m.material.color){m.material=m.material.clone();meshes.push([m,m.material.color.clone()])}});
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.8);for(const [m,c0] of meshes)m.material.color.copy(c0).lerp(tgt,k);return k<1});
  const trunk=K.group();const tw=[];for(let i=0;i<6;i++){const s=K.cyl(.5-i*.06,.56-i*.06,.5,i%2?0x6a4a2e:0x7a5a36,0,.25+i*.45,0,9);s.rotation.y=i*.5;trunk.add(s);tw.push(s)}for(let i=0;i<5;i++){const a=i/5*6.28;const br=K.cyl(.06,.1,1,0x6a4a2e,Math.cos(a)*.4,2.6,Math.sin(a)*.4,6);br.rotation.z=Math.cos(a)*.7;br.rotation.x=-Math.sin(a)*.7;trunk.add(br)}
  trunk.position.copy(C);trunk.scale.set(1,.01,1);K.add(trunk,(e)=>{const k=clamp01((e.t-.3)/.7);trunk.scale.y=Math.max(.01,ease(k));if(k>=1&&!trunk.userData.h){trunk.userData.h=1;foe.flags.gone=1;foe.o.visible=false;for(const n of ring)if(n.o.parent&&(n.o.position.y>.2)){n.o.visible=false}}return true})});
 // the Zetsu that were left on the ground step back and grin; the first one spreads his arms
 K.at(3.9,()=>{for(const n of ring)if(n.o.parent&&n.o.visible){const a=n.o.position.clone(),dir=a.clone().sub(C).setY(0).normalize(),b=a.clone().addScaledVector(dir,.9).setY(0);n.pose={...REST};K.add(K.group(),(e)=>{const k=clamp01(e.t/.35);n.o.position.lerpVectors(a,b,ease(k));face(n,C);return k<1})}K.pose(me,{aR:-.6,aRz:1.1,aL:-.6,aLz:-1.1,look:-.15,lean:-.05},.4)});
 return 4.6};

// ================= Hanami (Jujutsu Kaisen, a Disaster Curse; Gojo's story fight) =================
// Design (wiki): a hulking 2.2 m cursed spirit, pale greyish-brown skin crossed by black lines; a helmet-like head, a
// gaping mouth of teeth, two pale branches growing up out of the eye sockets, two zigzag lines down the face; the right
// arm black; a large bloom on the left shoulder covered by a white cloth, a white scarf on the left arm; baggy black
// trousers with a white ribbon. Techniques: Cursed Buds (they feed on the victim's cursed energy and embed deeper),
// Kinomari (wooden balls that fire pointed branches), roots surging up from underground, cursed plants and flowers.
const HSK=0xcfc4b0,HSK2=0xb8ac96,HBL=0x18181c,HWD=0xece4d4,HWD2=0xc8bea8;
function hanamiBuild(K){const {g,b}=person(K,{top:HSK,pants:HBL,sleeve:HSK,cuff:HSK,hand:HSK,skin:HSK,shoe:HBL,wrap:HBL,hip:.86,legH:.8,neck:.68,white:HSK,eye:HSK,brow:HSK,mouth:HSK,bw:.42,bd:.26});
 noTorsoBox(b,.42);b.head.traverse(m=>{if(m.isMesh)m.visible=false});
 // a broad, heavy torso, the black lines across it; the white ribbon at the waist of the baggy black trousers
 b.body.add(egg(K,.24,HSK,0,.42,0,1.05,1.0,.75),egg(K,.2,HSK,0,.18,0,1.05,.8,.72),K.cyl(.22,.22,.06,0xf2f0ea,0,.04,0,14));b.body.children[b.body.children.length-1].scale.z=.75;
 for(const [y,w,rz] of [[.55,.36,.08],[.4,.42,-.05],[.26,.36,.06]]){const l=K.box(w,.018,.01,HBL,0,y,.178);l.rotation.z=rz;b.body.add(l)}
 for(const l of [b.lL,b.lR])if(l)l.add(egg(K,.11,HBL,0,-.25,0,1,2.4,1));
 // the right arm black to the fingertips; the left arm pale with a white scarf wound round it
 b.aR.traverse(m=>{if(m.isMesh&&m.material)m.material=K.M(HBL)});b.aRf.traverse(m=>{if(m.isMesh&&m.material)m.material=K.M(HBL)});
 for(let i=0;i<3;i++){const w=K.cyl(.085,.085,.05,0xf2f0ea,0,-.04-i*.09,0,10);w.rotation.z=.15*(i-1);b.aL.add(w)}
 const sc=K.group();sc.position.set(0,-.06,-.06);b.aL.add(sc);sc.add(K.box(.06,.36,.02,0xf2f0ea,0,-.18,0));b.scarf=sc;
 // the bloom on the left shoulder under its white cloth
 const bl=K.group();bl.position.set(-.27,.6,0);b.body.add(bl);bl.add(egg(K,.15,0xe8e4dc,0,.04,0,1.1,.8,1.05),egg(K,.155,0xf4f2ec,0,.07,0,1.05,.55,1.0));b.bloom=bl;
 // the head: a smooth helmet dome, the gaping mouth with its rows of teeth, the eye branches, the zigzag lines
 const H=b.head;H.add(egg(K,.17,HSK,0,.17,0,1,1.12,1.02),egg(K,.12,HSK2,0,.06,.05,1.05,.55,.95));
 H.add(egg(K,.07,0x2a1a18,0,.075,.13,1.4,.55,.45));for(let i=0;i<6;i++)H.add(K.box(.016,.026,.01,0xf4f0e6,(i-2.5)*.02,.1,.163),K.box(.016,.022,.01,0xf4f0e6,(i-2.5)*.02,.05,.158));
 for(const sd of [-1,1]){const zz=K.group();zz.position.set(sd*.07,.14,.15);H.add(zz);for(let i=0;i<4;i++){const s=K.box(.012,.04,.01,HBL,(i%2?1:-1)*.008,-i*.034,0);s.rotation.z=(i%2?1:-1)*.5;zz.add(s)}
  H.add(egg(K,.028,HBL,sd*.065,.19,.145,1.2,1,.4));
  const br=K.group();br.position.set(sd*.065,.19,.15);br.rotation.set(-.5,0,-sd*.35);H.add(br);br.add(K.cyl(.024,.03,.34,HWD,0,.17,0,6));
  const b1=K.cyl(.014,.02,.18,HWD2,0,.08,0,5);const g1=K.group();g1.position.y=.22;g1.rotation.z=sd*.7;br.add(g1);g1.add(b1);
  const g2=K.group();g2.position.y=.14;g2.rotation.z=-sd*.6;br.add(g2);g2.add(K.cyl(.012,.018,.14,HWD2,0,.06,0,5));
  const tip=K.cone(.02,.08,HWD,0,.38,0,5);br.add(tip)}
 g.scale.setScalar(1.2);g.userData.b=b;return g}
function hanamiIdle(K,me,t){const b=me.b;if(b&&b.scarf)b.scarf.rotation.x=Math.sin(t*1.5)*.15}
F.hanami={height:2.2,idle:hanamiIdle,rest:{aRz:.12,aLz:-.12,aRf:-.2,aLf:-.2},build:K=>hanamiBuild(K)};
// a root surging up out of the ground at p: a tapered chain of pale-brown wood that rises and bends toward target
function root(K,p,n=6,r=.11,col=0x8a6a44){const g=K.group();g.position.copy(p);let par=g;const seg=[];for(let i=0;i<n;i++){const s=K.group();s.position.y=i?.26:0;par.add(s);s.add(K.cyl(r*(1-i/(n+1))*.9,r*(1-(i-1)/(n+1))*.9,.3,i%2?col:0x7a5a38,0,.13,0,7));par=s;seg.push(s)}par.add(K.cone(r*.4,.2,col,0,.36,0,6));g.seg=seg;return g}
// Cursed Roots: he presses a palm to the ground; roots burst up round the enemy, coil their legs and drink their
// cursed energy, a green current running back down them to him (Slow; he heals on the drain)
MV.hanami_roots=(K,me,foe)=>{const o0=me.o;hold(K,me,2.2);
 swing(K,me,[[0,REST],[.25,{crouch:.5,lean:.55,aL:-1.3,aLz:-.2,aLf:-.2}],[1.7,{crouch:.45,lean:.5,aL:-1.3,aLf:-.2}],[2.0,REST]],{rate:12});
 K.at(.4,()=>{if(me.o!==o0)return;K.impact(.05,1.2);for(let i=0;i<5;i++){const a=i/5*6.28;const p=foe.pos.clone().setY(0).add(K.V(Math.cos(a)*.45,0,Math.sin(a)*.45));const rt=root(K,p,6,.09);rt.scale.setScalar(.01);K.dust(p,3,.15,0x6a5a46,.6);
   K.add(rt,(e)=>{const k=clamp01((e.t-i*.04)/.3),dn=clamp01((e.t-1.4)/.35);rt.scale.setScalar(Math.max(.01,.9*ease(k)*(1-dn)));rt.rotation.y=-a+Math.PI/2;rt.seg.forEach((s,j)=>{s.rotation.z=.32*Math.min(1,k*1.2)+Math.sin(e.t*3+j)*.04});return dn<1})}
  K.pose(foe,{crouch:.25,lean:.15,aR:-.4,aRz:-.3,aL:-.4,aLz:.3},.4)});
 K.at(.8,()=>{if(me.o!==o0)return;for(let i=0;i<10;i++){const s=glowBox(K,.08,.08,.08,0x8ae86a,.85);s.castShadow=false;s.visible=false;K.add(s,(e)=>{const tt=e.t-i*.08;if(tt<0)return true;s.visible=true;const k=clamp01(tt/.45);s.position.lerpVectors(foe.pos.clone().setY(.3),K.chest(me),k);s.material.opacity=.85*(1-k*.6);return k<1})}healGlow(K,me,0x8ae86a,1.2,1.0,.5)});
 return .5};
// Cursed Bud: the cloth slips off the bloom on his shoulder; it opens and spits a spray of seed buds that stick to the
// enemy and sprout, digging in as they feed, then burst in little puffs of pollen
MV.hanami_bud=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const b=me.b;
 swing(K,me,[[0,REST],[.25,{twist:-.4,lean:.1,aL:-.5,aLz:-.5,look:.1}],[1.4,{twist:-.35,lean:.1}],[1.8,REST]],{rate:12});
 K.at(.3,()=>{if(me.o!==o0||!b.bloom)return;const cl=b.bloom.children[1];const pet=[];for(let i=0;i<6;i++){const p=egg(K,.08,0xf0a0c0,0,0,0,1,.3,1.6);const a=i/6*6.28;p.position.set(Math.cos(a)*.08,.12,Math.sin(a)*.08);p.rotation.set(Math.sin(a)*-.6,0,Math.cos(a)*.6);p.scale.multiplyScalar(.01);b.bloom.add(p);pet.push(p)}
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.3),dn=clamp01((e.t-1.2)/.3);cl.position.y=.07-.05*k;cl.scale.y=.55*(1-k*.6);for(const p of pet){const s=Math.max(.01,ease(k)*(1-dn));p.scale.set(s,.3*s,1.6*s)}if(dn>=1){for(const p of pet)b.bloom.remove(p);cl.position.y=.07;cl.scale.y=.55}return dn<1})});
 K.at(.55,()=>{if(me.o!==o0||!b.bloom)return;me.o.updateMatrixWorld(true);const src=b.bloom.localToWorld(K.V(0,.15,0));for(let i=0;i<9;i++){const sd=egg(K,.05,0x8a6a44,0,0,0,1,1.3,1);sd.visible=false;const off=K.V((Math.random()-.5)*.35,(Math.random()-.2)*(foe.h||1.7)*.5,(Math.random()-.5)*.35);
   K.add(sd,(e)=>{const tt=e.t-i*.04;if(tt<0)return true;sd.visible=true;const k=clamp01(tt/.3);const q=K.chest(foe).add(off);sd.position.lerpVectors(src,q,k);sd.position.y+=Math.sin(Math.PI*k)*.4;if(k>=1){sd.position.copy(q);const g=clamp01((tt-.3)/.4);sd.scale.set(1+g*.6,1.3+g*1.4,1+g*.6);if(tt>.9&&!sd.userData.b){sd.userData.b=1;K.ring(q,0xf0d070,.18,.06,.14);sd.visible=false}}return tt<1})}
  K.at(.35,()=>{K.impact(.06,1.4);K.knock(foe,.15,.02);spray(K,K.chest(foe),0x9a1020,1)});K.at(.85,()=>{K.impact(.05,1.2);K.pose(foe,{crouch:.2,lean:.25,look:.3},.4)})});
 return .9};
// Flower Field: he spreads his arms and the ground round him blooms: a wide ring of flowers opens outward over the
// stage (calm and lovely, the trap that disarms), and his wounds close as the petals breathe
MV.hanami_field=(K,me,foe)=>{const o0=me.o;hold(K,me,2.4);
 swing(K,me,[[0,REST],[.3,{aR:-.4,aRz:1.1,aL:-.4,aLz:-1.1,look:-.15,lean:-.06}],[1.9,{aR:-.3,aRz:1.0,aL:-.3,aLz:-1.0}],[2.3,REST]],{rate:10});
 const fl=[];const C=me.pos.clone().setY(0);for(let i=0;i<34;i++){const a=i*2.4,r=.6+Math.sqrt(i/34)*2.4;const g=K.group(K.cyl(.012,.012,.18,0x4a8a3a,0,.09,0,4),egg(K,.07,[0xf0a0c0,0xffffff,0xf0e070,0xc8a0f0][i%4],0,.19,0,1,.35,1),egg(K,.025,0xf0c040,0,.21,0,1,.6,1));g.position.copy(C).add(K.V(Math.cos(a)*r,0,Math.sin(a)*r));g.scale.setScalar(.01);fl.push([g,r])}
 K.at(.35,()=>{if(me.o!==o0)return;for(const [g,r] of fl)K.add(g,(e)=>{const k=clamp01((e.t-r*.15)/.25),dn=clamp01((e.t-1.7)/.4);g.scale.setScalar(Math.max(.01,1.4*ease(k)*(1-dn)));return dn<1});healGlow(K,me,0xb8f0a0,1.5,1.3,.6)});
 return .5};
// Wooden Arm: his black arm grows out into a long wooden branch that lashes across and strikes the enemy, splinters
// flying, then draws back into his arm
MV.hanami_arm=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const b=me.b;
 swing(K,me,[[0,REST],[.2,{aR:-.8,aRz:1.2,aRf:-.4,twist:.45}],[.45,{aR:-1.5,aRz:-.2,aRf:-.05,twist:-.35,lean:.15},'snap'],[1.2,REST]],{rate:14});
 const br=K.group();let gp=null;K.at(.15,()=>{if(me.o!==o0)return;gp=K.group();gp.position.y=-.3;b.aRf.add(gp);gp.add(br);for(let i=0;i<5;i++)br.add(K.cyl(.05-i*.007,.055-i*.007,.3,i%2?0x7a5a38:0x8a6a44,0,-.15-i*.28,0,7));br.add(K.cone(.025,.2,0x8a6a44,0,-1.5,0,6));br.children[5].rotation.x=Math.PI;br.scale.set(1,.01,1);
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.25),dn=clamp01((e.t-.75)/.3);br.scale.y=Math.max(.01,ease(k)*(1-dn));if(dn>=1&&gp.parent)gp.parent.remove(gp);return dn<1})});
 K.at(.45,()=>{if(me.o!==o0)return;const c=K.chest(foe);K.impact(.07,1.6);K.knock(foe,.35,.06);spray(K,c,0x9a1020,1);for(let i=0;i<6;i++){const s=K.box(.03,.1,.03,0xc8a878,c.x,c.y,c.z);const v=K.V((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2);let land=0;K.add(s,(e,dt)=>{if(!land){v.y-=9.8*dt;s.position.addScaledVector(v,dt);s.rotation.x+=dt*9;if(s.position.y<=.02){s.position.y=.02;land=1;s.rotation.set(Math.PI/2,0,Math.random()*3)}}return e.t<1.6})}});
 return .45};
// KO finisher (Hanami wins): he lifts the cloth from his shoulder and the great bloom opens; the ground heaves and a
// thicket of roots bursts up under the hero and hoists them high; wooden balls (Kinomari) circle and fire pointed
// branches into them; the roots let go, the hero drops into the flower field that has sprung up and lies there as buds
// open all over them
FIN.hanami=(K,me,foe)=>{const b=me.b;me.flags.hold=K.now()+6;foe.flags.fin=1;K.flag(foe,'hold',6);const C=foe.pos.clone().setY(0);
 K.pose(me,{aL:-2.4,aLz:-.3,aLf:-.4,twist:-.3,look:-.1},.4);
 K.at(.3,()=>{if(!b.bloom)return;const pet=[];for(let i=0;i<8;i++){const p=egg(K,.11,0xf0a0c0,0,0,0,1,.3,1.6);const a=i/8*6.28;p.position.set(Math.cos(a)*.1,.14,Math.sin(a)*.1);p.rotation.set(Math.sin(a)*-.7,0,Math.cos(a)*.7);p.scale.multiplyScalar(.01);b.bloom.add(p);pet.push(p)}K.add(K.group(),(e)=>{const k=clamp01(e.t/.35);for(const p of pet){const s=Math.max(.01,ease(k));p.scale.set(s,.3*s,1.6*s)}return k<1})});
 // the roots heave the ground and lift the hero
 const rts=[];K.at(.8,()=>{K.impact(.12,2.4);if(S3.fin&&S3.fin.cracks)try{S3.fin.cracks(K,C,7,1.8)}catch(e){}for(let i=0;i<6;i++){const a=i/6*6.28;const p=C.clone().add(K.V(Math.cos(a)*.35,0,Math.sin(a)*.35));const rt=root(K,p,9,.16);rt.scale.setScalar(.01);rts.push(rt);K.dust(p,4,.2,0x6a5a46,.8);
   K.add(rt,(e)=>{const k=clamp01((e.t-i*.03)/.4);rt.scale.setScalar(Math.max(.01,ease(k)));rt.rotation.y=-a+Math.PI/2;rt.seg.forEach((s,j)=>{s.rotation.z=.035+Math.sin(e.t*2+j+i)*.03});return !rt.userData.gone})}
  foe.flags.gone=1;const a=foe.pos.clone();K.pose(foe,{lean:-.3,look:.4,aR:-.6,aRz:.8,aL:-.6,aLz:-.8,lL:-.3,lR:.2},.3);K.add(K.group(),(e)=>{const k=clamp01(e.t/.45);foe.pos.copy(a).setY(2.3*ease(k));foe.o.position.copy(foe.pos);return e.t<1.9})});
 // Kinomari: three wooden balls rise round the hero and fire branch spikes into them
 K.at(1.4,()=>{for(let i=0;i<3;i++){const ball=egg(K,.2,0x8a6a44,0,0,0);ball.scale.setScalar(.01);const a=i/3*6.28;K.add(ball,(e)=>{const k=clamp01(e.t/.3);ball.scale.setScalar(Math.max(.01,ease(k)));ball.position.copy(C).add(K.V(Math.cos(a+e.t)*1.4,2.0+Math.sin(e.t*3+i)*.15,Math.sin(a+e.t)*1.4));
   if(e.t>.5+i*.15&&!ball.userData.f){ball.userData.f=1;const p=ball.position.clone(),q=foe.pos.clone().add(K.V(0,.8,0));const sp=K.cone(.04,.55,0xc8a878,0,0,0,5);sp.castShadow=false;K.add(sp,(e2)=>{const k2=clamp01(e2.t/.12);sp.position.lerpVectors(p,q,k2);sp.lookAt(q);sp.rotateX(Math.PI/2);if(k2>=1&&!sp.userData.h){sp.userData.h=1;K.impact(.07,1.5);spray(K,q,0x9a1020,1)}return e2.t<.9})}
   if(e.t>1.3){const s=Math.max(.01,1-(e.t-1.3)/.2);ball.scale.setScalar(s)}return e.t<1.5})}});
 // the roots let go and sink; the hero falls into a flower field and lies on their back as buds open over them
 K.at(3.2,()=>{for(const rt of rts)K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);rt.scale.setScalar(Math.max(.01,1-k));if(k>=1)rt.userData.gone=1;return k<1});
  const a=foe.pos.clone(),L=C.clone();const d=me.pos.clone().sub(C).setY(0).normalize();K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);foe.pos.lerpVectors(a,L,k*k);foe.o.position.copy(foe.pos);foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(-d.x,-d.z);foe.o.rotation.x=-Math.PI/2*k;return k<1});
  K.at(.4,()=>{K.impact(.1,2);K.dust(C,10,.3,0x6a5a46,1.2);for(let i=0;i<26;i++){const ang=i*2.4,r=.4+Math.sqrt(i/26)*1.6;const g=K.group(K.cyl(.012,.012,.16,0x4a8a3a,0,.08,0,4),egg(K,.065,[0xf0a0c0,0xffffff,0xf0e070,0xc8a0f0][i%4],0,.17,0,1,.35,1),egg(K,.022,0xf0c040,0,.19,0,1,.6,1));g.position.copy(C).add(K.V(Math.cos(ang)*r,0,Math.sin(ang)*r));g.scale.setScalar(.01);K.add(g,(e)=>{const k=clamp01((e.t-r*.2)/.3);g.scale.setScalar(Math.max(.01,1.3*ease(k)));return true})}})});
 K.at(3.9,()=>K.pose(me,{aL:-.4,aLz:-.2,twist:0,look:.1,aR:-.3},.5));
 return 4.6};

// ================= Cart & Jaw Titans (Attack on Titan, Marley's forces; Levi's story fight) =================
// Cart Titan (Pieck): a 4 m titan that walks on all fours; long dark hair hanging over a long face with heavy-lidded
// eyes; in Marley's service she wears an armoured saddle on her back carrying an anti-personnel cannon crewed by
// soldiers, and armour plates on the head and flanks. Jaw Titan (Porco): smaller and fast, lean and crouched, pale skin,
// long dark-blond hair, its jaws and claws hardened into white armour; it bites through almost anything.
const CTS=0xd2a88e,CTS2=0xb88a72,CTH=0x2e2420,CTA=0x6a6a62,CTA2=0x4a4a44,JWS=0xe0c0a8,JWH=0x8a6a3a,JWA=0xf2eee4;
function cartBuild(K){const {g,b}=person(K,{top:CTS,pants:CTS,sleeve:CTS,cuff:CTS,hand:CTS,skin:CTS,shoe:CTS2,wrap:CTS,hip:.62,legH:.58,neck:.5,white:CTS,eye:CTS,brow:CTS,mouth:CTS,bw:.4,bd:.3});
 noTorsoBox(b,.4);b.head.traverse(m=>{if(m.isMesh)m.visible=false});
 // a long horizontal body from the hips forward: haunches, ribs, a deep chest; the arms are the front legs, moved forward
 const S=S3.zk;const tor=K.group();b.body.add(tor);tor.add(egg(K,.3,CTS,0,.18,.05,1.0,.85,1.15),egg(K,.3,CTS,0,.2,.45,1.02,.9,1.1),egg(K,.32,CTS,0,.18,.82,1.0,.95,.95),egg(K,.2,CTS2,0,.0,.6,.9,.5,1.6));
 for(const [sd,a] of [[-1,b.aL],[1,b.aR]]){a.position.set(sd*.26,.1,.95);a.add(egg(K,.11,CTS,0,-.16,0,1,1.8,1))}for(const f of [b.aLf,b.aRf])f.add(egg(K,.09,CTS,0,-.1,0,1,1.8,1),egg(K,.1,CTS2,0,-.27,.04,1.1,.5,1.3));
 // the head out in front on a short neck: a long face, dark hair hanging down both sides, sleepy eyes, wide mouth
 b.head.position.set(0,.28,1.12);const H=b.head;H.add(egg(K,.21,CTS,0,.06,.06,.95,1.05,1.15),egg(K,.12,CTS2,0,-.07,.14,1.1,.5,1));
 for(const sd of [-1,1])H.add(egg(K,.035,0xe8d8d0,sd*.08,.09,.25,1.3,.6,.4),egg(K,.03,0x3a2a20,sd*.08,.1,.262,1.3,.35,.3));H.add(K.box(.12,.012,.01,0x6a3a32,0,-.04,.262));
 const hr=K.group();H.add(hr);hr.add(egg(K,.23,CTH,0,.16,.0,1.0,.6,1.1));for(let i=0;i<10;i++){const a=-1.6+i*.36;if(Math.abs(a)<.5)continue;const lk=K.group();lk.position.set(Math.sin(a)*.2,.16,Math.cos(a)*.18);lk.rotation.y=a;hr.add(lk);lk.add(K.box(.08,.5,.04,i%2?CTH:0x3a2e28,0,-.22,0))}
 for(const sd of [-1,1]){const fr=K.box(.06,.3,.04,CTH,sd*.1,.08,.21);fr.rotation.z=sd*.1;hr.add(fr)}
 // the armoured saddle on her back with the anti-personnel cannon (turret b.gun, barrel b.barrel)
 const sad=K.group();sad.position.set(0,.47,.42);tor.add(sad);sad.add(K.box(.5,.06,.72,CTA,0,0,0),K.box(.54,.14,.08,CTA2,0,.07,.34),K.box(.54,.14,.08,CTA2,0,.07,-.34));for(const sd of [-1,1])sad.add(K.box(.04,.4,.5,0x5a4a32,sd*.31,-.18,0));
 const gun=K.group();gun.position.set(0,.1,.08);sad.add(gun);gun.add(K.cyl(.1,.12,.1,CTA2,0,.05,0,10),K.box(.16,.12,.24,CTA,0,.14,0));const bar=K.group();bar.position.set(0,.16,.08);gun.add(bar);const tube=K.cyl(.04,.05,.6,0x34343a,0,0,.3,8);tube.rotation.x=Math.PI/2;bar.add(tube);b.gun=gun;b.barrel=bar;
 // her armour: a helmet plate over the crown, flank plates
 b.helm=K.group(egg(K,.2,CTA,0,.22,.02,1.05,.45,1.2));H.add(b.helm);b.helm.visible=false;b.flanks=K.group();tor.add(b.flanks);for(const sd of [-1,1])b.flanks.add(egg(K,.24,CTA,sd*.26,.2,.45,.35,.8,1.4));b.flanks.visible=false;
 g.scale.setScalar(2.1);g.userData.b=b;return g}
F.cart={height:3.0,back:1.4,rest:{aR:-.05,aL:-.05},build:K=>cartBuild(K)};
function jawBuild(K){const {g,b}=person(K,{top:JWS,pants:JWS,sleeve:JWS,cuff:JWS,hand:JWS,skin:JWS,shoe:JWA,wrap:JWS,hip:.86,legH:.8,neck:.66,white:JWS,eye:JWS,brow:JWS,mouth:JWS,bw:.38,bd:.24});
 noTorsoBox(b,.38);b.head.traverse(m=>{if(m.isMesh)m.visible=false});
 // lean, ropey muscle: chest, ribs, a tight waist
 b.body.add(egg(K,.21,JWS,0,.44,0,1.05,.9,.72),egg(K,.16,JWS,0,.2,0,.9,1.0,.7));for(const [y,w] of [[.32,.26],[.26,.22]])b.body.add(K.box(w,.012,.01,0xc49a84,0,y,.12));for(const sd of [-1,1])b.body.add(egg(K,.1,JWS,sd*.22,.56,0,1,.8,1));
 // hardened claws: white armour from the knuckles to long hooked tips
 for(const f of [b.aLf,b.aRf]){for(let i=0;i<4;i++){const c=K.cone(.025,.2,JWA,(i-1.5)*.03,-.36,.03,5);c.rotation.x=Math.PI+.4;f.add(c)}f.add(egg(K,.07,JWA,0,-.25,.01,1.1,.7,1))}
 // the head: a heavy brow, hard white armour over the whole jaw like a beak with a row of fangs, long dark-blond hair
 const H=b.head;H.add(egg(K,.16,JWS,0,.18,-.01,1,1.0,1.05));for(const sd of [-1,1])H.add(egg(K,.028,0x2a1a14,sd*.06,.2,.145,1.3,.6,.4));H.add(K.box(.2,.03,.04,0xc49a84,0,.235,.14));
 const jw=K.group();jw.position.set(0,.12,.06);H.add(jw);jw.add(egg(K,.13,JWA,0,-.02,.08,1.05,.6,1.0));for(let i=0;i<7;i++){const t=K.cone(.014,.05,0xffffff,(i-3)*.025,-.06,.17,4);t.rotation.x=Math.PI;jw.add(t)}
 const lj=K.group();lj.position.set(0,.04,.0);H.add(lj);lj.add(egg(K,.11,JWA,0,-.05,.1,1.0,.5,.95));for(let i=0;i<6;i++)lj.add(K.cone(.012,.04,0xffffff,(i-2.5)*.025,-.02,.17,4));b.jaw=lj;
 const hr=K.group();H.add(hr);hr.add(egg(K,.17,JWH,0,.27,-.02,1.02,.5,1.05));for(let i=0;i<9;i++){const a=-1.7+i*.42;if(Math.abs(a)<.4)continue;const lk=K.group();lk.position.set(Math.sin(a)*.15,.25,Math.cos(a)*.14-.02);lk.rotation.y=a;hr.add(lk);lk.add(K.box(.07,.38,.035,i%2?JWH:0x7a5a30,0,-.17,0))}
 g.scale.setScalar(1.75);g.userData.b=b;return g}
F.jawtitan={height:3.2,rest:{aR:-.3,aRz:.3,aRf:-.6,aL:-.3,aLz:-.3,aLf:-.6},build:K=>jawBuild(K)};
// the cannon on her back turns to the target and fires: muzzle flash, a puff of smoke, the shell bursts on the enemy
function cartFire(K,me,tg,onHit){const b=me.b;if(!b.barrel)return;me.o.updateMatrixWorld(true);const q=tg();const gw=b.gun.getWorldPosition(K.V());const d=q.clone().sub(gw);
 const yaw=Math.atan2(d.x,d.z)-me.o.rotation.y;b.gun.rotation.y=yaw;b.barrel.rotation.x=-Math.atan2(d.y,Math.hypot(d.x,d.z))*.6;me.o.updateMatrixWorld(true);const m=b.barrel.localToWorld(K.V(0,0,.62));
 const fl=glowBox(K,.2,.2,.2,0xffd890);fl.castShadow=false;fl.position.copy(m);K.add(fl,(e)=>{fl.scale.setScalar(1+e.t*6);fl.material.opacity=.9*(1-e.t/.12);return e.t<.12});
 for(let i=0;i<5;i++){const s=egg(K,.15,0xe8e6e0,m.x,m.y,m.z);s.material=K.BM(0xe8e6e0,.6);s.castShadow=false;const v=K.V((Math.random()-.5)*.4,.4+Math.random()*.3,(Math.random()-.5)*.4);K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.scale.setScalar(1+e.t*2.5);s.material.opacity=.6*(1-e.t/1.1);return e.t<1.1})}
 const sh=egg(K,.07,0x2a2a2e,m.x,m.y,m.z);K.add(sh,(e)=>{const k=clamp01(e.t/.12);sh.position.lerpVectors(m,q,k);if(k>=1){K.impact(.1,2);K.ring(q,0xffd080,.6,.18,.3);for(let i=0;i<8;i++){const s=egg(K,.12,i%2?0xff8a2a:0xffd060,q.x,q.y,q.z);s.material=K.BM(i%2?0xff8a2a:0xffd060,.9);s.castShadow=false;const v=K.V((Math.random()-.5)*2,Math.random()*1.6,(Math.random()-.5)*2);K.add(s,(e2,dt)=>{s.position.addScaledVector(v,dt);s.scale.setScalar(1+e2.t*2.5);s.material.opacity=.9*(1-e2.t/.45);return e2.t<.45})}onHit&&onHit(q);return false}return true})}
// Anti-Personnel Cannon: she plants her front legs and lowers her head; the cannon on her back swings round and fires
// twice, each shell bursting on the enemy
MV.cart_cannon=(K,me,foe)=>{const o0=me.o;hold(K,me,1.8);
 swing(K,me,[[0,REST],[.2,{crouch:.12,look:.2,aR:.1,aL:.1}],[1.4,{crouch:.12,look:.2}],[1.7,REST]],{rate:10});
 for(const t of [.45,.9])K.at(t,()=>{if(me.o!==o0)return;cartFire(K,me,()=>K.chest(foe),()=>{K.knock(foe,.35,.08);spray(K,K.chest(foe),0x9a1020,1)})});
 return .57};
// Cart Titan Armor: Marley's armour goes on: a plated helmet settles over her crown and plates close over her flanks,
// she braces (Shield)
MV.cart_armor=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const b=me.b;
 swing(K,me,[[0,REST],[.25,{crouch:.2,look:-.25}],[.7,{crouch:.05,look:.05}],[1.3,REST]],{rate:10});
 K.at(.25,()=>{if(me.o!==o0)return;for(const [gr,dy] of [[b.helm,.5],[b.flanks,.4]]){if(!gr)continue;gr.visible=true;const y0=gr.position.y;gr.position.y=y0+dy;K.add(K.group(),(e)=>{const k=clamp01(e.t/.25);gr.position.y=y0+dy*(1-ease(k));if(k>=1)K.impact(.04,1);return k<1})}});
 K.at(.55,()=>{if(me.o!==o0)return;K.ring(K.chest(me),0xc8c8c0,.9,.15,.3)});return .55};
// a Jaw Titan bursts in beside her from the side, running low on all fours
function jawIn(K,me,foe,t=0){const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const to=me.pos.clone().setY(0).addScaledVector(sd,1.2).addScaledVector(d,.5),from=to.clone().addScaledVector(sd,2.8).addScaledVector(d,-1.2);
 const n=spawn(K,'jawtitan',from,K.toward(me));n.full=true;n.pose={crouch:.45,lean:.6,aR:-.9,aL:-.9};enterRun(K,n,from,to,t,.4);return n}
// Jaw Titan Bite: the Jaw Titan races in, leaps and clamps its armoured jaws on the enemy, wrenches, and springs away
// (Devour: Pieck's side heals on it)
MV.jaw_bite=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const n=jawIn(K,me,foe,0);let a=null;
 K.at(.5,()=>{if(!n.o.parent)return;face(n,foe.pos);a=n.o.position.clone();const q=foe.pos.clone().addScaledVector(foe.pos.clone().sub(a).setY(0).normalize(),-.55).setY(0);n.pose={crouch:.2,lean:.75,look:-.3,aR:-1.6,aRz:.4,aL:-1.6,aLz:-.4};
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.22);n.o.position.lerpVectors(a,q,ease(k));n.o.position.y=Math.sin(Math.PI*k)*.6;return k<1})});
 K.at(.55,()=>{if(n.b&&n.b.jaw)n.b.jaw.rotation.x=.6});
 K.at(.72,()=>{if(n.b&&n.b.jaw)n.b.jaw.rotation.x=0;const c=K.chest(foe);K.impact(.1,2.2);K.knock(foe,.2,.04);spray(K,c,0x9a1020,2);K.ring(c,0xffffff,.4,.12,.2);K.pose(foe,{lean:-.3,look:.35,aR:-.5,aRz:.5,aL:-.5,aLz:-.5},.3);healGlow(K,me,0xffc8b0,.9,.8,.35)});
 K.at(.95,()=>{if(n.b)n.pose={crouch:.45,lean:.6,aR:-.9,aL:-.9}});S3.ex(K,n,me,1.2,'run');return .72};
// Jaw Titan Claws: a quick double rake with the hardened claws, left then right, sparks off the armour
MV.jaw_claws=(K,me,foe)=>{const o0=me.o;hold(K,me,1.8);const n=jawIn(K,me,foe,0);
 K.at(.45,()=>{if(!n.o.parent)return;face(n,foe.pos);const a=n.o.position.clone(),q=foe.pos.clone().addScaledVector(foe.pos.clone().sub(a).setY(0).normalize(),-.75).setY(0);K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.15);n.o.position.lerpVectors(a,q,ease(k));return k<1})});
 [[.62,{crouch:.3,lean:.4,aL:-2.2,aLz:-.7,aLf:-.2,twist:.4}],[.7,{crouch:.3,lean:.5,aL:-.6,aLz:.3,twist:-.3}],[.82,{crouch:.3,lean:.4,aR:-2.2,aRz:.7,aRf:-.2,twist:-.4}],[.9,{crouch:.3,lean:.5,aR:-.6,aRz:-.3,twist:.3}]].forEach(([t,p])=>K.at(t,()=>{if(n.o.parent)n.pose=p}));
 for(const t of [.7,.9])K.at(t,()=>{const c=K.chest(foe);K.impact(.06,1.4);K.knock(foe,.12,.02);spray(K,c,0x9a1020,1);for(let i=0;i<3;i++){const s=fxBox(K,.02,.7,.02,0xfff0e0,.9);s.castShadow=false;s.position.copy(c).add(K.V((i-1)*.08,0,0));s.rotation.z=t<.8?.7:-.7;K.add(s,(e)=>{s.material.opacity=.9*(1-e.t/.15);return e.t<.15})}});
 S3.ex(K,n,me,1.15,'run');return .7};
// KO finisher (the Titans win): Pieck's cannon crew fire a barrage that drives the enemy up off the ground to dodge;
// the Jaw Titan leaps from beside her and catches them in its jaws in mid-air, lands, shakes them like a dog and slams
// them down into the field; the Jaw stands over them, jaws open, and Pieck lifts her head
FIN.cart=(K,me,foe)=>{me.flags.hold=K.now()+6;foe.flags.fin=1;K.flag(foe,'hold',6);const C=foe.pos.clone().setY(0),d=C.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 K.pose(me,{crouch:.12,look:.2},.3);
 // the barrage: shells burst round the enemy's feet, the last right under them, and they jump
 [[.4,-.7],[.75,.6],[1.05,0]].forEach(([t,s])=>K.at(t,()=>cartFire(K,me,()=>C.clone().addScaledVector(sd,s).addScaledVector(d,-.2).setY(.1),(q)=>{const S=S3.fin||{};if(S.crater)S.crater(K,q.clone().setY(0),.55);K.dust(q.clone().setY(0),6,.25,0x5a5a3a,1)})));
 K.at(1.15,()=>{foe.flags.gone=1;const a=foe.pos.clone();K.pose(foe,{crouch:0,lL:-.6,lR:.4,aR:-2.2,aRz:.4,aL:-2.2,aLz:-.4,look:.3},.15);K.add(K.group(),(e)=>{const k=clamp01(e.t/.45);foe.pos.copy(a).setY(2.2*Math.sin(Math.PI/2*k));foe.o.position.copy(foe.pos);return e.t<.6})});
 // the Jaw leaps from beside her and snaps them out of the air
 const from=me.pos.clone().setY(0).addScaledVector(sd,1.3);let n=null;K.at(.6,()=>{n=spawn(K,'jawtitan',from.clone().addScaledVector(sd,2.5),K.toward(me));n.full=true;n.pose={crouch:.45,lean:.6,aR:-.9,aL:-.9};enterRun(K,n,from.clone().addScaledVector(sd,2.5),from,0,.4)});
 K.at(1.35,()=>{if(!n||!n.o.parent)return;face(n,C);n.pose={crouch:0,lean:.7,look:-.2,aR:-2.4,aRz:.3,aL:-2.4,aLz:-.3,lL:-.8,lR:.5};if(n.b.jaw)n.b.jaw.rotation.x=.7;const a=n.o.position.clone();
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.3);n.o.position.lerpVectors(a,C.clone().addScaledVector(d,-.5),ease(k));n.o.position.y=Math.sin(Math.PI*k*.5)*1.1;return k<1})});
 K.at(1.65,()=>{if(!n||!n.o.parent)return;if(n.b.jaw)n.b.jaw.rotation.x=.05;K.impact(.14,2.8);spray(K,K.chest(foe),0x9a1020,2.5);K.pose(foe,{lean:.6,look:.5,aR:.4,aL:.4,lL:.2,lR:-.2},.1);
  // carried in the jaws as the Jaw drops and lands; then it shakes them and slams them down
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.3);n.o.position.y=1.1*(1-k*k);n.o.updateMatrixWorld(true);const m=n.b.head.localToWorld(K.V(0,.05,.26));foe.pos.copy(m).add(K.V(0,-(foe.h||1.7)*.55,0));foe.o.position.copy(foe.pos);if(e.t>.3&&e.t<1.0){const w=Math.sin(e.t*30)*.25;n.o.rotation.y+=w*.08;n.pose={crouch:.3,lean:.6,look:w,aR:-.9,aL:-.9}}return e.t<1.05})});
 K.at(2.75,()=>{if(!n||!n.o.parent)return;n.pose={crouch:.5,lean:1.0,look:.4,aR:-.4,aL:-.4};if(n.b.jaw)n.b.jaw.rotation.x=.5;const a=foe.pos.clone(),L=a.clone().setY(0).addScaledVector(sd,.4);K.add(K.group(),(e)=>{const k=clamp01(e.t/.15);foe.pos.lerpVectors(a,L,k);foe.o.position.copy(foe.pos);foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(sd.x,sd.z);foe.o.rotation.x=Math.PI/2*k;return k<1});
  K.at(.15,()=>{K.impact(.16,3);K.dust(L,12,.35,0x5a5a3a,1.3);const S=S3.fin||{};if(S.crater)S.crater(K,L,1.0)})});
 K.at(3.4,()=>{if(n&&n.o.parent){n.pose={crouch:.2,lean:.3,look:-.25,aR:-.5,aRz:.4,aL:-.5,aLz:-.4};if(n.b.jaw)n.b.jaw.rotation.x=.35}K.pose(me,{crouch:0,look:-.25},.5)});
 return 4.4};

// ================= Aura's Headless Army (Frieren; Frieren's story fight; figure S3.figs.headless) =================
// Aura's soldiers: knights in dark plate with nothing above the gorget, moved like puppets by her Scale; they march in
// silent ranks, cut with long swords, and fight on however often they fall.
function knight(K,me,p,t=0,face0){const n=spawn(K,'headless',p,face0||K.toward(me));n.full=true;n.pose={...REST};return n}
// Headless Soldier Blade: he lifts the long sword two-handed over the empty gorget and brings it straight down
MV.headless_blade=(K,me,foe)=>{const o0=me.o;hold(K,me,1.8);
 K.at(.05,()=>{if(me.o!==o0)return;const a=me.pos.clone(),to=spotBy(K,me,foe,1.15);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.35);me.pos.lerpVectors(a,to,ease(k));me.vel.set(0,0,0);return k<1})});
 swing(K,me,[[0,REST],[.4,{aR:-2.8,aRz:.15,aRf:-.3,aL:-2.7,aLz:-.2,aLf:-.4,lean:-.12,crouch:.05}],[.62,{aR:-.7,aRz:.05,aRf:-.1,aL:-.8,aLz:-.1,aLf:-.2,lean:.3,crouch:.25},'snap'],[1.3,{aR:-.5,aRf:-.2,lean:.1}],[1.6,REST]],{rate:14});
 K.at(.62,()=>{if(me.o!==o0)return;const c=K.chest(foe);K.impact(.08,1.8);K.knock(foe,.25,.04);spray(K,c,0x8a1020,1.5);const s=fxBox(K,.03,1.0,.03,0xe8e8f4,.9);s.castShadow=false;s.position.copy(c);K.add(s,(e)=>{s.material.opacity=.9*(1-e.t/.18);return e.t<.18})});
 return .62};
// Headless Armor Wall: two more knights march up and stand shoulder to shoulder with him; all three plant their
// swords point-down in front of them, a wall of plate (Shield); then they step back to their ranks
MV.headless_shield=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 const ns=[];for(const s of [-.75,.75]){const to=me.pos.clone().setY(0).addScaledVector(sd,s),from=to.clone().addScaledVector(d,-1.6);const n=knight(K,me,from);enterRun(K,n,from,to,0,.5);ns.push(n)}
 const plant={aR:-1.0,aRz:0,aRf:-1.5,aL:-1.0,aLz:0,aLf:-1.5,crouch:.08};
 K.at(.55,()=>{for(const n of ns)if(n.o.parent){face(n,foe.pos);n.pose={...plant}}});swing(K,me,[[0,REST],[.55,plant],[1.5,plant],[1.8,REST]],{rate:12});
 K.at(.75,()=>{K.impact(.05,1.2);for(const n of [me,...ns]){const p=(n.pos||n.o.position).clone().setY(0).addScaledVector(d,.45);K.dust(p,3,.15,0x5a4a3a,.6)}K.ring(K.chest(me),0x9b7cb6,1.0,.12,.3)});
 for(const n of ns)S3.ex(K,n,me,1.6,'walk');return .75};
// March of the Headless: a drumbeat with no drum: the ranks behind him march in place in perfect step, the ground
// thuds with each step and dust jumps (their swords quicken), and a fresh knight joins the line
MV.headless_march=(K,me,foe)=>{const o0=me.o;hold(K,me,2.4);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 const ns=[];for(const [s,b] of [[-.8,-.9],[0,-1.1],[.8,-.9]]){const to=me.pos.clone().setY(0).addScaledVector(sd,s).addScaledVector(d,b);const n=knight(K,me,to.clone().setY(-1.9));n.o.position.y=-1.9;ns.push(n);K.at(.1,()=>{K.dust(to,6,.2,0x5a4a3a,.9);K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.45);n.o.position.y=-1.9*(1-ease(k));return k<1})});K.at(.55,()=>{if(n.o.parent)face(n,foe.pos)})}
 for(let i=0;i<6;i++)K.at(.7+i*.22,()=>{const up=i%2;for(const n of ns)if(n.o.parent)n.pose={lL:up?-.7:0,lR:up?0:-.7,aR:up?.3:-.3,aL:up?-.3:.3};swing(K,me,[[0,{lL:up?-.7:0,lR:up?0:-.7}],[.18,{lL:0,lR:0}]],{rate:14});K.impact(.025,.7);for(const n of [me,...ns])K.dust((n.pos||n.o.position).clone().setY(0),2,.12,0x5a4a3a,.5)});
 K.at(2.05,()=>{for(const n of ns)if(n.o.parent)n.pose={...REST};healGlow(K,me,0x9b7cb6,.8,.8,.3)});for(const n of ns)S3.ex(K,n,me,2.1,'walk');return .7};
// KO finisher (the army wins): the ranks close: knights march in from every side round the enemy in a tightening
// ring; they raise their swords together and drive them in at once; when they draw back, the enemy drops, and the
// knights turn and march back into line behind the first, in step
FIN.headless=(K,me,foe)=>{me.flags.hold=K.now()+6;foe.flags.fin=1;K.flag(foe,'hold',6);const C=foe.pos.clone().setY(0);const ring=[];
 for(let i=0;i<6;i++){const a=i/6*6.28+.5;const to=C.clone().add(K.V(Math.cos(a)*1.05,0,Math.sin(a)*1.05)),from=C.clone().add(K.V(Math.cos(a)*3.6,0,Math.sin(a)*3.6));K.at(i*.08,()=>{const n=knight(K,me,from);enterRun(K,n,from,to,0,.9);ring.push(n);K.at(.95,()=>{if(n.o.parent)face(n,C)})})}
 K.pose(foe,{crouch:.2,lean:-.1,look:.2,aR:-1.0,aRz:.5,aL:-1.0,aLz:-.5},.5);
 K.at(1.6,()=>{for(const n of ring)if(n.o.parent)n.pose={aR:-2.4,aRz:.1,aRf:-1.4,aL:-2.3,aLf:-1.4,lean:-.1}});K.at(1.6,()=>K.pose(me,{aR:-2.4,aRf:-1.4,aL:-2.3,aLf:-1.4},.3));
 K.at(2.1,()=>{for(const n of ring)if(n.o.parent)n.pose={aR:-1.55,aRz:0,aRf:-1.5,aL:-1.5,aLf:-1.5,lean:.35,crouch:.15,lR:-.5};K.impact(.16,3);const c=K.chest(foe);for(let i=0;i<4;i++)spray(K,c,0x8a1020,1.5);K.ring(c,0xe8e8f4,.8,.2,.3);K.pose(foe,{crouch:.1,lean:0,look:-.4,aR:-.4,aRz:.9,aL:-.4,aLz:-.9},.08)});
 K.at(2.9,()=>{for(const n of ring)if(n.o.parent)n.pose={aR:-.6,aRf:-.3,aL:-.5,lean:-.1};const d=me.pos.clone().sub(C).setY(0).normalize();foe.flags.gone=1;const a=foe.pos.clone();K.pose(foe,{crouch:.5,lean:.5,look:.4,aR:.2,aL:.2},.3);
  K.at(.35,()=>K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(d.x,d.z);foe.o.rotation.x=Math.PI/2*ease(k);foe.o.position.copy(a);if(k>=1&&!foe.userData_l){foe.userData_l=1;K.impact(.06,1.4);K.dust(a,8,.25,0x5a4a3a,1)}return k<1}))});
 K.at(3.6,()=>{ring.forEach((n,i)=>{if(!n.o.parent)return;const a=n.o.position.clone();const back=me.pos.clone().setY(0).add(K.V(((i%3)-1)*.8,0,0)).addScaledVector(me.pos.clone().sub(C).setY(0).normalize(),.9+Math.floor(i/3)*.8);n.pose={...REST};face(n,back);K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01((e.t-i*.06)/.9);n.o.position.lerpVectors(a,back,k);const st=Math.sin(e.t*12);n.pose={lL:st>0?-.5:0,lR:st>0?0:-.5};if(k>=1){face(n,C);n.pose={...REST}}return k<1})})});
 return 4.8};

// ================= Lab 5 Guardians (Fullmetal Alchemist: Brotherhood; Edward's story fight) =================
// Number 48, the Slicer brothers: two souls bound by blood seals into one suit of armour (the older brother's seal in
// the helm, the younger's in the neck), dull green in Brotherhood, a samurai-style armour with a wide flared helm, the
// younger wields a katana; when Ed knocks the helm off the body fights on. Number 66, Barry the Chopper: a soul in an
// armour with a round helm, a butcher who fights with a huge meat cleaver and giggles while he chops.
const L5G=0x5e6e52,L5G2=0x48573e,L5G3=0x7a8a6a,L5D=0x2a2e26,BRA=0x6a6c70,BRA2=0x4a4c52;
function slicerBuild(K){const {g,b}=person(K,{top:L5G,pants:L5G2,sleeve:L5G,cuff:L5G2,hand:L5D,skin:L5D,shoe:L5G2,wrap:L5G2,hip:.92,legH:.86,neck:.74,white:L5D,eye:L5D,brow:L5D,mouth:L5D,bw:.44,bd:.28});
 noTorsoBox(b,.44);b.head.traverse(m=>{if(m.isMesh)m.visible=false});
 // breastplate, layered skirt plates (kusazuri), big rounded pauldrons, the dark gap at the neck with its blood seal
 b.body.add(egg(K,.25,L5G,0,.44,0,1.0,.95,.72),egg(K,.2,L5G2,0,.2,0,1.05,.8,.75));for(let i=0;i<3;i++){const s=K.cyl(.26+i*.03,.3+i*.03,.1,i%2?L5G2:L5G,0,.04-i*.09,0,12);s.scale.z=.75;b.body.add(s)}
 for(const sd of [-1,1]){const p=K.group();p.position.set(sd*.27,.58,0);b.body.add(p);for(let i=0;i<3;i++)p.add(egg(K,.13-i*.01,i%2?L5G2:L5G,sd*.03,-i*.07,0,1.15,.5,1.1));}
 b.body.add(K.cyl(.1,.12,.06,L5D,0,.66,0,10));{const sl=K.cyl(.07,.07,.01,0x9a1a1a,0,.695,0,12);sl.material=K.BM(0x9a1a1a,1);b.body.add(sl);b.seal=sl}
 // the helm: a rounded bowl, a wide flared neck guard, a crescent crest, a dark visor slit with two faint eye glints
 const H=b.head;b.helmG=K.group();H.add(b.helmG);const hg=b.helmG;hg.add(egg(K,.16,L5G,0,.17,0,1,1.0,1.05),egg(K,.16,L5D,0,.13,.03,.95,.6,.95));
 const ng=K.cyl(.17,.27,.12,L5G2,0,.08,-.02,12);ng.scale.z=.85;hg.add(ng);hg.add(K.box(.2,.03,.02,0x141414,0,.14,.162));for(const sd of [-1,1]){const e=egg(K,.012,0xf0e0a0,sd*.045,.142,.168,1.4,.7,.4);e.material=K.BM(0xf0e0a0,1);hg.add(e)}
 for(const sd of [-1,1]){const cr=K.cyl(.012,.02,.26,0xc8a840,sd*.08,.36,.07,5);cr.rotation.z=-sd*.55;hg.add(cr)}
 // the katana in the right hand: long, slightly curved by its two segments, a round guard, a wrapped grip
 const kt=K.group();kt.position.y=-.34;b.aRf.add(kt);kt.add(K.box(.04,.2,.04,0x2a2a30,0,0,0),K.cyl(.06,.06,.015,0xc8a840,0,-.11,0,10),K.box(.03,.5,.01,0xdcdce4,0,-.38,0),K.box(.03,.4,.01,0xdcdce4,0,-.8,.01));kt.children[3].rotation.x=.05;b.blade=kt;b.bladeLen=.9;
 g.scale.setScalar(1.12);g.userData.b=b;return g}
F.slicer={height:2.1,rest:{aR:-.35,aRz:.1,aRf:-.5},build:K=>slicerBuild(K)};
function barryBuild(K){const {g,b}=person(K,{top:BRA,pants:BRA2,sleeve:BRA,cuff:BRA2,hand:BRA2,skin:BRA2,shoe:BRA2,wrap:BRA2,hip:.9,legH:.86,neck:.72,white:L5D,eye:L5D,brow:L5D,mouth:L5D,bw:.4,bd:.26});
 noTorsoBox(b,.4);b.head.traverse(m=>{if(m.isMesh)m.visible=false});
 b.body.add(egg(K,.23,BRA,0,.44,0,1.0,.95,.72),egg(K,.18,BRA2,0,.2,0,1.0,.85,.72),K.cyl(.22,.25,.08,BRA2,0,.04,0,12));for(const sd of [-1,1])b.body.add(egg(K,.12,BRA,sd*.25,.57,0,1.1,.7,1.1));
 // a round helm with a raised ridge, a grille face with two round eye holes glowing red
 const H=b.head;H.add(egg(K,.16,BRA,0,.16,0,1,1.05,1),K.box(.02,.2,.28,BRA2,0,.24,0));for(let i=0;i<4;i++)H.add(K.box(.14,.01,.012,0x1a1a1c,0,.06+i*.025,.155));for(const sd of [-1,1]){H.add(egg(K,.03,0x1a1a1c,sd*.06,.18,.145,1,1,.4));const e=egg(K,.015,0xe83a2a,sd*.06,.18,.158,1,1,.4);e.material=K.BM(0xe83a2a,1);H.add(e)}
 // the cleaver: a big rectangular steel blade on a short wooden handle
 const cl=K.group();cl.position.y=-.34;b.aRf.add(cl);cl.add(K.box(.04,.18,.04,0x6a4226,0,0,0),K.box(.03,.36,.24,0xd0d0d8,0,-.26,.08),K.box(.034,.36,.03,0x8a8a92,0,-.26,.2));b.cleaver=cl;
 g.scale.setScalar(1.08);g.userData.b=b;return g}
F.barry={height:2.0,rest:{aR:-.3,aRz:.1,aRf:-.5},build:K=>barryBuild(K)};
const slash=(K,c,rz,col=0xf0f0f8,L=.9)=>{const s=fxBox(K,.03,L,.03,col,.9);s.castShadow=false;s.position.copy(c);s.rotation.z=rz;K.add(s,(e)=>{s.material.opacity=.9*(1-e.t/.16);return e.t<.16})};
// Barry's Cleaver: Barry the Chopper lurches in from the side giggling, and hacks: three butcher's chops, overhead,
// across, overhead, each one heavier
MV.barry_cleaver=(K,me,foe)=>{const o0=me.o;hold(K,me,2.2);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 const to=foe.pos.clone().setY(0).addScaledVector(d,-.95).addScaledVector(sd,.25),from=me.pos.clone().setY(0).addScaledVector(sd,2.2);const n=spawn(K,'barry',from,K.toward(me));n.full=true;n.pose={...REST};enterRun(K,n,from,to,0,.5);
 const keys=[[.55,{aR:-2.9,aRz:.2,aRf:-.6,lean:-.15}],[.68,{aR:-.6,aRf:-.1,lean:.3,crouch:.15}],[.85,{aR:-1.5,aRz:1.3,aRf:-.2,twist:.5}],[.97,{aR:-1.4,aRz:-.6,aRf:-.1,twist:-.4}],[1.12,{aR:-3.0,aRz:.1,aRf:-.7,lean:-.2}],[1.26,{aR:-.5,aRf:-.1,lean:.4,crouch:.25}]];
 K.at(.5,()=>{if(n.o.parent)face(n,foe.pos)});for(const [t,p] of keys)K.at(t,()=>{if(n.o.parent)n.pose=p});
 [[.68,0,.06],[.97,1.4,.05],[1.26,0,.1]].forEach(([t,rz,im])=>K.at(t,()=>{const c=K.chest(foe);K.impact(im,1.2+im*10);K.knock(foe,.12,.02);spray(K,c,0x9a1020,1.2);slash(K,c,rz,0xf0f0f8,1.0)}));
 K.at(1.45,()=>{if(n.o.parent)n.pose={aR:-.6,aRf:-1.4,look:-.25,lean:-.1}});S3.ex(K,n,me,1.7,'walk');return .68};
// Slicer's Blades: two fast katana cuts from Number 48, a rising diagonal and a flat return
MV.slicer_blades=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);
 K.at(.02,()=>{if(me.o!==o0)return;const a=me.pos.clone(),to=spotBy(K,me,foe,1.25);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.25);me.pos.lerpVectors(a,to,ease(k));me.vel.set(0,0,0);return k<1})});
 swing(K,me,[[0,REST],[.25,{aR:-.4,aRz:-.9,aRf:-.2,twist:.5,crouch:.2}],[.38,{aR:-2.4,aRz:.6,aRf:-.1,twist:-.5,crouch:.05},'snap'],[.55,{aR:-1.6,aRz:1.3,aRf:-.1,twist:-.3}],[.66,{aR:-1.5,aRz:-.7,aRf:-.1,twist:.5},'snap'],[1.2,REST]],{rate:16});
 for(const [t,rz] of [[.38,-.8],[.66,1.55]])K.at(t,()=>{if(me.o!==o0)return;const c=K.chest(foe);K.impact(.05,1.2);K.knock(foe,.1,.02);spray(K,c,0x9a1020,1);slash(K,c,rz)});
 return .38};
// Soul-Bound Armor: the plates settle and lock, a dull red glow bleeds from the neck where the blood seal is, and the
// armour stands braced, blade held across (Shield)
MV.lab5_armor=(K,me,foe)=>{const o0=me.o;hold(K,me,1.7);const b=me.b;
 swing(K,me,[[0,REST],[.3,{aR:-1.5,aRz:-.9,aRf:-.9,aL:-1.3,aLz:.6,aLf:-1.1,crouch:.2}],[1.3,{aR:-1.5,aRz:-.9,aRf:-.9,aL:-1.3,aLz:.6,aLf:-1.1,crouch:.2}],[1.6,REST]],{rate:12});
 K.at(.3,()=>{if(me.o!==o0)return;K.impact(.04,1);const p=me.b.body.localToWorld(K.V(0,.72,0));for(let i=0;i<5;i++){const s=egg(K,.08,0xc82a2a,p.x,p.y,p.z);s.material=K.BM(0xc82a2a,.5);s.castShadow=false;K.add(s,(e,dt)=>{s.position.y+=dt*.4;s.scale.setScalar(1+e.t*3);s.material.opacity=.5*(1-e.t/.8);return e.t<.8})}K.ring(K.chest(me),0x8a9a7a,.9,.14,.3)});
 return .5};
// Blood Seal: he lifts the helm off with his free hand; inside the empty neck the blood rune glows red, and its glow
// spills across the floor into a seal circle under the enemy that holds them in place (Slow); the helm goes back on
MV.lab5_seal=(K,me,foe)=>{const o0=me.o;hold(K,me,2.2);const b=me.b;const T=K.T;
 swing(K,me,[[0,REST],[.3,{aL:-2.8,aLz:-.1,aLf:-.7,look:0}],[1.6,{aL:-2.8,aLz:-.1,aLf:-.7}],[1.9,REST]],{rate:12});
 K.at(.45,()=>{if(me.o!==o0||!b.helmG)return;const y0=b.helmG.position.y;K.add(K.group(),(e)=>{const k=clamp01(e.t/.25),dn=clamp01((e.t-1.05)/.25);b.helmG.position.y=y0+.28*ease(k)*(1-dn);return dn<1});
  if(b.seal)K.add(K.group(),(e)=>{b.seal.material.color.setHex(e.t<1.2&&Math.sin(e.t*12)>0?0xff3a2a:0x9a1a1a);return e.t<1.3})});
 K.at(.7,()=>{if(me.o!==o0)return;const c=foe.pos.clone().setY(.04);const g=K.group();const r1=new T.Mesh(new T.RingGeometry(.7,.76,40),K.BM(0xd82a2a,.85)),r2=new T.Mesh(new T.RingGeometry(.45,.49,40),K.BM(0xd82a2a,.85));g.add(r1,r2);for(let i=0;i<3;i++){const l=K.box(1.3,.01,.03,0xd82a2a,0,.001,0);l.material=K.BM(0xd82a2a,.85);l.rotation.y=i*1.047;g.add(l)}
  g.children.forEach(m=>{if(m.geometry.type==='RingGeometry')m.rotation.x=-Math.PI/2;m.castShadow=false});g.position.copy(c);g.scale.setScalar(.01);
  K.add(g,(e)=>{const k=clamp01(e.t/.3),dn=clamp01((e.t-1.1)/.3);g.scale.setScalar(Math.max(.01,ease(k)));g.rotation.y=e.t*.6;g.children.forEach(m=>m.material.opacity=.85*(1-dn));return dn<1});K.pose(foe,{crouch:.25,lean:.1,aR:-.3,aL:-.3},.4)});
 return .7};
// KO finisher (the guardians win): Number 48 cuts; the enemy catches the blade and strikes back, knocking the helm off,
// and turns to watch it roll away: the headless body keeps fighting and cuts them down from behind (the brothers' trick),
// then Barry lurches in for one giggling chop; the helm is set back on the neck
FIN.slicer=(K,me,foe)=>{const b=me.b;me.flags.hold=K.now()+6;foe.flags.fin=1;K.flag(foe,'hold',6);const C=foe.pos.clone().setY(0),d=C.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 K.at(.02,()=>{const a=me.pos.clone(),to=C.clone().addScaledVector(d,-1.2);K.add(K.group(),(e)=>{const k=clamp01(e.t/.25);me.pos.lerpVectors(a,to,ease(k));me.vel.set(0,0,0);return k<1})});
 K.pose(me,{aR:-2.6,aRz:.4,aRf:-.3,twist:-.3},.2);K.at(.4,()=>{K.pose(me,{aR:-1.2,aRz:-.4,aRf:-.1,twist:.4,lean:.2},.06);K.pose(foe,{aR:-2.0,aRz:.4,aRf:-1.4,aL:-2.0,aLz:-.4,aLf:-1.4,crouch:.15},.06);K.impact(.06,1.3);K.ring(K.chest(foe).add(K.V(0,.25,0)),0xffe0a0,.3,.1,.14)});
 // the counter knocks the helm off; it flies and rolls away and the enemy's head turns after it
 const helm=K.group();K.at(.75,()=>{K.pose(foe,{aR:-2.6,aRz:-.2,aRf:-.2,twist:.4,lean:.15},.08);K.impact(.08,1.6);if(!b.helmG)return;me.o.updateMatrixWorld(true);const p=b.helmG.getWorldPosition(K.V());const s=me.o.scale.x*1.0;b.helmG.visible=false;
  const hc=b.helmG.clone(true);hc.visible=true;helm.add(hc);helm.scale.setScalar(s);helm.position.copy(p);const v=sd.clone().multiplyScalar(2.4).add(K.V(0,2.6,0));let land=0,rest=0;
  K.add(helm,(e,dt)=>{if(rest)return !helm.userData.gone;if(!land){v.y-=9.8*dt;helm.position.addScaledVector(v,dt);helm.rotation.x+=dt*7;if(helm.position.y<=.18*s){helm.position.y=.18*s;land=1;v.y=0}}else{helm.position.addScaledVector(v,dt);v.multiplyScalar(Math.pow(.15,dt));helm.rotation.z-=dt*v.length()*3;if(v.length()<.05)rest=1}return true})});
 K.at(1.1,()=>K.pose(foe,{aR:-.4,aL:-.4,twist:.9,look:.1,lean:0,crouch:0},.25));
 // the headless body moves anyway: steps round and cuts the enemy down from behind
 K.at(1.6,()=>{const a=me.pos.clone(),to=C.clone().addScaledVector(sd,-.4).addScaledVector(d,.9);K.add(K.group(),(e)=>{const k=clamp01(e.t/.3);me.pos.lerpVectors(a,to,ease(k));me.vel.set(0,0,0);me.o.rotation.y=Math.atan2(C.x-me.pos.x,C.z-me.pos.z);return k<1});K.pose(me,{aR:-2.7,aRz:.5,aRf:-.3,twist:-.4},.2)});
 K.at(2.05,()=>{K.pose(me,{aR:-.9,aRz:-.6,aRf:-.1,twist:.5,lean:.3,crouch:.2},.06);const c=K.chest(foe);K.impact(.14,2.8);for(let i=0;i<3;i++)spray(K,c,0x9a1020,1.4);slash(K,c,-.7,0xf0f0f8,1.4);K.pose(foe,{lean:-.4,look:.4,aR:-.8,aRz:.8,aL:-.8,aLz:-.8,twist:0,crouch:.2},.1)});
 // Barry comes in for one more chop as they sag
 let n=null;K.at(2.1,()=>{const to=C.clone().addScaledVector(d,-.9).addScaledVector(sd,.5),from=to.clone().addScaledVector(sd,2.6);n=spawn(K,'barry',from,K.toward(me));n.full=true;n.pose={...REST};enterRun(K,n,from,to,0,.4)});
 K.at(2.55,()=>{if(n&&n.o.parent){face(n,C);n.pose={aR:-3.0,aRz:.1,aRf:-.7,lean:-.2}}});K.at(2.75,()=>{if(n&&n.o.parent)n.pose={aR:-.5,aRf:-.1,lean:.4,crouch:.25};const c=K.chest(foe);K.impact(.12,2.4);spray(K,c,0x9a1020,1.5);slash(K,c,0,0xf0f0f8,1.1);
  foe.flags.gone=1;const a=foe.pos.clone();const dn=me.pos.clone().sub(C).setY(0).normalize();K.add(K.group(),(e)=>{const k=clamp01(e.t/.45);foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(-dn.x,-dn.z);foe.o.rotation.x=Math.PI/2*ease(k);foe.o.position.copy(a);if(k>=1&&!foe.__l){foe.__l=1;K.impact(.06,1.4);K.dust(a,8,.25,0x5a5a5a,1)}return k<1})});
 K.at(3.2,()=>{if(n&&n.o.parent){n.pose={aR:-.6,aRf:-1.4,look:-.3,lean:-.15}}});
 // the body walks to the helm, picks it up and sets it back on its neck
 K.at(3.6,()=>{const a=me.pos.clone(),to=helm.position.clone().setY(0).addScaledVector(sd,-.5);K.add(K.group(),(e)=>{const k=clamp01(e.t/.6);me.pos.lerpVectors(a,to,ease(k));me.vel.set(0,0,0);return k<1});K.pose(me,{aR:-.4,aRz:.1,aRf:-.5,lean:0,crouch:0,twist:0},.3)});
 K.at(4.3,()=>{K.pose(me,{crouch:.5,lean:.6,aL:-1.2},.25)});K.at(4.6,()=>{helm.userData.gone=1;if(b.helmG)b.helmG.visible=true;K.pose(me,{crouch:0,lean:0,aL:-2.6,aLf:-1.2},.25)});K.at(5.0,()=>K.pose(me,{aL:-.2,aLf:-.2},.3));
 return 5.3};

// ================= Melzargard & Geryuganshoop (One-Punch Man, Dark Matter Thieves; Saitama's story fight) ==========
// Melzargard (wiki): a big alien with pale grey skin and blood-red eyes, made of five bodies that each carry a marble in
// the head; he regenerates round the marbles, splits into separate bodies and merges back (damage multiplied), and
// shapes wings, hammers and blades out of his flesh. Geryuganshoop: Boros's small psychic officer (telekinesis), here a
// little pale squid-headed alien that hovers in a violet psychic glow. Both come down from Boros's mothership over A-City.
const MZ=0xb8bcc4,MZ2=0x9a9ea8,MZR=0xd02a2a,MZM=0xf0c840;
function melzBuild(K){const {g,b}=person(K,{top:MZ,pants:MZ2,sleeve:MZ,cuff:MZ,hand:MZ,skin:MZ,shoe:MZ2,wrap:MZ2,hip:.92,legH:.86,neck:.7,white:MZ,eye:MZ,brow:MZ,mouth:MZ,bw:.44,bd:.28});
 noTorsoBox(b,.44);b.head.traverse(m=>{if(m.isMesh)m.visible=false});
 // a heavy, muscled torso (pecs, abdomen ridges), big shoulders and forearms
 b.body.add(egg(K,.25,MZ,0,.44,0,1.05,.9,.74),egg(K,.2,MZ,0,.2,0,.95,.9,.72));for(const sd of [-1,1])b.body.add(egg(K,.13,MZ2,sd*.1,.48,.12,1,.75,.5),egg(K,.12,MZ,sd*.28,.58,0,1.1,.85,1.05));for(let i=0;i<3;i++)b.body.add(K.box(.16,.012,.01,MZ2,0,.32-i*.07,.165));
 for(const f of [b.aLf,b.aRf])f.add(egg(K,.09,MZ,0,-.1,0,1,1.7,1));for(const a of [b.aL,b.aR])a.add(egg(K,.1,MZ,0,-.12,0,1,1.6,1));
 // the head: bald and long, red eyes, a wide fanged grin, the marble set in the brow
 const H=b.head;H.add(egg(K,.16,MZ,0,.17,0,.95,1.15,1),egg(K,.11,MZ2,0,.07,.05,1.05,.55,.95));for(const sd of [-1,1]){const e=egg(K,.026,MZR,sd*.06,.2,.14,1.4,.8,.4);e.material=K.BM(MZR,1);H.add(e)}
 H.add(egg(K,.06,0x2a1018,0,.08,.13,1.6,.45,.4));for(let i=0;i<6;i++){const t=K.cone(.01,.03,0xf4f0e6,(i-2.5)*.02,.1,.155,4);t.rotation.x=Math.PI;H.add(t)}
 {const m=egg(K,.025,MZM,0,.27,.13,1,1,.6);m.material=K.BM(MZM,1);H.add(m);b.marble=m}
 g.scale.setScalar(1.15);g.userData.b=b;return g}
F.melz={height:2.15,rest:{aRz:.16,aLz:-.16,aRf:-.25,aLf:-.25},build:K=>melzBuild(K)};
function geryuBuild(K){const g=K.group(),b={};const body=K.group();g.add(body);b.body=body;body.position.y=1.0;
 body.add(egg(K,.2,0xe8dcd8,0,.18,0,1,1.3,1),egg(K,.14,0xd8c8c8,0,-.02,0,1.1,.7,1.1));for(const sd of [-1,1])body.add(egg(K,.05,0x141018,sd*.08,.12,.15,1,1.3,.4));
 b.tent=[];for(let i=0;i<6;i++){const a=i/6*6.28;const t=K.group();t.position.set(Math.cos(a)*.09,-.06,Math.sin(a)*.09);body.add(t);let par=t;for(let j=0;j<4;j++){const s=K.group();s.position.y=j?-.08:0;par.add(s);s.add(egg(K,.032-j*.005,0xe0d0d0,0,-.045,0,1,2.6,1));par=s}b.tent.push(t)}
 const au=egg(K,.42,0xa070e8,0,.1,0,1,1.1,1);au.material=K.BM(0xa070e8,.18);au.material.depthWrite=false;au.castShadow=false;body.add(au);b.aura=au;
 b.head=body;b.aL=K.group();b.aR=K.group();b.aLf=K.group();b.aRf=K.group();body.add(b.aL,b.aR);b.aL.add(b.aLf);b.aR.add(b.aRf);g.userData.b=b;return g}
F.geryu={height:1.4,build:K=>geryuBuild(K)};
// Melzargard Split: his body tears down the middle with a wet stretch and a second Melzargard steps out of his side;
// both lunge, one punch each, then the copy flows back into him
MV.melz_split=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 const n=spawn(K,'melz',me.pos.clone().setY(0),K.toward(foe));n.full=true;n.pose={...REST};n.o.scale.multiplyScalar(.2);const s0=n.o.scale.x*5;
 const to=me.pos.clone().setY(0).addScaledVector(sd,.9);K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.35);n.o.scale.setScalar(s0*(.2+.8*ease(k)));n.o.position.lerpVectors(me.pos.clone().setY(0),to,ease(k));return k<1});
 swing(K,me,[[0,REST],[.15,{twist:.4,lean:-.1,aL:-.6,aLz:-.8}],[.4,REST],[.6,{crouch:.2,lean:.25,aR:-.6}],[.78,{lean:.45,aR:-1.6,aRf:0,twist:-.4},'snap'],[1.3,REST]],{rate:14});
 K.at(.55,()=>{if(!n.o.parent)return;face(n,foe.pos);const a=n.o.position.clone(),q=foe.pos.clone().setY(0).addScaledVector(sd,.35).addScaledVector(d,-.8);n.pose={crouch:.2,lean:.3,aL:-.6};K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.2);n.o.position.lerpVectors(a,q,ease(k));return k<1})});
 K.at(.6,()=>{if(me.o!==o0)return;const a=me.pos.clone(),to2=spotBy(K,me,foe,.85,-.3);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.18);me.pos.lerpVectors(a,to2,ease(k));me.vel.set(0,0,0);return k<1})});
 K.at(.78,()=>{if(n.o.parent)n.pose={lean:.45,aL:-1.6,aLf:0,twist:.4};const c=K.chest(foe);K.impact(.07,1.6);K.knock(foe,.3,.05);spray(K,c,0x9a1020,1);K.ring(c,0xffffff,.35,.1,.15)});
 K.at(1.2,()=>{if(!n.o.parent)return;const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.3);n.o.position.lerpVectors(a,me.pos.clone().setY(0),ease(k));n.o.scale.setScalar(s0*(1-.8*k));if(k>=1){n.o.parent.remove(n.o);n.gone=1}return k<1})});
 return .78};
// Telekinetic Grip: Geryuganshoop drifts down beside him in his violet glow, raises his tentacles, and a crushing
// psychic field closes round the enemy, lifting them a little off the ground and squeezing (Slow)
MV.geryu_telekin=(K,me,foe)=>{const o0=me.o;hold(K,me,2.4);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const T=K.T;
 const p=me.pos.clone().setY(0).addScaledVector(sd,-1.1).addScaledVector(d,-.3);const n=spawn(K,'geryu',p.clone().setY(3),K.toward(foe));
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.45),out=clamp01((e.t-1.9)/.4);n.o.position.copy(p).setY(3*(1-ease(k))+.1*Math.sin(e.t*3)+3*out*out);n.b.tent.forEach((t,i)=>t.rotation.x=Math.sin(e.t*5+i)*.4+(e.t>.5&&e.t<1.7?-.6:0));if(out>=1){n.o.parent.remove(n.o);n.gone=1}return out<1});
 K.at(.6,()=>{const g=K.group();for(let i=0;i<3;i++){const r=new T.Mesh(new T.TorusGeometry(.5,.035,5,30),K.BM(0xb080f0,.75));r.rotation.set(i*1.0,i*.7,0);r.castShadow=false;g.add(r)}const sh=egg(K,.55,0xa070e8,0,0,0);sh.material=K.BM(0xa070e8,.2);sh.material.depthWrite=false;sh.castShadow=false;g.add(sh);g.scale.setScalar(1.6);
  const a0=foe.pos.clone();K.add(g,(e)=>{const k=clamp01(e.t/.3),dn=clamp01((e.t-1.05)/.2);g.position.copy(K.chest(foe));g.scale.setScalar(1.6-.6*ease(k)+.04*Math.sin(e.t*30));g.children.forEach((r,i)=>{if(i<3){r.rotation.y+=.05;r.material.opacity=.75*(1-dn)}});sh.material.opacity=.2*(1-dn);return dn<1});
  K.pose(foe,{crouch:0,lean:-.1,aR:-.1,aRz:.15,aL:-.1,aLz:-.15,look:.15,lL:.15,lR:-.1},.3);
  for(const t of [.5,.75])K.at(t,()=>{K.impact(.04,1);K.knock(foe,.02,0)})});
 swing(K,me,[[0,REST],[.4,{look:-.1,aL:-.6,aLz:-.4,aR:-.6,aRz:.4}],[1.7,REST]],{rate:10});return .9};
// Regenerating Body: a blow has torn his left arm away at the elbow; flesh bubbles out of the stump, stretches and
// knits back into a whole arm, the marble in his brow glowing as the body rebuilds round it (Heal)
MV.melz_regen=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const b=me.b;
 swing(K,me,[[0,REST],[.2,{aL:-.9,aLz:-.5,look:.2,lean:.05}],[1.5,{aL:-.9,aLz:-.5,look:.15}],[1.8,REST]],{rate:10});
 K.at(.2,()=>{if(me.o!==o0||!b.aLf)return;const f=b.aLf;K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=e.t<.1?1-e.t/.1:clamp01((e.t-.35)/.9);f.scale.set(1,Math.max(.05,e.t<.1?1-e.t*9.5:ease(k)),1);return e.t<1.25});
  me.o.updateMatrixWorld(true);const p=b.aLf.getWorldPosition(K.V());spray(K,p,0x6a4a8a,1.2);{const bu=K.group(egg(K,.11,0xd8c0d0,0,-.02,0,1,1.2,1),egg(K,.08,MZ,.05,-.08,.03),egg(K,.08,MZ2,-.05,-.1,-.02));bu.position.copy(b.aLf.position);b.aLf.parent.add(bu);bu.scale.setScalar(.01);K.add(K.group(),(e)=>{const k=e.t<.3?e.t/.3:e.t<.9?1+.15*Math.sin(e.t*25):Math.max(0,1-(e.t-.9)/.35);bu.scale.setScalar(Math.max(.01,k*1.3));if(e.t>=1.25&&bu.parent)bu.parent.remove(bu);return e.t<1.25})}for(let i=0;i<10;i++){const bl=egg(K,.1,i%2?MZ:0xd8c0d0,0,0,0,1,1.4,1);bl.castShadow=false;bl.visible=false;K.add(bl,(e)=>{const tt=e.t-.3-i*.07;if(tt<0)return true;bl.visible=true;me.o.updateMatrixWorld(true);const q=b.aLf.localToWorld(K.V((Math.random()-.5)*.08,-.05-tt*.25,(Math.random()-.5)*.08));bl.position.copy(q);bl.scale.setScalar(1+Math.sin(tt*20)*.3);return tt<.5})}});
 K.at(.35,()=>{if(me.o!==o0||!b.marble)return;const m=b.marble;K.add(K.group(),(e)=>{m.scale.setScalar(1+.6*Math.max(0,Math.sin(e.t*8)));return e.t<1.2});healGlow(K,me,0xd8d8e8,1.4,1.2,.5)});
 return .6};
// Mothership Cannon: Boros's ship hangs over the city; a port opens in the clouds above and a white-gold beam stabs
// straight down onto the enemy, the street bursting under them
MV.dmt_cannon=(K,me,foe)=>{const o0=me.o;hold(K,me,1.8);
 swing(K,me,[[0,REST],[.2,{aR:-2.8,aRz:.2,look:-.35,lean:-.1}],[1.3,{aR:-2.6,look:-.3}],[1.6,REST]],{rate:12});
 K.at(.3,()=>{const c=foe.pos.clone().setY(9);const port=egg(K,.5,0xffe8a0,c.x,c.y,c.z,1.6,.3,1.6);port.material=K.BM(0xffe8a0,.0);port.castShadow=false;K.add(port,(e)=>{port.material.opacity=Math.min(.9,e.t*3)*(e.t<1.1?1:Math.max(0,1-(e.t-1.1)*4));return e.t<1.35})});
 K.at(.65,()=>{const top=foe.pos.clone().setY(9),q=foe.pos.clone().setY(.1);const bm=beam(K,.32,0xffe8a0,0xffffff);aimAt(bm,top,q);const L=top.distanceTo(q);K.add(bm,(e)=>{bm.setLen(Math.min(L,e.t*60));bm.setR(e.t<.3?1:Math.max(.01,1-(e.t-.3)/.2));return e.t<.5});
  K.at(L/60,()=>{K.impact(.16,3);K.ring(K.chest(foe),0xfff0c0,1,.3,.4);K.flatRing(K.V(q.x,.05,q.z),0x3a3430,1.4,.4,.6);const S=S3.fin||{};if(S.crater)S.crater(K,q.clone().setY(0),.9);K.knock(foe,.4,.25);spray(K,K.chest(foe),0x9a1020,1.5);K.dust(q,10,.3,0x7a7068,1.2)})});
 return .7};
// KO finisher (the Thieves win): Melzargard splits into all five bodies, which circle the hero and each shape one arm
// into a blade; they cut in turn from every side; then the five run together and merge into one swollen body (five
// times the power), whose arm swells into a great hammer that smashes the hero into the street
FIN.melz=(K,me,foe)=>{const b=me.b;me.flags.hold=K.now()+6;foe.flags.fin=1;K.flag(foe,'hold',6);const C=foe.pos.clone().setY(0);const bods=[];
 for(let i=0;i<4;i++){const a=i/4*6.28+.4;const to=C.clone().add(K.V(Math.cos(a)*1.4,0,Math.sin(a)*1.4));K.at(.1+i*.12,()=>{const n=spawn(K,'melz',me.pos.clone().setY(0),K.toward(foe));n.full=true;n.pose={crouch:.2,lean:.3};const s0=n.o.scale.x;n.o.scale.setScalar(s0*.3);const a0=me.pos.clone().setY(0);bods.push(n);
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.5);n.o.position.lerpVectors(a0,to,ease(k));n.o.scale.setScalar(s0*(.3+.7*ease(k)));if(k>=1)face(n,C);return k<1});n.s0=s0})}
 // blade arms: the forearm stretches into a long grey blade
 const blade=n=>{const bl=K.group(K.cone(.06,.8,MZ2,0,-.45,0,5));bl.children[0].rotation.x=Math.PI;bl.position.y=-.2;n.b.aRf.add(bl);bl.scale.set(1,.01,1);K.add(K.group(),(e)=>{bl.scale.y=Math.max(.01,clamp01(e.t/.25));return e.t<.3});return bl};
 const blades=[];K.at(.85,()=>{for(const n of bods)if(n.o.parent)blades.push(blade(n))});
 K.pose(foe,{crouch:.2,aR:-1.1,aRz:.5,aL:-1.1,aLz:-.5,look:.1},.4);
 [1.2,1.38,1.56,1.74].forEach((t,i)=>K.at(t,()=>{const n=bods[i];if(!n||!n.o.parent)return;const a=n.o.position.clone(),q=a.clone().lerp(C,.55);n.pose={aR:-2.6,aRz:.3,lean:.2};K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.08);n.o.position.lerpVectors(a,q,k);if(e.t>.08)n.pose={aR:-.6,aRz:-.5,lean:.45,crouch:.2,twist:i%2?.5:-.5};if(e.t>.3){const k2=clamp01((e.t-.3)/.15);n.o.position.lerpVectors(q,a,k2)}return e.t<.45});
  K.at(.08,()=>{const c=K.chest(foe);K.impact(.07,1.6);spray(K,c,0x9a1020,1.2);slash(K,c,(i%2?1:-1)*.8+i*.3,0xf0f0f8,1.0);K.pose(foe,{lean:(i%2?.3:-.3),twist:(i%2?.4:-.4),crouch:.25,look:.3},.08)})}));
 // merge: all run into Melzargard, who swells; his right arm becomes a hammer and smashes the hero down
 K.at(2.25,()=>{const ctr=me.pos.clone().setY(0);for(const n of bods)if(n.o.parent){const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.3);n.o.position.lerpVectors(a,ctr,ease(k));n.o.scale.setScalar(n.s0*(1-.7*k));if(k>=1){n.o.parent.remove(n.o);n.gone=1}return k<1})}});
 K.at(2.55,()=>{const s0=me.o.scale.x;K.impact(.1,2);K.add(K.group(),(e)=>{const k=clamp01(e.t/.35);me.o.scale.setScalar(s0*(1+.35*ease(k)));return k<1});K.pose(me,{crouch:.2,lean:-.1,aR:-.5,aRz:.6,aL:-.5,aLz:-.6,look:-.2},.3);
  const hm=K.group(egg(K,.22,MZ2,0,-.32,0,1.2,1,1.2),egg(K,.17,MZ,0,-.2,0,1,1.3,1));b.aRf.add(hm);hm.scale.setScalar(.01);me.__hm=hm;K.add(K.group(),(e)=>{hm.scale.setScalar(Math.max(.01,clamp01(e.t/.35)));return e.t<.4})});
 K.at(3.0,()=>{const a=me.pos.clone(),to=C.clone().addScaledVector(C.clone().sub(me.pos).setY(0).normalize(),-1.3);K.add(K.group(),(e)=>{const k=clamp01(e.t/.25);me.pos.lerpVectors(a,to,ease(k));me.vel.set(0,0,0);return k<1});K.pose(me,{aR:-3.0,aRz:.2,aRf:-.3,lean:-.2},.2)});
 K.at(3.4,()=>{K.pose(me,{aR:-.9,aRz:0,aRf:-.1,lean:.55,crouch:.3},.07);K.impact(.24,4.2);foe.flags.gone=1;const a=foe.pos.clone();const dn=C.clone().sub(me.pos).setY(0).normalize();K.add(K.group(),(e)=>{const k=clamp01(e.t/.12);foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(dn.x,dn.z);foe.o.rotation.x=Math.PI/2*k;foe.o.position.copy(a).setY(-.04*k);return k<1});
  K.flatRing(K.V(C.x,.05,C.z),0x3a3430,2.4,.5,.7);const S=S3.fin||{};if(S.crater)S.crater(K,C,1.6);if(S.cracks)try{S.cracks(K,C,8,2.4)}catch(e){}K.dust(C,18,.5,0x7a7068,2)});
 K.at(4.2,()=>{K.pose(me,{aR:-.5,aRz:.3,aRf:-.4,lean:0,crouch:0,look:-.15},.4);const hm=me.__hm;if(hm)K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);hm.scale.setScalar(Math.max(.01,1-k));if(k>=1&&hm.parent)hm.parent.remove(hm);return k<1});const s1=me.o.scale.x;K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);me.o.scale.setScalar(s1/(1+.35*ease(k)));return k<1})});
 return 4.8};

// ================= Moonfish & the Vanguard (My Hero Academia, Forest Training Camp arc; Deku's story fight) ==========
// Moonfish: a gaunt, lanky villain in a pale grey-white straitjacket bodysuit cinched with black buckled straps, a black
// leather mask over the whole head with two round eye holes, and a lipless mouth of huge bared teeth; his Quirk
// Blade-Tooth shoots his teeth out as long branching blades that can carry his body or split into shards.
// Mustard (Vanguard): a short teen in a dark school uniform and a gas mask with two round filters (Gas: a pink-violet
// sleep fog). Magne (Vanguard): a tall, dark-skinned villain with a pink pompadour, round shades and a big magnet staff.
const MFW=0xd8d4cc,MFW2=0xb8b4aa,MFB=0x1a1a1e,MFT=0xf2eee0,MFG=0xc89aa0;
function moonBuild(K){const {g,b}=person(K,{top:MFW,pants:MFW,sleeve:MFW,cuff:MFW2,hand:0xd8b8a0,skin:0xd8b8a0,shoe:MFB,wrap:MFB,hip:1.0,legH:.98,neck:.74,white:MFB,eye:MFB,brow:MFB,mouth:MFB,bw:.3,bd:.2});
 noTorsoBox(b,.3);b.head.traverse(m=>{if(m.isMesh)m.visible=false});
 b.body.add(egg(K,.17,MFW,0,.42,0,1,1.25,.7),egg(K,.14,MFW,0,.15,0,.95,1.1,.72));
 // the straitjacket straps: two black bands round the chest and one round the waist, buckles on the front
 for(const y of [.46,.32,.12]){const r=K.cyl(y>.4?.17:.15,y>.4?.17:.15,.035,MFB,0,y,0,14);r.scale.z=.72;b.body.add(r);b.body.add(K.box(.04,.04,.015,0xa8a8b0,0,y,y>.4?.125:.11))}
 {const cr=K.cyl(.012,.012,.42,MFB,0,.32,.12,6);cr.rotation.z=.9;b.body.add(cr);const cr2=cr.clone();cr2.rotation.z=-.9;b.body.add(cr2)}
 for(const a of [b.aL,b.aR])a.add(egg(K,.07,MFW,0,-.13,0,1,2.0,1),K.cyl(.072,.072,.03,MFB,0,-.2,0,10));
 // head: the black mask, eye holes showing pale skin and small pupils, then the bare mouth of teeth below
 const H=b.head;H.scale.setScalar(1.25);H.add(egg(K,.15,MFB,0,.19,-.01,.95,1.15,1));
 for(const sd of [-1,1]){const e=K.cyl(.032,.032,.01,0xe8d8c8,sd*.06,.22,.13,10);e.rotation.x=Math.PI/2;H.add(e);const p=egg(K,.01,0x101010,sd*.06,.22,.138,1,1,.4);H.add(p)}
 H.add(egg(K,.085,0x8a3a40,0,.085,.08,1.15,.62,.8));const te=K.group();te.position.set(0,.085,.1);H.add(te);b.teeth=te;
 for(let i=0;i<7;i++){const x=(i-3)*.022;for(const s of [-1,1]){const t=K.box(.017,.034,.012,MFT,x,s*.018,.04-Math.abs(i-3)*.012);te.add(t)}}
 g.scale.setScalar(1.05);g.userData.b=b;return g}
F.moonfish={height:2.05,rest:{aRz:.12,aLz:-.12,aRf:-.15,aLf:-.15,lean:.12},build:K=>moonBuild(K)};
function mustardBuild(K){const UB=0x1a2240;const {g,b}=person(K,{top:UB,pants:UB,sleeve:UB,cuff:UB,hand:0xf0c8a0,skin:0xf0c8a0,shoe:0x2a1a12,hip:.78,legH:.72,neck:.6,white:0x2a2a2a,eye:0x2a2a2a,brow:0x2a2a2a,mouth:0x2a2a2a,bw:.3,bd:.2});
 noTorsoBox(b,.3);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.15,UB,0,.32,0,1,1.55,.72));for(let i=0;i<4;i++)b.body.add(egg(K,.012,0xd8b040,0,.48-i*.09,.11,1,1,.5));
 const H=b.head;H.add(egg(K,.13,0x2a2228,0,.18,-.02,1,1.05,1),egg(K,.12,0x5a6a5a,0,.13,.04,1,.9,.9));for(const sd of [-1,1]){const e=K.cyl(.035,.035,.012,0xc8d0c8,sd*.05,.18,.14,10);e.rotation.x=Math.PI/2;H.add(e);const f=K.cyl(.045,.04,.07,0x3a4a3a,sd*.07,.06,.1,10);f.rotation.x=1.3;f.rotation.z=sd*.5;H.add(f)}
 g.userData.b=b;return g}
F.mustard={height:1.6,build:K=>mustardBuild(K)};
function magneBuild(K){const SK=0x8a5a3a,TP=0xe06a3a;const {g,b}=person(K,{top:TP,pants:0x2a2a3a,sleeve:SK,cuff:SK,hand:SK,skin:SK,shoe:0x2a2a3a,hip:1.0,legH:.96,neck:.72,white:0x1a1a1a,eye:0x1a1a1a,brow:0x1a1a1a,mouth:0x6a2a2a,bw:.42,bd:.26});
 noTorsoBox(b,.42);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.24,TP,0,.3,0,1,1.55,.66));for(const a of [b.aL,b.aR])a.add(egg(K,.085,SK,0,-.13,0,1,1.8,1));
 const H=b.head;H.scale.setScalar(1.2);H.add(egg(K,.14,SK,0,.17,0,.95,1.1,1),egg(K,.13,0xe07ab8,0,.31,.04,.9,.8,1.5));for(const sd of [-1,1]){const s=K.cyl(.035,.035,.012,0x101018,sd*.055,.2,.135,10);s.rotation.x=Math.PI/2;H.add(s)}H.add(egg(K,.03,0x6a2a2a,0,.1,.13,1.5,.5,.4));
 // the magnet staff: a long pole with a red-and-silver horseshoe magnet head
 const st=K.group();st.add(K.cyl(.025,.025,1.5,0x4a4a52,0,-.1,0,6));const m=K.group();m.position.y=.7;for(const sd of [-1,1]){m.add(K.cyl(.05,.05,.24,sd<0?0xd03a3a:0x3a5ad0,sd*.1,.12,0,8),K.cyl(.05,.05,.04,0xd8d8e0,sd*.1,.26,0,8))}const bt=new K.T.Mesh(new K.T.TorusGeometry(.1,.05,6,12,Math.PI),K.M(0xd03a3a));bt.rotation.z=Math.PI;m.add(bt);st.add(m);st.position.y=-.3;st.rotation.x=-.2;b.aRf.add(st);b.staff=st;
 g.scale.setScalar(1.12);g.userData.b=b;return g}
F.magne={height:2.1,rest:{aR:-.4,aRf:-.4},build:K=>magneBuild(K)};
// a blade tooth: a chain of white enamel blades from p towards q, branching, grown over dur
function toothBlade(K,p,q,{w=.06,branch=2,dur=.18,keep=.6,seed=1}={}){w*=1.3;const g=K.group();const L=p.distanceTo(q),n=Math.max(3,Math.round(L/.35));const dir=q.clone().sub(p).normalize();const segs=[];
 for(let i=0;i<n;i++){const last=i===n-1,s=last?K.cone(w*(1-i/(n+1)*.5),L/n*1.15,MFT,0,0,0,6):K.cyl(w*(1-(i+1)/(n+1)*.5),w*(1-i/(n+1)*.5),L/n*1.12,MFT,0,0,0,6);s.castShadow=false;const at=p.clone().addScaledVector(dir,(i+.5)*L/n);s.position.copy(at);s.quaternion.setFromUnitVectors(K.V(0,1,0),dir);s.scale.set(1,.01,1);g.add(s);segs.push([s,i/n])}
 for(let j=0;j<branch;j++){const at=p.clone().addScaledVector(dir,L*(.4+j*.22)),bd=dir.clone().add(K.V(Math.sin(seed*3+j*2)*.9,.5,Math.cos(seed*5+j*2)*.9)).normalize();const s=K.cone(w*.7,.4,MFT,0,0,0,5);s.castShadow=false;s.position.copy(at.addScaledVector(bd,.2));s.quaternion.setFromUnitVectors(K.V(0,1,0),bd);s.scale.set(1,.01,1);g.add(s);segs.push([s,.4+j*.22])}
 K.add(g,(e)=>{for(const [s,f] of segs){const k=clamp01((e.t-f*dur)/(dur*.4)),o=clamp01((e.t-dur-keep)/.2);s.scale.set(1-o,Math.max(.01,k*(1-o)),1-o)}return e.t<dur+keep+.2});return g}
// Blade Teeth: he crouches, jaw gaping, and his teeth shoot out as a branching bush of blades that runs over the
// ground to the enemy and cuts them, then snaps back
MV.moon_teeth=(K,me,foe)=>{const o0=me.o;hold(K,me,1.8);
 swing(K,me,[[0,REST],[.25,{crouch:.3,lean:.4,look:.25,aR:.4,aRz:.5,aL:.4,aLz:-.5}],[1.2,{crouch:.3,lean:.4,look:.25}],[1.5,REST]],{rate:12});
 K.at(.3,()=>{if(me.o!==o0)return;const m=K.head(me).add(K.V(0,-.1,0)),c=K.chest(foe);const d=c.clone().sub(m).setY(0).normalize();const mid=m.clone().lerp(c,.5).setY(.35);toothBlade(K,m,mid,{w:.07,branch:2,dur:.12,keep:.7,seed:1});K.at(.1,()=>toothBlade(K,mid,c.clone().addScaledVector(d,.25),{w:.06,branch:3,dur:.1,keep:.6,seed:2}))});
 K.at(.5,()=>{const c=K.chest(foe);K.impact(.08,1.8);spray(K,c,0x9a1020,1.2);slash(K,c,.7,0xffffff,1.0);K.knock(foe,.3,.08)});return .5};
// Tooth Shard: one tooth stabs out straight, he bites down and it snaps off, the shard spinning into the enemy
MV.moon_tooth=(K,me,foe)=>{const o0=me.o;hold(K,me,1.4);
 swing(K,me,[[0,REST],[.2,{lean:.3,look:.2}],[.45,{lean:-.1,look:-.1},'snap'],[1.0,REST]],{rate:14});
 K.at(.2,()=>{if(me.o!==o0)return;const m=K.head(me).add(K.V(0,-.1,0));const d=K.chest(foe).sub(m).normalize();toothBlade(K,m,m.clone().addScaledVector(d,.9),{w:.06,branch:0,dur:.1,keep:.15})});
 K.at(.42,()=>{const m=K.head(me).add(K.V(0,-.1,0));const sh=K.cone(.06,.32,MFT,0,0,0,5);sh.castShadow=false;const a=m.clone().addScaledVector(K.chest(foe).sub(m).normalize(),.9);sh.position.copy(a);K.add(sh,(e)=>{const k=clamp01(e.t/.16);sh.position.lerpVectors(a,K.chest(foe),k);sh.rotation.z+=.6;sh.rotation.x+=.3;return k<1});
  K.at(.16,()=>{const c=K.chest(foe);K.impact(.05,1.2);spray(K,c,0x9a1020,.8);K.knock(foe,.15,.04)})});return .58};
// Sleep Gas (Mustard): Mustard steps out behind his own fog, a rolling pink-violet bank of gas that spreads over the
// ground and swallows the enemy, who sways, covers their mouth and slows
MV.vanguard_gas=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 const n=spawn(K,'mustard',me.pos.clone().setY(0).addScaledVector(sd,.9).addScaledVector(d,-.2),K.toward(foe));n.full=true;n.pose={aR:-1.1,aRf:-.6};
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(e.t>2.6){n.o.parent.remove(n.o);n.gone=1;return false}return true});
 const C=foe.pos.clone().setY(0),s0=n.o.position.clone();for(let i=0;i<9;i++){K.at(.15+i*.09,()=>{const p=s0.clone().lerp(C,Math.min(1,i/6)).add(K.V((Math.random()-.5)*.7,.25,(Math.random()-.5)*.7));const pf=egg(K,.75,0xc898d0,p.x,p.y,p.z,2.0,.32,2.0);pf.material=K.BM(0xc898d0,0);pf.material.depthWrite=false;pf.castShadow=false;pf.scale.setScalar(.2);
  K.add(pf,(e)=>{const k=clamp01(e.t/.6),o=clamp01((e.t-1.4)/.6);pf.scale.setScalar(.2+.9*ease(k));pf.position.y=.2+.2*k;pf.material.opacity=.28*Math.min(1,e.t*4)*(1-o);return o<1})})}
 K.at(.8,()=>{K.pose(foe,{aL:-1.6,aLf:-1.9,aLz:.2,look:.25,lean:.15,crouch:.15},.3);K.add(K.group(),(e)=>{foe.o.rotation.z=Math.sin(e.t*4)*.05;if(e.t>=1.3)foe.o.rotation.z=0;return e.t<1.3})});return .85};
// Magnetism (Magne): Magne strides in and plants the staff; red and blue field arcs bend between the staff and the
// enemy, who is yanked bodily across the ground towards her and held rigid (Freeze)
MV.vanguard_magnet=(K,me,foe)=>{const o0=me.o;hold(K,me,1.8);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const T=K.T;
 const p=me.pos.clone().setY(0).addScaledVector(sd,-1.0).addScaledVector(d,.5);const n=spawn(K,'magne',p,K.toward(foe));n.full=true;n.pose={aR:-1.6,aRf:-.2,lean:.1};
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(e.t>2.5){n.o.parent.remove(n.o);n.gone=1;return false}return true});
 K.at(.35,()=>{const a0=foe.pos.clone(),to=foe.pos.clone().lerp(p,.35);const arcs=[];for(let i=0;i<4;i++){const r=new T.Mesh(new T.TorusGeometry(.45+i*.12,.022,4,24,Math.PI),K.BM(i%2?0x4a6ae8:0xe84a4a,.8));r.castShadow=false;arcs.push(r);K.add(r,(e)=>{n.o.updateMatrixWorld(true);const h=n.b.staff.localToWorld(K.V(0,.85,0)),c=K.chest(foe);r.position.copy(h.clone().lerp(c,.5));r.lookAt(c);r.rotateY(Math.PI/2);r.scale.setScalar(h.distanceTo(c)/(2*(.45+i*.12)));r.material.opacity=.8*(1-clamp01((e.t-1.0)/.3))*(.6+.4*Math.sin(e.t*20+i));return e.t<1.3})}
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.3);foe.pos.lerpVectors(a0,to,ease(k));foe.vel.set(0,0,0);return k<1});K.pose(foe,{aR:-.1,aRz:.05,aL:-.1,aLz:-.05,lean:-.15,look:.1,crouch:0},.1);K.impact(.06,1.2)});
 return .65};
// KO finisher (Moonfish wins): perched on his own teeth, he rises on a trunk of blade-teeth, then the teeth fan out
// and fence the hero in from every side; Mustard's fog rolls into the cage, and Moonfish's last bite drives a whole
// column of teeth through, the hero sagging asleep and cut inside the white thicket
FIN.moonfish=(K,me,foe)=>{me.flags.hold=K.now()+6;foe.flags.fin=1;K.flag(foe,'hold',6);const C=foe.pos.clone().setY(0);const d=C.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 // rise on the teeth
 const base=me.pos.clone();K.pose(me,{crouch:.2,lean:.35,look:.3,aR:.5,aRz:.6,aL:.5,aLz:-.6},.2);
 K.at(.1,()=>{toothBlade(K,base.clone().setY(.02),base.clone().setY(1.3),{w:.09,branch:3,dur:.25,keep:3.4,seed:4});K.add(K.group(),(e)=>{const k=clamp01(e.t/.3);me.pos.copy(base).setY(1.3*ease(k));me.vel.set(0,0,0);me.hover=Math.max(.01,1.3*ease(k));return e.t<3.3})});
 // the cage: eight blade lines arcing out from his mouth down round the hero
 for(let i=0;i<8;i++)K.at(.55+i*.07,()=>{const a=i/8*6.28;const q=C.clone().add(K.V(Math.cos(a)*.75,0,Math.sin(a)*.75));const m=K.head(me).add(K.V(0,-.1,0));const mid=m.clone().lerp(q,.55).setY(1.4);toothBlade(K,m,mid,{w:.055,branch:1,dur:.08,keep:2.6-i*.07,seed:i});K.at(.08,()=>toothBlade(K,mid,q,{w:.05,branch:1,dur:.08,keep:2.5-i*.07,seed:i+9}))});
 K.pose(foe,{crouch:.25,aR:-1.2,aRz:.4,aL:-1.2,aLz:-.4,look:.2},.3);
 // Mustard's fog rolls in
 K.at(1.3,()=>{for(let i=0;i<5;i++){const p=C.clone().add(K.V(Math.cos(i*1.3)*.5,.3,Math.sin(i*1.3)*.5));const pf=egg(K,.55,0xc898d0,p.x,p.y,p.z,1.3,.6,1.3);pf.material=K.BM(0xc898d0,0);pf.material.depthWrite=false;pf.castShadow=false;K.add(pf,(e)=>{pf.material.opacity=.4*Math.min(1,e.t*2)*(1-clamp01((e.t-1.8)/.6));return e.t<2.4})}K.pose(foe,{crouch:.3,aR:-.4,aL:-1.5,aLf:-1.9,look:.35,lean:.2},.5)});
 // the last bite: a thick column of teeth drives down through the cage
 K.at(2.2,()=>{const m=K.head(me).add(K.V(0,-.1,0));toothBlade(K,m,K.chest(foe).addScaledVector(d,.3),{w:.1,branch:4,dur:.1,keep:1.2,seed:7})});
 K.at(2.32,()=>{const c=K.chest(foe);K.impact(.14,3);spray(K,c,0x9a1020,1.8);slash(K,c,.6,0xffffff,1.2);slash(K,c,-.6,0xffffff,1.2)});
 // the hero sags to the knees and topples sideways out of the cage as it retracts
 K.at(2.9,()=>{const S=S3.fin||{};if(S.kneelFall)S.kneelFall(K,foe,0,sd,{keep:3});else{foe.flags.gone=1;const a=foe.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.45);foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(sd.x,sd.z);foe.o.rotation.x=Math.PI/2*ease(k);foe.o.position.copy(a).setY(-.04*k);return k<1})}});
 // Moonfish rides the trunk back down and stays crouched there, teeth clacking
 K.at(3.4,()=>{const a=me.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.35);me.pos.copy(a).setY(a.y*(1-ease(k)));me.hover=Math.max(.01,a.y*(1-ease(k)));me.vel.set(0,0,0);if(k>=1)me.hover=0;return k<1})});
 K.at(3.8,()=>{K.pose(me,{crouch:.25,lean:.3,look:.15,aR:.3,aRz:.5,aL:.3,aLz:-.5},.3);const te=me.b.teeth;if(te)K.add(K.group(),(e)=>{te.scale.y=1+.35*Math.abs(Math.sin(e.t*14));return e.t<.9})});
 return 4.6};

// ================= Akane Sawatari & the Snake Devil (Chainsaw Man, Katana Man arc; Denji's story fight) ==========
// Sawatari (anime): a calm young woman, shoulder-length ash-blonde hair, red hooded sweatshirt, dark trousers. Her
// contract devil, the Snake, rises out of the ground at her call: an enormous slate-grey serpent, its back ridged with
// overlapping plates, a pale ribbed belly, a broad flat head with one small red eye a side and a huge mouth of white
// teeth; "Swallow" eats a devil whole. The yakuza with her carry pistols.
const AKR=0xc0303a,AKR2=0x8e2028,AKH=0xd8c8a0,SNK=0x5a6068,SNK2=0x3e434a,SNB=0xb8b4a8;
function akaneBuild(K){const {g,b}=person(K,{top:AKR,pants:0x2a2a32,sleeve:AKR,cuff:AKR2,hand:0xf0d0b8,skin:0xf0d0b8,shoe:0x1a1a1e,hip:.86,legH:.82,neck:.66,white:0xffffff,eye:0x3a2a20,brow:0x8a7050,mouth:0xb07060,mw:.04,bw:.3,bd:.2});
 noTorsoBox(b,.3);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.16,AKR,0,.3,0,1,1.6,.74),egg(K,.1,AKR2,0,.6,-.08,1.4,.7,1));for(const a of [b.aL,b.aR])a.add(egg(K,.065,AKR,0,-.12,0,1,1.9,1));
 // kangaroo pocket and drawstrings
 b.body.add(K.box(.2,.09,.012,AKR2,0,.14,.118));for(const sd of [-1,1])b.body.add(K.box(.008,.1,.008,0xf0f0f0,sd*.04,.5,.12));
 const H=b.head;H.add(egg(K,.13,0xf0d0b8,0,.16,0,.95,1.08,1));for(const sd of [-1,1]){H.add(egg(K,.02,0x3a2a20,sd*.05,.17,.12,1,1.1,.4))}H.add(egg(K,.018,0xb07060,0,.1,.12,1.4,.5,.4));
 // bob: cap of hair, side curtains to the jaw, a fringe
 H.add(egg(K,.15,AKH,0,.21,-.02,1.02,.85,1.05),egg(K,.1,AKH,0,.12,-.08,1.35,1.1,.9));for(const sd of [-1,1])H.add(egg(K,.06,AKH,sd*.115,.1,.01,.55,1.5,.95));H.add(egg(K,.08,AKH,0,.24,.09,1.4,.45,.5));
 g.userData.b=b;return g}
F.sawatari={height:1.68,rest:{aRz:.08,aLz:-.08,aRf:-.2,aLf:-.2},build:K=>akaneBuild(K)};
function goonBuild(K){const {g,b}=person(K,{top:0x1a1a22,pants:0x1a1a22,sleeve:0x1a1a22,cuff:0x1a1a22,hand:0xe8c0a0,skin:0xe8c0a0,shoe:0x101014,hip:.94,legH:.9,neck:.72,white:0x101010,eye:0x101010,brow:0x2a2018,mouth:0x8a5a4a,bw:.38,bd:.24});
 noTorsoBox(b,.38);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.2,0x1a1a22,0,.32,0,1,1.45,.68));b.body.add(K.box(.09,.2,.012,0xe8e8e8,0,.44,.135),K.box(.03,.16,.014,0x8a1a1a,0,.42,.14));
 const H=b.head;H.add(egg(K,.13,0xe8c0a0,0,.16,0,.95,1.05,1),egg(K,.13,0x2a2018,0,.24,-.02,1.02,.55,1.05));for(const sd of [-1,1]){const s=egg(K,.035,0x101014,sd*.05,.17,.12,1.3,.8,.4);H.add(s)}H.add(K.box(.07,.012,.012,0x101014,0,.17,.13));
 const gun=K.group(K.box(.04,.05,.16,0x2a2a30,0,0,.06),K.box(.035,.09,.04,0x2a2a30,0,-.05,0));gun.position.set(0,-.3,.02);b.aRf.add(gun);b.gun=gun;g.userData.b=b;return g}
F.yakgoon={height:1.85,build:K=>goonBuild(K)};
// the Snake: a chain of ridged segments laid along path(u) (u 0 = tail, 1 = head); returns the rig
function snakeDevil(K,S=1,n=14){const T=K.T,g=K.group(),segs=[];for(let i=0;i<n;i++){const s=K.group(),r=(.2+.22*Math.sin(Math.PI*Math.min(1,(i+2)/(n+1))))*S;s.add(egg(K,r,SNK,0,0,0,1,1,1.5),egg(K,r*.85,SNB,0,-r*.35,0,.95,.6,1.45));
  for(let j=0;j<3;j++){const p=egg(K,r*.6,SNK2,0,r*.62,(j-1)*r*.5,1.1,.42,.7);p.rotation.x=-.3;s.add(p)}g.add(s);segs.push(s)}
 const head=K.group(),hr=.42*S;head.add(egg(K,hr,SNK,0,.04*S,0,1.25,.62,1.5),egg(K,hr*.7,SNK2,0,hr*.42,-.05*S,1.2,.4,1.4));for(const sd of [-1,1]){const e=egg(K,.05*S,0xd02020,sd*hr*.95,hr*.3,hr*.55,.6,.9,1);e.material=K.BM(0xe02a2a,1);head.add(e)}
 const upT=K.group();upT.position.set(0,-.02*S,hr*1.2);head.add(upT);for(let i=0;i<9;i++){const a=(i/8-.5)*2.4,t=K.cone(.035*S,.13*S,0xf2eee2,Math.sin(a)*hr*1.05,-.06*S,Math.cos(a)*hr*.55-hr*.62,4);t.rotation.x=Math.PI;upT.add(t)}
 const jaw=K.group();jaw.position.set(0,-.08*S,-hr*.5);head.add(jaw);jaw.add(egg(K,hr*.95,SNB,0,-.08*S,hr*.95,1.2,.36,1.25),egg(K,hr*.8,0x6a2a30,0,0,hr*.95,1.05,.2,1.1));for(let i=0;i<9;i++){const a=(i/8-.5)*2.4,t=K.cone(.03*S,.11*S,0xf2eee2,Math.sin(a)*hr*1.0,.04*S,hr*.95+Math.cos(a)*hr*.95,4);jaw.add(t)}
 g.add(head);const rig={g,segs,head,jaw,S,open:k=>{jaw.rotation.x=.9*k;head.children[1].rotation.x=-.15*k},
  lay(path){const P=[];for(let i=0;i<=n;i++)P.push(path(i/n));for(let i=0;i<n;i++){segs[i].position.copy(P[i]);segs[i].lookAt(P[i+1])}head.position.copy(P[n]);const ah=path(1).clone().add(path(1).clone().sub(path(.94)));head.lookAt(ah)}};
 g.traverse(m=>{if(m.isMesh)m.castShadow=true});return rig}
// a dark pool the Snake comes out of
function shadowPool(K,p,r,life){const m=new K.T.Mesh(new K.T.CircleGeometry(r,28),K.BM(0x0e0e12,.0));m.rotation.x=-Math.PI/2;m.position.copy(p).setY(.022);m.castShadow=false;K.add(m,(e)=>{m.material.opacity=.85*Math.min(1,e.t*5)*(e.t>life?Math.max(0,1-(e.t-life)/.3):1);return e.t<life+.3});return m}
// rise/strike path helper: tail buried at base, arcs up to a crest and on to the strike point
const snakePath=(base,crest,tip)=>u=>{const a=base.clone().lerp(crest,u),b2=crest.clone().lerp(tip,u);return a.lerp(b2,u)};
// Snake Devil: Bite: "Snake" - the pool opens at her feet, the serpent heaves up out of it, rears over, and drives
// its open jaws down onto the enemy; it shakes once and pours back into the ground
MV.snake_bite=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 swing(K,me,[[0,REST],[.2,{aR:-1.5,aRf:-.4,aRz:.1,look:.1}],[1.4,{aR:-1.4,aRf:-.4}],[1.8,REST]],{rate:12});
 const base=me.pos.clone().setY(-.6).addScaledVector(sd,.9).addScaledVector(d,.4);shadowPool(K,base.clone().setY(0),.9,1.5);const sn=snakeDevil(K,1.0);
 K.add(sn.g,(e)=>{const rise=ease(clamp01(e.t/.4)),strike=ease(clamp01((e.t-.5)/.18)),back=ease(clamp01((e.t-1.15)/.35));const tg=K.chest(foe);
  const crest=base.clone().add(K.V(0,2.6*rise,0)).addScaledVector(d,.5*rise);const rest=base.clone().add(K.V(0,2.4*rise,0)).addScaledVector(d,1.3*rise);const tip=rest.clone().lerp(tg.clone().add(K.V(0,.3,0)),strike);
  const sink=K.V(0,-3.2*back,0);sn.lay(u=>snakePath(base,crest,tip)(u).add(sink));sn.open(e.t<.5?rise*.6:e.t<.72?1:e.t<1.1?.25:0);return e.t<1.55});
 K.at(.68,()=>{const c=K.chest(foe);K.impact(.1,2.2);spray(K,c,0x9a1020,1.4);K.knock(foe,.25,.05);K.pose(foe,{lean:-.3,look:.4,crouch:.2},.1)});return .68};
// Snake Devil: Swallow: the serpent bursts up under the enemy with its mouth wide, closes over them and lifts them
// out of sight; it holds them (Freeze) and Sawatari is fed (heal), then it spits them back out onto the street
MV.snake_swallow=(K,me,foe)=>{const o0=me.o;hold(K,me,2.6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize();const C=foe.pos.clone().setY(0);
 swing(K,me,[[0,REST],[.2,{aR:-1.6,aRf:-.3,look:.05}],[.6,{aR:-1.6,aRf:-.3,aRz:.4},'snap'],[2.2,REST]],{rate:12});
 shadowPool(K,C,1.0,2.2);const sn=snakeDevil(K,1.15);let held=false;
 K.add(sn.g,(e)=>{const up=ease(clamp01((e.t-.2)/.3)),bite=ease(clamp01((e.t-.45)/.12)),lift=ease(clamp01((e.t-.65)/.35)),sp=ease(clamp01((e.t-1.7)/.2)),dn=ease(clamp01((e.t-1.95)/.4));
  const base=C.clone().addScaledVector(d,1.1).add(K.V(0,-.8-2.5*dn,0)),crest=C.clone().addScaledVector(d,.7).add(K.V(0,3.0*up-2.6*dn,0));
  const tip=C.clone().add(K.V(0,2.6*up-1.2*bite+1.6*lift-2.6*dn,0)).addScaledVector(d,-.5*up+.4*lift-.5*sp);
  sn.lay(snakePath(base,crest,tip));sn.open(e.t<.45?up:e.t<.57?1-bite:e.t<1.7?0:e.t<1.95?1:0);return e.t<2.4});
 K.at(.55,()=>{held=true;foe.flags.gone=1;foe.o.visible=false;K.impact(.08,1.8)});
 K.at(.9,()=>healGlow(K,me,0xd8c8a0,0,.8,.4));
 K.at(1.82,()=>{if(!held)return;foe.o.visible=true;const a=C.clone().add(K.V(0,2.6,0)).addScaledVector(d,-.2),to=C.clone().addScaledVector(d,-.6);K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);foe.pos.lerpVectors(a,to,k).setY(2.6*(1-k)*(1-k)+Math.sin(k*Math.PI)*.4);foe.o.position.copy(foe.pos);foe.vel.set(0,0,0);if(k>=1){foe.flags.gone=0;foe.pos.y=0;K.dust(foe.pos,5,.25,0x6a6a70,.6)}return k<1});spray(K,a,0xb8c0a0,1.2)});
 return .6};
// Snake Devil (Shield): the Snake comes up round her and coils in two heavy loops at her feet, its head raised over her
// shoulder towards the enemy, mouth open in a hiss: a living wall
MV.snake_coil=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const d=foe.pos.clone().sub(me.pos).setY(0).normalize();const C=me.pos.clone().setY(0);
 shadowPool(K,C,1.1,1.8);const sn=snakeDevil(K,.85,18);
 K.add(sn.g,(e)=>{const up=ease(clamp01(e.t/.45)),dn=ease(clamp01((e.t-1.55)/.35));const a0=Math.atan2(d.x,d.z);
  sn.lay(u=>{if(u<.8){const a=a0+Math.PI*.2+u/.8*Math.PI*3.4,r=.7+.25*(u/.8),y=.18+u*.5;return C.clone().add(K.V(Math.sin(a)*r,(y-1.4*(1-up))-2*dn,Math.cos(a)*r))}const k=(u-.8)/.2;return C.clone().addScaledVector(d,.7*k+.75).add(K.V(.25,.75+.9*k-1.4*(1-up)-2*dn,0))});
  sn.open(e.t>.5&&e.t<1.4?.6+.2*Math.sin(e.t*12):0);return e.t<1.95});
 K.at(.5,()=>{if(S3.tj.shieldAt)return;K.ring(K.chest(me),0xb8b4a8,1.0,.25,.5)});return 0};
// Yakuza Pistol: one of her yakuza steps up beside her and fires twice, flame from the muzzle each time
MV.yakuza_gun=(K,me,foe)=>{const o0=me.o;hold(K,me,1.4);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 const n=spawn(K,'yakgoon',me.pos.clone().setY(0).addScaledVector(sd,-.85).addScaledVector(d,.2),K.toward(foe));n.full=true;n.pose={aR:-1.55,aRf:0,aRz:0};K.add(K.group(),(e)=>{if(!n.o.parent)return false;face(n,foe.pos);if(e.t>1.6){n.o.parent.remove(n.o);n.gone=1;return false}return true});
 for(const [t,i] of [[.35,0],[.6,1]])K.at(t,()=>{if(!n.o.parent)return;n.o.updateMatrixWorld(true);const m=n.b.gun.localToWorld(K.V(0,0,.17)),c=K.chest(foe).add(K.V((i-.5)*.1,0,0));const fl=K.cone(.05,.14,0xffd070,0,0,0,5);fl.material=K.BM(0xffd070,.95);fl.castShadow=false;fl.position.copy(m);fl.quaternion.setFromUnitVectors(K.V(0,1,0),c.clone().sub(m).normalize());K.add(fl,(e)=>{fl.material.opacity=.95*(1-e.t/.08);return e.t<.08});
  const tr=fxBox(K,.04,.04,m.distanceTo(c),0xfff4c8,.95);tr.position.copy(m).lerp(c,.5);tr.lookAt(c);K.add(tr,(e)=>{tr.material.opacity=.95*(1-e.t/.1);return e.t<.1});n.pose={aR:-1.8,aRf:0};K.at(.06,()=>{if(n.o.parent)n.pose={aR:-1.55,aRf:0}});
  K.impact(.04,1);spray(K,c,0x9a1020,.6);K.knock(foe,.08,0)});return .35};
// KO finisher (Sawatari wins): "Snake - Swallow." The pool spreads under the hero, the Snake erupts straight up with
// them in its jaws, towers over the street, swallows, and sinks back through the shadow; it surfaces once more at
// her side, and spits the hero out limp at her feet
FIN.sawatari=(K,me,foe)=>{me.flags.hold=K.now()+7;foe.flags.fin=1;K.flag(foe,'hold',7);const C=foe.pos.clone().setY(0);const d=C.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 K.pose(me,{aR:-1.6,aRf:-.3,aRz:.3,look:.05},.25);K.at(.5,()=>K.pose(me,{aR:-1.6,aRf:-.2,aRz:-.3},.08));
 shadowPool(K,C,1.4,2.4);const sn=snakeDevil(K,1.5,16);const base=C.clone().add(K.V(0,-3,0));
 K.add(sn.g,(e)=>{const up=ease(clamp01((e.t-.55)/.45)),tow=ease(clamp01((e.t-1.0)/.5)),dn=ease(clamp01((e.t-2.3)/.5));
  const top=C.clone().add(K.V(0,-2.4+6.4*up-6.8*dn,0)).addScaledVector(sd,-.6*tow);sn.lay(u=>base.clone().lerp(top,u).addScaledVector(sd,Math.sin(u*Math.PI)*.4*tow));
  sn.head.rotation.x+=(-Math.PI/2*(1-up)*.8)+(.5*tow*(1-dn));sn.open(e.t<.9?1:e.t<1.9?.3*Math.max(0,Math.sin(e.t*9)):e.t<2.05?.8:0);return e.t<2.85});
 K.at(.9,()=>{foe.flags.gone=1;K.impact(.12,2.6);K.dust(C,12,.4,0x5a5a60,1.4);K.add(K.group(),(e)=>{if(e.t>1.0){foe.o.visible=false;return false}sn.head.updateMatrixWorld(true);const p=sn.jaw.localToWorld(K.V(0,.1,.6*sn.S));foe.pos.copy(p).add(K.V(0,-1.15,0));foe.o.position.copy(foe.pos);foe.vel.set(0,0,0);return true});K.pose(foe,{crouch:.1,lean:-.2,aR:-2.4,aRz:.4,aL:-2.4,aLz:-.4,lL:-.4,lR:.3,look:.4},.15)});
 K.at(2.1,()=>K.impact(.06,1.4));
 // it surfaces at her side and spits the hero out
 const P=me.pos.clone().setY(0).addScaledVector(sd,1.7).addScaledVector(d,.5);K.at(3.0,()=>{shadowPool(K,P,.9,1.4);const s2=snakeDevil(K,1.0);const b2=P.clone().add(K.V(0,-2.2,0));K.add(s2.g,(e)=>{const up=ease(clamp01(e.t/.35)),dn=ease(clamp01((e.t-.95)/.4));const top=P.clone().add(K.V(0,-1.5+3.4*up-3.6*dn,0)).addScaledVector(d,.5*up);s2.lay(u=>b2.clone().lerp(top,u));s2.head.rotation.x+=.8*up*(1-dn);s2.open(e.t>.4&&e.t<.7?1:0);return e.t<1.4})});
 K.at(3.45,()=>{foe.o.visible=true;const a=P.clone().add(K.V(0,1.6,0)).addScaledVector(d,.6),to=P.clone().addScaledVector(d,1.4).addScaledVector(sd,-.4);spray(K,a,0xb8c0a0,1.4);foe.o.rotation.order='YXZ';const yaw=Math.atan2(-sd.x,-sd.z);
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.45);foe.pos.lerpVectors(a,to,k).setY(1.6*(1-k)*(1-k)+Math.sin(k*Math.PI)*.35);foe.o.position.copy(foe.pos).setY(foe.pos.y-.03*k);foe.o.rotation.y=yaw;foe.o.rotation.x=Math.PI/2*Math.min(1,k*1.3);foe.vel.set(0,0,0);if(k>=1){K.dust(to,6,.3,0x6a6a70,.8)}return k<1});K.pose(foe,{crouch:0,lean:0,aR:-.3,aRz:.5,aL:-2.6,aLz:-.3,lL:.25,lR:-.15,look:.2},.3)});
 K.at(4.1,()=>K.pose(me,{aR:0,aRf:-.2,aRz:.05,aL:0,look:-.2},.5));return 4.6};

// ================= ITEM (A Certain Scientific Railgun S3; Misaka's story fight) ==========
// Mugino Shizuri (Meltdowner, Level 5 #4): long light-brown hair, a beige coat over a dark dress; her Meltdowner forms
// pale green-white orbs that fire as straight annihilating beams. Frenda Seivelun: long blonde hair, black beret,
// school uniform with a short skirt; scatters bombs. Kinuhata Saiai (Offense Armor): short brown bob, white knit
// hooded dress; a nitrogen shell that stops anything. Takitsubo Rikou (AIM Stalker): black bob, pink track suit, sleepy
// eyes; after Body Crystal she locks onto a target's AIM field.
const MUG=0xb08860,MUC=0xd8c8a8,MDB=0xe8ffe8,MDG=0x60e090;
function muginoBuild(K){const {g,b}=person(K,{top:MUC,pants:0x2a2a30,sleeve:MUC,cuff:0xc0b090,hand:0xf2d4bc,skin:0xf2d4bc,shoe:0x3a2a22,hip:.9,legH:.86,neck:.68,white:0xffffff,eye:0x3a2a20,brow:0x6a4a30,mouth:0xb07060,mw:.04,bw:.3,bd:.2});
 noTorsoBox(b,.3);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.17,MUC,0,.32,0,1.55,1.5,.78),egg(K,.05,0x2a2a30,0,.52,.1,1,1.2,.4));for(const sd of [-1,1])b.body.add(egg(K,.085,MUC,sd*.22,.55,0,1.2,.8,1));
 // coat hem flaring below the hips, belt
 b.body.add(K.cyl(.19,.25,.36,MUC,0,-.08,0,14),K.cyl(.165,.165,.04,0x6a5040,0,.13,0,14));for(const a of [b.aL,b.aR])a.add(egg(K,.065,MUC,0,-.12,0,1,1.9,1));
 const H=b.head;H.add(egg(K,.13,0xf2d4bc,0,.16,0,.95,1.08,1));for(const sd of [-1,1])H.add(egg(K,.02,0x3a2a20,sd*.05,.17,.12,1,1.1,.4));H.add(egg(K,.018,0xb07060,0,.1,.12,1.6,.5,.4));
 H.add(egg(K,.15,MUG,0,.21,-.02,1.03,.88,1.06),egg(K,.12,MUG,0,.0,-.1,1.25,2.6,.7));for(const sd of [-1,1])H.add(egg(K,.06,MUG,sd*.12,.04,.0,.5,2.0,.8));H.add(egg(K,.07,MUG,0,.25,.1,1.4,.4,.45));
 g.userData.b=b;return g}
F.mugino={height:1.72,rest:{aRz:.1,aLz:-.1,aRf:-.2,aLf:-.2},build:K=>muginoBuild(K)};
function girl(K,o){const {g,b}=person(K,{top:o.top,pants:o.leg,sleeve:o.top,cuff:o.top,hand:0xf2d4bc,skin:0xf2d4bc,shoe:o.shoe||0x2a2228,hip:.8,legH:.76,neck:.62,white:0xffffff,eye:o.eye||0x3a2a20,brow:o.hair,mouth:0xb07060,mw:.035,bw:.27,bd:.18});
 noTorsoBox(b,.27);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.13,o.top,0,.3,0,1.65,2.2,.78));for(const sd of [-1,1])b.body.add(egg(K,.075,o.top,sd*.2,.55,0,1.2,.8,1));if(o.skirt)b.body.add(K.cyl(.15,.22,.18,o.skirt,0,-.02,0,12));for(const a of [b.aL,b.aR])a.add(egg(K,.058,o.top,0,-.12,0,1,1.9,1));
 const H=b.head;H.add(egg(K,.12,0xf2d4bc,0,.16,0,.95,1.08,1));for(const sd of [-1,1])H.add(egg(K,.019,o.eye||0x3a2a20,sd*.045,.17,.11,1,o.sleepy?.45:1.1,.4));H.add(egg(K,.016,0xb07060,0,.1,.11,1.5,.5,.4));
 H.add(egg(K,.14,o.hair,0,.21,-.02,1.03,.86,1.06));if(o.long)H.add(egg(K,.11,o.hair,0,-.02,-.09,1.3,2.6,.7));else H.add(egg(K,.1,o.hair,0,.12,-.07,1.3,1.1,.9));for(const sd of [-1,1])H.add(egg(K,.05,o.hair,sd*.11,o.long?.04:.1,.0,.5,o.long?2.0:1.3,.8));H.add(egg(K,.065,o.hair,0,.24,.09,1.4,.4,.45));
 if(o.beret)H.add(egg(K,.15,o.beret,.02,.3,-.01,1.05,.36,1.05));if(o.hood)H.add(egg(K,.15,o.top,0,.17,-.05,1.12,1.1,1.0));g.userData.b=b;return g}
F.frenda={height:1.55,build:K=>girl(K,{top:0xe8e4dc,leg:0xf2d4bc,skirt:0x3a3a4a,hair:0xf0d070,beret:0x1a1a20,long:true,eye:0x3a6ab0})};
F.kinuhata={height:1.45,build:K=>girl(K,{top:0xf0ece4,leg:0xf2d4bc,skirt:0xf0ece4,hair:0x8a5a3a,hood:true})};
F.takitsubo={height:1.58,build:K=>girl(K,{top:0xe890b8,leg:0xe890b8,hair:0x1a1a22,sleepy:true,shoe:0xf0f0f0})};
// a small bomb blast: hot core, orange fireball, then a grey smoke puff that rises
function boom(K,q,s=.5){const f=egg(K,s,0xffa040,0,0,0);f.material=K.BM(0xffa040,.9);f.castShadow=false;const c=egg(K,s*.55,0xfff0b0,0,0,0);c.material=K.BM(0xfff0b0,1);c.castShadow=false;const g=K.group(f,c);g.position.copy(q).setY(s*.6);g.scale.setScalar(.2);
 K.add(g,(e)=>{const k=clamp01(e.t/.12);g.scale.setScalar(.2+.9*ease(k));f.material.opacity=.9*Math.max(0,1-e.t/.35);c.material.opacity=Math.max(0,1-e.t/.2);return e.t<.35});
 const sm=egg(K,s*.9,0x5a5a5e,0,0,0);sm.material=K.BM(0x5a5a5e,.0);sm.material.depthWrite=false;sm.castShadow=false;sm.position.copy(q).setY(s*.7);K.add(sm,(e)=>{sm.position.y+=.012;sm.scale.setScalar(.6+e.t*.8);sm.material.opacity=.55*Math.min(1,e.t*6)*Math.max(0,1-e.t/1.1);return e.t<1.1})}
// a Meltdowner orb + beam: pale green-white, perfectly straight, white core
function meltOrb(K,getP,life,r=.13){const o=egg(K,r,MDB,0,0,0);o.material=K.BM(MDB,.95);o.castShadow=false;const h=egg(K,r*1.8,MDG,0,0,0);h.material=K.BM(MDG,.35);h.material.depthWrite=false;h.castShadow=false;const g=K.group(o,h);
 K.add(g,(e)=>{g.position.copy(getP());const k=Math.min(1,e.t/.15)*(e.t>life-.1?Math.max(0,(life-e.t)/.1):1);g.scale.setScalar(Math.max(.01,k*(1+.08*Math.sin(e.t*30))));return e.t<life});return g}
function meltBeam(K,a,b2,r=.09,life=.3){const g=K.group(),L=a.distanceTo(b2);const sh=new K.T.Mesh(new K.T.CylinderGeometry(r*2,r*2,L,10),K.BM(MDG,.5));sh.material.depthWrite=false;const c=new K.T.Mesh(new K.T.CylinderGeometry(r*.8,r*.8,L,8),K.BM(MDB,1));[sh,c].forEach(m=>{m.castShadow=false;m.rotation.x=Math.PI/2;g.add(m)});g.position.copy(a).lerp(b2,.5);g.lookAt(b2);
 K.add(g,(e)=>{const k=e.t<.04?e.t/.04:Math.max(0,1-(e.t-.04)/(life-.04));g.scale.set(Math.max(.01,k),Math.max(.01,k),1);return e.t<life});return g}
// Meltdowner: she lifts her right hand, three green-white orbs swell at her shoulders, and with a wild grin she fires
// them as straight beams one after another; the last one punches through and scorches the ground behind
MV.meltdowner=(K,me,foe)=>{const o0=me.o;hold(K,me,1.9);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 swing(K,me,[[0,REST],[.25,{aR:-1.5,aRf:-.1,aRz:.2,aL:-.6,aLz:-.5,look:.05,lean:-.05}],[1.5,{aR:-1.5,aRf:-.1}],[1.8,REST]],{rate:12});
 const spots=[[-.5,1.75],[.0,2.05],[.5,1.75]];const P=i=>()=>me.pos.clone().addScaledVector(sd,spots[i][0]).addScaledVector(d,.15).setY(spots[i][1]);
 spots.forEach((s,i)=>K.at(.2+i*.08,()=>{if(me.o===o0)meltOrb(K,P(i),.5+i*.22,.12)}));
 [.7,.92,1.14].forEach((t,i)=>K.at(t,()=>{if(me.o!==o0)return;const a=P(i)(),c=K.chest(foe).add(K.V((i-1)*.12,(i-1)*.1,0)),far=c.clone().add(c.clone().sub(a).normalize().multiplyScalar(i===2?2.5:.4));meltBeam(K,a,far,i===2?.11:.08,.32);K.impact(.07+i*.03,1.5+i*.5);spray(K,c,0x9a1020,.8);K.knock(foe,.12+i*.1,.03);
  if(i===2){const g=far.clone().setY(0);const S=S3.fin||{};if(S.crater)S.crater(K,g,.6);K.dust(g,6,.3,0x6a6458,.8)}}));
 K.lamp(MDG,(e)=>e.t<1.6&&[K.chest(me),e.t<.6?0:Math.max(0,.6-(e.t-.6)*.5)],.8);return .7};
// Frenda's Bombs: Frenda skips past with a giggle, flicking three little stick bombs that bounce to the enemy's feet;
// the fuses spit and they go off one after another in small orange blasts that leave the enemy burning
MV.frenda_bombs=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 const a=me.pos.clone().setY(0).addScaledVector(sd,1.1),b0=a.clone().addScaledVector(d,2.0).addScaledVector(sd,.4);const n=spawn(K,'frenda',a,K.toward(foe));n.full=true;
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.7);n.o.position.lerpVectors(a,b0,k);n.o.position.y=Math.abs(Math.sin(k*Math.PI*3))*.12;n.pose=k<1?{aR:-1.3+Math.sin(e.t*12)*.6,aRf:-.4,lL:Math.sin(e.t*12)*.5,lR:-Math.sin(e.t*12)*.5}:{aR:-.4,aRz:.4};if(e.t>1.5){n.o.parent.remove(n.o);n.gone=1;return false}return true});
 for(let i=0;i<3;i++)K.at(.2+i*.15,()=>{if(!n.o.parent)return;n.o.updateMatrixWorld(true);const s=n.b.aRf.localToWorld(K.V(0,-.3,0)),q=foe.pos.clone().setY(.05).add(K.V((i-1)*.35,0,(i%2-.5)*.3));
  const bm=K.group(K.cyl(.055,.055,.2,0xd83a2a,0,0,0,8),K.cyl(.057,.057,.04,0xf0f0f0,0,.03,0,8),K.cyl(.008,.008,.08,0x3a2a1a,0,.13,0,4));bm.rotation.z=1.2;K.add(bm,(e)=>{const k=clamp01(e.t/.3);bm.position.lerpVectors(s,q,k);bm.position.y+=Math.sin(k*Math.PI)*.5;bm.rotation.y+=.2;
   if(k>=1&&!bm.userData.lit){bm.userData.lit=1;sparkle(K,bm.position.clone().add(K.V(0,.1,0)),0xffd070,3,.06,.3)}return e.t<.55});
  K.at(.55,()=>{boom(K,q,.5);K.impact(.06,1.2);K.knock(foe,.1,.05);K.dust(q,4,.25,0x6a6458,.6)})});
 return .75};
// Offense Armor: Kinuhata steps in front of Mugino and braces; a shimmering nitrogen shell, pale blue and barely
// there, wraps her and spreads into a wall in front of them both
MV.offense_armor=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize();
 const p=me.pos.clone().setY(0).addScaledVector(d,.8);const n=spawn(K,'kinuhata',p,K.toward(foe));n.full=true;n.pose={crouch:.2,aR:-1.4,aRz:-.6,aRf:-1.6,aL:-1.4,aLz:.6,aLf:-1.6,lean:.1};K.add(K.group(),(e)=>{if(!n.o.parent)return false;face(n,foe.pos);if(e.t>1.7){n.o.parent.remove(n.o);n.gone=1;return false}return true});
 K.at(.25,()=>{const sh=egg(K,.62,0xc8e8ff,0,0,0,1,1.35,.8);sh.material=K.BM(0xc8e8ff,.0);sh.material.depthWrite=false;sh.castShadow=false;const w=new K.T.Mesh(new K.T.PlaneGeometry(1.6,1.8),K.BM(0xd8f0ff,0));w.material.side=K.T.DoubleSide;w.material.depthWrite=false;w.castShadow=false;
  const g=K.group(sh,w);w.position.set(0,0,.35);K.add(g,(e)=>{g.position.copy(p).setY(.85);g.lookAt(foe.pos.clone().setY(.85));const k=Math.min(1,e.t/.2),o=e.t>1.0?Math.max(0,1-(e.t-1.0)/.3):1;sh.material.opacity=.22*k*o*(1+.3*Math.sin(e.t*24));w.material.opacity=.14*k*o*(1+.4*Math.sin(e.t*17));g.scale.set(1+.03*Math.sin(e.t*31),1,1);return e.t<1.3})});return 0};
// AIM Stalker: Takitsubo, half-asleep, taps a pinch of Body Crystal from its little case; her eyes go blank and pink
// rings of her AIM field lock round the enemy one after another, tightening (Slow)
MV.aim_stalker=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const T=K.T;
 const p=me.pos.clone().setY(0).addScaledVector(sd,-.9).addScaledVector(d,-.2);const n=spawn(K,'takitsubo',p,K.toward(foe));n.full=true;n.pose={aR:-1.0,aRf:-1.6,aRz:-.3,look:.3};K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(e.t>0.55)n.pose={aR:-.2,aRf:-.3,look:-.05};if(e.t>1.7){n.o.parent.remove(n.o);n.gone=1;return false}return true});
 K.at(.15,()=>{if(!n.o.parent)return;n.o.updateMatrixWorld(true);const c=n.b.aRf.localToWorld(K.V(0,-.3,.05));const cs=K.box(.07,.04,.05,0xf0f0f4,0,0,0);cs.position.copy(c);K.add(cs,(e)=>e.t<.4)});
 for(let i=0;i<4;i++)K.at(.6+i*.15,()=>{const r=new T.Mesh(new T.TorusGeometry(.7,.025,4,32),K.BM(0xff7ac0,.8));r.castShadow=false;r.rotation.x=Math.PI/2;K.add(r,(e)=>{r.position.copy(foe.pos).setY(.3+i*.35);const k=clamp01(e.t/.35);r.scale.setScalar(1.6-1.1*ease(k));r.material.opacity=.8*(e.t>.8?Math.max(0,1-(e.t-.8)/.3):1);return e.t<1.1})});
 K.at(.95,()=>K.pose(foe,{crouch:.15,lean:.1,aR:-.3,aRz:.2,aL:-.3,aLz:-.2,look:.15},.3));return .95};
// KO finisher (ITEM wins): Takitsubo's pink rings lock on; Frenda skips round the hero dropping bombs in a ring; the
// bombs blow together and throw the hero up; Mugino opens a fan of five orbs and nails them in mid-air with five
// crossing beams, then one great beam drives them down into the gravel, which is left a glassy green-lit crater
FIN.mugino=(K,me,foe)=>{me.flags.hold=K.now()+6;foe.flags.fin=1;K.flag(foe,'hold',6);const C=foe.pos.clone().setY(0);const d=C.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const T=K.T;
 // tracking rings
 for(let i=0;i<3;i++)K.at(.05+i*.12,()=>{const r=new T.Mesh(new T.TorusGeometry(.8,.025,4,32),K.BM(0xff7ac0,.8));r.castShadow=false;r.rotation.x=Math.PI/2;r.position.copy(C).setY(.3+i*.4);K.add(r,(e)=>{r.scale.setScalar(1.5-.9*ease(clamp01(e.t/.3)));r.material.opacity=.8*Math.max(0,1-Math.max(0,e.t-.9)/.3);return e.t<1.2})});
 K.pose(foe,{crouch:.2,aR:-.6,aRz:.4,aL:-.6,aLz:-.4,look:.2},.3);
 // Frenda's ring of bombs
 const fr=spawn(K,'frenda',C.clone().addScaledVector(sd,1.2),K.toward(foe));fr.full=true;const bombs=[];
 K.add(K.group(),(e)=>{if(!fr.o.parent)return false;const a=e.t*4.5;const k=clamp01(e.t/1.0);fr.o.position.copy(C).add(K.V(Math.sin(a)*1.2,Math.abs(Math.sin(e.t*12))*.1,Math.cos(a)*1.2));fr.o.rotation.y=a+Math.PI/2;fr.pose={aR:-.9,aRf:-.4,lL:Math.sin(e.t*14)*.5,lR:-Math.sin(e.t*14)*.5};
  if(k<1&&bombs.length<Math.floor(k*6)+1){const q=C.clone().add(K.V(Math.sin(a)*.65,.04,Math.cos(a)*.65));const bm=K.group(K.cyl(.035,.035,.14,0xc8502a,0,0,0,8));bm.rotation.z=Math.PI/2;bm.position.copy(q);bombs.push(bm);K.add(bm,(e2)=>!bm.userData.gone)}
  if(e.t>1.1){const out=C.clone().addScaledVector(sd,2.6).addScaledVector(d,.6);fr.o.position.lerp(out,.2);fr.pose={aR:-2.6,aL:-.4};if(e.t>1.6){fr.o.parent.remove(fr.o);fr.gone=1;return false}}return true});
 K.at(1.35,()=>{bombs.forEach(b2=>{b2.userData.gone=1});K.impact(.14,2.8);for(const b2 of bombs)boom(K,b2.position.clone(),.5);K.dust(C,10,.4,0x6a6458,1.2);
  foe.flags.gone=1;const a=foe.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);foe.pos.copy(a).setY(2.2*ease(k));foe.o.position.copy(foe.pos);foe.vel.set(0,0,0);return e.t<1.2});K.pose(foe,{crouch:0,lean:-.4,aR:-2.2,aRz:.6,aL:-2.2,aLz:-.6,lL:-.5,lR:.4,look:.5},.15)});
 // five orbs, five crossing beams
 K.pose(me,{aR:-2.0,aRf:-.1,aRz:.3,aL:-1.2,aLz:-.6,look:-.2,lean:-.05},.3);const fan=i=>()=>me.pos.clone().addScaledVector(sd,(i-2)*.45).addScaledVector(d,.1).setY(1.6+Math.cos((i-2)*.6)*.5);
 for(let i=0;i<5;i++)K.at(1.2+i*.05,()=>meltOrb(K,fan(i),1.3,.12));
 for(let i=0;i<5;i++)K.at(1.65+i*.09,()=>{const a=fan(i)(),c=K.chest(foe);const far=c.clone().add(c.clone().sub(a).normalize().multiplyScalar(1.8));meltBeam(K,a,far,.07,.25);K.impact(.07,1.6);spray(K,c,0x9a1020,.7)});
 // the great beam down
 K.at(2.35,()=>{K.pose(me,{aR:-2.6,aRf:0,aRz:.1,look:-.35},.1);meltOrb(K,()=>me.pos.clone().add(K.V(0,2.7,0)).addScaledVector(d,.2),.7,.3)});
 K.at(2.75,()=>{const a=me.pos.clone().add(K.V(0,2.7,0)).addScaledVector(d,.2),gnd=C.clone().setY(0);meltBeam(K,a,gnd.clone().addScaledVector(gnd.clone().sub(a).setY(0).normalize(),.3).setY(-.2),.2,.55);K.impact(.22,4.2);
  const fa=foe.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.12);foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(d.x,d.z);foe.o.rotation.x=-Math.PI/2*k;foe.pos.copy(fa).setY(fa.y*(1-k)+.0*k);foe.o.position.copy(foe.pos).setY(-.02*k+foe.pos.y*(1-k));return k<1});
  const S=S3.fin||{};if(S.crater)S.crater(K,C,1.4);if(S.cracks)try{S.cracks(K,C,7,2.0)}catch(e){}K.dust(C,16,.5,0x6a6458,1.8);const gl=new T.Mesh(new T.CircleGeometry(1.0,24),K.BM(MDG,.45));gl.rotation.x=-Math.PI/2;gl.position.copy(C).setY(.03);gl.castShadow=false;K.add(gl,(e)=>{gl.material.opacity=.45*Math.max(0,1-e.t/2.5);return e.t<2.5})});
 K.at(3.6,()=>K.pose(me,{aR:-.3,aRf:-.4,aRz:.2,aL:-.1,look:.05,lean:-.1},.5));return 4.3};

// ================= The Elite Four (Kill la Kill; Ryuko's story fight) ==========
// Ira Gamagoori (Disciplinary Committee chair): a towering, broad man, short pale-blond hair, heavy brows and a scowl,
// in the white three-star Goku Uniform with gold-trimmed high collar and shoulder plates. Scourge Regalia shoots whips
// out of his uniform; Shackle Regalia closes him in a spiked armour shell that stores every blow. Uzu Sanageyama:
// spiky green hair, white uniform, a bamboo shinai; the Blade Regalia helmet opens a ring of eyes. Nonon Jakuzure: a
// tiny girl with long pink hair and a tall cap; the Symphony Regalia fires music as shells.
const GWH=0xf2f0ea,GGD=0xd8b040,GBL=0x1a1a2a,GHR=0xe8d8a0;
function gamaBuild(K){const {g,b}=person(K,{top:GWH,pants:GWH,sleeve:GWH,cuff:GGD,hand:0xeac4a4,skin:0xeac4a4,shoe:0x2a2228,hip:1.02,legH:1.0,neck:.82,white:0xffffff,eye:0x1a1a1a,brow:0x6a5a30,mouth:0x8a5a4a,bw:.5,bd:.3});
 noTorsoBox(b,.5);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.26,GWH,0,.36,0,1.25,1.35,.72));for(const sd of [-1,1]){b.body.add(egg(K,.13,GWH,sd*.3,.6,0,1.3,.75,1.05));const ep=egg(K,.1,GGD,sd*.32,.68,0,1.4,.3,1.1);b.body.add(ep)}
 b.body.add(K.box(.02,.42,.01,GGD,0,.36,.2));for(let i=0;i<3;i++)b.body.add(egg(K,.018,GGD,.06,.5-i*.12,.2,1,1,.4));for(const a of [b.aL,b.aR])a.add(egg(K,.1,GWH,0,-.13,0,1,1.7,1));for(const f of [b.aLf,b.aRf])f.add(egg(K,.09,GWH,0,-.1,0,1,1.6,1));
 const H=b.head;H.add(egg(K,.15,0xeac4a4,0,.16,0,.95,1.08,1),egg(K,.11,0xeac4a4,0,.06,.03,1.2,.8,1));for(const sd of [-1,1]){H.add(egg(K,.02,0x1a1a1a,sd*.055,.18,.135,1,1,.4));const br=egg(K,.035,0x6a5a30,sd*.055,.215,.13,1.6,.45,.5);br.rotation.z=-sd*.25;H.add(br)}H.add(K.box(.07,.012,.012,0x6a3a30,0,.075,.15));
 H.add(egg(K,.155,GHR,0,.24,-.02,1.03,.6,1.05));for(let i=0;i<5;i++){const s=K.cone(.04,.1,GHR,(i-2)*.05,.31,-.02+Math.abs(i-2)*-.02,5);s.rotation.z=(i-2)*.25;H.add(s)}
 // the high collar
 const col=K.cyl(.17,.15,.14,GWH,0,.72,0,14);b.body.add(col);b.body.add(K.cyl(.172,.172,.02,GGD,0,.79,0,14));
 g.scale.setScalar(1.18);g.userData.b=b;return g}
F.gamagoori={height:2.4,rest:{aRz:.18,aLz:-.18,aRf:-.15,aLf:-.15},build:K=>gamaBuild(K)};
function sanageBuild(K){const {g,b}=person(K,{top:GWH,pants:GWH,sleeve:GWH,cuff:GGD,hand:0xeac4a4,skin:0xeac4a4,shoe:0x2a2228,hip:.92,legH:.9,neck:.72,white:0xffffff,eye:0x1a1a1a,brow:0x2a6a3a,mouth:0x8a5a4a,bw:.36,bd:.22});
 noTorsoBox(b,.36);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.18,GWH,0,.33,0,1.3,1.5,.74));for(const sd of [-1,1])b.body.add(egg(K,.09,GGD,sd*.24,.6,0,1.3,.35,1.05));for(const a of [b.aL,b.aR])a.add(egg(K,.07,GWH,0,-.12,0,1,1.8,1));
 const H=b.head;H.add(egg(K,.13,0xeac4a4,0,.16,0,.95,1.08,1));const GR=0x3aa050;H.add(egg(K,.14,GR,0,.24,-.02,1.03,.7,1.05));for(let i=0;i<7;i++){const a=(i/6-.5)*2.6,s=K.cone(.045,.18,GR,Math.sin(a)*.1,.3+Math.cos(a)*.03,-.04-Math.cos(a)*.03,5);s.rotation.z=-a*.8;s.rotation.x=-.4;H.add(s)}
 // Blade Regalia helmet: a dark band with a ring of eyes that open on use
 const band=K.cyl(.145,.145,.07,0x2a2a34,0,.17,0,14);H.add(band);b.eyes=[];for(let i=0;i<7;i++){const a=(i/6-.5)*2.4;const e=egg(K,.02,0xffffff,Math.sin(a)*.148,.17,Math.cos(a)*.148,1.2,.5,.5);e.lookAt(Math.sin(a)*2,.17,Math.cos(a)*2);e.scale.y=.05;H.add(e);b.eyes.push(e)}
 const sh=K.group(K.cyl(.018,.018,.95,0xd8c890,0,-.45,0,6),K.cyl(.025,.025,.2,0x2a2a34,0,.04,0,6));sh.position.set(0,-.3,.03);sh.rotation.x=.3;b.aRf.add(sh);b.shinai=sh;g.userData.b=b;return g}
F.sanage={height:1.85,build:K=>sanageBuild(K)};
function nononBuild(K){const g=girl(K,{top:GWH,leg:0xf2d4bc,skirt:GWH,hair:0xf090b8,long:true,eye:0x5a3a6a});const b=g.userData.b;b.head.add(K.cyl(.1,.12,.24,GWH,0,.38,-.02,12),K.cyl(.121,.121,.03,GGD,0,.29,-.02,12));const bt=K.cyl(.008,.008,.3,0xf0f0f0,0,-.4,.05,4);b.aRf.add(bt);g.scale.setScalar(.9);return g}
F.nonon={height:1.4,build:K=>nononBuild(K)};
// a whip laid from a to b along a sagging, waving curve (segments touch so it reads as one line)
function whipLay(K,segs,a,b2,sag,wave,t){const n=segs.length;let prev=a.clone();for(let i=0;i<n;i++){const u=(i+1)/n,p=a.clone().lerp(b2,u);p.y-=Math.sin(u*Math.PI)*sag;const w=Math.sin(u*9-t*22)*wave*u*(1-u)*4;p.x+=w;p.z+=w*.6;const s=segs[i];s.position.copy(prev).lerp(p,.5);s.scale.y=prev.distanceTo(p)/.1;s.lookAt(p);s.rotateX(Math.PI/2);prev=p}}
function mkWhip(K,n=14,r=.04,col=0x3a4a6a){const g=K.group(),segs=[];for(let i=0;i<n;i++){const s=K.cyl(r*(1-i/n*.5),r*(1-(i+1)/n*.5),.1,col,0,0,0,5);s.castShadow=false;g.add(s);segs.push(s)}g.segs=segs;return g}
// Scourge Regalia: whips burst out of his sleeves and back, five of them; they lash the enemy one after another
MV.scourge_regalia=(K,me,foe)=>{const o0=me.o;hold(K,me,1.9);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 swing(K,me,[[0,REST],[.2,{aR:-.9,aRz:.7,aL:-.9,aLz:-.7,crouch:.15,look:.05}],[1.5,{aR:-.9,aRz:.7,aL:-.9,aLz:-.7}],[1.8,REST]],{rate:12});
 for(let i=0;i<5;i++){const w=mkWhip(K);const root=()=>{me.o.updateMatrixWorld(true);return i<2?me.b[i?'aRf':'aLf'].localToWorld(K.V(0,-.3,0)):K.chest(me).addScaledVector(sd,(i-3)*.3).add(K.V(0,.3,0))};
  K.add(w,(e)=>{if(me.o!==o0)return false;const t0=.35+i*.14,k=clamp01((e.t-.15)/.2),hit=clamp01((e.t-t0)/.1),back=clamp01((e.t-1.35)/.3);const a=root(),c=K.chest(foe).add(K.V((i-2)*.1,(i%2)*.15,0));
   const tip=a.clone().lerp(a.clone().addScaledVector(d,.8).addScaledVector(sd,(i-2)*.5).add(K.V(0,.9,0)),k).lerp(c,hit).lerp(a,back);whipLay(K,w.segs,a,tip,.25*(1-hit*.7),.08,e.t);return e.t<1.7});
  K.at(.35+i*.14+.1,()=>{const c=K.chest(foe);K.impact(.06,1.4);spray(K,c,0x9a1020,.6);slash(K,c,(i%2?.9:-.9),0xffffff,.7);K.knock(foe,.08,0)})}
 return .45};
// Shackle Regalia: he hunches and the uniform swells into a heavy spiked shell, plate over plate, studs bristling;
// it locks shut round him (Shield) and stays for a moment before folding back
MV.shackle_regalia=(K,me,foe)=>{const o0=me.o;hold(K,me,1.9);K.pose(me,{crouch:.3,lean:.2,aR:-1.0,aRz:.6,aRf:-1.4,aL:-1.0,aLz:-.6,aLf:-1.4,look:.1},.25);
 const shell=K.group();for(let i=0;i<10;i++){const a=i/10*6.28;const pl=egg(K,.3,i%2?0xc8c8d4:0xdcdce4,Math.sin(a)*.42,.3+(i%2)*.4,Math.cos(a)*.42,1.1,1.3,.42);pl.lookAt(Math.sin(a)*3,.3,Math.cos(a)*3);shell.add(pl);for(let j=0;j<2;j++){const st=K.cone(.08,.32,0x4a4a56,0,0,0,6);st.position.set(Math.sin(a)*.6,.2+j*.5+(i%2)*.2,Math.cos(a)*.6);st.lookAt(Math.sin(a)*3,st.position.y,Math.cos(a)*3);st.rotateX(Math.PI/2);shell.add(st)}}
 shell.add(egg(K,.4,0xd0d0da,0,1.15,0,1.1,.55,1.1),K.cyl(.52,.52,.05,GGD,0,.95,0,16));shell.traverse(m=>{if(m.isMesh)m.castShadow=true});shell.scale.setScalar(.01);
 K.at(.15,()=>K.add(shell,(e)=>{if(me.o!==o0)return false;shell.position.copy(me.pos).setY(.05);shell.rotation.y=Math.atan2((foe.pos.x-me.pos.x),(foe.pos.z-me.pos.z));const k=ease(clamp01(e.t/.4)),o=e.t>1.4?ease(clamp01((e.t-1.4)/.3)):0;shell.scale.setScalar(Math.max(.01,1.35*k*(1-o)));if(e.t>.4&&e.t<.5)K.impact(.03,.8);return e.t<1.7}));
 K.at(.55,()=>K.ring(K.chest(me),GGD,1.4,.3,.5));return 0};
// Symphony Regalia: Nonon rises on a white, gold-trimmed stage-ship with two horn-mouthed cannons, waves her baton
// and the cannons fire round shells shaped like music notes that burst on the enemy
MV.symphony_regalia=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 const p=me.pos.clone().setY(0).addScaledVector(sd,1.8).addScaledVector(d,-.2);const ship=K.group(egg(K,.45,GWH,0,0,0,1.5,.4,1),K.cyl(.46,.46,.03,GGD,0,.08,0,16));for(const s2 of [-1,1]){const c=K.group(K.cyl(.05,.05,.45,GGD,0,0,0,8),K.cone(.12,.16,GGD,0,.28,0,10));c.rotation.x=Math.PI/2-.2;c.position.set(s2*.3,.1,.2);ship.add(c)}
 const n=spawn(K,'nonon',p,K.toward(foe));n.full=true;n.pose={aR:-2.2,aRf:-.2};const sp=p.clone();
 K.add(ship,(e)=>{const k=ease(clamp01(e.t/.3)),o=ease(clamp01((e.t-1.3)/.3));ship.position.copy(sp).setY(.2+.9*k+Math.sin(e.t*4)*.05);ship.rotation.y=Math.atan2(d.x,d.z);ship.scale.setScalar(Math.max(.01,1.5*k*(1-o)));if(n.o.parent){n.o.position.copy(ship.position).setY(ship.position.y+.1);n.pose={aR:-2.2+Math.sin(e.t*10)*.4,aRf:-.2}}if(e.t>=1.6&&n.o.parent){n.o.parent.remove(n.o);n.gone=1}return e.t<1.6});
 for(let i=0;i<4;i++)K.at(.45+i*.12,()=>{ship.updateMatrixWorld(true);const m=ship.localToWorld(K.V((i%2?1:-1)*.3,.1,.45)),c=K.chest(foe).add(K.V((i-1.5)*.1,0,0));const note=K.group(egg(K,.07,0x1a1a2a,0,0,0,1.3,1,.6),K.cyl(.012,.012,.22,0x1a1a2a,.07,.11,0,4),K.box(.08,.03,.02,0x1a1a2a,.11,.21,0));
  note.scale.setScalar(2.4);K.add(note,(e)=>{const k=clamp01(e.t/.25);note.position.lerpVectors(m,c,k);note.position.y+=Math.sin(k*Math.PI)*.3;note.rotation.z=Math.sin(e.t*30)*.3;note.lookAt(K.camPos?K.camPos():note.position.clone().add(K.V(1,0,1)));return k<1});
  K.at(.25,()=>{K.impact(.04,1);K.ring(c,0xf090b8,.5,.15,.25);K.knock(foe,.05,0)})});return .7};
// Blade Regalia Sight: Sanageyama's helmet splits open into a ring of eyes; they all fix on the enemy and he levels the
// shinai at them, every move read before it starts (Slow)
MV.blade_regalia=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 const p=me.pos.clone().setY(0).addScaledVector(sd,-1.0).addScaledVector(d,.3);const n=spawn(K,'sanage',p,K.toward(foe));n.full=true;n.pose={aR:-1.3,aRf:-.2,aRz:-.2,crouch:.15,lean:.1};K.add(K.group(),(e)=>{if(!n.o.parent)return false;face(n,foe.pos);n.b.eyes.forEach((ey,i)=>{ey.scale.y=Math.max(.05,clamp01((e.t-.2-i*.04)/.15))*(e.t>1.4?Math.max(.05,1-(e.t-1.4)/.2):1);ey.material.color.setHex(0xffffff)});if(e.t>1.7){n.o.parent.remove(n.o);n.gone=1;return false}return true});
 K.at(.5,()=>{if(!n.o.parent)return;n.o.updateMatrixWorld(true);const h=n.b.head.localToWorld(K.V(0,.17,.15)),c=K.head(foe);for(let i=0;i<3;i++){const l=fxBox(K,.018,.018,h.distanceTo(c),0xe8fff0,.5);l.position.copy(h).lerp(c,.5).add(K.V(0,(i-1)*.04,0));l.lookAt(c);K.add(l,(e)=>{l.material.opacity=.5*(1-e.t/.6);return e.t<.6})}
  K.pose(foe,{crouch:.1,lean:-.1,look:.1,aR:-.4,aRz:.3},.3)});return .5};
// KO finisher (Gamagoori wins): "Discipline!" Scourge whips wrap the hero and haul them in; the Shackle Regalia shell
// closes on him, every stored blow throbbing in the studs, and he releases it all: the spiked shell slams the bound
// hero into the ground and the flagstones break in a ring; whips loosen, armour folds, he stands over them, arms crossed
FIN.gamagoori=(K,me,foe)=>{me.flags.hold=K.now()+6;foe.flags.fin=1;K.flag(foe,'hold',6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const ws=[];
 K.pose(me,{aR:-.9,aRz:.7,aL:-.9,aLz:-.7,crouch:.15},.25);
 for(let i=0;i<4;i++){const w=mkWhip(K,16,.05);ws.push(w);const ring=(t)=>{const c=K.chest(foe),a=i/4*6.28+t*2;return c.clone().add(K.V(Math.sin(a)*.3,(i-1.5)*.18,Math.cos(a)*.3))};
  K.add(w,(e)=>{me.o.updateMatrixWorld(true);const a=i<2?me.b[i?'aRf':'aLf'].localToWorld(K.V(0,-.3,0)):K.chest(me).addScaledVector(sd,(i-2.5)*.4).add(K.V(0,.3,0));const k=clamp01((e.t-.1-i*.06)/.2);const tip=a.clone().lerp(ring(e.t),k);whipLay(K,w.segs,a,tip,.2*(1-k),.05*(1-k),e.t);w.visible=e.t<3.2;return e.t<3.3})}
 K.at(.4,()=>K.pose(foe,{crouch:0,aR:-.1,aRz:.1,aL:-.1,aLz:-.1,lean:-.1,look:.2},.15));
 // haul in
 K.at(.6,()=>{const a=foe.pos.clone(),to=me.pos.clone().addScaledVector(d,1.0);foe.flags.gone=1;K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);foe.pos.lerpVectors(a,to,ease(k)).setY(Math.sin(k*Math.PI)*.4);foe.o.position.copy(foe.pos);foe.vel.set(0,0,0);return k<1});K.pose(me,{aR:-.4,aRz:.3,aL:-.4,aLz:-.3,lean:-.15},.3)});
 // shell
 const shell=K.group();for(let i=0;i<10;i++){const a=i/10*6.28;const pl=egg(K,.3,i%2?0xc8c8d4:0xdcdce4,Math.sin(a)*.42,.3+(i%2)*.4,Math.cos(a)*.42,1.1,1.3,.42);pl.lookAt(Math.sin(a)*3,.3,Math.cos(a)*3);shell.add(pl);const st=K.cone(.08,.34,0x4a4a56,0,0,0,6);st.position.set(Math.sin(a)*.62,.5+(i%2)*.2,Math.cos(a)*.62);st.lookAt(Math.sin(a)*3,st.position.y,Math.cos(a)*3);st.rotateX(Math.PI/2);shell.add(st)}shell.add(egg(K,.4,0xd0d0da,0,1.15,0,1.1,.55,1.1),K.cyl(.52,.52,.05,GGD,0,.95,0,16));shell.scale.setScalar(.01);
 K.at(1.1,()=>{K.pose(me,{crouch:.3,lean:.25,aR:-1.0,aRz:.6,aRf:-1.4,aL:-1.0,aLz:-.6,aLf:-1.4},.2);K.add(shell,(e)=>{shell.position.copy(me.pos).setY(Math.max(.05,me.pos.y));shell.rotation.y=Math.atan2(d.x,d.z);const k=ease(clamp01(e.t/.35)),o=e.t>2.1?ease(clamp01((e.t-2.1)/.3)):0;shell.scale.setScalar(Math.max(.01,1.4*k*(1-o)*(1+(e.t>.5&&e.t<1.1?.04*Math.sin(e.t*30):0))));return e.t<2.4})});
 // jump and slam
 K.at(1.8,()=>{const a=me.pos.clone(),top=me.pos.clone().addScaledVector(d,.5).setY(1.8);K.add(K.group(),(e)=>{const k=clamp01(e.t/.3);me.pos.lerpVectors(a,top,ease(k));me.hover=Math.max(.01,me.pos.y);me.vel.set(0,0,0);return k<1});const fa=foe.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.3);foe.pos.copy(fa).setY(.4+1.2*ease(k));foe.o.position.copy(foe.pos);return k<1})});
 K.at(2.15,()=>{const a=me.pos.clone(),dn=me.pos.clone().addScaledVector(d,.4).setY(.0);const fa=foe.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.12);me.pos.lerpVectors(a,dn,k);me.hover=Math.max(.01,me.pos.y);if(k>=1)me.hover=0;me.vel.set(0,0,0);foe.pos.copy(fa).setY(fa.y*(1-k));foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(d.x,d.z);foe.o.rotation.x=-Math.PI/2*k;foe.o.position.copy(foe.pos).setY(foe.pos.y-.03*k);return k<1});
  K.at(.12,()=>{const C=foe.pos.clone().setY(0);K.impact(.24,4.5);const S=S3.fin||{};if(S.crater)S.crater(K,C,1.5);if(S.cracks)try{S.cracks(K,C,8,2.2)}catch(e){}K.flatRing(K.V(C.x,.05,C.z),0x4a4658,2.6,.5,.7);K.dust(C,18,.5,0x8a8478,2)})});
 // fold back, step off the body, arms crossed
 K.at(2.9,()=>{const a=me.pos.clone(),to=foe.pos.clone().setY(0).addScaledVector(d,-1.9).addScaledVector(sd,.5);K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);me.pos.lerpVectors(a,to,ease(k));me.vel.set(0,0,0);return k<1});K.pose(me,{crouch:0,lean:-.05,aR:-.2,aRz:.5,aRf:-1.3,aL:-.2,aLz:-.5,aLf:-1.3,look:-.15},.5)});
 return 4.0};

// ================= The Infernals (Fire Force; Shinra's story fight) ==========
// An Infernal (anime): a human burned into a tall, gaunt, charcoal-black body, skin cracked with glowing orange seams,
// flame pouring off the head and shoulders, white hollow eye-holes and a gaping glowing mouth; the core burns in the
// chest. Company 8 lays them to rest with the prayer "Latom".
const INB=0x1e1a1a,INB2=0x2e2624,INO=0xff7a1a,INY=0xffd060;
function infernalBuild(K){const {g,b}=person(K,{top:INB,pants:INB,sleeve:INB,cuff:INB2,hand:INB,skin:INB,shoe:INB,wrap:INB,hip:1.02,legH:1.0,neck:.82,white:0xffffff,eye:0xffffff,brow:INB,mouth:INB,bw:.34,bd:.22});
 noTorsoBox(b,.34);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.17,INB,0,.33,0,1.15,1.7,.7));for(const sd of [-1,1])b.body.add(egg(K,.08,INB2,sd*.21,.58,0,1.2,.8,1));
 for(const a of [b.aL,b.aR])a.add(egg(K,.06,INB,0,-.13,0,1,2.1,1));for(const f of [b.aLf,b.aRf]){f.add(egg(K,.05,INB,0,-.12,0,1,2.2,1));for(let i=0;i<3;i++){const c=K.cone(.012,.09,INB2,(i-1)*.025,-.34,.02,4);c.rotation.x=Math.PI;f.add(c)}}
 // glowing seams across the charred skin
 const seam=(par,x,y,z,ry,len)=>{const s=K.box(.012,len,.012,INO,x,y,z);s.material=K.BM(INO,1);s.rotation.z=ry;s.castShadow=false;par.add(s)};
 seam(b.body,.05,.4,.118,.5,.22);seam(b.body,-.07,.25,.11,-.7,.18);seam(b.body,.08,.18,.1,1.1,.14);seam(b.aL,.0,-.15,.06,.3,.16);seam(b.aR,0,-.18,.06,-.4,.14);
 // the core in the chest: an amber ember behind a crack
 const core=egg(K,.05,INY,0,.42,.1,1,1.2,.6);core.material=K.BM(INY,1);core.castShadow=false;b.body.add(core);b.core=core;
 const H=b.head;H.add(egg(K,.12,INB,0,.17,0,.92,1.15,1));for(const sd of [-1,1]){const e=egg(K,.026,0xffffff,sd*.048,.2,.11,1,1.3,.4);e.material=K.BM(0xffffff,1);H.add(e)}{const m=egg(K,.035,INO,0,.09,.1,1.3,1.4,.5);m.material=K.BM(INO,1);H.add(m)}
 // flame off the head and shoulders: one continuous lathe flame each, flickering
 const fl=[];const fb=(par,x,y,z,R,Hh)=>{const f=S3.tj.flameBody(K,R,Hh);f.position.set(x,y,z);par.add(f);fl.push(f)};fb(H,0,.22,-.02,.16,.5);fb(b.body,-.2,.62,-.02,.09,.3);fb(b.body,.2,.62,-.02,.09,.3);b.fl=fl;
 g.scale.setScalar(1.12);g.userData.b=b;return g}
const infIdle=(f,t)=>{const b=f.b;if(b&&b.fl)b.fl.forEach((f,i)=>f.userData.flick&&f.userData.flick(t+i*1.3));if(b&&b.core)b.core.scale.setScalar(1+.15*Math.sin(t*6))};
F.infernal={height:2.1,rest:{aRz:.12,aLz:-.12,aRf:-.35,aLf:-.35,lean:.15,look:-.05},idle:infIdle,build:K=>infernalBuild(K)};
// a burning patch on the ground: one low lathe flame + scorch disc
function groundFire(K,p,R,life){const f=S3.tj.flameBody(K,R,R*1.8);f.position.copy(p).setY(0);const sc=new K.T.Mesh(new K.T.CircleGeometry(R*1.2,18),K.BM(0x1a1210,.7));sc.rotation.x=-Math.PI/2;sc.position.copy(p).setY(.022);sc.castShadow=false;
 f.scale.setScalar(.01);K.add(f,(e)=>{f.userData.flick(e.t);const k=Math.min(1,e.t/.2)*(e.t>life?Math.max(0,1-(e.t-life)/.35):1);f.scale.setScalar(Math.max(.01,k));return e.t<life+.35});K.add(sc,(e)=>{sc.material.opacity=.7*(e.t>life+1?Math.max(0,1-(e.t-life-1)/.6):1);return e.t<life+1.6})}
// Infernal Blaze: it lurches in on long legs and rakes with burning claws, a sheet of flame following each swipe
MV.infernal_claw=(K,me,foe)=>{const o0=me.o;hold(K,me,1.8);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const a=me.pos.clone(),to=spotBy(K,me,foe,1.2);
 K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.3),bk=clamp01((e.t-1.2)/.35);me.pos.lerpVectors(a,to,ease(k)).lerp(a,ease(bk));me.vel.set(0,0,0);return e.t<1.55});
 swing(K,me,[[0,REST],[.3,{aR:-2.4,aRz:.6,aRf:-.4,lean:.2,twist:.3,crouch:.15}],[.45,{aR:-.6,aRz:-.4,aRf:-.2,lean:.45,twist:-.4},'snap'],[.62,{aL:-2.4,aLz:-.6,aLf:-.4,twist:-.3}],[.77,{aL:-.6,aLz:.4,aLf:-.2,lean:.45,twist:.4},'snap'],[1.4,REST]],{rate:20});
 for(const [t,s] of [[.45,1],[.77,-1]])K.at(t,()=>{if(me.o!==o0)return;const c=K.chest(foe);K.impact(.07,1.6);spray(K,c,0x9a1020,.8);
  for(let i=0;i<3;i++){const sl=K.box(.04,.04,.9,INO,0,0,0);sl.material=K.BM(i===1?INY:INO,.95);sl.castShadow=false;sl.position.copy(c).add(K.V(0,(i-1)*.12,0));sl.lookAt(c.clone().addScaledVector(sd,s).add(K.V(0,-.5,0)));K.add(sl,(e)=>{sl.material.opacity=.95*(1-e.t/.25);sl.scale.z=1+e.t*2;return e.t<.25})}
  const f=S3.tj.flameBody(K,.25,.6);f.position.copy(c).add(K.V(0,-.3,0));K.add(f,(e)=>{f.userData.flick(e.t);f.scale.setScalar(Math.max(.01,1-e.t/.5));return e.t<.5});K.knock(foe,.12,0)});
 return .45};
// Infernal Core: it clutches its chest, the core flares white-gold through the cracks, the seams brighten and the
// burns on it close over (heal); its flames swell up tall for a moment
MV.infernal_core=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);swing(K,me,[[0,REST],[.2,{aR:-1.2,aRz:-.3,aRf:-1.9,aL:-1.2,aLz:.3,aLf:-1.9,look:.25,crouch:.15}],[1.2,{aR:-1.2,aRz:-.3,aRf:-1.9,aL:-1.2,aLz:.3,aLf:-1.9,look:-.2}],[1.5,REST]],{rate:10});
 K.at(.3,()=>{if(me.o!==o0)return;const b=me.b;K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=Math.sin(Math.PI*clamp01(e.t/1.1));if(b.core){b.core.scale.setScalar(1+3*k);b.core.material.color.setHex(k>.5?0xfff4d0:INY)}if(b.fl)b.fl.forEach(f=>f.scale.setScalar(1+1.2*k));return e.t<1.1});healGlow(K,me,0xffb050,0,1.0,.4)});return 0};
// Smoke Cloud: it heaves and belches thick black smoke from its mouth; the cloud rolls over the ground and swallows the
// enemy, who coughs with a sleeve over the face (Slow)
MV.infernal_smoke=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize();swing(K,me,[[0,REST],[.2,{lean:-.2,look:-.3,crouch:.1}],[.45,{lean:.4,look:.2,crouch:.2,aR:.3,aL:.3},'snap'],[1.3,REST]],{rate:12});
 for(let i=0;i<7;i++)K.at(.45+i*.07,()=>{if(me.o!==o0)return;const m=K.head(me).add(K.V(0,-.1,0));const q=foe.pos.clone().lerp(me.pos,.15+.1*Math.sin(i)).setY(.45).add(K.V((Math.random()-.5)*.6,0,(Math.random()-.5)*.6));const pf=egg(K,.5,0x2a2626,0,0,0,1.4,.75,1.4);pf.material=K.BM(0x2a2626,0);pf.material.depthWrite=false;pf.castShadow=false;
  K.add(pf,(e)=>{const k=clamp01(e.t/.5);pf.position.lerpVectors(m,q,ease(k));pf.scale.setScalar(.3+.8*k);pf.material.opacity=.6*Math.min(1,e.t*5)*(e.t>1.3?Math.max(0,1-(e.t-1.3)/.5):1);return e.t<1.8})});
 K.at(.9,()=>K.pose(foe,{aL:-1.7,aLf:-1.9,aLz:.3,look:.3,lean:.25,crouch:.2},.3));return .9};
// Spreading Flames: it slaps both burning hands on the ground and a line of fire runs out along the floor to the enemy,
// catching round their feet (burn)
MV.infernal_flare=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize();swing(K,me,[[0,REST],[.2,{crouch:.5,lean:.6,aR:-1.4,aL:-1.4,aRf:-.2,aLf:-.2}],[1.2,{crouch:.5,lean:.6,aR:-1.4,aL:-1.4}],[1.45,REST]],{rate:14});
 const a=me.pos.clone().addScaledVector(d,.6),L=foe.pos.clone().setY(0).distanceTo(a.setY(0));for(let i=0;i<5;i++)K.at(.3+i*.08,()=>{if(me.o!==o0)return;groundFire(K,a.clone().addScaledVector(d,(i+1)/5*L),.18+i*.03,.9-i*.08)});
 K.at(.7,()=>{K.impact(.05,1.1);K.knock(foe,.06,0)});return .7};
// KO finisher (the Infernals win): the burning one's core flares and it lets out a scream; flame spirals up round it,
// it lunges and seizes the hero, the fire bursts out of its whole body and engulfs them both in one roaring pillar; when
// it falls back, the hero lies smoking in a black scorched ring
FIN.infernal=(K,me,foe)=>{me.flags.hold=K.now()+6;foe.flags.fin=1;K.flag(foe,'hold',6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const b=me.b;
 K.pose(me,{lean:-.35,look:-.5,aR:-.5,aRz:.8,aL:-.5,aLz:-.8,crouch:.1},.3);
 K.add(K.group(),(e)=>{const k=Math.min(1,e.t/.6)*(e.t>3.2?Math.max(0,1-(e.t-3.2)/.4):1);if(b.core)b.core.scale.setScalar(1+2.5*k);if(b.fl)b.fl.forEach(f=>f.scale.setScalar(1+.9*k));return e.t<3.6});
 // spiral flame
 K.at(.3,()=>{for(let i=0;i<3;i++){const f=S3.tj.flameBody(K,.2,.7);K.add(f,(e)=>{f.userData.flick(e.t);const a=e.t*6+i*2.1;f.position.copy(me.pos).add(K.V(Math.sin(a)*.6,e.t*1.6,Math.cos(a)*.6));f.scale.setScalar(Math.max(.01,1-e.t/.9));return e.t<.9})}});
 // lunge and grab
 K.at(.9,()=>{const a=me.pos.clone(),to=spotBy(K,me,foe,.55);K.add(K.group(),(e)=>{const k=clamp01(e.t/.2);me.pos.lerpVectors(a,to,ease(k));me.vel.set(0,0,0);return k<1});K.pose(me,{lean:.4,look:.1,aR:-1.6,aRz:-.2,aRf:-.4,aL:-1.6,aLz:.2,aLf:-.4,crouch:.1},.15)});
 K.at(1.1,()=>{K.impact(.08,1.8);K.pose(foe,{lean:-.3,look:.4,aR:-1.4,aRz:.6,aL:-1.4,aLz:-.6,crouch:.1},.15)});
 // the pillar
 K.at(1.45,()=>{const c=me.pos.clone().lerp(foe.pos,.5).setY(0);const P=S3.tj.flameBody(K,.95,3.6);P.position.copy(c);P.scale.setScalar(.01);K.add(P,(e)=>{P.userData.flick(e.t);const k=ease(clamp01(e.t/.25))*(e.t>1.3?Math.max(0,1-(e.t-1.3)/.4):1);P.scale.setScalar(Math.max(.01,k));return e.t<1.7});
  K.impact(.18,3.4);K.flatRing(K.V(c.x,.05,c.z),INO,2.2,.4,.6);K.lamp(INO,(e)=>e.t<1.8&&[c.clone().setY(1.5),e.t<.2?e.t*5:Math.max(0,1-(e.t-.2)/1.6)],1.6);
  const sc=new K.T.Mesh(new K.T.CircleGeometry(1.3,24),K.BM(0x140e0c,.8));sc.rotation.x=-Math.PI/2;sc.position.copy(c).setY(.023);sc.castShadow=false;K.add(sc,(e)=>e.t<6)});
 // it lets go; the hero drops in the scorch, smoking; it staggers back, flames low
 K.at(2.9,()=>{const a=me.pos.clone(),to=me.pos.clone().addScaledVector(d,-.9);K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);me.pos.lerpVectors(a,to,ease(k));me.vel.set(0,0,0);return k<1});K.pose(me,{lean:.1,look:-.1,aR:-.2,aRz:.2,aRf:-.6,aL:-.2,aLz:-.2,aLf:-.6,crouch:.1},.4);
  foe.flags.gone=1;const fa=foe.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.5);foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(d.x,d.z);foe.o.rotation.x=Math.PI/2*ease(k);foe.o.position.copy(fa).setY(-.03*k);return k<1});
  K.pose(foe,{crouch:0,lean:0,aR:-.3,aRz:.5,aL:-.4,aLz:-.6,lL:.2,lR:-.1,look:.2},.4);
  for(let i=0;i<6;i++)K.at(.5+i*.25,()=>{const p=foe.pos.clone().add(K.V((Math.random()-.5)*.6,.15,(Math.random()-.5)*.6)).addScaledVector(d,.4);const s=egg(K,.16,0x5a5654,0,0,0);s.material=K.BM(0x5a5654,.5);s.material.depthWrite=false;s.castShadow=false;s.position.copy(p);K.add(s,(e)=>{s.position.y+=.01;s.scale.setScalar(1+e.t);s.material.opacity=.5*(1-e.t/1.2);return e.t<1.2})})});
 return 4.4};

// ================= The Castle Knights (Solo Leveling, Job Change quest; Jinwoo's story fight) ==========
// The Demon Castle's knights (anime ep 11-12): Igris's men, in heavy dark blue-grey full plate, a rounded close helm
// with a narrow eye slit, broad layered pauldrons, a mail skirt, steel gauntlets and longswords; some carry kite shields
// and lances. They come out of the dark between the hall's pillars.
const CKA=0x4a5262,CKA2=0x343a48,CKL=0x8a94a8;
function cknightBuild(K,o={}){const {g,b}=person(K,{top:CKA,pants:CKA2,sleeve:CKA,cuff:CKA2,hand:CKA2,skin:CKA,shoe:CKA2,wrap:CKA2,hip:1.0,legH:.96,neck:.78,white:0x101014,eye:0x101014,brow:CKA,mouth:CKA,bw:.44,bd:.28});
 noTorsoBox(b,.44);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.24,CKA,0,.36,0,1.15,1.4,.78),egg(K,.17,CKA2,0,.08,0,1.15,.7,.9),K.cyl(.22,.28,.26,CKA2,0,-.1,0,12));
 for(let i=0;i<3;i++)b.body.add(K.box(.3-i*.03,.018,.01,CKL,0,.48-i*.12,.2-i*.01));
 for(const sd of [-1,1]){for(let j=0;j<3;j++){const p=egg(K,.15-j*.025,j%2?CKA2:CKA,sd*(.3+j*.03),.62-j*.07,0,1.2,.5,1.1);p.rotation.z=-sd*(.35+j*.12);b.body.add(p)}}
 for(const a of [b.aL,b.aR])a.add(egg(K,.085,CKA,0,-.13,0,1,1.8,1));for(const f of [b.aLf,b.aRf])f.add(egg(K,.08,CKA2,0,-.1,0,1.05,1.7,1.05),egg(K,.06,CKA2,0,-.3,0,1.1,.9,1.1));
 const H=b.head;H.add(egg(K,.15,CKA,0,.17,0,.95,1.15,1.02),K.box(.2,.018,.02,0x0a0a0e,0,.19,.142),K.box(.025,.12,.018,CKL,0,.25,.14),egg(K,.12,CKA2,0,.05,.02,1.05,.55,1.05));
 const sw=S3.jw.longsword(K,1.0);sw.position.set(0,-.28,.03);b.aRf.add(sw);b.sword=sw;b.bladeLen=1.0;
 if(o.shield){const sh=K.group(egg(K,.3,CKA2,0,0,0,1,1.35,.18),K.box(.04,.5,.02,CKL,0,0,.05),K.box(.3,.04,.02,CKL,0,.08,.05));sh.position.set(-.05,-.2,.1);b.aLf.add(sh);b.shield=sh}
 if(o.lance){sw.visible=false;const ln=K.group(K.cyl(.035,.035,2.0,0x6a5a48,0,0,0,6),K.cone(.08,.4,CKL,0,1.2,0,6),K.cone(.14,.22,CKA2,0,-.2,0,8));ln.rotation.x=Math.PI;ln.position.set(0,-.25,.04);b.aRf.add(ln);b.lance=ln}
 g.scale.setScalar(1.1);g.userData.b=b;return g}
F.cknight={height:2.15,rest:{aR:-.3,aRz:.12,aRf:-.5,aLz:-.15,aLf:-.2},build:K=>cknightBuild(K)};
F.cknight_s={height:2.15,rest:{aR:-.3,aRf:-.5,aL:-.9,aLz:.3,aLf:-1.2},build:K=>cknightBuild(K,{shield:true})};
F.cknight_l={height:2.15,rest:{aR:-1.1,aRf:-.4,aRz:.15},build:K=>cknightBuild(K,{lance:true})};
// a knight marching out of the dark: starts black (still in shadow) and takes on its colour as it comes into the light
function ckOut(K,fig,from,to,face,t0,dur){const n=spawn(K,fig,from,face);n.full=true;n.o.traverse(m=>{if(m.isMesh&&m.material&&m.material.color&&!Array.isArray(m.material)){m.material=m.material.clone();m.material.userData.own=true;m.userData.c0=m.material.color.getHex()}});
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01((e.t-t0)/dur);n.o.position.lerpVectors(from,to,k);const w=Math.sin(k*Math.PI*6)*.5*(k<1?1:0);n.pose=Object.assign({},n.pose,{lL:w,lR:-w});const dk=Math.max(0,1-k*1.4);n.o.traverse(m=>{if(m.isMesh&&m.userData.c0!=null&&m.material&&m.material.color)m.material.color.setHex(m.userData.c0).multiplyScalar(1-.85*dk)});return k<1});return n}
// Castle Knight Blade: a knight strides out of the dark between the pillars, raises the longsword in both hands and
// brings it down in one heavy chop, then backhands across
MV.knight_blade=(K,me,foe)=>{const o0=me.o;hold(K,me,1.8);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 const to=foe.pos.clone().setY(0).addScaledVector(d,-1.25).addScaledVector(sd,.2),from=to.clone().addScaledVector(d,-1.6).addScaledVector(sd,1.2);const n=ckOut(K,'cknight',from,to,K.toward(foe),0,.4);
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(e.t>.4)face(n,foe.pos);n.pose=e.t<.45?{aR:-.3,aRf:-.5}:e.t<.62?{aR:-2.9,aRz:.1,aRf:-.3,aL:-2.7,aLz:-.2,aLf:-.6,lean:-.1}:e.t<.8?{aR:-.9,aRz:0,aRf:-.1,aL:-.9,aLf:-.4,lean:.4,crouch:.2}:e.t<.95?{aR:-1.2,aRz:.9,aRf:-.2,twist:.6,lean:.2}:e.t<1.1?{aR:-1.3,aRz:-.8,aRf:-.1,twist:-.6,lean:.3}:{aR:-.3,aRf:-.5};if(e.t>1.7){n.o.parent.remove(n.o);n.gone=1;return false}return true});
 K.at(.72,()=>{const c=K.chest(foe);K.impact(.1,2.2);spray(K,c,0x9a1020,1);slash(K,c,1.3,0xd8e0f0,1.1);K.knock(foe,.2,0)});K.at(1.03,()=>{const c=K.chest(foe);K.impact(.06,1.4);slash(K,c,0,0xd8e0f0,1.0);K.knock(foe,.1,0)});return .72};
// Castle Knight Guard: two shield knights step in front and lock their kite shields edge to edge, swords held over the
// rims; the wall holds (Shield)
MV.knight_shield=(K,me,foe)=>{const o0=me.o;hold(K,me,1.8);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 const ns=[-1,1].map((s,i)=>{const to=me.pos.clone().setY(0).addScaledVector(d,.9).addScaledVector(sd,s*.42),from=to.clone().addScaledVector(sd,s*1.4).addScaledVector(d,-.6);const n=ckOut(K,'cknight_s',from,to,K.toward(foe),i*.08,.35);K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(e.t>.45){face(n,foe.pos);n.pose={aR:-1.9,aRz:.2,aRf:-.6,aL:-1.3,aLz:s*-.1,aLf:-1.4,crouch:.2,lean:.15}}if(e.t>1.8){n.o.parent.remove(n.o);n.gone=1;return false}return true});return n});
 K.at(.6,()=>{K.impact(.04,1);K.ring(me.pos.clone().addScaledVector(d,1.0).setY(1.0),CKL,1.1,.25,.4)});return 0};
// Castle Knight Summons: a knight lifts a horn and blows; from the dark between the pillars three more knights march
// out in step and draw (the swords quicken)
MV.knight_horn=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 const hp=me.pos.clone().setY(0).addScaledVector(sd,-1.0);const h=spawn(K,'cknight',hp,K.toward(foe));h.full=true;h.pose={aL:-2.0,aLz:.3,aLf:-1.5,look:-.3,lean:-.15};const horn=K.group(K.cone(.05,.35,0xc8a860,0,0,0,8),K.cone(.12,.1,0xc8a860,0,.2,0,10));horn.rotation.z=1.2;horn.position.set(0,-.3,.08);h.b.aLf.add(horn);
 K.add(K.group(),(e)=>{if(!h.o.parent)return false;if(e.t>1.9){h.o.parent.remove(h.o);h.gone=1;return false}return true});
 for(let i=0;i<3;i++)K.at(.15+i*.22,()=>{h.o.updateMatrixWorld(true);const p=horn.localToWorld(K.V(0,.3,0));const r=new K.T.Mesh(new K.T.TorusGeometry(.2,.02,4,20),K.BM(0xe8e0c0,.7));r.castShadow=false;K.add(r,(e)=>{r.position.copy(p);r.lookAt(foe.pos.clone().setY(p.y));r.scale.setScalar(1+e.t*5);r.material.opacity=.7*(1-e.t/.5);return e.t<.5})});
 for(let i=0;i<3;i++){const to=me.pos.clone().setY(0).addScaledVector(d,-.6).addScaledVector(sd,(i-1)*.9+.4),from=to.clone().addScaledVector(d,-2.2);const n=ckOut(K,'cknight',from,to,K.toward(foe),.3+i*.1,.7);K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(e.t>1.1)n.pose={aR:-2.6,aRf:-.2,aRz:.2};if(e.t>2.0){n.o.parent.remove(n.o);n.gone=1;return false}return true})}
 return 0};
// Castle Knight Onslaught: a lancer levels the lance and charges across the hall, armour clanking; the point drives
// into the enemy and the charge shoves them back across the floor
MV.knight_lance=(K,me,foe)=>{const o0=me.o;hold(K,me,1.8);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 const from=me.pos.clone().setY(0).addScaledVector(sd,.9).addScaledVector(d,-.5),hit=foe.pos.clone().setY(0).addScaledVector(d,-1.5);const n=spawn(K,'cknight_l',from,K.toward(foe));n.full=true;n.pose={aR:-1.4,aRf:-.2,crouch:.25,lean:.35};
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;face(n,foe.pos);const k=clamp01((e.t-.15)/.45),push=clamp01((e.t-.6)/.3);n.o.position.lerpVectors(from,hit,ease(k)).addScaledVector(d,.6*push);const w=Math.sin(e.t*22)*.6*(k<1?1:0);n.pose={aR:-1.45,aRf:-.15,crouch:.25,lean:.4,lL:w,lR:-w};if(e.t>1.6){n.o.parent.remove(n.o);n.gone=1;return false}return true});
 K.at(.6,()=>{const c=K.chest(foe);K.impact(.12,2.4);spray(K,c,0x9a1020,1.2);const a=foe.pos.clone(),to=foe.pos.clone().addScaledVector(d,.6);K.add(K.group(),(e)=>{const k=clamp01(e.t/.3);foe.pos.lerpVectors(a,to,ease(k));foe.vel.set(0,0,0);if(Math.random()<.4)K.dust(foe.pos.clone().setY(.05),1,.15,0x6a6470,.4);return k<1});K.pose(foe,{lean:-.4,crouch:.2,look:.3,aR:-.8,aRz:.5},.1)});return .6};
// KO finisher (the Knights win): the horn sounds; two lancers come out of the dark on either side and run the hero
// through from both flanks, lifting them on the lance points; the captain steps in under them with a rising cut, the
// lances pull free and the hero drops; the knights stand back in a line, swords grounded
FIN.cknight=(K,me,foe)=>{me.flags.hold=K.now()+6;foe.flags.fin=1;K.flag(foe,'hold',6);const C=foe.pos.clone().setY(0);const d=C.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 K.pose(me,{aR:-2.6,aRf:-.2,aRz:.2,look:-.1},.3);
 const L=[-1,1].map(s=>{const from=C.clone().addScaledVector(sd,s*3.2).addScaledVector(d,-.3),hit=C.clone().addScaledVector(sd,s*1.75);const n=spawn(K,'cknight_l',from,0);n.full=true;
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;face(n,C);const k=clamp01((e.t-.35)/.5),lift=clamp01((e.t-.95)/.3),out=clamp01((e.t-2.0)/.3);n.o.position.lerpVectors(from,hit,ease(k)).addScaledVector(sd,s*.6*out);const w=Math.sin(e.t*22)*.6*(k<1?1:0);n.pose={aR:-1.45-.5*lift*(1-out),aRf:-.15,crouch:.25*(1-lift),lean:.4-.3*lift,lL:w,lR:-w};if(e.t>4.5){n.pose={aR:-.6,aRf:-.3}}return e.t<6});return n});
 K.at(.88,()=>{const c=K.chest(foe);K.impact(.14,2.8);spray(K,c,0x9a1020,1.4);spray(K,c,0x9a1020,1.4);K.pose(foe,{crouch:0,lean:-.1,aR:-1.2,aRz:1.0,aL:-1.2,aLz:-1.0,look:.4,lL:-.3,lR:.2},.08)});
 K.at(.95,()=>{foe.flags.gone=1;const a=foe.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.3),dn=clamp01((e.t-1.1)/.15);foe.pos.copy(a).setY(.7*ease(k)*(1-dn));foe.o.position.copy(foe.pos);foe.vel.set(0,0,0);return e.t<1.3})});
 // the captain's rising cut
 K.at(1.5,()=>{const a=me.pos.clone(),to=C.clone().addScaledVector(d,-1.0);K.add(K.group(),(e)=>{const k=clamp01(e.t/.3);me.pos.lerpVectors(a,to,ease(k));me.vel.set(0,0,0);return k<1});K.pose(me,{aR:-.3,aRz:.4,aRf:-.2,crouch:.35,lean:.35},.2)});
 K.at(1.85,()=>{K.pose(me,{aR:-2.9,aRz:-.2,aRf:-.1,crouch:.05,lean:-.15},.08);const c=K.chest(foe);K.impact(.16,3);spray(K,c,0x9a1020,1.6);slash(K,c,-1.2,0xd8e0f0,1.5)});
 K.at(2.05,()=>{const fa=foe.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.35);foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(-d.x,-d.z);foe.o.rotation.x=-Math.PI/2*ease(k);foe.o.position.copy(fa).setY(fa.y*(1-k)-.03*k);if(k>=1)K.dust(fa.clone().setY(0),6,.3,0x5a5462,.8);return k<1});K.pose(foe,{crouch:0,lean:0,aR:-.2,aRz:.6,aL:-2.4,aLz:-.2,lL:.2,lR:-.2,look:.2},.3)});
 K.at(2.9,()=>K.pose(me,{aR:-.6,aRz:.1,aRf:-.6,aL:-.6,aLf:-.6,crouch:0,lean:0,look:-.15},.5));
 return 3.8};

// ================= The Black Scripture (Overlord; Ainz's story fight) ==========
// The Slane Theocracy's Black Scripture (anime S1, the clash with Shalltear): the Captain, a young man with long
// straight black hair in a plain black outfit, carrying a worn old spear; heavy shield-bearers in black plate; clerics in
// dark hooded robes; and the old woman Kaire in the World Item "Downfall of Castle and Country", a white high-collared
// dress embroidered with a golden dragon, whose golden dragon of light binds the mind of whatever it strikes.
const BSK=0x1a1a22,BSK2=0x2a2a36,BGD=0xe0c060;
function bscapBuild(K){const {g,b}=person(K,{top:BSK,pants:BSK,sleeve:BSK,cuff:BSK2,hand:0xf0d4bc,skin:0xf0d4bc,shoe:0x121216,hip:.94,legH:.92,neck:.72,white:0xffffff,eye:0x2a2a2a,brow:0x101014,mouth:0xa07060,mw:.04,bw:.34,bd:.22});
 noTorsoBox(b,.34);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.16,BSK,0,.32,0,1.4,1.75,.75));for(const sd of [-1,1])b.body.add(egg(K,.08,BSK2,sd*.22,.58,0,1.2,.8,1));for(const a of [b.aL,b.aR])a.add(egg(K,.065,BSK,0,-.12,0,1,1.9,1));
 const H=b.head;H.add(egg(K,.13,0xf0d4bc,0,.16,0,.95,1.08,1));for(const sd of [-1,1])H.add(egg(K,.019,0x2a2a2a,sd*.05,.17,.12,1,1.1,.4));H.add(egg(K,.016,0xa07060,0,.1,.12,1.5,.5,.4));
 H.add(egg(K,.145,0x101014,0,.21,-.02,1.03,.86,1.06),egg(K,.12,0x101014,0,-.1,-.1,1.35,3.2,.7));for(const sd of [-1,1])H.add(egg(K,.05,0x101014,sd*.12,.02,.0,.5,2.4,.8));H.add(egg(K,.07,0x101014,0,.24,.1,1.4,.4,.45));
 const sp=K.group(K.cyl(.022,.022,2.0,0x6a5a48,0,0,0,6),K.cone(.06,.36,0x9a9aa4,0,1.18,0,6),K.cyl(.05,.05,.06,0x7a6a50,0,.98,0,8));sp.rotation.x=Math.PI;sp.position.set(0,-.25,.04);b.aRf.add(sp);b.spear=sp;g.userData.b=b;return g}
F.bscaptain={height:1.85,rest:{aR:-.4,aRz:.12,aRf:-.6},build:K=>bscapBuild(K)};
function kaireBuild(K){const {g,b}=person(K,{top:0xf4f2ec,pants:0xf4f2ec,sleeve:0xf4f2ec,cuff:BGD,hand:0xe0c0a8,skin:0xe0c0a8,shoe:0xf4f2ec,hip:.78,legH:.74,neck:.6,white:0xffffff,eye:0x3a2a2a,brow:0xd8d8d8,mouth:0x8a5a4a,mw:.04,bw:.28,bd:.2});
 noTorsoBox(b,.28);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.14,0xf4f2ec,0,.3,0,1.55,1.9,.78),K.cyl(.17,.24,.5,0xf4f2ec,0,-.2,0,14),K.cyl(.08,.07,.1,0xf4f2ec,0,.62,0,12));
 // the embroidered golden dragon coiling up the dress
 for(let i=0;i<9;i++){const a=i*.8,y=-.38+i*.11;const s=egg(K,.035,BGD,Math.sin(a)*.17,y,Math.cos(a)*.17+.02,1.4,.8,.5);s.lookAt(Math.sin(a)*2,y,Math.cos(a)*2);b.body.add(s)}
 for(const a of [b.aL,b.aR])a.add(egg(K,.06,0xf4f2ec,0,-.12,0,1,1.9,1));const H=b.head;H.add(egg(K,.12,0xe0c0a8,0,.16,0,.95,1.05,1),egg(K,.135,0xdcdcdc,0,.22,-.03,1.02,.75,1.05),egg(K,.07,0xdcdcdc,0,.26,-.12,1,1,1));for(const sd of [-1,1])H.add(K.box(.04,.008,.01,0x3a2a2a,sd*.045,.17,.115));
 g.userData.b=b;return g}
F.kaire={height:1.5,build:K=>kaireBuild(K)};
function bsShieldBuild(K){const g=cknightBuild(K,{});const b=g.userData.b;g.traverse(m=>{if(m.isMesh&&m.material&&m.material.color){const c=m.material.color.getHex();if(c===CKA||c===CKA2){m.material=K.M(c===CKA?BSK2:BSK)}}});if(b.sword)b.sword.visible=false;
 const sh=K.group(K.box(.66,1.15,.08,BSK,0,0,0),K.box(.6,.05,.09,BGD,0,.5,.01),K.box(.6,.05,.09,BGD,0,-.5,.01),K.box(.06,.9,.09,BGD,0,0,.01),K.box(.4,.06,.09,BGD,0,.2,.01));sh.position.set(-.05,1.05,.5);g.add(sh);b.tower=sh;return g}
F.bsshield={height:2.15,rest:{aL:-1.35,aLz:.15,aLf:-.25},build:K=>bsShieldBuild(K)};
function bsClericBuild(K){const {g,b}=person(K,{top:BSK2,pants:BSK2,sleeve:BSK2,cuff:BGD,hand:0xe8c8b0,skin:0xe8c8b0,shoe:0x121216,hip:.9,legH:.86,neck:.68,white:0x101014,eye:0x101014,brow:BSK2,mouth:BSK2,bw:.32,bd:.22});
 noTorsoBox(b,.32);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.15,BSK2,0,.3,0,1.5,1.9,.78),K.cyl(.19,.28,.62,BSK2,0,-.24,0,14),K.box(.04,.3,.012,BGD,0,.32,.12),K.box(.14,.04,.012,BGD,0,.38,.122));
 for(const a of [b.aL,b.aR])a.add(egg(K,.07,BSK2,0,-.12,0,1,1.9,1));const H=b.head;H.add(egg(K,.15,BSK2,0,.18,-.02,1.05,1.15,1.1),egg(K,.1,0x0a0a0e,0,.14,.06,.95,1.0,.6));g.userData.b=b;return g}
F.bscleric={height:1.75,build:K=>bsClericBuild(K)};
// the golden dragon of light: the Snake rig re-cast in translucent gold
function lightDragon(K,S=1){const rig=snakeDevil(K,S,16);rig.g.traverse(m=>{if(m.isMesh){m.material=K.BM(m.material.color&&m.material.color.getHex()===0xd02020?0xffffff:BGD,.6);m.material.depthWrite=false;m.castShadow=false}});
 for(const sd of [-1,1]){const h=K.cone(.06*S,.4*S,BGD,sd*.22*S,.3*S,-.25*S,5);h.material=K.BM(0xfff0b0,.75);h.rotation.x=-1.0;rig.head.add(h)}return rig}
// Black Scripture Spear: the Captain steps in with the old spear: a feint, then a long straight thrust and a second
MV.scripture_spear=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize();const a=me.pos.clone(),to=spotBy(K,me,foe,1.45);
 K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.25),bk=clamp01((e.t-1.1)/.3);me.pos.lerpVectors(a,to,ease(k)).lerp(a,ease(bk));me.vel.set(0,0,0);return e.t<1.4});
 swing(K,me,[[0,REST],[.25,{aR:-1.2,aRf:-1.2,aL:-1.1,aLf:-.6,crouch:.25,lean:-.05,twist:.3}],[.42,{aR:-1.5,aRf:0,aL:-1.4,aLf:-.2,lean:.45,crouch:.3,twist:-.2},'snap'],[.58,{aR:-1.3,aRf:-1.0,lean:.15,twist:.2}],[.72,{aR:-1.5,aRf:0,lean:.5,twist:-.25},'snap'],[1.3,REST]],{rate:22});
 for(const t of [.42,.72])K.at(t,()=>{const c=K.chest(foe);K.impact(.08,1.8);spray(K,c,0x9a1020,.9);const ln=fxBox(K,.03,.03,.9,0xe8e8f0,.8);ln.position.copy(c).addScaledVector(d,-.3);ln.lookAt(c.clone().addScaledVector(d,1));K.add(ln,(e)=>{ln.material.opacity=.8*(1-e.t/.15);return e.t<.15});K.knock(foe,.12,0)});return .42};
// Black Scripture Wall: a shield-bearer in black plate drops in front of the Captain and grounds a great gold-banded
// tower shield; it rings as he sets his weight behind it
MV.scripture_wall=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const to=me.pos.clone().setY(0).addScaledVector(d,.85),from=to.clone().addScaledVector(sd,1.4).add(K.V(0,1.4,0));
 const n=spawn(K,'bsshield',from,K.toward(foe));n.full=true;K.add(K.group(),(e)=>{if(!n.o.parent)return false;face(n,foe.pos);const k=clamp01(e.t/.3);n.o.position.lerpVectors(from,to,k);n.o.position.y=from.y*(1-k)*(1-k);n.pose=k<1?{crouch:.1,aL:-1.35,aLz:.15,aLf:-.25}:{crouch:.3,lean:.12,aL:-1.4,aLz:.15,aLf:-.2,aR:-1.2,aRz:-.3,aRf:-.6};if(e.t>1.7){n.o.parent.remove(n.o);n.gone=1;return false}return true});
 K.at(.3,()=>{K.impact(.06,1.4);K.dust(to,8,.3,0x7a7060,1);K.ring(to.clone().setY(1.0).addScaledVector(d,.2),BGD,.9,.25,.35)});return 0};
// Downfall of Castle and Country: Kaire steps out and spreads her arms; the golden dragon on her dress leaves it as a
// dragon of light, coils round the enemy and holds them frozen (Freeze), while its glow feeds the Scripture (heal)
MV.scripture_world=(K,me,foe)=>{const o0=me.o;hold(K,me,2.2);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const kp=me.pos.clone().setY(0).addScaledVector(sd,-1.5).addScaledVector(d,-.2);
 const n=spawn(K,'kaire',kp,K.toward(foe));n.full=true;n.pose={aR:-1.3,aRz:.9,aL:-1.3,aLz:-.9,look:.1};K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(e.t>2.1){n.o.parent.remove(n.o);n.gone=1;return false}return true});
 const dr=lightDragon(K,.75);const C=foe.pos.clone().setY(0);
 K.add(dr.g,(e)=>{const out=ease(clamp01(e.t/.5)),coil=ease(clamp01((e.t-.5)/.4)),fade=clamp01((e.t-1.7)/.35);const st=kp.clone().add(K.V(0,1.0,0));
  dr.lay(u=>{const pA=st.clone().lerp(C.clone().add(K.V(0,1.6,0)),u*out);const a=u*Math.PI*3,r=.72,pB=C.clone().add(K.V(Math.sin(a)*r,.2+u*1.6,Math.cos(a)*r));return pA.lerp(pB,coil)});dr.open(e.t<.5?.6:.1);dr.g.traverse(m=>{if(m.isMesh)m.material.opacity=.6*(1-fade)});return e.t<2.05});
 K.at(.8,()=>{K.pose(foe,{crouch:.05,lean:-.05,aR:-.1,aRz:.1,aL:-.1,aLz:-.1,look:.1},1.0);K.impact(.05,1.2)});K.at(.9,()=>healGlow(K,me,BGD,0,.8,.4));return .8};
// Black Scripture (heal): a hooded cleric raises both hands in prayer and a column of pale light falls on the Captain,
// motes rising round him as his wounds close
MV.scripture_cleric=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const cp=me.pos.clone().setY(0).addScaledVector(sd,1.3).addScaledVector(d,-.7);
 const n=spawn(K,'bscleric',cp,K.toward(foe));n.full=true;n.pose={aR:-2.6,aRz:.2,aL:-2.6,aLz:-.2,look:-.2};K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(e.t>1.7){n.o.parent.remove(n.o);n.gone=1;return false}return true});
 K.at(.3,()=>{const col=new K.T.Mesh(new K.T.CylinderGeometry(.45,.55,4,16,1,true),K.BM(0xfff4d0,0));col.material.side=K.T.DoubleSide;col.material.depthWrite=false;col.castShadow=false;K.add(col,(e)=>{col.position.copy(me.pos).setY(2);col.material.opacity=.3*Math.sin(Math.PI*clamp01(e.t/1.1));return e.t<1.1});healGlow(K,me,0xfff0c0,0,1.0,.4)});return 0};
// KO finisher (the Black Scripture wins): Kaire's golden dragon strikes the hero and coils round them; their arms drop
// and they sink to their knees, eyes empty, bound; the Captain walks up through the light and drives the spear
// through; the dragon fades and the hero falls forward
FIN.bscaptain=(K,me,foe)=>{me.flags.hold=K.now()+6;foe.flags.fin=1;K.flag(foe,'hold',6);const C=foe.pos.clone().setY(0);const d=C.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 const kp=me.pos.clone().setY(0).addScaledVector(sd,1.2).addScaledVector(d,.1);const n=spawn(K,'kaire',kp,K.toward(foe));n.full=true;n.pose={aR:-1.3,aRz:.9,aL:-1.3,aLz:-.9,look:.1};
 const dr=lightDragon(K,.7);K.add(dr.g,(e)=>{const out=ease(clamp01((e.t-.2)/.5)),coil=ease(clamp01((e.t-.7)/.5)),fade=clamp01((e.t-3.2)/.5);const st=kp.clone().add(K.V(0,1.0,0));
  dr.lay(u=>{const pA=st.clone().lerp(C.clone().add(K.V(0,2.2,0)),u*out);const a=u*Math.PI*3.2+e.t*.6,r=.78,pB=C.clone().add(K.V(Math.sin(a)*r,.15+u*1.9,Math.cos(a)*r));return pA.lerp(pB,coil)});dr.open(e.t<.7?.8:.15);dr.g.traverse(m=>{if(m.isMesh)m.material.opacity=(e.t<1.2?.6:.36)*(1-fade)});return e.t<3.8});
 K.at(1.0,()=>{K.impact(.08,1.8);K.pose(foe,{crouch:.1,lean:-.1,aR:-.2,aRz:.15,aL:-.2,aLz:-.15,look:.25},.7)});
 K.at(1.6,()=>{foe.flags.sinkOK=1;K.pose(foe,{crouch:.65,lean:.15,aR:-.05,aRz:.1,aRf:0,aL:-.05,aLz:-.1,aLf:0,look:-.3,lL:-1.1,lR:.4},2.2)});
 // the Captain's walk and thrust
 K.at(1.9,()=>{const a=me.pos.clone(),to=C.clone().addScaledVector(d,-1.35);K.add(K.group(),(e)=>{const k=clamp01(e.t/.8);me.pos.lerpVectors(a,to,k);me.vel.set(0,0,0);const w=Math.sin(e.t*9)*.4*(k<1?1:0);me.pose&&Object.assign(me.pose,{lL:w,lR:-w});return k<1})});
 K.at(2.8,()=>K.pose(me,{aR:-1.2,aRf:-1.2,aL:-1.1,aLf:-.6,crouch:.25,twist:.35},.3));
 K.at(3.05,()=>{K.pose(me,{aR:-1.55,aRf:0,aL:-1.4,aLf:-.2,lean:.5,crouch:.3,twist:-.2},.85);const c=K.chest(foe);K.impact(.16,3.2);spray(K,c,0x9a1020,1.8);K.lamp(BGD,(e)=>e.t<.6&&[c,Math.max(0,1-e.t/.6)],.8)});
 K.at(3.7,()=>{const fa=foe.pos.clone();foe.flags.gone=1;K.add(K.group(),(e)=>{const k=clamp01(e.t/.45);foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(-d.x,-d.z);foe.o.rotation.x=Math.PI/2*ease(k);foe.o.position.copy(fa).setY(-.03*k);return k<1});K.pose(foe,{crouch:0,lean:0,aR:-2.6,aRz:.2,aL:-2.6,aLz:-.2,lL:0,lR:0,look:0})});
 K.at(3.9,()=>{K.pose(me,{aR:-.4,aRz:.12,aRf:-.6,lean:0,crouch:0,twist:0},.5);if(n.o.parent)n.pose={aR:-.2,aL:-.2,look:-.1}});
 K.at(5.0,()=>{if(n.o.parent){n.o.parent.remove(n.o);n.gone=1}});return 4.8};

// ================= DIO's Mansion Guards (JoJo Part 3; Jotaro's story fight) ===================================
// From anime frames (Stardust Crusaders ep 40-44): Vanilla Ice: tall and muscular, long straight grey-green hair under a
// dark headband, magenta top under a dark green coat, a gold heart pendant on his chest, dark lips. His Stand Cream:
// a hulking navy-black body with white heart-shaped markings, a round black horned head with yellow eyes and a huge
// mouth; it swallows Vanilla Ice and then itself, becoming a sphere of void that erases whatever it passes through,
// leaving perfectly round bites in walls and floor. Pet Shop: DIO's guard falcon, fires ice missiles (Horus).
// Kenny G.: his Stand Tenore Sax walls the mansion into an illusory labyrinth. Telence T. D'Arby (the Younger, Atum's
// user): white suit, dark green cap; Atum is a white armoured Stand with round pink goggle eyes and purple hearts, and
// pulls a loser's soul out into a poker chip.
const VIH=0xa8b4a0,VIC=0x2a3a2e,VIM=0xa0306a,CRM=0x1c1e34,CRW=0xe8e4f0,ATW=0xe0dcd8,ATP=0xc04aa0;
function heart(K,s,col,x,y,z,basic){const g=K.group();for(const sd of [-1,1]){const e=egg(K,s*.55,col,sd*s*.42,s*.2,0,1,1,.35);if(basic)e.material=K.BM(col,1);g.add(e)}const c=K.cone(s*.72,s*1.1,col,0,-s*.35,0,4);c.rotation.z=Math.PI;c.scale.z=.35;if(basic)c.material=K.BM(col,1);g.add(c);g.position.set(x,y,z);return g}
function vaniceBuild(K){const {g,b}=person(K,{top:VIC,pants:0x2a2630,sleeve:VIC,cuff:VIC,hand:0xe8ccb4,skin:0xe8ccb4,shoe:0x1a1820,hip:1.0,legH:.98,neck:.76,white:0xffffff,eye:0x5a3040,brow:VIH,mouth:0x4a2040,mw:.045,bw:.42,bd:.26});
 noTorsoBox(b,.42);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.19,VIC,0,.32,0,1.45,1.7,.8),egg(K,.15,VIM,0,.4,.07,1.0,1.1,.6));for(const sd of [-1,1])b.body.add(egg(K,.1,VIC,sd*.27,.58,0,1.2,.85,1));
 b.body.add(heart(K,.07,0xe0b040,0,.33,.17));for(const a of [b.aL,b.aR])a.add(egg(K,.075,VIC,0,-.12,0,1,1.9,1));
 const H=b.head;H.add(egg(K,.14,0xe8ccb4,0,.16,0,.95,1.1,1));for(const sd of [-1,1])H.add(egg(K,.02,0x5a3040,sd*.05,.18,.125,1,.8,.4));H.add(egg(K,.02,0x4a2040,0,.09,.125,1.6,.5,.4));
 H.add(egg(K,.152,VIH,0,.21,-.02,1.03,.82,1.06),egg(K,.13,VIH,0,-.1,-.1,1.4,3.0,.7));for(const sd of [-1,1])H.add(egg(K,.06,VIH,sd*.13,.0,-.01,.5,2.6,.8));
 H.add(K.cyl(.152,.152,.045,0x2a2230,0,.26,-.01,14));g.userData.b=b;return g}
F.vanice={height:1.98,build:K=>vaniceBuild(K)};
function creamBuild(K){const {g,b}=person(K,{top:CRM,pants:CRM,sleeve:CRM,cuff:CRM,hand:CRM,skin:CRM,shoe:CRM,hip:1.05,legH:1.0,neck:.82,white:0xf0c020,eye:0xf0c020,brow:CRM,mouth:CRM,bw:.5,bd:.32});
 noTorsoBox(b,.5);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.24,CRM,0,.32,0,1.4,1.6,.85));for(const sd of [-1,1])b.body.add(egg(K,.15,CRM,sd*.34,.6,0,1.15,.9,1));
 b.body.add(heart(K,.12,CRW,0,.34,.2),heart(K,.07,CRW,-.16,.05,.18),heart(K,.07,CRW,.16,.05,.18));for(const a of [b.aL,b.aR]){a.add(egg(K,.1,CRM,0,-.12,0,1,1.9,1));a.add(heart(K,.05,CRW,0,-.15,.09))}for(const l of [b.lL,b.lR].filter(Boolean))l.add(heart(K,.05,CRW,0,-.25,.1));
 const H=b.head;H.add(egg(K,.2,CRM,0,.2,0,1,1.0,1));for(const sd of [-1,1]){const e=egg(K,.035,0xf0c020,sd*.08,.25,.18,1.2,.8,.4);e.material=K.BM(0xf0c020,1);H.add(e);const hn=K.cone(.05,.3,CRM,sd*.14,.42,-.02,6);hn.rotation.z=-sd*.5;H.add(hn)}
 const mo=egg(K,.11,0x08080c,0,.1,.15,1.1,.7,.4);H.add(mo);for(let i=0;i<7;i++){const a=(i/6-.5)*2.2;const t=K.cone(.016,.05,CRW,Math.sin(a)*.1,.13,.19,4);t.rotation.x=Math.PI;H.add(t)}b.mouth=mo;
 for(let i=0;i<4;i++){const sp=K.cone(.04,.2,CRM,(i-1.5)*.08,.2,-.18,5);sp.rotation.x=-1.0;H.add(sp)}g.userData.b=b;return g}
F.cream={height:2.2,build:K=>creamBuild(K)};
function petshopBuild(K){const g=K.group(),b={};const body=K.group();body.position.y=.0;g.add(body);const BR=0x6a5440,LT=0xe8e0d0;
 body.add(egg(K,.13,BR,0,0,0,.85,.85,1.5),egg(K,.09,LT,0,-.04,.07,.85,.8,1.1),egg(K,.08,BR,0,.08,.19,1,1,1.1));const bk=K.cone(.03,.08,0xe0b030,0,.06,.29,5);bk.rotation.x=Math.PI/2+.5;body.add(bk);
 for(const sd of [-1,1]){const e=egg(K,.016,0xe0c020,sd*.05,.1,.24,1,1,.5);e.material=K.BM(0xf0d020,1);body.add(e)}const tl=egg(K,.06,BR,0,0,-.23,1.2,.3,1.6);body.add(tl);
 const wings=[];for(const sd of [-1,1]){const w=K.group();w.position.set(sd*.08,.04,0);for(let i=0;i<4;i++)w.add(egg(K,.07,i%2?BR:0x5a4430,sd*(.1+i*.08),0,-.02-i*.02,1.4,.18,1.0-i*.12));body.add(w);wings.push(w)}
 body.scale.setScalar(1.9);b.body=body;b.wings=wings;g.userData.b=b;return g}
F.petshop={height:.4,build:K=>petshopBuild(K),idle:(f,t)=>{const b=f.b;if(!b||!b.wings)return;const a=Math.sin(t*16)*.7;b.wings[0].rotation.z=a;b.wings[1].rotation.z=-a}};
function darbyBuild(K){const {g,b}=person(K,{top:0xf0ece4,pants:0xf0ece4,sleeve:0xf0ece4,cuff:0xf0ece4,hand:0xe0c0a0,skin:0xe0c0a0,shoe:0x2a2420,hip:.92,legH:.9,neck:.7,white:0xffffff,eye:0x2a2a2a,brow:0x2a2a2a,mouth:0x9a6050,bw:.34,bd:.22});
 noTorsoBox(b,.34);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.16,0xf0ece4,0,.32,0,1.4,1.75,.78),egg(K,.05,0x3a6a4a,0,.46,.11,1.2,.6,.5));for(const a of [b.aL,b.aR])a.add(egg(K,.065,0xf0ece4,0,-.12,0,1,1.9,1));
 const H=b.head;H.add(egg(K,.13,0xe0c0a0,0,.16,0,.95,1.08,1));for(const sd of [-1,1])H.add(egg(K,.018,0x2a2a2a,sd*.05,.17,.12,1,1,.4));H.add(egg(K,.14,0x1a1a1a,0,.2,-.03,1.03,.8,1.05));
 H.add(egg(K,.15,0x2e5a40,0,.29,-.01,1.05,.75,1.08),K.cyl(.15,.15,.05,0xe8e4dc,0,.24,0,14));g.userData.b=b;return g}
F.darby={height:1.78,build:K=>darbyBuild(K)};
function atumBuild(K){const {g,b}=person(K,{top:ATW,pants:ATW,sleeve:ATW,cuff:ATP,hand:ATW,skin:ATW,shoe:ATW,hip:1.0,legH:.98,neck:.78,white:ATW,eye:ATW,brow:ATW,mouth:ATW,bw:.44,bd:.28});
 noTorsoBox(b,.44);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.2,ATW,0,.32,0,1.4,1.65,.82),heart(K,.09,ATP,0,.36,.18));for(const sd of [-1,1])b.body.add(egg(K,.12,0xc8c4c0,sd*.3,.6,0,1.2,.85,1),heart(K,.05,ATP,sd*.18,.05,.16));
 for(const a of [b.aL,b.aR])a.add(egg(K,.085,ATW,0,-.12,0,1,1.9,1));const H=b.head;H.add(egg(K,.15,ATW,0,.18,0,.95,1.15,1),K.box(.04,.12,.3,0x5a5a68,0,.33,-.02));
 for(const sd of [-1,1]){const r=egg(K,.05,0x3a3a44,sd*.06,.2,.13,1,1,.5);H.add(r);const e=egg(K,.035,ATP,sd*.06,.2,.155,1,1,.4);e.material=K.BM(0xff7ad0,1);H.add(e)}for(let i=0;i<4;i++)H.add(K.box(.012,.03,.01,0x3a3a44,(i-1.5)*.025,.08,.14));g.userData.b=b;return g}
F.atum={height:2.0,build:K=>atumBuild(K)};
// Cream: Void: Vanilla Ice climbs into Cream's mouth, Cream swallows itself and a ball of nothingness rushes out along
// the floor; it erases a round bite of floor in a line through the enemy, then Vanilla Ice peers out of the void
// (devour: the void "takes" the hit, heal)
function voidBall(K,R){const v=new K.T.Mesh(new K.T.SphereGeometry(R,22,16),K.BM(0x050508,1));v.castShadow=false;const rim=new K.T.Mesh(new K.T.SphereGeometry(R*1.04,22,16),K.BM(0x8a4ab0,.25));rim.material.depthWrite=false;rim.material.side=K.T.BackSide;v.add(rim);return v}
function voidBite(K,p,r){const g=K.group();const d=new K.T.Mesh(new K.T.CircleGeometry(r,28),K.BM(0x0a0808,1));d.rotation.x=-Math.PI/2;d.position.y=.016;const w=new K.T.Mesh(new K.T.CylinderGeometry(r*.98,r*.9,.12,28,1,true),K.BM(0x3a3028,1));w.material.side=K.T.BackSide;w.position.y=-.04;const lip=new K.T.Mesh(new K.T.RingGeometry(r,r*1.12,28),K.BM(0x8a7a68,1));lip.rotation.x=-Math.PI/2;lip.position.y=.02;
 for(const m of [d,w,lip])m.castShadow=false;g.add(d,w,lip);g.position.copy(p).setY(0);K.add(g,(e)=>e.t<6);return g}
function creamEat(K,me,foe,t0){const d=foe.pos.clone().sub(me.pos).setY(0).normalize();const n=spawn(K,'cream',me.pos.clone().addScaledVector(d,.5),K.toward(foe));n.full=true;S3.ex&&S3.ex.fadeTo(n,.85);n.pose={aR:-1.6,aRz:.5,aRf:-.4,aL:-1.6,aLz:-.5,aLf:-.4,look:.3};
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;S3.ex&&S3.ex.fadeTo(n,1-(.15+.85*clamp01(e.t/.2)*(1-clamp01((e.t-t0)/.25))));const s=1-ease(clamp01((e.t-t0)/.3))*.9;n.o.scale.setScalar(s);if(e.t>t0+.35){n.o.parent.remove(n.o);n.gone=1;return false}return true});
 K.at(t0-.15,()=>{me.flags.sinkOK=1;K.add(K.group(),(e)=>{const s=Math.max(.02,1-ease(clamp01(e.t/.25)));me.o.scale.setScalar(s);return e.t<.25})});return n}
MV.vi_cream=(K,me,foe)=>{const o0=me.o;hold(K,me,2.8);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const home=me.pos.clone();creamEat(K,me,foe,.5);const R=.55;
 const v=voidBall(K,R);const a=home.clone().setY(.4),c=foe.pos.clone().setY(.4).addScaledVector(sd,.35),end=c.clone().addScaledVector(d,1.6);let last=null;
 K.add(v,(e)=>{const t=e.t-.75;if(t<0){v.visible=false;return true}v.visible=true;const k=clamp01(t/.9);if(k<.6)v.position.lerpVectors(a,c,k/.6);else v.position.lerpVectors(c,end,(k-.6)/.4);
  if(!last||last.distanceTo(v.position)>1.05){voidBite(K,v.position,R*.8);last=v.position.clone()}const bk=clamp01((t-1.05)/.5);if(bk>0)v.position.lerpVectors(end,home.clone().setY(.4),ease(bk));
  if(t>1.55){const s=1-clamp01((t-1.55)/.2);v.scale.setScalar(Math.max(.02,s));me.o.scale.setScalar(Math.max(.02,1-s))}return t<1.78});
 K.at(1.29,()=>{const ch=K.chest(foe);K.impact(.1,2.4);spray(K,ch,0x9a1020,1.2);K.knock(foe,.3,.1)});K.at(2.6,()=>{me.o.scale.setScalar(1);me.flags.sinkOK=0;healGlow(K,me,0x8a4ab0,0,.6,.3)});return 1.29};
// Vanilla Ice's Loyalty: the frenzied stomping he gave Iggy and the "corpse" he took for Avdol's: he kicks the downed
// enemy again and again, shouting, in a rage that he was insulted before Lord DIO
MV.vi_loyal=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const d=foe.pos.clone().sub(me.pos).setY(0).normalize();const a=me.pos.clone(),to=spotBy(K,me,foe,.95);
 K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.25),bk=clamp01((e.t-1.55)/.3);me.pos.lerpVectors(a,to,ease(k)).lerp(a,ease(bk));me.vel.set(0,0,0);return e.t<1.9});
 const ks=[[0,REST],[.25,{lean:.15,aR:-.6,aL:-.6}]];const T=[.35,.55,.75,.9,1.05,1.2,1.35];T.forEach((t,i)=>{ks.push([t-.07,{lR:i%2?-.2:.9,lL:i%2?.9:-.2,lean:-.1,aR:-.3,aRz:.5,aL:-.3,aLz:-.5,crouch:.05,look:-.2}],[t,{lR:i%2?.1:-1.2,lL:i%2?-1.2:.1,lean:.25,aR:-.9,aRz:.7,aL:-.9,aLz:-.7,crouch:.1,look:-.3},'snap'])});ks.push([1.7,REST]);swing(K,me,ks,{rate:24});
 T.forEach((t,i)=>K.at(t,()=>{const p=foe.pos.clone().setY(.5+(i%3)*.2);K.impact(.05,1.2+i*.12);K.dust(foe.pos.clone().setY(0),4,.2,0x8a7a60,.6);if(i%2)spray(K,p,0x9a1020,.5);K.knock(foe,.06,0)}));return .35};
// Horus Ice Missile: Pet Shop swoops in over the hero's head, beats its wings and fires three long ice spears from the
// air that shatter on the enemy
function icicle(K,L){const g=K.group();const c=K.cone(.11,L,0xc8ecff,0,0,0,6);c.rotation.x=Math.PI/2;c.material=K.BM(0xd8f4ff,.92);c.castShadow=false;g.add(c);const c2=K.cone(.06,L*.6,0xffffff,0,0,-L*.15,5);c2.rotation.x=Math.PI/2;c2.material=K.BM(0xffffff,.8);g.add(c2);return g}
MV.ps_ice=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const from=me.pos.clone().addScaledVector(sd,2.5).add(K.V(0,3.2,0)),to=me.pos.clone().addScaledVector(sd,1.3).addScaledVector(d,.6).add(K.V(0,2.9,0));
 const n=spawn(K,'petshop',from,K.toward(foe));n.full=true;n.float=1;K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=ease(clamp01(e.t/.35)),bk=clamp01((e.t-1.1)/.4);n.o.position.lerpVectors(from,to,k).lerp(from,bk);n.o.position.y+=Math.sin(e.t*8)*.04;face(n,bk>0?from:foe.pos);const a=Math.sin(e.t*18)*.8;n.b.wings[0].rotation.z=a;n.b.wings[1].rotation.z=-a;if(e.t>1.5){n.o.parent.remove(n.o);n.gone=1;return false}return true});
 [.45,.6,.75].forEach((t,i)=>K.at(t,()=>{const s=n.o.position.clone(),tg=K.chest(foe).addScaledVector(sd,(i-1)*.18);const ic=icicle(K,1.1);ic.position.copy(s);ic.lookAt(tg);K.add(ic,(e)=>{const k=clamp01(e.t/.16);ic.position.lerpVectors(s,tg,k);if(k>=1){K.impact(.04,1.1);for(let j=0;j<6;j++){const sh=fxBox(K,.05,.05,.12,0xe0f8ff,.9);sh.position.copy(tg);const v=K.V(Math.random()-.5,Math.random()*.8,Math.random()-.5).multiplyScalar(2.4);K.add(sh,(q)=>{sh.position.addScaledVector(v,q.dt);v.y-=9*q.dt;sh.material.opacity=.9*(1-q.t/.4);return q.t<.4})}K.knock(foe,.05,0);return false}return true})}));return .61};
// Tenore Sax Maze: Kenny G.'s illusion: sandstone mansion walls rise out of the floor around the enemy and box them
// into a corridor, then crumble back into nothing as the trick wears off (Slow)
MV.kg_maze=(K,me,foe)=>{hold(K,me,1.2);const C=foe.pos.clone().setY(0),d=C.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const walls=[];const W=[[sd,.75,2.2,d],[sd.clone().negate(),.75,2.2,d],[d,1.3,1.6,sd],[d.clone().negate(),1.3,1.0,sd],[sd,1.9,1.4,d],[d,1.9,1.0,sd]];
 W.forEach(([n,o,L,ax],i)=>{const w=K.group();const m=K.box(L,1.9,.2,i%2?0xb8a07a:0xc8b088,0,.95,0);w.add(m,K.box(L+.04,.08,.24,0x9a8462,0,1.9,0),K.box(L+.04,.1,.24,0x9a8462,0,.05,0));w.position.copy(C).addScaledVector(n,o);w.lookAt(w.position.clone().add(n));w.position.y=-2;walls.push(w);
  K.add(w,(e)=>{const up=ease(clamp01((e.t-i*.06)/.3)),dn=clamp01((e.t-2.3)/.4);w.position.y=-2+2*up-2*dn;if(e.t>1.0&&e.t<2.3)w.children[0].material.emissive&&0;return e.t<2.75})});
 K.at(.35,()=>{K.impact(.05,1.2);K.dust(C,10,.6,0xb8a07a,1.2);K.pose(foe,{look:.3,aR:-.5,aRz:.4,aL:-.5,aLz:-.4},1.9)});K.at(2.3,()=>K.dust(C,12,.8,0xc8b088,1.0));return .35};
// Atum: Soul Wager: D'Arby fans out his cards, Atum appears over his shoulder and reaches into the enemy; their soul is
// drawn out as a pale ghost of them and pressed into a poker chip that drops into D'Arby's hand (Freeze)
MV.darby_soul=(K,me,foe)=>{hold(K,me,2.4);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const dp=me.pos.clone().setY(0).addScaledVector(sd,-2.0).addScaledVector(d,.3);
 const n=spawn(K,'darby',dp,K.toward(foe));n.full=true;n.pose={aR:-1.4,aRz:.3,aRf:-1.2,aL:-.4,aLf:-1.0,look:.05};const fan=K.group();for(let i=0;i<5;i++){const c=K.box(.07,.1,.006,0xf4f0e8,(i-2)*.025,0,0);c.rotation.z=(i-2)*.25;fan.add(c)}fan.position.set(0,-.25,.08);n.b.aRf&&n.b.aRf.add(fan);
 const at=spawn(K,'atum',dp.clone().addScaledVector(d,.45).addScaledVector(sd,-.55).add(K.V(0,.2,0)),K.toward(foe));at.full=true;at.float=.2;S3.ex&&S3.ex.fadeTo(at,.9);
 K.add(K.group(),(e)=>{if(!at.o.parent)return false;S3.ex&&S3.ex.fadeTo(at,1-(.1+.9*clamp01(e.t/.3)*(1-clamp01((e.t-2.0)/.3))));at.o.position.y=.2+Math.sin(e.t*2)*.04;at.pose=e.t<.5?{aR:-.5}:{aR:-1.5,aRz:.2,aRf:-.1,look:.1};if(e.t>2.35){at.o.parent.remove(at.o);at.gone=1;if(n.o.parent){n.o.parent.remove(n.o);n.gone=1}return false}return true});
 K.at(.7,()=>{K.pose(foe,{crouch:.05,lean:-.1,aR:-.2,aRz:.2,aL:-.2,aLz:-.2,look:.25},1.2);const gh=S3.sai&&foe.o.clone?null:null;const s=new K.T.Mesh(new K.T.SphereGeometry(.3,14,10),K.BM(0xe8e0ff,.6));s.material.depthWrite=false;s.scale.set(1,1.6,1);const p0=K.chest(foe),p1=n.o.position.clone().add(K.V(0,1.0,0)).addScaledVector(d,.25);
  K.add(s,(e)=>{const k=ease(clamp01(e.t/.9));s.position.lerpVectors(p0,p1,k);s.position.y+=Math.sin(k*Math.PI)*.5;s.scale.set(1-.6*k,1.6-1.3*k,1-.6*k);s.material.opacity=.5;if(k>=1){const ch=K.cyl(.1,.1,.025,0xd040a0,0,0,0,16);ch.material=K.BM(0xd040a0,1);ch.add(K.cyl(.07,.07,.03,0xffffff,0,0,0,16));ch.position.copy(p1);K.add(ch,(q)=>{ch.rotation.z=q.t*6;ch.position.y=p1.y-Math.min(.25,q.t*.6);return q.t<1.1});return false}return true});
  K.lamp(0xe8e0ff,(e)=>e.t<.9&&[K.chest(foe),.5*(1-e.t/.9)],.6)});return .7};
// KO finisher (Vanilla Ice wins): Cream swallows him and itself, the void ball circles the hero carving round bites
// from the floor, then rushes through them; the hero drops into a deep round hole's edge and lies there; Vanilla Ice
// rises back out of the void and stands over the line of erased floor
FIN.vanice=(K,me,foe)=>{me.flags.hold=K.now()+5.5;foe.flags.fin=1;K.flag(foe,'hold',5.5);const C=foe.pos.clone().setY(0),d=C.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const home=me.pos.clone();creamEat(K,me,foe,.6);
 const R=.62,v=voidBall(K,R);let last=null;const P=t=>{if(t<.6)return home.clone().lerp(C.clone().addScaledVector(d,-.95),t/.6);if(t<2.2){const a=(t-.6)/1.6*Math.PI*2,r=.95;return C.clone().add(K.V(-d.x*Math.cos(a)*r+sd.x*Math.sin(a)*r,0,-d.z*Math.cos(a)*r+sd.z*Math.sin(a)*r))}if(t<2.7)return C.clone().addScaledVector(d,-.95).lerp(C.clone().addScaledVector(sd,2.0).addScaledVector(d,.3),(t-2.2)/.5);return C.clone().addScaledVector(sd,2.0).addScaledVector(d,.3).lerp(C.clone().addScaledVector(d,-1.0).addScaledVector(sd,1.1),Math.min(1,(t-2.7)/.6))};
 K.add(v,(e)=>{const t=e.t-.9;if(t<0){v.visible=false;return true}v.visible=true;v.position.copy(P(t)).setY(.45);if(t<2.7&&(!last||last.distanceTo(v.position)>1.15)){voidBite(K,v.position,R*.8);last=v.position.clone()}
  if(t>3.3){const s=1-clamp01((t-3.3)/.3);v.scale.setScalar(Math.max(.02,s));me.o.scale.setScalar(Math.max(.02,1-s))}return t<3.65});
 K.at(.9+2.35,()=>{const ch=K.chest(foe);K.impact(.16,3.0);spray(K,ch,0x9a1020,1.8);K.pose(foe,{crouch:.3,lean:.3,aR:-.3,aRz:.3,aL:-.3,aLz:-.3,look:-.3},.4)});
 K.at(3.6,()=>{const fa=foe.pos.clone();foe.flags.gone=1;K.add(K.group(),(e)=>{const k=clamp01(e.t/.5);foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(d.x,d.z);foe.o.rotation.x=Math.PI/2*ease(k);foe.o.position.copy(fa).setY(-.03*k);return k<1});K.pose(foe,{crouch:0,lean:0,aR:-2.7,aRz:.3,aL:-2.6,aLz:-.3,look:0})});
 K.at(4.55,()=>{me.pos.copy(C.clone().addScaledVector(d,-1.0).addScaledVector(sd,1.1));me.o.position.copy(me.pos);me.o.scale.setScalar(1);me.flags.sinkOK=0;face(me,foe.pos);K.pose(me,{aR:-.2,aRz:.1,aL:-.2,aLz:-.1,look:-.35},1.0)});return 4.6};

// ================= Jogo, Disaster Curse (Jujutsu Kaisen; Gojo's trial "A Lesson in Restraint") ==================
// From anime frames (S1 ep 6-7, Jogo vs Gojo): short and stocky; a pale head shaped like a volcano with a grey stone
// crater rim on top that smokes and erupts when he is angry; one big eye-like hole with dark rings, a wide grinning
// mouth of teeth; white fluffy collar; a lime-green robe covered in black spots, dark sash, bare stone-grey feet.
// Techniques: Maximum: Meteor (a gigantic molten rock dropped from the sky), Ember Insects (fiery bugs that burst),
// lava rocks from his hands, and the Coffin of the Iron Mountain domain (inside a volcano: magma, molten walls).
const JGR=0xb8c838,JGS=0x1a1a14,JGK=0xece4d4,JGT=0x6a6460;
function jogoBuild(K){const {g,b}=person(K,{top:JGR,pants:JGR,sleeve:JGR,cuff:JGK,hand:JGK,skin:JGK,shoe:JGT,hip:.7,legH:.66,neck:.52,white:JGK,eye:JGS,brow:JGK,mouth:JGK,bw:.42,bd:.3});
 noTorsoBox(b,.42);b.head.traverse(m=>{if(m.isMesh)m.visible=false});b.body.add(egg(K,.2,JGR,0,.26,0,1.25,1.4,.95),K.cyl(.22,.3,.42,JGR,0,-.12,0,14),K.cyl(.232,.232,.09,0x3a3428,0,.04,0,14));
 for(let i=0;i<14;i++){const a=i*2.4,y=-.25+((i*37)%10)/10*.75,r=.235+(.5-y)*.05;const s=egg(K,.035,JGS,Math.sin(a)*r,y,Math.cos(a)*r,1,1,.35);s.lookAt(Math.sin(a)*2,y,Math.cos(a)*2);b.body.add(s)}
 for(const sd of [-1,1])b.body.add(egg(K,.12,JGR,sd*.24,.46,0,1.1,.85,1));b.body.add(egg(K,.2,0xf4f0ea,0,.5,0,1.25,.4,1.1));for(const a of [b.aL,b.aR])a.add(egg(K,.08,JGR,0,-.1,0,1,1.8,1));
 const H=b.head;H.add(K.cyl(.12,.17,.3,JGK,0,.12,0,14),egg(K,.17,JGK,0,.0,0,1,.6,1));const rim=K.cyl(.13,.115,.07,JGT,0,.3,0,14);H.add(rim);const cr=K.cyl(.09,.09,.02,0x2a1a10,0,.33,0,14);H.add(cr);const lava=K.cyl(.07,.07,.022,0xff7020,0,.335,0,12);lava.material=K.BM(0xff8a30,1);H.add(lava);
 const ey=egg(K,.06,JGS,0,.12,.12,1.15,1,.4);H.add(ey);H.add(egg(K,.075,0x5a5450,0,.12,.115,1.2,1.12,.3));const pu=egg(K,.02,0xffffff,0,.12,.148,1,1,.4);H.add(pu);
 H.add(egg(K,.07,0x2a1a1a,0,-.03,.14,1.6,.5,.4));for(let i=0;i<6;i++)H.add(K.box(.016,.022,.01,0xf8f4ea,(i-2.5)*.019,-.03,.165));g.userData.b=b;b.lava=lava;return g}
F.jogo={height:1.45,build:K=>jogoBuild(K),idle:(f,t)=>{const b=f.b;if(b&&b.lava)b.lava.material.color.setHSL(.06,1,.5+Math.sin(t*3)*.08)}};
function lavaRock(K,R){const g=K.group();const r=new K.T.Mesh(new K.T.IcosahedronGeometry(R,1),K.M(0x3a2a22).clone());r.material.flatShading=true;g.add(r);
 for(let i=0;i<6;i++){const a=i*1.05,c=new K.T.Mesh(new K.T.IcosahedronGeometry(R*.32,0),K.BM(0xff7a20,1));c.position.set(Math.sin(a)*R*.86,Math.cos(a*1.7)*R*.5,Math.cos(a)*R*.86);g.add(c)}return g}
function smokeCol(K,p,R,col=0x4a4440){const s=new K.T.Mesh(new K.T.SphereGeometry(R,12,8),K.BM(col,.6));s.material.depthWrite=false;s.castShadow=false;s.position.copy(p);K.add(s,(e)=>{s.position.y+=e.dt*1.2;s.scale.setScalar(1+e.t*1.4);s.material.opacity=.6*(1-e.t/1.4);return e.t<1.4})}
function eruptHead(K,me,dur){const b=me.b;if(!b||!b.head)return;const wp=()=>{const p=K.V(0,.36,0);b.head.localToWorld(p);return p};K.add(K.group(),(e)=>{if(e.t%.12<e.dt)smokeCol(K,wp(),.08);return e.t<dur})}
// Volcanic Heat (haste all): Jogo's head blows smoke and his curse energy heats the air: the ground under both
// fighters glows orange in cracks and the air above shimmers in rising heat
MV.jogo_heat=(K,me,foe)=>{hold(K,me,1.6);K.pose(me,{aR:-.6,aRz:.7,aL:-.6,aLz:-.7,crouch:.15,look:.2},1.3);eruptHead(K,me,1.4);
 for(const f of [me,foe]){const p=f.pos.clone().setY(0);for(let i=0;i<6;i++){const a=i*1.05+.3,L=.5+(i%3)*.2;const c=fxBox(K,.08,.014,L,0xff8a30,0);c.position.copy(p).add(K.V(Math.sin(a)*L*.5,.03,Math.cos(a)*L*.5));c.rotation.y=a;K.add(c,(e)=>{c.material.opacity=.85*Math.sin(Math.PI*clamp01(e.t/1.5));return e.t<1.5})}
  K.lamp(0xff7a30,(e)=>e.t<1.5&&[p.clone().setY(.4),.6*Math.sin(Math.PI*e.t/1.5)],.9);for(let i=0;i<5;i++)K.at(.2+i*.2,()=>{const w=new K.T.Mesh(new K.T.RingGeometry(.25,.32,20),K.BM(0xffb070,.25));w.material.depthWrite=false;w.position.copy(p).setY(.3);w.lookAt(w.position.clone().add(K.V(0,1,0)));K.add(w,(e)=>{w.position.y+=e.dt*1.6;w.scale.setScalar(1+e.t*1.5);w.material.opacity=.25*(1-e.t/.9);return e.t<.9})})}return 0};
// Ember Insects: Jogo opens his hand and a swarm of glowing fire insects (bodies with buzzing wings) crawls out, flies
// at the enemy in looping paths and they burst on contact one after another
function emberBug(K){const g=K.group();const bd=egg(K,.05,0x3a1a10,0,0,0,.8,.8,1.6);g.add(bd);const gl=egg(K,.045,0xff8a20,0,0,-.05,.9,.9,1);gl.material=K.BM(0xffa030,1);g.add(gl);const w=[];for(const sd of [-1,1]){const x=egg(K,.05,0xffe0a0,sd*.05,.03,.01,1.3,.15,.7);x.material=K.BM(0xffe8b0,.6);g.add(x);w.push(x)}g.scale.setScalar(2.6);g.userData.w=w;return g}
MV.jogo_insects=(K,me,foe)=>{hold(K,me,1.4);K.pose(me,{aR:-1.4,aRz:.1,aRf:-.3,look:.1,twist:-.2},.7);const d=foe.pos.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);
 for(let i=0;i<5;i++)K.at(.12+i*.07,()=>{const bug=emberBug(K);const s=K.hand(me,'aR'),tg=K.chest(foe).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.4,0)),sw=(i%2?1:-1)*(.6+Math.random()*.5),up=.4+Math.random()*.5;
  K.add(bug,(e)=>{const k=clamp01(e.t/.55);const p=s.clone().lerp(tg,k).addScaledVector(sd,Math.sin(k*Math.PI)*sw);p.y+=Math.sin(k*Math.PI)*up;bug.lookAt(p);bug.position.copy(p);if(e.t%.05<e.dt){const sp=egg(K,.03,0xffa030,p.x,p.y,p.z);sp.material=K.BM(0xffb040,.8);sp.castShadow=false;K.add(sp,(q)=>{sp.material.opacity=.8*(1-q.t/.25);return q.t<.25})}for(const w of bug.userData.w)w.rotation.z=Math.sin(e.t*60)*.8;
   if(k>=1){K.impact(.03,.9);const f=S3.tj.flameBody(K,.14,.32);f.position.copy(tg).add(K.V(0,-.15,0));K.add(f,(q)=>{f.userData.flick(q.t);f.scale.setScalar(Math.max(.01,1-q.t/.4));return q.t<.4});K.knock(foe,.04,0);return false}return true})});return .67};
// Lava Rock: he crouches, curse energy wells up and a glowing magma-veined boulder forms over his raised palm; he
// throws it overarm and it bursts on the enemy into burning fragments (Burn)
MV.jogo_rock=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const d=foe.pos.clone().sub(me.pos).setY(0).normalize();const rk=lavaRock(K,.38);rk.scale.setScalar(.01);
 swing(K,me,[[0,REST],[.15,{aR:-2.7,aRz:.2,aRf:-.4,crouch:.2,lean:-.15,twist:.3}],[.55,{aR:-2.9,aRz:.15,aRf:-.6,crouch:.25,lean:-.2,twist:.4}],[.7,{aR:-.8,aRz:.1,aRf:-.1,crouch:.15,lean:.35,twist:-.3},'snap'],[1.3,REST]],{rate:20});
 let s0=null;K.add(rk,(e)=>{if(e.t<.7){const h=K.hand(me,'aR');rk.position.copy(h).add(K.V(0,.3,0));rk.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.45))));rk.rotation.y=e.t;return true}if(!s0)s0=rk.position.clone();const tg=K.chest(foe),k=clamp01((e.t-.7)/.3);rk.position.lerpVectors(s0,tg,k);rk.position.y+=Math.sin(k*Math.PI)*.6;rk.rotation.x+=e.dt*9;
  if(k>=1){K.impact(.1,2.0);spray(K,tg,0x9a1020,.5);for(let j=0;j<7;j++){const fr=lavaRock(K,.07);fr.position.copy(tg);const v=K.V(Math.random()-.5,Math.random()*.9+.2,Math.random()-.5).multiplyScalar(3);let gr=0;K.add(fr,(q)=>{if(!gr){fr.position.addScaledVector(v,q.dt);v.y-=9.8*q.dt;if(fr.position.y<=.06){fr.position.y=.06;gr=1}}return q.t<1.6})}
   const f=S3.tj.flameBody(K,.3,.7);f.position.copy(tg).add(K.V(0,-.35,0));K.add(f,(q)=>{f.userData.flick(q.t);f.scale.setScalar(Math.max(.01,1-q.t/.6));return q.t<.6});K.knock(foe,.25,.05);return false}return true});return 1.0};
// Maximum: Meteor: Jogo raises both hands; the sky reddens and a gigantic molten rock drops onto the enemy, explodes
// on impact in a fire dome, blows smoke out over the field and leaves a smoking crater (meteors always explode)
function meteor(K,me,foe,t0,R,big){const C=foe.pos.clone().setY(0),d=C.clone().sub(me.pos).setY(0).normalize(),sd=K.V(d.z,0,-d.x);const m=lavaRock(K,R),st=C.clone().addScaledVector(sd,-1.2).addScaledVector(d,-.6).add(K.V(0,R+3.4,0));m.position.copy(st);m.visible=false;let hit=false;
 const tr=S3.tj.flameBody(K,R*1.05,R*2.4);m.add(tr);tr.position.y=R*.15;
 K.add(m,(e)=>{const t=e.t-t0;if(t<0)return true;m.visible=true;tr.userData.flick(e.t);const k=clamp01(t/.9);const p=st.clone().lerp(C.clone().add(K.V(0,R*.6,0)),Math.pow(k,1.4));m.position.copy(p);
  if(k>=1&&!hit){hit=true;K.impact(big?.4:.26,big?5:4);const dome=new K.T.Mesh(new K.T.SphereGeometry(1,24,14),K.BM(0xff8a30,.6));dome.material.depthWrite=false;dome.position.copy(C);K.add(dome,(q)=>{const s=R*1.2+ease(clamp01(q.t/.35))*R*3.2;dome.scale.set(s,s*.75,s);dome.material.color.setHSL(.07-.05*q.t,1,.6-q.t*.25);dome.material.opacity=.6*(1-clamp01((q.t-.2)/.5));return q.t<.85});
   for(let i=0;i<10;i++){const a=i/10*Math.PI*2;smokeCol(K,C.clone().add(K.V(Math.sin(a)*R*2.2,.4,Math.cos(a)*R*2.2)),R*.6)}S3.fin.crater(K,C,R*2.2,0x3a2a22,[0x4a3a32,0x3a2e28,0x5a4a3e],1,.25);
   for(let i=0;i<4;i++)groundFire(K,C.clone().add(K.V(Math.sin(i*1.7)*R*1.6,0,Math.cos(i*1.7)*R*1.6)),.22,2.2);K.lamp(0xff7a30,(q)=>q.t<1.6&&[C.clone().setY(1.2),Math.max(0,1-q.t/1.6)],2.2);return false}return true});return t0+.9}
MV.jogo_eruption=(K,me,foe)=>{hold(K,me,2.4);K.pose(me,{aR:-2.9,aRz:.4,aL:-2.9,aLz:-.4,look:.4,lean:-.1},1.2);eruptHead(K,me,1.6);const tint=new K.T.Mesh(new K.T.SphereGeometry(60,16,10),K.BM(0xff6a30,0));tint.material.side=K.T.BackSide;tint.material.depthWrite=false;tint.position.copy(foe.pos);K.add(tint,(e)=>{tint.material.opacity=.14*Math.sin(Math.PI*clamp01(e.t/2.2));return e.t<2.2});
 const hit=meteor(K,me,foe,.45,1.05,false);K.at(hit,()=>{const c=K.chest(foe);spray(K,c,0x9a1020,1.2);K.knock(foe,.35,.15)});return hit};
// KO finisher (Jogo wins): Domain Expansion, Coffin of the Iron Mountain: black rock walls of a volcano's throat rise in
// a ring round both fighters, the floor floods with glowing magma, then a lava geyser bursts up under the hero; they
// stagger out of it scorched and fall face down; the domain sinks away and leaves a burnt, cracked ring
FIN.jogo=(K,me,foe)=>{me.flags.hold=K.now()+6;foe.flags.fin=1;K.flag(foe,'hold',6);const C=foe.pos.clone().setY(0),d0=C.clone().sub(me.pos).setY(0).normalize(),d=K.V(d0.z,0,-d0.x);{const cm=S3._st&&S3._st().cam;if(cm){const cr=K.V().setFromMatrixColumn(cm.matrixWorld,0).setY(0).normalize();if(d.dot(cr)<0)d.negate()}}const M=me.pos.clone().setY(0).lerp(C,.5);
 K.pose(me,{aR:-1.5,aRz:.2,aRf:-1.9,aL:-1.5,aLz:-.2,aLf:-1.9,look:.1},2.0);eruptHead(K,me,4.5);
 const cam=S3._st&&S3._st().cam,cf=cam?K.V().setFromMatrixColumn(cam.matrixWorld,2).setY(0).normalize():K.V(1,0,1).normalize();const walls=K.group();for(let i=0;i<14;i++){const a=i/14*Math.PI*2;if(Math.sin(a)*cf.x+Math.cos(a)*cf.z>-.2)continue;const h=3.2+((i*7)%5)*.5,r=0;{const r=new K.T.Mesh(new K.T.ConeGeometry(.9,h,6),K.M(0x2a2420).clone());r.material.flatShading=true;r.position.set(Math.sin(a)*5.6,h/2-.1,Math.cos(a)*5.6);r.rotation.set(-Math.cos(a)*.18,0,Math.sin(a)*.18);walls.add(r);
  const v=K.box(.07,h*.6,.05,0xff6a20,Math.sin(a)*5.1,h*.35,Math.cos(a)*5.1);v.material=K.BM(0xff7a20,1);v.rotation.y=a;walls.add(v)}}walls.position.copy(M).setY(-4.5);
 K.add(walls,(e)=>{const up=ease(clamp01((e.t-.3)/.7)),dn=clamp01((e.t-4.6)/.8);walls.position.y=-4.5+4.5*up-4.5*dn;return e.t<5.5});
 const pool=new K.T.Mesh(new K.T.CircleGeometry(5.3,40),K.BM(0xff5a10,0));pool.rotation.x=-Math.PI/2;pool.position.copy(M).setY(.03);pool.castShadow=false;K.add(pool,(e)=>{const k=clamp01((e.t-.9)/.6)*(1-clamp01((e.t-4.4)/.8));pool.material.opacity=.55*k;pool.material.color.setHSL(.05+Math.sin(e.t*3)*.015,1,.45);return e.t<5.3});
 K.lamp(0xff6a20,(e)=>e.t<5.2&&[M.clone().setY(1.5),clamp01((e.t-.9)/.6)*(1-clamp01((e.t-4.4)/.8))],2.6);
 K.at(.4,()=>{K.impact(.12,2.4);K.dust(M,16,2,0x3a3028,2)});K.at(1.2,()=>K.pose(foe,{look:.3,aR:-.6,aRz:.5,aL:-.6,aLz:-.5,crouch:.1},.8));
 K.at(2.0,()=>{K.pose(me,{aR:-2.9,aRz:.3,aL:-2.9,aLz:-.3,look:.3},1.2);const g=S3.tj.flameBody(K,.85,3.6);g.position.copy(C);g.scale.set(1,.02,1);K.add(g,(e)=>{g.userData.flick(e.t);const k=ease(clamp01(e.t/.25)),dn=clamp01((e.t-.9)/.5);g.scale.set(1-dn*.6,Math.max(.02,k*(1-dn)),1-dn*.6);return e.t<1.4});K.impact(.25,4);spray(K,K.chest(foe),0x9a1020,1.4);});
 K.at(2.15,()=>{foe.flags.sinkOK=1;K.pose(foe,{crouch:.35,lean:.35,aR:-.5,aRz:.6,aRf:-1.2,aL:-.5,aLz:-.6,aLf:-1.2,look:-.3},.95);const a=foe.pos.clone(),to=C.clone().addScaledVector(d,.4);K.add(K.group(),(e)=>{const k=clamp01(e.t/.8);foe.pos.lerpVectors(a,to,k);return k<1})});
 K.at(3.1,()=>{const fa=foe.pos.clone();const cm=S3._st&&S3._st().cam,ld=cm?K.V().setFromMatrixColumn(cm.matrixWorld,2).setY(0).normalize().negate().add(d).normalize():d;foe.flags.gone=1;K.add(K.group(),(e)=>{const k=clamp01(e.t/.45);foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(ld.x,ld.z);foe.o.rotation.x=Math.PI/2*ease(k);foe.o.position.copy(fa).setY(.1*k);return k<1});K.pose(foe,{crouch:0,lean:0,aR:-2.7,aRz:.3,aL:-2.6,aLz:-.3,look:0});for(let i=0;i<3;i++)K.at(.5+i*.5,()=>smokeCol(K,K.chest(foe),.18))});
 K.at(4.6,()=>{K.pose(me,{aR:-.3,aRz:.2,aL:-.3,aLz:-.2,look:-.2},.4);K.scorch(C,1.6,0x1a1612,.45,60)});return 5.0};

// ================= Goku trial ("Pride Under Pressure", Vegeta's trial): Goku as the enemy ==========================
// Kamehameha and Kaioken are Goku's own techniques, so they play his own stage moves; Instinctive Guard and Rapid
// Combo get their own: Goku reads the attack, crosses his forearms and a blue ki shell flares round him; and a
// close-range DBZ flurry: jab, jab, knee, spinning back kick that knocks the enemy back.
if(MV.kamehameha&&!MV.gk_kame)MV.gk_kame=MV.kamehameha;if(MV.kaioken&&!MV.gk_kaioken)MV.gk_kaioken=MV.kaioken;
MV.gk_guard=(K,me,foe)=>{S3.tj.body(K,me,[[.15,{lL:.18,lR:-.15,twist:.1}],[1.0,{lL:.18,lR:-.15,twist:.1}],[1.3,{}]],{own:true});hold(K,me,1.4);K.pose(me,{aR:-1.6,aRz:-.7,aRf:-1.9,aL:-1.6,aLz:.7,aLf:-1.9,crouch:.25,lean:.1,look:.1},1.0);
 const sh=new K.T.Mesh(new K.T.SphereGeometry(1,24,16),K.BM(0x8ad0ff,0));sh.material.depthWrite=false;sh.castShadow=false;
 K.add(sh,(e)=>{sh.position.copy(me.pos).setY(1.0);const k=ease(clamp01(e.t/.2));sh.scale.set(.85*k,1.15*k,.85*k);sh.material.opacity=.32*Math.sin(Math.PI*clamp01(e.t/1.2))+.1*Math.sin(e.t*30)*(e.t<1.1?1:0);return e.t<1.2});
 K.at(.1,()=>{K.flatRing(me.pos.clone().setY(.04),0x8ad0ff,1.4,.3,.4);K.dust(me.pos.clone().setY(0),8,.5,0x9a8a70,.8)});K.at(1.1,()=>K.pose(me,REST,.3));return 0};
MV.gk_combo=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);const a=me.pos.clone(),to=spotBy(K,me,foe,.9);
 K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.15),bk=clamp01((e.t-1.15)/.25);me.pos.lerpVectors(a,to,ease(k)).lerp(a,ease(bk));me.vel.set(0,0,0);return e.t<1.4});
 swing(K,me,[[0,REST],[.15,{aR:-.4,aRf:-1.6,aL:-.4,aLf:-1.6,crouch:.15}],[.25,{aR:-1.55,aRf:0,twist:-.3,lean:.2},'snap'],[.35,{aR:-.4,aRf:-1.6,aL:-1.55,aLf:0,twist:.3,lean:.2},'snap'],[.5,{aL:-.4,aLf:-1.6,lR:-1.5,crouch:.1,lean:-.05},'snap'],[.62,{lR:0,twist:-.5}],[.78,{lL:-1.6,twist:-1.2,lean:-.25,aR:-.5,aL:-.5},'snap'],[1.1,REST]],{rate:26});
 [.25,.35,.5,.78].forEach((t,i)=>K.at(t,()=>{const c=K.chest(foe);K.impact(i<3?.04:.1,i<3?1.1:2.2);K.ring(c,0xfff4c0,i<3?.35:.6,.08,.18);K.knock(foe,i<3?.05:.35,i<3?0:.12)}));return .25};
S3.story={egg,patch,kiShot,junior,leaf,brachio,tendril,musketFire,zetsuRise,root,cartFire,knight,slash};
})();
