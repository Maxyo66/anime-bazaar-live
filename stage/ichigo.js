// Ichigo Kurosaki on the pixel stage (Bleach): his figure and its forms, the friends who come in for their cards
// (Rukia, Orihime, Chad, Uryu, Renji, Byakuya, Kenpachi, Yoruichi, Ikkaku, Kon, Urahara), and one staged move per
// card, each checked against its card's anime frame.
// Look (anime): tall, spiky orange hair, brown eyes, a permanent scowl; the black shihakusho of a Soul Reaper (black
// kosode with the white under-collar showing in a V, white sash, wide black hakama, white tabi and straw sandals), and
// Zangetsu in Shikai: a huge cleaver-shaped blade with no guard, its long tang wrapped in white cloth that trails
// from the pommel. Forms: Bankai (Tensa Zangetsu: a long black coat with a red lining over the uniform, a slim black
// daito with a short broken chain at the pommel), the Hollow mask (white, red stripes over the left side, yellow eyes
// on black), Complete Fullbring (white armour striped in black), the Final Getsuga form (Mugetsu: waist-long black
// hair, black bindings round his arms and chest) and the Vasto Lorde Hollow (white body, two horns, long orange mane).
// Getsuga Tensho is a crescent of black reiatsu edged in red. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.nar||!S3.ed||!S3.fr||!S3.dk)return;const F=S3.figs,MV=S3.moves;
const {spike,lerp,clamp01,ease}=S3.fx;const {swing,spray,bolt,spawn,enterRun,bye,face,fxBox}=S3.tj;const {shinobi,faceOn}=S3.nar;const {zap,fwd}=S3.ed;const {strand}=S3.fr;const {dashTo,windCone,streaks,punchKeys,REST}=S3.dk;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const SKIN=0xf2d2b4,BLK=0x17171d,BLK2=0x26262e,WHITE=0xf2f2ec,OR=0xf0862a,OR2=0xd86a18,RED=0xc0282a,SILV=0xd4d8e0,SILV2=0x9aa0ac,STRAW=0xc8a86a;
const GT=0x120a10,GT2=0xd0202a; // Getsuga: black body, red rim

// ---------- Ichigo ----------
// Zangetsu in Shikai (anime): a huge cleaver nearly as tall as he is, no guard at all; the long tang is wrapped in white
// cloth and a long strip of that cloth trails from the pommel. The blade is broad and flat with a straight spine and a
// straight edge, and its end is cut off at a slant from the spine down to the edge's point. The blade's WIDTH runs
// along the grip's local z, so the cutting edge (+z) leads every swing instead of the flat (the flat faces sideways).
function zangetsu(K){const g=K.group();g.position.y=-.38;const s=K.group();g.add(s);
 s.add(K.box(.052,.36,.06,WHITE,0,.05,0));for(let i=0;i<6;i++){const w=K.box(.06,.02,.068,0xdcdcd4,0,-.09+i*.055,0);w.rotation.y=i%2?.5:-.5;s.add(w)}
 const bl=K.group();bl.position.y=-.14;s.add(bl);const L=1.36,W=.26;
 // the flat in two tones, darker toward the spine like the anime's shading, and the bright edge bevel along +z
 bl.add(K.box(.03,L,W*.62,SILV,0,-L/2,-W*.19),K.box(.032,L-.02,W*.3,0xe6eaf2,0,-L/2+.01,W*.27),K.box(.036,L-.06,.03,0xfafcff,0,-L/2+.03,W/2-.012),K.box(.034,L,.035,SILV2,0,-L/2,-W/2+.015));
 // the slanted end: a wedge from the spine corner down to the point at the edge
 {const t=K.box(.031,.2,W*.75,SILV,0,-L-.02,-W*.05);t.rotation.x=-.75;bl.add(t);const t2=K.box(.033,.16,.03,0xfafcff,0,-L-.05,W/2-.05);t2.rotation.x=-.3;bl.add(t2)}
 // the tang rides into the blade's top corner, the wrapping cloth's long tail trailing from the pommel
 const cl=K.group();cl.position.y=.22;s.add(cl);cl.add(strand(K,WHITE,[[0,0,0],[.01,.16,-.05],[.03,.34,-.12],[.04,.52,-.2],[.05,.68,-.26]],.03,.016));S3.sword.hang(cl);
 g.userData={s,blade:bl,len:L,cloth:cl};return g}
// Tensa Zangetsu (anime): a slim black daito, black from guard to tip with a faint pale edge line, a plain dark guard
// (kept plain: no symbol), a black grip with white diamond wrapping, and a short broken chain hanging from the pommel
function tensa(K,o={}){const g=K.group();g.position.y=-.38;const s=K.group();g.add(s);const BL=o.col||0x101016;
 s.add(K.box(.048,.28,.05,0x16161c,0,.04,0));for(let i=0;i<4;i++){const d=K.box(.03,.03,.054,0xe8e8e8,0,-.06+i*.06,0);d.rotation.x=.78;s.add(d)}
 s.add(K.box(.1,.03,.16,0x0c0c10,0,-.115,0),K.box(.11,.012,.17,0x3a3a44,0,-.1,0));
 {const cg=K.group();cg.position.y=.19;s.add(cg);for(let i=0;i<5;i++){const l=K.box(.026,.06,.026,0x5a5a64,0,.02+i*.055,0);l.rotation.y=i%2?Math.PI/2:0;cg.add(l)}S3.sword.hang(cg)}
 const bl=K.group();bl.position.y=-.13;s.add(bl);const L=o.len||1.08;
 bl.add(K.box(.024,L,.07,BL,0,-L/2,0),K.box(.026,L-.06,.016,o.edge||0x8a8a9a,0,-L/2-.01,.032));
 {const t=K.box(.023,.12,.07,BL,0,-L-.03,-.015);t.rotation.x=-.5;bl.add(t)}
 g.userData={s,blade:bl,len:L};return g}
// the Complete Fullbring sword (anime, vs Ginjo): the Substitute badge becomes the hilt - a big pale square guard
// block with the skull crest on it - and from it a black machete-like blade, wider toward the end, with a white edge
function fbSword(K){const g=K.group();g.position.y=-.38;const s=K.group();g.add(s);
 s.add(K.box(.05,.24,.055,0xe8e4da,0,.05,0),K.box(.06,.04,.065,0x2a2a30,0,.17,0));
 s.add(K.box(.11,.15,.2,0xcfc6b0,0,-.14,0),K.box(.115,.02,.205,0x8a8070,0,-.07,0));for(const sd of [-1,1])s.add(K.box(.02,.05,.07,0x1a1a1a,sd*.056,-.13,0),K.box(.03,.022,.022,0x1a1a1a,sd*.057,-.12,sd*.025));
 const bl=K.group();bl.position.y=-.22;s.add(bl);const L=.98;
 for(let i=0;i<5;i++){const w=.11+i*.018,h=L/5;bl.add(K.box(.026,h+.01,w,0x121216,0,-h/2-i*h,-.01-i*.004))}
 bl.add(K.box(.03,L-.04,.022,0xf2f2ec,0,-L/2,.055+.008*2));{const t=K.box(.027,.18,.15,0x121216,0,-L-.04,-.02);t.rotation.x=-.65;bl.add(t)}
 g.userData={s,blade:bl,len:L};return g}
// the Hollow mask: white, the red stripes over his left side, yellow eyes on black, bared teeth
function hollowMask(K){const m=K.group(K.box(.3,.31,.05,WHITE,0,.16,.135));
 for(const [y,h] of [[.24,.025],[.19,.022],[.12,.02]])m.add(K.box(.1,h,.012,RED,.075,y,.165));m.add(K.box(.04,.24,.012,RED,.035,.14,.166));
 for(const x of [-.065,.065])m.add(K.box(.07,.04,.012,0x0a0a0a,x,.17,.165),K.box(.026,.03,.014,0xf0d020,x,.17,.168));
 for(let i=0;i<7;i++)m.add(K.box(.022,.035,.012,0xf4f4f0,-.075+i*.025,.06,.168));m.add(K.box(.18,.012,.012,0x2a2a2a,0,.075,.167));return m}
function ichBuild(K,o={}){const form=o.form||'base',V=form==='vasto',CL=V?0xe8e4da:BLK,CL2=V?0xd8d2c4:BLK2;
 const PALE=0xb4aaa2;const {g,b}=shinobi(K,{top:form==='mugetsu'?PALE:CL,pants:CL,sleeve:form==='mugetsu'?PALE:CL,cuff:form==='mugetsu'?PALE:CL,shoe:V?0xe8e4da:WHITE,skin:SKIN,hip:.8,legH:.76,neck:.68});
 // the Soul Reaper uniform (shihakusho): black kosode crossed left over right, the white shitagi showing only as a
 // narrow band along the crossed edges, a white obi knotted at the side, wide pleated black hakama, white tabi, sandals
 const MUG=form==='mugetsu',BAN=form==='bankai',FB=form==='fullbring';
 if(!MUG)b.body.add(K.box(.38,.52,.24,CL,0,.32,0),K.box(.22,.12,.22,CL,0,.62,0));
 if(!V&&!MUG&&!BAN){// the crossed collar: two black lapels, each with its white band, meeting low on the chest
  for(const sd of [-1,1]){const lap=K.box(.06,.3,.014,BLK2,sd*.055,.47,.127);lap.rotation.z=-sd*.42;b.body.add(lap);const wb=K.box(.022,.29,.016,WHITE,sd*.03,.475,.131);wb.rotation.z=-sd*.42;b.body.add(wb)}
  b.body.add(K.box(.07,.06,.012,0xe8e4da,0,.56,.126))}
 if(!V&&!MUG)b.body.add(K.box(.4,.075,.26,FB?BLK:WHITE,0,.07,0));if(!V&&!MUG&&!FB)b.body.add(K.box(.06,.16,.02,WHITE,.12,-.02,.135),K.box(.09,.06,.03,WHITE,.12,.07,.135));
 // the red strap of Zangetsu's sling over his right shoulder to the left hip (Shikai only)
 if(form==='base'){const st=K.box(.055,.68,.022,RED,0,.33,.128);st.rotation.z=.68;b.body.add(st);const sb=K.box(.055,.68,.022,RED,0,.33,-.128);sb.rotation.z=-.68;b.body.add(sb);b.body.add(K.box(.07,.07,.03,0x8a1a1a,-.17,.12,.13))}
 // wide kimono sleeves over the arms, flaring at the wrist (Bankai's coat sleeves are fitted)
 if(!MUG){for(const a of [b.aL,b.aR])a.add(K.box(BAN?.19:.21,.3,BAN?.2:.23,CL,0,-.15,0));for(const f of [b.aLf,b.aRf])f.add(K.box(BAN?.17:.22,.2,BAN?.18:.25,CL,0,-.1,-.01),K.box(BAN?.175:.225,.02,BAN?.185:.255,CL2,0,-.2,-.01))}
 // wide hakama legs with pleats, the hems flaring
 for(const l of [b.lL,b.lR]){l.add(K.box(.21,.4,.25,CL,0,-.2,0));if(!V)for(const x of [-.05,.05])l.add(K.box(.012,.36,.012,CL2,x,-.2,.127))}
 for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.23,.2,.27,CL,0,-.08,0),K.box(.235,.02,.275,CL2,0,-.18,0));
 // straw sandal soles under the white tabi
 if(!V)for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.15,.025,.25,STRAW,0,-(b.legH)/2-.045,.04),K.box(.02,.03,.06,0x6a4a2a,0,-(b.legH)/2-.02,.1));
 faceOn(K,b,{skin:SKIN,eye:0x7a4a22,brow:0xc8601a,mouth:0x9a4a3a});
 // the scowl: brows pulled down toward the nose
 for(const sd of [-1,1]){const br=K.box(.08,.02,.012,0xb85a18,sd*.066,.21,.142);br.rotation.z=sd*.18;b.head.add(br)}
 // spiky orange hair: a rounded crown, then spikes every which way, the bangs falling over his forehead
 const hairCol=form==='mugetsu'?0x101016:OR,hair2=form==='mugetsu'?0x1c1c24:OR2;
 b.hair=K.group((()=>{const c=K.ball(.2,hairCol,0,.3,-.02,1);c.scale.set(1.04,.62,1);return c})(),(()=>{const c=K.ball(.18,hair2,0,.19,-.07,1);c.scale.set(1,.85,.82);return c})());
 if(form==='mugetsu'){// waist-long black hair: a mass falling down his back
  for(let i=0;i<11;i++){const x=-.18+i*.036;b.hair.add(strand(K,i%2?hair2:hairCol,[[x,.32,-.1],[x*1.25,.05,-.22],[x*1.45,-.45,-.3],[x*1.5,-.95,-.32],[x*1.4,-1.3,-.3]],.065,.02))}
  for(const sd of [-1,1])b.hair.add(strand(K,hairCol,[[sd*.15,.3,.06],[sd*.2,.08,.08],[sd*.24,-.25,.06],[sd*.25,-.55,.02]],.05,.014));
  for(let i=0;i<4;i++)b.hair.add(strand(K,hairCol,[[-.09+i*.06,.36,.1],[-.09+i*.06,.27,.15],[-.1+i*.065,.18,.155]],.03,.01))}
 else{// a full mass first, covering the whole scalp down to the nape, then long flat-ish spikes in clumps: forward
  // over the brow, sweeping up and out at the sides, and back and down behind (not a ball of equal quills)
  b.hair.add((()=>{const c=K.ball(.19,hair2,0,.13,-.08,1);c.scale.set(1.08,.95,.86);return c})(),(()=>{const c=K.ball(.21,hairCol,0,.26,-.02,1);c.scale.set(1.1,.72,1.08);return c})());
  const SP=[// bangs: three heavy spikes down over the forehead, two to the sides of the eyes
   [-.09,.33,.13,-.25,-.25,1,.2,.06],[.0,.35,.14,.05,-.2,1,.21,.062],[.09,.33,.13,.3,-.2,1,.19,.06],[-.16,.27,.1,-.7,-.35,.7,.16,.05],[.16,.27,.1,.7,-.35,.7,.16,.05],
   // top: clumps leaning up and back
   [-.1,.4,.04,-.45,1,.35,.22,.065],[.02,.42,.06,.05,1,.45,.24,.068],[.12,.4,.03,.5,1,.3,.21,.065],[-.05,.43,-.06,-.25,1,-.2,.23,.066],[.07,.42,-.08,.3,1,-.3,.22,.066],
   // sides: sweeping out
   [-.2,.3,-.0,-1,.45,.15,.2,.06],[.2,.3,-.0,1,.45,.15,.2,.06],[-.2,.22,-.08,-1,.1,-.3,.18,.058],[.2,.22,-.08,1,.1,-.3,.18,.058],
   // back: out and down over the nape
   [-.12,.34,-.16,-.45,.55,-1,.21,.064],[.0,.36,-.18,0,.55,-1,.22,.066],[.12,.34,-.16,.45,.55,-1,.21,.064],[-.11,.18,-.2,-.35,-.35,-1,.19,.06],[.0,.16,-.21,0,-.4,-1,.19,.06],[.11,.18,-.2,.35,-.35,-1,.19,.06],[-.06,.06,-.18,-.2,-.9,-.6,.13,.05],[.06,.06,-.18,.2,-.9,-.6,.13,.05]];
  SP.forEach((h,i)=>b.hair.add(spike(K,i%4===3?hair2:hairCol,h)))}
 b.head.add(b.hair);
 b.mask=hollowMask(K);b.mask.visible=form==='vasto';b.head.add(b.mask);
 if(form==='bankai'){// Tensa Zangetsu's long black coat: open at the front, flaring as it falls to his ankles, a red lining
  // showing along the open edges and inside the flare, a ragged hem; closed over the chest up to a high collar
  // (anime ep. 59 / official art: the coat is closed from the waist up to the chest, then opens in a deep V that shows the
  // white collar of the kimono beneath; a tall stiff collar stands up round the neck, open at the front, red inside; a
  // white sash knotted at the waist shows in the gap where the coat parts; the tails hang to his ankles, torn at the hem)
  const C=0x101014,LN=0x7a1820;b.body.add(K.box(.44,.7,.05,C,0,.3,-.15),K.box(.32,.1,.3,C,0,.64,-.02),K.box(.4,.4,.03,C,0,.3,.13),K.box(.4,.05,.27,0x1e1e24,0,.08,0));
  for(const sd of [-1,1]){b.body.add(K.box(.1,.68,.27,C,sd*.2,.32,-.0));
   // the coat's lapels folding back from the V, and the white kimono collar crossing under them
   const lp=K.box(.1,.2,.02,C,sd*.1,.58,.14);lp.rotation.z=-sd*.42;b.body.add(lp);const wc=K.box(.03,.2,.016,WHITE,sd*.045,.57,.128);wc.rotation.z=-sd*.42;b.body.add(wc);
   // the tall collar: a stiff black plate standing up beside the neck, flared outward, red on its inner face
   const cl=K.group();cl.position.set(sd*.12,.66,-.02);cl.rotation.z=-sd*.32;cl.rotation.y=-sd*.25;cl.add(K.box(.035,.24,.24,C,0,.11,0),K.box(.012,.21,.2,LN,-sd*.022,.11,.0));b.body.add(cl)}
  b.body.add(K.box(.07,.12,.012,0x1a1a20,0,.53,.121),K.box(.32,.05,.2,C,0,.68,-.1));
  // the skirt of the coat below the waist: four panels angled out (back, two sides, the open front edges), lined in red
  for(const [x,z,ry,w] of [[0,-.2,0,.5],[-.24,-.02,Math.PI/2,.42],[.24,-.02,Math.PI/2,.42]]){const pg=K.group();pg.position.set(x,.02,z);pg.rotation.y=ry;
   const outz=Math.abs(z)>.1?Math.sign(z):(x<0?-1:1);const fl=K.group();pg.add(fl);const pnl=K.box(w,.64,.035,C,0,-.32,0);const ln=K.box(w-.02,.62,.012,LN,0,-.32,-.024*outz);fl.add(pnl,ln);pg.rotation.x=z<-.1?.12:z>.1?-.1:0;
   for(let i=0;i<Math.round(w/.08);i++){const t=K.box(.07,.1,.035,C,-w/2+.04+i*.08,-.66-(i%2)*.05,0);t.rotation.z=(i%2?.15:-.15);fl.add(t)}b.body.add(pg);
   // each panel swings out from the waist over the floor when he crouches low (stage3d flapStep, panel mode)
   (b.flaps=b.flaps||[]).push({g:fl,ax:'p',sg:-outz,len:.8})}
  for(const a of [b.aL,b.aR])a.add(K.box(.215,.32,.235,C,0,-.15,0))}
 if(form==='fullbring'){// Complete Fullbring (anime): a white armoured coat over a black suit - a high white collar, broad
  // rounded white shoulders, the chest and back plated in white with jagged black stripes like his Hollow's markings, white
  // gauntlets, black trousers with white shin plates
  const W2=0xf0eee8;b.body.add(K.box(.42,.48,.28,W2,0,.36,0),K.box(.34,.16,.32,W2,0,.68,-.01),K.box(.2,.12,.012,BLK,0,.6,.161));
  for(const [x,y,w,r] of [[-.12,.5,.035,.55],[.12,.5,.035,-.55],[-.08,.36,.03,.3],[.08,.36,.03,-.3],[0,.22,.2,0],[-.14,.16,.03,.15],[.14,.16,.03,-.15]]){const st=K.box(w,.11,.012,BLK,x,y,.142);st.rotation.z=r;b.body.add(st)}
  for(const [x,r] of [[-.1,.3],[.1,-.3],[0,0]]){const st=K.box(.03,.3,.012,BLK,x,.4,-.142);st.rotation.z=r;b.body.add(st)}
  b.body.add(K.box(.46,.18,.3,W2,0,-.0,-.02),K.box(.47,.02,.31,BLK,0,-.09,-.02));
  for(const a of [b.aL,b.aR]){const sh=K.ball(.15,W2,0,-.02,0,1);sh.scale.set(1.05,.8,1.05);a.add(sh,K.box(.05,.1,.012,BLK,0,-.05,.15))}
  for(const f of [b.aLf,b.aRf])f.add(K.box(.2,.2,.22,W2,0,-.2,0),K.box(.205,.025,.225,BLK,0,-.24,0),K.box(.025,.12,.012,BLK,0,-.16,.112));
  for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.21,.3,.23,W2,0,-.24,.03),K.box(.03,.22,.012,BLK,0,-.24,.146))}
 if(form==='mugetsu'){// Mugetsu (anime ep. 309): bare chest and arms, pale, wound with black bandage strips crossing his torso
  // and coiling down both arms, more of them on the right where they run into the blade; a black band over his mouth;
  // black hakama; the hair grown far past his waist
  b.body.add(K.box(.36,.52,.22,PALE,0,.32,0),K.box(.2,.1,.2,PALE,0,.62,0));
  for(let i=0;i<5;i++){const w=K.box(.385,.028,.245,0x0c0c10,0,.18+i*.1,0);w.rotation.z=(i%2?.3:-.26);b.body.add(w)}
  {const d=K.box(.04,.56,.245,0x0c0c10,0,.34,0);d.rotation.z=.55;b.body.add(d)}
  // the lines of his chest and stomach muscles
  for(const [x,y] of [[-.06,.5],[.06,.5],[-.05,.37],[.05,.37],[-.05,.27],[.05,.27]])b.body.add(K.box(.07,.012,.012,0x8a8078,x,y,.116))
  for(const [f,n] of [[b.aL,2],[b.aLf,2],[b.aR,4],[b.aRf,5]])for(let i=0;i<n;i++){const w=K.box(.155,.035,.165,0x0c0c10,0,-.03-i*(.28/n),0);w.rotation.z=i%2?.3:-.3;f.add(w)}
  b.aRf.add(strand(K,0x0c0c10,[[.05,-.2,-.05],[.12,-.35,-.15],[.16,-.5,-.3],[.15,-.62,-.45]],.03,.012));
  b.body.add(K.box(.38,.07,.25,0x0c0c10,0,.06,0));b.head.add(K.box(.285,.09,.012,0x0c0c10,0,.07,.141),K.box(.012,.09,.24,0x0c0c10,-.142,.07,.0),K.box(.012,.09,.24,0x0c0c10,.142,.07,.0))}
 if(form==='vasto'){// the Vasto Lorde: chalk-white body with red markings, fur at the neck and wrists, horns, long mane
  b.body.add(K.box(.39,.53,.25,WHITE,0,.32,0),K.box(.3,.08,.3,0xe8e0d0,0,.64,0),K.box(.11,.11,.02,0x1a1a1a,0,.42,.13));
  for(const sd of [-1,1]){const m=K.box(.03,.4,.012,RED,sd*.1,.3,.128);m.rotation.z=sd*.2;b.body.add(m)}
  for(const a of [b.aL,b.aR,b.aLf,b.aRf])a.add(K.box(.17,.3,.19,WHITE,0,-.15,0));for(const f of [b.aLf,b.aRf])f.add(K.box(.2,.06,.22,0xe8dcc8,0,-.02,0),K.box(.03,.25,.012,RED,0,-.15,.1));
  for(const sd of [-1,1]){const h=K.cone(.04,.3,0xf4f0e6,sd*.13,.36,.1,5);h.rotation.set(-1.0,0,-sd*.5);b.head.add(h)}
  for(let i=0;i<7;i++){const x=-.15+i*.05;b.hair.add(strand(K,OR,[[x,.3,-.12],[x*1.3,.05,-.24],[x*1.5,-.35,-.3],[x*1.4,-.7,-.28]],.05,.015))}
  const t=K.box(.06,.06,.4,WHITE,0,.0,-.3);b.body.add(t)}
 // the sword
 b.grip=form==='bankai'?tensa(K):form==='mugetsu'?tensa(K,{col:0x050507,edge:0x1a1a22,len:1.2}):form==='fullbring'?fbSword(K):zangetsu(K);
 if(form==='vasto'){b.grip=K.group();b.grip.userData={blade:null,len:.4}}
 b.aRf.add(b.grip);b.blade=b.grip.userData.blade;b.bladeLen=b.grip.userData.len;b.grip.rotation.x=(STANCE['ichigo'+(form==='base'?'':'_'+form)]||STANCE.ichigo).sw;
 g.userData.b=b;return g}
