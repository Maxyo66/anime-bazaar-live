// Makima, the Control Devil (Chainsaw Man), with the devil that serves under her in the game: the Zombie Devil
// (rank 1). Makima fights in a shrine's stone courtyard (the anime's "Bang" scene); the Zombie Devil in the
// abandoned warehouse of episode 1.
// Makima (anime): long salmon-red hair worn in a braid down her back, a straight fringe, pale; golden eyes ringed
// with concentric circles; a white shirt, a black tie, black trousers and shoes, usually a black suit jacket.
// Bang: she points a finger gun and says "bang" - and the target is crushed flat by an unseen force where it stands.
// Control: her ringed eyes fix on the enemy and it cannot move. Chains: chains of control run from her to whoever she
// controls. Her dogs: a whole pack of ordinary dogs. Contract: she offers a contract - a deal for a life.
// Zombie Devil (anime ep. 2): a giant grey corpse of a body, a heavy ape-like head with dead eyes, its back and arms
// trailing dark cords; it raises the dead in hordes. No text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fr||!S3.dn||!S3.jw||!S3.zk||!S3.mz)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;const {REST,streaks}=S3.dk;const {person,cap,healGlow,sparkle}=S3.sai;
const {glowBox}=S3.jw;const {beside}=S3.dn;const {surfOf,shell,flush,bake}=S3.zk;const {chainG,layPts}=S3.mz;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
let SEED=5;const rnd=()=>{SEED=(SEED*16807)%2147483647;return SEED/2147483647};const pick=(...c)=>c[Math.floor(rnd()*c.length)];

// ---------------- Makima ----------------
const MSK=0xfadccf,MHR=0xd8705a,MHR2=0xc05a48,MHR3=0xe8866a,SHIRT=0xf2f0ea,JK=0x1a1a1e,TIE=0x121214,EYEG=0xe8b030;
F.makima={height:1.73,build:K=>{const {g,b}=person(K,{top:JK,pants:JK,sleeve:JK,cuff:JK,hand:MSK,skin:MSK,shoe:0x101012,hip:.88,legH:.84,neck:.72,eye:EYEG,eh:.034,brow:MHR2,browTilt:.04,mouth:0xc06a68,mw:.045,bw:.32,bd:.2});
 // the white shirt and black tie showing in the open jacket, lapels, the shirt cuffs
 b.body.add(K.box(.12,.34,.012,SHIRT,0,.4,.101),K.box(.04,.3,.014,TIE,0,.39,.108),K.box(.05,.035,.016,TIE,0,.55,.11),K.box(.16,.05,.14,SHIRT,0,.58,0));
 for(const sd of [-1,1]){const l=K.box(.06,.3,.02,0x26262c,sd*.075,.42,.106);l.rotation.z=sd*.22;b.body.add(l)}
 // her eyes: golden, each ringed with circles (a darker ring and a bright ring round the pupil)
 for(const sd of [-1,1]){const x=sd*.065;b.head.add(K.box(.05,.042,.012,0x8a5a1a,x,.165,.141),K.box(.034,.028,.013,EYEG,x,.165,.143),K.box(.014,.012,.014,0x3a2010,x,.165,.145))}
 b.eyeR=[];for(const sd of [-1,1]){const e=glowBox(K,.03,.024,.012,0xffd860,sd*.065,.165,.152,0);e.castShadow=false;b.head.add(e);b.eyeR.push(e)}
 // hair: a full crown, a straight fringe to the brows, locks framing the face, and the braid down her back
 const H=K.group(cap(K,MHR,1.07,.25));for(let i=0;i<7;i++){const x=-.12+i*.04;H.add(strand(K,i%2?MHR:MHR3,[[x,.3,.11],[x*1.05,.25,.15],[x*1.05,.2,.152]],.045,.02))}
 for(const sd of [-1,1])for(let i=0;i<2;i++)H.add(strand(K,MHR2,[[sd*(.13+i*.02),.25,.08-i*.05],[sd*(.155+i*.02),.1,.1-i*.05],[sd*(.15+i*.02),-.04,.09-i*.05],[sd*(.13+i*.02),-.12,.07-i*.05]],.05,.02));
 for(let i=0;i<6;i++){const x=-.1+i*.04;H.add(strand(K,i%2?MHR:MHR2,[[x,.27,-.12],[x*.8,.12,-.15],[x*.4,0,-.15]],.05,.03))}
 const br=K.group();br.position.set(0,-.02,-.15);H.add(br);for(let i=0;i<7;i++){const s=K.box(.075-i*.004,.07,.06,i%2?MHR:MHR2,(i%2?.012:-.012),-i*.065,-.01*i);s.rotation.z=i%2?.35:-.35;br.add(s)}br.add(K.box(.04,.08,.04,MHR3,0,-.48,-.07));
 b.head.add(H);b.hair=H;g.userData.b=b;return g}};
const eyes=(K,me,on,dur)=>{const b=me.b;if(!b||!b.eyeR)return;const o0=me.o;K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=on*(e.t<.15?e.t/.15:e.t>dur-.2?Math.max(0,(dur-e.t)/.2):1);for(const m of b.eyeR)m.material.opacity=.95*k;return e.t<dur})};
// her rings: concentric golden circles opening out from a point, facing a direction
function rings(K,p,dir,n=4,col=0xffd860,R=.8){for(let i=0;i<n;i++)K.at(i*.07,()=>{const r=new K.T.Mesh(new K.T.TorusGeometry(R*(.4+i*.3),.025,4,32),new K.T.MeshBasicMaterial({color:col,transparent:true,opacity:.7,depthWrite:false}));r.position.copy(p);r.lookAt(p.clone().add(dir));
 K.add(r,(e)=>{r.scale.setScalar(1+e.t*.6);r.material.opacity=.7*(1-e.t/.6);return e.t<.6})})}
// Control Devil (the card: Makima at her desk, fingers laced, smiling): she laces her fingers in front of her chest and
// looks at the enemy; her eyes light up, golden rings open out from them, and rings close round the enemy, who
// freezes stiff where they stand
MV.makima_control=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.5);
 swing(K,me,[[0,REST],[.25,{aR:-.9,aRz:-.75,aRf:-1.5,aL:-.9,aLz:.75,aLf:-1.5,look:.08,lean:.05}],[1.15,{aR:-.9,aRz:-.75,aRf:-1.5,aL:-.9,aLz:.75,aLf:-1.5,look:.05,lean:.05}],[1.4,REST]],{hold:.05,rate:20});
 eyes(K,me,1,1.2);K.at(.35,()=>{if(me.o===o0)rings(K,K.head(me).addScaledVector(f,.25),f,4,0xffd860,.5)});
 K.at(.6,()=>{K.flag(foe,'hold',1.0);K.pose(foe,{aR:-.15,aRz:.05,aL:-.15,aLz:-.05,look:-.1,lean:-.05,crouch:0},1.0);const c=K.chest(foe);
  for(let i=0;i<3;i++){const r=new K.T.Mesh(new K.T.TorusGeometry(.55+i*.08,.03,4,32),new K.T.MeshBasicMaterial({color:0xffd860,transparent:true,opacity:0,depthWrite:false}));r.rotation.x=Math.PI/2;
   K.add(r,(e)=>{r.position.copy(foe.pos).add(K.V(0,.3+i*.55+Math.sin(e.t*3+i)*.04,0));r.material.opacity=.7*Math.min(1,e.t/.15)*(1-clamp01((e.t-.75)/.25));r.rotation.z+=.03*(i%2?1:-1);return e.t<1.0})}
  K.lamp(0xffc860,(e)=>e.t<1.0&&[c,.25*(1-e.t)],.35)});return .6};
