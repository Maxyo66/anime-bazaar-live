// The four Calamity bosses (index.html CALAMITIES): Beerus, God of Destruction (Dragon Ball Super), Meruem, the Chimera
// Ant King (Hunter x Hunter 2011), Kaguya Otsutsuki, the Progenitor (Naruto Shippuden) and Yhwach, the Almighty (Bleach
// TYBW). Each has its own figure, its own ground, its four card moves, its own finishing move, and every hero has a
// finisher of their own made for these fights (S3.finCal), with canon ones for the same-show pairs.
// Looks checked against anime images 12-12:
//  Beerus - lavender sphynx-cat god, huge pointed ears, yellow eyes with dark lids; a wide gold collar banded in teal,
//   gold earrings, arm/wrist/ankle bands; bare chest; billowing teal-blue trousers, an orange-red sash, a black front
//   panel with a white-and-gold diamond; pointed gold shoes; a long thin tail. Whis: tall, pale blue skin, white hair
//   swept up, a dark red robe, a black cuirass with white trim, a blue halo ring round his neck, a staff with a floating orb.
//  Meruem - pale mint-cream skin over muscle, dark purple-indigo plates on shoulders, forearms, thighs and shins, a dark
//   green-black helmet-like head crest with two antennae, a long ringed tail (pale and dark bands) ending in a stinger.
//   Pitou: white curly hair, cat ears, red eyes, navy jacket; Doctor Blythe: a huge puppet nurse - red hair, a white cap
//   with a red plus, a pale stitched face, long needle fingers - tied to Pitou by a thread.
//  Kaguya - floor-length cream kimono robe with long sleeves, a purple-and-gold hem band and black cuffs, six black
//   magatama down the high collar; hair to the floor, pale lavender-white; two horns; Byakugan eyes and a red third eye.
//  Yhwach - white double-breasted Quincy greatcoat with silver buttons and belt, white trousers and boots, a huge dark
//   crimson cape, long wavy black hair to the waist, a full beard and moustache; a broad silver blade.
// Rules: no text, no flashes (soft tints only), fire is tongues, nothing clips the floor, bodies rest on the ground.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fr||!S3.jw||!S3.fx)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {clamp01,ease,lerp}=S3.fx;const {swing,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;const {REST}=S3.dk;const {person,after,healGlow}=S3.sai;const {glowBox,slash}=S3.jw;
const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);

// ---------- shared figure pieces ----------
// a rounded head: the box head person() gives is replaced by a faceted skull; features sit 1 cm proud of its surface
function roundHead(K,b,o){b.head.clear();const r=o.r||.155,cy=o.cy||.16,sy=o.sy||1.08,sz=o.sz||1;const sk=K.ball(r,o.skin,0,cy,0,2);sk.scale.set(o.sx||1,sy,sz);b.head.add(sk);
 const fz=(x,y)=>{const dy=(y-cy)/sy,dx=x/(o.sx||1);return Math.sqrt(Math.max(0,r*r-dx*dx-dy*dy))*sz+.008};b.fz=fz;
 // jaw / chin: a softer second ball so the face isn't a sphere
 const jw=K.ball(r*.78,o.skin,0,cy-r*.42,r*.18,2);jw.scale.set((o.sx||1)*.92,.72,.9);b.head.add(jw);
 const ey=o.ey||cy+.01;for(const sd of [-1,1]){const x=sd*(o.ex||.058);
  b.head.add(K.box(o.ew||.058,o.eh||.034,.02,o.white||0xffffff,x,ey,fz(x,ey)));b.head.add(K.box((o.ew||.058)*.45,(o.eh||.034)-.004,.02,o.eye||0x2a1a1a,x-sd*.006,ey,fz(x,ey)+.004));
  if(o.lid){const l=K.box((o.ew||.058)+.012,.014,.02,o.lid,x,ey+(o.eh||.034)/2+.004,fz(x,ey)+.002);l.rotation.z=sd*(o.lidTilt||.12);b.head.add(l)}
  if(o.brow!=null){const br=K.box(.07,.014,.02,o.brow,x,ey+.045,fz(x,ey+.045));br.rotation.z=sd*(o.browTilt||.1);b.head.add(br)}}
 const ny=ey-.05;b.head.add(K.box(.026,.034,.02,o.nose||o.skin,0,ny,fz(0,ny)+.006));const my=ey-.095;b.head.add(K.box(o.mw||.055,.013,.02,o.mouth||0x7a4a4a,0,my,fz(0,my)+.004));
 return fz}
const neckOn=(K,b,col,r=.058,y=.62,h=.16)=>b.body.add(K.cyl(r,r*1.1,h,col,0,y,0,10));
// a rounded limb wrap: a capsule over an existing limb box so arms and legs read round, not square
const cap2=(K,r,h,col,x=0,y=0,z=0)=>{const g=K.group();g.position.set(x,y,z);g.add(K.cyl(r,r,h,col,0,0,0,10),K.ball(r,col,0,h/2,0,1),K.ball(r,col,0,-h/2,0,1));return g};
function roundLimbs(K,b,o){
 // the person() boxes inside the limbs go: the capsules below are the limbs now (feet groups stay)
 for(const k of ['aL','aR','aLf','aRf','lL','lR','lLk','lRk'])if(b[k])for(const m of b[k].children.slice())if(m.isMesh)b[k].remove(m);
 // upper arms / forearms / thighs / shins as capsules; hands as balls; the person() boxes stay inside them
 const put=(bone,r,h,col,y)=>{if(!bone)return;bone.add(cap2(K,r,h,col,0,y,0))};
 put(b.aL,o.ua||.075,.22,o.arm,-.14);put(b.aR,o.ua||.075,.22,o.arm,-.14);put(b.aLf,o.fa||.066,.2,o.fore||o.arm,-.12);put(b.aRf,o.fa||.066,.2,o.fore||o.arm,-.12);
 for(const f of [b.aLf,b.aRf])if(f&&o.hand!=null){const h=K.ball(.062,o.hand,0,-.33,.005,1);h.scale.set(.95,1.2,.85);f.add(h)}
 put(b.lL,o.th||.09,(b.legH||.72)/2-.1,o.leg,-(b.legH||.72)/4);put(b.lR,o.th||.09,(b.legH||.72)/2-.1,o.leg,-(b.legH||.72)/4);
 put(b.lLk,o.sh||.075,(b.legH||.72)*.42-.08,o.shin||o.leg,-(b.legH||.72)*.22);put(b.lRk,o.sh||.075,(b.legH||.72)*.42-.08,o.shin||o.leg,-(b.legH||.72)*.22)}
// a ball-segment tail hung off the hips: b.tail = chain of groups; tailIdle sways it
function ballTail(K,b,n,r0,r1,step,cols,tip){b.tail=[];let par=b.body;for(let i=0;i<n;i++){const s=K.group();s.position.set(0,i?0:.08,i?-step:-.12);const r=lerp(r0,r1,i/(n-1));
  const seg=K.ball(r,cols[i%cols.length],0,0,-step/2,1);seg.scale.set(1,1,step/(r*1.6));s.add(seg);par.add(s);b.tail.push(s);par=s}if(tip)tip(par);return b.tail}
function tailIdle(f,t){if(f.b&&f.b.tail&&!(f.b.tailHeld))f.b.tail.forEach((s,i)=>{s.rotation.x=(i?f.b.tailCurl||.16:f.b.tailDrop||.9)+Math.sin(t*1.8-i*.5)*.07;s.rotation.y=Math.sin(t*1.3-i*.45)*.13})}
const gold=0xd8a838,gold2=0xb8882a;

// ======================= BEERUS =======================
const BP=0x9a84b4,BP2=0x7e6a98,BEAR=0xc89ab8,TEAL=0x2a9ac8,TEAL2=0x1f7aa6,SASH=0xd85a2a,BLK=0x16141c,BTL=0x3ac8c8;
function beerusBuild(K){const {g,b}=person(K,{top:BP,pants:TEAL,sleeve:BP,cuff:BP,hand:BP,skin:BP,shoe:gold,hip:.84,legH:.8,neck:.68,bw:.3,bd:.19});
 roundHead(K,b,{skin:BP,r:.15,cy:.16,sx:1.05,white:0xf2d23a,eye:0x101010,eh:.03,ew:.06,ex:.06,lid:0x3a2a4a,lidTilt:-.18,mouth:0x4a3a5a,mw:.06,nose:BP2});
 // the ears: tall, wide-based and pointed, tilted out; the inner ear a dusky pink set 1 cm inside
 for(const sd of [-1,1]){const e=K.group();e.position.set(sd*.1,.27,-.01);e.rotation.z=-sd*.28;const o1=K.cone(.09,.3,BP,0,.13,0,4);o1.rotation.y=Math.PI/4;o1.scale.set(1,1,.35);const i1=K.cone(.06,.22,BEAR,0,.11,.024,4);i1.rotation.y=Math.PI/4;i1.scale.set(1,1,.2);e.add(o1,i1);b.head.add(e);
  // gold earrings: a ring and a hanging drop
  const er=new K.T.Mesh(new K.T.TorusGeometry(.024,.008,6,12),K.M(gold));er.position.set(sd*.152,.1,.0);er.rotation.y=Math.PI/2;b.head.add(er,K.ball(.016,BTL,sd*.153,.07,0,1))}
 // whisker-pads and the cat cheekbones
 for(const sd of [-1,1]){const c=K.ball(.04,BP,sd*.07,.085,.1,1);c.scale.set(1,.8,.7);b.head.add(c)}
 neckOn(K,b,BP,.055,.62,.14);
 // bare chest shaped: pecs, abdomen, collar bones (slim, not bulky)
 b.body.clear();b.body.add(K.cyl(.15,.12,.5,BP,0,.31,0,10));{const ch=K.ball(.165,BP,0,.44,.0,1);ch.scale.set(1.05,.7,.72);b.body.add(ch)}for(const sd of [-1,1]){const p=K.ball(.075,BP2,sd*.07,.44,.1,1);p.scale.set(1,.7,.4);b.body.add(p)}
 for(let i=0;i<3;i++)for(const sd of [-1,1]){const a=K.ball(.034,BP2,sd*.035,.31-i*.065,.128,1);a.scale.set(1,.8,.35);b.body.add(a)}
 b.body.add(b.aL,b.aR,b.head);
 // the collar: a broad gold neck-ring banded with teal and a black lower edge, lying over the shoulders
 {const c=new K.T.Mesh(new K.T.CylinderGeometry(.16,.25,.09,14,1,true),K.M(gold));c.material.side=2;c.position.y=.585;b.body.add(c);const t=new K.T.Mesh(new K.T.CylinderGeometry(.205,.235,.03,14,1,true),K.M(BTL));t.material.side=2;t.position.y=.578;b.body.add(t);
  const lo=new K.T.Mesh(new K.T.TorusGeometry(.245,.012,6,18),K.M(BLK));lo.rotation.x=Math.PI/2;lo.position.y=.543;b.body.add(lo)}
 // the waist: orange-red sash knotted at the side, a black front panel to the knees with a white diamond in gold
 b.body.add(cap2(K,.16,.04,SASH,0,.06,0));{const kn=K.ball(.05,SASH,.15,.05,.06,1);b.body.add(kn);const tl=K.box(.06,.22,.03,SASH,.17,-.08,.06);tl.rotation.z=.12;b.body.add(tl)}
 const pan=K.group();pan.position.set(0,.02,.15);b.body.add(pan);pan.add(K.box(.17,.42,.02,BLK,0,-.21,0),K.box(.15,.02,.024,gold,0,-.41,0));{const d=K.box(.085,.085,.02,gold,0,-.16,.012);d.rotation.z=Math.PI/4;const d2=K.box(.06,.06,.02,0xf0f0ea,0,-.16,.022);d2.rotation.z=Math.PI/4;pan.add(d,d2)}
 b.flaps=[{g:pan,ax:'x',sg:1,len:.42}];
 // billowing trousers: full round thighs and shins, gathered at the ankle by gold bands
 roundLimbs(K,b,{arm:BP,fore:BP,hand:BP,leg:TEAL,shin:TEAL,th:.12,sh:.105,ua:.062,fa:.056});
 for(const k of ['lLk','lRk'])if(b[k]){b[k].add(cap2(K,.11,.1,TEAL2,0,-(b.legH||.8)*.36,0));const ab=new K.T.Mesh(new K.T.TorusGeometry(.075,.022,6,14),K.M(gold));ab.rotation.x=Math.PI/2;ab.position.y=-(b.legH||.8)*.45;b[k].add(ab)}
 // pointed gold slippers curling up at the toe
 for(const k of ['lLft','lRft'])if(b[k]){const t=K.cone(.05,.16,gold,0,.0,.12,6);t.rotation.x=Math.PI/2;b[k].add(t,K.ball(.03,gold2,0,.04,.2,1))}
 // gold upper-arm bands and wide gold cuffs with a teal stone
 for(const a of [b.aL,b.aR]){const r=new K.T.Mesh(new K.T.TorusGeometry(.07,.016,6,14),K.M(gold));r.rotation.x=Math.PI/2;r.position.y=-.06;a.add(r)}
 for(const f of [b.aLf,b.aRf]){f.add(K.cyl(.068,.072,.11,gold,0,-.24,0,12));f.add(K.ball(.02,BTL,0,-.24,.07,1))}
 // the tail: long, thin, lilac, hanging in an easy S behind him
 ballTail(K,b,12,.03,.018,.085,[BP,BP],p=>p.add(K.ball(.024,BP2,0,0,-.08,1)));b.tailDrop=1.25;b.tailCurl=-.14;
 g.userData.b=b;return {g,b}}
F.beerus={height:1.78,idle:tailIdle,rest:{aR:.12,aRz:.18,aRf:-1.2,aL:.12,aLz:-.18,aLf:-1.2},build:K=>beerusBuild(K).g};

// Whis: Beerus's attendant (Temporal Do-Over summon)
const WS=0x9cb8dc,WR=0x6a1e2e,WR2=0x4e1420,WB=0x141418;
function whisBuild(K){const {g,b}=person(K,{top:WR,pants:WR,sleeve:WR,cuff:WR2,hand:WS,skin:WS,shoe:WB,hip:.95,legH:.9,neck:.7,bw:.34,bd:.22});
 roundHead(K,b,{skin:WS,r:.14,cy:.16,white:0xf4f0f8,eye:0x6a3a8a,eh:.026,lid:0x5a4a7a,brow:0xf0f0f6,mouth:0x6a5a8a,mw:.045});
 // white hair swept straight up into a tall crest
 const H=K.group();for(let i=0;i<9;i++){const x=-.08+i*.02;H.add(strand(K,0xf4f4fa,[[x,.24,-.02],[x*1.1,.38,-.02],[x*.6,.52,-.04]],.05,.016))}b.head.add(H);
 neckOn(K,b,WS,.05,.62,.14);const halo=new K.T.Mesh(new K.T.TorusGeometry(.16,.024,8,20),K.M(0x3a7ad8));halo.rotation.x=Math.PI/2;halo.position.y=.68;b.body.add(halo);
 // the robe: a long dark red gown to the ankles, a black cuirass with white trim and an orange round boss
 b.body.add(K.box(.38,.22,.26,WB,0,.44,0),K.box(.39,.03,.27,0xf0f0f0,0,.33,0),K.ball(.04,0xd87a2a,0,.44,.135,1));
 const skirt=new K.T.Mesh(new K.T.CylinderGeometry(.2,.34,.95,14,1,true),K.M(WR));skirt.material.side=2;skirt.position.y=-.38;b.body.add(skirt);b.body.add(K.cyl(.2,.2,.05,0xf0f0f0,0,.08,0,14));
 for(const l of [b.lL,b.lR])l.visible=false;
 roundLimbs(K,b,{arm:WR,fore:WR,hand:WS,leg:WR});
 // the staff: a long dark rod topped with a ring, the orb floating inside it (gripped in the left hand)
 const st=K.group(K.cyl(.018,.018,2.0,0x2a2a34,0,-.05,0,6),K.ball(.07,0x3a3a48,0,.98,0,1));const ring=new K.T.Mesh(new K.T.TorusGeometry(.14,.016,6,18),K.M(0x6a5a8a));ring.position.y=1.13;st.add(ring);const orb=K.glow(.06,0x9ad8ff,.9);orb.position.y=1.13;st.add(orb);
 st.position.set(0,-.36,.02);b.aLf.add(st);b.staff=st;b.orb=orb;g.userData.b=b;return {g,b}}
F.whis={height:2.0,rest:{aL:-.35,aLz:-.1,aLf:-.6,aR:.1,aRz:.15,aRf:-.4},build:K=>whisBuild(K).g};

// ======================= MERUEM =======================
const MS=0xd2e2bc,MS2=0xb4c8a0,MP=0x3a2c5e,MP2=0x2a1e48,MH=0x223022,MH2=0x3e5a3a,MT1=0xd6e0c8,MT2=0x3a3a4c;
function meruemBuild(K){const {g,b}=person(K,{top:MS,pants:MS,sleeve:MS,cuff:MP,hand:MS,skin:MS,shoe:MP,hip:.9,legH:.86,neck:.7,bw:.36,bd:.22});
 roundHead(K,b,{skin:MS,r:.14,cy:.15,white:0x1a1a1a,eye:0x0a0a0a,ew:.05,eh:.03,ex:.055,mouth:0x4a5a42,mw:.045,nose:MS2});
 // the crest: a dark green-black helmet sweeping back over the skull, pale ridge lines, sharp cheek guards
 {const c=K.ball(.165,MH,0,.21,-.03,2);c.scale.set(1.02,.82,1.12);b.head.add(c);const rim=new K.T.Mesh(new K.T.TorusGeometry(.162,.012,6,24),K.M(0x7a9a6a));rim.rotation.x=Math.PI/2+.35;rim.position.set(0,.215,0);rim.scale.set(1.03,1.12,1);b.head.add(rim);const pk=K.cone(.08,.2,MH,0,.24,-.2,6);pk.rotation.x=-1.9;b.head.add(pk);for(const sd of [-1,1]){const r=K.box(.012,.04,.26,MH2,sd*.07,.33,-.05);r.rotation.x=.25;b.head.add(r);const ch=K.cone(.05,.16,MH,sd*.13,.1,.02,4);ch.rotation.set(0,0,sd*.25);ch.scale.set(.6,1,.5);b.head.add(ch)}
  // the antennae: two long feelers from the brow, arching up and back
  for(const sd of [-1,1])b.head.add(strand(K,MH,[[sd*.05,.3,.1],[sd*.1,.42,.08],[sd*.15,.52,-.02],[sd*.2,.56,-.14]],.012,.006))}
 // a pale, marked face: the cheek lines that run down from the eyes
 for(const sd of [-1,1]){const l=K.box(.01,.05,.02,0x4a5a42,sd*.06,.105,b.fz(sd*.06,.105));b.head.add(l)}
 neckOn(K,b,MS,.06,.62,.14);
 // the torso: a muscular insect body - broad chest, a deeply ridged abdomen, purple plating on the shoulders
 b.body.clear();b.body.add(K.cyl(.17,.13,.52,MS,0,.31,0,12));{const ch=K.ball(.19,MS,0,.45,0,2);ch.scale.set(1.05,.68,.7);b.body.add(ch)}
 for(const sd of [-1,1]){const p=K.ball(.085,MS2,sd*.08,.45,.11,1);p.scale.set(1,.7,.4);b.body.add(p)}for(let i=0;i<4;i++)for(const sd of [-1,1]){const a=K.ball(.036,MS2,sd*.04,.32-i*.06,.13,1);a.scale.set(1,.75,.35);b.body.add(a)}
 for(const sd of [-1,1]){const sh=K.ball(.12,MP,sd*.22,.52,0,2);sh.scale.set(1,.75,1);b.body.add(sh);const sp=K.cone(.05,.16,MP2,sd*.27,.6,-.04,5);sp.rotation.z=-sd*.7;b.body.add(sp)}
 // hip plates and a dark belt seam
 b.body.add(cap2(K,.17,.03,MP,0,.05,0));for(const sd of [-1,1]){const hp=K.ball(.1,MP,sd*.13,.0,0,1);hp.scale.set(.8,.9,1);b.body.add(hp)}
 b.body.add(b.aL,b.aR,b.head);
 roundLimbs(K,b,{arm:MS,fore:MP,hand:MS,leg:MP,shin:MP,th:.11,sh:.09,ua:.075,fa:.07});
 // pale inner thighs and knee plates; long three-clawed feet
 for(const k of ['lLk','lRk'])if(b[k])b[k].add(K.ball(.07,MP2,0,.01,.05,1));
 for(const k of ['lLft','lRft'])if(b[k])for(const dx of [-.035,0,.035]){const t=K.cone(.022,.1,MP2,dx,-.01,.16,5);t.rotation.x=Math.PI/2;b[k].add(t)}
 // claws on the fingers
 for(const f of [b.aLf,b.aRf])for(const dx of [-.03,0,.03]){const c=K.cone(.012,.07,MP2,dx,-.4,.02,5);c.rotation.x=Math.PI;f.add(c)}
 // the tail: long, ringed pale and dark, curling up behind him, ending in a heavy stinger
 ballTail(K,b,14,.075,.04,.13,[MT1,MT2],p=>{const bulb=K.ball(.07,MT1,0,0,-.13,1);bulb.scale.set(1,1,1.4);const st=K.cone(.035,.2,MP2,0,0,-.28,6);st.rotation.x=-Math.PI/2;p.add(bulb,st);b.sting=p});b.tailDrop=1.3;b.tailCurl=-.2;
 g.userData.b=b;return {g,b}}
F.meruem={height:1.86,idle:tailIdle,rest:{aR:.05,aRz:.2,aRf:-.25,aL:.05,aLz:-.2,aLf:-.25},build:K=>meruemBuild(K).g};

// Neferpitou and Doctor Blythe (summons for the heal)
const PW=0xf2efe8,PN=0x1e2440,PR=0xc81e2a;
function pitouBuild(K){const {g,b}=person(K,{top:PN,pants:0xe8e4dc,sleeve:PN,cuff:PN,hand:0xf4e8dc,skin:0xf4e8dc,shoe:0x2a2a30,hip:.78,legH:.74,neck:.64,bw:.3,bd:.19});
 roundHead(K,b,{skin:0xf4e8dc,r:.14,cy:.15,white:0xffffff,eye:PR,ew:.06,eh:.04,mouth:0x8a4a4a,mw:.04,lid:0x6a5a5a});
 const H=K.group();for(let i=0;i<16;i++){const a=i/16*6.28;const c=K.ball(.065,PW,Math.cos(a)*.13,.24+Math.sin(i*1.7)*.03,Math.sin(a)*.12-.02,1);H.add(c)}H.add(K.ball(.15,PW,0,.25,-.03,1));
 for(const sd of [-1,1]){const e=K.cone(.06,.15,PW,sd*.1,.38,-.01,4);e.rotation.z=-sd*.3;e.scale.set(1,1,.5);H.add(e,K.cone(.035,.1,0xe8b8b8,sd*.1,.37,.012,4))}b.head.add(H);neckOn(K,b,0xf4e8dc,.045,.6,.12);
 roundLimbs(K,b,{arm:PN,fore:PN,hand:0xf4e8dc,leg:0xe8e4dc,shin:0x2a2a30});ballTail(K,b,10,.03,.02,.09,[PW,0xe8e4dc]);b.tailDrop=1.1;b.tailCurl=-.15;g.userData.b=b;return {g,b}}
F.pitou={height:1.6,idle:tailIdle,build:K=>pitouBuild(K).g};
// Doctor Blythe: a big puppet nurse - built at its own size (about 2.6 m sitting), its body a rounded sack
function blytheBuild(K){const g=K.group(),C=0xf0ebe2,C2=0xd8d0c4,RH=0xa81a24;const body=K.ball(.55,C,0,.6,0,2);body.scale.set(1,1.15,.85);g.add(body);
 const hd=K.group();hd.position.set(0,1.45,.05);g.add(hd);const sk=K.ball(.36,C,0,0,0,2);sk.scale.set(1,1.05,.95);hd.add(sk);
 // the stitched grin and the crossed-out eyes are seams, drawn as thin dark bars sitting on the face
 for(let i=0;i<7;i++){const x=-.15+i*.05;hd.add(K.box(.008,.05,.02,0x3a2a2a,x,-.12,.345-Math.abs(x)*.25))}hd.add(K.box(.32,.01,.02,0x3a2a2a,0,-.12,.34));
 for(const sd of [-1,1]){const e=K.ball(.05,0x1a1a1a,sd*.13,.05,.31,1);e.scale.set(1,1,.4);hd.add(e)}
 // the nurse cap with its red plus, and the red hair falling either side
 const cp=K.cyl(.2,.24,.16,0xffffff,0,.32,-.02,14);hd.add(cp,K.box(.12,.035,.02,PR,0,.33,.215),K.box(.035,.12,.02,PR,0,.33,.215));
 for(let i=0;i<10;i++){const a=-1.4+i/9*2.8;hd.add(strand(K,RH,[[Math.sin(a)*.3,.15,Math.cos(a)*.2-.1],[Math.sin(a)*.42,-.1,Math.cos(a)*.25-.15],[Math.sin(a)*.45,-.5,Math.cos(a)*.2-.2]],.06,.03))}
 // long jointed arms ending in needle fingers
 const arms=[];for(const sd of [-1,1]){const a=K.group();a.position.set(sd*.5,1.0,.1);g.add(a);a.add(cap2(K,.08,.55,C2,0,-.3,0));const fo=K.group();fo.position.y=-.62;a.add(fo);fo.add(cap2(K,.07,.5,C2,0,-.28,0));
  for(const dx of [-.04,0,.04]){const n=K.cyl(.006,.006,.3,0xd8dce4,dx,-.65,0,4);fo.add(n)}arms.push([a,fo])}
 g.userData.b={hd,arms};g.traverse(m=>{if(m.isMesh)m.receiveShadow=false});return g}

// ======================= KAGUYA =======================
const KS=0xf4eee8,KR=0xf0ece0,KR2=0xdcd6c8,KPU=0x3a2a6a,KGO=0xd8b040,KH=0xe6e2ee,KH2=0xd4d0e4,KHO=0xd8d4dc,KEY=0xd8d0f0;
function kaguyaBuild(K){const {g,b}=person(K,{top:KR,pants:KR,sleeve:KR,cuff:KR,hand:KS,skin:KS,shoe:KR,hip:.86,legH:.82,neck:.68,bw:.3,bd:.2});
 roundHead(K,b,{skin:KS,r:.14,cy:.16,sx:.95,white:KEY,eye:0xb8b0d8,ew:.056,eh:.03,lid:0x9a8ab8,lidTilt:-.08,mouth:0x7a4a8a,mw:.04,nose:0xe8dcd4});
 // Byakugan: the veins at the temples; the third eye - the red Rinne Sharingan - upright in the forehead
 for(const sd of [-1,1]){const v=K.box(.03,.01,.02,0xc8c0d8,sd*.095,.19,b.fz(sd*.095,.19));v.rotation.z=sd*.5;b.head.add(v)}
 {const y=.245,z=b.fz(0,y);b.third=K.group(K.box(.032,.05,.02,0xffffff,0,y,z),K.box(.024,.04,.02,0xc81e2a,0,y,z+.004),K.box(.008,.012,.02,0x1a0a0a,0,y,z+.008));b.head.add(b.third)}
 // the horns: two pale, slightly curved horns rising from the hair
 for(const sd of [-1,1]){const h=K.group();h.position.set(sd*.07,.29,-.02);h.rotation.z=-sd*.2;h.add(K.cone(.04,.2,KHO,0,.1,0,8));h.add(K.cone(.025,.08,0xeae6ee,0,.22,.0,8));b.head.add(h)}
 // the hair: a pale cap with a centre part and long locks framing the face, then a great sheet falling to the floor behind
 {const c=K.ball(.155,KH,0,.2,-.02,2);c.scale.set(1.03,.9,1.05);b.head.add(c);for(const sd of [-1,1])for(let i=0;i<3;i++){const x=sd*(.11+i*.02);b.head.add(strand(K,i%2?KH2:KH,[[x,.22,.06-i*.03],[x*1.15,.05,.07-i*.03],[x*1.2,-.2,.05-i*.03],[x*1.15,-.5,.04-i*.03]],.03,.02))}}
 const hair=K.group();hair.position.set(0,.62,-.13);b.body.add(hair);
 for(let i=0;i<13;i++){const x=-.24+i*.04,c=i%3?KH:KH2;hair.add(strand(K,c,[[x*.6,.25,0],[x*.9,0,-.04],[x*1.1,-.5,-.08],[x*1.25,-1.0,-.12],[x*1.35,-1.35,-.15]],.035,.03))}
 b.hairSheet=hair;b.flaps=[{g:hair,ax:'x',sg:-1,len:1.45}];
 // the robe: a long cream kimono flaring to the floor, the purple band and gold trim at the hem, black cuffs
 b.body.clear();b.body.add(K.cyl(.15,.16,.56,KR,0,.31,0,12));{const ch=K.ball(.16,KR,0,.47,0,2);ch.scale.set(1.05,.62,.75);b.body.add(ch)}
 const skirt=new K.T.Mesh(new K.T.CylinderGeometry(.17,.38,.92,16,1,true),K.M(KR));skirt.material.side=2;skirt.position.y=-.43;b.body.add(skirt);
 for(const [y,r,h,c] of [[-.8,.355,.12,KPU],[-.735,.345,.022,KGO],[-.865,.365,.022,KGO]]){const m=new K.T.Mesh(new K.T.CylinderGeometry(r,r+.01,h,16,1,true),K.M(c));m.material.side=2;m.position.y=y;m.scale.setScalar(1.012);b.body.add(m)}
 // high collar and the six black magatama down the front
 b.body.add(K.cyl(.1,.13,.16,KR,0,.63,0,12));for(let i=0;i<6;i++){const y=.6-i*.085;const mg=K.ball(.022,0x141414,0,y,.165,1);mg.scale.set(1,1,.4);b.body.add(mg)}
 for(const l of [b.lL,b.lR])l.visible=false;b.body.add(b.aL,b.aR,b.head);
 // long wide sleeves hanging from the forearms, with black-and-purple cuffs
 roundLimbs(K,b,{arm:KR,fore:KR,hand:KS,leg:KR});
 for(const f of [b.aLf,b.aRf]){const sl=new K.T.Mesh(new K.T.CylinderGeometry(.085,.15,.6,10,1,true),K.M(KR));sl.material.side=2;sl.position.set(0,-.33,-.03);f.add(sl);const cf=new K.T.Mesh(new K.T.CylinderGeometry(.152,.156,.05,10,1,true),K.M(0x141414));cf.material.side=2;cf.position.set(0,-.625,-.03);f.add(cf);
  const pb=new K.T.Mesh(new K.T.CylinderGeometry(.143,.147,.04,10,1,true),K.M(KPU));pb.material.side=2;pb.position.set(0,-.58,-.03);f.add(pb)}
 g.userData.b=b;return {g,b}}
F.kaguya={height:1.9,rest:{aR:0,aRz:.12,aRf:-.12,aL:0,aLz:-.12,aLf:-.12},build:K=>kaguyaBuild(K).g};

// ======================= YHWACH =======================
const YW=0xeeeee8,YW2=0xd4d4cc,YC=0x5a1420,YC2=0x3e0c16,YHR=0x141216,YHR2=0x26222a,YSK=0xe2c8b0,YS=0xb8bcc4;
function yhwachBuild(K){const {g,b}=person(K,{top:YW,pants:YW,sleeve:YW,cuff:YW2,hand:0xf4f4f0,skin:YSK,shoe:YW,hip:.98,legH:.94,neck:.76,bw:.42,bd:.26});
 roundHead(K,b,{skin:YSK,r:.15,cy:.16,white:0xf4f0ea,eye:0x3a1414,ew:.054,eh:.026,brow:YHR,browTilt:-.22,lid:0x5a3a3a,mouth:0x5a3a3a,mw:.05,nose:0xc8ac94});
 b.eyes2=K.group();for(const sd of [-1,1])for(const dx of [-.016,.016]){const x=sd*.058+dx;b.eyes2.add(K.box(.01,.012,.02,0xc81e2a,x,.172,b.fz(x,.172)+.01))}b.eyes2.visible=false;b.head.add(b.eyes2);
 // the beard and moustache: a full dark beard joined to the sideburns, a heavy moustache
 {const bd=K.ball(.11,YHR,0,-.01,.07,2);bd.scale.set(1.15,.85,.75);b.head.add(bd);const ms=K.box(.1,.022,.03,YHR2,0,.082,b.fz(0,.082)+.006);b.head.add(ms);for(const sd of [-1,1]){const m2=K.box(.04,.018,.025,YHR2,sd*.055,.065,b.fz(sd*.055,.065));m2.rotation.z=sd*.5;b.head.add(m2)}
  for(const sd of [-1,1])b.head.add(strand(K,YHR,[[sd*.13,.18,.03],[sd*.135,.08,.05],[sd*.1,0,.08]],.025,.025))}
 // the mane: long, wavy, black, a thick hairline swept back and falling to the waist in heavy locks
 {const c=K.ball(.162,YHR,0,.21,-.02,2);c.scale.set(1.05,.92,1.08);b.head.add(c);for(let i=0;i<5;i++){const x=-.09+i*.045;b.head.add(strand(K,YHR2,[[x,.34,.08],[x*1.4,.28,.15],[x*1.8,.16,.16]],.03,.012))}}
 const mane=K.group();mane.position.set(0,.66,-.1);b.body.add(mane);
 for(let i=0;i<14;i++){const a=-1.5+i/13*3,x=Math.sin(a)*.2;mane.add(strand(K,i%3?YHR:YHR2,[[x*.7,.26,-Math.cos(a)*.06],[x,.05,-.08],[x*1.2+Math.sin(i)*.03,-.2,-.1],[x*1.15+Math.cos(i*1.3)*.04,-.45,-.11],[x*1.1,-.62,-.1]],.05,.022))}
 b.mane=mane;
 neckOn(K,b,YSK,.064,.68,.14);
 // the greatcoat: white, double-breasted with two rows of silver buttons, a black belt, the skirt long to the knee
 b.body.add(K.box(.44,.56,.28,YW,0,.36,0));for(const sd of [-1,1])for(let i=0;i<4;i++)b.body.add(K.ball(.016,YS,sd*.07,.55-i*.1,.15,1));
 b.body.add(K.box(.46,.06,.3,0x1a1a1e,0,.1,0),K.box(.06,.05,.02,YS,0,.1,.16));
 const tails=[];for(const [x,z,ax,sg,w,d] of [[0,-.15,'x',-1,.42,.03],[-.12,.15,'x',1,.18,.03],[.12,.15,'x',1,.18,.03]]){const fp=K.group();fp.position.set(x,.06,z);b.body.add(fp);fp.add(K.box(w,.46,d,YW,0,-.23,0),K.box(w+.012,.03,d+.012,YW2,0,-.44,0));tails.push({g:fp,ax,sg,len:.46})}
 // the high collar with three silver medals either side, and the huge crimson cape off the shoulders to the calves
 b.body.add(K.box(.3,.14,.24,YW,0,.68,-.02));for(const sd of [-1,1])for(let i=0;i<3;i++){const m=K.cyl(.017,.017,.01,YS,sd*(.1+i*.035),.66-i*.012,.12,10);m.rotation.x=Math.PI/2;b.body.add(m)}
 const cape=K.group();cape.position.set(0,.62,-.17);b.body.add(cape);const cw=new K.T.Mesh(new K.T.CylinderGeometry(.3,.55,1.5,14,1,true,Math.PI*.6,Math.PI*.8),K.M(YC));cw.material.side=2;cw.position.y=-.72;cape.add(cw);
 const cl=new K.T.Mesh(new K.T.CylinderGeometry(.29,.54,1.48,14,1,true,Math.PI*.6,Math.PI*.8),K.M(YC2));cl.material.side=2;cl.position.y=-.71;cl.position.z=.015;cape.add(cl);
 for(const sd of [-1,1]){const s=K.ball(.12,YC,sd*.22,.02,.08,2);s.scale.set(1.1,.6,1);cape.add(s)}
 b.flaps=tails.concat([{g:cape,ax:'x',sg:-1,len:1.5}]);b.cape=cape;
 b.body.add(b.aL,b.aR,b.head);
 roundLimbs(K,b,{arm:YW,fore:YW,hand:0xf4f4f0,leg:YW,shin:YW,th:.12,sh:.1,ua:.08,fa:.072});
 for(const k of ['lLk','lRk'])if(b[k])b[k].add(cap2(K,.095,.2,YW2,0,-(b.legH||.94)*.34,0));
 // the sword: a broad, long silver blade with a plain cross-guard and a dark grip, held in the right fist (b.grip, the
 // blade runs down -y from it like every gripped sword on the stage)
 b.grip=K.group();b.grip.position.y=-.36;b.aRf.add(b.grip);const sw=K.group();sw.add(K.cyl(.022,.022,.24,0x1a1a20,0,.06,0,8),K.ball(.035,YS,0,.19,0,1),K.box(.3,.04,.05,YS,0,-.08,0));
 const bl=K.box(.11,1.25,.022,0xdfe4ec,0,-.73,0),ed=K.box(.016,1.25,.026,0xf8fbff,.05,-.73,0),tp=K.cone(.078,.16,0xdfe4ec,0,-1.43,0,4);tp.rotation.x=Math.PI;tp.scale.set(1,1,.2);sw.add(bl,ed,tp);sw.traverse(m=>{if(m.isMesh)m.castShadow=false});
 b.grip.add(sw);b.grip.userData.hiltR=.022;b.grip.rotation.x=-1.1;b.sword=sw;b.bladeLen=1.5;
 g.userData.b=b;return {g,b}}
