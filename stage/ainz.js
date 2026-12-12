// Ainz Ooal Gown on the pixel stage (Overlord): his figure, the Staff of Ainz Ooal Gown, his Momon disguise, the undead
// he creates (Death Knight, Elemental Skull) and one staged move per card, each checked against its card's anime frame.
// Look (anime, season 1; the card art): a tall skeleton with red points of light burning in the eye sockets; a black
// academic robe lined in purple and edged in gold, open over the ribcage, where a red orb floats under the ribs; a tall
// stiff collar framing the skull, big white curved horn-spikes rising from gold shoulder plates set with red orbs; wide
// bell sleeves; bony fingers covered in rings. His spells are magic circles: violet for death magic, gold for the
// prepared ones, blue-white for the super-tier. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.nar||!S3.ed||!S3.fr||!S3.dk||!S3.lev||!S3.sai||!S3.jw)return;const F=S3.figs,MV=S3.moves;
const {lerp,clamp01,ease,spike,kiBall}=S3.fx;const {swing,spray,spawn,bye,face,fxBox,legsWalk}=S3.tj;const {shinobi}=S3.nar;const {fwd}=S3.ed;const {strand}=S3.fr;
const {windCone,streaks,punchKeys,REST}=S3.dk;const {FR}=S3.lev;const {after,ghostMesh,moveTo,sparkle,healGlow,cap}=S3.sai;const {glowBox,pool,rise,sink}=S3.jw;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const sideOf=(K,me)=>{const f=fwd(K,me);return K.V(f.z,0,-f.x)};
const BONE=0xece6d4,BONE2=0xcfc6b0,BONE3=0xa89e86,VOID=0x0c0910,ROBE=0x1a1522,ROBE2=0x2c2438,PURP=0x5e2a92,PURP2=0x8a4ac8,GOLD=0xd8b040,GOLD2=0xa8822a,SIL=0xeef0f4,SIL2=0xc4c8d2,
 RORB=0xd0182a,REYE=0xff3a2a,WHITE=0xffffff,VIO=0x7a3ad8,VIO2=0xc8a0ff,GLD=0xffd870,GLD2=0xfff0b0,CYAN=0x9ae8ff;

// ---------- Ainz ----------
// bony hands: four two-jointed fingers and a thumb under the palm (palm toward the body), rings on two fingers;
// curl(me,'R',k) closes them (0 open .. 1 fist)
function boneHand(K,fo,sd){const h=K.group();h.position.y=-.37;fo.add(h);const fing=[];
 for(let i=0;i<4;i++){const z=-.042+i*.028,s=K.group();s.position.set(-sd*.01,0,z);h.add(s);s.add(K.box(.019,.075,.02,BONE,0,-.037,0));const s2=K.group();s2.position.y=-.075;s.add(s2);s2.add(K.box(.017,.06,.018,BONE2,0,-.03,0));
  if(i===1)s.add(K.box(.026,.016,.026,GOLD,0,-.05,0));if(i===3)s.add(K.box(.026,.016,.026,0x3a8ad8,0,-.04,0));fing.push([s,s2])}
 const t=K.group();t.position.set(-sd*.03,.02,.06);t.rotation.set(.5,0,-sd*.3);h.add(t);t.add(K.box(.02,.07,.02,BONE,0,-.035,0),K.box(.024,.016,.024,0xc0202a,0,-.03,0));fing.push([t,null]);return fing}
const curl=(me,sd,k)=>{const F2=me.b['fing'+sd];if(!F2)return;const s=sd==='R'?1:-1;F2.forEach(([a,b2],i)=>{if(i===4){a.rotation.z=-s*(.3+k*.9);return}a.rotation.z=-s*k*1.3;if(b2)b2.rotation.z=-s*k*1.4})};
// the skull: cranium, brow ridge, deep sockets with a red point of light in each, cheekbones, the nasal hollow, the
// teeth of both jaws; b.eyeG = the larger red blaze laid over the sockets when his power is up
function skull(K,b){const H=b.head;H.add(K.box(.27,.22,.27,BONE,0,.21,-.01),K.box(.23,.06,.24,BONE,0,.335,-.01),K.box(.25,.17,.05,BONE2,0,.2,-.14));
 H.add(K.box(.27,.04,.04,BONE,0,.205,.125));for(const sd of [-1,1]){H.add(K.box(.075,.065,.02,VOID,sd*.062,.165,.137),K.box(.05,.045,.06,BONE,sd*.115,.12,.095),K.box(.03,.11,.12,BONE2,sd*.12,.2,.03));
  H.add(glowBox(K,.022,.022,.012,REYE,sd*.062,.165,.149));const tm=K.box(.02,.06,.1,BONE3,sd*.137,.23,0);H.add(tm)}
 H.add(K.box(.035,.045,.02,VOID,0,.113,.141),K.box(.17,.04,.09,BONE,0,.088,.09),K.box(.15,.032,.02,WHITE,0,.06,.137));for(let i=0;i<6;i++)H.add(K.box(.004,.034,.012,0x5a5040,-.06+i*.024,.06,.148));
 b.jaw=K.group();b.jaw.position.set(0,.06,.02);H.add(b.jaw);b.jaw.add(K.box(.16,.05,.15,BONE2,0,-.03,.03),K.box(.14,.026,.02,WHITE,0,-.006,.113));for(let i=0;i<5;i++)b.jaw.add(K.box(.004,.026,.012,0x5a5040,-.048+i*.024,-.006,.122));
 for(const sd of [-1,1])b.jaw.add(K.box(.022,.1,.07,BONE2,sd*.085,.02,-.01));
 b.eyeG=K.group();for(const sd of [-1,1]){b.eyeG.add(glowBox(K,.04,.04,.01,0xffb0a0,sd*.062,.165,.152),glowBox(K,.09,.07,.01,REYE,sd*.064,.166,.156,.45))}b.eyeG.visible=false;H.add(b.eyeG)}
// the staff: a gold shaft with dark bands; at its head seven gold serpents writhe up and outward, each holding a
// different gem in its jaws, round a central gold cage; built along grip +z (upright when the forearm is level)
const GEMS=[0xe02838,0x3a8aff,0x3ad86a,0xffd02a,0xb04aff,0xf4f4ff,0x3ae0e0];
function staffAOG(K){const g=K.group();g.add(K.cyl(.028,.028,1.6,GOLD,0,0,.2,6).rotateX(Math.PI/2));for(const z of [-.5,-.1,.3,.65])g.add(K.cyl(.036,.036,.05,0x2a1a30,0,0,z,6).rotateX(Math.PI/2));
 g.add(K.cyl(.05,.03,.12,GOLD2,0,0,-.62,6).rotateX(Math.PI/2),K.cyl(.06,.05,.1,GOLD2,0,0,.98,6).rotateX(Math.PI/2));g.gems=[];
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2,c=Math.cos(a),s=Math.sin(a);g.add(strand(K,i%2?GOLD:GOLD2,[[c*.03,s*.03,1.0],[c*.13,s*.13,1.08],[c*.19,s*.19,1.22],[c*.15,s*.15,1.36],[c*.09,s*.09,1.42]],.03,.016));
  g.add(K.box(.045,.045,.06,GOLD2,c*.09,s*.09,1.45));const gm=K.glow(.038,GEMS[i],.95);gm.position.set(c*.075,s*.075,1.5);g.add(gm);g.gems.push(gm)}
 g.add(K.cyl(.05,.05,.32,GOLD,0,0,1.2,6).rotateX(Math.PI/2));const top=K.glow(.05,0xff4a5a,.9);top.position.z=1.4;g.add(top);g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