// ready stance whenever no move holds his arms: Zangetsu held low in his right hand, angled at the enemy
// his stance whenever no move holds his arms. Shikai / Fullbring: the sword held one-handed out in front, the elbow
// easy, the blade slanting down toward the enemy, edge down. Bankai: Tensa Zangetsu hangs loose at his side, point
// trailing low behind him (as in the Bankai card). Mugetsu: arms hanging, the black blade down along his leg.
// (aRz < 0 swings the right arm in across the body, > 0 out to the side; aLz the mirror)
const STANCE={ichigo:{aR:-.45,aRz:.14,aRf:-.55,aL:-.12,aLz:-.1,aLf:-.3,sw:-.1},ichigo_fullbring:{aR:-.5,aRz:.12,aRf:-.5,aL:-.2,aLz:-.1,aLf:-.45,sw:-.3},
 ichigo_bankai:{aR:.12,aRz:.12,aRf:-.15,aL:-.05,aLz:-.1,aLf:-.15,sw:.75},ichigo_mugetsu:{aR:.05,aRz:.1,aRf:-.05,aL:0,aLz:-.08,aLf:-.05,sw:.25},
 ichigo_vasto:{aR:-.5,aRz:-.4,aRf:-.6,aL:-.5,aLz:.4,aLf:-.6,sw:0}};
function ichIdle(f,t,dt){const b=f.b,p=f.pose;if(!b.grip)return;const tg=STANCE[f.fig]||STANCE.ichigo;const k=1-Math.exp(-(f.prate||12)*dt);b.grip.rotation.x+=((p.sw??tg.sw)-b.grip.rotation.x)*k;b.grip.rotation.z+=((p.swz??0)-b.grip.rotation.z)*k;b.grip.rotation.y+=((p.swy??0)-b.grip.rotation.y)*k;
 const fr=p.aR==null&&p.aRf==null&&p.aL==null&&p.aLf==null;if(!fr)return;
 for(const a of ['aR','aL']){b[a].rotation.x+=(tg[a]-b[a].rotation.x)*k;b[a].rotation.z+=(tg[a+'z']-b[a].rotation.z)*k;b[a+'f'].rotation.x+=(tg[a+'f']-b[a+'f'].rotation.x)*k}}
F.ichigo={height:1.81,idle:ichIdle,build:K=>ichBuild(K)};
F.ichigo_bankai={height:1.81,idle:ichIdle,build:K=>ichBuild(K,{form:'bankai'})};
F.ichigo_fullbring={height:1.81,idle:ichIdle,build:K=>ichBuild(K,{form:'fullbring'})};
F.ichigo_mugetsu={height:1.81,idle:ichIdle,build:K=>ichBuild(K,{form:'mugetsu'})};
F.ichigo_vasto={height:1.86,idle:ichIdle,build:K=>ichBuild(K,{form:'vasto'})};

// ---------- helpers ----------
// SETTLE-1221 (the owner 12-21: "ichigos sword clips through his head after he swings his getsuga"): when a cut lets go of
// the arm, the idle eases each joint's angles separately, and that path swings Zangetsu through his body. Instead,
// turn the arm and the sword together to the stance over a short time, along the shortest rotation (slerp).
function settle(K,me,dur=.4){const b=me.b,o0=me.o,T=K.T,tg=STANCE[me.fig]||STANCE.ichigo;if(!b.aR||!b.grip)return;const qa0=b.aR.quaternion.clone(),qa1=new T.Quaternion().setFromEuler(new T.Euler(tg.aR,0,tg.aRz,'XYZ')),qg0=b.grip.quaternion.clone(),qg1=new T.Quaternion().setFromEuler(new T.Euler(tg.sw,0,0,'XYZ')),f0=b.aRf.rotation.x,q=new T.Quaternion(),eu=new T.Euler();
 const keys=['aR','aRy','aRz','aRf','sw','swz','swy'];K.add(K.group(),(e)=>{if(me.o!==o0){keys.forEach(k=>delete me.pose[k]);return false}const u=clamp01(e.t/dur),k=u*u*(3-2*u);q.copy(qa0).slerp(qa1,k);eu.setFromQuaternion(q,'XYZ');me.pose.aR=eu.x;me.pose.aRy=eu.y;me.pose.aRz=eu.z;me.pose.aRf=f0+(tg.aRf-f0)*k;
  q.copy(qg0).slerp(qg1,k);b.grip.quaternion.copy(q);eu.setFromQuaternion(q,'XYZ');me.pose.sw=eu.x;me.pose.swz=eu.z;me.pose.swy=eu.y;if(u>=1){keys.forEach(k=>delete me.pose[k]);return false}return true})}
const tipOf=(K,me,at=1)=>{me.o.updateMatrixWorld(true);const bl=me.b.blade;return bl?bl.localToWorld(K.V(0,-(me.b.bladeLen||1)*at,0)):K.hand(me,'aR')};
const bigForm=f=>f.fig==='ichigo_bankai'||f.fig==='ichigo_mugetsu';
// change form (returns true if it changed); the new model keeps position and turn
function formTo(K,me,fig){if(me.fig===fig)return false;K.setFig(me,fig);return true}
// his lasting form: plain Shikai, or Bankai once he has called it (Mugetsu takes it away again)
const baseOf=me=>me.ichBase||'ichigo';
// a temporary form (Fullbring, Mugetsu, the Vasto Lorde): returns a function that reverts to his lasting form, but only
// if no later temporary form has taken over since
function tempForm(K,me,fig){formTo(K,me,fig);const tok={};me.ichTok=tok;return (to)=>{if(me.ichTok!==tok)return false;me.ichTok=null;if(to)me.ichBase=to;formTo(K,me,baseOf(me));return true}}
// a smear behind the blade: from t0 to t1 every frame a flat strip joins the last tip point to the new one and fades
const mixC=(c,t,k)=>{const T=window.THREE,a=new T.Color(c),b=new T.Color(t);return a.lerp(b,k).getHex()};
function smear(K,me,t0,t1,col=0xffffff,w=.12,at=.85,life=.22){const o0=me.o,dk=new K.T.Color(col),L=dk.r*.3+dk.g*.59+dk.b*.11;K.at(t0,()=>S3.kit.blade(K,()=>me.o===o0?[tipOf(K,me,Math.max(1,at)),tipOf(K,me,.12)]:null,t1-t0,life*1.5,[mixC(col,0x000010,.55),col,L<.12?mixC(col,col===0x08080c?0x8a80a0:0xff2a3a,.55):mixC(col,0xffffff,.75)]))}
// a crescent of reiatsu (Getsuga Tensho): one continuous crescent, a dark body inside a coloured rim, standing on edge
// at an angle and flying along dir; it grows as it goes and fades at the end
function crescent(K,R=1,th=.35,colIn=GT,colRim=GT2){const T=K.T,sh=new T.Shape();const n=24,a0=-1.25,a1=1.25;
 for(let i=0;i<=n;i++){const a=lerp(a0,a1,i/n);sh[i?'lineTo':'moveTo'](Math.cos(a)*R,Math.sin(a)*R)}for(let i=n;i>=0;i--){const a=lerp(a0,a1,i/n),r2=R-th*Math.cos(a*.9)*Math.cos(a*.9);sh.lineTo(Math.cos(a)*r2-th*.25,Math.sin(a)*r2*.97)}
 const g=K.group();const rim=new T.Mesh(new T.ShapeGeometry(sh),K.BM(colRim,.95));const core=new T.Mesh(new T.ShapeGeometry(sh),K.BM(colIn,.97));core.scale.set(.86,.8,1);core.position.set(-.05,0,.012);
 for(const m of [rim,core]){m.material.side=T.DoubleSide;m.castShadow=false;g.add(m)}rim.renderOrder=5;core.renderOrder=6;return g}
function getsuga(K,from,to,o={}){const d=to.clone().sub(from).setY(0).normalize(),dist=from.distanceTo(to)+(o.over||1.2),dur=o.dur||.32,R=o.R||.9;
 const c=crescent(K,R,o.th||.34,o.col||GT,o.rim||GT2);const q=K.group(c);q.position.copy(from);q.lookAt(from.clone().add(d));c.rotation.set(0,o.face?0:-Math.PI/2,o.tilt??.5);c.scale.setScalar(.5);
 K.add(q,(e)=>{const k=clamp01(e.t/dur);q.position.copy(from).addScaledVector(d,k*dist);c.scale.setScalar(.5+k*(o.grow||.8));
  if(Math.random()<.7){const s=fxBox(K,.08,.08,.08,Math.random()<.5?(o.rim||GT2):(o.col||GT),.9);s.position.copy(q.position).add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*1,(Math.random()-.5)*.6));K.add(s,(e2)=>{s.position.y+=.01;s.material.opacity=.9*(1-e2.t/.3);return e2.t<.3})}
  c.children.forEach(m=>m.material.opacity=(k>.8?(1-k)/.2:1)*.95);return k<1});return q}