F.yhwach={height:2.05,rest:{aR:-.3,aRz:.1,aRf:-.5,aL:.1,aLz:-.15,aLf:-.2},build:K=>yhwachBuild(K).g};

// ======================= GROUNDS =======================
// a tree with a real trunk and branches that carry the foliage (the owner 12-07: the tree must be attached to its branches)
function tree(K,x,z,o){const g=K.group();g.position.set(x,0,z);K.world(g);const r=K.rnd,h=o.h||5,tr=o.tr||.32;
 g.add(K.cyl(tr*.7,tr,h,o.bark,0,h/2,0,8));g.add(K.cyl(tr*1.3,tr*1.6,.4,o.bark,0,.2,0,8));
 const nb=o.nb||4;for(let i=0;i<nb;i++){const a=i/nb*6.28+r(),L=(o.bl||1.8)*(.8+r()*.4),y0=h*(.62+i*.08),el=.55+r()*.3;
  const p0=K.V(0,y0,0),p1=K.V(Math.cos(a)*L*.55,y0+L*el*.5,Math.sin(a)*L*.55),p2=K.V(Math.cos(a)*L,y0+L*el*.85,Math.sin(a)*L);
  g.add(S3.fr.strand(K,o.bark,[[0,y0,0],[p1.x,p1.y,p1.z],[p2.x,p2.y,p2.z]],tr*.45,tr*.22));
  for(let k=0;k<(o.puffs||3);k++){const f=K.ball((o.fr||.9)*(.7+r()*.5),o.leaf[(i+k)%o.leaf.length],p2.x+(r()-.5)*.8,p2.y+.2+r()*.5,p2.z+(r()-.5)*.8,1);f.scale.y=.7;f.receiveShadow=false;g.add(f)}}
 for(let k=0;k<3;k++){const f=K.ball((o.fr||.9)*1.2,o.leaf[k%o.leaf.length],(r()-.5)*.6,h+.3+k*.25,(r()-.5)*.6,1);f.scale.y=.72;f.receiveShadow=false;g.add(f)}return g}
const floorSlab=(K,col,far)=>{const T=K.T;const fp=new T.Mesh(new T.PlaneGeometry(160,160),K.M(far));fp.rotation.x=-Math.PI/2;fp.position.y=-.3;fp.receiveShadow=true;K.world(fp);K.world(K.box(34,.3,34,col,-6,-.15,0))};

// Beerus's planet (DBS): a quiet garden world under a violet sky - soft blue-green turf and winding stone paths, a
// clear pond with lily pads, strange round-crowned trees, smooth boulders; behind, the god's home: a towering stone
// spire with roots like a tree, crowned by the pyramid palace, and great rocks floating in the sky
G.beerusplanet=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x6a5aa8);K.sun(0xfff0e0,.95,[-4,10,5]);K.hemi(0xc8b8ff,0x4a5a3a,.62);K.fog(0x8a7ac0,44,110);
 floorSlab(K,0x5a9a62,0x4e8a5a);
 // turf in patches of slightly different greens, top faces only
 const TU=[];for(let i=0;i<34;i++)for(let j=0;j<30;j++){const x=-22+i*1.0,z=-15+j*1.0;if(r()<.55)continue;TU.push([.9+r()*.6,.02,.9+r()*.6,[0x5ea468,0x58985f,0x64aa6e,0x52905a][Math.floor(r()*4)],x+r()*.4,.012,z+r()*.4])}K.scatter(TU);
 // the stone path: flat irregular flags in a curving line from the front up toward the spire
 const PA=[];for(let i=0;i<26;i++){const t=i/25,x=4-t*16+Math.sin(t*5)*1.2,z=1.5-t*9+Math.cos(t*4)*1.5;for(const dz of [-.45,.45])PA.push([.75+r()*.2,.03,.62+r()*.2,[0xc8c0b0,0xb8b0a0,0xd0c8b8][i%3],x+r()*.15,.03,z+dz])}K.scatter(PA);
 // the pond: still water with a stone rim and lily pads, a small koi
 {const W=new T.Mesh(new T.CircleGeometry(3.2,28),K.M(0x3a7ab8));W.rotation.x=-Math.PI/2;W.position.set(-7.5,.05,-5.2);W.scale.set(1.3,1,1);K.world(W);
  for(let i=0;i<26;i++){const a=i/26*6.28;const s=K.ball(.32+r()*.12,0x9a9488,-7.5+Math.cos(a)*4.15,.06,-5.2+Math.sin(a)*3.2,1);s.scale.y=.5;K.world(s)}
  for(const [x,z,s] of [[-8.6,-4.4,.5],[-6.2,-6.4,.4],[-7.9,-6.6,.35],[-5.6,-4.3,.45]]){const L=new T.Mesh(new T.CircleGeometry(s,12,.3,5.7),K.M(0x4aa05a));L.rotation.x=-Math.PI/2;L.position.set(x,.065,z);K.world(L);const fl=K.ball(.09,0xf0a8d0,x+.1,.12,z,1);fl.scale.y=.6;K.world(fl)}}
 const fish=K.group(K.ball(.18,0xf08a3a,0,0,0,1),K.cone(.12,.2,0xf0a050,-.25,0,0,4));fish.children[0].scale.set(1.6,.6,.7);fish.children[1].rotation.z=Math.PI/2;
 // round-crowned trees with violet and teal leaves (their branches carry the crowns)
 for(const [x,z,h,lv] of [[-10.5,2.5,5.5,[0xb86ad0,0xa058c0]],[-4.5,-9.5,4.8,[0x3ab8a8,0x2aa090]],[-12.5,-3,6.2,[0x3ab8a8,0x48c8b8]],[1.5,-10.8,5,[0xb86ad0,0xc888e0]],[-8.5,8.5,5,[0xd078b0,0xb86ad0]],[5.5,-8.5,4.4,[0x48c8b8,0x3ab8a8]]])tree(K,x,z,{h,bark:0x6a4a3a,leaf:lv,fr:1,nb:4});
 // smooth round boulders and clumps of tall grass
 for(const [x,z,s] of [[-3.5,6.5,.8],[-6,3.5,.5],[3.5,-6,.7],[-1.5,-7.5,.45],[-11,-7,1.1],[6.4,5.6,.6]]){const b=K.ball(s,0x8a8698,x,s*.45,z,1);b.scale.y=.8;K.world(b)}
 for(let i=0;i<22;i++){const x=-12+r()*16,z=-10+r()*18;if(Math.abs(z)<3.8&&x>-3)continue;for(let k=0;k<4;k++){const c=K.cone(.05,.45+r()*.2,0x4a9a52,x+(r()-.5)*.3,.22,z+(r()-.5)*.3,4);c.rotation.z=(r()-.5)*.4;c.castShadow=false;K.world(c)}}
 // the spire: a colossal rock column with root buttresses, the palace pyramid on its flat top
 {const g=K.group();g.position.set(-16,0,-10);K.world(g);const R=0x8a7a6a,R2=0x6e6050;g.add(K.cyl(2.6,4.2,16,R,0,8,0,9),K.cyl(3.8,2.6,2,R2,0,16.8,0,9));
  for(let i=0;i<7;i++){const a=i/7*6.28;const rt=K.cone(1.1,5,R2,Math.cos(a)*3.8,2,Math.sin(a)*3.8,6);rt.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);g.add(rt)}
  const py=K.cone(3.2,4.2,0xd8c8a0,0,19.9,0,4);py.rotation.y=Math.PI/4;g.add(py);g.add(K.cone(.9,1.3,0xe8a838,0,22.4,0,4));for(const sd of [-1,1])g.add(K.box(.12,2.2,.12,0x4a3a6a,sd*2,18.9,2.3))}
 // floating rocks in the sky, bobbing slowly; each has grass on top and a little tree
 const FR=[];for(const [x,y,z,s] of [[-6,12,-16,1.4],[4,15,-18,1],[-20,10,2,1.6],[-14,16,6,1.1]]){const g=K.group();g.position.set(x,y,z);const c=K.cone(1.6*s,2.8*s,0x7a6a5a,0,-1.4*s,0,7);c.rotation.x=Math.PI;g.add(c,K.cyl(1.6*s,1.6*s,.3,0x5aa062,0,.1,0,7));const t=K.ball(.6*s,0x3ab8a8,.3,.9*s,0,1);g.add(K.cyl(.08,.1,.8*s,0x6a4a3a,.3,.4*s,0,6),t);FR.push([g,y,r()*6]);K.ambient(g,()=>{})}
 K.ambient(fish,(t)=>{for(const [g,y,p] of FR)g.position.y=y+Math.sin(t*.4+p)*.35;const a=t*.5;fish.position.set(-7.5+Math.cos(a)*1.8,.0,-5.2+Math.sin(a)*1.2);fish.rotation.y=-a-Math.PI/2;fish.visible=Math.sin(t*.9)>-.2})};

// East Gorteau palace (HxH 2011): the King's hall - polished stone in a two-tone check, round columns with gilded
// capitals, tall arched windows with red drapes, a broad staircase behind; on a rug to one side the low table where
// the King and Komugi played Gungi, the board laid out, two floor cushions; oil lamps on stands
G.gorteau=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x1a1610);K.sun(0xfff0d8,.8,[-5,9,4]);K.hemi(0xd8c8a8,0x3a3024,.6);K.fog(0x2a2218,42,95);
 floorSlab(K,0x6a5a48,0x2a2218);
 const TI=[];for(let i=0;i<26;i++)for(let j=0;j<26;j++){const x=-18+i*1.1,z=-14+j*1.1;TI.push([1.08,.03,1.08,(i+j)%2?0xc8b89a:0x8a6a4a,x,.02,z])}K.scatter(TI);
 // a long red runner with gold borders across the hall
 K.world(K.box(26,.03,2.4,0x8a1a1e,-6,.05,-5.6));for(const sd of [-1,1])K.world(K.box(26,.035,.12,0xd8b040,-6,.055,-5.6+sd*1.14));
 // columns: round shafts on square plinths, gilded capitals and bases
 const col=(x,z)=>{K.world(K.box(1.2,.4,1.2,0x8a7a62,x,.2,z),K.cyl(.42,.48,.3,0xc8a040,x,.55,z,12),K.cyl(.38,.4,8,0xe0d4bc,x,4.7,z,12),K.cyl(.5,.38,.5,0xc8a040,x,8.9,z,12),K.box(1.3,.3,1.3,0x8a7a62,x,9.3,z))};
 for(const z of [-9.5,-1.8,4.5,10])col(-8.5,z);for(const x of [-3.5,2.5])col(x,-10.2);
 // back walls with tall arched windows and red drapes; a dark gallery above
 K.world(K.box(.6,12,32,0x9a8a70,-12.4,6,0),K.box(30,12,.6,0x8a7a62,-1,6,-12.6));
 for(const z of [-7.5,-4,2,6.5]){K.world(glowBox(K,.08,4.6,1.5,0xf0dcb0,-12.06,4.6,z,.9),glowBox(K,.08,1.2,1.1,0xf0dcb0,-12.06,7.3,z,.9));for(const sd of [-1,1])K.world(K.box(.12,5.4,.4,0x8a1a1e,-11.96,4.8,z+sd*.95));K.world(K.box(.16,.25,2.6,0xc8a040,-11.96,7.9,z))}
 for(const x of [-8,0,4.5]){K.world(glowBox(K,1.5,4.6,.08,0xf0dcb0,x,4.6,-12.26,.9));for(const sd of [-1,1])K.world(K.box(.4,5.4,.12,0x8a1a1e,x+sd*.95,4.8,-12.16))}
 // the staircase up to the gallery, behind the far columns
 for(let i=0;i<9;i++)K.world(K.box(5.4,.3,.6,0xb8a888,-6+0,.15+i*.3,-11.6+i*0+(-0)));
 for(let i=0;i<9;i++)K.world(K.box(.6,.3,5.4,0xb8a888,-11.7+i*0,.15+i*.3,-6.6+i*0));
 // the Gungi corner: a patterned rug, the low table with the 9x9 board and its pieces, two cushions, a lamp
 {const g=K.group();g.position.set(-6.2,0,1.6);K.world(g);g.add(K.box(3.6,.03,3,0x6a2a2a,0,.05,0),K.box(3.3,.034,2.7,0x8a4a3a,0,.055,0),K.box(1.6,.03,1.2,0xc8a040,0,.06,0));
  g.add(K.box(1.2,.06,1.2,0x5a3a22,0,.42,0));for(const [x,z] of [[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])g.add(K.box(.08,.38,.08,0x4a2e1a,x,.21,z));g.add(K.box(1.02,.035,1.02,0xd8b878,0,.47,0));
  for(let i=1;i<9;i++){g.add(K.box(1.0,.008,.01,0x3a2a1a,0,.49,-.5+i*.111),K.box(.01,.008,1.0,0x3a2a1a,-.5+i*.111,.49,0))}
  const PC=[[1,1],[3,2],[4,4],[6,3],[2,6],[5,7],[7,5],[0,4],[8,2],[4,8]];PC.forEach(([i,j],k)=>{const p=K.cyl(.035,.04,.025,k%2?0xf4f0e8:0x1e1e22,-.444+i*.111,.505,-.444+j*.111,8);g.add(p)});
  for(const sd of [-1,1]){const c=K.cyl(.36,.38,.12,0x3a4a8a,sd*1.05,.12,0,10);c.scale.z=.9;g.add(c)}
  g.add(K.cyl(.08,.12,1.3,0x8a6a3a,1.4,.65,-1.1,6),K.cyl(.16,.12,.2,0xc8a040,1.4,1.35,-1.1,8));const gl=K.glow(.12,0xffc870,.9);gl.position.set(-4.8,1.5,.5);K.world(gl)}
 // oil lamp stands along the hall
 for(const [x,z] of [[-10.4,-5.6],[-10.4,3],[-4,-10],[3,-9.4]]){K.world(K.cyl(.06,.12,1.8,0x6a5a3a,x,.9,z,6),K.cyl(.22,.16,.2,0xc8a040,x,1.9,z,8));const gl=K.glow(.16,0xffc060,.85);gl.position.set(x,2.1,z);K.world(gl)}
 // a great chandelier over the far hall
 {const g=K.group();g.position.set(-7,7.5,-6);K.world(g);g.add(K.cyl(.02,.02,4,0x5a4a2a,0,2,0,4),new T.Mesh(new T.TorusGeometry(1.2,.05,6,20),K.M(0xc8a040)));g.children[1].rotation.x=Math.PI/2;for(let i=0;i<10;i++){const a=i/10*6.28;const gl=K.glow(.07,0xffd890,.9);gl.position.set(Math.cos(a)*1.2,.12,Math.sin(a)*1.2);g.add(gl)}}};

// Kaguya's ice dimension: a silent world of ice - a pale blue frozen plain scored with cracks and drifted snow, jagged
// clear-blue crystal spires leaning out of the ground, ice mountains on the horizon, flakes drifting down
G.kaguyaice=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x9ab4d0);K.sun(0xeef6ff,.6,[-4,10,6]);K.hemi(0xb8c8e4,0x4a6080,.5);K.fog(0xc8d8ea,46,120);
 floorSlab(K,0xa8c4dc,0x98b4cc);
 const IC=[];for(let i=0;i<30;i++)for(let j=0;j<28;j++){if(r()<.4)continue;IC.push([1+r()*.5,.02,1+r()*.5,[0xb0cae0,0xa2bed8,0xbad2e6,0x9cb8d2][Math.floor(r()*4)],-20+i*1.0+r()*.3,.012,-14+j*1.0+r()*.3])}K.scatter(IC);
 // cracks in the ice: long thin dark-blue lines in forks (long, not dots)
 for(let i=0;i<9;i++){let x=-12+r()*14,z=-9+r()*16,a=r()*6.28;for(let k=0;k<4;k++){const L=1+r()*1.4;const c=K.box(L,.01,.05,0x7a98c0,x+Math.cos(a)*L/2,.035,z+Math.sin(a)*L/2);c.rotation.y=-a;c.castShadow=false;K.world(c);x+=Math.cos(a)*L;z+=Math.sin(a)*L;a+=(r()-.5)*1.1}}
 // snow drifts: low soft mounds
 for(const [x,z,s] of [[-5,7,1.4],[-9,-1,1.8],[2.5,-7.5,1.2],[-3,-9,1.6],[5.8,6,1.1],[-12,5,2]]){const m=K.ball(s,0xdce8f4,x,0,z,1);m.scale.set(1.3,.35,1);m.receiveShadow=false;K.world(m)}
 // crystal spires: clusters of faceted blue prisms leaning outward
 const cl=(x,z,s)=>{const g=K.group();g.position.set(x,0,z);K.world(g);for(let k=0;k<5;k++){const h=(2+r()*3)*s,w=(.35+r()*.3)*s;const c=K.cyl(w*.2,w,h,[0x9ac8f0,0xb8dcf8,0x7ab0e0][k%3],(r()-.5)*1.2*s,h/2-.1,(r()-.5)*1.2*s,5);c.rotation.set((r()-.5)*.6,r()*6,(r()-.5)*.6);c.material.transparent=true;c.material.opacity=.88;c.receiveShadow=false;g.add(c)}return g};
 for(const [x,z,s] of [[-8,-7,1.6],[-11,2,1.3],[-4,-11,1.2],[3,-9,1],[-13.5,-4.5,2],[-7,8,1.1],[6.5,-5.5,.8],[-1,9.5,.9]])cl(x,z,s);
 // ice mountains on the horizon
 for(const [x,z,h] of [[-26,-12,18],[-30,4,22],[-20,-24,16],[-8,-28,20],[-34,-8,14]]){const m=K.cone(h*.6,h,0xa8c4e0,x,h/2-1,z,6);m.receiveShadow=false;K.world(m);const cap=K.cone(h*.22,h*.37,0xf0f6fc,x,h-1-h*.18,z,6);cap.receiveShadow=false;K.world(cap)}
 // snowflakes drifting (flat flakes, a few, big enough not to read as dots)
 const fg=K.group(),SN=[];for(let i=0;i<26;i++){const m=new T.Mesh(new T.PlaneGeometry(.1,.1),K.BM(0xffffff,.8));m.castShadow=false;fg.add(m);SN.push([m,-14+r()*18,r()*9,-10+r()*20,r()*6])}
 K.ambient(fg,(t)=>{for(const [m,x,y,z,q] of SN){m.position.set(x+Math.sin(t*.5+q)*.6,9-((y+t*.5)%9),z+Math.cos(t*.4+q)*.6);m.rotation.set(t+q,t*.7,0)}})};

// Wahrwelt (Bleach TYBW): Yhwach's world built over the Soul King's palace - a vast plaza of white stone under a
// grey-violet sky, white towers with slate-blue roofs and tall arched windows, a broad flight of steps up to the empty
// throne, white banners with a plain cross-of-light motif, and distant floating islands - each carrying its own city,
// bridges joining them - drifting in the sky
G.wahrwelt=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x4a4a62);K.sun(0xf0f0ff,.66,[-4,10,5]);K.hemi(0xc8c8e0,0x3a3a4a,.5);K.fog(0x5a5a72,44,115);
 floorSlab(K,0xd8d8d4,0x8a8a9a);
 const TI=[];for(let i=0;i<30;i++)for(let j=0;j<28;j++){const x=-20+i*1.2,z=-15+j*1.2;TI.push([1.16,.03,1.16,[0xc8c8c4,0xbcbcb8,0xd0d0cc,0xb4b4b0][(i*7+j*3)%4],x,.02,z])}K.scatter(TI);
 // a border band of dark stone every fifth row
 for(let i=0;i<6;i++){K.world(K.box(36,.012,.14,0x8a8a98,-6,.04,-15+i*6.0-.6));}
 // white obelisks round the plaza, a pale blue light burning in a slit down each face
 for(const [x,z] of [[-6.5,5.8],[-3.5,-7.6],[4.6,-6.2],[-9,-3.4]]){const g=K.group();g.position.set(x,0,z);K.world(g);g.add(K.box(1.1,.4,1.1,0xb8b8b4,0,.2,0),K.box(.6,3.4,.6,0xe4e4e0,0,2.1,0),K.cone(.43,.7,0xe4e4e0,0,4.15,0,4));g.children[2].rotation.y=Math.PI/4;
  for(const [dx,dz] of [[.31,0],[-.31,0],[0,.31],[0,-.31]])g.add(glowBox(K,dx?.02:.08,2.2,dz?.02:.08,0xa8d0ff,dx,2.2,dz,.85))}
 // a long still reflecting channel with a white kerb, off the fight line
 {const W=K.box(14,.02,1.4,0x5a6a8a,-3,.05,-10);W.castShadow=false;K.world(W);for(const sd of [-1,1])K.world(K.box(14.4,.16,.18,0xe0e0dc,-3,.08,-10+sd*.79));K.world(K.box(.18,.16,1.76,0xe0e0dc,4.1,.08,-10),K.box(.18,.16,1.76,0xe0e0dc,-10.1,.08,-10))}
 // low parapets broken in places, the broken blocks fallen beside them; scorched marks of an earlier battle
 for(const [x,z,L,ry] of [[-7.5,-6.5,4,.6],[-4.5,8.2,3.4,0]]){const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;K.world(g);g.add(K.box(L,.7,.4,0xd8d8d4,0,.35,0),K.box(L+.1,.1,.5,0xc8c8c4,0,.75,0));const bk=K.box(.5,.4,.4,0xd8d8d4,L/2+.5,.2,.4);bk.rotation.set(.2,.5,.3);g.add(bk);const bk2=K.box(.4,.3,.35,0xd0d0cc,L/2+.2,.15,-.5);bk2.rotation.y=1.1;g.add(bk2)}
 for(const [x,z,s] of [[2.4,5.2,1.1],[-4.6,-4.4,.9]]){const m=new T.Mesh(new T.CircleGeometry(s,10),K.BM(0x3a3a44,.35));m.rotation.x=-Math.PI/2;m.position.set(x,.045,z);m.castShadow=false;K.world(m)}
 // the steps and the empty throne
 for(let i=0;i<6;i++)K.world(K.box(3.4-i*.25,.3,8-i*.6,i%2?0xe0e0dc:0xd0d0cc,-12+i*.45,.15+i*.3,0));
 {const th=K.group();th.position.set(-10,1.8,0);K.world(th);th.add(K.box(1.2,.6,1.4,0xf0f0ec,0,.3,0),K.box(.3,3,1.4,0xf0f0ec,-.5,1.5,0),K.box(.1,2.4,.9,0x2a2a3a,-.33,1.6,0),K.cone(.5,.9,0xf0f0ec,-.5,3.4,0,4))}
 // white towers with slate roofs and window slits
 const tower=(x,z,h,w)=>{const g=K.group();g.position.set(x,0,z);K.world(g);g.add(K.cyl(w,w*1.1,h,0xeeeeea,0,h/2,0,8),K.cone(w*1.25,w*2.2,0x5a6a8a,0,h+w*1.1,0,8),K.cyl(w*1.15,w*1.15,.3,0xd0d0cc,0,h,0,8));
  for(let k=0;k<Math.floor(h/2.2);k++)for(let a=0;a<4;a++){const an=a/4*6.28+.4;const wd=K.box(.18,.9,.05,0x2a2a3e,Math.sin(an)*w*1.01,1.4+k*2.2,Math.cos(an)*w*1.01);wd.rotation.y=an;g.add(wd)}return g};
 for(const [x,z,h,w] of [[-14,-8,14,1.4],[-15,6,12,1.2],[-7,-13,11,1.1],[2,-12.5,9,1],[-18,-1,18,1.8],[-11,11,9,1]])tower(x,z,h,w);
 // walls joining the towers, with arches
 K.world(K.box(.8,6,24,0xe4e4e0,-16.5,3,0),K.box(22,6,.8,0xe4e4e0,-4,3,-14));for(const z of [-6,-2,2,6])K.world(K.box(.1,3.6,1.6,0x3a3a4e,-16.06,2.2,z));for(const x of [-10,-5,0,4])K.world(K.box(1.6,3.6,.1,0x3a3a4e,x,2.2,-13.56));
 // banners: white cloth with a plain pale-blue star-cross of five points (no text, no symbols beyond the shape)
 for(const [x,z,ry] of [[-15.9,-4,Math.PI/2],[-15.9,4,Math.PI/2],[-7.5,-13.5,0],[1,-13.5,0]]){const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;K.world(g);g.add(K.box(1.4,4.2,.05,0xf4f4f8,0,3.8,0),K.box(.1,1.2,.06,0x7a9ac8,0,4.2,.03),K.box(.8,.1,.06,0x7a9ac8,0,4.4,.03),K.box(1.6,.1,.1,0x8a8a9a,0,5.95,0))}
 // the floating islands: each a rock with a little white city on top; slow drift, each in its own lane
 const IS=[];for(const [x,y,z,s] of [[-24,13,-18,2.2],[-6,17,-26,1.8],[8,14,-22,1.6],[-30,15,4,2]]){const g=K.group();g.position.set(x,y,z);const c=K.cone(2.2*s,3.6*s,0x6a6a7a,0,-1.8*s,0,7);c.rotation.x=Math.PI;g.add(c,K.cyl(2.2*s,2.2*s,.3,0xd8d8d4,0,.1,0,7));
  for(let k=0;k<6;k++){const a=k/6*6.28,rr=(.4+r()*.9)*s,h=(.6+r()*1.6)*s;g.add(K.box(.5*s,h,.5*s,0xeeeeea,Math.cos(a)*rr,h/2+.2,Math.sin(a)*rr),K.cone(.4*s,.5*s,0x5a6a8a,Math.cos(a)*rr,h+.45*s,Math.sin(a)*rr,4))}
  K.ambient(g,()=>{});IS.push([g,y,r()*6])}
 K.ambient(null,(t)=>{for(const [g,y,p] of IS)g.position.y=y+Math.sin(t*.25+p)*.4})};

// ======================= MOVES =======================
const sideOf=(K,me)=>{const f=fwd(K,me);return K.V(f.z,0,-f.x)};
const BM=(K,c,o)=>{const m=K.BM(c,o).clone();m.depthWrite=false;return m};
// a rising mote: a thin vertical sliver of light (reads as a streak, never a dot)
function mote(K,p,col,life=.9,v=1.2,w=.05,h=.18){const m=glowBox(K,w,h,w,col,0,0,0,.9);m.position.copy(p);const dx=(Math.random()-.5)*.3,dz=(Math.random()-.5)*.3;K.add(m,(e,dt)=>{const k=e.t/life;m.position.y+=v*(dt||.016);m.position.x+=dx*(dt||.016);m.position.z+=dz*(dt||.016);m.material.opacity=.9*(1-k);m.scale.y=1+k;return k<1});return m}
// a soft see-through body sheath that follows a fighter (a tint over the body, never a flash)
function sheath(K,f,col,peak,dur,o={}){const o0=f.o,h=f.h||1.8;const m=new K.T.Mesh(new K.T.SphereGeometry(1,14,10),BM(K,col,.001));m.castShadow=false;m.scale.set(o.w||.42,h*.56,o.w||.42);
 K.add(m,(e)=>{if(f.o!==o0)return false;m.position.copy(f.pos).setY(h*.5);const k=e.t/dur;m.material.opacity=peak*Math.min(1,e.t/.25,(1-k)/.3)*(o.pulse?(.8+.2*Math.sin(e.t*9)):1);return k<1});return m}
const frozen=(foe)=>{const fr=foe&&foe.flags&&foe.flags.frozen;return fr&&fr>((S3._st&&S3._st()&&S3._st().t)||0)};

// ---------- Beerus ----------
// Hakai (the card: Beerus's open palm, a violet glow): no wind-up, no projectile - he lifts an open hand toward the
// enemy, a lilac light outlines them, and pieces of them start to come apart into streaks of violet light drifting up;
// it stops short of erasing them only because they hold on - they buckle to a knee; he closes the hand
MV.beerus_hakai=(K,me,foe)=>{const o0=me.o;hold(K,me,2.6);
 swing(K,me,[[0,REST],[.35,{aR:-1.45,aRz:.08,aRf:-.12,aL:.25,aLz:-.1,aLf:-1.3,look:-.05,lean:-.04}],[1.8,{aR:-1.5,aRz:.05,aRf:-.08,aL:.25,aLz:-.1,aLf:-1.3,look:-.05}],[2.0,{aR:-1.35,aRf:-.55,aL:.25,aLf:-1.3}],[2.4,REST]],{hold:.05,rate:16});
 K.at(.4,()=>{if(me.o!==o0)return;const gl=K.glow(.07,0xc89aff,.8);K.add(gl,(e)=>{if(me.o!==o0)return false;gl.position.copy(K.hand(me,'aR'));gl.material.opacity=.8*Math.min(1,e.t/.2,(1.6-e.t)/.3);return e.t<1.6})});
 K.at(.55,()=>{sheath(K,foe,0xb47aff,.32,1.6,{pulse:1});K.add(K.group(),(e)=>{if(Math.random()<.55){const h=foe.h||1.8;mote(K,foe.pos.clone().add(K.V((Math.random()-.5)*.6,.2+Math.random()*h*.9,(Math.random()-.5)*.6)),Math.random()<.5?0xd8b0ff:0x9a6aff,.9,1.4)}return e.t<1.5})});
 K.lamp(0xa06aff,(e)=>e.t<2&&[K.chest(foe),e.t<.5?0:e.t<1.2?(e.t-.5)*.7:Math.max(0,.5-(e.t-1.2)*.6)],.5);
 K.at(1.05,()=>{K.impact(.1,1.2);K.pose(foe,{crouch:.38,lean:.35,look:.3,aR:.25,aRz:.3,aL:.25,aLz:-.3},.9);K.flag(foe,'hold',.8)});return 1.05};

// Sphere of Destruction: index finger raised, an orb of destruction energy swells over the fingertip (DBS: magenta-
// violet with a pink sheen and violet crackles - not fire, the owner 12-12) and he flicks it down at the enemy; it bursts
// in a violet shockwave and leaves faint violet motes drifting off them
MV.beerus_sphere=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,2.4);
 swing(K,me,[[0,REST],[.3,{aR:-2.95,aRz:-.05,aRf:-.05,aL:.25,aLz:-.1,aLf:-1.3,look:-.25,lean:-.05}],[1.2,{aR:-3.0,aRz:-.05,aRf:-.05,look:-.25}],[1.4,{aR:-1.9,aRz:.05,aRf:-.4,twist:-.25,lean:.15,look:0},'in'],[1.55,{aR:-1.1,aRz:.1,aRf:-.2,twist:-.3,lean:.18},'out'],[2.1,REST]],{hold:.05,rate:24});
 const ball=S3.fx.kiBall(K,.06,0x8a2ac0,0xf0a0f0);const cor=[];for(let i=0;i<6;i++){const c=K.glow(.07,i%2?0xffc8f8:0xb04ae0,.6);c.castShadow=false;ball.add(c);cor.push(c)}
 K.at(.35,()=>{if(me.o!==o0)return;K.add(ball,(e)=>{if(me.o!==o0)return false;if(ball.userData.go)return !!ball.parent;const s=.4+5*ease(clamp01(e.t/.8));ball.scale.setScalar(s);ball.position.copy(K.hand(me,'aR')).add(K.V(0,.1+.06*s,0));cor.forEach((c,i)=>{const a=e.t*3+i*1.05;c.position.set(Math.cos(a)*.07,Math.sin(a*1.3)*.05,Math.sin(a)*.07);c.scale.setScalar(.8+.4*Math.sin(e.t*12+i))});return !ball.userData.done})});
 K.lamp(0xc05aff,(e)=>e.t<2.2&&[ball.position.clone(),e.t<.4?0:e.t<1.4?.5:Math.max(0,.5-(e.t-1.4)*.8)],.7);
 K.at(1.42,()=>{if(me.o!==o0)return;ball.userData.go=1;const a=ball.position.clone(),b=K.chest(foe),kit0=S3.finKit;K.add(K.group(),(e)=>{const k=clamp01(e.t/.3);ball.position.lerpVectors(a,b,k);ball.position.y+=Math.sin(k*Math.PI)*.4;if(k>=1){ball.userData.done=1;ball.parent&&ball.parent.remove(ball);
   const p=K.chest(foe);const bl=K.glow(.35,0xb04ae0,.5);bl.castShadow=false;bl.position.copy(p);K.add(bl,(e2)=>{bl.scale.setScalar(1+e2.t*2.5);bl.material.opacity=Math.max(0,.5*(1-e2.t/.35));return e2.t<.35});K.ring(p,0xd890ff,2.2,.35,.5);K.ring(p,0xffc8f8,1.4,.3,.45);K.dust(foe.pos.clone(),8,.35);K.impact(.12,1.8);K.knock(foe,1.2,.4);
   const o1=foe.o;K.add(K.group(),(e3)=>{if(foe.o!==o1)return false;if(Math.random()<.35)mote(K,K.chest(foe).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.5,(Math.random()-.5)*.3)),Math.random()<.5?0xd8b0ff:0xb04ae0,.6,.8,.04,.1);return e3.t<1.4})}return k<1})});return 1.72};

