// Kugo Ginjo on the pixel stage (Bleach, Lost Agent arc), Ichigo's story rival, his Xcution friends (Tsukishima,
// Jackie, Riruka, Yukio) and his ground: the inside of Yukio's Fullbring game world, where Ginjo trained Ichigo.
// Look (anime): tall, black hair swept back to his shoulders, a cocky grin; a black jacket with a white fur collar over
// a white shirt, black trousers, white shoes, a silver cross pendant on a chain. His Fullbring, Cross of Scaffold,
// turns the pendant into a broad silver sword with a gold open-frame guard and a chain-wrapped grip; his reiatsu is
// green. Final Fullbring: white skeletal armour, ribs over his chest, white shin plates. The Stolen Bankai: white
// hair, a dark body traced with white bone lines, a red-brown fur mantle and a long thin blade. No text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.nar||!S3.ed||!S3.fr||!S3.dk||!S3.ich)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {spike,lerp,clamp01,ease}=S3.fx;const {swing,spray,spawn,enterRun,bye,face,fxBox}=S3.tj;const {shinobi,faceOn}=S3.nar;const {fwd}=S3.ed;const {strand}=S3.fr;const {dashTo,streaks,punchKeys,REST}=S3.dk;
const {getsuga,smear,reiatsu,ghostOf,gouge}=S3.ich;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const SK=0xeccaa8,BLK=0x16161c,BLK2=0x2a2a32,WHITE=0xf2f2ec,FUR=0xe8e6e0,SILV=0xd4d8e0,SILV2=0x9aa0ac,GOLD=0xd8b048,GOLD2=0xa8822a,GRN=0x3aff7a,GRN2=0xb8ffd0;

// Cross of Scaffold: grip pivot at the fist; a long grip wound with chain, a silver cross at the pommel end, a gold
// open rectangular frame for a guard, then the broad silver blade with a bright edge and a point
function scaffold(K,o={}){const g=K.group();g.position.y=-.38;const s=K.group();g.add(s);
 s.add(K.box(.05,.34,.05,0x2a2a30,0,.06,0));for(let i=0;i<6;i++){const l=K.box(.062,.022,.062,i%2?SILV2:0x6a6a74,0,-.07+i*.055,0);l.rotation.y=i%2?.78:0;s.add(l)}
 // the cross at the pommel (the pendant it grew from)
 s.add(K.box(.035,.16,.035,SILV,0,.28,0),K.box(.12,.035,.035,SILV,0,.3,0));
 // gold open frame guard
 s.add(K.box(.24,.03,.06,GOLD,0,-.11,0),K.box(.24,.03,.06,GOLD,0,-.23,0),K.box(.03,.15,.06,GOLD,-.105,-.17,0),K.box(.03,.15,.06,GOLD,.105,-.17,0),K.box(.06,.06,.065,GOLD2,0,-.17,0));
 const bl=K.group();bl.position.y=-.25;s.add(bl);const L=o.len||1.22,W=o.w||.17;
 bl.add(K.box(W,L,.03,o.col||SILV,0,-L/2,0),K.box(.03,L-.05,.036,o.edge||0xf4f8ff,W/2-.012,-L/2+.02,0),K.box(.02,L-.1,.034,SILV2,0,-L/2+.02,0));
 {const tp=K.cone(W*.62,.16,o.col||SILV,0,-L-.07,0,4);tp.rotation.set(Math.PI,Math.PI/4,0);tp.scale.z=.22;bl.add(tp)}
 {const cg=K.group();cg.position.y=.36;s.add(cg);for(let i=0;i<6;i++){const l=K.box(.026,.05,.026,SILV2,0,.02+i*.045,0);l.rotation.y=i%2?Math.PI/2:0;cg.add(l)}S3.sword.hang(cg)}
 s.rotation.y=Math.PI/2;g.userData={s,blade:bl,len:L,edge:K.V(0,0,-1)};return g}
// the Stolen Bankai's long thin blade: dark grip, a small white guard, a long narrow pale blade
function thinBlade(K){const g=K.group();g.position.y=-.38;const s=K.group();g.add(s);s.add(K.box(.045,.3,.045,0x1a1418,0,.05,0),K.box(.1,.03,.1,0xe8e0d0,0,-.12,0));
 const bl=K.group();bl.position.y=-.14;s.add(bl);const L=1.3;bl.add(K.box(.045,L,.02,0xdcdce8,0,-L/2,0),K.box(.015,L-.04,.024,0xffffff,.018,-L/2,0));s.rotation.y=Math.PI/2;g.userData={s,blade:bl,len:L,edge:K.V(0,0,-1)};return g}

function ginBuild(K,o={}){const form=o.form||'base';const hairCol=form==='bankai'?0xe8e8ec:0x141418,hair2=form==='bankai'?0xc8c8d0:0x22222a;
 const {g,b}=shinobi(K,{top:BLK,pants:BLK,sleeve:BLK,cuff:BLK,shoe:form==='base'?WHITE:0xe8e4da,skin:SK,hip:.82,legH:.78,neck:.7});
 // black jacket open over a white shirt, the shirt collar, the cross pendant on its chain
 b.body.add(K.box(.4,.54,.25,BLK,0,.32,0),K.box(.14,.4,.012,WHITE,0,.38,.128),K.box(.42,.06,.27,BLK2,0,.06,0));
 for(const sd of [-1,1]){const l=K.box(.06,.34,.014,BLK2,sd*.09,.42,.133);l.rotation.z=sd*.12;b.body.add(l)}
 b.body.add(K.box(.012,.16,.012,SILV2,-.03,.5,.138),K.box(.012,.16,.012,SILV2,.03,.5,.138),K.box(.03,.1,.016,SILV,0,.38,.142),K.box(.075,.025,.016,SILV,0,.4,.142));
 // the white fur collar: a thick ruff of fur tufts round his neck and shoulders
 if(form!=='bankai')for(let i=0;i<14;i++){const a=i/13*Math.PI*1.25-Math.PI*.12;const x=Math.cos(a)*.21,z=-Math.sin(a)*.14-.01;b.body.add(K.ball(.075,i%2?FUR:0xd8d4cc,x,.64+Math.sin(i*1.7)*.015,z,0))}
 // sleeves with the cuffs pushed back, trouser legs
 for(const a of [b.aL,b.aR])a.add(K.box(.18,.3,.2,BLK,0,-.15,0));for(const f of [b.aLf,b.aRf])f.add(K.box(.17,.22,.19,BLK,0,-.1,0),K.box(.175,.03,.195,BLK2,0,-.2,0));
 for(const l of [b.lL,b.lR])l.add(K.box(.18,.38,.2,BLK,0,-.19,0));
 faceOn(K,b,{skin:SK,eye:0x3a2a1a,brow:form==='bankai'?0xd8d8e0:0x141418,mouth:0x8a3a2a,grin:true});
 // swept-back hair: a slicked crown, locks combed back over the head and falling to his shoulders, two loose strands at the front
 b.hair=K.group((()=>{const c=K.ball(.2,hairCol,0,.3,-.03,1);c.scale.set(1.03,.6,1.04);return c})(),(()=>{const c=K.ball(.185,hair2,0,.2,-.08,1);c.scale.set(1.02,.9,.86);return c})());
 for(let i=0;i<9;i++){const x=-.16+i*.04;b.hair.add(strand(K,i%2?hair2:hairCol,[[x*.7,.38,.08],[x,.36,-.08],[x*1.1,.18,-.2],[x*1.25,-.05,-.18],[x*1.3,-.2,-.14]],.04,.014))}
 for(const sd of [-1,1])b.hair.add(strand(K,hairCol,[[sd*.15,.3,.02],[sd*.18,.14,-.04],[sd*.2,-.06,-.06],[sd*.21,-.18,-.04]],.05,.014));
 b.hair.add(strand(K,hairCol,[[.04,.37,.12],[.07,.28,.155],[.08,.17,.15]],.02,.008),strand(K,hairCol,[[-.05,.37,.12],[-.08,.29,.155]],.018,.007));
 b.head.add(b.hair);
 if(form==='final'){// Final Fullbring: white skeletal armour. Ribs curving over his chest, a spine plate, skull-like
  // pauldrons, white gauntlets and shin plates, a green core over his heart
  b.body.add(K.box(.36,.06,.27,0xe8e4da,0,.66,0),K.box(.06,.5,.03,0xe8e4da,0,.36,.138));
  for(let i=0;i<4;i++)for(const sd of [-1,1]){const r=K.box(.17-i*.015,.035,.03,0xf2eee4,sd*.1,.56-i*.09,.14);r.rotation.z=sd*(.25+i*.08);b.body.add(r);const r2=K.box(.04,.035,.2,0xf2eee4,sd*.2,.56-i*.09,.03);b.body.add(r2)}
  b.body.add(K.glow(.05,GRN,.9),K.box(.42,.08,.04,0xe8e4da,0,.08,.13));b.body.children[b.body.children.length-2].position.set(0,.5,.15);
  for(const [a,sd] of [[b.aL,-1],[b.aR,1]]){const p=K.box(.24,.12,.25,0xf2eee4,0,.01,0);a.add(p);const h=K.cone(.05,.18,0xf2eee4,sd*.06,.09,0,4);h.rotation.z=-sd*.8;a.add(h)}
  for(const f of [b.aLf,b.aRf])f.add(K.box(.2,.2,.21,0xf2eee4,0,-.18,0),K.box(.03,.16,.012,GRN,0,-.18,.107));
  for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.2,.32,.22,0xf2eee4,0,-.2,.02),K.box(.03,.24,.012,GRN,0,-.2,.132))}
 if(form==='bankai'){// the Stolen Bankai: a dark body traced with white bone lines, a red-brown fur mantle over the shoulders
  b.body.add(K.box(.405,.5,.255,0x101014,0,.34,0));for(let i=0;i<4;i++)for(const sd of [-1,1]){const l=K.box(.15,.025,.012,0xe8e4da,sd*.09,.52-i*.1,.131);l.rotation.z=sd*.35;b.body.add(l)}
  b.body.add(K.box(.025,.48,.012,0xe8e4da,0,.33,.132));
  for(let i=0;i<16;i++){const a=i/15*Math.PI*1.3-Math.PI*.15;b.body.add(K.ball(.085,i%2?0x7a3a24:0x5a2a1a,Math.cos(a)*.23,.63,-Math.sin(a)*.15-.02,0))}
  b.body.add(K.box(.5,.75,.05,0x6a3020,0,.2,-.16));for(let i=0;i<6;i++){const t=K.box(.08,.14,.05,0x5a2a1a,-.2+i*.08,-.22-(i%2)*.05,-.16);t.rotation.z=(i-2.5)*.08;b.body.add(t)}
  for(const f of [b.aLf,b.aRf,b.aL,b.aR])f.add(K.box(.025,.24,.012,0xe8e4da,0,-.15,.1));for(const l of [b.lL,b.lR])l.add(K.box(.025,.3,.012,0xe8e4da,0,-.2,.105))}
 b.grip=form==='bankai'?thinBlade(K):scaffold(K,form==='final'?{len:1.35,w:.19,col:0xe8ecf0,edge:0xd8ffe8}:{});
 b.aRf.add(b.grip);b.blade=b.grip.userData.blade;b.bladeLen=b.grip.userData.len;b.grip.rotation.x=-.5;
 g.userData.b=b;return g}
