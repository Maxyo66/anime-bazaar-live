// Tanjiro Kamado on the pixel stage: his figure, the friends who come in for their cards (Nezuko, Zenitsu, Inosuke,
// Giyu, Rengoku, Kanao, his Kasugai crow), Urokodaki's fox mask, and one staged move per card. Every move is its own
// animation.
// Look (kimetsu-no-yaiba.fandom.com appearance notes): ruffled black hair with burgundy tips combed back off his
// forehead, dark red eyes, the scar on the top left of his forehead (it becomes his Demon Slayer Mark), hanafuda
// earrings (white with a red sun), checkered black-and-sea-foam-green haori over the dark Corps gakuran with a white
// belt, baggy pants into white tabi, zori with red straps, white bands wrapped round his calves, Nezuko's wooden box
// on his back, a BLACK Nichirin blade with a black wagon-wheel guard (crimson while the Mark or Nezuko's blood is on it).
// Water Breathing is drawn as real water (deep blue body, lighter shallows, white foam crests and spray, in the anime's
// ukiyo-e style), Hinokami Kagura as one continuous flame. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx)return;const F=S3.figs,MV=S3.moves,human=S3.human;
const {side,summon,legs,friend,ghost,spike,ADD,lerp,clamp01,ease}=S3.fx;
const SKIN=0xf2c9a0,UNI=0x1d1d26,UNID=0x121218,WHITE=0xeeeeea,HAIR=0x24100f,HAIRT=0x7a1e22,GRN=0x2f9a82,BLK=0x16161a,
 BLADE=0x1a1a22,EDGE=0xd8dde8,WOOD=0xb08458,WOODD=0x7a5634,WATER=0x1d5fc0,WATER2=0x4aa0ec,FOAM=0xf4fbff;
const fxBox=(K,w,h,d,c,o=1)=>{const m=K.box(w,h,d,c);m.material=K.BM(c,o);m.castShadow=false;return m};
const hex=c=>'#'+c.toString(16).padStart(6,'0');
// patterned cloth (Tanjiro's checks, Giyu's tortoiseshell, Zenitsu's triangles, Nezuko's hemp-leaf): a tiny canvas
// texture with nearest-neighbour pixels, shared per pattern
const PAT={};function patMat(K,key,draw,n=8){if(PAT[key])return PAT[key];const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');draw(g,n);
 const t=new K.T.CanvasTexture(c);t.magFilter=K.T.NearestFilter;t.minFilter=K.T.NearestMipmapLinearFilter;t.wrapS=t.wrapT=K.T.RepeatWrapping;const m=K.M(0xffffff).clone();m.map=t;m.userData.tile=PATTILE[key]||.4;return PAT[key]=m}
// one repeat of each pattern in metres: the checks stay the same size on every panel (a fixed 0-1 UV per face made the
// thin panels' checks tiny, so they shimmered as he moved)
const PATTILE={tanjiro:.44};
const checks=(a,b)=>(g,n)=>{for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.fillStyle=hex((i+j)%2?b:a);g.fillRect(i,j,1,1)}};
function pbox(K,mat,w,h,d,x=0,y=0,z=0){const G=new K.T.BoxGeometry(w,h,d),uv=G.attributes.uv,T=mat.userData.tile||.4;
 // faces in order +x,-x,+y,-y,+z,-z (4 vertices each): scale each face's UVs to its size in metres
 const sz=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let v=0;v<4;v++){const i=f*4+v;uv.setXY(i,uv.getX(i)*sz[f][0]/T,uv.getY(i)*sz[f][1]/T)}uv.needsUpdate=true;
 const m=new K.T.Mesh(G,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m}
const chk=K=>patMat(K,'tanjiro',checks(BLK,GRN),8);

// legs with knees (pose keys lLk/lRk) and arms with elbows (aLf/aRf), shared by the Corps members
function corpsLimbs(K,b,o){const H=o.legH;b.legH=H;for(const [l,k] of [[b.lL,'lLk'],[b.lR,'lRk']]){l.clear();l.add(K.box(o.lw+.05,H/2+.03,o.ld+.05,o.pants,0,-H/4,0));
  const sh=K.group();sh.position.y=-H/2;sh.add(K.box(o.lw+.03,H*.14,o.ld+.03,o.pants,0,-H*.06,0),K.box(o.lw,H*.36,o.ld,o.wrap||WHITE,0,-H*.3,0));
  if(o.wrap!==o.pants)for(let i=0;i<3;i++)sh.add(K.box(o.lw+.02,.022,o.ld+.02,o.wrapLine||0xcfcfc6,0,-H*.18-i*.09,0));
  const ft=K.group();ft.position.y=-H/2;ft.add(K.box(o.lw+.01,.06,o.ld+.09,o.tabi||WHITE,0,0,.04),K.box(o.lw+.03,.025,o.ld+.12,0x8a6a42,0,-.04,.045),K.box(.03,.035,.05,o.strap||0xc8282e,0,.035,.1));
  sh.add(ft);l.add(sh);b[k]=sh;b[k.replace('k','ft')]=ft}
 for(const [a,k] of [[b.aL,'aLf'],[b.aR,'aRf']]){a.clear();a.add(o.sleeve?o.sleeve(K,.3):K.box(.15,.3,.16,o.arm||UNI,0,-.15,0));const fo=K.group();fo.position.y=-.29;
  fo.add(K.box(.12,.26,.13,o.cuff||UNI,0,-.13,0),K.box(.115,.12,.125,o.skin||SKIN,0,-.32,0));if(o.sleeve){const fl=o.sleeve(K,.24);fl.position.set(0,-.02,-.015);fl.rotation.x=.12;fo.add(fl)}
  fo.userData.len=.36;a.add(fo);b[k]=fo}}

// the Nichirin blade, held at the fist: a grip pivot (pose keys sw = tilt forward/back, swz = sideways) with the hilt
// running through the fist, the guard and the blade beyond it
function nichirin(K,o={}){const g=K.group();g.position.y=-.38;const s=K.group();g.add(s);
 s.add(K.box(.055,.24,.055,o.hilt||0x14141c,0,.02,0),K.box(.065,.03,.065,0x3a3a44,0,.15,0));
 for(let i=0;i<3;i++)s.add(K.box(.062,.018,.062,o.wrap||0x2a2a36,0,-.06+i*.07,0));
 const gd=o.guard?o.guard(K):K.group(K.cyl(.085,.085,.03,o.guardCol||0x101014,0,-.12,0,8),K.box(.17,.032,.03,o.guardCol||0x101014,0,-.12,0),K.box(.03,.032,.17,o.guardCol||0x101014,0,-.12,0));s.add(gd);
 const bl=K.group();bl.position.y=-.14;s.add(bl);const L=o.len||.74;bl.add(K.box(.075,L,.035,o.blade||BLADE,0,-L/2,0),K.box(.024,L-.04,.045,o.edge||EDGE,.03,-L/2-.01,0),K.cone(.04,.08,o.blade||BLADE,.0,-L-.03,0,4));
 bl.children[2].rotation.x=Math.PI;g.userData={s,blade:bl,len:L,edge:K.V(1,0,0)};return g}
function bladeTip(K,f,ex=0){f.o.updateMatrixWorld(true);const bl=f.b.blade;return bl?bl.localToWorld(K.V(0,-(f.b.bladeLen||.74)-ex,0)):K.hand(f,'aR')}
function bladeMid(K,f){f.o.updateMatrixWorld(true);const bl=f.b.blade;return bl?bl.localToWorld(K.V(0,-(f.b.bladeLen||.74)*.55,0)):K.hand(f,'aR')}
function setBlade(f,col){const bl=f.b.blade;if(!bl)return;const m=bl.children[0];if(!m.userData.base){m.userData.base=m.material;}m.material=col==null?m.userData.base:(m.userData[col]||(m.userData[col]=m.material.clone()));if(col!=null)m.material.color.setHex(col)}

// Tanjiro
function tanjiroBuild(K,o={}){const {g,b}=human(K,{hip:.76,leg:UNI,shoe:WHITE,lw:.13,ld:.15,lx:.1,arm:UNI,aw:.13,al:.52,sx:.29,sy:.57,neck:.7,hand:SKIN});
 const C=chk(K);corpsLimbs(K,b,{legH:.72,lw:.13,ld:.15,pants:UNI,sleeve:(K,h)=>pbox(K,C,.17,h,.18,0,-h/2,0)});
 // gakuran with the white belt under the open checkered haori (back panel, two front panels, collar band)
 b.body.add(K.box(.36,.52,.22,UNI,0,.32,0),K.box(.2,.12,.2,UNI,0,.62,0),K.box(.38,.07,.24,WHITE,0,.06,0),K.box(.06,.04,.02,0xc8c8c0,0,.06,.125));
 for(let i=0;i<4;i++)b.body.add(K.box(.03,.03,.02,0xc9a24a,0,.5-i*.1,.12));
 b.body.add(pbox(K,C,.42,.66,.06,0,.27,-.14),pbox(K,C,.1,.66,.27,-.17,.28,.0),pbox(K,C,.1,.66,.27,.17,.28,.0),K.box(.04,.4,.03,BLK,-.1,.42,.145),K.box(.04,.4,.03,BLK,.1,.42,.145));
 // scabbard at his left hip (black, with a white cord)
 {const sc=K.group(K.box(.06,.78,.05,BLK,0,-.39,0),K.box(.07,.05,.06,WHITE,0,-.05,0));sc.position.set(.22,.1,.05);sc.rotation.x=1.15;sc.rotation.z=.15;b.body.add(sc)}
 // Nezuko's box on his back: pale wood, darker frame, shoulder straps
 if(!o.noBox){b.box=K.group(K.box(.36,.44,.22,WOOD,0,0,0),K.box(.38,.05,.24,WOODD,0,.2,0),K.box(.38,.05,.24,WOODD,0,-.2,0),K.box(.03,.4,.235,WOODD,0,0,0),K.box(.26,.16,.012,0x9a7048,0,.06,.116));
  b.box.position.set(0,.36,-.3);b.body.add(b.box);b.body.add(K.box(.05,.5,.03,0x6a4a2a,-.12,.36,.135),K.box(.05,.5,.03,0x6a4a2a,.12,.36,.135))}
 // head: dark red eyes, scar top left of the forehead (his left = +x), hanafuda earrings
 b.head.add(K.box(.27,.28,.26,SKIN,0,.15,0),K.box(.06,.04,.02,0x9a2224,-.065,.165,.135),K.box(.06,.04,.02,0x9a2224,.065,.165,.135),K.box(.02,.02,.02,0xffffff,-.075,.172,.142),K.box(.02,.02,.02,0xffffff,.055,.172,.142),
  K.box(.07,.015,.02,0x2a1214,-.065,.2,.135),K.box(.07,.015,.02,0x2a1214,.065,.2,.135),K.box(.06,.02,.02,0x9a4a3a,0,.07,.135),K.box(.03,.04,.02,0xe8b088,0,.12,.14));
 b.scar=K.box(.07,.05,.02,0xa8443a,.07,.255,.135);b.head.add(b.scar);
 // the Demon Slayer Mark: the scar spreads into a flame-shaped mark over the left of his forehead (hidden until used)
 b.mark=K.group(K.box(.09,.06,.022,0xc8282e,.07,.255,.138),K.box(.05,.06,.022,0xc8282e,.1,.3,.138),K.box(.04,.05,.022,0xc8282e,.04,.3,.138),K.box(.03,.05,.022,0xc8282e,.12,.21,.138));b.mark.visible=false;b.head.add(b.mark);
 for(const sd of [-1,1])b.head.add(K.box(.012,.03,.012,0xd8b048,sd*.142,.1,.02),K.group(K.box(.045,.07,.014,0xf6f2e6,sd*.142,.05,.02),K.box(.03,.03,.016,0xd02a2a,sd*.142,.055,.02)));
 // hair: dark cap combed back off the forehead, ruffled spikes with burgundy tips, small tail at the back
 b.hair=K.group(K.box(.29,.08,.28,HAIR,0,.31,-.01),K.box(.29,.2,.08,HAIR,0,.2,-.115),K.box(.05,.16,.2,HAIR,-.145,.22,-.03),K.box(.05,.16,.2,HAIR,.145,.22,-.03));
 for(const h of [[-.1,.33,.08,-.5,.7,.5,.13,.05],[.0,.35,.09,0,.8,.45,.14,.05],[.1,.33,.07,.5,.7,.5,.13,.05],[-.14,.28,-.06,-1,.4,-.4,.15,.05],[.14,.28,-.06,1,.4,-.4,.15,.05],[-.07,.3,-.14,-.4,.3,-1,.15,.05],[.07,.3,-.14,.4,.3,-1,.15,.05],[0,.18,-.15,0,-.4,-1,.14,.045]]){
  const sp=spike(K,HAIR,h);b.hair.add(sp);const d=K.V(h[3],h[4],h[5]).normalize();const tip=spike(K,HAIRT,[h[0]+d.x*h[6]*.75,h[1]+d.y*h[6]*.75,h[2]+d.z*h[6]*.75,h[3],h[4],h[5],h[6]*.45,h[7]*.55]);b.hair.add(tip)}
 b.head.add(b.hair);
 // the sword in his right hand
 b.grip=nichirin(K);b.aRf.add(b.grip);b.blade=b.grip.userData.blade;b.bladeLen=b.grip.userData.len;b.grip.rotation.x=-1.3;
 return g}
// ready stance whenever no move holds his arms: both hands on the hilt in front, blade angled up at the enemy
function swordIdle(f,t,dt){const b=f.b,p=f.pose;if(!b.grip)return;const k=1-Math.exp(-(f.prate||12)*dt);b.grip.rotation.x+=((p.sw??-1.15)-b.grip.rotation.x)*k;b.grip.rotation.z+=((p.swz??0)-b.grip.rotation.z)*k;b.grip.rotation.y-=b.grip.rotation.y*k;
 const fr=p.aR==null&&p.aRf==null&&p.aL==null&&p.aLf==null;const tg=fr?{aR:-.75,aRz:-.32,aRf:-.75,aL:-.8,aLz:.42,aLf:-.85}:null;
 if(fr)for(const a of ['aR','aL']){b[a].rotation.x+=(tg[a]-b[a].rotation.x)*k;b[a].rotation.z+=(tg[a+'z']-b[a].rotation.z)*k;b[a+'f'].rotation.x+=(tg[a+'f']-b[a+'f'].rotation.x)*k}}
F.tanjiro={height:1.72,idle:swordIdle,build:K=>tanjiroBuild(K)};