// Divine Reflexes: a god's reflexes - he sways out of the line three times faster than the eye, each sway leaving an
// afterimage that fades, hands still behind his back; the last sway settles into a faint lilac sheen (the Shield), and
// his tail flicks once, like a cat about to pounce
MV.beerus_reflex=(K,me,foe)=>{const o0=me.o,sd=sideOf(K,me),home=me.pos.clone();hold(K,me,2.0);
 const P=[[.15,.55],[.4,-.6],[.65,.35],[.9,0]];let last=home.clone();
 P.forEach(([t,x],i)=>{K.at(t,()=>{if(me.o!==o0)return;after(K,me,.45,.45,.35);const to=home.clone().addScaledVector(sd,x),fr=last.clone();last=to.clone();S3.tj.dash(K,me,fr,to,0,.08);K.pose(me,{lean:x?.08:0,twist:-x*.35,crouch:x?.12:0,aR:.25,aRz:.15,aRf:-1.25,aL:.25,aLz:-.15,aLf:-1.25},.24)})});
 K.at(1.0,()=>{if(me.o!==o0)return;sheath(K,me,0xc8a0ff,.22,1.0);K.flatRing(me.pos.clone().setY(.06),0xb890ff,1.4,.5,.4);if(me.b.tail)K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.b.tail.forEach((s,i)=>{s.rotation.y+=Math.sin(e.t*16-i*.6)*.12*(1-e.t/.6)});return e.t<.6})});
 return .9};

// Temporal Do-Over: Whis comes down out of the sky in his column of light, lands beside Beerus, taps the butt of his
// staff on the ground - and time runs backwards round Beerus: rings of light shrink in on him, his afterimages step
// back into him, the hurt undoes itself; Whis rises back up his column and is gone
MV.whis_rewind=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=sideOf(K,me);hold(K,me,3.2);const side=(me.home.x>=0?1:-1)*(Math.sign(sd.x)||1);
 const spot=me.pos.clone().addScaledVector(sd,side*1.25).addScaledVector(f,-.5);spot.y=0;
 const n=S3.tj.spawn(K,'whis',spot.clone().add(K.V(0,7,0)),K.toward(me));n.full=1;n.o.rotation.y=Math.atan2(me.pos.x-spot.x,me.pos.z-spot.z);
 const beam=new K.T.Mesh(new K.T.CylinderGeometry(.55,.55,14,16,1,true),BM(K,0xc8e8ff,.001));beam.castShadow=false;beam.position.copy(spot).setY(7);K.add(beam,(e)=>{beam.material.opacity=.28*Math.min(1,e.t/.3,Math.max(0,(3.1-e.t)/.3))*(e.t>.9&&e.t<2.3?.35:1);return e.t<3.1});
 K.add(K.group(),(e)=>{const k=clamp01(e.t/.8);if(e.t<2.4)n.o.position.y=7*(1-ease(k));else n.o.position.y=7*ease(clamp01((e.t-2.4)/.7));return e.t<3.1});
 K.add(K.group(),()=>{if(!n.o.parent||!n.b.staff)return false;const st=n.b.staff,q=new K.T.Quaternion();st.parent.updateMatrixWorld(true);st.parent.getWorldQuaternion(q);st.quaternion.copy(q.invert());return true});
 K.at(.9,()=>{n.pose={aL:-.1,aLz:-.05,aLf:-.1,aR:-.5,aRz:.2,aRf:-.6}});
 K.at(1.05,()=>{n.pose={aL:-.35,aLz:-.05,aLf:-.4,aR:-.5,aRz:.2,aRf:-.6};K.flatRing(spot.clone().setY(.05),0x9ad8ff,.8,.3,.5);if(n.b.orb)K.add(K.group(),(e)=>{n.b.orb.scale.setScalar(1+.6*Math.sin(Math.min(1,e.t/1.2)*Math.PI));return e.t<1.2})});
 // the rewind: rings that SHRINK onto him, ghosts of him that slide back into his body
 for(let i=0;i<4;i++)K.at(1.15+i*.18,()=>{if(me.o!==o0)return;const m=new K.T.Mesh(new K.T.RingGeometry(.9,1,40),BM(K,0xa8d8ff,.5));m.rotation.x=-Math.PI/2;m.castShadow=false;m.position.copy(me.pos).setY(.07);K.add(m,(e)=>{const k=clamp01(e.t/.5);m.scale.setScalar(2.6*(1-k)+.3);m.material.opacity=.5*(1-k*.6);return k<1})});
 for(let i=0;i<3;i++)K.at(1.2+i*.22,()=>{if(me.o!==o0)return;const g=after(K,me,.5,.4,.5);const off=sd.clone().multiplyScalar((i-1)*.7).addScaledVector(f,-.5);g.position.add(off);const p0=g.position.clone();K.add(K.group(),(e)=>{g.position.lerpVectors(p0,p0.clone().sub(off),ease(clamp01(e.t/.45)));return e.t<.45})});
 healGlow(K,me,0xa8e0ff,1.2,1.0);K.at(2.4,()=>{n.pose={aL:-.1,aLz:-.05,aLf:-.1,aR:.1,aRz:.1,aRf:-.3}});K.at(3.15,()=>{n.o.parent&&n.o.parent.remove(n.o)});return 1.4};

// ---------- Meruem ----------
// tail poses: CURL raises it up and over his shoulder like a scorpion's; the strike throws it out at the target
function tailTo(K,me,t0,d,fn){const o0=me.o,T=me.b.tail;if(!T)return;K.at(t0,()=>{me.b.tailHeld=1;const st=T.map(s=>[s.rotation.x,s.rotation.y]);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/d);T.forEach((s,i)=>{const [x,y]=fn(i,T.length);s.rotation.x=st[i][0]+(x-st[i][0])*ease(k);s.rotation.y=st[i][1]+(y-st[i][1])*ease(k)});return k<1})})}
const tailFree=(K,me,t)=>K.at(t,()=>{if(me.b)me.b.tailHeld=0});
// the tail laid along a curve in world space: each segment turned so the chain follows the bezier from its root
function tailAim(K,me,t0,d,curve,blendIn=.12){const o0=me.o,T=me.b.tail;if(!T)return;K.at(t0,()=>{me.b.tailHeld=1;const q0=T.map(s=>s.quaternion.clone());K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/d),w=clamp01(e.t/blendIn);
  me.o.updateMatrixWorld(true);const root=T[0].getWorldPosition(K.V()),C=curve(k,root),n=T.length,q=new K.T.Quaternion(),pq=new K.T.Quaternion();
  for(let i=0;i<n;i++){const s=T[i];const a=C(i/n),b=C((i+1)/n);const dir=b.sub(a).normalize();s.parent.updateMatrixWorld(true);s.parent.getWorldQuaternion(pq);const dl=dir.applyQuaternion(pq.clone().invert());q.setFromUnitVectors(K.V(0,0,-1),dl);s.quaternion.copy(q0[i]).slerp(q,w);s.updateMatrixWorld(true)}return k<1})})}
const bez=(a,b,c,d)=>t=>{const u=1-t;return a.clone().multiplyScalar(u*u*u).addScaledVector(b,3*u*u*t).addScaledVector(c,3*u*t*t).addScaledVector(d,t*t*t)};
// The King's Tail: a step in, the tail coils up over his shoulder, then whips out and down - the stinger drives into
// the enemy's chest with a crack and snaps back to coil behind him
MV.meruem_tail=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),up=K.V(0,1,0);hold(K,me,1.5);const a=me.pos.clone(),sp=spotBy(K,me,foe,1.75);
 S3.tj.dash(K,me,a,sp,.05,.16);swing(K,me,[[0,REST],[.18,{lean:.12,crouch:.12,twist:.25,aR:-.3,aRz:.3,aL:-.5,aLz:-.3,aLf:-.6}],[.42,{lean:.3,crouch:.22,twist:-.2,aR:.4,aL:-.7}],[1.1,REST]],{hold:.05,rate:26});
 // wind-up: the tail rises behind and arches over his head like a scorpion's
 tailAim(K,me,.05,.3,(k,R)=>bez(R,R.clone().addScaledVector(f,-.5).addScaledVector(up,.5),R.clone().addScaledVector(up,1.7).addScaledVector(f,-.4),R.clone().addScaledVector(up,1.9).addScaledVector(f,.35)),.15);
 // the strike: the arch unrolls forward and down onto the enemy's chest
 tailAim(K,me,.35,.1,(k,R)=>{const tg=K.chest(foe).addScaledVector(f,-.05);const top=R.clone().addScaledVector(up,1.6).addScaledVector(f,.3+k*.4);return bez(R,R.clone().addScaledVector(up,.9).addScaledVector(f,-.2),top,R.clone().lerp(tg,.35+.65*k).addScaledVector(up,(1-k)*.9))},.06);
 tailAim(K,me,.45,.2,(k,R)=>{const tg=K.chest(foe).addScaledVector(f,-.05);return bez(R,R.clone().addScaledVector(up,.9).addScaledVector(f,-.2),R.clone().addScaledVector(up,1.6).addScaledVector(f,.7),tg)},.02);
 // and back: it coils away behind him
 tailAim(K,me,.7,.35,(k,R)=>bez(R,R.clone().addScaledVector(f,-.5).addScaledVector(up,.4),R.clone().addScaledVector(up,1.2).addScaledVector(f,-.9),R.clone().addScaledVector(up,1.5).addScaledVector(f,-.3)),.3);tailFree(K,me,1.1);
 K.at(.46,()=>{if(me.o!==o0)return;me.o.updateMatrixWorld(true);const p=me.b.sting?me.b.sting.localToWorld(K.V(0,0,-.3)):K.chest(foe);slash(K,p,f,.3,0xe8f0d8,.9,.2,.06);K.impact(.1,1.6);K.knock(foe,.9,.2);K.ring(p,0xd8e8c8,.8,.2,.5);S3.dn.bloodBurst(K,p,6,f)});
 K.at(.85,()=>{if(me.o===o0)S3.tj.dash(K,me,sp,a,0,.22)});return .46};

// Royal Aura: he lets out his aura and nothing else moves - a dark, sickly-green pressure pours off him in a tall
// wavering sheath, rings of force roll over the floor, the enemy's legs give under the weight of it; it settles into a
// dark sheen on his skin (the Shield)
MV.meruem_aura=(K,me,foe)=>{const o0=me.o;hold(K,me,2.4);
 swing(K,me,[[0,REST],[.4,{aR:.2,aRz:.4,aRf:-.2,aL:.2,aLz:-.4,aLf:-.2,look:-.1,crouch:.06}],[2.0,{aR:.2,aRz:.42,aL:.2,aLz:-.42,look:-.1}],[2.3,REST]],{hold:.05,rate:14});
 K.at(.35,()=>{if(me.o!==o0)return;K.aura(me,1.8,.55,0x2a3a2a,0x9ad0a0);sheath(K,me,0x3a2a5a,.25,1.9,{w:.5})});
 for(let i=0;i<4;i++)K.at(.5+i*.3,()=>{if(me.o!==o0)return;K.flatRing(me.pos.clone().setY(.06),i%2?0x4a6a4a:0x5a3a7a,4+i*.8,.7,.45);K.dust&&K.dust(me.pos.clone(),4,.2)});
 K.lamp(0x6a9a6a,(e)=>e.t<2.3&&[K.chest(me),e.t<.4?0:e.t<1.8?.4:Math.max(0,.4-(e.t-1.8)*.8)],.45);
 K.at(.8,()=>{K.pose(foe,{crouch:.3,lean:.28,look:.35,aR:-.3,aRz:.4,aRf:-.8,aL:-.3,aLz:-.4,aLf:-.8},1.1);K.flag(foe,'hold',1.0)});return .8};

// Doctor Blythe: Neferpitou bounds in on all fours and lands crouched behind the King; out of her tail a thread
// spools into Doctor Blythe - the huge stitched nurse looms up over him, her needle fingers flicker over his wounds
// sewing them shut in a green-white glow - then folds back down the thread, and Pitou bounds away
MV.pitou_doctor=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=sideOf(K,me);hold(K,me,3.6);const side=me.home.x>=0?1:-1;
 const spot=me.pos.clone().addScaledVector(f,-1.6).addScaledVector(sd,side*1.2);spot.y=0;const from=spot.clone().addScaledVector(sd,side*5).addScaledVector(f,-1);
 const n=S3.tj.spawn(K,'pitou',from,K.toward(me));n.full=1;
 K.add(K.group(),(e)=>{const k=clamp01(e.t/.55);n.o.position.lerpVectors(from,spot,ease(k));n.o.position.y=Math.sin(k*Math.PI)*1.4;n.o.rotation.y=Math.atan2(spot.x-from.x,spot.z-from.z);n.pose=k<1?{crouch:.1,lean:.5,aR:-1.4,aL:-1.4,lL:-.9,lR:.6}:{crouch:.35,lean:.35,aR:-.5,aL:-.5,aLz:-.3,aRz:.3};if(k>=1)n.o.rotation.y=Math.atan2(me.pos.x-spot.x,me.pos.z-spot.z);return k<1});
 const bl=blytheBuild(K),B=bl.userData.b;const bp=me.pos.clone().addScaledVector(f,-1.25).addScaledVector(sd,-side*.15);bp.y=0;bl.position.copy(bp);bl.rotation.y=Math.atan2(me.pos.x-bp.x,me.pos.z-bp.z);bl.scale.setScalar(.01);
 const thr=glowBox(K,.02,.02,1,0xe8e8f0,0,0,0,.8);
 K.at(.65,()=>{K.add(bl,(e)=>{const t=e.t;const s=t<2.2?ease(clamp01(t/.45)):1-ease(clamp01((t-2.2)/.4));bl.scale.setScalar(Math.max(.01,s*1.35));
   // the needle hands stitch: forearms flicking up and down over him
   B.arms.forEach(([a,fo],i)=>{a.rotation.x=-1.1+Math.sin(t*14+i*1.7)*.15*(t>.5&&t<2.1?1:0);fo.rotation.x=-.6+Math.sin(t*14+i)*.25*(t>.5&&t<2.1?1:0)});B.hd.rotation.x=.35;return t<2.65});
  K.add(thr,(e)=>{const a=n.o.position.clone().add(K.V(0,.5,0)),b2=bl.position.clone().add(K.V(0,.6*bl.scale.x,0));thr.position.copy(a).lerp(b2,.5);thr.lookAt(b2);thr.scale.z=a.distanceTo(b2);thr.material.opacity=.8*Math.min(1,e.t/.2,(2.6-e.t)/.2);return e.t<2.6})});
 healGlow(K,me,0x9af0b8,1.1,1.4);for(let i=0;i<6;i++)K.at(1.2+i*.22,()=>{if(me.o!==o0)return;const p=K.chest(me).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.5,0)).addScaledVector(f,-.12);const s=glowBox(K,.14,.025,.02,0xf0f0f0,0,0,0,.9);s.position.copy(p);s.rotation.z=(Math.random()-.5)*1.2;K.add(s,(e)=>{s.material.opacity=.9*(1-e.t/.8);return e.t<.8})});
 const out=from.clone().addScaledVector(sd,side*2);K.at(3.35,()=>{const a=n.o.position.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.5);n.o.position.lerpVectors(a,out,k);n.o.position.y=Math.sin(k*Math.PI)*1.2;n.o.rotation.y=Math.atan2(out.x-a.x,out.z-a.z);n.pose={crouch:.1,lean:.5,aR:-1.4,aL:-1.4};if(k>=1)n.o.parent&&n.o.parent.remove(n.o);return k<1})});return 1.3};

// Gungi Mastery: he reads the whole board in a glance - a Gungi board of faint light lays itself out under the
// enemy, the King places a piece with two fingers, and pieces drop onto the board one after another round the enemy,
// each landing dead with a click, until the enemy has no move left (frozen); then the board fades
MV.meruem_gungi=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,2.8);
 swing(K,me,[[0,REST],[.3,{aR:-1.6,aRz:.1,aRf:-.6,look:.1}],[.5,{aR:-1.2,aRz:.05,aRf:-.2,look:.15,lean:.05},'in'],[2.4,{aR:-1.2,aRf:-.2,look:.15}],[2.7,REST]],{hold:.05,rate:20});
 const C=foe.pos.clone().setY(.06),G2=K.group();G2.position.copy(C);const lines=[];for(let i=0;i<10;i++){for(const v of [0,1]){const m=glowBox(K,v?.045:2.7,.01,v?2.7:.045,0xffe8b0,v?-1.35+i*.3:0,0,v?0:-1.35+i*.3,.001);G2.add(m);lines.push(m)}}const fill=new K.T.Mesh(new K.T.PlaneGeometry(2.8,2.8),BM(K,0xc89a5a,.001));fill.rotation.x=-Math.PI/2;fill.position.y=-.004;G2.add(fill);lines.push(fill);
 K.at(.35,()=>K.add(G2,(e)=>{const op=.55*Math.min(1,e.t/.4,Math.max(0,(2.4-e.t)/.4));lines.forEach(m=>m.material.opacity=m===fill?op*.45:op*1.4);return e.t<2.4}));
 const PC=[[-1,-1],[1,-1],[-1,1],[1,1],[0,-2],[0,2],[-2,0],[2,0]];PC.forEach(([i,j],k)=>K.at(.55+k*.13,()=>{const pc=K.group(K.cyl(.24,.27,.16,k%2?0xf2ecdc:0x26262c,0,.02,0,5),K.cyl(.15,.15,.014,k%2?0x7a3a2a:0xd8c8a0,0,.105,0,5));pc.rotation.y=Math.atan2(f.x,f.z);const at=C.clone().add(K.V(i*.6,.05,j*.6));pc.position.copy(at).add(K.V(0,2.4,0));
  K.add(pc,(e)=>{const k2=clamp01(e.t/.22);pc.position.y=at.y+2.4*(1-k2*k2);if(k2>=1&&!pc.userData.l){pc.userData.l=1;K.flatRing(at.clone().setY(.07),0xe8d8a8,.45,.2,.5)}pc.children.forEach(c=>{if(c.material){c.material.transparent=true;c.material.opacity=Math.min(1,Math.max(0,(2.5-k*.13-e.t)/.3))}});return e.t<2.5-k*.13})}));
 K.at(1.6,()=>{K.pose(foe,{crouch:.08,lean:0,aR:-.1,aRz:.1,aL:-.1,aLz:-.1,look:0},1.0);K.flag(foe,'hold',1.0);foe.vel.set(0,0,0);sheath(K,foe,0xc8e0ff,.2,1.0);K.impact(.05,.6)});return 1.6};

// ---------- Kaguya ----------
// Expansive Truth-Seeking Ball: a black orb wells up in her raised palm; she sends it drifting at the enemy and it
// swells as it goes until it swallows them whole, then collapses to nothing - and where it touched the ground, the
// ground is simply gone: a smooth round hollow
MV.kaguya_tsb=(K,me,foe)=>{const o0=me.o;hold(K,me,3.0);
 swing(K,me,[[0,REST],[.35,{aR:-2.2,aRz:-.15,aRf:-.6,aL:-.3,aLz:-.2,look:-.1}],[1.2,{aR:-2.3,aRz:-.1,aRf:-.5}],[1.45,{aR:-1.45,aRz:0,aRf:-.05,lean:.08},'out'],[2.6,REST]],{hold:.05,rate:18});
 const orb=new K.T.Mesh(new K.T.IcosahedronGeometry(1,2),K.M(0x16141c));const rim=new K.T.Mesh(new K.T.IcosahedronGeometry(1.07,2),BM(K,0xd8d0f0,.18));rim.castShadow=false;orb.add(rim);orb.scale.setScalar(.02);
 K.at(.4,()=>{if(me.o!==o0)return;K.add(orb,(e)=>{if(orb.userData.go)return !orb.userData.done;orb.scale.setScalar(.03+.22*ease(clamp01(e.t/.8)));orb.position.copy(K.hand(me,'aR')).add(K.V(0,.3,0));orb.rotation.y+=.05;return true})});
 K.at(1.45,()=>{if(me.o!==o0)return;orb.userData.go=1;const a=orb.position.clone(),b=K.chest(foe);K.add(K.group(),(e)=>{const k=clamp01(e.t/.7);orb.position.lerpVectors(a,b,ease(k));orb.scale.setScalar(.25+1.15*k*k);orb.rotation.y+=.04;
   if(k>=1){const t2=e.t-.7;const s=1.4*(1-ease(clamp01((t2-.25)/.35)));orb.scale.setScalar(Math.max(.01,s));if(t2>.6){orb.userData.done=1;orb.parent&&orb.parent.remove(orb);return false}}return true})});
 K.at(2.1,()=>{K.impact(.14,2.4);K.knock(foe,1.6,.6);const kit=S3.finKit;if(kit&&kit.crater)kit.crater(K,foe.pos.clone(),1.15,0x2a2630,[0x6a6a7a,0x5a5a6a],.6,.25);K.flatRing(foe.pos.clone().setY(.07),0xd8d0f0,1.6,.4,.4)});
 K.lamp(0x6a5a9a,(e)=>e.t<2.8&&[orb.position.clone(),e.t<1.4?0:e.t<2.2?.35:Math.max(0,.35-(e.t-2.2)*.6)],.4);return 2.1};

// All-Killing Ash Bones: she levels her open palm; a white bone spears out of it straight through the enemy, two more
// from the other palm; the bones crack and crumble to grey ash on the floor, and grey ash spreads where they went in
// (more bones when the enemy is frozen and can't twist away)
MV.kaguya_bones=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,2.0);const more=frozen(foe);
 swing(K,me,[[0,REST],[.2,{aR:-1.5,aRz:.1,aRf:-.05,aL:-.3,look:0}],[.6,{aR:-1.5,aRz:.1,aRf:-.05,aL:-1.45,aLz:-.1,aLf:-.05}],[1.6,{aR:-1.45,aL:-1.4}],[1.9,REST]],{hold:.05,rate:24});
 const shots=more?[[.28,'aR'],[.66,'aL'],[.78,'aL'],[.9,'aR'],[1.0,'aL']]:[[.28,'aR'],[.66,'aL'],[.78,'aL']];
 shots.forEach(([t,arm],i)=>K.at(t,()=>{if(me.o!==o0)return;me.o.updateMatrixWorld(true);const a=K.hand(me,arm).addScaledVector(f,.1),tg=K.chest(foe).add(K.V((i%3-1)*.12,(i%2?.15:-.1),0)).addScaledVector(f,.35);const L=a.distanceTo(tg);
  const bone=K.group(K.cyl(.035,.05,1,0xf0ece0,0,.5,0,7),K.cone(.05,.14,0xf8f4ea,0,1.05,0,7));for(let j=1;j<4;j++)bone.add(K.cyl(.058,.058,.04,0xe0dccc,0,j*.25,0,7));bone.position.copy(a);bone.quaternion.setFromUnitVectors(K.V(0,1,0),tg.clone().sub(a).normalize());bone.scale.set(1,.01,1);
  K.add(bone,(e)=>{const k=clamp01(e.t/.12);bone.scale.y=L*k+.01;if(k>=1&&!bone.userData.h){bone.userData.h=1;K.impact(.06,1.2);K.knock(foe,.2,.05);sheath(K,foe,0x8a8a8a,.18,.6)}
   if(e.t>.75){const q=clamp01((e.t-.75)/.4);bone.scale.x=bone.scale.z=1-q;if(Math.random()<.6){const s=fxBox(K,.08,.03,.08,Math.random()<.5?0x8a8a88:0xb0aca4,.9);s.position.copy(a).lerp(tg,Math.random());K.add(s,(e2,dt)=>{s.position.y=Math.max(.03,s.position.y-1.6*(dt||.016));s.rotation.y+=.1;s.material.opacity=.9*(1-e2.t/1.2);return e2.t<1.2})}}return e.t<1.15})}));
 return .4};

// Dimension Shift: her Rinne Sharingan opens; the world folds - a pale violet sphere of space blooms out from her
// across the stage, and inside it ice crystals erupt round the enemy and lock them in place; the sphere draws back into
// her eye, the crystals stay a moment, then shatter and settle
MV.kaguya_dimension=(K,me,foe)=>{const o0=me.o;hold(K,me,2.8);
 swing(K,me,[[0,REST],[.3,{aR:-1.9,aRz:-.3,aRf:-.6,aL:.15,aLz:-.2,look:-.15}],[2.2,{aR:-1.9,aRz:-.3,aRf:-.6,look:-.15}],[2.6,REST]],{hold:.05,rate:16});
 K.at(.25,()=>{if(me.o!==o0||!me.b.third)return;const g=K.glow(.04,0xff3a3a,.8);K.add(g,(e)=>{if(me.o!==o0)return false;me.o.updateMatrixWorld(true);g.position.copy(me.b.third.children[1].getWorldPosition(K.V()));g.scale.setScalar(1+.5*Math.sin(e.t*8));g.material.opacity=.8*Math.min(1,(2.4-e.t)/.3);return e.t<2.4})});
 const sp=new K.T.Mesh(new K.T.SphereGeometry(1,24,16),BM(K,0xc8b8f0,.001));sp.material.side=2;sp.castShadow=false;
 K.at(.5,()=>{if(me.o!==o0)return;sp.position.copy(K.head(me));K.add(sp,(e)=>{const t=e.t,R=t<.45?7*ease(t/.45):t<1.3?7:7*(1-ease(clamp01((t-1.3)/.5)));sp.scale.setScalar(Math.max(.02,R));sp.material.opacity=.12*Math.min(1,t/.2)*(t>1.3?1-clamp01((t-1.3)/.5):1);return t<1.85})});
 K.at(.8,()=>{const C=foe.pos.clone(),cr=K.group();cr.position.copy(C);const P=[];for(let i=0;i<9;i++){const a=i/9*6.28,h=.9+Math.random()*1.2,c=K.cyl(.04,.22,h,i%2?0xa8d0f0:0xc8e4fa,Math.cos(a)*.42,h/2,Math.sin(a)*.42,5);c.rotation.set(Math.sin(a)*-.35,0,Math.cos(a)*.35);c.material.transparent=true;c.material.opacity=.85;c.receiveShadow=false;cr.add(c);P.push(c)}
  cr.scale.set(1,.01,1);K.add(cr,(e)=>{if(e.t<1.6){cr.scale.y=ease(clamp01(e.t/.2))}else{const q=clamp01((e.t-1.6)/.5);P.forEach((c,i)=>{c.position.y-=.02;c.rotation.x+=(i%2?.02:-.02);c.material.opacity=.85*(1-q)})}return e.t<2.1});
  K.impact(.08,1.0);K.pose(foe,{crouch:.05,aR:-.2,aRz:.2,aL:-.2,aLz:-.2,look:0},1.5);K.flag(foe,'hold',1.5);foe.vel.set(0,0,0);sheath(K,foe,0xb8d8f8,.25,1.5)});
 K.at(2.4,()=>{const kit=S3.finKit;if(kit&&kit.chunks)kit.chunks(K,foe.pos.clone().setY(.6),6,[0xa8d0f0,0xc8e4fa],2,.14)});return .8};

// Rinne Sharingan: the third eye opens fully, a red ring of light spreads from it and washes over the enemy - every
// move they make drags (Slow); her long hair lifts and wraps itself round her like a curtain (the Shield)
MV.kaguya_byakugan=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,2.4);
 swing(K,me,[[0,REST],[.3,{look:-.18,aR:-.4,aRz:.3,aRf:-1.1,aL:-.4,aLz:-.3,aLf:-1.1}],[1.9,{look:-.15}],[2.2,REST]],{hold:.05,rate:14});
 K.at(.35,()=>{if(me.o!==o0)return;me.o.updateMatrixWorld(true);const p=K.head(me).add(K.V(0,.1,0)).addScaledVector(f,.15);for(let i=0;i<3;i++)K.at(i*.18,()=>K.ring(p,0xd82a3a,1.2+i*.8,.5,.4))});
 K.at(.7,()=>{K.flatRing(foe.pos.clone().setY(.07),0xb02a4a,1.3,.6,.4);sheath(K,foe,0x8a1a3a,.18,1.4,{pulse:1});K.pose(foe,{crouch:.12,lean:.12,aR:-.2,aL:-.2},1.2);K.flag(foe,'hold',1.0)});
 // the hair cocoon: pale strands sweep up and round her from behind, wrap, then settle back down
 K.at(.8,()=>{if(me.o!==o0)return;const g=K.group();const S=[];for(let i=0;i<10;i++){const a=i/10*6.28;const s=S3.fr.strand(K,i%2?KH:KH2,[[0,0,0],[0,.45,0],[0,.9,0],[0,1.35,0]],.045,.03);s.userData.a=a;g.add(s);S.push(s)}
  K.add(g,(e)=>{if(me.o!==o0)return false;const t=e.t,w=t<.35?ease(t/.35):t<1.2?1:1-ease(clamp01((t-1.2)/.35));g.position.copy(me.pos);S.forEach((s,i)=>{const a=s.userData.a+t*1.6;const r=.5*w+.05;s.position.set(Math.cos(a)*r,.05,Math.sin(a)*r);s.rotation.set(Math.sin(a)*.12*w,0,-Math.cos(a)*.12*w);s.scale.set(1,Math.max(.02,w),1)});return t<1.6})});
 K.at(.9,()=>{if(me.o===o0)sheath(K,me,0xeae6f4,.16,1.1)});return .7};

// ---------- Yhwach ----------
// Auswählen: he spreads his arms and looks up; a column of pale light comes down on the enemy, and threads of their
// power stream up out of them across the stage into him (Damage + he heals the same)
MV.yhwach_auswahlen=(K,me,foe)=>{const o0=me.o;hold(K,me,3.0);
 swing(K,me,[[0,REST],[.4,{aR:-1.25,aRz:1.0,aRf:-.1,aL:-1.25,aLz:-1.0,aLf:-.1,look:-.3,lean:-.08}],[2.4,{aR:-1.3,aRz:1.05,aL:-1.3,aLz:-1.05,look:-.3}],[2.8,REST]],{hold:.05,rate:12});
 const col=new K.T.Mesh(new K.T.CylinderGeometry(.6,.6,16,16,1,true),BM(K,0xf4f0dc,.001));col.castShadow=false;
 K.at(.6,()=>{col.position.copy(foe.pos).setY(8);K.add(col,(e)=>{const t=e.t;col.position.x=foe.pos.x;col.position.z=foe.pos.z;col.scale.set(t<.25?ease(t/.25):1,1,t<.25?ease(t/.25):1);col.material.opacity=.32*Math.min(1,t/.15,Math.max(0,(1.9-t)/.4));return t<1.9})});
 K.at(.8,()=>{K.pose(foe,{lean:-.25,look:-.4,aR:.4,aRz:.5,aL:.4,aLz:-.5,crouch:-.02},1.2);K.flag(foe,'hold',1.2);K.impact(.08,1.4)});
 K.add(K.group(),(e)=>{if(e.t<.85)return true;if(me.o!==o0)return false;if(Math.random()<.6){const a=K.chest(foe).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.8,(Math.random()-.5)*.4)),b=K.chest(me).add(K.V(0,.2,0));const m=glowBox(K,.05,.05,.3,Math.random()<.5?0xfff4c8:0xc8e0ff,0,0,0,.9);m.position.copy(a);
   K.add(m,(e2)=>{const k=clamp01(e2.t/.55);m.position.lerpVectors(a,b,ease(k));m.position.y+=Math.sin(k*Math.PI)*1.1;m.lookAt(b);m.material.opacity=.9*(1-k*.6);return k<1})}return e.t<2.3});
 healGlow(K,me,0xfff0c8,1.2,1.2);return .8};

// The Almighty: his eyes split into many pupils; he has already seen everything the enemy will do - his shadow runs
// out across the floor under them and opens eye after eye round them, watching; they stand frozen; then the eyes close
MV.yhwach_almighty=(K,me,foe)=>{const o0=me.o;hold(K,me,2.8);
 swing(K,me,[[0,REST],[.3,{look:.12,lean:.04,aL:-.3,aLz:-.2,aLf:-.6}],[2.3,{look:.12}],[2.6,REST]],{hold:.05,rate:12});
 K.at(.3,()=>{if(me.o===o0&&me.b.eyes2){me.b.eyes2.visible=true;K.at(2.2,()=>{if(me.b.eyes2)me.b.eyes2.visible=false})}});
 const pool=new K.T.Mesh(new K.T.CircleGeometry(1,28),BM(K,0x0c0a10,.001));pool.rotation.x=-Math.PI/2;pool.castShadow=false;
 K.at(.5,()=>{const a=me.pos.clone().setY(.055),b=foe.pos.clone().setY(.055);pool.position.copy(a);K.add(pool,(e)=>{const k=clamp01(e.t/.4);pool.position.lerpVectors(a,b,ease(k));pool.scale.setScalar(.4+1.3*ease(k));pool.material.opacity=.8*Math.min(1,e.t/.2,Math.max(0,(2.0-e.t)/.3));return e.t<2.0})});
 // the eyes: white almonds, a dark rim, a red iris with a black pupil - big enough to read (25-30 cm)
 const eye=(s)=>{const g=K.group();const w=K.ball(.15*s,0xf4f0ea,0,0,0,1);w.scale.set(1,.45,.3);const rm=K.ball(.165*s,0x0a0a0c,0,0,-.01,1);rm.scale.set(1,.5,.25);const ir=K.ball(.06*s,0xb01a24,0,0,.035*s,1);ir.scale.z=.4;const pu=K.ball(.028*s,0x0a0a0a,0,0,.05*s,1);pu.scale.z=.4;g.add(rm,w,ir,pu);g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g};
 for(let i=0;i<7;i++)K.at(.85+i*.09,()=>{const a=i/7*6.28+.3,r=.9+(i%2)*.35,y=.25+(i%3)*.55;const e=eye(1.7+(i%2)*.5);const p=foe.pos.clone().add(K.V(Math.cos(a)*r,y,Math.sin(a)*r));e.position.copy(p);{const st=S3._st&&S3._st();if(st&&st.cam)e.quaternion.copy(st.cam.quaternion)}e.scale.set(1,.01,1);
  K.add(e,(ee)=>{const t=ee.t,o=t<.2?ease(t/.2):t<1.0-i*.05?1:1-ease(clamp01((t-(1.0-i*.05))/.2));e.scale.set(1,Math.max(.01,o),1);return t<1.25-i*.05})});
 K.at(.9,()=>{K.pose(foe,{crouch:.04,aR:-.15,aRz:.15,aL:-.15,aLz:-.15,look:.05},1.3);K.flag(foe,'hold',1.3);foe.vel.set(0,0,0);K.impact(.04,.6)});return .9};

