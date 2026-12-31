// Monkey D. Luffy on the pixel stage: his figure (post-timeskip, plus Gear Second / Fourth (Boundman) / Fifth looks),
// the crewmates who come in for their cards (Zoro, Sanji, Chopper, Nami, Usopp, Franky), the Thousand Sunny and the
// Straw Hat flag, and one staged move per card. Every move is its own animation.
// Look (onepiece.fandom.com appearance notes): open long-sleeved red cardigan with four buttons showing the X scar on
// his chest, yellow sash, blue knee-length shorts with turned-up cuffs, sandals; shaggy black hair, stitched scar under
// his left eye; straw hat with a red band. Gear Fifth: hair and clothes turn white, cloud-like smoke wraps his neck and
// shoulders. Boundman: hugely inflated upper body, arms and legs coated black with haki, hair floating up.
// Rubber moves are done with a stretching arm built for the move (the real arm hides while it is out). No text, no
// full-screen flashes; anything with light (fire, lightning, lasers) lights the stage softly in its colour.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx)return;const F=S3.figs,MV=S3.moves,human=S3.human;
const {side,summon,legs,friend,kiBall,beam,aimAt,ghost,spike,ADD,lerp,clamp01,ease}=S3.fx;
const SKIN=0xf1c9a0,RED=0xc8232c,REDD=0x9a1a22,SASH=0xf0c234,SHORTS=0x3d5fa8,HAIR=0x141418,STRAW=0xf2cf63,BAND=0xd0242c,HAKI=0x1b1a26;
const fxBox=(K,w,h,d,c,o=1)=>S3.kit.bit(K,w,h,d,c,o);
const flick=(op,sp=9)=>(f,t)=>{if(f.b.halo)f.b.halo.material.opacity=op+Math.sin(t*sp)*.03};

// ---------- figures ----------
// the straw hat: brim, crown, red band (each a different radius so no faces touch)
function strawHat(K,col=STRAW){const h=K.group(K.cyl(.3,.3,.03,col,0,0,0,14),K.cyl(.165,.175,.15,col,0,.09,0,12),K.cyl(.18,.18,.07,BAND,0,.05,0,12),K.cyl(.12,.16,.02,col,0,.172,0,12));return h}
const HAIR_L=[[-.12,.3,.13,-.5,-.6,.6,.12,.05],[-.03,.32,.15,-.1,-.8,.6,.13,.05],[.07,.32,.15,.2,-.8,.6,.12,.05],[.14,.29,.12,.6,-.6,.5,.11,.045],
 [-.16,.22,.02,-1,-.5,.1,.12,.05],[.16,.22,.02,1,-.5,.1,.12,.05],[-.1,.25,-.14,-.4,-.6,-1,.13,.05],[.08,.25,-.15,.3,-.6,-1,.13,.05],[0,.2,-.16,0,-.8,-.8,.13,.05]];
function luffyBuild(K,o={}){const cloth=o.cloth||RED,shorts=o.shorts||SHORTS,hair=o.hair||HAIR,skin=o.skin||SKIN,limb=o.haki?HAKI:skin;
 const {g,b}=human(K,{hip:.74,leg:limb,shoe:o.haki?HAKI:0x9a6a3a,lw:.13,ld:.15,lx:.1,arm:cloth,aw:.13,al:.52,sx:.29,sy:.56,neck:.76,hand:limb});
 // legs with knees (pose keys lLk/lRk; the stage bends them by itself when he crouches): thigh in the shorts, turned-up
 // cuff just above the knee, bare shin, sandal on a foot that levels itself
 const H=.7;b.legH=H;for(const [l,k] of [[b.lL,'lLk'],[b.lR,'lRk']]){l.clear();l.add(K.box(.17,H/2+.02,.19,shorts,0,-H/4,0),K.box(.18,.085,.2,o.cuff||0x6d8cc8,0,-H/2+.05,0));
  const sh=K.group();sh.position.y=-H/2;sh.add(K.box(.12,H/2,.14,limb,0,-H/4,0));const ft=K.group();ft.position.y=-H/2;ft.add(K.box(.14,.05,.24,o.haki?HAKI:0x9a6a3a,0,-.02,.04),K.box(.13,.03,.03,o.haki?HAKI:0x6a4a2a,0,.02,.06));
  sh.add(ft);l.add(sh);b[k]=sh;b[k.replace('k','ft')]=ft}
 // arms with elbows (pose keys aLf/aRf): red sleeve to just below the elbow, bare forearm, fist
 for(const [a,k] of [[b.aL,'aLf'],[b.aR,'aRf']]){a.clear();a.add(K.box(.14,.3,.15,cloth,0,-.15,0));const fo=K.group();fo.position.y=-.29;
  fo.add(K.box(.15,.1,.16,cloth,0,-.04,0),K.box(.115,.24,.125,limb,0,-.16,0),K.box(.13,.12,.14,limb,0,-.33,0));fo.userData.len=.36;a.add(fo);b[k]=fo}
 // torso: bare chest (with the X scar) between the open cardigan's front panels, sash at the waist
 b.body.add(K.box(.36,.5,.22,skin,0,.33,0),K.box(.1,.5,.25,cloth,-.135,.33,0),K.box(.1,.5,.25,cloth,.135,.33,0),K.box(.4,.5,.07,cloth,0,.33,-.095),K.box(.38,.12,.15,cloth,0,.6,-.04),
  K.box(.41,.09,.27,o.sash||SASH,0,.06,0),K.box(.1,.16,.02,o.sash||SASH,.12,-.04,.12));
 for(let i=0;i<4;i++)b.body.add(K.box(.025,.025,.02,o.btn||0xf2e6b8,.09,.52-i*.1,.128));
 if(!o.noScar){const s1=K.box(.02,.2,.012,0xb87a66,0,.4,.117),s2=K.box(.02,.2,.012,0xb87a66,0,.4,.118);s1.rotation.z=.7;s2.rotation.z=-.7;b.body.add(s1,s2)}
 b.head.add(K.box(.28,.29,.27,skin,0,.15,0),K.box(.06,.035,.02,o.eye||0x16161c,-.065,.17,.136),K.box(.06,.035,.02,o.eye||0x16161c,.065,.17,.136),K.box(.12,.03,.02,0x8a2a2a,0,.07,.136),
  K.box(.035,.012,.012,0x8a4a3a,-.075,.12,.137),K.box(.012,.03,.012,0x8a4a3a,-.085,.12,.138),K.box(.012,.03,.012,0x8a4a3a,-.065,.12,.138));
 b.hair=K.group(K.box(.3,.11,.3,hair,0,.31,-.005),K.box(.3,.2,.09,hair,0,.21,-.115));for(const h of HAIR_L)b.hair.add(spike(K,hair,h));b.head.add(b.hair);
 b.hat=strawHat(K);b.hat.position.set(0,.37,-.01);b.hat.rotation.x=-.08;b.head.add(b.hat);
 if(o.clouds){b.clouds=K.group();for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const c=K.ball(.09+(i%3)*.025,0xf6f6fb,Math.cos(a)*.24,.66+Math.sin(i*1.7)*.04,Math.sin(a)*.18,1);c.castShadow=false;b.clouds.add(c)}b.body.add(b.clouds)}
 if(o.steam){b.halo=K.glow(.45,o.steam,.1);b.halo.scale.set(.8,1.35,.8);b.halo.position.y=.05;b.halo.castShadow=false;b.body.add(b.halo)}
 return g}
F.luffy={height:1.72,build:K=>luffyBuild(K)};
// Gear Second: skin flushed pink, steam pouring off him
F.luffy_g2={height:1.72,idle:flick(.1,8),build:K=>luffyBuild(K,{skin:0xf29a9a,steam:0xffd6d6})};
// Gear Fifth: white hair and clothes, cloud-like smoke wrapped round his neck and shoulders, red rings in his eyes
F.luffy_g5={height:1.76,idle:(f,t)=>{if(f.b.clouds){f.b.clouds.rotation.y=t*.6;f.b.clouds.children.forEach((c,i)=>c.scale.setScalar(1+Math.sin(t*3+i)*.12))}if(f.b.hair)f.b.hair.rotation.z=Math.sin(t*2.2)*.05},
 build:K=>luffyBuild(K,{cloth:0xf4f4f8,shorts:0xeaeaf0,cuff:0xffffff,hair:0xf8f8fc,sash:0xe8e8ee,btn:0xd8d8e0,eye:0xd8283a,clouds:true})};
// Gear Fourth (Boundman): huge inflated chest and shoulders, haki-black arms and legs with red flame marks, hair floating up
F.luffy_g4={height:2.05,idle:flick(.1,6),build:K=>{const g=luffyBuild(K,{haki:true,steam:0xfff0e0});const b=g.userData.b;
 b.body.scale.set(1.75,1.2,1.55);b.body.position.y+=.06;for(const a of [b.aL,b.aR]){a.scale.set(1.9,1.15,1.9);a.add(K.box(.12,.06,.135,0xc8232c,0,-.18,0))}for(const l of [b.lL,b.lR])l.scale.set(1.3,1,1.3);
 b.head.scale.set(.6,.85,.66);b.hair.position.y+=.04;b.hair.scale.y=1.4;return g}};
// --- crew ---
// Roronoa Zoro (post-timeskip): short green hair, scar down his closed left eye, long dark green coat with a red sash,
// black haramaki, dark trousers, boots; three swords at his hip (white Wado Ichimonji, black, and a dark-purple hilt)
F.zoro={height:1.82,build:K=>{const C=0x2f5a3a;const {g,b}=human(K,{hip:.86,leg:0x2a2a2e,shoe:0x1a1a1c,lw:.16,ld:.19,lx:.11,arm:C,aw:.14,al:.58,sx:.32,sy:.64,neck:.88,hand:SKIN});
 b.body.add(K.box(.46,.66,.28,C,0,.36,0),K.box(.2,.4,.02,SKIN,0,.48,.145),K.box(.48,.14,.3,0x1a1a20,0,.08,0),K.box(.5,.06,.31,0xb02a2a,0,.17,0),K.box(.5,.3,.25,C,0,-.12,-.03));
 for(const [z,c,r] of [[.17,0xf2f2ee,-.35],[.2,0x1c1c22,-.45],[.23,0x5a2a6a,-.55]]){const s=K.group(K.box(.04,.62,.04,c,0,0,0),K.box(.05,.16,.05,0x2a2a30,0,.38,0));s.position.set(.25,0,z-.2);s.rotation.x=r;b.body.add(s)}
 b.head.add(K.box(.29,.3,.28,0xe8c39c,0,.15,0),K.box(.31,.1,.3,0x3fa04a,0,.32,0),K.box(.31,.14,.08,0x3fa04a,0,.24,-.12),K.box(.06,.03,.02,0x16161c,.065,.18,.141),K.box(.015,.12,.012,0x8a4a3a,-.065,.18,.142),K.box(.06,.01,.02,0x16161c,-.065,.18,.141),
  K.box(.02,.04,.02,0xf0c040,-.15,.1,0));
 b.swordR=K.group(K.box(.05,.7,.03,0xe8ecf2,0,-.4,0),K.box(.14,.03,.08,0xd0a040,0,-.04,0));b.swordR.position.set(0,-.6,.04);b.swordR.rotation.x=-1.15;b.swordR.visible=false;b.aR.add(b.swordR);
 b.swordL=K.group(K.box(.05,.7,.03,0xe8ecf2,0,-.4,0),K.box(.14,.03,.08,0xd0a040,0,-.04,0));b.swordL.position.set(0,-.6,.04);b.swordL.rotation.x=-1.15;b.swordL.visible=false;b.aL.add(b.swordL);
 b.swordM=K.box(.7,.03,.05,0xf4f4f0,.3,.08,.16);b.swordM.visible=false;b.head.add(b.swordM);return g}};