// ---------- friends ----------
// Nezuko (wiki: pink kimono with a hemp-leaf pattern under a dark brown haori, red-brown obi, bamboo muzzle tied with a
// red cord, long black hair fading to flame orange at the ends, pink eyes, pink ribbon)
const asanoha=(g,n)=>{g.fillStyle='#f2a6c4';g.fillRect(0,0,n,n);g.fillStyle='#c86a90';for(let i=0;i<n;i++){g.fillRect(i,i,1,1);g.fillRect(n-1-i,i,1,1)}g.fillRect(n/2,0,1,n)};
// Nezuko Kamado: very long black hair to her knees that fades to flame orange at the ends, a pink ribbon at the back of
// her head, pink eyes; the bamboo muzzle tied with red cords behind her head; a pink asa-no-ha kimono with a red obi
// and yellow cord, a dark brown haori with wide sleeves over it, bare shins and dark sandals
F.nezuko={height:1.5,build:K=>{const P=patMat(K,'asanoha',asanoha,8),HB=0x161012,HO=0xe0742a,HO2=0xc85a1e,HA=0x3a2a24,HA2=0x2a1e1a,PKE=0xe86a9a,st=S3.fr.strand;
 const {g,b}=human(K,{hip:.66,leg:0xf2d2c0,shoe:0x3a2a24,lw:.11,ld:.13,lx:.08,arm:HA,aw:.12,al:.46,sx:.25,sy:.5,neck:.6,hand:0xf6dccc});
 b.body.add(pbox(K,P,.32,.86,.2,0,.12,0),K.box(.34,.12,.22,0x8a2a2a,0,.3,0),K.box(.35,.03,.225,0xe8c860,0,.3,0),K.box(.36,.4,.05,HA,0,.38,-.12),K.box(.07,.4,.23,HA,-.15,.38,0),K.box(.07,.4,.23,HA,.15,.38,0));
 // haori front edges, the kimono collar crossing at the neck, the haori hem below the obi
 for(const sd of [-1,1]){const e=K.box(.05,.48,.012,HA2,sd*.11,.32,.105);e.rotation.z=sd*.08;b.body.add(e);const c=K.box(.04,.16,.014,0xf4c8d8,sd*.035,.48,.106);c.rotation.z=-sd*.45;b.body.add(c)}
 b.body.add(K.box(.37,.3,.06,HA,0,.02,-.115),K.box(.02,.025,.012,0xe8c860,0,.3,.115));
 // wide haori sleeves hanging from the arms
 for(const a of [b.aL,b.aR])a.add(K.box(.15,.28,.2,HA,0,-.3,-.02),K.box(.152,.03,.202,HA2,0,-.44,-.02));
 // shins: zori straps
 for(const l of [b.lL,b.lR])l.add(K.box(.03,.03,.06,0xc82a2a,0,-.6,.07));
 // face: pink eyes with dark rims, lashes, brows; the bamboo muzzle and its red cords
 b.head.add(K.box(.25,.26,.24,0xf6dccc,0,.14,0));
 for(const x of [-.06,.06])b.head.add(K.box(.06,.05,.02,0xffffff,x,.16,.122),K.box(.034,.044,.022,PKE,x+(x<0?.008:-.008),.158,.125),K.box(.068,.02,.022,0x1a1012,x,.19,.124));
 {const m=K.cyl(.025,.025,.3,0x8aa04a,0,.06,.135,8);m.rotation.z=Math.PI/2;b.head.add(m);
  b.head.add(K.box(.05,.04,.02,0xc82a2a,0,.06,.155));for(const sd of [-1,1])b.head.add(K.box(.012,.02,.26,0xc82a2a,sd*.13,.06,0))}
 // hair: crown, a fringe, side locks to the waist, a long mass down her back to the knees, black fading to orange
 b.hair=K.group((()=>{const c=K.ball(.17,HB,0,.25,-.01,1);c.scale.set(1.02,.68,1);return c})(),(()=>{const c=K.ball(.16,HB,0,.13,-.06,1);c.scale.set(1.0,.95,.85);return c})());
 for(let i=0;i<9;i++){const x=-.14+i*.035;const pts=[[x*.8,.28,-.1],[x*1.15,.05,-.16],[x*1.25,-.25,-.17],[x*1.3,-.55,-.16],[x*1.3,-.8,-.14]];
  b.hair.add(st(K,HB,pts.slice(0,4),.05,.035));b.hair.add(st(K,HO,[pts[3],[x*1.32,-.68,-.15],pts[4],[x*1.3,-.95,-.12]],.035,.015))}
 for(const sd of [-1,1]){b.hair.add(st(K,HB,[[sd*.11,.28,.06],[sd*.14,.1,.08],[sd*.15,-.12,.08],[sd*.15,-.3,.07]],.04,.025));b.hair.add(st(K,HO,[[sd*.15,-.3,.07],[sd*.15,-.42,.06],[sd*.14,-.5,.05]],.025,.012))}
 for(let i=0;i<5;i++){const x=-.09+i*.045;b.hair.add(st(K,HB,[[x,.33,.07],[x,.27,.125],[x*.9,.2,.13]],.03,.012))}
 b.hair.add(K.box(.12,.06,.04,0xf08ab0,.09,.3,-.11),K.box(.06,.08,.02,0xf08ab0,.15,.27,-.12),K.box(.06,.08,.02,0xf08ab0,.03,.27,-.12));b.head.add(b.hair);return g}};
// Zenitsu (wiki: yellow hair with orange tips, yellow-orange haori with a white triangle pattern over the Corps uniform)
const tri=(g,n)=>{g.fillStyle='#f2a62a';g.fillRect(0,0,n,n);g.fillStyle='#fbf3dc';for(let r=0;r<n/2;r++)for(let i=r;i<n-r;i++){g.fillRect(i,n/2+r,1,1)}};
F.zenitsu={height:1.66,build:K=>{const P=patMat(K,'zenitsu',tri,8);const {g,b}=human(K,{hip:.74,leg:UNI,shoe:WHITE,lw:.13,ld:.15,lx:.1,arm:UNI,aw:.13,al:.5,sx:.28,sy:.55,neck:.67,hand:SKIN});b.body.add(K.box(.2,.1,.2,UNI,0,.6,0));
 corpsLimbs(K,b,{legH:.7,lw:.13,ld:.15,pants:UNI,sleeve:(K,h)=>pbox(K,P,.17,h,.18,0,-h/2,0)});
 b.body.add(K.box(.35,.5,.22,UNI,0,.31,0),K.box(.37,.07,.24,WHITE,0,.06,0),pbox(K,P,.41,.64,.06,0,.27,-.14),pbox(K,P,.1,.62,.27,-.17,.28,0),pbox(K,P,.1,.62,.27,.17,.28,0));
 b.head.add(K.box(.26,.27,.25,0xf4d2ac,0,.14,0),K.box(.06,.03,.02,0x5a3a14,-.06,.17,.13),K.box(.06,.03,.02,0x5a3a14,.06,.17,.13),K.box(.07,.02,.02,0x8a5a2a,0,.06,.13));
 b.hair=K.group(K.box(.28,.09,.27,0xf2c230,0,.3,-.005),K.box(.28,.2,.07,0xf2c230,0,.18,-.12),K.box(.05,.2,.2,0xf2c230,-.14,.2,-.02),K.box(.05,.2,.2,0xf2c230,.14,.2,-.02));
 for(const h of [[-.1,.32,.1,-.4,.3,.9,.14,.05],[0,.33,.11,0,.2,1,.15,.05],[.1,.32,.1,.4,.3,.9,.14,.05],[-.12,.14,.12,-.3,-.8,.5,.12,.04],[.12,.14,.12,.3,-.8,.5,.12,.04]]){b.hair.add(spike(K,0xf2c230,h));const d=K.V(h[3],h[4],h[5]).normalize();b.hair.add(spike(K,0xe07a1a,[h[0]+d.x*h[6]*.75,h[1]+d.y*h[6]*.75,h[2]+d.z*h[6]*.75,h[3],h[4],h[5],h[6]*.4,h[7]*.5]))}
 b.head.add(b.hair);b.grip=nichirin(K,{guardCol:0xd8b040});b.aRf.add(b.grip);b.blade=b.grip.userData.blade;b.bladeLen=.74;b.grip.visible=false;
 // his sheathed sword at the left hip (Thunderclap and Flash is drawn from the sheath)
 b.sheath=K.group(K.box(.06,.78,.05,BLK,0,-.39,0),K.box(.065,.22,.06,0x14141c,0,.12,0),K.box(.1,.03,.1,0xd8b040,0,.0,0));b.sheath.position.set(.2,.12,.08);b.sheath.rotation.x=1.15;b.sheath.rotation.z=.2;b.body.add(b.sheath);
 return g}};
// Inosuke (wiki: wears a boar's head over his own, shirtless and muscular, a fur pelt at the waist, dark baggy pants,
// leg wraps; two chipped, saw-toothed Nichirin swords)
F.inosuke={height:1.68,build:K=>{const SK=0xf2d6c2,FUR=0x8a96a8,FUR2=0x6a7488;const {g,b}=human(K,{hip:.74,leg:0x2a3044,shoe:WHITE,lw:.14,ld:.16,lx:.1,arm:SK,aw:.14,al:.5,sx:.3,sy:.55,neck:.64,hand:SK});b.body.add(K.box(.14,.1,.14,SK,0,.6,0));
 corpsLimbs(K,b,{legH:.7,lw:.14,ld:.16,pants:0x2a3044,arm:SK,cuff:SK,skin:SK});
 b.body.add(K.box(.38,.5,.22,SK,0,.32,0),K.box(.16,.09,.03,0xe2bca6,-.09,.46,.115),K.box(.16,.09,.03,0xe2bca6,.09,.46,.116),K.box(.4,.16,.25,FUR,0,.06,0));
 for(let i=0;i<7;i++){const c=K.cone(.05,.14,i%2?FUR:FUR2,-.18+i*.06,-.04,.12,4);c.rotation.x=Math.PI;b.body.add(c)}
 // boar head: grey-blue fur, long snout with a pink-grey nose, white tusks, round blue eyes, ears
 b.head.add(K.box(.3,.3,.3,FUR,0,.16,-.01),K.box(.2,.16,.16,FUR2,0,.1,.2),K.box(.16,.1,.03,0xc8a8a0,0,.12,.285),K.box(.03,.03,.02,0x4a3a3a,-.04,.12,.3),K.box(.03,.03,.02,0x4a3a3a,.04,.12,.3),
  K.box(.06,.06,.02,0x2a5ac8,-.1,.22,.15),K.box(.06,.06,.02,0x2a5ac8,.1,.22,.15),K.box(.025,.025,.02,0xffffff,-.1,.23,.162),K.box(.025,.025,.02,0xffffff,.1,.23,.162));
 for(const sd of [-1,1]){const t=K.cone(.025,.1,0xf6f2e6,sd*.09,.05,.27,4);t.rotation.x=-.6;b.head.add(t);const e=K.cone(.05,.12,FUR2,sd*.12,.34,-.02,4);e.rotation.z=-sd*.5;b.head.add(e)}
 for(const [a,k] of [['aR','gripR'],['aL','gripL']]){const gp=nichirin(K,{blade:0x7a828e,edge:0xb8c0cc,len:.68,guardCol:0x2a2a34});
  for(let i=0;i<5;i++)gp.userData.blade.add(K.box(.03,.05,.05,0x7a828e,.05,-.1-i*.12,0));b[a+'f'].add(gp);gp.rotation.x=-1.3;b[k]=gp}
 return g}};
// Giyu Tomioka (wiki: haori split down the middle, plain maroon on one side and a yellow/green/orange tortoiseshell
// pattern on the other; long black hair tied low; dark blue eyes; Water Hashira's blue blade)
const kikko=(g,n)=>{const cs=['#d8b832','#3a8a4a','#d8782a','#9ac83a'];for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.fillStyle=cs[((i>>1)+(j>>1)*3)%4];g.fillRect(i,j,1,1)}g.fillStyle='#2a2a1a';for(let i=0;i<n;i+=2)g.fillRect(i,0,1,n);for(let j=0;j<n;j+=2)g.fillRect(0,j,n,1)};
F.giyu={height:1.8,build:K=>{const P=patMat(K,'giyu',kikko,8),M=0x8a2a3a;const {g,b}=human(K,{hip:.82,leg:UNI,shoe:WHITE,lw:.14,ld:.16,lx:.1,arm:UNI,aw:.14,al:.56,sx:.3,sy:.62,neck:.73,hand:SKIN});b.body.add(K.box(.2,.1,.2,UNI,0,.66,0));
 corpsLimbs(K,b,{legH:.78,lw:.14,ld:.16,pants:UNI});
 b.aL.add(pbox(K,P,.19,.3,.2,0,-.15,0));b.aR.add(K.box(.19,.3,.2,M,0,-.15,0));
 b.body.add(K.box(.38,.56,.23,UNI,0,.34,0),K.box(.4,.07,.25,WHITE,0,.07,0),K.box(.22,.7,.06,M,-.11,.29,-.14),pbox(K,P,.22,.7,.06,.11,.29,-.145),K.box(.1,.68,.28,M,-.18,.3,0),pbox(K,P,.1,.68,.28,.18,.3,0));
 b.head.add(K.box(.27,.29,.26,SKIN,0,.15,0),K.box(.06,.035,.02,0x2a4a9a,-.065,.17,.135),K.box(.06,.035,.02,0x2a4a9a,.065,.17,.135),K.box(.06,.015,.02,0x3a3a44,0,.07,.135));
 b.hair=K.group(K.box(.29,.09,.28,0x141418,0,.3,-.005),K.box(.29,.24,.07,0x141418,0,.17,-.12),K.box(.05,.26,.2,0x141418,-.145,.17,-.02),K.box(.05,.26,.2,0x141418,.145,.17,-.02),K.box(.1,.4,.06,0x141418,0,-.12,-.16));
 for(const h of [[-.08,.29,.13,-.2,-.6,.8,.14,.045],[.02,.3,.14,0,-.6,.8,.15,.045],[.1,.29,.13,.3,-.6,.8,.13,.045]])b.hair.add(spike(K,0x141418,h));b.head.add(b.hair);
 b.grip=nichirin(K,{blade:0x2a5ad8,edge:0xa8d0ff,len:.8,guardCol:0x2a2a30});b.aRf.add(b.grip);b.blade=b.grip.userData.blade;b.bladeLen=.8;b.grip.rotation.x=-1.3;return g}};
// Kyojuro Rengoku (wiki: flame-like yellow hair with red tips, thick forked brows, yellow eyes ringed red, white haori
// with a flame pattern along the hem, Corps uniform; flame-shaped guard and a red-orange blade)
F.rengoku={height:1.82,build:K=>{const {g,b}=human(K,{hip:.82,leg:UNI,shoe:WHITE,lw:.14,ld:.16,lx:.1,arm:0xf4f2ea,aw:.14,al:.56,sx:.31,sy:.62,neck:.73,hand:SKIN});b.body.add(K.box(.2,.1,.2,UNI,0,.66,0));
 corpsLimbs(K,b,{legH:.78,lw:.14,ld:.16,pants:UNI,sleeve:(K,h)=>K.group(K.box(.19,h,.2,0xf4f2ea,0,-h/2,0),K.box(.2,.07,.21,0xe0581a,0,-h+.035,0))});
 b.body.add(K.box(.38,.56,.23,UNI,0,.34,0),K.box(.4,.07,.25,WHITE,0,.07,0),K.box(.44,.74,.06,0xf4f2ea,0,.3,-.14),K.box(.1,.72,.28,0xf4f2ea,-.19,.31,0),K.box(.1,.72,.28,0xf4f2ea,.19,.31,0));
 // flame hem: tongues of red and orange climbing up from the bottom edge of the haori
 for(let i=0;i<9;i++){const x=-.2+i*.05,h=.12+(i%3)*.06;b.body.add(K.box(.05,h,.015,i%2?0xe0581a:0xd8281a,x,-.05+h/2,-.175))}
 for(const x of [-.19,.19])for(let i=0;i<3;i++){const h=.1+i*.04;b.body.add(K.box(.015,h,.06,i%2?0xe0581a:0xd8281a,x+(x>0?.056:-.056),-.05+h/2,.06-i*.07))}
 b.head.add(K.box(.27,.29,.26,SKIN,0,.15,0),K.box(.07,.05,.02,0xf2c030,-.065,.17,.135),K.box(.07,.05,.02,0xf2c030,.065,.17,.135),K.box(.03,.03,.022,0xd8281a,-.065,.17,.137),K.box(.03,.03,.022,0xd8281a,.065,.17,.137),
  K.box(.08,.025,.02,0x1a1214,-.07,.215,.135),K.box(.08,.025,.02,0x1a1214,.07,.215,.135),K.box(.09,.03,.02,0x8a2a2a,0,.07,.135));
 b.hair=K.group(K.box(.3,.1,.29,0xf2c030,0,.31,-.005),K.box(.3,.26,.08,0xf2c030,0,.16,-.12));
 for(const h of [[-.1,.34,.06,-.4,.9,.2,.18,.055],[.0,.36,.04,0,1,0,.2,.06],[.1,.34,.06,.4,.9,.2,.18,.055],[-.15,.26,-.04,-1,.5,-.3,.18,.055],[.15,.26,-.04,1,.5,-.3,.18,.055],[-.08,.28,-.15,-.3,.6,-1,.2,.055],[.08,.28,-.15,.3,.6,-1,.2,.055],[0,.12,-.16,0,-.2,-1,.18,.05],[-.12,.3,.12,-.5,.2,.9,.14,.045],[.12,.3,.12,.5,.2,.9,.14,.045]]){
  b.hair.add(spike(K,0xf2c030,h));const d=K.V(h[3],h[4],h[5]).normalize();b.hair.add(spike(K,0xd8281a,[h[0]+d.x*h[6]*.7,h[1]+d.y*h[6]*.7,h[2]+d.z*h[6]*.7,h[3],h[4],h[5],h[6]*.5,h[7]*.55]))}
 b.head.add(b.hair);b.grip=nichirin(K,{blade:0xd84a1a,edge:0xffb070,len:.8,guard:K=>{const gg=K.group(K.cyl(.08,.08,.03,0xd8a030,0,-.12,0,8));for(let i=0;i<6;i++){const a=i/6*Math.PI*2,c=K.cone(.03,.08,0xd8281a,Math.cos(a)*.08,-.12,Math.sin(a)*.08,4);c.rotation.z=-Math.PI/2;c.rotation.y=-a;gg.add(c)}return gg}});
 b.aRf.add(b.grip);b.blade=b.grip.userData.blade;b.bladeLen=.8;b.grip.rotation.x=-1.3;return g}};