// stance: the sword held out low and loose at his side, point toward the enemy, the other hand easy
// his stance: the sword held low and loose in one hand, point slanting down toward the ground in front of him (the
// sparring card); in the Final Fullbring it hangs at his side, point angled forward (the armour card); the Stolen
// Bankai's thin blade trails low beside him
const GST={ginjo:{aR:-.28,aRz:.12,aRf:-.4,aL:-.05,aLz:-.1,aLf:-.2,sw:-.5},ginjo_final:{aR:-.08,aRz:.14,aRf:-.18,aL:-.05,aLz:-.1,aLf:-.15,sw:-.65},ginjo_bankai:{aR:.05,aRz:.12,aRf:-.1,aL:-.05,aLz:-.1,aLf:-.15,sw:.5}};
function ginIdle(f,t,dt){const b=f.b,p=f.pose;if(!b.grip)return;const tg=GST[f.fig]||GST.ginjo;const k=1-Math.exp(-(f.prate||12)*dt);b.grip.rotation.x+=((p.sw??tg.sw)-b.grip.rotation.x)*k;b.grip.rotation.z+=((p.swz??0)-b.grip.rotation.z)*k;b.grip.rotation.y+=((p.swy??0)-b.grip.rotation.y)*k;
 if(p.aR!=null||p.aRf!=null||p.aL!=null||p.aLf!=null)return;
 for(const a of ['aR','aL']){b[a].rotation.x+=(tg[a]-b[a].rotation.x)*k;b[a].rotation.z+=(tg[a+'z']-b[a].rotation.z)*k;b[a+'f'].rotation.x+=(tg[a+'f']-b[a+'f'].rotation.x)*k}}
F.ginjo={height:1.86,idle:ginIdle,build:K=>ginBuild(K)};
F.ginjo_final={height:1.86,idle:ginIdle,build:K=>ginBuild(K,{form:'final'})};
F.ginjo_bankai={height:1.88,idle:ginIdle,build:K=>ginBuild(K,{form:'bankai'})};
const G0={aR:-.28,aRz:.12,aRf:-.4,aL:-.05,aLz:-.1,aLf:-.2,sw:-.5,twist:0,lean:0,crouch:0,look:0,lL:0,lR:0};

// ---------- Xcution ----------
function person(K,o){const {g,b}=shinobi(K,{top:o.top,pants:o.pants||o.top,sleeve:o.sleeve||o.top,cuff:o.cuff||o.sleeve||o.top,shoe:o.shoe||BLK,skin:o.hand||o.skin||SK,hip:o.hip,legH:o.legH,neck:o.neck});
 b.body.add(K.box(o.bw||.36,.52,o.bd||.22,o.top,0,.32,0));faceOn(K,b,{skin:o.skin||SK,eye:o.eye||0x2a1a1a,brow:o.brow||0x1a1a1a,mouth:o.mouth||0xa86a5a,grin:o.grin});g.userData.b=b;return {g,b}}
// a crown cap plus a mass down the back of the head to the nape, so no scalp shows from behind
const crown=(K,col,s=1,y=.3)=>{const c=K.ball(.2*s,col,0,y,-.01,1);c.scale.set(1.02,.62,.98);const n=K.ball(.185*s,col,0,y-.15,-.075,1);n.scale.set(1.02,.95,.84);return K.group(c,n)};
// Tsukishima: tall and slim, long straight black hair to the middle of his back with bangs over his eyes; a white
// shirt, black suspenders and trousers; the Book of the End in his left hand, its bookmark becomes a curved blade
F.tsukishima={height:1.86,build:K=>{const {g,b}=person(K,{top:WHITE,pants:0x1a1a22,sleeve:WHITE,shoe:0x2a1a14,eye:0x2a2a2a,brow:0x101014,hip:.84,legH:.8});
 for(const sd of [-1,1])b.body.add(K.box(.035,.52,.012,0x1a1a22,sd*.09,.32,.116),K.box(.035,.52,.012,0x1a1a22,sd*.09,.32,-.116));b.body.add(K.box(.38,.05,.24,0x1a1a22,0,.08,0),K.box(.06,.12,.012,0x2a2a3a,0,.54,.117));
 b.hair=K.group(crown(K,0x101014));for(let i=0;i<10;i++){const x=-.17+i*.038;b.hair.add(strand(K,i%2?0x1c1c24:0x101014,[[x,.3,-.1],[x*1.1,.05,-.19],[x*1.15,-.3,-.2],[x*1.1,-.62,-.18]],.04,.018))}
 for(const sd of [-1,1])b.hair.add(strand(K,0x101014,[[sd*.14,.3,.06],[sd*.17,.1,.1],[sd*.17,-.2,.08],[sd*.16,-.45,.05]],.05,.016));
 for(let i=0;i<5;i++)b.hair.add(strand(K,0x101014,[[-.1+i*.05,.37,.1],[-.1+i*.05,.27,.155],[-.1+i*.05,.17,.155]],.03,.01));b.head.add(b.hair);
 // the book (dark green cover, cream pages) and the bookmark blade (hidden until drawn)
 const bk=K.group(K.box(.2,.26,.04,0x2a4a3a,0,0,0),K.box(.19,.25,.03,0xf0e8d0,.008,0,.006));bk.position.set(0,-.32,.06);bk.rotation.x=-.3;b.aLf.add(bk);b.book=bk;
 const bm=K.group(K.box(.04,.16,.04,0x5a2a1a,0,.04,0));for(let i=0;i<8;i++){const sg=K.box(.06,.12,.016,0xe8dcb8,.006*i*i*.12,-.06-i*.11,0);sg.rotation.z=-i*.035;bm.add(sg)}bm.position.y=-.38;bm.rotation.x=-1.2;bm.visible=false;b.aRf.add(bm);b.blade=bm;return g}};