// Bang (the card: a finger pointed like a gun, and the target crushed against a wall): she raises her right hand in a
// finger gun at the enemy and flicks it up - "bang" - and the enemy is slammed flat by a force from nowhere: crushed
// down into the ground, the ground cracking under them, blood bursting
MV.makima_bang=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.4);
 // the anime (ep. 9, the shrine): she holds her open hands apart before her chest, palms facing, and slowly presses
 // them together - and far away the target is squeezed and flattened as her palms meet and grind
 const OPEN={aR:-1.15,aRz:.12,aRf:-.55,aL:-1.15,aLz:-.12,aLf:-.55,look:.06},MID={aR:-1.2,aRz:-.05,aRf:-.6,aL:-1.2,aLz:.05,aLf:-.6,look:.06},SHUT={aR:-1.22,aRz:-.3,aRf:-.62,aL:-1.22,aLz:.3,aLf:-.62,look:.04,lean:.04};
 swing(K,me,[[0,REST],[.2,OPEN],[.3,OPEN],[.5,MID],[.6,SHUT,'in'],[.75,{...SHUT,aRz:-.33,aLz:.33,lean:.06}],[1.05,SHUT],[1.3,REST]],{hold:.05,rate:24});
 K.at(.3,()=>{if(me.o!==o0)return;K.flag(foe,'hold',.9);K.pose(foe,{crouch:.18,lean:.12,look:.15,aR:-.3,aRz:.4,aL:-.3,aLz:-.4},.3)});
 eyes(K,me,1,.9);
 K.at(.6,()=>{const c=foe.pos.clone().setY(.03);K.impact(.26,4.2);K.knock(foe,.15,0,0);K.flag(foe,'hold',.6);K.pose(foe,{crouch:.55,lean:.5,look:.4,aR:.4,aRz:.6,aL:.4,aLz:-.6},.6);
  // the unseen force: the air above the enemy ripples down, then the ground caves in under them
  for(let i=0;i<3;i++){const r=new K.T.Mesh(new K.T.TorusGeometry(.7+i*.2,.03,4,28),new K.T.MeshBasicMaterial({color:0xf0e0d8,transparent:true,opacity:.5,depthWrite:false}));r.rotation.x=Math.PI/2;r.position.copy(foe.pos).setY(2.4+i*.3);K.add(r,(e)=>{r.position.y-=e.t*.4;r.material.opacity=.5*(1-e.t/.25);return e.t<.25})}
  K.flatRing(c,0x5a4040,1.8,.5,.7);K.dust(c,12,.45,0x8a7a6a,1.3);for(let i=0;i<10;i++){const cr=K.box(.55,.03,.06,0x2a2020,0,0,0);cr.castShadow=false;const a=i/10*6.28;cr.position.copy(c).add(K.V(Math.cos(a)*.55,.012,Math.sin(a)*.55));cr.rotation.y=-a;K.add(cr,(e)=>e.t<2.2)}
  const ch=K.chest(foe);for(let i=0;i<12;i++)spray(K,ch,0x9a1020,1.1)});return .6};
// Chains of Control (the card: chains running from Makima to everyone she controls): she lifts her hand; heavy chains
// unwind from behind her, run over her shoulder and across to the enemy, and wind round the OUTSIDE of their body,
// pulling tight; then they slacken and draw back to her
// a real chain: oval steel links (each an open ring of four bars), every other link turned a quarter round, laid at a
// fixed pitch along the path so links never stretch; one instanced mesh per chain (one draw call)
function linkChain(K,N=64){const T=K.T,mesh=new T.InstancedMesh(new T.BoxGeometry(1,1,1),K.M(0xa8acb6),N*4);mesh.castShadow=false;mesh.frustumCulled=false;
 const BARS=[[.065,0,0,.045,.045,.25],[-.065,0,0,.045,.045,.25],[0,0,.105,.175,.045,.045],[0,0,-.105,.175,.045,.045]].map(([x,y,z,a,b,c])=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion(),new T.Vector3(a,b,c)));
 const cv=new T.CatmullRomCurve3([new T.Vector3(),new T.Vector3(0,0,1)],false,'centripetal'),M=new T.Matrix4(),R=new T.Matrix4(),W=new T.Matrix4(),P=new T.Vector3(),Q=new T.Vector3(),Z=new T.Matrix4().makeScale(0,0,0),up=new T.Vector3(0,1,0),PITCH=.17;
 mesh.lay=(pts,grow=1)=>{cv.points=pts;cv.updateArcLengths();const L=cv.getLength()*grow;const n=Math.min(N,Math.floor(L/PITCH));
  for(let i=0;i<N;i++){if(i>=n){for(let k=0;k<4;k++)mesh.setMatrixAt(i*4+k,Z);continue}const u=Math.min(1,(i+.5)*PITCH/cv.getLength());cv.getPointAt(u,P);cv.getTangentAt(u,Q);
   M.lookAt(P,Q.add(P),Math.abs(Q.y-P.y)>.98?new T.Vector3(1,0,0):up);M.setPosition(P);if(i%2)M.multiply(R.makeRotationZ(Math.PI/2));for(let k=0;k<4;k++){W.multiplyMatrices(M,BARS[k]);mesh.setMatrixAt(i*4+k,W)}}
  mesh.instanceMatrix.needsUpdate=true};return mesh}
