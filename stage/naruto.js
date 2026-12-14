// Naruto Uzumaki on the pixel stage: his figure and forms (Sage Mode, Nine-Tails Chakra Mode, Baryon Mode), the
// friends who come in for their cards (shadow clones, Gamabunta, Fukasaku & Shima, Sakura, Kakashi, Sasuke, Hinata,
// Minato), Kurama, and one staged move per card. Every move is its own animation.
// Look (naruto.fandom.com appearance notes, Shippuden): spiky blond hair, blue eyes, three whisker marks on each cheek,
// black forehead protector with a metal plate, orange track suit with black across the shoulders and a high orange
// collar, white zip, a red swirl on the back, orange trousers, dark blue sandals.
// Sage Mode: orange pigment round the eyes, yellow toad eyes with bar pupils, the red Sage cloak with black flames at the
// hem. Nine-Tails Chakra Mode: the whole body a flickering gold cloak of chakra with black seal markings (magatama round
// the collar, swirl on the belly, lines down the limbs), hair standing up in two horns. Baryon Mode: clothes darken to
// orange-red, hair tufts like fox ears, black pigment round red slit eyes, a cloak with a black swirl and orange-red
// chakra tails. Rasengan = a ball of spinning blue chakra held in the palm. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj)return;const F=S3.figs,MV=S3.moves,human=S3.human;
const {side,summon,legs,spike,ADD,lerp,clamp01,ease}=S3.fx;
const {corpsLimbs,swing,trail,ribbon,flameBody,spray,embers,dash,spotBy,hold,bolt,enterRun,face,bye,spawn,legsWalk,fxBox}=S3.tj;
const SKIN=0xf4c79a,OR=0xf07a1e,ORD=0xc85a14,BLK=0x1a1a22,BLOND=0xf6d040,BLONDD=0xe0b02a,EYE=0x2a6ad8,SAND=0x2a3050,
 RED=0xc8281e,PLATE=0xb8bcc8,CHAKRA=0x5ab8ff,CHAKRA2=0xc8ecff,GOLD=0xffc83a,GOLDD=0xf08a1a,SMOKE=0xf2f2f4;

// ---------- the shared shinobi body (knees + elbows, pose keys like the Corps figures) ----------
function shinobi(K,o){const {g,b}=human(K,{hip:o.hip||.76,leg:o.pants,shoe:o.shoe||SAND,lw:.13,ld:.15,lx:.1,arm:o.sleeve||o.top,aw:.13,al:.5,sx:.28,sy:.56,neck:o.neck||.68,hand:o.skin||SKIN});
 corpsLimbs(K,b,{legH:o.legH||.72,lw:.13,ld:.15,pants:o.pants,wrap:o.wrap||o.pants,wrapLine:o.wrapLine,tabi:o.shoe||SAND,strap:o.shoe||SAND,arm:o.sleeve||o.top,cuff:o.cuff||o.sleeve||o.top,skin:o.skin||SKIN});
 b.aLf.userData.len=b.aRf.userData.len=.36;return {g,b}}
// a face on b.head: skin block, eyes (white + iris), brows, mouth; returns nothing
function faceOn(K,b,o){const S=o.skin||SKIN;b.head.add(K.box(.28,.29,.26,S,0,.15,0));
 for(const x of [-.065,.065]){b.head.add(K.box(.065,.045,.02,o.white||0xffffff,x,.165,.135),K.box(.032,.04,.022,o.eye||EYE,x+(x<0?.012:-.012),.163,.138),K.box(.075,.014,.02,o.brow||0x5a3a1a,x,.205,.135))}
 b.head.add(K.box(o.grin?.09:.06,.02,.02,o.mouth||0x8a3a2a,0,.07,.135),K.box(.03,.035,.02,0xe0a880,0,.115,.14))}
function headband(K,b,y=.27,col=BLK){b.head.add(K.box(.3,.06,.28,col,0,y,0),K.box(.16,.065,.02,PLATE,0,y,.148));
 const lf=new K.T.Mesh(new K.T.TorusGeometry(.017,.0045,4,14,Math.PI*1.6),K.M(0x4a4e5a));lf.position.set(-.006,y,.164);lf.rotation.z=.6;lf.castShadow=false;const tip=K.box(.006,.022,.006,0x4a4e5a,.014,y+.018,.164);tip.rotation.z=-.7;tip.castShadow=false;b.head.add(lf,tip);
 for(const [x,r] of [[.06,.4],[.02,.15]]){const t=K.box(.045,.19,.025,col,x,y-.08,-.15);t.rotation.z=r;b.head.add(t)}}

// ---------- Naruto and his forms ----------
const NHAIR=[[-.12,.33,.05,-.7,.6,.6,.2,.06],[0,.36,.1,0,.6,.9,.2,.06],[.12,.33,.05,.7,.6,.6,.2,.06],[-.13,.36,-.08,-.8,.8,-.2,.22,.065],[0,.4,-.05,0,1,-.3,.24,.07],[.13,.36,-.08,.8,.8,-.2,.22,.065],
 [-.08,.3,-.13,-.4,.4,-1,.22,.06],[.08,.3,-.13,.4,.4,-1,.22,.06],[-.15,.26,.0,-1,.2,.1,.17,.055],[.15,.26,.0,1,.2,.1,.17,.055],[-.06,.39,.05,-.3,1,.4,.2,.06],[.06,.39,.05,.3,1,.4,.2,.06]];
function naruBuild(K,o={}){const suit=o.suit||OR,dark=o.dark||BLK,hair=o.hair||BLOND,skin=o.skin||SKIN;
 const {g,b}=shinobi(K,{top:suit,pants:suit,sleeve:suit,cuff:suit,shoe:o.shoe||SAND,skin});
 // track jacket: orange body, black yoke over the shoulders, high orange collar, white zip, red swirl on the back
 b.body.add(K.box(.36,.5,.22,suit,0,.31,0),K.box(.37,.15,.23,dark,0,.535,0),K.box(.24,.11,.235,suit,0,.645,0),K.box(.03,.44,.02,0xf4f4f4,0,.34,.12),K.box(.04,.05,.025,0xf4f4f4,0,.58,.125));
 {const sw=K.cyl(.075,.075,.02,o.swirl||RED,0,.36,-.12,10);sw.rotation.x=Math.PI/2;const si=K.cyl(.035,.035,.02,suit,.012,.37,-.128,8);si.rotation.x=Math.PI/2;b.body.add(sw,si)}
 for(const a of [b.aL,b.aR])a.add(K.box(.165,.1,.175,dark,0,-.03,0));
 faceOn(K,b,{skin,eye:o.eye||EYE,brow:0xc89a28,grin:true,white:o.white});
 // whiskers: three dark marks on each cheek
 for(const s of [-1,1])for(let i=0;i<3;i++)b.head.add(K.box(.07,.012,.012,o.whisk||0x4a2a1a,s*.085,.13-i*.025,.136));
 if(!o.noBand)headband(K,b);
 b.hair=K.group();b.hair.add(K.box(.3,.1,.28,hair,0,.33,-.01),K.box(.3,.2,.06,hair,0,.22,-.135));for(const h of (o.spikes||NHAIR))b.hair.add(spike(K,hair,h));if(o.horns)for(const s of [-1,1])b.hair.add(spike(K,hair,[s*.1,.38,0,s*.35,1,0,.34,.075]));
 // gear: kunai holster strapped round the right thigh (pouch, bandage wrap), tool pouch on the back of the belt
 if(!o.noGear){const L=b.lR;if(L){const sx=Math.sign(L.position.x)||1;L.add(K.box(.07,.12,.1,0x1e1e24,sx*.083,-.17,0),K.box(.17,.04,.185,0xe8e4da,sx*.01,-.1,0),K.box(.17,.04,.185,0xe8e4da,sx*.01,-.25,0),K.box(.02,.05,.012,0x8a8e98,sx*.115,-.1,.02))}
  b.body.add(K.box(.12,.09,.06,0x8a6a44,0,.12,-.135),K.box(.13,.02,.07,0x5a4428,0,.17,-.135))}
 b.head.add(b.hair);g.userData.b=b;return {g,b}}
F.naruto={height:1.72,build:K=>naruBuild(K).g};
// Sage Mode: the red cloak with black flames at the hem, orange pigment round toad eyes
F.naruto_sage={height:1.72,build:K=>{const {g,b}=naruBuild(K,{eye:0x1a1a1a,white:0xf6d040});
 b.body.add(K.box(.43,.66,.05,RED,0,.26,-.15),K.box(.1,.66,.28,RED,-.18,.27,0),K.box(.1,.66,.28,RED,.18,.27,0));
 for(let i=0;i<7;i++){const f=K.cone(.035,.12,BLK,-.18+i*.06,-.03,-.18,4);b.body.add(f)}for(const s of [-1,1])for(let i=0;i<3;i++)b.body.add(K.cone(.03,.11,BLK,s*.19,-.03,-.08+i*.08,4));
 for(const a of [b.aL,b.aR])a.add(K.box(.18,.2,.19,RED,0,-.12,0));
 for(const x of [-.065,.065])b.head.add(K.box(.09,.075,.012,0xe8781e,x,.17,.132));return g}};
// Nine-Tails Chakra Mode: everything in flickering gold with the black seal markings; an outer flame of chakra
F.naruto_kcm={height:1.74,idle:(f,t)=>{const a=f.b.cloak;if(a)a.userData.flick(t)},build:K=>{const {g,b}=naruBuild(K,{suit:GOLD,dark:GOLDD,hair:0xffe070,skin:0xffd860,eye:0xf08a1a,whisk:BLK,swirl:BLK,noBand:true,horns:true,shoe:GOLDD});
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2,m=K.box(.05,.05,.02,BLK,Math.cos(a)*.13,.6+Math.sin(a)*.02,.0);m.position.z=Math.sin(a)*.12+(Math.sin(a)>0?.005:-.005);m.position.y=.6;b.body.add(m)}
 {const r=K.cyl(.08,.08,.02,BLK,0,.3,.122,10);r.rotation.x=Math.PI/2;b.body.add(r);const c=K.cyl(.045,.045,.02,GOLD,0,.3,.13,8);c.rotation.x=Math.PI/2;b.body.add(c)}
 for(const k of ['lLk','lRk'])b[k].add(K.box(.02,.3,.17,BLK,0,-.2,0));for(const k of ['aLf','aRf'])b[k].add(K.box(.135,.03,.145,BLK,0,-.08,0));
 b.cloak=flameBody(K,.5,2.1,[0xf0a020,0xffcc40,0xfff0a0]);b.cloak.children.forEach(m=>{m.material.opacity*=.32;m.material.depthWrite=false});b.cloak.position.y=-.1;g.add(b.cloak);return g}};
