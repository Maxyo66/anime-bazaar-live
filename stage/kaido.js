// Kaido of the Beasts (One Piece, Wano) on the pixel stage: his human form, his Hybrid (human-dragon) form that he turns
// into at half health in Luffy's story fight, the Onigashima rooftop ground, and one staged move per card.
// Look (onepiece.fandom.com, Kaidou > Appearance): enormous and top-heavy (huge torso, shoulders and arms, shorter
// legs, small head on a thick neck); two big grey-white horns from the sides of his head curving forward then up;
// black mane swept back to mid-back with locks jutting up; long wavy black moustache down to his waist and a spiked
// goatee; X scar right of his abs; dull-red scale tattoo bordered in orange from his left pec down his arm, ending in a
// white skull on the forearm; blue-purple feathered sleeveless overcoat (open, bare chest in the anime); black wrist
// bands with golden spikes; thick off-white rope belt with white paper streamers, golden chains and red ribbons; baggy
// grey-green trousers tucked into black boots. Weapon: Hassaikai, a huge black spiked kanabo.
// Hybrid form (wiki/tvtropes/epicdope): humanoid body partly covered in blue dragon scales, clawed reptilian hands, a
// second pair of antler-like horns, fangs, a long tail; the tattoo disappears and he grows even bigger.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx)return;const F=S3.figs,G=S3.grounds,MV=S3.moves,human=S3.human;
const {ADD,lerp,clamp01,ease}=S3.fx;
const SKIN=0xd99c74,COAT=0x4c4fa2,COAT2=0x6d70c4,COATD=0x34367a,PANTS=0x7c8a6c,PANTSD=0x66735a,BOOT=0x1a1a1e,ROPE=0xe9e1c8,HAIR=0x121216,HORN=0xd9d5cb,
 CLUB=0x1d1d24,STUD=0x5c5c68,TAT=0x9a3a32,TATB=0xd8782a,SCALE=0x3f6fb4,SCALE2=0x5a8ad0,BELLY=0xd8d2b4;
const fxBox=(K,w,h,d,c,o=1)=>{const m=K.box(w,h,d,c);m.material=K.BM(c,o);m.castShadow=false;return m};
// a curved horn: tapered segments bending from out-to-the-side, to forward, to up
function horn(K,sd,len=.34,col=HORN){const g=K.group();let p=K.V(0,0,0),dir=K.V(sd,.15,.2).normalize();const n=4;
 for(let i=0;i<n;i++){const r0=.055*(1-i/n)+.012,r1=.055*(1-(i+1)/n)+.008,L=len/n;const c=K.cyl(r1,r0,L+.01,col,0,0,0,6);const nd=dir.clone();
  c.position.copy(p).addScaledVector(nd,L/2);c.quaternion.setFromUnitVectors(K.V(0,1,0),nd);g.add(c);p.addScaledVector(nd,L);dir.lerp(K.V(sd*.15,1,.35).normalize(),.45).normalize()}return g}
// Hassaikai: long eight-sided club, thin grip, thick spiked head, ring pommel. Built along -y from the grip (y=0).
function hassaikai(K){const T=K.T,g=K.group();const sh=new T.Mesh(new T.CylinderGeometry(.13,.05,1.2,8),K.M(CLUB));sh.position.y=-.62;sh.castShadow=true;g.add(sh);
 g.add(K.cyl(.065,.065,.2,0x3a2a22,0,.02,0,8),K.cyl(.08,.08,.04,0xc9a23a,0,.14,0,8),K.cyl(.14,.14,.05,0x2a2a32,0,-1.24,0,8));
 const studs=[];for(let r=0;r<5;r++){const y=-.55-r*.16,rad=.085+r*.011;for(let i=0;i<6;i++){const a=i/6*Math.PI*2+r*.5;studs.push([Math.cos(a)*rad,y,Math.sin(a)*rad,a])}}
 for(const [x,y,z,a] of studs){const c=K.cone(.032,.08,STUD,x,y,z,4);c.rotation.z=-Math.PI/2;c.rotation.y=-a;c.castShadow=false;g.add(c)}return g}
function limbsWithJoints(K,b,o){const H=o.legH;b.legH=H;for(const [l,k] of [[b.lL,'lLk'],[b.lR,'lRk']]){l.clear();l.add(K.box(o.lw+.08,H/2+.04,o.ld+.08,o.pants,0,-H/4,0),K.box(o.lw+.1,.1,o.ld+.1,o.pantsD,0,-H/2+.05,0));
  const sh=K.group();sh.position.y=-H/2;sh.add(K.box(o.lw+.06,H*.18,o.ld+.06,o.pants,0,-H*.09,0),K.box(o.lw+.02,H*.34,o.ld+.02,o.boot,0,-H*.33,0));const ft=K.group();ft.position.y=-H/2;
  ft.add(K.box(o.lw+.04,.08,o.ld+.18,o.boot,0,-.02,.06));if(o.claws)for(const x of [-.06,0,.06]){const c=K.cone(.025,.09,0xf0ead8,x,-.02,o.ld/2+.18,4);c.rotation.x=Math.PI/2;ft.add(c)}sh.add(ft);l.add(sh);b[k]=sh;b[k.replace('k','ft')]=ft}
 for(const [a,k,sd] of [[b.aL,'aLf',-1],[b.aR,'aRf',1]]){a.clear();const up=o.al*.5;a.add(K.box(o.aw+.04,up+.04,o.aw+.06,o.skin,0,-up/2+.02,0),K.box(o.aw+.1,.2,o.aw+.1,o.skin,0,-.02,0));
  const fo=K.group();fo.position.y=-up;fo.add(K.box(o.aw,up,o.aw+.02,o.skin,0,-up/2,0),K.box(o.aw+.07,.11,o.aw+.08,o.claws?SCALE:0x141418,0,-up*.78,0),K.box(o.aw+.02,.17,o.aw+.04,o.skin,0,-up-.07,0));
  if(!o.claws)for(let i=0;i<6;i++){const an=i/6*Math.PI*2,c=K.cone(.025,.07,0xd8b040,Math.cos(an)*(o.aw/2+.05),-up*.78,Math.sin(an)*(o.aw/2+.05),4);c.rotation.z=-Math.PI/2;c.rotation.y=-an;c.castShadow=false;fo.add(c)}
  else for(const x of [-.06,0,.06]){const c=K.cone(.022,.1,0xf0ead8,x,-up-.19,.04,4);c.rotation.x=Math.PI;fo.add(c)}
  fo.userData.len=up+.12;a.add(fo);b[k]=fo}}