// Sword of the Father: he steps in and brings the broad blade down in a single heavy diagonal; below half health the
// blade runs black-blue with Blut and the cut is wider
MV.yhwach_sword=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),a=me.pos.clone(),sp=spotBy(K,me,foe,1.35);hold(K,me,1.7);const low=(me.hpF??1)<.5;
 S3.tj.dash(K,me,a,sp,.05,.2);S3.sword.cut(K,me,[[0,{h:[.25,-.2,.35],d:[.1,-.4,.9]}],[.25,{h:[.45,.6,.05],d:[.3,.8,-.5],twist:-.4,crouch:.05,ease:'io'}],[.33,{h:[.35,.5,.4],d:[.3,1,.1],ease:'in'}],[.4,{h:[-.15,.0,.9],d:[-.5,-.45,.75],twist:.5,lean:.25,crouch:.2,lL:-.3,lR:.25,ease:'snap'}],[.5,{h:[-.3,-.2,.75],d:[-.6,-.6,.5],twist:.55,lean:.25,crouch:.2,ease:'out'}],[1.05,{h:[.25,-.2,.35],d:[.1,-.4,.9],twist:0,lean:0,crouch:0,lL:0,lR:0}]],{blend:.1});
 if(low&&me.b.grip){const gl=glowBox(K,.16,1.3,.06,0x2a2a6a,0,-.8,0,.001);me.b.grip.add(gl);K.add(K.group(),(e)=>{gl.material.opacity=.5*Math.min(1,e.t/.2,(1.2-e.t)/.2);if(e.t>=1.2){gl.parent&&gl.parent.remove(gl);return false}return true})}
 K.at(.42,()=>{if(me.o!==o0)return;const p=K.chest(foe);slash(K,p,f,-.85,low?0x3a3aa0:0xe8ecf4,low?2.4:1.8,.3,low?.1:.07);K.impact(low?.16:.1,low?2.4:1.6);K.knock(foe,low?1.4:.9,.2);S3.dn.bloodBurst(K,p,6,f)});
 K.at(.9,()=>{if(me.o===o0)S3.tj.dash(K,me,sp,a,0,.25)});return .42};

// Blut Vene: dark blue veins crawl over his skin - up his neck and across his face, down the backs of his hands - and
// set into a hard blue-black sheen all over him (the Shield)
MV.yhwach_blut=(K,me)=>{const o0=me.o;hold(K,me,2.2);
 swing(K,me,[[0,REST],[.3,{aR:-.5,aRz:.5,aRf:-.8,aL:-.5,aLz:-.5,aLf:-.8,crouch:.12,lean:.1,look:.1}],[1.6,{aR:-.6,aRz:.55,aRf:-.9,aL:-.6,aLz:-.55,aLf:-.9,crouch:.12,look:.1}],[2.0,REST]],{hold:.05,rate:16});
 K.at(.35,()=>{if(me.o!==o0)return;const b=me.b,V=[];const vein=(par,x,y,z,ang,L,face)=>{const m=K.box(.012,L,.012,0x1a2a8a,x,y,z);m.rotation.z=ang;m.scale.y=.01;par.add(m);V.push([m,L])};
  for(let i=0;i<6;i++){const sd=i%2?1:-1,x=sd*(.06+i*.012),y=.06+i*.035;vein(b.head,x,y,b.fz?b.fz(x,y)+.004:.15,sd*(.3+i*.1),.08)}
  for(const fo of [b.aLf,b.aRf])if(fo)for(let i=0;i<3;i++)vein(fo,(i-1)*.03,-.28,.075,(i-1)*.25,.12);
  K.add(K.group(),(e)=>{const k=e.t<1.4?ease(clamp01(e.t/.5)):1-clamp01((e.t-1.4)/.3);V.forEach(([m,L])=>{m.scale.y=Math.max(.01,k)});if(e.t>=1.7){V.forEach(([m])=>m.parent&&m.parent.remove(m));return false}return me.o===o0})});
 K.at(.6,()=>{if(me.o===o0)sheath(K,me,0x1a2a6a,.28,1.3,{w:.5})});return .6};

Object.assign(S3.meta,{beerus_hakai:{k:'big',d:1.05,len:2.6},beerus_sphere:{k:'big',d:1.72,len:2.4},beerus_reflex:{d:.9,len:2.0},whis_rewind:{d:1.4,len:3.2},
 meruem_tail:{k:'quick',d:.42,len:1.5},meruem_aura:{d:.8,len:2.4},pitou_doctor:{d:1.3,len:3.6},meruem_gungi:{d:1.6,len:2.8},
 kaguya_tsb:{k:'big',d:2.1,len:3.0},kaguya_bones:{d:.4,len:2.0},kaguya_dimension:{d:.8,len:2.8},kaguya_byakugan:{d:.7,len:2.4},
 yhwach_auswahlen:{k:'big',d:.8,len:3.0},yhwach_almighty:{d:.9,len:2.8},yhwach_sword:{d:.42,len:1.7},yhwach_blut:{d:.6,len:2.2}});
S3.wins=S3.wins||{};
S3.wins.beerus=(K,me)=>{K.pose(me,{aR:.25,aRz:.15,aRf:-1.3,aL:.25,aLz:-.15,aLf:-1.3,look:.12,twist:.1})};
S3.wins.meruem=(K,me)=>{K.pose(me,{aR:.05,aRz:.15,aRf:-.2,aL:-.6,aLz:-.2,aLf:-1.4,look:.05})};
S3.wins.kaguya=(K,me)=>{K.pose(me,{aR:-.6,aRz:.2,aRf:-1.2,aL:-.6,aLz:-.2,aLf:-1.2,look:.1})};
S3.wins.yhwach=(K,me)=>{K.pose(me,{aR:-.2,aRz:.1,aRf:-.4,aL:-.9,aLz:-.9,aLf:-.2,look:-.12,lean:-.05})};

// ======================= CALAMITY BOSS FINISHERS (the boss wins) =======================
const FIN=S3.finish;S3.finCal=S3.finCal||{};const FC=S3.finCal;
// while a hero's calamity finisher plays, everything it blows up is drawn bigger (CALBIG.B): craters, cracks, rubble, fire,
// blast domes and shock rings (the owner 2026-12-12: Storm-scale spectacle)
const CALBIG={on:0,B:1.6,kit:null};
const KIT=()=>{if(!CALBIG.on)return S3.finKit;if(!CALBIG.kit){const k0=S3.finKit,B=()=>CALBIG.B;CALBIG.kit=Object.assign(Object.create(k0),{
 crater:(K,p,r=1.4,...a)=>k0.crater(K,p,r*B(),...a),cracks:(K,p,n=7,len=3,...a)=>k0.cracks(K,p,Math.round(n*1.3),len*B(),...a),
 chunks:(K,p,n,col,spd=4,size=.22,...a)=>k0.chunks(K,p,Math.round(n*1.5),col,spd*1.25,size*1.3,...a),fireBlast:(K,p,sz=1,o)=>k0.fireBlast(K,p,sz*B(),o)})}return CALBIG.kit};
// every mesh of a body gets its own material so it can be tinted or faded without touching anything that shares it
function ownMats(o){o.traverse(m=>{if(m.isMesh&&m.material&&!Array.isArray(m.material)&&m.material.userData&&!m.material.userData.own2){m.material=m.material.clone();m.material.userData.own2=1}})}
function tintBody(K,f,col,t0,d,amt=1){K.at(t0,()=>{const o=f.o;ownMats(o);const c=new K.T.Color(col),L=[];o.traverse(m=>{if(m.isMesh&&m.material&&m.material.color)L.push([m,m.material.color.clone()])});K.add(K.group(),(e)=>{const k=amt*ease(clamp01(e.t/d));for(const [m,c0] of L)if(m.material&&m.material.color)m.material.color.copy(c0).lerp(c,k);return e.t<d})})}
// a ground pose for a beaten body: it lies where it is, face down, along dir
function liesDown(K,f,t0,dir,o={}){const kit=KIT();kit.topple(K,f,t0,dir,o.d||.55,{ang:o.ang??Math.PI/2-.08,sink:-.12,dust:o.dust??8,dcol:o.dcol,shake:o.shake,amp:o.amp,land:o.land})}

// ======================= STORM-SCALE CINEMATICS (the owner 2026-12-12: "think Naruto Ultimate Ninja Storm finishers") =======================
// every calamity finisher plays as a cutscene: letterbox bars slide in, the world's light drops so the energy glows, the
// camera cuts and swings between close shots and huge wide pull-backs, the decisive hit runs in slow motion, then the
// bars slide away. CINE.shot moves the real camera (yaw/pitch round the stage, zoom, a focus point it frames and tracks).
const CINE={};const SS=()=>S3._st&&S3._st();
function cineState(){const s=SS();if(!s)return null;if(!s.cine){const V=S3.VIEW0||{yaw:Math.PI/4,pitch:Math.PI/6};s.cine={yaw:V.yaw,pitch:V.pitch,z:1,w:0,at:new THREE.Vector3(),tok:0}}return s.cine}
function cineApply(s,c){if(s.space)return;const v=S3.view;v.yaw=c.yaw;v.pitch=c.pitch;S3.aimCam();const cam=s.cam;cam.updateMatrixWorld();
 const sz=s.R.getSize(new THREE.Vector2()),gz=s.gz||1,asp=sz.x/sz.y;let hh=3.05;if(hh*asp<4.6)hh=4.6/asp;hh*=gz;const cy0=(S3.CAMY||1.95)*gz,u0=2*hh/sz.y;
 const rx=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,0),uy=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,1);
 const fx=c.at.dot(rx),fy=c.at.dot(uy),cx=fx*c.w,cy=cy0+(fy-cy0)*c.w,H=hh*c.z;cam.left=cx-H*asp;cam.right=cx+H*asp;cam.top=cy+H;cam.bottom=cy-H;cam.updateProjectionMatrix();s.unit=u0*c.z;s.dirty=1}
// o: {yaw (offset from the default), pitch (absolute, radians), z (zoom: <1 closer, >1 wider), at: Vector3 or ()=>Vector3, w (how
// much the shot centres on `at`, 0..1), hold (how long it keeps tracking after arriving)}
CINE.shot=(K,t0,d,o={})=>K.at(t0,()=>{const c=cineState();if(!c)return;const s=SS(),V=S3.VIEW0,tok=++c.tok;const y0=c.yaw,p0=c.pitch,z0=c.z,w0=c.w,a0=c.at.clone();
 const y1=V.yaw+(o.yaw||0),p1=o.pitch??V.pitch,z1=o.z??1,w1=o.w??(o.at?1:0),get=()=>typeof o.at==='function'?o.at():(o.at||a0),hold=o.hold??6;
 K.add(new THREE.Group(),(e)=>{if(c.tok!==tok||!SS())return false;const k=d>0?ease(clamp01(e.t/d)):1,P=get();c.yaw=y0+(y1-y0)*k;c.pitch=p0+(p1-p0)*k;c.z=z0+(z1-z0)*k;c.w=w0+(w1-w0)*k;c.at.copy(a0).lerp(P,k);cineApply(s,c);return e.t<d+hold})});
CINE.home=(K,t0,d=.6)=>CINE.shot(K,t0,d,{yaw:0,pitch:(S3.VIEW0||{}).pitch,z:1,w:0,hold:.05});
// the letterbox: two black bars in screen space sliding in from the top and bottom edges
CINE.bars=(K,t0,dur,amt=.11)=>K.at(t0,()=>{const s=SS();if(!s)return;const T=THREE;const mk=()=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0x000000,depthTest:false,depthWrite:false}));m.renderOrder=998;m.frustumCulled=false;m.castShadow=false;m.userData.inSpace=1;return m};
 const top=mk(),bot=mk();for(const [m,sg] of [[top,1],[bot,-1]])K.add(m,(e)=>{const cam=s.cam;const k=e.t<.4?ease(e.t/.4):e.t>dur-.45?ease(clamp01((dur-e.t)/.45)):1;const W=(cam.right-cam.left)*1.2,Hv=cam.top-cam.bottom,h=Math.max(.001,Hv*amt*k);
  const rx=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0),uy=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,1),fw=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,2).negate();
  m.position.copy(cam.position).addScaledVector(fw,1).addScaledVector(rx,(cam.left+cam.right)/2).addScaledVector(uy,sg>0?cam.top-h/2:cam.bottom+h/2);m.quaternion.copy(cam.quaternion);m.scale.set(W,h,1);return e.t<dur})});
// the world's light drops (fighters and ground darken) while every glowing effect keeps its full colour, tinted toward col
CINE.dim=(K,t0,dur,amt=.55,col=null)=>K.at(t0,()=>{const s=SS();if(!s)return;const L=[];s.scene.traverse(l=>{if(l.isLight&&!(l.parent&&(l.parent===s.fxRoot)))L.push([l,l.intensity,l.color.clone()])});const C=col!=null?new THREE.Color(col):null;
 K.add(new THREE.Group(),(e)=>{const k=e.t<.45?ease(e.t/.45):e.t>dur-.6?ease(clamp01((dur-e.t)/.6)):1;for(const [l,i0,c0] of L){l.intensity=i0*(1-amt*k);if(C)l.color.copy(c0).lerp(C,.5*k)}if(e.t>=dur){for(const [l,i0,c0] of L){l.intensity=i0;l.color.copy(c0)}return false}return true})});
// slow motion: the whole stage runs at f of real speed for dur seconds of stage time, easing in and out
CINE.slow=(K,t0,dur,f=.3)=>K.at(t0,()=>{const s=SS();if(!s)return;K.add(new THREE.Group(),(e)=>{const k=e.t<.12?e.t/.12:e.t>dur-.2?clamp01((dur-e.t)/.2):1;s.slow=1-(1-f)*k;if(e.t>=dur){s.slow=1;return false}return true})});
// the whole cutscene frame: bars + dim for dur, camera home at the end
CINE.open=(K,dur,o={})=>{CINE.bars(K,o.t0||0,dur);CINE.dim(K,(o.t0||0)+.1,dur-.1,o.dim??.55,o.tint);CINE.home(K,dur-.7,.6)};
S3.cine=CINE;

// Beerus - the God of Destruction's ultimate (Storm-scale). He blurs in and flicks the hero's forehead with one finger:
// they're launched high into the sky. He lifts the same finger and a Sphere of Destruction swells over it until it is
// bigger than a house - an orange sun with a corona churning round it - and flicks it down onto the hero as they fall.
// In slow motion it sinks into the ground and the world blows open round it; when the dust settles the hero lies in the
// crater, and he finishes it with one open palm - Hakai - the body comes apart into violet light. He yawns and turns away.
FIN.beerus=(K,me,foe)=>{const kit=KIT(),o0=me.o,f=fwd(K,me),up=K.V(0,1,0);me.flags.hold=K.now()+9;foe.flags.fin=1;foe.flags.hold=K.now()+30;foe.vel.set(0,0,0);
 CINE.open(K,8.4,{dim:.45,tint:0x6a3a7a});
 const A=foe.pos.clone().setY(0),M0=me.pos.clone(),M1=A.clone().addScaledVector(f,-.88);M1.y=0;
 // 1. the flick: a blur in, one finger to the forehead
 for(let i=0;i<3;i++)K.at(i*.04,()=>{if(me.o===o0)after(K,me,.3,.45,.3)});S3.tj.dash(K,me,M0,M1,0,.16);
 swing(K,me,[[0,REST],[.16,{aR:-1.6,aRz:.1,aRf:-.2,aL:.25,aLz:-.1,aLf:-1.3,lean:.12}],[.3,{aR:-1.75,aRz:.05,aRf:-.05,aL:.25,aLf:-1.3,lean:.18}],[.5,{aR:-1.2,aRf:-.6,aL:.25,aLf:-1.3,lean:0}],[.9,REST],
  [1.1,{aR:-3.0,aRz:-.05,aRf:-.05,aL:.25,aLz:-.1,aLf:-1.3,look:-.45,lean:-.08}],[2.75,{aR:-3.05,aRz:-.05,aRf:-.05,aL:.25,aLf:-1.3,look:-.5,lean:-.1}],
  [2.95,{aR:-1.9,aRz:.05,aRf:-.4,twist:-.25,lean:.15,look:-.1},'in'],[3.2,{aR:-1.1,aRz:.1,aRf:-.2,twist:-.3,lean:.18},'out'],[4.0,REST],
  [5.3,{aR:-1.5,aRz:.06,aRf:-.1,aL:.25,aLz:-.1,aLf:-1.3,look:.2}],[6.6,{aR:-1.5,aRz:.06,aRf:-.1,aL:.25,aLf:-1.3,look:.2}],[6.9,{aR:-1.3,aRf:-.6,aL:.25,aLf:-1.3}],
  [7.3,{aR:-2.6,aRz:-.3,aRf:-1.9,aL:.25,aLz:-.1,aLf:-1.3,look:-.4,lean:-.12}],[7.8,{aR:-2.6,aRz:-.3,aRf:-1.9,look:-.45}],[8.2,REST]],{hold:.2,rate:18});
 const fall=A.clone().addScaledVector(f,1.2);fall.y=0;const sky=A.clone().add(K.V(0,8.5,0)).addScaledVector(f,1.6);
 K.at(.3,()=>{K.impact(.12,2);K.ring(K.head(foe),0xffe0c0,1.1,.25,.5);foe.flags.gone=1});
 kit.fly(K,foe,.32,2.55,k=>{const P=k<.45?A.clone().lerp(sky,ease(k/.45)):sky.clone().lerp(fall,(k-.45)/.55*((k-.45)/.55));P.y=k<.45?ease(k/.45)*sky.y+.1:sky.y*(1-((k-.45)/.55)**2)+.1;return P},{spin:-Math.PI*2,lie:1,land:p=>{K.impact(.15,2.4);K.dust(p,10,.4,0x8a7a6a)}});
 // 2. the Sphere of Destruction swells over his raised finger, far bigger than him (DBS: pure destruction energy, a
 // glowing magenta-violet orb with a pink sheen and violet crackles running over it - never fire)
 const R=3.4,SPH=K.group(),core=new K.T.Mesh(new K.T.SphereGeometry(1,28,20),BM(K,0x7a1aa8,.95)),inn=new K.T.Mesh(new K.T.SphereGeometry(1,22,16),BM(K,0xf07ae8,.45)),hal=new K.T.Mesh(new K.T.SphereGeometry(1,22,16),BM(K,0xc050f0,.16));
 inn.scale.setScalar(1.06);hal.scale.setScalar(1.32);SPH.add(core,inn,hal);const cor=[];for(let i=0;i<7;i++){const c=new K.T.Mesh(new K.T.TorusGeometry(1.04,.012,4,40),BM(K,i%2?0xffc8f8:0xd890ff,.8));c.userData.a=i/7*6.28;c.rotation.set(Math.random()*3,Math.random()*3,0);SPH.add(c);cor.push(c)}
 SPH.traverse(m=>{if(m.isMesh){m.castShadow=false;m.receiveShadow=false}});SPH.scale.setScalar(.01);
 const tip=()=>{me.o.updateMatrixWorld(true);return K.hand(me,'aR').add(K.V(0,.15,0))};let sR=.01;
 K.at(1.15,()=>{if(me.o!==o0)return;gather(K,()=>SPH.position.clone(),1.5,0xd890ff,.9,9);K.add(SPH,(e)=>{if(SPH.userData.go)return !SPH.userData.done;const k=ease(clamp01(e.t/1.55));sR=.05+R*k;SPH.scale.setScalar(sR);SPH.position.copy(tip()).add(K.V(0,sR*1.05,0));
   cor.forEach((c,i)=>{c.rotation.x+=.05+i*.01;c.rotation.y+=.04-i*.008;c.visible=Math.sin(e.t*23+i*2.3)>-.2;c.scale.setScalar(1+.04*Math.sin(e.t*17+i))});
   core.rotation.y+=.03;inn.rotation.x+=.02;return true})});
 K.lamp(0xc05aff,(e)=>e.t<4.8&&[SPH.parent?SPH.position.clone():A.clone().setY(1.5),e.t<1.2?0:e.t<3.4?1.2:Math.max(0,1.6-(e.t-3.4)*1.1)],2.2);
 // 3. flicked down onto the falling hero; in slow motion it sinks into the ground and the world blows open
 K.at(2.95,()=>{SPH.userData.go=1;const a=SPH.position.clone(),b=fall.clone().setY(R*.55);K.add(K.group(),(e)=>{const k=clamp01(e.t/.42);SPH.position.lerpVectors(a,b,k*k);if(k>=1){const q=clamp01((e.t-.42)/.9);SPH.position.y=b.y-R*.9*q;SPH.scale.setScalar(sR*(1-q*.85));if(q>=1){SPH.userData.done=1;SPH.parent&&SPH.parent.remove(SPH);return false}}return true})});
 CINE.slow(K,3.3,1.1,.32);
 K.at(3.37,()=>{const p=fall.clone();K.impact(.5,5);dome(K,p,0x9a3ad8,9,2.2,.55);dome(K,p,0xf0a0f0,5,1.4,.4);K.flatRing(p.clone().setY(.08),0xd890ff,9,1.0,.5);K.flatRing(p.clone().setY(.1),0xb04ae0,6,.7,.45);
  pillar(K,p,1.8,16,0xb04ae0,1.8,.42);pillar(K,p,.9,18,0xffd8ff,1.3,.35);kit.crater(K,p,3.4,0x2a1a14,[0x6a4a3a,0x4a3428,0x8a6a54],1.6,.45);kit.cracks(K,p,11,7,0x1a0e08);kit.chunks(K,p.clone().setY(.5),26,[0x8a6a54,0x5a4030,0x6a5a4a],9,.36);K.dust(p,26,.7,0x7a6a6a);try{kit.blastWorld(K,p,7,9)}catch(e){}
  foe.o.position.y=foe.pos.y});
 K.at(3.5,()=>{for(let i=0;i<10;i++){const a=i/10*6.28;K.dust(fall.clone().add(K.V(Math.cos(a)*3.2,0,Math.sin(a)*3.2)),3,.5,0x7a6a5a)}});
 // 4. Hakai: the open palm, the body unmade into violet light
 K.at(5.3,()=>{sheath(K,foe,0xb47aff,.42,2.2,{pulse:1});K.add(K.group(),(e)=>{const h=foe.h||1.8,k=e.t/2.0;for(let i=0;i<3;i++)if(Math.random()<.5+k*.4)mote(K,foe.pos.clone().add(K.V((Math.random()-.5)*.9,.05+Math.random()*.5,(Math.random()-.5)*h*.8)),Math.random()<.5?0xd8b0ff:0x9a6aff,1.3,1.6,.06,.26);return e.t<2.0})});
 K.at(5.35,()=>{const gl=K.glow(.1,0xc89aff,.9);K.add(gl,(e)=>{if(me.o!==o0)return false;gl.position.copy(K.hand(me,'aR'));gl.material.opacity=.9*Math.min(1,e.t/.2,Math.max(0,(1.6-e.t)/.3));return e.t<1.6})});
 kit.dissolve(K,foe,5.9,0xb47aff,1.6,0);K.lamp(0xa06aff,(e)=>e.t<3&&[foe.pos.clone().setY(.6),e.t<.3?0:e.t<2?.9:Math.max(0,.9-(e.t-2)*.9)],1.2);
 K.at(7.9,()=>{const r0=me.o.rotation.y;K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.o.rotation.y=r0+Math.PI*.5*ease(clamp01(e.t/.6));return e.t<.6})});
 // the camera: close on the flick, up with the body, a low wide shot under the Sphere, ride it down, the blast from high
 // and wide, then close over the crater for the Hakai
 const mid=()=>me.pos.clone().lerp(foe.pos,.5).setY(1.1);
 CINE.shot(K,0,.25,{yaw:-.3,pitch:.32,z:.42,at:mid,hold:.1});
 CINE.shot(K,.36,.5,{yaw:-.15,pitch:.45,z:1.25,at:()=>foe.pos.clone().setY(foe.pos.y*.7+1),hold:.4});
 CINE.shot(K,1.1,.7,{yaw:.25,pitch:.14,z:2.3,at:()=>me.pos.clone().setY(3.6),hold:1.0});
 CINE.shot(K,2.95,.35,{yaw:.05,pitch:.42,z:2.6,at:()=>SPH.parent?SPH.position.clone().lerp(fall,.4):fall.clone().setY(1),hold:.3});
 CINE.shot(K,3.42,.5,{yaw:-.2,pitch:.75,z:3.3,at:fall.clone().setY(.5),hold:1.4});
 CINE.shot(K,5.2,.6,{yaw:-.25,pitch:.5,z:.9,at:fall.clone().lerp(me.pos,.4).setY(.6),hold:2.4});
 return 8.6};

// Meruem: the King blurs in - a knee in the gut folds the hero over, the tail coils round their ankle and whips them up
// over his head and down into the marble floor, which breaks into a star of cracks round them; he lets go without a
// look back, walks to the Gungi table, kneels on his cushion and places a piece
FIN.meruem=(K,me,foe)=>{const kit=KIT(),o0=me.o,f=fwd(K,me),up=K.V(0,1,0),sd=sideOf(K,me);me.flags.hold=K.now()+11;foe.flags.fin=1;foe.flags.hold=K.now()+30;
 CINE.open(K,5.2,{dim:.38,tint:0x2a5a4a});
 const A=foe.pos.clone().setY(0),M0=me.pos.clone(),M1=A.clone().addScaledVector(f,-.75);
 kit.brace(K,foe,0,.2,{aR:-1.2,aRz:-.4,aRf:-1.3,aL:-1.2,aLz:.4,aLf:-1.3,crouch:.15,lean:.1},.4);
 for(let i=0;i<3;i++)K.at(i*.05,()=>{if(me.o===o0)after(K,me,.35,.5,.3)});S3.tj.dash(K,me,M0,M1,0,.14);
 swing(K,me,[[0,REST],[.14,{lean:.2,crouch:.1,lR:-1.6,lL:.2,aR:-.4,aRz:.3,aL:-.5,aLz:-.3}],[.24,{lean:.25,crouch:.05,lR:-1.9,lL:.3}],[.5,{lean:.05,lR:0,lL:0,twist:.3,aR:-.6,aL:-.3}],[.62,{twist:-.5,aR:-1.7,aRf:-.1,lean:.2}],[.78,{twist:.5,aL:-1.7,aLf:-.1,lR:-1.2,lean:.15}],[.95,{twist:-.4,lL:-1.6,aR:-.4,lean:.1}],[1.12,{twist:.6,aR:-2.6,aRf:-.3,lean:-.1}],[1.3,{twist:-.6,aL:-1.8,lR:-1.8,lean:.25}],[1.5,{twist:.3,aR:-1.6,aL:-1.6,lean:.3}],[1.7,{twist:-.2,aR:-2.9,aL:-2.9,lean:-.1}],[1.95,{twist:-.4,lean:.1,aR:.3,aL:.3}],[2.5,REST]],{hold:.1,rate:30});
 K.at(.22,()=>{K.impact(.14,2.2);const p=K.chest(foe);K.ring(p,0xd8e8c8,1.0,.25,.5);foe.flags.gone=1;foe.vel.set(0,0,0);Object.assign(foe.pose,{lean:.7,crouch:.2,look:.4,aR:.2,aL:.2,aRf:-.6,aLf:-.6})});
 // the King's presence: his aura rises behind him as a towering shadow of himself, three times his size
 K.at(.3,()=>{if(me.o!==o0)return;const g=S3.sai&&S3.sai.ghostMesh?S3.sai.ghostMesh(K,me.o,.2,0):null;const gm=g||after(K,me,.01,.2,0);gm.material.vertexColors=false;gm.material.color.set(0x2f7a62);gm.material.needsUpdate=true;
  const P0=me.pos.clone().addScaledVector(f,-1.4);K.add(gm,(e)=>{const k=ease(clamp01(e.t/.6)),q=1-clamp01((e.t-1.9)/.5);gm.position.copy(P0);gm.scale.setScalar(1+2.4*k);gm.material.opacity=.34*k*q*(.85+.15*Math.sin(e.t*6));return e.t<2.4})});
 K.at(.3,()=>{if(me.o===o0)sheath(K,me,0x3a8a6a,.3,2.0,{pulse:1})});
 // the rampage: too fast to see - the hero is battered up into the air from every side; only his afterimages show,
 // each one frozen at the moment of a blow, and a ring where it lands
 const HT=[.5,.66,.8,.94,1.08,1.22,1.38,1.55,1.75],J=HT.map((t,i)=>K.V(Math.sin(i*2.3)*.35,0,Math.cos(i*1.7)*.35));let yH=0;
 K.at(.45,()=>{const P0=A.clone();K.add(K.group(),(e)=>{const t=e.t+.45;let n=0;for(const h of HT)if(t>=h)n++;const tgt=Math.min(3.2,n*.36);yH+=(tgt-yH)*.25;const j=n?J[n-1]:K.V();foe.pos.copy(P0).add(j.clone().multiplyScalar(.5));foe.pos.y=yH;foe.o.position.copy(foe.pos);
   foe.o.rotation.z=Math.sin(t*23)*.25*Math.min(1,n);foe.o.rotation.x=-.4*Math.min(1,n/3);return t<2.0})});
 HT.forEach((t,i)=>K.at(t,()=>{const a=i*2.4+.5,r=.75,c=foe.pos.clone().setY(foe.pos.y+.9);const g=after(K,me,.32,.55,.15);g.position.copy(c).add(K.V(Math.cos(a)*r,-.9+Math.sin(i*1.9)*.3,Math.sin(a)*r));g.rotation.y=Math.atan2(c.x-g.position.x,c.z-g.position.z);
   K.ring(c,0xd8f0c8,.9+i*.06,.22,.55);K.impact(.06+i*.01,1.2+i*.15);if(i%2)K.dust(c,3,.25,0xbfd8b0)}));
 CINE.slow(K,1.72,.5,.35);
 // the tail takes the ankle and swings: the body goes up and over his head in an arc and down onto the floor behind him
 const B=M1.clone().addScaledVector(f,-2.2);B.y=0;let S0=A.clone();K.at(2.18,()=>{S0=foe.pos.clone()});
 tailAim(K,me,2.00,.2,(k,R)=>{const tg=foe.pos.clone().setY(.15);return bez(R,R.clone().addScaledVector(f,-.3).addScaledVector(up,.5),tg.clone().addScaledVector(up,.8),tg)},.1);
 kit.fly(K,foe,2.20,.7,k=>{const P=S0.clone().lerp(B,k);P.y=S0.y*(1-k)+Math.sin(k*Math.PI)*3.6+.1;return P},{ease:x=>x*x*(3-2*x),spin:Math.PI*.9,lie:1,land:p=>{}});
 tailAim(K,me,2.20,.7,(k,R)=>{const tg=foe.pos.clone().add(K.V(0,.25,0));return bez(R,R.clone().addScaledVector(up,.8),tg.clone().addScaledVector(up,.6),tg)},.04);
 K.at(2.95,()=>{const p=B.clone();K.impact(.4,4.4);kit.crater(K,p,2.2,0x2a2018,[0xc8b89a,0x8a6a4a,0x6a5a48],1.3,.3);kit.cracks(K,p,12,5.5,0x3a2a1a);kit.chunks(K,p.clone().setY(.3),24,[0xc8b89a,0x8a6a4a],7,.3);K.dust(p,16,.5,0x9a8a70);dome(K,p,0xd8e8c8,5.5,1.3,.35);K.flatRing(p.clone().setY(.07),0xbfd8b0,7,.8,.45);K.flatRing(p.clone().setY(.06),0xd8c8a8,2.2,.4,.5)});
 tailAim(K,me,3.10,.4,(k,R)=>bez(R,R.clone().addScaledVector(f,-.4).addScaledVector(up,.4),R.clone().addScaledVector(up,1.2).addScaledVector(f,-.9),R.clone().addScaledVector(up,1.5).addScaledVector(f,-.3)),.35);tailFree(K,me,3.60);
 const mid=()=>me.pos.clone().lerp(foe.pos,.5).setY(1.2);
 CINE.shot(K,0,.2,{yaw:-.3,pitch:.3,z:.5,at:mid,hold:.15});
 CINE.shot(K,.4,.4,{yaw:.3,pitch:.18,z:1.6,at:()=>me.pos.clone().setY(2.6),hold:.2});
 CINE.shot(K,1.0,.3,{yaw:-.2,pitch:.4,z:.85,at:()=>foe.pos.clone().setY(foe.pos.y+.9),hold:.9});
 CINE.shot(K,2.20,.5,{yaw:.1,pitch:.6,z:2.2,at:()=>B.clone().lerp(me.pos,.4).setY(1.2),hold:1.6});
 // then the walk to the Gungi table (only on his own ground; anywhere else he simply stands over the body)
 const st=S3._st&&S3._st(),home=st&&st.groundId==='gorteau';const cush=K.V(-5.15,0,1.6),seat=cush.clone();
 if(home){const tbl=K.V(-6.2,0,1.6);const go=M1.clone();const dist=go.distanceTo(seat),dur=Math.min(3,dist/2.2);
  K.at(3.80,()=>{if(me.o!==o0)return;me.o.rotation.y=Math.atan2(seat.x-go.x,seat.z-go.z);S3.tj.legsWalk(K,me,0,dur);S3.tj.dash(K,me,go,seat,0,dur)});
  K.at(3.80+dur,()=>{if(me.o!==o0)return;const r0=me.o.rotation.y,r1=Math.atan2(tbl.x-seat.x,tbl.z-seat.z);K.add(K.group(),(e)=>{me.o.rotation.y=r0+(((r1-r0+Math.PI*3)%(Math.PI*2))-Math.PI)*ease(clamp01(e.t/.3));return e.t<.3});
   swing(K,me,[[0,REST],[.4,{crouch:.5,lean:.15,aR:.1,aL:.1}],[.9,{crouch:.5,lean:.3,aR:-1.1,aRz:.1,aRf:-.3,look:.35}],[1.2,{crouch:.5,lean:.32,aR:-1.05,aRf:-.2,look:.4}],[1.6,{crouch:.5,lean:.2,aR:.1,aRf:-.4,look:.3}],[9,{crouch:.5,lean:.2,aR:.1,aRf:-.4,look:.3}]],{hold:9,rate:14});
   K.at(1.15,()=>{const pc=K.cyl(.035,.04,.025,0x1e1e22,0,0,0,8);pc.position.copy(tbl).add(K.V(.15,.51,-.1));K.add(pc,()=>!!me.o.parent)})});
  return 3.80+dur+1.8}
 return 4.20};