// Jackie (her look in the Lost Agent fight against Renji, as on the Dirty Boots card): tall, dark brown skin, straight
// black hair cut in a chin-length bob with the fringe swept to one side, brown eyes, full lips; a black peaked officer's
// cap with white piping; a short white jacket with thick white fur at the collar, shoulders, hem and cuffs over a black
// band top (bare midriff); black gloves; white cargo trousers with grey wraps and a black strap round the thighs; white
// boots. Ichigo's power gave her Fullbring a silver motorbike exhaust on her right shoulder (a rounded muffler with two
// pipes curving up past her head) and a short tailpipe on her left hip. In the fight the pipes spew black sludge that
// coats her body (Dirty Boots: the dirtier she is, the harder she kicks). Sludge-coatable parts carry userData.sl.
F.jackie={height:1.74,build:K=>{const SV=0xaab0bc,SV2=0x6e747e,SKJ=0x6a4330,SKJ2=0x553424,GLV=0x18181c,W2=0xdedee4,GR=0x9a9aa6,GR2=0x7a7a86,FURJ=0xf4f4f0,FURJ2=0xdcdcd6;
 const {g,b}=person(K,{top:SKJ,pants:WHITE,sleeve:WHITE,cuff:WHITE,skin:SKJ,hand:GLV,shoe:WHITE,eye:0x3a2214,brow:0x0c0c0e,mouth:0x4a2420,hip:.8,legH:.76,bw:.33,bd:.2});
 const sl=(m,k)=>{m.userData.sl=k;return m};
 // torso: the cropped jacket (chest), black band top just under it, bare midriff, black belt over the trouser top
 b.body.add(sl(K.box(.37,.25,.235,WHITE,0,.47,0),3),sl(K.box(.29,.1,.06,WHITE,0,.47,.115),3),sl(K.box(.345,.05,.215,GLV,0,.335,0),3),
  sl(K.box(.36,.12,.225,WHITE,0,.06,0),2),sl(K.box(.37,.045,.235,GLV,0,.13,0),2),K.box(.05,.04,.012,SILV,0,.13,.12));
 b.body.add(sl(K.box(.03,.22,.012,W2,0,.47,.149),3));// jacket opening line between the fronts
 // fur: a thick ruff round the neck and over the shoulders, a row along the jacket hem (one white: clumps alternating
 // two whites broke into flickering speckle at stage size, Max 12-13)
 for(let i=0;i<13;i++){const a=i/12*Math.PI*1.2-Math.PI*.1;b.body.add((K.ball(.06,FURJ,Math.cos(a)*.17,.6+Math.sin(i*1.9)*.012,-Math.sin(a)*.12+.01,0)))}
 for(const sd of [-1,1])for(let i=0;i<3;i++)b.body.add((K.ball(.055,FURJ,sd*(.17+i*.045),.585-i*.012,(i-1)*.04,0)));
 for(let i=0;i<9;i++){const x=-.17+i*.0425;b.body.add(K.ball(.042,FURJ,x,.345,.11-Math.abs(x)*.12,0))}
 // sleeves: white, with fur cuffs at the wrists; black gloves
 for(const a of [b.aL,b.aR]){a.children.forEach(m=>{if(m.isMesh)sl(m,3)});a.add(sl(K.box(.17,.12,.18,WHITE,0,-.04,0),3))}
 for(const f of [b.aLf,b.aRf]){f.children.forEach(m=>{if(m.isMesh&&m.material.color.getHex()===WHITE)sl(m,3)});for(let i=0;i<5;i++){const a=i/5*Math.PI*2;f.add(K.ball(.045,FURJ,Math.cos(a)*.06,-.25,Math.sin(a)*.065,0))}}
 // legs: white cargo trousers, side pockets, grey wraps and a black strap round each thigh; white boots
 for(const [l,k,ft,sd] of [[b.lL,'lLk','lLft',-1],[b.lR,'lRk','lRft',1]]){l.children.forEach(m=>{if(m.isMesh)sl(m,2)});const H=.76;
  l.add(sl(K.box(.2,.075,.22,GR,0,-.2,0),2),sl(K.box(.205,.06,.225,GR2,0,-.27,0),2),sl(K.box(.198,.035,.218,GLV,0,-.33,0),2),sl(K.box(.03,.11,.07,W2,sd*.095,-.12,.02),2));
  const sh=b[k];sh.children.forEach(m=>{if(m.isMesh)sl(m,1)});sh.add(sl(K.box(.175,H*.4,.195,WHITE,0,-H*.27,0),1),sl(K.box(.185,.04,.205,W2,0,-H*.08,0),1));
  const f=b[ft];f.clear();f.add(sl(K.box(.17,.08,.27,WHITE,0,.0,.05),1),sl(K.box(.18,.03,.29,GR2,0,-.045,.05),1),sl(K.box(.15,.06,.08,W2,0,.01,.17),1))}
 // face: darker nose, fuller lips, lashes
 b.head.add(K.box(.034,.038,.02,SKJ2,0,.115,.142),K.box(.075,.022,.02,0x5a2a24,0,.055,.136));for(const x of [-.065,.065])b.head.add(K.box(.07,.012,.022,0x0c0c0e,x,.19,.137));
 // hair: chin-length straight bob (crown, sides falling to the jaw, back to the nape), fringe swept to her left
 b.hair=K.group(crown(K,0x0e0e10));
 for(let i=0;i<9;i++){const a=-Math.PI*.9+i/8*Math.PI*.8;const x=Math.cos(a)*.17,z=Math.sin(a)*.16-.02;b.hair.add(strand(K,0x0e0e10,[[x*.8,.34,z*.8],[x*1.12,.2,z*1.12],[x*1.15,.06,z*1.12],[x*1.08,-.02,z*1.05]],.06,.03))}
 for(const sd of [-1,1])for(let j=0;j<2;j++)b.hair.add(strand(K,0x0e0e10,[[sd*.13,.33,.07-j*.05],[sd*.165,.2,.09-j*.05],[sd*.17,.06,.085-j*.05],[sd*.16,-.01,.07-j*.05]],.05,.022));
 for(let i=0;i<4;i++){const x=.09-i*.05;b.hair.add(strand(K,0x0e0e10,[[x+.02,.36,.1],[x-.02,.3,.15],[x-.06,.24,.155],[x-.08,.2,.15]],.032,.012))}
 b.head.add(b.hair);
 // the black peaked officer's cap: tall front crown, white piping, black peak, a small silver badge
 const cap=K.group(K.cyl(.205,.168,.12,0x22222a,0,.39,0,12),K.cyl(.17,.17,.03,0x101014,0,.345,0,12),K.cyl(.209,.209,.045,0xf0f0ea,0,.44,0,12),K.cyl(.196,.196,.014,0x22222a,0,.458,0,12),K.box(.3,.08,.03,0x22222a,0,.43,.16));
 {const pk=K.box(.27,.02,.14,0x0e0e12,0,.336,.205);pk.rotation.x=.28;cap.add(pk);const pe=K.box(.27,.022,.016,0xf0f0ea,0,.317,.272);pe.rotation.x=.28;cap.add(pe);cap.add(K.box(.31,.016,.034,0xf0f0ea,0,.473,.162));cap.add(K.box(.055,.045,.014,SILV,0,.41,.178))}
 cap.rotation.x=-.08;b.head.add(cap);b.cap=cap;
 // the shoulder exhaust: a rounded silver muffler sitting on the back of her right shoulder, two pipes curving up past
 // her head and flaring at the tips (sludge blasts out of them); the short tailpipe on her left hip
 const ex=K.group();ex.position.set(-.2,.6,-.1);
 {const m=K.cyl(.09,.09,.3,SV,0,.05,0,10);ex.add(m);const cap1=K.ball(.09,SV,0,.2,0,1);cap1.scale.y=.5;ex.add(cap1);for(let i=0;i<2;i++)ex.add(K.cyl(.093,.093,.045,SV2,0,-.04+i*.14,0,10));
  ex.add(K.box(.05,.16,.02,0x5a5e68,0,.05,.088));
  const pipe=(x,z,segs)=>{let par=ex,py=.22;for(const [len,rz,rx] of segs){const sg=K.group();sg.position.set(par===ex?x:0,py,par===ex?z:0);sg.rotation.set(rx,0,rz);sg.add(K.cyl(.032,.032,len,SV,0,len/2,0,8),K.cyl(.035,.035,.012,SV2,0,.01,0,8));par.add(sg);par=sg;py=len}
   const tip=K.cyl(.05,.034,.06,SV,0,py+.02,0,8);par.add(tip);const hole=K.cyl(.036,.036,.01,0x1a1a1e,0,py+.052,0,8);par.add(hole);const mk=K.group();mk.position.y=py+.06;par.add(mk);return mk};
  b.pipeTips=[pipe(-.035,.02,[[.12,.1,0],[.15,-.3,-.12],[.1,.05,-.12]]),pipe(.035,-.03,[[.1,.16,0],[.13,-.36,-.15],[.08,0,-.18]])]}
 b.body.add(ex);b.exhaust=ex;
 {const hp=K.group(K.cyl(.035,.035,.24,SV,0,-.12,0,8),K.cyl(.045,.036,.05,SV,0,-.25,0,8),K.cyl(.032,.032,.01,0x1a1a1e,0,-.276,0,8));hp.position.set(.2,.1,-.06);hp.rotation.set(.35,0,.25);b.body.add(hp);b.hipPipe=hp}
 return g}};
// Riruka: short, pink hair in two long twin tails, a frilly dark gothic dress with a pink bow, a heart motif; she
// shapes a heart with her fingers and a heart-shaped beam fires from it (Dollhouse lets her shut people inside things)
F.riruka={height:1.52,build:K=>{const P=0xf07ab0,P2=0xd85a98;const {g,b}=person(K,{top:0x2a1a2a,pants:0x2a1a2a,shoe:0x2a1a2a,eye:0x9a3a6a,brow:P2,mouth:0xc86a7a});
 b.body.add(K.box(.46,.2,.36,0x2a1a2a,0,-.02,0),K.box(.48,.04,.38,0xf0e0ea,0,-.11,0),K.box(.14,.08,.02,P,0,.58,.118),K.box(.05,.05,.02,0xe83a6a,0,.4,.118));
 b.hair=K.group(crown(K,P));for(let i=0;i<5;i++)b.hair.add(strand(K,P,[[-.12+i*.06,.36,.1],[-.12+i*.06,.26,.155],[-.12+i*.06,.17,.155]],.03,.01));
 for(const sd of [-1,1]){b.hair.add(K.ball(.05,0x2a1a2a,sd*.16,.36,-.04,0));b.hair.add(strand(K,sd<0?P:P2,[[sd*.17,.34,-.05],[sd*.28,.2,-.12],[sd*.3,-.1,-.14],[sd*.28,-.45,-.12]],.07,.02))}b.head.add(b.hair);return g}};