function kaidoBuild(K,o={}){const hy=!!o.hybrid;
 const {g,b}=human(K,{hip:.92,leg:PANTS,shoe:BOOT,lw:.24,ld:.26,lx:.17,arm:SKIN,aw:.22,al:.68,sx:.53,sy:.74,neck:.9,hand:SKIN});
 limbsWithJoints(K,b,{legH:.86,lw:.24,ld:.26,pants:PANTS,pantsD:PANTSD,boot:BOOT,al:.68,aw:.22,skin:SKIN,claws:hy});
 // torso: broad chest with pecs, abs, the X scar; thick neck
 b.body.add(K.box(.84,.5,.46,SKIN,0,.6,0),K.box(.7,.42,.4,SKIN,0,.2,0),K.box(.36,.2,.05,0xcf9068,-.19,.7,.23),K.box(.36,.2,.05,0xcf9068,.19,.7,.24),K.box(.3,.3,.3,SKIN,0,.88,0));
 for(let i=0;i<3;i++)b.body.add(K.box(.12,.09,.03,0xcb8a62,-.07,.4-i*.11,.208),K.box(.12,.09,.03,0xcb8a62,.07,.4-i*.11,.209));
 {const s1=K.box(.035,.26,.02,0xa8664a,.22,.3,.215),s2=K.box(.035,.26,.02,0xa8664a,.22,.3,.216);s1.rotation.z=.75;s2.rotation.z=-.75;b.body.add(s1,s2)}
 {const zs=K.box(.035,.57,.08,0xa8664a,-.08,.61,.24);zs.rotation.z=.85;b.body.add(zs)}// Zoro's scar toward his left shoulder
 // rope belt (shimenawa) with diagonal twists, white zigzag paper streamers, golden chains and red ribbons
 b.body.add(K.box(.78,.15,.5,ROPE,0,.02,0));for(let i=0;i<7;i++){const tw=K.box(.035,.17,.52,0xc9c0a4,-.33+i*.11,.02,0);tw.rotation.z=.5;b.body.add(tw)}
 for(const [x,z] of [[-.22,.26],[.0,.27],[.22,.26],[-.38,.12],[.38,.12]]){const s=K.group(K.box(.07,.09,.02,0xfafaf4,0,-.05,0),K.box(.07,.09,.02,0xfafaf4,.03,-.13,0),K.box(.07,.09,.02,0xfafaf4,0,-.21,0));s.position.set(x,0,z);b.body.add(s)}
 b.body.add(K.box(.2,.3,.03,0x3a2f6a,.1,-.18,.255),K.box(.03,.22,.035,0xd8b040,.03,-.16,.262),K.box(.03,.22,.035,0xd8b040,.17,-.16,.262),K.box(.06,.26,.02,0xc82a2a,-.1,-.15,.262),K.box(.06,.2,.02,0xc82a2a,-.16,-.12,.258));
 if(!hy){// feathered sleeveless overcoat: back panel to the knees, side panels, a ruff of chunky feathers over the shoulders
  b.body.add(K.box(.92,1.3,.07,COAT,0,.2,-.26),K.box(.07,1.25,.4,COAT,-.45,.2,-.04),K.box(.07,1.25,.4,COAT,.45,.2,-.04),K.box(.94,.12,.09,COATD,0,-.42,-.26));
  for(let i=0;i<14;i++){const a=-1.25+i*(2.5/13),x=Math.sin(a)*.5,z=Math.cos(a)*-.27+.02,c=K.box(.16,.16,.12,i%2?COAT2:COAT,x,.86+Math.cos(a*2)*.02,z);c.rotation.y=a;c.rotation.x=-.3;b.body.add(c)}
  for(let i=0;i<6;i++)b.body.add(K.box(.14,.1,.08,COAT2,-.4+i*.16,-.47,-.25));
  // tattoo: dull-red scale segments bordered orange from the left pec down the left arm, white skull on the forearm
  b.body.add(K.box(.2,.16,.02,TATB,-.27,.72,.252),K.box(.16,.12,.02,TAT,-.27,.72,.257));
  for(let i=0;i<3;i++)b.aL.add(K.box(.18,.08,.02,i%2?TAT:TATB,0,-.06-i*.09,.155));for(let i=0;i<2;i++)b.aLf.add(K.box(.17,.08,.02,i%2?TAT:TATB,0,-.06-i*.09,.135));
  b.aLf.add(K.box(.1,.08,.02,0xf2f0ea,0,-.24,.137),K.box(.025,.02,.02,0x141418,-.025,-.23,.142),K.box(.025,.02,.02,0x141418,.025,-.23,.142))}
 else{// dragon scales over the shoulders, arms and flanks, pale banded belly scales, a long tail
  const sc=[];for(const [x,y,z] of [[-.4,.78,0],[.4,.78,0],[-.38,.5,.05],[.38,.5,.05],[-.36,.25,.02],[.36,.25,.02],[0,.72,-.24],[-.2,.5,-.23],[.2,.5,-.23],[0,.3,-.22]])sc.push(K.box(.16,.12,.12,SCALE,x,y,z));sc.forEach((c,i)=>{c.rotation.y=i*.7;c.rotation.x=.3;b.body.add(c)});
  for(let i=0;i<3;i++)b.body.add(K.box(.3,.06,.02,BELLY,0,.4-i*.11,.215));
  for(const [x,y] of [[-.36,.72],[.36,.72],[-.3,.55],[.3,.55],[-.33,.32],[.33,.32]]){const c=K.box(.15,.11,.08,SCALE2,x,y,.2);c.rotation.z=x*1.2;b.body.add(c)}
  for(const A of [b.aL,b.aR,b.aLf,b.aRf])for(let i=0;i<4;i++){const c=K.box(.14,.1,.08,i%2?SCALE2:SCALE,(i%2?.05:-.05),-.06-i*.07,i%2?.12:-.12);c.rotation.z=.4;A.add(c)}
  b.tail=K.group();b.tail.position.set(0,.02,-.28);let par=b.tail;b.tailSeg=[];for(let i=0;i<7;i++){const s=K.group();s.position.set(0,0,i?-.22:0);const r=.16*(1-i/8);s.add(K.box(r*2,r*1.7,.26,SCALE,0,0,-.11),K.box(r*1.3,r*.5,.24,BELLY,0,-r*.8,-.11));if(i>3)s.add(K.box(.04,.12,.14,0xf2efe6,0,r*1.1,-.1));par.add(s);par=s;b.tailSeg.push(s)}
  b.tail.rotation.x=-.75;b.body.add(b.tail)}
 // head (wiki: long face, heavy HAIRLESS brow ridge, sharp bloodshot eyes with small yellow irises, hook nose, big
 // full-lipped frowning mouth, wrinkles: forehead lines, crow's feet, laugh lines). Every detail sits >=1 cm proud of
 // the face so nothing flickers.
 const SKD=0xc4855f,LINE=0xa8694a;
 b.head.add(K.box(.3,.31,.3,SKIN,0,.16,0),
  K.box(.29,.055,.06,SKIN,0,.232,.16),K.box(.27,.02,.03,0x6a3a2a,0,.2,.168),// brow ridge + its shadow line
  K.box(.075,.035,.02,0xf2dcd2,-.07,.178,.16),K.box(.075,.035,.02,0xf2dcd2,.07,.178,.16),// bloodshot whites
  K.box(.03,.03,.02,0xf0c830,-.065,.178,.172),K.box(.03,.03,.02,0xf0c830,.065,.178,.172),K.box(.014,.014,.02,0x141418,-.065,.178,.184),K.box(.014,.014,.02,0x141418,.065,.178,.184),
  K.box(.012,.01,.02,0xd03a3a,-.095,.172,.172),K.box(.012,.01,.02,0xd03a3a,.095,.184,.172),// red veins at the corners
  K.box(.06,.1,.05,SKD,0,.125,.175),K.box(.05,.035,.05,SKD,0,.075,.2),K.box(.07,.025,.03,LINE,0,.062,.175),// hook nose
  K.box(.15,.04,.03,0x8a3a30,0,.035,.165),K.box(.13,.025,.03,0xa85444,0,.012,.172),K.box(.05,.02,.02,0x8a3a30,-.08,.022,.168),K.box(.05,.02,.02,0x8a3a30,.08,.022,.168),// frowning lips
  K.box(.2,.012,.02,LINE,0,.272,.16),K.box(.16,.012,.02,LINE,0,.29,.16),// forehead lines
  K.box(.03,.01,.02,LINE,-.12,.19,.16),K.box(.03,.01,.02,LINE,.12,.19,.16),K.box(.03,.01,.02,LINE,-.12,.172,.16),K.box(.03,.01,.02,LINE,.12,.172,.16));// crow's feet
 for(const sd of [-1,1]){const l=K.box(.015,.1,.02,LINE,sd*.06,.07,.165);l.rotation.z=sd*.35;b.head.add(l)}// laugh lines
 if(hy){b.head.add(K.box(.02,.05,.02,0xffffff,-.04,.0,.18),K.box(.02,.05,.02,0xffffff,.04,.0,.18))}
 // horns from the sides of the head; the Hybrid adds a pair of branching antlers
 for(const sd of [-1,1]){const h=horn(K,sd,hy?.44:.38);h.position.set(sd*.15,.26,.0);b.head.add(h);
  if(hy){const an=horn(K,sd,.32,0xc9b48a);an.position.set(sd*.09,.36,-.08);an.rotation.x=-.5;b.head.add(an);const br=horn(K,sd,.14,0xc9b48a);br.position.set(sd*.15,.47,-.06);br.rotation.x=-.9;b.head.add(br)}}
 // hair (wiki: black, unruly, swept back to mid-back in flat rectangular locks, some falling by the ears, some jutting
 // up). Built as separate locks, each at its own depth and angle (no shared faces), instead of stacked slabs.
 b.hair=K.group(K.box(.33,.09,.36,HAIR,0,.35,-.01),K.box(.36,.32,.1,HAIR,0,.17,-.215));
 const H2=0x1e1e26;let li=0;
 for(const [x,y,len,z,rx,rz] of [[-.19,.12,.55,-.27,.12,.1],[-.12,.14,.7,-.29,.1,.04],[-.05,.16,.8,-.305,.08,-.02],[.03,.16,.78,-.29,.09,.03],[.1,.14,.72,-.3,.11,-.04],[.17,.12,.58,-.275,.13,-.09],
   [-.15,.02,.85,-.34,.16,.06],[-.04,.0,.95,-.355,.15,0],[.07,.0,.9,-.345,.16,-.05],[.16,.02,.75,-.33,.18,-.07]]){
  const lk=K.group();lk.position.set(x,y,z);lk.rotation.set(rx,0,rz);const w=.09+(li%3)*.01;lk.add(K.box(w,len,.06+(li%2)*.012,li%2?H2:HAIR,0,-len/2,0),K.cone(w*.6,.14,li%2?H2:HAIR,0,-len-.06,0,4));
  lk.children[1].rotation.x=Math.PI;b.hair.add(lk);li++}
 for(const sd of [-1,1]){const s1=K.box(.06,.3,.2,HAIR,sd*.187,.13,-.05);s1.rotation.z=sd*.06;const s2=K.box(.05,.2,.09,H2,sd*.2,.0,.04);s2.rotation.z=sd*.12;s2.rotation.x=-.1;b.hair.add(s1,s2)}
 for(const [x,y,z,rx,rz,h] of [[-.11,.42,.04,-.35,.35,.2],[.1,.43,.02,-.4,-.3,.22],[0,.44,-.06,-.75,0,.24],[-.06,.41,.1,-.2,.15,.15],[.15,.38,-.12,-.6,-.6,.18],[-.16,.37,-.12,-.6,.6,.18],[-.2,.12,-.28,.4,.45,.22],[.2,.12,-.28,.4,-.45,.22]]){const c=K.cone(.055,h,HAIR,x,y,z,4);c.rotation.set(rx,.4,rz);b.hair.add(c)}
 b.head.add(b.hair);
 // long wavy Fu Manchu moustache to the waist: segments alternate width slightly so overlapping joints never share faces
 b.stache=K.group();for(const sd of [-1,1]){const pts=[[.05,.07,.18],[.12,.055,.19],[.17,.0,.19],[.18,-.12,.18],[.16,-.26,.19],[.19,-.4,.2],[.17,-.55,.21],[.2,-.7,.22]].map(([x,y,z])=>K.V(sd*x,y,z));
  for(let i=0;i<pts.length-1;i++){const w=i%2?.05:.042,s=K.box(w,w,pts[i].distanceTo(pts[i+1])+.03,HAIR);s.position.copy(pts[i]).lerp(pts[i+1],.5);s.lookAt(pts[i+1]);b.stache.add(s)}}b.head.add(b.stache);
 {const gt=K.cone(.06,.16,HAIR,0,-.05,.15,4);gt.rotation.x=Math.PI;b.head.add(gt)}
 // Hassaikai in his right hand
 // Hassaikai held IN his fist (the owner: not stuck onto the arm like an extension): a grip pivot at the fist, the handle
 // running through it crosswise with the pommel showing past his knuckles; the wrist angle is posed per move with keys
 // cw (tilt forward/back) and cz (tilt to the side)
 b.grip=K.group();b.grip.position.y=-.42;b.aRf.add(b.grip);b.club=hassaikai(K);b.club.position.y=.12;b.grip.add(b.club);b.grip.rotation.x=-1.57;
 b.aRf.add(K.box(.25,.16,.2,SKIN,0,-.42,.0));
 // built mirrored so aR (the club arm in every move) is his real right arm and the tattoo lands on his left
 const sc=o.scale||1.42;g.scale.set(-sc,sc,sc);return g}