// Baryon Mode: darker orange-red clothes, fox-ear tufts, black pigment and red eyes, cloak with chakra tails
F.naruto_baryon={height:1.74,idle:(f,t)=>{const T=f.b.tails;if(T)T.forEach((x,i)=>{x.rotation.x=-1.0+Math.sin(t*3+i)*.18;x.rotation.z=x.userData.z+Math.sin(t*2.3+i*1.7)*.15})},build:K=>{
 const {g,b}=naruBuild(K,{suit:0xb8401e,dark:0x5a1a10,eye:0xd8201a,swirl:BLK,noBand:true,spikes:NHAIR.concat([[-.13,.38,0,-.4,1,0,.3,.08],[.13,.38,0,.4,1,0,.3,.08]])});
 for(const x of [-.065,.065])b.head.add(K.box(.09,.075,.012,BLK,x,.185,.132));
 b.body.add(K.box(.44,.7,.05,0xa8361a,0,.25,-.16));{const sw=K.cyl(.09,.09,.02,BLK,0,.4,-.19,10);sw.rotation.x=Math.PI/2;b.body.add(sw)}
 b.tails=[];for(let i=0;i<4;i++){const t=K.group();t.position.set(-.15+i*.1,.1,-.18);t.userData.z=(i-1.5)*.35;const c=K.cone(.08,.9,0xd8501a,0,.45,0,5);c.material=K.BM(0xd8501a,.85);const l=K.box(.02,.7,.02,BLK,0,.4,-.03);t.add(c,l);b.body.add(t);b.tails.push(t)}return g}};
// Naruko (Sexy Jutsu): a blonde girl with long pigtails, wrapped up to the shoulders in clouds of smoke
F.naruko={height:1.66,build:K=>{const {g,b}=shinobi(K,{top:SKIN,pants:SKIN,sleeve:SKIN,cuff:SKIN,shoe:SKIN});b.body.add(K.box(.3,.5,.2,SKIN,0,.3,0));faceOn(K,b,{brow:0xc89a28,eye:EYE,mouth:0xd85a6a});
 for(const s of [-1,1])for(let i=0;i<3;i++)b.head.add(K.box(.06,.01,.012,0x8a5a3a,s*.085,.13-i*.025,.136));
 b.hair=K.group(K.box(.31,.12,.29,BLOND,0,.33,-.01),K.box(.31,.22,.06,BLOND,0,.22,-.14));for(const s of [-1,1]){const p=K.box(.1,.7,.1,BLOND,s*.2,-.05,-.08);p.rotation.z=s*.12;b.hair.add(p,K.box(.06,.05,.06,0xc8282e,s*.17,.3,-.06))}b.head.add(b.hair);
 b.cloud=K.group();for(let i=0;i<14;i++){const c=K.glow(.2+Math.random()*.12,SMOKE,.98);c.position.set((Math.random()-.5)*.55,.15+Math.random()*1.15,(Math.random()-.5)*.4);c.castShadow=false;b.cloud.add(c)}g.add(b.cloud);return g}};

// ---------- friends ----------
// Sakura Haruno (Shippuden): short pink hair, forehead protector as a headband, red sleeveless top, pink skirt over
// dark shorts, black gloves, dark boots
F.sakura={height:1.62,build:K=>{const {g,b}=shinobi(K,{top:0xc8282e,pants:0x2a2a34,sleeve:SKIN,cuff:SKIN,shoe:0x2a2a34});b.body.add(K.box(.32,.48,.2,0xc8282e,0,.32,0),K.box(.36,.2,.24,0xe89ab8,0,.0,0),K.box(.2,.06,.21,0xf4f4f4,0,.55,.0));
 for(const k of ['aLf','aRf'])b[k].add(K.box(.125,.13,.135,BLK,0,-.3,0));faceOn(K,b,{eye:0x3aa060,brow:0xd86a9a,mouth:0xb85a5a});
 b.hair=K.group(K.box(.31,.14,.29,0xf29ac0,0,.32,-.01),K.box(.33,.3,.08,0xf29ac0,0,.17,-.12),K.box(.06,.26,.27,0xf29ac0,-.16,.18,0),K.box(.06,.26,.27,0xf29ac0,.16,.18,0));b.head.add(b.hair);headband(K,b,.3,0xb8323a);return g}};
// Kakashi Hatake: tall and slouched; silver hair spiking up and swept to his left; the forehead protector tilted down
// over his left (Sharingan) eye, one sleepy dark eye showing; a navy mask over his nose and mouth; the green Leaf flak
// vest (high collar, two scroll pockets a side, red swirls on the shoulders) over a navy long-sleeved suit; black
// fingerless gloves with metal back plates; a kunai pouch on his right thigh; white wrappings round the shins
F.kakashi={height:1.8,build:K=>{const N=0x2a3050,V=0x5a6a3a,V2=0x4a5a30,V3=0x3e4c28,HR=0xd8dce0,HR2=0xb8bcc4;const {g,b}=shinobi(K,{top:N,pants:N,sleeve:N,cuff:N,shoe:N,hip:.8,legH:.76,neck:.72});
 // the flak vest: body, high collar, shoulder pads, zip, scroll pockets, red swirl patches on the shoulders
 b.body.add(K.box(.37,.5,.23,V,0,.32,0),K.box(.3,.11,.255,V,0,.63,-.005),K.box(.1,.1,.012,V2,0,.63,.13),K.box(.035,.42,.012,V3,0,.34,.117));
 for(const sd of [-1,1]){b.body.add(K.box(.12,.07,.25,V,sd*.2,.585,0));for(const y of [.4,.26])b.body.add(K.box(.1,.12,.035,V2,sd*.1,y,.125));b.body.add(K.box(.055,.055,.012,0xb8302a,sd*.13,.52,-.118))}
 {const bt=K.box(.4,.07,.26,V3,0,.08,0);bt.userData.lipOK=1;b.body.add(bt)}
 for(const a of [b.aL,b.aR])a.add(K.box(.155,.08,.165,V,0,-.02,0));b.aL.add(K.box(.012,.05,.05,0xb8302a,-.08,-.08,0));b.aR.add(K.box(.012,.05,.05,0xb8302a,.08,-.08,0));
 // gloves with metal back plates
 for(const f of [b.aLf,b.aRf])f.add(K.box(.122,.13,.132,0x24242c,0,-.33,0),K.box(.08,.07,.012,0xa8b0bc,0,-.33,.07));
 // kunai pouch on his right thigh
 b.lR.add(K.box(.07,.11,.1,0x3a4060,.1,-.2,0),K.box(.072,.025,.102,0x2a3050,.1,-.15,0));
 // head: face, the mask up over the nose (a ridge where the nose is), one visible eye under a grey brow
 b.head.add(K.box(.28,.29,.26,SKIN,0,.15,0),K.box(.3,.15,.28,N,0,.085,0),K.box(.05,.05,.03,0x2a3050,0,.13,.15),K.box(.31,.07,.29,N,0,.0,-.005),
  K.box(.06,.026,.02,0xffffff,-.065,.178,.135),K.box(.03,.024,.022,0x1a1a22,-.06,.176,.138),K.box(.07,.012,.02,HR2,-.065,.21,.135));
 // forehead protector tilted over the left eye, its cloth tails knotted at the back
 {const hb=K.group(K.box(.3,.07,.28,N,0,0,0),K.box(.16,.075,.02,PLATE,.03,0,.148),K.box(.04,.04,.022,0x6a6e78,.03,0,.152));hb.position.set(0,.215,0);hb.rotation.z=.22;b.head.add(hb);
  for(const [x,r] of [[-.05,-.35],[.0,-.1]]){const t=K.box(.045,.2,.022,N,x,.12,-.15);t.rotation.z=r;b.head.add(t)}}
 // hair: a silver mass leaning to his left, eleven spikes fanning up and over to that side
 b.hair=K.group(K.box(.3,.12,.28,HR,0,.32,-.01),K.box(.29,.2,.08,HR,0,.24,-.12));
 for(const h of [[0.1,.36,0,0.9,.8,0,.26,.075],[0.04,.38,-.04,0.6,1,-.2,.32,.085],[-0.04,.38,-.02,0.4,1,0,.3,.08],[-0.11,.36,0,0.15,1,0,.28,.075],[-0.0,.34,.08,0.6,.8,.5,.24,.065],[0.06,.33,-.12,0.4,.6,-1,.24,.065],
  [0.13,.3,-.05,1.0,.4,-.2,.24,.065],[-0.08,.32,-.11,0.1,.6,-1,.22,.06],[0.14,.33,.05,1.0,.5,.4,.2,.055],[-0.13,.3,.05,-0.3,.9,.4,.18,.05],[-0.02,.36,.1,0.3,.7,.8,.2,.055]])b.hair.add(spike(K,HR,h));
 b.head.add(b.hair);return g}};
// Sasuke Uchiha (Shippuden): spiky black hair swept back, an open white shirt, purple rope belt, dark trousers, a
// sword on his back
F.sasuke={height:1.76,build:K=>{const N=0x22263a;const {g,b}=shinobi(K,{top:0xeeeef0,pants:N,sleeve:0xeeeef0,cuff:0xeeeef0,shoe:N,hip:.78});
 b.body.add(K.box(.36,.5,.22,0xeeeef0,0,.32,0),K.box(.1,.34,.02,SKIN,0,.42,.115),K.box(.38,.08,.25,0x6a4ab0,0,.06,0),K.box(.38,.26,.24,N,0,-.06,0));
 {const sw=K.box(.05,.8,.05,0x3a3a5a,.05,.3,-.15);sw.rotation.z=.6;b.body.add(sw)}faceOn(K,b,{eye:0x1a1a1a,brow:0x1a1a22,mouth:0x8a4a3a});
 b.hair=K.group(K.box(.3,.12,.28,0x1a1c2a,0,.32,-.01),K.box(.3,.22,.07,0x1a1c2a,0,.2,-.135),K.box(.05,.22,.12,0x1a1c2a,-.15,.18,.08),K.box(.05,.22,.12,0x1a1c2a,.15,.18,.08));
 for(const h of [[-.08,.33,-.1,-.4,.5,-1,.28,.08],[.08,.33,-.1,.4,.5,-1,.28,.08],[0,.38,-.08,0,.7,-1,.3,.09],[0,.28,-.15,0,.1,-1,.26,.08]])b.hair.add(spike(K,0x1a1c2a,h));b.head.add(b.hair);return g}};
// Hinata Hyuga (Shippuden): long dark indigo hair, pale lavender eyes, lavender-and-cream jacket, navy trousers
F.hinata={height:1.62,build:K=>{const L=0xc8b8e0,N=0x2a2c50;const {g,b}=shinobi(K,{top:L,pants:N,sleeve:L,cuff:0xe8e0f0,shoe:N});
 b.body.add(K.box(.36,.52,.22,L,0,.31,0),K.box(.38,.12,.24,0xe8e0f0,0,.6,0),K.box(.03,.4,.02,0x8a7ab0,0,.34,.115));faceOn(K,b,{eye:0xe8e4f4,brow:0x2a2a50,mouth:0xb86a7a});
 b.hair=K.group(K.box(.31,.12,.29,0x2a2a5a,0,.32,-.01),K.box(.32,.7,.08,0x2a2a5a,0,-.06,-.13),K.box(.06,.3,.1,0x2a2a5a,-.16,.14,.08),K.box(.06,.3,.1,0x2a2a5a,.16,.14,.08),K.box(.26,.06,.04,0x2a2a5a,0,.28,.13));b.head.add(b.hair);
 b.body.add(K.box(.23,.06,.235,N,0,.66,0),K.box(.12,.065,.02,PLATE,0,.66,.122));return g}};