// Yukio: a boy with blond hair in a bob, a smug look, a dark blazer and shorts, his handheld game console in both hands
F.yukio={height:1.36,build:K=>{const {g,b}=person(K,{top:0x2a3a5a,pants:0x2a3a5a,sleeve:0x2a3a5a,shoe:0x3a2a1a,eye:0x3a6a4a,brow:0xd8c070,mouth:0xa86a5a});
 b.body.add(K.box(.12,.3,.012,WHITE,0,.42,.116),K.box(.05,.16,.014,0xc82a3a,0,.42,.12));for(const l of [b.lL,b.lR])l.add(K.box(.18,.2,.2,0x2a3a5a,0,-.08,0));
 b.hair=K.group(crown(K,0xe0c860));for(let i=0;i<8;i++){const x=-.15+i*.043;b.hair.add(strand(K,i%2?0xd0b850:0xe0c860,[[x,.32,.0],[x*1.15,.2,-.08],[x*1.2,.08,-.06]],.05,.02))}for(let i=0;i<5;i++)b.hair.add(strand(K,0xe0c860,[[-.1+i*.05,.36,.1],[-.1+i*.05,.26,.15],[-.1+i*.05,.2,.155]],.03,.012));b.head.add(b.hair);
 const gm=K.group(K.box(.2,.11,.03,0x1a1a20,0,0,0),K.box(.1,.07,.012,0x3aff7a,0,.0,.02),K.box(.03,.03,.012,0xc83a3a,.07,-.01,.02));gm.position.set(0,-.34,.06);gm.rotation.x=-.9;b.aRf.add(gm);b.game=gm;return g}};

// ---------- the inside of Yukio's game ----------
// Yukio's Fullbring builds a world inside his game: a flat dark floor ruled by a glowing green grid to the horizon,
// blocky wireframe towers, floating pixel blocks, a purple-black sky with low cloud bands
G.xcution=K=>{const T=K.T,r=K.rnd;K.floor(.05);K.bg(0x140c1e);K.sun(0xd8c8ff,.8,[-3,7,-4]);K.hemi(0x8a7ab8,0x1a2a22,1.0);
 const far=new T.Mesh(new T.PlaneGeometry(120,120),K.M(0x0c1410));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);
 K.world(K.box(10,.3,15,0x141c18,0,-.15,0));K.world(K.box(9.8,.04,14.8,0x18221c,0,.02,0));
 // the grid: one InstancedMesh of thin glowing bars in both directions, wider on the far plain
 {const n=[];for(let i=-30;i<=30;i++)n.push([i*.8,'x'],[i*.8,'z']);const im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),K.BM(0x2aff6a,.55),n.length),o=new T.Object3D();
  n.forEach(([v,ax],i)=>{if(ax==='x'){o.position.set(v,v>-5&&v<5?.045:-.28,0);o.scale.set(.035,.012,48)}else{o.position.set(0,v>-7.5&&v<7.5?.046:-.28,v);o.scale.set(48,.012,.035)}o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.castShadow=false;K.world(im)}
 // tiles lit up on the ground near the fighters
 {const c=[];for(let i=0;i<26;i++){const x=Math.round((r()-.5)*11)*.8,z=Math.round((r()-.5)*17)*.8;if(Math.abs(x)<5&&Math.abs(z)<7.4)c.push([.76,.014,.76,[0x1e3a28,0x22402c,0x1a3024][i%3],x+.4,.038,z+.4])}K.scatter(c)}
 // wireframe towers on the horizon: dark blocks with glowing green edges, stepped like a pixel city
 const tower=(x,z,w,h,d)=>{K.world(K.box(w,h,d,0x10161a,x,h/2-.3,z));const E=[];for(const sx of [-1,1])for(const sz of [-1,1])E.push([.05,h,.05,0x3aff7a,x+sx*w/2,h/2-.3,z+sz*d/2]);
  for(const sy of [0,1])for(const s of [-1,1]){E.push([w,.05,.05,0x3aff7a,x,sy*h-.3,z+s*d/2]);E.push([.05,.05,d,0x3aff7a,x+s*w/2,sy*h-.3,z])}
  for(let k=1;k<h/.8;k++)E.push([w+.02,.03,.03,0x1a8a44,x,k*.8-.3,z+d/2+.01]);E.forEach(e=>{const m=K.box(e[0],e[1],e[2],e[3],e[4],e[5],e[6]);m.material=K.BM(e[3],.9);m.castShadow=false;K.world(m)})};
 for(let i=0;i<9;i++)tower(-9-r()*7,-12+i*3+r()*1.5,1+r()*1.4,3+r()*6,1+r()*1.4);for(let i=0;i<7;i++)tower(-6+i*2.2+r(),-13-r()*4,1.2+r(),2.5+r()*5,1.2+r());
 // pixel blocks floating in the air (some bob), and a few on the ground
 const blocks=K.group(),B=[];for(let i=0;i<22;i++){const s=.25+r()*.45,m=K.box(s,s,s,[0x2aff6a,0x8a5aff,0x3aa0ff,0xff5ab8][i%4]);m.material=K.BM([0x2aff6a,0x8a5aff,0x3aa0ff,0xff5ab8][i%4],.75);m.castShadow=false;
  const far=r()<.5,x=far?-5-r()*6:(r()-.5)*8,z=far?(r()-.5)*18:-8.5-r()*5,y=2.6+r()*4;m.position.set(x,y,z);blocks.add(m);B.push([m,y,r()*6])}
 K.ambient(blocks,(t)=>{for(const [m,y,ph] of B){m.position.y=y+Math.sin(t*.8+ph)*.25;m.rotation.y=t*.4+ph;m.rotation.x=Math.sin(t*.5+ph)*.3}});
 for(const [x,z,s] of [[-3.8,-3,.5],[-3.4,4.2,.4],[3.7,-4.6,.45],[3.4,3.6,.6],[-4,1,.35]]){K.world(K.box(s,s,s,0x1e2a24,x,s/2,z));const e=K.box(s+.02,.03,s+.02,0x3aff7a,x,s,z);e.material=K.BM(0x3aff7a,.85);e.castShadow=false;K.world(e)}
 // the sky: purple-black with low banks of cloud and a pale pixel sun/moon
 for(const [y,c] of [[14,0x140c1e],[7.5,0x24163a],[3.2,0x3a2448]]){const p=new T.Mesh(new T.PlaneGeometry(120,y<4?4:7),K.BM(c));p.position.set(0,y,-30);K.world(p)}
 {const cl=K.group(),C=[];for(let i=0;i<14;i++){const m=new T.Mesh(new T.BoxGeometry(3+r()*4,.5+r()*.5,1.5),K.BM(i%2?0x4a3460:0x3a2850,.8));m.castShadow=false;cl.add(m);C.push([m,(r()-.5)*60,5+r()*6,-24-r()*4,r()])}
  K.ambient(cl,(t)=>{for(const [m,x,y,z,q] of C){m.position.set(((x+t*.4+60)%60)-30,y,z)}})}
 K.world(K.box(1.6,1.6,.2,0xe8e0ff,-10,12,-28));
 // the grid pulses: scanlines of brighter green run across the floor
 {const sl=K.group(),S=[];for(let i=0;i<3;i++){const m=new T.Mesh(new T.BoxGeometry(10,.012,.06),K.BM(0x8affb0,.45));m.castShadow=false;sl.add(m);S.push([m,i/3])}K.ambient(sl,(t)=>{for(const [m,q] of S){const k=(t*.12+q)%1;m.position.set(0,.05,-7.4+k*14.8);m.material.opacity=.45*Math.sin(k*Math.PI)}})}};

// ---------- moves ----------
// green reiatsu flaring round him: ONE continuous flame-like sheath (a lathe), not stacked shapes, plus rising motes
function greenAura(K,me,t0,dur,peak=1){const o0=me.o;K.at(t0,()=>{const T=K.T;const P=[];for(let i=0;i<=10;i++){const t=i/10;P.push(new T.Vector2(Math.max(.01,.58*Math.sin(Math.PI*Math.pow(t,.6))),t*me.h*1.25))}
  const m=new T.Mesh(new T.LatheGeometry(P,14,0,Math.PI*2),K.BM(GRN,.17));m.material.side=T.DoubleSide;m.material.depthWrite=false;m.castShadow=false;m.position.copy(me.pos);
  K.add(m,(e)=>{if(me.o!==o0)return false;m.position.copy(me.pos);const s=e.t<.2?e.t/.2:e.t>dur-.3?Math.max(0,(dur-e.t)/.3):1;m.scale.set(s*(1+Math.sin(e.t*9)*.06)*peak,.9+s*.15,s*(1+Math.cos(e.t*8)*.06)*peak);m.rotation.y=e.t*2;m.material.opacity=.17*s;
   if(Math.random()<.6){const q=fxBox(K,.05,.18,.05,Math.random()<.5?GRN:GRN2,.85);q.position.copy(me.pos).add(K.V((Math.random()-.5)*.7,Math.random()*me.h,(Math.random()-.5)*.7));K.add(q,(e2)=>{q.position.y+=.025;q.material.opacity=.85*(1-e2.t/.35);return e2.t<.35})}return e.t<dur})})}
