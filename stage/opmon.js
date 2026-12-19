// Kaido's monsters on the pixel stage (One Piece): the Marine Captain, the Gifters and King the Wildfire. All three
// fight on Onigashima with Kaido.
// Marine Captain (anime, a Navy base captain): grey hair and beard, a navy suit, the white Marine coat worn over the
// shoulders like a cape with gold epaulettes, a white peaked cap with a navy band (no lettering), a cutlass at his left
// hip. Marine Rifle: he calls a line of riflemen (white sailor tops, blue neckerchiefs, white caps) who kneel beside him
// and fire a volley of muskets with a puff of smoke. Seastone Cuffs: he hurls a pair of seastone cuffs joined by a real
// chain; they lock round the enemy's wrists and drain them, so they sag to their knees. Marine Saber: a cross draw of
// the cutlass, a rush, a diagonal cut and a rising back-cut, and the blade goes back in its scabbard.
// Gifters (anime, Beasts Pirates who ate a SMILE fruit): big brutes with animal parts; ours has bull horns, a bull's
// nose ring, a fur-collared vest open over a bare chest, a sash and baggy trousers. Smile Fruit Horns: head down, a
// charge, a goring toss. Elephant Hakkushon: an elephant Gifter (yellow, tusks, a long trunk) storms up, swings his
// trunk down like a club and sneezes a blast of air. Smile Feast: a SMILE fruit (dark red, round orange spots) eaten in
// big bites, and then the laughing fit that every SMILE eater gets, and he heals.
// King the Wildfire (anime): very tall; a black spiked leather suit, the black mask with its crown of swept-back spikes
// and an eye slit, long white hair, black Lunarian wings, the fire burning on his back; a long sword with a purple
// hilt. Wildfire Blade: the blade catches fire and he cuts through the enemy at speed. Lunarian Armor: the fire on his
// back roars up and his body takes the heat like armour. Pteranodon Flames: he turns into his Pteranodon form (dark
// purple, long beak and crest, great wings), climbs, and dives through the enemy wrapped in flame. No text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.dn||!S3.jw||!S3.sword||!S3.ich||!S3.shn||!S3.fr||!S3.ex)return;const F=S3.figs,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox,spawn,enterRun,face}=S3.tj;const {fwd}=S3.ed;const {REST}=S3.dk;const {person,healGlow,ghostMesh}=S3.sai;const {glowBox}=S3.jw;const {runTo,beside}=S3.dn;const {smear}=S3.ich;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
const flame=S3.shn.flame;
const GOLD=0xd8b040,WHT=0xf2f2ee,NAVY=0x2c3552,SKN=0xe8c4a0;

// ---------------- Marine Captain ----------------
function cutlass(K){const g=K.group();g.position.y=-.32;const s=K.group();s.position.y=-.01;g.add(s);
 s.add(K.box(.045,.13,.045,0x2a2a30,0,.04,0),K.box(.06,.035,.06,GOLD,0,.12,0),K.box(.13,.025,.05,GOLD,0,-.045,0));
 // the knuckle guard: a gold bow from the crossguard round the front of the fist to the pommel
 for(let i=0;i<4;i++){const a=i/3*Math.PI;const p=K.box(.024,.05,.024,GOLD,0,.04-Math.cos(a)*.08,.06+Math.sin(a)*.03);p.rotation.x=a-Math.PI/2;s.add(p)}
 const bl=K.group();bl.position.y=-.06;s.add(bl);const L=.78;let y=0,x=0;for(let i=0;i<5;i++){const h=L/5,c=K.box(.075-i*.006,h+.01,.02,0xd8dce4,x,y-h/2,0);c.rotation.z=-.05*i;bl.add(c);bl.add(K.box(.02,h,.024,0xa8acb8,x+.03-i*.002,y-h/2,0));y-=h;x+=.008*i}
 g.userData.blade=bl;g.userData.len=L;return g}
function marineBuild(K){const {g,b}=person(K,{top:NAVY,pants:NAVY,sleeve:NAVY,cuff:NAVY,hand:SKN,skin:SKN,shoe:0x1a1a1e,hip:.9,legH:.84,neck:.7,eye:0x2a2a2a,brow:0x9a9a9a,mouth:0x7a4a44,bw:.38,bd:.23,browTilt:-.15});
 // shirt front, tie and belt with the cutlass scabbard at the left hip
 b.body.add(K.box(.12,.34,.02,0xe8ecf0,0,.38,.126),K.box(.05,.28,.02,0x3a5a9a,0,.36,.138),K.box(.4,.05,.25,0x3a2a1e,0,.06,0),K.box(.06,.05,.02,GOLD,0,.06,.135));
 const sc=K.group();sc.position.set(-.22,.05,.04);sc.rotation.set(.55,0,.12);b.body.add(sc);sc.add(K.box(.06,.62,.045,0x2a2420,0,-.3,0),K.box(.065,.04,.05,GOLD,0,-.61,0),K.box(.065,.04,.05,GOLD,0,-.02,0));
 const sh=K.group();sh.position.set(0,.06,0);sc.add(sh);sh.add(K.box(.045,.13,.045,0x2a2a30,0,.07,0),K.box(.06,.035,.06,GOLD,0,.15,0),K.box(.13,.025,.05,GOLD,0,.0,0));b.sheathHilt=sh;
 // the Marine coat over the shoulders: a long white back, hanging fronts outside the arms, gold epaulettes and fringe
 b.body.add(K.box(.5,.92,.03,WHT,0,.12,-.14),K.box(.64,.04,.29,WHT,0,.585,0));for(const sd of [-1,1]){b.body.add(K.box(.03,.84,.27,WHT,sd*.315,.17,0),K.box(.03,.84,.03,0x2a3a6a,sd*.315,.17,.14),K.box(.13,.035,.15,GOLD,sd*.25,.62,0));
  for(let i=0;i<4;i++)b.body.add(K.box(.02,.06,.02,GOLD,sd*.325,.57,-.06+i*.04))}
 // grey hair under the cap, sideburns into a short grey beard
 const GR=0x9a9a9a;b.head.add(K.box(.3,.06,.25,GR,0,.24,-.02),K.box(.04,.12,.2,GR,-.145,.16,-.02),K.box(.04,.12,.2,GR,.145,.16,-.02),K.box(.29,.06,.04,GR,0,.035,.12),K.box(.04,.1,.06,GR,-.13,.07,.1),K.box(.04,.1,.06,GR,.13,.07,.1),K.box(.1,.02,.02,GR,0,.095,.14));
 // the white peaked cap with a navy band and a black visor
 b.head.add(K.box(.31,.1,.29,WHT,0,.32,-.01),K.box(.33,.12,.31,WHT,0,.36,-.01),K.box(.315,.045,.295,0x22305a,0,.28,-.01),K.box(.26,.02,.11,0x1a1a1e,0,.26,.18),K.box(.06,.04,.02,GOLD,0,.32,.165));
 b.grip=cutlass(K);b.grip.visible=false;b.aRf.add(b.grip);b.blade=b.grip.userData.blade;b.bladeLen=b.grip.userData.len;
 g.scale.setScalar(1.06);g.userData.b=b;return g}
function marIdle(f,t,dt){const b=f.b,p=f.pose;const k=1-Math.exp(-(f.prate||12)*dt);if(b.grip&&!(f.cutLock&&f.cutLock.aR)){b.grip.rotation.x+=((p.sw??0)-b.grip.rotation.x)*k;b.grip.rotation.z+=((p.swz??0)-b.grip.rotation.z)*k;b.grip.rotation.y+=((p.swy??0)-b.grip.rotation.y)*k;b.aRf.rotation.y-=b.aRf.rotation.y*k}}
F.marine={height:1.95,idle:marIdle,build:K=>marineBuild(K)};
S3.sword.STYLE.marine={w:.85,step:.2,back:.35,off:true,wrist:true};
// a Marine rifleman with his musket (held upright while he runs, levelled to fire)
function musket(K){const g=K.group();g.position.y=-.34;g.add(K.box(.07,.3,.09,0x6a4428,0,.15,-.01),K.box(.06,.08,.1,0x5a3a20,0,.3,-.02),K.box(.05,.4,.06,0x7a5030,0,-.16,0),K.box(.035,.8,.035,0x3a3a42,0,-.38,.035),K.box(.045,.05,.05,0x2a2a30,0,-.78,.035),K.box(.03,.06,.05,0xb8a040,0,.02,.05));
 g.rotation.x=Math.PI;g.userData.muzzle=K.V(0,-.8,.035);return g}
function gruntBuild(K){const {g,b}=person(K,{top:WHT,pants:0xe4e4e0,sleeve:WHT,cuff:WHT,hand:SKN,skin:SKN,shoe:0x2a2a30,hip:.88,legH:.82,neck:.7,eye:0x2a2a2a,brow:0x3a2a1a,mouth:0x8a5a50,bw:.36,bd:.22});
 // the sailor collar flap behind, the blue neckerchief in front, the white cap with the blue band
 b.body.add(K.box(.3,.16,.02,0x2a4a9a,0,.48,-.125));for(const sd of [-1,1]){const n=K.box(.06,.16,.02,0x2a4a9a,sd*.05,.44,.125);n.rotation.z=sd*.45;b.body.add(n)}b.body.add(K.box(.07,.06,.025,0x2a4a9a,0,.36,.13));
 b.head.add(K.box(.3,.05,.27,0x3a2a1a,0,.27,-.01),K.box(.31,.09,.29,WHT,0,.33,-.01),K.box(.315,.04,.295,0x2a4a9a,0,.29,-.01),K.box(.24,.02,.08,WHT,0,.29,.17));
 b.grip=musket(K);b.aRf.add(b.grip);g.userData.b=b;return g}