function ainzBuild(K){const {g,b}=shinobi(K,{top:ROBE,pants:ROBE,sleeve:ROBE,cuff:ROBE2,shoe:ROBE,skin:BONE,wrap:ROBE,wrapLine:ROBE,hip:.84,legH:.8,neck:.72});
 // inside the open robe: the dark cavity, the ribcage and sternum, the spine running down to the pelvis, the red orb
 b.body.add(K.box(.3,.52,.17,VOID,0,.31,-.01));for(let i=0;i<5;i++){const y=.52-i*.065,w=.27-i*.022;b.body.add(K.box(w,.024,.022,BONE,0,y,.092));for(const sd of [-1,1]){const r=K.box(.022,.024,.13,BONE2,sd*(w/2+.003),y-.012,.035);r.rotation.x=-.12;b.body.add(r)}}
 b.body.add(K.box(.042,.26,.026,BONE,0,.44,.1));for(let i=0;i<4;i++)b.body.add(K.box(.05,.04,.05,BONE2,0,.17-i*.05,-.02));b.body.add(K.box(.24,.06,.12,BONE2,0,.0,0));
 b.orb=K.glow(.055,RORB,.95);b.orb.position.set(0,.24,.03);b.body.add(b.orb);const oh=K.glow(.09,0xff3a4a,.3);oh.position.copy(b.orb.position);b.body.add(oh);
 b.body.add(K.box(.06,.1,.06,BONE,0,.66,-.01));
 // the robe: back and sides closed, the front open in a narrow V, purple lining and gold edging on the opening
 b.body.add(K.box(.41,.56,.03,ROBE,0,.3,-.118),K.box(.035,.56,.24,ROBE,-.2,.3,0),K.box(.035,.56,.24,ROBE,.2,.3,0));
 for(const sd of [-1,1]){const p=K.box(.1,.56,.03,ROBE,sd*.15,.3,.115);b.body.add(p);b.body.add(K.box(.02,.56,.032,PURP,sd*.098,.3,.118),K.box(.014,.56,.036,GOLD,sd*.09,.3,.12));
  const lp=K.box(.07,.24,.04,ROBE2,sd*.13,.47,.125);lp.rotation.z=sd*.28;b.body.add(lp);b.body.add(K.box(.012,.24,.045,GOLD,sd*.098,.47,.128).rotateZ(sd*.28))}
 b.body.add(K.box(.43,.05,.26,ROBE2,0,.585,0),K.box(.3,.04,.03,GOLD,0,.57,.135));
 // the tall collar: a stiff back panel and two side wings rising round the skull, purple inside, gold-edged
 const col=K.group();col.position.set(0,.6,-.12);b.body.add(col);{const bk=K.group();bk.rotation.x=-.22;col.add(bk);bk.add(K.box(.44,.52,.03,ROBE,0,.26,0),K.box(.4,.48,.012,PURP,0,.26,.022),K.box(.46,.03,.04,GOLD,0,.52,0));
  for(const sd of [-1,1]){bk.add(K.box(.025,.52,.04,GOLD,sd*.22,.26,0));const w=K.group();w.position.set(sd*.22,.02,.04);w.rotation.set(-.1,sd*.55,-sd*.25);col.add(w);w.add(K.box(.025,.4,.2,ROBE,0,.2,.1),K.box(.012,.37,.18,PURP,-sd*.016,.2,.1),K.box(.03,.03,.21,GOLD,0,.4,.1),K.box(.03,.4,.03,GOLD,0,.2,.2))}}
 // shoulders: gold plates set with red orbs; from each, a great white horn curving up and out
 for(const sd of [-1,1]){const s=K.group();s.position.set(sd*.3,.6,0);b.body.add(s);const pl=K.box(.22,.07,.25,GOLD2,0,0,0);pl.rotation.z=-sd*.32;s.add(pl,K.box(.2,.05,.23,ROBE2,0,-.045,0).rotateZ(-sd*.32));
  const ob=K.glow(.05,RORB,.95);ob.position.set(sd*.08,.03,.1);s.add(ob,K.box(.08,.08,.03,GOLD,sd*.08,.03,.115));
  s.add(strand(K,SIL,[[sd*.02,.03,-.02],[sd*.1,.14,-.03],[sd*.16,.3,-.06],[sd*.15,.46,-.12],[sd*.08,.58,-.2]],.07,.014,7));s.add(strand(K,SIL2,[[sd*.05,.02,.05],[sd*.12,.13,.04],[sd*.16,.25,.0]],.045,.02))}
 // wide bell sleeves (purple-lined, gold cuff) over bony forearms; the hands
 for(const [a,f,sd] of [[b.aL,b.aLf,-1],[b.aR,b.aRf,1]]){a.add(K.box(.17,.14,.18,ROBE2,0,-.02,0));const sl=K.group();sl.position.y=-.06;f.add(sl);sl.add(K.box(.17,.14,.19,ROBE,0,-.04,0),K.box(.22,.12,.24,ROBE,0,-.15,0),K.box(.25,.06,.27,ROBE,0,-.23,0),K.box(.235,.02,.255,PURP,0,-.265,0),K.box(.26,.025,.28,GOLD,0,-.25,0));
  f.add(K.box(.05,.1,.05,BONE2,0,-.29,0));b['fing'+(sd>0?'R':'L')]=boneHand(K,f,sd)}
 // the long skirts: hinged panels (back, both front edges, both sides) from the waist to the ankles, gold at the hem
 b.tails=[];for(const [x,z,w,side] of [[0,-.125,.42,0],[-.14,.12,.13,0],[.14,.12,.13,0],[-.21,0,.24,1],[.21,0,.24,1]]){const t=K.group();t.position.set(x,.06,z);b.body.add(t);let par=t;const segs=[];
  for(let i=0;i<2;i++){const s=K.group();if(i)s.position.y=-.4;par.add(s);s.add(side?K.box(.03,.41,w,ROBE,0,-.2,0):K.box(w,.41,.03,ROBE,0,-.2,0));if(i){s.add(side?K.box(.035,.04,w+.01,GOLD,0,-.38,0):K.box(w+.01,.04,.035,GOLD,0,-.38,0))}
   if(!side&&z>0)s.add(K.box(.02,.41,.032,PURP,-Math.sign(x)*(w/2-.01),-.2,.002));segs.push(s);par=s}b.tails.push([segs,z,side])}
 skull(K,b);b.grip=K.group();b.grip.position.y=-.36;b.aRf.add(b.grip);b.staff=staffAOG(K);b.staff.visible=false;b.grip.add(b.staff);
 g.scale.setScalar(1.08);g.userData.b=b;return {g,b}}
// the skirts hang and stream back when he moves; the red points of light flicker; the staff turns in the grip (gx)
function ainzIdle(f,t,dt){const b=f.b,p=f.pose||{};const sp=Math.min(1.2,Math.hypot((f.vel||{x:0}).x||0,(f.vel||{z:0}).z||0)/3+((f.flags||{}).wind||0)),ln=b.body?b.body.rotation.x:0,k=1-Math.exp(-7*dt);
 if(b.tails)for(const [segs,z,side] of b.tails){const back=z<0;segs.forEach((s,i)=>{const tg=(back?1:-.2)*sp*.5*(i?.6:1)+Math.max(0,ln)*(i?0:-.9)+Math.sin(t*1.7+z*9+i)*.02*(1+sp*3);s.rotation.x+=(tg-s.rotation.x)*k;if(side)s.rotation.z+=((Math.sin(t*1.3+i)*.02)-s.rotation.z)*k})}
 if(b.grip)b.grip.rotation.x+=((p.gx??0)-b.grip.rotation.x)*(1-Math.exp(-12*dt));if(b.orb)b.orb.scale.setScalar(1+Math.sin(t*2.2)*.08)}
F.ainz={height:1.95,idle:ainzIdle,build:K=>ainzBuild(K).g};
const glowEyes=(me,on)=>{if(me.b.eyeG)me.b.eyeG.visible=on};
const staffOn=(K,me,on)=>{const s=me.b.staff;if(!s)return;if(on&&!s.visible){s.visible=true;s.scale.set(1,1,.01);K.add(K.group(),(e)=>{if(me.b.staff!==s)return false;s.scale.z=Math.max(.01,ease(clamp01(e.t/.35)));return e.t<.35});
  const p=K.hand(me,'aR');sparkle(K,p.clone().add(K.V(0,.6,0)),GLD,8,.5,.6)}else if(!on&&s.visible){sparkle(K,K.hand(me,'aR').add(K.V(0,.6,0)),GLD,6,.5,.5);s.visible=false}};

// Momon: the black adventurer's armour - full black plate edged in gold, a closed helm with a slit visor and a gold
// crest, a long red cape, a greatsword in each hand
function momonBuild(K){const A=0x1c1c26,A2=0x2c2c38,A3=0x0e0e14,GO=0xc8a040,RC=0x9a1822,RC2=0x761018;
 const {g,b}=shinobi(K,{top:A2,pants:A2,sleeve:A,cuff:A,shoe:A,skin:A2,wrap:A2,wrapLine:A3,hip:.84,legH:.8,neck:.72});
 b.body.add(K.box(.44,.34,.28,A,0,.44,0),K.box(.05,.3,.02,GO,0,.44,.145),K.box(.46,.04,.29,GO,0,.6,0));for(let i=0;i<3;i++)b.body.add(K.box(.38-i*.02,.07,.25-i*.01,i%2?A:A2,0,.25-i*.075,0),K.box(.39-i*.02,.012,.26-i*.01,GO,0,.215-i*.075,0));
 b.body.add(K.box(.42,.06,.27,A3,0,.05,0));for(const [x,z] of [[-.12,.13],[.12,.13]]){const t=K.box(.17,.26,.03,A,x,-.1,z);t.rotation.x=-.12;b.body.add(t,K.box(.17,.02,.035,GO,x,-.22,z+.01))}
 for(const [a,sd] of [[b.aL,-1],[b.aR,1]]){for(let i=0;i<3;i++){const p=K.box(.28-i*.025,.07,.29-i*.02,i%2?A2:A,sd*.02,.06-i*.065,0);p.rotation.z=sd*(.3+i*.06);a.add(p);const tr=K.box(.29-i*.025,.012,.3-i*.02,GO,sd*.02,.025-i*.065,0);tr.rotation.z=sd*(.3+i*.06);a.add(tr)}a.add(K.box(.16,.2,.17,A,0,-.2,0))}
 for(const f of [b.aLf,b.aRf])f.add(K.box(.15,.07,.16,GO,0,-.01,0),K.box(.14,.22,.15,A,0,-.15,0),K.box(.13,.12,.14,A2,0,-.32,0));
 for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.18,.07,.2,GO,0,-.02,.02),K.box(.17,.27,.19,A,0,-.2,.012));for(const l of [b.lL,b.lR])l.add(K.box(.19,.3,.21,A,0,-.17,0));
 const hm=K.group();hm.add(K.box(.3,.32,.3,A,0,.16,0),K.box(.32,.06,.32,A2,0,.03,0),K.box(.26,.2,.02,A2,0,.15,.155),K.box(.04,.14,.33,GO,0,.33,0),K.box(.2,.03,.02,0x050508,0,.19,.168),K.box(.03,.12,.02,GO,0,.08,.168));
 for(const sd of [-1,1]){hm.add(K.box(.03,.2,.22,A2,sd*.16,.1,.03),K.box(.032,.03,.22,GO,sd*.16,.2,.03))}b.head.add(hm);
 b.body.add(K.box(.46,.05,.07,A3,0,.6,-.15));b.cape=K.group();b.cape.position.set(0,.6,-.18);b.body.add(b.cape);b.capeS=[];let par=b.cape;
 for(let i=0;i<3;i++){const s=K.group();if(i)s.position.y=-.36;par.add(s);s.add(K.box(.4+i*.05,.37,.025,i===2?RC2:RC,0,-.18,0));b.capeS.push(s);par=s}
 b.gripL=K.group();b.gripL.position.y=-.36;b.aLf.add(b.gripL);b.grip=K.group();b.grip.position.y=-.36;b.aRf.add(b.grip);b.gsR=greatsword(K);b.grip.add(b.gsR);b.gsL=greatsword(K);b.gripL.add(b.gsL);b.bladeLen=1.5;b.bladeLenL=1.5;
 g.scale.setScalar(1.08);g.userData.b=b;return {g,b}}