// Cross of Scaffold (sparring; anime: in the training fights inside Yukio's game Ginjo spars loose and fast, testing
// Ichigo with quick cuts): a quick step in, a flat backhand slash, then a forehand cut back the other way
MV.ginjo_blade=(K,me,foe)=>{const sp=spotBy(K,me,foe,1.5);dashTo(K,me,sp,.06,.16,1.1);
 S3.sword.cut(K,me,[[0,{h:[.12,-.05,.55],d:[0,.25,1]}],[.22,{h:[-.35,.35,.35],d:[-.85,.3,-.3],twist:-.45,crouch:.12,lean:-.08,lL:-.25,lR:.2,ease:'io'}],[.3,{h:[-.2,.25,.75],d:[-.6,.1,.75],ease:'in'}],[.34,{h:[.3,.2,.9],d:[.85,0,.5],twist:.45,lean:.3,crouch:.22,lL:-.45,lR:.4,ease:'snap'}],[.4,{h:[.6,.2,.4],d:[.9,.1,-.3],twist:.55,ease:'out'}],[.47,{h:[.55,.35,.55],d:[.8,.3,.4],ease:'in'}],[.52,{h:[-.1,.35,.9],d:[-.8,.25,.5],twist:-.3,lean:.25,ease:'snap'}],[.6,{h:[-.45,.25,.45],d:[-.85,.2,-.3],twist:-.4,ease:'out'}],[.8,{h:[-.05,0,.6],d:[-.1,.1,1],twist:0,lean:.05,crouch:.08}],[1.0,{h:[.12,-.05,.55],d:[0,.25,1],twist:0,lean:0,crouch:0,lL:0,lR:0,look:0,aL:-.05,aLz:-.1,aLf:-.2}]],{blend:.08});
 smear(K,me,.23,.38,0xe8f4ff,.12);smear(K,me,.42,.53,0xe8f4ff,.1);
 K.at(.34,()=>{const p=K.chest(foe);K.impact(.07,1.5);K.knock(foe,.35,.05);spray(K,p,0xffffff,1)});K.at(.52,()=>{const p=K.chest(foe).add(K.V(0,.2,0));K.impact(.05,1.2);K.knock(foe,.2,.25);spray(K,p,0xffffff,1)});return .34};
// Cross of Scaffold (the Fullbring in earnest; anime: the broad blade with the gold guard, swung with his green
// reiatsu riding the edge): he plants his feet, draws the sword back two-handed beside his head and drives a straight
// lunge into the enemy, point first, a burst of green out the far side
MV.ginjo_cross=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);const sp=spotBy(K,me,foe,1.85);
 S3.sword.cut(K,me,[[0,{h:[.12,-.05,.55],d:[0,.25,1]}],[.28,{h:[.35,.45,.05],d:[-.1,.1,1],two:1,twist:.55,crouch:.25,lean:-.05,lL:-.4,lR:.3,look:.05,ease:'io'}],[.42,{h:[.36,.46,0],d:[-.1,.12,1],two:1,twist:.6}],[.5,{h:[.2,.3,.6],d:[-.05,.05,1],two:1,ease:'in'}],[.56,{h:[.05,.15,1],d:[0,0,1],two:1,twist:-.15,lean:.5,crouch:.32,lL:-.75,lR:.6,ease:'snap'}],[.62,{h:[.05,.14,1],d:[0,-.02,1],two:1,lean:.55,ease:'out'}],[.95,{h:[.08,.05,.85],d:[0,-.15,1],two:1,lean:.25,crouch:.15}],[1.2,{h:[.12,-.05,.55],d:[0,.25,1],two:0,twist:0,lean:0,crouch:0,lL:0,lR:0,look:0,aL:-.05,aLz:-.1,aLf:-.2}]],{blend:.1});
 K.at(.42,()=>{if(me.o===o0)dashTo(K,me,sp,0,.14,.9)});greenAura(K,me,.1,.6,.8);
 K.at(.56,()=>{const p=K.chest(foe);K.impact(.12,2.2);K.knock(foe,1.1,.2);K.ring(p,GRN,1.2,.25,.6);streaks(K,p,f,10,GRN2);for(let i=0;i<10;i++){const s=fxBox(K,.06,.06,.3,i%2?GRN:GRN2,.9);s.position.copy(p);const v=f.clone().multiplyScalar(4+Math.random()*3).add(K.V((Math.random()-.5)*2,(Math.random()-.3)*2,(Math.random()-.5)*2));s.lookAt(p.clone().add(v));K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.material.opacity=.9*(1-e.t/.3);return e.t<.3})}});
 K.lamp(GRN,(e)=>e.t<1.1&&[K.chest(foe),e.t<.45?0:e.t<.75?.4:Math.max(0,.4-(e.t-.75)*1.4)],.45);return .56};
// Fullbring Pressure (anime: Ginjo lets out his Fullbring's reiatsu, green and heavy, and it presses down on everyone
// around him): he lifts the sword out to the side and the green pressure swells up round him, then rolls out over
// the ground in a wave that shoves the enemy back
MV.ginjo_pressure=(K,me,foe)=>{const o0=me.o;me.flags.hold=K.now()+1.3;
 swing(K,me,[[0,{...G0}],[.3,{aR:-.3,aRz:-1.2,aRf:-.2,sw:-1.3,aL:-.3,aLz:1.0,aLf:-.3,look:.15,lean:-.1,crouch:.1}],[.9,{aR:-.35,aRz:-1.25,aL:-.35,aLz:1.05,look:.1}],[1.25,G0]],{hold:.1,rate:20});
 greenAura(K,me,.15,1.1,1.1);
 K.at(.5,()=>{if(me.o!==o0)return;const c=me.pos.clone().setY(.08);K.flatRing(c,GRN,3.2,.5,.65);K.flatRing(c,GRN2,2.4,.4,.5);K.impact(.08,1.6);K.dust(me.pos,12,.35,0x3a5a44,1.4)});
 K.at(.68,()=>{K.knock(foe,.9,0);K.pose(foe,{crouch:.3,lean:-.2,aR:-.6,aL:-.6},.5)});
 K.lamp(GRN,(e)=>e.t<1.3&&[K.chest(me),e.t<.2?0:e.t<.9?.4:Math.max(0,.4-(e.t-.9)*1.0)],.45);return .68};
// Sparring Guard (anime: Ginjo takes Ichigo's blows on the flat of his blade, braced, sliding back a step): he
// raises the sword crosswise in front of him, the flat facing out, a green sheen spreads over it, and he skids back
MV.ginjo_guard=(K,me)=>{const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+1.0;
 swing(K,me,[[0,{...G0}],[.18,{aR:-1.5,aRz:.75,aRf:-1.2,sw:-1.57,swz:1.5,aL:-1.3,aLz:-.6,aLf:-1.1,crouch:.25,lean:.05,lL:-.3,lR:.25}],[.7,{aR:-1.5,aRz:.75,aRf:-1.2,sw:-1.57,swz:1.5,crouch:.28}],[.95,{...G0,swz:0}]],{hold:.1,rate:30});
 K.at(.2,()=>{if(me.o!==o0)return;const T=K.T,m=new T.Mesh(new T.PlaneGeometry(1.2,.7),K.BM(GRN,.3));m.material.side=T.DoubleSide;m.material.depthWrite=false;m.castShadow=false;const rim=new T.Mesh(new T.RingGeometry(.55,.6,4,1),K.BM(GRN2,.8));rim.rotation.z=Math.PI/4;rim.scale.set(1,.6,1);rim.castShadow=false;
  const g=K.group(m,rim);K.add(g,(e)=>{if(me.o!==o0)return false;g.position.copy(K.chest(me)).addScaledVector(f,.45).add(K.V(0,.1,0));g.lookAt(g.position.clone().add(f));const s=e.t<.1?e.t/.1:e.t>.55?Math.max(0,1-(e.t-.55)/.15):1;g.scale.setScalar(s);return e.t<.7})});
 K.at(.32,()=>{K.impact(.05,1.2);K.ring(K.chest(me).addScaledVector(f,.5),0xffffff,.6,.15,.6);spray(K,K.chest(me).addScaledVector(f,.5),0xffffff,1);
  const a=me.pos.clone(),b=a.clone().addScaledVector(f,-.4);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.2);me.pos.lerpVectors(a,b,ease(k));return k<1});K.dust(me.pos,6,.25,0x3a5a44,.6)});return 0};
// Stolen Getsuga (anime: having taken Ichigo's power, Ginjo fires Ichigo's own Getsuga Tensho back at him, the
// crescent pale violet-white): he drags the sword low behind him, then sweeps it up from the ground in a rising cut
// and a violet-white crescent leaves the blade and tears into the enemy
MV.ginjo_counter=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);
 S3.sword.cut(K,me,[[0,{h:[.12,-.05,.55],d:[0,.25,1]}],[.3,{h:[.45,-.4,-.25],d:[.3,-.6,-.75],twist:.75,crouch:.35,lean:.25,aL:-.4,aLz:.4,lL:-.4,lR:.3,look:-.1,ease:'io'}],[.42,{h:[.46,-.42,-.28],d:[.3,-.6,-.75],twist:.8}],[.5,{h:[.3,-.2,.6],d:[.2,-.5,.85],ease:'in'}],[.56,{h:[.1,.6,.6],d:[0,.9,.45],twist:-.55,crouch:.05,lean:-.15,aL:-.6,aLz:.6,lL:-.6,lR:.5,look:.1,ease:'snap'}],[.64,{h:[.08,.8,.25],d:[0,.95,-.25],twist:-.65,ease:'out'}],[.95,{h:[.1,.3,.5],d:[0,.5,.85],twist:-.2,lean:0}],[1.25,{h:[.12,-.05,.55],d:[0,.25,1],twist:0,lean:0,crouch:0,lL:0,lR:0,look:0,aL:-.05,aLz:-.1,aLf:-.2}]],{blend:.1});
 reiatsu(K,me,.15,.45,0x5a3a8a,0xe8e0ff,.6);smear(K,me,.44,.62,0xd8c8ff,.14);
 K.at(.58,()=>{if(me.o!==o0)return;const a=me.pos.clone().addScaledVector(f,.6).setY(.6);getsuga(K,a,K.chest(foe),{R:1.0,tilt:-1.1,col:0x7a5ab8,rim:0xf4f0ff,th:.3});gouge(K,a,foe.pos.clone().addScaledVector(f,1),0x2a1a3a)});
 K.at(.78,()=>{const p=K.chest(foe);K.impact(.14,2.4);K.knock(foe,1.3,.5);K.ring(p,0xe0d8ff,1.3,.3,.6);K.dust(foe.pos,10,.35,0x5a4a6a,1.1)});
 K.lamp(0x9a7aff,(e)=>e.t<1.3&&[K.chest(me).lerp(K.chest(foe),Math.min(1,Math.max(0,(e.t-.58)/.2))),e.t<.5?0:e.t<.95?.45:Math.max(0,.45-(e.t-.95)*1.3)],.5);return .78};