// Kanao Tsuyuri (wiki: black hair with a side ponytail held by a butterfly clip, pink-violet eyes, white cape over the
// Corps uniform with a pleated skirt; a pink blade)
F.kanao={height:1.58,build:K=>{const {g,b}=human(K,{hip:.7,leg:0xf2dcd0,shoe:0x1a1a1e,lw:.11,ld:.13,lx:.08,arm:UNI,aw:.12,al:.48,sx:.25,sy:.52,neck:.64,hand:0xf6dccc});b.body.add(K.box(.18,.1,.18,UNI,0,.57,0));
 corpsLimbs(K,b,{legH:.66,lw:.11,ld:.13,pants:0xf2dcd0,wrap:0x1a1a1e,wrapLine:0x2a2a30,tabi:0x1a1a1e,strap:0x1a1a1e,skin:0xf6dccc});
 b.body.add(K.box(.31,.46,.2,UNI,0,.3,0),K.box(.38,.22,.26,UNID,0,-.02,0),K.box(.33,.06,.22,WHITE,0,.08,0),K.box(.38,.56,.05,0xf6f4ee,0,.3,-.13),K.box(.08,.5,.23,0xf6f4ee,-.17,.33,0),K.box(.08,.5,.23,0xf6f4ee,.17,.33,0));
 b.head.add(K.box(.25,.27,.24,0xf6dccc,0,.14,0),K.box(.055,.045,.02,0xb86ad0,-.06,.16,.125),K.box(.055,.045,.02,0xb86ad0,.06,.16,.125),K.box(.05,.015,.02,0xc87a7a,0,.07,.125));
 b.hair=K.group(K.box(.27,.08,.26,0x161018,0,.29,-.005),K.box(.27,.3,.06,0x161018,0,.13,-.12),K.box(.05,.3,.2,0x161018,-.14,.15,-.02),K.box(.05,.3,.2,0x161018,.14,.15,-.02),
  K.box(.08,.34,.07,0x161018,.17,.06,-.06),K.box(.1,.06,.02,0xc070d8,.14,.27,.03),K.box(.1,.06,.02,0xf0a0d8,.14,.21,.03));b.head.add(b.hair);
 b.grip=nichirin(K,{blade:0xe87ab8,edge:0xffd0ea,len:.7,guardCol:0x8a5ac8});b.aRf.add(b.grip);b.blade=b.grip.userData.blade;b.bladeLen=.7;b.grip.rotation.x=-1.3;return g}};
// Kasugai crow (Tanjiro's crow Matsuemon): glossy black body, grey beak, wings that flap
F.crow={height:.4,build:K=>{const g=K.group(),b={};b.body=K.group();g.add(b.body);b.body.add(K.box(.16,.14,.28,0x141418,0,0,0),K.box(.13,.12,.13,0x18181e,0,.07,.16),K.cone(.035,.1,0x5a5a64,0,.06,.27,4),K.box(.03,.03,.02,0xe8e8e0,-.05,.09,.2),K.box(.03,.03,.02,0xe8e8e0,.05,.09,.2),K.box(.12,.03,.14,0x101014,0,-.01,-.2));
 b.body.children[2].rotation.x=Math.PI/2;b.wL=K.group(K.box(.28,.025,.16,0x101014,-.14,0,0));b.wR=K.group(K.box(.28,.025,.16,0x101014,.14,0,0));b.wL.position.set(-.07,.03,0);b.wR.position.set(.07,.03,0);b.body.add(b.wL,b.wR);
 g.userData.b=b;return g}};
// Urokodaki's fox mask (Final Selection): white face with red markings on the cheeks, a red-and-blue sun mark on the
// forehead, small smiling mouth
function foxMask(K){const m=K.group(K.box(.24,.26,.05,0xf6f4ee,0,0,0),K.box(.12,.1,.08,0xf6f4ee,0,-.05,.05),K.box(.05,.06,.02,0xc82a2a,-.08,.0,.028),K.box(.05,.06,.02,0xc82a2a,.08,.0,.028),K.box(.06,.06,.02,0xc82a2a,0,.09,.028),K.box(.03,.03,.022,0x2a4a9a,0,.09,.031),
  K.box(.04,.015,.02,0x16161a,-.06,.04,.028),K.box(.04,.015,.02,0x16161a,.06,.04,.028),K.box(.04,.012,.02,0xc82a2a,0,-.06,.092),K.cone(.04,.08,0xf6f4ee,-.08,.15,0,4),K.cone(.04,.08,0xf6f4ee,.08,.15,0,4));return m}
S3.tj={nichirin,bladeTip,setBlade,patMat,pbox,corpsLimbs,trail:(...a)=>trail(...a),bladeFire:(...a)=>bladeFire(...a),embers:(...a)=>embers(...a)};

// ---------- effect helpers ----------
// a flowing ribbon along a curve, drawn layer by layer: water = deep blue body, lighter shallows, a white foam crest;
// fire = one continuous flame (dark red rim, orange, yellow core). grow(a,b) shows the stretch from a to b (0..1).
const RAD=6;
function ribbon(K,pts,o={}){const T=K.T,r=o.r||.12,seg=o.seg||48,g=K.group(),layers=[];const curve=new T.CatmullRomCurve3(pts);
 const L=(rr,col,op,dy)=>{const c=dy?new T.CatmullRomCurve3(pts.map(p=>p.clone().add(K.V(0,dy,0)))):curve;const m=new T.Mesh(new T.TubeGeometry(c,seg,rr,RAD,false),K.BM(col,op));m.castShadow=false;g.add(m);layers.push(m)};
 const C=o.kind==='fire'?[[r*1.45,0xb8201a,.35,0],[r,0xd8401a,.8,0],[r*.68,0xff8a1a,.92,0],[r*.36,0xffe060,1,0]]:o.kind==='petal'?[[r,0xe87ab8,.85,0],[r*.55,0xffd0ea,.95,r*.3]]:o.kind==='calm'?[[r,0x9ad0ff,.55,0],[r*.4,0xffffff,.9,0]]:
  [[r,WATER,.95,0],[r*.85,0x164e9e,.95,-r*.7],[r*.62,WATER2,.97,r*.36],[r*.32,FOAM,1,r*.78]];
 C.forEach(c=>L(...c));g.grow=(a,b)=>{const s0=Math.floor(clamp01(a)*seg),s1=Math.ceil(clamp01(b)*seg);for(const m of layers)m.geometry.setDrawRange(s0*RAD*6,Math.max(0,s1-s0)*RAD*6)};
 g.curve=curve;g.lay=layers;g.grow(0,0);return g}
// play a ribbon: the head runs along it in dur, the tail follows so the stroke leaves, spraying foam / embers at the head
function stroke(K,pts,o,dur,life){const rb=ribbon(K,pts,o);const fire=o.kind==='fire';
 K.add(rb,(e)=>{const h=clamp01(e.t/dur),tl=clamp01((e.t-(life-dur))/dur);rb.grow(tl,h);if(fire){const j=1+Math.sin(e.t*40)*.06;}
  if(!fire&&o.kind!=='petal'&&o.kind!=='calm'&&h<1&&Math.random()<.45){const p=rb.curve.getPoint(h).add(K.V(0,(o.r||.12)*.9,0));const cu=K.group(fxBox(K,.09,.09,.09,FOAM,1),fxBox(K,.06,.06,.06,FOAM,1));cu.children[1].position.set(.06,.06,0);cu.position.copy(p);K.add(cu,(e2)=>{cu.rotation.z+=.2;cu.scale.setScalar(Math.max(.01,1-e2.t/.45));return e2.t<.45})}
  if(fire)for(let q=0;q<2;q++){const u=clamp01(tl+(h-tl)*Math.random());if(h-tl<.01)break;const p=rb.curve.getPoint(u);const tg=K.cone((o.r||.12)*.55,(o.r||.12)*2.2,q?0xffb040:0xff6a1a,0,0,0,4);tg.material=K.BM(q?0xffb040:0xff6a1a,.9);tg.castShadow=false;tg.position.copy(p).add(K.V(0,(o.r||.12)*.8,0));K.add(tg,(e2)=>{tg.position.y+=.015;tg.scale.setScalar(Math.max(.01,1-e2.t/.28));return e2.t<.28})}
  if(h<1&&Math.random()<.7){const p=rb.curve.getPoint(h);spray(K,p,fire?(Math.random()<.5?0xffb040:0xff6a1a):(Math.random()<.5?FOAM:WATER2),fire?.5:1)}return e.t<life});return rb}
function spray(K,p,col,up=1){const d=fxBox(K,.05,.05,.05,col,.95);const v=K.V((Math.random()-.5)*2,(.5+Math.random()*1.5)*up,(Math.random()-.5)*2);d.position.copy(p);K.add(d,(e,dt)=>{v.y-=9.8*dt;d.position.addScaledVector(v,dt);return e.t<.45&&d.position.y>.03})}
// water hitting a target: a crown of foam and blue drops, and a ring on the ground
function splash(K,p,n=12,big=1){for(let i=0;i<n;i++){const a=i/n*Math.PI*2,d=fxBox(K,.07*big,.07*big,.07*big,i%3?WATER2:FOAM,.95);const v=K.V(Math.cos(a)*1.6*big,2+Math.random()*1.5,Math.sin(a)*1.6*big);d.position.copy(p);K.add(d,(e,dt)=>{v.y-=9.8*dt;d.position.addScaledVector(v,dt);return e.t<.6&&d.position.y>.03})}
 K.flatRing(p.clone().setY(.12),WATER2,1.4*big,.35,.5)}
function embers(K,p,n=8){for(let i=0;i<n;i++)spray(K,p.clone().add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.4,(Math.random()-.5)*.4)),Math.random()<.5?0xffb040:0xff5a1a,.6)}
// one continuous flame (the owner: never stacked fire shapes): a single teardrop silhouette that licks up into tongues,
// layered rim / body / core, flickering
function flameBody(K,R,H,cols=[0xd8401a,0xff8a1a,0xffe060]){const T=K.T,g=K.group();const prof=k=>{const p=[];for(let i=0;i<=12;i++){const t=i/12;p.push(new T.Vector2(Math.max(.001,R*k*Math.sin(Math.PI*Math.pow(t,.55))*Math.pow(1-t,.35)),t*H*k))}return p};
 cols.forEach((c,i)=>{const k=[1,.72,.42][i];const m=new T.Mesh(new T.LatheGeometry(prof(k),8),K.BM(c,[.78,.9,1][i]));m.castShadow=false;m.position.y=(1-k)*H*.12;g.add(m)});
 const tongues=[];for(let i=0;i<5;i++){const a=i/5*Math.PI*2,c=K.cone(R*.22,H*.35,cols[i%2],Math.cos(a)*R*.35,H*.62,Math.sin(a)*R*.35,4);c.material=K.BM(cols[i%2],.85);c.castShadow=false;g.add(c);tongues.push(c)}
 g.userData.flick=t=>{g.children.forEach((m,i)=>{if(i<3)m.scale.set(1+Math.sin(t*23+i)*.06,1+Math.sin(t*17+i*2)*.1,1+Math.cos(t*21+i)*.06)});tongues.forEach((c,i)=>{c.scale.y=.6+Math.abs(Math.sin(t*(9+i)+i*1.7))*.8;c.position.y=H*(.55+Math.sin(t*11+i)*.06)})};return g}
// arc points: plane 'h' = flat round him (a = angle from straight ahead), 'v' = up-and-down in the line of attack
// (a = 0 straight up, PI/2 straight ahead), 'x' = up-and-down across him (cartwheel plane)
function arc(K,me,c,R,a0,a1,plane='h',n=24){const tw=K.toward(me),pts=[];for(let i=0;i<=n;i++){const a=lerp(a0,a1,i/n);
  pts.push(plane==='h'?c.clone().add(K.V(Math.sin(a)*R,0,Math.cos(a)*R*tw)):plane==='v'?c.clone().add(K.V(0,Math.cos(a)*R,Math.sin(a)*R*tw)):c.clone().add(K.V(Math.sin(a)*R,Math.cos(a)*R,0)))}return pts}
// flames along the blade (Hinokami Kagura): a fire ribbon parented to the blade for dur seconds
function bladeFire(K,me,dur,col){const bl=me.b.blade;if(!bl)return;const L=me.b.bladeLen||.74;const pts=[];for(let i=0;i<=6;i++)pts.push(K.V(Math.sin(i)*.02,-.05-i*(L/6),0));
 const rb=ribbon(K,pts,{kind:'fire',r:.075,seg:12});rb.grow(0,1);bl.add(rb);const o0=me.o;K.add(K.group(),(e)=>{const j=1+Math.sin(e.t*31)*.12;rb.scale.set(j,1,j);if(e.t>=dur||me.o!==o0){bl.remove(rb);rb.traverse(m=>{if(m.geometry)m.geometry.dispose()});return false}return true})}
// keyframed sword work (the owner: swings must flow, not snap between held poses): keys [[t,pose],...] from now; every
// pose value glides from key to key on an S-curve and the body follows tightly (prate), so a cut reads as one motion
const EXG={aR:1,aL:1,lean:.6,twist:.8};
const backIO=x=>{const c2=1.7*1.525;return x<.5?(Math.pow(2*x,2)*((c2+1)*2*x-c2))/2:(Math.pow(2*x-2,2)*((c2+1)*(x*2-2)+c2)+2)/2};
function swing(K,me,keys,o={}){
 // punches built with punchKeys() carry a marker: their fist goes to the arm rig, so drop that arm's joint keys here
 {const pks=keys.map(k=>k[1]&&k[1]._pk).filter(Boolean);if(pks.length&&S3.sword&&S3.sword.punch&&me.b&&me.b[pks[0].arm+'f']){
  keys=keys.map(([t,p,ez])=>{let q=p;for(const pk of pks){const end=pk.t0+pk.w+pk.st+(pk.tail?.46:0);if(t>=pk.t0-1e-6&&t<=end+1e-6){q={...q};for(const n of [pk.arm,pk.arm+'z',pk.arm+'f',pk.arm+'y'])delete q[n]}}return [t,q,ez]});
  for(const pk of pks)S3.sword.punch(K,me,pk)}}
 const o0=me.o,names=new Set();for(const [,p] of keys)for(const k in p)names.add(k);const T0=keys[0][0],T1=keys[keys.length-1][0];
 K.add(K.group(),(e)=>{if(me.o!==o0)return false;const t=e.t;me.prate=o.rate||28;let i=0;while(i<keys.length-2&&t>keys[i+1][0])i++;const [ta,pa]=keys[i],[tb,pb]=keys[Math.min(i+1,keys.length-1)];
  let k=tb>ta?clamp01((t-ta)/(tb-ta)):1;const ez=keys[Math.min(i+1,keys.length-1)][2],k0=k;k=ez==='in'?k*k*k:ez==='out'?1-(1-k)*(1-k)*(1-k):k*k*k*(k*(k*6-15)+10);
  // exaggeration (the owner 12-12): a big swing of an arm, the lean or the twist between two keys draws back a little first
  // (anticipation) and carries a little past the key before settling (follow-through) - an in-out "back" curve whose
  // strength grows with the size of the swing; small adjustments and authored in/out eases stay as they were
  const kb=EXG&&!ez&&tb-ta>=.06?backIO(k0):null;
  for(const n of names){const va=pa[n]??pb[n],vb=pb[n]??pa[n];if(va==null)continue;const d=vb-va;let kk=k;if(kb!=null&&EXG[n]&&Math.abs(d)>.6){const g=Math.min(1,(Math.abs(d)-.6)/1.2)*EXG[n];kk=k+(kb-k)*g}me.pose[n]=va+d*kk}
  if(t>=T1+(o.hold??.15)){me.prate=0;if(o.release!==false)for(const n of names)delete me.pose[n];return false}return true})}
// the water / fire left by the blade itself: samples a point near the tip every frame from t0 to t1 and grows a
// ribbon through them, so the trail is exactly where the sword went; then the tail runs off the end and it's gone
function trail(K,me,t0,t1,o={}){const o0=me.o,pts=[],life=o.life||.45,r=o.r||.15,fire=o.kind==='fire';let rb=null,done=0,alive=1;const tsx=[];const at=o.at??.8;const holder=K.group();let hT=0,seen=-1;// the holder ends with the trail, and on its own if the trail never starts or stops ticking (it returned 0, which the fx loop keeps: only false ends an updater)
 K.add(holder,(e)=>{hT=e.t;if(o.follow&&!done)holder.position.copy(me.pos);if(seen<0?e.t>t0+1.5:e.t-seen>.5)alive=0;return !!alive});
 const build=()=>{if(pts.length<2)return;if(rb){rb.parent&&rb.parent.remove(rb);rb.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material&&m.material.dispose)m.material.dispose()})}
  const P=pts.length<4?[pts[0],pts[0].clone().lerp(pts[pts.length-1],.5),pts[pts.length-1]]:pts;rb=ribbon(K,P,{...o,seg:Math.min(64,P.length*3)});rb.grow(0,1);holder.add(rb)};
 K.at(t0,()=>K.add(K.group(),(e)=>{seen=hT;if(me.o!==o0&&!done){done=1}const rec=e.t<=t1-t0&&!done;
  if(rec){const p=me.b.blade?me.b.blade.localToWorld(K.V(0,-(me.b.bladeLen||.74)*at,0)):K.hand(me,'aR');if(o.follow){p.sub(me.pos);holder.position.copy(me.pos)}if(!pts.length||p.distanceTo(pts[pts.length-1])>.05){pts.push(p);tsx.push(e.t);build();
    const pw=o.follow?p.clone().add(me.pos):p;if(rb&&Math.random()<.8)spray(K,pw,fire?(Math.random()<.5?0xffb040:0xff6a1a):(Math.random()<.5?FOAM:WATER2),fire?.5:1);if(fire&&rb&&Math.random()<.6)embers(K,pw,1)}}
  if(rec&&rb&&o.keep){let i=0;while(i<tsx.length-2&&tsx[i]<e.t-o.keep)i++;rb.grow(i/tsx.length,1)}
  else if(rb){const k=clamp01((e.t-(t1-t0))/life);if(o.keep){let i=0;while(i<tsx.length-2&&tsx[i]<(t1-t0)-o.keep)i++;const a0=i/tsx.length;rb.grow(a0+(1-a0)*k,1)}else rb.grow(k*k,1);if(k>=1){alive=0;return false}}else{if(e.t>t1-t0+.1){alive=0;return false}}
  return true}))}