// (Figures face +z, so a character's own left is +x.)
// Sanji (post-timeskip, One Piece; as in the Sanji card frame): tall and lean, black two-piece suit worn open over a
// blue shirt with a dark tie, blue shirt cuffs, black pointed shoes; straight blond hair with a long fringe swept over
// his right eye, the visible left eye under his curled "swirl" eyebrow, a thin blond goatee, a lit cigarette
const crown=(K,c)=>{const a=K.ball(.2,c,0,.3,-.01,1);a.scale.set(1.02,.62,.98);const n=K.ball(.185,c,0,.15,-.075,1);n.scale.set(1.02,.95,.84);return K.group(a,n)};
F.sanji={height:1.8,build:K=>{const S=0x1c1c22,S2=0x111116,BL=0x4a7ad0,HR=0xf2d35a,HR2=0xd8b848,st=S3.fr.strand;
 const {g,b}=human(K,{hip:.88,leg:S,shoe:0x0e0e10,lw:.14,ld:.17,lx:.1,arm:S,aw:.13,al:.58,sx:.3,sy:.64,neck:.88,hand:SKIN});
 // open jacket over the shirt: torso, shirt V, tie, lapels, a jacket hem with the vent, pocket flaps
 b.body.add(K.box(.42,.66,.27,S,0,.35,0),K.box(.14,.4,.02,BL,0,.48,.14),K.box(.045,.32,.012,S2,0,.45,.152),K.box(.06,.03,.014,S2,0,.6,.152));
 for(const sd of [-1,1]){const l=K.box(.07,.34,.022,S2,sd*.085,.5,.146);l.rotation.z=sd*.22;b.body.add(l);const c=K.box(.06,.04,.02,BL,sd*.045,.665,.15);c.rotation.z=-sd*.5;b.body.add(c);
  b.body.add(K.box(.1,.025,.02,S2,sd*.12,.2,.143))}
 b.body.add(K.box(.45,.12,.3,S,0,.0,0),K.box(.035,.12,.02,S2,0,-.01,-.142));
 // shoulders squared by the jacket, blue shirt cuffs at the wrists, pointed shoes
 for(const a of [b.aL,b.aR])a.add(K.box(.16,.1,.17,S,0,-.02,0));
 for(const l of [b.lL,b.lR])l.add(K.box(.12,.05,.1,0x0e0e10,0,-.84,.14));
 // face: one visible eye (his left), the swirl brow, nose, mouth, goatee
 b.head.add(K.box(.28,.3,.27,SKIN,0,.15,0),K.box(.06,.04,.02,0x2a4a8a,.065,.17,.136),K.box(.075,.025,.02,HR2,.065,.21,.137),
  K.box(.03,.04,.02,HR2,.1,.225,.137),
  K.box(.03,.035,.02,0xe0a880,0,.115,.14),K.box(.07,.018,.02,0x8a3a2a,0,.07,.136),K.box(.05,.04,.02,HR2,0,.035,.137));
 // the cigarette at the corner of his mouth: white paper, orange ember, a thin curl of smoke
 {const cg=K.group(K.box(.016,.016,.11,0xf4f0e8,0,0,.055),K.box(.03,.03,.03,0xff7a2a,0,0,.12));cg.position.set(.035,.07,.14);cg.rotation.set(-.15,.35,0);b.head.add(cg)}
 // hair: crown, back to the nape, short sides, and the long fringe falling over his right eye to the cheek
 b.hair=K.group(crown(K,HR));
 for(let i=0;i<6;i++){const a=-Math.PI*.95+i/5*Math.PI*.9;const x=Math.cos(a)*.17,z=Math.sin(a)*.16-.01;b.hair.add(st(K,HR,[[x*.8,.34,z*.8],[x*1.1,.22,z*1.1],[x*1.1,.12,z*1.08]],.07,.035))}
 for(let i=0;i<5;i++){const x=.02-i*.04;b.hair.add(st(K,HR,[[x+.04,.37,.08],[x,.3,.155],[x-.02,.2,.165],[x-.03,.1,.16]],.045,.02))}
 for(let i=0;i<3;i++){const x=.13-i*.04;b.hair.add(st(K,HR,[[x-.03,.37,.08],[x,.31,.15],[x+.01,.255,.152]],.035,.012))}
 b.head.add(b.hair);b.fire=null;return g}};
// Tony Tony Chopper (Brain Point): rounded reindeer silhouette, blue cap over the pink hat,
// blue nose and a medical backpack. Keep Luffy's existing friend rig and healing choreography.
F.chopper={height:.95,build:K=>{
 const FUR=0xc88d53,HOOVES=0x4b4940,TAN=0xe1b576,HAT=0x36a7c5,PINK=0xe38080,PACK=0x316fa7,SHORT=0xd17a48;
 const {g,b}=human(K,{hip:.245,leg:FUR,shoe:HOOVES,lw:.1,ld:.12,lx:.073,arm:FUR,aw:.09,al:.26,sx:.136,sy:.28,neck:.415,hand:HOOVES});
 const oval=(r,c,x,y,z,sx,sy,sz)=>{const m=K.ball(r,c,x,y,z,1);m.scale.set(sx,sy,sz);return m};
 const turn=(c,p,zs=1)=>{const m=new K.T.Mesh(new K.T.LatheGeometry(p.map(([x,y])=>new K.T.Vector2(x,y)),12),K.M(c));m.scale.z=zs;m.castShadow=true;m.receiveShadow=true;return m};
 // A pear-shaped body, with its upper volume tucked under each rotating arm root.
 // Replace only the default rig's block meshes, not any of its animated joints.
 b.neck=oval(.067,FUR,0,.363,0,.93,1.15,.99);
 b.body.add(turn(FUR,[[0,.012],[.115,.016],[.150,.089],[.155,.164],[.138,.227],[.111,.278],[.078,.326],[.047,.364],[0,.379]],.78),
  b.neck,oval(.128,PACK,0,.173,-.130,.91,1.08,.67),K.box(.135,.075,.064,0x3f85b8,0,.218,-.197));
 const T=K.T;
 // Fitted sleeveless top with broad vertical cream/yellow stripes, modeled as one fabric surface.
 {const p=[],idx=[],geom=new T.BufferGeometry(),n=18;
  const profile=[[.151,.068],[.158,.102],[.160,.167],[.146,.231],[.112,.288]];
  for(let j=0;j<profile.length;j++)for(let i=0;i<n;i++){
   const [r,y]=profile[j],t=i*2*Math.PI/n;
   p.push(r*Math.sin(t),y-(j===4?.037*Math.abs(Math.sin(t)):0),r*.81*Math.cos(t));
  }
  for(let i=0;i<n;i++){const start=idx.length;
   for(let j=0;j<profile.length-1;j++){const a=j*n+i,d=j*n+(i+1)%n,b=a+n,c=d+n;idx.push(a,d,b,d,c,b)}
   geom.addGroup(start,idx.length-start,((i+1)%3===0)?1:0);
  }
  geom.setAttribute('position',new T.Float32BufferAttribute(p,3));geom.setIndex(idx);geom.computeVertexNormals();
  const top=new T.Mesh(geom,[K.M(0xe3b64a),K.M(0xead3a0)]);top.castShadow=top.receiveShadow=true;b.body.add(top);
 }
 // One welded surface: the two leg openings meet at a shared inseam and share one continuous waist.
 // Waist points follow the body, cuffs the legs, and the saddle blends both; no separate shorts cuffs.
 {const n=16,p=[],ids=[],weights=[],idx=[],shared=new Map();
  const add=(x,y,z,j,w,h)=>{const k=p.length/3;p.push(x,y+b.body.position.y,z);ids.push(0,j,h,0);weights.push(1-w,w*(h===j?0:.5)+(h===j?w:0),h===j?0:w*.5,0);return k};
  for(const s of [-1,1]){
   const rings=[],j=s<0?1:2;
   for(let k=0;k<4;k++){const ring=[];for(let i=0;i<n;i++){
    const t=i*2*Math.PI/n,si=Math.sin(t),co=Math.cos(t);
    if(k===0){
     const common=i===0||i>=n/2;
     if(common&&shared.has(i)){ring.push(shared.get(i));continue}
     const x=i<=n/2?s*.152*si:0;
     const y=i<=n/2?.091:.091-.111*Math.pow(-si,.63);
     const v=add(x,y,.116*co,j,i<=n/2?0:.58,.0+3-j);
     if(common)shared.set(i,v);ring.push(v);
    }else{
     const [y,xr,zr,w]=[[0,0,0,0],[-.039,.080,.091,.60],[-.086,.075,.075,1],[-.069,.058,.058,1]][k];
     const v=add(s*(.075+xr*si),y+(k===1?.012*Math.max(0,si):0),zr*co,j,w,j);ring.push(v);
    }
   }rings.push(ring)}
   for(let k=0;k<rings.length-1;k++)for(let i=0;i<n;i++){
    const next=(i+1)%n,a=rings[k][i],d=rings[k][next],b=rings[k+1][i],c=rings[k+1][next];
    if(s===1)idx.push(a,b,d,d,b,c);else idx.push(a,d,b,d,c,b);
   }
  }
  const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(p,3));
  geom.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4));geom.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
  geom.setIndex(idx);geom.computeVertexNormals();
  const shorts=new T.SkinnedMesh(geom,K.M(SHORT));shorts.castShadow=shorts.receiveShadow=true;shorts.frustumCulled=false;
  g.add(shorts);g.updateMatrixWorld(true);shorts.bind(new T.Skeleton([b.body,b.lL,b.lR]));
 }
 for(const a of [b.aL,b.aR]){
  a.clear();a.add(turn(FUR,[[0,-.242],[.041,-.235],[.046,-.19],[.047,-.101],[.054,-.027],[.052,.021],[.031,.039],[0,.043]],.96),
    oval(.062,HOOVES,0,-.248,.007,.83,1,.91));
 }
 for(const l of [b.lL,b.lR]){
  l.clear();l.add(
    turn(FUR,[[0,-.203],[.041,-.199],[.052,-.158],[.058,-.098],[.050,-.076],[0,-.074]],.97),
    oval(.066,HOOVES,0,-.205,.027,.88,.62,1.22));
 }
 // Brain Point in the Sabaody/Fish-Man Island look: tan face, wide cyan cap, long flaps,
 // pink visor and circular X badge. The broad eye whites stay readable at native stage resolution.
 b.head.position.y-=.028;b.head.scale.set(1.08,1.04,1.06);
 b.head.add(oval(.198,0xab743f,0,.132,-.018,1.04,.80,.84),
  oval(.176,TAN,0,.122,.053,1.06,.80,.62),
  oval(.035,0x235f9e,0,.098,.168,1.02,.69,.62));
 const st=S3.fr.strand;
 for(const s of [-1,1]){
  const ear=oval(.073,TAN,s*.187,.156,-.024,1.09,.45,.64);ear.rotation.z=s*.27;
  b.head.add(ear,oval(.035,0x372e26,s*.079,.136,.163,1,1,.68));
  const stem=K.box(.086,.178,.083,0x9d693c,s*.218,.306,-.033);stem.rotation.z=-s*.41;
  const tine=K.box(.084,.113,.076,0x9d693c,s*.270,.376,-.042);tine.rotation.z=-s*.57;b.head.add(stem,tine);
  const flap=K.box(.064,.138,.055,HAT,s*.167,.126,.082);flap.rotation.z=-s*.12;
  b.head.add(flap);
 }
 const hat=oval(.212,HAT,0,.323,-.021,1.13,.76,.97);b.head.add(hat);
 const plate=(radius,color,z)=>{const m=K.cyl(radius,radius,.018,color,0,.342,z,16);m.rotation.x=Math.PI/2;return m};
 b.head.add(plate(.098,0xa6c6bf,.166),plate(.079,PINK,.181));
 // Curved bill follows the cap and projects above the face.
 b.head.add(st(K,PINK,[[-.159,.219,.136],[-.091,.251,.185],[0,.269,.199],[.091,.251,.185],[.159,.219,.136]],.041,.030,10));
 const mark=new T.Shape();
 [[-.054,-.025],[-.025,-.054],[0,-.030],[.025,-.054],[.054,-.025],[.030,0],[.054,.025],[.025,.054],[0,.030],[-.025,.054],[-.054,.025],[-.030,0]]
  .forEach(([u,v],i)=>i?mark.lineTo(u,v):mark.moveTo(u,v));
 mark.closePath();const badge=new T.Mesh(new T.ShapeGeometry(mark),K.M(0xfff5ed));
 badge.position.set(0,.342,.218);b.head.add(badge);
 return g;
}};
// Nami (post-timeskip): long wavy orange hair down to her waist with a side-parted fringe, brown eyes; a blue-and-white
// bikini top, low-rise blue jeans with a brown belt, heeled sandals; the pinwheel-and-tangerine tattoo on her left
// shoulder, the Log Pose on her left wrist; the Sorcery Clima-Tact (blue segmented staff with white joints)
F.nami={height:1.7,build:K=>{const OR=0xf08a2a,OR2=0xd8701e,BLU=0x3a7ad8,JN=0x3a5a9a,st=S3.fr.strand;
 const {g,b}=human(K,{hip:.84,leg:JN,shoe:0xe8c088,lw:.13,ld:.16,lx:.09,arm:SKIN,aw:.11,al:.54,sx:.27,sy:.6,neck:.82,hand:SKIN});
 b.body.add(K.box(.36,.62,.23,SKIN,0,.33,0));
 // bikini top: two cups with a white stripe, a band round the back, a halter tie behind the neck
 for(const sd of [-1,1])b.body.add(K.box(.15,.12,.05,BLU,sd*.085,.5,.105));
 b.body.add(K.box(.04,.14,.02,BLU,0,.6,-.118));
 // low-rise jeans with a brown belt and buckle, heeled sandals
 b.body.add(K.box(.38,.16,.25,JN,0,.05,0));
 for(const l of [b.lL,b.lR])l.add(K.box(.04,.08,.04,0xd8a870,0,-.8,-.06));
 // tattoo on her left shoulder (blue pinwheel, orange tangerine), the Log Pose strapped to her left wrist
 b.aR.add(K.box(.012,.07,.07,0x2a5aa8,.06,-.13,0),K.box(.12,.035,.13,0x8a5a2a,0,-.48,0),K.ball(.04,0xbfe8ff,.07,-.48,0,1));
 // face: big brown eyes with lashes, brows, nose, smile
 b.head.add(K.box(.27,.29,.26,SKIN,0,.15,0),K.box(.03,.035,.02,0xe0a880,0,.115,.135),K.box(.06,.016,.02,0xa84a3a,0,.07,.132));
 for(const x of [-.062,.062])b.head.add(K.box(.06,.045,.02,0x6a3b20,x,.165,.131),K.box(.07,.022,.022,0x2a1a12,x,.198,.133));
 // hair: crown, nine long wavy locks down her back to the waist, locks over the shoulders, side-parted fringe
 b.hair=K.group(crown(K,OR));
 for(let i=0;i<5;i++){const x=-.14+i*.07,w=(i%2?1:-1)*.03;b.hair.add(st(K,OR,[[x*.8,.32,-.12],[x*1.15,.1,-.19],[x*1.2+w,-.15,-.2],[x*1.25-w,-.4,-.17],[x*1.25+w,-.62,-.14],[x*1.2,-.78,-.12]],.075,.035))}
 for(const sd of [-1,1]){b.hair.add(st(K,OR,[[sd*.13,.32,.05],[sd*.17,.15,.08],[sd*.18,-.05,.1],[sd*.2+sd*.02,-.25,.12],[sd*.19,-.42,.12]],.045,.018));}
 {const fr=K.box(.22,.08,.05,OR,-.02,.28,.13);fr.rotation.z=.15;b.hair.add(fr)}
 b.head.add(b.hair);
 // the Sorcery Clima-Tact: three blue rods with white joints and round ends, held across the hand
 b.staff=K.group();for(let i=0;i<3;i++)b.staff.add(K.box(.06,.22,.06,0x2a6ad8,0,-.24+i*.24,0));for(const y of [-.12,.12])b.staff.add(K.box(.075,.05,.075,0xf2f2f2,0,y,0));
 for(const y of [-.37,.37])b.staff.add(K.ball(.045,0xf2f2f2,0,y,0,1));b.staff.position.set(0,-.58,.05);b.staff.rotation.x=Math.PI/2;b.aR.add(b.staff);return g}};