F.marine_grunt={height:1.8,build:K=>gruntBuild(K)};

// Marine Rifle: the captain throws his arm up; three riflemen run in beside him, drop to one knee, level their
// muskets and, on his arm coming down, fire as one: smoke from the muzzles, lead balls streaking into the enemy
MV.marine_rifle=(K,me,foe)=>{const o0=me.o;hold(K,me,2.6);
 swing(K,me,[[0,REST],[.25,{aR:-2.7,aRz:.2,aRf:-.3,look:.1,lean:-.05}],[.85,{aR:-2.75,aRz:.2,aRf:-.2,look:.1}],[1.0,{aR:-1.45,aRz:-.15,aRf:0,lean:.12,look:0},'snap'],[1.6,{aR:-1.4,aRf:0,lean:.08}],[2.2,REST]],{rate:14});
 const f=fwd(K,me),men=[];
 for(let i=0;i<3;i++){const to=beside(K,me,foe,.85+i*.55),away=to.clone().sub(me.pos).setY(0).normalize(),from=to.clone().addScaledVector(away,2.6);
  const n=spawn(K,'marine_grunt',from,K.toward(me));n.full=true;n.pose={...REST,gx:Math.PI};men.push(n);enterRun(K,n,from,to,.05+i*.07,.5);
  // kneel and level the musket: stock to the shoulder, left hand under the barrel
  K.at(.65+i*.04,()=>{if(!n.o.parent)return;face(n,foe.pos);n.pose={aR:-1.5,aRz:-.12,aRf:-.15,aL:-1.45,aLz:-.42,aLf:-.55,gx:0,crouch:.32,lean:.06,lL:-.9,lR:.3,look:.02}});
  K.at(1.0+i*.035,()=>{if(!n.o.parent||me.o!==o0)return;const mz=n.b.grip.localToWorld(n.b.grip.userData.muzzle.clone());const to=K.chest(foe).add(K.V(0,(i-1)*.12,(Math.random()-.5)*.2));
   n.pose={...n.pose,aR:-1.65,aRf:-.3,lean:-.04};K.at(.12,()=>{if(n.o.parent)n.pose={...n.pose,aR:-1.5,aRf:-.15,lean:.06}});
   const fl=glowBox(K,.12,.12,.12,0xffc060,mz.x,mz.y,mz.z,.85);fl.castShadow=false;K.add(fl,(e)=>{fl.material.opacity=.85*(1-e.t/.08);return e.t<.08});
   for(let j=0;j<6;j++){const s=fxBox(K,.16,.16,.16,j%2?0xd8d8d8:0xb8b8bc,.75);s.castShadow=false;s.position.copy(mz);const v=to.clone().sub(mz).normalize().multiplyScalar(.6+Math.random()*.5).add(K.V((Math.random()-.5)*.3,.25+Math.random()*.2,(Math.random()-.5)*.3));
    K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);v.multiplyScalar(.96);s.scale.setScalar(1+e.t*2.2);s.material.opacity=.75*(1-e.t/1.1);return e.t<1.1})}
   const ball=glowBox(K,.13,.13,.13,0xfff6d8,mz.x,mz.y,mz.z,1);ball.castShadow=false;K.add(ball,(e)=>{const u=clamp01(e.t/.22);ball.position.lerpVectors(mz,to,u);const tr=fxBox(K,.09,.09,.09,0xfff0c0,.7);tr.castShadow=false;tr.position.copy(ball.position);K.add(tr,(e2)=>{tr.material.opacity=.7*(1-e2.t/.2);return e2.t<.2});
    if(u>=1){if(i===0){K.impact(.07,1.8);K.knock(foe,.25,.04)}spray(K,to,0x9a1020,1);return false}return true})});
  // shoulder arms and run off the way they came
  K.at(1.7+i*.05,()=>{if(n.o.parent)n.pose={...REST,gx:Math.PI}});S3.ex(K,n,me,1.9+i*.08,'run')}
 return 1.02};
// Seastone Cuffs: he snatches the cuffs off his belt and hurls them; they spin through the air on their chain, snap
// shut round the enemy's wrists, and the seastone drains them so they sink to their knees, then the cuffs drop away
function cuffRing(K){const m=new K.T.Mesh(new K.T.TorusGeometry(.1,.04,6,12),K.M(0x8a9ab0));m.castShadow=false;return m}
function link(K){const geo=new K.T.TorusGeometry(.05,.02,5,10);geo.rotateY(Math.PI/2);geo.scale(1,1,1.5);const m=new K.T.Mesh(geo,K.M(0x8a96a4));m.castShadow=false;return m}
function chainBetween(K,links,a,c,sag){const n=links.length;for(let i=0;i<n;i++){const u=(i+.5)/n,p=a.clone().lerp(c,u);p.y-=Math.sin(u*Math.PI)*sag;const q=a.clone().lerp(c,Math.min(1,u+.05));q.y-=Math.sin(Math.min(1,u+.05)*Math.PI)*sag;links[i].position.copy(p);links[i].lookAt(q);links[i].rotateZ(i%2?Math.PI/2:0)}}
MV.seastone=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);
 swing(K,me,[[0,REST],[.18,{aR:-.15,aRz:.3,aRf:-.9,twist:.3,crouch:.08}],[.32,{aR:.5,aRz:.2,aRf:-.4,twist:.5,crouch:.15,lean:-.05},'io'],[.44,{aR:-1.6,aRz:-.1,aRf:-.1,twist:-.35,lean:.2},'snap'],[.8,{aR:-1.2,aRf:-.2,twist:-.2,lean:.1}],[1.6,REST]],{rate:16});
 K.at(.44,()=>{if(me.o!==o0)return;const a=K.hand(me,'aR');const G=K.group();G.position.copy(a);const r1=cuffRing(K),r2=cuffRing(K);const links=[];for(let i=0;i<6;i++){const l=link(K);links.push(l);G.add(l)}G.add(r1,r2);
  const to=K.chest(foe),mid=a.clone().lerp(to,.5).add(K.V(0,.4,0));let locked=0;
  K.add(G,(e)=>{const t=e.t;
   if(t<.34){const u=t/.34,p=a.clone().lerp(mid,u).lerp(mid.clone().lerp(to,u),u);const sp=t*18,R=.28;const o1=K.V(Math.cos(sp)*R,Math.sin(sp)*R*.4,Math.sin(sp)*R),o2=o1.clone().negate();
    r1.position.copy(o1);r2.position.copy(o2);r1.rotation.set(sp,sp*.7,0);r2.rotation.set(-sp,sp*.5,0);G.position.copy(p);G.scale.setScalar(1.5);chainBetween(K,links,o1,o2,0);
    const tr=fxBox(K,.08,.08,.08,0xc8e0f0,.55);tr.castShadow=false;tr.position.copy(p);K.add(tr,(e2)=>{tr.material.opacity=.55*(1-e2.t/.15);return e2.t<.15});return true}
   if(!locked){locked=1;G.position.set(0,0,0);G.scale.setScalar(1);K.impact(.05,1.2);K.flag(foe,'hold',1.7);K.pose(foe,{aR:-.75,aRz:-.32,aRf:-.55,aL:-.75,aLz:.32,aLf:-.55,crouch:.42,lean:.32,look:-.3},1.5);
    for(let j=0;j<10;j++){const s=fxBox(K,.06,.06,.06,0xa8c0d8,.8);s.castShadow=false;s.position.copy(to);const v=K.V((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2);K.add(s,(e2,dt)=>{v.y-=5*dt;s.position.addScaledVector(v,dt);s.material.opacity=.8*(1-e2.t/.35);return e2.t<.35})}}
   // locked on: one cuff on each wrist, the chain sagging between; a dull blue-grey drain rises off the enemy
   const h1=K.hand(foe,'aR').add(K.V(0,.06,0)),h2=K.hand(foe,'aL').add(K.V(0,.06,0));const drop=t>1.95?(t-1.95)*(t-1.95)*8:0;h1.y-=drop;h2.y-=drop;r1.position.copy(h1);r2.position.copy(h2);r1.rotation.set(Math.PI/2,0,0);r2.rotation.set(Math.PI/2,0,0);chainBetween(K,links,h1,h2,.08+drop*.1);
   if(t<1.9&&Math.random()<.35){const s=fxBox(K,.07,.07,.07,0x7a90a8,.5);s.castShadow=false;s.position.copy(K.chest(foe)).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.6,(Math.random()-.5)*.3));K.add(s,(e2)=>{s.position.y+=.012;s.material.opacity=.5*(1-e2.t/.5);return e2.t<.5})}
   const op=1-clamp01((t-2.1)/.25);for(const m of [r1,r2,...links]){m.material.transparent=true;m.material.opacity=op}return t<2.35})});
 return .78};