// ground score left by a wave
function gouge(K,a,b,col=0x1a1418){const d=b.clone().sub(a).setY(0),L=d.length();const m=fxBox(K,.16,.014,L,col,.85);m.position.copy(a).lerp(b,.5).setY(.07);m.lookAt(b.clone().setY(.07));K.add(m,(e)=>{m.material.opacity=.85*(e.t>1?Math.max(0,1-(e.t-1)/.4):1);return e.t<1.4})}
// black/red reiatsu flaring round him (Bankai, Hollow): the coloured aura plus streaks rising off his body
function reiatsu(K,me,t0,dur,col=0x1a0a10,rim=0xd0202a,rate=.7){const o0=me.o;K.at(t0,()=>{if(me.o!==o0)return;K.aura(me,dur,1.25,col,rim,{spiky:1.3,fill:.85});S3.kit.streaks(K,()=>me.pos.clone(),Math.round(24*rate),me.h*.9,dur,rim,{up:1,cycle:.45,w:.045,len:.5})})}
// a figure's afterimage left where it stood (Flash Step)
function ghostOf(K,me,life=.3,op=.5,full=false){const T=K.T;me.o.updateMatrixWorld(true);
 // one merged silhouette mesh with one material (cloning every body part gave ~130 transparent meshes per afterimage)
 const par=me.o.parent,inv=new T.Matrix4();if(par)inv.copy(par.matrixWorld).invert();const gs=[];let n=0;
 me.o.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||!m.visible||!m.geometry||!m.geometry.attributes.position)return;let v=m,vis=true;while(v&&v!==me.o){if(!v.visible){vis=false;break}v=v.parent}if(!vis)return;
  const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();for(const k of Object.keys(g.attributes))if(k!=='position')g.deleteAttribute(k);g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,m.matrixWorld));g.userData.col=m.material&&m.material.color?m.material.color:null;gs.push(g);n+=g.attributes.position.count});
 // full: a solid-looking clone in his own colours (vertex colours from each part's material), not a dark silhouette
 const P=new Float32Array(n*3),CL=full?new Float32Array(n*3):null;let o=0;for(const g of gs){const c0=g.userData.col,cn=g.attributes.position.count;P.set(g.attributes.position.array,o*3);if(CL)for(let i=0;i<cn;i++){CL[(o+i)*3]=c0?c0.r:.1;CL[(o+i)*3+1]=c0?c0.g:.1;CL[(o+i)*3+2]=c0?c0.b:.1}o+=cn;g.dispose()}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));if(CL)G.setAttribute('color',new T.BufferAttribute(CL,3));G.computeBoundingSphere();const mt=K.BM(full?0xffffff:0x101018,op);if(full){mt.vertexColors=true;mt.depthWrite=false}const c=new T.Mesh(G,mt);c.castShadow=false;
 K.add(c,(e)=>{c.material.opacity=op*(1-e.t/life);return e.t<life});return c}
const hold=(K,me,p,d)=>K.pose(me,p,d);
const G0={aR:-.45,aRz:.14,aRf:-.55,aL:-.12,aLz:-.1,aLf:-.3,sw:-.1,twist:0,lean:0,crouch:0};

// ---------- friends ----------
function person(K,o){const {g,b}=shinobi(K,{top:o.top,pants:o.pants||o.top,sleeve:o.sleeve||o.top,cuff:o.cuff||o.sleeve||o.top,shoe:o.shoe||WHITE,skin:o.hand||o.skin||SKIN,hip:o.hip,legH:o.legH,neck:o.neck});
 b.body.add(K.box(o.bw||.36,.52,o.bd||.22,o.top,0,.32,0));faceOn(K,b,{skin:o.skin||SKIN,eye:o.eye||0x3a2a1a,brow:o.brow||0x2a1a1a,mouth:o.mouth||0xa86a5a,grin:o.grin});g.userData.b=b;return {g,b}}
// a Soul Reaper's uniform on a person: white V collar, sash, wide sleeves and hakama
function shihak(K,b,o={}){const C=o.col||BLK,S=o.sash||WHITE;for(const sd of [-1,1]){const c=K.box(.045,.22,.012,WHITE,sd*.05,.5,.116);c.rotation.z=-sd*.38;b.body.add(c)}b.body.add(K.box(.39,.07,.24,S,0,.08,0));
 for(const a of [b.aL,b.aR])a.add(K.box(.19,.3,.21,C,0,-.15,0));for(const f of [b.aLf,b.aRf])f.add(K.box(.2,.18,.22,C,0,-.09,-.01));for(const l of [b.lL,b.lR])l.add(K.box(.19,.38,.22,C,0,-.19,0));for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.2,.18,.23,C,0,-.08,0))}
// a white captain's haori over the uniform
function haori(K,b,col=WHITE,torn){b.body.add(K.box(.42,torn?.7:.95,.04,col,0,torn?.3:.18,-.14));for(const sd of [-1,1])b.body.add(K.box(.08,torn?.62:.85,.25,col,sd*.19,torn?.33:.22,0));for(const a of [b.aL,b.aR])a.add(K.box(.21,.22,.23,col,0,-.1,0))}
// a crown cap plus a mass down the back of the head to the nape, so no scalp shows from behind
const crown=(K,col,s=1,y=.3)=>{const c=K.ball(.2*s,col,0,y,-.01,1);c.scale.set(1.02,.62,.98);const n=K.ball(.185*s,col,0,y-.15,-.075,1);n.scale.set(1.02,.95,.84);return K.group(c,n)};
// Rukia: short black hair with the strand between her eyes, violet eyes, the uniform, Sode no Shirayuki (all white, a long white ribbon at the pommel)
F.rukia={height:1.5,build:K=>{const {g,b}=person(K,{top:BLK,eye:0x5a4a9a,brow:0x101014,mouth:0xb86a6a});shihak(K,b);
 b.hair=K.group(crown(K,0x101014));for(let i=0;i<5;i++)b.hair.add(strand(K,0x101014,[[-.12+i*.06,.3,-.12],[(-.12+i*.06)*1.2,.16,-.18],[(-.12+i*.06)*1.2,.06,-.17]],.045,.015));
 for(const sd of [-1,1])b.hair.add(strand(K,0x101014,[[sd*.14,.3,.06],[sd*.16,.16,.1],[sd*.15,.04,.08]],.045,.012));b.hair.add(strand(K,0x101014,[[0,.36,.12],[.01,.26,.16],[0,.13,.155]],.022,.008));b.head.add(b.hair);
 const sw=K.group(K.box(.04,.2,.04,WHITE,0,.02,0),K.cyl(.07,.07,.025,WHITE,0,-.1,0,10),K.box(.045,.75,.018,0xf8fbff,0,-.5,0));sw.add(strand(K,WHITE,[[0,.12,0],[.03,.3,-.05],[.06,.5,-.1],[.08,.7,-.14]],.022,.012));sw.position.y=-.38;sw.rotation.x=-1.2;b.aRf.add(sw);b.blade=sw;return g}};
// Orihime: long orange hair parted with the two blue flower hairpins, pink-and-white Karakura uniform
F.orihime={height:1.6,build:K=>{const {g,b}=person(K,{top:0xe0dad8,pants:0x6a2a3a,sleeve:0xe0dad8,eye:0x6a3a2a,brow:0xc8601a,shoe:0x4a3a3a});b.body.add(K.box(.38,.08,.24,0x6a2a3a,0,.06,0),K.box(.1,.1,.02,0xc02a3a,0,.56,.118));
 for(const l of [b.lL,b.lR])l.add(K.box(.22,.22,.26,0x6a2a3a,0,-.06,0));
 b.hair=K.group(crown(K,0xe0702a));for(let i=0;i<10;i++){const x=-.17+i*.038;b.hair.add(strand(K,i%2?0xd8601a:0xe0702a,[[x,.3,-.1],[x*1.1,.05,-.2],[x*1.15,-.3,-.22],[x*1.1,-.55,-.2]],.045,.015))}
 for(const sd of [-1,1])b.hair.add(strand(K,0xe0702a,[[sd*.14,.3,.07],[sd*.16,.1,.1],[sd*.16,-.15,.08]],.05,.015));
 for(const sd of [-1,1]){const pin=K.group();for(let i=0;i<6;i++){const pt=K.box(.03,.06,.012,0x4aa8f0,0,.03,0);const w=K.group(pt);w.rotation.z=i/6*Math.PI*2;pin.add(w)}pin.position.set(sd*.14,.27,.12);b.hair.add(pin)}b.head.add(b.hair);return g}};
// Chad: very tall and broad, dark wavy hair over his eyes, brown skin; the Brazo arms (right black with red, left white with red)
F.chad={height:2.0,build:K=>{const SK=0xa8704a;const {g,b}=person(K,{top:0x3a3a5a,pants:0x2a2a3a,sleeve:SK,cuff:SK,skin:SK,hand:SK,bw:.5,bd:.3,hip:.95,legH:.9,neck:.76,eye:0x2a1a10,brow:0x2a1a10,shoe:0x2a2a2a});
 b.body.add(K.box(.52,.1,.32,0x2a2a3a,0,.06,0),K.box(.05,.06,.02,0xd8b048,0,.62,.16));
 b.body.add(K.box(.36,.6,.34,0x3a3a5a,0,.34,0));
 // Brazo Derecha de Gigante (right: black armour with red lines and a shield-like shoulder) and Brazo Izquierda del Diablo (left: white with red)
 b.aR.add(K.box(.22,.3,.24,0x141418,0,-.14,0),K.box(.26,.12,.28,0x141418,0,.0,0),K.box(.03,.26,.012,RED,0,-.14,.125));b.aRf.add(K.box(.2,.3,.22,0x141418,0,-.16,0),K.box(.03,.26,.012,RED,0,-.16,.115));
 b.aL.add(K.box(.22,.3,.24,0xf0ece4,0,-.14,0),K.box(.34,.2,.32,0xf0ece4,0,.02,0),K.box(.04,.28,.012,RED,0,-.14,.125));b.aLf.add(K.box(.2,.3,.22,0xf0ece4,0,-.16,0),K.box(.03,.24,.012,RED,-.04,-.16,.115),K.box(.03,.24,.012,RED,.04,-.16,.115));
 b.hair=K.group(crown(K,0x2a1a12,1.08,.29));for(let i=0;i<7;i++)b.hair.add(strand(K,i%2?0x3a2418:0x2a1a12,[[-.15+i*.05,.32,.1],[(-.15+i*.05)*1.1,.2,.16],[(-.15+i*.05)*1.1,.1,.16]],.04,.015));
 for(let i=0;i<5;i++)b.hair.add(strand(K,0x2a1a12,[[-.12+i*.06,.28,-.14],[(-.12+i*.06)*1.2,.08,-.2],[(-.12+i*.06)*1.2,-.05,-.18]],.05,.015));b.head.add(b.hair);return g}};
// Uryu: black hair with long bangs, square glasses, the white Quincy outfit with blue crosses; a bow of blue light
F.uryu={height:1.76,build:K=>{const {g,b}=person(K,{top:WHITE,pants:WHITE,shoe:WHITE,eye:0x2a3a6a,brow:0x101014});
 b.body.add(K.box(.4,.06,.25,0x2a5ab8,0,.08,0),K.box(.12,.03,.012,0x2a5ab8,0,.5,.116),K.box(.03,.12,.012,0x2a5ab8,0,.5,.117),K.box(.44,.4,.04,WHITE,0,-.05,-.12));
 for(const f of [b.aLf,b.aRf])f.add(K.box(.15,.03,.15,0x2a5ab8,0,-.24,0));
 b.head.add(K.box(.09,.06,.012,0xd8e8ff,-.065,.165,.15),K.box(.09,.06,.012,0xd8e8ff,.065,.165,.15),K.box(.04,.012,.012,0x8a8a9a,0,.17,.15));
 b.hair=K.group(crown(K,0x101018));for(let i=0;i<5;i++)b.hair.add(strand(K,0x101018,[[-.12+i*.06,.34,.1],[-.12+i*.06,.24,.15],[(-.12+i*.06)*1.1,.12,.155]],.035,.012));
 for(const sd of [-1,1])b.hair.add(strand(K,0x101018,[[sd*.14,.3,.04],[sd*.16,.15,.08],[sd*.15,.03,.06]],.045,.012));b.head.add(b.hair);
 // the bow of reishi held in his left hand (hidden until he draws it)
 const T=K.T,bw=new T.Mesh(new T.TorusGeometry(.38,.025,4,20,Math.PI*1.1),K.BM(0x8ad8ff,.9));bw.castShadow=false;bw.rotation.z=Math.PI/2-Math.PI*.55;bw.position.set(0,-.4,.0);const bg=K.group(bw);bg.rotation.y=Math.PI/2;bg.visible=false;b.aLf.add(bg);b.bow=bg;return g}};
// Yoruichi: dark skin, long purple hair tied up in a high ponytail, gold eyes; orange top, black leggings, arm wraps
F.yoruichi={height:1.62,build:K=>{const SK=0x9a6a44,PU=0x5a2a7a;const {g,b}=person(K,{top:0xe0782a,pants:0x1a1a22,sleeve:SK,cuff:SK,skin:SK,hand:SK,eye:0xd8b020,brow:PU,shoe:0x1a1a22});
 b.body.add(K.box(.37,.2,.23,SK,0,.12,0),K.box(.39,.05,.25,0x2a2a32,0,.04,0),K.box(.2,.12,.012,0x1a1a22,0,.4,.116),K.box(.3,.08,.24,0xf0e8dc,0,.62,0));
 for(const f of [b.aLf,b.aRf])for(let i=0;i<3;i++)f.add(K.box(.13,.025,.14,0xf0e8dc,0,-.06-i*.07,0));
 b.hair=K.group(crown(K,PU));for(let i=0;i<5;i++)b.hair.add(strand(K,PU,[[-.12+i*.06,.34,.11],[-.12+i*.06,.25,.155],[(-.12+i*.06)*1.1,.17,.155]],.035,.012));
 b.hair.add(K.box(.08,.06,.08,0xf0e8dc,0,.36,-.16),strand(K,PU,[[0,.4,-.18],[0,.5,-.3],[0,.3,-.42],[0,-.1,-.4],[0,-.45,-.34]],.07,.02));b.head.add(b.hair);
 // Shunko: the back of her top is open (it tears away when Shunko flares); hidden wind-lightning on her shoulders
 return g}};
// Byakuya: long black hair with the white kenseikan pieces, pale grey eyes, the white captain's haori and the long
// pale green-white scarf (Ginpaku Kazahana no Uisuginu)
F.byakuya={height:1.8,build:K=>{const {g,b}=person(K,{top:BLK,eye:0x6a6a7a,brow:0x101014});shihak(K,b);haori(K,b);
 b.body.add(K.box(.3,.12,.3,0xdce8e0,0,.64,0));b.body.add(strand(K,0xdce8e0,[[.12,.66,-.1],[.2,.4,-.2],[.24,.1,-.24],[.26,-.2,-.26]],.07,.04));
 b.hair=K.group(crown(K,0x101014));for(let i=0;i<8;i++){const x=-.15+i*.043;b.hair.add(strand(K,0x101014,[[x,.3,-.1],[x*1.1,.1,-.18],[x*1.15,-.1,-.18]],.04,.012))}
 for(const sd of [-1,1])b.hair.add(strand(K,0x101014,[[sd*.13,.32,.08],[sd*.15,.15,.12],[sd*.15,0,.1]],.035,.01));
 for(const [x,y] of [[-.08,.37],[.0,.4],[.08,.37]])b.hair.add(K.box(.04,.08,.03,WHITE,x,y,.0));b.hair.add(strand(K,0x101014,[[0,.36,.12],[.01,.25,.16],[0,.14,.16]],.02,.008));b.head.add(b.hair);
 const sw=K.group(K.box(.04,.2,.04,0x3a2a4a,0,.02,0),K.box(.12,.025,.06,0xd8b048,0,-.1,0),K.box(.045,.8,.018,SILV,0,-.52,0));sw.position.y=-.38;sw.rotation.x=-1.2;b.aRf.add(sw);b.blade=sw;return g}};
// Kenpachi: tall, hair in long spikes each tipped with a little bell, an eyepatch, a scar down his face, the torn
// captain's haori over an open uniform, a notched, battered sword
F.kenpachi={height:2.05,build:K=>{const SK=0xe0bc98;const {g,b}=person(K,{top:BLK,skin:SK,hand:SK,hip:.92,legH:.88,neck:.76,bw:.42,bd:.26,eye:0x3a2a1a,brow:0x101014,grin:true,mouth:0xffffff});shihak(K,b);haori(K,b,0xf0f0e8,true);
 b.body.add(K.box(.2,.3,.02,SK,0,.48,.122));b.head.add(K.box(.08,.07,.012,0x101014,-.065,.165,.15),K.box(.012,.25,.012,0x9a5a4a,.07,.15,.15));
 b.hair=K.group(crown(K,0x101014));for(let i=0;i<14;i++){const a=i/14*Math.PI*2,d=[Math.cos(a)*.9,.5+(i%3)*.15,Math.sin(a)*.9];const sp=spike(K,0x101014,[Math.cos(a)*.12,.32,Math.sin(a)*.11,...d,.24,.04]);b.hair.add(sp);
  const dv=K.V(...d).normalize();const bell=K.ball(.022,0xd8b048,Math.cos(a)*.12+dv.x*.24,.32+dv.y*.24,Math.sin(a)*.11+dv.z*.24,0);b.hair.add(bell)}b.head.add(b.hair);
 const sw=K.group(K.box(.045,.24,.045,0x2a2a2a,0,.02,0),K.box(.1,.025,.08,0x3a3a3a,0,-.11,0),K.box(.06,1.0,.02,0xa8acb4,0,-.62,0));for(let i=0;i<4;i++)sw.add(K.box(.02,.04,.021,0x5a5a62,.03,-.3-i*.2,0));sw.position.y=-.38;sw.rotation.x=-1.2;b.aRf.add(sw);b.blade=sw;b.grip=sw;sw.userData.edge=K.V(1,0,0);return g}};