// Minato Namikaze: blond spiky hair with long bangs framing his face, white haori with red flames at the hem, green
// flak vest over navy
F.minato={height:1.8,build:K=>{const N=0x2a3050;const {g,b}=shinobi(K,{top:N,pants:N,sleeve:0xf4f4f4,cuff:N,shoe:N,hip:.8,legH:.76,neck:.72});
 b.body.add(K.box(.37,.5,.23,0x5a6a3a,0,.32,0),K.box(.43,.7,.05,0xf4f4f4,0,.24,-.15),K.box(.1,.7,.28,0xf4f4f4,-.18,.25,0),K.box(.1,.7,.28,0xf4f4f4,.18,.25,0));
 for(let i=0;i<7;i++)b.body.add(K.cone(.04,.14,0xd8301e,-.18+i*.06,-.08,-.18,4));for(const s of [-1,1])for(let i=0;i<3;i++)b.body.add(K.cone(.035,.13,0xd8301e,s*.19,-.08,-.08+i*.08,4));
 faceOn(K,b,{eye:EYE,brow:0xc89a28,mouth:0x8a4a3a});headband(K,b,.27);
 b.hair=K.group(K.box(.3,.1,.28,BLOND,0,.34,-.01),K.box(.3,.22,.06,BLOND,0,.22,-.135),K.box(.05,.26,.06,BLOND,-.15,.08,.1),K.box(.05,.26,.06,BLOND,.15,.08,.1));
 for(const h of NHAIR.slice(0,9))b.hair.add(spike(K,BLOND,h));b.head.add(b.hair);return g}};
// Gamabunta, Chief Toad: a huge red-brown toad with a pale belly, dark markings round his eyes and a scar across the
// left one, a dark blue short coat over his shoulders, a pipe in his mouth and a short sword (dosu) at his side
F.gamabunta={height:4,build:K=>{const g=K.group(),b={};const BR=0xa84a2a,BE=0xe0b080;b.body=K.group();g.add(b.body);
 const blob=(r,sx,sy,sz,c,x,y,z)=>{const m=K.ball(r,c,x,y,z,1);m.scale.set(sx,sy,sz);b.body.add(m);return m};
 blob(1,1.25,.95,1.1,BR,0,1.5,0);blob(.8,1.1,.8,.6,BE,0,1.35,.55);blob(.75,1.25,.7,1,BR,0,2.4,.45);blob(.55,1.4,.35,.9,BE,0,2.05,.95);
 for(const s of [-1,1]){blob(.28,1,1,1,BR,s*.55,2.95,.55);b.body.add(K.box(.22,.2,.05,0xf2e8c0,s*.55,3.0,.82),K.box(.06,.16,.06,BLK,s*.55,3.0,.85),K.box(.36,.06,.05,0x3a1a2a,s*.55,3.18,.8))}
 {const sc=K.box(.08,.6,.06,0x5a2a1a,.55,3.0,.88);sc.rotation.z=.5;b.body.add(sc)}b.body.add(K.box(1.6,.06,.05,0x3a1a1a,0,2.08,1.32));
 b.body.add(K.box(2.2,1.15,.12,0x2a3a6a,0,2.15,-.8),K.box(2.22,.12,.14,0x1a2448,0,1.62,-.8));
 for(const s of [-1,1]){const d=K.group(K.box(.16,1.05,.62,0x2a3a6a,0,0,0),K.box(.18,.1,.64,0x1a2448,0,-.5,0),K.box(.17,.5,.12,0xd8c890,0,.15,0));d.position.set(s*1.12,2.15,-.42);d.rotation.y=s*.5;d.rotation.z=-s*.12;b.body.add(d)}
 {const p=K.group(K.cyl(.04,.04,.9,0x5a3a1a,0,0,0,6),K.cyl(.1,.08,.18,0x3a2a1a,0,.42,0,6));p.position.set(.45,2.12,1.45);p.rotation.set(1.2,0,-.6);b.body.add(p);b.pipe=p}
 for(const s of [-1,1]){const L=K.group();L.position.set(s*1.0,.9,.7);L.add(K.box(.36,1.0,.36,BR,0,-.4,0),K.box(.6,.12,.7,BR,0,-.86,.2));b.body.add(L);b[s<0?'aL':'aR']=L;
  const H=K.group(K.box(.7,.6,1.4,BR,0,0,0),K.box(.7,.14,.9,BR,0,-.45,.6));H.position.set(s*1.15,.5,-.5);b.body.add(H)}
 b.blade=K.group(K.box(.16,.3,.18,0x2a1a10,0,0,0),K.box(.1,1.6,.04,0xd8dce8,0,-.95,0));b.blade.position.set(0,-.9,.3);b.blade.rotation.x=-1.4;b.aR.add(b.blade);
 g.userData.b=b;return g}};
// Fukasaku & Shima, the Two Great Sage Toads: small, Fukasaku grey-green with white brows and a short dark cape, Shima
// lilac-grey with full lips
const smallToad=(K,col,ex)=>{const g=K.group(),b={};b.body=K.group();g.add(b.body);const m=K.ball(.18,col,0,.18,0,1);m.scale.set(1.1,.9,1);b.body.add(m,K.ball(.11,col,0,.36,.06,1));
 for(const s of [-1,1])b.body.add(K.box(.05,.05,.03,0x1a1a1a,s*.06,.4,.16),K.box(.04,.12,.04,col,s*.12,.06,.12));b.body.add(K.box(.3,.22,.03,0x3a3a44,0,.2,-.17));if(ex)ex(K,b);g.userData.b=b;return g};
F.fukasaku={height:.45,build:K=>smallToad(K,0x7a8a6a,(K,b)=>{b.body.add(K.box(.12,.04,.04,0xf4f4f4,-.05,.46,.13),K.box(.12,.04,.04,0xf4f4f4,.05,.46,.13),K.box(.06,.08,.04,0xf4f4f4,0,.27,.17))})};
F.shima={height:.42,build:K=>smallToad(K,0x9a8aa8,(K,b)=>{b.body.add(K.box(.1,.04,.04,0xd86a8a,0,.31,.17),K.box(.08,.03,.03,0x4a3a5a,0,.48,.05))})};

S3.nar={shinobi,faceOn,headband,naruBuild};

// ---------- effect helpers ----------
// a shadow-clone puff: a burst of white smoke balls that swell and thin out
function poof(K,p,s=1,col=SMOKE){for(let i=0;i<9;i++){const c=K.glow(.16*s,col,.95);c.castShadow=false;const v=K.V((Math.random()-.5)*1.6,Math.random()*1.2,(Math.random()-.5)*1.6).multiplyScalar(s);c.position.copy(p).add(K.V(0,.4*s+Math.random()*.6*s,0));
 K.add(c,(e,dt)=>{c.position.addScaledVector(v,dt);v.multiplyScalar(.9);c.scale.setScalar(1+e.t*3.5);c.material.opacity=.95*(1-e.t/.55);return e.t<.55})}}
// the Rasengan: a ball of spinning blue chakra (pale core, translucent shell, three spinning rings of chakra)
function rasen(K,r=.26,col=CHAKRA,core=CHAKRA2){const g=K.group();const sh=K.glow(r,col,.6),c=K.glow(r*.55,core,1);sh.castShadow=c.castShadow=false;g.add(sh,c);const rings=[];
 for(let i=0;i<3;i++){const t=new K.T.Mesh(new K.T.TorusGeometry(r*.9,r*.09,4,16),K.BM(i?col:0xffffff,.85));t.rotation.set(i*1.1,i*.7,0);g.add(t);rings.push(t)}
 g.userData.spin=(t)=>{rings.forEach((x,i)=>{x.rotation.x+=.35+i*.1;x.rotation.y+=.27-i*.05});sh.scale.setScalar(1+Math.sin(t*30)*.05)};return g}
// the two-handed Seal of Confrontation for clones: both hands together in front of his chest
const SIGN={aR:-1.15,aRz:-.5,aRf:-1.35,aL:-1.15,aLz:.5,aLf:-1.35,look:-.05};
function clone(K,me,pos,t0,life,act){let n=null;K.at(t0,()=>{poof(K,pos,.9);n=spawn(K,me.fig&&F[me.fig]?me.fig:'naruto',pos,K.toward(me));n.o.rotation.y=me.o.rotation.y;if(act)act(n)});
 K.at(t0+life,()=>{if(n&&n.o.parent){poof(K,n.o.position.clone(),.9);n.o.parent.remove(n.o)}});return ()=>n}
// drawn 1.6x so a thrown kunai reads at the stage's low resolution
function kunai(K){const g=K.group(K.cone(.07,.34,0x4a4e5a,0,0,0,4),K.box(.035,.14,.035,0xd8d0b0,0,-.2,0),K.cyl(.04,.04,.02,0x3a3e4a,0,-.3,0,8));g.children[2].rotation.x=Math.PI/2;g.children.forEach(m=>m.castShadow=false);g.scale.setScalar(1.6);return g}
// a flight point-first from a to b along an arc (Max: throws must read, never snap)
function fly(K,o,a,b,dur,arcH,onHit){o.position.copy(a);K.add(o,(e)=>{const k=Math.min(1,e.t/dur),p=a.clone().lerp(b,k);p.y+=Math.sin(k*Math.PI)*arcH;const nx=a.clone().lerp(b,Math.min(1,k+.02));nx.y+=Math.sin(Math.min(1,k+.02)*Math.PI)*arcH;
  o.position.copy(p);if(nx.distanceTo(p)>1e-4)o.quaternion.setFromUnitVectors(K.V(0,1,0),nx.sub(p).normalize());if(k>=1&&!o.userData.hit){o.userData.hit=1;if(onHit)onHit()}return e.t<dur+.25})}
// Kurama's head made of chakra (one layered silhouette like the fire bodies): orange fur, long ears, red slit eyes,
// black marks round the eyes, a muzzle that opens
function kuramaHead(K){const T=K.T,g=K.group(),geo=new T.IcosahedronGeometry(1,1),P={};const LAY=[[1,0xd8501a,.6],[.8,0xf08a1a,.92],[.5,0xffb040,1]];
 const blob=(par,sx,sy,sz,x,y,z)=>{const b=K.group();b.position.set(x,y,z);for(const [k,c,o] of LAY){const m=new T.Mesh(geo,K.BM(c,o));m.scale.set(sx*k,sy*k,sz*(k*.5+.5));m.castShadow=false;b.add(m)}par.add(b);return b};
 blob(g,.8,.65,.7,0,0,0);blob(g,.42,.3,.55,0,-.12,.55);P.jaw=K.group();P.jaw.position.set(0,-.3,.3);g.add(P.jaw);blob(P.jaw,.36,.12,.45,0,-.05,.3);
 for(const s of [-1,1]){const e=K.cone(.24,.9,0xf08a1a,s*.5,.75,-.1,4);e.material=K.BM(0xf08a1a,.92);e.rotation.z=-s*.35;g.add(e);
  g.add(fxBox(K,.26,.1,.04,BLK,1),fxBox(K,.2,.07,.04,0xd8201a,1),fxBox(K,.04,.08,.045,BLK,1));const n=g.children.length;g.children[n-3].position.set(s*.32,.2,.62);g.children[n-3].rotation.z=s*.35;g.children[n-2].position.set(s*.32,.2,.64);g.children[n-2].rotation.z=s*.35;g.children[n-1].position.set(s*.32,.2,.665);
  for(let i=0;i<2;i++){const f=K.cone(.04,.14,0xffffff,s*.18,-.2,.85-i*.1,4);f.material=K.BM(0xffffff,1);f.rotation.x=Math.PI;g.add(f)}}
 g.userData.P=P;g.userData.open=k=>{P.jaw.rotation.x=k*.55};return g}