MV.marine_saber=(K,me,foe)=>{const o0=me.o;hold(K,me,2.3);
 const show=(t,on)=>K.at(t,()=>{if(me.o!==o0)return;me.b.grip.visible=on;me.b.sheathHilt.visible=!on});
 swing(K,me,[[0,REST],[.2,{twist:.35,crouch:.08}],[.45,{twist:-.2,crouch:.12,lean:.15}],[.62,{twist:-.5,lean:.3,crouch:.2},'snap'],[.9,{twist:.45,lean:.15,crouch:.12},'snap'],[1.3,{twist:.1,lean:0,crouch:0}],[2.0,REST]],{rate:14});
 show(.36,true);
 K.at(.3,()=>{if(me.o!==o0)return;runTo(K,me,spotBy(K,me,foe,1.6),0,.28,1.8)});
 S3.sword.cut(K,me,[[.05,{h:[-.18,-.22,.15],d:[-.15,-.45,-.88]}],[.22,{h:[-.2,-.2,.18],d:[-.15,-.45,-.88]}],[.42,{h:[.5,.32,.08],d:[.72,.58,-.36],ease:'io'}],[.6,{h:[-.12,.05,.72],d:[-.5,-.5,.7],ease:'snap'}],[.72,{h:[-.36,-.18,.55],d:[-.72,-.55,.42],ease:'out'}],
  [.88,{h:[.36,.28,.6],d:[.8,.35,.45],ease:'snap'}],[1.02,{h:[.45,.4,.3],d:[.6,.65,-.35],ease:'out'}],[1.4,{h:[.3,.15,.35],d:[.1,.85,.4]}],[1.75,{h:[-.18,-.22,.15],d:[-.15,-.45,-.88]}],[2.0,{h:[-.18,-.22,.15],d:[-.15,-.45,-.88]}]],{blend:.1});
 smear(K,me,.5,.72,0xe8eef8,.16,.9,.25);smear(K,me,.8,1.0,0xe8eef8,.16,.9,.25);
 K.at(.6,()=>{if(me.o!==o0)return;K.impact(.08,2);K.knock(foe,.15,.02);spray(K,K.chest(foe),0x9a1020,1)});
 K.at(.88,()=>{if(me.o!==o0)return;K.impact(.1,2.4);K.knock(foe,.35,.08);spray(K,K.chest(foe),0x9a1020,1)});
 show(1.5,false);return .6};

// ---------------- Gifters ----------------
const GSK=0xc89070,GSK2=0xa87050,HORN=0xe8dcc0,VEST=0x3a2a4a,FUR=0xd8c8a8;
function gifterBuild(K){const {g,b}=person(K,{top:GSK,pants:0x3a3440,sleeve:GSK,cuff:GSK,hand:GSK,skin:GSK,shoe:0x2a2018,hip:.9,legH:.84,neck:.7,eye:0x2a1a10,brow:0x2a1a10,mouth:0x5a1a14,bw:.46,bd:.28,mw:.12,browTilt:-.3});
 // a bare chest with heavy pecs and abs under an open vest with a fur collar; a red sash; arm muscle
 for(const sd of [-1,1]){b.body.add(K.box(.18,.12,.03,GSK2,sd*.1,.44,.15));for(let i=0;i<3;i++)b.body.add(K.box(.08,.06,.025,GSK2,sd*.05,.32-i*.08,.152));b.body.add(K.box(.08,.52,.3,VEST,sd*.2,.3,0));}
 b.body.add(K.box(.48,.52,.04,VEST,0,.3,-.15));for(let i=0;i<7;i++){const a=i/6*Math.PI;b.body.add(K.box(.1,.08,.1,FUR,Math.cos(a)*.22,.58,-.02+Math.sin(a)*.1-.04))}
 b.body.add(K.box(.48,.1,.3,0x8a2a2a,0,.04,0),K.box(.12,.2,.03,0x8a2a2a,.14,-.06,.15));
 for(const [a,f] of [[b.aL,b.aLf],[b.aR,b.aRf]]){a.add(K.box(.17,.24,.17,GSK,0,-.13,0));f.add(K.box(.15,.18,.15,GSK,0,-.08,0),K.box(.16,.06,.16,0x2a2018,0,-.2,0))}
 for(const l of [b.lLk,b.lRk])if(l)l.add(K.box(.17,.08,.17,0xb8a888,0,-.3,0));
 // bull horns sweeping out and forward, small ears, a nose ring, a wide grin of teeth
 for(const sd of [-1,1]){let p=K.V(sd*.14,.27,0);const segs=[[.1,.02,0],[.08,.03,.04],[.03,.05,.06],[-.01,.04,.05]];segs.forEach(([dx,dy,dz],i)=>{const w=.09-i*.017,q=p.clone().add(K.V(sd*dx,dy,dz));const h=K.box(w,w,p.distanceTo(q)+.03,i>2?0x8a7a5a:HORN,0,0,0);h.position.copy(p).lerp(q,.5);h.lookAt(q);b.head.add(h);p=q});
  const e=K.box(.04,.06,.09,GSK2,sd*.16,.2,-.02);e.rotation.z=sd*.6;b.head.add(e)}
 b.head.add(K.box(.12,.07,.04,GSK2,0,.11,.15),K.ball(.035,GOLD,0,.065,.17,1),K.box(.1,.018,.012,0xf0ece0,0,.082,.14),K.box(.3,.06,.27,0x2a1a10,0,.29,-.02));
 b.mouth=b.head.children.find(m=>m.position&&Math.abs(m.position.y-.072)<.002&&Math.abs(m.position.z-.137)<.002);
 g.scale.setScalar(1.22);g.userData.b=b;return g}
F.gifter={height:2.2,build:K=>gifterBuild(K)};
// the elephant Gifter (anime, the card art): a big yellow elephant's head with deep wrinkles, white tusks curving out
// and up, huge flapping ears, small dark eyes, and a long thick trunk; a brute's body in a leopard-print wrap
const ELY=0xe8c848,ELY2=0xc8a434,ELY3=0xa88a2a,LEO=0xe0a040,LEOS=0x5a3a1a;
function elephBuild(K){const {g,b}=person(K,{top:LEO,pants:0x3a3440,sleeve:ELY,cuff:ELY,hand:ELY,skin:ELY,shoe:0x2a2018,hip:.9,legH:.84,neck:.72,eye:0x1a1a1a,brow:ELY2,mouth:ELY2,bw:.5,bd:.32});
 // leopard-print wrap: rosettes over the torso, a red sash
 for(let i=0;i<14;i++){const x=((i*37)%9-4)*.05,y=.12+((i*53)%10)*.045,sd=i%2?1:-1;b.body.add(K.box(.04,.035,.012,LEOS,x,y,sd*.168))}b.body.add(K.box(.52,.1,.34,0x9a2a2a,0,.04,0));
 for(const [a,f] of [[b.aL,b.aLf],[b.aR,b.aRf]]){a.add(K.box(.18,.26,.18,ELY,0,-.13,0));f.add(K.box(.16,.2,.16,ELY,0,-.08,0))}
 // the head: a rounded dome (12-sided) wider than the man's, wrinkle bands across the brow and the trunk root
 const H=b.head;H.add(K.cyl(.24,.22,.36,ELY,0,.17,.02,12));H.add(K.cyl(.22,.2,.06,ELY2,0,.36,.02,12));for(let i=0;i<3;i++)H.add(K.box(.3-i*.04,.018,.03,ELY3,0,.25-i*.035,.24));
 for(const sd of [-1,1]){H.add(K.box(.05,.035,.02,0x1a1a1a,sd*.12,.24,.225),K.box(.06,.012,.02,ELY3,sd*.12,.27,.226));
  // ears: big fans on a hinge at the side of the head, flapped through b.ears
  const ear=K.group();ear.position.set(sd*.22,.2,-.02);H.add(ear);for(let i=0;i<4;i++){const L=.42-i*.07;ear.add(K.box(.03,L,.11,i%2?ELY2:ELY,sd*.02,-.02-i*.02,-.05-i*.1));}ear.rotation.y=sd*.35;(b.ears||(b.ears=[])).push(ear);
  // tusks curving out and up from the corners of the mouth
  const tk=K.group();tk.position.set(sd*.11,.06,.2);H.add(tk);let p=K.V(0,0,0);for(let i=0;i<4;i++){const q=p.clone().add(K.V(sd*.025,i>1?.05:-.01,.07));const s=K.box(.05-i*.008,.05-i*.008,p.distanceTo(q)+.02,0xf6f2e2,0,0,0);s.position.copy(p).lerp(q,.5);s.lookAt(tk.localToWorld?q:q);tk.add(s);p=q}}
 // the trunk: ten rounded rings tapering to the tip, hung from the middle of the face; b.trunk drives it
 const tr=[];let par=H;for(let i=0;i<10;i++){const s=K.group();s.position.set(0,i?-.14:.12,i?0:.24);par.add(s);const r=.11-i*.0065;s.add(K.cyl(r,r*.94,.15,i%2?ELY:ELY2,0,-.07,0,10));if(i%2)s.add(K.cyl(r*1.02,r*1.02,.015,ELY3,0,-.02,0,10));tr.push(s);par=s}
 const tip=K.cyl(.05,.06,.05,ELY3,0,-.16,0,10);tr[9].add(tip);b.tip=tip;tr.forEach((s,i)=>s.rotation.x=i<4?-.05:-.12);b.trunk=tr;
 g.scale.setScalar(1.3);g.userData.b=b;return g}