MV.makima_chain=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x),up=K.V(0,1,0);hold(K,me,1.7);
 swing(K,me,[[0,REST],[.25,{aR:-1.4,aRz:.4,aRf:-.6,look:.05}],[.5,{aR:-1.5,aRz:.1,aRf:-.2,look:.05,lean:.05},'out'],[1.2,{aR:-1.2,aRz:.1,aRf:-.6,lean:-.05}],[1.5,REST]],{hold:.05,rate:22});
 eyes(K,me,1,1.4);
 for(let i=0;i<3;i++){const sg=i===1?1:-1,hy=.5+i*.45,wrap=2.6+i*.4;const ch=linkChain(K,64);
  K.at(.3+i*.06,()=>{if(me.o!==o0)return;K.add(ch,(e)=>{if(me.o!==o0)return false;const t=e.t;const c=foe.pos.clone();const B=K.chest(me).addScaledVector(f,-.2).addScaledVector(side,.1+i*.035).add(K.V(0,-.05+i*.06,0));
    // out of her back on her right, back and OUT to the side, then forward past her shoulder well clear of her head,
    // hair and braid, and on across to the enemy
    const W1=B.clone().addScaledVector(f,-.3).addScaledVector(side,.45+i*.15).add(K.V(0,.15,0)),over=K.chest(me).addScaledVector(side,.62+i*.16).addScaledVector(f,.3).add(K.V(0,.3+i*.08,0));
    const a0=Math.atan2(me.pos.z-c.z,me.pos.x-c.x),R=.5;const out=t>1.0?ease(clamp01((t-1.0)/.3)):0,reach=t<.3?ease(t/.3):1,w=wrap*(t<.3?0:ease(clamp01((t-.3)/.3)))*(1-out);
    const P=(k)=>c.clone().add(K.V(Math.cos(a0+sg*w*k)*R,hy+k*.12,Math.sin(a0+sg*w*k)*R));let pts;
    if(t<.3){const T=over.clone().lerp(P(0),reach);pts=[B,W1,over,T]}else{pts=[B,W1,over,P(0).addScaledVector(K.V(Math.cos(a0),0,Math.sin(a0)),.12)];if(w>.05)for(let k=1;k<=5;k++)pts.push(P(k/5))}
    if(out>0){pts[pts.length-1].lerp(over,out)}ch.lay(pts,t<.25?Math.max(.05,t/.25):1);return t<1.32})})}
 K.at(.6,()=>{K.flag(foe,'hold',.7);K.pose(foe,{aR:-.05,aRz:.12,aL:-.05,aLz:-.12,look:.1,crouch:.05},.7);K.impact(.08,2)});
 K.at(.4,()=>{if(me.o===o0)K.aura(me,1.0,.15,0xd8b070,0xffe8a0)});return .6};
// Makima's Dogs (the card: a pack of grinning dogs): she snaps her fingers; a pack of her dogs - a husky, shiba,
// retrievers, a big white dog - pours in from beside her, races across the stage and leaps on the enemy from every
// side, biting, then the pack peels away and runs off past her
function dogG(K,col,col2,s){const g=K.group(),B=K.group();B.position.y=.42*s;g.add(B);B.add(K.box(.26*s,.24*s,.6*s,col,0,0,0),K.box(.24*s,.2*s,.22*s,col2,0,-.03*s,.2*s),K.box(.27*s,.25*s,.2*s,col,0,.02*s,.18*s));
 const hd=K.group();hd.position.set(0,.14*s,.36*s);B.add(hd);hd.add(K.box(.22*s,.2*s,.2*s,col,0,0,0),K.box(.12*s,.1*s,.16*s,col2,0,-.04*s,.15*s),K.box(.05*s,.04*s,.04*s,0x141414,0,.0,.235*s),K.box(.1*s,.02*s,.06*s,0xc8505a,0,-.085*s,.16*s));
 for(const sd of [-1,1]){const e=new K.T.Mesh(new K.T.ConeGeometry(.05*s,.12*s,4),K.M(col));e.position.set(sd*.07*s,.15*s,-.02*s);e.rotation.z=-sd*.15;hd.add(e);hd.add(K.box(.03*s,.03*s,.012,0x141414,sd*.055*s,.04*s,.101*s))}
 const legs=[];for(const [x,z] of [[-1,1],[1,1],[-1,-1],[1,-1]]){const l=K.group();l.position.set(x*.09*s,-.08*s,z*.22*s);B.add(l);l.add(K.box(.08*s,.36*s,.08*s,col,0,-.16*s,0),K.box(.09*s,.05*s,.11*s,col2,0,-.33*s,.02*s));legs.push(l)}
 const tl=K.box(.06*s,.06*s,.26*s,col,0,.1*s,-.38*s);tl.rotation.x=-.7;B.add(tl);g.userData={B,hd,legs};g.traverse(m=>{if(m.isMesh)m.castShadow=true});return g}
MV.makima_dogs=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,1.9);
 swing(K,me,[[0,REST],[.15,{aR:-1.3,aRz:-.3,aRf:-1.0,look:.05}],[.25,{aR:-1.4,aRz:-.2,aRf:-1.3,look:.05},'out'],[.6,{aR:-.3,aRz:.2}],[.9,REST]],{hold:.05,rate:24});
 K.at(.25,()=>{if(me.o===o0)sparkle(K,K.hand(me,'aR'),0xfff0d0,4,.15,.25)});
 const D=[[0xe8e4dc,0x9a9aa0,1.2],[0xd89048,0xf4e8d8,.95],[0xd8b068,0xe8d0a0,1.15],[0x4a4a50,0xe8e4dc,1.1],[0xf4f2ee,0xe0dcd4,1.35],[0x8a5a34,0x6a4428,1.0]];
 D.forEach(([c1,c2,s],i)=>{const d=dogG(K,c1,c2,s),{B,hd,legs}=d.userData;const st=beside(K,me,foe,.8+(i%3)*.45).addScaledVector(f,-.4+(i>>1)*.2);
  const a=Math.atan2(me.pos.z-foe.pos.z,me.pos.x-foe.pos.x)+(i-2.5)*.55,bite=foe.pos.clone().add(K.V(Math.cos(a)*.62,0,Math.sin(a)*.62));const away=st.clone().addScaledVector(side.clone().multiplyScalar(Math.sign(st.clone().sub(me.pos).dot(side))||1),6).addScaledVector(f,-2);
  d.position.copy(st);d.visible=false;const t0=.3+i*.06,tb=.78+i*.05;
  K.at(t0,()=>{d.visible=true;K.add(d,(e)=>{const t=e.t+t0;let p,run=1,lift=0,dir;
   if(t<tb-.15){const k=clamp01((t-t0)/(tb-.15-t0));p=st.clone().lerp(bite,ease(k)*.82);dir=bite.clone().sub(st)}
   else if(t<tb+.3){const k=clamp01((t-tb+.15)/.15);p=st.clone().lerp(bite,.82+.18*Math.min(1,k));lift=t<tb?Math.sin(k*Math.PI)*.45:0;run=t<tb?0:.3;dir=bite.clone().sub(st);B.rotation.x=t<tb?-.3:.25;hd.rotation.x=t>tb?.3*Math.sin(t*30):0}
   else{const k=clamp01((t-tb-.3)/.7);p=bite.clone().lerp(away,ease(k));dir=away.clone().sub(bite);B.rotation.x=0;hd.rotation.x=0}
   d.position.copy(p).setY(lift);d.rotation.y=Math.atan2(dir.x,dir.z);legs.forEach((l,j)=>l.rotation.x=Math.sin(t*20+j*(j<2?0:Math.PI)+i)*.8*run);return t<tb+1.0})})});
 for(const t of [.8,.95,1.1])K.at(t,()=>{const p=K.chest(foe);spray(K,p,0x9a1020,.7);K.impact(.06,1.6);K.knock(foe,t>1?.9:.15,t>1?.2:.02,0)});return .8};