// a greatsword as tall as a man: long grip, wide crossguard, broad blade with a fuller, built along grip -y
function greatsword(K){const g=K.group();g.add(K.box(.04,.26,.04,0x2a1a14,0,.02,0),K.box(.07,.06,.07,0xc8a040,0,.17,0),K.box(.07,.06,.32,0x3a3a44,0,-.14,0),K.box(.045,1.22,.14,0x5a5e6a,0,-.78,0),K.box(.05,1.18,.03,0x8a90a0,0,-.78,0),K.box(.048,1.2,.02,0xd0d4dc,0,-.78,.072));
 const tp=K.cone(.075,.18,0x5a5e6a,0,-1.48,0,4);tp.rotation.x=Math.PI;tp.scale.z=.35;g.add(tp);g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
function momonIdle(f,t,dt){const b=f.b,p=f.pose||{};const sp=Math.min(1.2,Math.hypot((f.vel||{x:0}).x||0,(f.vel||{z:0}).z||0)/3),ln=b.body?b.body.rotation.x:0,k=1-Math.exp(-7*dt);
 if(b.capeS)b.capeS.forEach((s,i)=>{const tg=[.05+sp*.6+Math.max(0,ln)*.9,.04+sp*.35,.03+sp*.25][i]+Math.sin(t*(1.5+i*.5)+i)*.025*(1+sp*4);s.rotation.x+=(tg-s.rotation.x)*k});
 const kk=1-Math.exp(-14*dt);if(b.grip)b.grip.rotation.x+=((p.sw??-.4)-b.grip.rotation.x)*kk;if(b.gripL){b.gripL.rotation.x+=((p.swl??-.4)-b.gripL.rotation.x)*kk;b.gripL.rotation.y-=b.gripL.rotation.y*kk;b.gripL.rotation.z-=b.gripL.rotation.z*kk}if(b.grip){b.grip.rotation.y-=b.grip.rotation.y*kk;b.grip.rotation.z-=b.grip.rotation.z*kk}}
F.momon={height:1.95,idle:momonIdle,build:K=>momonBuild(K).g};

// ---------- the undead he creates ----------
// Death Knight: a hulking undead knight, taller than a man - dark spiked plate cracked with red veins, a horned helm
// over a fanged skull face with red eyes, a tattered black cloak; a tower shield on the left arm and a wavy-bladed
// flamberge in the right
const DK=0x2a2a30,DK2=0x3c3c44,DK3=0x141418,DKR=0xb01a20;
function flamberge(K){const g=K.group();g.add(K.box(.045,.24,.045,0x2a1a14,0,.04,0),K.box(.08,.06,.36,0x3a3a40,0,-.12,0));for(let i=0;i<8;i++){const s=K.box(.04,.16,.12,i%2?0x6a6e78:0x7a7e88,0,-.24-i*.15,(i%2?.025:-.025));s.rotation.x=i%2?.16:-.16;g.add(s)}
 const tp=K.cone(.06,.16,0x7a7e88,0,-1.46,0,4);tp.rotation.x=Math.PI;tp.scale.z=.4;g.add(tp);g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
function towerShield(K){const g=K.group();g.add(K.box(.06,1.05,.62,DK,0,0,0),K.box(.07,.95,.08,DK2,0,0,0),K.box(.07,.08,.56,DK2,0,.2,0));for(const z of [-.3,.3])g.add(K.box(.075,1.05,.04,DK3,0,0,z));
 for(const [y,z] of [[.42,-.22],[.42,.22],[-.42,-.22],[-.42,.22],[0,0]]){const s=K.cone(.035,.12,0x8a8a92,.06,y,z,4);s.rotation.z=-Math.PI/2;g.add(s)}g.add(glowBox(K,.072,.5,.03,DKR,0,-.1,.12,.8),glowBox(K,.072,.03,.25,DKR,0,.12,.05,.8));return g}
F.deathknight={height:2.3,build:K=>{const {g,b}=shinobi(K,{top:DK,pants:DK2,sleeve:DK,cuff:DK2,shoe:DK3,skin:DK3,wrap:DK2,wrapLine:DK3,hip:.84,legH:.8,neck:.72});
 b.body.add(K.box(.46,.38,.3,DK,0,.42,0),K.box(.48,.05,.31,DK3,0,.6,0));for(let i=0;i<3;i++)b.body.add(K.box(.4-i*.02,.07,.27,i%2?DK2:DK,0,.22-i*.075,0));
 b.body.add(glowBox(K,.03,.26,.02,DKR,-.08,.42,.156,.85),glowBox(K,.03,.2,.02,DKR,.1,.38,.156,.85),glowBox(K,.16,.025,.02,DKR,0,.3,.156,.85));
 for(const [a,sd] of [[b.aL,-1],[b.aR,1]]){for(let i=0;i<2;i++){const p=K.box(.3,.09,.3,i?DK2:DK,sd*.03,.06-i*.08,0);p.rotation.z=sd*(.35+i*.08);a.add(p)}for(let i=0;i<3;i++){const s=spike(K,0x8a8a92,[sd*(.08+i*.03),.12,-.06+i*.06,sd*.6,1,0,.2,.04]);a.add(s)}a.add(K.box(.17,.2,.18,DK,0,-.2,0))}
 for(const f of [b.aLf,b.aRf])f.add(K.box(.16,.24,.17,DK,0,-.13,0),K.box(.15,.12,.16,DK2,0,-.32,0));for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.19,.3,.21,DK,0,-.2,.012));for(const l of [b.lL,b.lR])l.add(K.box(.2,.32,.22,DK,0,-.17,0));
 // the head: a fanged skull face inside a horned helm
 const hm=K.group();b.head.add(hm);hm.add(K.box(.3,.3,.3,DK,0,.17,-.02),K.box(.22,.18,.04,0xb8b0a0,0,.13,.13),K.box(.07,.05,.02,DK3,-.055,.16,.152),K.box(.07,.05,.02,DK3,.055,.16,.152),glowBox(K,.03,.025,.01,0xff3020,-.055,.16,.164),glowBox(K,.03,.025,.01,0xff3020,.055,.16,.164));
 for(let i=0;i<5;i++)hm.add(K.box(.016,.05,.02,0xe8e0d0,-.05+i*.025,.07,.155));hm.add(K.box(.34,.07,.34,DK2,0,.3,-.02));
 for(const sd of [-1,1])hm.add(strand(K,0x8a8070,[[sd*.15,.3,0],[sd*.3,.38,-.04],[sd*.38,.52,-.1],[sd*.34,.64,-.18]],.05,.012));
 // the tattered cloak: ragged panels from the shoulders, each cut shorter than the last
 b.capeS=[];const cp=K.group();cp.position.set(0,.6,-.18);b.body.add(cp);for(let i=0;i<5;i++){const s=K.group();s.position.x=-.22+i*.11;cp.add(s);s.add(K.box(.11,.8+((i*37)%5)*.08,.02,DK3,0,-.42,0));s.rotation.z=(i-2)*.03;b.capeS.push(s)}
 b.gripL=K.group();b.gripL.position.y=-.36;b.aLf.add(b.gripL);b.shield=towerShield(K);b.shield.position.set(-.08,.1,.15);b.gripL.add(b.shield);
 b.grip=K.group();b.grip.position.y=-.36;b.aRf.add(b.grip);b.grip.add(flamberge(K));b.grip.rotation.x=-.6;g.scale.setScalar(1.28);g.userData.b=b;return g}};
// Elemental Skull: a great floating skull taller than a man, its bone glowing a pale sea-green, light pouring from the
// sockets; the jaw hangs open to spit its elemental bolts
F.eskull={height:1.6,build:K=>{const g=K.group(),b={};const T=K.T,S=0xd8f4e8,S2=0xa8d8c8,V=0x0a1a18,GL=0x8affd8;const h=K.group();h.position.y=1.1;g.add(h);b.body=h;
 // a faceted cranium (low-poly, flat-shaded), the brow ridge, deep sockets blazing green, cheekbones, the nasal hollow,
 // the upper teeth; the jaw hangs on its own hinge
 const cr=new T.Mesh(new T.IcosahedronGeometry(.5,1),K.M(S));cr.scale.set(.95,.9,1.05);cr.position.set(0,.16,-.04);h.add(cr);
 h.add(K.box(.78,.12,.2,S2,0,.08,.38),K.box(.66,.32,.3,S,0,-.12,.3));for(const sd of [-1,1]){h.add(K.box(.24,.22,.1,V,sd*.18,-.04,.42),glowBox(K,.12,.1,.03,GL,sd*.18,-.04,.48),glowBox(K,.22,.18,.02,GL,sd*.18,-.04,.5,.35),K.box(.12,.14,.22,S2,sd*.34,-.2,.26))}
 h.add(K.box(.1,.13,.08,V,0,-.18,.44),K.box(.5,.1,.24,S,0,-.32,.3),K.box(.44,.08,.04,WHITE,0,-.37,.43));for(let i=0;i<7;i++)h.add(K.box(.012,.08,.02,0x4a6a60,-.2+i*.066,-.37,.455));
 b.jaw=K.group();b.jaw.position.set(0,-.4,.1);h.add(b.jaw);b.jaw.add(K.box(.5,.12,.38,S2,0,-.07,.1),K.box(.42,.07,.04,WHITE,0,.0,.29));for(let i=0;i<6;i++)b.jaw.add(K.box(.012,.07,.02,0x4a6a60,-.17+i*.068,0,.315));for(const sd of [-1,1])b.jaw.add(K.box(.06,.22,.24,S2,sd*.24,.06,-.02));
 const gl=new T.Mesh(new T.IcosahedronGeometry(1,1),K.BM(GL,.14));gl.scale.set(.72,.65,.72);gl.position.y=.0;gl.castShadow=false;h.add(gl);b.glow=gl;g.userData.b=b;return g}};

// ---------- helpers ----------
// a magic circle: concentric rings, a ring of runes (small marks, no letters), an inner star; flat on the ground or
// standing up facing a direction. Returns the group (spin it with .rotation)
function mcircle(K,r,col,o={}){const T=K.T,g=K.group();const op=o.op??.8;const add=(m)=>{m.castShadow=false;g.add(m);return m};
 for(const [a,b2] of [[.96,1],[.8,.83],[.5,.53]]){const m=new T.Mesh(new T.RingGeometry(a*r,b2*r,40),K.BM(col,op));m.material.side=T.DoubleSide;m.material.depthWrite=false;add(m)}
 const n=o.runes??20;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;const m=new T.Mesh(new T.PlaneGeometry(r*.06,r*.09),K.BM(col,op));m.material.side=T.DoubleSide;m.position.set(Math.cos(a)*r*.89,Math.sin(a)*r*.89,0);m.rotation.z=a;add(m)}
 const pts=o.star??6;for(let i=0;i<pts;i++){const a=i/pts*Math.PI*2,c=(i+2)/pts*Math.PI*2;const A=K.V(Math.cos(a)*r*.8,Math.sin(a)*r*.8,0),C=K.V(Math.cos(c)*r*.8,Math.sin(c)*r*.8,0);const m=new T.Mesh(new T.PlaneGeometry(A.distanceTo(C),r*.025),K.BM(col,op));m.material.side=T.DoubleSide;m.position.copy(A).lerp(C,.5);m.rotation.z=Math.atan2(C.y-A.y,C.x-A.x);add(m)}
 g.traverse(m=>{if(m.material)m.renderOrder=3});return g}