F.gift_eleph={height:2.35,build:K=>elephBuild(K)};


// Smile Fruit Horns: he drops his head, paws the ground, then charges horns-first and tosses the enemy with a jerk of
// the neck
MV.gift_horn=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);
 // the bull Gifter drops his whole upper body level with the ground so the horns point straight at the enemy, paws
 // the boards twice with a snort, charges head-first, rams the horns into them and tosses them with a jerk of the neck
 swing(K,me,[[0,REST],[.22,{lean:.75,look:-.55,crouch:.3,aR:.85,aL:.85,aRz:.3,aLz:-.3,aRf:-.4,aLf:-.4}],[.34,{lean:.8,look:-.6,crouch:.3,lR:.55,aR:.85,aL:.85}],[.44,{lean:.8,look:-.6,crouch:.3,lR:-.15}],[.52,{lean:.82,look:-.6,crouch:.3,lR:.55}],[.6,{lean:.82,look:-.6,crouch:.3,lR:-.1}],
  [.66,{lean:.95,look:-.65,crouch:.32,aR:1.0,aL:1.0,aRz:.35,aLz:-.35}],[.98,{lean:.95,look:-.65,crouch:.3}],[1.06,{lean:.25,look:.55,crouch:.05,aR:-.3,aL:-.3,aRz:.5,aLz:-.5},'snap'],[1.35,{lean:.05,look:.25}],[1.8,REST]],{rate:16});
 const snort=()=>{if(me.o!==o0)return;const h=K.head(me),d=fwd(K,me);for(const s2 of [-1,1]){const p=fxBox(K,.08,.08,.08,0xe8e4dc,.7);p.castShadow=false;p.position.copy(h).addScaledVector(d,.25).add(K.V(s2*.05,-.12,0));const v=d.clone().multiplyScalar(1.2).add(K.V(s2*.3,-.2,0));K.add(p,(e,dt)=>{p.position.addScaledVector(v,dt);p.scale.setScalar(1+e.t*3);p.material.opacity=.7*(1-e.t/.5);return e.t<.5})}};
 K.at(.36,()=>{if(me.o===o0){K.dust(me.pos,5,.18);snort()}});K.at(.54,()=>{if(me.o===o0){K.dust(me.pos,5,.18);snort()}});
 K.at(.66,()=>{if(me.o!==o0)return;runTo(K,me,spotBy(K,me,foe,1.15),0,.36,1.3);K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.6)K.dust(me.pos,1,.16);return e.t<.36})});
 K.at(1.02,()=>{if(me.o!==o0)return;K.impact(.16,3.2);K.knock(foe,.5,1.1,.9);spray(K,K.chest(foe),0x9a1020,1);K.dust(foe.pos,9,.26);K.flatRing(foe.pos.clone().setY(.1),0xd8c8a8,1.1,.4,.45)});
 return 1.02};
// Elephant Hakkushon: the elephant Gifter lumbers in beside the enemy and squares up to them, rears his trunk up over
// his head, whips it down on them like a club, then lifts it at their face, sucks in a huge breath (chest swelling,
// ears flaring, head back) and sneezes - "hakkushon" - a blast of air that blows them off their feet; a shake of the
// head and he lumbers off
MV.gift_club=(K,me,foe)=>{const o0=me.o;hold(K,me,3.0);
 const f=fwd(K,me),sd=beside(K,me,foe,1).sub(me.pos).setY(0).normalize();
 const to=foe.pos.clone().addScaledVector(f,-2.8).addScaledVector(sd,.2).setY(0),from=to.clone().addScaledVector(sd,3.2).addScaledVector(f,-1.4);
 const n=spawn(K,'gift_eleph',from,K.toward(me));n.full=true;n.pose={...REST};enterRun(K,n,from,to,.05,.75);const B=n.b,tr=B.trunk;
 const look=()=>{const d=foe.pos.clone().sub(n.o.position);n.o.rotation.y=Math.atan2(d.x,d.z)};
 let bend=(fn)=>tr.forEach((s,i)=>s.rotation.x=fn(i));const ears=(a)=>B.ears&&B.ears.forEach((e,i)=>e.rotation.y=(i?1:-1)*a);
 const rest=i=>i<4?-.05:-.12,up=i=>i===0?-.9:-.32,down=i=>i===0?-1.2:(i<6?-.06:.3),aim=i=>i===0?-1.35:-.04;
 // CLIP-1219 (the owner 12-19: "elephant hakkushon clips through the enemy"): he used to square up 1.45 m away with a trunk
 // about 2.4 m long, so it ran straight through the enemy's head and on past them. He now stands 2.8 m off, the club
 // curls its end down onto them, and after every pose the trunk curls its outer rings down and back
 // until no ring is inside the enemy's body, so the club lands on top of them and the sneeze stops at their face.
 const wp=new K.T.Vector3();const inBody=()=>{n.o.updateMatrixWorld(true);const top=foe.pos.y+foe.h*1.02+.2;
  for(const s of tr.concat(B.tip?[B.tip]:[])){s.getWorldPosition(wp);const dx=wp.x-foe.pos.x,dz=wp.z-foe.pos.z;if(wp.y<top&&wp.y>foe.pos.y-.05&&dx*dx+dz*dz<.36*.36)return true}return false};
 const clear=()=>{for(let k=0;k<16&&inBody();k++)for(let i=3;i<tr.length;i++)tr[i].rotation.x+=.07};
 const bend0=bend;bend=fn=>{bend0(fn);clear()};
 let from0=rest;const lerpB=(a,c,k)=>bend(i=>a(i)+(c(i)-a(i))*k);
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;const t=e.t;if(t>.8&&t<2.7)look();
  if(t>.8&&t<1.2){const k=ease((t-.8)/.4);lerpB(rest,up,k);n.pose={...REST,lean:-.2*k,look:.35*k}}
  else if(t>=1.2&&t<1.34){const k=Math.pow((t-1.2)/.14,1.6);lerpB(up,down,Math.min(1,k));n.pose={...REST,lean:.3,look:-.25,crouch:.08}}
  else if(t>=1.5&&t<1.9){const k=ease((t-1.5)/.4);lerpB(down,aim,k);n.pose={...REST,lean:-.28*k,look:.3*k,crouch:0};B.body.scale.set(1+.08*k,1+.04*k,1+.14*k);ears(.35+.9*k);if(B.tip)B.tip.scale.setScalar(1+.5*k)}
  else if(t>=1.9&&t<2.05){const k=(t-1.9)/.15;bend(i=>aim(i)+Math.sin(t*60+i)*.03);n.pose={...REST,lean:.32,look:-.08};B.body.scale.set(1.08-.08*k,1.04-.04*k,1.14-.14*k);ears(1.25-.5*k);if(B.tip)B.tip.scale.setScalar(1.5-.5*k)}
  else if(t>=2.1&&t<2.5){const k=ease((t-2.1)/.4);lerpB(aim,rest,k);ears(.35+Math.sin(t*28)*.3*(1-k));n.pose={...REST,look:Math.sin(t*22)*.12*(1-k)}}
  return t<2.7});
 K.at(1.32,()=>{if(!n.o.parent)return;K.impact(.12,2.6);K.knock(foe,.2,.02);K.pose(foe,{crouch:.3,lean:.3,look:-.25},.5);K.dust(foe.pos,7,.22);K.flatRing(foe.pos.clone().setY(.12),0xd8c8a8,1.2,.4,.5)});
 // the sneeze: a wide cone of air out of the trunk - rings that swell as they travel, streaks, spray - and the enemy
 // is blown off their feet; the dust along the ground is pushed the same way
 K.at(1.95,()=>{if(!n.o.parent)return;const tip=B.tip.localToWorld(K.V(0,-.03,0)),dir=K.chest(foe).sub(tip).normalize();K.impact(.16,3.2);K.knock(foe,1.6,.45,.6);K.pose(foe,{lean:-.5,look:.4,aR:-1.2,aL:-1.2},.2);
  for(let i=0;i<6;i++)K.at(i*.045,()=>{const r=K.ring(tip.clone().addScaledVector(dir,.35+i*.55),0xf4f8ff,.55+i*.42,.65,.9);if(r&&r.lookAt)r.lookAt(r.position.clone().add(dir))});
  for(let j=0;j<22;j++){const s=fxBox(K,.07,.07,.45,0xeef4ff,.8);s.castShadow=false;s.position.copy(tip);const v=dir.clone().multiplyScalar(6+Math.random()*4).add(K.V((Math.random()-.5)*2,(Math.random()-.5)*1.1,(Math.random()-.5)*2));s.lookAt(tip.clone().add(v));
   K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.material.opacity=.8*(1-e.t/.5);return e.t<.5})}
  for(let j=0;j<12;j++){const d=fxBox(K,.05,.05,.05,0xdfe8d0,.85);d.castShadow=false;d.position.copy(tip);const v=dir.clone().multiplyScalar(3.5).add(K.V((Math.random()-.5)*1.4,(Math.random()-.2),(Math.random()-.5)*1.4));K.add(d,(e,dt)=>{v.y-=6*dt;d.position.addScaledVector(v,dt);d.material.opacity=.85*(1-e.t/.6);return e.t<.6&&d.position.y>.03})}
  const gd=dir.clone().setY(0).normalize();for(let i=0;i<5;i++)K.at(.05+i*.05,()=>K.dust(foe.pos.clone().addScaledVector(gd,-.6+i*.4),3,.2))});
 K.at(2.6,()=>{if(n.o.parent){n.pose={...REST};B.body.scale.set(1,1,1)}});S3.ex(K,n,foe,2.7,'run');
 return 1.32};
