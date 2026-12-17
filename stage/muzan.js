// Muzan Kibutsuji (Demon Slayer), the Demon King, with the demons that serve under him in the game: the Hand Demon of
// Final Selection (rank 1) and Daki, Upper Moon Six, with her brother Gyutaro inside her (rank 2). Muzan fights in the
// Infinity Castle; the Hand Demon on Mount Fujikasane among the wisteria; Daki in the Entertainment District at night.
// Muzan (anime, Asakusa): pale, red slit-pupilled eyes, curly black hair to the collar, a white fedora with a black band,
// a black three-piece suit, white shirt and a dark red tie. Blood Whip: long thorned whips of his own flesh burst from
// his back and lash. Blood Demon Art: the whips dive into the ground and erupt as thorns under the enemy, poisoning them
// with his blood. Regeneration: his torn flesh knits back. Biwa: Nakime's biwa twangs and the castle's rooms move - the
// floor opens under the enemy and drops them from a door overhead. No text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fr||!S3.dn||!S3.jw||!S3.shn)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;const {REST}=S3.dk;const {person,cap,healGlow}=S3.sai;const {glowBox,slash}=S3.jw;const {runTo,beside}=S3.dn;const {blast}=S3.shn;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
const MSK=0xf4e4dc,MH=0x16141a,SUIT=0x1a1a20,SUIT2=0x26262e,HAT=0xeeeae4,TIE=0x6a1220,WR=0x5a0a14,WR2=0x8a1a24,BONE=0xe8dcc8;

// a flexible chain of segments laid along a quadratic curve each frame (whips, sashes, stretching arms)
const bez=(B,C,T,u,o)=>o.set(0,0,0).addScaledVector(B,(1-u)*(1-u)).addScaledVector(C,2*u*(1-u)).addScaledVector(T,u*u);
function chainG(K,n,mk){const g=K.group(),segs=[];for(let i=0;i<n;i++){const s=mk(i,n);s.castShadow=false;g.add(s);segs.push(s)}g.userData.segs=segs;g.userData.p=K.V();g.userData.q=K.V();return g}
function lay(g,B,C,T,grow=1){const s=g.userData.segs,n=s.length,p=g.userData.p,q=g.userData.q;for(let i=0;i<n;i++){bez(B,C,T,i/n*grow,p);bez(B,C,T,(i+1)/n*grow,q);const m=s[i];m.position.copy(p).lerp(q,.5);m.scale.z=Math.max(.001,p.distanceTo(q)*1.08);m.lookAt(q)}}
// keyframed point track: [[t, () => Vector3], ...] eased between keys
const track=keys=>t=>{if(t<=keys[0][0])return keys[0][1]();for(let i=1;i<keys.length;i++)if(t<=keys[i][0]){const [t0,a]=keys[i-1],[t1,b]=keys[i];return a().lerp(b(),ease(clamp01((t-t0)/(t1-t0))))}return keys[keys.length-1][1]()};
// Muzan's whip: dark red flesh, thicker at the root, bone thorns along it and a hooked bone tip
function whipG(K,n=16){return chainG(K,n,(i,n)=>{const r=.12*(1-i/n*.65);const m=K.box(r,r,1,i%2?WR:WR2,0,0,0);if(i%2===0&&i<n-1){const t=K.box(.025,.11,.025,BONE,0,r*.6,0);t.rotation.x=.6;m.add(t)}if(i===n-1){const h=K.box(.05,.05,.6,BONE,0,0,.3);m.add(h)}return m})}

// lay a chain along a smooth curve through several points (whips that must route round bodies)
function layPts(K,g,pts,grow=1){const u=g.userData;if(!u.cv)u.cv=new K.T.CatmullRomCurve3(pts,false,'centripetal');u.cv.points=pts;const s=u.segs,n=s.length,p=u.p,q=u.q;
 for(let i=0;i<n;i++){u.cv.getPoint(i/n*grow,p);u.cv.getPoint((i+1)/n*grow,q);const m=s[i];m.position.copy(p).lerp(q,.5);m.scale.z=Math.max(.001,p.distanceTo(q)*1.08);m.lookAt(q)}}
// the route of one of Muzan's back whips: out of his back, back and up, then over his shoulder / head (never through
// his torso or head) and on to the tip. Once the tip is in front of him the over-the-shoulder waypoint takes over.
function whipRoute(K,me,f,side,up,sp,B,T){const W1=B.clone().addScaledVector(f,-.4).addScaledVector(up,.35).addScaledVector(side,sp*.3);
 const over=B.clone().addScaledVector(up,1.2+Math.abs(sp)*.05).addScaledVector(f,-.2).addScaledVector(side,sp*.42);
 const k=clamp01((T.clone().sub(me.pos).dot(f)+.1)/.7);const mid=W1.clone().lerp(T,.5).addScaledVector(up,.4);const W2=mid.lerp(over,k);
 return k>.02?[B,W1,W2,T]:[B,W1,T]}
// ---------------- Muzan ----------------
F.muzan={height:1.79,build:K=>{const {g,b}=person(K,{top:SUIT,pants:SUIT,sleeve:SUIT,cuff:SUIT,hand:MSK,skin:MSK,shoe:0x0e0e10,hip:.88,legH:.84,neck:.74,eye:0xd01a2a,eh:.03,brow:MH,browTilt:-.14,mouth:0x8a4a50,mw:.05,bw:.36,bd:.22});
 // white shirt, dark red tie, grey waistcoat, lapels, a pocket square; the jacket hangs below the waist
 b.body.add(K.box(.12,.3,.012,0xf2f0ec,0,.43,.116),K.box(.045,.27,.014,TIE,0,.42,.125),K.box(.05,.04,.016,TIE,0,.55,.126));
 for(const sd of [-1,1]){const l=K.box(.07,.3,.02,SUIT2,sd*.085,.44,.12);l.rotation.z=sd*.25;b.body.add(l);b.body.add(K.box(.17,.16,.24,SUIT,sd*.1,.0,0))}
 b.body.add(K.box(.06,.03,.012,0xd8d4cc,-.12,.47,.124));for(let i=0;i<2;i++)b.body.add(K.box(.025,.025,.012,0x3a3a40,.04,.26-i*.09,.122));
 // his neck, and the white shirt collar standing up round it under the jacket's collar (joins the head to the body)
 b.body.add(K.box(.11,.2,.1,MSK,0,.7,-.005),K.box(.15,.07,.135,0xf2f0ec,0,.635,-.005),K.box(.19,.05,.17,SUIT,0,.6,-.01));
 for(const sd of [-1,1]){const c=K.box(.05,.06,.012,0xf2f0ec,sd*.03,.62,.075);c.rotation.z=sd*.5;b.body.add(c)}
 // a white fedora with a black band and a pinched crown
 const H=K.group();H.add(K.box(.48,.02,.44,HAT,0,.31,0),K.box(.31,.15,.28,HAT,0,.385,-.01),K.box(.315,.045,.285,0x141418,0,.33,-.01),K.box(.08,.02,.24,0xd8d4ce,0,.465,-.01));H.rotation.x=-.08;b.head.add(H);b.hat=H;
 // curly black hair showing under the hat, falling to the collar in loose curls
 for(const sd of [-1,1])for(let i=0;i<4;i++){const z=.08-i*.07;b.head.add(strand(K,MH,[[sd*.14,.27,z],[sd*.165,.16,z-.01],[sd*.15+sd*.02*Math.sin(i),.06,z+.01],[sd*.17,-.04,z-.02]],.035,.014))}
 for(let i=0;i<5;i++){const x=-.1+i*.05;b.head.add(strand(K,MH,[[x,.27,-.13],[x*1.1,.14,-.16],[x*1.2+.02,.02,-.15],[x,-.06,-.17]],.04,.015))}
 for(let i=0;i<3;i++){const x=-.07+i*.06;b.head.add(strand(K,MH,[[x,.3,.1],[x+.02,.26,.145],[x-.01,.22,.148]],.025,.01))}
 g.userData.b=b;return g}};
const MREST={aR:-.05,aL:-.05,look:-.05};

// Blood Whip (the card: Muzan in the burning castle, a fan of thorned red whips bursting from his back): five whips tear
// out of his back, rear up behind him, then lash over his shoulders one after another - through the enemy and past -
// and draw back into him
MV.blood_whip=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x),up=K.V(0,1,0);hold(K,me,1.6);
 swing(K,me,[[0,REST],[.25,{lean:-.08,look:-.15,aR:-.3,aRz:.45,aL:-.3,aLz:-.45,twist:.1}],[.5,{lean:.12,look:.05,aR:-.9,aRz:-.25,aRf:-.3,twist:-.18},'out'],[1.15,{lean:.05,aR:-.4}],[1.45,REST]],{hold:.05,rate:22});
 const N=5;for(let i=0;i<N;i++){const sp=i-(N-1)/2,hitT=.48+i*.07;let tg=null;const g=whipG(K,16);
  const base=()=>K.chest(me).addScaledVector(f,-.15).addScaledVector(side,sp*.05).add(K.V(0,.08,0));
  const rise=()=>base().addScaledVector(up,1.5+Math.abs(sp)*.2).addScaledVector(f,-1.0).addScaledVector(side,sp*.85);
  const hit=()=>(tg||(tg=K.chest(foe).addScaledVector(f,-.22).add(K.V(0,(Math.random()-.5)*.5,0)).addScaledVector(side,sp*.06))).clone();
  // after striking the front of the body the lash rips on past the enemy's SIDE (round them, not through them)
  const sd=sp===0?(i%2?1:-1):Math.sign(sp),past=()=>K.chest(foe).addScaledVector(side,sd*1.0).addScaledVector(f,.15).add(K.V(0,-.35,0));
  const high=()=>base().addScaledVector(up,1.7).addScaledVector(f,.6).addScaledVector(side,sp*.6);
  const tip=track([[0,base],[.34,rise],[hitT,hit],[hitT+.12,past],[1.0,past],[1.16,high],[1.34,rise],[1.5,base]]);
  K.at(.06,()=>{if(me.o!==o0)return;g.visible=false;K.add(g,(e)=>{if(me.o!==o0)return false;const t=e.t+.06;const B=base(),T=tip(t);T.y+=t<hitT?.12*Math.sin(t*9+i):0;layPts(K,g,whipRoute(K,me,f,side,up,sp,B,T),t<.3?Math.max(.05,t/.3):1);g.visible=true;return t<1.5})});
  K.at(hitT,()=>{const p=hit();slash(K,p,f,(sp*.5)+(i%2?.8:-.8),0xff5a6a,1.6,.26,.08);spray(K,p,0x8a0a18,.8);K.knock(foe,i===N-1?1.4:.3,i===N-1?.35:.05,i===N-1?.3:0);K.impact(i===N-1?.16:.06,i===N-1?3:1.6)})}
 return .48};