// open a circle where it stands: it grows in from a point, turns, holds, and shrinks away
function showCircle(K,c,t0,dur,spin=.6,keep){c.scale.setScalar(.01);K.at(t0,()=>{c.scale.setScalar(.01);const upd=(e)=>{if(keep&&!keep())return false;const k=e.t<.25?ease(e.t/.25):e.t>dur-.25?Math.max(.01,(dur-e.t)/.25):1;c.scale.setScalar(Math.max(.01,k));c.rotation.z+=spin*.016;return e.t<dur};if(c.parent)K.add(K.group(),(e)=>upd(e)&&!!c.parent);else K.add(c,upd)})}
// the yaw that turns a summoned thing toward the camera
const camYaw=(K,p)=>{const st=S3._st&&S3._st();if(!st||!st.cam)return Math.PI/4;return Math.atan2(st.cam.position.x-p.x,st.cam.position.z-p.z)};
const flatC=(K,p,r,col,o)=>{const c=mcircle(K,r,col,o);const w=K.group();w.position.copy(p);c.rotation.x=-Math.PI/2;w.add(c);w.inner=c;return w};
// dark mist that boils up and drifts away
function mist(K,p,n,col=0x1a1424,r=.6,life=.9){for(let i=0;i<n;i++){const m=new K.T.Mesh(new K.T.IcosahedronGeometry(.18+Math.random()*.16,0),K.BM(col,.7));m.castShadow=false;m.position.copy(p).add(K.V((Math.random()-.5)*r*2,Math.random()*.4,(Math.random()-.5)*r*2));
 const v=K.V((Math.random()-.5)*.4,.5+Math.random()*.6,(Math.random()-.5)*.4);K.add(m,(e,dt)=>{m.position.addScaledVector(v,dt);m.scale.setScalar(1+e.t*1.4);m.material.opacity=.7*(1-e.t/life);return e.t<life})}}
// the foe clutches at its chest and doubles over
const clutch=(K,foe,dur=.7)=>K.pose(foe,{aR:-1.1,aRz:-.5,aRf:-1.2,aL:-1.1,aLz:.5,aLf:-1.2,lean:.4,crouch:.18},dur);
const palmOf=(K,me,sd='R',ex=.12)=>K.hand(me,'a'+sd,ex);

// ---------- moves ----------
// Grasp Heart (the card: Ainz stretching out his bony hand, robe flaring, the staff in his other hand; anime ep. 13,
// the Shalltear fight / the Katze Plains): he reaches out with his right hand, palm up, and a translucent heart beats in
// his empty grip - in time with a faint glow in the enemy's chest - then his fingers close on it and it bursts; the
// enemy seizes up, clutching its chest
MV.ainz_grasp=(K,me,foe)=>{const o0=me.o;me.flags.hold=K.now()+1.9;glowEyes(me,true);
 swing(K,me,[[0,REST],[.32,{aR:-1.45,aRz:.12,aRf:-.2,aL:-.25,aLz:-.2,lean:-.04,look:.04}],[.86,{aR:-1.5,aRz:.1,aRf:-.32,lean:-.02}],[.96,{aR:-1.2,aRz:.05,aRf:-.85,lean:.06,crouch:.05},'out'],[1.5,{aR:-1.15,aRf:-.8}],[1.8,REST]],{hold:.05,rate:24});
 let hk=0;K.add(K.group(),(e)=>{if(me.o!==o0)return false;hk=e.t<.86?0:clamp01((e.t-.86)/.08);curl(me,'R',e.t<.3?-.25*clamp01(e.t/.3):hk);if(e.t>1.7)curl(me,'R',0);return e.t<1.75});
 const heart=K.group();const HC=0xc81a32;for(const sd of [-1,1]){const l=new K.T.Mesh(new K.T.IcosahedronGeometry(.07,1),K.BM(HC,.85));l.position.set(sd*.045,.03,0);heart.add(l)}const pt=K.cone(.09,.13,HC,0,-.06,0,6);pt.rotation.x=Math.PI;pt.material=K.BM(HC,.85);heart.add(pt);
 heart.add(K.glow(.14,0xff4a5a,.25));heart.scale.setScalar(1.8);heart.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.36,()=>{if(me.o!==o0)return;heart.position.copy(palmOf(K,me,'R',.1));K.add(heart,(e)=>{if(me.o!==o0)return false;heart.position.copy(palmOf(K,me,'R',.06)).add(K.V(0,.12,0));const b=e.t%.62,beat=1+(b<.08?b/.08*.3:b<.16?.3-(b-.08)/.08*.3:b<.24?(b-.16)/.08*.2:b<.32?.2-(b-.24)/.08*.2:0);
  heart.scale.setScalar(1.8*(e.t>.5?beat*(1-clamp01((e.t-.5)/.08)*.7):beat*Math.min(1,e.t/.15)));heart.lookAt(K.chest(foe));return e.t<.58})});
 const echo=K.glow(.1,0xff3a4a,.0);K.at(.36,()=>{echo.position.copy(K.chest(foe));K.add(echo,(e)=>{echo.position.copy(K.chest(foe));const b=e.t%.62;echo.material.opacity=e.t<.5?(b<.12?.45:b<.3?.25:.08):0;return e.t<.6})});
 const ring=mcircle(K,.32,VIO,{runes:14,star:5,op:.6});ring.position.copy(palmOf(K,me));K.at(.3,()=>{ring.lookAt(K.chest(foe));ring.position.copy(palmOf(K,me)).addScaledVector(fwd(K,me),.15)});showCircle(K,ring,.3,.7,2);
 K.lamp(0xb02a3a,(e)=>e.t<1.5&&[palmOf(K,me),e.t<.4?e.t/.4*.3:e.t<.95?.3:Math.max(0,.3-(e.t-.95)*.6)],.35);
 K.at(.95,()=>{if(me.o!==o0)return;const p=palmOf(K,me);for(let i=0;i<10;i++)spray(K,p,i%2?0xb0101e:0xff5a6a,.7);K.impact(.12,1.6);clutch(K,foe,.8);K.knock(foe,.5,.2);
  for(let i=0;i<6;i++)spray(K,K.chest(foe),i%2?0x9a0a18:0xff6a7a,.6);K.ring(K.chest(foe),0xc81a32,.6,.25,.7)});
 K.at(1.8,()=>glowEyes(me,false));return .95};

// Create Undead: Death Knight (the card: the Death Knight towering, shield up, cloak tattered): Ainz points his left
// hand at the ground; black sludge wells up into a pool and a pillar of it rises and takes shape as the Death Knight,
// who throws its head back in a howl, raises its tower shield and charges, smashing the shield into the enemy; then it
// stands guard and sinks back into the dark
MV.ainz_knight=(K,me,foe)=>{S3.tj.body(K,me,[[.25,{lean:.05,twist:.2,lL:.1}],[1.0,{lean:.05,twist:.2,lL:.1}],[1.3,{}]]);const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+1.6;const at=FR(K,me,1.35,.5);
 swing(K,me,[[0,REST],[.25,{aL:-1.0,aLz:-.35,aLf:-.25,look:.1,lean:.05}],[1.0,{aL:-1.0,aLz:-.35,aLf:-.25}],[1.35,REST]],{hold:.05,rate:20});curl(me,'L',-.2);K.at(1.3,()=>curl(me,'L',0));
 pool(K,at.clone().setY(0),.9,2.6,0x3a0a12);K.at(.15,()=>mist(K,at,6,0x140a10,.4,1));
 const n=spawn(K,'deathknight',at,1);n.rate=16;n.full=true;n.h=2.3;n.o.rotation.y=Math.atan2(foe.pos.x-at.x,foe.pos.z-at.z);n.o.position.y=-2.5;
 K.at(.2,()=>rise(K,n,.65));K.at(.2,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(Math.random()<.7){const s=fxBox(K,.08,.24,.08,Math.random()<.5?0x1a0a10:0x3a0a12,.8);s.position.copy(at).add(K.V((Math.random()-.5)*.8,n.o.position.y+2*Math.random()+.4,(Math.random()-.5)*.8));K.add(s,(e2)=>{s.position.y-=.02;s.material.opacity=.8*(1-e2.t/.4);return e2.t<.4})}return e.t<.7}));
 K.at(.9,()=>{n.pose={look:-.55,lean:-.2,aL:-.5,aLz:-.3,aR:-.4,aRz:.35};K.ring(K.head(me).clone().copy(n.o.position).add(K.V(0,2.6,0)),0xff4a3a,.7,.3,.5)});
 K.at(1.15,()=>{n.pose={aL:-1.2,aLz:.3,aLf:-.6,aR:-.3,lean:.25,crouch:.2};});const sp=spotBy(K,me,foe,1.0,.25);legsWalk(K,n,1.2,.3);
 K.at(1.2,()=>{if(!n.o.parent)return;const a=n.o.position.clone().setY(0);K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.3);n.o.position.lerpVectors(a,sp,k*k);if(e.t%.1<.02)K.dust(n.o.position.clone(),2,.2,0x6a6070,.4);return k<1})});
 K.at(1.5,()=>{K.impact(.14,2.4);K.knock(foe,2.2,.5,.6);const p=K.chest(foe);K.ring(p,0xff4a3a,1.0,.3,.6);streaks(K,p,f,8,0xb0a0a0,1.2);K.dust(foe.pos,6,.3,0x6a6070,1)});
 K.at(1.75,()=>{n.pose={aL:-.6,aLz:.2,aLf:-.5,aR:-.3,lean:0,crouch:0}});sink(K,n,2.3,.5);K.at(2.3,()=>{pool(K,n.o.position.clone().setY(0),.8,.8,0x3a0a12);mist(K,n.o.position.clone().setY(.2),5,0x140a10,.4,.8)});return 1.5};