// Smile Feast: he pulls a SMILE fruit from his sash, crams it into his mouth in three big bites, and the fruit's curse
// takes him: he throws his head back in a helpless laughing fit as his wounds close
function smileFruit(K){const g=K.group();g.position.set(0,-.38,.07);const parts=[];for(const [x,y,z] of [[-.04,.04,0],[.04,.04,0],[-.04,-.04,0],[.04,-.04,0]]){const p=K.group();p.position.set(x,y,z);const c=K.box(.09,.09,.13,0x7a1018,0,0,0);p.add(c);for(const [a,b2] of [[.046,.02],[-.02,.046]])p.add(K.box(.03,.03,.01,0xf0a030,a*Math.sign(x||1)*.5,b2*Math.sign(y||1)*.5,.068));g.add(p);parts.push(p)}
 g.add(K.box(.02,.06,.02,0x3a2a10,0,.1,0),K.box(.06,.02,.04,0x3a6a2a,.03,.12,0));g.userData.parts=parts;g.visible=false;return g}
MV.gift_feast=(K,me,foe)=>{const o0=me.o;hold(K,me,3.1);
 const fr=smileFruit(K);me.b.aRf.add(fr);
 swing(K,me,[[0,REST],[.2,{aR:.2,aRz:.25,aRf:-.6,look:-.15}],[.45,{aR:-.5,aRz:-.1,aRf:-1.1,look:0}],[.7,{aR:-1.2,aRz:-.25,aRf:-1.95,look:-.05}],
  [.85,{aR:-1.1,aRz:-.25,aRf:-1.7,look:.05}],[1.0,{aR:-1.2,aRz:-.25,aRf:-1.95,look:-.05}],[1.15,{aR:-1.1,aRz:-.25,aRf:-1.7,look:.05}],[1.3,{aR:-1.2,aRz:-.25,aRf:-1.95,look:-.05}],[1.45,{aR:-.6,aRz:0,aRf:-.6}],[2.7,{look:-.15,lean:.4,crouch:.2,aR:-.45,aL:-.45,aRz:-.6,aLz:.6,aRf:-1.6,aLf:-1.6}],[3.0,REST]],{rate:16});
 K.at(.3,()=>{if(me.o===o0)fr.visible=true});
 [.78,1.08,1.38].forEach((t,i)=>K.at(t,()=>{if(me.o!==o0)return;const p=fr.userData.parts[i];if(p)p.visible=false;if(i===2)fr.userData.parts[3].visible=false;
  for(let j=0;j<4;j++){const d=fxBox(K,.04,.04,.04,j%2?0x7a1018:0xf0a030,.9);d.castShadow=false;d.position.copy(K.head(me));const v=K.V((Math.random()-.5)*1.2,Math.random()*.8,(Math.random()-.5)*1.2);K.add(d,(e,dt)=>{v.y-=7*dt;d.position.addScaledVector(v,dt);return d.position.y>.03&&e.t<.6})}}));
 K.at(1.5,()=>{fr.parent&&fr.parent.remove(fr)});
 // the SMILE takes him: he throws his head back, mouth wide, eyes screwed shut, both hands clutching his belly, and his
 // whole body shakes with helpless laughter; tears fly from his eyes; then he doubles over still laughing, and the
 // wounds close
 K.at(1.48,()=>{if(me.o!==o0)return;K.pose(me,{look:.55,lean:-.3,aR:-.55,aL:-.55,aRz:-.55,aLz:.55,aRf:-1.5,aLf:-1.5,crouch:.05},.25)});
 K.at(2.15,()=>{if(me.o!==o0)return;K.pose(me,{look:-.2,lean:.45,crouch:.22,aR:-.45,aL:-.45,aRz:-.6,aLz:.6,aRf:-1.6,aLf:-1.6},.25)});
 K.at(1.5,()=>{if(me.o!==o0)return;const m=me.b.mouth;const y0=m?m.scale.y:1,x0=m?m.scale.x:1;healGlow(K,me,0x7ad870,.2,1.3,.35);const b0=me.o.position.y;
  K.add(K.group(),(e)=>{if(me.o!==o0)return false;const t=e.t,on=t<1.25;if(m){m.scale.y=on?4+Math.abs(Math.sin(t*22))*2.5:y0;m.scale.x=on?1.6:x0}
   me.b.body.rotation.z=on?Math.sin(t*31)*.06:0;if(me.b.head)me.b.head.rotation.z=on?Math.sin(t*27+1)*.1:0;
   if(on&&Math.random()<.35){const h=K.head(me);for(const sd of [-1,1]){const d=fxBox(K,.04,.06,.04,0x9ad8ff,.9);d.castShadow=false;d.position.copy(h).add(K.V(sd*.12,.05,0));const v=K.V(sd*(1+Math.random()),1.2+Math.random(),(Math.random()-.5));K.add(d,(e2,dt)=>{v.y-=7*dt;d.position.addScaledVector(v,dt);return e2.t<.6&&d.position.y>.05})}}
   return t<1.3})});
 return 1.55};

// ---------------- King the Wildfire ----------------
// King's suit is dark navy leather (not black), studded with rows of silver rivets: a double-breasted front with two
// columns of pale buttons, a Beasts Pirates skull-and-crossbones patch on each breast, big round shoulder pads with
// pale spikes, riveted straps round the boots. The mask is grey-blue metal: a ring of short spikes round the crown, a
// spike on the brow, round eye holes, a riveted breathing grille over the mouth. Long white hair falls out the back.
// The wings are huge and black, real feathers; between them a round blaze of fire burns on his back.
const KN=0x30375a,KN2=0x444d74,KN3=0x222842,KST=0xb8bccb,KMK=0x58607a,KMK2=0x7a829a,KSK=0x7a4a3a,KHW=0xf0f0f2,KP=0x6a4aa8,KFE=0x14151d,KFE2=0x23253a,KFE3=0x3a3f5a;
function spike(K,par,x,y,z,len,rx,rz,w=.05,col=KST){const s=K.cone(w,len,col,0,0,0,6);s.position.set(x,y,z);s.rotation.set(rx,0,rz);s.translateY(len/2);par.add(s);return s}
function stud(K,par,x,y,z){const s=K.box(.026,.026,.016,KST,x,y,z);par.add(s);return s}
function skullPatch(K,par,x,y,z){par.add(K.box(.085,.085,.012,0x1a1a22,x,y,z),K.box(.05,.04,.012,0xf0f0f0,x,y+.008,z+.006),K.box(.012,.012,.01,0x1a1a22,x-.012,y+.01,z+.013),K.box(.012,.012,.01,0x1a1a22,x+.012,y+.01,z+.013));
 for(const s of [-1,1]){const bn=K.box(.075,.012,.01,0xf0f0f0,x,y-.022,z+.006);bn.rotation.z=s*.6;par.add(bn)}}
function kingSword(K){const g=K.group();g.position.y=-.32;const s=K.group();s.position.y=-.01;g.add(s);
 // a long purple-wrapped grip with diamond binding, a round gold guard, then a long curved single-edged blade
 s.add(K.box(.055,.24,.055,KP,0,.09,0));for(let i=0;i<4;i++){const d=K.box(.03,.03,.06,0xd8c8f0,0,.0+i*.06,0);d.rotation.x=.78;s.add(d)}s.add(K.box(.07,.05,.07,GOLD,0,.22,0));
 const tb=K.cyl(.1,.1,.03,GOLD,0,-.045,0,10);s.add(tb);s.add(K.box(.07,.04,.07,0x8a7a3a,0,-.07,0));
 const bl=K.group();bl.position.y=-.08;s.add(bl);const L=1.25;
 // ONE continuous blade: a curved single-edged profile (spine curving back, the width tapering into a raked point)
 // extruded to the blade's thickness, so nothing along it can separate or float
 const T=K.T,sh=new T.Shape(),N=16,C=.17,W=t=>.095*(1-t*.25)*(t>.9?Math.max(0,(1-t)/.1):1);
 for(let i=0;i<=N;i++){const t=i/N;sh[i?'lineTo':'moveTo'](C*t*t,-L*t)}for(let i=N;i>=0;i--){const t=i/N;sh.lineTo(C*t*t-W(t),-L*t)}
 const geo=new T.ExtrudeGeometry(sh,{depth:.022,bevelEnabled:true,bevelThickness:.006,bevelSize:.006,bevelSegments:1});geo.translate(.0475,0,-.011);
 const blm=K.box(.1,.1,.02,0xd0d4e0);blm.geometry=geo;blm.rotation.y=-Math.PI/2;bl.add(blm);
 // the dark edge bevel: a narrow strip of the same outline set along the cutting edge, slightly proud of the faces
 const sh2=new T.Shape();for(let i=0;i<=N;i++){const t=i/N;sh2[i?'lineTo':'moveTo'](C*t*t-W(t),-L*t)}for(let i=N;i>=0;i--){const t=i/N;sh2.lineTo(C*t*t-W(t)+Math.min(.022,W(t)*.4),-L*t)}
 const g2=new T.ExtrudeGeometry(sh2,{depth:.034,bevelEnabled:false});g2.translate(.0475,0,-.017);const em=K.box(.1,.1,.02,0x8a90a2);em.geometry=g2;em.rotation.y=-Math.PI/2;bl.add(em);
 g.userData.blade=bl;g.userData.len=L;return g}