// Contract (the card: Makima kneeling before bandaged men, offering a deal): she holds out a contract - a sheet of
// paper glowing gold - and it folds itself into light that winds into her; her wounds close
MV.makima_pact=(K,me)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.4);
 swing(K,me,[[0,REST],[.25,{aR:-1.1,aRz:-.1,aRf:-.4,look:.2,lean:.12,crouch:.18}],[.9,{aR:-1.1,aRz:-.1,aRf:-.4,look:.15,lean:.1,crouch:.15}],[1.2,REST]],{hold:.05,rate:20});
 const pg=K.group();pg.add(K.box(.3,.4,.012,0xf4f0e4,0,0,0));for(let i=0;i<6;i++)pg.add(K.box(.22,.012,.014,0x6a6a70,0,.13-i*.05,0));pg.add(K.box(.08,.06,.016,0xc82a2a,.08,-.15,0),glowBox(K,.36,.46,.01,0xffe890,0,0,-.01,.4));pg.traverse(m=>{if(m.isMesh)m.castShadow=false});pg.visible=false;
 K.at(.25,()=>{if(me.o!==o0)return;pg.visible=true;K.add(pg,(e)=>{if(me.o!==o0)return false;const p=K.hand(me,'aR').addScaledVector(f,.25).add(K.V(0,.15,0));const k=e.t<.15?ease(e.t/.15):e.t>.55?Math.max(.02,1-(e.t-.55)/.15):1;pg.position.copy(p);pg.lookAt(p.clone().add(f));pg.scale.setScalar(k);return e.t<.7})});
 for(let i=0;i<12;i++)K.at(.8+i*.03,()=>{if(me.o!==o0)return;const s=glowBox(K,.06,.06,.06,0xffe890,0,0,0,.9);s.castShadow=false;const p0=K.hand(me,'aR').addScaledVector(f,.25);s.position.copy(p0);K.add(s,(e,dt)=>{s.position.lerp(K.chest(me),dt*6);s.material.opacity=.9*(1-e.t/.35);return e.t<.35})});
 healGlow(K,me,0xffd870,.85,.45);return .35};

// ---------------- the Zombie Devil ----------------
const ZG=0x6a7068,ZG2=0x4a5048,ZG3=0x8a8e84,ZC=0x3a1418;
function zdBuild(K){SEED=9;const g=K.group(),b={};const hip=.78;b.legH=.74;const bones=new Set(),acc=new Map();
 for(const [sd,k] of [[-1,'L'],[1,'R']]){const l=K.group();l.position.set(sd*.2,hip,0);g.add(l);const th=surfOf(K,[[0,-.4],[.12,-.36],[.15,-.2],[.17,-.04],[.12,.1],[0,.12]],1,1.05);shell(K,acc,ZG2,th,6,9,.015);flush(K,acc,l);
  const sh=K.group();sh.position.y=-.37;l.add(sh);const shin=surfOf(K,[[0,-.36],[.09,-.33],[.11,-.18],[.11,-.04],[.09,.05],[0,.07]],1,1.05);shell(K,acc,ZG2,shin,5,8,.015);flush(K,acc,sh);sh.add(K.box(.18,.07,.28,ZG2,0,-.36,.05));b['l'+k]=l;b['l'+k+'k']=sh;bones.add(l).add(sh)}
 b.body=K.group();b.body.position.y=hip;g.add(b.body);bones.add(b.body);
 // a hunched corpse of a body: sunken belly, ribs pushing through grey skin, a hump of back muscle
 const tr=surfOf(K,[[0,-.04],[.22,-.02],[.26,.12],[.27,.26],[.34,.42],[.42,.56],[.45,.68],[.38,.78],[.2,.86],[0,.88]],1,.72,(p,u,a)=>{const c=Math.cos(a);if(c<0)p.z-=.12*Math.max(0,-c)*Math.sin(u*Math.PI*.9);if(c>0&&u>.3&&u<.55)p.z+=.02*Math.sin(u*60)*c;p.z+=.14*p.y*p.y});
 shell(K,acc,(u,a)=>Math.cos(a)>.35&&u>.25&&u<.6?ZG3:ZG,tr,12,14,.02);flush(K,acc,b.body);
 for(const [sd,k] of [[-1,'L'],[1,'R']]){const u=K.group();u.position.set(sd*.48,.7,0);b.body.add(u);const ua=surfOf(K,[[0,-.58],[.1,-.52],[.13,-.38],[.15,-.2],[.17,-.04],[.12,.12],[0,.14]],1,1.05);shell(K,acc,ZG,ua,7,9,.015);flush(K,acc,u);
  const lo=K.group();lo.position.y=-.52;u.add(lo);const fa=surfOf(K,[[0,-.56],[.08,-.5],[.11,-.36],[.12,-.2],[.11,-.05],[.09,.04],[0,.06]],1.05,1);shell(K,acc,ZG,fa,6,9,.015);flush(K,acc,lo);
  const hd=K.group();hd.position.y=-.56;lo.add(hd);hd.add(K.box(.2,.1,.2,ZG2,0,-.04,.02));for(let i=0;i<4;i++){const fi=K.box(.04,.18,.05,ZG2,-.07+i*.047,-.16,.06);fi.rotation.x=-.3;hd.add(fi)}
  b['a'+k]=u;b['a'+k+'f']=lo;lo.userData.len=.6;bones.add(u).add(lo).add(hd)}
 b.aL.userData.len=b.aR.userData.len=.55;
 // the heavy ape-like head: a low brow over dead white eyes, a broad flat nose, a sagging open mouth
 {const nk=K.cyl(.13,.17,.22,ZG,0,.9,.1,8);nk.rotation.x=.5;b.body.add(nk);b.neck=nk}b.head=K.group();b.head.position.set(0,.94,.2);b.head.scale.setScalar(1.2);b.body.add(b.head);bones.add(b.head);const sk=surfOf(K,[[0,0],[.13,.03],[.17,.1],[.17,.2],[.14,.28],[.08,.33],[0,.34]],1.05,1,p=>{if(p.z>.12)p.z=.12+(p.z-.12)*.4});shell(K,acc,ZG3,sk,7,12,.01);flush(K,acc,b.head);
 const bw=K.box(.3,.05,.07,ZG2,0,.21,.13);bw.rotation.x=-.3;b.head.add(bw);for(const sd of [-1,1])b.head.add(K.box(.05,.03,.012,0xd8d8c8,sd*.07,.17,.15),K.box(.015,.015,.013,0x2a2a2a,sd*.07,.17,.156));
 b.head.add(K.box(.08,.06,.05,ZG2,0,.12,.17));b.jaw=K.group();b.jaw.position.set(0,.06,.1);b.head.add(b.jaw);bones.add(b.jaw);b.jaw.add(K.box(.18,.05,.1,ZG3,0,-.03,.04),K.box(.14,.03,.08,ZC,0,0,.04));
 // dark cords hanging off its back and arms, trailing to the ground
 for(let i=0;i<10;i++){const x=-.3+i*.066,z=-.2-Math.abs(x)*.2;b.body.add(strand(K,i%2?ZC:0x2a1014,[[x,.7-((i*3)%4)*.08,z],[x*1.3,.4,z-.15],[x*1.5,.0,z-.12],[x*1.6,-.5,z-.25],[x*1.8,-.74,z-.4]],.04,.025))}
 for(const a of [b.aL,b.aR])for(let i=0;i<3;i++)a.add(strand(K,ZC,[[0,-.1-i*.12,-.12],[0,-.35-i*.1,-.22],[0,-.7,-.2]],.035,.02));
 for(const bn of bones)bake(K,bn,bones);g.scale.setScalar(2.0);g.userData.b=b;return g}