// Renji: long red hair tied high, tattoos on his brow, a white bandana; Hihio Zabimaru, the bone snake, rides with him
F.renji={height:1.88,build:K=>{const R=0xc82a3a;const {g,b}=person(K,{top:BLK,eye:0x6a3a1a,brow:0x101014});shihak(K,b);
 b.body.add(K.box(.46,.16,.3,0x8a3a2a,0,.62,-.02));for(const sd of [-1,1])b.body.add(K.box(.12,.14,.26,0x8a3a2a,sd*.24,.6,-.02));
 b.head.add(K.box(.3,.05,.28,WHITE,0,.27,0));for(const sd of [-1,1])b.head.add(K.box(.06,.012,.012,0x101014,sd*.07,.235,.142),K.box(.06,.012,.012,0x101014,sd*.07,.222,.142));
 b.hair=K.group(crown(K,R,.96,.32));b.hair.add(K.box(.06,.06,.06,WHITE,0,.42,-.06));for(let i=0;i<6;i++){const a=i/6*Math.PI*2;b.hair.add(spike(K,R,[Math.cos(a)*.04,.44,-.06+Math.sin(a)*.04,Math.cos(a)*.5,1,-.6+Math.sin(a)*.5,.3,.05]))}b.head.add(b.hair);return g}};
// Ikkaku in Bankai, Ryumon Hozukimaru (card art, anime ep. 186): shaved head, red marks at the corners of his eyes,
// his uniform torn open. Three huge weapons, all black with bright steel edges: in his right hand a long black pole
// ending in a great crescent blade, in his left a shorter black haft with a broad crescent axe blade, red cloth
// tassels knotted at both grips, and behind his back the centrepiece, a giant crescent blade carrying the dragon crest
// that fills with red as he fights, chained to both weapons.
function ikWeapon(K,len,r,big){const w=K.group(),EDGE=0xd8dce4,BL=0x16161a;const T=K.T;
 w.add(K.box(.07,len,.07,0x1a1418,0,-len*.35,0));for(let i=0;i<5;i++)w.add(K.box(.08,.02,.08,0x8a8a92,0,.08-i*.06,0));
 // the crescent: a thick black arc with a steel edge on its outer curve, set in the swing plane (y-z), opening away
 const arc=new T.Mesh(new T.TorusGeometry(r,big?.12:.1,4,18,Math.PI*1.05),K.M(BL));arc.castShadow=false;const ed=new T.Mesh(new T.TorusGeometry(r+(big?.11:.09),.035,4,18,Math.PI*1.05),K.M(EDGE));ed.castShadow=false;
 const cg=K.group(arc,ed);cg.rotation.set(0,Math.PI/2,-Math.PI*.525);cg.position.set(0,-len*.85,-r*.15);w.add(cg);w.add(K.box(.1,.16,.12,0x2a2a30,0,-len*.85+.05,0));
 for(const dz of [-.05,.05])w.add(strand(K,0xc0202a,[[0,.02,dz],[.06,-.1,dz*2],[.1,-.25,dz*3],[.12,-.4,dz*3.5]],.035,.015));
 w.userData.end=K.V(0,-len*.85,0);return w}
F.ikkaku={height:1.82,build:K=>{const SK=0xe6c4a0;const {g,b}=person(K,{top:BLK,skin:SK,hand:SK,eye:0x3a2a1a,brow:0x7a5a3a,grin:true,mouth:0x6a2a1a});shihak(K,b);
 b.head.add(K.box(.29,.1,.27,SK,0,.29,0));for(const sd of [-1,1])b.head.add(K.box(.03,.04,.012,RED,sd*.1,.15,.142));
 // uniform torn open to the waist: bare chest
 b.body.add(K.box(.22,.36,.02,SK,0,.42,.116),K.box(.12,.03,.022,0xc8a888,-.05,.44,.118),K.box(.12,.03,.022,0xc8a888,.05,.44,.118));
 b.wR=ikWeapon(K,1.45,.46,true);b.wR.position.y=-.36;b.wR.rotation.x=-1.1;b.aRf.add(b.wR);
 b.wL=ikWeapon(K,1.0,.38,false);b.wL.position.y=-.36;b.wL.rotation.x=-1.1;b.aLf.add(b.wL);
 // the centrepiece on his back: a giant black crescent with a steel edge and the round dragon crest at its heart
 const T=K.T,cp=K.group();const a=new T.Mesh(new T.TorusGeometry(.7,.16,4,20,Math.PI*1.1),K.M(0x16161a));a.castShadow=false;const e=new T.Mesh(new T.TorusGeometry(.86,.04,4,20,Math.PI*1.1),K.M(0xd8dce4));e.castShadow=false;
 const ag=K.group(a,e);ag.rotation.z=Math.PI*.95;cp.add(ag);cp.add(K.cyl(.26,.26,.08,0x16161a,0,0,0,14));cp.children[1].rotation.x=Math.PI/2;
 const crest=K.cyl(.2,.2,.09,0x3a1414,0,0,0,14);crest.rotation.x=Math.PI/2;cp.add(crest);const dr=K.group();for(let i=0;i<6;i++){const sg=K.box(.06,.06,.1,0x5a2020,Math.cos(i)*.11,Math.sin(i*1.3)*.1,0);dr.add(sg)}cp.add(dr);
 cp.position.set(0,.45,-.42);b.body.add(cp);b.center=cp;b.crest=crest;b.dragon=dr;return g}};
// Kon: the stuffed lion plush - yellow body, round head with a tufted orange mane, black eyes, a smile, a little tail
function konOval(K,p,col,x,y,z,rx,ry,rz){const g=new K.T.SphereGeometry(1,18,12),o=new K.T.Mesh(g,K.BM(col));o.position.set(x,y,z);o.scale.set(rx,ry,rz);p.add(o);return o;}
function konLoft(K,p,rows,col,N=18){const P=[],I=[],C=[];for(let j=0;j<rows.length;j++){const [y,rx,rz,zz=0]=rows[j];for(let i=0;i<N;i++){const a=i/N*Math.PI*2,k=.86+.125*Math.sin(a)-.035*Math.cos(a);P.push(rx*Math.cos(a),y,zz+rz*Math.sin(a));C.push(k,k,k);if(j<rows.length-1){const q=j*N+i,r=j*N+(i+1)%N;I.push(q,q+N,r,r,q+N,r+N);}}}const geo=new K.T.BufferGeometry();geo.setAttribute('position',new K.T.Float32BufferAttribute(P,3));geo.setAttribute('color',new K.T.Float32BufferAttribute(C,3));geo.setIndex(I);const m=K.BM(col);m.vertexColors=true;m.side=K.T.DoubleSide;const o=new K.T.Mesh(geo,m);p.add(o);return o;}
F.kon={height:.62,build:K=>{
 const gold=0xe2ba68,cream=0xeed19a,edge=0xcc9756,br=0xa96c45,pink=0xc78078,ink=0x4b3530,g=K.group(),b={};
 b.body=K.group();b.body.position.y=.205;g.add(b.body);
 konLoft(K,b.body,[[-.104,.024,.036],[-.088,.077,.057],[-.058,.108,.081],[.012,.112,.092],[.067,.093,.071],[.114,.069,.045],[.129,.017,.019]],gold);
 konOval(K,b.body,cream,0,-.005,.069,.074,.081,.027);
 konOval(K,b.body,0x997553,0,-.015,.098,.027,.027,.013);
 const thread=konOval(K,b.body,0xc9a677,0,-.015,.109,.012,.006,.004);thread.rotation.z=.47;
 const h=K.group();h.position.y=.225;b.body.add(h);b.head=h;
 const verts=[],colors=[],idx=[],N=72,rings=[[.015,-.124],[.60,-.103],[.85,-.073],[.99,-.040],[1,-.007],[.88,.036],[.67,.051],[.12,.061]];
 for(let j=0;j<rings.length;j++)for(let i=0;i<N;i++){
  const a=i/N*Math.PI*2,w=Math.cos(10*a+.25),wave=.86+.15*Math.pow(.5+.5*w,.57),[r,z]=rings[j],k=.88+.10*Math.sin(a)+.045*w;
  verts.push(.221*Math.cos(a)*r*wave,.198*Math.sin(a)*r*wave-.005,z);colors.push(k,k,k);
  if(j<rings.length-1){const u=j*N+i,v=j*N+(i+1)%N;idx.push(u,v,u+N,v,v+N,u+N);}
 }
 const maneGeo=new K.T.BufferGeometry();maneGeo.setAttribute('position',new K.T.Float32BufferAttribute(verts,3));maneGeo.setAttribute('color',new K.T.Float32BufferAttribute(colors,3));maneGeo.setIndex(idx);
 const maneMat=K.BM(br);maneMat.vertexColors=true;maneMat.side=K.T.DoubleSide;h.add(new K.T.Mesh(maneGeo,maneMat));
 const mask=konLoft(K,h,[[-.117,.025,.022,.016],[-.101,.075,.046,.026],[-.056,.123,.064,.024],[0,.142,.073,.023],[.051,.129,.064,.024],[.100,.086,.049,.019],[.123,.029,.021,.018]],gold,24);
 for(const q of [-1,1]){
  konOval(K,h,gold,q*.116,.103,.052,.042,.051,.025).rotation.z=q*-.22;
  konOval(K,h,pink,q*.117,.109,.068,.026,.033,.015).rotation.z=q*-.22;
  const eye=konOval(K,h,ink,q*.052,.025,.090,.019,.026,.011);eye.rotation.z=q*.07;
  konOval(K,h,cream,q*.036,-.043,.090,.053,.037,.019);
 }
 const nose=konOval(K,h,0x80513b,0,-.019,.111,.026,.017,.014);
 const mouth=konOval(K,h,0x804b3d,0,-.064,.102,.034,.011,.006);mouth.rotation.z=-.12;
 for(const [q,k] of [[-1,'L'],[1,'R']]){
  const a=K.group();a.position.set(q*.095,.062,.006);b.body.add(a);b['a'+k]=a;a.userData.len=.148;
  konLoft(K,a,[[-.157,.012,.018,.013],[-.140,.038,.033,.012],[-.106,.041,.032,.006],[-.065,.036,.033,0],[-.021,.040,.037],[.027,.035,.032],[.046,.012,.017]],gold);
  konOval(K,a,cream,0,-.128,.031,.035,.026,.012);
  const l=K.group();l.position.set(q*.056,.205,0);g.add(l);b['l'+k]=l;
  konLoft(K,l,[[-.207,.018,.019,.026],[-.202,.044,.068,.032],[-.178,.051,.067,.032],[-.141,.047,.053,.021],[-.088,.041,.041,.006],[-.038,.046,.043],[.028,.032,.032]],gold);
  konOval(K,l,cream,0,-.174,.086,.042,.022,.013);
 }
 const tail=K.group();tail.position.set(0,-.054,-.054);tail.rotation.x=.48;b.body.add(tail);b.tailPlush=tail;
 konLoft(K,tail,[[-.021,.020,.027],[-.012,.025,.035,.024],[.014,.023,.041,.061],[.044,.025,.032,.085],[.059,.018,.023,.095],[.075,.006,.012,.101]],gold).rotation.y=Math.PI;
 konOval(K,tail,br,0,.052,-.097,.025,.036,.024);
 g.userData.b=b;g.userData.konReview=true;return g;
}};
// Urahara: a green-and-white striped bucket hat shading his eyes, blond stubble, a dark green coat over a dark haori, geta, a cane
F.urahara={height:1.84,build:K=>{const GR=0x2a4a32;const {g,b}=person(K,{top:GR,pants:0x1e2a22,sleeve:0x1e2a22,eye:0x5a5a3a,brow:0xc8b070,shoe:0x5a4a3a});
 b.body.add(K.box(.42,.9,.04,0x1a1a20,0,.16,-.13));for(const sd of [-1,1])b.body.add(K.box(.08,.85,.24,0x1a1a20,sd*.19,.19,0));for(let i=0;i<5;i++)b.body.add(K.box(.08,.06,.02,WHITE,-.18+i*.09,-.25,-.15));
 b.head.add(K.cyl(.19,.2,.12,0x2a5a3a,0,.34,0,10),K.cyl(.25,.25,.02,0x2a5a3a,0,.28,0,12));for(let i=0;i<6;i++)b.head.add(K.box(.04,.12,.39,0xf0f0e8,-.12+i*.048,.34,0));
 b.hair=K.group();for(let i=0;i<6;i++)b.hair.add(strand(K,0xe0c870,[[-.13+i*.05,.27,.1],[-.13+i*.05,.2,.14],[(-.13+i*.05)*1.1,.14,.14]],.025,.01));b.head.add(b.hair);
 const cane=K.group(K.box(.04,.95,.04,0x3a2a1a,0,-.42,0),K.box(.05,.06,.05,0x2a1a10,0,.04,0));cane.position.y=-.36;b.aRf.add(cane);return g}};

// ---------- moves ----------
// Zangetsu (anime: his Shikai, a great cleaver he swings one-handed; his reiatsu streams off the edge in a blue-white
// wake when he cuts): he steps in and swings Zangetsu in one big diagonal cleave from over his shoulder down across
MV.zangetsu=(K,me,foe)=>{const sp=spotBy(K,me,foe,1.25);dashTo(K,me,sp,.12,.2,1.2);
 // Zangetsu (Shikai): the cleaver comes off his shoulder, his hips wind it far round behind him, and one flat
 // horizontal sweep carries the whole body round through the enemy; the slab over-swings and he hauls it back up onto his shoulder
 S3.sword.cut(K,me,[[0,{h:[.25,.55,-.1],d:[-.2,.35,-.9]}],[.2,{h:[.55,.35,-.05],d:[.6,.25,-.75],twist:.65,crouch:.2,lean:-.05,ease:'io'}],[.32,{h:[.6,.25,.45],d:[.9,.05,.4],twist:.35,ease:'in'}],[.4,{h:[.1,.2,.95],d:[-.85,0,.5],twist:-.45,lean:.3,crouch:.22,lL:-.45,lR:.4,ease:'snap'}],[.5,{h:[-.55,.15,.45],d:[-.9,-.05,-.4],twist:-.85,lean:.35,ease:'out'}],[.75,{h:[-.4,.12,.5],d:[-.8,-.15,-.2],twist:-.6,lean:.2}],[1.05,{h:[.25,.55,-.1],d:[-.2,.35,-.9],twist:0,lean:0,crouch:0,lL:0,lR:0}]],{blend:.1});
 smear(K,me,.28,.46,0xbfe4ff,.14);K.at(.4,()=>{const p=K.chest(foe);K.impact(.1,1.8);K.knock(foe,.8,.2);K.ring(p,0xbfe4ff,1.1,.25,.6);streaks(K,p,fwd(K,me),8,0xd8f0ff);spray(K,p,0xffffff,1)});return .4};
// Getsuga Tensho (anime: Zangetsu's one technique: he swings and the reiatsu on the blade flies off as a huge crescent;
// at Bankai strength it is black with a red rim, ep. 59): he raises Zangetsu high over his right shoulder, his
// reiatsu builds on the blade, and he swings it down - a black crescent edged in red tears along the ground into the enemy
MV.getsuga=(K,me,foe)=>{const o0=me.o;
 S3.sword.cut(K,me,[[0,{h:[.12,-.05,.55],d:[0,.25,1]}],[.3,{h:[.3,.62,.05],d:[.2,.8,-.55],twist:.55,lean:-.15,crouch:.25,aL:-1.2,aLz:.3,aLf:-1.1,lL:-.35,lR:.25,look:.1,ease:'io'}],[.5,{h:[.32,.66,0],d:[.22,.75,-.62],twist:.6}],[.58,{h:[.55,.45,.55],d:[.25,1,.15],twist:.3,ease:'in'}],[.64,{h:[-.02,.05,.95],d:[-.5,-.35,.8],twist:-.45,lean:.42,crouch:.2,aL:-.6,aLz:.3,aLf:-.5,lL:-.55,lR:.5,look:-.05,ease:'snap'}],[.74,{h:[-.42,-.3,.48],d:[-.6,-.65,.3],twist:-.65,lean:.48,ease:'out'}],[.95,{h:[-.45,-.42,.35],d:[-.55,-.8,.2],twist:-.55,lean:.35}],[1.3,{h:[.46,-.88,.34],d:[.1,-.38,.92],twist:0,lean:0,crouch:0,aL:-.12,aLz:-.1,aLf:-.3,lL:0,lR:0,look:0}]],{blend:.1,release:false});K.at(1.31,()=>{for(const n of ['twist','lean','crouch','look','lL','lR','aL','aLz','aLf','aLy'])delete me.pose[n];settle(K,me,.45)});
 reiatsu(K,me,.2,.45,GT,GT2,.8);K.at(.25,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.7){const p=tipOf(K,me,Math.random());const s=fxBox(K,.07,.07,.07,Math.random()<.5?GT2:GT,.9);s.position.copy(p);K.add(s,(e2)=>{s.material.opacity=.9*(1-e2.t/.25);return e2.t<.25})}return e.t<.36}));
 smear(K,me,.52,.68,GT2,.14);K.at(.64,()=>{if(me.o!==o0)return;const a=me.pos.clone().addScaledVector(fwd(K,me),.6).setY(.85);getsuga(K,a,K.chest(foe),{R:2.1,th:.62,tilt:.55,rim:0xff2a30,grow:.9});gouge(K,a,foe.pos.clone().addScaledVector(fwd(K,me),1))});
 K.at(.82,()=>{const p=K.chest(foe);K.impact(.14,2.4);K.knock(foe,1.4,.4);K.ring(p,GT2,1.4,.3,.6);K.dust(foe.pos,12,.35,0x5a4a4a,1.2)});
 K.lamp(GT2,(e)=>e.t<1.3&&[K.chest(me).lerp(K.chest(foe),Math.min(1,Math.max(0,(e.t-.62)/.2))),e.t<.3?0:e.t<.95?.45:Math.max(0,.45-(e.t-.95)*1.3)],.5);return .82};