// nine tails of chakra fanning out behind a point
function nineTails(K,s=1){const g=K.group();const T=[];for(let i=0;i<9;i++){const t=K.group();const c=K.cone(.22*s,2.2*s,0xf08a1a,0,1.1*s,0,5);c.material=K.BM(0xf08a1a,.85);c.castShadow=false;const c2=K.cone(.12*s,1.8*s,0xffb040,0,.95*s,.02,5);c2.material=K.BM(0xffb040,.95);c2.castShadow=false;t.add(c,c2);t.rotation.z=(i-4)*.32;t.rotation.x=-.5;g.add(t);T.push(t)}
 g.userData.wave=t=>T.forEach((x,i)=>{x.rotation.x=-.5+Math.sin(t*3+i)*.15;x.rotation.z=(i-4)*.32+Math.sin(t*2+i*1.3)*.08});return g}
// a yaw between 'toward the foe' and 'toward the camera', so a big creature's face reads (the hero has his back to us)
function showYaw(K,me){const foe=K.other(me),d=foe.pos.clone().sub(me.pos).setY(0).normalize(),cb=K.s.camBase.clone().setY(0).normalize();d.addScaledVector(cb,.9);return Math.atan2(d.x,d.z)}
function setForm(K,me,fig){if(me.fig===fig)return false;K.setFig?K.setFig(me,fig):S3.setFig(me.key,fig);return true}

// ---------- moves ----------
// Shadow Clone Jutsu (wiki: the clone seal, index and middle fingers of both hands crossed; each clone is solid and
// vanishes in a puff when hit): he makes the seal, two clones pop out of smoke at his sides, rush the enemy and hit it
// with the Uzumaki combo (one kicks it up from below, the other drops on it from above), then burst into smoke
MV.shadow_clone=(K,me,foe)=>{S3.tj.body(K,me,[[.1,{crouch:.18,lean:.1,lL:-.15,lR:.15}],[.4,{crouch:.18,lean:.1,lL:-.15,lR:.15}],[.65,{}]]);const tw=K.toward(me);swing(K,me,[[0,SIGN],[.4,SIGN],[.55,{aR:-.3,aRz:0,aRf:-.4,aL:-.3,aLz:0,aLf:-.4,look:0}]],{hold:.05,rate:20});
 // the clone throw: two clones grab a third by the arms, swing it back, then hurl it fist-first at the enemy
 const dir=foe.pos.clone().sub(me.pos).setY(0).normalize(),perp=K.V(dir.z,0,-dir.x),base=me.pos.clone().addScaledVector(dir,.95),yaw=Math.atan2(dir.x,dir.z);
 for(const s of [1,-1]){const st=base.clone().addScaledVector(perp,s*.42);clone(K,me,st,.28,.6,(n)=>{n.o.rotation.y=yaw;n.rate=24;n.pose={aR:-2.4,aL:-2.4,aRz:s*.3,aLz:s*.3,lean:-.15,crouch:.15};
  K.at(.14,()=>{n.pose.aR=n.pose.aL=-1.0;n.pose.lean=.3;n.pose.crouch=.05});K.at(.32,()=>{n.pose.aR=n.pose.aL=-.3;n.pose.lean=0;n.pose.crouch=0})})}
 const hold=base.clone().addScaledVector(dir,-.35).add(K.V(0,.25,0)),end=foe.pos.clone().addScaledVector(dir,-1.55).add(K.V(0,.85,0));
 clone(K,me,hold.clone(),.3,.42,(n)=>{n.o.rotation.y=yaw;n.pose={aR:-3.0,aL:-3.0,lL:-.3,lR:.2};n.rate=30;
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;
   if(e.t<.12){n.o.rotation.x=-.5*tw;n.o.position.copy(hold)}                                   // swung back, tipped up
   else{const k=Math.min(1,(e.t-.12)/.22);const p=hold.clone().lerp(end,k);p.y+=Math.sin(k*Math.PI)*.35;n.o.position.copy(p);n.o.rotation.x=lerp(-.5,Math.PI/2,Math.min(1,k*2))*tw;
    if(k>=1)n.pose.aR=-2.2}
   return e.t<.6})});
 K.at(.63,()=>{K.impact(.08,1.5);K.knock(foe,1.0,.2);K.ring(K.chest(foe),0xffffff,1.2,.25,.5)});return .63};
// Rasengan (wiki: spinning chakra gathered in the palm, made with a clone's help early on; it drills into the target
// and spins it away): a clone pops up at his side and its hands churn the chakra above his open right palm into a
// spinning blue ball; the clone vanishes, he runs in and drives the ball into the enemy, which spirals away
MV.rasengan=(K,me,foe)=>{const home=me.pos.clone(),spot=spotBy(K,me,foe,.95),tw=K.toward(me);me.flags.hold=K.now()+1.4;const o0=me.o;
 swing(K,me,[[0,{aR:-1.3,aRz:-.35,aRf:-.6,aL:-.5,aLz:.2,crouch:.1,twist:-.25}],[.72,{aR:-1.3,aRz:-.35,aRf:-.6,crouch:.12,twist:-.25}],[.86,{aR:-1.55,aRz:-.1,aRf:-.05,crouch:.18,lean:.3,twist:.1}],[1.05,{aR:-1.5,aRf:0,lean:.25}],[1.2,{aR:-.6,lean:0,crouch:0}]],{hold:.05});
 const st=side(K,me,.6,.35);clone(K,me,st,.02,.72,(n)=>{n.o.rotation.y+=tw>0?-1.4:1.4;K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.pose.aR=-1.2+Math.sin(e.t*22)*.35;n.pose.aRz=-.5;n.pose.aL=-1.2+Math.cos(e.t*22)*.35;n.pose.aLz=.5;n.rate=40;return e.t<.7})});
 const ball=rasen(K,.26);K.add(ball,(e)=>{if(me.o!==o0)return false;ball.userData.spin(e.t);const h=K.hand(me,'aR',.12);ball.position.copy(h);ball.scale.setScalar(e.t<.6?.2+e.t/.6*.8:e.t<1.0?1:Math.max(.01,1+(e.t-1)*4));if(e.t>1.0)ball.children.forEach(m=>m.material&&(m.material.opacity*=.85));return e.t<1.2});
 K.lamp(CHAKRA,(e)=>e.t<1.2&&[K.hand(me,'aR'),e.t<.6?e.t/.6*.5:e.t<1?.7:Math.max(0,.7-(e.t-1)*3)],1.2);
 dash(K,me,home,spot,.74,.2);K.at(.95,()=>{K.impact(.12,2);K.knock(foe,1.8,.6,7);K.ring(K.chest(foe),CHAKRA2,1.6,.35,.6);for(let i=0;i<10;i++)spray(K,K.chest(foe),i%2?CHAKRA:CHAKRA2,1)});K.hop(me,home,1.25);return .95};
// Ichiraku Ramen: a big bowl of miso ramen (noodles, chashu, a naruto fishcake swirl, green onion); he slurps it down
// with his chopsticks, steam curling up, then pats his full belly
MV.ramen=(K,me)=>{S3.tj.body(K,me,[[.3,{lean:.15,crouch:.06}],[1.4,{lean:.15,crouch:.06}],[1.7,{}]]);const o0=me.o;const bowl=K.group(K.cyl(.17,.11,.12,0xf4f0e6,0,0,0,10),K.cyl(.175,.175,.02,0xc8281e,0,.055,0,10),K.cyl(.155,.155,.02,0xe8b84a,0,.05,0,10),K.box(.08,.02,.06,0xc87a5a,.05,.065,.03),K.cyl(.035,.035,.025,0xfff0f4,-.05,.065,.02,8),K.box(.05,.015,.05,0x5ab84a,-.02,.066,-.06));
 bowl.children.forEach(m=>m.castShadow=false);bowl.scale.setScalar(1.6);const sticks=K.group(K.box(.012,.3,.012,0xd8b878,-.01,-.12,0),K.box(.012,.3,.012,0xd8b878,.01,-.12,0));
 K.add(bowl,(e)=>{if(me.o!==o0)return false;bowl.position.copy(K.hand(me,'aL',.05)).add(K.V(0,.06,0));return e.t<1.5});K.add(sticks,(e)=>{if(me.o!==o0)return false;sticks.position.copy(K.hand(me,'aR',.05));sticks.rotation.x=-.8*K.toward(me);return e.t<1.3});
 swing(K,me,[[0,{aL:-1.25,aLz:.25,aLf:-1.3,aR:-1.1,aRz:-.3,aRf:-1.5,look:-.25}],[.3,{aR:-1.1,aRf:-1.5,look:-.25}],[.42,{aR:-1.35,aRf:-2.0,look:-.05}],[.55,{aR:-1.1,aRf:-1.5,look:-.25}],[.67,{aR:-1.35,aRf:-2.0,look:-.05}],[.8,{aR:-1.1,aRf:-1.5,look:-.25}],[.92,{aR:-1.35,aRf:-2.0,look:-.05}],
  [1.3,{aL:-1.4,aLz:.2,aLf:-1.6,aR:-.6,aRz:-.4,aRf:-1.0,look:-.05}],[1.6,{aL:-.5,aLz:.4,aLf:-1.2,aR:-.5,aRz:-.5,aRf:-1.2,look:.2,lean:-.1}]],{hold:.1,rate:22});
 for(let i=0;i<10;i++)K.at(i*.13,()=>{if(me.o!==o0)return;const p=fxBox(K,.06,.06,.06,0xffffff,.6);p.position.copy(K.hand(me,'aL')).add(K.V((Math.random()-.5)*.15,.15,(Math.random()-.5)*.15));K.add(p,(e)=>{p.position.y+=.01;p.position.x+=Math.sin(e.t*8)*.004;p.scale.setScalar(1+e.t*2);p.material.opacity=.6*(1-e.t/.6);return e.t<.6})});
 K.at(1.4,()=>{for(let i=0;i<8;i++){const sp=fxBox(K,.04,.04,.04,0xfff0a0,1);const a=i/8*Math.PI*2;sp.position.copy(K.chest(me)).add(K.V(Math.cos(a)*.35,0,Math.sin(a)*.35));K.add(sp,(e)=>{sp.position.y+=.01;return e.t<.5})}});return 0};
// Sage Mode (wiki: he must stay perfectly still to gather natural energy; the pigment round his eyes turns orange and
// his eyes become toad-like): he stands rooted, fist pressed to palm, eyes shut; motes of natural energy drift in from
// the ground and the air and sink into him; then the orange pigment blooms and his eyes open gold
MV.sage_mode=(K,me)=>{const o0=me.o,first=me.fig!=='naruto_sage';const T=first?1.0:.45;
 swing(K,me,[[0,{aR:-1.2,aRz:-.45,aRf:-1.5,aL:-1.2,aLz:.45,aLf:-1.4,crouch:.12,lLz:-.2,lRz:.2,look:-.12}],[T,{aR:-1.2,aRz:-.45,aRf:-1.5,aL:-1.2,aLz:.45,aLf:-1.4,crouch:.12,lLz:-.2,lRz:.2,look:-.12}],[T+.25,{aR:-.3,aRz:-.2,aRf:-.4,aL:-.3,aLz:.2,aLf:-.4,crouch:.05,lLz:-.15,lRz:.15,look:.05}]],{hold:.1,rate:16});
 for(let i=0;i<(first?22:10);i++)K.at(i*(T/24),()=>{const m=fxBox(K,.05,.05,.05,i%3?0xf8e8a0:0xb8e8a0,.85);const st=me.pos.clone().add(K.V((Math.random()-.5)*3,Math.random()*2.4,(Math.random()-.5)*3));K.add(m,(e)=>{if(me.o!==o0&&first)return false;m.position.lerpVectors(st,K.chest(me),ease(Math.min(1,e.t/.5)));return e.t<.5})});
 K.at(T,()=>{if(first)setForm(K,me,'naruto_sage');K.flatRing(me.pos.clone().setY(.15),0xf0a030,1.8,.5,.55);K.ring(K.head(me),0xf8b040,.8,.3,.5)});return 0};