// rests the club on his shoulder whenever no move is holding his right arm (Kaido's usual stance)
function clubRest(f,t,dt){const b=f.b,p=f.pose;if(!b.aR)return;const k=Math.min(1,dt*10);if(b.grip){b.grip.rotation.x+=((p.cw??-1.5)-b.grip.rotation.x)*k;b.grip.rotation.z+=((p.cz??0)-b.grip.rotation.z)*k}const prev=b._rest||(b._rest={x:b.aR.rotation.x,z:b.aR.rotation.z,f:b.aRf.rotation.x});
 const free=p.aR==null&&p.aRz==null&&p.aRf==null;const tx=free?-.25:b.aR.rotation.x,tz=free?-.3:b.aR.rotation.z,tf=free?-2.55:b.aRf.rotation.x;
 if(free){b.aR.rotation.x=prev.x+(tx-prev.x)*k;b.aR.rotation.z=prev.z+(tz-prev.z)*k;b.aRf.rotation.x=prev.f+(tf-prev.f)*k}
 prev.x=b.aR.rotation.x;prev.z=b.aR.rotation.z;prev.f=b.aRf.rotation.x;if(b.tailSeg)b.tailSeg.forEach((s,i)=>{s.rotation.y=Math.sin(t*1.6-i*.6)*.18;s.rotation.x=i?.13:0})}