// Hollow Mask (anime: he drags his hand down across his face and the mask forms from black-red reiatsu; with it on his
// eyes turn yellow on black and his power surges): he raises his left hand to his face, claws it down, black reiatsu
// gathers and the white mask with the red stripes forms; it stays a while, then cracks and crumbles away
MV.hollow_mask=(K,me)=>{const o0=me.o;me.flags.hold=K.now()+1.4;
 swing(K,me,[[0,{...G0}],[.25,{aL:-2.6,aLz:-.5,aLf:-1.9,look:-.1,crouch:.1,lean:-.05}],[.45,{aL:-2.4,aLz:-.45,aLf:-1.7,look:.15}],[.65,{aL:-.6,aLz:.1,aLf:-.6,look:-.2,crouch:.2,lean:.15},'in'],[.9,{aL:-.3,aLz:.35,aLf:-.6,look:0,crouch:.25,lean:.1,aR:-.4,aRz:-.4}],[1.2,G0]],{hold:.1,rate:26});
 reiatsu(K,me,.3,.8,GT,GT2,.95);
 K.at(.55,()=>{if(me.o!==o0||!me.b.mask)return;const m=me.b.mask;m.visible=true;m.scale.set(1,.05,1);K.add(K.group(),(e)=>{if(!m.parent)return false;m.scale.y=Math.min(1,.05+e.t/.18);return e.t<.2});K.impact(.06,1.4);K.ring(K.head(me),GT2,.7,.2,.6)});
 K.at(.6,()=>K.aura(me,1.0,1.1,0x2a0a12,GT2));
 // it lasts, then cracks and falls away in pieces
 K.at(4.2,()=>{const m=me.b.mask;if(!m||!m.visible||me.fig==='ichigo_vasto')return;m.visible=false;const p=K.head(me).addScaledVector(fwd(K,me),.15);for(let i=0;i<8;i++){const s=fxBox(K,.06,.05,.02,i%3?WHITE:RED,1);s.position.copy(p).add(K.V((Math.random()-.5)*.2,(Math.random()-.5)*.2,0));const v=K.V((Math.random()-.5)*1.5,1+Math.random(),(Math.random()-.5)*1.5);K.add(s,(e,dt)=>{v.y-=9.8*dt;s.position.addScaledVector(v,dt);s.rotation.x+=dt*8;s.material.opacity=1-e.t/.7;return e.t<.7})}});
 K.lamp(GT2,(e)=>e.t<1.4&&[K.chest(me),e.t<.4?0:e.t<1.0?.4:Math.max(0,.4-(e.t-1.0)*1.0)],.45);return 0};
// Flash Step (anime: Shunpo, he moves faster than the eye; the owner 12-14: like his first Bankai fight with Byakuya, ep. 59,
// where Ichigo runs rings round Byakuya so fast that a ring of moving afterimage clones surrounds him): he blurs in to
// the enemy and races round them a turn and a half, every stop leaving an afterimage of himself in a different stance -
// the clones keep drifting round the enemy as they fade, so for a moment the enemy is ringed by Ichigos - then he flashes
// back to where he started and lands in his stance
MV.flash_step=(K,me,foe)=>{const o0=me.o,home=me.pos.clone(),C=foe.pos.clone().setY(0);me.flags.hold=K.now()+1.75;
 const a0=Math.atan2(home.x-C.x,home.z-C.z),R=1.75,N=11,dt=.075,t0=.14,turn=Math.PI*2.6,dirS=Math.random()<.5?1:-1;
 const at=k=>{const a=a0+dirS*turn*k;return C.clone().add(K.V(Math.sin(a)*R,0,Math.cos(a)*R))};
 // the stances the clones are caught in: guard, blade raised, low lunge, overhead, side cut
 const ST=[{crouch:.25,lean:.3,aR:-.4,aRz:-.3,sw:-.8,aL:.3},{aR:-2.4,aRz:-.2,aRf:-.4,aL:-.6,lean:-.05,crouch:.05},{crouch:.4,lean:.45,aR:-1.4,aRz:.3,aRf:-.2,aL:.6,lL:-.5,lR:.35},{aR:-2.9,aRz:.1,aRf:-.9,aL:-2.7,aLz:-.2,lean:-.1},{twist:.5,aR:-1.3,aRz:-1.0,aRf:-.3,aL:.2,lean:.2,crouch:.15}];
 const stance=(p,d)=>{for(const q of ST)for(const k in q)delete me.pose[k];K.pose(me,p,d)};stance(ST[0],.3);
 const face=p=>{me.o.rotation.y=Math.atan2(C.x-p.x,C.z-p.z)};
 const blink=(from,to)=>{for(let j=0;j<5;j++){const s=fxBox(K,.04,.04,.5,0xe8eef8,.6);s.position.copy(from).lerp(to,j/5).setY(.35+j*.22);s.lookAt(to.clone().setY(s.position.y));K.add(s,(e)=>{s.material.opacity=.6*(1-e.t/.18);return e.t<.18})}};
 // a clone left behind keeps sliding round the enemy in his direction, slowing as it fades
 const clone=(life,op)=>{const c=ghostOf(K,me,life,op,true);const w=dirS*1.6;K.add(K.group(),(e,d)=>{if(!c.parent)return false;d=d||.016;const da=w*d*Math.max(0,1-e.t/life);const q=c.position.clone().sub(C);c.position.copy(C).add(q.applyAxisAngle(K.V(0,1,0),da));c.rotation.y+=da;return e.t<life})};
 K.at(.06,()=>{if(me.o!==o0)return;clone(.35,.5);const p=at(0);blink(me.pos,p);me.pos.copy(p);me.vel.set(0,0,0);face(p);K.dust(p,3,.2,0xb8b0a0,.6)});
 for(let i=1;i<=N;i++)K.at(t0+i*dt,()=>{if(me.o!==o0)return;stance(ST[i%ST.length],.4);clone(.6,.6);const from=me.pos.clone(),p=at(i/N);me.pos.copy(p);me.vel.set(0,0,0);face(p);if(i%3===0)K.dust(p,2,.18,0xb8b0a0,.5);
  // a pale streak along the ring between stops
  const s=fxBox(K,.03,.03,from.distanceTo(p),0xe8eef8,.45);s.position.copy(from).lerp(p,.5).setY(.9);s.lookAt(p.clone().setY(.9));K.add(s,(e)=>{s.material.opacity=.45*(1-e.t/.15);return e.t<.15})});
 // the enemy, ringed, can't tell which one is real: it turns its head after them
 K.at(t0+.2,()=>K.pose(foe,{look:.25,twist:.35*dirS},.4));K.at(t0+.6,()=>K.pose(foe,{look:.2,twist:-.35*dirS},.4));
 K.at(t0+(N+1)*dt+.05,()=>{if(me.o!==o0)return;clone(.45,.5);blink(me.pos,home);me.pos.copy(home);me.vel.set(0,0,0);face(home);stance(ST[0],.35);K.dust(home,4,.2,0xb8b0a0,.6)});return 0};
// Substitute Badge (anime: the wooden Soul Reaper badge with the skull; it pulls his soul out of his body and, held
// up, glows red with reiatsu, ep. 348): he holds the badge up in his left hand, it glows red, and a band of red
// reiatsu sweeps out round him as a guard
MV.badge=(K,me)=>{S3.tj.body(K,me,[[.3,{lean:-.12,twist:-.2,lL:.1,lR:-.08}],[1.2,{lean:-.12,twist:-.2,lL:.1,lR:-.08}],[1.5,{}]]);const o0=me.o;const bd=K.group(K.box(.16,.18,.03,0x8a5a2a,0,0,0),K.box(.1,.1,.035,0xe8e0d0,0,.01,0),K.box(.03,.03,.037,0x101010,-.025,.02,0),K.box(.03,.03,.037,0x101010,.025,.02,0),K.box(.04,.015,.037,0x101010,0,-.025,0));
 swing(K,me,[[0,{...G0}],[.3,{aL:-1.9,aLz:.0,aLf:-1.0,look:.08}],[1.2,{aL:-1.9,aLz:0,aLf:-1.0}],[1.45,G0]],{hold:.1,rate:20});bd.position.copy(K.hand(me,'aL'));
 K.at(.2,()=>K.add(bd,(e)=>{if(me.o!==o0)return false;bd.position.copy(K.hand(me,'aL',.06));bd.lookAt(K.head(me).lerp(K.s.cam.position,.0).add(fwd(K,me).multiplyScalar(-2)));const g=Math.min(1,e.t/.3);bd.children[0].material.color.setHex(e.t>.3?0xd8402a:0x8a5a2a);return e.t<1.15}));
 K.at(.5,()=>{K.flatRing(me.pos.clone().setY(.1),RED,1.2,.4,.6);K.aura(me,.7,.9,0x8a1a1a,0xff6a4a)});
 K.lamp(RED,(e)=>e.t<1.3&&[K.hand(me,'aL'),e.t<.3?0:e.t<1?.35:Math.max(0,.35-(e.t-1)*1.2)],.4);return 0};
// Kon (anime: the mod soul in a stuffed lion; in Ichigo's body he is all legs - his strength is his kick): Kon pops in,
// hops toward the enemy and lands a flying kick, then scampers back to Ichigo and bounces on his shoulder
MV.kon=(K,me,foe)=>{const f=fwd(K,me),ent=me.pos.clone().add(K.V(.9,0,0)),hit=spotBy(K,me,foe,.55);const n=spawn(K,'kon',ent,K.toward(me));n.rate=26;
 const a=ent.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;const tk=clamp01(e.t/.46),k=tk*tk*(3-2*tk),leap=clamp01((tk-.34)/.66);n.o.position.lerpVectors(a,hit,k);n.o.position.y=.46*leap+.34*Math.sin(Math.PI*.85*leap)+.11*Math.abs(Math.sin(tk*Math.PI*5))*(1-leap);n.o.rotation.y=Math.atan2(hit.x-a.x,hit.z-a.z);n.o.rotation.x=-.32*leap;n.b.tailPlush.rotation.z=Math.sin(tk*Math.PI*4)*.16;n.b.head.rotation.x=.11*leap;return tk<1});
 K.at(.34,()=>{n.pose={lR:-1.65,lL:.58,aR:-.95,aL:-.72}});K.at(.46,()=>{const p=K.chest(foe).add(K.V(0,-.3,0));K.impact(.06,1.2);K.knock(foe,.4,.1);K.ring(p,0xffffff,.6,.18,.6);spray(K,p,0xffe080,1)});
 K.at(.6,()=>{n.pose={};n.o.rotation.x=0;n.b.head.rotation.x=0;const b0=n.o.position.clone();const sh=me.pos.clone().add(K.V(.35,1.55,0));K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.4);n.o.position.lerpVectors(b0,sh,k);n.o.position.y+=Math.sin(k*Math.PI)*.6;n.o.rotation.y=Math.atan2(sh.x-b0.x,sh.z-b0.z);return k<1})});
 K.at(1.05,()=>{const s0=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.position.copy(s0);n.o.position.y+=Math.abs(Math.sin(e.t*12))*.1;return e.t<.5})});
 K.at(1.6,()=>{const s0=n.o.position.clone(),out=s0.clone().add(K.V(1.5,-1.55,0)).addScaledVector(f,-1.5);K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.5);n.o.position.lerpVectors(s0,out,k);n.o.position.y=Math.max(0,n.o.position.y)+Math.abs(Math.sin(k*9))*.2;n.o.rotation.y=Math.atan2(out.x-s0.x,out.z-s0.z);if(k>=1){n.o.parent.remove(n.o);return false}return true})});
 K.at(.8,()=>{const p=K.chest(me);for(let i=0;i<6;i++){const s=fxBox(K,.06,.06,.06,0x8af0aa,.9);s.position.copy(p).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.6,(Math.random()-.5)*.4));K.add(s,(e)=>{s.position.y+=.012;s.material.opacity=.9*(1-e.t/.5);return e.t<.5})}});return .46};
// Bankai (anime: he holds Zangetsu out at arm's length, gripping his right forearm with his left hand, and calls
// "Bankai" - reiatsu erupts in a black-red column and when it clears he stands in the long black coat holding Tensa
// Zangetsu): he extends the blade, braces his arm, the black-red reiatsu bursts up round him in a column of smoke,
// and he steps out of it in the coat with the slim black sword. Later uses: the reiatsu flares round him again.
MV.bankai=(K,me)=>{const o0=me.o,first=me.fig!=='ichigo_bankai';me.flags.hold=K.now()+1.8;
 swing(K,me,[[0,{...G0}],[.3,{aR:-1.55,aRz:-.05,aRf:0,sw:0,aL:-1.3,aLz:-.55,aLf:-1.1,twist:-.25,crouch:.18,lean:.05,lL:-.3,lR:.3}],[1.0,{aR:-1.55,aRz:-.05,aRf:0,sw:0,aL:-1.3,aLz:-.55,aLf:-1.1,twist:-.25,crouch:.18}]],{hold:.05,rate:20,release:false});
 reiatsu(K,me,.4,1.1,GT,GT2,1);
 K.at(.55,()=>{const c=me.pos.clone();const T=K.T;// the column: one tall lathe of black smoke with a red edge rising round him
  const col=new T.Mesh(new T.CylinderGeometry(.42,.62,2.7,14,1,true),K.BM(0x0c080a,.93));col.material.side=T.DoubleSide;col.material.depthWrite=false;col.castShadow=false;const rim=new T.Mesh(new T.CylinderGeometry(.47,.68,2.7,14,1,true),K.BM(GT2,.22));rim.material.side=T.DoubleSide;rim.material.depthWrite=false;
  rim.renderOrder=5;col.renderOrder=6;const g=K.group(col,rim);g.position.copy(S3.kit.off(c,-.95)).setY(1.35);g.scale.set(.2,.1,.2);K.add(g,(e)=>{const k=clamp01(e.t/.25);g.scale.set(.2+k*.9,k,.2+k*.9);g.rotation.y+=.08;const out=e.t>.7?clamp01((e.t-.7)/.4):0;col.material.opacity=.93*(1-out);rim.material.opacity=.22*(1-out);if(Math.random()<.9){const q=fxBox(K,.22,.22,.22,Math.random()<.08?GT2:0x141014,.85);q.position.copy(c).add(K.V((Math.random()-.5)*1.2,Math.random()*2.4,(Math.random()-.5)*1.2));K.add(q,(e2)=>{q.position.y+=.03;q.scale.multiplyScalar(1.02);q.material.opacity=.85*(1-e2.t/.5);return e2.t<.5})}g.scale.x=g.scale.z=(.2+k*.9)*(1+out*.6);return e.t<1.1});
  K.impact(.12,2.2);K.flatRing(c.setY(.1),GT2,2.2,.5,.6);K.dust(me.pos,16,.45,0x3a2a2e,1.6)});
 K.at(.9,()=>{me.ichBase='ichigo_bankai';me.ichTok=null;formTo(K,me,'ichigo_bankai');const m=me;m.flags.hold=K.now()+.9;K.pose(m,{aR:-1.2,aRz:-.15,aRf:-.2,sw:-.2,aL:-.2,aLz:.25,crouch:.05,look:.05},.9);m.prate=14});
 K.lamp(GT2,(e)=>e.t<1.8&&[K.chest(me),e.t<.5?0:e.t<1.3?.55:Math.max(0,.55-(e.t-1.3)*1.2)],.6);return 0};