// a calm walk (legs stepping) while a move slides him along
function legsWalk(K,me,t0,d){const o0=me.o;K.at(t0,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const w=Math.sin(e.t*9)*.45;me.pose.lL=w;me.pose.lR=-w;if(e.t>=d){delete me.pose.lL;delete me.pose.lR;return false}return true}))}
const dash=(K,me,from,to,t0,d)=>K.at(t0,()=>K.add(K.group(),(e)=>{me.pos.lerpVectors(from,to,ease(Math.min(1,e.t/d)));me.vel.set(0,0,0);return e.t<d}));
const spotBy=(K,me,foe,dist=1.15,x=0)=>foe.pos.clone().add(K.V(x,0,-K.toward(me)*dist));
const hold=(K,me,p,d)=>K.pose(me,p,d);
function bolt(K,a,b,col=0xffe04a,segs=7,w=.07){const g=K.group();let p=a.clone();for(let i=1;i<=segs;i++){const q=i===segs?b.clone():a.clone().lerp(b,i/segs).add(K.V((Math.random()-.5)*.45,(Math.random()-.5)*.35,(Math.random()-.5)*.3));
  const s=fxBox(K,w,w,p.distanceTo(q)+.02,col,.95);s.position.copy(p).lerp(q,.5);s.lookAt(q);g.add(s);const c=fxBox(K,w*.45,w*.45,p.distanceTo(q)+.02,0xffffff,1);c.position.copy(s.position);c.quaternion.copy(s.quaternion);g.add(c);p=q}return g}
// a friend runs in facing the way they run, and on arriving turns to face the enemy (of the two fighters, the one
// farther from where the friend came in, i.e. not the one they came to help)
// unless the move turns them some other way first
function enterRun(K,n,from,to,t0,d){K.at(t0,()=>K.add(K.group(),(e)=>{const k=Math.min(1,e.t/d);n.o.position.lerpVectors(from,to,k);n.o.rotation.y=Math.atan2(to.x-from.x,to.z-from.z);legs(n.b,e.t,1);if(k>=1){legs(n.b,0,0);faceFoe(K,n,from)}return k<1}))}
function faceFoe(K,n,from){const st=S3._st&&S3._st();if(!st||!st.f)return;let best=null,bd=-1;for(const k in st.f){const f=st.f[k];if(!f||!f.pos)continue;const dd=f.pos.distanceToSquared(from||n.o.position);if(dd>bd){bd=dd;best=f}}if(!best)return;
 const y0=n.o.rotation.y;let y1=Math.atan2(best.pos.x-n.o.position.x,best.pos.z-n.o.position.z);let dy=((y1-y0+Math.PI*3)%(Math.PI*2))-Math.PI;
 let last=y0;K.add(K.group(),(e)=>{if(!n.o.parent||n.gone||Math.abs(n.o.rotation.y-last)>1e-6)return false;last=n.o.rotation.y=y0+dy*Math.min(1,e.t/.18);return e.t<.18})}
function face(n,p){n.o.rotation.y=Math.atan2(p.x-n.o.position.x,p.z-n.o.position.z)}
function bye(K,n,from,to,t0,d){K.at(t0,()=>K.add(K.group(),(e)=>{const k=Math.min(1,e.t/d);n.o.position.lerpVectors(from,to,k);n.o.rotation.y=Math.atan2(to.x-from.x,to.z-from.z);legs(n.b,e.t,1);if(k>=1){n.o.parent&&n.o.parent.remove(n.o)}return k<1}))}
// friends' arms and sword glide to the angles a move asks for (n.pose) instead of snapping there
function spawn(K,fig,pos,faceZ){const n=summon(K,fig,pos,faceZ);n.fig=fig;n.pose={};n.rate=22;const b=n.b;
 K.add(n.o,(e,dt)=>{const k=1-Math.exp(-n.rate*(dt||.016)),P=n.pose;for(const a of ['aL','aR']){if(!b[a]||(n.cutLock&&n.cutLock[a]))continue;if(P[a]!=null)b[a].rotation.x+=(P[a]-b[a].rotation.x)*k;if(P[a+'z']!=null)b[a].rotation.z+=(P[a+'z']-b[a].rotation.z)*k;if(P[a]!=null)b[a].rotation.y+=((P[a+'y']??0)-b[a].rotation.y)*k;const f=b[a+'f'];if(f&&P[a+'f']!=null)f.rotation.x+=(P[a+'f']-f.rotation.x)*k}
  if(b.grip&&P.gx!=null&&!(n.cutLock&&n.cutLock.aR)){b.grip.rotation.x+=(P.gx-b.grip.rotation.x)*k;b.grip.rotation.y-=b.grip.rotation.y*k;b.grip.rotation.z-=b.grip.rotation.z*k}
  // n.full: the friend's body and legs follow the pose too (twist, lean, crouch, look, lL/lR), for blows thrown with the whole body
  if(n.full){if(b.body){if(b.body.userData.y0==null)b.body.userData.y0=b.body.position.y;b.body.rotation.x+=((P.lean??0)-b.body.rotation.x)*k;b.body.rotation.y+=((P.twist??0)-b.body.rotation.y)*k;b.body.position.y+=((b.body.userData.y0-(P.crouch||0))-b.body.position.y)*k}
   const H=b.legH||.7,c=Math.min(H*.7,Math.max(0,P.crouch||0)),th=Math.acos((H-c)/H);if(b.lL&&b.hipY0==null)b.hipY0=b.lL.position.y;
   for(const l of ['lL','lR'])if(b[l]){const L=b[l];if(b.lLk){L.position.y+=((b.hipY0-c)-L.position.y)*k}L.rotation.x+=((P[l]??0)-th-L.rotation.x)*k;const kn=b[l+'k'];if(kn)kn.rotation.x+=(2*th-kn.rotation.x)*k}if(b.head)b.head.rotation.x+=((P.look??0)-b.head.rotation.x)*k}
  return !!n.o.parent});return n}

// ---------- moves ----------
// Nichirin Blade - Water Breathing, First Form: Water Surface Slash (wiki: a single powerful, concentrated slash built
// from momentum): Tanjiro rushes in with the blade drawn back flat at his side, then cuts straight across - a flat
// sheet of water follows the blade through the enemy and bursts into spray.
MV.nichirin=(K,me,foe)=>{const home=me.pos.clone(),spot=spotBy(K,me,foe,1.15);me.flags.hold=K.now()+1.3;
 // the run in: blade drawn far back at his right, body wound up; then one big flat cut that carries all that speed
 swing(K,me,[[0,{crouch:.16,lean:.15,twist:.95,lLz:-.25,lRz:.25}],[.36,{crouch:.16,lean:.15,twist:.95}],[.45,{crouch:.12,lean:.12,twist:.2}],[.56,{crouch:.1,lean:.05,twist:-.95}],[.85,{crouch:.06,lean:0,twist:-.8}]],{hold:.05});
 // two hands on the hilt: the blade laid back flat past his right hip, the hands lead round, the blade lags, then the
 // wrists whip it level through the neck at full reach and on out past his left shoulder
 S3.sword.cut(K,me,[[0,{h:[.55,.12,-.12],d:[.45,.05,-.9]}],[.36,{h:[.55,.12,-.12],d:[.45,.05,-.9]}],[.43,{h:[.45,.25,.5],d:[.95,0,.3],ease:'in'}],[.48,{h:[.02,.25,1],d:[-.35,0,1],ease:'snap'}],
  [.57,{h:[-.5,.22,.4],d:[-1,-.05,-.1],ease:'out'}],[.85,{h:[-.3,-.05,.55],d:[-.55,-.25,.75]}]],{two:1,blend:.1});
 dash(K,me,home,spot,.05,.3);trail(K,me,.36,.58,{r:.18,life:.4});
 K.at(.47,()=>{K.impact(.1,1.6);K.knock(foe,1.2,.3);splash(K,K.chest(foe),12)});K.hop(me,home,.95);return .47};
// Water Breathing (Total Concentration Breathing): he plants his feet with the blade raised before him and draws one
// long, deep breath; it streams back out white, the ground ripples, and a band of water wells up and flows round him.
MV.water_breath=(K,me)=>{hold(K,me,{crouch:.1,lLz:-.2,lRz:.2,look:.1},1.3);
 for(let i=0;i<10;i++)K.at(i*.06,()=>{const m=K.head(me).add(K.V(0,-.15,K.toward(me)*.18));const s=fxBox(K,.04,.04,.04,0xeaf6ff,.8);const st=m.clone().add(K.V((Math.random()-.5)*1.2,(Math.random()-.5)*.8,K.toward(me)*(.6+Math.random()*.6)));K.add(s,(e)=>{s.position.lerpVectors(st,m,Math.min(1,e.t/.35));return e.t<.35})});
 K.at(.7,()=>{hold(K,me,{look:-.05},.6);for(let i=0;i<6;i++){const p=new K.T.Mesh(new K.T.IcosahedronGeometry(.07,0),K.BM(0xf4fbff,.7));p.position.copy(K.head(me)).add(K.V(0,-.15,K.toward(me)*.2));const v=K.V((Math.random()-.5)*.3,.2,K.toward(me)*(.6+i*.1));K.add(p,(e,dt)=>{p.position.addScaledVector(v,dt);p.scale.setScalar(1+e.t*4);p.material.opacity=.7*(1-e.t/.7);return e.t<.7})}});
 for(let i=0;i<3;i++)K.at(.3+i*.25,()=>K.flatRing(me.pos.clone().setY(.1),WATER2,1.5+i*.3,.3,.6));
 K.at(.35,()=>{const c=me.pos.clone().add(K.V(0,.55,0));const pts=[];for(let i=0;i<=40;i++){const a=i/40*Math.PI*2.2;pts.push(c.clone().add(K.V(Math.sin(a)*.75,Math.sin(a*3)*.08+i*.012,Math.cos(a)*.75)))}stroke(K,pts,{r:.14,seg:60},.55,1.05)});return 0};
// Hinokami Kagura: Dance (wiki: a single high-powered vertical slash): flames run up his blade; he springs high, the
// burning sword raised over his head, and brings it straight down through the enemy in one continuous arc of fire.
// The Sun Breathing costs him: he lands coughing, hand to his chest.
MV.hinokami=(K,me,foe)=>{const home=me.pos.clone(),spot=spotBy(K,me,foe,1.3);me.flags.hold=K.now()+1.8;
 bladeFire(K,me,1.05);K.lamp(0xff7a2a,(e)=>e.t<1.6&&[bladeTip(K,me),e.t<.2?e.t/.2*.6:e.t<1?.7+(e.t>.62?.3:0):Math.max(0,1-(e.t-1)/.5)],1.3);
 // the dance: a low gathering crouch, a spring high into the air with the burning blade swung back over his head, then
 // one long downward arc through the demon; the trail of fire is the blade's own path; he lands coughing
 swing(K,me,[[0,{crouch:.24,lean:.12}],[.24,{crouch:.26,lean:.12}],[.4,{crouch:0,lean:-.18}],[.6,{lean:-.2}],[.76,{crouch:.24,lean:.38}],[1.15,{crouch:.22,lean:.4}],[1.3,{lean:.42,look:-.3,aL:-1.1,aLz:-.5,aLf:-1.4,crouch:.2}],[1.5,{lean:.4}]],{hold:.05});
 // both hands: the blade low at his side as he gathers, up over his head and cocked back as he rises, then the long
 // downward arc - hands lead, the burning blade whips over and down through the demon - and on down into the follow-through
 S3.sword.cut(K,me,[[0,{h:[.3,-.3,.2],d:[.3,-.55,-.75]}],[.24,{h:[.3,-.3,.2],d:[.3,-.55,-.75]}],[.4,{h:[.03,.7,.08],d:[0,.55,-.85]}],[.6,{h:[.03,.75,-.05],d:[0,.1,-1]}],[.68,{h:[.03,.6,.38],d:[0,1,.35],ease:'in'}],
  [.74,{h:[.03,.1,1],d:[0,-.3,1],ease:'snap'}],[1.15,{h:[.03,-.15,.85],d:[0,-.55,.8],ease:'out'}],[1.25,{h:[.15,-.3,.5],d:[0,-.7,.6],two:0}],[1.5,{h:[.2,-.35,.45],d:[0,-.6,.7],two:0}]],{two:1,blend:.1});
 K.at(.22,()=>{me.vel.y=4.6;K.add(K.group(),(e)=>{const k=ease(Math.min(1,e.t/.42));me.pos.x=lerp(home.x,spot.x,k);me.pos.z=lerp(home.z,spot.z,k);return e.t<.45})});
 trail(K,me,.5,.82,{kind:"fire",r:.18,life:.45,at:.9});
 K.at(.72,()=>{K.impact(.14,2.2);K.knock(foe,1.6,.6);embers(K,K.chest(foe),12);K.scorch(foe.pos,.8,0x2a140c,.5,6)});K.hop(me,home,1.55);return .72};
// Nezuko: the box on his back slides open and Nezuko climbs out, growing to full size; she dashes in and drives a
// high kick into the enemy, her blood splashed on it bursts into pink flame (Blood Demon Art: Exploding Blood), then she
// runs back to stand guard in front of her brother, arms spread, before shrinking back into the box.
const nezukoStockAssist=(K,me,foe)=>{const tw=K.toward(me);me.o.updateMatrixWorld(true);const bx=me.b.box;const from=bx?bx.getWorldPosition(K.V()):me.pos.clone().add(K.V(0,1,-tw*.3));
 const n=spawn(K,'nezuko',from,tw);n.o.scale.setScalar(.25);const land=me.pos.clone().add(K.V(.75,0,tw*.2)),kick=spotBy(K,me,foe,.8,.1),guard=me.pos.clone().add(K.V(.15,0,tw*.75));
 K.add(K.group(),(e)=>{const t=e.t,b=n.b;if(t<.35){const k=t/.35;n.o.position.lerpVectors(from,land,k);n.o.position.y=from.y*(1-k)+Math.sin(k*Math.PI)*.6;n.o.scale.setScalar(.25+.75*k)}
  else if(t<.65){n.o.position.lerpVectors(land,kick,ease((t-.35)/.3));n.o.position.y=0;face(n,foe.pos);legs(b,t,1)}
  else if(t<1.05){legs(b,0,0);n.o.position.copy(kick);face(n,foe.pos);b.lR.rotation.x=t<.8?lerp(0,-2.3,(t-.65)/.15):-2.3;b.lL.rotation.x=.2;b.body.rotation.x=-.25;if(!e.hit&&t>.82){e.hit=1;K.impact(.1,1.8);K.knock(foe,1.5,.5);
    const fb=flameBody(K,.55,2.0,[0xe0307a,0xff6ab0,0xffd0ea]);
    fb.position.copy(foe.pos);K.add(fb,(e2)=>{fb.position.copy(foe.pos);fb.userData.flick(e2.t);fb.scale.setScalar(e2.t<.15?Math.max(.01,e2.t/.15):Math.max(.01,1-(e2.t-.7)/.3));return e2.t<1})}}
  else if(t<1.4){b.lR.rotation.x=0;b.body.rotation.x=0;n.o.position.lerpVectors(kick,guard,ease((t-1.05)/.35));face(n,guard);legs(b,t,1)}
  else if(t<2.05){legs(b,0,0);n.o.position.copy(guard);n.o.rotation.y=tw>0?0:Math.PI;n.pose.aLz=-1.2;n.pose.aRz=1.2}
  else if(t<2.4){const k=(t-2.05)/.35;n.pose.aLz=n.pose.aRz=0;n.o.position.lerpVectors(guard,from,k);n.o.scale.setScalar(Math.max(.05,1-k*.8))}
  else{n.o.parent&&n.o.parent.remove(n.o);return false}return true});
 K.lamp(0xff6ab0,(e)=>e.t<2&&[foe.pos.clone().add(K.V(0,.8,0)),e.t<.82?0:Math.max(0,.9-(e.t-.82))],1.8);return .82};