// Kaguya: All-Killing Ash Bones. She opens both hands: bones spear out of her palms and up out of the ground round the
// hero, pinning them; grey ash creeps over them from every wound until the whole body is ash, and it slumps and
// crumbles into a heap on the ice; the bones crumble after it
function kaguyaAsh(K,me,foe){const kit=KIT(),o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+7;foe.flags.fin=1;foe.flags.gone=1;foe.flags.hold=K.now()+30;foe.vel.set(0,0,0);
 swing(K,me,[[0,REST],[.3,{aR:-1.5,aRz:.12,aRf:-.05,aL:-1.5,aLz:-.12,aLf:-.05,look:0}],[2.6,{aR:-1.5,aRz:.12,aL:-1.5,aLz:-.12}],[3.2,REST]],{hold:.2,rate:20});
 kit.brace(K,foe,.05,.3,{aR:-1.1,aRz:-.5,aRf:-1.0,aL:-1.1,aLz:.5,aLf:-1.0,crouch:.18,lean:.12},.4);
 const bones=[];const bone=(a,tg,born)=>K.at(0,()=>{const t0=born;const L=a.distanceTo(tg),b=K.group(K.cyl(.035,.055,1,0xf0ece0,0,.5,0,7),K.cone(.055,.15,0xf8f4ea,0,1.06,0,7));for(let j=1;j<4;j++)b.add(K.cyl(.062,.062,.04,0xe0dccc,0,j*.25,0,7));b.position.copy(a);b.quaternion.setFromUnitVectors(K.V(0,1,0),tg.clone().sub(a).normalize());b.scale.set(1,.01,1);bones.push(b);
  const a0=a.clone();K.add(b,(e)=>{const k=clamp01(e.t/.12);if(e.t<2.3-t0)b.scale.y=Math.max(.01,L*k);else{const q=clamp01((e.t-(2.3-t0))/.35);b.scale.y=Math.max(.01,L*(1-q));b.scale.x=b.scale.z=Math.max(.05,1-q*.6);if(Math.random()<.7){const s=fxBox(K,.1,.035,.1,Math.random()<.5?0x8a8884:0xc8c4b8,.95);s.position.copy(a0).lerp(tg,Math.random()*(1-q));K.add(s,(e2,dt)=>{s.position.y=Math.max(.05,s.position.y-1.5*(dt||.016));s.rotation.y+=.08;s.material.opacity=.95*(1-e2.t/1.2);return e2.t<1.2})}}return e.t<2.65-t0});K.at(.12,()=>{K.impact(.05,1.0)})});
 [[.4,'aR',0],[.55,'aL',1],[.7,'aR',2],[.85,'aL',3]].forEach(([t,arm,i])=>K.at(t-.01,()=>{if(me.o!==o0)return;me.o.updateMatrixWorld(true);bone(K.hand(me,arm).addScaledVector(f,.1),K.chest(foe).add(K.V((i%2-.5)*.25,(i-1.5)*.15,0)).addScaledVector(f,.3),t-.01)}));
 for(let i=0;i<5;i++){const a=i/5*6.28;K.at(.9+i*.06,()=>{const base=foe.pos.clone().add(K.V(Math.cos(a)*.9,0,Math.sin(a)*.9)),tg=foe.pos.clone().add(K.V(Math.cos(a)*.1,.9+i*.1,Math.sin(a)*.1));bone(base,tg,.9+i*.06)})}
 K.at(.5,()=>{Object.assign(foe.pose,{aR:-.3,aRz:.9,aRf:-.2,aL:-.3,aLz:-.9,aLf:-.2,lean:-.15,crouch:.05,look:-.25});kit.hold(K,foe,0,2.2,{aR:-.3,aRz:.9,aRf:-.2,aL:-.3,aLz:-.9,aLf:-.2,lean:-.15,look:-.25})});
 // the ash: the body greys from the wounds outward, then slumps and crumbles; a grey heap is left on the floor
 tintBody(K,foe,0x8a8884,1.0,1.3);
 K.at(2.4,()=>{const o=foe.o,h=foe.h||1.8,P=foe.pos.clone();const heap=K.ball(.5,0x8a8884,P.x,0,P.z,1);heap.scale.set(1,.01,1);heap.receiveShadow=false;K.add(heap,(e)=>{heap.scale.y=.01+.38*ease(clamp01(e.t/1.1));return true});
  K.add(K.group(),(e)=>{const k=clamp01(e.t/1.1);if(o){o.scale.y=Math.max(.02,1-k);o.scale.x=o.scale.z=1+k*.25}if(Math.random()<.8){const s=fxBox(K,.12,.04,.12,Math.random()<.5?0x8a8884:0xa8a49c,.95);s.position.copy(P).add(K.V((Math.random()-.5)*.6,h*(1-k)*.9,(Math.random()-.5)*.6));K.add(s,(e2,dt)=>{s.position.y=Math.max(.05,s.position.y-1.4*(dt||.016));s.rotation.y+=.08;s.material.opacity=.95*(1-e2.t/1.4);return e2.t<1.4})}if(k>=1&&o)o.visible=false;return k<1})});
 return 4.0}
// Kaguya - the Rabbit Goddess's ultimate (Storm-scale). She pulls the hero into one of her dimensions (the world goes to
// white desert), raises both hands and an Expansive Truth-Seeking Ball swells over her, a black sun bigger than a
// house; she brings it down, it swallows the hero whole in slow motion and closes back to nothing - then, back on the
// ice, the All-Killing Ash Bones spear up through them and they crumble to ash
FIN.kaguya=(K,me,foe)=>{const kit=KIT(),o0=me.o,f=fwd(K,me),up=K.V(0,1,0),D=3.5;me.flags.hold=K.now()+D+7;foe.flags.fin=1;foe.flags.gone=1;foe.flags.hold=K.now()+40;foe.vel.set(0,0,0);
 CINE.open(K,D+4.3,{dim:.42,tint:0x8a8aa8});const A=foe.pos.clone().setY(0);
 kit.brace(K,foe,.2,.4,{aR:-1.1,aRz:-.5,aRf:-1.0,aL:-1.1,aLz:.5,aLf:-1.0,crouch:.18,lean:-.1,look:-.35},2.4);
 swing(K,me,[[0,REST],[.3,{aR:-1.2,aRz:.4,aRf:-.2,aL:-1.2,aLz:-.4,aLf:-.2,look:0}],[.6,{aR:-2.9,aRz:-.2,aRf:-.05,aL:-2.9,aLz:.2,aLf:-.05,look:-.4}],[1.95,{aR:-3.0,aRz:-.2,aL:-3.0,aLz:.2,look:-.45}],
  [2.2,{aR:-1.6,aRz:.1,aRf:-.1,aL:-1.6,aLz:-.1,aLf:-.1,lean:.18,look:-.05},'in'],[2.9,{aR:-1.5,aL:-1.5,lean:.12}],[3.4,REST]],{hold:.1,rate:18});
 // the dimension: white sand rolls out across the whole floor from her feet, and rolls back when the ball has closed
 const sand=new K.T.Mesh(new K.T.CircleGeometry(1,48),BM(K,0xe8dcc0,.001));sand.rotation.x=-Math.PI/2;sand.position.copy(me.pos).setY(.07);sand.castShadow=false;sand.renderOrder=2;
 K.at(.2,()=>K.add(sand,(e)=>{const k=ease(clamp01(e.t/.6)),q=ease(clamp01((e.t-3.0)/.5));sand.scale.setScalar(.5+26*k*(1-q));sand.material.opacity=.9*Math.min(1,e.t/.2)*(1-q);return e.t<3.5}));
 for(let i=0;i<3;i++)K.at(.2+i*.12,()=>{const m=new K.T.Mesh(new K.T.RingGeometry(.92,1,48),BM(K,0xf4f0ff,.5));m.rotation.x=-Math.PI/2;m.castShadow=false;m.position.copy(me.pos).setY(.09);K.add(m,(e)=>{const k=clamp01(e.t/.7);m.scale.setScalar(.5+24*k);m.material.opacity=.5*(1-k);return k<1})});
 // the Expansive Truth-Seeking Ball: a black sphere with a violet rim and rings rippling over it
 const R=3.6,B=K.group(),core=new K.T.Mesh(new K.T.SphereGeometry(1,28,20),new K.T.MeshBasicMaterial({color:0x07060a})),rim=new K.T.Mesh(new K.T.SphereGeometry(1,24,16),BM(K,0x7a5aa8,.22));rim.scale.setScalar(1.12);B.add(core,rim);
 const RG=[];for(let i=0;i<3;i++){const r=new K.T.Mesh(new K.T.TorusGeometry(1.02,.025,6,48),BM(K,0xb8a0e8,.55));r.rotation.set(i*1.1,i*.7,0);B.add(r);RG.push(r)}B.traverse(m=>{if(m.isMesh){m.castShadow=false;m.receiveShadow=false}});B.scale.setScalar(.01);
 const over=()=>me.pos.clone().add(K.V(0,2.4,0));let bR=.01;
 K.at(.6,()=>{if(me.o!==o0)return;gather(K,()=>B.position.clone(),1.3,0x2a1a3a,.9,9);K.add(B,(e)=>{if(B.userData.go)return !B.userData.done;const k=ease(clamp01(e.t/1.35));bR=.05+R*k;B.scale.setScalar(bR);B.position.copy(over()).add(K.V(0,bR,0));RG.forEach((r,i)=>{r.rotation.y+=.04+i*.01;r.rotation.x+=.02});return true})});
 K.at(2.2,()=>{B.userData.go=1;const a=B.position.clone(),b=A.clone().setY(R*.45);K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);if(k<1){B.position.lerpVectors(a,b,k*k);return true}
   // it swallows the hero: swells round them, holds, and closes back down to nothing
   const q=e.t-.4;const s1=q<.5?bR+(R*1.25-bR)*ease(q/.5):q<1.1?R*1.25:R*1.25*(1-ease(clamp01((q-1.1)/.45)));B.scale.setScalar(Math.max(.01,s1));B.position.copy(A).setY(Math.max(.01,s1)*.35);RG.forEach((r,i)=>{r.rotation.y+=.08;r.rotation.z+=.05});
   if(q>1.55){B.userData.done=1;B.parent&&B.parent.remove(B);return false}return true})});
 CINE.slow(K,2.62,1.0,.32);
 K.at(2.62,()=>{K.impact(.35,4);K.flatRing(A.clone().setY(.08),0x9a7ad8,8,.8,.5);dome(K,A,0x6a4a9a,7,1.6,.3)});
 K.at(3.9,()=>{K.scorch(A.clone().setY(.03),2.4,0x2a2438,.7,60);K.dust(A,10,.4,0xc8c4d8)});
 K.lamp(0x8a6ad8,(e)=>e.t<4&&[B.parent?B.position.clone():A.clone().setY(1),e.t<.6?0:e.t<3.4?.9:Math.max(0,.9-(e.t-3.4)*1.5)],1.6);
 // then the Ash Bones (the original finisher, played after the ball has closed)
 K.at(D,()=>{kaguyaAsh(K,me,foe)});
 CINE.shot(K,0,.25,{yaw:.25,pitch:.3,z:.5,at:()=>me.pos.clone().setY(1.3),hold:.3});
 CINE.shot(K,.6,.7,{yaw:-.2,pitch:.16,z:2.4,at:()=>me.pos.clone().setY(3.8),hold:.9});
 CINE.shot(K,2.2,.35,{yaw:0,pitch:.45,z:2.7,at:()=>B.parent?B.position.clone().lerp(A,.5):A.clone().setY(1),hold:.3});
 CINE.shot(K,2.65,.5,{yaw:.2,pitch:.7,z:3.1,at:A.clone().setY(.8),hold:.9});
 CINE.shot(K,D+.1,.5,{yaw:-.25,pitch:.42,z:.95,at:()=>foe.pos.clone().lerp(me.pos,.35).setY(1),hold:3.6});
 return D+4.0};


// Yhwach: The Almighty. The hero throws everything into one last attack - and he has already seen it: he shifts half a
// step and it cuts only air. His shadow pours out under the hero and rises in black waves covered with opening eyes,
// folds over them like a tide and sinks back into the floor; the hero is left lying face down
function yhwachTide(K,me,foe){const kit=KIT(),o0=me.o,f=fwd(K,me),sd=sideOf(K,me);me.flags.hold=K.now()+7;foe.flags.fin=1;foe.flags.hold=K.now()+30;
 if(me.b.eyes2){me.b.eyes2.visible=true;K.at(3.4,()=>{if(me.b.eyes2)me.b.eyes2.visible=false})}
 // the hero's lunge, aimed where he stands
 const A=foe.pos.clone().setY(0),hit=me.pos.clone().addScaledVector(f,.7);hit.y=0;
 K.at(.05,()=>{foe.flags.gone=1;foe.vel.set(0,0,0)});kit.carry(K,foe,.05,.32,k=>A.clone().lerp(hit,ease(k)));
 kit.brace(K,foe,.0,.15,{aR:-1.6,aRz:.1,aRf:-.1,aL:.3,lean:.35,crouch:.15,lL:-.6,lR:.4},.5);
 // he slides half a step to the side, not even turning
 const M0=me.pos.clone();let cr=sd.clone();{const st=S3._st&&S3._st();if(st&&st.cam){cr=K.V(1,0,0).applyQuaternion(st.cam.quaternion).setY(0).normalize();if(cr.dot(foe.pos.clone().sub(M0))>0)cr.negate()}}const M1=M0.clone().addScaledVector(cr,2.3);S3.tj.dash(K,me,M0,M1,.18,.14);K.at(.18,()=>{if(me.o===o0)after(K,me,.3,.4,.4)});
 K.at(.4,()=>{Object.assign(foe.pose,{lean:.5,crouch:.2,aR:-1.4,look:.2});K.impact(.04,.6)});
 const C=hit.clone();const pool=new K.T.Mesh(new K.T.CircleGeometry(1,32),BM(K,0x08060c,.001));pool.rotation.x=-Math.PI/2;pool.castShadow=false;pool.position.copy(C).setY(.055);
 K.at(.6,()=>K.add(pool,(e)=>{pool.scale.setScalar(.3+1.3*ease(clamp01(e.t/.5))*(e.t>2.4?1-clamp01((e.t-2.4)/.5):1));pool.material.opacity=.9*Math.min(1,e.t/.2);return e.t<2.95}));
 // the black waves: tall tongues of his shadow standing up round the hero and curling in over them, eyes opening
 // all over them (the eyes always turned to us, so they read)
 const W=K.group();W.position.copy(C);const S=[],TG=S3.jw.tongueG;const blk=new K.T.MeshLambertMaterial({color:0x0c0a12});
 for(let i=0;i<10;i++){const a=i/10*6.28;const g=K.group();g.rotation.y=-a;const tg=new K.T.Mesh(TG(K,.25,3,i*1.3),blk);tg.scale.set(4.2,2.4+(i%3)*.4,4.2);tg.position.set(.75,0,0);g.add(tg);g.userData.t=tg;W.add(g);S.push(g)}
 const EY=[];for(let i=0;i<8;i++){const ey=K.group();const w=K.ball(.17,0xf4f0ea,0,0,0,1);w.scale.set(1,.45,.3);const rm=K.ball(.185,0x050507,0,0,-.012,1);rm.scale.set(1,.52,.25);const ir=K.ball(.07,0xb01a24,0,0,.04,1);ir.scale.z=.4;const pu=K.ball(.032,0x0a0a0a,0,0,.058,1);pu.scale.z=.4;ey.add(rm,w,ir,pu);const a=i/8*6.28+.4;ey.userData.p=K.V(Math.cos(a)*1.05,.7+(i%3)*.55,Math.sin(a)*1.05);W.add(ey);EY.push(ey)}
 W.traverse(m=>{if(m.isMesh){m.castShadow=false;m.receiveShadow=false}});W.scale.set(1,.01,1);
 K.at(.85,()=>K.add(W,(e)=>{const t=e.t;const st=S3._st&&S3._st();const rise=ease(clamp01(t/.45)),fold=ease(clamp01((t-.5)/.5)),sink=ease(clamp01((t-1.6)/.5));W.scale.set(1.7,Math.max(.01,rise*(1-sink))*1.7,1.7);
  S.forEach((g,i)=>{g.userData.t.rotation.z=fold*.75+Math.sin(t*5+i)*.05;g.userData.t.position.x=.75-fold*.35});
  EY.forEach((ey,i)=>{ey.position.copy(ey.userData.p).multiplyScalar(1-fold*.25);if(st&&st.cam)ey.quaternion.copy(st.cam.quaternion);const op=t>.35+i*.05&&t<1.55;ey.scale.set(1/Math.max(.2,W.scale.x),(op?1:.05)/Math.max(.01,W.scale.y),1)});return t<2.15}));
 K.at(1.3,()=>{K.impact(.1,1.6)});liesDown(K,foe,1.35,f.clone().negate(),{d:.4,dust:4});
 K.lamp(0x6a1a2a,(e)=>e.t<3&&[C.clone().setY(1),e.t<.8?0:e.t<2.3?.3:Math.max(0,.3-(e.t-2.3)*.6)],.4);
 return 3.4};

// ======================= HERO FINISHERS AGAINST A CALAMITY (S3.finCal) =======================
// every hero has one made for these fights, different from their usual finisher; same-show pairs have a canon one
const arcTo=(a,b,h)=>k=>{const p=a.clone().lerp(b,k);p.y=Math.sin(k*Math.PI)*h+(1-k)*a.y+k*b.y;return p};
function flyLie(K,foe,t0,d,to,h,o={}){const kit=KIT();K.at(t0,()=>{const a=foe.pos.clone();kit.fly(K,foe,0,d,arcTo(a,to.clone().setY(.12),h),{spin:o.spin??Math.PI*1.2,lie:o.lie??1,land:p=>{K.impact(o.shake??.12,o.amp??2);K.dust(p,10,.35,o.dcol||0x8a8070);if(o.land)o.land(p)}})})}
const camR=(K)=>{const st=S3._st&&S3._st();return st&&st.cam?K.V(1,0,0).applyQuaternion(st.cam.quaternion).setY(0).normalize():K.V(1,0,0)};
// a big soft dome of light swelling and fading (an explosion's body, no flash: it's translucent and grows slowly)
function dome(K,p,col,R,dur,op=.5){if(CALBIG.on)R*=CALBIG.B;const m=new K.T.Mesh(new K.T.SphereGeometry(1,24,14,0,Math.PI*2,0,Math.PI/2),BM(K,col,.001));m.castShadow=false;m.position.copy(p).setY(0);K.add(m,(e)=>{const k=e.t/dur;m.scale.setScalar(.2+R*ease(clamp01(k*1.6)));m.material.opacity=op*Math.min(1,e.t/.15)*(1-clamp01((k-.45)/.55));return k<1});return m}
// a column of energy shooting up out of a blast into the sky and thinning away (no flash: soft and translucent)
function pillar(K,p,r,H,col,dur,op=.4){if(CALBIG.on){r*=CALBIG.B;H*=CALBIG.B}const m=new K.T.Mesh(new K.T.CylinderGeometry(r*.7,r,1,24,1,true),BM(K,col,.001));m.castShadow=false;m.material.side=THREE.DoubleSide;m.position.copy(p).setY(0);
 K.add(m,(e)=>{const k=e.t/dur;const h=H*ease(clamp01(k*2.2));m.scale.set(1-k*.5,Math.max(.01,h),1-k*.5);m.position.y=h/2;m.material.opacity=op*Math.min(1,e.t/.1)*(1-clamp01((k-.4)/.6));return k<1});return m}
// streams of light pulled in from all round to a point (energy being gathered)
function gather(K,getP,dur,col,rate=.7,R=6){K.add(K.group(),(e)=>{if(Math.random()<rate){const c=getP();const a=Math.random()*6.28,el=Math.random()*1.2;const s=c.clone().add(K.V(Math.cos(a)*R*Math.cos(el),R*.4*Math.sin(el)+1,Math.sin(a)*R*Math.cos(el)));const m=glowBox(K,.06,.06,.5,col,0,0,0,.85);m.position.copy(s);
  K.add(m,(e2)=>{const k=clamp01(e2.t/.6);const c2=getP();m.position.lerpVectors(s,c2,ease(k));m.lookAt(c2);m.material.opacity=.85*(1-k*.4);return k<1})}return e.t<dur})}

// ---------- Goku: the Spirit Bomb ----------
// arms raised to the sky, Goku draws energy in from everything around - streams of light run up into a point over his
// head and it swells into a vast blue-white sphere; the calamity looks up and braces; he brings it down, they catch
// it on their arms and are driven into the ground under it; it sinks and bursts in a slow dome of light, and leaves
// a deep round crater with the calamity lying in the bottom
FC.goku=(K,me,foe)=>{const kit=KIT(),o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+8;foe.flags.fin=1;foe.flags.hold=K.now()+30;
 swing(K,me,[[0,REST],[.4,{aR:-3.0,aRz:-.2,aRf:-.1,aL:-3.0,aLz:.2,aLf:-.1,look:-.4,lean:-.08}],[2.4,{aR:-3.05,aRz:-.15,aL:-3.05,aLz:.15,look:-.45}],[2.75,{aR:-1.6,aRz:0,aRf:-.2,aL:-1.6,aLz:0,aLf:-.2,lean:.25,look:-.1},'in'],[3.6,{aR:-1.4,aL:-1.4,lean:.2,look:0}],[4.6,REST]],{hold:.3,rate:20});
 const SB=S3.fx.kiBall(K,1,0x8ad8ff,0xeaf8ff);SB.scale.setScalar(.05);const top=()=>me.pos.clone().add(K.V(0,5.2,0)).addScaledVector(f,-.4);
 K.at(.4,()=>{gather(K,top,2.0,0xbfe8ff,.9,8);K.add(SB,(e)=>{if(SB.userData.go)return !SB.userData.done;const k=ease(clamp01(e.t/2.0));SB.scale.setScalar(.05+4.2*k);SB.position.copy(top()).add(K.V(0,4.2*k*.75,0));SB.rotation.y+=.02;return true})});
 kit.camZoom(K,.6,1.5,1.6,.75);
 K.at(1.4,()=>{foe.flags.gone=1;foe.vel.set(0,0,0);kit.brace(K,foe,0,.5,{look:-.5,lean:-.15,crouch:.12,aR:-.6,aRz:-.3,aL:-.6,aLz:.3},1.2)});
 K.at(2.75,()=>{SB.userData.go=1;const a=SB.position.clone(),b=foe.pos.clone().add(K.V(0,2.6,0));
  kit.brace(K,foe,.2,.25,{aR:-2.9,aRz:-.25,aRf:-.4,aL:-2.9,aLz:.25,aLf:-.4,crouch:.35,lean:-.05,look:-.5},1.0);
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.7);SB.position.lerpVectors(a,b,ease(k));if(e.t>.7){const q=clamp01((e.t-.7)/.7);SB.position.y=b.y-2.6*q;foe.o.position.y=foe.pos.y-.5*q;if(Math.random()<.5)K.dust(foe.pos.clone(),2,.3)}if(e.t>1.4){SB.userData.done=1;SB.parent&&SB.parent.remove(SB);return false}return true})});
 K.at(4.15,()=>{const p=foe.pos.clone().setY(0);K.impact(.25,3.6);dome(K,p,0xbfe8ff,5,1.6,.55);K.flatRing(p.clone().setY(.08),0xd8f0ff,6,.8,.5);kit.crater(K,p,2.6,0x2a2a34,undefined,1.4,.35);kit.chunks(K,p.clone().setY(.4),16,[0x6a6058,0x5a5048],6,.28);foe.o.position.y=foe.pos.y;liesDown(K,foe,.0,f,{d:.35,dust:10})});
 K.lamp(0x9ad8ff,(e)=>e.t<5&&[SB.parent?SB.position.clone():foe.pos.clone().setY(1),e.t<.5?0:e.t<4.2?.6:Math.max(0,.9-(e.t-4.2)*.8)],.8);return 5.0};

// ---------- Goku vs Beerus (Battle of Gods): Super Saiyan God ----------
// red-haired and calm, Goku meets the god head on: they fly at each other and their fists collide - the shock rolls out
// in rings and the ground splits under them - twice, three times; the last time Goku's fist gets through and Beerus
// skids back across the ground on his heels. He stops, rubs his cheek, smiles... sits down where he is and nods off
FC['goku>beerus']=(K,me,foe)=>{const kit=KIT(),o0=me.o,f=fwd(K,me),cr=camR(K);me.flags.hold=K.now()+9;foe.flags.fin=1;foe.flags.gone=1;foe.flags.hold=K.now()+40;foe.vel.set(0,0,0);
 K.at(.05,()=>{if(S3.skins&&S3.skins.goku_god&&me.o)try{S3.skins.goku_god.mod(K,me.o,me.b)}catch(e){}K.flatRing(me.pos.clone().setY(.06),0xd8303a,1.6,.5,.5);K.aura(me,1.0,.4,0xe84a3a,0xffc0a0)});
 const G0=me.pos.clone(),B0=foe.pos.clone(),mid=G0.clone().lerp(B0,.5);
 // a god-level shockwave: a translucent shell that swells far past the arena from the meeting fists
 const shock=(p,col,R)=>{const m=new K.T.Mesh(new K.T.SphereGeometry(1,24,16),BM(K,col,.001));m.castShadow=false;m.position.copy(p);K.add(m,(e)=>{const k=e.t/.7;m.scale.setScalar(.3+R*ease(clamp01(k)));m.material.opacity=.32*(1-k);return k<1})};
 const clash=(t,off,up)=>{const c=mid.clone().addScaledVector(cr,off);c.y=up||0;me.hover=c.y;
  // each exchange framed on its own: in close on the two fists, the sky behind them
  CINE.shot(K,t,.22,{yaw:(off||.4)*.25,pitch:.22,z:1.25,at:c.clone().setY(c.y+1.1),hold:.5});const g=c.clone().addScaledVector(f,-.64),b=c.clone().addScaledVector(f,.64);
  K.at(t,()=>{S3.tj.dash(K,me,me.pos.clone(),g,0,.18);kit.carry(K,foe,0,.18,k=>foe.pos.clone().lerp(b,ease(k)))});
  swing(K,me,[[t,{}],[t+.08,{aR:-1.2,aRz:.2,aRf:-1.4,twist:.4,lean:.1}],[t+.2,{aR:-1.55,aRz:0,aRf:0,twist:-.3,lean:.25,lL:-.7,lR:.35},'in'],[t+.5,{aR:-1.4,aRf:-.2,twist:-.2,lean:.15,lL:-.6,lR:.3}]].map(([tt,p],i)=>[tt-t,p,i===2?'in':undefined]),{hold:.05,rate:30});
  K.at(t,()=>kit.hold(K,foe,0,.5,{aR:-1.55,aRz:0,aRf:0,twist:-.3,lean:.25,look:0,lL:-.7,lR:.35}));
  K.at(t+.2,()=>{const p=c.clone().setY(c.y+1.25);K.impact(.22,3.4);shock(p,0xffd0c0,7);{const fl=S3.fx.kiBall(K,.25,0xffe0c0,0xffffff);fl.position.copy(c).setY(c.y+1.25);K.add(fl,(e)=>{fl.scale.setScalar(1+e.t*6);fl.traverse(m=>{if(m.material)m.material.opacity=Math.max(0,.9*(1-e.t/.3))});return e.t<.3})}K.at(.06,()=>shock(p,0xc8a0ff,10));for(let i=0;i<3;i++)K.at(i*.07,()=>K.ring(p,i%2?0xffe0c0:0xc8a0ff,3+i*2,.45,.45));K.flatRing(c.clone().setY(.05),0xd8f0c0,7,.6,.35);K.dust(c.clone().setY(0),20,.6)})};
 // swing is called with absolute-time keys shifted to 0 at each clash: run each clash from its own timer
 // three exchanges climbing into the sky, the camera wide and low so the whole sky shows
 [[.4,0,2.2],[1.1,-1.1,4.0],[1.8,1.0,3.0]].forEach(([t,off,up])=>K.at(t,()=>{kit.carry(K,foe,0,.18,k=>{const q=foe.pos.clone();q.y+=(up-q.y)*k;return q});clash(0,off,up)}));
 // both drop back to the ground for the last exchange
 K.at(2.4,()=>{me.hover=0;const a=foe.pos.clone();kit.carry(K,foe,0,.2,k=>a.clone().setY(a.y*(1-k*k)))});
 // the last exchange: Goku's fist slips past and lands; Beerus is driven back on his heels
 const L0=mid.clone().addScaledVector(f,-.62);
 K.at(2.6,()=>{S3.tj.dash(K,me,me.pos.clone(),L0,0,.15);swing(K,me,[[0,{}],[.08,{aR:-1.2,aRz:.25,aRf:-1.5,twist:.5}],[.18,{aR:-1.5,aRz:0,aRf:0,twist:-.45,lean:.3,crouch:.15,lL:-.4,lR:.3}],[.7,{aR:-1.3,aRf:-.3,twist:-.2,lean:.1}],[1.4,REST]],{hold:.3,rate:30})});
 K.at(2.78,()=>{K.impact(.2,3);K.ring(K.head(foe),0xffe0c0,2,.4,.5);const a=foe.pos.clone(),b=a.clone().addScaledVector(f,2.2);b.y=0;kit.carry(K,foe,0,.7,k=>a.clone().lerp(b,1-(1-k)*(1-k)),{tick:(k)=>{if(Math.random()<.6)K.dust(foe.pos.clone(),1,.2)}});
  kit.hold(K,foe,0,.7,{look:-.45,lean:-.3,aR:.5,aRz:.6,aL:.5,aLz:-.6,crouch:.15,lL:.3,lR:-.3});
  // the heel grooves
  for(const s of [-1,1]){const gv=K.box(.12,.012,2.1,0x2a2a1e,0,.04,0);gv.castShadow=false;const P=a.clone().lerp(b,.5).addScaledVector(K.V(f.z,0,-f.x),s*.14);gv.position.copy(P).setY(.04);gv.rotation.y=Math.atan2(f.x,f.z);gv.scale.z=.01;K.decal(gv);K.add(K.group(),(e)=>{gv.scale.z=Math.min(1,e.t/.7);return e.t<.7})}});
 // he straightens, rubs the cheek, smiles, then sits down and falls asleep
 K.at(3.6,()=>{const P0={look:0,lean:0,aR:-.9,aRz:.4,aRf:-2.2,aL:.25,aLz:-.1,aLf:-1.3,crouch:0};kit.hold(K,foe,0,1.0,P0)});
 K.at(4.6,()=>{K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.8));Object.assign(foe.pose,{crouch:.62*k,lean:.15*k,aR:.25,aRz:.15,aRf:-1.3,aL:.25,aLz:-.15,aLf:-1.3,lL:-1.4*k,lR:-1.4*k,look:.2+.35*clamp01((e.t-1.2)/.6)+Math.sin(e.t*1.6)*.03*clamp01((e.t-1.8)/.4)});return e.t<9})});
 return 6.4};

// ---------- Vegeta: Big Bang Attack ----------
// Vegeta leaps up over the calamity, levels one open hand at it and a blue-white sphere swells in the palm; he fires
// and it strikes, ballooning into a tall blue dome that rips the ground up round it; the calamity is thrown out of
// it and lands hard at the crater's lip
FC.vegeta=(K,me,foe)=>{const kit=KIT(),o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+7;foe.flags.fin=1;foe.flags.hold=K.now()+30;const V0=me.pos.clone(),U=V0.clone().addScaledVector(f,.6);U.y=0;
 K.at(.05,()=>{me.hover=1;const a=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=e.t<.4?ease(e.t/.4):e.t<2.3?1:1-ease(clamp01((e.t-2.3)/.4));me.pos.copy(a.clone().lerp(U,Math.min(1,e.t/.4)));me.pos.y=2.6*k;me.o.position.copy(me.pos);me.vel.set(0,0,0);if(e.t>=2.7){me.hover=0;me.pos.y=0;return false}return true})});
 swing(K,me,[[0,REST],[.45,{aR:-1.9,aRz:0,aRf:-.05,aL:-.2,aLz:-.4,aLf:-1.4,look:.35,lean:.25,twist:-.2}],[1.5,{aR:-1.95,aRf:0,look:.38,lean:.28}],[1.6,{aR:-1.75,aRf:0,lean:.35,look:.35},'out'],[2.4,{aR:-1.6,aRf:-.3,lean:.1}],[3.0,REST]],{hold:.2,rate:22});
 const ball=S3.fx.kiBall(K,.1,0x6ad0ff,0xe8faff);ball.scale.setScalar(.2);K.at(.5,()=>K.add(ball,(e)=>{if(ball.userData.go)return !ball.userData.done;ball.scale.setScalar(.2+6.5*ease(clamp01(e.t/1.0)));ball.position.copy(K.hand(me,'aR')).addScaledVector(f,.25);return true}));
 K.at(1.6,()=>{ball.userData.go=1;const a=ball.position.clone(),b=K.chest(foe);K.add(K.group(),(e)=>{const k=clamp01(e.t/.3);ball.position.lerpVectors(a,b,k);if(k>=1){ball.userData.done=1;ball.parent&&ball.parent.remove(ball);return false}return true})});
 K.at(1.9,()=>{const p=foe.pos.clone().setY(0);K.impact(.22,3.2);dome(K,p,0x8ad8ff,4,1.8,.5);const col=new K.T.Mesh(new K.T.CylinderGeometry(1.3,1.8,7,18,1,true),BM(K,0xbfe8ff,.001));col.castShadow=false;col.position.copy(p).setY(3.5);K.add(col,(e)=>{col.material.opacity=.3*Math.min(1,e.t/.2)*(1-clamp01((e.t-.5)/.8));col.scale.set(1+e.t*.4,1,1+e.t*.4);return e.t<1.3});
  kit.crater(K,p,2.2,0x2a2a34,undefined,1.2,.3);kit.chunks(K,p.clone().setY(.4),14,[0x6a6058,0x5a5048],7,.26);
  flyLie(K,foe,0,.9,p.clone().addScaledVector(f,2.4),2.0,{spin:Math.PI*1.4})});
 K.lamp(0x7ad0ff,(e)=>e.t<3.2&&[ball.parent?ball.position.clone():foe.pos.clone().setY(1),e.t<.5?0:e.t<1.9?.45:Math.max(0,.8-(e.t-1.9)*.6)],.7);return 3.6};