// Kunai: three kunai thrown one after another from well back, each flying point-first on a readable arc and biting in
MV.kunai=(K,me,foe)=>{const tw=K.toward(me);swing(K,me,[[0,{aR:-2.2,aRz:.3,aRf:-1.4,twist:.5,aL:-.8,aLz:-.2}],[.12,{aR:-1.3,aRz:-.2,aRf:-.1,twist:-.3}],[.22,{aR:-2.2,aRz:.3,aRf:-1.4,twist:.5}],[.32,{aR:-1.3,aRz:-.2,aRf:-.1,twist:-.3}],[.42,{aR:-2.2,aRz:.3,aRf:-1.4,twist:.5}],[.52,{aR:-1.3,aRz:-.2,aRf:-.1,twist:-.3}],[.75,{aR:-.4,aRz:0,aRf:-.3,twist:0}]],{hold:.05});
 for(let i=0;i<3;i++)K.at(.12+i*.2,()=>{const k=kunai(K);const a=K.hand(me,'aR'),b=K.chest(foe).add(K.V((i-1)*.15,(i-1)*.12,tw*-.05));fly(K,k,a,b,.32,.25,()=>{K.impact(.03,.8);K.knock(foe,.2,0);k.userData.stuck=1});
  K.add(K.group(),(e)=>{if(e.t>.34&&k.parent){k.position.copy(b);}return e.t<1})});return .44};
// Nine-Tails Chakra: Kurama's chakra boils out round him, the fox's head rises over his shoulder with a roar, and a huge
// clawed paw of orange chakra rakes the enemy; the same chakra knits Naruto's wounds
MV.kurama=(K,me,foe)=>{const tw=K.toward(me),o0=me.o;K.aura(me,1.6,1.5,0xf08a1a,0xffd090);hold(K,me,{crouch:.22,lean:.2,aR:-.4,aRz:.5,aRf:-.6,aL:-.4,aLz:-.5,aLf:-.6,look:.15},1.4);
 const hd=kuramaHead(K);const tails=nineTails(K,.7);const base=()=>me.pos.clone().add(K.V(.0,1.9,-tw*.6));hd.position.copy(base());tails.position.copy(me.pos).add(K.V(0,.9,-tw*.5));tails.rotation.y=tw>0?Math.PI:0;
 K.add(hd,(e)=>{const k=Math.min(1,e.t/.35);hd.position.copy(base());hd.rotation.y=showYaw(K,me);hd.scale.setScalar(.2+ease(k)*1.0);hd.userData.open(e.t>.35&&e.t<.85?Math.sin((e.t-.35)/.5*Math.PI):0);if(e.t>1.3)hd.scale.multiplyScalar(Math.max(.01,1-(e.t-1.3)/.3));return e.t<1.6});
 K.add(tails,(e)=>{tails.userData.wave(e.t);tails.scale.setScalar(Math.min(1,e.t/.3)*(e.t>1.3?Math.max(.01,1-(e.t-1.3)/.3):1));return e.t<1.6});
 K.lamp(0xf08a1a,(e)=>e.t<1.6&&[K.chest(me).add(K.V(0,1,0)),e.t<.3?e.t/.3:e.t<1.2?1:Math.max(0,1-(e.t-1.2)/.4)],1.3);
 K.at(.75,()=>{const c=K.chest(foe).add(K.V(0,.4,0));for(let j=0;j<3;j++){const pts=[];for(let i=0;i<=12;i++){const u=i/12,a=-1.0+u*2.0;pts.push(c.clone().add(K.V(Math.sin(a)*(1.0+j*.22)-.2+j*.1,Math.cos(a)*(1.0+j*.22)*.8-.6+j*.12-u*.5,-tw*.35)))}
   S3.tj.stroke(K,pts,{kind:'fire',r:.09,seg:20},.12,.45)}});
 K.at(.85,()=>{K.impact(.12,2);K.knock(foe,1.4,.4);embers(K,K.chest(foe),12)});return .85};
// Multiple Shadow Clone Jutsu: the seal, then smoke all over the field and a crowd of clones; they charge in from every
// side and pile onto the enemy in one heap, then the whole pile goes up in smoke
MV.clone_squad=(K,me,foe)=>{S3.tj.body(K,me,[[.5,{crouch:.15,lean:.1}],[.7,{lean:-.15,lL:-.12,lR:.12}],[1.1,{lean:-.05}],[1.4,{}]]);swing(K,me,[[0,SIGN],[.5,SIGN],[.7,{aR:-2.6,aRz:.2,aRf:-.3,aL:-.3,aLz:0,aLf:-.3,look:.1}],[1.1,{aR:-.4,aRz:0,aRf:-.3,look:0}]],{hold:.05,rate:20});
 const fc=foe.pos.clone();const N=8;for(let i=0;i<N;i++){const a=i/N*Math.PI*2+.3,st=fc.clone().add(K.V(Math.cos(a)*2.6,0,Math.sin(a)*2.6*.9));st.x=Math.max(-3.4,Math.min(3.4,st.x));
  clone(K,me,st,.3+i*.03,.95-i*.02,(n)=>{n.o.rotation.y=Math.atan2(fc.x-st.x,fc.z-st.z);const tgt=fc.clone().add(K.V(Math.cos(a)*.45,0,Math.sin(a)*.45));
   K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=Math.min(1,Math.max(0,e.t-.15)/.35);n.o.position.lerpVectors(st,tgt,ease(k));n.o.position.y=Math.sin(k*Math.PI)*(.6+i%3*.3)+(k>=1?(i%3)*.35:0);legs(n.b,e.t,k<1?1:0);n.pose.aR=-2.2;n.pose.aL=-2.0;return e.t<.8})})}
 K.at(.85,()=>{K.impact(.1,1.8);K.knock(foe,.4,.8);for(let i=0;i<4;i++)poof(K,fc.clone().add(K.V((Math.random()-.5),0,(Math.random()-.5))),1.2)});return .85};
// Sexy Jutsu (Naruto's prank transformation): the seal, a big puff of smoke, and in his place a giggling blonde girl with
// long pigtails wrapped to the shoulders in clouds of smoke; she blows a kiss, hearts float over and the enemy reels;
// another puff and he's back, grinning
MV.sexy_jutsu=(K,me,foe)=>{S3.tj.body(K,me,[[.1,{crouch:.15,lean:.1}],[.35,{lean:-.1,twist:.2}],[.95,{lean:-.1,twist:.15}],[1.3,{}]]);const o0=me.o;swing(K,me,[[0,SIGN],[.3,SIGN]],{hold:.02});
 K.at(.3,()=>{poof(K,me.pos.clone(),1.3,0xffd8e8);if(me.o!==o0)return;me.o.visible=false;const n=spawn(K,'naruko',me.pos.clone(),K.toward(me));n.o.rotation.y=me.o.rotation.y;n.pose.aR=-2.4;n.pose.aRz=-.6;n.pose.aRf=-1.6;n.pose.aL=-.5;n.pose.aLz=.4;
  K.add(K.group(),(e)=>{n.b.cloud.children.forEach((c,i)=>{c.position.x+=Math.sin(e.t*3+i)*.002;c.scale.setScalar(1+Math.sin(e.t*4+i)*.06)});n.b.body.rotation.z=Math.sin(e.t*5)*.06;if(e.t>.35)n.pose.aR=-1.4;return e.t<1.05});
  K.at(1.05,()=>{poof(K,me.pos.clone(),1.1,0xffd8e8);n.o.parent&&n.o.parent.remove(n.o);if(me.o===o0)me.o.visible=true;K.pose(me,{aR:-2.6,aRf:-.2,look:.15},.5)})});
 K.at(.6,()=>{for(let i=0;i<6;i++){const h=K.group(fxBox(K,.08,.08,.04,0xff5a8a,1),fxBox(K,.08,.08,.04,0xff5a8a,1),fxBox(K,.08,.08,.04,0xff5a8a,1));h.children[0].position.set(-.04,.03,0);h.children[1].position.set(.04,.03,0);h.children[2].rotation.z=Math.PI/4;h.children[2].position.y=-.02;
  fly(K,h,K.head(me).add(K.V(0,-.1,0)),K.head(foe).add(K.V((Math.random()-.5)*.6,(Math.random()-.2)*.4,0)),.5+i*.05,.3,null)}});
 K.at(.95,()=>{K.knock(foe,.9,.2);K.pose(foe,{lean:-.4,look:.4},.5);const d=fxBox(K,.03,.12,.03,0xc8101a,1);const hp=K.head(foe).add(K.V(0,-.08,-K.toward(foe)*-.0));d.position.copy(hp);K.add(d,(e)=>{d.position.copy(K.head(foe).add(K.V(0,-.1-e.t*.2,K.toward(foe)*.14)));return e.t<.6})});return .95};
// Summoning: Gamabunta (wiki: the Chief Toad, a giant who carries a dosu short sword and smokes a pipe): Naruto slaps
// his palm to the ground, the seal spreads, a mountain of smoke and Gamabunta is there beside him, pipe smoking; the
// toad draws his sword and cuts across the enemy in one great sweep, then vanishes in smoke
MV.gamabunta=(K,me,foe)=>{const tw=K.toward(me);swing(K,me,[[0,{crouch:.35,lean:.5,aR:-.5,aRz:.1,aRf:-.3,aL:-.2}],[.4,{crouch:.35,lean:.5,aR:-.5}],[.6,{crouch:0,lean:0,aR:-.3,aRf:-.3}]],{hold:.05});
 K.at(.2,()=>{K.flatRing(me.pos.clone().setY(.14),0x1a1a22,1.4,.4,.8);for(let i=0;i<8;i++){const l=fxBox(K,.04,.012,.5,0x1a1a22,.9);const a=i/8*Math.PI*2;l.position.copy(me.pos).add(K.V(Math.cos(a)*.6,.14,Math.sin(a)*.6));l.rotation.y=-a+Math.PI/2;K.add(l,(e)=>e.t<.6)}});
 const spot=side(K,me,2.0,-.8);let n;K.at(.4,()=>{poof(K,spot,3.4);n=spawn(K,'gamabunta',spot,tw);n.o.scale.setScalar(.01);n.rate=10;
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.scale.setScalar(Math.min(.75,.01+e.t/.25*.75));if(e.t>.4&&e.t<1.1&&Math.random()<.2){const p=n.b.pipe.getWorldPosition(K.V());const sm=fxBox(K,.15,.15,.15,0xd8d8dc,.6);sm.position.copy(p);K.add(sm,(e2)=>{sm.position.y+=.012;sm.scale.setScalar(1+e2.t*3);sm.material.opacity=.6*(1-e2.t/.8);return e2.t<.8})}
   if(e.t>.3){const d=foe.pos.clone().sub(spot).setY(0).normalize().addScaledVector(K.s.camBase.clone().setY(0).normalize(),.8);n.o.rotation.y=Math.atan2(d.x,d.z)}return e.t<1.4});
  K.at(.3,()=>{n.pose.aR=-2.6;n.pose.aRz=.6});K.at(.6,()=>{n.rate=26;n.pose.aR=-1.4;n.pose.aRz=-1.2})});
 K.at(.95,()=>{const c=foe.pos.clone().add(K.V(0,1.2,0));const pts=S3.tj.arc(K,me,c,1.6,1.4,-1.4,'h',20);S3.tj.stroke(K,pts,{kind:'calm',r:.09,seg:30},.12,.45)});
 K.at(1.02,()=>{K.impact(.14,2.4);K.knock(foe,1.6,.5)});K.at(1.75,()=>{if(n&&n.o.parent){poof(K,spot,3);n.o.parent.remove(n.o)}});return 1.02};