// Blood Demon Art (the card: Muzan's whips in a storm of fire): three whips arch over and plunge into the floor in front
// of him; a crack runs under the floor to the enemy, then a ring of bone-and-flesh thorns erupts round them, stabbing
// inward, and his poisoned blood bubbles on them before the thorns sink back
MV.blood_art=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x),up=K.V(0,1,0);hold(K,me,2.0);
 swing(K,me,[[0,REST],[.3,{aR:-1.5,aRz:.2,aRf:-.4,look:-.1,lean:-.05}],[.55,{aR:-.9,aRz:-.1,aRf:-.1,lean:.15,crouch:.12,look:.1},'out'],[1.5,{aR:-.8,lean:.1,crouch:.1}],[1.85,REST]],{hold:.05,rate:22});
 const spot=me.pos.clone().addScaledVector(f,1.2).setY(-.25);
 for(let i=0;i<3;i++){const sp=i-1,g=whipG(K,14);const base=()=>K.chest(me).addScaledVector(f,-.3).addScaledVector(side,sp*.06);
  const rise=()=>base().addScaledVector(up,1.55).addScaledVector(f,-.15).addScaledVector(side,sp*.6);const dive=()=>spot.clone().addScaledVector(side,sp*.35);
  const back=()=>base().addScaledVector(up,1.3).addScaledVector(f,-.5).addScaledVector(side,sp*.6);const tip=track([[0,base],[.22,back],[.38,rise],[.55,dive],[1.4,dive],[1.58,rise],[1.72,back],[1.86,base]]);
  K.at(.05,()=>{if(me.o!==o0)return;g.visible=false;K.add(g,(e)=>{if(me.o!==o0)return false;const t=e.t+.05;const B=base(),T=tip(t);layPts(K,g,whipRoute(K,me,f,side,up,sp,B,T),t<.28?Math.max(.05,t/.28):1);g.visible=true;return t<1.88})})}
 K.at(.56,()=>{K.impact(.08,2);for(let i=0;i<6;i++)K.dust(spot.clone().setY(0).add(K.V((Math.random()-.5)*.8,0,(Math.random()-.5)*.8)),2,.35,0x3a2a24,1.1)});
 // the crack running under the floor to the enemy, glowing dark red
 const a=spot.clone().setY(.02),b=foe.pos.clone().setY(.02);for(let i=0;i<8;i++)K.at(.6+i*.045,()=>{const p=a.clone().lerp(b,(i+1)/8);const c=K.box(.5,.014,.08,0x1a0608,0,0,0);c.castShadow=false;c.position.copy(p).setY(.024);c.rotation.y=Math.atan2(f.x,f.z)+Math.PI/2+(Math.random()-.5)*.6;K.add(c,(e)=>e.t<1.6);const gl=glowBox(K,.4,.02,.05,0xc8202a,0,0,0,.8);gl.position.copy(c.position).setY(.04);gl.rotation.y=c.rotation.y;K.add(gl,(e)=>{gl.material.opacity=.8*(1-e.t/.6);return e.t<.6})});
 // the thorns: long four-sided spikes of flesh tipped with bone, bursting up round the enemy and stabbing inward
 K.at(.98,()=>{const c=foe.pos.clone(),tc=K.chest(foe);const sp=[];for(let i=0;i<13;i++){const ang=i/13*6.28+Math.random()*.3,r=i<10?.8+Math.random()*.3:.3;const g=K.group();const m=new K.T.Mesh(new K.T.ConeGeometry(.2,2.3,4),K.M(i%2?WR:WR2));m.position.y=1.15;const tipB=new K.T.Mesh(new K.T.ConeGeometry(.08,.45,4),K.M(BONE));tipB.position.y=2.4;g.add(m,tipB);g.traverse(o=>{if(o.isMesh)o.castShadow=false});
   const p0=c.clone().add(K.V(Math.cos(ang)*r,0,Math.sin(ang)*r));g.position.copy(p0).setY(-2.5);const dir=tc.clone().add(K.V(0,.6,0)).sub(p0).normalize();g.quaternion.setFromUnitVectors(up,dir.lerp(up,.8).normalize());sp.push(g);
   K.add(g,(e)=>{const k=e.t<.12?ease(e.t/.12):e.t<.55?1:1-ease(clamp01((e.t-.55)/.3));g.position.y=-2.5+2.5*k;return e.t<.86})}
  K.impact(.22,3.6);K.knock(foe,.4,.8,.2);for(let i=0;i<10;i++)spray(K,tc,0x8a0a18,1);K.ring(c.clone().setY(.05),0x8a1a24,.6,.3,1.4);
  for(let i=0;i<10;i++)K.at(.1+i*.09,()=>{const s=glowBox(K,.08,.08,.08,i%2?0x9a3ac8:0x6a1a8a,0,0,0,.85);s.position.copy(K.chest(foe)).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.7,(Math.random()-.5)*.5));K.add(s,(e)=>{s.position.y+=.008;s.scale.setScalar(1+e.t*2.5);s.material.opacity=.85*(1-e.t/.5);return e.t<.5})})});
 return 1.0};

// Regeneration (the card: Muzan's face half rebuilt, raw red flesh and bared skull): he reels, torn; scraps of red flesh
// fly back in to him from all round, raw red flesh spreads over his face and shrinks away as the skin closes over it
MV.muzan_regen=(K,me)=>{const o0=me.o;hold(K,me,1.3);
 swing(K,me,[[0,REST],[.15,{lean:-.22,look:.25,crouch:.15,aR:.3,aRz:.4,aL:.3,aLz:-.4}],[.75,{lean:-.1,look:.1,crouch:.08}],[1.1,MREST]],{hold:.05,rate:20});
 for(let i=0;i<16;i++)K.at(.05+i*.03,()=>{if(me.o!==o0)return;const a=Math.random()*6.28,r=1+Math.random()*.7;const s=K.box(.17+Math.random()*.1,.13,.16,i%3?0x9a1a24:0xc8384a,0,0,0);s.castShadow=false;const p0=me.pos.clone().add(K.V(Math.cos(a)*r,.3+Math.random()*1.4,Math.sin(a)*r));s.position.copy(p0);K.add(s,(e)=>{const k=ease(clamp01(e.t/.35));s.position.lerpVectors(p0,K.chest(me),k);s.rotation.x+=.2;s.scale.setScalar(1-k*.6);return e.t<.35})});
 K.at(.1,()=>{if(me.o!==o0)return;const h=me.b.head;const fl=K.group();const m=K.box(.31,.32,.29,0xc8283a,0,.15,0);m.material=m.material.clone();fl.add(m,K.box(.16,.05,.03,BONE,0,.07,.135),K.box(.05,.05,.03,0x1a0a0a,.065,.16,.135),K.box(.05,.05,.03,0x1a0a0a,-.065,.16,.135));h.add(fl);
  K.add(K.group(),(e)=>{const k=clamp01((e.t-.25)/.6);fl.scale.set(1,1-k,1);fl.position.y=-k*.0;if(e.t>=.86||me.o!==o0){h.remove(fl);return false}return true})});
 healGlow(K,me,0xd83a4a,.2,.9);K.at(.2,()=>{if(me.o===o0)K.aura(me,.7,.3,0x8a1a24,0xff8a8a)});return .35};

// Nakime: the biwa player of the Infinity Castle - long black hair hanging over her face with one great eye showing in
// the middle, a dark purple kimono, kneeling with the biwa upright on her lap
function nakimeBuild(K){const g=K.group(),body=K.group(),KIM=0x3a2a4a,KIM2=0x2a1e38,HB=0x121016,SKN=0xf0e2dc;g.add(body);
 body.add(K.box(.5,.22,.55,KIM,0,.11,0),K.box(.38,.45,.26,KIM,0,.45,-.04),K.box(.4,.05,.28,KIM2,0,.3,-.04));
 const hd=K.group();hd.position.set(0,.8,-.03);body.add(hd);hd.add(K.box(.22,.24,.21,SKN,0,0,0),K.box(.26,.06,.25,HB,0,.13,-.01),K.box(.06,.08,.02,0xfafafa,0,.04,.106),K.box(.03,.06,.022,0x9a2a2a,0,.04,.11));
 for(let i=0;i<9;i++){const x=-.12+i*.03;if(Math.abs(x)<.04)continue;hd.add(strand(K,HB,[[x,.12,.12],[x*1.1,-.05,.14],[x*1.05,-.35,.1]],.03,.012))}for(let i=0;i<7;i++){const x=-.12+i*.04;hd.add(strand(K,HB,[[x,.12,-.1],[x*1.1,-.1,-.15],[x,-.5,-.14]],.035,.015))}
 // the biwa: a pear-shaped wooden body, a short neck bent back at the pegs, upright on her lap
 const bw=K.group();bw.position.set(-.05,.42,.2);bw.rotation.z=.25;body.add(bw);bw.add(K.box(.22,.32,.06,0x8a5a2a,0,0,0),K.box(.16,.1,.062,0x7a4a22,0,-.17,0),K.box(.05,.34,.04,0x5a3a1a,0,.32,0),K.box(.08,.06,.05,0x4a2a12,0,.5,-.03),K.box(.012,.62,.065,0xe8e0c8,0,.15,.005));
 const arm=K.group();arm.position.set(.16,.62,0);body.add(arm);arm.add(K.box(.09,.28,.09,KIM,0,-.12,.04),K.box(.06,.06,.06,SKN,0,-.27,.08),K.box(.1,.03,.06,0xd8c8a0,-.03,-.3,.12));g.userData={arm,body,bw};
 g.traverse(m=>{if(m.isMesh)m.castShadow=true});return g}
// a pair of the castle's sliding doors: lit paper panels in a dark lattice frame
function doorsG(K,w=1.8,h=2){const g=K.group(),L=K.group(),R=K.group();g.add(L,R);for(const [P,sd] of [[L,-1],[R,1]]){P.add(K.box(w/2,h,.06,0x3a1e12,sd*w/4,h/2,0),K.box(w/2-.12,h-.14,.065,0xf0dca8,sd*w/4,h/2,0));for(let i=1;i<4;i++)P.add(K.box(w/2-.12,.025,.07,0x3a1e12,sd*w/4,i*h/4,0));P.add(K.box(.025,h-.14,.07,0x3a1e12,sd*w/4,h/2,0))}g.userData={L,R,w};g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}