// ---------- Vegeta vs Beerus (Battle of Gods): "My Bulma!" ----------
// Beerus slaps Bulma - and Vegeta, who has been grovelling all night, snaps: Super Saiyan in a burst of gold, he tears
// into the god with a storm of punches and kicks from every side (afterimages everywhere), a knee, and a two-fisted
// hammer blow that smashes Beerus down into the ground; Beerus sits up holding his jaw, gives a surprised little
// laugh, and flops back to lie there
FC['vegeta>beerus']=(K,me,foe)=>{let o0=me.o;const kit=KIT(),f=fwd(K,me),cr=camR(K);me.flags.hold=K.now()+8;foe.flags.fin=1;foe.flags.gone=1;foe.flags.hold=K.now()+40;foe.vel.set(0,0,0);
 K.at(.05,()=>{if(S3.figs.vegeta_super)K.setFig(me,'vegeta_super');o0=me.o;K.flatRing(me.pos.clone().setY(.06),0xffd040,2,.5,.5);K.aura(me,3.2,.45,0xffd040,0xfff0a0)});
 const B=foe.pos.clone();const spots=[[-1,.5],[1,.5],[-1,-.3],[1,-.3],[0,.6],[-1,.2],[1,.2]];
 spots.forEach(([sx,fz],i)=>{const t=.4+i*.22;K.at(t,()=>{if(me.o!==o0)return;after(K,me,.3,.45,.35);const P=B.clone().addScaledVector(cr,sx*.75).addScaledVector(f,-.7-fz*.1);P.y=0;S3.tj.dash(K,me,me.pos.clone(),P,0,.07);me.o.rotation.y=Math.atan2(B.x-P.x,B.z-P.z)});
  K.at(t+.05,()=>{if(me.o!==o0)return;const kick=i%3===2;Object.assign(me.pose,kick?{lR:-1.6,lL:.2,lean:-.1,aR:-.5,aL:-.5}:{aR:i%2?-1.5:-.3,aRf:i%2?0:-1.2,aL:i%2?-.3:-1.5,aLf:i%2?-1.2:0,twist:i%2?-.4:.4,lean:.2,lR:0,lL:0});
   K.impact(.06,1.4);K.ring(K.chest(foe).addScaledVector(f,-.2),0xfff0c0,1,.2,.45);K.at(.12,()=>{for(const k of ['lR','lL','aR','aRf','aL','aLf','twist','lean'])delete me.pose[k]})});
  K.at(t+.06,()=>kit.hold(K,foe,0,.18,{look:(i%2?.25:-.3),twist:(i%2?.3:-.3),lean:-.15,aR:.3,aRz:.4,aL:.3,aLz:-.4}))});
 // the knee, then the hammer blow from above
 K.at(2.0,()=>{if(me.o!==o0)return;Object.assign(me.pose,{lR:-1.9,lL:.3,lean:.2,aR:-.6,aL:-.6});K.impact(.12,2.2);kit.hold(K,foe,0,.3,{lean:.6,crouch:.2,look:.4,aR:.2,aL:.2});kit.carry(K,foe,0,.3,k=>{const p=B.clone();p.y=Math.sin(k*Math.PI*.5)*.8;return p})});
 K.at(2.35,()=>{if(me.o!==o0)return;for(const k of ['lR','lL','lean','aR','aL'])delete me.pose[k];me.hover=1;const a=me.pos.clone(),top=B.clone().addScaledVector(f,-.5).add(K.V(0,1.9,0));K.add(K.group(),(e)=>{const k=clamp01(e.t/.18);me.pos.lerpVectors(a,top,k);me.o.position.copy(me.pos);me.vel.set(0,0,0);return k<1});
  swing(K,me,[[0,{}],[.15,{aR:-3,aRz:.3,aRf:-.5,aL:-3,aLz:-.3,aLf:-.5,lean:-.2}],[.3,{aR:-1.0,aRz:.2,aRf:-.2,aL:-1.0,aLz:-.2,aLf:-.2,lean:.5},'in'],[1.0,{aR:-.8,aL:-.8,lean:.2}],[1.5,REST]],{hold:.3,rate:30})});
 K.at(2.68,()=>{const p=B.clone().setY(0);K.impact(.24,3.4);kit.carry(K,foe,0,.12,k=>{const q=foe.pos.clone();q.y=.8*(1-k);return q});kit.crater(K,p,1.5,0x2a2a1e,undefined,.9,.25);kit.cracks(K,p,8,2.6);K.dust(p,14,.45);K.flatRing(p.clone().setY(.07),0xffe080,3,.4,.5);
  liesDown(K,foe,.1,f,{d:.25,dust:6});K.at(.3,()=>{if(me.o!==o0)return;const a=me.pos.clone(),g=p.clone().addScaledVector(f,-1.6);K.add(K.group(),(e)=>{const k=clamp01(e.t/.35);me.pos.lerpVectors(a,g,k);me.pos.y=a.y*(1-k)+Math.sin(k*Math.PI)*.5;me.o.position.copy(me.pos);if(k>=1){me.hover=0;me.pos.y=0}return k<1})})});
 return 4.4};


// ---- shared bits for the hero calamity finishers ----
const begin=(K,me,foe,mh,fh=30)=>{me.flags.hold=K.now()+mh;foe.flags.fin=1;foe.flags.hold=K.now()+fh};
const still=(K,foe)=>{foe.flags.gone=1;foe.vel.set(0,0,0)};
// a held lightning bolt / a falling one: a jagged chain of glowing segments from a to b
function jag(K,a,b,col,w=.07,n=7,amp=.22){const g=K.group(),pts=[a.clone()];const d=b.clone().sub(a),L=d.length(),sd=K.V(d.z,0,-d.x).normalize();for(let i=1;i<n;i++){const p=a.clone().addScaledVector(d,i/n);p.addScaledVector(sd,(Math.random()-.5)*amp*2);p.y+=(Math.random()-.5)*amp;pts.push(p)}pts.push(b.clone());
 for(let i=0;i<pts.length-1;i++){const p=pts[i],q=pts[i+1],l=p.distanceTo(q);const m=glowBox(K,w,w,l,col,0,0,0,.95),c=glowBox(K,w*.4,w*.4,l*.98,0xffffff,0,0,0,1);m.add(c);m.position.copy(p).lerp(q,.5);m.lookAt(q);g.add(m)}return g}
function setForm(K,me,id){if(S3.figs[id]&&me.fig!==id)K.setFig(me,id);return me.o}

// ---------- Gojo: Unlimited Void, then Red ----------
// he crosses two fingers and the world folds away into his domain - a black sky full of rushing light, an endless
// flood of information the calamity can't stop taking in; it stands there frozen, eyes wide. The domain closes, Gojo
// is already right in front of it, and a point of red at his fingertip throws it back across the ground, tearing a
// furrow all the way
FC.gojo=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),cr=camR(K);let o0=me.o;begin(K,me,foe,7);
 swing(K,me,[[0,REST],[.3,{aR:-1.55,aRz:.05,aRf:-1.25,look:.05}],[2.3,{aR:-1.55,aRf:-1.25}],[2.6,REST]],{hold:.1,rate:20});
 K.at(.3,()=>{if(me.b.blind&&me.b.shades){me.b.blind.visible=false;if(me.b.eyes)me.b.eyes.visible=true}});
 const C=me.pos.clone().lerp(foe.pos,.5).setY(0);
 const dom=new K.T.Mesh(new K.T.SphereGeometry(1,28,14,0,Math.PI*2,0,Math.PI/2),BM(K,0x0a0818,.001));dom.castShadow=false;dom.renderOrder=5;dom.position.copy(C);const dsk=new K.T.Mesh(new K.T.CircleGeometry(1,40),BM(K,0x04030a,.001));dsk.rotation.x=-Math.PI/2;dsk.castShadow=false;dsk.position.copy(C).setY(.05);
 K.at(.45,()=>{K.flatRing(me.pos.clone().setY(.06),0xd8e8ff,1.2,.4,.5);K.add(dom,(e)=>{const g=ease(clamp01(e.t/.5)),s=e.t>1.75?1-ease(clamp01((e.t-1.75)/.35)):1;dom.scale.setScalar(Math.max(.05,7.5*g*s));dom.material.opacity=.32*Math.min(1,e.t/.3)*s;dsk.scale.setScalar(Math.max(.05,7.5*g*s));dsk.material.opacity=.93*Math.min(1,e.t/.3)*s;return e.t<2.1});K.add(dsk,(e)=>e.t<2.1)});
 // the flood: long streaks of light pouring in on the calamity from every side
 K.at(.8,()=>K.add(K.group(),(e)=>{for(let i=0;i<3;i++){const a=Math.random()*6.28,el=(Math.random()-.3)*1.1,R=5.5;const tg=K.chest(foe);const s=tg.clone().add(K.V(Math.cos(a)*Math.cos(el)*R,Math.sin(el)*R*.6,Math.sin(a)*Math.cos(el)*R));const m=glowBox(K,.04,.04,.9,[0xbfe0ff,0xffffff,0xa8b8ff][i],0,0,0,.9);m.position.copy(s);m.lookAt(tg);K.add(m,(e2)=>{const k=clamp01(e2.t/.45);m.position.lerpVectors(s,tg,k);m.material.opacity=.9*(1-k*k);return k<1})}return e.t<1.3}));
 K.at(.8,()=>{still(K,foe);kit.hold(K,foe,0,1.6,{look:-.18,lean:-.05,aR:.1,aRz:.25,aRf:-.3,aL:.1,aLz:-.25,aLf:-.3,crouch:0});sheath(K,foe,0xd8e8ff,.25,1.4)});
 // then Hollow Purple, at full size: Blue in the left hand, Red in the right, brought together in front of him into an
 // imaginary mass bigger than he is, released straight through the calamity - it carves a canyon through everything
 swing(K,me,[[2.1,{}],[2.3,{aL:-1.4,aLz:-.7,aLf:-.1,aR:-1.4,aRz:.7,aRf:-.1,look:.05}],[2.9,{aL:-1.45,aLz:-.75,aR:-1.45,aRz:.75}],[3.2,{aL:-1.5,aLz:-.1,aLf:-.4,aR:-1.5,aRz:.1,aRf:-.4,lean:.05}],
  [3.5,{aL:-1.45,aLz:-.05,aR:-1.6,aRz:.05,aRf:-.05,lean:.18,twist:.1},'in'],[4.6,{aR:-1.2,aL:-.4,lean:.05}],[5.4,REST]].map(([t,p,x])=>[t-2.1,p,x]),{hold:.4,rate:22});
 const blue=S3.fx.kiBall(K,.08,0x3a7aff,0xd8e8ff),red=S3.fx.kiBall(K,.08,0xff3040,0xffd0d0),pur=S3.fx.kiBall(K,1,0x9a4aff,0xf0e0ff);pur.scale.setScalar(.01);
 const hand=(k)=>{me.o.updateMatrixWorld(true);return K.hand(me,k)};const front=()=>me.pos.clone().addScaledVector(f,.9).setY(1.3);
 K.at(2.35,()=>{K.add(blue,(e)=>{if(me.o!==o0||e.t>1.25)return false;const k=clamp01((e.t-.6)/.5);blue.position.copy(hand('aL')).lerp(front(),ease(k));blue.scale.setScalar(1.5+e.t*2+Math.sin(e.t*30)*.2);return true});
  K.add(red,(e)=>{if(me.o!==o0||e.t>1.25)return false;const k=clamp01((e.t-.6)/.5);red.position.copy(hand('aR')).lerp(front(),ease(k));red.scale.setScalar(1.5+e.t*2+Math.sin(e.t*31)*.2);return true})});
 K.at(3.15,()=>{K.flatRing(front().setY(.06),0xc8a0ff,2.5,.5,.5);K.ring(front(),0xd8c0ff,2.2,.35,.5)});
 const A=me.pos.clone().setY(0),R=1.7,dF=foe.pos.clone().setY(0).sub(A).dot(f),L=dF+10;let hit=0;
 K.at(3.15,()=>K.add(pur,(e)=>{if(pur.userData.go)return !pur.userData.done;pur.scale.setScalar(.05+R*ease(clamp01(e.t/.35)));pur.position.copy(front()).addScaledVector(f,R*.6*ease(clamp01(e.t/.35)));pur.position.y=Math.max(R*.75,1.3);pur.rotation.y+=.1;return true}));
 K.at(3.55,()=>{pur.userData.go=1;const a=pur.position.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.8),d=L*k;pur.position.copy(a).addScaledVector(f,d);pur.rotation.y+=.2;
   if(Math.random()<.9){const q=pur.position.clone().setY(0);kit.chunks(K,q.clone().setY(.3),1,[0x6a6058,0x5a5048],6,.3);K.dust(q,1,.5)}
   if(!hit&&d>=dF-1.2){hit=1;K.impact(.35,3.4);const b0=foe.pos.clone().setY(0),b1=b0.clone().addScaledVector(f,6.5);kit.fly(K,foe,0,.7,k2=>{const p=b0.clone().lerp(b1,1-(1-k2)*(1-k2));p.y=.4+Math.sin(k2*Math.PI)*1.4;return p},{spin:-Math.PI*1.3,lie:-1,land:p=>{K.impact(.15,2);K.dust(p,12,.5)}})}
   if(k>=1){pur.userData.done=1;pur.parent&&pur.parent.remove(pur);return false}return true})});
 K.at(3.6,()=>{trench(K,A.clone().addScaledVector(f,1.4),f,L-1.4,2.6,.9);dome(K,A.clone().addScaledVector(f,dF),0xb07aff,3,1.2,.35)});
 K.lamp(0xb07aff,(e)=>e.t<5.4&&[pur.parent?pur.position.clone():front(),e.t<2.4?0:e.t<4.4?1.0:Math.max(0,1-(e.t-4.4))],1.6);
 return 5.6};

// ---------- Luffy: Gear 5 grabs the lightning ----------
// laughing, Luffy bounds up high, reaches into the sky and a bolt of lightning comes down into his hand - he grips it
// like a rope, swings it round over his head and brings it down on the calamity; the ground splits, scorched, in a
// long crater; he lands on his backside laughing
FC.luffy=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me);let o0=me.o;begin(K,me,foe,7);
 o0=setForm(K,me,'luffy_g5');K.at(.02,()=>K.flatRing(me.pos.clone().setY(.06),0xffffff,1.6,.45,.5));
 // Gear 5's cartoon freedom: he balloons up into a giant for the swing (canon - he grows to the size of a building) and
 // shrinks back to himself as he lands
 K.at(.25,()=>{const o=me.o;K.add(K.group(),(e)=>{if(me.o!==o)return false;const k=e.t<.4?ease(e.t/.4):e.t<2.0?1:1-ease(clamp01((e.t-2.0)/.35));o.scale.setScalar(1+1.8*k);if(e.t>=2.35){o.scale.setScalar(1);return false}return true})});
 const L0=me.pos.clone(),U=L0.clone().addScaledVector(f,.4);
 // frame the giant: a wide low shot looking up past Kaguya at him filling the sky
 CINE.shot(K,.7,.5,{yaw:.12,pitch:.22,z:2.4,at:()=>me.pos.clone().lerp(foe.pos,.4).setY(3.4),hold:1.3});
 K.at(.3,()=>{me.hover=1;const a=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=e.t<.4?ease(e.t/.4):e.t<1.9?1:1-ease(clamp01((e.t-1.9)/.25));me.pos.copy(a.clone().lerp(U,Math.min(1,e.t/.4)));me.pos.y=4.2*k;me.o.position.copy(me.pos);me.vel.set(0,0,0);if(e.t>=2.15){me.hover=0;me.pos.y=0;return false}return true})});
 swing(K,me,[[0,REST],[.35,{aR:-3.05,aRz:-.1,aRf:0,aL:-.4,aLz:.5,look:-.4,lean:-.15}],[1.0,{aR:-3.05,aRf:-.2,look:-.35}],[1.25,{aR:-3.0,aRz:.6,aRf:-.6,twist:.5,lean:-.2}],[1.5,{aR:-2.6,aRz:-.4,twist:-.4,lean:-.1}],[1.85,{aR:-3.1,aRz:0,lean:-.25,twist:0}],[2.05,{aR:-.9,aRz:0,aRf:-.1,lean:.45,look:.2},'in'],[2.8,{aR:-.3,aL:-.3,lean:-.4,crouch:.5,look:-.3}],[3.8,{aR:-.3,aL:-.3,lean:-.4,crouch:.5,look:-.35}]],{hold:.8,rate:26});
 // the bolt comes out of the sky into his hand
 K.at(.85,()=>{const h=K.hand(me,'aR');const sky=h.clone().add(K.V(.6,9,-.4));const b=jag(K,sky,h,0xfff07a,.09,9,.4);b.traverse(m=>{if(m.material)m.castShadow=false});K.add(b,(e)=>{b.traverse(m=>{if(m.material)m.material.opacity=.95*(1-e.t/.3)});return e.t<.3});K.impact(.1,1.4)});
 // the bolt he holds: a jagged length hanging from his fist, rebuilt each frame so it flickers; it follows the swing
 const held=K.group();K.at(.95,()=>K.add(held,(e)=>{if(me.o!==o0)return false;held.clear();const h=K.hand(me,'aR');me.o.updateMatrixWorld(true);const up=K.V(0,1,0).applyQuaternion(me.b.aRf?me.b.aRf.getWorldQuaternion(new K.T.Quaternion()):me.o.quaternion).negate();const end=h.clone().addScaledVector(up,7.5);held.add(jag(K,h,end,0xfff07a,.2,10,.35));return e.t<1.15}));
 K.lamp(0xfff07a,(e)=>e.t<3.4&&[K.hand(me,'aR'),e.t<.85?0:e.t<2.1?.7:Math.max(0,.8-(e.t-2.1)*.6)],.8);
 K.at(2.08,()=>{still(K,foe);const p=foe.pos.clone().setY(0);K.impact(.25,3.4);const st=jag(K,p.clone().setY(11),p,0xfff07a,.3,10,.6);pillar(K,p,1.2,12,0xfff07a,.9,.35);K.add(st,(e)=>{st.traverse(m=>{if(m.material)m.material.opacity=.95*(1-e.t/.35)});return e.t<.35});
  kit.crater(K,p.clone().addScaledVector(f,-.3),1.5,0x1e1a16,undefined,1.1,.25);kit.cracks(K,p,8,2.8);kit.chunks(K,p.clone().setY(.3),12,[0x6a6058,0x5a5048],5,.22);K.dust(p,12,.45);liesDown(K,foe,.05,f,{d:.3,dust:8})});
 return 4.0};

// ---------- Tanjiro: Sun Halo Dragon Head Dance ----------
// one unbroken run of cuts: Tanjiro circles the calamity close in, and the line his blade traces burns behind him as
// a long sun-dragon of fire, head first; the dragon closes its coil, every cut lands at once, and the calamity drops
// to its knees and falls
FC.tanjiro=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me);let o0=me.o;begin(K,me,foe,7);
 const C=foe.pos.clone().setY(0),R=1.35+Math.max(0,(foe.h||1.8)-1.8)*1.5+.15,a0=Math.atan2(me.pos.x-C.x,me.pos.z-C.z);const dur=1.6,turns=1.35;
 K.at(.15,()=>{still(K,foe);kit.brace(K,foe,0,.2,{aR:-1.1,aRz:-.4,aL:-1.1,aLz:.4,crouch:.12,look:.1},1.5)});
 const at=k=>{const a=a0+k*turns*6.28;return C.clone().add(K.V(Math.sin(a)*R,0,Math.cos(a)*R))};
 K.at(.2,()=>{me.hover=0;K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/dur);const p=at(k);me.pos.copy(p);me.o.position.copy(p);const a=a0+k*turns*6.28;me.o.rotation.y=a+Math.PI/2*(turns>0?1:-1)+.6;if(Math.random()<.35)after(K,me,.25,.35,.3);return k<1})});
 swing(K,me,[[0,REST],[.2,{aR:-2.4,aRz:.5,aRf:-.6,aL:-2.2,aLz:-.3,aLf:-.6,lean:.3,crouch:.15}],[.6,{aR:-.8,aRz:-.4,aRf:-.3,aL:-.8,aLz:.2,lean:.35,crouch:.2,twist:.6}],[1.0,{aR:-2.6,aRz:.3,aRf:-.5,aL:-2.3,lean:.3,twist:-.4}],[1.4,{aR:-.6,aRz:-.5,aL:-.7,twist:.6,lean:.35,crouch:.2}],[1.8,{aR:-1.4,aRz:.1,aL:-1.3,twist:-.2,lean:.4,crouch:.3}],[2.6,REST]],{hold:.4,rate:24});
 // the dragon: segments laid down along the blade's path, each a flickering fire tongue, older ones fading
 const segs=[];const tip=()=>{const b=me.b;if(b.blade&&b.bladeLen){b.blade.updateMatrixWorld(true);return b.blade.localToWorld(K.V(0,-b.bladeLen*.8,0))}return K.hand(me,'aR')};
 const TG=S3.jw.tongueG;const fm=[new K.T.MeshBasicMaterial({color:0xff7a1a,transparent:true,opacity:.9,depthWrite:false}),new K.T.MeshBasicMaterial({color:0xffc040,transparent:true,opacity:.9,depthWrite:false}),new K.T.MeshBasicMaterial({color:0xd8301a,transparent:true,opacity:.85,depthWrite:false})];
 let last=null;K.at(.22,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const p=tip();if(!last||last.distanceTo(p)>.12){const g=K.group();const tg=new K.T.Mesh(TG(K,.42,1.7,Math.random()*9),fm[segs.length%3]);g.add(tg);g.position.copy(p);if(last)g.lookAt(last);g.rotation.z+=Math.random();tg.rotation.x=Math.PI/2;const born=e.t;K.add(g,(e2)=>{const k=e2.t/1.9;g.scale.setScalar((1-k*.6)*(1+Math.sin(e2.t*22+born*9)*.12));tg.material=fm[(Math.floor(e2.t*14)+segs.length)%3];g.position.y+=.004;return k<1&&!g.userData.kill});segs.push(g);last=p}return e.t<dur}));
 // the dragon's head leads the coil
 const head=K.group(K.cone(.5,1.3,0xffb030,0,0,0,7));head.children[0].rotation.x=Math.PI/2;head.children[0].material=fm[1];const jaw=K.cone(.32,.9,0xff7a1a,0,-.22,.1,6);jaw.rotation.x=Math.PI/2+.3;jaw.material=fm[0];head.add(jaw);
 K.at(.25,()=>K.add(head,(e)=>{if(me.o!==o0)return false;const p=tip();const q=head.position.clone();head.position.lerp(p.clone().add(K.V(0,.15,0)),.5);if(q.distanceTo(head.position)>.01)head.lookAt(head.position.clone().add(head.position.clone().sub(q)));head.scale.setScalar(1+Math.sin(e.t*18)*.08);return e.t<dur+.2}));
 K.lamp(0xff8a2a,(e)=>e.t<3.4&&[foe.pos.clone().setY(1),e.t<.25?0:e.t<2?.7:Math.max(0,.7-(e.t-2)*.5)],.7);
 // all the cuts land
 K.at(.2+dur+.05,()=>{K.impact(.2,2.8);for(let i=0;i<5;i++)K.at(i*.04,()=>{const p=K.chest(foe).add(K.V(0,(i-2)*.22,0));slash(K,p,f,(i-2)*.6,0xffb040,1.2,.3,.06)});kit.fireBlast(K,foe.pos.clone(),.9,{n:10,puffs:5,smoke:4});pillar(K,foe.pos.clone(),1.3,11,0xff8a2a,1.3,.4);pillar(K,foe.pos.clone(),.6,13,0xffd070,1.0,.35);
  kit.kneelFall(K,foe,.15,f,{keep:1.2})});
 const home=me.pos.clone();K.at(.2+dur+.6,()=>{if(me.o!==o0)return;const P=C.clone().addScaledVector(f,-2.2);me.o.rotation.y=Math.atan2(C.x-me.pos.x,C.z-me.pos.z);S3.tj.dash(K,me,me.pos.clone(),P,0,.3)});
 return 3.6};

// ---------- Naruto: Baryon Mode ----------
// a burst of orange-red chakra and he is changed; every blow he lands drains the calamity's life - orange threads
// stream off it with each hit and it visibly fades and withers; the last punch sends the husk tumbling away
FC.naruto=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),cr=camR(K);let o0=me.o;begin(K,me,foe,7);
 K.at(.05,()=>{o0=setForm(K,me,'naruto_baryon');K.flatRing(me.pos.clone().setY(.08),0xd8501a,2.2,.5,.55);K.aura(me,2.8,.45,0xd8501a,0xffb070)});
 const B=foe.pos.clone().setY(0);K.at(.3,()=>still(K,foe));
 const hits=[[.45,-1,{aR:-1.6,aRf:0,twist:-.5,lean:.2}],[.85,1,{aL:-1.6,aLf:0,twist:.5,lean:.2}],[1.25,0,{lR:-1.7,lL:.2,lean:-.1}],[1.65,-1,{aR:-1.5,aRf:0,aL:-1.5,aLf:0,lean:.3}]];
 hits.forEach(([t,s,p],i)=>{K.at(t-.12,()=>{if(me.o!==o0)return;const P=B.clone().addScaledVector(f,-1.0-Math.max(0,(foe.h||1.8)-1.8)*.6).addScaledVector(cr,s*.45);after(K,me,.3,.45,.3);S3.tj.dash(K,me,me.pos.clone(),P,0,.1);me.o.rotation.y=Math.atan2(B.x-P.x,B.z-P.z)});
  K.at(t,()=>{if(me.o!==o0)return;Object.assign(me.pose,p);K.impact(.1,1.8);const c=K.chest(foe);K.ring(c,0xffa050,1.2,.25,.5);kit.hold(K,foe,0,.25,{lean:-.2-i*.08,look:(i%2?.25:-.25),aR:.3,aRz:.4,aL:.3,aLz:-.4,crouch:.05*i});
   // the drain: threads of orange life pulled out of the body into Naruto
   for(let j=0;j<12;j++){const s=c.clone().add(K.V((Math.random()-.5)*.6,(Math.random()-.4)*.9,(Math.random()-.5)*.6));K.at(j*.025,()=>{const m=glowBox(K,.06,.06,.55,j%2?0xffa040:0xff6a20,0,0,0,.9);m.position.copy(s);K.add(m,(e2)=>{if(me.o!==o0)return false;const tg=K.chest(me),k=clamp01(e2.t/.45);m.position.lerpVectors(s,tg,ease(k));m.lookAt(tg);m.material.opacity=.9*(1-k*.6);return k<1})})}
   K.at(.15,()=>{for(const k of ['aR','aRf','aL','aLf','lR','lL','twist','lean'])delete me.pose[k]})})});
 tintBody(K,foe,0x8a8478,.5,1.5,.75);
 K.at(.5,()=>{const o=foe.o;K.add(K.group(),(e)=>{if(o)o.scale.setScalar(1-.08*clamp01(e.t/1.4));return e.t<1.4})});
 K.at(1.66,()=>{const p=foe.pos.clone().setY(0);pillar(K,p,1.4,10,0xff9a30,1.2,.38);dome(K,p,0xffb050,2.4,.8,.45);K.flatRing(p.clone().setY(.09),0xd8501a,6,.6,.5)});
 K.at(1.68,()=>{const a=foe.pos.clone(),to=a.clone().addScaledVector(f,2.7);flyLie(K,foe,0,.7,to,1.2,{spin:Math.PI*1.5,shake:.15})});
 return 3.2};

// ---------- Naruto vs Kaguya: Six Paths Chibaku Tensei ----------
// Sasuke arrives at Naruto's side; they touch Kaguya with the sealing marks of sun and moon and raise their hands
// together; she is pulled up off the ice and the ground itself tears loose and flies up to her, closing over her
// into a ball of rock that keeps rising out of sight - the holes it leaves stay in the ice
FC['naruto>kaguya']=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),cr=camR(K);let o0=me.o;begin(K,me,foe,8);
 const side=cr.clone().multiplyScalar(cr.dot(foe.pos.clone().sub(me.pos))>0?-1:1);
 const sp=me.pos.clone().addScaledVector(side,1.7).setY(0);let sa=null;
 K.at(.1,()=>{if(!S3.figs.sasuke)return;sa=S3.tj.spawn(K,'sasuke',sp,1);sa.full=1;sa.o.rotation.y=Math.atan2(foe.pos.x-sp.x,foe.pos.z-sp.z);sa.o.scale.setScalar(.01);K.add(K.group(),(e)=>{sa.o.scale.setScalar(Math.min(1,.01+e.t/.15));return e.t<.15});K.flatRing(sp.clone().setY(.06),0xb08aff,1,.3,.5);
  sa.pose={aL:-1.5,aLz:-.1,aLf:-.1};K.at(1.4,()=>{sa.pose={aL:-3.0,aLz:-.2,aR:-3.0,aRz:.2,look:-.4}});K.at(5.2,()=>{sa.pose={}})});
 swing(K,me,[[0,REST],[.3,{aR:-1.5,aRz:.1,aRf:-.1}],[1.4,{aR:-3.0,aRz:-.2,aL:-3.0,aLz:.2,look:-.4}],[5.0,{aR:-3.0,aL:-3.0,look:-.5}],[5.4,REST]],{hold:.2,rate:18});
 // the sun and moon marks open in front of their palms
 const mark=(get,col,t0)=>K.at(t0,()=>{const r=new K.T.Mesh(new K.T.RingGeometry(.12,.2,28),BM(K,col,.001));r.castShadow=false;K.add(r,(e)=>{const p=get();if(!p)return false;r.position.copy(p).addScaledVector(f,.12);r.lookAt(r.position.clone().add(f));r.material.opacity=.85*Math.min(1,e.t/.2)*(1-clamp01((e.t-.9)/.3));r.scale.setScalar(1+e.t*.6);return e.t<1.2})});
 mark(()=>K.hand(me,'aR'),0xffd060,.45);mark(()=>sa&&sa.b.aL?sa.b.aL.localToWorld(K.V(0,-.6,0)):null,0xc0b0ff,.45);
 // Kaguya is drawn up; the ground breaks loose round her and flies up to close her in
 const C=foe.pos.clone().setY(0),TOP=C.clone().setY(5.2);
 K.at(1.5,()=>{still(K,foe);kit.hold(K,foe,0,3.6,{aR:-.6,aRz:.7,aL:-.6,aLz:-.7,look:-.3,lean:-.1});kit.fly(K,foe,0,.9,k=>C.clone().lerp(TOP,ease(k)),{})});
  // pull wide and low: the moon-sized rock has to fit in the frame
 CINE.shot(K,1.6,.7,{yaw:.1,pitch:.2,z:2.8,at:()=>C.clone().setY(4.2),hold:3.4});
 const rocks=[];K.at(1.7,()=>{for(let i=0;i<40;i++){const a=Math.random()*6.28,r=2+Math.random()*6,from=C.clone().add(K.V(Math.cos(a)*r,0,Math.sin(a)*r));K.at(i*.03,()=>{const s=.6+Math.random()*.9;const m=K.box(s,s*.7,s*.9,i%3?0xb8c8d8:0x8a9aa8,from.x,0,from.z);m.rotation.set(Math.random(),Math.random(),0);if(i%2===0)K.scorch(from.clone().setY(.02),.3+s*.5,0x3a4a5c,.75,60);
  const dir=K.V(Math.random()-.5,Math.random()-.3,Math.random()-.5).normalize();rocks.push(m);K.add(m,(e)=>{const k=clamp01(e.t/.8),tgt=TOP.clone().addScaledVector(dir,2.4+.5*Math.sin(i));m.position.lerpVectors(from,tgt,ease(k));m.rotation.x+=.03;return !m.userData.gone})})}});
 const ball=K.ball(1,0x7a8a98,0,0,0,1);ball.castShadow=true;K.at(2.9,()=>{ball.position.copy(TOP);ball.scale.setScalar(.3);K.add(ball,(e)=>{const g=ease(clamp01(e.t/.4));ball.scale.setScalar(.3+3.0*g);if(e.t>.4)for(const r of rocks)r.userData.gone=1;if(e.t>.3&&foe.o)foe.o.visible=false;const up=e.t>.8?(e.t-.8)**2*3:0;ball.position.y=TOP.y+up;ball.rotation.y+=.01;return e.t<3.2})});
 K.at(3.3,()=>{K.impact(.12,2)});return 5.6};

// ---------- Edward: the stone cannon ----------
// a clap, both palms to the ground: a transmutation circle flares and the ground itself rises into a huge stone
// cannon, barrel already laid on the calamity; Ed lights it with a second touch and a ball of rock the size of a man
// fires point blank - the calamity is thrown back and the cannon sinks back into the ground
FC.edward=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),cr=camR(K);let o0=me.o;begin(K,me,foe,7);const E=S3.ed;
 swing(K,me,[[0,REST],[.2,{aR:-1.4,aRz:-.45,aRf:-.8,aL:-1.4,aLz:.45,aLf:-.8}],[.32,{aR:-1.45,aRz:-.15,aRf:-1.1,aL:-1.45,aLz:.15,aLf:-1.1},'in'],[.6,{aR:-.9,aRf:-.2,aL:-.9,aLf:-.2,crouch:.45,lean:.45,look:.2}],[1.5,{aR:-.9,aL:-.9,crouch:.45,lean:.45}],[1.8,{aR:-.3,aRz:.3,aL:-.3,crouch:.1,lean:0}],[2.15,{aR:-1.1,aRz:.2,aRf:-.3,lean:.2,crouch:.2}],[3.2,REST]],{hold:.2,rate:24});
 K.at(.32,()=>{K.impact(.04,.8);K.ring(K.chest(me).addScaledVector(f,.3),0x8ad0ff,.5,.2,.5)});
 const side=cr.clone().multiplyScalar(cr.dot(foe.pos.clone().sub(me.pos))>0?-1:1);
 const CP=me.pos.clone().addScaledVector(side,2.5).addScaledVector(f,.2).setY(0);
 K.at(.6,()=>{const c=E.tcircle(K,1.3);c.position.copy(me.pos).addScaledVector(f,.4).setY(.06);K.add(c,(e)=>{c.rotation.y+=.01;c.traverse(m=>{if(m.material)m.material.opacity=.95*(1-clamp01((e.t-1.2)/.4))});return e.t<1.6});K.lamp(0x8ad0ff,(e)=>e.t<1.6&&[c.position.clone().setY(.4),.6*(1-e.t/1.6)],.6)});
 // the cannon: carriage + barrel of the ground's own stone, built standing in the ground and raised out of it
 const can=K.group();const st=0x8a8478,st2=0x6e6a62;const base=K.box(1.1,.55,1.5,st,0,.275,0);can.add(base);for(const s of [-1,1])can.add(K.cyl(.38,.38,.12,st2,s*.6,.38,.15,14).rotateZ(Math.PI/2));
 const bar=K.group();bar.position.set(0,.8,0);const tube=K.cyl(.36,.42,2.2,st,0,0,1.0,16);tube.rotation.x=Math.PI/2;const muz=K.cyl(.46,.46,.2,st2,0,0,2.05,16);muz.rotation.x=Math.PI/2;const bore=K.cyl(.26,.26,.02,0x1a1612,0,0,2.16,16);bore.rotation.x=Math.PI/2;bar.add(tube,muz,bore);bar.rotation.x=-.12;can.add(bar);can.scale.setScalar(2.1);can.userData.h=2.9;
 can.rotation.y=Math.atan2(foe.pos.x-CP.x,foe.pos.z-CP.z);E.rise(K,can,CP,.7,.6,2.6,.5);
 K.at(2.15,()=>{still(K,foe);bar.updateMatrixWorld(true);const m0=bar.localToWorld(K.V(0,0,2.2));K.impact(.2,3);K.dust(m0,10,.45,0xc8c0b0);K.ring(m0,0xe8e0d0,1.2,.3,.5);K.add(K.group(),(e)=>{bar.position.z=-.25*Math.sin(clamp01(e.t/.4)*Math.PI);return e.t<.4});
  const shot=K.ball(.85,0x7a746a,0,0,0,1);shot.castShadow=true;const tg=K.chest(foe);K.add(shot,(e)=>{const k=clamp01(e.t/.16);shot.position.lerpVectors(m0,tg,k);shot.rotation.x+=.2;return k<1});
  K.at(.16,()=>{const a=foe.pos.clone(),to=a.clone().addScaledVector(K.V(tg.x-m0.x,0,tg.z-m0.z).normalize(),2.5);kit.chunks(K,tg,16,[0x7a746a,0x8a8478],5.5,.3);dome(K,tg.clone().setY(0),0xe8e0d0,2.2,.7,.4);flyLie(K,foe,0,.6,to,.8,{spin:Math.PI*1.3,shake:.16,land:p=>kit.cracks(K,p,6,1.6)})})});
 return 4.0};