// Usopp (post-timeskip, onepiece.fandom.com > Usopp > Appearance): tan skin, his long nose sticking straight out, thick
// lips, small goatee; long thick curly black hair hanging down his back under a white wide-brimmed sun cap;
// headphones over his ears and goggles (orange lenses) hanging round his neck; muscular and bare-chested with red
// suspenders; rolled-up yellow trousers, boots; red satchel at his hip; blue-and-white striped wristband on his left
// arm. He fires Pop Greens from his big black Kuro Kabuto slingshot.
F.usopp={height:1.78,build:K=>{const SK=0xa8714a,HAIR=0x141418,PANT=0xe6c040;const {g,b}=human(K,{hip:.84,leg:PANT,shoe:0x5a3a22,lw:.15,ld:.18,lx:.1,arm:SK,aw:.14,al:.56,sx:.31,sy:.62,neck:.86,hand:SK});
 for(const l of [b.lL,b.lR])l.add(K.box(.17,.08,.2,0xd4ac30,0,-.48,0),K.box(.155,.22,.19,0x5a3a22,0,-.66,0));
 b.body.add(K.box(.44,.64,.27,SK,0,.34,0),K.box(.17,.12,.02,0x96603e,-.1,.5,.14),K.box(.17,.12,.02,0x96603e,.1,.5,.141),K.box(.45,.18,.28,PANT,0,.05,0),
  K.box(.05,.66,.02,0xc8282e,-.12,.38,.142),K.box(.05,.66,.02,0xc8282e,.12,.38,.143),K.box(.05,.66,.02,0xc8282e,-.12,.38,-.142),K.box(.05,.66,.02,0xc8282e,.12,.38,-.143),
  K.box(.2,.2,.1,0xc02a2a,.25,.08,-.08),K.box(.04,.5,.02,0x8a1a1a,.1,.35,-.145));
 b.aL.add(K.box(.155,.06,.16,0x3a6ad8,0,-.5,0),K.box(.157,.03,.162,0xffffff,0,-.46,0));
 b.head.add(K.box(.28,.3,.27,SK,0,.15,0),K.box(.05,.05,.34,SK,0,.15,.3),K.box(.12,.04,.03,0x8a4a3a,0,.06,.14),K.box(.05,.05,.04,HAIR,0,.0,.13),
  K.box(.06,.04,.02,0xffffff,-.065,.2,.137),K.box(.06,.04,.02,0xffffff,.065,.2,.137),K.box(.03,.04,.021,0x16161c,-.06,.2,.139),K.box(.03,.04,.021,0x16161c,.06,.2,.139),
  K.box(.08,.12,.1,0x2a2a30,-.16,.16,0),K.box(.08,.12,.1,0x2a2a30,.16,.16,0),K.box(.34,.03,.04,0x2a2a30,0,.33,0));
 // white sun cap: wide flat brim and low crown
 b.head.add(K.cyl(.27,.27,.03,0xf2f0e6,0,.33,0,12),K.cyl(.16,.17,.1,0xf2f0e6,0,.39,0,12));
 // long curly hair: a big mass down the back, curls bulging out round the sides and the ends
 b.head.add(K.box(.36,.3,.12,HAIR,0,.16,-.17),K.box(.42,.36,.14,HAIR,0,-.15,-.2),K.box(.46,.28,.14,HAIR,0,-.45,-.21));
 for(const [x,y,z,r] of [[-.2,.15,-.08,.08],[.2,.15,-.08,.08],[-.22,-.1,-.16,.1],[.22,-.1,-.16,.1],[-.2,-.42,-.2,.1],[.2,-.42,-.2,.1],[0,-.6,-.22,.11],[-.12,-.58,-.24,.09],[.12,-.58,-.24,.09]])b.head.add(K.ball(r,HAIR,x,y,z,0));
 // goggles hanging at the neck
 b.body.add(K.box(.36,.04,.3,0x3a2a20,0,.66,0),K.box(.09,.07,.04,0xf09a30,-.06,.62,.16),K.box(.09,.07,.04,0xf09a30,.06,.62,.16));
 // Kuro Kabuto: a big black slingshot staff with a forked head (held in the left hand)
 b.sling=K.group(K.box(.06,.5,.06,0x18181c,0,0,0),K.box(.34,.06,.06,0x18181c,0,.26,0),K.box(.06,.2,.06,0x18181c,-.17,.36,0),K.box(.06,.2,.06,0x18181c,.17,.36,0),K.box(.08,.08,.08,0xc8a030,0,-.26,0));
 b.sling.position.set(0,-.66,.14);b.sling.rotation.x=Math.PI/2;b.aL.add(b.sling);return g}};
// Franky, Sabaody / Fish-Man Island: red ball shoulders, cyan steel forearms, open palm-print shirt,
// red briefs, small blue buzz cut, metal nose and slim plated legs. Keep the friend rig's joint names.
F.franky={height:2.0,build:K=>{
 const T=K.T,SK=0xd8ac83,RED=0xac3539,GREEN=0x5e997b,CYAN=0x538a97,DARK=0x517784,STEEL=0x899a98,GOLD=0xe2b359,BLUE=0x3e7792;
 const {g,b}=human(K,{hip:.86,leg:SK,shoe:SK,lw:.13,ld:.16,lx:.125,arm:SK,aw:.16,al:.71,sx:.472,sy:.72,neck:.91,hand:GOLD});
 b.noShoulder=true;
 const oval=(r,c,x,y,z,sx=1,sy=1,sz=1)=>{const m=K.ball(r,c,x,y,z,1);m.scale.set(sx,sy,sz);return m};
 const lathe=(p,c,zs,start=0,sweep=Math.PI*2)=>{const m=new T.Mesh(new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),16,start,sweep),K.M(c));m.scale.z=zs;m.castShadow=m.receiveShadow=true;return m};
 const plate=(x,y,z,w,h,d,c)=>{const m=K.box(w,h,d,c,x,y,z);return m};
 // His taper from broad chest to narrow hips, with the shirt modeled as an open shell, not paint on a box.
 b.neck=oval(.132,SK,0,.846,0,.90,1.18,.94);
 b.body.add(b.neck,lathe([[0,-.10],[.205,-.075],[.224,.05],[.205,.18],[.245,.37],[.301,.62],[.292,.74],[.228,.81],[.100,.882],[0,.892]],SK,.62),
  lathe([[.17,-.18],[.235,-.08],[.227,.05],[.212,.18],[.253,.37],[.311,.62],[.300,.74],[.232,.812]],RED,.67,.68,Math.PI*2-1.36),
  lathe([[0,-.135],[.129,-.129],[.205,-.083],[.217,.016],[.212,.059],[0,.059]],0x9c2736,.73));
 for(const s of [-1,1]){
  const flap=oval(.173,RED,s*.213,-.025,-.027,.46,1.31,.81);flap.rotation.z=s*.17;b.body.add(flap);
  const seam=plate(s*.17,.43,.130,.046,.50,.052,RED);seam.rotation.z=-s*.10;b.body.add(seam);
  // Single palm silhouette per lapel: no overlapping cutouts.
  const leaf=new T.Shape();
  [[-.027,-.079],[.019,-.079],[.021,-.012],[.079,.002],[.078,.046],[.030,.048],[.003,.082],[-.024,.080],[-.045,.044],[-.081,.037],[-.076,-.003],[-.034,-.014]]
   .forEach(([x,y],i)=>i?leaf.lineTo(x,y):leaf.moveTo(x,y));
  leaf.closePath();const print=new T.Mesh(new T.ShapeGeometry(leaf),K.M(0x858264));print.position.set(s*.206,.487,.159);print.rotation.y=s*.57;
  b.body.add(print);
  const pec=oval(.132,SK,s*.108,.585,.109,1.03,.87,.55);b.body.add(pec);
 }
 for(const a of [b.lL,b.lR]){
  a.clear();a.add(lathe([[0,-.805],[.057,-.777],[.061,-.53],[.079,-.37],[.093,-.24],[.112,-.06],[.082,.018],[0,.025]],SK,.92),
   oval(.081,STEEL,0,-.375,.050,1,.98,.52),plate(0,-.583,.061,.092,.34,.076,STEEL),
   oval(.098,SK,0,-.815,.045,.89,.48,1.60),plate(0,-.805,.117,.116,.068,.097,STEEL));
 }
 const star=new T.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.049:.105,x=Math.cos(a)*r,y=Math.sin(a)*r;i?star.lineTo(x,y):star.moveTo(x,y)}star.closePath();
 const makeShoulder=s=>{
  const n=16,p=[],idx=[],mesh=new T.BufferGeometry(),rings=[[-.224,.01],[-.222,.08],[-.174,.147],[-.099,.208],[-.004,.229],[.098,.197],[.177,.137],[.223,.013]];
  for(const [y,r] of rings)for(let i=0;i<n;i++){const a=i*Math.PI*2/n;p.push(r*Math.sin(a),y,r*Math.cos(a))}
  for(let j=0;j<rings.length-1;j++){const start=idx.length;for(let i=0;i<n;i++){const a=j*n+i,d=j*n+(i+1)%n,b=a+n,c=d+n;idx.push(a,d,b,d,c,b)}mesh.addGroup(start,idx.length-start,j===3?1:0)}
  mesh.setAttribute('position',new T.Float32BufferAttribute(p,3));mesh.setIndex(idx);mesh.computeVertexNormals();
  const o=new T.Mesh(mesh,[K.M(0xb33740),K.M(0xc48741)]);o.rotation.z=s*.50;o.position.set(s*.040,-.008,0);o.castShadow=o.receiveShadow=true;return o;
 };
 for(const [a,s,key] of [[b.aL,-1,'L'],[b.aR,1,'R']]){
  a.clear();a.add(makeShoulder(s),oval(.118,STEEL,0,-.244,0,.88,1.12,.93));
  const e=K.group();e.position.y=-.325;a.add(e);b['a'+key+'f']=e;
  e.add(oval(.118,DARK,0,-.022,0,.97,.83,.97),
   (()=>{
    const panel=new T.Shape();
    [[-.122,-.316],[.122,-.316],[.159,-.273],[.159,-.095],[.119,-.049],[-.119,-.049],[-.159,-.095],[-.159,-.273]]
     .forEach(([x,y],i)=>i?panel.lineTo(x,y):panel.moveTo(x,y));panel.closePath();
    const geo=new T.ExtrudeGeometry(panel,{depth:.188,bevelEnabled:false,steps:1,curveSegments:1});
    const block=new T.Mesh(geo,K.M(CYAN));block.position.z=-.094;block.castShadow=block.receiveShadow=true;return block;
   })());
  const insignia=new T.Mesh(new T.ShapeGeometry(star),K.M(BLUE));insignia.position.set(0,-.182,.100);e.add(insignia);
  const wrist=K.group();wrist.position.y=-.335;e.add(wrist);b['w'+key]=wrist;
  const fist=oval(.098,GOLD,0,-.084,.016,1.14,1.03,.85);wrist.add(fist);b['fist'+key]=fist;
  const hand=K.group(oval(.080,GOLD,0,-.058,.022,1.03,.83,.79));
  for(const q of [-1,1]){const finger=oval(.049,GOLD,-s*.051,-.083+q*.044,.038,1.18,.85,1.05);finger.rotation.z=q*s*.48;hand.add(finger)}
  hand.visible=false;wrist.add(hand);b['palm'+key]=hand;
 }
 b.head.add(oval(.151,SK,0,.145,0,.92,1.08,.91),oval(.148,0x49a8cb,0,.257,-.020,.89,.41,.99),
  plate(0,.180,.134,.205,.070,.040,0x494248),plate(0,.147,.165,.062,.077,.050,STEEL),plate(0,.071,.136,.102,.028,.028,0x987052),
  oval(.074,SK,0,.047,.052,.96,.69,1.05));
 b.beamFocus=K.group();b.beamFocus.position.set(0,.60,.63);b.body.add(b.beamFocus);
 g.userData.frankyRig=true;return g;
}};
S3.fighterFor.luffy='luffy';