// Biwa (the card: Nakime kneeling with her biwa in a lantern-lit room): a pair of sliding doors opens beside Muzan on
// Nakime at her biwa; she strikes it - the floor under the enemy swings open and they drop into the dark - she strikes
// again - doors overhead slide open and the enemy falls out of them onto the floor; then her doors close on her
MV.biwa=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.9);
 swing(K,me,[[0,REST],[.3,{aR:-.6,aRz:.3,aRf:-1.6,look:-.1}],[1.5,{aR:-.6,aRz:.3,aRf:-1.6,look:-.05}],[1.8,MREST]],{hold:.05,rate:18});
 const spot=beside(K,me,foe,1.15),face=Math.atan2(foe.pos.x-spot.x,foe.pos.z-spot.z);const nk=nakimeBuild(K),dr=doorsG(K,1.4,1.6);nk.position.copy(spot);nk.rotation.y=face;dr.position.copy(spot).addScaledVector(K.V(Math.sin(face),0,Math.cos(face)),-.35);dr.rotation.y=face;nk.visible=false;
 const {arm,bw}=nk.userData;const strum=t=>Math.max(0,1-Math.abs(t)/.12);
 K.add(dr,(e)=>{const o=e.t<.25?ease(e.t/.25):e.t<1.5?1:1-ease(clamp01((e.t-1.5)/.25));dr.userData.L.position.x=-o*.7;dr.userData.R.position.x=o*.7;nk.visible=e.t>.08&&e.t<1.72;return e.t<1.8});
 K.add(nk,(e)=>{arm.rotation.x=-.4+strum(e.t-.35)*1.1+strum(e.t-.8)*1.1;bw.rotation.x=strum(e.t-.35)*.08+strum(e.t-.8)*.08;return e.t<1.8});
 for(const t of [.35,.8])K.at(t,()=>{const p=spot.clone().add(K.V(0,.5,0));K.ring(p,0xd8b0e8,.5,.3,1.2);K.impact(.05,1.2)});
 // the floor swings open under the enemy (two tatami flaps over a black pit) and they drop into it
 const c=foe.pos.clone(),fo=foe.o;const pit=K.box(1.5,.012,1.5,0x050304,0,0,0);pit.castShadow=false;pit.position.copy(c).setY(.016);pit.visible=false;
 const fl=[];for(const sd of [-1,1]){const hg=K.group();hg.position.copy(c).add(K.V(sd*.75,.02,0));const m=K.box(.75,.04,1.5,0xc8b070,-sd*.375,0,0);m.add(K.box(.04,.045,1.5,0x2a3a1a,-sd*.355,0,0));hg.add(m);hg.visible=false;fl.push([hg,sd])}
 K.at(.36,()=>{pit.visible=true;K.add(pit,(e)=>e.t<.62);fl.forEach(([hg,sd])=>{hg.visible=true;K.add(hg,(e)=>{const o=e.t<.15?ease(e.t/.15):e.t<.45?1:1-ease(clamp01((e.t-.45)/.15));hg.rotation.z=sd*o*1.5;return e.t<.62})})});
 let off=0;K.at(.4,()=>{const t0=K.now();K.flag(foe,'hold',1.2);K.add(K.group(),(e)=>{if(foe.o!==fo)return false;const t=e.t;if(t<.3)off=-4.9*t*t*3;else if(t<.45)off=-6;else{const u=t-.45;off=Math.max(0,3.8-42*u*u)}if(t<.45&&t>.3)fo.visible=false;else fo.visible=true;fo.position.y+=off;if(t>=.75){fo.visible=true;return false}return true})});
 // the doors overhead slide open and drop the enemy out of them
 const top=doorsG(K,1.6,1.6);top.rotation.x=Math.PI/2;top.position.copy(c).setY(5.3);top.position.z-=.8;
 K.at(.8,()=>K.add(top,(e)=>{const o=e.t<.1?ease(e.t/.1):e.t<.5?1:1-ease(clamp01((e.t-.5)/.2));top.userData.L.position.x=-o*.8;top.userData.R.position.x=o*.8;top.visible=true;return e.t<.75}));
 K.at(1.15,()=>{K.impact(.2,3.2);K.knock(foe,.6,.15,.1);for(let i=0;i<8;i++)K.dust(foe.pos.clone().add(K.V((Math.random()-.5)*1.2,0,(Math.random()-.5)*1.2)),2,.35,0x6a5a40,1.2);K.ring(foe.pos.clone().setY(.05),0xd8c8a0,.6,.3,1.4)});
 return 1.15};

// ---------------- the Hand Demon ----------------
// the card: a hulking demon the dull green of moss, its body wrapped round and round in its own arms - arms clasped over
// its chest, round its neck and over its face, with only its yellow eyes glaring out between the fingers
const HG=0x7a8a62,HG2=0x62724e,HG3=0x8e9c74;
function handG(K,col=HG,s=1){const g=K.group();g.add(K.box(.16*s,.06*s,.18*s,col,0,0,.05*s));for(let i=0;i<4;i++){const fi=K.box(.032*s,.04*s,.15*s,col,(-.06+i*.04)*s,-.005*s,.2*s);fi.rotation.x=.35;g.add(fi);const tip=K.box(.03*s,.035*s,.07*s,HG2,0,-.03*s,.07*s);tip.rotation.x=.6;fi.add(tip)}const th=K.box(.035*s,.04*s,.12*s,col,.1*s,0,.08*s);th.rotation.y=-.6;g.add(th);return g}
F.handdemon={height:3.2,build:K=>{const {g,b}=person(K,{top:HG,pants:HG2,sleeve:HG,cuff:HG,hand:HG,skin:HG,shoe:HG2,hip:.7,legH:.66,neck:.62,eye:0xf0d020,eh:.04,brow:0x3a4a2a,browTilt:-.25,mouth:0x2a1a14,mw:.12,bw:.6,bd:.44});
 b.body.add(K.box(.68,.52,.48,HG,0,.38,0),K.box(.52,.3,.42,HG3,0,.08,.03));for(const sd of [-1,1])b.body.add(K.box(.3,.36,.3,HG,sd*.34,.6,-.02));
 for(const a of [b.aL,b.aR])a.add(K.box(.2,.4,.2,HG,0,-.15,0));for(const fa of [b.aLf,b.aRf]){fa.add(K.box(.18,.46,.18,HG,0,-.2,0));const h=handG(K,HG,1.4);h.position.set(0,-.5,0);h.rotation.x=-1.5;fa.add(h)}
 for(const l of [b.lL,b.lR])l.add(K.box(.24,.5,.24,HG2,0,-.25,0));
 // arms wrapped round its body: over the belly, across the chest, round the neck, each ending in a clutching hand
 const wrap=(pts,r,hp,hr)=>{b.body.add(strand(K,HG3,pts,r,r*.75));const h=handG(K,HG,1.1);h.position.set(...hp);h.rotation.set(...hr);b.body.add(h)};
 wrap([[-.36,.2,-.1],[-.3,.22,.24],[0,.18,.27],[.24,.24,.25]],.07,[.3,.26,.24],[0,1.4,0]);wrap([[.38,.5,-.1],[.3,.45,.25],[0,.5,.27],[-.24,.46,.25]],.07,[-.3,.45,.22],[0,-1.4,0]);
 wrap([[-.32,.62,-.05],[-.2,.72,.2],[.1,.74,.18],[.2,.7,.05]],.06,[.2,.72,.02],[0,2.2,0]);wrap([[.35,.1,-.15],[.34,-.05,.2],[.05,-.04,.28],[-.2,.02,.24]],.065,[-.24,.03,.2],[0,-1.4,.2]);
 for(let i=0;i<3;i++)b.body.add(strand(K,HG2,[[-.3+i*.3,.6,-.24],[-.25+i*.3,.3,-.3],[-.3+i*.3,.0,-.27]],.06,.05));
 // the head: heavy brow, hands clasped over the face, the eyes showing between the fingers
 b.head.scale.set(1.25,1.15,1.2);for(const sd of [-1,1]){const h=handG(K,HG3,.95);h.position.set(sd*.07,.06,.15);h.rotation.set(-.1,0,sd*1.4);b.head.add(h)}const h3=handG(K,HG,.9);h3.position.set(0,.26,.09);h3.rotation.set(.9,0,0);b.head.add(h3);
 for(const sd of [-1,1])b.head.add(K.box(.06,.012,.012,0x1a1a0a,sd*.065,.165,.141));
 g.scale.setScalar(1.75);g.userData.b=b;return g}};
const HREST={lean:.22,crouch:.1,look:-.1,aR:.15,aL:.15};
// a long arm grown out of its body: green, banded, thinner toward a large clawed hand
function armG(K,n=14){const g=chainG(K,n,(i,n)=>{const r=.16*(1-i/n*.45);const m=K.box(r,r,1,i%3===1?HG2:HG,0,0,0);return m});const h=handG(K,HG,2.2);h.castShadow=false;g.add(h);g.userData.hand=h;return g}
function layArmPts(K,g,pts,grow){layPts(K,g,pts,grow);const u=g.userData,h=u.hand;u.cv.getPoint(grow,u.q);u.cv.getPoint(Math.max(0,grow-.03),u.p);h.position.copy(u.q);h.lookAt(u.q.clone().multiplyScalar(2).sub(u.p))}
function layArm(g,B,C,T,grow){lay(g,B,C,T,grow);const s=g.userData.segs,last=s[s.length-1],h=g.userData.hand;bez(B,C,T,grow,g.userData.q);h.position.copy(g.userData.q);bez(B,C,T,Math.max(0,grow-.04),g.userData.p);h.lookAt(g.userData.p.clone().multiplyScalar(-1).add(g.userData.q).add(g.userData.q))}