function nezukoPinkFlame(K,p,axis,scale=1,life=.37){
 const group=K.group(),colors=[0xc71b62,0xff2184,0xff9ec6],T=K.T;
 group.position.copy(p);group.rotation.y=Math.atan2(axis.x,axis.z);group.userData.tanCorpsFx=true;
 const parts=[];
 for(let j=0;j<5;j++){
  const z=j/4,sx=(z-.5)*.78,sz=.10+.18*Math.sin(z*Math.PI),h=.45+.38*Math.sin(z*Math.PI);
  for(let i=0;i<3;i++){
   const r=[.125,.086,.047][i],tapers=[];
   for(let k=0;k<=9;k++){
    const u=k/9,c=K.V(sx+Math.sin(u*3.5+j*.52)*.20*u,u*h-[0,.01,.02][i],sz+u*u*.38);
    tapers.push([c,r*(.15+.85*Math.sin(Math.PI*u)**.62)*(1-.74*u)]);
   }
   const geom=new T.BufferGeometry(),a=[],ix=[],sides=6;
   tapers.forEach(([x,R],u)=>{for(let k=0;k<sides;k++){const b=k/sides*Math.PI*2;a.push(x.x+Math.cos(b)*R,x.y,x.z+Math.sin(b)*R);if(u){const q=(u-1)*sides+k,nx=(u-1)*sides+(k+1)%sides;ix.push(q,nx,q+sides,nx,nx+sides,q+sides)}}});
   geom.setAttribute('position',new T.Float32BufferAttribute(a,3));geom.setIndex(ix);
   const m=new T.Mesh(geom,K.BM(colors[i],[.86,.96,.96][i]));m.castShadow=false;m.material.depthWrite=false;group.add(m);parts.push(m);
  }
 }
 K.add(group,e=>{const u=clamp01(e.t/life),grow=.26+.74*ease(clamp01(u/.36)),a=1-ease(clamp01((u-.51)/.49));
  group.scale.set(scale*grow,scale*grow*(1+.06*Math.sin(e.t*26)),scale*grow);
  parts.forEach((m,i)=>m.material.opacity=[.86,.96,.96][i%3]*a);
  return u<1;
 });
}
function nezukoPinkSparks(K,from,col,count,reach,life,flat=false){
 for(let i=0;i<count;i++){
  const a=i*2.39996,r=reach*(.45+.55*((i*17)%7)/6),u=K.V(Math.cos(a)*r,flat?.15+((i*3)%5)*.10:.36+((i*3)%7)*.14,Math.sin(a)*r);
  const sp=fxBox(K,.028,.11+(i%3)*.031,.029,col,.95);sp.position.copy(from);sp.quaternion.setFromUnitVectors(K.V(0,1,0),u.clone().normalize());sp.userData.tanCorpsFx=true;
  K.add(sp,e=>{const k=clamp01(e.t/life);sp.position.copy(from).addScaledVector(u,k);sp.position.y-=.52*k*k;sp.scale.setScalar(1-k*.85);sp.material.opacity=.91*(1-k);return k<1});
 }
}
function nezukoHeel(K,n){
 const b=n.b,ankle=b.lRft;
 n.o.updateWorldMatrix(true,true);
 return ankle?ankle.localToWorld(K.V(0,-.032,.047)):(b.lRk||b.lR).localToWorld(K.V(0,b.lRk?-.27:-.57,.06));
}
function nezukoContact(K,n,foe,heel,history){
 const st=S3._st(),T=K.T;foe.o.updateWorldMatrix(true,true);
 const toward=st.cam.position.clone().sub(heel).normalize(),surface=new T.Box3(),tmp=new T.Box3();
 foe.b.body.children.forEach(m=>{if(m.isMesh&&m.visible&&m.geometry){
  if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();
  tmp.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld);surface.union(tmp);
 }});
 const center=surface.isEmpty()?K.chest(foe):surface.getCenter(K.V());
 const near=K.V(toward.x,0,toward.z).normalize(),ext=surface.isEmpty()?K.V(.45,.67,.33):surface.getSize(K.V());
 const across=st.camRight.clone().setY(0).normalize(),away=heel.clone().sub(center).dot(across);
 if(away>.01||Math.abs(away)<=.01&&n.o.position.clone().sub(center).dot(across)>0)across.negate();
 const radius=Math.max(.15,.5*(Math.abs(near.x)*Math.min(.81,ext.x)+Math.abs(near.z)*Math.min(.68,ext.z)));
 const width=Math.max(.26,Math.min(.56,.095+.51*(Math.abs(across.x)*ext.x+Math.abs(across.z)*ext.z)));
 const y=Math.max(center.y-ext.y*.30,Math.min(center.y+ext.y*.15,heel.y));
 const arc=[];
 for(const u of [-1,-.74,-.32,.12,.58,1]){
  // All points of the chest rake, including the opposite quarter, are on the
  // camera-facing side of the computed torso, not downstream of the kick.
  const face=radius+.031+.050*Math.cos(u*Math.PI*.5);
  arc.push(center.clone().addScaledVector(across,u*width).addScaledVector(near,face).setY(y+.205*u+.06*Math.cos(u*Math.PI*.5)));
 }
 const bridge=heel.clone().lerp(arc[0],.54).addScaledVector(toward,.07);
 const prior=history.at(-2)||heel,wind=prior.clone().lerp(heel,.70);
 const path=[wind,heel,bridge,...arc];
 const curve=new T.CatmullRomCurve3(path),rake=K.group(),segments=24,strip=6;
 const pink=[0xcb165c,0xffb9dc].map((color,i)=>{
  const g=new T.TubeGeometry(curve,segments,i?.040:.083,strip,false);
  const m=new T.Mesh(g,K.BM(color,i?.96:.79));m.castShadow=false;m.material.depthWrite=false;
  g.setDrawRange(0,strip*6*4);rake.add(m);return m;
 });
 rake.userData.tanCorpsFx=true;
 K.add(rake,e=>{
  const t=e.t,head=.20+.80*ease(clamp01(t/.093)),alpha=1-ease(clamp01((t-.135)/.142));
  pink.forEach((m,i)=>{m.geometry.setDrawRange(0,Math.min(segments,Math.ceil(head*segments))*(strip*6));m.material.opacity=alpha*(i?.96:.79);});
  return t<.278;
 });
 // A tiny visible contact bloom at the exact ankle distinguishes the start
 // from the forward-facing contour laid over the defender's shirt.
 const pin=K.group(),spark=K.ball(.074,0xffbad7,0,0,0,1);
 spark.material=K.BM(0xffbad7,.95);spark.material.depthWrite=false;spark.castShadow=false;pin.add(spark);
 pin.userData.tanCorpsFx=true;pin.position.copy(heel).addScaledVector(toward,.055);
 K.add(pin,e=>{const p=clamp01(e.t/.105);spark.material.opacity=.94*(1-p);spark.scale.set(1+.12*p,1.20-.42*p,1);return p<1;});
 const mid=arc[2];
 n.o.userData.nezukoContact={heel:heel.toArray(),path:path.map(p=>p.toArray()),targetNear:mid.toArray(),clear:Math.min(...arc.map(x=>x.clone().sub(center).dot(near))),time:K.now(),across:across.toArray(),center:center.toArray(),bodyWidth:Math.abs(across.x)*ext.x+Math.abs(across.z)*ext.z};
 K.at(.090,()=>{const at=mid.clone().addScaledVector(near,.05).add(K.V(0,-.075,0));
  nezukoPinkFlame(K,at,across,.88,.34);nezukoPinkSparks(K,mid,0xffaaca,5,.37,.26,true);
 });
}

MV.nezuko=(K,me,foe)=>{
 if(me.fig!=='tanjiro')return nezukoStockAssist(K,me,foe);const tw=K.toward(me);me.o.updateMatrixWorld(true);const bx=me.b.box;const from=bx?bx.getWorldPosition(K.V()):me.pos.clone().add(K.V(0,1,-tw*.3));
 const n=spawn(K,'nezuko',from,tw);n.o.scale.setScalar(.25);const land=me.pos.clone().add(K.V(.75,0,tw*.2)),kick=spotBy(K,me,foe,.32,.042),guard=me.pos.clone().add(K.V(.15,0,tw*.75));
 let planting=false;S3.supportCompanionOnDraw?.(K,n.o,"nezuko-grounded-assist",()=>planting);const heelTrail=[];K.add(K.group(),(e)=>{const t=e.t,b=n.b;planting=t>=.65&&t<1.05?"left-sole":(t>=.35&&t<.642)||(t>=1.052&&t<2.049);if(t<.35){const k=t/.35;n.o.position.lerpVectors(from,land,k);n.o.position.y=from.y*(1-k)+Math.sin(k*Math.PI)*.6;n.o.scale.setScalar(.25+.75*k)}
  else if(t<.65){n.o.position.lerpVectors(land,kick,ease((t-.35)/.3));n.o.position.y=0;face(n,foe.pos);legs(b,t,1)}
  else if(t<1.05){legs(b,0,0);n.o.position.copy(kick);face(n,foe.pos);const lift=ease(clamp01((t-.65)/.092)),snap=ease(clamp01((t-.75)/.085)),settle=ease(clamp01((t-.91)/.14));b.lR.rotation.x=(-1.84*lift-.58*snap)*(1-.84*settle);if(b.lRk)b.lRk.rotation.x=(1.12*lift-.99*snap)*(1-settle);b.lL.rotation.x=.14*lift;b.body.rotation.x=-.24*snap*(1-settle);// Subtle open hand counter-rake, timed to the authored kick; elbow stays
  // near the rib line and the hand isn't represented as armed or a second hit.
  const gather=ease(clamp01((t-.665)/.089)),swipe=ease(clamp01((t-.756)/.095)),rest=ease(clamp01((t-.909)/.138));
  n.pose.aL=(-.53*gather-.67*swipe)*(1-rest);n.pose.aLf=(-1.07*gather+.52*swipe)*(1-rest);
  n.pose.aLy=(.38*gather-.69*swipe)*(1-rest);n.pose.aLz=(-.71*gather+.39*swipe)*(1-rest);
  n.pose.aR=.21*snap;n.pose.aRz=.52*snap;
   if(t>=.716&&t<.90){heelTrail.push(nezukoHeel(K,n));if(heelTrail.length>5)heelTrail.shift();}
   if(!e.hit&&t>.82){
    e.hit=1;const heel=nezukoHeel(K,n);K.impact(.1,1.8);K.knock(foe,1.5,.5);
    nezukoContact(K,n,foe,heel,heelTrail);
   }}
  else if(t<1.4){b.lR.rotation.x=0;if(b.lRk)b.lRk.rotation.x=0;b.body.rotation.x=0;n.pose.aL=n.pose.aLf=n.pose.aLy=n.pose.aLz=n.pose.aR=n.pose.aRz=0;n.o.position.lerpVectors(kick,guard,ease((t-1.05)/.35));face(n,guard);legs(b,t,1)}
  else if(t<2.05){legs(b,0,0);n.o.position.copy(guard);n.o.rotation.y=tw>0?0:Math.PI;n.pose.aLz=-1.2;n.pose.aRz=1.2}
  else if(t<2.4){const k=(t-2.05)/.35;n.pose.aLz=n.pose.aRz=0;n.o.position.lerpVectors(guard,from,k);n.o.scale.setScalar(Math.max(.05,1-k*.8))}
  else{n.o.parent&&n.o.parent.remove(n.o);return false}return true});
 K.lamp(0xff6ab0,(e)=>e.t<2&&[foe.pos.clone().add(K.V(0,.8,0)),e.t<.82?0:Math.max(0,.22-(e.t-.82)*.7)],.85);return .82};
// Wisteria Charm (demons can't stand wisteria): he holds the little wisteria sachet out, and long clusters of purple
// wisteria blossom hang down out of the air around the demon, shedding petals and a faint purple haze over it.
MV.wisteria=(K,me,foe)=>{S3.tj.body(K,me,[[.4,{lean:.08}],[.8,{lean:.1,crouch:.05}],[1.2,{}]]);hold(K,me,{aL:-1.5,aLz:.1,aLf:-.4,look:.05},1.3);const sc=K.group(K.box(.09,.11,.06,0xa86ad0),K.box(.03,.05,.03,0xf2e8c8,0,.08,0));K.add(sc,(e)=>{sc.position.copy(K.hand(me,'aL',.04));return e.t<1.3});
 const p=foe.pos.clone(),cl=K.group();const racs=[];for(let i=0;i<9;i++){const a=i/9*Math.PI*2,R=.5+(i%2)*.3;const r=K.group();for(let j=0;j<10;j++){const s=1-j/12;for(const [dx,dz] of [[.05,0],[-.05,.04],[0,-.05]]){const c=K.box(.13*s,.09,.13*s,(j+(dx>0?1:0))%2?0xb48ae0:0x8a5ac8,dx*s,-j*.1,dz*s);c.castShadow=false;r.add(c)}}
  r.add(K.box(.26,.05,.26,0x3a6a3a,0,.06,0));r.position.set(Math.cos(a)*R,2.6,Math.sin(a)*R);r.userData.a=a;cl.add(r);racs.push(r)}for(let i=0;i<4;i++){const v=K.box(1.8,.06,.06,0x4a6a3a,0,2.68,0);v.rotation.y=i*.8;cl.add(v)}cl.position.copy(p);
 K.add(cl,(e)=>{racs.forEach((r,i)=>{const k=clamp01((e.t-.2-i*.05)/.35);r.scale.set(1,Math.max(.01,k),1);r.rotation.z=Math.sin(e.t*2+i)*.06});if(e.t>1.3)cl.position.y=(e.t-1.3)*1.5;return e.t<1.6});
 for(let i=0;i<16;i++)K.at(.4+i*.05,()=>{const pe=fxBox(K,.06,.015,.06,0xc8a0f0,.9);const st=p.clone().add(K.V((Math.random()-.5)*1.4,2,(Math.random()-.5)*1.4));pe.position.copy(st);K.add(pe,(e)=>{pe.position.y=st.y-e.t*1.6;pe.position.x=st.x+Math.sin(e.t*6)*.15;pe.rotation.y+=.2;return e.t<1.2&&pe.position.y>.05})});
 K.at(.8,()=>{const h=K.glow(.7,0xa070d8,.001);h.scale.set(1,1.5,1);h.castShadow=false;K.add(h,(e)=>{h.position.copy(K.chest(foe));h.material.opacity=.3*Math.sin(Math.min(1,e.t/.8)*Math.PI);return e.t<.8});K.knock(foe,.3,0);K.pose(foe,{lean:-.2,look:.2},.5)});return .8};
// Urokodaki's Fox Mask (the warding mask he wore through Final Selection): he lifts the mask to his face and settles it
// on; a warm glow comes over him while he breathes, then he slides it aside and it fades.
MV.onigiri=(K,me)=>{S3.tj.body(K,me,[[.4,{lean:-.05}],[.6,{lean:.1,crouch:.05}],[1.4,{lean:.06}],[2.0,{}]]);hold(K,me,{aL:-2.35,aLz:-.25,aLf:-1.75,look:.05},1.35);const m=foxMask(K);m.scale.setScalar(.01);m.userData.s=1.25;const hd=me.b.head,o0=me.o;
 K.add(m,(e)=>{if(me.o!==o0||!me.b.head)return false;me.o.updateMatrixWorld(true);const onFace=me.b.head.localToWorld(K.V(0,.15,.17)),q=me.b.head.getWorldQuaternion(new K.T.Quaternion());
  const k=clamp01((e.t-.15)/.35);m.scale.setScalar(1.25*Math.max(.01,Math.min(1,e.t/.15)));m.position.copy(K.hand(me,'aL',.05)).lerp(onFace,k);m.quaternion.copy(q);if(e.t>1.3){m.position.copy(me.b.head.localToWorld(K.V(.17,.2,.02)));m.rotateY(1.2);m.scale.setScalar(Math.max(.01,1-(e.t-1.3)/.3))}return e.t<1.6});
 K.at(.55,()=>{const gl=K.glow(.75,0xfff0c0,.001);gl.scale.set(.75,1.25,.75);gl.castShadow=false;K.add(gl,(e)=>{gl.position.copy(K.chest(me));gl.material.opacity=.2*Math.sin(Math.min(1,e.t/.8)*Math.PI);return e.t<.8})});return 0};
// Kasugai Crow: his crow swoops down out of the sky, circles over him cawing its orders, skims past his ear - and a
// gleam runs down his blade as he readies it - then beats back up into the sky.
MV.crow=(K,me)=>{S3.tj.body(K,me,[[1.2,{lean:-.08}],[1.35,{lean:-.12,twist:.15}],[1.9,{}]]);const n=spawn(K,'crow',me.pos.clone().add(K.V(3,4,0)),1);const b=n.b;n.o.scale.setScalar(1.7);
 K.add(K.group(),(e)=>{const t=e.t,c=me.pos.clone().add(K.V(0,2.1,0));let p;if(t<.4)p=me.pos.clone().add(K.V(3,4,0)).lerp(c.clone().add(K.V(.9,0,0)),t/.4);else if(t<1.3){const a=(t-.4)/.9*Math.PI*2;p=c.clone().add(K.V(Math.cos(a)*.9,Math.sin(a*2)*.1,Math.sin(a)*.9))}
  else if(t<1.5)p=c.clone().add(K.V(.9,0,0)).lerp(K.head(me).add(K.V(.35,.1,0)),(t-1.3)/.2);else p=K.head(me).add(K.V(.35,.1,0)).lerp(me.pos.clone().add(K.V(-2,5,-1)),(t-1.5)/.5);
  const prev=n.o.position.clone();n.o.position.copy(p);if(p.distanceTo(prev)>1e-4)n.o.rotation.y=Math.atan2(p.x-prev.x,p.z-prev.z);const fl=Math.sin(t*26)*.7;b.wL.rotation.z=fl;b.wR.rotation.z=-fl;
  b.body.children[2].rotation.x=Math.PI/2+(Math.sin(t*14)>.6?.4:0);if(t>=2){n.o.parent&&n.o.parent.remove(n.o);return false}return true});
 K.at(1.35,()=>{hold(K,me,{sw:-1.0,aR:-1.1,aRf:-.5},.6);const gl=fxBox(K,.1,.16,.1,0xffffff,.95);K.add(gl,(e)=>{const k=e.t/.4;me.o.updateMatrixWorld(true);const bl=me.b.blade;if(!bl)return false;gl.position.copy(bl.localToWorld(K.V(0,-.1-k*.65,.03)));gl.material.opacity=.95*(1-k*.6);return e.t<.4})});return 0};