// Final Fullbring Armor (anime: with the power he took from Ichigo, Ginjo's Fullbring completes: white bone armour
// closes over his body, ribs across his chest, his sword grows): he holds the cross pommel up before his face, green
// light pours out of it and wraps him from the feet up, and he stands in the white armour (stays for the fight)
MV.ginjo_armor=(K,me)=>{const o0=me.o,first=me.fig==='ginjo';me.flags.hold=K.now()+1.5;
 swing(K,me,[[0,{...G0}],[.3,{aR:-2.1,aRz:.3,aRf:-1.6,sw:-2.6,look:.05,aL:-.3,aLz:.3}],[.85,{aR:-2.1,aRz:.3,aRf:-1.6,sw:-2.6}],[1.2,{...G0,aR:-.6,aRz:-.4,lean:-.05,look:.1}]],{hold:.1,rate:22,release:false});
 greenAura(K,me,.2,1.2,1.15);
 for(let i=0;i<16;i++)K.at(.3+i*.03,()=>{if(me.o!==o0)return;const y=i/16*me.h,a=i*1.3;const s=fxBox(K,.07,.07,.3,i%2?0xf2eee4:GRN2,.9);const p=me.pos.clone().add(K.V(Math.cos(a)*.6,y,Math.sin(a)*.6));s.position.copy(p);const to=me.pos.clone().add(K.V(0,y,0));s.lookAt(to);
  K.add(s,(e)=>{const k=clamp01(e.t/.25);s.position.lerpVectors(p,to,k*.7);s.material.opacity=.9*(1-k);return k<1})});
 K.at(.85,()=>{if(first)K.setFig(me,'ginjo_final');K.impact(.08,1.8);K.ring(K.chest(me),GRN2,1.2,.3,.6);K.flatRing(me.pos.clone().setY(.1),GRN,1.6,.35,.55)});
 K.lamp(GRN,(e)=>e.t<1.5&&[K.chest(me),e.t<.3?0:e.t<1.1?.45:Math.max(0,.45-(e.t-1.1)*1.2)],.5);return 0};
// mid-fight (story, half health): the Stolen Bankai. His reiatsu blackens, his hair goes white, the fur mantle and the
// bone lines appear and the long thin blade is in his hand
S3.hooks=S3.hooks||{};S3.hooks.ginjo_bankai=(K,me)=>{if(me.fig==='ginjo_bankai')return;const o0=me.o;me.flags.hold=K.now()+1.4;K.pose(me,{crouch:.25,look:-.2,aR:-.4,aL:-.4,aRz:-.4,aLz:.4},1.0);
 reiatsu(K,me,0,.9,0x1a0a10,0xe8e0d0,1);K.at(.15,()=>K.aura(me,.9,1.1,0x1a1014,0x8a3a2a));
 K.at(.7,()=>{K.setFig(me,'ginjo_bankai');K.impact(.1,2);K.flatRing(me.pos.clone().setY(.1),0xe8e0d0,2,.4,.6);K.dust(me.pos,14,.4,0x3a2a2a,1.4);K.pose(me,{aR:-1.2,aRz:-.3,aRf:-.3,sw:-.1,look:.1},.6)});
 K.lamp(0x8a3a2a,(e)=>e.t<1.4&&[K.chest(me),e.t<.3?0:e.t<1?.45:Math.max(0,.45-(e.t-1)*1.2)],.45)};

// Xcution friends: stand at +x of Ginjo, walk in along the fight axis
const FR=(K,me,dx=1.2,df=0)=>me.pos.clone().add(K.V(dx,0,0)).addScaledVector(fwd(K,me),df);
// Tsukishima's bookmark blade: draw it from the book (the bookmark lengthens into a curved blade)
function drawMark(K,n,t){K.at(t,()=>{const bm=n.b.blade;if(!bm)return;bm.visible=true;bm.scale.set(1,.05,1);K.add(K.group(),(e)=>{if(!n.o.parent)return false;bm.scale.y=Math.min(1,.05+e.t/.18);return e.t<.2})})}
// Book of the End (Ginjo's card; anime: Tsukishima's Fullbring - he pulls the bookmark from his book and it becomes a
// blade; whoever it cuts has Tsukishima written into their past): Tsukishima walks in reading, draws the bookmark,
// steps through the enemy with one clean cut and is past them, turning a page; cream pages flutter up off the enemy
MV.tsukishima_book=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,1.6,-1.4),spot=spotBy(K,me,foe,1.4,.5),past=foe.pos.clone().addScaledVector(f,1.1).add(K.V(.5,0,0));const n=spawn(K,'tsukishima',ent,K.toward(me));n.rate=22;n.full=true;enterRun(K,n,ent,spot,0,.5);
 K.at(.5,()=>{face(n,foe.pos);n.pose={aL:-1.2,aLz:.2,aLf:-1.3,look:-.15}});drawMark(K,n,.62);
 K.at(.8,()=>{n.pose={aL:-.9,aLz:.2,aLf:-1.2,aR:-1.5,aRz:.6,aRf:-.6,twist:-.5,lean:.3,crouch:.2};const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.16);n.o.position.lerpVectors(a,past,ease(k));return k<1});
  for(let j=0;j<5;j++){const s=fxBox(K,.04,.04,.5,0xf0e8d0,.7);s.position.copy(a).lerp(past,j/5).setY(.7+j*.1);s.lookAt(past.clone().setY(s.position.y));K.add(s,(e)=>{s.material.opacity=.7*(1-e.t/.25);return e.t<.25})}});
 K.at(.9,()=>{n.pose={aL:-1.2,aLz:.2,aLf:-1.3,aR:-1.0,aRz:-.6,aRf:-.4,twist:.3,lean:.1};const p=K.chest(foe);K.impact(.1,1.8);K.knock(foe,.4,.1);const m=fxBox(K,1.4,.05,.05,0xf4ecd8,.95);m.position.copy(p);m.rotation.set(0,Math.atan2(f.x,f.z)+Math.PI/2,.5);K.add(m,(e)=>{m.scale.x=1+e.t;m.material.opacity=.95*(1-e.t/.3);return e.t<.3});
  for(let i=0;i<12;i++){const s=fxBox(K,.12,.16,.01,i%3?0xf4ecd8:0xe0d4b4,.95);s.position.copy(p).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.6,(Math.random()-.5)*.4));const v=K.V((Math.random()-.5)*1.4,.8+Math.random(),(Math.random()-.5)*1.4);K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);v.multiplyScalar(.96);s.rotation.x+=dt*6;s.rotation.z+=dt*4;s.material.opacity=.95*(1-e.t/.9);return e.t<.9})}});
 K.at(1.5,()=>{if(n.b.blade)n.b.blade.visible=false;n.pose={...REST};S3.ex(K,n,me,0,'shunpo',{col:0xd8f0d8,d:.2})});return .9};
// Book of the End (Xcution's card; it rewrites one of your items out of the fight): Tsukishima stands back, opens the
// book and slips the bookmark between its pages; a ring of cream pages wheels round the enemy, tightening, then
// snaps shut on them
MV.xc_book=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,1.8,-1.6),spot=FR(K,me,1.2,-.6);const n=spawn(K,'tsukishima',ent,K.toward(me));n.rate=18;n.full=true;enterRun(K,n,ent,spot,0,.45);
 K.at(.45,()=>{face(n,foe.pos);n.pose={aL:-1.3,aLz:.1,aLf:-1.2,aR:-1.1,aRz:-.4,aRf:-1.2,look:-.2}});
 K.at(.6,()=>{n.pose={aL:-1.3,aLz:.1,aLf:-1.2,aR:-1.25,aRz:-.15,aRf:-1.3,look:-.2};K.ring(K.hand(n,'aL'),0xf4ecd8,.4,.2,.6)});
 const P=[];K.at(.7,()=>{const c=K.chest(foe);for(let i=0;i<16;i++){const s=fxBox(K,.16,.22,.012,i%3?0xf4ecd8:0xe0d4b4,.95);P.push(s);const ph=i/16*Math.PI*2;K.add(s,(e)=>{const rr=1.3-Math.min(1,e.t/.7)*1.0;const a=ph+e.t*5;s.position.set(c.x+Math.cos(a)*rr,c.y+Math.sin(e.t*4+i)*.25,c.z+Math.sin(a)*rr);s.lookAt(c);s.material.opacity=e.t>.8?Math.max(0,.95*(1-(e.t-.8)/.15)):.95;return e.t<.95})}});
 K.at(1.6,()=>{const c=K.chest(foe);K.impact(.08,1.4);K.ring(c,0xf4ecd8,1,.25,.6);K.pose(foe,{crouch:.2,lean:.2},.5)});
 K.lamp(0xf0e0b0,(e)=>e.t<1.9&&[K.chest(foe),e.t<.7?0:e.t<1.6?.3:Math.max(0,.3-(e.t-1.6)*1.0)],.35);
 K.at(1.95,()=>{n.pose={...REST};S3.ex(K,n,me,0,'shunpo',{pre:'nod',col:0xd8f0d8,d:.2})});return 1.6};