F.kaido={height:2.95,idle:clubRest,build:K=>kaidoBuild(K)};
F.kaido_hybrid={height:3.3,idle:clubRest,build:K=>kaidoBuild(K,{hybrid:true,scale:1.6})};
S3.fighterFor=S3.fighterFor||{};

// ---------- Onigashima rooftop ----------
// The night of the Fire Festival: the fight on the roof of the Skull Dome. Dark wet roof tiles in rows with ridge caps,
// tiers of lower roofs with upturned eaves and red-lacquer beams, gold ornaments on the ridge ends, red paper lanterns,
// the skull's pale crown and burning eye sockets below one edge, one of its great horns rising behind, Kaido's flame
// clouds drifting by, rain falling, embers blowing sideways, a storm-purple sky. No flashes: distant lightning only
// draws a thin bolt, it never lights the stage.
G.onigashima=K=>{const T=K.T,r=K.rnd;K.floor(.075);K.bg(0x1d1433);K.fog(0x1d1433,42,95);K.sun(0xc8c0ff,.62,[6,8,4]);K.hemi(0x8a78c8,0x2a1626,.5);
 const sea=new T.Mesh(new T.PlaneGeometry(90,90),K.M(0x15182e));sea.rotation.x=-Math.PI/2;sea.position.y=-4.2;sea.receiveShadow=true;K.world(sea);
 // main roof deck: a slab with dark tiles, ridged rows across, puddles
 K.world(K.box(8.4,.9,23.4,0x2c2638,0,-.45,5));K.world(K.box(8,.1,23,0x3a3a50,0,0,5));
 {const rows=[];for(let z=-6.3;z<=16.3;z+=.42)rows.push([7.9,.05,.08,(Math.round(z/.42)%2)?0x2e2e42:0x34344a,0,.07,z]);K.scatter(rows)}
 {const tl=[];for(let i=0;i<110;i++){const x=(r()-.5)*7.4,z=-6.2+r()*22.4;if(Math.hypot(x,Math.abs(z)-2.5)<1.4)continue;tl.push([.3+r()*.2,.03,.18,r()<.3?0x4a4a66:0x27273a,x,.06,z])}K.scatter(tl)}
 for(const [x,z,w,d] of [[-2.6,-.6,1,.6],[2.3,1.4,.8,.5],[1.8,-5.4,1.2,.6],[-2.2,5.2,.9,.5]]){const p=new T.Mesh(new T.CircleGeometry(.5,12),K.BM(0x6a6aa0,.45));p.rotation.x=-Math.PI/2;p.scale.set(w,d,1);p.position.set(x,.08,z);K.world(p)}
 // ridge caps along both long edges with gold onigawara ornaments at the corners
 for(const x of [-4.05,4.05]){K.world(K.box(.3,.22,23.2,0x22222e,x,.12,5));K.world(K.box(.2,.06,23.3,0x4a4a62,x,.25,5));
  for(const z of [-6.55,16.4]){K.world(K.box(.36,.4,.36,0xc8a03a,x,.38,z));const f=K.cone(.14,.4,0xd8b04a,x,.76,z,4);f.rotation.y=.78;K.world(f)}}
 // lower roof tiers stepping down on both sides, upturned eave corners, red-lacquer beams, white plaster walls with lit windows
 const tier=(x,y,w,d,sd)=>{K.world(K.box(w,.7,d,0xe8e0d0,x,y-.55,0));for(let i=0;i<6;i++)K.world(K.box(.12,.7,.1,0x9a2a22,x+sd*w/2+(sd>0?.01:-.01),y-.55,-d/2+.4+i*(d-.8)/5));
  for(let i=0;i<5;i++){const wz=-d/2+1+i*(d-2)/4;if(r()<.75){const wi=new T.Mesh(new T.BoxGeometry(.04,.22,.4),K.BM(0xffb860));wi.position.set(x+sd*(w/2+.02),y-.5,wz);K.world(wi)}}
  const roof=K.box(w+.7,.16,d+.5,0x2a2a40,x+sd*.2,y-.1,0);roof.rotation.z=-sd*.28;K.world(roof);K.world(K.box(.18,.18,d+.55,0x1c1c2a,x+sd*(w/2+.48),y-.25,0));
  for(const z of [-d/2-.25,d/2+.25]){const c=K.box(.5,.1,.14,0x2a2a40,x+sd*(w/2+.5),y-.12,z);c.rotation.z=sd*.5;K.world(c)}};
 tier(-5.3,-.7,1.6,12,-1);tier(5.3,-.7,1.6,12,1);tier(-6.9,-2.1,1.5,11,-1);tier(6.9,-2.1,1.5,11,1);
 // the owner 12-12 (stages felt like small dioramas): the castle carries on: more roof tiers stepping down to the sea on both
 // sides, the deck running on past the near edge, far towers of the castle town with lit windows and their own fires
 tier(-8.5,-3.5,1.5,22,-1);tier(8.5,-3.5,1.5,22,1);tier(-10.1,-4.9,1.4,26,-1);tier(10.1,-4.9,1.4,26,1);
 {const tower=(x,z,fl,w)=>{for(let i=0;i<fl;i++){const y=-4.2+i*1.5,ww=w*(1-i*.12);K.world(K.box(ww,1.1,ww,0xe0d8c8,x,y+.55,z));const rf=K.box(ww+.8,.16,ww+.8,0x2a2a40,x,y+1.16,z);K.world(rf);
    for(const [dx,dz] of [[0,ww/2+.02],[ww/2+.02,0]])if(r()<.8){const wi=new T.Mesh(new T.BoxGeometry(dx?.04:.4,.24,dx?.4:.04),K.BM(0xffb860));wi.position.set(x+dx,y+.6,z+dz);K.world(wi)}}
   const top=K.cone(w*.45,.9,0x2a2a40,x,-4.2+fl*1.5+.4,z,4);top.rotation.y=.78;K.world(top)};
  for(const [x,z,fl,w] of [[-14,-9,5,2.2],[-17,-15,7,2.6],[13,-12,6,2.4],[17,-6,4,2],[-11,-19,4,2],[9,-20,8,2.8],[-20,-5,3,1.8],[20,-17,5,2.2]])tower(x,z,fl,w)}
 // the skull below the far end: a pale bone crown with two dark eye sockets, fire glowing inside
 {const sk=K.group();const dome=new T.Mesh(new T.SphereGeometry(3.4,14,10,0,Math.PI*2,0,Math.PI/2),K.M(0xd8d0bc));dome.scale.set(1.2,.7,1);sk.add(dome);
  for(const x of [-1.5,1.5]){const s=new T.Mesh(new T.SphereGeometry(.95,10,8),K.M(0x15101a));s.scale.set(1.2,.8,.5);s.position.set(x,.2,3.05);sk.add(s);const fl=new T.Mesh(new T.SphereGeometry(.55,8,6),K.BM(0xff7a2a,.85));fl.scale.set(1.2,.7,.4);fl.position.set(x,.1,3.2);sk.add(fl)}
  sk.add(K.box(.5,.6,.3,0x15101a,0,-.6,3.2));sk.position.set(0,-4.2,-10.4);K.world(sk)
  // one great horn of the skull rising behind the far corner
  const h=K.group();let p=K.V(0,0,0),dir=K.V(.25,1,.1).normalize();for(let i=0;i<6;i++){const r0=.9*(1-i/6)+.1,r1=.9*(1-(i+1)/6)+.06,L=1.3;const c=K.cyl(r1,r0,L+.05,0xcfc6ae,0,0,0,7);c.position.copy(p).addScaledVector(dir,L/2);c.quaternion.setFromUnitVectors(K.V(0,1,0),dir);h.add(c);p.addScaledVector(dir,L);dir.lerp(K.V(-.6,.7,.2).normalize(),.3).normalize()}
  h.position.set(-6.4,-4,-9.2);K.world(h)}
 // red paper lanterns on posts along the edges (the warm light of the festival), two lights
 for(const [x,z] of [[-3.7,-4.6],[3.7,-4.6],[-3.7,4.9],[3.7,.6],[-3.7,.1]]){K.world(K.box(.08,1.7,.08,0x3a2a22,x,.85,z));K.world(K.box(.5,.05,.05,0x3a2a22,x,1.68,z));
  const l=new T.Mesh(new T.CylinderGeometry(.16,.16,.34,8),K.BM(0xe0402a));l.position.set(x+(x<0?.2:-.2),1.42,z);K.world(l);K.world(K.box(.2,.04,.2,0x1a1a1a,l.position.x,1.61,z));K.world(K.box(.2,.04,.2,0x1a1a1a,l.position.x,1.23,z))}
 const pl=new T.PointLight(0xff6a3a,1.1,8,1.6);pl.position.set(-3.4,1.6,-2);K.world(pl);const pl2=new T.PointLight(0xff8a4a,.9,8,1.6);pl2.position.set(3.4,1.6,3);K.world(pl2);
 // broken tiles and a split beam from the fight
 for(let i=0;i<10;i++){const x=(r()-.5)*7,z=(r()-.5)*12;if(Math.hypot(x,Math.abs(z)-2.5)<2.2)continue;const b=K.box(.14+r()*.12,.05,.1+r()*.1,0x26263a,x,.1,z);b.rotation.set(r()*.5,r()*3,r()*.4);K.world(b)}
 {const bm=K.box(.16,.16,1.6,0x7a2a22,-2.9,.14,-6);bm.rotation.y=.4;bm.rotation.z=.1;K.world(bm)}
 // --- ambient motion (outside the static world): rain, Kaido's flame clouds drifting, fires flickering on the lower roofs,
 // embers blowing sideways, a distant bolt now and then (a thin line in the sky, no light change)
 {const rain=K.group();const geo=new T.BoxGeometry(.015,.5,.015),mat=K.BM(0xb8c0ff,.35);for(let c=0;c<2;c++){const m=new T.InstancedMesh(geo,mat,150),o=new T.Object3D();for(let i=0;i<150;i++){o.position.set((r()-.5)*22,r()*10,(r()-.5)*22);o.rotation.z=.15;o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.position.y=c*10;rain.add(m)}
  K.ambient(rain,(t)=>{rain.children.forEach((m,c)=>{m.position.y=((c*10-t*9)%20+20)%20-6})})}
 {const cl=[];for(let i=0;i<4;i++){const g=K.group();for(let j=0;j<5;j++){const b=new T.Mesh(new T.IcosahedronGeometry(.5+r()*.35,0),K.BM(j%2?0xff8a3a:0xffb050,.75));b.position.set((j-2)*.55,r()*.3,(r()-.5)*.5);g.add(b)}
   const base={x:i%2?-9:9,y:-1.2-r()*1.5,z:-6+i*3.6};g.position.set(base.x,base.y,base.z);cl.push([g,base,r()*6]);K.ambient(g,()=>{})}
  K.ambient(null,(t)=>{for(const [g,b,ph] of cl){g.position.y=b.y+Math.sin(t*.6+ph)*.25;g.position.x=b.x+Math.sin(t*.25+ph)*.6;g.children.forEach((c,j)=>c.scale.setScalar(1+Math.sin(t*3+j+ph)*.08))}})}
 {const fires=[];for(const [x,y,z] of [[-5.6,-.55,-3.6],[5.7,-.55,4.4],[-7.1,-1.95,2.2],[6.9,-1.95,-4.8]]){const f=K.group();const o=new T.Mesh(new T.IcosahedronGeometry(.32,1),K.BM(0xd8401a,.6)),m=new T.Mesh(new T.IcosahedronGeometry(.22,1),K.BM(0xff8a1a,.85)),c=new T.Mesh(new T.IcosahedronGeometry(.12,1),K.BM(0xffe060,.95));
   f.add(o,m,c);f.position.set(x,y,z);fires.push(f);K.ambient(f,()=>{})}
  K.ambient(null,(t)=>fires.forEach((f,i)=>{const s=1+Math.sin(t*19+i*2)*.08+Math.sin(t*31+i)*.05;f.scale.set(s,1.6*(2-s),s)}))}
 {const em=new T.InstancedMesh(new T.BoxGeometry(.05,.05,.05),K.BM(0xffa84a,.9),40),o=new T.Object3D(),seed=[];for(let i=0;i<40;i++)seed.push([r()*30,r()*6-1,(r()-.5)*14,.8+r()*1.2]);
  K.ambient(em,(t)=>{seed.forEach(([x0,y0,z0,sp],i)=>{o.position.set(((x0+t*sp)%30)-15,y0+Math.sin(t*1.5+i)*.3,z0);o.updateMatrix();em.setMatrixAt(i,o.matrix)});em.instanceMatrix.needsUpdate=true})}
 {const bolt=K.group();let p=K.V(0,0,0);for(let i=0;i<6;i++){const np=p.clone().add(K.V((r()-.5)*1.2,-1.1,0));const s=new T.Mesh(new T.BoxGeometry(.07,.07,1),K.BM(0xe8ecff,.9));s.position.copy(p).lerp(np,.5);s.scale.z=p.distanceTo(np);s.lookAt(np);bolt.add(s);p=np}
  bolt.position.set(7,8,-14);bolt.visible=false;K.ambient(bolt,(t)=>{const c=t%7.3;bolt.visible=c>6.9&&c<7.05;if(c<.02)bolt.position.x=(Math.floor(t/7.3)%2?-8:7)})}};
S3.groundFor=Object.assign(S3.groundFor||{},{'Kaido':'onigashima'});

// ---------- helpers ----------
const sd=f=>1;
function fireStream(K,r){// one continuous flame jet: dark-red shell, orange body, yellow core, all one shape growing along +z
 const T=K.T,g=K.group();const mk=(rr,c,o)=>{const geo=new T.CylinderGeometry(rr*1.5,rr*.45,1,10,1,true);geo.translate(0,.5,0);geo.rotateX(Math.PI/2);return new T.Mesh(geo,K.BM(c,o))};
 const sh=mk(r,0xc8301a,.55),bd=mk(r*.72,0xff7a1a,.85),co=mk(r*.4,0xffe070,.95);sh.material.side=bd.material.side=T.DoubleSide;g.add(sh,bd,co);const head=K.glow(r*1.9,0xff8a2a,.8);head.add(K.glow(r*1.1,0xffe070,.95));g.add(head);
 g.setLen=L=>{for(const m of [sh,bd,co])m.scale.z=Math.max(.001,L);head.position.z=L};g.flick=t=>{const s=1+Math.sin(t*27)*.08+Math.sin(t*41)*.05;sh.scale.x=sh.scale.y=s;bd.scale.x=bd.scale.y=2-s;head.scale.setScalar(1+Math.sin(t*23)*.1)};g.setLen(.01);return g}
function bolt(K,from,to,col,w=.07,segs=7){const g=K.group();let a=from.clone();for(let i=1;i<=segs;i++){const b=from.clone().lerp(to,i/segs);if(i<segs){b.x+=(Math.random()-.5)*.45;b.y+=(Math.random()-.5)*.3;b.z+=(Math.random()-.5)*.3}
  const s=fxBox(K,w,w,a.distanceTo(b)+.02,col,.95);s.position.copy(a).lerp(b,.5);s.lookAt(b);g.add(s);a=b}return g}
// lightning crackling along the club (Thunder Bagua): short bolts from points on the club
function clubSpark(K,me,col,n=2){const c=me.b.club;if(!c)return;me.o.updateMatrixWorld(true);for(let i=0;i<n;i++){const a=c.localToWorld(K.V(0,-.3-Math.random()*.9,0)),b=a.clone().add(K.V((Math.random()-.5)*.7,(Math.random()-.5)*.7,(Math.random()-.5)*.7));
 const g=bolt(K,a,b,col,.05,3);K.add(g,(e)=>e.t<.08)}}
const clubTip=(K,me)=>{me.o.updateMatrixWorld(true);return me.b.club?me.b.club.localToWorld(K.V(0,-1.15,0)):K.hand(me,'aR')};
const hold=(K,me,p,d)=>K.pose(me,p,d);

// ---------- moves ----------
// Thunder Bagua (tvtropes/wiki: "a simple but frighteningly fast and powerful swing of his club"; in the anime he is
// suddenly right in front of his opponent): Kaido blurs across the stage in an instant (ghost trail), plants his feet
// beside the enemy and swings Hassaikai sideways with both hands, lightning crackling down the club; the enemy is
// batted away, and he strolls back with the club on his shoulder.
MV.thunder_bagua=(K,me,foe)=>{const home=me.pos.clone(),spot=foe.pos.clone().add(K.V(-.85,0,-K.toward(me)*1.9));me.flags.hold=K.now()+1.6;
 hold(K,me,{cw:-1.57,cz:0,twist:1.1,crouch:.16,aR:-1.3,aRz:-.4,aRf:-.4,aL:-1.2,aLz:.5,aLf:-.6,lLz:-.3,lRz:.3},.62);
 K.add(K.group(),(e)=>{const t=e.t;if(t<.16){me.pos.lerpVectors(home,spot,ease(t/.16));me.vel.set(0,0,0);if(Math.random()<.8){const gh=fxBox(K,.9,2.4,.5,0x6a5aa8,.35);gh.position.copy(me.pos).add(K.V(0,1.3,0));K.add(gh,(e2)=>{gh.material.opacity=.35*(1-e2.t/.25);return e2.t<.25})}}
  else if(t<1){me.pos.copy(spot);me.vel.set(0,0,0)}else if(t<1.5){me.pos.lerpVectors(spot,home,ease((t-1)/.5));me.vel.set(0,0,0)}else return false;return true});
 for(let i=0;i<5;i++)K.at(.2+i*.08,()=>clubSpark(K,me,0xfff3a0,2));
 K.lamp(0xffe86a,(e)=>e.t<1.2&&[K.chest(me),e.t<.3?e.t/.3*.7:Math.max(0,.7-(e.t-.3)*.9)],1.6);
 K.at(.5,()=>hold(K,me,{cw:-1.57,cz:-1.4,twist:-1.0,crouch:.12,lean:.15,aR:-1.4,aRz:-.2,aRf:-.1,aL:-1.3,aLz:.4,aLf:-.3,lLz:-.3,lRz:.3},.6));
 K.at(.6,()=>{K.impact(.12,2.2);K.knock(foe,3.2,1.4,2);const p=K.chest(foe);K.ring(p,0xfff6c0,2.2,.4,.6);for(let i=0;i<5;i++){const g=bolt(K,p,p.clone().add(K.V((Math.random()-.5)*2.4,(Math.random()-.2)*1.6,(Math.random()-.5)*2)),0xfff3a0,.06,4);K.add(g,(e)=>e.t<.12)}K.dust(foe.pos,6,.22)});return .6};

// Thunder Bagua (full swing) (anime ep 915: the blow that knocked out Gear Fourth Luffy, a downward smash from
// above): a slow, marked heavy blow - Kaido raises Hassaikai high over his head with both hands, black-red lightning
// gathering along it and the air shaking, then leaps and brings it straight down; the roof caves in a crater, rubble
// and lightning burst out in a ring.
MV.kd_bagua=(K,me,foe)=>{const home=me.pos.clone(),spot=foe.pos.clone().add(K.V(0,0,-K.toward(me)*2.3));me.flags.hold=K.now()+2.6;
 hold(K,me,{cw:-.6,cz:0,aR:-2.9,aRz:.15,aRf:-1.3,aL:-2.9,aLz:-.25,aLf:-1.3,lean:-.18,look:.25,crouch:.08,lLz:-.25,lRz:.25},1.18);
 K.lamp(0xd02a3a,(e)=>e.t<2&&[K.head(me),e.t<1.1?e.t/1.1*.8:e.t<1.4?1:Math.max(0,1-(e.t-1.4)/.6)],2);
 for(let i=0;i<10;i++)K.at(.15+i*.09,()=>{clubSpark(K,me,i%2?0x1a1024:0xe0283a,2);if(i%3===0)K.impact(0,.3+i*.06)});
 K.at(1.12,()=>{me.vel.y=4;K.add(K.group(),(e)=>{const k=ease(Math.min(1,e.t/.32));me.pos.x=lerp(home.x,spot.x,k);me.pos.z=lerp(home.z,spot.z,k);return e.t<.32})});
 K.at(1.25,()=>hold(K,me,{cw:.3,cz:0,aR:-.9,aRz:.1,aRf:-.1,aL:-.9,aLz:-.1,aLf:-.1,lean:.4,look:-.2,crouch:.3,lLz:-.35,lRz:.35},.9));
 K.at(1.42,()=>{const p=foe.pos.clone();K.impact(.3,4);K.knock(foe,2.4,2.4,2);K.flatRing(p.clone().setY(.17),0x3a2a3a,3.4,.6,.7);K.flatRing(p.clone().setY(.18),0xe0283a,2.4,.4,.5);K.scorch(p,1.8,0x120c14,.7,8);K.dust(p,16,.34,0x3a3a50);
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2,g=bolt(K,p.clone().add(K.V(0,.2,0)),p.clone().add(K.V(Math.cos(a)*2.6,.1+Math.random()*.6,Math.sin(a)*2.6)),i%2?0x1a1024:0xe0283a,.08,5);K.add(g,(e)=>e.t<.18)}
  for(let i=0;i<8;i++){const c=K.box(.2,.06,.16,0x2a2a40);const v=K.V((Math.random()-.5)*4,3+Math.random()*2,(Math.random()-.5)*4);c.position.copy(p).setY(.2);K.add(c,(e,dt)=>{v.y-=9.8*dt;c.position.addScaledVector(v,dt);c.rotation.x+=dt*8;return c.position.y>-.2&&e.t<1.2})}});
 K.at(2.1,()=>{K.add(K.group(),(e)=>{me.pos.lerpVectors(spot,home,ease(Math.min(1,e.t/.5)));me.vel.set(0,0,0);return e.t<.5})});return 1.42};