function zdIdle(f,t,dt){const b=f.b,p=f.pose;if(!b.aR)return;const k=1-Math.exp(-10*dt);const br=Math.sin(t*1.2)*.04;
 for(const [a,sd] of [['aR',1],['aL',-1]]){if(p[a]==null)b[a].rotation.x+=((-.15+br)-b[a].rotation.x)*k;if(p[a+'z']==null)b[a].rotation.z+=(sd*.15-b[a].rotation.z)*k;if(p[a+'f']==null)b[a+'f'].rotation.x+=(-.25-b[a+'f'].rotation.x)*k}if(b.jaw)b.jaw.rotation.x+=(((p.jaw??0)+.15)-b.jaw.rotation.x)*k}
F.zombiedevil={height:3.6,idle:zdIdle,build:K=>zdBuild(K)};
// one zombie: grey-green skin, bloodied face and torn clothes, arms reaching
const ZSK=[0x9aa890,0x8a9a84,0xa8a898];
function zombieG(K,i){const tops=[0x5a6a8a,0x8a8a80,0x6a4a3a,0xd8d4c8,0x3a4a3a],{g,b}=person(K,{top:tops[i%5],pants:[0x2a2a32,0x4a4a52,0x3a3428][i%3],skin:ZSK[i%3],hand:ZSK[i%3],shoe:0x1a1a1a,hip:.86,legH:.82,neck:.72,eye:0xe8e8d8,eh:.03,brow:0x3a3a3a,mouth:0x5a1a1a,mw:.08,bw:.33,bd:.2});
 b.head.add(K.box(.03,.1,.012,0x9a1020,.05,.1,.141),K.box(.08,.03,.013,0x7a0a14,-.02,.05,.142));b.body.add(K.box(.1,.12,.012,0x7a1018,.05,.3,.111),K.box(.06,.08,.012,0x5a0a10,-.08,.4,.111));
 b.head.add(K.box(.29,.06,.27,[0x2a2420,0x5a4a3a,0x1a1a1a][i%3],0,.29,-.005));if(S3.addNeck)S3.addNeck(K,g);g.userData.b=b;g.traverse(m=>{if(m.isMesh)m.castShadow=true});return g}
// a zombie rising out of the ground, lurching to a spot on the enemy's outside and clawing, then sinking back down
function zombieAt(K,foe,i,st,ang,t0,tHit){const z=zombieG(K,i),b=z.userData.b;const tgt=()=>foe.pos.clone().add(K.V(Math.cos(ang)*.65,0,Math.sin(ang)*.65));z.position.copy(st).setY(-1.9);z.visible=false;
 K.at(t0,()=>{z.visible=true;K.dust(st,4,.3,0x4a4038,.6);K.add(z,(e)=>{const t=e.t+t0;const rise=clamp01((t-t0)/.3),sink=clamp01((t-tHit-.4)/.3);const k=clamp01((t-t0-.25)/(tHit-t0-.3));
   const p=st.clone().lerp(tgt(),ease(k));z.position.copy(p).setY(-1.9*(1-ease(rise))-1.9*ease(sink));const d=foe.pos.clone().sub(z.position);z.rotation.y=Math.atan2(d.x,d.z);
   const w=t*9+i;b.lL.rotation.x=Math.sin(w)*.5*(k<1?1:0);b.lR.rotation.x=-Math.sin(w)*.5*(k<1?1:0);b.body.rotation.z=Math.sin(w)*.08;const sw=t>tHit-.12&&t<tHit+.1?Math.sin((t-tHit+.12)/.22*Math.PI):0;
   b.aR.rotation.x=-1.4-sw*.8;b.aL.rotation.x=-1.3+sw*.4;b.aR.rotation.z=.1;b.aL.rotation.z=-.1;b.body.rotation.x=.25+sw*.2;b.head.rotation.x=.2;return t<tHit+.75})});return z}
// Zombie Horde (the card: a crowd of bloodied zombies lurching forward): the devil sweeps its arm and the dead climb
// out of the ground all round the enemy, lurch in and claw at them one after another, then sink back into the earth
MV.zombie_horde=(K,me,foe)=>{const f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,1.7);
 swing(K,me,[[0,REST],[.25,{aR:-1.6,aRz:.9,aRf:-.3,look:-.2,jaw:.4}],[.5,{aR:-1.0,aRz:-.5,aRf:-.2,look:.05,jaw:.5},'out'],[1.2,{aR:-.6,aRz:.1}],[1.5,REST]],{hold:.05,rate:16});
 const a0=Math.atan2(me.pos.z-foe.pos.z,me.pos.x-foe.pos.x);
 for(let i=0;i<4;i++){const ang=a0+(i-1.5)*1.0,st=foe.pos.clone().add(K.V(Math.cos(ang)*1.9,0,Math.sin(ang)*1.9)).addScaledVector(side,(i-1.5)*.3);zombieAt(K,foe,i,st,ang,.3+i*.06,.75+i*.1)}
 for(let i=0;i<4;i++)K.at(.75+i*.1,()=>{const p=K.chest(foe);spray(K,p,0x8a1020,.6);K.impact(.05,1.4);K.knock(foe,i===3?.9:.12,i===3?.15:.02,0)});return .75};
// Zombie Horde - the bite (the card: a zombie with blood running from its eyes, more behind it): a zombie claws up out
// of the ground at the enemy's side, grabs their shoulders from the side and sinks its teeth in; the bite oozes a
// sickly green; it lets go and sinks back down
MV.zombie_bite=(K,me,foe)=>{const f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,1.4);
 swing(K,me,[[0,REST],[.2,{aR:-.8,aRz:.5,look:.15,jaw:.6}],[.9,{aR:-.5,aRz:.3,jaw:.3}],[1.2,REST]],{hold:.05,rate:16});
 const ang=Math.atan2(side.z,side.x),st=foe.pos.clone().add(K.V(Math.cos(ang)*1.0,0,Math.sin(ang)*1.0));zombieAt(K,foe,7,st,ang,.1,.62);
 K.at(.62,()=>{const p=K.head(foe).addScaledVector(side,.15).add(K.V(0,-.2,0));spray(K,p,0x8a1020,.8);K.impact(.08,1.8);K.knock(foe,.2,.02,0);K.flag(foe,'hold',.4);
  for(let i=0;i<8;i++)K.at(.05+i*.06,()=>{const s=glowBox(K,.07,.07,.07,i%2?0x8ac83a:0x5a9a2a,0,0,0,.85);s.castShadow=false;s.position.copy(K.chest(foe)).add(K.V((Math.random()-.5)*.4,.2+Math.random()*.3,(Math.random()-.5)*.4));K.add(s,(e)=>{s.position.y+=.006;s.scale.setScalar(1+e.t*2);s.material.opacity=.85*(1-e.t/.5);return e.t<.5})})});return .62};