// Grabbing Hands (the card: the Hand Demon's arms closing round a boy's body): arms stretch out of its body along the
// ground, snake up to the enemy and close round them from both sides; it hauls them in toward itself and squeezes
MV.hand_grab=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,1.6);
 swing(K,me,[[0,REST],[.25,{lean:.2,crouch:.2,look:.1,aR:-1.4,aRz:.4,aL:-1.4,aLz:-.4}],[.9,{lean:.2,crouch:.2,aR:-1.1,aL:-1.1}],[1.15,{lean:.1,look:-.2,aR:-.6,aL:-.6}],[1.5,REST]],{hold:.05,rate:20});
 let tg=null;const T0=()=>tg||(tg=K.chest(foe).clone());
 for(let i=0;i<4;i++){const sd=i%2?1:-1,hi=i<2?.15:-.2;const g=armG(K,14);
  const base=()=>K.chest(me).addScaledVector(f,.35).addScaledVector(side,sd*.35).add(K.V(0,hi-.3,0));
  const grip=()=>T0().clone().addScaledVector(side,sd*.28).add(K.V(0,hi,0));const out=()=>grip().addScaledVector(side,sd*.9).addScaledVector(f,-.4).setY(.4);
  const pull=()=>grip().addScaledVector(f,-.6);const tip=track([[0,base],[.25,out],[.48,grip],[.75,grip],[1.0,pull],[1.4,base]]);
  K.at(.1+i*.02,()=>{if(me.o!==o0)return;K.add(g,(e)=>{if(me.o!==o0)return false;const t=e.t+.1;const B=base(),T=tip(t);const C=B.clone().lerp(T,.5).setY(Math.max(.25,(B.y+T.y)*.25));layArm(g,B,C,T,t<.25?Math.max(.05,t/.25):1);
   const h=g.userData.hand;h.lookAt(T.clone().addScaledVector(side,-sd));h.rotateZ(sd*Math.PI/2);return t<1.42})})}
 K.at(.5,()=>{K.impact(.12,2.4);K.flag(foe,'hold',.6);K.pose(foe,{aR:.3,aRz:.2,aL:.3,aLz:-.2,crouch:.1},.6)});
 K.at(.78,()=>{const o=foe.o;K.add(K.group(),(e,dt)=>{if(foe.o!==o)return false;foe.pos.addScaledVector(f,-1.6*dt);return e.t<.25})});
 K.at(1.0,()=>{K.impact(.14,2.6);K.knock(foe,.9,.2,.2);K.ring(K.chest(foe),0xd8e0c0,.5,.25,1)});return .5};

// Crushing Grip (the card: the Hand Demon's many hands closing round a struggling body): six arms shoot out and coil
// round the enemy from feet to chest, the coils winding tighter and tighter until something cracks
MV.hand_crush=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,1.9);
 swing(K,me,[[0,REST],[.25,{lean:.2,crouch:.25,aR:-1.5,aRz:.2,aL:-1.5,aLz:-.2,look:.15}],[.8,{lean:.2,crouch:.3,aR:-1.3,aRz:-.3,aL:-1.3,aLz:.3,look:-.1}],[1.4,{lean:.2,crouch:.3,aR:-1.3,aRz:-.4,aL:-1.3,aLz:.4}],[1.75,REST]],{hold:.05,rate:20});
 // each arm reaches over to the near side of the enemy, then coils round the OUTSIDE of their body (radius clear of
 // their torso and arms), the hand at the end gripping flat along the surface, palm in - never through them
 for(let i=0;i<6;i++){const g=armG(K,18),sg=i%2?1:-1,hy=.3+i*.2,wrap=1.5+(i%3)*.45;
  const base=()=>K.chest(me).addScaledVector(f,.35).addScaledVector(side,(i%3-1)*.35).add(K.V(0,-.2+(i%2)*.3,0));
  K.at(.2+i*.04,()=>{if(me.o!==o0)return;K.add(g,(e)=>{if(me.o!==o0)return false;const t=e.t;const c=foe.pos.clone();
   const a0=Math.atan2(me.pos.z-c.z,me.pos.x-c.x),sq=t>.6&&t<1.25?Math.sin(t*30)*.015:0,R=(t<.3?.75:Math.max(.47,.75-(t-.3)*.8))-sq;
   const out=t>1.25?ease(clamp01((t-1.25)/.3)):0,w=wrap*(t<.3?0:ease(clamp01((t-.3)/.35)))*(1-out);
   const P=(k,r)=>c.clone().add(K.V(Math.cos(a0+sg*w*k)*r,hy+k*.08*sg,Math.sin(a0+sg*w*k)*r));
   const B=base(),C=B.clone().lerp(P(0,R+.3),.5).add(K.V(0,.5,0));let pts;
   if(t<.3){const T=B.clone().lerp(P(0,R),ease(t/.3));pts=[B,B.clone().lerp(T,.5).add(K.V(0,.4,0)),T]}
   else{pts=[B,C,P(0,R+.08)];if(w>.05)for(let k=1;k<=4;k++)pts.push(P(k/4,R))}
   if(out>0){const T=pts[pts.length-1].lerp(base(),out)}
   layArmPts(K,g,pts,t<.25?Math.max(.05,t/.25):1);return t<1.55})})}
 K.at(.55,()=>{K.flag(foe,'hold',1.0);K.pose(foe,{aR:.1,aRz:.25,aL:.1,aLz:-.25,crouch:.05,look:.3},1.0)});
 for(const [t,s] of [[.8,1.6],[1.0,2],[1.22,3]])K.at(t,()=>{K.impact(.1,s);K.ring(K.chest(foe),0xf0f0e0,.4,.2,.9);if(s>2){K.knock(foe,1.2,.4,.3);for(let i=0;i<6;i++)spray(K,K.chest(foe),0x8a1a2a,.9)}});
 return .8};

// Regeneration (the card: a demon's torn arm growing back): a stump on its shoulder writhes; a new arm grows out of it
// segment by segment, flexes its fingers, and folds back round its body with the others
MV.demon_regen=(K,me)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,1.3);
 swing(K,me,[[0,REST],[.2,{lean:.05,look:.3,crouch:.15,aR:-.6,aRz:.6}],[.9,{lean:.1,look:.1,aR:-.3,aRz:.3}],[1.2,REST]],{hold:.05,rate:20});
 const g=armG(K,12);const base=()=>K.chest(me).addScaledVector(side,.75).add(K.V(0,.5,0));
 K.at(.1,()=>{if(me.o!==o0)return;K.add(g,(e)=>{if(me.o!==o0)return false;const t=e.t;const B=base(),T=B.clone().addScaledVector(side,1.4).add(K.V(0,.9+Math.sin(t*6)*.15,0)).addScaledVector(f,.3*Math.sin(t*4));const C=B.clone().lerp(T,.5).add(K.V(0,.5,0));
   const grow=t<.6?Math.max(.03,ease(t/.6)):t>.95?Math.max(.03,1-ease(clamp01((t-.95)/.2))):1;layArm(g,B,C,T,grow);return t<1.15})});
 healGlow(K,me,0xb8d890,.15,.9);K.at(.2,()=>{if(me.o===o0)K.aura(me,.7,.25,0x6a7a4a,0xd8f0a0)});return .35};

// ---------------- Daki and Gyutaro ----------------
// the card: Daki, Upper Moon Six - pale, a towering black up-do stuck with gold hairpins, long black hair hanging to her
// knees, golden eyes, pink flower marks on her face; a short black-and-pink kimono top and her patterned obi sashes,
// pink with black and gold markings, floating out behind her
const DSK=0xf6e6e2,DPK=0xe86aa8,DPK2=0xb04a88,DOB=0xc860b0,DOB2=0x7a3a8a,DHB=0x141018,GLD=0xe0b040;
F.daki={height:1.72,build:K=>{const {g,b}=person(K,{top:0x1a1418,pants:0x1a1418,sleeve:DSK,cuff:DSK,hand:DSK,skin:DSK,shoe:0x1a1418,hip:.86,legH:.82,neck:.72,eye:0xe8b030,eh:.034,brow:DHB,browTilt:-.18,mouth:0xc02040,mw:.05,bw:.32,bd:.2});
 b.body.add(K.box(.34,.24,.22,DPK,0,.46,0),K.box(.36,.08,.23,0x1a1418,0,.32,0),K.box(.3,.06,.235,GLD,0,.33,.0),K.box(.4,.18,.26,DPK2,0,.12,0));for(const sd of [-1,1]){const c=K.box(.06,.26,.02,0x1a1418,sd*.07,.46,.116);c.rotation.z=sd*.35;b.body.add(c)}
 // flower marks on the left of her face, red under-eye lines
 b.head.add(K.box(.04,.04,.012,DPK,.1,.05,.141),K.box(.025,.025,.013,DPK2,.12,.08,.142),K.box(.03,.012,.012,0xc02040,.065,.14,.142),K.box(.03,.012,.012,0xc02040,-.065,.14,.142));
 // the up-do: a tall layered mass of black hair, gold hairpins fanning out of it, and hair hanging to her knees behind
 const H=K.group(cap(K,DHB,1.06,.24));H.add(K.box(.3,.16,.22,DHB,0,.42,-.04),K.box(.22,.12,.18,DHB,0,.53,-.05),K.box(.4,.1,.14,DHB,0,.4,-.08));
 for(let i=0;i<8;i++){const a=-1.1+i/7*2.2;const p=K.box(.018,.3,.018,GLD,Math.sin(a)*.18,.52+Math.cos(a)*.08,-.05);p.rotation.z=-a*.8;H.add(p);H.add(K.box(.04,.04,.04,i%2?DPK:0xd82a3a,Math.sin(a)*.3,.62+Math.cos(a)*.12,-.05))}
 for(let i=0;i<10;i++){const a=-1.5+i/9*3;H.add(strand(K,DHB,[[Math.sin(a)*.14,.28,-Math.cos(a)*.12],[Math.sin(a)*.19,.0,-Math.cos(a)*.18],[Math.sin(a)*.2,-.5,-Math.cos(a)*.2],[Math.sin(a)*.18,-1.0,-Math.cos(a)*.2]],.05,.02))}
 for(const sd of [-1,1])H.add(strand(K,DHB,[[sd*.13,.25,.08],[sd*.16,.05,.1],[sd*.15,-.2,.08]],.03,.012));b.hair=H;b.head.add(H);
 // her obi sashes, curling out behind her
 const O=K.group();O.position.set(0,.3,-.12);b.body.add(O);for(let k=0;k<3;k++){const sd=k-1;const pts=[[sd*.1,0,0],[sd*.4,.2,-.3],[sd*.7,.6,-.4],[sd*.75,1.0,-.2]];const s=sashG(K,10);const v=pts.map(p=>K.V(...p));lay(s,v[0],v[1].clone().lerp(v[2],.5),v[3],1);O.add(s)}b.obi=O;
 g.userData.b=b;return g}};