// Tensa Zangetsu (anime: Bankai compresses all his power into the slim black blade - his speed is the weapon; he
// strikes so fast he seems to be in two places, ep. 302): he blurs in, cuts once in passing, reappears on the other
// side and cuts again on the way back - two black-red cuts crossing the enemy
MV.tensa=(K,me,foe)=>{if(me.fig!=='ichigo_bankai'){me.ichBase='ichigo_bankai';me.ichTok=null;formTo(K,me,'ichigo_bankai')}const o0=me.o,f=fwd(K,me),sd=K.V(f.z,0,-f.x),home=me.pos.clone();me.flags.hold=K.now()+1.3;
 const s1=foe.pos.clone().addScaledVector(f,.9+S3.far(K)).addScaledVector(sd,.4),s2=spotBy(K,me,foe,.95).addScaledVector(sd,-.3);
 S3.sword.cut(K,me,[[0,{h:[.35,.05,-.05],d:[.05,0,1],twist:.5,lean:.35,crouch:.3}],[.1,{h:[.3,.1,.2],d:[0,0,1],twist:.6,ease:'in'}],[.18,{h:[.05,.15,1.05],d:[0,-.03,1],twist:-.3,lean:.5,ease:'snap'}],[.26,{h:[.0,.16,1.0],d:[-.1,0,1],ease:'out'}],[.36,{h:[-.5,.22,.5],d:[-.9,.1,-.2],twist:-.4,lean:.3}],[.44,{h:[-.3,.2,.85],d:[-.6,0,.75],ease:'in'}],[.5,{h:[.35,.2,.9],d:[.8,0,.55],twist:.7,lean:.45,ease:'snap'}],[.62,{h:[.6,.15,.4],d:[.9,0,-.3],ease:'out'}],[.8,{h:[.4,.05,.45],d:[.5,-.1,.75],twist:.2,lean:.15}],[1.1,{h:[.12,-.05,.55],d:[0,.25,1],twist:0,lean:0,crouch:0}]],{blend:.06});
 const jump=(t,to)=>K.at(t,()=>{if(me.o!==o0)return;ghostOf(K,me,.35,.55);const a=me.pos.clone();for(let j=0;j<6;j++){const s=fxBox(K,.05,.05,.6,j%2?GT2:0x1a1a22,.8);s.position.copy(a).lerp(to,j/6).setY(.6+j*.12);s.lookAt(to.clone().setY(s.position.y));K.add(s,(e)=>{s.material.opacity=.8*(1-e.t/.25);return e.t<.25})}me.pos.copy(to);me.vel.set(0,0,0);face({o:me.o},foe.pos)});
 jump(.14,s1);jump(.46,s2);K.at(.9,()=>{if(me.o===o0){dashTo(K,me,home,0,.2,.4);K.at(.22,()=>{if(me.o===o0)me.o.rotation.y=me.face})}});
 const cut=(t,tilt)=>K.at(t,()=>{const p=K.chest(foe);K.impact(.07,1.6);K.knock(foe,.3,.1);const m=fxBox(K,1.5,.06,.06,GT2,.95);m.position.copy(p);m.rotation.set(0,Math.atan2(f.x,f.z)+Math.PI/2,tilt);const m2=fxBox(K,1.3,.03,.065,0x101014,1);m2.position.copy(p);m2.rotation.copy(m.rotation);
  for(const q of [m,m2])K.add(q,(e)=>{q.scale.x=1+e.t*.6;q.material.opacity=(q===m?.95:1)*(1-e.t/.35);return e.t<.35});spray(K,p,0xd02a2a,1)});
 cut(.2,.6);cut(.52,-.6);return .2};
// Mugetsu (anime ep. 309, the Final Getsuga Tensho): he becomes Getsuga itself - hair far past his waist, a bare chest
// bound in black strips, black reiatsu rising off him like smoke. He lifts his right hand and the black reiatsu
// pours out of it into a long black blade; one downward slash, and a black darkness spreads out of the cut and
// swallows everything in front of him, tall black shapes rising inside it, before it thins away.
// Here: the dark reiatsu wraps him, he raises his hand and the blade grows out of it to twice its length, he cuts
// down, a giant black crescent leaves the blade and bursts into a dome of darkness over the enemy, black pillars
// rising through it; then the form drains away to his lasting form (Shikai, or Bankai if he called it).
MV.mugetsu=(K,me,foe)=>{const back=tempForm(K,me,'ichigo_mugetsu');const o0=me.o,f=fwd(K,me),stay=me.mugStay||0,fin=me.mugFin;me.mugStay=0;me.mugFin=0;me.flags.hold=K.now()+2.7+stay;const T=K.T;
 S3.sword.cut(K,me,[[0,{h:[.38,-.55,.05],d:[.05,-1,.12],aL:0,aLz:.12,look:-.3,crouch:.05}],[.55,{h:[.38,-.55,.05],d:[.05,-1,.12],look:-.25}],[.85,{h:[.15,.78,.1],d:[.05,.85,-.5],aL:-.3,aLz:.3,look:.15,lean:-.12,crouch:.1,ease:'io'}],[1.15,{h:[.15,.82,.04],d:[.05,.7,-.7]}],[1.24,{h:[.12,.62,.42],d:[.03,1,.25],ease:'in'}],[1.3,{h:[.05,.02,.95],d:[-.03,-.3,1],twist:-.35,lean:.42,crouch:.28,look:-.05,lL:-.45,lR:.4,ease:'snap'}],[1.38,{h:[.03,-.2,.86],d:[0,-.62,.78],lean:.46,ease:'out'}],[1.9,{h:[.03,-.22,.84],d:[0,-.64,.76],twist:-.3,lean:.4}],[2.3,{h:[.35,-.42,.3],d:[.1,-.9,.4],twist:0,lean:.1,crouch:.1,lL:0,lR:0,look:0}]],{blend:.1});
 // black reiatsu rising off him: one continuous smoky sheath, plus wisps
 reiatsu(K,me,0,1.4,0x060608,0x1a1420,1);
 // the blade grows out of his hand to twice its length while his arm is raised
 K.at(.6,()=>K.add(K.group(),(e)=>{if(me.o!==o0||!me.b.blade)return false;const k=clamp01(e.t/.45);me.b.blade.scale.y=1+k*1.0;me.b.bladeLen=1.2*(1+k);
  if(Math.random()<.8){const p=tipOf(K,me,Math.random());const q=fxBox(K,.06,.16,.06,0x050507,.85);q.position.copy(p);K.add(q,(e2)=>{q.position.y+=.015;q.material.opacity=.85*(1-e2.t/.3);return e2.t<.3})}return e.t<1.2}));
 smear(K,me,1.16,1.34,0x08080c,.2);
 // the darkness: a giant black crescent out of the cut that bursts into a dome over the enemy, pillars rising through it
 K.at(1.3,()=>{if(me.o!==o0)return;const a=me.pos.clone().addScaledVector(f,.7).setY(1.2);getsuga(K,a,K.chest(foe),{R:2.2,th:.9,tilt:.2,col:0x040406,rim:0x2a2234,dur:.22,grow:.5});K.impact(.2,3.0)});
 K.at(1.5,()=>{const c=foe.pos.clone();const dome=new T.Mesh(new T.SphereGeometry(1,20,12),K.BM(0x040406,.9));dome.material.depthWrite=false;dome.castShadow=false;dome.position.copy(c);dome.scale.setScalar(.2);
  const P=[];for(let i=0;i<9;i++){const pl=fxBox(K,.18+Math.random()*.15,1,.18+Math.random()*.15,i%3?0x020203:0x1a1622,.95);const ang=i/9*Math.PI*2,r=.4+Math.random()*1.3;pl.position.set(c.x+Math.cos(ang)*r,0,c.z+Math.sin(ang)*r);pl.rotation.set((Math.random()-.5)*.3,Math.random()*3,(Math.random()-.5)*.3);pl.scale.y=.01;P.push([pl,2.5+Math.random()*2.5,Math.random()*.25])}
  if(fin)dome.visible=false;K.add(dome,(e)=>{const g=e.t<.25?ease(e.t/.25):1,out=e.t>1.0?clamp01((e.t-1.0)/.45):0;dome.scale.set(2.6*g*(1+out*.2),1.9*g*(1-out*.4),2.6*g*(1+out*.2));dome.material.opacity=.9*(1-out);return e.t<1.45});
  for(const [pl,h,d] of P)K.add(pl,(e)=>{const k=clamp01((e.t-d)/.2),out=e.t>1.0?clamp01((e.t-1.0)/.4):0;pl.scale.y=Math.max(.01,h*k);pl.position.y=pl.scale.y/2;pl.material.opacity=.95*(1-out);return e.t<1.4});
  K.knock(foe,2.4,.6);K.dust(foe.pos,20,.5,0x1a1a1e,1.8);K.flatRing(c.setY(.08),0x1a1622,3,.5,.6)});
 K.lamp(0x2a2040,(e)=>e.t<2.8&&[K.chest(foe),e.t<1.4?0:e.t<2.3?.3:Math.max(0,.3-(e.t-2.3)*.6)],.35);
 // afterwards the form drains away
 K.at(2.45+stay,()=>{if(back()){K.pose(me,{crouch:.3,lean:.35,look:-.25,aR:.2,aL:.2},.8);for(let i=0;i<10;i++){const s=fxBox(K,.08,.08,.08,0x101014,.9);s.position.copy(me.pos).add(K.V((Math.random()-.5)*.6,Math.random()*1.8,(Math.random()-.5)*.6));K.add(s,(e)=>{s.position.y+=.02;s.material.opacity=.9*(1-e.t/.6);return e.t<.6})}}});return 1.5};
// Complete Fullbring (anime: the Substitute badge becomes his Fullbring - white armour striped in black over him and
// the blade at his hand, ep. 343-348): he holds out the badge, light pours out of it and wraps him, and he stands in
// the white Fullbring armour; it lasts a few seconds and falls away to his uniform
MV.complete_fullbring=(K,me)=>{S3.tj.body(K,me,[[.3,{crouch:.15,lean:.1,twist:-.15}],[.7,{crouch:.12,lean:.08}],[1.0,{}]]);let back=null;me.flags.hold=K.now()+1.2;const o0=me.o;
 swing(K,me,[[0,{...G0}],[.3,{aL:-1.6,aLz:.1,aLf:-.4,look:.1}],[.7,{aL:-1.6,aLz:.1,aLf:-.4}],[.9,G0]],{hold:.05,rate:22});
 K.at(.3,()=>{if(me.o!==o0)return;const p=K.hand(me,'aL',.05);for(let i=0;i<18;i++)K.at(i*.02,()=>{const a=Math.random()*Math.PI*2,r=.6+Math.random()*.4,y=Math.random()*1.7;const s=fxBox(K,.04,.25,.04,i%3?0xf0f4ff:0x6ad0a0,.85);s.position.copy(me.pos).add(K.V(Math.cos(a)*r,y,Math.sin(a)*r));const to=me.pos.clone().add(K.V(0,y,0));K.add(s,(e)=>{const k=clamp01(e.t/.3);s.position.lerp(to,k*.25);s.material.opacity=.85*(1-k);return k<1})})});
 K.at(.72,()=>{back=tempForm(K,me,'ichigo_fullbring');K.ring(K.chest(me),0xf0f4ff,1.1,.25,.6);K.flatRing(me.pos.clone().setY(.1),0xf0f4ff,1.2,.3,.5)});
 K.at(3.2,()=>{if(back&&back()){for(let i=0;i<10;i++){const s=fxBox(K,.06,.06,.02,WHITE,1);s.position.copy(K.chest(me)).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.6,(Math.random()-.5)*.3));const v=K.V((Math.random()-.5)*1.5,.5+Math.random(),(Math.random()-.5)*1.5);K.add(s,(e,dt)=>{v.y-=9.8*dt;s.position.addScaledVector(v,dt);s.material.opacity=1-e.t/.6;return e.t<.6})}}});return 0};
// Hollow Ichigo: Cero (anime: in his Vasto Lorde form - white body, two horns, the long orange mane - he crouches like
// an animal and fires a Cero, a black beam rimmed in red, from between his horns, ep. 271-272): he drops into the
// Hollow form on all fours, a red-black sphere gathers between his horns, and he fires it straight through the enemy
MV.hollow_rampage=(K,me,foe)=>{const back=tempForm(K,me,'ichigo_vasto');const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+1.9;
 swing(K,me,[[0,{crouch:.45,lean:.75,aR:-.9,aRz:-.3,aRf:-.4,aL:-.9,aLz:.3,aLf:-.4,look:-.3,lL:-.4,lR:.2}],[.6,{crouch:.5,lean:.8,look:-.45}],[.78,{crouch:.45,lean:.7,look:-.5}],[1.3,{crouch:.45,lean:.7,look:-.5}],[1.6,{crouch:.2,lean:.2,look:0}]],{hold:.1,rate:20});
 reiatsu(K,me,0,1.4,GT,GT2,.8);
 const orb=K.group(K.glow(.2,GT2,.85),K.glow(.12,0x100508,1));orb.children.forEach(m=>m.castShadow=false);orb.scale.setScalar(.1);orb.position.copy(K.head(me));
 K.at(.15,()=>K.add(orb,(e)=>{if(me.o!==o0)return false;orb.position.copy(K.head(me).addScaledVector(f,.35).add(K.V(0,.15,0)));orb.scale.setScalar(Math.min(1.6,.1+e.t*2.4));orb.rotation.y+=.3;return e.t<.68}));
 K.at(.83,()=>{if(me.o!==o0)return;const a=K.head(me).addScaledVector(f,.35).add(K.V(0,.15,0)),b=K.chest(foe).addScaledVector(f,2.5),T=K.T;const L=a.distanceTo(b);
  const pt=()=>K.head(me).addScaledVector(f,.35).add(K.V(0,.15,0));S3.kit.beam(K,pt,b,.34,.65,GT2,0x1a0408,{grow:.12});for(let i=0;i<3;i++)S3.kit.sweep(K,[a,a.clone().lerp(b,.5).add(K.V(0,(i-1)*.3,0)),b],.2,'rfire',[0x100206,0xd01828,0xff9a90],.12,.62);K.impact(.14,2.6)});
 K.at(.92,()=>{const p=K.chest(foe);K.knock(foe,1.6,.4);K.ring(p,GT2,1.4,.3,.6);K.dust(foe.pos,12,.4,0x4a3a3a,1.2)});
 K.lamp(GT2,(e)=>e.t<1.7&&[K.head(me),e.t<.2?0:e.t<1.3?.5:Math.max(0,.5-(e.t-1.3)*1.2)],.55);
 K.at(1.75,()=>back());return .92};
// Getsuga Jujisho (anime: a cross-shaped Getsuga - two crescents fired crossing each other, blazing gold-white): he cuts
// one diagonal, then the other in the same breath, and the two Getsuga fuse into a burning cross that flies into the enemy
MV.getsuga_jujisho=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);
 S3.sword.cut(K,me,[[0,{h:[.12,-.05,.55],d:[0,.25,1]}],[.25,{h:[-.3,.6,.1],d:[-.35,.75,-.55],twist:-.4,crouch:.22,lean:-.1,lL:-.3,lR:.2,ease:'io'}],[.34,{h:[-.2,.45,.45],d:[-.3,.95,.1],ease:'in'}],[.4,{h:[.1,.05,.95],d:[.55,-.35,.8],twist:.35,lean:.35,ease:'snap'}],[.47,{h:[.4,-.25,.55],d:[.6,-.65,.35],twist:.5,ease:'out'}],[.56,{h:[.5,.6,.05],d:[.3,.7,-.65],twist:.55,lean:.1}],[.62,{h:[.4,.45,.4],d:[.3,.95,.1],ease:'in'}],[.66,{h:[0,.05,.95],d:[-.55,-.35,.8],twist:-.35,lean:.4,crouch:.2,lL:-.5,lR:.45,ease:'snap'}],[.74,{h:[-.42,-.3,.45],d:[-.6,-.65,.3],twist:-.6,lean:.45,ease:'out'}],[1.05,{h:[-.1,-.1,.6],d:[-.2,-.2,1],twist:-.2,lean:.15}],[1.3,{h:[.12,-.05,.55],d:[0,.25,1],twist:0,lean:0,crouch:0,lL:0,lR:0}]],{blend:.1});
 smear(K,me,.28,.42,0xffc040,.14);smear(K,me,.54,.68,0xffc040,.14);
 K.at(.68,()=>{if(me.o!==o0)return;const a=me.pos.clone().addScaledVector(f,.6).setY(.95),to=K.chest(foe);for(const t of [Math.PI/4,-Math.PI/4])getsuga(K,a,to,{R:1.05,tilt:t,face:true,col:0xffb028,rim:0xfff4c0,th:.32,dur:.34})});
 K.at(.9,()=>{const p=K.chest(foe);K.impact(.14,2.4);K.knock(foe,1.3,.3);K.ring(p,0xffd060,1.4,.3,.6);for(let i=0;i<12;i++){const s=fxBox(K,.05,.05,.05,i%2?0xffe080:0xffa020,.95);s.position.copy(p);const v=K.V((Math.random()-.5)*4,(Math.random()-.2)*3,(Math.random()-.5)*4);K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.material.opacity=.95*(1-e.t/.5);return e.t<.5})}});
 K.lamp(0xffb040,(e)=>e.t<1.3&&[K.chest(me).lerp(K.chest(foe),Math.min(1,Math.max(0,(e.t-.68)/.22))),e.t<.6?0:e.t<1?.5:Math.max(0,.5-(e.t-1)*1.6)],.55);return .9};