// Zenitsu: Thunder Breathing, First Form: Thunderclap and Flash: Zenitsu stumbles in and crouches low, fast asleep
// (head nodding, a snot bubble swelling), hand on the hilt; yellow sparks crackle round his feet - then he is gone in a
// single zig-zag streak of lightning that rips through the enemy, and stands past it sliding his sword home.
MV.zenitsu=(K,me,foe)=>{const tw=K.toward(me),spot=side(K,me,1.1,.4),past=foe.pos.clone().add(K.V(.5,0,-tw*-1.3)),ent=spot.clone().add(K.V(2.6,0,tw*.4));const n=spawn(K,'zenitsu',ent,tw);const b=n.b;
 enterRun(K,n,ent,spot,0,.4);let bub=null;
 K.at(.42,()=>{face(n,foe.pos);b.body.rotation.x=.45;b.head.rotation.x=.45;b.lL.rotation.x=-.9;b.lR.rotation.x=.7;n.pose.aR=-.6;n.pose.aRz=-.7;n.pose.aL=-.4;n.pose.aLz=.6;
  bub=new K.T.Mesh(new K.T.IcosahedronGeometry(.05,1),K.BM(0xd8f0ff,.6));K.add(bub,(e)=>{n.o.updateMatrixWorld(true);bub.position.copy(b.head.localToWorld(K.V(.03,.06,.17)));bub.scale.setScalar(1+Math.sin(e.t*4)*.6+e.t);b.head.rotation.x=.45+Math.sin(e.t*4)*.08;return e.t<.55})});
 for(let i=0;i<6;i++)K.at(.5+i*.07,()=>{const p=n.o.position.clone().add(K.V((Math.random()-.5)*.5,.1,(Math.random()-.5)*.5));const g=bolt(K,p,p.clone().add(K.V((Math.random()-.5)*.4,.35,(Math.random()-.5)*.4)),0xffe04a,3,.04);K.add(g,(e)=>e.t<.08)});
 K.lamp(0xffe04a,(e)=>e.t<1.5&&[n.o.position.clone().add(K.V(0,.6,0)),e.t<.5?0:e.t<1?.5:e.t<1.1?1:Math.max(0,1-(e.t-1.1)/.4)],2);
 K.at(1.0,()=>{const a=n.o.position.clone().add(K.V(0,.5,0)),c=past.clone().add(K.V(0,.5,0));const g=bolt(K,a,c,0xffe04a,8,.1);K.add(g,(e)=>{g.children.forEach(m=>m.material.opacity=.95*(1-e.t/.35));return e.t<.35});
  n.o.position.copy(past);n.o.rotation.y=Math.atan2(-tw*0+0,-tw);b.body.rotation.x=.5;b.head.rotation.x=.1;b.grip.visible=true;n.pose.aR=-1.4;n.pose.aRz=.4;b.lL.rotation.x=-1.0;b.lR.rotation.x=.9});
 K.at(1.05,()=>{K.impact(.14,2.2);K.knock(foe,1.8,.6);K.ring(K.chest(foe),0xfff4a0,1.4,.3,.4);K.scorch(foe.pos,.6,0x2a2a1a,.4,5)});
 K.at(1.6,()=>{b.grip.visible=false;(n.pose.aR=0,n.pose.aRz=0);(n.pose.aL=0,n.pose.aLz=0);b.body.rotation.x=0;b.lL.rotation.x=b.lR.rotation.x=0});S3.ex(K,n,me,1.8,'thunder',{});return 1.05};
// Inosuke: Beast Breathing, Second Fang: Slice (he crosses both jagged swords and scissors them through the target):
// Inosuke charges in bent low like a boar, leaps, crosses his chipped blades over his head and shears them apart through
// the enemy - twice - leaving an X of torn air.
MV.inosuke=(K,me,foe)=>{const tw=K.toward(me),ent=side(K,me,3,.3),spot=spotBy(K,me,foe,.95,.15);const n=spawn(K,'inosuke',ent,tw);const b=n.b;
 K.add(K.group(),(e)=>{const t=e.t;if(t<.55){const k=t/.55;n.o.position.lerpVectors(ent,spot,ease(k));n.o.position.y=k>.6?Math.sin((k-.6)/.4*Math.PI)*.6:0;face(n,spot);legs(b,t,1.2);b.body.rotation.x=.9;n.pose.aL=n.pose.aR=.4}
  else if(t<1.4){face(n,foe.pos);n.o.position.copy(spot);legs(b,0,0);b.body.rotation.x=.15;const cy=((t-.55)%.42)/.42;const up=cy<.45;n.pose.aL=n.pose.aR=up?-2.7:-1.0;n.pose.aLz=up?-.55:.9;n.pose.aRz=up?.55:-.9;
   if(!up&&!e['h'+Math.floor((t-.55)/.42)]){e['h'+Math.floor((t-.55)/.42)]=1;K.impact(.08,1.6);K.knock(foe,.8,.3);const c=K.chest(foe);for(const sgn of [-1,1]){const s=fxBox(K,.12,1.8,.06,sgn>0?0xcfe6ff:0x9ab8e0,.95);s.position.copy(c);s.rotation.set(0,0,sgn*.75);s.rotateY(tw>0?0:Math.PI);K.add(s,(e2)=>{s.material.opacity=.95*(1-e2.t/.3);s.scale.y=1+e2.t;return e2.t<.3})}}}
  else if(t<1.9){(n.pose.aL=0,n.pose.aLz=0);(n.pose.aR=0,n.pose.aRz=0);b.body.rotation.x=.9;const k=(t-1.4)/.5;const out=spot.clone().add(K.V(3,0,tw*.5));n.o.position.lerpVectors(spot,out,k);face(n,out);legs(b,t,1.2)}
  else{n.o.parent&&n.o.parent.remove(n.o);return false}return true});return .95};
// Hinokami Kagura: Dragon Sun Halo Head Dance (wiki: a continuous attack shaped like a flaming sun dragon): Tanjiro
// weaves round the enemy in one unbroken, flowing run and the fire trailing his blade becomes a long dragon of flame
// with a halo like the sun behind its head, coiling round the demon and cutting again and again.
MV.sun_halo=(K,me,foe)=>{const home=me.pos.clone(),tw=K.toward(me),c=foe.pos.clone();me.flags.hold=K.now()+2.3;const path=[];
 for(let i=0;i<=40;i++){const k=i/40,a=k*Math.PI*2.6;const R=1.25-k*.25;path.push(i<4?home.clone().lerp(c.clone().add(K.V(Math.sin(0)*R,0,-Math.cos(0)*R*tw)),i/4):c.clone().add(K.V(Math.sin(a)*R,0,-Math.cos(a)*R*tw)))}
 const curve=new K.T.CatmullRomCurve3(path);const pts=path.map((p,i)=>p.clone().add(K.V(0,.95+Math.sin(i*.5)*.25,0)));const rb=ribbon(K,pts,{kind:'fire',r:.21,seg:80});
 const head=K.group(K.glow(.26,0xff8a1a,.9),K.glow(.16,0xffe060,1),K.box(.3,.12,.18,0xd8401a),K.cone(.06,.28,0xffb040,-.1,.12,-.1,4),K.cone(.06,.28,0xffb040,.1,.12,-.1,4));head.children.forEach(m=>{m.castShadow=false;if(m.material&&!m.material.transparent){m.material=K.BM(m.material.color.getHex(),.95)}});
 const halo=new K.T.Mesh(new K.T.TorusGeometry(.42,.05,4,24),K.BM(0xffd040,.9));halo.castShadow=false;head.add(halo);halo.position.z=-.12;
 hold(K,me,{crouch:.12,lean:.25},1.6);
 S3.sword.cut(K,me,[[0,{h:[.12,-.05,.55],d:[0,.25,1]}],[.4,{h:[.5,.3,.3],d:[.9,.1,-.3]}],[.5,{h:[-.2,.3,.9],d:[-.6,0,.8],ease:'snap'}],[.7,{h:[-.45,.45,.4],d:[-.7,.6,-.3]}],[.8,{h:[.2,.05,.9],d:[.5,-.3,.8],ease:'snap'}],
  [1.0,{h:[.5,.3,.3],d:[.9,.1,-.3]}],[1.1,{h:[-.2,.3,.9],d:[-.6,0,.8],ease:'snap'}],[1.27,{h:[.03,.7,0],d:[0,.3,-.95]}],[1.35,{h:[.03,.1,1],d:[0,-.3,1],ease:'snap'}],[1.6,{h:[.12,-.05,.55],d:[0,.2,1]}]],{two:1,blend:.1});bladeFire(K,me,1.6);
 K.lamp(0xff8a2a,(e)=>e.t<2.1&&[c.clone().add(K.V(0,1,0)),e.t<.2?e.t/.2*.8:e.t<1.6?.9:Math.max(0,.9-(e.t-1.6)/.5)],2.4);
 K.add(rb,(e)=>{const k=clamp01(e.t/1.4);const p=curve.getPoint(k);me.pos.copy(p);me.vel.set(0,0,0);const nx=curve.getPoint(Math.min(1,k+.02));me.o.rotation.y=Math.atan2(c.x-p.x,c.z-p.z);rb.grow(clamp01((e.t-.5)/1.2),k);
  const hp=rb.curve.getPoint(k),hn=rb.curve.getPoint(Math.min(1,k+.02));head.position.copy(hp);head.lookAt(hn.distanceTo(hp)>1e-4?hn:hp.clone().add(K.V(0,0,1)));head.scale.setScalar(1.7);head.visible=e.t<1.5;
  for(let q=0;q<2;q++){const u=Math.random()*k;const p=rb.curve.getPoint(u);const tg=K.cone(.11,.45,q?0xffb040:0xff6a1a,0,0,0,4);tg.material=K.BM(q?0xffb040:0xff6a1a,.9);tg.castShadow=false;tg.position.copy(p).add(K.V(0,.17,0));K.add(tg,(e2)=>{tg.position.y+=.015;tg.scale.setScalar(Math.max(.01,1-e2.t/.3));return e2.t<.3})}
  if(Math.random()<.5)embers(K,hp,1);if(e.t>=1.4){me.o.rotation.y=me.face;S3.hopTo(me,home);return false}return true});
 K.add(head,(e)=>e.t<1.5);
 for(const t of [.5,.8,1.1,1.35])K.at(t,()=>{K.impact(.08,1.6);K.knock(foe,.2,.4);embers(K,K.chest(foe),6)});K.at(1.4,()=>K.scorch(c,1.1,0x2a140c,.55,7));return .5};
// Hinokami Kagura: Clear Blue Sky (wiki: a vertical body spin producing a 360-degree slash): he leaps in close and
// cartwheels through the air in a full circle, the flaming blade carving a complete ring of fire that bursts open on
// the enemy as he lands.
MV.thirteenth=(K,me,foe)=>{const home=me.pos.clone(),spot=spotBy(K,me,foe,1.25),o0=me.o,rf=me.face;me.flags.hold=K.now()+1.4;bladeFire(K,me,1.0);
 // Clear Blue Sky (wiki: he spins and twists his upper body in a circle for a 360-degree slash, leaving two rings of fire
 // round him): a short hop in, the burning blade held straight out at his side, and one full turn of the body in the air;
 // the tip and the middle of the blade each leave a ring of fire
 dash(K,me,home,spot,.05,.25);
 swing(K,me,[[0,{crouch:.2,twist:.8,aL:-.5,aLz:-.4,aLf:-.6}],[.3,{crouch:.1,twist:.5,aL:-1.3,aLz:-1.2,aLf:-.1,lL:-.4,lR:.2}],[.74,{twist:.5,aL:-1.3,aLz:-1.2}],[.9,{crouch:.16,twist:0,aL:-.6,aLz:-.3,lL:0,lR:0}]],{hold:.05});
 // the blade held straight out from his fist at his side, edge leading, through the whole turn
 S3.sword.cut(K,me,[[0,{h:[.45,.15,-.15],d:[.4,.1,-.9]}],[.3,{h:[.85,.25,.25],d:[.95,.05,.3]}],[.74,{h:[.85,.25,.25],d:[.95,.05,.3]}],[.9,{h:[.2,-.05,.6],d:[0,-.2,1]}]],{blend:.1});
 K.at(.3,()=>{me.vel.y=3.6;K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.42);me.o.rotation.y=rf+k*k*(3-2*k)*Math.PI*2*(K.toward(me)>0?-1:1);if(k>=1){me.o.rotation.y=rf;return false}return true})});
 trail(K,me,.32,.74,{kind:'fire',r:.14,life:.5,at:.95});trail(K,me,.36,.74,{kind:'fire',r:.1,life:.5,at:.45});
 K.lamp(0xff7a2a,(e)=>e.t<1.3&&[spot.clone().add(K.V(0,1.3,0)),e.t<.3?0:e.t<.85?1:Math.max(0,1-(e.t-.85)/.45)],1.3);
 K.at(.52,()=>{K.impact(.1,1.8);K.knock(foe,1.3,.5);embers(K,K.chest(foe),10)});K.hop(me,home,1.0);return .52};
// Severing Strike - Water Breathing, Fifth Form: Blessed Rain After the Drought (wiki: a merciful strike that kills
// with little pain, for an enemy who has given up): a soft rain begins to fall round the demon; Tanjiro walks in
// quietly and makes one gentle, clean cut at the neck - the falling drops hang still for a moment, then fall.
MV.severing=(K,me,foe)=>{const home=me.pos.clone(),spot=spotBy(K,me,foe,1.0,-.1);me.flags.hold=K.now()+1.7;const p=foe.pos.clone();
 for(let i=0;i<26;i++){const d=fxBox(K,.03,.16,.03,0xbfe2ff,.8);const st=p.clone().add(K.V((Math.random()-.5)*2.2,2.6+Math.random()*1.5,(Math.random()-.5)*2.2));d.position.copy(st);
  K.add(d,(e,dt)=>{const still=e.t>.82&&e.t<1.1;if(!still)d.position.y-=dt*(3+(i%3));if(d.position.y<.05)d.position.y=st.y;d.material.color.setHex(still?0xffffff:0xbfe2ff);return e.t<1.5})}
 // no rush and no wind-up: he walks in with the blade lowered, then one soft one-handed backhand stroke from his left to
 // his right at the neck, body barely turning; he lowers the sword and bows his head
 K.at(.1,()=>K.add(K.group(),(e)=>{me.pos.lerpVectors(home,spot,Math.min(1,e.t/.6));me.vel.set(0,0,0);return e.t<.6}));
 swing(K,me,[[0,{aL:-.1,aLf:-.2,look:-.05}],[.66,{look:-.05}],[.76,{twist:-.35}],[.9,{twist:.35}],[1.2,{twist:0,look:-.3}],[1.4,{look:-.3}]],{hold:.1,rate:20});
 // one hand, no wind-up: the blade lowered as he walks in, a small turn of the wrist brings it across to his left, then
 // a soft level backhand through the neck and on out to his right; he lowers it again
 S3.sword.cut(K,me,[[0,{h:[.3,-.45,.25],d:[.1,-.6,.8]}],[.66,{h:[.3,-.45,.28],d:[.1,-.6,.8]}],[.75,{h:[-.3,.15,.4],d:[-.9,.1,.25]}],[.84,{h:[.1,.3,.95],d:[.45,.05,1],ease:'snap'}],
  [.93,{h:[.6,.3,.45],d:[1,0,-.1],ease:'out'}],[1.2,{h:[.3,-.45,.3],d:[.15,-.7,.7]}],[1.4,{h:[.3,-.45,.3],d:[.15,-.7,.7]}]],{blend:.05});
 legsWalk(K,me,.1,.6);trail(K,me,.76,.92,{kind:'calm',r:.07,life:.35});
 K.at(.83,()=>{K.impact(.06,1.2);K.knock(foe,.5,.1);const c=K.chest(foe).add(K.V(0,.3,0));for(let i=0;i<6;i++){const sh=fxBox(K,.08,.06,.04,0xd8ecff,.95);const v=K.V((Math.random()-.5)*1.5,1+Math.random(),(Math.random()-.5)*1.5);sh.position.copy(c);K.add(sh,(e,dt)=>{v.y-=9.8*dt;sh.position.addScaledVector(v,dt);sh.rotation.x+=dt*8;return e.t<.6&&sh.position.y>.05})}});
 K.hop(me,home,1.45);return .83};