// a torn furrow cut into the ground along dir: a narrow dark floor, both lips heaped with broken slabs that stay
// where they settle, small cracks running off the sides; it opens progressively over d seconds
function trench(K,A,dir,L,w,d,rock=[0x6a6058,0x5a5048,0x7a7064]){const kit=KIT(),sd=K.V(dir.z,0,-dir.x).normalize();const fl=K.box(w*.6,.012,1,0x1a1614,0,0,0);fl.castShadow=false;fl.rotation.y=Math.atan2(dir.x,dir.z);K.decal(fl);
 let laid=0;const N=Math.ceil(L/.32);K.add(K.group(),(e)=>{const k=clamp01(e.t/d);fl.scale.z=Math.max(.01,L*k);fl.position.copy(A).addScaledVector(dir,L*k/2).setY(.025);
  while(laid<N*k){const p=A.clone().addScaledVector(dir,laid*.32+.16);for(const s of [-1,1]){const z=.14+Math.random()*.16;const m=K.box(z*1.3,z*.55,z,rock[(laid+s+3)%rock.length],0,0,0);m.position.copy(p).addScaledVector(sd,s*(w*.36+Math.random()*.12)).setY(z*.22);m.rotation.set((Math.random()-.5)*.6,Math.random()*3,s*.35);K.decal(m)}
   if(laid%5===2)kit.cracks(K,p.clone().addScaledVector(sd,(laid%2?1:-1)*w*.45),3,.8);if(Math.random()<.6)K.dust(p,1,.3);laid++}return k<1})}

// make every material of a spawned body see-through (a spirit / vestige)
function ghostly(o,op,col){o.traverse(m=>{if(m.isMesh&&m.material&&!Array.isArray(m.material)){m.material=m.material.clone();m.material.transparent=true;m.material.opacity=op;m.material.depthWrite=false;if(col&&m.material.color)m.material.color.lerp(col,.35);m.castShadow=false}})}
const sideAway=(K,me,foe)=>{const cr=camR(K);return cr.dot(foe.pos.clone().sub(me.pos))>0?cr.clone().negate():cr};

// ---------- Frieren: a sky full of Zoltraak ----------
// she lifts the staff once and the sky over the calamity fills with magic circles, ring after ring of them, every one
// turned on it; they fire one after another, faster and faster, a rain of white beams; when it ends there is a
// scorched round crater and nothing standing in it
FC.frieren=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),cr=camR(K),FR=S3.fr;let o0=me.o;begin(K,me,foe,7);
 swing(K,me,[[0,REST],[.35,{aR:-2.3,aRz:-.1,aRf:-.4,look:-.25}],[3.2,{aR:-2.3,aRf:-.4,look:-.25}],[3.6,REST]],{hold:.2,rate:16});
 K.at(.3,()=>{still(K,foe);kit.brace(K,foe,.3,.4,{look:-.45,lean:-.1,aR:-1.2,aRz:-.4,aL:-1.2,aLz:.4,crouch:.1},2.4)});
 const C=foe.pos.clone().setY(0),circ=[];const N=18;
 for(let i=0;i<N;i++){const ring=i<6?0:i<12?1:2,a=(i%6)/6*6.28+ring*.5,R=[3.4,5.2,4.3][ring],H=[5.4,4.4,7.0][ring];const p=C.clone().add(K.V(Math.cos(a)*R,H,Math.sin(a)*R));
  K.at(.45+i*.06,()=>{const tg=K.chest(foe);const v=FR.vcircle(K,p,tg.clone().sub(p).normalize(),.85);v.traverse(m=>{if(m.isMesh)m.castShadow=false});v.scale.setScalar(.05);circ.push(v);K.add(v,(e)=>{v.scale.setScalar(Math.min(1,.05+e.t/.25));v.userData.spin(e.t);const k=e.t>3.0-i*.06?1-clamp01((e.t-(3.0-i*.06))/.3):1;v.userData.op(.9*k);return k>0})})}
 // the volley: each circle fires in turn, quicker as it goes on
 let t=1.7;for(let j=0;j<30;j++){const i=j%N;K.at(t,()=>{const v=circ[i];if(!v||!v.parent)return;const a=v.position.clone(),b=K.chest(foe).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.5,(Math.random()-.5)*.4));FR.beam(K,a,b,.15,0x9ad0ff,.26);K.impact(.03,.7);if(j%3===0)K.dust(foe.pos.clone(),2,.3)});t+=Math.max(.035,.11-j*.004)}
 K.lamp(0xbfe0ff,(e)=>e.t<4&&[C.clone().setY(1.5),e.t<1.6?0:e.t<t?.5:Math.max(0,.5-(e.t-t)*.6)],.7);
 K.at(t+.05,()=>{const p=C.clone();K.impact(.2,3);dome(K,p,0xdff2ff,3.2,1.2,.5);pillar(K,p,1.2,12,0xbfe0ff,1.1,.4);kit.crater(K,p,1.7,0x2a2a30,undefined,1.1,.25);liesDown(K,foe,0,f,{d:.35,dust:8})});
 return t+1.2};

// ---------- Deku: Black Whip, then United States of Smash ----------
// black tendrils lash out of his arm, take the calamity round the body and haul it high into the air; Deku goes up
// after it, and above him the faint shape of All Might pulls back the same fist; the blow drives the calamity straight
// down into the ground in a great shock of wind, and the crater swallows it
FC.deku=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),cr=camR(K);let o0=me.o;begin(K,me,foe,8);const DK=S3.dk;
 K.at(.05,()=>DK.cowl(K,me,0,3.6));
 swing(K,me,[[0,REST],[.2,{aR:-1.6,aRz:0,aRf:0,lean:.15}],[.75,{aR:-1.6,aRf:0}],[.95,{aR:-2.8,aRz:.2,aRf:-.3,lean:-.2,look:-.3}],[1.4,{aR:-2.9,look:-.4}],[1.9,{aR:.4,aRz:.2,aRf:-1.8,twist:-.6,lean:.1,look:-.3}],[2.45,{aR:.5,aRf:-1.9,twist:-.7}],[2.6,{aR:-.4,aRz:0,aRf:0,twist:.4,lean:.6,look:.4},'in'],[3.4,REST]],{hold:.3,rate:28});
 // the whips: several dark ribbons from the forearm to the calamity, rebuilt each frame so they follow both
 const W=K.group();const wcol=[0x101812,0x182a1c,0x0c140e];K.at(.25,()=>K.add(W,(e)=>{if(me.o!==o0)return false;W.clear();const a=K.hand(me,'aR'),b=K.chest(foe);const out=Math.min(1,e.t/.2);for(let i=0;i<4;i++){const pts=[];for(let j=0;j<=8;j++){const k=j/8*out;const p=a.clone().lerp(b,k);p.addScaledVector(cr,Math.sin(k*Math.PI*2+i*1.6+e.t*9)*.16*(1-k*.6));p.y+=Math.sin(k*Math.PI*3+i)*.12;pts.push(p)}for(let j=0;j<8;j++){const m=K.box(.05,.05,pts[j].distanceTo(pts[j+1])+.02,wcol[i%3]);m.castShadow=false;m.position.copy(pts[j]).lerp(pts[j+1],.5);m.lookAt(pts[j+1]);W.add(m)}}return e.t<1.25}));
 const C=foe.pos.clone().setY(0),UP=C.clone().setY(3.0);
 K.at(.5,()=>{still(K,foe);kit.hold(K,foe,0,1.8,{aR:-.2,aRz:.25,aL:-.2,aLz:-.25,lean:-.1,look:-.2,crouch:0})});
 K.at(.95,()=>kit.fly(K,foe,0,.6,k=>C.clone().lerp(UP,ease(k)),{}));
 // Deku leaps up above it
 const D0=me.pos.clone(),DT=C.clone().addScaledVector(f,-1.0).setY(4.1);
 K.at(1.4,()=>{if(me.o!==o0)return;me.hover=1;const a=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=e.t<.4?ease(e.t/.4):1;me.pos.lerpVectors(a,DT,k);if(e.t>1.2){const q=clamp01((e.t-1.2)/.35);me.pos.lerpVectors(DT,D0.clone().lerp(C,.3).setY(0),ease(q));if(q>=1){me.hover=0;me.pos.y=0;me.o.position.copy(me.pos);return false}}me.o.position.copy(me.pos);me.vel.set(0,0,0);return true})});
 // the vestige: All Might, faint and huge, behind Deku, pulling back the same punch
 K.at(1.65,()=>{if(!S3.figs.allmight)return;const p=DT.clone().addScaledVector(f,-2.0).setY(Math.max(0,DT.y-4.6));const n=S3.tj.spawn(K,'allmight',p,1);n.o.rotation.y=Math.atan2(C.x-p.x,C.z-p.z);n.o.scale.setScalar(3.0);ghostly(n.o,.0,new K.T.Color(0x9aff9a));n.full=1;n.pose={aR:.4,aRf:-1.9,twist:-.7,lean:.1};
  K.add(K.group(),(e)=>{const op=.38*Math.min(1,e.t/.3)*(1-clamp01((e.t-1.1)/.4));n.o.traverse(m=>{if(m.isMesh&&m.material)m.material.opacity=op});if(e.t>.8)n.pose={aR:-.4,aRf:0,twist:.4,lean:.6};if(e.t>=1.5){n.o.parent&&n.o.parent.remove(n.o);return false}return true})});
 K.at(2.62,()=>{K.impact(.3,4);const p=K.chest(foe);K.ring(p,0xeaf6ff,2.5,.4,.5);DK.windCone(K,p.clone().add(K.V(0,2,0)),K.V(0,-1,0),9,0xeaf6ff,6,.5,3.6);kit.fly(K,foe,0,.22,k=>UP.clone().lerp(C,k*k),{lie:1,land:pp=>{}})});
 K.at(2.86,()=>{const p=C.clone();K.impact(.3,4);kit.crater(K,p,2.6,0x2a241e,undefined,1.4,.4);kit.cracks(K,p,10,3.4);kit.chunks(K,p.clone().setY(.4),18,[0x6a6058,0x5a5048],6,.26);K.dust(p,18,.5);K.flatRing(p.clone().setY(.08),0xeaf6ff,6,.6,.5)});
 return 4.2};

// ---------- Ichigo: Vasto Lorde's cero ----------
// the mask closes over him and he is the Vasto Lorde - horns, white body, black-red reiatsu; between the horns a point of
// red light swells, black-cored, and the cero tears out across the ground at the calamity and bursts there
FC.ichigo=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me);let o0=setForm(K,me,'ichigo_vasto');begin(K,me,foe,6);
 K.at(.02,()=>{K.flatRing(me.pos.clone().setY(.06),0xb01a24,1.8,.45,.5);K.aura(me,2.4,.4,0x2a0a10,0xb01a24)});
 swing(K,me,[[0,REST],[.3,{lean:.25,look:.35,crouch:.15,aR:-.3,aRz:.4,aL:-.3,aLz:-.4}],[1.6,{lean:.3,look:.38,crouch:.18}],[1.75,{lean:-.05,look:.15,crouch:.1},'out'],[2.6,REST]],{hold:.2,rate:20});
 const cero=S3.fx.kiBall(K,.1,0xd01a2a,0x1a0408);const at=()=>K.head(me).addScaledVector(f,.6).add(K.V(0,.3,0));
 K.at(.35,()=>K.add(cero,(e)=>{if(me.o!==o0)return false;cero.position.copy(at());cero.scale.setScalar(1+7.5*ease(clamp01(e.t/1.3))+Math.sin(e.t*24)*.4);return e.t<1.4}));
 K.at(.4,()=>gather(K,at,1.2,0xd01a2a,1.2,5));
 K.at(1.75,()=>{still(K,foe);const a=at(),b=K.chest(foe);const bm=S3.fr.beam(K,a,b.clone().addScaledVector(b.clone().sub(a).normalize(),.6),.75,0xc01424,.8,0x1a0408);K.impact(.2,3);
  for(let i=1;i<5;i++)K.scorch(a.clone().lerp(b,i/5).setY(.02),.35+i*.08,0x2a1414,.6,60);
  K.at(.15,()=>{const p=foe.pos.clone().setY(0);dome(K,p,0xb01a24,2.6,1.1,.5);pillar(K,p,1.4,12,0xc01424,1.2,.4);kit.crater(K,p,1.6,0x1a0c0c,undefined,1,.25);kit.fireBlast(K,p,.8,{n:10,puffs:5,smoke:4});flyLie(K,foe,0,.6,p.clone().addScaledVector(f,2.4),1.0,{spin:Math.PI*1.2})})});
 K.lamp(0xd01a2a,(e)=>e.t<3.2&&[cero.parent?cero.position.clone():foe.pos.clone().setY(1),e.t<.4?0:e.t<1.9?.5:Math.max(0,.6-(e.t-1.9)*.5)],.6);
 return 3.4}
// Yhwach - the father of Quincy's ultimate (Storm-scale). He opens The Almighty: all round the arena, high in the air,
// giant eyes split open one after another, every one turned on the hero. The hero's last attack has already been seen:
// he steps aside and his shadow rises as a black tide three storeys high, eyes opening all over it, folds over them and
// sinks back into the floor; the sky's eyes close
FIN.yhwach=(K,me,foe)=>{const kit=KIT(),D=1.8;me.flags.hold=K.now()+D+8;foe.flags.fin=1;foe.flags.hold=K.now()+40;
 CINE.open(K,D+4.0,{dim:.5,tint:0x5a1a24});
 const C=me.pos.clone().lerp(foe.pos,.5).setY(0),E=[];
 for(let i=0;i<14;i++){const r=8+(i%3)*1.5,ey=K.group();const S=7+(i%4)*1.6;
  const w=K.ball(.17,0xf4f0ea,0,0,0,1);w.scale.set(1,.45,.3);const rm=K.ball(.185,0x050507,0,0,-.012,1);rm.scale.set(1,.52,.25);const ir=K.ball(.07,0xb01a24,0,0,.04,1);ir.scale.z=.4;const pu=K.ball(.032,0x0a0a0a,0,0,.058,1);pu.scale.z=.4;ey.add(rm,w,ir,pu);
  ey.traverse(m=>{if(m.isMesh){m.castShadow=false;m.receiveShadow=false}});const st=SS();const back=st?K.V(0,0,0).sub(st.camBase).setY(0).normalize():K.V(0,0,-1);
  const cr=K.V(-back.z,0,back.x);const P=C.clone().addScaledVector(back,r).addScaledVector(cr,(i-6.5)*2.3+((i*5)%3-1)*.6).add(K.V(0,3.2+((i*7)%5)*1.3,0));ey.position.copy(P);ey.userData={S,t0:.25+i*.09};E.push(ey)}
 K.at(0,()=>{for(const ey of E)K.add(ey,(e)=>{const st=SS();if(st&&st.cam)ey.quaternion.copy(st.cam.quaternion);const T=e.t-ey.userData.t0,op=T<0?0:T<.25?T/.25:e.t>D+3.3?Math.max(0,1-(e.t-D-3.3)/.3):1;ey.scale.set(ey.userData.S,ey.userData.S*Math.max(.04,op),ey.userData.S);ey.visible=op>0;return e.t<D+3.7})});
 K.at(.2,()=>{if(me.b.eyes2)me.b.eyes2.visible=true});
 K.lamp(0x8a1a2a,(e)=>e.t<D+4&&[C.clone().setY(3),e.t<.3?0:.5],2.4);
 K.at(D,()=>{yhwachTide(K,me,foe)});
 CINE.shot(K,0,.3,{yaw:.3,pitch:.3,z:.55,at:()=>me.pos.clone().setY(1.5),hold:.2});
 CINE.shot(K,.5,.7,{yaw:-.1,pitch:.12,z:2.6,at:()=>C.clone().setY(3.6),hold:.5});
 CINE.shot(K,D,.3,{yaw:-.25,pitch:.35,z:1.0,at:()=>foe.pos.clone().lerp(me.pos,.4).setY(1),hold:.6});
 CINE.shot(K,D+.8,.5,{yaw:.15,pitch:.4,z:2.0,at:()=>foe.pos.clone().setY(1.6),hold:2.2});
 return D+3.6};


// ---------- Ichigo vs Yhwach: the blood-chain form and the last Getsuga ----------
// his body goes dark, red lines like chains glowing at his neck, wrists and ankles, two long horns; the cleaver's edge
// burns red. He lifts it and brings it down: a Getsuga Tensho as tall as the sky, black with a red edge, splits the
// ground all the way to Yhwach and through him; the trench it cuts stays, smoking
FC['ichigo>yhwach']=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me);let o0=me.o;begin(K,me,foe,7);const I=S3.ich;
 // the form: dark body, red chain-lines, horns, red edge on the blade (added to this body only, gone with it)
 K.at(.1,()=>{if(me.o!==o0)return;tintBody(K,me,0x1a1418,0,.4,.85);const b=me.b;const red=0xe0202c;
  const band=(par,y,r)=>{if(!par)return;const t=new K.T.Mesh(new K.T.TorusGeometry(r,.014,4,16),K.BM(red,.95));t.rotation.x=Math.PI/2;t.position.y=y;t.castShadow=false;par.add(t);for(let i=0;i<3;i++){const l=glowBox(K,.014,.12,.014,red,0,0,0,.95);const a=i*2.1;l.position.set(Math.cos(a)*r,y-.07,Math.sin(a)*r);par.add(l)}};
  K.at(.4,()=>{band(b.aRf,-.3,.06);band(b.aLf,-.3,.06);band(b.head,-.02,.085);if(b.lL)band(b.lL,-.62,.07);if(b.lR)band(b.lR,-.62,.07);
   if(b.head)for(const s of [-1,1]){const h=K.cone(.035,.42,0xf0ece4,s*.12,.3,-.02,6);h.rotation.z=-s*.5;h.rotation.x=-.3;h.castShadow=false;b.head.add(h)}
   if(b.blade){const e=glowBox(K,.03,b.bladeLen||1.2,.03,red,0,-(b.bladeLen||1.2)/2,.04,.9);e.castShadow=false;b.blade.add(e)}});
  K.flatRing(me.pos.clone().setY(.06),red,2,.5,.5);K.aura(me,2.6,.45,0x1a0a0c,red)});
 swing(K,me,[[0,REST],[.6,{aR:-3.0,aRz:-.1,aRf:-.3,aL:-2.9,aLz:.2,aLf:-.5,look:-.2,lean:-.1}],[1.5,{aR:-3.05,aL:-2.95,look:-.25}],[1.7,{aR:-.7,aRz:0,aRf:-.1,aL:-.8,aLf:-.2,lean:.55,crouch:.3,look:.3},'in'],[2.8,{aR:-.7,aL:-.8,lean:.5,crouch:.3}],[3.4,REST]],{hold:.4,rate:24});
 K.at(.8,()=>gather(K,()=>K.hand(me,'aR').add(K.V(0,1,0)),.9,0xe0202c,.6,4));
 K.at(1.72,()=>{still(K,foe);const a=me.pos.clone().addScaledVector(f,.8).setY(4),b=foe.pos.clone().setY(4);const g=I.getsuga(K,a,b,{R:9,th:2.6,col:0x0c0a0e,rim:0xc0141e,dur:.55,over:3,grow:1.0,face:0,tilt:0});
  K.impact(.3,4.2);const A=me.pos.clone().addScaledVector(f,.6).setY(0),B=foe.pos.clone().addScaledVector(f,2.6).setY(0);
  trench(K,A,f,A.distanceTo(B)+3,2.2,.45,[0x8a8a90,0x6a6a72,0x9a9aa2]);
  K.at(.3,()=>{K.impact(.25,3);const p=K.chest(foe);for(let i=0;i<2;i++)K.ring(p,i?0xc0141e:0x2a0a10,2.4+i,.4,.45);kit.kneelFall(K,foe,.1,f,{keep:1.2})});
  K.at(.5,()=>K.add(K.group(),(e)=>{if(Math.random()<.4){const p=A.clone().lerp(B,Math.random());K.dust(p.setY(.05),1,.25,0x4a4048,.5)}return e.t<2.5}))});
 K.lamp(0xe0202c,(e)=>e.t<3.6&&[K.hand(me,'aR'),e.t<.4?0:e.t<1.8?.2:Math.max(0,.3-(e.t-1.8)*.3)],.6);
 return 3.8};

// ---------- Levi: the squad's thunder spear volley, then the nape ----------
// Mikasa and Hange land either side of him and fire their thunder spears; they stick in the calamity's chest and
// blow one after another in fire and black smoke; through the smoke Levi zips in on his wires and cuts across the nape
FC.levi=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),cr=camR(K);let o0=me.o;begin(K,me,foe,7);
 const aw=sideAway(K,me,foe);const allies=[];[['mikasa',1.5],['hange',-1.5]].forEach(([fig,s],i)=>{if(!S3.figs[fig])return;
  const P=me.pos.clone().addScaledVector(aw,1.7+i*1.5).addScaledVector(f,.2-.5*i).setY(0);K.at(.05+i*.15,()=>{const n=S3.tj.spawn(K,fig,P.clone().add(K.V(0,2.5,0)),1);n.o.rotation.y=Math.atan2(foe.pos.x-P.x,foe.pos.z-P.z);allies.push(n);K.add(K.group(),(e)=>{const k=clamp01(e.t/.35);n.o.position.copy(P).setY(2.5*(1-ease(k)));return k<1});n.pose={aR:-1.55,aRf:0,aL:-1.5,aLf:0};K.at(2.4,()=>{n.pose={}})})});
 // the spears: a finned bolt with a smoke trail, fired from each ally's wrist launcher, sticking in
 const spear=()=>{const g=K.group(K.cyl(.03,.03,.5,0x4a4e58,0,0,0,6),K.cone(.05,.14,0x8a8e98,0,.32,0,6));for(let i=0;i<3;i++){const fn=K.box(.008,.1,.07,0x6a6e78,0,-.2,0);fn.rotation.y=i*2.1;g.add(fn)}g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g};
 const stuck=[];[[.7,0],[.95,1],[1.2,0],[1.4,1]].forEach(([t,i],j)=>K.at(t,()=>{const n=allies[i];if(!n)return;const a=n.b.aR?n.b.aR.localToWorld(K.V(0,-.55,0)):n.o.position.clone().setY(1.2),b=K.chest(foe).add(K.V((j%2-.5)*.25,(j-1.5)*.12,0));const s=spear();s.position.copy(a);s.quaternion.setFromUnitVectors(K.V(0,1,0),b.clone().sub(a).normalize());
  K.add(s,(e)=>{const k=clamp01(e.t/.25);s.position.lerpVectors(a,b,k);if(k<1&&Math.random()<.8)K.dust(s.position.clone(),1,.15,0xd8d8d8,.6);if(k>=1&&!s.userData.in){s.userData.in=1;stuck.push(s);K.impact(.04,.8)}return !s.userData.boom})}));
 K.at(.6,()=>{still(K,foe);kit.brace(K,foe,0,.3,{aR:-1.1,aRz:-.4,aL:-1.1,aLz:.4,lean:-.1,crouch:.1,look:.1},2)});
 [1.75,1.95,2.15,2.3].forEach((t,j)=>K.at(t,()=>{const s=stuck[j];if(!s)return;s.userData.boom=1;const p=s.position.clone();K.impact(.14,2.2);kit.fireBlast(K,p,1.1,{n:10,puffs:6,smoke:7,air:1});if(j===3)dome(K,foe.pos.clone().setY(0),0xffb060,2.0,.7,.45);kit.hold(K,foe,0,.2,{lean:-.25-j*.05,look:-.3,aR:.3,aRz:.5,aL:.3,aLz:-.5})}));
 // Levi through the smoke: up over the shoulder and a spinning cut across the nape
 const top=foe.pos.clone().addScaledVector(f,.55).setY((foe.h||1.8)*.95);
 K.at(2.3,()=>{if(me.o!==o0)return;S3.lev.zip(K,me,top,0,.3,{h:.5,anchor:()=>K.head(foe).add(K.V(0,.4,0)),extra:.6})});
 swing(K,me,[[2.3,{}],[2.55,{aR:-2.6,aRz:.6,aRf:-.5,aL:-2.5,aLz:-.6,twist:.8,lean:.2}],[2.75,{aR:-.6,aRz:-.6,aL:-.6,aLz:.6,twist:-.9,lean:.4},'in'],[3.5,REST]].map(([t,p,x])=>[t-2.3,p,x]),{hold:.5,rate:30});
 K.at(2.75,()=>{K.impact(.18,2.6);const p=K.head(foe).addScaledVector(f,.2).add(K.V(0,-.2,0));slash(K,p,cr,0,0xeaf0ff,4.2,.35,.09);slash(K,p.add(K.V(0,.08,0)),cr,.15,0xeaf0ff,3.6,.35,.07);S3.lev.blood&&S3.lev.blood(K,p,6);kit.kneelFall(K,foe,.15,f.clone().negate(),{keep:1.2})});
 K.at(3.1,()=>{if(me.o!==o0)return;const P=foe.pos.clone().addScaledVector(f,-1.8).setY(0);S3.tj.dash(K,me,me.pos.clone(),P,0,.4);K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.pos.y=Math.max(0,me.pos.y*(1-e.t/.4));me.o.position.y=me.pos.y;return e.t<.4})});
 K.at(3.6,()=>{for(const n of allies){const P=n.o.position.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.5);n.o.position.copy(P).setY(3*k*k);n.o.position.addScaledVector(f,-2*k);if(k>=1){n.o.parent&&n.o.parent.remove(n.o)}return k<1})}});
 return 4.2};

// ---------- Saitama: one punch, at last ----------
// the calamity throws its strongest attack straight at him - it breaks over him and he walks out of it, cape singed,
// bored; he walks up close and throws one ordinary punch. The calamity is gone across the stage in a line, and the
// shockwave behind his fist rips a long scar through everything in front of him; Saitama looks at his fist, disappointed
FC.saitama=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),cr=camR(K);let o0=me.o;begin(K,me,foe,7);
 // the calamity's last attack: a big wash of its own colour over him (it's the attacker's energy, not his)
 const col={beerus:0xb47aff,meruem:0xd8ffd0,kaguya:0xe8f0ff,yhwach:0x1a0a10}[String(foe.fig).split('_')[0]]||0xffc060;
 K.at(.1,()=>{kit.hold(K,foe,0,.8,{aR:-1.6,aRz:0,aRf:0,lean:.25,twist:-.3})});
 K.at(.4,()=>{const a=K.chest(foe),b=K.chest(me);S3.fr.beam(K,a,b,.22,col,.7,0xffffff);K.impact(.18,2.4);dome(K,me.pos.clone(),col,1.6,1.1,.5);K.dust(me.pos.clone(),12,.4)});
 kit.hold(K,me,.4,.9,{look:-.05});
 // he walks out of it, scratching his head, and right up to the calamity
 const P=foe.pos.clone().addScaledVector(foe.pos.clone().sub(me.pos).setY(0).normalize(),-1.05-Math.max(0,(foe.h||1.8)-1.8)*.6).setY(0);
 K.at(1.4,()=>{if(me.o!==o0)return;const a=me.pos.clone(),d=Math.min(1.6,a.distanceTo(P)/1.8);S3.tj.legsWalk(K,me,0,d);S3.tj.dash(K,me,a,P,0,d);kit.hold(K,me,0,d,{aR:-2.6,aRz:-.4,aRf:-1.9,look:.05})});
 const t1=1.4+Math.min(1.6,me.pos.distanceTo(P)/1.8)+.1;
 swing(K,me,[[t1,{}],[t1+.15,{aR:-.6,aRz:.2,aRf:-1.6,twist:.4}],[t1+.3,{aR:-1.55,aRz:0,aRf:0,twist:-.3,lean:.1},'in'],[t1+1.3,{aR:-1.5,aRf:0}],[t1+1.7,{aR:-1.1,aRf:-1.4,look:.25}],[t1+2.6,{aR:-1.1,aRf:-1.4,look:.25}],[t1+3.0,REST]].map(([t,p,x])=>[t-t1,p,x]),{hold:.3,rate:28});
 K.at(t1,()=>{still(K,foe)});
 K.at(t1+.3,()=>{const a=foe.pos.clone().setY(0),b=a.clone().addScaledVector(f,5.2);K.impact(.32,4.2);for(let i=0;i<3;i++)K.at(i*.05,()=>K.ring(K.chest(foe).addScaledVector(f,-.4+i*.6),0xffffff,2.5+i*1.6,.4,.45));if(S3.dk&&S3.dk.windCone)S3.dk.windCone(K,K.chest(foe).addScaledVector(f,-.6),f,10,0xffffff,16,1.2,7);
  kit.fly(K,foe,0,.5,k=>{const p=a.clone().lerp(b,k);p.y=.6+(1-k)*.4;return p},{spin:Math.PI*.5,lie:1,land:pp=>{K.impact(.15,2);K.dust(pp,14,.45)}});
  // the scar: a widening torn strip all the way down the stage in front of him, debris thrown up off both lips
  const A=a.clone().addScaledVector(f,-.2);trench(K,A,f,11,3.0,.6);for(let i=0;i<20;i++)K.at(i*.05,()=>kit.chunks(K,A.clone().addScaledVector(f,i*.55).setY(.25),2,[0x6a6058,0x5a5048],4,.22))});
 return t1+3.1};

// ---------- Sung Jinwoo: the whole army rises ----------
// "Arise." The ground round the calamity goes black and his shadows stand up out of it in ranks - soldiers, knights,
// Igris and Beru in front; Beru goes in first, then the ranks close over the calamity in a dark tide; when they sink
// back into his shadow nothing is left standing
FC.jinwoo=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),cr=camR(K),JW=S3.jw;let o0=me.o;begin(K,me,foe,7);
 swing(K,me,[[0,REST],[.3,{aR:-1.6,aRz:-.3,aRf:-.4,look:.1}],[1.0,{aR:-1.65,aRz:-.45,aRf:-.3}],[1.3,{aR:.1,aRz:.2,aRf:-.3,look:.05}],[3.4,REST]],{hold:.2,rate:18});
 const C=foe.pos.clone().setY(0);K.at(.3,()=>{still(K,foe);kit.brace(K,foe,.4,.3,{aR:-1.0,aRz:-.4,aL:-1.0,aLz:.4,crouch:.15,lean:-.05,look:.2},2.2)});
 // the shadow floor spreads from his feet to under the calamity
 const fl=new K.T.Mesh(new K.T.CircleGeometry(1,40),BM(K,0x06060c,.001));fl.rotation.x=-Math.PI/2;fl.castShadow=false;const mid=me.pos.clone().lerp(C,.55).setY(.045);fl.position.copy(mid);
 K.at(.4,()=>K.add(fl,(e)=>{fl.scale.setScalar(.2+9*ease(clamp01(e.t/.6))*(e.t>3.4?1-clamp01((e.t-3.4)/.5):1));fl.material.opacity=.9*Math.min(1,e.t/.2);return e.t<3.9}));
 // the ranks: a ring of soldiers round the calamity, Igris and Beru nearest
 const ranks=[];const ring=[['igris',1.6,.35],['beru',1.7,-.6],['ssoldier',2.3,1.2],['ssoldier',2.4,-1.4],['ssoldier',2.2,2.3],['ssoldier',2.5,-2.4],['ssoldier',2.3,3.0],['ssoldier',3.4,.0],['ssoldier',3.5,.8],['ssoldier',3.4,-.8],['ssoldier',3.6,1.7],['ssoldier',3.5,-1.8],['ssoldier',3.6,2.6],['ssoldier',3.5,-2.7]];
 const back=Math.atan2(me.pos.x-C.x,me.pos.z-C.z);
 ring.forEach(([fig,r,da],i)=>{if(!S3.figs[fig])return;const a=back+da+Math.PI*.15;const p=C.clone().add(K.V(Math.sin(a)*r,0,Math.cos(a)*r));K.at(.7+i*.1,()=>{const n=JW.shadowAt(K,fig,p,C,3.0-i*.1,.6);ranks.push([n,p])})});
 // Beru goes first: a lunge and two claw rakes; then the rest close in
 K.at(1.6,()=>{const br=ranks.find(([n])=>n.fig==='beru');if(!br)return;const [n,p]=br;n.full=1;const q=C.clone().add(p.clone().sub(C).setLength(.95));K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.15));n.o.position.lerpVectors(p,q,k);return k<1});n.pose={aR:-2.4,aRz:.5,aL:-.4,lean:.3};K.at(.15,()=>{n.pose={aR:-.4,aRz:-.4,aL:-2.4,aLz:-.5,lean:.4,twist:-.5};K.impact(.12,2);slash(K,K.chest(foe),cr,.8,0xa070ff,1.2,.25,.06)});K.at(.35,()=>{n.pose={aR:-2.2,aL:-2.2,lean:.4,twist:.4};K.impact(.12,2);slash(K,K.chest(foe),cr,-.8,0xa070ff,1.2,.25,.06)})});
 K.at(2.1,()=>{for(const [n,p] of ranks){if(n.fig==='beru')continue;n.full=1;const q=C.clone().add(p.clone().sub(C).setLength(.9+(n.fig==='igris'?.2:.1)));K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=ease(clamp01(e.t/.25));n.o.position.lerpVectors(p,q,k);return k<1});n.pose={aR:-2.3,aRz:.2,aRf:-.3,lean:.35}}
  K.at(.25,()=>{for(const [n] of ranks)n.pose={aR:-.6,aRf:0,lean:.5,crouch:.1};K.impact(.2,3);K.dust(C,14,.4,0x2a2a3a);for(let i=0;i<4;i++)K.at(i*.08,()=>slash(K,K.chest(foe).add(K.V(0,(i-1.5)*.2,0)),cr,(i-1.5)*.7,0x8a6aff,1.3,.25,.05))});
  K.at(.3,()=>{dome(K,C,0x3a2a7a,2.4,.9,.45);pillar(K,C,1.3,12,0x7a5aff,1.0,.35)});K.at(.4,()=>liesDown(K,foe,0,f,{d:.35,dust:6}))});
 K.lamp(0x7a5aff,(e)=>e.t<4&&[C.clone().setY(1),e.t<.6?0:e.t<3.2?.35:Math.max(0,.35-(e.t-3.2)*.5)],.6);
 return 4.2};