// an obi sash: wide, flat, pink with dark bars and gold flecks along it
function sashG(K,n=14,w=.24){return chainG(K,n,(i,n)=>{const m=K.box(w,.018,1,i%2?DOB:DPK,0,0,0);if(i%2)m.add(K.box(w*.55,.02,.3,DOB2,0,0,0));if(i%3===0)m.add(K.box(.04,.021,.08,GLD,w*.3,0,.2));return m})}
// Gyutaro: gaunt and hunched, dark-spotted skin over his ribs, a shock of green-black hair, a blood sickle in each hand
// Gyutaro (anime): gaunt and starved-thin, ribs and hip bones showing, hunched forward with a long neck; ashen skin
// blotched all over with dark spots; a narrow gaunt face, sunken cheeks, dark rings under yellow eyes, a jagged grin;
// a wild shock of spiky black hair going green at the tips; bare-chested, baggy dark green trousers bound with a pale
// sash, bare feet; long bony arms with clawed hands gripping his blood sickles
function gyutaroBuild(K){const g=K.group(),SKG=0xc8c0b4,SKD=0xa89c90,SP=0x3a2a24,PNT=0x26302a,PNT2=0x1c241f,HB=0x121614,HG=0x2e7a3a,EYE=0xe0d040;
 const spots=(par,list)=>{for(const [x,y,z,w,h] of list)par.add(K.box(w||.035,h||.03,.012,SP,x,y,z))};
 // legs: baggy trousers, knees bent and splayed in his crouching stance, bare spotted feet
 for(const sd of [-1,1]){const th=K.group();th.position.set(sd*.1,.9,0);th.rotation.set(-.35,0,sd*.12);g.add(th);th.add(K.box(.17,.48,.19,PNT,0,-.22,0),K.box(.172,.06,.192,PNT2,0,-.08,0));
  const sh=K.group();sh.position.set(0,-.45,0);sh.rotation.x=.55;th.add(sh);sh.add(K.box(.16,.42,.17,PNT,0,-.2,0),K.box(.1,.05,.1,SKG,0,-.43,0));
  const ft=K.group();ft.position.set(0,-.45,0);ft.rotation.x=-.2;sh.add(ft);ft.add(K.box(.1,.06,.22,SKG,0,-.02,.06));for(let i=0;i<4;i++)ft.add(K.box(.02,.025,.04,SKD,-.03+i*.02,-.03,.18));spots(ft,[[.02,.012,.0,.025,.02]])}
 const body=K.group();body.position.y=.95;g.add(body);
 // the sash binding his trousers, knotted at the front
 body.add(K.box(.28,.1,.19,0xd0ccc0,0,-.02,0),K.box(.08,.08,.05,0xd0ccc0,.05,-.04,.1),K.box(.04,.14,.02,0xc0bcb0,.07,-.12,.11),K.box(.3,.16,.2,PNT,0,-.12,0));
 // a thin torso, narrow waist, rib bands along each side, collar bones, sunken belly and a bony spine
 body.add(K.box(.22,.22,.13,SKG,0,.12,0),K.box(.27,.24,.15,SKG,0,.34,0),K.box(.09,.06,.06,SKG,0,.49,0));
 for(const sd of [-1,1]){for(let i=0;i<4;i++)body.add(K.box(.07,.012,.012,SKD,sd*.07,.27+i*.045,.081));body.add(K.box(.1,.02,.02,SKD,sd*.07,.45,.07));for(let i=0;i<3;i++)body.add(K.box(.012,.012,.1,SKD,sd*.141,.28+i*.05,0))}
 body.add(K.box(.08,.06,.012,SKD,0,.1,.071));for(let i=0;i<6;i++)body.add(K.box(.03,.025,.012,SKD,0,.1+i*.06,-.081));
 spots(body,[[-.08,.38,.081],[.06,.2,.071,.03,.025],[.09,.33,.081,.025,.02],[-.05,.15,.071],[-.07,.33,-.081],[.08,.25,-.081],[.0,.4,-.081,.04,.03],[-.04,.12,-.071]]);
 // the neck jutting forward and the head
 const nk=K.group();nk.position.set(0,.48,.03);nk.rotation.x=.85;body.add(nk);nk.add(K.box(.07,.13,.07,SKG,0,.055,0));spots(nk,[[.02,.06,.036,.02,.02]]);
 const hd=K.group();hd.position.set(0,.12,.02);hd.rotation.x=-1.0;nk.add(hd);
 hd.add(K.box(.17,.2,.18,SKG,0,.06,0),K.box(.12,.06,.15,SKG,0,-.06,.015));
 // sunken cheeks, dark rings under the yellow eyes, a jagged grin of pointed teeth, spots and scratches
 for(const sd of [-1,1]){hd.add(K.box(.012,.06,.06,SKD,sd*.086,-.0,.04),K.box(.045,.022,.012,EYE,sd*.042,.09,.091),K.box(.016,.02,.013,0x141010,sd*.042,.09,.092),K.box(.05,.016,.011,0x3a2a2e,sd*.042,.07,.091),K.box(.05,.012,.011,0x2a2020,sd*.042,.112,.091));
  hd.add(K.box(.008,.05,.011,0xa03030,sd*.07,.02,.092))}
 hd.add(K.box(.1,.024,.011,0x2a1014,0,-.04,.093));for(let i=0;i<6;i++){const t=K.box(.013,.02,.012,0xf0ece0,-.04+i*.016,(i%2?-.032:-.048),.095);hd.add(t)}
 hd.add(K.box(.02,.035,.02,SKD,0,.04,.095));spots(hd,[[.06,.0,.091,.02,.02],[-.065,.13,.091,.018,.018],[.03,.15,.091,.015,.015],[-.03,-.02,.091,.018,.016]]);
 // a wild shock of spiky hair: a dark scalp, then spikes flung out every way, each going green at its tip
 hd.add(K.box(.18,.06,.19,HB,0,.17,-.005));
 for(let i=0;i<20;i++){const a=i/20*6.28,back=Math.cos(a)<0,el=(back?-.5:-.1)+((i*5)%4)*.18,L=.13+((i*7)%5)*.022;const dx=Math.sin(a)*Math.cos(el),dy=Math.sin(el)+.15,dz=Math.cos(a)*Math.cos(el)*.75-.1;const x0=Math.sin(a)*.075,z0=Math.cos(a)*.075-.01,y0=.17;
  const m=[x0+dx*L*.75,y0+dy*L*.75,z0+dz*L*.75];hd.add(strand(K,HB,[[x0,y0,z0],[x0+dx*L*.4,y0+dy*L*.4+.015,z0+dz*L*.4],m],.042,.022));hd.add(strand(K,i%3?0x1e5a32:0x2a6e3c,[m,[x0+dx*L*.9,y0+dy*L*.9,z0+dz*L*.9],[x0+dx*L,y0+dy*L-.015,z0+dz*L]],.022,.005))}
 for(let i=0;i<5;i++){const a=-1+i*.5;hd.add(strand(K,HB,[[Math.sin(a)*.04,.2,-.02],[Math.sin(a)*.08,.26,-.04],[Math.sin(a)*.12,.28,-.08]],.04,.012))}
 for(let i=0;i<4;i++){const x=-.06+i*.04;hd.add(strand(K,HB,[[x,.17,.08],[x*1.2,.13,.11],[x*1.4+.01,.11,.115]],.03,.01))}
 // long bony arms: upper arm, knobbly elbow, forearm, clawed hand; the sickle sits in the grip (children[1] = sickle)
 const arms=[];for(const sd of [-1,1]){const a=K.group();a.position.set(sd*.16,.44,0);body.add(a);const lim=K.group();a.add(lim);const sk=sickleG(K);sk.position.set(0,-.62,.05);a.add(sk);
  lim.add(K.box(.075,.3,.075,SKG,0,-.15,0),K.box(.08,.05,.08,SKD,0,-.3,0),K.box(.065,.28,.065,SKG,0,-.44,0),K.box(.08,.06,.05,SKG,0,-.6,.01));for(let i=0;i<3;i++){const c=K.box(.018,.07,.02,SKD,-.022+i*.022,-.65,.03);c.rotation.x=-.5;lim.add(c)}
  spots(lim,[[sd*.02,-.1,.039,.02,.025],[0,-.4,.034,.02,.02],[-sd*.015,-.2,.039,.018,.018]]);arms.push(a)}
 g.userData={body,arms};g.traverse(m=>{if(m.isMesh)m.castShadow=true});return g}
// a blood sickle: a dark red curved blade with a pale edge
function sickleG(K,s=1){const g=K.group();for(let i=0;i<7;i++){const a=i/6*2.4-.3;const m=K.box(.06*s,.05*s,.16*s,i%2?0xa01a26:0x7a0e18,0,Math.sin(a)*.32*s,Math.cos(a)*.32*s);m.rotation.x=-a;g.add(m);if(i>0)m.add(K.box(.07*s,.012*s,.15*s,0xf0b0b0,0,.025*s,0))}g.add(K.box(.05*s,.18*s,.05*s,0x5a0a10,0,-.1*s,.28*s));return g}

// Obi Sash Slice (the card: Daki's patterned sashes streaming through the air): she flicks her hands and six sashes
// stream out of her back, curve wide round the enemy from every side and slice through them, then whip back to her
MV.daki_obi=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x),up=K.V(0,1,0);hold(K,me,1.5);
 swing(K,me,[[0,REST],[.2,{aR:-1.2,aRz:.7,aRf:-.6,aL:-1.2,aLz:-.7,aLf:-.6,look:.15,lean:-.08}],[.45,{aR:-.9,aRz:-.4,aRf:-.1,aL:-.9,aLz:.4,aLf:-.1,lean:.12,look:-.05},'out'],[1.1,{aR:-.6,aL:-.6}],[1.4,REST]],{hold:.05,rate:24});
 K.at(.05,()=>{if(me.o===o0&&me.b.obi)me.b.obi.visible=false});K.at(1.42,()=>{if(me.o===o0&&me.b.obi)me.b.obi.visible=true});
 for(let i=0;i<6;i++){const sd=i%2?1:-1,lv=(i>>1)-1,hitT=.42+i*.05;let tg=null;const g=sashG(K,16);
  const base=()=>K.chest(me).addScaledVector(f,-.15).add(K.V(0,-.1,0));const hit=()=>(tg||(tg=K.chest(foe).add(K.V(0,lv*.35,0)))).clone();
  const wide=()=>hit().addScaledVector(side,sd*1.8).addScaledVector(f,-1.2).add(K.V(0,lv*.6+.3,0));const past=()=>hit().addScaledVector(side,-sd*1.6).addScaledVector(f,.6).add(K.V(0,-lv*.3,0));
  const tip=track([[0,base],[hitT-.17,wide],[hitT,hit],[hitT+.1,past],[1.0,past],[1.35,base]]);
  K.at(.08,()=>{if(me.o!==o0)return;K.add(g,(e)=>{if(me.o!==o0)return false;const t=e.t+.08;const B=base(),T=tip(t);const C=B.clone().lerp(T,.5).addScaledVector(side,sd*1.3).addScaledVector(up,.3);lay(g,B,C,T,t<.25?Math.max(.05,t/.25):1);return t<1.37})});
  K.at(hitT,()=>{const p=hit();slash(K,p,f,lv*.6+sd*.4,0xf8b0d8,1.8,.24,.07);spray(K,p,0x8a1a2a,.6);K.knock(foe,i===5?1.3:.2,i===5?.3:.03,i===5?.3:0);K.impact(i===5?.15:.05,i===5?2.8:1.3)})}
 return .42};