// one wing: a bony leading edge with layered coverts and seven long primaries fanning down and out; the group's
// rotation.z spreads it, rotation.y sweeps it forward round the body
function kingWing(K,sd){const w=K.group();const arm=K.group();w.add(arm);arm.add(K.box(.09,.09,.7,KFE2,0,0,0));arm.children[0].position.set(sd*.0,0,0);
 const bone=K.box(.62,.08,.08,KFE2,sd*.31,0,0);w.add(bone);const tipb=K.box(.5,.06,.06,KFE2,0,0,0);tipb.position.set(sd*.82,-.08,0);tipb.rotation.z=-sd*.3;w.add(tipb);w.remove(arm);
 // primaries fan out from the wrist (longest at the tip), secondaries hang along the bone, coverts layer over the top
 for(let j=0;j<9;j++){const k=j/8,len=.45+k*.55,f=K.box(.12,len,.03,j%3===2?KFE3:(j%2?KFE:KFE2),0,0,0);const px=sd*(.1+k*.95),py=-.02-k*.06;f.rotation.z=-sd*(.05+k*k*1.1);f.position.set(px,py,-.015-j*.004);f.translateY(-len/2);w.add(f)}
 for(let j=0;j<7;j++){const f=K.box(.13,.26,.035,j%2?KFE2:KFE3,sd*(.08+j*.13),-.1,.02);f.rotation.z=-sd*(.05+j*.05);w.add(f)}
 for(let j=0;j<5;j++){const f=K.box(.15,.12,.04,KFE3,sd*(.1+j*.15),.0,.03);w.add(f)}
 return w}
function kingBody(K,b){
 // suit: double-breasted front panel, two button columns, skull patches, belt and buckle, rivets
 b.body.add(K.box(.34,.46,.012,KN2,.02,.32,.142));for(const x of [-.08,.1])for(let i=0;i<4;i++)b.body.add(K.box(.035,.035,.014,0xd8dae4,x,.48-i*.1,.153));
 skullPatch(K,b.body,-.2,.48,.141);skullPatch(K,b.body,.2,.48,.141);
 b.body.add(K.box(.47,.07,.3,KN3,0,.08,0),K.box(.08,.06,.012,KST,0,.08,.156));for(let i=0;i<9;i++){stud(K,b.body,-.2+i*.05,.08,.156)}
 for(const sd of [-1,1]){for(let i=0;i<5;i++)stud(K,b.body,sd*.225,.18+i*.08,.1);
  // a big rounded shoulder pad, riveted round the rim, with pale spikes along the top
  const sp=K.group();sp.position.set(sd*.27,.6,0);b.body.add(sp);sp.add(K.cyl(.15,.17,.12,KN2,0,0,0,10),K.cyl(.12,.15,.06,KN,0,.08,0,10));for(let i=0;i<8;i++){const a=i/8*Math.PI*2;stud(K,sp,Math.cos(a)*.165,-.035,Math.sin(a)*.165)}
  for(let i=0;i<4;i++)spike(K,sp,sd*.03,.1,-.09+i*.065,.13+(i===1||i===2?.04:0),-.15,-sd*.55,.035)}
 // a high spiked collar round the neck
 for(let j=0;j<7;j++){const a=j/6*Math.PI;spike(K,b.body,Math.cos(a)*.13,.62,-.02+Math.sin(a)*.09-.04,.07,.15,-Math.cos(a)*.6,.025)}
 // arms: studded sleeves, dark gloves, spiked forearm guards
 for(const [a,f] of [[b.aL,b.aLf],[b.aR,b.aRf]]){a.add(K.box(.15,.06,.15,KN3,0,-.2,0));for(let j=0;j<3;j++)stud(K,a,0,-.06-j*.06,.08);f.add(K.box(.14,.2,.14,KN3,0,-.12,0));for(let j=0;j<2;j++)spike(K,f,0,-.06-j*.09,-.075,.08,-1.35,0,.03)}
 // boots: riveted straps
 for(const l of [b.lLk,b.lRk])if(l)for(let j=0;j<3;j++){l.add(K.box(.16,.035,.17,KN3,0,-.1-j*.11,0));stud(K,l,0,-.1-j*.11,.09)}}
function kingMask(K,b){const H=b.head;
 // the metal helmet: rounded (10-sided) and riveted, the dark skin showing only round the eyes
 H.add(K.cyl(.205,.2,.32,KMK,0,.155,0,10));H.add(K.box(.05,.3,.012,KMK2,0,.16,.208));for(let i=0;i<5;i++)stud(K,H,0,.04+i*.06,.216);
 for(const sd of [-1,1]){H.add(K.cyl(.05,.05,.02,0x14141a,sd*.085,.18,.198,10));H.children[H.children.length-1].rotation.x=Math.PI/2;H.add(K.box(.05,.034,.012,0xe8ecf4,sd*.085,.18,.21),K.box(.022,.026,.012,0x3a6ab8,sd*.085,.18,.218));
  for(let i=0;i<3;i++)stud(K,H,sd*.16,.06+i*.08,.13)}
 // the breathing grille over the mouth
 H.add(K.box(.17,.1,.05,KMK2,0,.07,.2));for(let i=0;i<5;i++)H.add(K.box(.014,.065,.01,0x1a1a22,-.05+i*.025,.07,.228));
 // the crown: a ring of short spikes round the top and one on the brow
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;spike(K,H,Math.cos(a)*.16,.3,Math.sin(a)*.16,.11,Math.sin(a)*.5,-Math.cos(a)*.5,.03)}spike(K,H,0,.27,.19,.13,.9,0,.035);
 // long white hair out of the back of the mask
 for(let i=0;i<7;i++){const x=(i-3)*.04;H.add(S3.fr.strand(K,i%2?KHW:0xdcdce4,[K.V(x,.24,-.19),K.V(x*1.3,.08,-.25),K.V(x*1.5,-.25,-.27),K.V(x*1.6,-.6,-.2+(i%2)*.03)],.035,.012,6))}}
function kingFire(K,par,y,z,s=1){const fire=K.group();fire.position.set(0,y,z);par.add(fire);
 // a round blaze: tongues pointing up from a ring, the hot yellow ones in the middle, orange-red round the rim
 for(let i=0;i<14;i++){const r=i<4?.04:i<9?.13:.2,a=i*2.4,m=flame(K,(i<4?.46:i<9?.4:.3)*s,i<4?0xffd860:i<9?0xffa030:0xff6a1a);m.position.set(Math.cos(a)*r,(i<4?-.05:i<9?-.1:-.12)+Math.sin(a)*r*.5,-(i%3)*.03);m.rotation.set(-.15,0,Math.cos(a)*r*1.2);fire.add(m)}return fire}
function kingBuild(K){const {g,b}=person(K,{top:KN,pants:KN,sleeve:KN,cuff:KN3,hand:KN3,skin:KSK,shoe:KN3,hip:.92,legH:.86,neck:.72,eye:0x3a6ab8,brow:KN,mouth:KN,bw:.46,bd:.28,eh:.035});
 kingBody(K,b);kingMask(K,b);
 const wings=[];for(const sd of [-1,1]){const w=kingWing(K,sd);w.position.set(sd*.1,.52,-.2);w.userData.sd=sd;b.body.add(w);wings.push(w)}b.wings=wings;
 b.fire=kingFire(K,b.body,.8,-.36,1.2);
 b.grip=kingSword(K);b.aRf.add(b.grip);b.blade=b.grip.userData.blade;b.bladeLen=b.grip.userData.len;
 g.scale.setScalar(1.42);g.userData.b=b;return g}