// ---------- helpers ----------
// the cloth colour of the current form (Gear Fifth turns his clothes white: stretched sleeves/balloons must match)
const clothOf=me=>me&&me.fig==='luffy_g5'?0xf4f4f8:RED;
const shoulder=(K,me,arm)=>{me.o.updateMatrixWorld(true);return me.b[arm].getWorldPosition(K.V())};
// A rubber arm that shoots out from the shoulder to a target and snaps back with a wobble. The real arm hides while it
// is out. to(e) returns the target point; fist = fist size; col/fistCol colour the stretched arm and fist (haki = black).
function rubberArm(K,me,arm,o){const A=me.b[arm];const T=K.T,g=K.group();const geo=new T.CylinderGeometry((o.r||.055)*1.35,(o.r||.055)*1.35,1,12,1);geo.translate(0,.5,0);geo.rotateX(Math.PI/2);
 const lim=new T.Mesh(geo,K.M(o.col||SKIN));lim.castShadow=true;const sl=new T.Mesh(geo,K.M(o.sleeve||clothOf(me)));sl.scale.set(1.5,1.5,.16);sl.castShadow=true;const fs=(o.fist||1)*.17;const fist=S3.kit.fist(K,o.fistCol||o.col||SKIN,o.fistCol||o.col||0xf6cfa6);fist.children[0].scale.setScalar(fs*2.1);
 g.add(lim,sl,fist);const out=o.out||.14,hold=o.hold||.08,back=o.back||.28;let hit=false,last=null;const side=K.V((Math.random()-.5),0,0);
 K.add(g,(e)=>{const t=e.t;if(me.b[arm]!==A){g.visible=false;return false}A.visible=false;const sh=shoulder(K,me,arm),to=o.to(e);let k,wob=0;
  if(t<out)k=ease(t/out);else if(t<out+hold){k=1;if(!hit){hit=true;o.onHit&&o.onHit(to)}}else{const q=(t-out-hold)/back;k=Math.max(0,1-q);wob=Math.sin(q*Math.PI*3)*(1-q)*.25}
  const p=sh.clone().lerp(to,k).addScaledVector(side,wob);const L=Math.max(.02,sh.distanceTo(p));lim.position.copy(sh);lim.lookAt(p);lim.scale.z=L;sl.position.copy(sh);sl.lookAt(p);
  fist.position.copy(p);fist.lookAt(to.x,to.y,to.z+K.toward(me)*3);if(o.fistScale)fist.scale.setScalar(o.fistScale(e));last=p;
  if(t>=out+hold+back){A.visible=true;return false}return true});return g}
// one continuous flame body (the owner: fire is ONE flowing shape, never stacked flame pieces): dark-red shell, orange body,
// yellow core, all stretched upward and flickering together
function fireBody(K,r){const kit=S3.kit,o=K.group(),m=kit.stand('fire',r*3.4,r*4.6,kit.FIRE,{c:1.7}),c=K.glow(r*.62,0xffd84a,.95);m.position.y=-r*1.1;o.add(m,c);o.userData.flick=t=>{o.scale.setScalar(1+Math.sin(t*23)*.05);m.rotation.y=kit.yaw()};return o}
function steamPuff(K,p,col=0xf6f2f2,sz=.12){return S3.kit.smoke(K,p,sz*1.7,1,{cols:[0xd8c8cc,col,0xffffff],o:.72,v:K.V((Math.random()-.5)*.7,1+Math.random()*.6,(Math.random()-.5)*.7)})}
function lightning(K,from,to,col=0xfff3a0,segs=7,w=.06){return S3.kit.zig(K,from,to,col,segs,w)}
// keep a pose until the next pose takes over (K.pose with a duration would drop it early)
const hold=(K,me,p,d)=>K.pose(me,p,d);

// rubber arm on a path: keys = [[time, 'rest' | e=>point], ...]; the arm is a stretched limb from the shoulder to the
// fist, the real arm hides until the last key. hit = time to call onHit(fist point). rs/fs = arm radius / fist size over
// time. Coming back to 'rest' it wobbles like rubber.
function rubber(K,me,arm,o){const A=me.b[arm],T=K.T,g=K.group(),R=o.r||.055;const geo=new T.CylinderGeometry(1.35,1.35,1,14,1);geo.translate(0,.5,0);geo.rotateX(Math.PI/2);
 const lim=new T.Mesh(geo,K.M(o.col||SKIN)),sl=new T.Mesh(geo,K.M(o.sleeve||clothOf(me))),fist=S3.kit.fist(K,o.fistCol||o.col||SKIN,o.fistCol||o.col||0xf6cfa6);fist.children[0].scale.setScalar(.36);lim.castShadow=sl.castShadow=true;g.add(lim,sl,fist);
 const ks=o.keys,end=ks[ks.length-1][0];let hit=false;const P=(k,e)=>k==='rest'?K.hand(me,arm):k(e);
 K.add(g,(e)=>{const t=e.t;if(me.b[arm]!==A){g.visible=false;return false}A.visible=false;const sh=shoulder(K,me,arm);let i=0;while(i<ks.length-2&&t>=ks[i+1][0])i++;
  const [t0,ka]=ks[i],[t1,kb]=ks[i+1],q=clamp01((t-t0)/Math.max(1e-3,t1-t0)),p=P(ka,e).lerp(P(kb,e),o.lin?q:ease(q));
  if(kb==='rest'&&q<1)p.x+=Math.sin(q*Math.PI*3)*(1-q)*.22;
  if(o.hit!=null&&t>=o.hit&&!hit){hit=true;o.onHit&&o.onHit(p.clone())}
  const r=(o.rs?o.rs(t):1)*R,fs=o.fs?o.fs(t):(o.fist||1),L=Math.max(.02,sh.distanceTo(p));
  lim.position.copy(sh);lim.lookAt(p);lim.scale.set(r,r,L);sl.position.copy(sh);sl.lookAt(p);sl.scale.set(R*1.5,R*1.5,Math.min(L,.24));sl.visible=r<R*1.4;
  fist.position.copy(p);fist.lookAt(p.clone().multiplyScalar(2).sub(sh));fist.scale.setScalar(fs);if(t>=end){A.visible=true;return false}return true});return g}
// a round inflated belly/body (Gum-Gum Balloon, the post-meal belly): a skin ball with the open cardigan's red panels on
// its back and sides, following his chest; k(t) = size 0..1 over time
function balloon(K,me,len,k,big=1){const g=K.group(K.ball(.36,clothOf(me),0,0,0,1),K.ball(.25,SKIN,0,.02,.13,1));g.children.forEach(c=>c.castShadow=true);
 const x1=K.box(.03,.22,.02,0xb87a66,0,.03,.39),x2=K.box(.03,.22,.02,0xb87a66,0,.03,.391);x1.rotation.z=.7;x2.rotation.z=-.7;g.add(x1,x2);const o0=me.o;
 K.add(g,(e)=>{if(me.o!==o0)return false;const q=k(e.t);g.visible=q>.02;g.scale.setScalar(Math.max(.01,q)*big);me.o.updateMatrixWorld(true);g.position.copy(me.b.body.localToWorld(K.V(0,.3,.04)));g.quaternion.copy(me.b.body.getWorldQuaternion(new K.T.Quaternion()));return e.t<len});return g}
const fwd=(K,me,d,y=0,x=0)=>me.pos.clone().add(K.V(x,y,K.toward(me)*d));
const behind=(K,me,arm,d,y=0)=>{const s=shoulder(K,me,arm);return s.add(K.V(0,y,-K.toward(me)*d))};
// Gear Second state: skin flushed pink and steaming for a while (each use extends it), then back to normal
function gear2On(K,me,dur){if(me.fig==='luffy')K.setFig(me,'luffy_g2');if(me.fig!=='luffy_g2')return;me.flags.g2until=Math.max(me.flags.g2until||0,K.now()+dur);
 if(me.flags.g2steam)return;me.flags.g2steam=1;K.add(K.group(),(e)=>{if(me.fig!=='luffy_g2'||K.now()>=me.flags.g2until){me.flags.g2steam=0;if(me.fig==='luffy_g2')K.setFig(me,'luffy');return false}
  if(Math.random()<.35)steamPuff(K,me.pos.clone().add(K.V((Math.random()-.5)*.45,.5+Math.random()*.9,(Math.random()-.5)*.35)),0xfff2f2,.1);return true})}

// ---------- moves ----------
// Researched on the One Piece wiki and episode guides (the owner: every move must move like the anime). Notes per card are
// written above each move.

// Gum-Gum Pistol: Luffy turns his right shoulder back, the arm stretches far out BEHIND him (the left hand points at
// the target), then he snaps round and the stretched arm shoots straight into the enemy and whips back into place.
MV.pistol=(K,me,foe)=>{hold(K,me,{twist:.75,crouch:.14,lean:-.04,aL:-1.45,aLz:.15,aLf:-.1,aR:.5,aRf:-.2,lLz:-.2,lRz:.2},.48);
 rubber(K,me,'aR',{keys:[[0,'rest'],[.28,()=>behind(K,me,'aR',1.5,.05)],[.42,()=>behind(K,me,'aR',1.6,.05)],[.52,()=>K.chest(foe)],[.6,()=>K.chest(foe)],[.86,'rest']],hit:.52,
  onHit:p=>{K.impact(.06,1.2);K.knock(foe,1,.2);K.ring(p,0xffffff,1.2,.3,.6);K.dust(foe.pos,3,.15)}});
 K.at(.42,()=>hold(K,me,{twist:-.45,crouch:.1,lean:.12,aL:.2,aLz:.1,aLf:-.6,aR:-1.5,lLz:-.2,lRz:.2},.5));return .52};

// Gear Second (wiki: he pumps blood through his legs; the activation pose is a deep crouch, right hand planted on the
// ground, left forearm resting on his knee): Luffy sinks into that crouch, his legs pump and his whole body throbs,
// his skin flushes pink and steam pours off him; he rises in his fighting stance, still steaming.
MV.gear2=(K,me)=>{const P={crouch:.48,lean:.5,look:-.45,aR:.25,aRz:-.25,aRf:0,aL:-.55,aLz:.15,aLf:-.6,lLz:-.3,lRz:.3,twist:0};hold(K,me,P,1.25);
 K.add(K.group(),(e)=>{if(e.t>.25&&e.t<1.15)me.pose.crouch=.44+Math.abs(Math.sin(e.t*13))*.05;return e.t<1.15});
 for(let i=0;i<6;i++)K.at(.3+i*.13,()=>{K.flatRing(me.pos.clone().setY(.17),0xffd0d0,.9+i*.08,.25,.35)});
 K.at(.55,()=>{gear2On(K,me,3);K.impact(.03,.6);K.dust(me.pos,4,.14)});
 K.at(1.2,()=>hold(K,me,{crouch:.16,lean:.12,look:0,aL:-1.1,aLz:.2,aLf:-1.4,aR:-.5,aRz:-.2,aRf:-1.7,lLz:-.25,lRz:.25,twist:.3},.8));return 0};

// Jet Gatling (wiki: he stands still, bends forward, and drives his fists out so fast they can't be seen, leaving jet
// streams of steam behind): in Gear Second, Luffy plants a wide stance, leans in, and a blur of pink-steaming fists
// hammers the enemy from every angle while ghost fists flicker between them.
MV.jet_gatling=(K,me,foe)=>{S3.tj.body(K,me,[[.1,{lL:-.25,lR:.2}],[1.2,{lL:-.25,lR:.2}],[1.5,{lL:-.15,lR:.1}],[1.9,{}]],{own:true});gear2On(K,me,2.4);hold(K,me,{crouch:.2,lean:.25,lLz:-.3,lRz:.3,aL:-1.3,aR:-1.3,aLf:-.3,aRf:-.3,twist:0},1.35);
 for(let i=0;i<16;i++)K.at(.1+i*.065,()=>{const arm=i%2?'aR':'aL';const off=K.V((Math.random()-.5)*.8,(Math.random()-.5)*.7,0);
  rubber(K,me,arm,{keys:[[0,'rest'],[.05,()=>K.chest(foe).add(off)],[.07,()=>K.chest(foe).add(off)],[.12,'rest']],lin:true,hit:.05,onHit:p=>{K.impact(.01,.45);K.ring(p,0xffffff,.45,.16,.55)}});
  const tr=fxBox(K,.05,.05,1,0xffe8e8,.55);K.add(tr,(e)=>{const a=K.chest(me).add(K.V(0,.05,0)),b=K.chest(foe).add(off);tr.position.lerpVectors(a,b,.5);tr.lookAt(b);tr.scale.z=a.distanceTo(b)*(1-e.t/.14);tr.material.opacity=.55*(1-e.t/.14);return e.t<.14});
  if(i%3===0){const gh=fxBox(K,.17,.17,.2,0xf6d0c8,.4);const gp=K.chest(me).lerp(K.chest(foe),.55+Math.random()*.3).add(K.V((Math.random()-.5)*.9,(Math.random()-.5)*.6,0));K.add(gh,(e)=>{gh.position.copy(gp);return e.t<.08})}});
 K.at(1.2,()=>{K.knock(foe,1.3,.25);hold(K,me,{crouch:.14,lean:.1,aL:-.9,aR:-.9,aLf:-1.2,aRf:-1.2,lLz:-.2,lRz:.2},.6)});return .15};