// friends
const FR=(K,me,dx=1.2,df=0)=>me.pos.clone().add(K.V(dx,0,0)).addScaledVector(fwd(K,me),df);
// Orihime: Soten Kisshun (anime: two of her hairpin fairies fly out and spread a golden oval shield over the injured,
// rejecting the damage): Orihime runs up behind Ichigo, raises her hands, two little lights leave her hairpins and a
// golden dome forms over him, glowing; she lowers her hands and it fades
MV.orihime=(K,me,foe)=>{const X=S3.kit,T=K.T,f=fwd(K,me),R=K.V(1,0,0).applyAxisAngle(K.V(0,1,0),X.yaw()),C=K.V(0,0,1).applyAxisAngle(K.V(0,1,0),X.yaw()),spot=me.pos.clone().addScaledVector(R,1.55).addScaledVector(C,-.25),ent=spot.clone().addScaledVector(R,2.4);const n=spawn(K,'orihime',ent,K.toward(me));n.rate=20;enterRun(K,n,ent,spot,0,.4);
 // she turns to him with both palms out over him, eyes on the wound
 K.at(.42,()=>{face(n,me.pos);n.pose={aR:-1.4,aRz:-.3,aRf:-.2,aL:-1.4,aLz:.3,aLf:-.2,look:.1}});
 // the two fairies leave her hairpins: Ayame in her long red dress, Shun'o with his dark topknot; each a hand tall, with
 // leaf-shaped wings, and they hold the shield up between them
 const fairy=(dress,hair)=>{const g=K.group(X.mesh(X.lump(.1,.2,.09,.9),K.M(dress)),X.mesh(X.lump(.1,.1,.1,1),K.M(0xf4cfae)),X.mesh(X.lump(.12,.08,.12,1),K.M(hair)));g.children[1].position.y=.15;g.children[2].position.set(0,.19,-.015);for(const s of [-1,1]){const w=X.mesh(new T.CircleGeometry(.1,14),K.BM(0xfff0b0,.75));w.scale.set(.6,1.35,1);w.position.set(s*.1,.06,-.05);w.rotation.z=-s*.7;w.material.side=T.DoubleSide;g.add(w);g.userData['w'+s]=w}return g};
 K.at(.46,()=>{n.o.updateMatrixWorld(true);const h0=n.o.position.clone().add(K.V(0,1.5,0));[[0xc83a4a,0x2a2030,-1],[0x3a7a5a,0x1e1a22,1]].forEach(([d,h,s])=>{const w=fairy(d,h);K.add(w,e=>{const k=ease(clamp01(e.t/.28)),to=me.pos.clone().addScaledVector(R,s*1.02).add(K.V(0,1.25+Math.sin(e.t*5+s)*.05,0)).addScaledVector(C,.15);const out=e.t>1.35?ease(clamp01((e.t-1.35)/.25)):0;w.position.lerpVectors(h0,to,k).lerp(h0,out);w.position.y+=Math.sin(k*Math.PI)*.35;w.rotation.y=X.yaw()-s*.5;for(const q of [-1,1])w.userData['w'+q].rotation.y=Math.sin(e.t*40)*.7*q;w.scale.setScalar(1.25*(1-out*.8));return e.t<1.6});X.halo(K,()=>w.position,.32,1.5,0xffc83a,{o:.8})})});
 // one smooth half-oval of clear gold light over his whole body: no pattern on it
 K.at(.66,()=>{const dome=X.mesh(new T.SphereGeometry(1,48,32,0,Math.PI*2,0,Math.PI/2),new T.ShaderMaterial({uniforms:{o:{value:0}},transparent:true,depthWrite:false,vertexShader:'varying vec3 vN;varying float vY;void main(){vN=normalize(normalMatrix*normal);vY=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float o;varying vec3 vN;varying float vY;void main(){float f=1.-abs(normalize(vN).z);vec3 c=mix(vec3(1.,.62,.08),vec3(1.,.9,.5),pow(f,2.));gl_FragColor=vec4(c,o*(.34+.6*pow(f,2.4)));}'}));dome.material.userData.own=true;dome.renderOrder=5;const rim=new T.Mesh(new T.TorusGeometry(1,.022,8,48),K.BM(0xffe890,.95));rim.rotation.x=Math.PI/2;const g=K.group(dome,rim);
  K.add(g,(e)=>{g.position.copy(me.pos).setY(.04);const s=e.t<.25?ease(e.t/.25):e.t>1.05?Math.max(.01,1-(e.t-1.05)/.25):1;g.scale.set(.86*s+.001,2.15*s+.001,.86*s+.001);rim.scale.set(1,1,1);dome.material.uniforms.o.value=.95+Math.sin(e.t*7)*.05;return e.t<1.3});X.streaks(K,()=>me.pos.clone(),16,.9,1,0xffe08a,{up:1,cycle:.7,w:.035,len:.12})});
 K.lamp(0xffc040,(e)=>e.t<1.9&&[K.chest(me),e.t<.6?0:e.t<1.6?.45:Math.max(0,.45-(e.t-1.6)*1.4)],.45);
 K.at(1.55,()=>{n.pose={...REST}});S3.ex(K,n,me,1.75,'run',{dir:R,speed:7,dist:6.5,lean:.25});return 0};
// Chad: Brazo Izquierda del Diablo (anime: his left arm, white armour with red, unleashes La Muerte - a punch whose
// blast takes the shape of a huge skull): Chad steps in beside Ichigo, draws back the white arm and punches; a white
// skull-shaped blast bursts from his fist into the enemy
MV.chad=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,1.6,-1.6),spot=spotBy(K,me,foe,1.7,.7);const n=spawn(K,'chad',ent,K.toward(me));n.rate=22;n.full=true;enterRun(K,n,ent,spot,0,.45);
 K.at(.46,()=>{face(n,foe.pos);n.rate=34;n.pose={};swing(K,n,punchKeys(0,{arm:'L',wind:.32,big:1.4,settle:.35,tail:false}),{hold:.3,rate:34})});
 K.at(.78,()=>{const a=K.hand(n,'aL'),p=K.chest(foe),T=K.T;// the skull: a pale dome with two dark eye holes and a jaw, flying out of the fist
  const sk=K.group();const cr=K.ball(.45,0xf4f2ec,0,.1,0,1);cr.material=K.BM(0xf4f2ec,.9);sk.add(cr);for(const x of [-.17,.17]){const e=K.ball(.12,0x100808,x,.05,.36,0);e.material=K.BM(0x100808,1);sk.add(e)}const j=K.box(.5,.18,.3,0xf4f2ec,0,-.3,.12);j.material=K.BM(0xf4f2ec,.9);sk.add(j);
  sk.children.forEach(m=>m.castShadow=false);sk.position.copy(a);sk.lookAt(p);K.add(sk,(e)=>{const k=clamp01(e.t/.2);sk.position.lerpVectors(a,p,k);sk.scale.setScalar(.4+k*.9);sk.children.forEach(m=>m.material.opacity=(e.t>.25?Math.max(0,1-(e.t-.25)/.2):.9));return e.t<.45});
  K.impact(.12,2.2)});
 K.at(.92,()=>{const p=K.chest(foe);K.knock(foe,1.3,.3);K.ring(p,0xffffff,1.3,.3,.6);K.dust(foe.pos,10,.35,0x8a8a80,1.1);streaks(K,p,f,10)});
 K.at(1.5,()=>{n.pose={...REST};n.rate=22;S3.ex(K,n,me,0,'walk',{pre:'thumb',speed:2.8,bob:.03,rate:8})});return .92};
// Uryu: Licht Regen (anime: he leaps high and fires a downpour of 1,200 arrows of blue light from above in a moment):
// Uryu runs in well behind, springs up, draws his bow of light and looses a rain of blue arrows that pours down on the enemy
MV.uryu=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.4,-2.2),spot=FR(K,me,2.2,-1.6);const n=spawn(K,'uryu',ent,K.toward(me));n.rate=22;enterRun(K,n,ent,spot,0,.4);const T=K.T;
 const up=spot.clone().add(K.V(0,2.2,0));K.at(.42,()=>{face(n,foe.pos);n.pose={lL:-.6,lR:.4,crouch:.3};const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.22);n.o.position.lerpVectors(a,up,ease(k));return k<1})});
 // the bow of blue reishi (Ginrei Kojaku's fan of light, simplified): an arc in his left hand, its belly bowed out
 // TOWARD the enemy and the string drawn back to his right hand, aimed down at them
 const bow=K.group();const arc=new T.Mesh(new T.TorusGeometry(.48,.035,4,22,Math.PI*.95),K.BM(0x8ad8ff,.92));arc.castShadow=false;arc.rotation.set(0,-Math.PI/2,-Math.PI*.475);bow.add(arc);
 const str=fxBox(K,.015,.015,1,0xe8f8ff,.9);bow.add(str);bow.visible=false;
 K.at(.58,()=>{n.pose={aL:-1.75,aLz:.05,aLf:0,aR:-1.6,aRz:-.35,aRf:-1.75,lL:-.6,lR:.4,lean:.15};bow.visible=true;K.add(bow,(e)=>{if(!n.o.parent)return false;n.o.updateMatrixWorld(true);const h=K.hand(n,'aL'),tgt=foe.pos.clone().setY(.8);const d=tgt.clone().sub(h).normalize();
   bow.position.copy(h).addScaledVector(d,-.48);bow.lookAt(bow.position.clone().add(d));const pull=K.hand(n,'aR');const lp=bow.worldToLocal(pull.clone());str.position.set(0,0,Math.max(-.3,lp.z));str.scale.set(1,.95/1,1);str.rotation.set(Math.PI/2,0,0);str.scale.set(1,1,1);str.geometry&&0;return e.t<.62})});
 for(let i=0;i<26;i++)K.at(.66+i*.016,()=>{if(!n.o.parent)return;const a=K.hand(n,'aL').add(K.V((Math.random()-.5)*.25,(Math.random()-.5)*.25,(Math.random()-.5)*.25)),to=foe.pos.clone().add(K.V((Math.random()-.5)*1.4,Math.random()*1.4,(Math.random()-.5)*1.4));
  const ar=K.group(fxBox(K,.035,.035,.42,0x8ad8ff,.95),fxBox(K,.06,.06,.08,0xffffff,1));ar.children[1].position.z=.22;ar.position.copy(a);ar.lookAt(to);K.add(ar,(e)=>{const k=clamp01(e.t/.18);ar.position.lerpVectors(a,to,k);if(k>=1){spray(K,to,0xbfe8ff,.5);return false}return true})});
 K.at(.86,()=>{K.impact(.06,1.4);K.knock(foe,.6,.1)});K.at(1.08,()=>{K.impact(.06,1.4);K.ring(K.chest(foe),0x8ad8ff,1.1,.25,.6)});
 // straight back down the moment the volley is loosed, landing in a crouch
 K.at(1.1,()=>{bow.visible=false;n.pose={...REST,lL:-.3,lR:.3,aL:-.5,aR:-.3};const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.2);n.o.position.lerpVectors(a,spot,k*k);if(k>=1){n.pose={...REST,crouch:.35};K.dust(spot,5,.2,0xb8b0a0,.6)}return k<1})});
 K.at(1.45,()=>{n.pose={...REST};S3.ex(K,n,me,0,'hirenkyaku',{pre:'glasses'})});return .86};
// Yoruichi: Shunko (anime: Flash Cry - wind-lightning of compressed kido bursts from her back and shoulders, tearing
// her top's back away, and her blows land with it): Yoruichi flashes in beside the enemy, white wind-lightning
// crackling off her shoulders and back, strikes with a palm and a kick, and is gone
MV.yoruichi=(K,me,foe)=>{const f=fwd(K,me),sd=K.V(f.z,0,-f.x),spot=foe.pos.clone().addScaledVector(f,-.95).addScaledVector(sd,.45),far=spot.clone().addScaledVector(sd,3.5).addScaledVector(f,-1);
 // she appears right where she strikes (a flash-step streak in from the side), never anywhere near Ichigo first
 const n=spawn(K,'yoruichi',spot,K.toward(me));n.rate=30;n.full=true;face(n,foe.pos);
 const streak=(a,b)=>{for(let j=0;j<7;j++){const q=fxBox(K,.05,.05,.7,j%2?0xffffff:0xb8d8ff,.75);q.position.copy(a).lerp(b,j/7).setY(.7+j*.08);q.lookAt(b.clone().setY(q.position.y));K.add(q,(e)=>{q.material.opacity=.75*(1-e.t/.22);return e.t<.22})}};
 streak(far,spot);K.dust(spot,6,.22,0xb8b0a0,.7);
 // Shunko: white wind-lightning crackling off her shoulders and back the whole time
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(Math.random()<.85){n.o.updateMatrixWorld(true);const p=n.b.body.localToWorld(K.V((Math.random()-.5)*.4,.45+Math.random()*.25,-.12));const q=p.clone().add(K.V((Math.random()-.5)*.7,Math.random()*.5,(Math.random()-.5)*.7));const g=bolt(K,p,q,Math.random()<.5?0xffffff:0xb8d8ff,4,.035);K.add(g,(e2)=>e2.t<.07)}return e.t<1.05});
 // landing crouch -> a driving palm strike off the back foot -> recoil and turn -> a spinning high roundhouse -> settle
 swing(K,n,[[0,{crouch:.38,lean:.3,aR:-.9,aRz:-.2,aRf:-1.5,aL:-.7,aLz:.2,aLf:-1.4,twist:.55,lL:-.35,lR:.35,look:-.05}],
  [.2,{aR:-1.55,aRz:-.05,aRf:-.05,aL:-.4,aLz:.4,aLf:-1.3,twist:-.45,lean:.42,crouch:.26,lL:-.55,lR:.45},'in'],[.27,{lean:.46,twist:-.55},'out'],
  [.42,{aR:-.9,aRz:-.3,aRf:-1.4,aL:-.9,aLf:-1.4,twist:.7,lean:.05,crouch:.2,lL:-.2,lR:.2}],
  [.56,{twist:-.9,lean:-.25,lR:-1.2,crouch:.12,aL:-.5,aLz:-.7,aR:-.4,aRz:.7},'in'],[.64,{twist:-1.4,lean:-.38,lR:-1.7},'out'],[.86,{twist:-.4,lean:0,lR:-.2,crouch:.25}],[1.0,{...REST,crouch:.15}]],{hold:.1,rate:34});
 K.at(.2,()=>{const p=K.chest(foe);K.impact(.07,1.5);K.knock(foe,.35,.1);K.ring(p,0xd8e8ff,.8,.2,.6)});K.at(.62,()=>{const p=K.chest(foe);K.impact(.09,1.9);K.knock(foe,.9,.3);K.ring(p,0xffffff,1.1,.25,.6);streaks(K,p,f,8,0xd8e8ff)});
 S3.ex(K,n,me,1.05,'shunpo',{dist:10,d:.12,col:0xe0d0f0});return .62};
// Byakuya: Senbonzakura (anime: "Scatter" - his blade dissolves into a thousand tiny pink blades like cherry petals that
// stream at the enemy): Byakuya appears behind Ichigo, holds his sword upright before him and lets it go; the blade
// scatters into a river of pink petals that pours round the enemy, cutting
MV.byakuya=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,1.6,-1.6),spot=FR(K,me,1.5,-.9);const n=spawn(K,'byakuya',ent,K.toward(me));n.rate=16;
 K.at(.05,()=>{n.o.position.copy(spot);face(n,foe.pos);n.pose={aR:-1.3,aRz:-.05,aRf:-.6}});K.at(.12,()=>{if(n.b.blade)n.b.blade.rotation.x=-.1});
 K.at(.5,()=>{if(n.b.blade)n.b.blade.visible=false;const a=K.hand(n,'aR').add(K.V(0,.4,0)),c=K.chest(foe);for(let i=0;i<110;i++)K.at(i*.008,()=>{const s=fxBox(K,.1,.02,.08,i%3?0xf0a0c8:0xffd8ea,.95);const ph=Math.random()*Math.PI*2,rr=.3+Math.random()*.5;s.position.copy(a);
   K.add(s,(e)=>{const k=clamp01(e.t/.45);const p=a.clone().lerp(c,ease(k));p.x+=Math.cos(ph+e.t*9)*rr*k;p.z+=Math.sin(ph+e.t*9)*rr*k;p.y+=Math.sin(ph*2+e.t*7)*.3*k;s.position.copy(p);s.rotation.set(e.t*12,e.t*9,0);s.material.opacity=.95*(e.t>.8?Math.max(0,1-(e.t-.8)/.2):1);return e.t<1})})});
 K.at(.95,()=>{K.impact(.08,1.6);K.knock(foe,.6,.1);for(let i=0;i<6;i++)spray(K,K.chest(foe),0xf0a0c8,1)});K.at(1.25,()=>{K.impact(.06,1.2);K.ring(K.chest(foe),0xf0a0c8,1.1,.25,.6)});
 K.at(1.6,()=>{if(n.b.blade)n.b.blade.visible=true;n.pose={...REST};S3.ex(K,n,me,0,'shunpo',{col:0xf8c8d8,tick:null})});return .95};