// Boro Breath (wiki: a massive, fast blast of fire from his mouth that leaves the ground scorched; at Onigashima he
// breathes it on the rooftop): Kaido rears back and draws in a huge breath (sparks pulled into his mouth, chest
// swelling), then thrusts his head forward and a thick, continuous jet of fire roars across the stage onto the enemy,
// lighting the roof orange; it leaves a burning scorch.
MV.boro_breath=(K,me,foe)=>{hold(K,me,{lean:-.3,look:.45,crouch:.1,aL:.4,aLz:-.5,lLz:-.25,lRz:.25},.72);
 const bd=me.b.body,bs=bd.scale.clone(),o0=me.o;K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=e.t<.7?e.t/.7:e.t<.8?1:Math.max(0,1-(e.t-.8)/.2);bd.scale.set(bs.x*(1+k*.06),bs.y,bs.z*(1+k*.12));return e.t<1});
 for(let i=0;i<12;i++)K.at(i*.05,()=>{const m=K.head(me).add(K.V(0,-.15,K.toward(me)*.4));const s=fxBox(K,.06,.06,.06,0xffb050,.9);const st=m.clone().add(K.V((Math.random()-.5)*2,(Math.random()-.5)*1.4,K.toward(me)*(1+Math.random())));K.add(s,(e)=>{s.position.lerpVectors(st,m,Math.min(1,e.t/.3));return e.t<.3})});
 let mouth=null;K.lamp(0xff6a1a,(e)=>e.t<2.2&&[mouth||K.chest(me),e.t<.7?0:e.t<1.6?1:Math.max(0,1-(e.t-1.6)/.5)],2.4);
 K.at(.7,()=>{hold(K,me,{lean:.25,look:-.15,crouch:.16,aL:-.4,aLz:.3,lLz:-.3,lRz:.3},1);const fs=fireStream(K,.32);
  K.add(fs,(e)=>{me.o.updateMatrixWorld(true);const m=me.b.head.localToWorld(K.V(0,.08,.2));mouth=m;const to=K.chest(foe);fs.position.copy(m);fs.lookAt(to);const L=m.distanceTo(to);fs.setLen(L*clamp01(e.t/.2)+.3);fs.flick(e.t);
   const sc=e.t<.75?1:Math.max(.01,1-(e.t-.75)/.25);fs.scale.set(sc,sc,1);if(e.t>.2&&!e.hit){e.hit=1;K.impact(.12,2);K.knock(foe,2,.5);K.scorch(foe.pos,1.2,0x2a140c,.6,7)}
   if(e.t>.2&&e.t<.8&&Math.random()<.5)K.dust(foe.pos,1,.2,0x3a2a2a);return e.t<1})});return .9};