// Red Hawk (wiki: a Gear Second Pistol with Armament Haki; the hardened fist moves so fast it bursts into flame):
// steaming in Gear Second, Luffy twists back and stretches his haki-black arm far behind him; the moment it is fully
// stretched back the fist bursts into flame (the owner), then he whips it forward and the burning punch explodes on the enemy.
MV.red_hawk=(K,me,foe)=>{gear2On(K,me,2.2);hold(K,me,{twist:.95,crouch:.2,lean:-.06,aL:-1.3,aLz:.2,aLf:-.4,aR:.6,lLz:-.3,lRz:.3},.62);let fp=null;
 K.lamp(0xff6a1a,(e)=>e.t<1.6&&[fp||K.hand(me,"aR"),e.t<.3?0:e.t<.5?(e.t-.3)/.2:e.t<1.1?1:Math.max(0,1-(e.t-1.1)/.5)],1.5);
 const g=rubber(K,me,'aR',{col:HAKI,keys:[[0,'rest'],[.3,()=>behind(K,me,'aR',1.4,.1)],[.55,()=>behind(K,me,'aR',1.55,.1)],[.71,()=>K.chest(foe)],[.8,()=>K.chest(foe)],[1.08,'rest']],hit:.71,
  onHit:p=>{K.impact(.12,2);K.knock(foe,2,.4);const fb=fireBody(K,.5);fb.position.copy(p);K.add(fb,(e2)=>{fb.position.copy(p);fb.userData.flick(e2.t);fb.scale.multiplyScalar(Math.max(.01,1-e2.t/.7)*(1+e2.t));return e2.t<.7});K.scorch(foe.pos,.9,0x2a1a10,.5,5)}});
 const fire=fireBody(K,.2);fire.visible=false;K.add(fire,(e)=>{const fi=g.children[2];fp=fi.position;fire.visible=e.t>.3&&e.t<.82;fire.position.copy(fi.position).add(K.V(0,.04,-K.toward(me)*.12));fire.userData.flick(e.t);
  if(fire.visible&&Math.random()<.6){const f2=fireBody(K,.1);f2.position.copy(fi.position);K.add(f2,(e2)=>{f2.userData.flick(e2.t);f2.scale.multiplyScalar(Math.max(.01,1-e2.t/.25));return e2.t<.25})}return e.t<.85});
 K.at(.55,()=>hold(K,me,{twist:-.5,crouch:.16,lean:.15,aL:.3,aLf:-.6,aR:-1.5,lLz:-.3,lRz:.3},.6));return .71};

// Gear Third: Elephant Gun (wiki: he bites his thumb and blows air into the bone so the arm balloons to a giant size;
// post-timeskip he coats it in haki): Luffy puts his thumb in his mouth, cheeks puffing, blows - the right arm swells
// into a colossal arm that turns black with haki - swings it back, and drives the giant fist forward into the enemy.
MV.gear3=(K,me,foe)=>{const A=me.b.aR;hold(K,me,{twist:.3,aR:-1.6,aRz:.35,aRf:-2.1,aL:.1,crouch:.06,lean:-.05},.75);
 const hd=me.b.head,hs=hd.scale.clone();K.add(K.group(),(e)=>{if(me.b.head!==hd)return false;const k=e.t<.25?0:e.t<.6?Math.sin((e.t-.25)/.35*Math.PI)*.18:0;hd.scale.set(hs.x*(1+k),hs.y,hs.z*(1+k));return e.t<.62});
 for(let i=0;i<5;i++)K.at(.3+i*.06,()=>{const s=K.ball(.05,0xf4f4ff,0,0,0,0);s.material=K.BM(0xf4f4ff,.7);s.castShadow=false;s.position.copy(K.head(me)).add(K.V(0,-.12,K.toward(me)*.2));K.add(s,(e)=>{s.position.y-=.004;s.scale.setScalar(1+e.t*3);s.material.opacity=.7*(1-e.t/.35);return e.t<.35})});
 let black=false;K.at(.5,()=>{const g=rubber(K,me,'aR',{r:.07,keys:[[0,'rest'],[.35,()=>shoulder(K,me,'aR').add(K.V(0,.9,-K.toward(me)*.5))],[.7,()=>behind(K,me,'aR',1.6,.5)],[.9,()=>K.chest(foe).add(K.V(0,.2,0))],[1.2,()=>K.chest(foe).add(K.V(0,.2,0))],[1.6,'rest']],
  rs:t=>t<.3?1+t/.3*3.2:t<1.35?4.2:Math.max(1,4.2-(t-1.35)/.25*3.2),fs:t=>t<.3?1+t/.3*4.5:t<1.35?5.5:Math.max(1,5.5-(t-1.35)/.25*4.5),hit:.9,
  onHit:p=>{K.impact(.22,3.2);K.knock(foe,3,1.2,2);K.ring(p,0xffffff,2.8,.45,.6);K.scorch(foe.pos,1.5,0x2a2018,.55,6);K.dust(foe.pos,14,.32);K.flatRing(foe.pos.clone().setY(.17),0xd8c8a8,3,.5,.6)}});
  K.at(.42,()=>{black=true;g.children[0].material=K.M(HAKI);g.children[2].children[0].geometry.dispose();g.children[2].children[0].geometry=S3.kit.fist(K,HAKI,0x3a3148).children[0].geometry;K.impact(.03,.8);K.ring(g.children[2].position,0x2a2238,1.4,.4,.6)})});
 K.at(.7,()=>hold(K,me,{twist:.7,aL:-1,aLf:-.4,crouch:.14,lean:-.1,lLz:-.3,lRz:.3},.6));K.at(1.28,()=>hold(K,me,{twist:-.4,crouch:.2,lean:.2,aL:.3,lLz:-.3,lRz:.3},.9));return 1.4};

// Gear Fourth (wiki: he bites his forearm and blows air into his muscles, then coats his body with haki and steams;
// as Boundman he can't stop bouncing; Kong Gun = he pulls his fist back INTO his arm and fires it out): Luffy bites
// down on his forearm and blows, his body balloons into Boundman, he bounces on the spot, rams his fist back into his
// arm and fires King Kong Gun, a gigantic black fist. Afterwards he deflates, slumped and steaming, out of breath.
MV.gear4=(K,me,foe)=>{const prev=me.fig==='luffy_g4'?'luffy':(me.fig==='luffy_g2'?'luffy':me.fig);hold(K,me,{twist:.2,aR:-1.45,aRz:.55,aRf:-1.55,aL:.1,look:.1,crouch:.08},.6);
 for(let i=0;i<4;i++)K.at(.25+i*.07,()=>steamPuff(K,K.head(me).add(K.V(0,-.1,K.toward(me)*.2)),0xf4f4ff,.07));
 K.at(.55,()=>{K.setFig(me,'luffy_g4');K.impact(.06,1.2);K.flatRing(me.pos.clone().setY(.17),0xd8c8a8,2.4,.5,.5);K.dust(me.pos,8,.26);me.hover=.35;me.flags.hold=K.now()+2;hold(K,me,{aL:-.5,aR:-.5,aLz:-.5,aRz:.5,aLf:-.6,aRf:-.6},.5)});
 for(let i=0;i<10;i++)K.at(.6+i*.12,()=>steamPuff(K,me.pos.clone().add(K.V((Math.random()-.5)*.8,1.6+Math.random()*.4,(Math.random()-.5)*.6)),0xfff4ec,.14));
 K.add(K.group(),(e)=>{if(e.t>.6&&e.t<1.35)me.hover=.3+Math.abs(Math.sin(e.t*7))*.45;return e.t<1.35});
 K.at(1.05,()=>hold(K,me,{twist:.6,aR:.4,aRf:-1.9,aL:-.7,lean:-.1},.35));
 K.at(1.35,()=>{hold(K,me,{twist:-.4,aR:-1.5,aRf:0,lean:.15},.9);rubber(K,me,'aR',{col:HAKI,sleeve:HAKI,r:.12,fist:3.4,keys:[[0,'rest'],[.18,()=>K.chest(foe)],[.32,()=>K.chest(foe)],[.65,'rest']],hit:.18,
  onHit:p=>{K.impact(.2,3);K.knock(foe,3.4,1.4,2);K.ring(p,0xffffff,2.6,.45,.6);K.dust(foe.pos,12,.3);K.scorch(foe.pos,1.2,0x2a2018,.5,6)}})});
 K.at(2.05,()=>{me.hover=0;K.setFig(me,prev);hold(K,me,{crouch:.3,lean:.35,look:-.2,aL:.3,aR:.3,aLz:-.3,aRz:.3},1.2);for(let i=0;i<6;i++)K.at(i*.15,()=>steamPuff(K,K.head(me),0xf2f2f2,.1))});return 1.53};

// Meat on the Bone: a huge drumstick appears in Luffy's hands; he chomps it down in three big bites (it shrinks each
// time), his belly balloons out round like the anime gag, then it pops back as he pats it.
MV.meat=(K,me)=>{S3.tj.body(K,me,[[.9,{lean:-.05}],[1.25,{lean:.15,crouch:.08}],[1.8,{lean:.05}],[2.2,{}]]);const meat=K.group(K.box(.08,.8,.08,0xf2ead8,0,0,0),K.box(.16,.1,.16,0xf2ead8,0,.42,0),K.box(.16,.1,.16,0xf2ead8,0,-.42,0));const chunk=K.ball(.3,0xa0522d,0,.02,0,1);chunk.scale.set(1,1.4,1);meat.add(chunk);meat.rotation.z=1.2;
 hold(K,me,{aL:-1.1,aR:-1.1,aLz:.35,aRz:-.35,aLf:-1.1,aRf:-1.1,lean:-.05},1.3);let bites=0;
 K.add(meat,(e)=>{meat.position.copy(K.head(me)).add(K.V(0,-.2,K.toward(me)*.3));const nb=Math.min(3,Math.floor(e.t/.35));if(nb>bites){bites=nb;chunk.scale.multiplyScalar(.7);K.impact(.02,.4);me.pose.look=.15}else if(e.t%.35>.15)me.pose.look=-.1;return e.t<1.25});
 K.at(1.25,()=>{hold(K,me,{look:-.15,aL:.1,aR:-.6,aRz:-.3,aRf:-.6,lean:-.15},.9);balloon(K,me,.75,t=>t<.15?t/.15:t<.6?1:Math.max(0,1-(t-.6)/.15),1.05);
  const gl=K.glow(.45,0x8aff9a,.2);gl.scale.set(.8,1.5,.8);K.add(gl,(e)=>{gl.position.copy(K.chest(me));gl.material.opacity=.2*(1-e.t/.8);return e.t<.8})});return 0};

// Straw Hat: Luffy takes the hat off, looks down at it held to his chest, then puts it back on and presses it down
// firmly with his palm (his determined gesture); a warm gold shimmer settles over him like a shield.
MV.straw_hat=(K,me)=>{const hat=me.b.hat;if(!hat)return 0;hold(K,me,{aR:-2.5,aRz:-.2,aRf:-1.1},.4);let held=null;
 K.at(.35,()=>{held=strawHat(K);hat.visible=false;K.add(held,(e)=>{const t=e.t;held.position.copy(t<.25?K.head(me).add(K.V(0,.2-t*.4,K.toward(me)*.12)):K.chest(me).add(K.V(0,.05,K.toward(me)*.38)));held.rotation.set(t<.25?0:Math.PI/2*K.toward(me)*-.9,0,0);return t<.9});hold(K,me,{aR:-1.1,aRz:-.3,aRf:-.8,look:.35,lean:.12,crouch:.04},.6)});
 K.at(1.25,()=>{hold(K,me,{aR:-2.5,aRz:-.2,aRf:-1.1,look:0,lean:0},.55)});K.at(1.45,()=>{hat.visible=true;me.pose.look=.2;K.impact(.03,.5);const sh=K.glow(.6,0xffd84a,.001);sh.scale.set(.75,1.45,.75);sh.castShadow=false;K.add(sh,(e)=>{sh.position.copy(K.chest(me)).add(K.V(0,-.1,0));sh.material.opacity=.28*Math.min(1,e.t/.15)*Math.max(0,1-(e.t-.4)/.4);return e.t<.8});K.ring(K.head(me),0xfff0a0,1.1,.4,.6)});
 K.at(1.85,()=>hold(K,me,{look:0},.1));return 0};