// Blood Sickles (the card: Gyutaro whirling a pair of red sickles): Gyutaro rises out of Daki's back, hunched; he flings
// both blood sickles - they spin out in wide arcs, slash through the enemy with a spray of poison, curve back into his
// hands - and he sinks back into his sister
MV.daki_sickle=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,2.0);
 swing(K,me,[[0,REST],[.15,{lean:.25,crouch:.15,look:-.2,aR:.2,aL:.2}],[1.6,{lean:.2,crouch:.12}],[1.9,REST]],{hold:.05,rate:20});
 const gy=gyutaroBuild(K),{body,arms}=gy.userData;const spot=beside(K,me,foe,1.15),face=Math.atan2(foe.pos.x-spot.x,foe.pos.z-spot.z);gy.rotation.y=face;
 // he rises out of her back, steps out to her side, throws, catches, and goes back in
 const out=track([[0,()=>me.pos.clone()],[.35,()=>me.pos.clone()],[.6,()=>spot.clone()],[1.5,()=>spot.clone()],[1.8,()=>me.pos.clone()]]);
 K.at(.1,()=>{if(me.o!==o0)return;K.add(gy,(e)=>{if(me.o!==o0)return false;const t=e.t+.1;gy.position.copy(out(t));const em=t<.35?ease(clamp01((t-.1)/.25)):t>1.65?1-ease(clamp01((t-1.65)/.15)):1;gy.scale.set(1,Math.max(.01,em),1);body.rotation.x=.35;
   const thr=t>.62&&t<.78?ease((t-.62)/.16):t>=.78&&t<1.2?1:t>=1.2?1-ease(clamp01((t-1.2)/.15)):0;arms.forEach((a,k)=>{a.rotation.x=-2.4*(t>.5&&t<.62?ease((t-.5)/.12):0)+thr*(-1.2+2.4)*0-(t>.5&&t<.66?1:0)*.4;a.rotation.z=(k?1:-1)*(.3+thr*.8);a.children[1].visible=!(t>.7&&t<1.2)});return t<1.8})});
 // the two sickles fly out in arcs and come back
 for(const sd of [-1,1]){const sk=sickleG(K,1.6);sk.traverse(m=>{if(m.isMesh)m.castShadow=false});sk.visible=false;let a0=null;
  K.at(.7,()=>{if(me.o!==o0)return;a0=spot.clone().add(K.V(0,1.3,0));sk.visible=true;K.add(sk,(e)=>{const t=e.t,c=K.chest(foe);const k=clamp01(t/.5);const outP=a0.clone().lerp(c,ease(clamp01(t/.28))).addScaledVector(side,sd*Math.sin(k*Math.PI)*1.3);
    if(t<.28)sk.position.copy(outP);else{const u=clamp01((t-.28)/.22);sk.position.copy(c.clone().lerp(a0,ease(u)).addScaledVector(side,-sd*Math.sin(u*Math.PI)*1.1).add(K.V(0,Math.sin(u*Math.PI)*.4,0)))}
    sk.rotation.set(0,0,0);sk.rotateY(Math.atan2(f.x,f.z));sk.rotateX(t*28*sd);if(Math.random()<.6){const s=glowBox(K,.07,.07,.07,0xd82a3a,0,0,0,.8);s.position.copy(sk.position);K.add(s,(e2)=>{s.material.opacity=.8*(1-e2.t/.25);return e2.t<.25})}return t<.5})})}
 K.at(.98,()=>{const p=K.chest(foe);slash(K,p,f,.7,0xff6a7a,1.8,.28,.08);slash(K,p,f,-.7,0xff6a7a,1.8,.28,.08);spray(K,p,0x8a1a2a,1);K.impact(.16,3);K.knock(foe,1.2,.3,.3);
  for(let i=0;i<10;i++)K.at(.05+i*.08,()=>{const s=glowBox(K,.07,.07,.07,i%2?0x7ac83a:0x9a3ac8,0,0,0,.85);s.position.copy(K.chest(foe)).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.7,(Math.random()-.5)*.5));K.add(s,(e)=>{s.position.y+=.008;s.scale.setScalar(1+e.t*2.5);s.material.opacity=.85*(1-e.t/.5);return e.t<.5})})});
 return .98};

// Sash Mending (the card: Daki, torn, her sashes winding round her): her sashes spiral round her body from her ankles to
// her shoulders, winding tight over her wounds; a pink glow, and they unwind and float loose behind her again
MV.daki_regen=(K,me)=>{const o0=me.o,up=K.V(0,1,0);hold(K,me,1.4);
 swing(K,me,[[0,REST],[.2,{aR:-.5,aRz:.7,aL:-.5,aLz:-.7,look:.2,lean:-.05}],[1.0,{aR:-.4,aRz:.5,aL:-.4,aLz:-.5,look:.1}],[1.3,REST]],{hold:.05,rate:20});
 K.at(.05,()=>{if(me.o===o0&&me.b.obi)me.b.obi.visible=false});K.at(1.25,()=>{if(me.o===o0&&me.b.obi)me.b.obi.visible=true});
 for(let k=0;k<3;k++){const g=sashG(K,22,.2);const ph=k/3*6.28;K.at(.08,()=>{if(me.o!==o0)return;K.add(g,(e)=>{if(me.o!==o0)return false;const t=e.t;const wind=t<.35?ease(t/.35):t<.8?1:1-ease(clamp01((t-.8)/.35));
   const s=g.userData.segs,n=s.length,c=me.pos;let prev=null;for(let i=0;i<=n;i++){const u=i/n;const a=ph+u*9*wind+t*5,R=.24+(1-wind)*(.4+u*.5);const p=c.clone().add(K.V(Math.cos(a)*R,.1+u*(1.3*wind+(1-wind)*.6)+(1-wind)*u*.8,Math.sin(a)*R));
    if(prev){const m=s[i-1];m.position.copy(prev).lerp(p,.5);m.scale.z=Math.max(.001,prev.distanceTo(p)*1.08);m.lookAt(p)}prev=p}return t<1.17})})}
 healGlow(K,me,0xf08ac0,.3,.8);K.at(.35,()=>{if(me.o===o0)K.aura(me,.6,.25,0xb04a88,0xffc0e0)});return .35};

S3.wins=S3.wins||{};
S3.mzn={armG,layArm,track,sashG,lay,handG};
S3.wins.muzan=(K,me)=>{K.pose(me,{aR:-2.5,aRz:-.25,aRf:-1.0,aL:-.05,aLz:.1,look:-.25,twist:.15,lean:-.03})};
S3.wins.handdemon=(K,me)=>{K.pose(me,{aR:-2.4,aRz:.6,aL:-2.4,aLz:-.6,look:-.4,lean:-.15})};
S3.wins.daki=(K,me)=>{K.pose(me,{aR:-1.2,aRz:-.4,aRf:-2.2,aL:.25,aLz:.55,aLf:-1.6,look:-.2,lean:-.1,twist:.2})};