// Summon Undead: Elemental Skull (the card: a giant glowing skull beside Ainz): a summoning circle opens beside him and
// the great skull rises out of it in a storm of green motes, hovers, and its jaw drops - it spits three elemental bolts
// one after another (fire, frost, lightning), then fades into motes
MV.ainz_skull=(K,me,foe)=>{S3.tj.body(K,me,[[.2,{lean:-.12,crouch:.08}],[.7,{lean:-.15,crouch:.1,lL:-.12,lR:.1}],[1.0,{}]]);const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+.9;const at=FR(K,me,1.6,-.2);
 swing(K,me,[[0,REST],[.2,{aR:-2.4,aRz:.4,aRf:-.3,look:.1}],[.7,{aR:-2.4,aRz:.4,aRf:-.3}],[.95,REST]],{hold:.05,rate:20});
 const fc=flatC(K,at.clone().setY(.06),1.0,0x6affc8,{runes:18,star:5,op:.7});showCircle(K,fc,0,1.0,1.5);
 const n=spawn(K,'eskull',at,1);n.o.rotation.y=Math.atan2(foe.pos.x-at.x,foe.pos.z-at.z);n.o.scale.setScalar(.01);
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01((e.t-.15)/.5);n.o.scale.setScalar(Math.max(.01,ease(k))*(e.t>2.2?Math.max(.01,1-(e.t-2.2)/.35):1));n.o.position.y=-.6+ease(k)*.8+Math.sin(e.t*2.5)*.06;
  {const y1=Math.atan2(foe.pos.x-n.o.position.x,foe.pos.z-n.o.position.z),y2=camYaw(K,n.o.position);n.o.rotation.y=y1+Math.sin(e.t*1.7)*.05}if(Math.random()<.6){const s=fxBox(K,.06,.06,.06,0x8affd8,.9);s.position.copy(n.o.position).add(K.V((Math.random()-.5)*1.6,.3+Math.random()*1.8,(Math.random()-.5)*1.6));K.add(s,(e2)=>{s.position.y+=.015;s.material.opacity=.9*(1-e2.t/.5);return e2.t<.5})}
  if(n.b.jaw){const open=[[.85,1.05],[1.2,1.4],[1.55,1.75]].some(([a,b2])=>e.t>a-.12&&e.t<b2);n.b.jaw.rotation.x+=((open?.45:0)-n.b.jaw.rotation.x)*.25}if(e.t>2.55)n.o.parent.remove(n.o);return e.t<2.6});
 const mouth=()=>{n.o.updateMatrixWorld(true);return n.b.jaw.localToWorld(K.V(0,.05,.5))};
 [[.9,0xff6a1a,0xffe08a],[1.25,0x6ac8ff,0xe8f8ff],[1.6,0xffe04a,0xffffff]].forEach(([t,c,c2],i)=>{K.at(t,()=>{if(!n.o.parent)return;const a=mouth(),b2=K.chest(foe).add(K.V(0,(i-1)*.15,0));const o=kiBall(K,.16,c,c2);o.position.copy(a);
  K.fly(o,a,b2,.22,.1,()=>{K.impact(.05,1.1);K.ring(b2,c,.55,.22,.7);for(let j=0;j<6;j++)spray(K,b2,j%2?c:c2,.7);if(i===1){K.dust(foe.pos,4,.2,0xd8f0ff,.6)}if(i===2)streaks(K,b2,f,6,0xfff0a0,1)})})});
 K.at(1.82,()=>K.knock(foe,1.2,.3));return .9};
MV.ainz_skull.len=2.6;

// Negative Burst (the card: a vast dome of violet-black energy swallowing the field): Ainz draws his arms in over his
// ribs, then throws them wide - a dome of negative energy erupts from him, violet shot through with black, rolling out
// over the ground and through the enemy, and slowly thins away
MV.ainz_negative=(K,me,foe)=>{const o0=me.o,T=K.T;me.flags.hold=K.now()+1.8;glowEyes(me,true);
 swing(K,me,[[0,REST],[.35,{aR:-.9,aRz:-.8,aRf:-1.4,aL:-.9,aLz:.8,aLf:-1.4,crouch:.12,lean:.1,look:.15}],[.55,{aR:-.6,aRz:1.4,aRf:-.1,aL:-.6,aLz:-1.4,aLf:-.1,crouch:0,lean:-.12,look:-.15},'out'],[1.4,{aR:-.5,aRz:1.3,aL:-.5,aLz:-1.3}],[1.75,REST]],{hold:.05,rate:26});
 K.at(.1,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.8){const s=fxBox(K,.06,.06,.06,Math.random()<.5?VIO:0x1a0a2a,.85);const a=Math.random()*6.28;s.position.copy(K.chest(me)).add(K.V(Math.cos(a)*.9,(Math.random()-.5)*1.2,Math.sin(a)*.9));const c=K.chest(me);K.add(s,(e2)=>{s.position.lerp(c,.12);s.material.opacity=.85*(1-e2.t/.3);return e2.t<.3})}return e.t<.45}));
 const L=me.pos.distanceTo(foe.pos)+1.6;
 K.at(.55,()=>{if(me.o!==o0)return;const c=me.pos.clone();const mk=(col,op,s)=>{const m=new T.Mesh(new T.SphereGeometry(1,22,14,0,Math.PI*2,0,Math.PI/2),K.BM(col,op));m.material.side=T.DoubleSide;m.material.depthWrite=false;m.castShadow=false;m.scale.setScalar(s);return m};
  const d=K.group(mk(0x4a1aa0,.28,1),mk(0x12061e,.3,.94),mk(0xa070ff,.16,1.02));d.children[1].renderOrder=2;d.children[0].renderOrder=3;d.children[2].renderOrder=4;d.position.copy(c);K.add(d,(e)=>{const k=ease(clamp01(e.t/.55));d.scale.setScalar(.2+k*L);d.rotation.y+=.02;
   const fade=e.t<.75?1:Math.max(0,1-(e.t-.75)/.5);d.children[0].material.opacity=.28*fade;d.children[1].material.opacity=.3*fade;d.children[2].material.opacity=.16*fade;return e.t<1.25});
  const fr=K.flatRing(c.clone().setY(.08),VIO2,L,.55,.6);K.impact(.06,1.4);for(let i=0;i<10;i++){const a=i/10*6.28;K.dust(c.clone().add(K.V(Math.cos(a)*1.2,0,Math.sin(a)*1.2)),1,.2,0x3a2a4a,.8)}});
 K.lamp(0x7a3ad8,(e)=>e.t<1.8&&[me.pos.clone().add(K.V(0,1,0)),e.t<.5?e.t/.5*.4:e.t<1.1?.4:Math.max(0,.4-(e.t-1.1)*.6)],.5);
 K.at(.78,()=>{K.impact(.1,1.8);K.knock(foe,1.8,.4,.5);for(let i=0;i<8;i++)spray(K,K.chest(foe),i%2?VIO:0x2a0a3a,.8)});K.at(1.7,()=>glowEyes(me,false));return .78};

// Delay Magic (the card: golden magic circles hanging in the air in front of the Death Knights, waiting): Ainz traces a
// circle in the air with one finger; three golden circles open around him one by one and hang there, turning slowly,
// held; then they fold small and slip into his palm, stored for later - a thin gold shell closes round him
MV.ainz_delay=(K,me,foe)=>{S3.tj.body(K,me,[[.25,{lean:.05,twist:-.2}],[.62,{lean:.12,twist:-.25,lL:-.15,lR:.12}],[1.1,{lean:.05}],[1.4,{}]]);const o0=me.o,f=fwd(K,me),sd=sideOf(K,me);me.flags.hold=K.now()+1.8;
 K.add(K.group(),(e)=>{if(me.o!==o0)return false;const a=e.t*7;if(e.t<.6)me.pose={...me.pose,aR:-1.35+Math.sin(a)*.25,aRz:.3+Math.cos(a)*.25,aRf:-.3};return e.t<.62});K.at(.62,()=>swing(K,me,[[0,{aR:-1.35,aRz:.3,aRf:-.3}],[.25,{aR:-.9,aRz:0,aRf:-1.3,look:.1}],[.8,{aR:-.9,aRf:-1.3}],[1.1,REST]],{hold:.05,rate:20}));
 const spots=[[.95,1.5,.0],[-.2,1.1,.75],[-.2,1.1,-.75]];const cs=[];
 spots.forEach(([df,y,dx],i)=>{const c=mcircle(K,.42,GLD,{runes:16,star:i===0?6:5,op:.85});const p=me.pos.clone().addScaledVector(f,df).addScaledVector(sd,dx).setY(y);c.position.copy(p);c.lookAt(p.clone().addScaledVector(f,1).addScaledVector(sd,dx*.7));c.scale.setScalar(.01);cs.push(c);
  K.at(.12+i*.17,()=>{K.add(c,(e)=>{if(me.o!==o0)return false;const T0=1.05-i*.17;const k=e.t<.22?ease(e.t/.22):e.t<T0?1:Math.max(.01,1-(e.t-T0)/.3);c.scale.setScalar(Math.max(.01,k));c.rotation.z+=.008*(i%2?1:-1);
   if(e.t>T0){c.position.lerp(K.hand(me,'aR',.05),.12)}return e.t<T0+.3});sparkle(K,p,GLD2,4,.3,.4)})});
 K.lamp(0xffc84a,(e)=>e.t<1.7&&[K.chest(me),e.t<.4?e.t/.4*.22:e.t<1.2?.22:Math.max(0,.22-(e.t-1.2)*.5)],.25);
 K.at(1.4,()=>{if(me.o!==o0)return;K.ring(K.hand(me,'aR',.05),GLD,.3,.2,.8);K.aura(me,.45,.35,0xffd060,0xfff0b0)});return .6};