// Zoro: Zoro walks in, draws his three swords (one in his mouth), sinks into his stance, then dashes straight through the
// enemy - Oni Giri - leaving three crossing sword streaks, stops behind them and sheathes as the enemy reels.
MV.zoro=(K,me,foe)=>{const tw=K.toward(foe);const start=side(K,me,1.3,.4);const fd=foe.pos.clone().sub(me.pos).setY(0).normalize(),past=foe.pos.clone().addScaledVector(fd,(foe.fig||'').startsWith('kaido')?1.9:1.3).add(K.V(.9,0,0));
 const n=summon(K,'zoro',start.clone().add(K.V(2.4,0,0)),K.toward(me));const ent=n.o.position.clone();
 K.add(n.o,(e)=>{const t=e.t,b=n.b;n.o.rotation.y=Math.atan2(foe.pos.x-n.o.position.x,foe.pos.z-n.o.position.z);
  if(t<.4){n.o.position.lerpVectors(ent,start,t/.4);legs(b,t,1)}
  else if(t<.95){legs(b,0,0);b.swordR.visible=b.swordL.visible=b.swordM.visible=true;b.aL.rotation.x=b.aR.rotation.x=-1.2;b.aL.rotation.z=.6;b.aR.rotation.z=-.6;b.body.rotation.x=.3}
  else if(t<1.1){const k=ease((t-.95)/.15);n.o.position.lerpVectors(start,past,k);b.aR.rotation.z=-.6+1.5*k;b.aL.rotation.z=.6-1.5*k;b.aR.rotation.x=b.aL.rotation.x=-1.2-.3*k;if(!e.hit&&k>.5){e.hit=1;K.impact(.14,2.2);K.knock(foe,1.2,.4);
    for(const [a,c] of [[.6,0xf4f8ff],[-.6,0xf4f8ff],[0,0xe8f0ff]]){const s=fxBox(K,.08,.08,2.6,c,.95);K.add(s,(e2)=>{s.position.copy(K.chest(foe));s.lookAt(K.chest(foe).add(K.V(Math.sin(a),Math.cos(a)*.3,-K.toward(me))));s.material.opacity=.95*(1-e2.t/.45);s.scale.x=s.scale.y=1-e2.t;return e2.t<.45})}}}
  else if(t<1.7){const r=Math.min(1,(t-1.1)/.35),q=1-r*r*(3-2*r);b.aL.rotation.x=b.aR.rotation.x=-1.5*q;b.aR.rotation.z=.9*q;b.aL.rotation.z=-.9*q;b.body.rotation.x=.3*q;if(t>1.45)b.swordR.visible=b.swordL.visible=b.swordM.visible=false}
  else{if(!e.ex){e.ex=1;S3.ex(K,n,me,0,'walk',{speed:3,tick:(n,t)=>{if(n.b.head)n.b.head.rotation.y=Math.sin(t*2.6)*.7}})}return !!n.o.parent&&!n.gone}return true});return 1.03};
// Sanji: Sanji strolls in, spins on one heel until his kicking leg catches fire (Diable Jambe: one flame wrapping the
// whole leg), leaps and drives the burning kick into the enemy, which bursts into flame.
MV.sanji=(K,me,foe)=>{const tw=K.toward(foe);const spot=foe.pos.clone().add(K.V(.5,0,K.toward(me)*.85));const ent=spot.clone().add(K.V(2.8,0,K.toward(me)*.4));const n=summon(K,'sanji',ent,K.toward(me));let fire=null;
 K.lamp(0xff7a2a,(e)=>e.t<2.2&&[n.o.position.clone().add(K.V(0,.6,0)),e.t<.55?0:e.t<1.6?.8:Math.max(0,.8-(e.t-1.6))],2);
 K.add(n.o,(e)=>{const t=e.t,b=n.b;if(t<.45){n.o.position.lerpVectors(ent,spot,t/.45);legs(b,t,1);n.o.rotation.y=Math.atan2(foe.pos.x-spot.x,foe.pos.z-spot.z)}
  else if(t<1.15){legs(b,0,0);n.o.rotation.y+=(t<1.1?22:0)*(1/60);b.lR.rotation.x=-1.2;if(!fire){fire=fireBody(K,.16);K.add(fire,(e2)=>{n.o.updateMatrixWorld(true);fire.position.copy(b.lR.localToWorld(K.V(0,-.45,0)));fire.userData.flick(e2.t);fire.scale.multiplyScalar(Math.min(1,e2.t/.2));return e2.t<1.25&&n.o.parent})}}
  else if(t<1.4){n.o.rotation.y=Math.atan2(foe.pos.x-spot.x,foe.pos.z-spot.z);n.o.position.y=Math.sin((t-1.15)/.25*Math.PI)*.5;b.lR.rotation.x=-1.7;if(!e.hit&&t>1.3){e.hit=1;K.impact(.12,2);K.knock(foe,2,.5);const fb=fireBody(K,.45);K.add(fb,(e2)=>{fb.position.copy(K.chest(foe));fb.userData.flick(e2.t);fb.scale.multiplyScalar(Math.max(.01,1-e2.t/.6));return e2.t<.6});K.scorch(foe.pos,.8,0x2a1a10,.5,5)}}
  else if(t<1.7){n.o.position.y=0;b.lR.rotation.x=0}else{if(!e.ex){e.ex=1;S3.ex(K,n,me,0,'fly',{h:4.5,dist:6,d:1.3,tilt:.1,ease:'out',flap:(n,t)=>{if(n.b.lL){n.b.lL.rotation.x=Math.sin(t*12)*1.1;n.b.lR.rotation.x=-Math.sin(t*12)*1.1}if(Math.sin(t*12)>.9)S3.ex.puff(K,n.o.position.clone(),0xf0f0f0,.1,.35,K.V(0,-.4,0))}})}return !!n.o.parent&&!n.gone}return true});return 1.3};
// Thousand Sunny: the Straw Hats' ship sails in on a swell beside Luffy, its lion figurehead facing the enemy, and turns
// broadside to shelter him; a bright shimmer runs along the hull, then it slides back out to sea.
MV.sunny=(K,me,foe)=>{const tw=K.toward(me);const ship=K.group();const HULL=0xc89a5a;
 ship.add(K.box(2.4,.5,.9,HULL,0,.25,0),K.box(2.2,.16,.95,0x8a5a2a,0,.48,0),K.box(1.6,.06,.7,0x4a8a3a,0,.55,0),K.box(.08,1.6,.08,0x8a5a2a,0,1.3,0),K.box(.04,1.0,.9,0xf6f2e6,.02,1.4,0));
 const lion=K.group(K.ball(.42,0xf0c040,0,0,0,1),K.ball(.3,0xf6d878,0,0,.2,1),K.box(.06,.06,.02,0x16161c,-.1,.06,.48),K.box(.06,.06,.02,0x16161c,.1,.06,.48));lion.position.set(1.4,.7,0);lion.rotation.y=Math.PI/2;ship.add(lion);
 const flag=K.box(.4,.26,.02,0x141418,0,2.05,0);ship.add(flag,K.box(.08,.08,.03,0xffffff,0,2.06,.015));
 const spot=me.pos.clone().add(K.V(-.1,0,tw*1.5)),from=spot.clone().add(K.V(5,0,0));ship.rotation.y=0;ship.scale.setScalar(1.35);
 K.add(ship,(e)=>{const t=e.t;const k=t<.6?ease(t/.6):t<1.9?1:1-ease((t-1.9)/.5);ship.position.lerpVectors(from,spot,k);ship.position.y=Math.sin(t*4)*.04;ship.rotation.z=Math.sin(t*3)*.03;
  if(t>.6&&!e.sh){e.sh=1;K.impact(.04,.8);K.dust(spot,8,.25);const gl=fxBox(K,2.4,.12,1,0xfff6c8,.6);K.add(gl,(e2)=>{gl.position.copy(ship.position).add(K.V(-1.2+e2.t*3,.35,0));gl.scale.x=.3;gl.material.opacity=.6*(1-e2.t/.8);return e2.t<.8})}return t<2.4});return 0};
// Chopper: Chopper scampers in with his backpack, pulls out a roll of bandages and wraps Luffy's arm while a soft green
// medical glow spreads over him, then gives a little salute and runs off.
MV.chopper=(K,me)=>{S3.tj.body(K,me,[[.1,{lean:.06,twist:.15}],[.5,{lean:.08}],[1.0,{}]]);const spot=side(K,me,.85,.3);friend(K,me,'chopper',spot,1.4,(n,t)=>{n.b.aR.rotation.x=-1.4+Math.sin(t*14)*.4;n.b.aL.rotation.x=-1.2;if(t>1.15)n.b.aR.rotation.x=-2.8});
 K.at(.5,()=>{const bd=fxBox(K,.18,.05,.18,0xffffff,.95);bd.castShadow=false;K.add(bd,(e)=>{bd.position.copy(K.hand(me,'aL')).add(K.V(0,.1+Math.sin(e.t*16)*.05,0));bd.rotation.y=e.t*14;return e.t<.9});
  const gl=K.glow(.55,0x7aff9a,.2);gl.scale.set(.8,1.5,.8);gl.castShadow=false;K.add(gl,(e)=>{gl.position.copy(K.chest(me));gl.material.opacity=.24*Math.min(1,e.t/.2)*(1-e.t/1.1);return e.t<1.1});
  for(let i=0;i<6;i++)K.at(.1+i*.12,()=>{const c=K.group(fxBox(K,.16,.05,.05,0x9affb0,.9),fxBox(K,.05,.16,.05,0x9affb0,.9));const p=K.chest(me).add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.5,(Math.random()-.5)*.4));c.position.copy(p);K.add(c,(e)=>{c.position.y+=.012;c.quaternion.copy(K.s.cam.quaternion);return e.t<.6})})});
 hold(K,me,{aL:-1.2,aLz:.3},1.4);return 0};
// Straw Hat Rally: a pole shoots up behind Luffy and the Straw Hat Jolly Roger unfurls on it, flapping, while he thrusts
// a fist into the air.
MV.crew_rally=(K,me)=>{const X=S3.kit,o0=me.o;X.view(K,me,0,2.3,0);me.flags.hold=K.now()+2.3;S3.tj.body(K,me,[[.2,{crouch:.15,lean:.1}],[.4,{lean:-.15,lL:-.15,lR:.1}],[1.8,{lean:-.1,lL:-.12,lR:.08}],[2.2,{}]]);
 const R=K.V(1,0,0).applyAxisAngle(K.V(0,1,0),X.yaw()),C=K.V(0,0,1).applyAxisAngle(K.V(0,1,0),X.yaw()),at=(r,c)=>me.pos.clone().addScaledVector(R,r).addScaledVector(C,c);
 // the flag: a grinning skull in a straw hat with a red band over crossed bones, white on black
 const flag=X.paint(1.7,1.15,340,(c,W,H)=>{c.fillStyle='#121216';c.fillRect(0,0,W,H);const x=W/2,y=H*.52;c.strokeStyle='#f4f2ea';c.lineCap='round';c.lineWidth=19;for(const s of [-1,1]){c.beginPath();c.moveTo(x-s*112,y-62);c.lineTo(x+s*112,y+78);c.stroke();c.fillStyle='#f4f2ea';for(const [q,w] of [[-112,-62],[112,78]])for(const [a,b] of [[-7,-9],[8,8]]){c.beginPath();c.arc(x+s*(q+a),y+w+b*(q<0?-1:1)*-1,14,0,7);c.fill()}}
  c.fillStyle='#f4f2ea';c.strokeStyle='#121216';c.lineWidth=6;c.beginPath();c.arc(x,y,58,0,7);c.fill();c.stroke();c.beginPath();c.roundRect(x-34,y+34,68,40,12);c.fill();c.stroke();c.fillStyle='#f4f2ea';c.fillRect(x-31,y+26,62,20);c.fillStyle='#121216';c.beginPath();c.ellipse(x-23,y+6,16,19,0,0,7);c.ellipse(x+23,y+6,16,19,0,0,7);c.fill();c.beginPath();c.ellipse(x,y+28,5,7,0,0,7);c.fill();c.lineWidth=4;c.beginPath();c.moveTo(x-30,y+50);c.lineTo(x+30,y+50);for(let i=-2;i<=2;i++){c.moveTo(x+i*12,y+38);c.lineTo(x+i*12,y+66)}c.stroke();
  c.fillStyle='#f0c548';c.beginPath();c.ellipse(x,y-22,88,17,0,0,7);c.fill();c.beginPath();c.ellipse(x,y-26,54,46,0,Math.PI,0);c.fill();c.fillStyle='#d0242c';c.fillRect(x-54,y-38,108,14)});
 const pole=K.group(K.box(.08,3.1,.08,0x6a4a2a,0,1.55,0)),fg=K.group(flag);flag.position.set(.89,0,0);fg.position.y=2.5;pole.add(fg);pole.position.copy(at(-1.15,-1.15));pole.rotation.y=X.yaw();
 const g0=flag.geometry,pa=g0.attributes.position;flag.geometry=new K.T.PlaneGeometry(1.7,1.15,14,1);g0.dispose();
 K.add(pole,(e)=>{const t=e.t,p=flag.geometry.attributes.position;pole.scale.y=Math.max(.01,Math.min(1,t/.3));fg.scale.x=Math.max(.01,clamp01((t-.22)/.25));for(let i=0;i<p.count;i++){const u=(p.getX(i)+.85)/1.7;p.setZ(i,Math.sin(u*6-t*8)*.1*u)}p.needsUpdate=true;if(t>2.2)pole.position.y=-(t-2.2)*6;return t<2.75});
 // the crew piles in round him, fists up, all shouting together
 [['zoro',-.75,-.55,0],['nami',.78,-.5,.05],['sanji',1.5,-.95,.1],['usopp',2.2,-.45,.14],['franky',.15,-1.45,.08],['chopper',1.25,.25,.18]].forEach(([id,r,c,dl],i)=>{const to=at(r,c),from=to.clone().addScaledVector(R,r<0?-1.6:2.2).addScaledVector(C,-.4);const n=summon(K,id,from,1),b=n.b,ph=i*1.1;n.o.rotation.y=Math.atan2(to.x-from.x,to.z-from.z);let hop=0;n.o.visible=false;
  K.add(n.o,e=>{const t=e.t-dl;if(t<0)return true;n.o.visible=true;if(t<.36){n.o.position.lerpVectors(from,to,ease(t/.36));legs(b,t,1);return true}if(t<1.95){legs(b,0,0);n.o.rotation.y=X.yaw()+(r<0?.2:-.15);const k=Math.max(0,Math.sin((t-.36)*9+ph)),u=ease(clamp01((t-.4)/.15));n.o.position.y=k*.16;if(b.aR){b.aR.rotation.x=-2.75*u-.15*k;b.aR.rotation.z=.12}if(b.aL&&i%2){b.aL.rotation.x=-2.6*u;b.aL.rotation.z=-.15}if(b.head)b.head.rotation.x=-.18*u;return true}
   if(!hop){hop=1;n.o.position.y=0;if(b.aR)b.aR.rotation.set(0,0,0);if(b.aL)b.aL.rotation.set(0,0,0);if(b.head)b.head.rotation.x=0;S3.ex(K,n,me,.02+i*.04,'run',{speed:8})}return !!n.o.parent&&!n.gone})});
 K.at(.35,()=>{hold(K,me,{aR:-3,aRz:-.15,aL:-2.8,aLz:.2,lean:-.1},1.55);K.impact(.03,.6);K.flatRing(me.pos.clone().setY(.17),0xf0c040,2.4,.5,.45)});return 0};