// Dirty Boots (anime, Jackie vs Renji: the exhaust pipes on her shoulder blast out black sludge that coats her whole
// body; the dirtier she is the harder she hits; she stamps the ground so the rock around her cracks and topples, then
// throws a huge kick). Jackie runs in, plants herself, the pipes spew sludge that rains down and blackens her from the
// boots up, she lifts her knee and stamps (cracks, rock chunks, dust), then chambers and drives a high front kick into
// the enemy, leaning back with her arms out for balance (hips square, no spin), sets her foot down and runs off
MV.xc_boots=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,1.6,-1.6),spot=spotBy(K,me,foe,1.15,.3);const n=spawn(K,'jackie',ent,K.toward(me));n.rate=24;n.full=true;enterRun(K,n,ent,spot,0,.45);
 const SLD=0x17120f,SLD2=0x2a2018,tips=()=>(n.b&&n.b.pipeTips||[]).map(m=>{n.o.updateMatrixWorld(true);return m.getWorldPosition(K.V())});
 const coat=k=>n.o.traverse(m=>{if(m.isMesh&&m.userData.sl&&m.userData.sl<=k&&!m.userData.slDone){m.userData.slDone=1;m.material=K.M(m.userData.sl===1?SLD:m.userData.sl===2?0x1c1611:0x211a14)}});
 K.at(.46,()=>{face(n,foe.pos);swing(K,n,[[0,{...REST}],[.12,{crouch:.12,aR:-.25,aRz:-.35,aL:-.25,aLz:.35,look:.15}],[.5,{crouch:.14,aR:-.3,aRz:-.4,aL:-.3,aLz:.4,look:.25}]],{hold:.1,rate:26,release:false})});
 // the sludge: thick black gobs blast up out of both pipe tips with dark fumes, arc over and rain down onto her
 K.at(.5,()=>{const T=tips();if(!T.length)return;for(let i=0;i<26;i++){const p0=T[i%T.length];const s=fxBox(K,.11,.1,.11,SLD,1);s.material=K.M(i%3?SLD2:0x46382a);if(i%2){const hl=K.box(.04,.03,.04,0x8a7a68,.03,.04,.03);hl.castShadow=false;s.add(hl)}s.position.copy(p0);const dl=i*.008;
   const land=n.o.position.clone().add(K.V((Math.random()-.5)*.35,.15+Math.random()*1.25,(Math.random()-.5)*.3));const up=1.6+Math.random()*1.4,T1=.5+Math.random()*.15;
   const v=land.clone().sub(p0).multiplyScalar(1/T1);v.y=(land.y-p0.y+4.9*T1*T1)/T1+up*.15;s.visible=false;
   K.add(s,(e,dt)=>{if(e.t<dl)return true;s.visible=true;const t=e.t-dl;if(t<T1){v.y-=9.8*dt;s.position.addScaledVector(v,dt);s.rotation.x+=dt*6}else{s.position.y-=dt*.25;s.scale.setScalar(Math.max(.01,1-(t-T1)/.25))}return t<T1+.25})}
  for(let j=0;j<8;j++){const p0=T[j%T.length];const pf=K.ball(.08,0x2a2622);pf.material=K.BM(0x2a2622,.7);pf.castShadow=false;pf.position.copy(p0);K.add(pf,(e)=>{const t=e.t-j*.04;if(t<0){pf.visible=false;return true}pf.visible=true;pf.position.y=p0.y+t*.9;pf.scale.setScalar(1+t*4);pf.material.opacity=Math.max(0,.65*(1-t/.6));return t<.6})}});
 K.at(.76,()=>coat(1));K.at(.86,()=>coat(2));K.at(.96,()=>coat(3));
 // drips running off her while she moves
 K.at(1.0,()=>{for(let i=0;i<10;i++){const s=fxBox(K,.04,.07,.04,SLD,1);s.material=K.M(SLD);const off=K.V((Math.random()-.5)*.36,.25+Math.random()*1.0,(Math.random()-.5)*.26),dl=i*.11;s.visible=false;
   K.add(s,(e,dt)=>{if(e.t<dl)return true;if(!s.visible){s.visible=true;s.position.copy(n.o.position).add(off)}s.position.y-=dt*(1.2+(e.t-dl)*6);return s.position.y>.04&&e.t-dl<.8})}});
 // the stamp: knee up, then down hard - cracks run out from the boot, rock chunks and dust jump up, a dark stain
 K.at(1.05,()=>swing(K,n,[[0,{crouch:.14,aR:-.3,aRz:-.4,aL:-.3,aLz:.4,lR:0,lRk:0,lean:0}],[.16,{lR:-1.15,lRk:1.35,crouch:.06,aR:-.55,aRz:-.55,aL:-.55,aLz:.55,lean:.05},'out'],[.22,{lR:-1.2,lRk:1.4}],[.3,{lR:-.05,lRk:.05,crouch:.24,lean:.12,aR:-.2,aRz:-.7,aL:-.2,aLz:.7},'in'],[.42,{lR:0,lRk:0,crouch:.2}]],{hold:.05,rate:30,release:false}));
 K.at(1.35,()=>{const c=n.o.position.clone().setY(.03);K.impact(.05,1.2);K.dust(c,5,.11,0x5a4c3e,.8);K.scorch(c,.75,0x14100c,.55,4);
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2+Math.random()*.4,L=.7+Math.random()*.6;const cr=fxBox(K,L,.012,.05,0x0e0c0a,1);cr.material=K.M(0x0e0c0a);cr.castShadow=false;cr.rotation.y=-a;cr.position.copy(c).add(K.V(Math.cos(a)*L/2,.02,Math.sin(a)*L/2));cr.scale.x=.01;
   K.add(cr,(e)=>{cr.scale.x=Math.min(1,e.t/.12);if(e.t>1.4)cr.scale.y=cr.scale.z=Math.max(.01,1-(e.t-1.4)/.4);return e.t<1.8})}
  for(let i=0;i<8;i++){const sz=.045+Math.random()*.05;const r=K.ball(sz,i%2?0x4a3e34:0x5e5044);r.position.copy(c).add(K.V((Math.random()-.5)*.9,.05,(Math.random()-.5)*.9));const v=K.V((Math.random()-.5)*2.0,1.8+Math.random()*1.8,(Math.random()-.5)*2.0);
   K.add(r,(e,dt)=>{v.y-=9.8*dt;r.position.addScaledVector(v,dt);r.rotation.x+=dt*5;r.rotation.z+=dt*4;if(r.position.y<sz){r.position.y=sz;v.multiplyScalar(.3);v.y=Math.abs(v.y)*.3}if(e.t>.6)r.scale.setScalar(Math.max(.01,1-(e.t-.6)/.25));return e.t<.85})}});
 // the kick: knee chambered high, then the leg drives out level with the enemy's chest; she leans back, arms out
 K.at(1.5,()=>{face(n,foe.pos);swing(K,n,[[0,{lR:0,lRk:0,crouch:.2,lean:.12,aR:-.2,aRz:-.7,aL:-.2,aLz:.7}],[.16,{lR:-1.55,lRk:1.75,crouch:.08,lean:-.08,twist:.1,aR:-.7,aRz:-.4,aRf:-1.0,aL:-.7,aLz:.4,aLf:-1.0},'out'],
   [.26,{lR:-1.9,lRk:.05,lean:-.32,twist:.15,crouch:.1,aR:-.35,aRz:-.85,aRf:-.3,aL:-.6,aLz:.75,aLf:-.4},'in'],[.36,{lR:-1.88,lRk:.05,lean:-.34}],[.52,{lR:-1.0,lRk:1.2,lean:-.1,twist:.05,crouch:.12}],[.72,{lR:0,lRk:0,lean:0,twist:0,crouch:.1,aR:-.2,aRz:-.3,aRf:0,aL:-.2,aLz:.3,aLf:0}]],{hold:.08,rate:32})});
 K.at(1.76,()=>{const p=K.chest(foe);K.impact(.12,2.2);K.knock(foe,1.2,.3);K.ring(p,0xd8c8a8,1.2,.25,.6);spray(K,p,SLD2,1.1);spray(K,p,0x4a3828,.8);streaks(K,p,f,8,0xe8d8b8)});
 // she runs off away from the enemy and out to her own side of the fight line, never back through the hero
 K.at(2.3,()=>{n.pose={...REST};const p=n.o.position.clone().setY(0),ax=me.pos.clone().sub(foe.pos).setY(0).normalize(),rel=p.clone().sub(foe.pos.clone().setY(0));const side=rel.clone().addScaledVector(ax,-rel.dot(ax));if(side.lengthSq()<1e-4)side.set(ax.z,0,-ax.x);side.normalize();
  S3.ex(K,n,me,0,'run',{speed:13,lean:.5,dir:ax.multiplyScalar(.55).addScaledVector(side,.85)})});return 1.76};