// Rasenshuriken (wiki: wind-natured Rasengan with four great blades; in Sage Mode he can throw it; on contact it bursts
// into a sphere of countless microscopic wind blades and the backlash hurts his own arm): he holds it high over his
// head, the white blades shrieking round a blue core, hurls it; it flies flat and fast, then bursts into a dome of
// white wind needles round the enemy
function shuriken(K){const g=rasen(K,.18,0x8ad8ff,0xffffff);const bl=K.group();for(let i=0;i<4;i++){const b=fxBox(K,.62,.04,.14,0xf4fbff,.85);b.position.x=.38;const w=K.group(b);w.rotation.y=i*Math.PI/2;bl.add(w)}
 const r=new K.T.Mesh(new K.T.TorusGeometry(.62,.03,3,24),K.BM(0xd8f0ff,.6));r.rotation.x=Math.PI/2;bl.add(r);g.add(bl);g.userData.bl=bl;return g}
MV.rasenshuriken=(K,me,foe)=>{const o0=me.o;const sh=shuriken(K);
 swing(K,me,[[0,{aR:-2.95,aRz:.05,aRf:-.1,aL:-.6,aLz:-.3,look:.15}],[.7,{aR:-3.0,aRf:-.1,twist:.4,lean:-.1}],[.82,{aR:-1.3,aRz:-.3,aRf:0,twist:-.4,lean:.2,crouch:.12}],[1.1,{aR:-.9,twist:-.2,lean:.1}],[1.4,{aR:-.5,aRf:-.8,aL:-1.2,aLz:.5,aLf:-1.3,lean:.1}]],{hold:.1});
 K.add(sh,(e)=>{if(me.o!==o0&&e.t<.8)return false;if(e.t<.8){sh.userData.spin(e.t);sh.userData.bl.rotation.y+=.6;sh.position.copy(K.hand(me,'aR',.4));sh.scale.setScalar(Math.min(1.7,.3+e.t/.4*1.4))}return e.t<.8});
 K.lamp(0x8ad8ff,(e)=>e.t<1.6&&[e.t<.8?K.hand(me,'aR'):K.chest(foe),e.t<.4?e.t/.4*.6:e.t<1.5?.8:0],1.2);
 K.at(.8,()=>{const s2=shuriken(K);const a=K.hand(me,'aR',.4),b=K.chest(foe);s2.position.copy(a);s2.scale.setScalar(1.8);K.add(s2,(e)=>{const k=Math.min(1,e.t/.22);s2.position.lerpVectors(a,b,k);s2.userData.spin(e.t);s2.userData.bl.rotation.y+=.6;return k<1})});
 K.at(1.02,()=>{const c=K.chest(foe);const dome=K.glow(1,0xe8f6ff,.45);dome.castShadow=false;dome.position.copy(c);const nd=K.group();for(let i=0;i<40;i++){const n=fxBox(K,.02,.02,.7,0xffffff,.9);const d=K.V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();n.position.copy(d.clone().multiplyScalar(.6));n.lookAt(d.clone().multiplyScalar(2));nd.add(n)}nd.position.copy(c);
  K.add(dome,(e)=>{const k=Math.min(1,e.t/.18);dome.scale.setScalar(.3+k*2.3);dome.material.opacity=.45*(e.t<.45?1:Math.max(0,1-(e.t-.45)/.25));return e.t<.7});K.add(nd,(e)=>{nd.rotation.y+=.3;nd.rotation.x+=.17;nd.scale.setScalar(.4+Math.min(1,e.t/.18)*2.3);nd.children.forEach(m=>m.material.opacity=.9*(e.t<.45?1:Math.max(0,1-(e.t-.45)/.25)));return e.t<.7});
  K.impact(.16,2.4);K.knock(foe,1.4,.3)});
 K.at(1.15,()=>{for(let i=0;i<6;i++){const s=fxBox(K,.04,.04,.04,0xffffff,1);s.position.copy(K.hand(me,'aR')).add(K.V((Math.random()-.5)*.2,(Math.random()-.5)*.3,0));K.add(s,(e)=>{s.position.y+=.01;return e.t<.3})}});return 1.02};
// Baryon Mode (wiki: Naruto and Kurama fused; clothes darken to orange-red, fox-ear tufts, chakra tails; every touch
// burns away the enemy's life force): orange-red chakra erupts and he changes; he's simply gone and then in front of the
// enemy, one punch with a burst of orange-and-black chakra; then the mode fades and he's back where he was
MV.baryon=(K,me,foe)=>{const home=me.pos.clone(),spot=spotBy(K,me,foe,.9),prev=me.fig,o0=me.o;me.flags.hold=K.now()+1.8;
 K.aura(me,.8,1.5,0xd8501a,0xffb070);hold(K,me,{crouch:.25,aR:.3,aRz:.6,aL:.3,aLz:-.6,lean:-.1,look:.2},.5);K.lamp(0xe0601a,(e)=>e.t<1.8&&[K.chest(me),e.t<.3?e.t/.3:e.t<1.2?1:Math.max(0,1-(e.t-1.2)/.5)],1.3);
 K.at(.35,()=>{setForm(K,me,'naruto_baryon');K.flatRing(me.pos.clone().setY(.15),0xd8501a,2,.4,.6)});
 K.at(.5,()=>{S3.hopTo(me,spot,.12,.1);for(let i=0;i<6;i++)spray(K,K.chest(me),0xd8501a,1)});// a blazing burst across the gap (travels, never a jump cut)
 swing(K,me,[[.62,{crouch:.2,lean:.3,twist:.6,aR:-.6,aRz:.4,aRf:-1.6,aL:-1.0,aLz:-.3,aLf:-1.2}],[.72,{crouch:.18,lean:.35,twist:-.4,aR:-1.55,aRz:-.15,aRf:0}],[1.0,{twist:-.3,aR:-1.5,aRf:0}],[1.2,{crouch:0,lean:0,twist:0,aR:-.4,aRf:-.4,aL:-.4}]],{hold:.05,rate:45});
 K.at(.72,()=>{K.impact(.18,3);K.knock(foe,2.4,.8);const c=K.chest(foe);K.ring(c,0xd8501a,2.2,.35,.7);K.ring(c,0x1a1a22,1.6,.3,.6);embers(K,c,14)});
 K.at(1.1,()=>S3.hopTo(me,home,.28,.35));K.at(1.7,()=>{if(me.fig==='naruto_baryon'){K.aura(me,.5,1.2,0xd8501a,0xffb070);setForm(K,me,prev&&prev!=='naruto_baryon'?prev:'naruto')}});return .72};
// Sage Art: Frog Kumite (wiki: the frog taijutsu; natural energy extends his reach so blows land even before his fists
// do): he closes in and throws a straight punch, a spinning kick and a rising palm, each one striking the enemy a
// hand's breadth before it touches, with a ring of natural energy at each blow
MV.frog_kumite=(K,me,foe)=>{const home=me.pos.clone(),spot=spotBy(K,me,foe,1.35);me.flags.hold=K.now()+1.3;dash(K,me,home,spot,0,.18);const o0=me.o,rf=me.face;
 swing(K,me,[[0,{crouch:.15,twist:.5,aR:-.6,aRf:-1.6,aL:-1.2,aLf:-1.3}],[.2,{crouch:.15,twist:.5,aR:-.6,aRf:-1.6}],[.28,{crouch:.12,twist:-.4,lean:.2,aR:-1.55,aRf:0,aRz:-.1}],[.42,{twist:0,lean:0,aR:-.4,aRf:-.6,lR:-1.5,lRk:.2}],[.58,{lR:-1.6,lRk:.1}],[.66,{lR:0,lRk:0,crouch:.25,aL:-.3,aLf:-.4}],[.78,{crouch:.05,aL:-2.8,aLz:.1,aLf:-.1,lean:-.1}],[1.0,{aL:-.5,aLf:-.5,lean:0}]],{hold:.05,rate:40});
 K.at(.44,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=Math.min(1,e.t/.24);me.o.rotation.y=rf+k*k*(3-2*k)*Math.PI*2;if(k>=1){me.o.rotation.y=rf;return false}return true}));
 for(const [t,up] of [[.28,.1],[.56,.3],[.8,1.6]])K.at(t,()=>{const c=K.chest(foe);K.ring(c,0xf8c040,1.3,.25,.7);K.ring(c,0xffffff,.8,.2,.6);K.impact(.06,1.3);K.knock(foe,.4,up)});K.hop(me,home,1.15);return .28};
// Super Big Ball Rasengan (Sage Mode): with a clone he whips up a Rasengan as big as himself, hoists it overhead with both
// hands, leaps and drives it down onto the enemy, which is crushed into a crater under a dome of spinning chakra
MV.sbb_rasengan=(K,me,foe)=>{const home=me.pos.clone(),spot=spotBy(K,me,foe,1.3),o0=me.o;me.flags.hold=K.now()+1.8;const ball=rasen(K,.75);
 swing(K,me,[[0,{aR:-2.9,aRz:-.1,aRf:-.3,aL:-2.9,aLz:.1,aLf:-.3,crouch:.15}],[.75,{aR:-2.95,aL:-2.95,crouch:.2}],[.85,{crouch:0,lean:-.1}],[1.05,{aR:-1.6,aL:-1.6,aRf:0,aLf:0,lean:.4,crouch:.25}],[1.4,{aR:-.6,aL:-.6,lean:0,crouch:0}]],{hold:.05});
 clone(K,me,side(K,me,.7,.2),.02,.7,(n)=>{K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.rate=40;n.pose.aR=-2.4+Math.sin(e.t*20)*.4;n.pose.aL=-2.4+Math.cos(e.t*20)*.4;return e.t<.7})});
 K.add(ball,(e)=>{if(me.o!==o0)return false;ball.userData.spin(e.t);const top=me.pos.clone().add(K.V(0,me.h+.75,0));ball.position.copy(top);ball.scale.setScalar(e.t<.7?.1+e.t/.7*.9:e.t<1.08?1:Math.max(.01,1-(e.t-1.08)*4));return e.t<1.35});
 K.lamp(CHAKRA,(e)=>e.t<1.5&&[me.pos.clone().add(K.V(0,2.2,0)),e.t<.7?e.t/.7*.7:e.t<1.2?1:Math.max(0,1-(e.t-1.2)*3)],1.4);
 K.at(.8,()=>{me.vel.y=4.4;K.add(K.group(),(e)=>{const k=ease(Math.min(1,e.t/.3));me.pos.x=lerp(home.x,spot.x,k);me.pos.z=lerp(home.z,spot.z,k);return e.t<.3})});
 K.at(1.08,()=>{K.impact(.18,3);K.knock(foe,1.2,-1);const p=foe.pos.clone();K.scorch(p,1.3,0x3a3a46,.6,7);K.flatRing(p.clone().setY(.15),CHAKRA,2.6,.5,.7);const d=K.glow(1,CHAKRA2,.5);d.castShadow=false;d.position.copy(p);d.scale.set(1,.5,1);
  K.add(d,(e)=>{const k=e.t/.5;d.scale.set(.5+k*1.4,.3+k*.6,.5+k*1.4);d.material.opacity=.5*(1-k);return e.t<.5});K.dust(p,10,.3)});K.hop(me,home,1.5);return 1.08};