// wing rest: half spread, angled down and back; spread s (0..1) opens them, wrap w (0..1) sweeps them forward
function wingSet(b,spread,wrap){if(b.wings)b.wings.forEach(w=>{const sd=w.userData.sd;w.rotation.set(-.2+wrap*.2,-sd*(.45-wrap*1.55),sd*(.42+spread*.45-wrap*.75))})}
function kingIdle(f,t,dt){const b=f.b,p=f.pose;const k=1-Math.exp(-(f.prate||12)*dt);if(b.grip&&!(f.cutLock&&f.cutLock.aR)){b.grip.rotation.x+=((p.sw??-1.62)-b.grip.rotation.x)*k;b.grip.rotation.z+=((p.swz??0)-b.grip.rotation.z)*k;b.grip.rotation.y+=((p.swy??0)-b.grip.rotation.y)*k;b.aRf.rotation.y-=b.aRf.rotation.y*k}
 if(b.fire){const big=f.kingFire||1;b.fire.children.forEach((m,i)=>{const s0=m.userData.s0||(m.userData.s0=m.scale.x);const s=s0*big;m.scale.set(s*(1+Math.sin(t*13+i*2)*.08),s*(1+Math.sin(t*17+i*3)*.2),s);m.rotation.z=(m.userData.rz??(m.userData.rz=m.rotation.z))+Math.sin(t*5+i)*.15})}
 if(b.wings&&!f.wingLock){f.wSp=(f.wSp??0)+((f.wingSp??0)-(f.wSp??0))*k;f.wWr=(f.wWr??0)+((f.wingWr??0)-(f.wWr??0))*k;wingSet(b,f.wSp+Math.sin(t*1.6)*.03,f.wWr)}}
F.king={height:2.6,idle:kingIdle,build:K=>kingBuild(K)};
S3.sword.STYLE.king={w:1.0,step:.25,back:.45,off:true,wrist:true};
// Pteranodon form (hybrid, as in the anime): the suit and boots stay; the head becomes a purple pteranodon's with a
// long pointed beak (pink tongue in the open mouth), a long crest sweeping back, round blue eyes in the mask's rings,
// spikes on the head; the arms carry great pale lilac wing membranes; the fire still burns at his back
const PT=0x4a3c7c,PT2=0x6a5aa0,PT3=0x34295a,PTM=0xb8b0dc,PTM2=0x9a90c8;
function pteraBuild(K){const {g,b}=person(K,{top:KN,pants:KN,sleeve:PT,cuff:PT,hand:PT,skin:PT,shoe:KN3,hip:.92,legH:.86,neck:.72,eye:0x3a6ab8,brow:PT,mouth:PT,bw:.46,bd:.28,eh:.035});
 kingBody(K,b);const H=b.head;H.add(K.cyl(.16,.16,.3,PT,0,.15,0,10));
 for(const sd of [-1,1]){const r=K.cyl(.06,.06,.03,KMK2,sd*.08,.19,.155,10);r.rotation.x=Math.PI/2;H.add(r);H.add(K.box(.07,.07,.012,0xe8f4ff,sd*.08,.19,.172),K.box(.03,.03,.012,0x2a6ad8,sd*.08,.19,.177))}
 // the beak: upper and lower jaws tapering forward, the lower dropped open over a pink tongue
 const up=K.group();up.position.set(0,.13,.14);H.add(up);for(let i=0;i<6;i++)up.add(K.box(.15-i*.022,.07-i*.006,.1,i<3?PT2:PT,0,-i*.008,.05+i*.09));
 const lo=K.group();lo.position.set(0,.06,.12);lo.rotation.x=.35;H.add(lo);for(let i=0;i<5;i++)lo.add(K.box(.12-i*.02,.04,.1,PT,0,0,.05+i*.09));lo.add(K.box(.07,.02,.28,0xe87aa0,0,.03,.16));b.jaw=lo;
 // the crest sweeping back, spikes along the top of the head
 const cr=K.group();cr.position.set(0,.26,-.06);cr.rotation.x=-.35;H.add(cr);for(let i=0;i<5;i++)cr.add(K.box(.05,.11-i*.016,.13,i%2?PT3:PT,0,i*.02,-.04-i*.12));
 for(let i=0;i<4;i++)spike(K,H,(i-1.5)*.07,.3,.02,.09,-.4,-(i-1.5)*.3,.03);
 // wing membranes from the hand back to the body, ribbed with the long fourth finger
 const mem=[];for(const [sd,a,f] of [[-1,b.aL,b.aLf],[1,b.aR,b.aRf]]){for(let i=0;i<4;i++){const L=.52-i*.06;a.add(K.box(.025,L,.16,i%2?PTM2:PTM,sd*.01,-.04-L/2,-.1-i*.15))}const fg=K.group();fg.position.y=-.24;f.add(fg);fg.add(K.box(.05,.9,.05,PT3,0,-.45,0));
  // the membrane tapers from the long finger back to the body: strips of falling length, a scalloped trailing edge
  for(let i=0;i<5;i++){const L=.88-i*.16;fg.add(K.box(.02,L,.13,i%2?PTM2:PTM,sd*.005,-.02-L/2,-.08-i*.12))}for(let i=0;i<3;i++){const c=K.box(.03,.03,.07,0xe8e0d0,0,-.02,.06);c.position.x=(i-1)*.03;fg.add(c)}mem.push(fg)}b.fingers=mem;
 b.fire=kingFire(K,b.body,.62,-.32,1.15);
 g.scale.setScalar(1.42);g.userData.b=b;return g}
F.king_ptera={height:2.6,idle:kingIdle,build:K=>pteraBuild(K)};


// Wildfire Blade: he runs his free hand down the blade and it catches fire; wings spread, he crosses the gap low and
// fast, and one long flat cut drags a sheet of fire through the enemy
function bladeFire(K,me,t0,t1){const o0=me.o;K.at(t0,()=>{if(me.o!==o0)return;const bl=me.b.blade,L=me.b.bladeLen;const fl=[];for(let i=0;i<7;i++){const m=flame(K,.22,i%2?0xff7a1a:0xffb040);m.position.set(0,-L*(.12+i*.13),0);m.rotation.x=Math.PI/2;bl.add(m);fl.push(m)}
 K.add(K.group(),(e)=>{const k=Math.min(1,e.t/.3)*(1-clamp01((e.t-(t1-t0-.25))/.25));fl.forEach((m,i)=>{const on=clamp01(k*7-i*.8);m.scale.set(.2*on,.26*on*(1+Math.sin(e.t*20+i)*.2),.2*on)});
  if(me.o!==o0||e.t>=t1-t0){fl.forEach(m=>m.parent&&m.parent.remove(m));return false}if(k>.5&&Math.random()<.4){const s=glowBox(K,.05,.05,.05,0xffa030,0,0,0,.9);s.castShadow=false;s.position.copy(bl.localToWorld(K.V(0,-L*Math.random(),0)));K.add(s,(e2)=>{s.position.y+=.012;s.material.opacity=.9*(1-e2.t/.35);return e2.t<.35})}return true})})}
MV.king_blade=(K,me,foe)=>{const o0=me.o;hold(K,me,2.4);
 K.at(.02,()=>{if(me.o===o0)K.pose(me,{aL:-1.2,aLz:-.5,aLf:-.6,look:-.1},.45)});bladeFire(K,me,.25,2.0);
 K.at(.5,()=>{if(me.o===o0)me.kingFire=1.6});
 K.at(.55,()=>{if(me.o!==o0)return;runTo(K,me,spotBy(K,me,foe,2.1),0,.3,1.8)});
 // one-armed: the sword arm swings out wide to his right with the blade cocked up and back, the hips wind, then the
 // whole body unwinds and the arm sweeps the blade flat across in front of him and on through to his left
 swing(K,me,[[.3,{twist:.15,crouch:.08,aR:-.5,aRz:.4,aRf:-.5,sw:-1.35}],[.55,{twist:.5,crouch:.15,lean:.2,aR:-.5,aRz:1.25,aRf:-.35,sw:-.35}],[.82,{twist:.6,crouch:.18,lean:.3,aR:-.55,aRz:1.35,aRf:-.3,sw:-.25}],
  [.96,{twist:-.5,crouch:.2,lean:.25,aR:-1.45,aRz:-.15,aRf:-.1,sw:-1.55},'snap'],[1.12,{twist:-.7,crouch:.15,lean:.2,aR:-1.2,aRz:-.75,aRf:-.1,sw:-1.5},'out'],[1.5,{twist:-.35,crouch:.08,lean:.1,aR:-.8,aRz:-.3,aRf:-.3,sw:-1.4}],[2.0,{twist:0,crouch:0,lean:0,aR:0,aRz:0,aRf:0,sw:-1.35}]],{rate:14});
 smear(K,me,.86,1.12,0xff9a3a,.3,.95,.35);
 K.at(.96,()=>{if(me.o!==o0)return;K.impact(.14,3);K.knock(foe,.5,.1);spray(K,K.chest(foe),0x9a1020,1);const c=K.chest(foe);for(let i=0;i<9;i++){const m=flame(K,.45,i%2?0xff8a2a:0xffc050);const a=i/9*6.28;m.position.copy(c).add(K.V(Math.cos(a)*.3,-.4+Math.random()*.4,Math.sin(a)*.3));const s0=m.scale.x;K.add(m,(e)=>{const k=e.t/.7;m.scale.setScalar(s0*(k<.2?k/.2:1-(k-.2)/.8));m.scale.y*=1+Math.sin(e.t*25+i)*.2;return e.t<.7})}});
 K.at(1.6,()=>{if(me.o===o0)me.kingFire=1});return .96};