// Water Breathing, Tenth Form: Constant Flux (wiki: a continuous attack shaped like a water dragon that grows stronger
// with each rotation): he spins again and again and the water trailing his blade coils round him into a dragon that
// swells bigger with every turn, then the water dragon lunges and crashes down on the enemy.
function waterHead(K){const h=K.group(fxBox(K,.36,.24,.42,WATER,.95),fxBox(K,.3,.08,.34,WATER2,.95),fxBox(K,.06,.06,.03,0xffffff,1),fxBox(K,.06,.06,.03,0xffffff,1),fxBox(K,.08,.24,.08,FOAM,1),fxBox(K,.08,.24,.08,FOAM,1),fxBox(K,.32,.06,.3,WATER2,.9));
 h.children[1].position.set(0,-.1,.08);h.children[2].position.set(-.1,.08,.2);h.children[3].position.set(.1,.08,.2);h.children[4].position.set(-.12,.2,-.12);h.children[4].rotation.x=-.6;h.children[5].position.set(.12,.2,-.12);h.children[5].rotation.x=-.6;h.children[6].position.set(0,-.18,.1);return h}
MV.constant_flux=(K,me,foe)=>{const tw=K.toward(me),c=me.pos.clone(),o0=me.o,rf=me.face;me.flags.hold=K.now()+2;const pts=[];
 for(let i=0;i<=60;i++){const k=i/60,a=k*Math.PI*5,R=.7+k*.9;pts.push(c.clone().add(K.V(Math.sin(a)*R,.6+k*1.2,Math.cos(a)*R)))}
 const foeC=K.chest(foe);for(let i=1;i<=12;i++)pts.push(pts[60].clone().lerp(foeC,i/12).add(K.V(0,Math.sin(i/12*Math.PI)*.8,0)));
 const rb=ribbon(K,pts,{r:.17,seg:110});const scl=pts.map((p,i)=>i);const head=waterHead(K);swing(K,me,[[0,{crouch:.15,aL:-1.3,aLz:-1.0,aLf:-.1}],[.95,{crouch:.15,aL:-1.3,aLz:-1.0}],[1.05,{crouch:.05,lean:-.1}],[1.18,{crouch:.25,lean:.35}],[1.45,{crouch:.1,lean:.1}]],{hold:.05});
 S3.sword.cut(K,me,[[0,{h:[.8,.25,.3],d:[.9,.05,.4]}],[.95,{h:[.8,.25,.3],d:[.9,.05,.4]}],[1.05,{h:[.03,.74,-.05],d:[0,.15,-1],two:1}],[1.18,{h:[.03,.1,1],d:[0,-.3,1],two:1,ease:'snap'}],[1.45,{h:[.1,-.1,.8],d:[0,-.35,.9],two:1}]],{blend:.1});
 K.add(rb,(e)=>{const k=clamp01(e.t/1.2);rb.grow(clamp01((e.t-.7)/.6),k);const s=1+k*1.2;const hp=rb.curve.getPoint(k),hn=rb.curve.getPoint(Math.min(1,k+.01));head.position.copy(hp);head.lookAt(hn);head.scale.setScalar(1+k*1.6);
  if(me.o===o0&&e.t<.95)me.o.rotation.y=rf+e.t/.95*Math.PI*6;else if(me.o===o0)me.o.rotation.y=rf;if(Math.random()<.6)spray(K,hp,Math.random()<.5?FOAM:WATER2);return e.t<1.9});
 K.add(head,(e)=>e.t<1.2);
 K.at(1.15,()=>{K.impact(.16,2.6);K.knock(foe,2,.7);splash(K,foeC,18,1.4);K.dust(foe.pos,6,.25,0x6a8ab0)});return 1.15};
// Demon Slayer Mark (it grows out of the scar on his forehead when he pushes past his limits; his blade turns crimson):
// he staggers, grits his teeth and straightens - the scar spreads into a flame-shaped mark across his forehead, heat
// shimmers round him and the black blade turns crimson red.
MV.slayer_mark=(K,me)=>{const b=me.b,o0=me.o;hold(K,me,{lean:.3,look:-.35,crouch:.18},.45);K.at(.45,()=>hold(K,me,{lean:-.1,look:.12,crouch:.05},.7));
 K.at(.5,()=>{if(me.o!==o0)return;b.mark.visible=true;b.mark.scale.setScalar(.01);setBlade(me,0xb0141e);K.add(K.group(),(e)=>{if(me.o!==o0)return false;b.mark.scale.setScalar(Math.max(.01,Math.min(1,e.t/.4)));if(e.t>3.5){b.mark.visible=false;setBlade(me,null);return false}return true})});
 K.at(.5,()=>{for(let i=0;i<10;i++)K.at(i*.06,()=>{const h=fxBox(K,.12,.04,.04,0xff7a5a,.5);const p=K.head(me).add(K.V((Math.random()-.5)*.5,.1,(Math.random()-.5)*.3));h.position.copy(p);K.add(h,(e)=>{h.position.y+=.012;h.material.opacity=.5*(1-e.t/.5);return e.t<.5})});
  const gl=K.glow(.5,0xff4a3a,.001);gl.castShadow=false;K.add(gl,(e)=>{gl.position.copy(K.head(me));gl.material.opacity=.22*Math.sin(Math.min(1,e.t/.7)*Math.PI);return e.t<.7})});
 K.lamp(0xff4a3a,(e)=>e.t<1.3&&[K.head(me),e.t<.5?0:Math.max(0,.6-(e.t-.5)*.75)],1.2);return 0};
// Giyu Tomioka: Water Breathing, Eleventh Form: Dead Calm (vsbattles: it negated Akaza's hundred-blow final form):
// Giyu steps up beside Tanjiro with his blade lowered and the ground under him turns to perfectly still water; the
// demon's attacks fly in and are cut apart the moment they cross its edge - then Giyu flows forward and cuts.
MV.giyu=(K,me,foe)=>{const tw=K.toward(me),spot=side(K,me,1.0,.6),ent=spot.clone().add(K.V(2.6,0,tw*.4));const n=spawn(K,'giyu',ent,tw);const b=n.b;enterRun(K,n,ent,spot,0,.4);
 K.at(.42,()=>{face(n,foe.pos);const disc=new K.T.Mesh(new K.T.CircleGeometry(1.7,40),K.BM(0x7ab8f0,.45));disc.rotation.x=-Math.PI/2;const rim=new K.T.Mesh(new K.T.RingGeometry(1.62,1.72,40),K.BM(0xffffff,.85));rim.rotation.x=-Math.PI/2;
  const dg=K.group(disc,rim);dg.position.copy(spot).setY(.1);dg.scale.setScalar(.01);K.add(dg,(e)=>{dg.scale.setScalar(Math.max(.01,Math.min(1,e.t/.3))*(e.t>1?Math.max(.01,1-(e.t-1)/.3):1));return e.t<1.3})});
 for(let i=0;i<4;i++)K.at(.55+i*.14,()=>{const from=K.chest(foe).add(K.V((Math.random()-.5)*.8,(Math.random()-.5)*.4,0)),to=spot.clone().add(K.V((Math.random()-.5)*.4,1,0));const dir=to.clone().sub(from).normalize(),cut=to.clone().sub(dir.clone().multiplyScalar(1.7));
  const w=K.T&&new K.T.Mesh(new K.T.TorusGeometry(.25,.05,4,16),K.BM(0xd8f0ff,.9));w.castShadow=false;w.position.copy(from);w.lookAt(to);K.add(w,(e)=>{const k=Math.min(1,e.t/.22);w.position.lerpVectors(from,cut,k);if(k>=1){for(let j=0;j<4;j++){const s=fxBox(K,.06,.06,.06,0xd8f0ff,.9);const v=K.V((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2);s.position.copy(cut);K.add(s,(e2,dt)=>{s.position.addScaledVector(v,dt);return e2.t<.25})}
   const sl=fxBox(K,.04,.04,.6,0xffffff,.95);sl.position.copy(cut);sl.lookAt(cut.clone().add(K.V(1,1,0)));K.add(sl,(e2)=>{sl.material.opacity=.95*(1-e2.t/.15);return e2.t<.15});return false}return true})});
 K.at(.42,()=>S3.sword.cut(K,n,[[0,{h:[.35,-.3,.35],d:[.2,-.45,.9]}],[.62,{h:[.36,-.3,.34],d:[.2,-.45,.9]}],[.72,{h:[.55,.15,.1],d:[.9,.1,-.4],twist:.4}],[.79,{h:[.4,.15,.65],d:[.75,0,.65],ease:'in'}],[.83,{h:[-.1,.15,.95],d:[-.85,0,.5],twist:-.5,lean:.3,ease:'snap'}],[.93,{h:[-.5,.1,.45],d:[-.9,0,-.3],ease:'out'}],[1.1,{h:[.3,-.3,.35],d:[.2,-.5,.85],twist:0,lean:0}]],{friend:true,blend:.1}));
 const hitAt=spotBy(K,me,foe,.9,.25);K.at(1.15,()=>{K.add(K.group(),(e)=>{n.o.position.lerpVectors(spot,hitAt,ease(Math.min(1,e.t/.12)));return e.t<.12});
  stroke(K,arc(K,me,hitAt.clone().add(K.V(0,1,0)),.9,-1.4,1.4,'h',20),{r:.1},.12,.45)});
 K.at(1.25,()=>{K.impact(.1,1.6);K.knock(foe,1.2,.3);splash(K,K.chest(foe),10)});K.at(1.55,()=>{n.pose.aR=0});S3.ex(K,n,me,1.6,'walk',{speed:3.2,legs:.6});return 1.25};
// Kyojuro Rengoku: Flame Breathing, Fifth Form: Flame Tiger: Rengoku strides up, raises his sword high in both hands
// and swings - a huge tiger made of fire bounds out of the stroke, jaws open, and pounces on the enemy.
function flameTiger(K){const T=K.T,g=K.group(),parts={},geo=new T.IcosahedronGeometry(1,1);
 // one flame body (the owner: never stacked fire shapes): every part is the same three nested layers (dark-red rim, orange
 // body, yellow core) and they overlap into a single silhouette; tongues of fire lick off the back and tail
 const LAY=[[1,0xc8281a,.55],[.82,0xff7a1a,.9],[.55,0xffd24a,1]];
 const blob=(par,sx,sy,sz,x,y,z,rx=0)=>{const b=K.group();b.position.set(x,y,z);b.rotation.x=rx;for(const [k,c,o] of LAY){const m=new T.Mesh(geo,K.BM(c,o));m.scale.set(sx*k,sy*k,sz*(k*.5+.5));m.castShadow=false;b.add(m)}par.add(b);return b};
 blob(g,.5,.42,.95,0,0,0);blob(g,.58,.5,.5,0,.08,.6);parts.head=K.group();parts.head.position.set(0,.3,1.12);g.add(parts.head);
 blob(parts.head,.4,.36,.38,0,0,0);blob(parts.head,.22,.13,.24,0,-.04,.36);
 parts.jaw=K.group();parts.jaw.position.set(0,-.14,.12);parts.head.add(parts.jaw);blob(parts.jaw,.2,.07,.24,0,-.04,.2);
 for(const x of [-.2,.2]){const ear=K.cone(.1,.24,0xff7a1a,x,.34,-.05,4);ear.material=K.BM(0xff7a1a,.95);ear.castShadow=false;parts.head.add(ear);
  const eye=K.box(.09,.05,.04,0xffffff,x*.65,.1,.33);eye.material=K.BM(0xfffbe0,1);parts.head.add(eye);
  const f1=K.cone(.03,.12,0xffffff,x*.45,-.12,.5,4);f1.material=K.BM(0xffffff,1);f1.rotation.x=Math.PI;parts.head.add(f1)}
 parts.legs=[];for(const [x,z,r0] of [[-.3,.75,-.9],[.3,.75,-.9],[-.3,-.6,.9],[.3,-.6,.9]]){const L=K.group();L.position.set(x,-.15,z);L.rotation.x=r0;g.add(L);blob(L,.15,.42,.15,0,-.32,0);L.userData.r0=r0;parts.legs.push(L)}
 parts.tongues=[];const tg=(x,y,z,rx,h)=>{const c=K.cone(.13,h,0xff6a1a,x,y,z,4);c.material=K.BM(0xff6a1a,.9);c.rotation.x=rx;c.castShadow=false;g.add(c);parts.tongues.push(c)};
 for(let k=0;k<6;k++)tg((k%2?.14:-.14),.4,.85-k*.33,-.55,.6);for(let k=0;k<4;k++){const c=K.cone(.11,.45,0xff8a1a,(k%2?.45:-.45),.05,.6-k*.4,4);c.material=K.BM(0xff8a1a,.85);c.rotation.z=(k%2?-1:1)*1.1;c.rotation.x=-.4;c.castShadow=false;g.add(c);parts.tongues.push(c)}for(let k=0;k<4;k++)tg(0,.15+k*.08,-1.0-k*.3,-1.2,.55-k*.06);
 g.userData.parts=parts;
 g.userData.anim=(t,reach,open)=>{g.children.forEach((c,i)=>{if(c.isGroup&&!c.userData.r0)c.scale.set(1+Math.sin(t*23+i)*.05,1+Math.sin(t*19+i*2)*.07,1)});
  parts.jaw.rotation.x=.15+open*.6;parts.legs.forEach((L,i)=>{L.rotation.x=L.userData.r0*(i<2?1+reach*.5:1-reach*.2)+Math.sin(t*12+i)*.06});
  parts.tongues.forEach((c,i)=>{c.scale.y=.6+Math.abs(Math.sin(t*(10+i)+i))*.8})};return g}

MV.rengoku=(K,me,foe)=>{const tw=K.toward(me),spot=side(K,me,1.0,.5),ent=spot.clone().add(K.V(2.6,0,tw*.4));const n=spawn(K,'rengoku',ent,tw);const b=n.b;enterRun(K,n,ent,spot,0,.4);
 // Flame Breathing, Fifth Form: Flame Tiger: Rengoku plants his feet, swings the burning sword up over his head and
 // brings it down and through in one huge stroke; a tiger of fire bursts out of the swing, bounds across and pounces,
 // forepaws reaching, jaws wide, and explodes over the demon
 K.at(.42,()=>{face(n,foe.pos);S3.sword.cut(K,n,[[0,{h:[.3,.1,.5],d:[.2,.3,1],two:1}],[.25,{h:[.05,.72,.12],d:[0,.7,-.7],two:1,lean:-.1,ease:'io'}],[.4,{h:[.05,.74,.1],d:[0,.66,-.75],two:1}],[.46,{h:[.05,.6,.4],d:[0,1,.2],two:1,ease:'in'}],[.5,{h:[.05,.1,.95],d:[0,-.1,1],two:1,lean:.3,crouch:.15,lL:-.4,lR:.3,ease:'snap'}],[.6,{h:[.05,-.15,.85],d:[0,-.6,.8],two:1,lean:.35,crouch:.18,ease:'out'}],[.85,{h:[.05,-.16,.84],d:[0,-.62,.78],two:1}],[1.05,{h:[.3,-.25,.4],d:[.2,-.55,.8],two:0,lean:0,crouch:0,lL:0,lR:0}]],{friend:true,blend:.1})});K.at(.45,()=>bladeFire(K,n,.75));
 K.lamp(0xff7a1a,(e)=>e.t<1.9&&[n.o.position.clone().add(K.V(0,1.3,0)),e.t<.5?0:e.t<.85?(e.t-.5)/.35*.6:e.t<1.35?1:Math.max(0,1-(e.t-1.35)/.5)],1.6);
 
 K.at(.92,()=>{const tg=flameTiger(K);const from=n.o.position.clone().add(K.V(0,.9,tw*.6)),to=foe.pos.clone().add(K.V(0,1.0,-tw*.2));tg.position.copy(from);tg.rotation.order='YXZ';tg.rotation.y=Math.atan2(to.x-from.x,to.z-from.z);tg.scale.setScalar(.3);
  K.add(tg,(e)=>{const k=Math.min(1,e.t/.42);tg.position.lerpVectors(from,to,k);tg.position.y+=Math.sin(k*Math.PI)*1.0;tg.scale.setScalar(.3+ease(Math.min(1,e.t/.25))*1.05);tg.rotation.x=lerp(-.35,.3,k);
   tg.userData.anim(e.t,k,Math.min(1,k*1.4));if(Math.random()<.8)embers(K,tg.position.clone().add(K.V(0,-.2,0)),1);
   if(e.t>.42){const f=(e.t-.42)/.25;tg.scale.multiplyScalar(1+f*.3);tg.children.forEach(c=>c.traverse(m=>{if(m.material)m.material.opacity=Math.max(0,(m.material.userData.o0??(m.material.userData.o0=m.material.opacity))*(1-f))}))}return e.t<.67})});
 K.at(1.32,()=>{K.impact(.16,2.6);K.knock(foe,1.8,.8);embers(K,K.chest(foe),18);K.scorch(foe.pos,1,0x2a140c,.6,7);const fb=flameBody(K,.7,2.2);fb.position.copy(foe.pos);K.add(fb,(e)=>{fb.userData.flick(e.t);fb.scale.setScalar(Math.max(.01,1-e.t/.5));return e.t<.5})});
 K.at(1.5,()=>{n.rate=14;n.pose.aR=n.pose.aL=0;n.pose.aLz=0;n.pose.gx=-1.2});S3.ex(K,n,me,1.65,'leap',{pre:'fist',h:4,dist:8,tick:(n)=>{if(Math.random()<.6)S3.ex.puff(K,n.o.position.clone().add(K.V(0,.5,0)),Math.random()<.5?0xff8a2a:0xffc060,.1,.35,K.V(0,.6,0))}});return 1.32};
// Kanao Tsuyuri: Flower Breathing, Fifth Form: Peonies of Futility (nine rapid strikes in the shape of a peony): Kanao
// darts in and her pink blade flicks out nine quick curved cuts round the enemy that open like the petals of a peony,
// pink petals scattering.
MV.kanao=(K,me,foe)=>{const tw=K.toward(me),ent=side(K,me,2.8,.2),spot=spotBy(K,me,foe,1.0,.35);const n=spawn(K,'kanao',ent,tw);n.rate=45;const b=n.b;enterRun(K,n,ent,spot,0,.32);
 const c=K.chest(foe).add(K.V(0,.15,0));K.at(.34,()=>{face(n,foe.pos);const ks=[[0,{h:[.2,-.1,.55],d:[.3,0,1]}]];for(let i=0;i<9;i++)ks.push([.02+i*.05,i%2?{h:[-.25,-.05,.85],d:[-.6,-.4,.7],ease:'snap'}:{h:[.38,.3,.78],d:[.7,.45,.55],ease:'snap'}]);ks.push([.62,{h:[.15,-.15,.5],d:[.2,-.2,1]}]);S3.sword.cut(K,n,ks,{friend:true,blend:.04})});
 for(let i=0;i<9;i++)K.at(.36+i*.05,()=>{const a=i/9*Math.PI*2;const pts=[];for(let j=0;j<=8;j++){const u=j/8,r=.15+Math.sin(u*Math.PI)*.55;const aa=a+(u-.5)*.5;pts.push(c.clone().add(K.V(Math.cos(aa)*r,Math.sin(aa)*r,-tw*.1)))}
  stroke(K,pts,{kind:'petal',r:.06,seg:16},.06,.5);if(i%3===0){K.impact(.04,.8);K.knock(foe,.2,.1)}});
 for(let i=0;i<12;i++)K.at(.5+i*.04,()=>{const pe=fxBox(K,.07,.015,.05,i%2?0xf2a0c8:0xffd0ea,.95);const v=K.V((Math.random()-.5)*2,Math.random()*1.2,(Math.random()-.5)*2);pe.position.copy(c);K.add(pe,(e,dt)=>{v.y-=2*dt;pe.position.addScaledVector(v,dt);pe.rotation.y+=dt*6;return e.t<.8&&pe.position.y>.05})});
 S3.ex(K,n,me,1.05,'run',{pre:'coin',speed:8});return .85};
// Hinokami Kagura: Fire Wheel (wiki: a leap behind the opponent and a flaming circular spin): he vaults up over the
// enemy, somersaulting forward in mid-air so the burning blade draws a great wheel of fire down onto it from above and
// behind, and lands on the far side.
MV.fire_wheel=(K,me,foe)=>{const home=me.pos.clone(),tw=K.toward(me),over=foe.pos.clone().add(K.V(0,0,tw*1.0)),o0=me.o;me.flags.hold=K.now()+1.8;bladeFire(K,me,1.05);
 // Fire Wheel (wiki: a flip into the air that carries him behind the opponent, ending in one vertical circular slash):
 // a deep crouch, a high vault over the demon and a forward somersault right over its head; the burning blade turns a
 // full vertical circle as he comes down behind it, and that path is the wheel of fire
 swing(K,me,[[0,{crouch:.28,lean:.15}],[.2,{crouch:.3,lean:.15}],[.32,{crouch:0,lean:0,lL:-1.2,lR:-1.0,lLk:1.6,lRk:1.5}],[1.0,{lL:-1.2,lR:-1.0,lLk:1.6,lRk:1.5}],[1.22,{crouch:.22,lean:.3,lL:0,lR:0,lLk:0,lRk:0}],[1.4,{crouch:.1,lean:.1}]],{hold:.05});
 S3.sword.cut(K,me,[[0,{h:[.2,-.25,.35],d:[0,-.4,.9]}],[.2,{h:[.2,-.25,.35],d:[0,-.4,.9]}],[.32,{h:[.03,.45,.8],d:[0,.45,.9]}],[1.0,{h:[.03,.45,.8],d:[0,.45,.9]}],[1.22,{h:[.03,.05,.95],d:[0,-.35,.95],ease:'out'}],[1.4,{h:[.15,-.15,.7],d:[0,-.3,.95]}]],{two:1,blend:.1});
 K.at(.22,()=>{me.vel.y=5.0;me.flags.flip=1;K.add(K.group(),(e)=>{const k=ease(Math.min(1,e.t/.8));me.pos.x=lerp(home.x,over.x,k);me.pos.z=lerp(home.z,over.z,k);
  if(me.o===o0){const f=clamp01((e.t-.1)/.72);me.o.rotation.x=f*f*(3-2*f)*Math.PI*2*tw}if(e.t>=.9){if(me.o===o0)me.o.rotation.x=0;delete me.flags.flip;return false}return true})});
 trail(K,me,.34,1.1,{kind:'fire',r:.17,life:.45,at:.75,follow:1});
 K.lamp(0xff7a2a,(e)=>e.t<1.6&&[foe.pos.clone().add(K.V(0,1.6,0)),e.t<.3?0:e.t<1?1:Math.max(0,1-(e.t-1)/.5)],1.4);
 K.at(.8,()=>{K.impact(.12,2);K.knock(foe,-1.2,.6);embers(K,K.chest(foe),12);K.scorch(foe.pos,.8,0x2a140c,.5,6)});
 K.hop(me,home,1.45,.5,1.9);return .8};
// Water Breathing, Second Form: Water Wheel (wiki: he leaps and spins vertically forward, releasing a circular flowing
// attack): he jumps forward and flips head-over-heels once in front of the enemy, a full wheel of water rolling round
// with the blade and crashing down on it.
MV.water_wheel=(K,me,foe)=>{const home=me.pos.clone(),tw=K.toward(me),spot=spotBy(K,me,foe,1.2),o0=me.o;me.flags.hold=K.now()+1.4;
 // he springs up, tucks the sword up over his head and somersaults FORWARD once in the air; the blade sweeps a full
 // vertical circle and the water it throws off becomes the wheel (no circle drawn in advance), crashing onto the enemy
 swing(K,me,[[0,{crouch:.28,lean:.2}],[.18,{crouch:.28,lean:.2}],[.28,{crouch:0,lean:0,lL:-1.2,lR:-1.0,lLk:1.6,lRk:1.5}],[.66,{lL:-1.2,lR:-1.0,lLk:1.6,lRk:1.5}],[.78,{crouch:.18,lean:.25,lL:0,lR:0,lLk:0,lRk:0}],[1.0,{crouch:.08,lean:.1}]],{hold:.05});
 S3.sword.cut(K,me,[[0,{h:[.2,-.2,.4],d:[0,-.35,.9]}],[.18,{h:[.2,-.2,.4],d:[0,-.35,.9]}],[.28,{h:[.03,.45,.8],d:[0,.45,.9]}],[.66,{h:[.03,.45,.8],d:[0,.45,.9]}],[.78,{h:[.03,.05,.95],d:[0,-.35,.95],ease:'out'}],[1.0,{h:[.15,-.15,.7],d:[0,-.3,.95]}]],{two:1,blend:.1});
 K.at(.18,()=>{me.vel.y=4.6;me.flags.flip=1;K.add(K.group(),(e)=>{const k=ease(Math.min(1,e.t/.42));me.pos.x=lerp(home.x,spot.x,k);me.pos.z=lerp(home.z,spot.z,k);
  if(me.o===o0){const f=clamp01((e.t-.06)/.5);me.o.rotation.x=f*f*(3-2*f)*Math.PI*2*tw}if(e.t>=.6){if(me.o===o0)me.o.rotation.x=0;delete me.flags.flip;return false}return true})});
 trail(K,me,.26,.74,{r:.2,life:.4,at:.7,follow:1});
 K.at(.58,()=>{K.impact(.1,1.8);K.knock(foe,1.3,.4);splash(K,K.chest(foe),14)});K.hop(me,home,1.05);return .58};
// Water Breathing, Fourth Form: Striking Tide (wiki: multiple consecutive slashes with a twisting, flowing body
// motion): he flows in and out round the enemy, twisting his whole body into each of four slashes from a new angle, a
// wave curling off every one.
MV.striking_tide=(K,me,foe)=>{const home=me.pos.clone(),tw=K.toward(me),o0=me.o,rf=me.face;me.flags.hold=K.now()+1.5;const s1=spotBy(K,me,foe,1.15,.35),s2=spotBy(K,me,foe,1.15,-.4);
 // one unbroken flow of water: a falling diagonal, a rising diagonal back the other way, a full turn of the body with the
 // blade held flat (a ring of water round him) and a last cut straight down, the trail never breaking between them
 dash(K,me,home,s1,0,.18);dash(K,me,s1,s2,.42,.3);
 swing(K,me,[[0,{crouch:.14,twist:.6,lLz:-.25,lRz:.25}],[.18,{twist:.6}],[.3,{crouch:.18,twist:-.7}],[.44,{crouch:.1,twist:.7}],[.5,{twist:0}],[.74,{twist:0}],[.86,{crouch:.05,lean:-.1}],[.98,{crouch:.22,lean:.3}],[1.15,{crouch:.1,lean:.1}]],{hold:.05});
 // a flowing chain with both hands: a diagonal down from the right shoulder, a rising cut back up, a turn, then the blade
 // up over his head and one straight cut down to finish
 S3.sword.cut(K,me,[[0,{h:[.5,.55,0],d:[.25,.6,-.75]}],[.18,{h:[.5,.55,0],d:[.25,.6,-.75]}],[.3,{h:[0,.05,.95],d:[-.55,-.35,.8],ease:'snap'}],[.38,{h:[-.42,-.3,.4],d:[-.55,-.7,.3],ease:'out'}],
  [.48,{h:[.25,.35,.9],d:[.45,.75,.5],ease:'snap'}],[.6,{h:[.4,.6,.3],d:[.3,1,-.25],ease:'out'}],[.74,{h:[.1,.65,.25],d:[0,.9,-.4]}],[.86,{h:[.03,.75,-.05],d:[0,.1,-1]}],[.98,{h:[.03,.1,1],d:[0,-.3,1],ease:'snap'}],[1.15,{h:[.12,-.05,.6],d:[0,-.2,1]}]],{two:1,blend:.1});
 K.at(.5,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.24);me.o.rotation.y=rf+k*k*(3-2*k)*Math.PI*2;if(k>=1){me.o.rotation.y=rf;return false}return true}));
 trail(K,me,.18,1.0,{r:.15,life:.35,keep:.45});
 for(const t of [.26,.4,.64,.95])K.at(t,()=>{K.impact(.05,1.1);K.knock(foe,.35,.15);splash(K,K.chest(foe),6,.8)});K.hop(me,home,1.2);return .26};