// Dollhouse (anime: Riruka makes a heart with her hands and a heart-shaped beam fires from it; whoever it hits is
// shrunk and shut inside an object she loves - a dollhouse): Riruka skips in, makes the heart, a pink heart beam
// strikes the enemy and a pink dollhouse drops over them, holds, then lifts away
MV.xc_dollhouse=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,1.6,-1.4),spot=FR(K,me,1.1,-.4);const n=spawn(K,'riruka',ent,K.toward(me));n.rate=22;n.full=true;enterRun(K,n,ent,spot,0,.4);
 K.at(.42,()=>{face(n,foe.pos);n.pose={aR:-1.6,aRz:.35,aRf:-.5,aL:-1.6,aLz:-.35,aLf:-.5,look:.05}});
 const heart=(s,col,op)=>{const T=K.T,sh=new T.Shape();sh.moveTo(0,-.5);sh.bezierCurveTo(.6,0,.5,.55,0,.25);sh.bezierCurveTo(-.5,.55,-.6,0,0,-.5);const m=new T.Mesh(new T.ShapeGeometry(sh),K.BM(col,op));m.material.side=T.DoubleSide;m.castShadow=false;m.scale.setScalar(s);return m};
 K.at(.6,()=>{const a=K.hand(n,'aR').lerp(K.hand(n,'aL'),.5).addScaledVector(f,.15),b=K.chest(foe);const h=heart(.3,0xff6ab0,.95);h.position.copy(a);K.add(h,(e)=>{const k=clamp01(e.t/.25);h.position.lerpVectors(a,b,k);h.lookAt(h.position.clone().add(b.clone().sub(a)));h.scale.setScalar(.3+k*.5);h.material.opacity=k>=1?0:.95;return k<1});
  for(let j=0;j<6;j++){const t=heart(.12,0xffb8d8,.8);t.position.copy(a).lerp(b,j/6);t.lookAt(b);K.add(t,(e)=>{t.material.opacity=.8*(1-e.t/.4);return e.t<.4})}});
 K.at(.85,()=>{K.impact(.06,1.2);const c=foe.pos.clone();const H=foe.h*1.15,W=1.1;const house=K.group();
  for(const [w,h,d,x,y,z,col] of [[W,H,.05,0,H/2,W/2,0xf4b8d0],[W,H,.05,0,H/2,-W/2,0xf4b8d0],[.05,H,W,W/2,H/2,0,0xf0a8c4],[.05,H,W,-W/2,H/2,0,0xf0a8c4]]){const m=K.box(w,h,d,col,x,y,z);m.castShadow=false;house.add(m)}
  for(const sd of [-1,1]){const r=K.box(W*.75,.06,W+.15,0xd84a7a,sd*W*.27,H+W*.26,0);r.rotation.z=-sd*.78;r.castShadow=false;house.add(r)}
  for(const [x,y] of [[-.22,H*.65],[.22,H*.65],[-.22,H*.3]])house.add(K.box(.2,.2,.02,0xfff4c8,x,y,W/2+.03));house.add(K.box(.22,.38,.02,0x9a4a3a,.22,.19,W/2+.03),K.box(.1,.08,.022,0xff6ab0,0,H*.88,W/2+.035));
  house.children.forEach(m=>{if(m.isMesh)m.material=K.M(m.material.color.getHex())});house.position.copy(c).setY(4);house.rotation.y=Math.atan2(f.x,f.z);
  K.add(house,(e)=>{house.position.copy(foe.pos);const k=clamp01(e.t/.2);house.position.y=e.t<.9?(1-ease(k))*4:(ease(clamp01((e.t-.9)/.3)))*4;if(e.t>.2&&e.t<.24)K.impact(.05,1.2),K.dust(foe.pos,8,.3,0xe8b8c8,1);return e.t<1.25})});
 K.lamp(0xff7ab8,(e)=>e.t<1.8&&[K.chest(foe),e.t<.6?0:e.t<1.6?.3:Math.max(0,.3-(e.t-1.6)*1.4)],.35);
 K.at(1.9,()=>{n.pose={...REST};S3.ex(K,n,me,0,'walk',{pre:'hips',speed:3.4})});return .85};
// Invaders Must Die (anime: Yukio's Fullbring - his game console builds a world and he plays god in it, raising walls
// of data and sending pixel monsters): Yukio taps away at his console, a cube of green grid walls builds itself round
// the Xcution side block by block, little pixel invaders hovering at its corners
MV.xc_invaders=(K,me)=>{const f=fwd(K,me),ent=FR(K,me,2.0,-1.8),spot=FR(K,me,1.75,-1.2);const n=spawn(K,'yukio',ent,K.toward(me));n.rate=22;n.full=true;enterRun(K,n,ent,spot,0,.4);
 K.at(.42,()=>{face(n,me.pos);n.pose={aR:-1.1,aRz:-.3,aRf:-1.2,aL:-1.1,aLz:.3,aLf:-1.2,look:-.3}});
 K.at(.5,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.pose.aRf=-1.2+Math.sin(e.t*30)*.08;n.pose.aLf=-1.2+Math.cos(e.t*26)*.08;return e.t<1.2}));
 const T=K.T,cube=K.group();const S=1.3,Hc=me.h*1.15;const bars=[];
 const bar=(w,h,d,x,y,z)=>{const v=K.box(w,h,d,GRN,x,y,z);v.material=K.BM(GRN,.85);v.castShadow=false;cube.add(v);bars.push(v)};
 // the grid walls build up: a ring of bars at each level, then the posts along every side
 for(let i=0;i<=4;i++){const y=i/4*Hc;bar(2*S,.035,.035,0,y,S);bar(2*S,.035,.035,0,y,-S);bar(.035,.035,2*S,S,y,0);bar(.035,.035,2*S,-S,y,0)}
 for(let i=0;i<=4;i++){const u=(i/4*2-1)*S;bar(.035,Hc,.035,u,Hc/2,S);bar(.035,Hc,.035,u,Hc/2,-S);if(i>0&&i<4){bar(.035,Hc,.035,S,Hc/2,u);bar(.035,Hc,.035,-S,Hc/2,u)}}
 const walls=[];for(const [x,z,ry] of [[0,S,0],[0,-S,0],[S,0,Math.PI/2],[-S,0,Math.PI/2]]){const w=new T.Mesh(new T.PlaneGeometry(2*S,Hc),K.BM(0x2aff6a,.12));w.material.side=T.DoubleSide;w.material.depthWrite=false;w.castShadow=false;w.position.set(x,Hc/2,z);w.rotation.y=ry;cube.add(w);walls.push(w)}
 const inv=[];for(const [x,z] of [[S,S],[-S,S],[S,-S],[-S,-S]]){const g=K.group();const P=[[0,2],[1,1],[2,0],[3,0],[4,1],[5,2],[1,2],[2,2],[3,2],[4,2],[1,3],[4,3],[0,4],[5,4],[2,3],[3,3]];P.forEach(([a,c])=>{const b=K.box(.06,.06,.06,0xff5ab8,(a-2.5)*.06,(2-c)*.06,0);b.material=K.BM(0xff5ab8,1);b.castShadow=false;g.add(b)});g.position.set(x,Hc+.25,z);cube.add(g);inv.push(g)}
 cube.visible=false;
 K.at(.6,()=>{cube.visible=true;bars.forEach(b=>b.visible=false);walls.forEach(w=>w.visible=false);inv.forEach(g=>g.visible=false);K.add(cube,(e)=>{cube.position.copy(me.pos);const k=clamp01(e.t/.6);
   bars.forEach((b,i)=>b.visible=i/bars.length<k);walls.forEach(w=>{w.visible=k>=1;w.material.opacity=.12+Math.sin(e.t*6)*.04});inv.forEach((g,i)=>{g.visible=k>=1;g.position.y=Hc+.25+Math.sin(e.t*4+i)*.08;g.rotation.y=Math.atan2(K.s.cam.position.x-me.pos.x,K.s.cam.position.z-me.pos.z)});
   const out=e.t>1.4?clamp01((e.t-1.4)/.3):0;cube.scale.setScalar(1+out*.15);bars.forEach(b=>b.material.opacity=.85*(1-out));walls.forEach(w=>w.material.opacity*=1-out);return e.t<1.7})});
 K.at(1.2,()=>K.flatRing(me.pos.clone().setY(.08),GRN,1.8,.3,.5));
 K.lamp(GRN,(e)=>e.t<2.2&&[K.chest(me),e.t<.6?0:e.t<1.8?.3:Math.max(0,.3-(e.t-1.8)*.8)],.35);
 K.at(2.1,()=>{n.pose={...REST};S3.ex(K,n,me,0,'walk',{speed:2.4,legs:.5})});return 0};

Object.assign(S3.meta,{ginjo_blade:{d:.32,len:1.0},ginjo_cross:{d:.56,len:1.2},ginjo_pressure:{d:.68,len:1.3},ginjo_guard:{k:'quick',d:0,len:.9},ginjo_counter:{k:'big',d:.78,len:1.3},ginjo_armor:{k:'big',d:0,len:1.5},
 tsukishima_book:{d:.9,len:2.1},xc_book:{d:1.6,len:2.4},xc_boots:{d:1.76,len:2.7},xc_dollhouse:{d:.85,len:2.3},xc_invaders:{d:0,len:2.5}});
// win pose: Ginjo rests the sword back on his shoulder and grins, the other hand in his pocket
S3.wins=S3.wins||{};S3.wins.ginjo=(K,me)=>{K.pose(me,{aR:-.3,aRz:-.3,aRf:-2.2,sw:-1.9,aL:.15,aLz:.12,aLf:-.5,look:.15,lean:-.08,twist:.2})};
S3.gin={ginBuild,scaffold,greenAura};
})();