// Staff of Ainz Ooal Gown (the card: Ainz with the guild staff, the seven serpents and their gems at its head): the staff
// gathers in his hand out of gold light, he raises it high, and one by one the seven gems light; a dark red aura of
// wailing shapes spirals up round the staff, then he lowers it and it fades back into his inventory
MV.ainz_staff=(K,me,foe)=>{S3.tj.body(K,me,[[.4,{crouch:.12,lean:.05}],[.75,{lean:-.15}],[1.2,{crouch:.15,lean:.15,lL:-.15,lR:.12}],[2.0,{lean:.05}],[2.3,{}]]);const o0=me.o;me.flags.hold=K.now()+2.2;staffOn(K,me,true);glowEyes(me,true);
 swing(K,me,[[0,{aR:-.3,aRz:.1,aRf:-1.25,gx:0}],[.4,{aR:-.35,aRz:.15,aRf:-1.25,gx:0}],[.75,{aR:-2.1,aRz:.25,aRf:-.5,gx:-.9,look:-.15,lean:-.06},'out'],[1.6,{aR:-2.1,aRz:.25,aRf:-.5,gx:-.9}],[1.95,{aR:-.3,aRz:.1,aRf:-1.25,gx:0}]],{hold:.1,rate:20});
 const gems=me.b.staff?me.b.staff.gems:[];K.add(K.group(),(e)=>{if(me.o!==o0)return false;gems.forEach((g,i)=>{const on=e.t>.75+i*.09&&e.t<1.9;g.scale.setScalar(on?1.6+Math.sin(e.t*12+i)*.2:1)});return e.t<1.95});
 const top=()=>{me.o.updateMatrixWorld(true);return me.b.staff.localToWorld(K.V(0,0,1.35))};
 K.at(.8,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;for(let j=0;j<2;j++){const s=fxBox(K,.08,.14,.08,Math.random()<.5?0x8a1020:0x1a0610,.75);const a=Math.random()*6.28,r0=.5;const c=top();s.position.copy(c).add(K.V(Math.cos(a)*r0,-1.4+Math.random()*.4,Math.sin(a)*r0));
  K.add(s,(e2)=>{const aa=a+e2.t*6;s.position.set(c.x+Math.cos(aa)*r0*(1-e2.t),s.position.y+.04,c.z+Math.sin(aa)*r0*(1-e2.t));s.material.opacity=.75*(1-e2.t/.7);return e2.t<.7})}
  if(Math.random()<.12){const fc=K.group();const sk=fxBox(K,.16,.2,.04,0x3a0a14,.7),m1=fxBox(K,.04,.03,.05,0xff4a3a,.9),m2=m1.clone(),mo=fxBox(K,.05,.07,.05,0x050003,.9);m1.position.set(-.04,.04,.02);m2.position.set(.04,.04,.02);mo.position.set(0,-.05,.02);fc.add(sk,m1,m2,mo);
   const c=top(),a=Math.random()*6.28;fc.position.copy(c).add(K.V(Math.cos(a)*.6,-1,Math.sin(a)*.6));K.add(fc,(e2)=>{fc.position.y+=.025;fc.lookAt(K.cam?K.cam.position:fc.position.clone().add(K.V(1,0,1)));fc.scale.setScalar(1+e2.t);fc.traverse(m=>{if(m.material)m.material.opacity=Math.max(0,.8*(1-e2.t/.8))});return e2.t<.8})}return e.t<1.1}));
 K.lamp(0xa01a2a,(e)=>e.t<2.1&&me.b.staff&&[top(),e.t<.8?e.t/.8*.35:e.t<1.6?.35:Math.max(0,.35-(e.t-1.6)*.7)],.4);
 K.at(1.2,()=>{if(me.o!==o0)return;K.ring(top(),0xff4a5a,.7,.3,.6)});K.at(2.0,()=>{staffOn(K,me,false);glowEyes(me,false)});return .7};

// Body of Effulgent Beryl (the card: Ainz lit from inside in emerald green as a blade comes down on him): green light runs
// up his bones from the feet to the skull until his whole frame glows like beryl; a faceted emerald shell flickers round
// him and turns the next blows aside
function berylOverlay(K,me){const o=ghostMesh(K,me.o,.55,.0);o.material=K.BM(0x4aff8a,.4);o.material.depthWrite=false;o.renderOrder=5;return o}
MV.ainz_beryl=(K,me,foe)=>{S3.tj.body(K,me,[[.25,{lean:-.08,crouch:.1,lL:.12,lR:-.12}],[1.4,{lean:-.08,crouch:.1,lL:.12,lR:-.12}],[1.7,{}]]);const o0=me.o,T=K.T;me.flags.hold=K.now()+1.8;glowEyes(me,true);
 swing(K,me,[[0,REST],[.25,{aR:-.6,aRz:.6,aRf:-.6,aL:-.6,aLz:-.6,aLf:-.6,look:-.1,lean:-.05}],[1.4,{aR:-.6,aRz:.6,aRf:-.6,aL:-.6,aLz:-.6,aLf:-.6}],[1.7,REST]],{hold:.05,rate:16});
 let ov=null;K.at(.1,()=>{if(me.o!==o0)return;ov=berylOverlay(K,me);const y0=me.pos.y;ov.material.clippingPlanes=null;K.add(ov,(e)=>{if(me.o!==o0)return false;ov.position.copy(me.o.position);ov.rotation.copy(me.o.rotation);const k=clamp01(e.t/.4);ov.scale.set(1,Math.max(.01,k),1);ov.material.opacity=(.25+Math.sin(e.t*9)*.08)*(e.t>1.35?Math.max(0,1-(e.t-1.35)/.3):1);return e.t<1.65})});
 K.at(.35,()=>{if(me.o!==o0)return;const sh=new T.Mesh(new T.IcosahedronGeometry(1,0),K.BM(0x3aff8a,.12));sh.material.depthWrite=false;sh.castShadow=false;sh.scale.set(.75,1.15,.75);K.add(sh,(e)=>{if(me.o!==o0)return false;sh.position.copy(me.pos).add(K.V(0,1.05,0));sh.rotation.y+=.01;sh.material.opacity=(.1+((e.t*7)%1<.12?.12:0))*(e.t>1.2?Math.max(0,1-(e.t-1.2)/.3):1);return e.t<1.5})});
 K.at(.4,()=>{for(let i=0;i<10;i++){K.at(i*.08,()=>{if(me.o!==o0)return;const s=fxBox(K,.05,.05,.05,0x9affc0,.9);s.position.copy(me.pos).add(K.V((Math.random()-.5)*.6,Math.random()*2,(Math.random()-.5)*.6));K.add(s,(e)=>{s.position.y+=.01;s.material.opacity=.9*(1-e.t/.4);return e.t<.4})})}});
 K.lamp(0x3aff8a,(e)=>e.t<1.8&&[K.chest(me),e.t<.4?e.t/.4*.25:e.t<1.3?.25:Math.max(0,.25-(e.t-1.3)*.5)],.3);K.at(1.7,()=>glowEyes(me,false));return .5};

// Greater Lethal (the card: Ainz inside rings of blue rune-circles): a blue circle opens under his feet and another above
// his head; cold blue light (negative energy, which mends the undead) climbs between them and his bones knit; the
// circles turn the opposite ways and close
MV.ainz_lethal=(K,me)=>{S3.tj.body(K,me,[[.3,{lean:-.1,crouch:.1,lL:.12,lR:-.1}],[1.4,{lean:-.1,crouch:.1,lL:.12,lR:-.1}],[1.7,{}]]);const o0=me.o;me.flags.hold=K.now()+1.9;
 swing(K,me,[[0,REST],[.3,{aR:-.4,aRz:.9,aRf:-.3,aL:-.4,aLz:-.9,aLf:-.3,look:-.25,lean:-.08}],[1.4,{aR:-.4,aRz:.9,aRf:-.3,aL:-.4,aLz:-.9,aLf:-.3}],[1.75,REST]],{hold:.05,rate:16});
 const lo=flatC(K,me.pos.clone().setY(.07),1.1,0x5aa8ff,{runes:24,star:6,op:.75}),hi=flatC(K,me.pos.clone().setY(2.6),.8,0x8ac8ff,{runes:18,star:5,op:.6});
 showCircle(K,lo.inner,0,1.7,1.2);showCircle(K,hi.inner,.15,1.5,-1.6);K.add(lo,(e)=>e.t<1.75);K.add(hi,(e)=>e.t<1.75);
 const pts=[];K.at(.2,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.8){const s=fxBox(K,.04,.18,.04,Math.random()<.5?0x5aa8ff:0xc8e8ff,.85);const a=Math.random()*6.28;s.position.copy(me.pos).add(K.V(Math.cos(a)*.7,0,Math.sin(a)*.7));K.add(s,(e2)=>{s.position.y+=.05;s.material.opacity=.85*(1-e2.t/.5);return e2.t<.5})}return e.t<1.3}));
 healGlow(K,me,0x8ac8ff,.3,1.2,.3);K.lamp(0x4a8aff,(e)=>e.t<1.8&&[K.chest(me),e.t<.4?e.t/.4*.3:e.t<1.3?.3:Math.max(0,.3-(e.t-1.3)*.6)],.35);return .6};

// Time Stop (the card: Ainz beside his Death Knights in a frozen, grey world): Ainz lifts his hand, fingers spread; a
// slow grey-blue ripple passes over the field, colour drains to grey, motes of dust hang frozen in the air and the enemy
// stops dead in a grey shell; then a soft tick, the colour flows back and time runs on
MV.ainz_time=(K,me,foe)=>{S3.tj.body(K,me,[[.3,{lean:-.1,crouch:.06}],[1.9,{lean:-.15,crouch:.08}],[2.1,{lean:.1,crouch:.12,lL:-.15,lR:.12}],[2.5,{}]]);const o0=me.o,T=K.T;me.flags.hold=K.now()+2.2;glowEyes(me,true);
 swing(K,me,[[0,REST],[.3,{aR:-2.2,aRz:.3,aRf:-.15,look:-.05}],[.55,{aR:-2.0,aRz:.25,aRf:-.2}],[1.9,{aR:-2.0,aRz:.25,aRf:-.2}],[2.15,REST]],{hold:.05,rate:22});curl(me,'R',-.3);K.at(2.1,()=>curl(me,'R',0));
 const c=flatC(K,me.pos.clone().setY(.07),.9,0xc8d0e0,{runes:12,star:0,op:.7});showCircle(K,c.inner,.25,1.9,.0);K.add(c,(e)=>e.t<2.2);
 // the clock hand on the circle ticks round in jerks
 const hand=K.box(.05,.02,.75,0xe8ecf4,0,0,0);hand.geometry.translate(0,0,.37);hand.castShadow=false;K.at(.3,()=>{hand.position.copy(me.pos).setY(.09);K.add(hand,(e)=>{hand.rotation.y=-Math.floor(e.t*4)*Math.PI/6;return e.t<1.7})});
 K.at(.55,()=>{K.flatRing(me.pos.clone().setY(.1),0xc8d0e0,7,.6,.5);K.ring(K.hand(me,'aR'),0xe8ecf4,.6,.3,.6)});
 K.lamp(0x8a90a0,(e)=>e.t<2.2&&[me.pos.clone().add(K.V(0,2,0)),e.t<.6?e.t/.6*.5:e.t<1.8?.5:Math.max(0,.5-(e.t-1.8)*1.5)],.6);
 let gh=null;K.at(.7,()=>{gh=ghostMesh(K,foe.o,.5,.0);gh.material=K.BM(0xc8ccd8,.6);gh.material.depthWrite=false;gh.renderOrder=5;gh.scale.setScalar(1.03);K.add(gh,(e)=>{gh.material.opacity=e.t<1.1?.6:Math.max(0,.6-(e.t-1.1)*3);return e.t<1.3});K.flag(foe,'hold',1.2);foe.vel.set(0,0,0)});
 K.at(.7,()=>{for(let i=0;i<24;i++){const s=fxBox(K,.05,.05,.05,0xd8dce8,.85);const p=me.pos.clone().lerp(foe.pos,Math.random()).add(K.V((Math.random()-.5)*3,.3+Math.random()*2.4,(Math.random()-.5)*3));s.position.copy(p);K.add(s,(e)=>{s.material.opacity=e.t<1.1?.85:Math.max(0,.85-(e.t-1.1)*3);if(e.t>1.1)s.position.y-=.02;return e.t<1.4})}});
 K.at(1.85,()=>{K.ring(K.chest(foe),0xe8ecf4,.8,.3,.6);K.impact(.05,1);K.knock(foe,.4,.1)});K.at(2.1,()=>glowEyes(me,false));return .7};