// a chain of real links from a to b (each link a thin torus turned 90 degrees to the last)
function linkChain(K,a,b,col=0x8a8e98,r=.06){const g=K.group(),L=a.distanceTo(b),n=Math.max(2,Math.floor(L/(r*1.6)));const d=b.clone().sub(a).normalize();const q=new K.T.Quaternion().setFromUnitVectors(K.V(0,0,1),d);
 for(let i=0;i<n;i++){const t=new K.T.Mesh(new K.T.TorusGeometry(r,r*.28,4,8),K.M(col));t.scale.set(1,.6,1);t.castShadow=false;t.position.copy(a).addScaledVector(d,(i+.5)*L/n);t.quaternion.copy(q);t.rotateY(Math.PI/2);if(i%2)t.rotateZ(Math.PI/2);g.add(t)}return g}

// ---------- Ainz: Black Hole ----------
// a single word and a point of perfect black opens in the air beside the calamity; it drags at everything - dust,
// stones, the calamity's own feet off the ground - and swallows it whole, then shrinks to nothing; the ground under
// where it hung is torn up in a ring
FC.ainz=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),cr=camR(K);let o0=me.o;begin(K,me,foe,7);
 swing(K,me,[[0,REST],[.3,{aR:-1.7,aRz:.1,aRf:-.2,aL:.1,look:.05}],[2.6,{aR:-1.7,aRf:-.2}],[2.9,{aR:-1.2,aRz:.3,aRf:-1.2}],[3.6,REST]],{hold:.3,rate:16});
 const side=sideAway(K,me,foe).negate();const H=foe.pos.clone().addScaledVector(side,2.6).setY(3.4);
 const hole=new K.T.Mesh(new K.T.SphereGeometry(1,24,16),new K.T.MeshBasicMaterial({color:0x000000}));hole.castShadow=false;const rim=new K.T.Mesh(new K.T.TorusGeometry(1.08,.06,6,32),BM(K,0x6a3aa8,.001));rim.castShadow=false;
 const disk=new K.T.Mesh(new K.T.RingGeometry(1.1,2.2,40),BM(K,0x2a1440,.001));disk.castShadow=false;disk.material.side=K.T.DoubleSide;
 K.at(.5,()=>{hole.position.copy(H);rim.position.copy(H);disk.position.copy(H);K.add(hole,(e)=>{const g=ease(clamp01(e.t/.4)),s=e.t>2.3?1-ease(clamp01((e.t-2.3)/.3)):1;hole.scale.setScalar(Math.max(.01,2.2*g*s));const st=S3._st&&S3._st();if(st&&st.cam){rim.quaternion.copy(st.cam.quaternion);disk.quaternion.copy(st.cam.quaternion)}rim.scale.setScalar(Math.max(.01,2.2*g*s*(1+Math.sin(e.t*12)*.04)));rim.material.opacity=.8*g*s;disk.scale.setScalar(Math.max(.01,2.2*g*s));disk.material.opacity=.45*g*s;disk.rotation.z+=.05;return e.t<2.6});K.add(rim,(e)=>e.t<2.6);K.add(disk,(e)=>e.t<2.6)});
 // the pull: dust and stones off the ground streaming in and vanishing
 K.at(.8,()=>K.add(K.group(),(e)=>{if(Math.random()<.8){const a=Math.random()*6.28,r=2.5+Math.random()*5;const s=H.clone().setY(.1).add(K.V(Math.cos(a)*r,0,Math.sin(a)*r));const m=K.box(.12,.09,.12,Math.random()<.5?0x6a6058:0x8a8070,s.x,s.y,s.z);m.castShadow=false;K.add(m,(e2)=>{const k=clamp01(e2.t/.6);m.position.lerpVectors(s,H,k*k);m.scale.setScalar(1-k*.8);m.rotation.x+=.2;return k<1})}if(Math.random()<.4)K.dust(H.clone().setY(.05).add(K.V((Math.random()-.5)*3,0,(Math.random()-.5)*3)),1,.3);return e.t<1.9}));
 // the calamity: leans away fighting it, feet leave the ground, it is pulled in head first and gone
 K.at(.8,()=>{still(K,foe);kit.brace(K,foe,0,.3,{lean:.35,crouch:.2,aR:.4,aRz:-.3,aL:.4,aLz:.3,look:.3},1.0)});
 K.at(1.6,()=>{const a=foe.pos.clone();kit.fly(K,foe,0,.55,k=>{const p=a.clone().lerp(H,k*k);return p},{tick:(k)=>{if(foe.o){foe.o.scale.setScalar(Math.max(.02,1-k*k));foe.o.rotation.z=k*1.4}}})});
 K.at(2.18,()=>{if(foe.o)foe.o.visible=false;K.impact(.12,2)});
 K.at(2.9,()=>{const p=H.clone().setY(0);K.impact(.18,2.6);K.flatRing(p.clone().setY(.07),0x6a3aa8,2.6,.5,.5);dome(K,p,0x3a1a5a,2.4,.8,.45);kit.crater(K,p,1.5,0x201a24,undefined,1,.2)});
 K.lamp(0x6a3aa8,(e)=>e.t<3.4&&[H,e.t<.5?0:e.t<2.7?.35:0],.6);return 3.8};

// ---------- Denji: the true Chainsaw Man ----------
// Pochita's own form: black, saw teeth bared, chains running out of his arms. The chains whip round the calamity and
// he hauls it in off its feet, straight onto the saw in his head; he revs it through, blood everywhere, and drops it
FC.denji=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),cr=camR(K),DN=S3.dn;let o0=me.o;begin(K,me,foe,7);
 if(me.fig!=='csm'&&S3.figs.csm){K.setFig(me,'csm');o0=me.o}tintBody(K,me,0x141416,0,.3,.8);K.at(.05,()=>{K.flatRing(me.pos.clone().setY(.06),0x8a1414,1.6,.4,.5);K.aura(me,1.6,.4,0x101012,0x8a1414)});
 swing(K,me,[[0,REST],[.25,{aR:-1.6,aRz:.3,aRf:0,aL:-1.6,aLz:-.3,aLf:0,lean:.1}],[.9,{aR:-1.5,aL:-1.5}],[1.1,{aR:.3,aRf:-1.6,aL:.3,aLf:-1.6,lean:-.25,crouch:.2}],[1.55,{aR:.3,aL:.3,lean:-.2,crouch:.2}],[1.7,{aR:-.6,aL:-.6,lean:.55,crouch:.25,look:.3},'in'],[2.6,{aR:-.6,aL:-.6,lean:.5,crouch:.25}],[3.1,REST]],{hold:.3,rate:26});
 // the chains out to the calamity and round it (rebuilt each frame: they follow the hands and the body)
 const CH=K.group();K.at(.3,()=>K.add(CH,(e)=>{if(me.o!==o0)return false;CH.clear();const out=Math.min(1,e.t/.25);for(const arm of ['aR','aL']){const a=K.hand(me,arm),b=K.chest(foe).add(K.V(0,arm==='aR'?.1:-.15,0));CH.add(linkChain(K,a,a.clone().lerp(b,out),0x8a8e98,.05))}
  if(out>=1){const c=K.chest(foe);for(let i=0;i<2;i++){const y=c.y+(i?-.25:.1);const R=.32;for(let j=0;j<10;j++){const a1=j/10*6.28,a2=(j+1)/10*6.28;CH.add(linkChain(K,K.V(c.x+Math.cos(a1)*R,y,c.z+Math.sin(a1)*R),K.V(c.x+Math.cos(a2)*R,y,c.z+Math.sin(a2)*R),0x8a8e98,.045))}}}return e.t<1.45}));
 K.at(.55,()=>{still(K,foe);kit.hold(K,foe,0,1.2,{aR:.1,aRz:.15,aL:.1,aLz:-.15,lean:.2,look:.2})});
 // the haul: the calamity comes in off the ground onto the head saw
 const D=me.pos.clone().addScaledVector(f,1.1);K.at(1.15,()=>{const a=foe.pos.clone(),b=D.clone();kit.fly(K,foe,0,.5,k=>{const p=a.clone().lerp(b,ease(k));p.y=Math.sin(k*Math.PI)*.6+k*.15;return p},{})});
 K.at(1.7,()=>{K.impact(.22,3);const p=K.chest(foe);DN.bloodBurst(K,p,40);slash(K,p,cr,.9,0xd02020,4.5,.4,.1);K.at(.12,()=>slash(K,p,cr,-.9,0xd02020,4.5,.4,.1));for(let i=0;i<12;i++)K.at(i*.06,()=>{K.impact(.03,.6);DN.sawSparks&&DN.sawSparks(K,K.head(me).addScaledVector(f,.3))});kit.hold(K,foe,0,.8,{lean:-.6,look:-.5,aR:-.6,aRz:.9,aL:-.6,aLz:-.9})});
 K.at(2.6,()=>{CH.clear();const a=foe.pos.clone().setY(0);foe.pos.copy(a);liesDown(K,foe,0,f,{d:.4,dust:6});K.at(.4,()=>K.scorch(a.clone().addScaledVector(f,.5).setY(.02),.7,0x5a0a0a,.75,60))});
 return 3.4};

// ---------- Maomao: a cup of tea ----------
// she bows, kneels and pours; the calamity, amused, takes the cup and drinks. Maomao waits with her hands folded. Its
// lips go green, its knees shake, it clutches its throat and topples - she notes it down in her book
FC.maomao=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),MM=S3.mm;let o0=me.o;begin(K,me,foe,8);
 const P=foe.pos.clone().addScaledVector(foe.pos.clone().sub(me.pos).setY(0).normalize(),-1.35-Math.max(0,(foe.h||1.8)-1.8)*.5).setY(0);
 K.at(.1,()=>{if(me.o!==o0)return;const a=me.pos.clone(),d=Math.min(1.4,a.distanceTo(P)/1.6);S3.tj.legsWalk(K,me,0,d);S3.tj.dash(K,me,a,P,0,d)});
 K.at(.1,()=>{still(K,foe);kit.hold(K,foe,0,1.6,{look:.3,lean:.05})});
 swing(K,me,[[1.5,REST],[1.75,{lean:.35,look:.3}],[2.0,{crouch:.5,lean:.15,aR:-1.0,aRz:.1,aRf:-.6,aL:-1.0,aLz:-.1,aLf:-.8,look:.3}],[3.0,{crouch:.5,lean:.15,aR:-1.1,aRf:-.6,aL:-1.0,aLf:-.8}],[3.3,{crouch:.5,lean:.05,aR:-.1,aRz:.3,aRf:-1.5,aL:-.1,aLz:-.3,aLf:-1.5,look:.2}],[5.0,{crouch:.5,aR:-.1,aRf:-1.5,aL:-.1,aLf:-1.5}],[5.4,{aR:-.9,aRz:.1,aRf:-1.4,aL:-.9,aLz:-.2,aLf:-1.2,look:.35}],[6.6,REST]].map(([t,p,x])=>[t-1.5,p,x]),{hold:.4,rate:18});
 // the tea set on the ground between them, the cup goes up to the calamity's hand
 const pot=K.group(K.ball(.11,0xe8e4dc,0,.1,0,1),K.cyl(.03,.02,.1,0xe8e4dc,.12,.12,0,6));pot.children[1].rotation.z=-1;const cup=MM.bowl(K,0x9ab86a);cup.scale.setScalar(1.1);pot.scale.setScalar(1.8);
 K.at(2.0,()=>{const tp=me.pos.clone().addScaledVector(f,.45).setY(0);pot.position.copy(tp);K.add(pot,()=>true);cup.position.copy(tp.clone().addScaledVector(K.V(f.z,0,-f.x),.25)).setY(.04);K.add(cup,(e)=>{if(e.t>1.6&&e.t<3.2){const h=K.hand(foe,'aR');const s=clamp01((e.t-1.6)/.3);cup.position.lerp(h.clone().add(K.V(0,.04,0)),s);if(e.t>2.3){const k=clamp01((e.t-2.3)/.4);cup.rotation.x=-1.2*k}}if(e.t>=3.2&&!cup.userData.drop){cup.userData.drop=1;const a=cup.position.clone(),b=a.clone().addScaledVector(f,-.3).setY(.05);K.add(K.group(),(e2)=>{const k=clamp01(e2.t/.35);cup.position.lerpVectors(a,b,k);cup.position.y=a.y*(1-k*k)+.05*k;cup.rotation.z=k*1.6;return k<1})}return true})});
 K.at(3.4,()=>kit.hold(K,foe,0,1.4,{aR:-1.7,aRz:.1,aRf:-1.5,look:-.35,lean:-.05}));
 K.at(3.9,()=>kit.hold(K,foe,0,.5,{aR:-1.7,aRf:-1.6,look:-.45,lean:-.1}));
 // the poison: green rising from the throat, the colour draining toward green-grey, shaking knees, the clutch, the fall
 tintBody(K,foe,0x7a9a6a,4.7,1.2,.45);
 K.at(4.8,()=>{K.add(K.group(),(e)=>{if(Math.random()<.5)mote(K,K.head(foe).add(K.V((Math.random()-.5)*.3,-.1,(Math.random()-.5)*.3)),0x8acf6a,.9,.6,.04,.12);if(foe.o)foe.o.rotation.z=Math.sin(e.t*28)*.025*clamp01(e.t/.4);return e.t<1.4});kit.hold(K,foe,0,1.2,{aR:-2.3,aRz:-.3,aRf:-2.0,aL:-2.3,aLz:.3,aLf:-2.0,look:-.2,crouch:.2,lean:.15})});
 K.at(6.0,()=>kit.kneelFall(K,foe,0,f,{keep:1}));
 // the notebook comes out
 K.at(6.6,()=>{if(me.o!==o0)return;const bk=K.box(.16,.22,.03,0x8a6a4a,0,0,0);bk.castShadow=false;K.add(bk,(e)=>{if(me.o!==o0)return false;bk.position.copy(K.hand(me,'aL')).add(K.V(0,.05,0));bk.lookAt(K.head(me));bk.rotateX(-.6);return e.t<1.4})});
 return 7.6};

// ---------- Misaka: the whole storm ----------
// she flips one coin up and doesn't catch it; dark cloud gathers right over the calamity, crackling, and every bolt in
// it comes down at once into one blinding-white column on the calamity, branching as it goes; the floor under it is
// scorched in a star
FC.misaka=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),MS=S3.ms;let o0=me.o;begin(K,me,foe,6);
 swing(K,me,[[0,REST],[.25,{aR:-1.2,aRz:.1,aRf:-1.0}],[.45,{aR:-1.5,aRf:-1.3,look:-.2}],[1.0,{aR:-2.9,aRz:-.2,aRf:-.1,aL:-.2,aLz:.4,look:-.35}],[2.8,{aR:-2.9,look:-.4}],[3.2,REST]],{hold:.2,rate:22});
 K.at(.45,()=>{const c=MS.coin?MS.coin(K):K.cyl(.05,.05,.01,0xd8a838,0,0,0,10);const a=K.hand(me,'aR');c.position.copy(a);K.add(c,(e)=>{c.position.y=a.y+3.5*e.t-4.9*e.t*e.t;c.rotation.x+=.4;if(c.position.y<=.03){c.position.y=.03;c.rotation.x=Math.PI/2;return e.t<6}return true})});
 const C=foe.pos.clone().setY(0),SKY=C.clone().setY(7.5);
 const cl=K.group();for(let i=0;i<22;i++){const a=i/22*6.28,r=1.5+Math.random()*4;const m=new K.T.Mesh(new K.T.IcosahedronGeometry(1.2+Math.random()*.9,0),BM(K,i%3?0x3a3a4a:0x2a2a38,.001));m.castShadow=false;m.position.set(Math.cos(a)*r,(Math.random()-.5)*.5,Math.sin(a)*r);m.scale.y=.5;cl.add(m)}cl.position.copy(SKY);
 K.at(.8,()=>K.add(cl,(e)=>{const g=ease(clamp01(e.t/.6)),s=e.t>2.6?1-clamp01((e.t-2.6)/.5):1;cl.children.forEach(m=>m.material.opacity=.85*g*s);cl.rotation.y+=.01;if(e.t>.6&&e.t<1.9&&Math.random()<.3){const a=cl.position.clone().add(K.V((Math.random()-.5)*8,-.5,(Math.random()-.5)*8));MS.strike(K,a,a.clone().add(K.V((Math.random()-.5)*3,-1.5,(Math.random()-.5)*3)),0xbfe0ff,.06,.15,2)}return e.t<3.1}));
 K.at(1.0,()=>{still(K,foe);kit.brace(K,foe,0,.4,{look:-.45,aR:-1.0,aRz:-.4,aL:-1.0,aLz:.4,crouch:.1},1.6)});
 // the column: a fat bolt down the middle with branching forks round it, held for a moment
 K.at(2.1,()=>{K.impact(.3,4);for(let i=0;i<6;i++)K.at(i*.06,()=>{MS.strike(K,SKY.clone().add(K.V((Math.random()-.5)*1.5,0,(Math.random()-.5)*1.5)),K.chest(foe),i%2?0xbfe0ff:0xffffff,.16-i*.015,.3,3)});
  const col=new K.T.Mesh(new K.T.CylinderGeometry(1.4,1.9,12,20,1,true),BM(K,0xdff0ff,.001));col.castShadow=false;col.position.copy(C).setY(6);K.add(col,(e)=>{col.material.opacity=.55*(1-clamp01(e.t/.7));col.scale.set(1+e.t,1,1+e.t);return e.t<.7});
  kit.cracks(K,C,10,2.6,0x1a1a24);K.scorch(C.clone().setY(.02),2.6,0x14141c,.85,60);dome(K,C,0xdff0ff,2.6,.9,.5);kit.chunks(K,C.clone().setY(.3),10,[0x6a6a72,0x4a4a52],4.5,.2);tintBody(K,foe,0x2a2a2e,.0,.5,.6);K.at(.3,()=>liesDown(K,foe,0,f,{d:.35,dust:6}))});
 K.lamp(0xbfe0ff,(e)=>e.t<3.2&&[C.clone().setY(2),e.t<2.1?(e.t>1.4?.25:0):Math.max(0,.9-(e.t-2.1)*1.1)],.9);return 3.6};

// ---------- Ryuko: Kisaragi's double cut ----------
// in Senketsu Kisaragi, both Scissor Blades out, she crosses the field in a single dash and cuts an X straight through
// the calamity; she stops far behind it, and only then does it come apart - every stitch of its clothes bursts off it
// and it drops
FC.ryuko=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),cr=camR(K),RY=S3.ry;let o0=me.o;begin(K,me,foe,7);
 if(S3.figs.ryuko_kisaragi&&me.fig!=='ryuko_kisaragi'){RY.ribbons(K,me);K.setFig(me,'ryuko_kisaragi');o0=me.o}
 K.at(.05,()=>{K.flatRing(me.pos.clone().setY(.06),0xd8303a,1.6,.4,.5);K.aura(me,1.4,.4,0xd8303a,0xffd0d8)});
 const A=me.pos.clone(),B=foe.pos.clone().addScaledVector(f,2.6+Math.max(0,(foe.h||1.8)-1.8)).setY(0);
 swing(K,me,[[0,REST],[.4,{aR:-1.0,aRz:.9,aRf:-.4,aL:-1.0,aLz:-.9,aLf:-.4,crouch:.25,lean:.3}],[.85,{aR:-1.1,aRz:.95,aL:-1.1,aLz:-.95,crouch:.3,lean:.35}],[.95,{aR:-1.2,aRz:-.8,aRf:-.1,aL:-1.2,aLz:.8,aLf:-.1,crouch:.2,lean:.4},'in'],[1.6,{aR:-1.0,aRz:-.8,aL:-1.0,aLz:.8,crouch:.15,lean:.2}],[2.6,REST]],{hold:.3,rate:30});
 K.at(.85,()=>{if(me.o!==o0)return;for(let i=0;i<3;i++)K.at(i*.04,()=>after(K,me,.35,.5,.3));S3.tj.dash(K,me,A,B,0,.16)});
 K.at(.3,()=>{still(K,foe)});
 K.at(.93,()=>{K.impact(.16,2.4);const p=K.chest(foe);slash(K,p,cr,.75,0xff4050,5.5,.4,.12);slash(K,p,cr,-.75,0xff4050,5.5,.4,.12);K.ring(p,0xffd0d8,1.4,.3,.45)});
 // she has stopped; a beat; then it all goes
 K.at(1.6,()=>{if(me.o!==o0)return;const r0=me.o.rotation.y,r1=Math.atan2(foe.pos.x-me.pos.x,foe.pos.z-me.pos.z);K.add(K.group(),(e)=>{me.o.rotation.y=r0+(((r1-r0+Math.PI*3)%(Math.PI*2))-Math.PI)*ease(clamp01(e.t/.4));return e.t<.4})});
 K.at(2.05,()=>{K.impact(.12,1.8);const p=K.chest(foe);for(let i=0;i<2;i++)K.at(i*.08,()=>slash(K,p,cr,i?-.75:.75,0xffffff,7.5,.3,.1));dome(K,foe.pos.clone().setY(0),0xff6070,2.2,.7,.4);try{kit.clothesBurst(K,foe)}catch(e){}S3.dn&&S3.dn.bloodBurst&&S3.dn.bloodBurst(K,p,8);K.at(.35,()=>kit.kneelFall(K,foe,0,f.clone().negate(),{keep:1}))});
 return 3.6};

// ---------- Jotaro: Star Platinum, inside stopped time ----------
// "Star Platinum: The World." Colour drains out of everything and nothing moves but him; Star Platinum steps out and
// pours punch after punch into the calamity, which doesn't so much as twitch - then time starts again and every one
// of those blows lands in the same instant
FC.jotaro=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),J=S3.jj;let o0=me.o;begin(K,me,foe,8);
 swing(K,me,[[0,REST],[.2,{aR:-.3,aRz:.2,aRf:-2.2,look:.15}],[.6,{aR:-.3,aRf:-2.2}],[.8,{aR:-1.6,aRz:0,aRf:0,look:0}],[3.6,{aR:-1.6,aRf:0}],[3.9,REST]],{hold:.2,rate:22});
 if(J.timeStop)J.timeStop(K,me,foe,.6,2.6,{col:0xa098c8});
 K.at(.6,()=>{still(K,foe);kit.hold(K,foe,0,2.8,{...foe.pose})});
 let sp=null;K.at(.9,()=>{if(!S3.figs.starplat)return;sp=J.standOut(K,me,'starplat',foe,{fwd:1.0,side:.2,d:.3});if(J.rush)J.rush(K,sp,foe,.35,1.8,{n:14,rate:12,reach:1.9})});
 // the frozen blows: a mark left on the body at each one, nothing else; then everything lands together
 const marks=[];K.at(1.25,()=>K.add(K.group(),(e)=>{if(Math.random()<.5){const m=K.glow(.05,0xd8c8ff,.7);m.position.copy(K.chest(foe).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.6,(Math.random()-.5)*.3)));marks.push(m);K.add(m,()=>!m.userData.gone)}return e.t<1.7}));
 K.at(3.0,()=>{if(sp&&J.standIn)J.standIn(K,sp,me,0,.3)});
 K.at(3.3,()=>{for(const m of marks)m.userData.gone=1;K.impact(.34,4.4);const p=K.chest(foe);for(let i=0;i<7;i++)K.at(i*.04,()=>K.ring(p,i%2?0xd8c8ff:0xffffff,2.4+i*1.1,.4,.45));dome(K,foe.pos.clone().setY(0),0xd8c8ff,2.2,.7,.45);
  const a=foe.pos.clone(),to=a.clone().addScaledVector(f,5.5);K.at(.25,()=>trench(K,a.clone().addScaledVector(f,1.2).setY(0),f,4.2,1.6,.5));flyLie(K,foe,0,.6,to,1.8,{spin:Math.PI*1.6,shake:.18,land:pp=>{kit.crater(K,pp,1.2,0x2a2420,undefined,1,.2);kit.cracks(K,pp,7,1.8);kit.chunks(K,pp.clone().setY(.2),8,[0x6a6058,0x5a5048],3,.18)}})});
 return 4.4};

// ---------- Andy: the head bullet ----------
// Andy tears off his own head and Fuuko's unluck charges it; he pitches it like a fastball - a burning red comet that
// punches right through the calamity, which is thrown flat; his body catches the head on the rebound and screws it back
FC.andy=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),U=S3.uu;let o0=me.o;begin(K,me,foe,7);
 swing(K,me,[[0,REST],[.3,{aR:-2.9,aRz:-.2,aRf:-.6,aL:-2.9,aLz:.2,aLf:-.6}],[.6,{aR:-2.9,aRf:-.5}],[.9,{aR:-.4,aRz:.4,aRf:-1.0,twist:.7,lean:-.1,lL:-.5}],[1.25,{aR:-.6,aRz:.5,aRf:-.9,twist:.9,lean:-.15,lL:-.7}],[1.42,{aR:-1.8,aRz:-.2,aRf:0,twist:-.6,lean:.4,lL:.2,lR:-.3},'in'],[2.4,{aR:-1.2,twist:-.2,lean:.15}],[3.2,REST]],{hold:.3,rate:28});
 const hb=U.headBullet?U.headBullet(K):K.ball(.15,0xf2d2b8,0,0,0,1);
 K.at(.5,()=>{if(me.o!==o0)return;if(me.b.head)me.b.head.visible=false;S3.dn&&S3.dn.bloodBurst&&S3.dn.bloodBurst(K,K.head(me),6);K.add(hb,(e)=>{if(hb.userData.go)return !hb.userData.done;if(me.o!==o0)return false;hb.position.copy(K.hand(me,'aR')).add(K.V(0,.12,0));hb.rotation.y+=.05;return true})});
 K.at(.7,()=>K.add(K.group(),(e)=>{if(Math.random()<.5)mote(K,hb.position.clone().add(K.V((Math.random()-.5)*.3,0,(Math.random()-.5)*.3)),0xd8203a,.6,.8,.04,.12);return e.t<.75}));
 K.at(1.42,()=>{still(K,foe);hb.userData.go=1;const a=hb.position.clone(),b=K.chest(foe),c=b.clone().addScaledVector(b.clone().sub(a).setY(0).normalize(),3.5).setY(1.2);
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);hb.position.lerpVectors(a,c,k);hb.rotation.x+=.5;hb.scale.setScalar(1+k*1.5);if(Math.random()<.9)kit.fireBlast?mote(K,hb.position.clone(),0xff6a20,.4,.2,.08,.2):0;if(k>=1){hb.userData.done=1;hb.parent&&hb.parent.remove(hb);return false}return true});
  K.at(.13,()=>{K.impact(.3,4);const p=K.chest(foe);K.ring(p,0xd8203a,2,.35,.5);dome(K,foe.pos.clone(),0xff5a20,2.4,.9,.5);pillar(K,foe.pos.clone().setY(0),1.3,11,0xff6a2a,1.1,.38);kit.fireBlast(K,p,1.2,{n:12,puffs:6,smoke:6,air:1});kit.crater(K,foe.pos.clone().setY(0),1.4,0x1e1610,undefined,1,.25);S3.dn&&S3.dn.bloodBurst&&S3.dn.bloodBurst(K,p,10);flyLie(K,foe,0,.5,foe.pos.clone().addScaledVector(f,2.2),.6,{spin:Math.PI*1.3,shake:.2})})});
 // the head grows back (his regeneration), and he rolls his neck
 K.at(2.3,()=>{if(me.o!==o0||!me.b.head)return;const h=me.b.head;h.visible=true;h.scale.setScalar(.05);K.add(K.group(),(e)=>{h.scale.setScalar(.05+.95*ease(clamp01(e.t/.4)));return e.t<.4});S3.sai&&S3.sai.healGlow&&S3.sai.healGlow(K,me,.6)});
 return 3.6};

// ---------- Shinra: the Devil's footprints, all the way round ----------
// Shinra kicks off on his feet-flames and goes round the calamity faster and faster, each push leaving a burning pair
// of footprints in a ring; at the top of a last leap he turns over and drives both feet down on it in a pillar of
// fire, and the ring of footprints flares up with it
FC.shinra=(K,me,foe)=>{const kit=KIT(),f=fwd(K,me),SH=S3.shn;let o0=me.o;begin(K,me,foe,7);
 const C=foe.pos.clone().setY(0),R=1.7+Math.max(0,(foe.h||1.8)-1.8),a0=Math.atan2(me.pos.x-C.x,me.pos.z-C.z);
 K.at(.1,()=>{still(K,foe);kit.brace(K,foe,0,.3,{aR:-1.0,aRz:-.4,aL:-1.0,aLz:.4,crouch:.1,look:.1},1.6)});
 if(SH.feet)SH.feet(K,me,.1,2.0);
 const dur=1.4;K.at(.2,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/dur);const a=a0+k*k*6.28*1.25;const p=C.clone().add(K.V(Math.sin(a)*R,0,Math.cos(a)*R));const q=me.pos.clone();me.pos.copy(p);me.o.position.copy(p);me.o.rotation.y=Math.atan2(p.x-q.x,p.z-q.z)||me.o.rotation.y;if(Math.random()<.25)after(K,me,.25,.35,.35);
  if(Math.floor(e.t*7)!==Math.floor((e.t-.016)*7)&&SH.prints)SH.prints(K,p.clone(),K.V(p.x-q.x,0,p.z-q.z).normalize());return k<1}));
 swing(K,me,[[0,REST],[.2,{lean:.35,crouch:.2,aR:.4,aRz:.3,aL:.4,aLz:-.3}],[1.6,{lean:.35,crouch:.2}],[1.75,{lean:-.2,crouch:.3,aR:-2.6,aL:-2.6}],[2.15,{lean:.2,crouch:0,aR:-2.9,aL:-2.9,lL:-.3,lR:-.3}],[2.5,{lean:.1,crouch:.3,aR:-.4,aL:-.4,lL:.2,lR:.2},'in'],[3.4,REST]],{hold:.3,rate:24});
 // the last leap and the stomp
 const TOP=C.clone().setY(7.2);K.at(1.65,()=>{if(me.o!==o0)return;me.hover=1;const a=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.45);me.pos.lerpVectors(a,TOP,ease(k));if(e.t>.6){const q=clamp01((e.t-.6)/.22);me.pos.lerpVectors(TOP,C.clone().setY((foe.h||1.8)*.7),q*q)}me.o.position.copy(me.pos);me.vel.set(0,0,0);return e.t<.82})});
 K.at(2.47,()=>{K.impact(.3,4);const p=C.clone();SH.blast&&SH.blast(K,p.clone().setY(.3),3.6);kit.fireBlast(K,p,1.5,{n:14,puffs:7,smoke:7});pillar(K,p,1.3,12,0xff8a2a,1.1,.4);kit.crater(K,p,1.6,0x1e1610,undefined,1,.25);SH.fireRing&&SH.fireRing(K,p.clone().setY(.05),R,{n:18,s:.6});SH.fireRing&&K.at(.12,()=>SH.fireRing(K,p.clone().setY(.05),R*2.4,{n:30,s:.9}));liesDown(K,foe,0,f,{d:.25,dust:8});
  K.at(.15,()=>{if(me.o!==o0)return;const a=me.pos.clone(),b=C.clone().addScaledVector(f,-1.4).setY(0);K.add(K.group(),(e)=>{const k=clamp01(e.t/.35);me.pos.lerpVectors(a,b,k);me.pos.y=a.y*(1-k)+Math.sin(k*Math.PI)*.6;me.o.position.copy(me.pos);if(k>=1){me.hover=0;me.pos.y=0}return k<1})})});
 K.lamp(0xff8a2a,(e)=>e.t<3.6&&[C.clone().setY(1),e.t<.2?0:e.t<2.4?.3:Math.max(0,.8-(e.t-2.4)*.7)],.7);return 3.8};


// ---------- every hero calamity finisher plays as a Storm-style cutscene ----------
// bars + dimmed world for its whole length; the camera opens close on the hero, settles on a two-shot that tracks both,
// and the moment the finisher lands its biggest blow it drops into slow motion and cuts to a huge wide shot of the blast
// before closing back in on the aftermath. Blast sizes are scaled up by CALBIG while it plays.
const STORM_TINT={goku:0x6a9ad8,'goku>beerus':0xa83a3a,vegeta:0x5a8ad8,'vegeta>beerus':0xd8b040,gojo:0x5a3a9a,luffy:0xd8d0c0,tanjiro:0xd85a2a,naruto:0xd86a2a,'naruto>kaguya':0x8a7ab8,
 edward:0x3a8ad8,frieren:0x8ab8d8,deku:0x3ad86a,ichigo:0x8a1a2a,'ichigo>yhwach':0x8a1a2a,levi:0x6a6a5a,saitama:0xd8c8a0,jinwoo:0x4a2a8a,ainz:0x3a1a5a,denji:0xb83a2a,maomao:null,misaka:0x3a7ad8,ryuko:0xb82a3a,jotaro:0x5a3a8a,andy:0x8a3a2a,shinra:0xd86a1a};
for(const key of Object.keys(FC)){const fn=FC[key];if(fn.storm)continue;const calm=key==='maomao';
 const W=(K,me,foe)=>{const s=SS();CALBIG.on=1;const oImp=K.impact,oRing=K.ring,oFlat=K.flatRing;let big=0,done=0;const t0=s?s.t:0;
  K.ring=(p,c,r,...a)=>oRing(p,c,r*(CALBIG.on?1.35:1),...a);K.flatRing=(p,c,r,...a)=>oFlat(p,c,r*(CALBIG.on?1.5:1),...a);
  K.impact=(d,amp=1)=>{oImp(d,amp*(CALBIG.on?1.25:1));const now=s?s.t-t0:0;if(!calm&&!big&&amp>=2.4&&now>.5){big=1;const P=foe.pos.clone();
    CINE.slow(K,0,.85,.33);CINE.shot(K,0,.35,{yaw:.18,pitch:.62,z:2.9,at:P.clone().setY(1.2),hold:1.1});CINE.shot(K,1.5,.6,{yaw:-.22,pitch:.42,z:1.1,at:()=>foe.pos.clone().lerp(me.pos,.35).setY(1),hold:9})}};
  let ret=3.5;try{ret=fn(K,me,foe)||3.5}catch(e){console.warn('calamity finisher',key,e)}
  CINE.open(K,ret+.3,{dim:calm?.25:.45,tint:STORM_TINT[key]});
  CINE.shot(K,0,.25,{yaw:-.28,pitch:.3,z:.5,at:()=>me.pos.clone().setY(1.25),hold:.35});
  CINE.shot(K,.6,.6,{yaw:.18,pitch:.36,z:calm?.85:1.0,at:()=>me.pos.clone().lerp(foe.pos,.5).setY(1.2),hold:9});
  K.at(ret+.4,()=>{if(done)return;done=1;K.impact=oImp;K.ring=oRing;K.flatRing=oFlat;CALBIG.on=0});
  K.at(.001,()=>{});return ret+.3};
 W.storm=1;FC[key]=W}
S3.cal={roundHead,roundLimbs,cap2,ballTail,tailIdle,beerusBuild,whisBuild,meruemBuild,pitouBuild,blytheBuild,kaguyaBuild,yhwachBuild};
S3.calFigs={beerus:1,meruem:1,kaguya:1,yhwach:1};
S3.groundFor=Object.assign(S3.groundFor||{},{'Beerus':'beerusplanet','Meruem':'gorteau','Kaguya Ōtsutsuki':'kaguyaice','Yhwach':'wahrwelt'});
})();