// Dragon Scales (wiki: in his dragon forms his body is covered in extremely hard blue scales): Kaido squares up and
// flexes, and blue dragon scales ripple out over his chest, shoulders and arms row by row, glinting; a blow-shaped
// shimmer pings off them; then the scales sink back into his skin.
MV.dragon_scales=(K,me)=>{hold(K,me,{crouch:.14,aL:-.2,aLz:.75,aLf:-1.4,lean:.05,look:-.1,lLz:-.3,lRz:.3},1.6);
 const sc=K.group();const pts=[];for(let i=0;i<26;i++){const pt=[(Math.random()-.5)*.8,.1+Math.random()*.8,i%3===0?-.25:.25];pts.push(pt);const s=K.box(.13,.1,.06,i%2?SCALE:SCALE2);s.castShadow=false;sc.add(s)}const shine=fxBox(K,.5,.06,.08,0xd8f0ff,.7);sc.add(shine);
 K.add(sc,(e)=>{if(!me.b.body)return false;me.o.updateMatrixWorld(true);const q=me.b.body.getWorldQuaternion(new K.T.Quaternion());sc.children.forEach((s,i)=>{if(s===shine)return;const [x,y,z]=pts[i];const due=(1-y)*.5+Math.abs(x)*.3;
   const k=clamp01((e.t-due)/.12)*(e.t<1.35?1:Math.max(0,1-(e.t-1.35)/.2));s.visible=k>.02;s.scale.setScalar(Math.max(.01,k));s.position.copy(me.b.body.localToWorld(K.V(x,y,z*1.04)));s.quaternion.copy(q);s.rotateX(.35)});
  shine.visible=e.t>.7&&e.t<1.1;shine.position.copy(me.b.body.localToWorld(K.V(0,.9-(e.t-.7)*2,.29)));shine.quaternion.copy(q);return e.t<1.6});
 K.at(.95,()=>{const p=K.chest(me).add(K.V(0,.2,K.toward(me)*.7));K.ring(p,0xbfe0ff,1.4,.3,.7);K.impact(.04,.8);for(let i=0;i<5;i++){const s=fxBox(K,.06,.06,.06,0xe8f4ff,.9);const v=K.V((Math.random()-.5)*3,Math.random()*2,K.toward(me)*(1+Math.random()*2));s.position.copy(p);K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);return e.t<.3})}});return 0};