// Lunarian Armor: he spreads his wings, the fire at his back roars up as tall as he is, and the heat settles over him
// like a shell: a glow over the suit, a ring of scorched ground, embers lifting off him
MV.king_armor=(K,me,foe)=>{const o0=me.o;hold(K,me,2.4);
 // he hunches and sweeps both wings forward round himself like a shell while the fire on his back roars up; the heat
 // settles over the suit, then the wings throw open and the heat rolls off him in a ring
 swing(K,me,[[0,REST],[.3,{aR:-.6,aRz:.2,aRf:-1.2,aL:-.6,aLz:-.2,aLf:-1.2,crouch:.15,lean:.2,look:-.15}],[1.3,{aR:-.6,aRz:.2,aRf:-1.25,aL:-.6,aLz:-.2,aLf:-1.25,crouch:.16,lean:.22,look:-.18}],[1.55,{aR:-.3,aRz:.9,aRf:-.3,aL:-.3,aLz:-.9,aLf:-.3,lean:-.15,look:.25},'snap'],[2.2,REST]],{rate:10});
 K.add(K.group(),(e)=>{if(me.o!==o0)return false;const t=e.t;me.kingFire=1+1.6*ease(clamp01((t-.2)/.4))*(1-ease(clamp01((t-1.7)/.5)));
  me.wingWr=t<1.45?ease(clamp01((t-.1)/.35)):0;me.wingSp=t>=1.45&&t<1.95?1:0;return t<2.3});
 K.at(.5,()=>{if(me.o!==o0)return;K.lamp(0xff7a2a,(t)=>t<1.3,.5);me.o.updateMatrixWorld(true);const sh=ghostMesh(K,me.o,.3,0);sh.material.color&&sh.material.color.setHex(0xff9a4a);sh.scale.multiplyScalar(1.03);
  K.add(sh,(e)=>{if(me.o!==o0)return false;sh.position.copy(me.o.position);sh.rotation.copy(me.o.rotation);sh.material.opacity=.25*(e.t<.3?e.t/.3:1-clamp01((e.t-.8)/.3))*(1+Math.sin(e.t*9)*.15);return e.t<1.1});
  K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.6){const s=glowBox(K,.06,.06,.06,Math.random()<.5?0xffa030:0xffd060,0,0,0,.9);s.castShadow=false;s.position.copy(me.pos).add(K.V((Math.random()-.5)*1.4,.4+Math.random()*2.6,(Math.random()-.5)*1.4));K.add(s,(e2)=>{s.position.y+=.015;s.material.opacity=.9*(1-e2.t/.6);return e2.t<.6})}return e.t<1.5})});
 K.at(1.5,()=>{if(me.o!==o0)return;K.flatRing(me.pos.clone().setY(.1),0xff8a2a,2.4,.6,.5);K.dust(me.pos,10,.3);K.impact(.06,1.6)});
 return .5};
// Pteranodon Flames: fire swallows him and he comes out of it as the Pteranodon; two beats of the wings lift him, he
// banks, folds and dives through the enemy wrapped in flame, sweeps back up and lands, and the fire gives him back
MV.king_flame=(K,me,foe)=>{let o0=me.o;hold(K,me,3.0);const home=me.pos.clone(),f=fwd(K,me);
 const engulf=(p)=>{for(let i=0;i<12;i++){const m=flame(K,.7,i%2?0xff8a2a:0xffc050);const a=i/12*6.28;m.position.copy(p).add(K.V(Math.cos(a)*.35,0,Math.sin(a)*.35));const s0=m.scale.x;K.add(m,(e)=>{const k=e.t/.6;m.scale.setScalar(s0*(k<.3?k/.3:1-(k-.3)/.7));m.scale.y*=1.4+Math.sin(e.t*22+i)*.2;return e.t<.6})}};
 K.at(.05,()=>{if(me.o!==o0)return;engulf(me.pos.clone());K.pose(me,{crouch:.2,lean:.2},.3)});
 K.at(.3,()=>{if(me.o!==o0)return;K.setFig(me,'king_ptera');o0=me.o;me.kingFire=1.4;K.pose(me,{aRz:1.3,aLz:-1.3,aR:-.2,aL:-.2},.4)});
 // the flight path: up and back, a turn, the dive through the enemy, the climb out, and back down home
 const P=[home.clone(),home.clone().addScaledVector(f,-.4).add(K.V(0,1.6,0)),home.clone().addScaledVector(f,.6).add(K.V(0,2.4,0)),K.chest(foe).addScaledVector(f,-1.0).add(K.V(0,.15,0)),foe.pos.clone().addScaledVector(f,-.4).add(K.V(0,3.2,0)),home.clone().add(K.V(0,1.4,0)),home.clone()];
 const curve=new K.T.CatmullRomCurve3(P,false,'centripetal');
 K.at(.55,()=>{if(me.o!==o0)return;K.dust(me.pos,8,.25);me.flags.hold=K.now()+2.4;let hit=0,last=home.clone();
  K.add(K.group(),(e)=>{if(me.o!==o0)return false;const T=2.1,u=e.t/T;const uu=u<.35?ease(u/.35)*.42:u<.55?.42+(u-.35)/.2*.18:.6+ease((u-.55)/.45)*.4;const p=curve.getPointAt(Math.min(1,uu));me.pos.copy(p);me.o.position.copy(p);
   const d=p.clone().sub(last);if(d.lengthSq()>1e-6){const y1=Math.atan2(d.x,d.z),r0=me.o.rotation.y,dy=((y1-r0+3*Math.PI)%(2*Math.PI))-Math.PI;me.o.rotation.y=r0+Math.max(-.18,Math.min(.18,dy));me.flags.flip=true;const px=Math.max(-.9,Math.min(.9,Math.atan2(-d.y,Math.hypot(d.x,d.z))*.8));me.o.rotation.x+=(px-me.o.rotation.x)*.25}// he banks round into each new heading (wings can't snap him about)
   last.copy(p);
   const beat=uu<.42||uu>.62?Math.sin(e.t*9)*.35:0,tuck=uu>.42&&uu<.62?.6:0;me.b.aR&&(me.b.aR.rotation.z=1.3-tuck+beat);me.b.aL&&(me.b.aL.rotation.z=-1.3+tuck-beat);
   if(uu>.45&&uu<.66&&Math.random()<.9){const m=flame(K,.4,Math.random()<.5?0xff8a2a:0xffc050);m.position.copy(p).add(K.V((Math.random()-.5)*.6,.3+Math.random()*.5,(Math.random()-.5)*.6));m.rotation.set(Math.random()-.5,0,Math.random()-.5);const s0=m.scale.x;K.add(m,(e2)=>{m.scale.setScalar(s0*(1-e2.t/.35));return e2.t<.35})}
   if(!hit&&uu>=.6){hit=1;K.impact(.16,3.2);K.knock(foe,.6,.3,.3);spray(K,K.chest(foe),0x9a1020,1);const c=K.chest(foe);K.add(K.group(),(e2)=>{if(Math.random()<.5){const m=flame(K,.3,0xff8a2a);m.position.copy(K.chest(foe)).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.8,(Math.random()-.5)*.4));const s0=m.scale.x;K.add(m,(e3)=>{m.scale.setScalar(s0*(1-e3.t/.4));m.position.y+=.01;return e3.t<.4})}return e2.t<1.2})}
   if(u>=1){me.pos.copy(home);me.o.position.copy(home);me.o.rotation.x=0;me.flags.flip=false;return false}return true})});
 K.at(2.75,()=>{if(me.o!==o0||me.fig!=='king_ptera')return;engulf(me.pos.clone());K.setFig(me,'king');o0=me.o;me.kingFire=1;me.o.rotation.x=0;me.flags.flip=false});
 return 1.82};

S3.wins.marine=(K,me)=>{K.pose(me,{aR:-2.1,aRz:-.75,aRf:-1.9,look:.05,lean:-.05})};
S3.wins.gifter=(K,me)=>{K.pose(me,{aR:-2.6,aRz:.4,aRf:-.4,aL:-2.6,aLz:-.4,aLf:-.4,look:.45,lean:-.2})};
S3.wins.king=(K,me)=>{if(me.fig==='king_ptera')K.setFig(me,'king');me.wingSp=.8;K.pose(me,{aR:-.4,aRz:.1,aRf:-.3,sw:-1.3,aL:-.2,aLz:-.15,look:-.12,lean:.04});me.kingFire=1.5};
S3.groundFor=Object.assign(S3.groundFor||{},{'Marine Captain':'onigashima','Gifters':'onigashima','King the Wildfire':'onigashima'});
S3.meta=Object.assign(S3.meta||{},{marine_rifle:{d:1.02,len:2.4},seastone:{d:.78,len:2.0,k:'quick'},marine_saber:{d:.6,len:2.1},gift_horn:{d:1.02,len:1.9},gift_club:{d:1.27,len:2.7,k:'big'},gift_feast:{d:1.5,len:2.9,k:'quick'},king_blade:{d:.96,len:2.3},king_armor:{d:.5,len:2.3,k:'quick'},king_flame:{d:1.82,len:3.0,k:'big'}});
})();