// Triplet Maximize Magic: Reality Slash (the card: a blinding white tear in space beside Ainz): three small violet circles
// stack in front of his raised hand, he sweeps it across, and space itself splits three times through the enemy - each
// cut a thin white seam that gapes open, black at the lips, then snaps shut
function rift(K,p,dir,ang,L=2.4,life=.4){const g=K.group();const up=K.V(0,1,0),side=K.V().crossVectors(up,dir).normalize();const d=side.clone().multiplyScalar(Math.cos(ang)).add(up.clone().multiplyScalar(Math.sin(ang))).normalize();
 const core=glowBox(K,.03,.03,L,WHITE,0,0,0,1),rim=glowBox(K,.03,.03,L*1.02,0x2a0a3a,0,0,0,.85),hal=glowBox(K,.02,.02,L*1.08,0xe8d8ff,0,0,0,.4);rim.renderOrder=3;core.renderOrder=4;hal.renderOrder=2;g.add(hal,rim,core);g.position.copy(p);
 g.lookAt(p.clone().add(d));K.add(g,(e)=>{const k=e.t<.06?e.t/.06:1,o=e.t<.12?(e.t/.12):e.t<life*.6?1:Math.max(0,1-(e.t-life*.6)/(life*.4));g.scale.set(1+o*5,1+o*.2,Math.max(.01,k));core.scale.set(.5+o*2,1,1);rim.scale.set(1.4+o*3.4,1,1);hal.scale.set(3+o*6,1,1);
  core.material.opacity=o;rim.material.opacity=.85*o;hal.material.opacity=.4*o;return e.t<life});return g}
MV.ainz_reality=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=sideOf(K,me);me.flags.hold=K.now()+1.9;glowEyes(me,true);
 swing(K,me,[[0,REST],[.25,{aR:-1.6,aRz:1.0,aRf:-.2,twist:.25,look:.05}],[.5,{aR:-1.6,aRz:1.0,aRf:-.2,twist:.25}],[.58,{aR:-1.45,aRz:-.6,aRf:-.15,twist:-.25},'out'],[.8,{aR:-1.6,aRz:.8,aRf:-.2,twist:.2}],[.88,{aR:-1.3,aRz:-.5,aRf:-.2,twist:-.2},'out'],[1.1,{aR:-1.9,aRz:.6,aRf:-.2,twist:.15}],[1.18,{aR:-1.0,aRz:-.4,aRf:-.3,twist:-.25},'out'],[1.7,REST]],{hold:.05,rate:30});
 for(let i=0;i<3;i++){const c=mcircle(K,.2,VIO2,{runes:10,star:5,op:.75});K.at(.08+i*.07,()=>{if(me.o!==o0)return;c.position.copy(K.hand(me,'aR',.1)).addScaledVector(f,.18+i*.16);c.lookAt(c.position.clone().add(f));c.scale.setScalar(.01);K.add(c,(e)=>{c.scale.setScalar(Math.max(.01,e.t<.15?e.t/.15:e.t>.42-i*.07?Math.max(.01,1-(e.t-.42+i*.07)/.1):1));c.rotation.z+=.06;return e.t<.55-i*.07})})}
 [[.56,.15],[.86,.75],[1.16,-.6]].forEach(([t,a],i)=>{K.at(t,()=>{if(me.o!==o0)return;const p=K.chest(foe).add(K.V(0,(i-1)*.12,0));rift(K,p,f,a,2.6,.42);K.impact(i===2?.12:.06,i===2?2:1.2);for(let j=0;j<6;j++)spray(K,p,j%2?WHITE:0x8a6ad8,.8);K.knock(foe,i===2?1.6:.5,i===2?.4:.1);streaks(K,p,f,5,0xe8e0ff,1)})});
 K.lamp(0xe0d8ff,(e)=>e.t<1.5&&[K.chest(foe),e.t<.5?0:Math.max(0,.3-((e.t-.5)%.3)*.6)],.3);K.at(1.6,()=>glowEyes(me,false));return .56};

// The Goal of All Life Is Death (the card: Ainz arms spread before a giant golden clock): he spreads his arms and a great
// golden clock face rises behind him, its single hand sweeping round the twelve marks while his eyes blaze; when the hand
// comes full circle the clock tolls - a soundless black ring rolls out - and the enemy's life simply stops: it collapses
MV.ainz_goal=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),T=K.T;me.flags.hold=K.now()+3.0;glowEyes(me,true);
 swing(K,me,[[0,REST],[.4,{aR:-.5,aRz:1.25,aRf:-.15,aL:-.5,aLz:-1.25,aLf:-.15,look:-.1,lean:-.05}],[2.4,{aR:-.45,aRz:1.3,aRf:-.15,aL:-.45,aLz:-1.3,aLf:-.15}],[2.8,REST]],{hold:.05,rate:16});
 const ck=K.group();const cf=mcircle(K,1.25,0xf0c040,{runes:36,star:12,op:.75});ck.add(cf);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const m=glowBox(K,.07,.22,.03,0xffe07a,Math.cos(a)*1.0,Math.sin(a)*1.0,.01,.95);m.rotation.z=a+Math.PI/2;ck.add(m)}
 const inner=mcircle(K,.55,0xd8a030,{runes:12,star:6,op:.7});ck.add(inner);const hd=glowBox(K,.06,.95,.03,0xfff0b0,0,.47,.03,1);const hp=K.group(hd);ck.add(hp);ck.add(glowBox(K,.12,.12,.04,0xfff0b0,0,0,.04,1));
 const cy=camYaw(K,me.pos),away=K.V(-Math.sin(cy),0,-Math.cos(cy));const back=()=>me.pos.clone().addScaledVector(away,.9).add(K.V(0,1.55,0));ck.position.copy(back());ck.scale.setScalar(.01);
 K.at(.3,()=>{ck.lookAt(back().addScaledVector(away,-3));K.add(ck,(e)=>{if(me.o!==o0)return false;ck.position.copy(back());const k=e.t<.4?ease(e.t/.4):e.t>2.3?Math.max(.01,1-(e.t-2.3)/.3):1;ck.scale.setScalar(Math.max(.01,k));
  hp.rotation.z=-clamp01((e.t-.5)/1.4)*Math.PI*2;inner.rotation.z-=.01;cf.rotation.z+=.003;return e.t<2.6})});
 K.lamp(0xf0b040,(e)=>e.t<2.8&&[back(),e.t<.6?e.t/.6*.3:e.t<2.2?.3:Math.max(0,.3-(e.t-2.2)*.6)],.35);
 K.at(.5,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.5)mist(K,me.pos.clone().add(K.V(0,.1,0)),1,0x14101c,.5,.7);return e.t<1.4}));
 K.at(2.0,()=>{if(me.o!==o0)return;K.ring(back(),0xffe07a,1.6,.4,.6);const r=new T.Mesh(new T.RingGeometry(.85,1,32),K.BM(0x0a0610,.7));r.rotation.x=-Math.PI/2;r.position.copy(me.pos).setY(.12);r.castShadow=false;K.add(r,(e)=>{r.scale.setScalar(.5+e.t*9);r.material.opacity=.7*(1-e.t/.6);return e.t<.6})});
 K.at(2.25,()=>{K.impact(.14,1.4);K.pose(foe,{crouch:.5,lean:.6,aR:-.3,aRz:.2,aL:-.3,aLz:-.2,look:.5},.9);K.knock(foe,.3,0);for(let i=0;i<8;i++)spray(K,K.chest(foe),i%2?0x1a0a2a:0x6a4a8a,.6);mist(K,foe.pos.clone().add(K.V(0,.3,0)),5,0x100a18,.5,1)});
 K.at(2.8,()=>glowEyes(me,false));return 2.25};