// Kaido's Sake: Kaido pulls the huge sake gourd from his belt, throws his head back and gulps it down (sake splashing
// from the corners of his mouth), wipes his mouth with the back of his arm, and sways happily with a red flush.
function gourd(K){return K.group(K.ball(.2,0xc8752a,0,-.2,0,1),K.ball(.13,0xd8853a,0,.08,0,1),K.cyl(.05,.05,.12,0xb8652a,0,.24,0,6),K.box(.3,.04,.04,0xe9e1c8,0,-.04,0))}
MV.kaido_sake=(K,me)=>{const gd=gourd(K);gd.visible=false;hold(K,me,{aL:-.6,aLz:.2,aLf:-1.2},.4);
 K.at(.3,()=>{gd.visible=true;hold(K,me,{aL:-2.55,aLz:.3,aLf:-.8,lean:-.3,look:.55},.95)});
 const Q=K.T.Quaternion,up=K.V(0,1,0),q0=new Q().setFromEuler(new K.T.Euler(0,me.face,.3));
 K.add(gd,(e)=>{if(!me.b.aLf)return false;const hp=K.hand(me,'aL',-.05);
  // drinking (the owner: the gourd must reach his lips): the spout is pressed to his mouth, gourd tipped up above it
  const k=e.t<.4?0:e.t<1.1?clamp01((e.t-.4)/.15):clamp01(1-(e.t-1.1)/.15);if(k<=0){gd.position.copy(hp);gd.quaternion.copy(q0);return e.t<1.3}
  me.o.updateMatrixWorld(true);const mouth=me.b.head.localToWorld(K.V(0,.05,.2)),tw=K.toward(me),body=mouth.clone().add(K.V(0,.3,tw*.2)),dir=mouth.clone().sub(body).normalize();
  const qd=new Q().setFromUnitVectors(up,dir);gd.position.copy(hp).lerp(mouth.clone().sub(dir.clone().multiplyScalar(.31)),k);gd.quaternion.copy(q0).slerp(qd,k);return e.t<1.3});
 for(let i=0;i<8;i++)K.at(.5+i*.08,()=>{const m=K.head(me).add(K.V((Math.random()-.5)*.3,-.25,K.toward(me)*.3));const d=fxBox(K,.05,.08,.05,0xeef4ff,.75);const v=K.V((Math.random()-.5)*.8,.5,K.toward(me)*.5);d.position.copy(m);K.add(d,(e,dt)=>{v.y-=9.8*dt;d.position.addScaledVector(v,dt);return e.t<.4})});
 K.at(1.25,()=>{hold(K,me,{aL:-1.3,aLz:-.5,aLf:-1.6,look:-.05,lean:.05},.45);const fl=fxBox(K,.32,.08,.06,0xe04a5a,.5);K.add(fl,(e)=>{fl.position.copy(K.head(me)).add(K.V(0,-.18,K.toward(me)*.24));fl.material.opacity=.5*Math.min(1,e.t/.2)*Math.max(0,1-(e.t-1.2)/.4);return e.t<1.6})});
 K.at(1.7,()=>{hold(K,me,{lean:.06},.9);K.add(K.group(),(e)=>{me.pose.twist=Math.sin(e.t*4)*.18;me.pose.lean=.05+Math.sin(e.t*3)*.06;return e.t<.9});const gl=K.glow(.9,0x8aff9a,.001);gl.scale.set(.8,1.4,.8);gl.castShadow=false;K.add(gl,(e)=>{gl.position.copy(K.chest(me));gl.material.opacity=.2*Math.sin(Math.min(1,e.t/.8)*Math.PI);return e.t<.8})});return 0};