// Rise Again (the card: the Zombie Devil looming, its cords trailing): it hunches and its cords pulse; torn grey flesh
// knits back together and dead hands push up out of the ground all round it, grasping, then sink back
MV.zombie_rise=(K,me)=>{const o0=me.o;hold(K,me,1.4);
 swing(K,me,[[0,REST],[.25,{crouch:.2,lean:.25,aR:-.4,aRz:.5,aL:-.4,aLz:-.5,look:-.3,jaw:.4}],[.9,{crouch:.2,lean:.2,aR:-.4,aRz:.5,aL:-.4,aLz:-.5,look:-.25,jaw:.5}],[1.2,REST]],{hold:.05,rate:16});
 for(let i=0;i<10;i++){const a=i/10*6.28+.3,r=1.3+(i%3)*.4;const h=K.group();h.add(K.box(.09,.5,.09,ZSK[i%3],0,.25,0),K.box(.13,.12,.06,ZSK[i%3],0,.55,0));for(let k=0;k<4;k++)h.add(K.box(.025,.1,.025,ZSK[i%3],-.045+k*.03,.66,0));h.traverse(m=>{if(m.isMesh)m.castShadow=false});
  K.at(.15+i*.04,()=>{if(me.o!==o0)return;const p=me.pos.clone().add(K.V(Math.cos(a)*r,0,Math.sin(a)*r));h.position.copy(p);h.rotation.set((Math.random()-.5)*.4,Math.random()*6,(Math.random()-.5)*.4);K.dust(p,2,.2,0x4a4038,.4);
   K.add(h,(e)=>{const k=e.t<.25?ease(e.t/.25):e.t>.7?1-ease(clamp01((e.t-.7)/.25)):1;h.position.y=-.75+.75*k;return e.t<.95})})}
 healGlow(K,me,0x9ac88a,.3,.8);return .35};

S3.wins=S3.wins||{};
S3.wins.makima=(K,me)=>{K.pose(me,{aR:-.95,aRz:-.8,aRf:-1.75,aL:-.95,aLz:.8,aLf:-1.75,look:.1,lean:.05})};
S3.wins.zombiedevil=(K,me)=>{K.pose(me,{aR:-2.6,aRz:.5,aL:-2.6,aLz:-.5,look:-.45,lean:-.15,jaw:.7})};

// ---------- grounds ----------
// a shrine's stone courtyard in daylight: grey flagstones, raked gravel, a weathered stone torii, the wooden shrine hall with
// its heavy roof, stone fox guardians, a purification basin, rope and paper streamers, round green maples all round
G.mshrine=K=>{const T=K.T,r=K.rnd;K.floor(.05);K.bg(0xb8d0e0);K.sun(0xfff0dc,.78,[-4,10,3]);K.hemi(0xc0ccd8,0x5a564e,.72);
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0x6a7a5a));far.rotation.x=-Math.PI/2;far.position.y=-.3;K.world(far);K.world(K.box(30,.3,34,0x8a867c,-4,-.15,0));
 {const c=[];for(let i=0;i<300;i++){const s=.08+r()*.1;c.push([s,.02,s,[0x9a968a,0x8a867c,0xa4a094][Math.floor(r()*3)],-14+r()*24,.012,-16+r()*32])}
  for(let iz=0;iz<20;iz++)for(let ix=0;ix<3;ix++)c.push([1.15,.04,.9,[0x76726a,0x6e6a62,0x7c786e][(ix+iz)%3],-1.2+ix*1.2,.03,-17+iz*.95]);
  for(let i=0;i<40;i++)c.push([.012,.012,3,0x7a766c,-8+i*.2,.022,-10]);K.scatter(c)}
 {const g=K.group();g.position.set(-1,0,-14);K.world(g);g.add(K.cyl(.3,.38,5.2,0xa8a69e,-2.5,2.6,0,14),K.cyl(.3,.38,5.2,0xa8a69e,2.5,2.6,0,14),K.box(7.2,.34,.7,0xb4b2aa,0,5.42,0),K.box(6.9,.26,.56,0x989690,0,5.12,0),K.box(5.6,.42,.34,0xa09e96,0,4.2,0),K.box(.5,.6,.2,0x8a8880,0,4.7,0),K.box(1.1,.34,1.1,0x8e8c84,-2.5,.17,0),K.box(1.1,.34,1.1,0x8e8c84,2.5,.17,0));const rp=K.tube([[-2.5,3.7,.1],[-1.2,3.42,.2],[0,3.34,.24],[1.2,3.42,.2],[2.5,3.7,.1]],.12,.12,0xd8c890,8);g.add(rp);for(let i=0;i<4;i++)g.add(K.box(.22,.5,.03,0xf4f4ee,-1.5+i,3.05,.24))}
 {const g=K.group();g.position.set(-10,0,-6);g.rotation.y=Math.PI/2;K.world(g);g.add(K.box(8,.8,6,0x8a867c,0,.4,0),K.box(7,3.4,5,0x6a3a22,0,2.5,0),K.box(6.6,2.6,.08,0xe8dcc0,0,2.3,2.52));for(let i=0;i<6;i++)g.add(K.box(.22,3.4,.22,0x5a2a18,-3.3+i*1.32,2.5,2.6));
  const rf=K.box(9.6,.5,7.4,0x2a2a2e,0,4.5,0);g.add(rf);for(const sd of [-1,1]){const p=K.box(9.6,.4,4.4,0x2a2a2e,0,5.3,sd*1.6);p.rotation.x=sd*.45;g.add(p)}g.add(K.box(9.8,.3,.4,0x2a2a2e,0,6.2,0));
  g.add(K.cyl(.12,.12,6,0xd8c890,0,3.9,2.7,6));g.children[g.children.length-1].rotation.z=Math.PI/2;for(let i=0;i<5;i++)g.add(K.box(.2,.4,.02,0xf4f4ee,-2+i,3.55,2.75))}
 /* the shrine's pair of stone fox guardians on tall plinths with red bibs, and a rack hung with wooden prayer plaques */
 for(const [x,z,ry] of [[-3.6,-5.2,.9],[3.2,-7,-.2],[-5.4,5,1.3]]){const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;K.world(g);const F=0xb8b6ae,E=0xa4a29a;g.add(K.box(1,.24,1.2,0x86847c,0,.12,0),K.box(.74,.7,.94,0x9a9890,0,.58,0),K.box(.9,.12,1.1,0x86847c,0,.98,0));
  const bd=K.ell(.22,.36,.26,F,0,1.36,-.12,14);bd.rotation.x=-.35;g.add(bd,K.ell(.17,.17,.18,F,0,1.86,.1,14),K.cone(.1,.28,E,0,1.82,.32,10).rotateX(Math.PI/2),K.box(.12,.5,.13,E,-.11,1.28,.18),K.box(.12,.5,.13,E,.11,1.28,.18),K.box(.34,.24,.06,0xb83428,0,1.6,.2));for(const s of [-1,1])g.add(K.cone(.07,.24,E,s*.1,2.08,.06,5));const t=K.tube([[0,1.14,-.34],[0,1.36,-.6],[0,1.8,-.56],[0,2.12,-.36]],.1,.05,F,9);g.add(t)}
 {const g=K.group();g.position.set(-4.9,0,-1.2);g.rotation.y=1.2;K.world(g);g.add(K.box(.1,1.7,.1,0x6a4630,-1,.85,0),K.box(.1,1.7,.1,0x6a4630,1,.85,0),K.box(2.5,.1,.5,0x4a3022,0,1.78,0));for(const y of [.75,1.25])g.add(K.box(2,.06,.06,0x6a4630,0,y+.2,0));for(let i=0;i<14;i++){const p=K.box(.22,.16,.03,[0xd8b888,0xc8a470,0xe0c498][i%3],-.84+(i%7)*.28,i<7?1.3:.8,.06);p.rotation.z=(r()-.5)*.25;g.add(p)}}
 {const g=K.group();g.position.set(-7,0,2);K.world(g);g.add(K.box(2,.8,1,0x8a867c,0,.4,0),K.box(1.8,.06,.8,0x5a8aa8,0,.81,0));for(const sd of [-1,1])g.add(K.box(.15,2.2,.15,0x6a3a22,sd*1.1,1.1,0));g.add(K.box(2.6,.3,1.4,0x3a2a1a,0,2.3,0))}
 for(let i=0;i<16;i++){const x=-18+r()*6,z=-18+r()*36,g=K.group();g.position.set(x,0,z);K.world(g);g.add(K.cyl(.22,.34,4.6,0x5a4636,0,2.3,0,8));for(let k=0;k<5;k++){const a=k*1.26;g.add(K.ell(1.1+r()*.5,.8,1.1+r()*.5,[0x4a7a3a,0x5a8a42,0x3e6a34][k%3],Math.cos(a)*1,4.6+(k%2)*.7,Math.sin(a)*1,12))}}
 for(let i=0;i<8;i++){const x=-4+i*2.2,g=K.group();g.position.set(x,0,-19);K.world(g);g.add(K.cyl(.22,.34,4.6,0x5a4636,0,2.3,0,8));for(let k=0;k<5;k++){const a=k*1.26;g.add(K.ell(1.1+r()*.5,.8,1.1+r()*.5,[0x4a7a3a,0x5a8a42,0x3e6a34][k%3],Math.cos(a)*1,4.6+(k%2)*.7,Math.sin(a)*1,12))}}};