// Fukasaku & Shima (wiki: the Two Great Sage Toads ride on Naruto's shoulders; their Frog Call is a paralysing song):
// two puffs and the elders are on his shoulders; they puff out their throats and sing, rings of sound roll across, and
// the enemy freezes, swaying
MV.sage_toads=(K,me,foe)=>{const o0=me.o;const ts=[];hold(K,me,{look:.05,aR:-.3,aRz:-.2,aL:-.3,aLz:.2},1.6);
 for(const [fig,x] of [['fukasaku',-.2],['shima',.2]])K.at(.1,()=>{if(me.o!==o0)return;const n=spawn(K,fig,me.pos.clone(),K.toward(me));const sh=me.b.aL&&me.b.aR?(x<0?me.b.aL:me.b.aR):null;poof(K,K.head(me),.5);ts.push(n);
  K.add(K.group(),(e)=>{if(!n.o.parent||me.o!==o0){n.o.parent&&n.o.parent.remove(n.o);return false}me.o.updateMatrixWorld(true);const p=me.b.body.localToWorld(K.V(x*1.25,.66,-.02));n.o.position.copy(p);n.o.rotation.y=me.o.rotation.y;
   const sing=e.t>.4&&e.t<1.2;n.b.body.scale.set(1,1,1+(sing?Math.abs(Math.sin(e.t*14))*.25:0));if(e.t>1.5){poof(K,p,.5);n.o.parent.remove(n.o);return false}return true})});
 for(let i=0;i<5;i++)K.at(.45+i*.15,()=>{const r=new K.T.Mesh(new K.T.TorusGeometry(.25,.035,4,20),K.BM(i%2?0xf8e8a0:0xffffff,.8));r.castShadow=false;const a=K.head(me),b=K.chest(foe);r.position.copy(a);r.lookAt(b);
  K.add(r,(e)=>{const k=Math.min(1,e.t/.4);r.position.lerpVectors(a,b,k);r.scale.setScalar(1+k*2.5);r.material.opacity=.8*(1-k*.6);return k<1})});
 K.at(.85,()=>{K.knock(foe,.3,0);K.add(K.group(),(e)=>{foe.o.rotation.z=Math.sin(e.t*10)*.06*(1-e.t/.8);if(e.t>=.8)foe.o.rotation.z=0;return e.t<.8})});return .85};
// Tailed Beast Bomb (wiki: the tailed beast gathers positive and negative chakra into a black sphere in its mouth,
// swallows or fires it; it explodes in a vast blast): Naruto in Kurama Link Mode: a giant fox of golden chakra forms
// round him on all fours; in its open jaws blue and red specks swirl together into a black ball, which it fires; the
// ball streaks across and bursts into a huge dome of light
MV.tb_bomb=(K,me,foe)=>{const tw=K.toward(me),o0=me.o;hold(K,me,{crouch:.2,aR:-.5,aRz:.4,aL:-.5,aLz:-.4,look:.1},2.0);
 const fox=K.group();const hd=kuramaHead(K);hd.scale.setScalar(1.25);hd.position.set(0,2.6,.9);fox.add(hd);const bdy=flameBody(K,1.3,2.6,[0xf0a020,0xffcc40,0xfff0a0]);bdy.rotation.x=Math.PI/2;bdy.position.set(0,1.6,-1.2);bdy.children.forEach(m=>{m.material.opacity*=.5;m.material.depthWrite=false});fox.add(bdy);const tl=nineTails(K,1);tl.position.set(0,1.4,-2.4);fox.add(tl);
 for(const [x,z] of [[-.8,.8],[.8,.8],[-.8,-1.4],[.8,-1.4]]){const l=K.ball(.35,0xffc840,x,.7,z,1);l.material=K.BM(0xffc840,.55);l.scale.set(1,2,1);l.castShadow=false;fox.add(l)}
 fox.position.copy(me.pos);fox.rotation.y=showYaw(K,me);fox.scale.setScalar(.01);
 K.add(fox,(e)=>{fox.position.copy(me.pos);const k=Math.min(1,e.t/.35);fox.scale.setScalar(e.t<1.6?.01+ease(k)*.99:Math.max(.01,1-(e.t-1.6)/.3));bdy.userData.flick(e.t);tl.userData.wave(e.t);hd.userData.open(e.t>.45&&e.t<1.15?1:Math.max(0,1-(e.t-1.15)*4));return e.t<1.9});
 const ball=K.group(K.glow(.3,0x14101e,1),K.glow(.42,0x5a3a9a,.45));ball.children.forEach(m=>m.castShadow=false);let src=null;
 K.at(.45,()=>{K.add(ball,(e)=>{fox.updateMatrixWorld(true);src=hd.localToWorld(K.V(0,-.2,.9));if(e.t<.6){ball.position.copy(src);ball.scale.setScalar(.2+e.t/.6*.9);for(let q=0;q<2;q++){const s=fxBox(K,.05,.05,.05,q?0x3a8aff:0xff3a3a,1);const st=src.clone().add(K.V((Math.random()-.5)*2,(Math.random()-.5)*1.5,(Math.random()-.5)*2));K.add(s,(e2)=>{s.position.lerpVectors(st,src,Math.min(1,e2.t/.25));return e2.t<.25})}return true}
   const k=Math.min(1,(e.t-.6)/.22),b=K.chest(foe);ball.position.lerpVectors(src,b,k);return k<1})});
 K.lamp(0xffc040,(e)=>e.t<2&&[me.pos.clone().add(K.V(0,2.4,0)),e.t<.35?e.t/.35*.7:e.t<1.27?.8:e.t<1.6?1:Math.max(0,1-(e.t-1.6)/.4)],1.5);
 K.at(1.27,()=>{const c=K.chest(foe);K.impact(.2,3.2);K.knock(foe,2.2,1);const d=K.glow(1,0xfff4d8,.7);d.castShadow=false;d.position.copy(c);const d2=K.glow(1,0xb89aff,.4);d2.castShadow=false;d2.position.copy(c);
  K.add(d,(e)=>{const k=e.t/.6;d.scale.setScalar(.3+Math.min(1,k*2)*2.2);d.material.opacity=.7*(1-k);return e.t<.6});K.add(d2,(e)=>{const k=e.t/.7;d2.scale.setScalar(.4+Math.min(1,k*2)*2.8);d2.material.opacity=.4*(1-k);return e.t<.7});K.scorch(foe.pos,1.6,0x2a2030,.6,8);K.dust(foe.pos,12,.3)});return 1.27};
// Kurama Chakra Cloak (Nine-Tails Chakra Mode): he clenches his fists, golden chakra roars up round him like a flame and
// sets into the cloak with its black seal markings; later uses flare the cloak
MV.kurama_cloak=(K,me)=>{const first=me.fig!=='naruto_kcm';hold(K,me,{crouch:.2,aR:.3,aRz:.7,aRf:-.6,aL:.3,aLz:-.7,aLf:-.6,lean:-.12,look:.2},first?1.1:.6);
 const fb=flameBody(K,.8,2.8,[0xf0a020,0xffcc40,0xfff0a0]);fb.position.copy(me.pos);K.add(fb,(e)=>{fb.userData.flick(e.t);const k=first?e.t/1.0:e.t/.6;fb.scale.setScalar(k<.3?k/.3:Math.max(.01,1-(k-.6)/.4));fb.position.copy(me.pos);return k<1});
 K.lamp(0xffc040,(e)=>e.t<1.2&&[K.chest(me),e.t<.3?e.t/.3:Math.max(0,1-(e.t-.3)/.8)],1.2);if(first)K.at(.45,()=>{setForm(K,me,'naruto_kcm');K.flatRing(me.pos.clone().setY(.15),0xffc040,2.2,.5,.6)});else K.at(.2,()=>K.flatRing(me.pos.clone().setY(.15),0xffc040,1.6,.4,.5));return 0};
// Sakura Haruno: she runs in and kneels at his side, both hands glowing green with the Mystical Palm Technique, and his
// wounds close
MV.sakura=(K,me)=>{const tw=K.toward(me),spot=side(K,me,.75,.15),ent=spot.clone().add(K.V(2.6,0,tw*.4));const n=spawn(K,'sakura',ent,tw);enterRun(K,n,ent,spot,0,.4);
 K.at(.42,()=>{face(n,me.pos);n.pose.aR=-1.3;n.pose.aL=-1.3;n.pose.aRz=-.3;n.pose.aLz=.3;n.o.position.y=-.12});const gl=[];
 K.at(.5,()=>{for(const a of ['aL','aR']){const g=K.glow(.12,0x5ae08a,.7);g.castShadow=false;K.add(g,(e)=>{g.position.copy(K.hand({o:n.o,b:n.b,pos:n.o.position},a));g.scale.setScalar(1+Math.sin(e.t*12)*.15);return e.t<.9});gl.push(g)}
  for(let i=0;i<10;i++)K.at(i*.08,()=>{const s=fxBox(K,.05,.05,.05,0x8af0aa,.9);s.position.copy(K.chest(me)).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.6,(Math.random()-.5)*.4));K.add(s,(e)=>{s.position.y+=.012;s.material.opacity=.9*(1-e.t/.5);return e.t<.5})})});
 K.at(1.45,()=>{n.pose.aR=n.pose.aL=0;n.o.position.y=0});S3.ex(K,n,me,1.5,'smoke',{pre:'fist'});return 0};