// Selfless State - the Transparent World (wiki: he shows no battle spirit, so his opponent can't sense him, and he sees
// through the body to read every movement): Tanjiro shuts his eyes and goes completely still; the colour drains from
// the scene and the demon turns see-through, muscles and bones laid bare; then he's simply there at its neck and cuts.
MV.selfless_state=(K,me,foe)=>{const home=me.pos.clone(),spot=spotBy(K,me,foe,1.0,.2),o0=me.o;me.flags.hold=K.now()+1.6;hold(K,me,{look:-.15,crouch:.05},.8);
 K.lamp(0x8a9ab0,(e)=>e.t<1.5&&[me.pos.clone().add(K.V(0,2,0)),e.t<.3?e.t/.3*.9:e.t<1?.9:Math.max(0,.9-(e.t-1)*1.8)],.01);
 const shut=K.box(.2,.02,.02,0x2a1214);const hd=me.b.head;K.at(.05,()=>{if(me.o===o0&&hd){shut.position.set(0,.165,.137);hd.add(shut)}});K.at(1.2,()=>{shut.parent&&shut.parent.remove(shut)});
 K.at(.25,()=>{const x=K.group();const lines=[[0,.9,0,.08,.75,.05,0xf2efe6],[0,1.42,0,.3,.06,.05,0xf2efe6],[-.12,1.15,0,.04,.4,.04,0xc83a4a],[.12,1.15,0,.04,.4,.04,0xc83a4a],[0,1.62,0,.06,.08,.04,0xffe060],[-.1,.45,0,.04,.5,.04,0xc83a4a],[.1,.45,0,.04,.5,.04,0xc83a4a],[-.3,1.1,0,.04,.45,.04,0xc83a4a],[.3,1.1,0,.04,.45,.04,0xc83a4a]];
  for(const [px,py,pz,w,h,d,c] of lines){const m=fxBox(K,w,h,d,c,.9);m.material.depthTest=false;m.position.set(px,py*(foe.h/1.76),pz);x.add(m)}
  const shell=K.glow(.55,0xd8e8ff,.001);shell.scale.set(.75,1.75,.55);shell.position.y=foe.h*.5;shell.castShadow=false;x.add(shell);
  K.add(x,(e)=>{x.position.copy(foe.pos);x.rotation.y=foe.o.rotation.y;const k=e.t<.2?e.t/.2:e.t<.85?1:Math.max(0,1-(e.t-.85)/.2);x.children.forEach(m=>{m.material.opacity=(m===shell?.25:.9)*k});return e.t<1.05})});
 // no wind-up at all: he is simply at the demon's side, the blade low at his left, and it rises in one clean backhand
 // diagonal through the neck, a thin white line
 K.at(.66,()=>{if(me.o===o0)S3.hopTo(me,spot,.18,.06)});// one smooth gliding step to the demon's side (he travels; no jump cut)
 swing(K,me,[[.84,{crouch:.12,twist:-.5,look:0}],[.98,{crouch:.04,twist:.5}],[1.25,{twist:.4}]],{hold:.05,rate:40});
 S3.sword.cut(K,me,[[.84,{h:[-.35,-.3,.4],d:[-.5,-.7,.4]}],[.98,{h:[.3,.55,.6],d:[.45,.85,.2],ease:'snap'}],[1.25,{h:[.25,.55,.45],d:[.3,.9,-.2]}]],{two:1,blend:.1});
 trail(K,me,.86,1.0,{kind:'calm',r:.06,life:.3,at:.95});
 K.at(.93,()=>{K.impact(.12,1.8);K.knock(foe,1.0,.3)});K.hop(me,home,1.35);return .93};
// shared with later heroes (keyframed swings, blade trails, water/fire, friends that walk on and off)
// hand-tuned body motion (the owner 12-12 "do the hand tuned pass"): body-only keys (lean, twist, crouch, legs) laid over a
// move whose arms are already keyed, so the whole body works - weight drops back onto the rear leg in the wind-up,
// the hips turn and the front foot steps into the release, the torso follows through and settles. Every key starts
// from neutral, so anything a key leaves out goes back to standing
function body(K,me,keys,o={}){const Z=o.own?Object.fromEntries([...new Set(keys.flatMap(k=>Object.keys(k[1])))].map(k=>[k,0])):{lean:0,twist:0,crouch:0,lL:0,lR:0},A=o.amp??1.35,S=p=>{const q={};for(const k in p)q[k]=p[k]*(k==='crouch'?Math.min(A,1.2):A);return q};swing(K,me,[[0,{...Z}],...keys.map(([t,p,ez])=>[t,{...Z,...S(p)},ez])],{hold:o.hold??.1,rate:o.rate})}
Object.assign(S3.tj,{body,swing,trail,ribbon,stroke,flameBody,spray,splash,embers,arc,dash,spotBy,hold,bolt,enterRun,face,bye,spawn,legsWalk,fxBox});
Object.assign(S3.meta,{nichirin:{d:.47,len:1.3},water_breath:{d:0,len:1.4},hinokami:{k:'big',d:.72,len:1.95},nezuko:{d:.82,len:2.5},wisteria:{d:.8,len:1.6},onigiri:{d:0,len:1.6},crow:{k:'quick',d:0,len:2},
 zenitsu:{d:1.05,len:1.3},inosuke:{d:.95,len:1.3},sun_halo:{k:'big',d:.5,len:2.1},thirteenth:{d:.52,len:1.3},severing:{d:.83,len:1.8},constant_flux:{k:'big',d:1.15,len:2},slayer_mark:{d:0,len:1.2},
 giyu:{d:1.25,len:1.6},rengoku:{k:'big',d:1.32,len:1.9},kanao:{d:.85,len:1.2},fire_wheel:{k:'big',d:.8,len:2.0},water_wheel:{d:.58,len:1.4},striking_tide:{d:.26,len:1.5},selfless_state:{d:.93,len:1.7}});

// win pose: Tanjiro sheathes his sword, presses his palms together and bows his head, praying for the demon's soul
S3.wins=S3.wins||{};
S3.wins.tanjiro=(K,me)=>{const b=me.b;if(b.grip)b.grip.visible=false;K.pose(me,{aR:-1.2,aRz:-.42,aRf:-1.45,aL:-1.2,aLz:.42,aLf:-1.45,look:-.35,lean:.12})};
})();