// Nami, Thunderbolt Tempo: Nami twirls her Clima-Tact and lets a tiny dark cloud drift over the enemy; it swells, then
// a forked yellow lightning bolt cracks down into them and the cloud thins away.
MV.nami=(K,me,foe)=>{const spot=side(K,me,1.25,.35);const p=foe.pos.clone();let cl=null;
 friend(K,me,'nami',spot,1.6,(n,t)=>{n.b.aR.rotation.x=-1.4;n.b.aR.rotation.y=t*14});
 K.at(.55,()=>{cl=K.group();for(let i=0;i<6;i++){const c=K.ball(.22+Math.random()*.1,0x4a4a5a,(i-2.5)*.22,Math.random()*.15,(Math.random()-.5)*.3,1);c.castShadow=false;cl.add(c)}
  K.add(cl,(e)=>{const k=Math.min(1,e.t/.5);cl.position.copy(K.chest(me)).lerp(p.clone().add(K.V(0,(foe.h||1.8)+.95,0)),k);cl.scale.setScalar(.4+k*.8);if(e.t>1.3)cl.scale.multiplyScalar(Math.max(.01,1-(e.t-1.3)/.4));return e.t<1.7})});
 K.lamp(0xfff07a,(e)=>e.t<1.8&&[p.clone().add(K.V(0,1.2,0)),e.t<1.25?0:Math.max(0,1-(e.t-1.25)/.5)],2.4);
 K.at(1.25,()=>{for(const dx of [0,.25]){const b=lightning(K,p.clone().add(K.V(dx,2.3,0)),K.chest(foe).add(K.V(dx*.3,0,0)),0xfff07a,7,.09);K.add(b,(e)=>e.t<.2)}K.impact(.1,1.6);K.knock(foe,.6,.4);K.scorch(p,.6,0x2a2a2a,.5,5);K.pose(foe,{aL:.6,aR:.6,lean:-.2},.5)});return 1.25};
// Usopp, Pop Green: Usopp, crouched far back by Luffy's side, draws his huge Kabuto slingshot and fires a seed in a long
// arc across the field; it bursts on the enemy into thorny vines that coil up around them, puffing a little purple spore.
MV.usopp=(K,me,foe)=>{const spot=side(K,me,1.6,-.5);const p=foe.pos.clone();
 friend(K,me,'usopp',spot,1.4,(n,t)=>{n.b.aL.rotation.x=-1.5;n.b.aR.rotation.x=t<.5?-1.5+t:-1.2;n.b.body.rotation.x=.1});
 K.at(.85,()=>{const s=K.ball(.08,0x4a8a2a,0,0,0,0);K.fly(s,K.chest(me).add(K.V(1.4,.1,0)),K.chest(foe),.55,1.4,()=>{K.impact(.04,.8);
  const v=K.group();for(let i=0;i<7;i++){const a=i/7*Math.PI*2;const vn=K.group(K.box(.06,1,.06,0x3f8a2a,0,.5,0));for(let j=0;j<4;j++){const th=K.cone(.03,.08,0x8a6a2a,0,.2+j*.22,.04);th.rotation.x=Math.PI/2;vn.add(th)}vn.position.set(Math.cos(a)*.28,0,Math.sin(a)*.28);vn.rotation.set(Math.sin(a)*.3,0,-Math.cos(a)*.3);v.add(vn)}
  v.position.copy(p);K.add(v,(e)=>{v.position.copy(foe.pos);const k=Math.min(1,e.t/.35);v.scale.set(1,k*1.6,1);v.rotation.y=e.t*.8;if(e.t>1.5)v.scale.y*=Math.max(.01,1-(e.t-1.5)/.3);return e.t<1.8});
  for(let i=0;i<5;i++)K.at(.2+i*.15,()=>steamPuff(K,K.chest(foe).add(K.V((Math.random()-.5)*.5,0,(Math.random()-.5)*.4)),0xb06ad0,.1))})});return 1.4};
// Radical Beam: plants, draws the heavy arms together around the palm opening, fires, recoils and lowers them.
// Arm lengths and the wrist targets are local to his torso, so the same pose works from both fight directions.
function frankyAim(K,n,side,target,k,rolled){
 const b=n.b,s=side==='L'?-1:1,a=b['a'+side],e=b['a'+side+'f'],w=b['w'+side],P=a.position;
 const v=target.clone().sub(P),axis=v.clone().normalize(),d=Math.max(.12,Math.min(.657,v.length())),u=.325,f=.335;
 const reach=(u*u-f*f+d*d)/(2*d),height=Math.sqrt(Math.max(0,u*u-reach*reach));
 const pole=K.V(s*.84,-.44,.03);pole.addScaledVector(axis,-pole.dot(axis)).normalize();
 const elbow=P.clone().addScaledVector(axis,reach).addScaledVector(pole,height),end=P.clone().addScaledVector(axis,d);
 const down=K.V(0,-1,0),uq=a.quaternion.clone().setFromUnitVectors(down,elbow.clone().sub(P).normalize());
 const fq=e.quaternion.clone().setFromUnitVectors(down,end.clone().sub(elbow).normalize());
 a.rotation.set(-.08,0,s*.11);a.quaternion.slerp(uq,k);
 const localF=uq.clone().invert().multiply(fq);e.rotation.set(-.21,0,0);e.quaternion.slerp(localF,k);
 // Hands turn independently so the thumb/index silhouettes frame the same opening on either side.
 const localW=uq.clone().multiply(localF).invert().multiply(w.quaternion.clone().setFromAxisAngle(K.V(1,0,0),-1.28+rolled));
 w.rotation.set(0,0,0);w.quaternion.slerp(localW,k);
 b['palm'+side].visible=k>.64;b['fist'+side].visible=k<=.64;
}
MV.franky_beam=(K,me,foe)=>{
 const spot=side(K,me,1.35,.45);
 const n=friend(K,me,'franky',spot,1.60,(n,t)=>{
  const q=clamp01(t/.22),wind=Math.sin(Math.PI*q),reach=ease(clamp01((t-.12)/.36)),release=ease(clamp01((t-.86)/.56)),k=reach*(1-release);
  const recoil=t<.60?0:Math.exp(-Math.max(0,t-.62)*12)*clamp01((t-.60)/.065);
  n.o.rotation.y=Math.atan2(foe.pos.x-spot.x,foe.pos.z-spot.z);
  n.o.position.y=0;n.b.body.position.y=.86-.080*k;n.b.body.rotation.x=-.07*wind+.105*k-.32*recoil;
  n.b.lL.rotation.z=-.13*k;n.b.lR.rotation.z=.13*k;
  for(const [key,s] of [['L',-1],['R',1]]){
   frankyAim(K,n,key,K.V(s*(.174+.06*wind),.615+.046*recoil,.552-.104*recoil),k,recoil*.10);
  }
  n.b.beamFocus.position.set(0,.615+.046*recoil,.605-.104*recoil);
 });
 const muzzle=()=>{n.o.updateMatrixWorld(true);return n.b.beamFocus.getWorldPosition(K.V())};
 K.lamp(0xffbb4d,(e)=>e.t<1.85&&[muzzle(),e.t<.72?0:e.t<1?.30+(e.t-.72)*1.75:Math.max(0,1-(e.t-1)/.85)],2.45);
 K.at(.72,()=>{const orb=kiBall(K,.070,0xffbf36,0xfff4bd);
  K.add(orb,(e)=>{orb.position.copy(muzzle());orb.scale.setScalar(.45+4.3*ease(clamp01(e.t/.28)));return e.t<.28})});
 K.at(1.0,()=>{const bm=beam(K,.14,0xffce57,0xfff5ce);K.add(bm,(e)=>{
  const from=muzzle(),to=K.chest(foe);aimAt(bm,from,to);bm.setLen(from.distanceTo(to)*clamp01(e.t/.18));
  bm.setR(e.t<.38?1:Math.max(.02,1-(e.t-.38)/.30));
  if(e.t>=.18&&!e.hit){e.hit=1;K.impact(.12,2);K.knock(foe,2.4,.6);K.ring(to,0xffd283,2,.40,.6);K.scorch(foe.pos,.9,0x2a1a20,.5,5)}
  return e.t<.68
 })});return 1.18
};
// Gum-Gum Storm (wiki: he first inflates into a balloon (Gum-Gum Balloon) and twists his body tight, then blows the air
// out behind him and untwists, flying forward spinning at the enemy, and finishes with a barrage of punches): Luffy
// puffs up round, winds his body round and round, jets forward spinning on a blast of air, and keeps spinning by the
// enemy throwing punches out wildly in every direction (the owner), many of them slamming into the enemy.
MV.gomu_storm=(K,me,foe)=>{hold(K,me,{crouch:.1,aL:-.3,aR:-.3,aLz:-1.1,aRz:1.1},.8);
 balloon(K,me,.85,t=>t<.15?t/.15:t<.75?1:Math.max(0,1-(t-.75)/.08),1.45);
 K.add(K.group(),(e)=>{me.pose.twist=Math.min(e.t/.6,1)*2.1;return e.t<.72});me.flags.hold=K.now()+2.2;
 const home=me.pos.clone(),stop=foe.pos.clone().add(K.V(0,0,-K.toward(me)*1.1));
 K.at(.75,()=>{for(let i=0;i<6;i++){const b=K.ball(.12,0xf4f6ff,0,0,0,0);b.material=K.BM(0xf4f6ff,.6);b.castShadow=false;b.position.copy(K.chest(me)).add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.3,-K.toward(me)*.4));const v=K.V((Math.random()-.5),(Math.random()-.2),-K.toward(me)*3);
   K.add(b,(e)=>{b.position.addScaledVector(v,1/60);b.scale.setScalar(1+e.t*4);b.material.opacity=.6*(1-e.t/.4);return e.t<.4})}
  hold(K,me,{twist:0,aL:-1.4,aR:-1.4,aLz:.2,aRz:-.2,lean:.35},.9);
  K.add(K.group(),(e)=>{const t=e.t;if(t<.28){me.pos.lerpVectors(home,stop,ease(t/.28));me.pos.y=.35*Math.sin(t/.28*Math.PI);me.vel.set(0,0,0);me.o.rotation.y=me.face+t*28}else if(t<1.0){me.o.rotation.y=me.face+.28*28+(t-.28)*19;me.pos.copy(stop);me.vel.set(0,0,0)}else if(t<1.35){me.o.rotation.y=me.face;me.pos.lerpVectors(stop,home,ease((t-1.0)/.35));me.vel.set(0,0,0)}else{me.o.rotation.y=me.face;return false}return true})});
 // spinning in place by the enemy, he throws punches out wildly in every direction; every third one connects
 for(let i=0;i<20;i++)K.at(1.04+i*.034,()=>{const arm=i%2?'aR':'aL',hitIt=i%3===0,a=Math.random()*Math.PI*2,dir=K.V(Math.cos(a),(Math.random()-.35)*.9,Math.sin(a)).normalize(),L=1.3+Math.random()*.9;
  const off=K.V((Math.random()-.5)*.6,(Math.random()-.5)*.5,0);rubber(K,me,arm,{keys:[[0,'rest'],[.05,()=>hitIt?K.chest(foe).add(off):K.chest(me).addScaledVector(dir,L)],[.07,()=>hitIt?K.chest(foe).add(off):K.chest(me).addScaledVector(dir,L)],[.12,'rest']],lin:true,hit:.05,
   onHit:p=>{if(hitIt){K.impact(.01,.55);K.ring(p,0xffffff,.45,.15,.5)}else K.ring(p,0xffffff,.25,.12,.35)}})});
 K.at(1.75,()=>{K.knock(foe,1.4,.3);hold(K,me,{lean:.05},.3)});return 1.09};