// MID-1214: the middle of the fight view was bare floor (the arena's dressing sits outside the camera); low detail
// from the show here, kept off the line between the fighters
S3.dress('mshrine',K=>{const T=K.T,r=K.rnd,c=[];
 /* nearer the fight: raked gravel lines, stepping stones, a paper streamer torn off the rope, a small stone marker */
 for(let i=0;i<9;i++)c.push([3.2,.012,.035,0x7c786e,-6.6+i*.22,.03,-2.4-i*.22,.785]);
 for(const [x,z] of [[-3.6,-6.2],[-2.9,-6.9],[-2.2,-7.7]])K.world(K.cyl(.32,.34,.07,0x9a968a,x,.04,z,8));
 {const g=K.group();g.position.set(3.2,0,-2.2);g.rotation.y=.4;K.world(g);for(let k=0;k<4;k++){const p=K.box(.18,.012,.16,0xf4f2ec,k*.14,.03,(k%2)*.1);p.rotation.y=(k%2?.4:-.4);g.add(p)}}
 {const g=K.group();g.position.set(-6.4,0,-3.4);K.world(g);g.add(K.box(.36,.7,.28,0x8a867c,0,.35,0),K.box(.44,.08,.36,0x7c786e,0,.04,0))}
 K.crack(c,2.0,1.6,1.4,-2.6,0x6e6a62,.04,.03);
 K.scatter(c)});