// ---------- grounds ----------
// Infinity Castle: an endless warm-lit hall in the dark - tatami floor and polished boards, dark red-brown pillars and
// beams, lit paper sliding doors, hanging lanterns, and rooms and stairways floating in the void at every angle beyond
G.infinity=K=>{const T=K.T,r=K.rnd;K.floor(.05);K.bg(0x120806);K.sun(0xffc890,.5,[-3,10,4]);K.hemi(0x8a4a2a,0x140a06,.55);
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0x0e0806));far.rotation.x=-Math.PI/2;far.position.y=-.3;K.world(far);K.world(K.box(26,.3,28,0x5a3a22,-3,-.15,0));
 {const c=[];for(let ix=-5;ix<7;ix++)for(let iz=-7;iz<7;iz++){const x=-3+ix*1.82+.91,z=iz*1.82+.91;c.push([1.78,.02,1.78,0x2a1a10,x,.006,z]);if(((ix+iz)&1)===0){c.push([1.72,.03,.86,0xa08a58,x,.015,z-.43],[1.72,.03,.86,0x98845a,x,.015,z+.43])}else{c.push([.86,.03,1.72,0xa08a58,x-.43,.015,z],[.86,.03,1.72,0x98845a,x+.43,.015,z])}}K.scatter(c)}
 // pillars and beams with lit shoji between them at the back of the hall
 const wall=(x0,z0,ax,n)=>{for(let i=0;i<=n;i++){const x=x0+(ax?i*2:0),z=z0+(ax?0:i*2);K.world(K.box(.32,4.2,.32,0x4a1a12,x,2.1,z));if(i<n){const g=K.group();g.position.set(x+(ax?1:0),0,z+(ax?0:1));g.rotation.y=ax?0:Math.PI/2;K.world(g);g.add(K.box(1.68,2.4,.08,0x3a1e12,0,1.2,0),K.box(1.56,2.26,.09,0xf0d8a0,0,1.2,0));for(let k=1;k<4;k++)g.add(K.box(1.56,.03,.1,0x3a1e12,0,k*.6,0));g.add(K.box(.03,2.26,.1,0x3a1e12,0,1.2,0),K.box(1.68,1.5,.1,0x5a2418,0,3.3,0))}}
  K.world(ax?K.box(n*2+.4,.3,.34,0x3a140e,x0+n,4.25,z0):K.box(.34,.3,n*2+.4,0x3a140e,x0,4.25,z0+n))};wall(-10.2,-12.6,1,9);wall(-10.2,-12.6,0,12);
 // hanging lanterns
 for(const [x,z] of [[-8,-6],[-4,-9],[-9,2],[0,-9],[-9,7]]){const g=K.group();g.position.set(x,0,z);g.userData.tag='lantern';K.world(g);g.add(K.box(.03,1.2,.03,0x2a1a10,0,3.6,0),K.box(.4,.55,.4,0xf0a050,0,2.8,0),K.box(.44,.06,.44,0x2a1a10,0,3.1,0),K.box(.44,.06,.44,0x2a1a10,0,2.5,0),glowBox(K,.5,.6,.5,0xffb060,0,2.8,0,.35))}
 // rooms and stairways floating in the void at odd angles
 const room=(x,y,z,rx,ry,rz,s)=>{const g=K.group();g.position.set(x,y,z);g.rotation.set(rx,ry,rz);g.scale.setScalar(s);K.world(g);g.add(K.box(6,.3,4,0x5a3a22,0,0,0),K.box(6,3,.2,0x3a1e12,0,1.6,-2));for(let i=0;i<3;i++)g.add(K.box(1.7,2.2,.05,0xf0d090,-2+i*2,1.4,-1.88),glowBox(K,1.6,2.1,.04,0xffc070,-2+i*2,1.4,-1.85,.25));g.add(K.box(.3,3,.3,0x4a1a12,-3,1.6,-2),K.box(.3,3,.3,0x4a1a12,3,1.6,-2),K.box(6.4,.4,4.4,0x2a120c,0,3.2,0))};
 room(-22,9,-14,.3,.6,.2,1.4);room(-16,-4,-24,-.4,.2,.9,1.2);room(-30,3,4,Math.PI,.8,.1,1.3);room(-8,14,-26,.2,-.4,-.5,1.1);room(-26,-6,-10,.9,.3,-.2,1.2);
 const stairs=(x,y,z,ry,rz,n)=>{const g=K.group();g.position.set(x,y,z);g.rotation.set(0,ry,rz);K.world(g);for(let i=0;i<n;i++)g.add(K.box(2,.25,.5,0x5a3a22,0,i*.35,i*.45));g.add(K.box(.12,n*.35+1,.12,0x3a140e,1.05,n*.17+.4,n*.22),K.box(.12,n*.35+1,.12,0x3a140e,-1.05,n*.17+.4,n*.22))};
  /* a raised dais at the side of the hall with a gold folding screen and a low lacquered table, and lanterns hung over the floor */
 {const g=K.group();g.position.set(3.6,0,-9.6);g.rotation.y=Math.PI/4;K.world(g);g.add(K.box(5.4,.42,3.2,0x3a140e,0,.21,0),K.box(5.2,.04,3.0,0xa08a58,0,.44,0),K.box(5.6,.06,.12,0x2a0e0a,0,.42,1.62),K.box(1.4,.2,.5,0x3a140e,0,.1,1.85));
  for(let i=0;i<6;i++){const p=K.box(.8,1.9,.04,i%2?0xc8a048:0xd8b058,-2+i*.8,1.4,-1.2+(i%2)*.18);p.rotation.y=(i%2?.35:-.35);g.add(p,K.box(.8,.06,.05,0x2a0e0a,-2+i*.8,2.36,-1.2+(i%2)*.18).rotateY(i%2?.35:-.35))}
  g.add(K.box(1.4,.3,.8,0x2a0e0a,1.2,.6,.3),K.box(.1,.12,.1,0xe8e0d0,1.0,.8,.3),K.box(.1,.12,.1,0xe8e0d0,1.35,.8,.45))}
 for(const [x,z] of [[-5.5,4.5],[2.5,-6],[-7.5,-2]]){const g=K.group();g.position.set(x,0,z);g.userData.tag='lantern';K.world(g);g.add(K.box(.03,1.2,.03,0x2a1a10,0,3.6,0),K.box(.4,.55,.4,0xf0a050,0,2.8,0),K.box(.44,.06,.44,0x2a1a10,0,3.1,0),K.box(.44,.06,.44,0x2a1a10,0,2.5,0),glowBox(K,.5,.6,.5,0xffb060,0,2.8,0,.35))}
 /* the hall's open side: the floor ends at a lacquered balustrade, and beyond it the castle drops away to other floors far below - a lower hall with its own lanterns, a landing and a stair climbing out of the dark */
 {const g=K.group();K.world(g);for(let z=-13.4;z<=13.4;z+=1.2)g.add(K.box(.14,1,.14,0x4a1a12,9.9,.5,z));g.add(K.box(.18,.12,27.2,0x3a140e,9.9,1.02,0),K.box(.1,.08,27.2,0x3a140e,9.9,.45,0),K.box(.3,.34,28,0x3a140e,9.95,-.15,0));
  const lo=K.group();lo.position.set(17,-7,-3);K.world(lo);lo.add(K.box(12,.4,20,0x5a3a22,0,0,0));const c=[];for(let x=-5.4;x<6;x+=1.8)for(let z=-9;z<9.5;z+=1.8)c.push([1.74,.03,1.74,(Math.round(x+z)&1)?0xa08a58:0x98845a,17+x,-6.78,-3+z]);K.scatter(c);
  for(const z of [-8,-3,2,7]){lo.add(K.box(.32,4.2,.32,0x4a1a12,-5.6,2.3,z));lo.add(K.box(.08,2.4,4.4,0xf0d8a0,-5.6,1.4,z+2.5>9?z:z+2.5))}
  for(const [x,z] of [[-2,-6],[2,0],[-1,5]]){const l=K.group();l.position.set(x,0,z);lo.add(l);l.add(K.box(.03,1.2,.03,0x2a1a10,0,3.6,0),K.box(.4,.55,.4,0xf0a050,0,2.8,0),glowBox(K,.5,.6,.5,0xffb060,0,2.8,0,.35))}
  stairs(13,-6.8,10,Math.PI*.5,0,18);stairs(24,-14,-12,-.3,0,16)}
 stairs(-18,2,-6,.5,.0,14);stairs(-14,6,-18,1.4,Math.PI/2,12);stairs(-24,-2,-2,-.4,.6,10);stairs(-10,10,-16,.2,Math.PI,10);K.fog(0x120806,40,90)};
// Mount Fujikasane, the night of Final Selection: a dark grass clearing in a cedar wood, wisteria trees hung with long
// purple blossom, a red torii at the foot of the stone steps, a full moon
G.fujikasane=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x0c1020);K.sun(0xc0c8f0,.7,[-4,10,3]);K.hemi(0x5a6a98,0x1a2418,.85);
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0x1a2418));far.rotation.x=-Math.PI/2;far.position.y=-.3;K.world(far);K.world(K.box(30,.3,34,0x24321e,-4,-.15,0));
 {const c=[];for(let i=0;i<260;i++){const s=.15+r()*.3;c.push([s,.05+r()*.1,s,[0x2a3a22,0x34462a,0x1e2c1a][Math.floor(r()*3)],-14+r()*24,.02,-16+r()*32])}for(let i=0;i<40;i++){const s=.2+r()*.5;c.push([s,.1+r()*.2,s*.8,0x4a4a4e,-14+r()*22,.05,-16+r()*30])}K.scatter(c)}
 const wis=(x,z,h,s)=>{const g=K.group();g.position.set(x,0,z);K.world(g);g.add(K.cyl(.18*s,.28*s,h,0x3a2a22,0,h/2,0,7));for(let i=0;i<4;i++){const b=K.box(.14*s,.14*s,2.2*s,0x3a2a22,0,h-.2,0);b.rotation.set(.5,i*1.57,0);b.position.set(Math.sin(i*1.57)*.8*s,h-.1,Math.cos(i*1.57)*.8*s);g.add(b)}
  const c=[];for(let i=0;i<40;i++){const a=r()*6.28,R=r()*1.8*s,L=.5+r()*1.1;c.push([.16,L,.16,[0x9a7ad8,0xb090e8,0x7a5ac0,0xc8a8f0][Math.floor(r()*4)],x+Math.cos(a)*R,h+.1-L/2,z+Math.sin(a)*R]);c.push([.5,.18,.5,0x3a5a2a,x+Math.cos(a)*R,h+.18,z+Math.sin(a)*R])}K.scatter(c)};
 wis(-9,-7,4.2,1.2);wis(-11,3,4.6,1.3);wis(-5,-12,3.8,1.1);wis(-13,10,4.4,1.2);wis(1,-13,4,1);wis(5,-9.5,3.6,1);wis(-7.5,7.5,3.9,1.1);
 for(let i=0;i<14;i++){const x=-18+r()*8,z=-18+r()*36;K.world(K.cyl(.25,.35,9,0x2a2018,x,4.5,z,6));const g=K.group();g.position.set(x,0,z);K.world(g);for(let k=0;k<3;k++)g.add(K.cyl(.1,1.4-k*.35,1.6,0x16261a,0,6+k*1.3,0,6))}
 {const g=K.group();g.position.set(-12.5,0,-3.5);g.rotation.y=Math.PI/2;K.world(g);g.add(K.box(.35,5,.35,0xc8302a,-2,2.5,0),K.box(.35,5,.35,0xc8302a,2,2.5,0),K.box(5.6,.35,.5,0x1a1416,0,5.1,0),K.box(5,.3,.4,0xc8302a,0,4.3,0));for(let i=0;i<8;i++)g.add(K.box(4,.3,.8,0x6a6a6e,0,-.1-i*.3,1+i*.8))}
 /* a trodden path from the torii across the clearing, stone lanterns beside it, fallen wisteria petals, ferns and moss-dark boulders, cedar trunks at the clearing's edge */
 {const ang=Math.atan2(1.5,8);for(let i=0;i<9;i++){const t=i/8,p=K.box(1.5+Math.sin(i*1.7)*.25,.012,1.4,i%2?0x3e3628:0x443a2c,-10.5+t*8,.03+i*.0005,-3.5+t*1.5+Math.sin(i*2.3)*.2);p.rotation.y=-ang+Math.sin(i*1.3)*.15;p.castShadow=false;p.receiveShadow=false;K.world(p)}
  const c=[];for(let i=0;i<46;i++){const a=r()*6.28,R=.4+r()*2.6,cx=[-9,-11,5,-7.5,1][i%5],cz=[-7,3,-9.5,7.5,-13][i%5];const w=.45+r()*.4;c.push([w,.012,w*(.6+r()*.4),[0x3e3852,0x38324a,0x443c5a][Math.floor(r()*3)],cx+Math.cos(a)*R,.035,cz+Math.sin(a)*R])}K.scatter(c)}
 for(const [x,z] of [[-8.6,-4.6],[-8.6,-1.6],[-5.2,-3.9]]){const g=K.group();g.position.set(x,0,z);K.world(g);g.add(K.box(.5,.16,.5,0x6a6a6e,0,.08,0),K.box(.18,.6,.18,0x5e5e62,0,.46,0),K.box(.6,.12,.6,0x6a6a6e,0,.82,0),K.box(.4,.34,.4,0x5a5a5e,0,1.05,0),glowBox(K,.26,.2,.26,0xffc070,0,1.05,0,.7),K.cone(.48,.3,0x5a5a5e,0,1.37,0,4).rotateY(Math.PI/4))}
 for(const [x,z,sz] of [[-4.5,7.5,.9],[3.2,-6.2,.7],[-10.5,-9.5,1.1],[6.5,-4.6,.6],[-2.5,-10.5,.8]]){const b=K.box(sz*1.3,sz*.8,sz,0x3a4038,x,sz*.38,z);b.rotation.y=r()*3;b.receiveShadow=false;K.world(b);const m=K.box(sz*1.1,.06,sz*.8,0x2a3a22,x,sz*.8,z);m.rotation.y=b.rotation.y;m.receiveShadow=false;K.world(m)}
 {const c=[];for(let i=0;i<34;i++){const x=[-6,-3,4,6,-9,2][i%6]+(r()-.5)*2.4,z=[6,9,-7,-6,6,-11][i%6]+(r()-.5)*2.4;for(let k=0;k<4;k++){const a=k*1.57+r();c.push([.06,.04,.5,0x2a4a22,x+Math.cos(a)*.22,.1,z+Math.sin(a)*.22])}}K.scatter(c)}
 for(const [x,z] of [[-4,-14],[7,-12],[-12,6.5],[-14,-8],[3.5,-15.5]]){K.world(K.cyl(.3,.4,11,0x2a2018,x,5.5,z,6));const g=K.group();g.position.set(x,0,z);K.world(g);for(let k=0;k<3;k++)g.add(K.cyl(.1,1.5-k*.35,1.6,0x16261a,0,7+k*1.3,0,6))}
  const moon=new T.Mesh(new T.CircleGeometry(4,24),K.BM(0xf0f0e0,.95));moon.position.set(-50,30,-40);moon.lookAt(0,0,0);K.world(moon);K.fog(0x0c1020,40,90)};