// Drunken Dragon Bagua (wiki/tvtropes: drunk, Kaido's moods swing wildly - weeping, laughing, raging - and each mood
// fights differently, unpredictable and relentless): Kaido staggers and weeps (tears streaming), bursts out laughing
// with his shoulders shaking, then flies into a rage and twirls Hassaikai round in a wild, lurching spin that throws up
// a gust; a warm glow shows him recovering.
MV.kd_drunk=(K,me,foe)=>{const o0=me.o;
 hold(K,me,{lean:.25,look:-.3,crouch:.12,aL:-1.5,aLf:-1.9,aLz:.4},.75);K.add(K.group(),(e)=>{me.pose.twist=Math.sin(e.t*3)*.25;me.pose.lLz=-.2+Math.sin(e.t*3)*.15;return e.t<.75});
 for(const sd2 of [-1,1]){const tr=fxBox(K,.05,.35,.04,0x8ac8ff,.7);K.add(tr,(e)=>{tr.position.copy(K.head(me)).add(K.V(sd2*.1,-.2-((e.t*1.5)%.3),K.toward(me)*.3));return e.t<.7})}
 K.at(.75,()=>{hold(K,me,{lean:-.35,look:.5,crouch:.08,aL:.4,aLz:-.9,aLf:-.6},.65);K.add(K.group(),(e)=>{me.pose.crouch=.08+Math.abs(Math.sin(e.t*18))*.05;return e.t<.62})});
 K.at(1.4,()=>{hold(K,me,{cw:-1.57,cz:1.4,crouch:.18,aR:-1.5,aRz:-.3,aRf:-.2,aL:-1.3,aLz:.4,aLf:-.4,lean:.1,look:0,lLz:-.35,lRz:.35},.95);const rf=me.face;
  K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.o.rotation.y=rf+ease(Math.min(1,e.t/.8))*Math.PI*4+Math.sin(e.t*9)*.1;if(e.t>=.8){me.o.rotation.y=rf;return false}if(Math.random()<.6)clubSpark(K,me,0xfff3a0,1);return true});
  for(let i=0;i<3;i++)K.at(.15+i*.25,()=>{K.flatRing(me.pos.clone().setY(.2),0xd8d0ff,2.4+i*.4,.45,.45);K.dust(me.pos,3,.2,0x4a4a60)})});
 K.at(2.35,()=>{const gl=K.glow(.9,0x8aff9a,.001);gl.scale.set(.8,1.4,.8);gl.castShadow=false;K.add(gl,(e)=>{gl.position.copy(K.chest(me));gl.material.opacity=.2*Math.sin(Math.min(1,e.t/.7)*Math.PI);return e.t<.7})});return 0};

// Hybrid Dragon (Luffy's story fight, at half health): Kaido roars with his head thrown back as blue-violet flame
// clouds swirl up around him; scales sweep over his body, and he grows into his Hybrid form (model change).
S3.hooks.kaido_hybrid=(K,me)=>{if(!me||me.fig==='kaido_hybrid')return;hold(K,me,{lean:-.35,look:.6,aL:.3,aR:.3,aLz:-.8,aRz:.8,aLf:-.8,aRf:-.8,crouch:.12},1.4);
 K.lamp(0x8a6aff,(e)=>e.t<1.8&&[K.chest(me),e.t<.6?e.t/.6:Math.max(0,1-(e.t-.6)/1.2)],1.8);
 const cl=K.group();for(let i=0;i<10;i++){const b=K.glow(.35+Math.random()*.2,i%2?0x8a7aff:0x4a5ad8,.55);b.castShadow=false;cl.add(b)}
 K.add(cl,(e)=>{cl.children.forEach((b,i)=>{const a=i/10*Math.PI*2+e.t*3,R=1.2+Math.sin(e.t*2+i)*.2;b.position.copy(me.pos).add(K.V(Math.cos(a)*R,.4+((i*.37+e.t*1.2)%2.6),Math.sin(a)*R));b.scale.setScalar(e.t<1.2?1:Math.max(.01,1-(e.t-1.2)/.4))});return e.t<1.6});
 K.at(.7,()=>{K.setFig(me,'kaido_hybrid');K.impact(.12,2);K.flatRing(me.pos.clone().setY(.18),0xbfb0ff,3.2,.6,.6);K.dust(me.pos,10,.3,0x4a4a60)});
 for(let i=0;i<4;i++)K.at(.3+i*.2,()=>K.ring(K.head(me),0xd8d0ff,1.4+i*.3,.4,.5))};
// a story mechanic can turn him back into the human form at the start of a fight
S3.meta=S3.meta||{};
Object.assign(S3.meta,{thunder_bagua:{d:.6,len:1.5},kd_bagua:{k:'big',d:1.42,len:2.6},boro_breath:{k:'big',d:.9,len:1.7},dragon_scales:{d:0,len:1.6},kaido_sake:{d:0,len:1.9},kd_drunk:{d:0,len:2.4}});
// win pose: Kaido throws his head back in a booming laugh, club hoisted overhead
S3.wins=S3.wins||{};
S3.wins.kaido=(K,me)=>{K.pose(me,{aR:-2.7,aRz:.2,aRf:-.3,cw:-1.2,cz:0,aL:-.4,aLz:.3,aLf:-.5,look:.45,lean:-.12});const o0=me.o,t0=K.now();K.add(K.group(),e=>{if(me.o!==o0)return false;me.b.body&&(me.b.body.position.y+=Math.sin((K.now()-t0)*18)*.012);return e.t<4})};
})();