// the abandoned warehouse of episode 1, where the Zombie Devil had Denji killed (UNIQUE-1231; it was a street that shared
// its poles and houses with Fake Karakura Town): cracked concrete under holes in the roof, rusted sheet walls and steel
// columns, the green skip, a lit paint locker, and the dead packed in the dark behind the columns
G.zombietown=K=>{const T=K.T,r=K.rnd;K.floor(0);K.bg(0x0b0f16);K.sun(0xb8c8e8,.8,[-3,10,4]);K.hemi(0x66789a,0x26262c,1.1);
 // moonlight falls through the holes in the roof onto the concrete
 if(S3.LOOK3&&S3.LOOK3.zombietown)S3.LOOK3.zombietown.gobo={c:0xb8ccf0,k:.3,a:.95,x:-.4,z:-.8,p:3.1,w:1.7,h:3.2};
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0x14171d));far.rotation.x=-Math.PI/2;far.position.y=-.35;K.world(far);K.world(K.box(26,.3,30,0x55565a,2,-.15,2));
 {const c=[];
  // poured concrete bays with dark joints, damp patches, old oil and a long smear of blood dragged toward the back
  for(let x=-10;x<=14;x+=3)c.push([.07,.012,30,0x34363b,x,.006,2]);for(let z=-7;z<=16;z+=3)c.push([26,.012,.07,0x34363b,2,.008,z]);
  for(let i=0;i<70;i++){const s=.5+r()*1.3;c.push([s,.012,s*.55,[0x4c4e53,0x5e5f62,0x505257][i%3],-9+r()*18,.01,-7+r()*20,r()*3])}
  for(const [x,z,s] of [[3.9,1.7,1.1],[-3.6,3.9,1.3],[2.4,-4.9,.8]])for(let k=0;k<4;k++)c.push([s*(1-k*.18),.012,s*.7,0x24252a,x+(r()-.5)*.3,.013+k*.001,z+(r()-.5)*.3,k*.7]);
  for(let i=0;i<13;i++)c.push([.42+r()*.2,.012,.5,[0x4a0a10,0x5a0e14][i%2],-3.5+i*.13+(r()-.5)*.1,.02,-1.1-i*.36,.35+(r()-.5)*.3]);for(let i=0;i<9;i++){const w=.12+r()*.25;c.push([w,.012,w*.7,0x4a0a10,-3.8+r()*2.4,.021,-5.4+r()*4,r()*3])}
  // the dead, packed in the dark behind the steel columns: bodies, legs, heads, and arms already reaching out
  for(let i=0;i<52;i++){const x=-6.6-Math.pow(r(),1.3)*4.4,z=-6.6+r()*15,h=1.5+r()*.34,ry=1.57+(r()-.5)*.7,col=[0x3a4048,0x4a4a44,0x2e3238,0x5a4a40,0x44343a][i%5];c.push([.38,h*.42,.22,col,x,h*.6,z,ry,.12],[.3,h*.42,.2,0x1e2026,x,h*.21,z,ry],[.2,.24,.22,ZSK[i%3],x+.05,h*.9,z,ry,.2]);
   if(i%2===0)for(const sd of [-1,1])c.push([.09,.09,.55,ZSK[i%3],x+.3,h*.72,z+sd*.16,ry,-.25])}
  K.scatter(c)}
 // the back wall: a brick footing, rusted corrugated sheet above it with torn gaps, a tall roller door half up
 K.world(K.box(24,1.1,.3,0x5a4238,3,.55,-7.35),K.box(24,.12,.4,0x3c3634,3,1.14,-7.33));
 {const c=[];for(let x=-8.8;x<15;x+=.3){if((x>-5.3&&x<-4.2)||(x>5&&x<8.6))continue;c.push([.17,6,.1,[0x4a525c,0x424a54,0x5c4a42][Math.floor(r()*2.4)],x,4.2,-7.3+(Math.round(x/.3)%2)*.06])}for(let y=0;y<9;y++)c.push([3.6,.26,.08,y%2?0x5a626c:0x4e565f,6.8,2+y*.28,-7.22]);K.scatter(c)}
 // steel columns down the left side with cross bracing and a sagging walkway rail between them
 for(const z of [-5.8,-1.2,3.4,8]){const g=K.group();g.position.set(-5.7,0,z);K.world(g);g.add(K.box(.36,7,.08,0x5e4238,0,3.5,-.15),K.box(.36,7,.08,0x5e4238,0,3.5,.15),K.box(.08,7,.26,0x4c362e,0,3.5,0),K.box(.62,.1,.62,0x3a3230,0,.05,0));for(const [a,b] of [[.24,.24],[-.24,.24],[.24,-.24],[-.24,-.24]])g.add(K.box(.07,.08,.07,0x8a8078,a,.13,b))}
 for(const z of [-3.5,5.7])for(const a of [-1,1]){const b=K.box(.09,.12,6.2,0x4c362e,-5.7,3.1,z);b.rotation.x=a*.78;K.world(b)}
 // the big green skip the yakuza meant for Denji, its lid thrown back, blood down its side
 {const g=K.group();g.position.set(-1.7,0,-6.15);g.rotation.y=-.06;K.world(g);g.add(K.box(2.5,.12,1.25,0x23402f,0,.24,0),K.box(2.5,1,.08,0x2f5a40,0,.76,.6),K.box(2.5,1.15,.08,0x2f5a40,0,.83,-.6),K.box(.08,1.05,1.2,0x2a5039,-1.22,.78,0),K.box(.08,1.05,1.2,0x2a5039,1.22,.78,0),K.box(2.36,.05,1.1,0x101412,0,1,0));
  for(let i=-2;i<=2;i++)g.add(K.box(.08,.96,.1,0x264a35,i*.55,.76,.66));const lid=K.box(2.5,.07,1.2,0x38694b,0,1.85,-.85);lid.rotation.x=1.25;g.add(lid,K.box(.3,.62,.03,0x5a0e14,.55,.84,.72),K.box(.14,.4,.03,0x5a0e14,.86,.96,.72));for(const [x,z] of [[-1,.45],[1,.45],[-1,-.45],[1,-.45]])g.add(K.box(.16,.18,.16,0x17181a,x,.09,z))}
 // a steel paint locker with a glass door and a lamp still burning inside, tins on its shelves (the finisher breaks it)
 {const g=K.group();g.position.set(-5.05,0,-3.4);g.rotation.y=Math.PI/2;g.userData.tag='vend';K.world(g);const pane=glowBox(K,.8,1.3,.05,0xf4e2b0,0,1.05,.42,.8);pane.userData.tag='vendPane';g.add(K.box(1,1.85,.8,0x6a6e62,0,.925,0),K.box(1.08,.1,.88,0x4e5248,0,1.88,0),K.box(.06,1.4,.04,0x4e5248,-.44,1.05,.44),K.box(.06,1.4,.04,0x4e5248,.44,1.05,.44),pane);
  for(let y=0;y<3;y++){g.add(K.box(.8,.035,.05,0x4e5248,0,.55+y*.42,.45));for(let i=0;i<4;i++){const c=K.cyl(.075,.075,.17,[0xc84a34,0xd8d4c4,0x3a7a9a,0xd89a34][(i+y)%4],-.28+i*.19,.66+y*.42,.47,8);c.userData.tag='vendCan';g.add(c)}}}
 {const pl=glowBox(K,1.5,.012,1.7,0xf0dca0,-4,.024,-3.4,.2);pl.userData.tag='vendPool';K.world(pl)}
 // timber pallets with a tarpaulin, a chain hoist hanging from the roof, a tipped oil drum and a loose tyre
 for(let i=0;i<4;i++){const g=K.group();g.position.set(3.1,i*.17,-6.1);g.rotation.y=.1-i*.07;K.world(g);for(let k=0;k<5;k++)g.add(K.box(.2,.05,1.3,0x7a5c3e,-.6+k*.3,.14,0));g.add(K.box(1.4,.1,.1,0x5e4630,0,.06,-.5),K.box(1.4,.1,.1,0x5e4630,0,.06,.5))}
 {const t=K.box(1.2,.5,1,0x3a5a6a,3.1,.93,-6.1);t.rotation.y=.2;K.world(t,K.box(1.5,.05,1.2,0x30505e,3.1,1.18,-6.1))}
 for(let i=0;i<9;i++){const l=K.box(i%2?.05:.12,.16,i%2?.12:.05,0x6a6c70,-3.9,4.6-i*.17,-5);K.world(l)}K.world(K.box(.12,.3,.12,0x8a7a3a,-3.9,3,-5),K.tube([[-3.9,2.86,-5],[-3.9,2.7,-5],[-3.76,2.6,-5],[-3.66,2.72,-5]],.045,.03,0x8a8c90,6));
 {const d=K.cyl(.3,.3,.9,0x7a3a28,4.5,.3,-1.3,14);d.rotation.set(Math.PI/2,0,.7);K.world(d);for(const s of [-.42,0,.42]){const b=K.cyl(.32,.32,.05,0x55281e,4.5+Math.sin(-.7)*s*-1,.3,-1.3+Math.cos(.7)*s,14);b.rotation.set(Math.PI/2,0,.7);K.world(b)}}
 {const ty=new T.Mesh(new T.TorusGeometry(.32,.12,8,18),K.M(0x1c1d20));ty.rotation.x=Math.PI/2;ty.position.set(3.7,.12,2.9);ty.castShadow=true;K.world(ty)}
 K.fog(0x0b0f16,40,80)};
S3.groundFor=Object.assign(S3.groundFor||{},{'Makima':'mshrine','Zombie Devil':'zombietown'});
S3.meta=Object.assign(S3.meta||{},{makima_control:{d:.6,len:1.5},makima_bang:{d:.6,len:1.3,k:'big'},makima_chain:{d:.6,len:1.7},makima_dogs:{d:.8,len:1.9},makima_pact:{d:.35,len:1.4,k:'quick'},
 zombie_horde:{d:.75,len:1.7},zombie_bite:{d:.62,len:1.4},zombie_rise:{d:.35,len:1.4,k:'quick'}});
})();