// Gear Fifth (wiki/anime: the Drums of Liberation beat - "dum dum dum" - he laughs out loud, his hair and clothes turn
// white, his eyes ring red, cloud-like steam wraps his neck; his body and anything he touches turns to rubber): the
// first time, a drumbeat thuds out of Luffy in white rings while he bounces to it, then he throws his head back
// laughing as he turns white (model change). Every use: he crouches, digs his fingers into the ground, rips it up
// like a rubber sheet under the enemy and lets it snap, flinging them into the air.
MV.gear5=(K,me,foe)=>{let d=0;if(me.fig!=='luffy_g5'){d=1.5;hold(K,me,{crouch:.1,aL:.35,aR:.35,aLz:-.7,aRz:.7,aLf:-.5,aRf:-.5},.9);
  for(let i=0;i<6;i++){const tb=i<2?i*.18:.55+(i-2)*.12;K.at(tb,()=>{K.flatRing(me.pos.clone().setY(.2),0xffffff,2.2+i*.25,.5,.5);K.ring(K.chest(me),0xffffff,1.1+i*.1,.4,.4);K.impact(.02,.45);me.pose.crouch=.22;K.at(.07,()=>{me.pose.crouch=.08})})}
  K.at(.95,()=>{K.setFig(me,'luffy_g5');K.aura(me,.9,1.3,0xffffff,0xfff4c0);for(let i=0;i<8;i++)steamPuff(K,K.chest(me).add(K.V((Math.random()-.5)*.8,.4+Math.random()*.4,(Math.random()-.5)*.6)),0xffffff,.16);
   hold(K,me,{lean:-.3,look:-.5,aL:.5,aR:.5,aLz:-1.0,aRz:1.0,aLf:-.9,aRf:-.9,crouch:.05},.55);K.add(K.group(),(e)=>{me.pose.crouch=.05+Math.abs(Math.sin(e.t*16))*.05;return e.t<.5})})}
 K.at(d,()=>{hold(K,me,{look:-.3,aL:-.2,aR:-.2,aLz:.25,aRz:-.25,aLf:-.4,aRf:-.4,crouch:.42,lean:.55,lLz:-.3,lRz:.3},.55);const p=foe.pos.clone();const sheet=K.box(1.6,.1,1.6,0x5a9440);sheet.castShadow=false;
  K.at(.3,()=>hold(K,me,{aL:-2.5,aR:-2.5,aLz:.2,aRz:-.2,aLf:-.2,aRf:-.2,crouch:.05,lean:-.3,look:.2},.7));
  K.add(sheet,(e)=>{const t=e.t;let h;if(t<.3)h=0;else if(t<.62)h=ease((t-.3)/.32)*1.6;else{const q=(t-.62)/.7;h=Math.max(0,1.6*Math.cos(q*Math.PI*2.5)*(1-q))}
   sheet.position.set(p.x,.06+h*.5,p.z);sheet.scale.set(1-h*.25,1+h*10,1-h*.25);if(t>.62&&!e.fl){e.fl=1;K.impact(.08,1.6);K.knock(foe,.6,5,2);K.flatRing(p.clone().setY(.17),0xffffff,2.2,.5,.5)}return t<1.32});
  const band=K.group();for(let i=0;i<6;i++)band.add(fxBox(K,.08,.08,.5,0xf6f6ff,.8));K.add(band,(e)=>{band.children.forEach((c,i)=>{const a=K.hand(me,i%2?'aL':'aR'),b2=p.clone().add(K.V((i-2.5)*.2,.1,0));c.position.lerpVectors(a,b2,.5);c.lookAt(b2);c.scale.z=a.distanceTo(b2)*2*(e.t<.62?1:Math.max(.01,1-(e.t-.62)/.2))});return e.t>.25&&e.t<.82||e.t<=.25})});
 return d+.62};

// Conqueror's Haki (anime: Luffy doesn't move a muscle - he stares the enemy down and the air cracks with black
// lightning edged in red; at Onigashima it clashes with Kaido's): Luffy plants his feet, fists clenched at his sides,
// lowers his head into a glare, and black-and-red lightning crackles out of him across the ground; the enemy staggers.
MV.conq_haki=(K,me,foe)=>{hold(K,me,{aL:.1,aR:.1,aLz:-.22,aRz:.22,aLf:-.15,aRf:-.15,lean:.06,look:-.2,lLz:-.15,lRz:.15,crouch:.05},1.4);K.lamp(0xd0202a,(e)=>e.t<1.5&&[K.chest(me),e.t<.3?e.t*2:Math.max(0,.6-(e.t-.3)*.5)],1.8);
 for(let w=0;w<3;w++)K.at(.25+w*.22,()=>{K.flatRing(me.pos.clone().setY(.18),0x1a1020,4+w,.6,.6);for(let i=0;i<7;i++){const a=Math.random()*Math.PI*2,L=1.6+Math.random()*1.6;const from=K.chest(me).add(K.V(0,-.4,0)),to=me.pos.clone().add(K.V(Math.cos(a)*L,.2+Math.random()*.6,Math.sin(a)*L));
   const b=lightning(K,from,to,0x16101e,6,.07),b2=lightning(K,from,to,0xe02838,6,.03);K.add(b,(e)=>e.t<.12);K.add(b2,(e)=>e.t<.12)}});
 K.at(.5,()=>{K.knock(foe,1.4,.2);K.pose(foe,{lean:-.3,aL:.4,aR:.4},.8);K.impact(.08,1.4)});return 0};

// Armament Haki (anime: he raises a clenched fist in front of him, elbow bent, and the black coating spreads from his
// knuckles up the forearm with a glossy sheen): Luffy brings his fist up, the black creeps from the knuckles to the
// shoulder, light glints along it, and he knocks his fists together before it sinks back in.
MV.armament_haki=(K,me)=>{hold(K,me,{aR:-1.0,aRz:-1.0,aRf:-1.5,aL:-.3,aLf:-.4,look:.1,crouch:.05},1.25);const A=me.b.aR,FA=me.b.aRf;const coat=K.group();const seg=[];
 for(let i=0;i<5;i++){const s=K.box(.17,.15,.18,HAKI);s.castShadow=false;coat.add(s);seg.push(s)}const shine=fxBox(K,.03,.4,.16,0xb8a8ff,.7);coat.add(shine);
 const spot=i=>i<3?[FA,K.V(0,-.36+i*.13,0)]:[A,K.V(0,-.22+(i-3)*.13,0)];
 K.add(coat,(e)=>{if(me.b.aR!==A)return false;A.updateMatrixWorld(true);const n=Math.min(5,Math.floor(e.t/.12)+1);seg.forEach((s,i)=>{const [P,v]=spot(i);s.visible=i<n&&e.t<1.15;s.position.copy(P.localToWorld(v));s.quaternion.copy(P.getWorldQuaternion(new K.T.Quaternion()))});
  shine.visible=e.t>.6&&e.t<1;shine.position.copy(FA.localToWorld(K.V(.075,-.3+(e.t-.6)*.6,0)));shine.quaternion.copy(seg[0].quaternion);return e.t<1.2});
 K.at(.3,()=>K.ring(K.hand(me,'aR'),0x2a2238,1.2,.5,.7));K.at(.95,()=>{hold(K,me,{aR:-1.4,aL:-1.4,aLz:.5,aRz:-.5,aRf:-.3,aLf:-.3},.5);K.at(.15,()=>{K.impact(.05,1);K.ring(K.chest(me).add(K.V(0,0,K.toward(me)*.35)),0xd8d0ff,1,.3,.6)})});return 0};

// Observation Haki (anime, Whole Cake Island: he sees the enemy's next move a moment before it happens - a vision of
// the attack - and sways out of its way): Luffy's eyes narrow and glint red, a pale see-through ghost of the enemy's
// next punch lunges at where he stands, and he leans and sidesteps out of its path before it arrives.
MV.observation_haki=(K,me,foe)=>{hold(K,me,{look:-.1,crouch:.08,aL:-.6,aR:-.6,aLf:-1.2,aRf:-1.2},.4);const gl=K.group(fxBox(K,.06,.03,.02,0xff5a6a,.95),fxBox(K,.06,.03,.02,0xff5a6a,.95));K.add(gl,(e)=>{const h=K.head(me).add(K.V(0,-.1,K.toward(me)*.145));gl.children[0].position.copy(h).add(K.V(-.065,0,0));gl.children[1].position.copy(h).add(K.V(.065,0,0));return e.t<1.2});
 K.at(.3,()=>{const fist=K.box(.42,.42,.48,0xdfe6ff);fist.material=K.BM(0xdfe6ff,.6);fist.castShadow=false;const a=K.chest(foe),b=K.chest(me).add(K.V(0,0,-K.toward(me)*.6));
  K.add(fist,(e)=>{fist.position.lerpVectors(a,b,clamp01(e.t/.45));fist.lookAt(b);fist.material.opacity=.6*(e.t<.45?1:Math.max(0,1-(e.t-.45)/.2));return e.t<.65});
  hold(K,me,{twist:.6,crouch:.22,lean:-.05,look:0,lLz:-.35,lRz:.15,aL:-.8,aR:.2,aLf:-1.3},.8);K.add(K.group(),(e)=>{me.pos.x=lerp(me.home.x,me.home.x+.55,Math.sin(Math.min(1,e.t/.8)*Math.PI));return e.t<.8});me.flags.hold=K.now()+.8});return 0};
// How each move uses the stage (see S3.use): d = seconds until it lands, len = seconds his body is taken,
// quick = small self effect that can overlap, big = never overlaps another big move.
const Q={k:'quick'};
Object.assign(S3.meta,{straw_hat:Q,armament_haki:Q,observation_haki:{d:0,len:1.1},crew_rally:Q,meat:{d:0,len:1.6},gear2:{d:0,len:1.3},chopper:{d:0,len:.6},sunny:{d:0,len:.5},
 pistol:{d:.52,len:.95},red_hawk:{d:.71,len:1.15},jet_gatling:{d:.15,len:1.4},gomu_storm:{d:1.09,len:2.15},gear3:{k:'big',d:1.4,len:2.2},gear4:{k:'big',d:1.53,len:2.6},
 zoro:{d:1.03,len:.4},sanji:{d:1.3,len:.4},nami:{d:1.25,len:.3},usopp:{d:1.4,len:.3},franky_beam:{k:'big',d:1.18,len:1.2},conq_haki:{d:.5,len:1.4},
 gear5:(K,me)=>me.fig!=='luffy_g5'?{k:'big',d:2.12,len:2.8}:{k:'big',d:.62,len:1.4}});
// win pose: Luffy throws both arms in the air and hops on the spot, laughing ("shishishi")
S3.wins=S3.wins||{};
S3.wins.luffy=(K,me)=>{K.pose(me,{aR:-2.9,aRz:.35,aRf:-.15,aL:-2.9,aLz:-.35,aLf:-.15,look:.3});const o0=me.o;for(let i=0;i<4;i++)K.at(i*.55,()=>{if(me.o===o0&&me.pos.y<.02)me.vel.y=3.2})};

 // These detailed friends use softly baked costume shades at diorama resolution.
 for(const id of ["chopper","franky"]){
  const def=F[id],build=def.build;
  def.build=K=>{
   const g=build(K),m=new K.T.MeshBasicMaterial({vertexColors:true});m.userData.own=true;
   const normal=new K.T.Vector3(),light=new K.T.Vector3(-.40,.80,.45),basis=new K.T.Matrix3();g.updateMatrixWorld(true);
   g.traverse(o=>{
    if(!o.isMesh||!o.geometry?.attributes?.normal||!o.material?.color||o.material.map||o.material.transparent||o.material.vertexColors)return;
    const G=o.geometry,N=G.attributes.normal,C=[],c=o.material.color;
    basis.getNormalMatrix(o.matrixWorld);
    for(let i=0;i<N.count;i++){normal.fromBufferAttribute(N,i).applyNormalMatrix(basis);const k=.88+.16*normal.dot(light);C.push(k*c.r,k*c.g,k*c.b);}
    G.setAttribute('color',new K.T.Float32BufferAttribute(C,3));o.material=m;
   });
   return g;
  };
 }
})();