// Kenpachi (anime: he fights for the thrill; his reiatsu blazes yellow-red round him, and he takes his sword in both
// hands for a single Kendo cut that splits whatever is in front of him): Kenpachi strides in grinning, his reiatsu
// flaring, lifts the sword in both hands and brings it down in one huge cut
MV.kenpachi=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,1.6,-1.6),spot=spotBy(K,me,foe,1.5,.5);const n=spawn(K,'kenpachi',ent,K.toward(me));n.rate=18;n.full=true;enterRun(K,n,ent,spot,0,.55);
 K.at(.1,()=>K.aura({pos:n.o.position,h:1.9},1.6,1.35,0xc8141e,0xffc83a,{spiky:1.3,fill:.75}));
 K.at(.58,()=>{face(n,foe.pos);// both hands on the hilt the whole time (left just under the right), as in his Kendo cut
  S3.sword.cut(K,n,S3.sword.CUTS.men(0,1.39,{two:1}),{friend:true,blend:.1})});
 K.at(1.08,()=>{const p=K.chest(foe);K.impact(.16,2.8);K.knock(foe,1.5,.4);K.ring(p,0xffd040,1.6,.3,.6);K.dust(foe.pos,16,.45,0x8a8a80,1.4);gouge(K,n.o.position.clone().addScaledVector(f,.5),foe.pos.clone().addScaledVector(f,1.2),0x2a2420)});
 K.lamp(0xffb030,(e)=>e.t<1.7&&[K.chest(foe),e.t<.6?0:e.t<1.3?.4:Math.max(0,.4-(e.t-1.3)*1.2)],.45);
 K.at(1.7,()=>{n.pose={...REST};S3.ex(K,n,me,0,'walk',{pre:'shrug',speed:3,bob:.05,dust:true,rate:8})});return 1.08};
// Rukia: Sode no Shirayuki, First Dance: Tsukishiro (anime: she traces a circle with the white blade; a white circle
// appears under the enemy and a pillar of ice rises from it, freezing everything inside to the sky, then shatters)
MV.rukia=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,1.9,-1.8),spot=FR(K,me,1.5,-1.0);const n=spawn(K,'rukia',ent,K.toward(me));n.rate=20;n.full=true;enterRun(K,n,ent,spot,0,.4);
 // the release as in the anime: she holds the sword out before her and turns it round once by the hilt, the blade
 // wheeling through a full vertical circle with its long white ribbon trailing; then she sets her feet and points the
 // blade down at the ground in front of the enemy and holds still while the circle opens beneath them
 K.at(.42,()=>{face(n,foe.pos);n.pose={aR:-1.35,aRz:.05,aRf:-.25,aL:-.3,aLz:-.2,aLf:-.4,crouch:.08}});
 K.at(.48,()=>K.add(K.group(),(e)=>{if(!n.o.parent||!n.b.blade)return false;const k=clamp01(e.t/.4);n.b.blade.rotation.x=-1.2-ease(k)*Math.PI*2;return k<1}));
 K.at(.9,()=>{n.pose={aR:-1.05,aRz:.08,aRf:0,aL:-.35,aLz:-.35,aLf:-.2,lL:-.35,lR:.3,crouch:.15,lean:.12,look:-.1};K.add(K.group(),(e)=>{if(!n.o.parent||!n.b.blade)return false;n.b.blade.rotation.x+=(.15-n.b.blade.rotation.x)*.25;return e.t<.9})});
 K.at(.88,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(Math.random()<.6){const p=K.hand(n,'aR');const q=fxBox(K,.04,.04,.04,0xeaf6ff,.9);q.position.copy(p).add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.3,(Math.random()-.5)*.3));K.add(q,(e2)=>{q.position.y-=.004;q.material.opacity=.9*(1-e2.t/.4);return e2.t<.4})}return e.t<.6}));
 K.at(1.0,()=>{const c=foe.pos.clone().setY(.08);K.flatRing(c,0xeaf6ff,1.0,.35,.9);K.flatRing(c,0xffffff,.8,.45,.9)});
 K.at(1.3,()=>{const T=K.T,c=foe.pos.clone();const pil=new T.Mesh(new T.CylinderGeometry(.8,.8,6,12,1,true),K.BM(0xd8f0ff,.55));pil.material.side=T.DoubleSide;pil.material.depthWrite=false;pil.castShadow=false;const core=new T.Mesh(new T.CylinderGeometry(.6,.6,6,12),K.BM(0xf4fbff,.35));core.material.depthWrite=false;core.castShadow=false;
  const g=K.group(pil,core);g.position.copy(c).setY(3);g.scale.set(1,.01,1);K.add(g,(e)=>{const k=clamp01(e.t/.15);g.scale.set(1,k,1);g.position.y=3*k;const out=e.t>.6?clamp01((e.t-.6)/.25):0;pil.material.opacity=.55*(1-out);core.material.opacity=.35*(1-out);return e.t<.85});K.impact(.1,1.6);K.pose(foe,{aR:-.2,aL:-.2},.6)});
 K.at(1.9,()=>{const c=K.chest(foe);K.impact(.08,1.4);K.knock(foe,.5,.2);for(let i=0;i<16;i++){const s=fxBox(K,.1,.1,.1,i%2?0xeaf6ff:0xbfe0ff,.95);s.position.copy(c).add(K.V((Math.random()-.5)*1,(Math.random()-.5)*2,(Math.random()-.5)*1));const v=K.V((Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4);K.add(s,(e,dt)=>{v.y-=9.8*dt;s.position.addScaledVector(v,dt);s.material.opacity=.95*(1-e.t/.6);return e.t<.6})}});
 K.lamp(0xbfe8ff,(e)=>e.t<2.2&&[K.chest(foe),e.t<1.3?0:e.t<1.85?.45:Math.max(0,.45-(e.t-1.85)*1.4)],.5);
 K.at(2.15,()=>{if(n.b.blade)n.b.blade.rotation.x=-1.2;n.pose={...REST};S3.ex(K,n,me,0,'shunpo',{col:0xd8f0ff})});return 1.3};
// Urahara's Shop (anime: Kisuke Urahara, the shopkeeper in the bucket hat who supplies Ichigo, hides behind his fan and
// always has something ready): Urahara strolls up, tips his hat from behind his fan, and taps his cane - a ring of his
// kido light runs out under Ichigo and everything he carries charges up
MV.urahara=(K,me)=>{const f=fwd(K,me),ent=FR(K,me,1.9,-1.9),spot=FR(K,me,1.5,-1.0);const n=spawn(K,'urahara',ent,K.toward(me));n.rate=14;enterRun(K,n,ent,spot,0,.6);
 K.at(.62,()=>{face(n,me.pos);n.pose={aL:-1.6,aLz:.3,aLf:-1.6,aR:-.4,aRf:-.4}});
 const fan=K.group(K.box(.2,.14,.015,0xf0f0e8,0,0,0),K.box(.2,.02,.017,0x2a2a2a,0,-.06,0));fan.visible=false;K.at(.62,()=>{fan.visible=true;K.add(fan,(e)=>{if(!n.o.parent)return false;fan.position.copy(n.o.position.clone().add(K.V(0,1.62,0))).addScaledVector(K.V(Math.sin(n.o.rotation.y),0,Math.cos(n.o.rotation.y)),.2).add(K.V(0,-.06,0));fan.rotation.y=n.o.rotation.y;return e.t<1.1})});
 K.at(1.0,()=>{n.pose={aL:-1.6,aLz:.3,aLf:-1.6,aR:-.9,aRf:-.2}});K.at(1.15,()=>{n.pose={aL:-1.6,aLz:.3,aLf:-1.6,aR:-.4,aRf:-.4};K.impact(.03,.8);K.flatRing(me.pos.clone().setY(.1),0xd8b048,1.4,.4,.7);K.ring(K.chest(me),0xffe080,.8,.25,.6)});
 K.at(1.85,()=>{n.pose={...REST};S3.ex(K,n,me,0,'shunpo',{pre:'nod',col:0xe8f0e0})});return 0};
// Renji: Hihio Zabimaru (anime: his Bankai - a gigantic snake skeleton of bone segments with a baboon-skull head and a
// red mane, whipping out to bite; Hiko Sho fires red reiatsu from its jaws): Renji stands to the side in his fur
// mantle; the bone snake rears up beside him and lashes at the enemy three times, the last bite with a red blast
MV.renji=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,1.9,-1.8),spot=FR(K,me,1.6,-.9);const n=spawn(K,'renji',ent,K.toward(me));n.rate=20;enterRun(K,n,ent,spot,0,.4);
 const T=K.T,N=14,segs=[];const sn=K.group();for(let i=0;i<N;i++){const s=K.group(K.box(.26-i*.006,.2-i*.004,.22,0xe8e0cc,0,0,0),K.box(.3-i*.006,.06,.08,0xd8d0bc,0,.1,0));if(i%2===0)s.add(K.box(.1,.18,.1,0xc8302a,0,.16,0));sn.add(s);segs.push(s)}
 const head=K.group(K.box(.4,.3,.5,0xf0e8d4,0,0,.05),K.box(.42,.08,.3,0xe0d8c4,0,-.16,.15),K.box(.08,.06,.02,0x101010,-.1,.05,.3),K.box(.08,.06,.02,0x101010,.1,.05,.3));for(let i=0;i<5;i++)head.add(K.box(.04,.06,.04,0xffffff,-.14+i*.07,-.11,.3));head.add(K.box(.5,.25,.2,0xc8302a,0,.16,-.12));sn.add(head);
 sn.traverse(m=>{if(m.isMesh)m.castShadow=false});const base=()=>n.o.position.clone().add(K.V(-.2,.8,0));
 K.at(.42,()=>{face(n,foe.pos);n.pose={aR:-1.4,aRz:-.3,aRf:-.3}});
 const strikes=[.75,1.05,1.4];K.at(.45,()=>K.add(sn,(e)=>{if(!n.o.parent)return false;const a=base(),c=K.chest(foe);let lunge=0;for(const s of strikes){const d=e.t+.45-s;if(d>-.16&&d<.22)lunge=Math.max(lunge,d<0?1+d/.16:1-d/.22)}
  const P=[];for(let i=0;i<=N;i++){const k=i/N;const rest=a.clone().add(K.V(Math.sin(k*3+e.t*3)*.3,k*1.6+Math.sin(k*4)*.2,Math.cos(k*2.5)*.3)).addScaledVector(f,-.2*k);const hit=a.clone().lerp(c,k).add(K.V(0,Math.sin(k*Math.PI)*.8,0));P.push(rest.lerp(hit,lunge*k))}
  segs.forEach((s,i)=>{s.position.copy(P[i]);s.lookAt(P[i+1])});head.position.copy(P[N]);head.lookAt(P[N].clone().add(P[N].clone().sub(P[N-1])));return e.t<1.5}));
 strikes.forEach((t,i)=>K.at(t,()=>{const p=K.chest(foe);K.impact(.07,1.6);K.knock(foe,.35,.1);K.ring(p,i===2?0xff4a3a:0xffffff,.9,.2,.6);if(i===2){K.ring(p,0xc8302a,1.4,.3,.6);for(let j=0;j<6;j++)spray(K,p,0xff6a4a,1)}}));
 K.at(2.0,()=>{n.pose={...REST};S3.ex(K,n,me,0,'shunpo',{pre:'fist',col:0xf0d8d0})});return .75};
// Ikkaku: Ryumon Hozukimaru (anime: his Bankai - three huge blades joined by chains, the dragon crest on the middle
// blade fills red as he fights; he spins them like a storm and smashes down): Ikkaku spins the giant blades round
// himself, the crest glowing, then brings the great centre blade down on the enemy
MV.ikkaku=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,1.6,-1.6),spot=spotBy(K,me,foe,2.2,.8);const n=spawn(K,'ikkaku',ent,K.toward(me));n.rate=22;n.full=true;enterRun(K,n,ent,spot,0,.45);
 // heavy chains from the centrepiece to the end of each weapon's haft, redrawn every frame as links between the points
 const links=[];const CH=K.group();for(let i=0;i<28;i++){const l=K.box(.05,.05,.09,0x5a5a62);l.castShadow=false;CH.add(l);links.push(l)}
 K.add(CH,(e)=>{if(!n.o.parent)return false;n.o.updateMatrixWorld(true);const c=n.b.center.localToWorld(K.V(0,0,0));
  [[n.b.wR,0],[n.b.wL,14]].forEach(([w,o])=>{const tip=w.localToWorld(K.V(0,.1,0));for(let i=0;i<14;i++){const k=(i+.5)/14;const l=links[o+i];l.position.copy(c).lerp(tip,k);l.position.y-=Math.sin(k*Math.PI)*.25;l.lookAt(tip);l.rotation.z=i%2?Math.PI/2:0}});return true});
 // the dragon crest fills with red as his blood rises
 K.at(.46,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.7);n.b.crest.material=K.BM(new K.T.Color(0x3a1414).lerp(new K.T.Color(0xff2a1a),k).getHex(),1);n.b.dragon.children.forEach(c=>c.material=K.BM(k>.6?0xffd0a0:0x5a2020,1));return e.t<1.6}));
 // a wide horizontal sweep with the long right blade, then the left axe brought down overhead
 K.at(.46,()=>{face(n,foe.pos);const SW=S3.sword,C=SW.CUTS;SW.cut(K,n,C.yoko(.11,1).slice(0,5),{grip:n.b.wR,friend:true,blend:.12,release:false});SW.cut(K,n,[[.62,{h:[.3,.05,.45],d:[.2,.3,.95]}],[.8,{h:[.15,.72,.1],d:[.1,.8,-.6],twist:-.3,lean:-.15,crouch:.12,ease:'io'}],[.9,{h:[.12,.6,.42],d:[.05,1,.25],ease:'in'}],[.96,{h:[.05,.05,.95],d:[0,-.3,1],twist:.2,lean:.45,crouch:.32,lL:-.45,lR:.4,ease:'snap'}],[1.04,{h:[.05,-.2,.85],d:[0,-.65,.75],lean:.5,ease:'out'}],[1.35,{h:[.2,-.1,.55],d:[.1,-.3,.95],lean:.15,crouch:.1}]],{hand:'aL',grip:n.b.wL,friend:true,blend:0,release:false})});
 K.at(.94,()=>{const p=K.chest(foe);K.impact(.1,2);K.knock(foe,.6,.1);K.ring(p,0xffffff,1.1,.25,.6);streaks(K,p,K.V(-f.z,0,f.x),8,0xe8e8f0)});
 K.at(1.42,()=>{const p=K.chest(foe);K.impact(.16,2.6);K.knock(foe,1.3,.3);K.ring(p,0xff4a3a,1.4,.3,.6);K.dust(foe.pos,16,.45,0x8a8a80,1.3);K.flatRing(foe.pos.clone().setY(.1),0xd8d0c0,1.6,.3,.6)});
 K.at(2.0,()=>{n.pose={...REST};S3.ex(K,n,me,0,'shunpo',{pre:'flex',col:0xf0f0e0})});return .94};

Object.assign(S3.meta,{zangetsu:{d:.4,len:1.1},getsuga:{k:'big',d:.82,len:1.4},hollow_mask:{d:0,len:1.3},flash_step:{k:'quick',d:0,len:.9},badge:{d:0,len:1.4},kon:{d:.46,len:2.1},bankai:{k:'big',d:0,len:1.9},
 tensa:{d:.2,len:1.2},mugetsu:{k:'big',d:1.5,len:2.8},complete_fullbring:{d:0,len:1.0},hollow_rampage:{k:'big',d:.92,len:1.8},getsuga_jujisho:{k:'big',d:.9,len:1.4},
 orihime:{d:0,len:2.3},chad:{k:'big',d:.92,len:2.0},uryu:{d:.9,len:2.1},yoruichi:{d:.6,len:1.1},byakuya:{d:.95,len:2.0},kenpachi:{k:'big',d:1.08,len:2.3},rukia:{d:1.3,len:2.6},urahara:{d:0,len:2.4},renji:{d:.75,len:2.4},ikkaku:{k:'big',d:.94,len:2.5}});
// win pose: Tensa Zangetsu (or Zangetsu) held straight out at the loser, his left hand gripping his right forearm
S3.wins=S3.wins||{};S3.wins.ichigo=(K,me)=>{K.pose(me,{aR:-1.55,aRz:-.05,aRf:0,sw:0,aL:-1.3,aLz:-.55,aLf:-1.1,twist:-.25,lL:-.3,lR:.3,look:.05})};
S3.ich={ichBuild,zangetsu,tensa,crescent,getsuga,smear,reiatsu,ghostOf,gouge,tipOf};
})();