// the Entertainment District at night: a lantern-lit street of two-storey houses lacquered red, wooden lattice fronts,
// dark tiled roofs and balconies, red paper lanterns hanging under the eaves, a willow, and the roofs beyond
G.yoshiwara=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x10081a);K.sun(0xffc8a0,.6,[-3,10,4]);K.hemi(0x8a5a7a,0x2a1a1a,.9);
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0x2a2228));far.rotation.x=-Math.PI/2;far.position.y=-.3;K.world(far);K.world(K.box(30,.3,34,0x3a3036,-4,-.15,0));
 {const c=[];for(let i=0;i<280;i++){const s=.25+r()*.35;c.push([s,.015,s*.7,[0x423a40,0x3a3238,0x4a4046][Math.floor(r()*3)],-14+r()*24,.008,-16+r()*32])}K.scatter(c)}
 const house=(x,z,w,ry)=>{const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;K.world(g);const R=0x8a1a1a,D=0x2a1a14;
  g.add(K.box(w,3.2,4,R,0,1.6,0),K.box(w+.6,.3,4.8,0x1a1a20,0,3.35,0),K.box(w-.4,2.6,3.6,R,0,4.8,-.2),K.box(w+.4,.35,4.4,0x1a1a20,0,6.25,-.2),K.box(w*.6,.4,2.4,0x1a1a20,0,6.6,-.2));
  for(let i=0;i<Math.floor(w/.25);i++)g.add(K.box(.05,2.4,.06,D,-w/2+.2+i*.25,1.4,2.03));g.add(glowBox(K,w-.4,2.2,.04,0xf0b060,0,1.4,2.0,.3));
  g.add(K.box(w-.2,.12,.8,D,0,3.7,1.9),K.box(w-.2,.5,.05,D,0,4.0,2.28));for(let i=0;i<Math.floor(w/.8);i++)g.add(K.box(.06,.5,.06,D,-w/2+.4+i*.8,4.0,2.28));g.add(glowBox(K,w-1,1.6,.04,0xf0a060,0,4.9,1.62,.3));
  for(let i=0;i<Math.floor(w/1.6);i++){const lx=-w/2+.8+i*1.6;g.add(K.box(.02,.4,.02,D,lx,3.0,2.3),K.box(.34,.48,.34,0xd82a2a,lx,2.6,2.3),K.box(.36,.05,.36,0x1a1414,lx,2.85,2.3),glowBox(K,.4,.52,.4,0xff6040,lx,2.6,2.3,.3))}};
 house(-10.2,-9,7,Math.PI/2);house(-10.2,-1.4,7,Math.PI/2);house(-10.2,6.2,7,Math.PI/2);house(-4,-15,7,0);house(4,-15,6,0);
 for(const [x,z] of [[-7,-5],[-7,4],[-1,-11]]){const g=K.group();g.position.set(x,0,z);K.world(g);g.add(K.box(.2,1.2,.2,0x3a2a1a,0,.6,0),K.box(.5,.6,.5,0xf0e0c0,0,1.5,0),glowBox(K,.55,.65,.55,0xffc070,0,1.5,0,.3),K.box(.6,.08,.6,0x2a1a14,0,1.85,0))}
 {const g=K.group();g.position.set(-8,0,10);K.world(g);g.add(K.cyl(.2,.3,4,0x3a2a1e,0,2,0,6));const c=[];for(let i=0;i<30;i++){const a=r()*6.28,R=r()*1.6,L=1+r()*1.6;c.push([.1,L,.1,[0x4a7a3a,0x5a8a44][i%2],-8+Math.cos(a)*R,4.2-L/2,10+Math.sin(a)*R])}K.scatter(c)}
 /* the street furniture: a stone gutter along the house fronts, a bench under a red parasol, a well with its bucket, a bamboo fence on the near side with lantern posts, and strings of lanterns swinging between the posts and the eaves */
 {const c=[];for(let z=-14;z<12;z+=.6)c.push([.5,.06,.56,(Math.floor(z*1.6)%2)?0x5a5a5e:0x525256,-7.6,.03,z],[.08,.1,.6,0x3a3a3e,-7.3,.05,z]);K.scatter(c)}
 {const g=K.group();g.position.set(-6.6,0,-1.8);g.rotation.y=Math.PI/2;K.world(g);g.add(K.box(2,.1,.7,0xb83a2a,0,.5,0),K.box(.1,.45,.6,0x2a1a14,-.85,.22,0),K.box(.1,.45,.6,0x2a1a14,.85,.22,0),K.cyl(.04,.04,2.6,0x8a6a44,.4,1.3,.5,6));const u=K.cone(1.4,.6,0xc8302a,.4,2.7,.5,12);u.receiveShadow=false;g.add(u)}
 {const g=K.group();g.position.set(-6.2,0,8.6);K.world(g);g.add(K.cyl(.6,.65,.7,0x6a6a6e,0,.35,0,10),K.cyl(.48,.48,.02,0x1a2a3a,0,.69,0,10),K.box(.08,1.6,.08,0x3a2a1a,-.55,.8,0),K.box(.08,1.6,.08,0x3a2a1a,.55,.8,0),K.box(1.3,.08,.08,0x3a2a1a,0,1.6,0),K.cyl(.14,.12,.22,0x8a6a44,0,1.1,0,8))}
 {for(let z=-16;z<10;z+=.22)K.world(K.box(.06,1.2+Math.sin(z*7)*.05,.06,0x8a7a4a,6.8,.6,z));for(const y of [.4,.95])K.world(K.box(.05,.05,26,0x3a2a1a,6.84,y,-3));
  const posts=[[6.6,-12],[6.6,-5.5],[6.6,1]];for(const [x,z] of posts){const g=K.group();g.position.set(x,0,z);K.world(g);g.add(K.box(.14,4.6,.14,0x2a1a14,0,2.3,0),K.box(.34,.44,.34,0xd82a2a,0,4.1,0),glowBox(K,.38,.48,.38,0xff6040,0,4.1,0,.35))}
  const V=K.V;for(const [x,z] of posts){const zz=z+3,dx=-8.6-x,n=9;let prev=null;for(let k=0;k<=n;k++){const t=k/n,p=V(x+dx*t,4.5-Math.sin(t*Math.PI)*.9,z+(zz-z)*t);
   if(prev){const d=p.clone().sub(prev),cd=K.box(.025,.025,d.length(),0x1a1414,0,0,0);cd.position.copy(prev).add(p).multiplyScalar(.5);cd.lookAt(p);cd.castShadow=false;K.world(cd)}prev=p;
   if(k>0&&k<n){const L=K.box(.22,.3,.22,k%2?0xd82a2a:0xf0c060,p.x,p.y-.24,p.z);L.castShadow=false;K.world(L);K.world(K.box(.015,.12,.015,0x1a1414,p.x,p.y-.06,p.z))}}}}
 for(let i=0;i<8;i++){const g=K.group();g.position.set(-30+r()*10,0,-30+r()*50);K.world(g);g.add(K.box(8,6+r()*4,8,0x2a1416,0,4,0),K.box(9,.5,9,0x141418,0,8.5,0))}K.fog(0x10081a,40,90)};
S3.mz={bez,chainG,lay,track,doorsG,layPts,gyutaroBuild};
S3.groundFor=Object.assign(S3.groundFor||{},{'Muzan Kibutsuji':'infinity','Hand Demon':'fujikasane','Daki':'yoshiwara'});
S3.meta=Object.assign(S3.meta||{},{blood_whip:{d:.48,len:1.5},blood_art:{d:1.0,len:2.0,k:'big'},muzan_regen:{d:.35,len:1.2,k:'quick'},biwa:{d:1.15,len:1.9,k:'big'},hand_grab:{d:.5,len:1.6},hand_crush:{d:.8,len:1.9},demon_regen:{d:.35,len:1.2,k:'quick'},daki_obi:{d:.42,len:1.5},daki_sickle:{d:.98,len:2.0},daki_regen:{d:.35,len:1.3,k:'quick'}});
})();