// Kakashi Hatake: Kamui (wiki: his Mangekyo Sharingan warps space into a vortex that drags the target into another
// dimension): he lands beside Naruto, pushes up his forehead protector to bare the Sharingan, and the air round the
// enemy twists into a dark spiral that wrenches at it
MV.kakashi=(K,me,foe)=>{const tw=K.toward(me),spot=side(K,me,1.0,.4),ent=spot.clone().add(K.V(2.6,0,tw*.4));const n=spawn(K,'kakashi',ent,tw);enterRun(K,n,ent,spot,0,.36);
 K.at(.38,()=>{face(n,foe.pos);n.pose.aR=-2.5;n.pose.aRz=-.4;n.pose.aRf=-1.6;const hb=n.b.head.children.find(c=>c.isGroup);if(hb)K.add(K.group(),(e)=>{hb.position.y=.215+Math.min(1,e.t/.2)*.09;hb.rotation.z=-.22*(1-Math.min(1,e.t/.2));return e.t<.25});
  const eye=fxBox(K,.06,.04,.02,0xd8101a,1);eye.position.set(-.065,.165,.14);n.b.head.add(eye)});
 K.at(.55,()=>{n.pose.aR=-1.5;n.pose.aRz=0;n.pose.aRf=-.2;const c=K.chest(foe);const sw=K.group();for(let i=0;i<3;i++){const pts=[];for(let j=0;j<=30;j++){const u=j/30,a=u*Math.PI*3+i*2.1,r=1.2*(1-u)+.05;pts.push(K.V(Math.cos(a)*r,Math.sin(a)*r,0))}
   const rb=ribbon(K,pts,{kind:'calm',r:.05,seg:40});rb.lay.forEach((m,k)=>m.material.color.setHex(k?0x8a6ab0:0x2a1a3a));rb.grow(0,1);sw.add(rb)}sw.position.copy(c);sw.lookAt(K.chest(me));
  K.add(sw,(e)=>{sw.rotation.z-=.25;sw.scale.setScalar(e.t<.15?e.t/.15:e.t>.55?Math.max(.01,1-(e.t-.55)/.2):1);return e.t<.75});
  K.add(K.group(),(e)=>{foe.o.rotation.z=Math.sin(e.t*30)*.08*(1-e.t/.6);if(e.t>=.6)foe.o.rotation.z=0;return e.t<.6})});
 K.at(.95,()=>{K.impact(.1,1.8);K.knock(foe,.9,.3)});K.at(1.2,()=>{n.pose.aR=0;n.pose.aRf=0});S3.ex(K,n,me,1.3,'smoke',{pre:'salute',col:0xe4e6ea});return .95};
// Sasuke Uchiha: Chidori (wiki: lightning chakra concentrated in the hand, with a sound like a thousand chirping birds,
// driven in with a straight thrust at full speed): he drops into a crouch holding his crackling left hand low at his
// side, sprints with the lightning tearing a line across the ground, and drives it through the enemy
MV.sasuke_chidori=(K,me,foe)=>{const tw=K.toward(me),spot=side(K,me,1.1,.2),ent=spot.clone().add(K.V(2.6,0,tw*.4)),hit=spotBy(K,me,foe,.75,.2);const n=spawn(K,'sasuke',ent,tw);enterRun(K,n,ent,spot,0,.34);
 const hand=()=>K.hand({o:n.o,b:n.b,pos:n.o.position},'aL');
 K.at(.36,()=>{face(n,foe.pos);n.pose.aL=.5;n.pose.aLz=.2;n.pose.aLf=-.6;n.pose.aR=-1.0;n.pose.aRz=-.6;n.pose.aRf=-1.2;n.b.body.rotation.x=.35});
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(e.t>.38&&e.t<.95&&Math.random()<.8){const h=hand();const b=bolt(K,h,h.clone().add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.5,(Math.random()-.5)*.6)),0x9ad8ff,4,.04);K.add(b,(e2)=>e2.t<.06)}return e.t<1.0});
 K.lamp(0x8ad0ff,(e)=>e.t<1.1&&n.o.parent&&[hand(),e.t<.4?0:e.t<.95?.8:Math.max(0,.8-(e.t-.95)*5)],1.2);
 K.at(.6,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=Math.min(1,e.t/.2);n.o.position.lerpVectors(spot,hit,ease(k));legs(n.b,e.t,1);if(k>=1){legs(n.b,0,0);n.pose.aL=-1.5;n.pose.aLz=0;n.pose.aLf=0}
  if(Math.random()<.7){const g=fxBox(K,.06,.02,.25,0xc8ecff,.9);g.position.copy(n.o.position).setY(.05);g.rotation.y=n.o.rotation.y;K.add(g,(e2)=>{g.material.opacity=.9*(1-e2.t/.3);return e2.t<.3})}return k<1}));
 K.at(.82,()=>{K.impact(.12,2);K.knock(foe,1.5,.3);const c=K.chest(foe);for(let i=0;i<4;i++){const b=bolt(K,c,c.clone().add(K.V((Math.random()-.5)*1.6,(Math.random()-.5)*1.2,(Math.random()-.5)*1.6)),0x9ad8ff,5,.05);K.add(b,(e)=>e.t<.12)}});
 K.at(1.1,()=>{n.b.body.rotation.x=0;n.pose.aL=0;n.pose.aR=0;n.pose.aRz=0});S3.ex(K,n,me,1.2,'smoke',{pre:'nod'});return .82};
// Hinata Hyuga: Twin Lion Fists (wiki: Gentle Fist chakra shaped into two lion heads round her hands): she activates her
// Byakugan (veins round her eyes), takes the Gentle Fist stance, lion heads of blue-violet chakra roar up round both
// fists, and she drives two palm strikes into the enemy
function lionHead(K){const T=K.T,g=K.group(),geo=new T.IcosahedronGeometry(1,1);for(const [k,c,o] of [[1,0x6a7aff,.55],[.75,0x9aa8ff,.85],[.45,0xe0e6ff,1]]){const m=new T.Mesh(geo,K.BM(c,o));m.scale.set(.38*k,.34*k,.44*k);m.castShadow=false;g.add(m)}
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2,c=K.cone(.06,.22,0x8a9aff,Math.cos(a)*.2,Math.sin(a)*.2,-.06,4);c.material=K.BM(0x8a9aff,.8);c.rotation.z=a-Math.PI/2;c.castShadow=false;g.add(c)}
 for(const s of [-1,1]){const e=fxBox(K,.05,.03,.02,0xffffff,1);e.position.set(s*.08,.06,.25);g.add(e)}return g}
MV.hinata_lions=(K,me,foe)=>{const tw=K.toward(me),spot=spotBy(K,me,foe,1.0,.35),ent=side(K,me,2.8,.2);const n=spawn(K,'hinata',ent,tw);enterRun(K,n,ent,spot,0,.36);const L=[];
 K.at(.38,()=>{face(n,foe.pos);n.pose.aR=-1.3;n.pose.aRf=-.4;n.pose.aL=-.6;n.pose.aLf=-.8;for(const x of [-.1,.1]){const v=fxBox(K,.02,.06,.02,0xd0c8e8,1);v.position.set(x,.15,.14);n.b.head.add(v)}
  for(const a of ['aL','aR']){const lh=lionHead(K);lh.scale.setScalar(.01);L.push(lh);K.add(lh,(e)=>{if(!n.o.parent)return false;lh.position.copy(K.hand({o:n.o,b:n.b,pos:n.o.position},a,.08));lh.rotation.y=n.o.rotation.y;lh.scale.setScalar(Math.min(1,e.t/.2)*(1+Math.sin(e.t*16)*.06));return e.t<.75})}});
 K.at(.62,()=>{n.rate=40;n.pose.aR=-1.55;n.pose.aRf=0;n.pose.aL=-.4});K.at(.72,()=>{K.impact(.06,1.3);K.knock(foe,.5,.2);K.ring(K.chest(foe),0x9aa8ff,1.2,.25,.6)});
 K.at(.82,()=>{n.pose.aL=-1.55;n.pose.aLf=0;n.pose.aR=-.6;n.pose.aRf=-.6});K.at(.92,()=>{K.impact(.08,1.5);K.knock(foe,.9,.3);K.ring(K.chest(foe),0x9aa8ff,1.4,.25,.6)});
 K.at(1.15,()=>{n.pose.aR=n.pose.aL=0;n.pose.aRf=n.pose.aLf=0});S3.ex(K,n,me,1.2,'smoke',{pre:'bow',col:0xf0eef4});return .72};
// Minato Namikaze: Flying Raijin (wiki: he teleports instantly to any kunai marked with his formula, in a yellow flash):
// a three-pronged marked kunai thunks into the ground beside Naruto; a yellow flash and Minato is there, his hand on
// Naruto's shoulder; a warm golden shield closes round Naruto, and with another flash Minato is gone
MV.minato_raijin=(K,me)=>{const tw=K.toward(me),spot=side(K,me,.8,-.05);const k=K.group(K.cone(.05,.28,0x4a4e5a,0,0,0,4),K.cone(.035,.18,0x4a4e5a,-.07,-.05,0,4),K.cone(.035,.18,0x4a4e5a,.07,-.05,0,4),K.box(.035,.16,.035,0xd8d0b0,0,-.2,0));
 k.children[1].rotation.z=.6;k.children[2].rotation.z=-.6;k.children.forEach(m=>m.castShadow=false);fly(K,k,me.pos.clone().add(K.V(3,3,0)),spot.clone().add(K.V(0,.08,0)),.3,.2,()=>K.dust(spot,3,.15));
 let n;K.at(.42,()=>{const fl=K.glow(.6,0xffe040,.8);fl.castShadow=false;fl.position.copy(spot).add(K.V(0,.9,0));K.add(fl,(e)=>{fl.scale.setScalar(1+e.t*3);fl.material.opacity=.8*(1-e.t/.25);return e.t<.25});
  n=spawn(K,'minato',spot.clone(),tw);face(n,me.pos);n.pose.aR=-1.4;n.pose.aRz=-.3});
 K.at(.55,()=>{K.aura(me,.9,1.25,0xffd84a,0xfff4b0);K.flatRing(me.pos.clone().setY(.15),0xffd84a,1.4,.4,.5)});
 K.at(1.25,()=>{if(n&&n.o.parent){const fl=K.glow(.6,0xffe040,.8);fl.castShadow=false;fl.position.copy(n.o.position).add(K.V(0,.9,0));K.add(fl,(e)=>{fl.scale.setScalar(1+e.t*3);fl.material.opacity=.8*(1-e.t/.25);return e.t<.25});n.o.parent.remove(n.o)}});return 0};

const form=fig=>(K,me)=>me.fig!==fig?{k:'big',d:0,len:1.3}:{d:0,len:.8};
Object.assign(S3.meta,{shadow_clone:{d:.63,len:1.3},rasengan:{d:.95,len:1.5},ramen:{d:0,len:1.7},sage_mode:form('naruto_sage'),kunai:{d:.44,len:1.0},kurama:{k:'big',d:.85,len:1.7},clone_squad:{d:.85,len:1.4},
 sexy_jutsu:{d:.95,len:1.4},gamabunta:{k:'big',d:1.02,len:1.9},rasenshuriken:{k:'big',d:1.02,len:1.7},baryon:{k:'big',d:.72,len:1.9},frog_kumite:{d:.28,len:1.3},sbb_rasengan:{k:'big',d:1.08,len:1.8},
 sage_toads:{d:.85,len:1.6},tb_bomb:{k:'big',d:1.27,len:2.1},kurama_cloak:form('naruto_kcm'),sakura:{d:0,len:1.9},kakashi:{d:.95,len:1.6},sasuke_chidori:{d:.82,len:1.6},hinata_lions:{d:.72,len:1.6},minato_raijin:{d:0,len:1.5}});
// win pose: Naruto grins, rubs under his nose with a finger and gives a big thumbs-up
S3.wins=S3.wins||{};S3.wins.naruto=(K,me)=>{K.pose(me,{aR:-1.5,aRz:-.15,aRf:-1.1,aL:-.9,aLz:-.3,aLf:-1.9,look:.15,lean:-.05})};
})();