// Super-Tier Magic: Fallen Down (the card: a colossal pillar of blue-white light driving down out of the sky, a halo round
// it): super-tier casting - huge blue-white circles open round Ainz on the ground and wheel up round him like a sphere;
// over the enemy a ring of light forms in the sky, and a pillar of white-blue fire drives straight down through it onto
// the enemy, a halo ringing it at waist height, the ground glowing; then it thins to nothing and leaves a black scar
MV.fallen_down=(K,me,foe)=>{S3.tj.body(K,me,[[.4,{crouch:.15,lean:-.05}],[1.6,{crouch:.05,lean:-.22,lL:-.1,lR:.1}],[1.95,{crouch:.2,lean:.15,lL:-.2,lR:.2}],[2.6,{}]]);const o0=me.o,f=fwd(K,me),T=K.T;me.flags.hold=K.now()+3.2;glowEyes(me,true);
 swing(K,me,[[0,REST],[.4,{aR:-2.5,aRz:.6,aRf:-.2,aL:-2.5,aLz:-.6,aLf:-.2,look:-.25,lean:-.08}],[1.6,{aR:-2.6,aRz:.5,aRf:-.2,aL:-2.6,aLz:-.5,aLf:-.2}],[1.95,{aR:-1.6,aRz:.1,aRf:-.1,aL:-.4,aLz:-.2,look:0,lean:.05},'out'],[2.9,{aR:-1.5,aRz:.1,aRf:-.1}],[3.15,REST]],{hold:.05,rate:18});
 const big=flatC(K,me.pos.clone().setY(.07),2.2,CYAN,{runes:40,star:8,op:.7});showCircle(K,big.inner,.1,2.1,.5);K.add(big,(e)=>e.t<2.3);
 for(let i=0;i<3;i++){const c=mcircle(K,1.25-i*.15,0xc8f4ff,{runes:24,star:6,op:.55});c.position.copy(me.pos).add(K.V(0,1.1,0));c.rotation.set(Math.PI/2,0,0);K.at(.25+i*.15,()=>{c.scale.setScalar(.01);K.add(c,(e)=>{if(me.o!==o0)return false;const k=e.t<.35?ease(e.t/.35):e.t>1.5-i*.15?Math.max(.01,1-(e.t-1.5+i*.15)/.25):1;c.scale.setScalar(Math.max(.01,k));c.rotation.y+=.02*(i+1);c.rotation.x=Math.PI/2+i*.6+e.t*.4;return e.t<1.75-i*.15})})}
 const fp=foe.pos.clone();const sky=flatC(K,fp.clone().setY(6.5),1.9,0xe8fbff,{runes:30,star:6,op:.65});showCircle(K,sky.inner,.9,2.0,-.6);K.add(sky,(e)=>e.t<3.0);
 K.lamp(0x9ae8ff,(e)=>e.t<3.2&&[fp.clone().setY(2),e.t<1.3?e.t/1.3*.2:e.t<1.95?.2+(e.t-1.3)*.5:e.t<2.7?.55:Math.max(0,.55-(e.t-2.7)*1.1)],.7);
 K.at(1.95,()=>{if(me.o!==o0)return;const col=K.group();const mk=(r,c,o)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r,1,20,1,true),K.BM(c,o));m.geometry.translate(0,.5,0);m.material.side=T.DoubleSide;m.material.depthWrite=false;m.castShadow=false;return m};
  const outer=mk(1.5,0x6ad8ff,.32),mid=mk(1.15,0xb8f0ff,.5),core=mk(.7,0xffffff,.85);outer.renderOrder=2;mid.renderOrder=3;core.renderOrder=4;col.add(outer,mid,core);col.position.copy(fp).setY(0);
  const halo=new T.Mesh(new T.TorusGeometry(2.2,.12,6,40),K.BM(0xe8fbff,.75));halo.rotation.x=Math.PI/2;halo.castShadow=false;col.add(halo);
  K.add(col,(e)=>{const H=6.5;const d=clamp01(e.t/.2);col.scale.set(1,1,1);const top=H,bot=H*(1-d);col.position.y=bot;[outer,mid,core].forEach(m=>m.scale.set(1,top-bot+.01,1));const w=e.t<.75?1+Math.sin(e.t*30)*.03:Math.max(.01,1-(e.t-.75)/.3);
   for(const m of [outer,mid,core]){m.scale.x=m.scale.z=w}halo.position.y=1.4-bot+Math.sin(e.t*3)*.1;halo.scale.setScalar(w*(1+e.t*.15));halo.material.opacity=.75*Math.min(1,w);return e.t<1.05});
  K.impact(.16,3.2);K.knock(foe,.6,1.4,.6);K.scorch&&K.scorch(fp.clone().setY(.03),1.8,0x101418,.6,6);
  for(let i=0;i<14;i++){const a=i/14*6.28;K.dust(fp.clone().add(K.V(Math.cos(a)*1.6,0,Math.sin(a)*1.6)),1,.3,0x4a5a6a,1.4)}});
 K.at(2.0,()=>K.add(K.group(),(e)=>{for(let j=0;j<2;j++){const s=fxBox(K,.08,.08,.08,Math.random()<.5?0xffffff:0x9ae8ff,.9);const a=Math.random()*6.28;s.position.copy(fp).add(K.V(Math.cos(a)*1.4,.1+Math.random()*3,Math.sin(a)*1.4));K.add(s,(e2)=>{s.position.addScaledVector(K.V(Math.cos(a),.4,Math.sin(a)),.04);s.material.opacity=.9*(1-e2.t/.4);return e2.t<.4})}return e.t<.8}));
 K.at(3.0,()=>glowEyes(me,false));return 2.0};

// Momon: Great Swords (the card: Momon in black plate and red cape, a greatsword in each hand): black mist wraps Ainz
// and he steps out as Momon; he hurls the right greatsword - it flies point-first and runs the enemy through - then
// charges after it and hews across with the left; he pulls the thrown sword free on his way back, and the mist takes the
// armour away again
MV.momon_swords=(K,me,foe)=>{const f=fwd(K,me);me.flags.hold=K.now()+2.4;mist(K,me.pos.clone().add(K.V(0,.4,0)),8,0x14101c,.4,.7);K.setFig(me,'momon');const o0=me.o;const sp=spotBy(K,me,foe,1.05);
 swing(K,me,[[0,{sw:-.4,swl:-.4}],[.3,{aR:-2.6,aRz:.2,aRf:-.6,sw:-.2,twist:.4,lean:-.1,lL:-.3,lR:.3,crouch:.1}],[.5,{aR:-1.3,aRz:-.1,aRf:-.05,sw:1.57,twist:-.35,lean:.2,crouch:.15},'out'],[.7,{aR:-.6,aRz:0,aRf:-.3,twist:-.2,lean:.1}],[.85,{aR:-.4,aRz:.1,aRf:-.4,sw:-.4}],[1.9,{...REST,sw:-.4}]],{hold:.05,rate:30});
 // the second greatsword: the left hand hauls it up over the shoulder as he closes, and brings it down in one heavy
 // diagonal with his whole weight behind it (Momon fights one-handed with each blade, the blades dragging their weight)
 S3.sword.cut(K,me,[[.8,{h:[.3,-.1,.4],d:[.2,-.3,.95]}],[.98,{h:[.4,.62,.05],d:[.3,.75,-.6],twist:-.45,crouch:.1,ease:'io'}],[1.06,{h:[.35,.45,.45],d:[.3,1,.15],ease:'in'}],[1.1,{h:[-.05,.05,.95],d:[-.55,-.35,.8],twist:.55,lean:.25,crouch:.2,ease:'snap'}],
  [1.2,{h:[-.42,-.3,.45],d:[-.6,-.65,.3],ease:'out'}],[1.5,{h:[.3,-.2,.4],d:[.25,-.4,.9],twist:0,lean:0,crouch:0}]],{hand:'aL',grip:me.b.gripL,blend:.1,style:{w:.85,step:0,off:false}});
 let thrown=null;K.at(.48,()=>{if(me.o!==o0)return;me.b.gsR.visible=false;const a=K.hand(me,'aR',.05),b2=K.chest(foe).addScaledVector(f,.5);thrown=greatsword(K);thrown.scale.setScalar(1.08);thrown.position.copy(a);
  const q=new K.T.Quaternion().setFromUnitVectors(K.V(0,-1,0),b2.clone().sub(a).normalize());thrown.quaternion.copy(q);K.add(thrown,(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.22);if(k<1){thrown.position.lerpVectors(a,b2,k)}else if(!thrown.userData.hit){thrown.userData.hit=1;K.impact(.12,2);K.knock(foe,.9,.2);for(let i=0;i<8;i++)spray(K,K.chest(foe),i%2?0xd8dce8:0xc81a28,.8);streaks(K,K.chest(foe),f,6,0xd0d4dc,1.2)}
   if(k>=1)thrown.position.copy(K.chest(foe).addScaledVector(f,.35));return e.t<1.55&&me.o===o0})});
 moveTo(K,me,sp,.72,.24,1.6);K.at(.74,()=>{if(me.o!==o0)return;K.dust(me.pos,4,.25,0x5a5a62,.7)});
 K.at(1.1,()=>{if(me.o!==o0)return;const p=K.chest(foe);S3.jw.slash(K,p.clone().addScaledVector(f,-.2),f,-.35,0xe8ecf4,1.8,.28,.08);K.impact(.14,2.4);K.knock(foe,2.0,.4,.5);for(let i=0;i<6;i++)spray(K,p,i%2?0xffffff:0xc81a28,.9)});
 K.at(1.55,()=>{if(thrown&&thrown.parent)thrown.parent.remove(thrown);if(me.o===o0&&me.b.gsR)me.b.gsR.visible=true});K.hop(me,me.home,1.6,.4,.5);
 K.at(2.15,()=>{if(me.o!==o0)return;mist(K,me.pos.clone().add(K.V(0,.4,0)),8,0x14101c,.4,.7);K.setFig(me,'ainz')});return .7};

// ---------- win ----------
// the Overlord's pose: the staff of Ainz Ooal Gown upright in his right hand, his left arm swept out and up, palm
// open, the skull tilted back and the red eyes blazing; a slow violet ring rolls out under him
S3.wins=S3.wins||{};S3.wins.ainz=(K,me)=>{if(me.fig==='momon')K.setFig(me,'ainz');glowEyes(me,true);staffOn(K,me,true);K.pose(me,{aR:-.35,aRz:.12,aRf:-1.25,gx:0,aL:-1.9,aLz:-.9,aLf:-.15,look:-.15,lean:-.05});curl(me,'L',-.25);
 const c=flatC(K,me.pos.clone().setY(.07),1.2,VIO,{runes:24,star:5,op:.55});showCircle(K,c.inner,.1,3,.4);K.add(c,(e)=>e.t<3.1)};
S3.wins.momon=S3.wins.ainz;

S3.meta=Object.assign(S3.meta||{},{ainz_grasp:{d:.95,len:1.9},ainz_knight:{d:1.5,len:2.8,k:'big'},ainz_skull:{d:.9,len:2.6},ainz_negative:{d:.78,len:1.9,k:'big'},ainz_delay:{d:.6,len:1.8,k:'quick'},ainz_staff:{d:.7,len:2.2},
 ainz_beryl:{d:.5,len:1.8,k:'quick'},ainz_lethal:{d:.6,len:1.9,k:'quick'},ainz_time:{d:.7,len:2.2,k:'big'},ainz_reality:{d:.56,len:1.9},ainz_goal:{d:2.25,len:3.0,k:'big'},fallen_down:{d:2.0,len:3.2,k:'big'},momon_swords:{d:.7,len:2.4}});
S3.ovl={camYaw,ainzBuild,staffAOG,mcircle,showCircle,flatC,mist,clutch,curl,glowEyes,greatsword,rift};
})();
