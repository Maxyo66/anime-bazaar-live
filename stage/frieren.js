// Frieren on the pixel stage (Frieren: Beyond Journey's End): her figure, the friends who come in for their cards
// (Fern, Stark, Eisen, Heiter, Himmel, Sein, Methode, Übel), and one staged move per card. Every move is its own
// animation, and each was checked against the card's own anime frame.
// Look (anime): an elf, long silver-white hair in twin tails, green eyes, pointed ears, red drop earrings, a white
// capelet and white coat with gold trim and a black belt, black tights, brown boots; a long wooden staff whose head is
// a gold crescent holding a red orb. Her magic is pale blue-white: ornate white magic circles, and Zoltraak is a white
// beam with a pale blue glow. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.nar||!S3.ed)return;const F=S3.figs,MV=S3.moves;
const {side,legs,spike,lerp,clamp01,ease}=S3.fx;
const {swing,trail,flameBody,stroke,embers,spray,spotBy,hold,bolt,enterRun,face,bye,spawn,fxBox}=S3.tj;const {shinobi,faceOn}=S3.nar;const {zap,tcircle,rise,stoneBox,fly,fwd}=S3.ed;
const SKIN=0xf8e2d0,WH=0xf2f0ea,GOLD=0xc8a040,BLK=0x1c1c24,HAIR=0xe8e8ec,HAIRD=0xc8c8d0,EYE=0x3a9a6a,BOOT=0x7a4a2a,WOOD=0x7a5030,
 MAG=0xdff2ff,MAG2=0x9ad0ff,PURP=0xb04aff;
const REST={aR:0,aRz:0,aRf:0,aL:0,aLz:0,aLf:0,twist:0,lean:0,crouch:0,look:0,lL:0,lR:0};
const nf=n=>({o:n.o,b:n.b,pos:n.o.position});
const hairCap=(K,col)=>{const h=K.group();h.add(K.box(.3,.1,.29,col,0,.31,-.01),K.box(.3,.2,.07,col,0,.2,-.135));for(const s of [-1,1])h.add(K.box(.06,.2,.24,col,s*.155,.2,-.01));return h};

// a tapered lock of hair (or a horn) through head-local points: rounded tube segments from radius r0 down to r1, with
// a ball at each joint so the bends read smooth
// (a lock is never thinner than ~.6 stage pixel at the tip, ~.75 at the root: thinner tips flicker in and out as dots)
function strand(K,col,pts,r0,r1,seg=6){r0=Math.max(r0,.026);r1=Math.max(r1,.02);const g=K.group(),P=pts.map(p=>K.V(p[0],p[1],p[2])),n=P.length-1;for(let i=0;i<n;i++){const a=P[i],b=P[i+1],L=a.distanceTo(b),ra=lerp(r0,r1,i/n),rb=lerp(r0,r1,(i+1)/n);
  const m=new K.T.Mesh(new K.T.CylinderGeometry(rb,ra,L,seg),K.M(col));m.castShadow=true;m.position.copy(a).lerp(b,.5);m.quaternion.setFromUnitVectors(K.V(0,1,0),b.clone().sub(a).normalize());g.add(m);
  if(i>0){const j=new K.T.Mesh(new K.T.IcosahedronGeometry(ra*.98,1),K.M(col));j.position.copy(a);g.add(j)}}
 const tip=new K.T.Mesh(new K.T.ConeGeometry(r1,r1*3,seg),K.M(col));const d=P[n].clone().sub(P[n-1]).normalize();tip.quaternion.setFromUnitVectors(K.V(0,1,0),d);tip.position.copy(P[n]).addScaledVector(d,r1*1.4);g.add(tip);return g}
// ---------- Frieren ----------
function frBuild(K){const {g,b}=shinobi(K,{top:WH,pants:BLK,sleeve:WH,cuff:WH,shoe:BOOT,skin:SKIN,hip:.72,legH:.68,neck:.64});
 // white coat with gold trim, black belt, a flared white skirt, the rounded capelet over the shoulders
 b.body.add(K.box(.34,.48,.21,WH,0,.31,0),K.box(.012,.44,.012,GOLD,.0,.31,.112),K.box(.37,.05,.23,BLK,0,.2,0),K.box(.05,.04,.235,GOLD,0,.2,.0));
 {const sk=K.cyl(.19,.25,.24,WH,0,.0,0,10),hm=K.cyl(.255,.255,.025,GOLD,0,-.115,0,10);sk.scale.z=hm.scale.z=.72;b.body.add(sk,hm);
  const cp=K.cyl(.2,.26,.2,WH,0,.56,0,10),ct=K.cyl(.265,.265,.022,GOLD,0,.465,0,10),cl=K.cyl(.11,.13,.08,WH,0,.68,0,10);cp.scale.z=ct.scale.z=.74;cl.scale.z=.85;b.body.add(cp,ct,cl);
  for(const x of [-.06,.06])b.body.add(K.box(.015,.17,.012,GOLD,x,.56,.185))}
 for(const a of [b.aL,b.aR])a.add(K.box(.17,.12,.18,WH,0,-.04,0));for(const a of [b.aLf,b.aRf])a.add(K.box(.15,.03,.16,GOLD,0,-.2,0));
 faceOn(K,b,{skin:SKIN,eye:EYE,brow:0xb8b8c0,mouth:0xb87a6a});
 for(const s of [-1,1]){const e=K.cone(.035,.13,SKIN,s*.16,.17,0,4);e.rotation.z=-s*1.25;b.head.add(e);b.head.add(K.ball(.022,0xd8201a,s*.152,.075,.02,1))}
 // hair (anime: long silver-white hair, a soft centre part with fine pointed bangs, locks framing the face down to
 // the chest, and two long twin tails tied low behind the ears that fall to her thighs): a fitted cap, then every lock
 // a tapered strand, so the outline flows instead of stacking blocks
 b.hair=K.group((()=>{const c=K.ball(.2,HAIR,0,.31,-.005,1);c.scale.set(1,.5,.95);return c})(),(()=>{const c=K.ball(.19,HAIR,0,.21,-.04,1);c.scale.set(1,.78,.86);return c})());
 for(const [x,y,l] of [[-.125,.33,.15],[-.09,.34,.12],[-.05,.345,.1],[.05,.345,.1],[.09,.34,.12],[.125,.33,.15]]){const sx=Math.sign(x);b.hair.add(strand(K,HAIR,[[x,y,.125],[x+sx*.01,y-l*.55,.15],[x+sx*.02,y-l,.148]],.04,.022))}
 for(let i=0;i<5;i++){const x=-.1+i*.05;b.hair.add(strand(K,HAIR,[[x,.3,-.14],[x*1.1,.17,-.17],[x*1.15,.04,-.165]],.05,.03))}
 for(const s of [-1,1]){b.hair.add(strand(K,HAIR,[[s*.015,.36,.12],[s*.045,.33,.145],[s*.07,.29,.15]],.025,.01));
  b.hair.add(strand(K,HAIR,[[s*.14,.31,.09],[s*.158,.17,.12],[s*.155,.02,.11],[s*.145,-.12,.09]],.038,.01));
  b.hair.add(K.box(.045,.05,.045,0x2a2a30,s*.13,.26,-.16));
  b.hair.add(strand(K,HAIR,[[s*.13,.26,-.17],[s*.18,.19,-.21],[s*.205,.04,-.22],[s*.215,-.22,-.21],[s*.2,-.52,-.19],[s*.18,-.8,-.16],[s*.165,-1.0,-.14]],.068,.014,8));
  b.hair.add(strand(K,HAIRD,[[s*.15,.24,-.16],[s*.21,.14,-.19],[s*.24,-.05,-.19],[s*.245,-.35,-.18],[s*.225,-.62,-.16]],.035,.008))}
 b.head.add(b.hair);
 // the staff (anime, Max 12-12 "the way she holds her staff doesn't look right"): about as tall as she is, a dark
 // crimson shaft with gold bands and a gold butt cap, the head a big open gold crescent round a red orb. She grips it
 // a third of the way up in a closed right fist (sword.js builds the fist round the shaft: b.gripR), the forearm
 // brought forward so the staff stands slightly out in front of her, its foot by her right boot and the head up beside
 // her face, leaning a little forward, clear of her face.
 // st = the grip (its rotation.x is what staffAim flips to level it); tl = the resting tilt, eased out while she aims
 const SH=0x6a1a22,st=K.group(),tl=K.group();st.add(tl);
 tl.add(K.cyl(.024,.024,1.52,SH,0,.17,0,6),K.cyl(.034,.03,.07,GOLD,0,-.6,0,6),K.cyl(.032,.032,.035,GOLD,0,-.13,0,6),K.cyl(.032,.032,.035,GOLD,0,.13,0,6),K.cyl(.034,.03,.06,GOLD,0,.88,0,6));
 const hd=K.group();hd.position.y=1.05;
 {const cr=new K.T.Mesh(new K.T.TorusGeometry(.13,.028,5,14,Math.PI*1.45),K.M(GOLD));cr.rotation.z=-Math.PI*.22;hd.add(cr);hd.add(K.ball(.068,0xd8201a,0,.0,0,1));hd.add(K.cyl(.02,.03,.1,GOLD,0,-.13,0,6))}
 tl.add(hd);st.userData.head=hd;st.userData.tilt=tl;st.userData.hilt=.1;st.position.y=-.36;tl.rotation.set(.5,0,-.06);b.aRf.add(st);b.staff=st;b.gripR=st;g.userData.b=b;return {g,b}}
F.frieren={height:1.6,rest:{aR:-.12,aRz:.14,aRf:-.55},build:K=>frBuild(K).g};
// the staff flips forward to point along the arm when she casts, then back upright
function staffAim(K,me,t0,t1){const o0=me.o;K.at(t0,()=>K.add(K.group(),(e)=>{if(me.o!==o0||!me.b.staff)return false;const k=e.t<.12?ease(e.t/.12):e.t>t1-t0?1-ease(clamp01((e.t-(t1-t0))/.15)):1;me.b.staff.rotation.x=k*Math.PI;const tl=me.b.staff.userData.tilt;if(tl){tl.position.y=.34*k;tl.rotation.x=.5*(1-k);tl.rotation.z=-.06*(1-k)}return e.t<t1-t0+.15}))}
const tipOf=(K,f)=>{f.o.updateMatrixWorld(true);return f.b.staff.userData.head.getWorldPosition(K.V())};
// a vertical magic circle standing in the air, facing along dir
function vcircle(K,p,dir,r,col=MAG){const g=K.group(),c=tcircle(K,r,col);c.rotation.x=Math.PI/2;g.add(c);const inner=tcircle(K,r*.55,col);inner.rotation.x=Math.PI/2;g.add(inner);g.position.copy(p);g.lookAt(p.clone().add(dir));g.userData.op=o=>{c.userData.op(o);inner.userData.op(o)};g.userData.spin=t=>{c.rotation.y=t*1.5;inner.rotation.y=-t*2.2};return g}
// a Zoltraak beam from a to b: white core, pale blue sheath, a short life
function beam(K,a,b,r=.09,col=MAG2,life=.28,core=0xffffff){const g=K.group(),L=a.distanceTo(b);const o=new K.T.Mesh(new K.T.CylinderGeometry(r*2.2,r*2.2,L,10),K.BM(col,.45)),c=new K.T.Mesh(new K.T.CylinderGeometry(r,r,L,8),K.BM(core,1));
 [o,c].forEach(m=>{m.castShadow=false;m.rotation.x=Math.PI/2;g.add(m)});g.position.copy(a).lerp(b,.5);g.lookAt(b);
 K.add(g,(e)=>{const k=e.t<.05?e.t/.05:Math.max(0,1-(e.t-.05)/(life-.05));g.scale.set(k,k,1);return e.t<life});return g}
const heal=(K,p,n=10,col=0x8af0aa)=>{for(let i=0;i<n;i++)K.at(i*.06,()=>{const s=fxBox(K,.05,.05,.05,col,.9);s.position.copy(p).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.6,(Math.random()-.5)*.4));K.add(s,(e)=>{s.position.y+=.012;s.material.opacity=.9*(1-e.t/.5);return e.t<.5})})};
const AIM={aR:-1.5,aRz:-.05,aRf:0,aL:-1.3,aLz:.5,aLf:-.4,look:0,twist:.15};

// ---------- friends ----------
function person(K,o){const {g,b}=shinobi(K,{top:o.top,pants:o.pants,sleeve:o.sleeve||o.top,cuff:o.cuff||o.sleeve||o.top,shoe:o.shoe||BLK,skin:o.hand||SKIN,hip:o.hip,legH:o.legH,neck:o.neck});
 b.body.add(K.box(o.bw||.36,.5,.22,o.top,0,.31,0));if(o.robe)b.body.add(K.box(.42,1.0,.05,o.robe,0,.02,-.13),K.box(.05,.95,.26,o.robe,-.2,.05,0),K.box(.05,.95,.26,o.robe,.2,.05,0),K.box(.1,.9,.03,o.robe,-.15,.06,.125),K.box(.1,.9,.03,o.robe,.15,.06,.125));
 faceOn(K,b,{skin:o.skin||SKIN,eye:o.eye||0x3a2a1a,brow:o.brow||0x3a2a1a,mouth:0xa86a5a});b.hair=hairCap(K,o.hair);b.head.add(b.hair);g.userData.b=b;return {g,b}}
F.fern={height:1.62,build:K=>{const P=0x8a3ab8;const {g,b}=person(K,{top:BLK,pants:BLK,robe:BLK,hair:P,eye:0x8a3a6a,brow:P});b.body.add(K.box(.16,.14,.235,0xf4f4f0,0,.56,.0),K.box(.06,.2,.012,0xf4f4f0,0,.48,.118));
 b.hair.add(K.box(.3,.1,.04,P,0,.24,.145),K.box(.32,.75,.07,P,0,-.12,-.16),K.box(.06,.45,.06,P,-.16,.0,.02),K.box(.06,.45,.06,P,.16,.0,.02));
 const st=K.group(K.cyl(.025,.025,1.1,0x3a3a44,0,0,0,6),K.ball(.06,0xe8e8f4,0,.58,0,1));st.position.y=-.36;b.aRf.add(st);b.staff=st;st.userData.head=st.children[1];return g}};
F.stark={height:1.74,build:K=>{const R=0xc8282a;const {g,b}=person(K,{top:R,pants:0x3a3028,sleeve:R,cuff:0x2a2a2a,shoe:0x4a3020,hair:0xd83a2a,eye:0xa83a2a,brow:0xd83a2a});b.body.add(K.box(.37,.08,.23,0x4a3020,0,.08,0),K.box(.14,.12,.235,0xf4f4f0,0,.6,0));
 for(let i=0;i<7;i++)b.hair.add(spike(K,i%2?0xd83a2a:0xb82a1e,[-.12+i*.04,.34,.02,(-.12+i*.04)*2,.7,.3,.16,.05]));
 // Stark's axe (anime: a long two-handed battle axe, the haft nearly as tall as he is, one broad crescent bit): the
 // haft runs from a pommel just above his fist to the head well beyond it; edge on the cutting side
 const ax=K.group(K.box(.065,1.5,.065,WOOD,0,-.55,0),K.box(.08,.06,.08,0x4a4e58,0,.2,0),K.box(.075,.16,.12,0x6a6e78,0,-1.08,.0),K.box(.06,.56,.3,0xb8c0c8,0,-1.08,-.2),K.box(.062,.62,.06,0xe4e8ee,0,-1.08,-.37),K.box(.07,.1,.12,0x6a6e78,0,-1.08,.1));
 for(let i=0;i<3;i++)ax.add(K.box(.07,.03,.07,0x3a2a1a,0,-.1-i*.08,0));b.aRf.add(ax);ax.position.y=-.05;ax.rotation.x=Math.PI;b.axe=ax;return g}};
// Eisen: a dwarf: winged horned helmet, a huge blond beard down to his waist, red cape, a double-bladed axe
F.eisen={height:1.2,build:K=>{const {g,b}=shinobi(K,{top:0x8a6a3a,pants:0x5a4a3a,sleeve:0x8a6a3a,shoe:0x3a2a1a,skin:SKIN,hip:.46,legH:.42,neck:.6});
 b.body.add(K.box(.44,.56,.3,0x8a6a3a,0,.3,0),K.box(.5,.9,.04,0xb8281e,0,.15,-.18),K.box(.3,.62,.06,0xe8c060,0,.2,.17),K.box(.2,.2,.07,0xe8c060,0,-.1,.17));
 b.head.add(K.box(.3,.27,.27,SKIN,0,.14,0),K.box(.32,.14,.3,0xc8c8d0,0,.3,0),K.box(.3,.12,.06,0xe8c060,0,.08,.15));for(const s of [-1,1]){b.head.add(spike(K,0xf0f0e8,[s*.16,.32,0,s,.9,0,.2,.05]))}
 for(const x of [-.065,.065])b.head.add(K.box(.04,.03,.02,0x2a2a2a,x,.2,.137));g.scale.setScalar(1.0);
 // Eisen's axe (anime: a great double-bitted war axe, haft about as long as he is tall): long haft, two broad bits
 const ax=K.group(K.box(.065,1.2,.065,WOOD,0,-.42,0),K.box(.08,.06,.08,0x4a4e58,0,.2,0),K.box(.09,.2,.12,0x6a6e78,0,-.88,0));for(const s of [-1,1]){ax.add(K.box(.055,.5,.28,0xd8dce4,0,-.88,s*.2),K.box(.058,.56,.05,0xf0f2f6,0,-.88,s*.35))}
 b.aRf.add(ax);ax.position.y=-.05;ax.rotation.x=Math.PI;b.axe=ax;g.userData.b=b;return g}};
F.heiter={height:1.8,build:K=>{const {g,b}=person(K,{top:BLK,pants:BLK,robe:BLK,hair:0xd8c890,eye:0x4a6a8a,brow:0xb8a870});for(const x of [-.06,.06])b.body.add(K.box(.025,.9,.012,GOLD,x,.05,.138));
 const gl=K.group(K.cyl(.04,.03,.1,0xd8e8f0,0,0,0,8),K.cyl(.035,.035,.04,0x8a1a3a,0,.02,0,8),K.cyl(.01,.01,.09,0xd8e8f0,0,-.09,0,6));gl.position.set(0,-.42,.06);b.aLf.add(gl);b.glass=gl;return g}};
F.sein={height:1.8,build:K=>{const {g,b}=person(K,{top:0xf2f0ea,pants:BLK,robe:0xf2f0ea,hair:0x7a5030,eye:0x3a8a5a,brow:0x6a4020});b.body.add(K.box(.2,.12,.25,0xf2f0ea,0,.62,0),K.box(.2,.03,.25,GOLD,0,.57,0));b.hair.add(K.box(.07,.16,.06,0x7a5030,0,.1,-.18),K.box(.06,.14,.04,0x7a5030,-.09,.2,.145),K.box(.06,.14,.04,0x7a5030,.09,.2,.145));b.head.add(K.box(.12,.04,.02,0x6a4020,0,.05,.137));return g}};
F.methode={height:1.82,build:K=>{const {g,b}=person(K,{top:0x2a2a4a,pants:0x2a2a4a,robe:0x2a2a4a,hair:0xe8c88a,eye:0x6a6a9a,brow:0xc8a870});b.hair.add(K.box(.32,.6,.07,0xe8c88a,0,-.08,-.16));return g}};
F.ubel={height:1.66,build:K=>{const GH=0x3a6a3a;const {g,b}=person(K,{top:BLK,pants:BLK,sleeve:SKIN,hair:GH,eye:0x8a4ab0,brow:GH,shoe:BLK});b.body.add(K.box(.4,.18,.26,BLK,0,.02,0),K.box(.38,.06,.24,0x6a5a3a,0,.12,0));
 b.hair.add(K.box(.09,.5,.08,GH,-.14,-.05,-.1),K.box(.1,.12,.04,GH,-.06,.24,.145),K.box(.1,.12,.04,GH,.07,.24,.145));return g}};
// Himmel as the memory: a hero in white cape and blue, blue-silver hair, the replica sword
F.himmel={height:1.78,build:K=>{const {g,b}=person(K,{top:0x2a4a8a,pants:0xf2f0ea,sleeve:0x2a4a8a,hair:0xb8d0f0,eye:0x3a6ab0,brow:0x9ab0d8,shoe:0x5a4a3a});
 b.body.add(K.box(.44,1.0,.04,0xf4f2ec,0,.05,-.15),K.box(.36,.1,.26,0xf4f2ec,0,.62,0),K.box(.04,.4,.012,GOLD,0,.32,.117));
 const sw=K.group(K.box(.06,.9,.03,0xdfe4ec,0,-.48,0),K.box(.22,.05,.07,GOLD,0,-.02,0),K.box(.045,.16,.045,0x3a2a1a,0,.08,0));sw.position.y=-.3;sw.rotation.x=-1.2;sw.userData.edge=K.V(1,0,0);b.aRf.add(sw);b.sword=sw;sw.visible=false;return g}};
// a memory shown in pale ghostly light
function ghostly(K,n,col=0xbfe0ff,op=.6){n.o.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.transparent=true;m.material.opacity=op;m.material.color.lerp(new K.T.Color(col),.35);m.material.depthWrite=false;m.castShadow=false}})}

// swing an axe from its upright carry (head up beside the fist) into line with the arm for a blow, or back
function axeTo(K,n,to,d=.12){const ax=n.b.axe;if(!ax)return;const a=ax.rotation.x;K.add(K.group(),(e)=>{ax.rotation.x=lerp(a,to,ease(clamp01(e.t/d)));return e.t<d})}
// ---------- moves ----------
// Zoltraak (anime: Frieren levels her staff, a great ornate white magic circle opens in front of the head, and a white
// beam with a pale blue glow fires through it): she aims, the circle blooms and spins, the beam fires and strikes
MV.zoltraak=(K,me,foe)=>{S3.tj.body(K,me,[[.18,{lean:-.06,twist:.25,crouch:.06,lL:.15,lR:-.1}],[.3,{lean:.12,twist:-.2,crouch:.1,lL:-.25,lR:.2}],[.75,{lean:.08,twist:-.15,crouch:.06,lL:-.2,lR:.15}],[1.05,{}]]);const o0=me.o;swing(K,me,[[0,{aR:-1.2,aRf:-.4,aL:-.5,look:0}],[.2,AIM],[.75,AIM],[.95,REST]],{hold:.05,rate:20});staffAim(K,me,.05,.75);
 let vc;K.at(.22,()=>{if(me.o!==o0)return;const t=tipOf(K,me),d=K.chest(foe).sub(t).normalize();vc=vcircle(K,t.addScaledVector(d,.3),d,.6);K.add(vc,(e)=>{vc.userData.spin(e.t);const s=e.t<.12?e.t/.12:1;vc.scale.setScalar(.2+s*.8);vc.userData.op(.9*(e.t>.5?Math.max(0,1-(e.t-.5)/.2):1));return e.t<.7})});
 K.at(.45,()=>{if(me.o!==o0)return;const a=tipOf(K,me);beam(K,a,K.chest(foe),.06,MAG2,.3)});
 K.at(.47,()=>{K.impact(.06,1.4);K.knock(foe,.4,0);K.ring(K.chest(foe),MAG,.9,.2,.6);spray(K,K.chest(foe),0xffffff,1)});
 K.lamp(MAG2,(e)=>e.t<1.0&&[K.chest(me).lerp(K.chest(foe),.5),e.t<.45?0:Math.max(0,.6-(e.t-.45)*2)],.8);return .47};
// Ordinary Offensive Magic (anime: the mass-produced Zoltraak; against Aura's army Frieren fires a storm of beams from a
// ring of circles round her): she raises her staff and a ring of white circles opens in the air round and behind her;
// two volleys of beams rake the enemy
MV.grand_zoltraak=(K,me,foe)=>{S3.tj.body(K,me,[[.5,{lean:-.12,twist:.2,crouch:.12,lL:.2,lR:-.15}],[1.15,{lean:-.15,twist:.25,crouch:.16,lL:.22,lR:-.16}],[1.3,{lean:.2,twist:-.25,crouch:.14,lL:-.35,lR:.28}],[1.75,{}]]);const o0=me.o,f=fwd(K,me);swing(K,me,[[0,{aR:-2.3,aRf:-.2,aL:-.6,aLz:-.5,look:.15}],[1.2,{aR:-2.3,aRf:-.2,aL:-.6,aLz:-.5,look:.15}],[1.4,REST]],{hold:.05,rate:16});
 const cs=[];K.at(.2,()=>{if(me.o!==o0)return;for(let i=0;i<6;i++){const a=(i/5-.5)*2.4,p=me.pos.clone().add(K.V(0,1.4+Math.cos(a*1.3)*.6,0)).addScaledVector(K.V(f.z,0,-f.x),Math.sin(a)*1.3).addScaledVector(f,-.2);
  const d=K.chest(foe).sub(p).normalize();const c=vcircle(K,p,d,.24);cs.push(c);K.at(i*.04,()=>K.add(c,(e)=>{c.userData.spin(e.t);c.scale.setScalar(Math.min(1,e.t/.12));c.userData.op(.9*(e.t>.95?Math.max(0,1-(e.t-.95)/.2):1));return e.t<1.15}))}});
 for(const [v,t0] of [[0,.55],[1,.85]])cs.length,K.at(t0,()=>{cs.forEach((c,i)=>K.at(i*.03,()=>{if(!c.parent)return;const a=c.position.clone(),b=K.chest(foe).add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.4,0));beam(K,a,b,.045,MAG2,.2)}))});
 K.at(.62,()=>{K.impact(.06,1.4);K.knock(foe,.3,0);K.ring(K.chest(foe),MAG,1,.2,.6)});K.at(.92,()=>{K.impact(.08,1.7);K.knock(foe,.6,.1);K.ring(K.chest(foe),MAG,1.2,.25,.6)});
 K.lamp(MAG2,(e)=>e.t<1.4&&[K.chest(me).lerp(K.chest(foe),.5),e.t<.55?0:e.t<1.05?.7:Math.max(0,.7-(e.t-1.05)*2)],.9);return .62};
// Barrier-Breaking Zoltraak (anime: a vast dome barrier, banded in rainbow light, pierced from above by a single beam):
// a great banded dome closes over the enemy; Frieren points her staff skyward, a circle opens high above, and one
// focused beam drives straight down through the dome, which cracks and bursts apart
MV.barrier_break=(K,me,foe)=>{S3.tj.body(K,me,[[.4,{lean:-.15,crouch:.04,lL:.12,lR:-.08}],[1.05,{lean:-.2,crouch:.08,lL:.16,lR:-.1}],[1.2,{lean:.18,crouch:.16,lL:-.25,lR:.2}],[1.6,{}]]);const o0=me.o,T=K.T;swing(K,me,[[0,{aR:-2.9,aRf:-.1,aL:-.5,look:.3}],[1.1,{aR:-2.9,aRf:-.1,look:.3}],[1.3,REST]],{hold:.05,rate:16});
 const dome=K.group();const bands=[0x8ad8a0,0xe8e0a0,0xd88ab0,0x8ab8e8,0xd8f0ff];for(let i=0;i<5;i++){const m=new T.Mesh(new T.SphereGeometry(1.3,20,10,0,Math.PI*2,i/5*Math.PI/2,Math.PI/10),K.BM(bands[i],.4));m.material.side=T.DoubleSide;m.material.depthWrite=false;m.castShadow=false;dome.add(m)}
 K.at(.05,()=>K.add(dome,(e)=>{dome.position.copy(foe.pos);const s=e.t<.25?ease(e.t/.25):1;dome.scale.setScalar(s);if(e.t>=.95){dome.parent&&dome.parent.remove(dome);return false}return true}));
 const top=()=>foe.pos.clone().add(K.V(0,4.2,0));let vc;K.at(.45,()=>{vc=vcircle(K,top(),K.V(0,-1,0),.55);K.add(vc,(e)=>{vc.userData.spin(e.t);vc.scale.setScalar(Math.min(1,e.t/.15));vc.userData.op(.9*(e.t>.6?Math.max(0,1-(e.t-.6)/.2):1));return e.t<.8});
  const a=tipOf(K,me);beam(K,a,top(),.03,MAG2,.2)});
 K.at(.8,()=>{beam(K,top(),foe.pos.clone().add(K.V(0,.1,0)),.11,MAG2,.45)});
 K.at(.95,()=>{const c=foe.pos.clone().add(K.V(0,.7,0));for(let i=0;i<26;i++){const a=Math.random()*Math.PI*2,u=Math.random()*Math.PI/2,d=K.V(Math.cos(a)*Math.cos(u),Math.sin(u),Math.sin(a)*Math.cos(u));const s=fxBox(K,.16,.16,.02,bands[i%5],.7);s.position.copy(foe.pos).addScaledVector(d,1.3);s.lookAt(foe.pos);const v=d.clone().multiplyScalar(2+Math.random()*2);
   K.add(s,(e,dt)=>{v.y-=4*dt;s.position.addScaledVector(v,dt);s.rotation.z+=.2;s.material.opacity=.7*(1-e.t/.6);return e.t<.6})}
  K.impact(.16,2.6);K.knock(foe,.6,-.2);K.ring(c,MAG,1.6,.3,.6);K.flatRing(foe.pos.clone().setY(.1),MAG,1.8,.35,.6);K.dust(foe.pos,10,.35,0xb8c8b0,1.2)});
 K.lamp(MAG2,(e)=>e.t<1.5&&[foe.pos.clone().add(K.V(0,1.5,0)),e.t<.8?0:Math.max(0,1.1-(e.t-.8)*1.6)],1.3);return .95};
// Defensive Magic (anime: a clear bubble of pale blue light closes round Frieren and those she protects): a sphere of
// light grows round her from the staff, its surface rippling, and holds, then fades
MV.def_magic=(K,me)=>{S3.tj.body(K,me,[[.15,{crouch:.14,lean:.1,lL:-.15,lR:.15}],[1.1,{crouch:.14,lean:.1,lL:-.15,lR:.15}],[1.4,{}]]);const o0=me.o,T=K.T;swing(K,me,[[0,{aR:-1.0,aRf:-.6,aL:-.8,aLz:.4,aLf:-.5}],[1.1,{aR:-1.0,aRf:-.6,aL:-.8,aLz:.4}],[1.3,REST]],{hold:.05,rate:16});
 const sh=K.group();const s1=new T.Mesh(new T.SphereGeometry(1,18,12),K.BM(0x9ad0ff,.22));s1.material.depthWrite=false;s1.castShadow=false;const s2=new T.Mesh(new T.SphereGeometry(1.01,18,12),K.BM(0xdff2ff,.35));s2.material.wireframe=true;s2.castShadow=false;sh.add(s1,s2);
 K.at(.15,()=>K.add(sh,(e)=>{if(me.o!==o0)return false;sh.position.copy(me.pos).add(K.V(0,.7,0));const s=e.t<.25?ease(e.t/.25):1;sh.scale.set(s*.95,s*1.0,s*.95);s2.rotation.y=e.t*.6;const f=e.t>1.0?Math.max(0,1-(e.t-1.0)/.3):1;s1.material.opacity=.22*f*(1+Math.sin(e.t*6)*.15);s2.material.opacity=.35*f;return e.t<1.3}));
 K.at(.4,()=>K.flatRing(me.pos.clone().setY(.1),MAG2,1.1,.3,.5));return 0};
// Judradjim (anime: the destructive lightning spell; at the exam Frieren loosed wild purple lightning that tore the
// cavern apart): she lifts her staff and purple lightning lashes out all round her, then three great bolts arc down
// into the enemy, ripping up the ground
MV.judradjim=(K,me,foe)=>{S3.tj.body(K,me,[[.3,{lean:-.15,crouch:.08,lL:.12,lR:-.1}],[.9,{lean:-.18,crouch:.1,lL:.12,lR:-.1}],[1.05,{lean:.15,twist:-.2,lL:-.25,lR:.2}],[1.3,{lean:.1,lL:-.2,lR:.16}],[1.6,{}]],{own:true});const o0=me.o;swing(K,me,[[0,{aR:-2.6,aRf:-.2,aL:-.6,aLz:-.6,look:.15}],[.9,{aR:-2.6,aRf:-.2}],[1.0,AIM],[1.3,AIM],[1.5,REST]],{hold:.05,rate:20});
 for(let i=0;i<9;i++)K.at(.15+i*.07,()=>{if(me.o!==o0)return;const a=tipOf(K,me),b=a.clone().add(K.V((Math.random()-.5)*3,(Math.random()-.4)*2,(Math.random()-.5)*3));const g=bolt(K,a,b,PURP,6,.09);K.add(g,(e)=>{g.visible=Math.sin(e.t*70)>-.3;return e.t<.12})});
 for(let i=0;i<3;i++)K.at(.85+i*.13,()=>{if(me.o!==o0)return;const a=tipOf(K,me).add(K.V(0,.6,0)),b=K.chest(foe).add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.4,0));const g=bolt(K,a,b,0xd08aff,9,.15);K.add(g,(e)=>{g.visible=Math.sin(e.t*60)>-.2;return e.t<.16});
  K.impact(.07,1.6);K.knock(foe,.35,.1);K.ring(K.chest(foe),PURP,.9,.2,.6);for(let j=0;j<3;j++){const r=K.box(.14,.1,.12,0x7a7068);r.castShadow=false;r.position.copy(foe.pos).add(K.V((Math.random()-.5)*.6,.1,(Math.random()-.5)*.6));const v=K.V((Math.random()-.5)*2,2.5+Math.random()*2,(Math.random()-.5)*2);K.add(r,(e,dt)=>{v.y-=9.8*dt;r.position.addScaledVector(v,dt);r.rotation.x+=dt*5;return e.t<.8&&r.position.y>-.1})}});
 K.lamp(PURP,(e)=>e.t<1.6&&[K.chest(me).lerp(K.chest(foe),.4),e.t<.15?0:e.t<1.2?.9:Math.max(0,.9-(e.t-1.2)*2.2)],1.1);return .85};
// Vollzanbel (anime: Hellfire Summoning; in the exam Frieren and her clone loose it at each other: a gigantic stream of
// black and crimson flame pours out of the staff and swallows everything in front of her): she braces, levels the
// staff two-handed and a torrent of hellfire roars out of the orb, black smoke-flame wrapped round a deep red body round
// a hot core, swelling as it goes until it is far bigger than the enemy, then rolls on past and burns down to embers
MV.vollzanbel=(K,me,foe)=>{const o0=me.o;swing(K,me,[[0,{aR:-1.2,aRf:-.4,crouch:.1}],[.25,{aR:-1.45,aRz:-.05,aRf:0,aL:-1.35,aLz:.45,aLf:-.35,look:-.05,lean:.15,crouch:.2,twist:.15}],[1.35,{aR:-1.45,aRf:0,aL:-1.35,aLz:.45,lean:.15,crouch:.2}],[1.55,REST]],{hold:.05,rate:18});staffAim(K,me,.15,1.35);
 const T=K.T,geo=new T.IcosahedronGeometry(1,1),cg=new T.ConeGeometry(1,1,5);cg.translate(0,.5,0);
 // black outer skin, deep crimson, red, a hot orange-red core
 const LAY=[[1,0x120406,.45],[.82,0x4a0608,.6],[.62,0xa00c10,.88],[.38,0xe8301a,.95]];
 // the two inner layers are OPAQUE and share one material each: only the outer smoke skins blend, so a whole stream of
 // billows is a few dozen translucent layers instead of ~100 big overlapping ones (the fill-rate cost behind the frame drop)
 const SOLID=[new T.MeshBasicMaterial({color:0xa00c10}),new T.MeshBasicMaterial({color:0xe8301a})];
 const billow=(org,dir,S=1)=>{const g=K.group(),ms=[];for(const [k,c,o] of LAY){const m=new T.Mesh(geo,k<.7?SOLID[k<.5?1:0]:K.BM(c,o));m.castShadow=false;if(k>=.7)m.material.depthWrite=false;m.scale.set(k*(.8+Math.random()*.4),k*(.8+Math.random()*.4),k*(.8+Math.random()*.4));m.rotation.set(Math.random()*3,Math.random()*3,0);if(k<1)m.position.set((Math.random()-.5)*.3,(Math.random()-.5)*.3,(Math.random()-.5)*.3);g.add(m);ms.push(m)}
  for(let i=0;i<1;i++){const t=new T.Mesh(cg,K.BM(i?0x2a0606:0x8a0a0a,.85));t.castShadow=false;t.position.set((Math.random()-.5)*.8,.5,(Math.random()-.5)*.8);t.rotation.z=(Math.random()-.5)*.6;g.add(t);ms.push(t)}
  g.position.copy(org);g.scale.setScalar(.05);const v=dir.clone().multiplyScalar(9+Math.random()*1.5);v.x+=(Math.random()-.5)*1.2;v.y+=(Math.random()-.3)*1.2;const ph=Math.random()*6,len=1.0;
  K.add(g,(e,dt)=>{g.position.addScaledVector(v,dt);v.multiplyScalar(Math.pow(.42,dt));if(g.position.y<.9)g.position.y+=dt*1.2;
   const k=Math.min(1,e.t/len),r=(.2+k*1.9)*S;g.scale.set(r*(1+Math.sin(e.t*19+ph)*.08),r*(.9+Math.sin(e.t*23+ph)*.1),r*(1+Math.cos(e.t*17+ph)*.08));g.rotation.y+=dt*2.5;
   ms.slice(4).forEach((t,i)=>{t.scale.set(.2,.5+Math.abs(Math.sin(e.t*13+i*2+ph))*.6,.2)});
   const f=e.t>len-.35?Math.max(0,(len-e.t)/.35):1;ms[0].material.opacity=.45*f;ms[1].material.opacity=.6*f;const cs=Math.max(.01,f*f);for(const q of [ms[2],ms[3]]){if(!q.userData.s0)q.userData.s0=q.scale.clone();q.scale.copy(q.userData.s0).multiplyScalar(cs)}ms.slice(4).forEach(t=>t.material.opacity=.85*f*f);
   if(e.t>.35&&Math.random()<dt*1.5){const sm=new T.Mesh(geo,K.BM(0x1a0a0a,.55));sm.castShadow=false;sm.material.depthWrite=false;sm.position.copy(g.position).add(K.V(0,r*.8,0));sm.scale.setScalar(r*.45);K.add(sm,(e2,dt2)=>{sm.position.y+=dt2*1.5;sm.scale.multiplyScalar(1+dt2*.9);sm.material.opacity=.55*(1-e2.t/1.0);return e2.t<1.0})}
   return e.t<len})};
 // emission is timed (one billow pair every 45 ms), not per frame, so the stream costs the same at any frame rate or fight
 // speed (it used to spawn every update step: ~500 translucent meshes at once at 4x, a visible frame drop)
 K.at(.35,()=>{if(me.o!==o0)return;let nx=0,ne=0;K.add(K.group(),(e)=>{if(me.o!==o0)return false;const a=tipOf(K,me),d=K.chest(foe).sub(a);d.y=0;d.normalize();a.addScaledVector(d,.2);
   while(e.t<.85&&e.t>=nx){nx+=.06;billow(a,d.clone().add(K.V(0,-.04,0)),1.3);if(Math.random()<.3)billow(a,d.clone().add(K.V(0,.02,0)),1.3)}while(e.t>=ne){ne+=.06;embers(K,a.clone().addScaledVector(d,1+Math.random()*3.5).add(K.V(0,Math.random()*1.5,0)),1)}return e.t<.9})});
 for(let i=0;i<4;i++)K.at(.62+i*.16,()=>{K.impact(i===3?.14:.05,i===3?2.4:1.2);K.knock(foe,i===3?.9:.2,i===3?.3:0)});
 K.at(1.15,()=>{K.scorch(foe.pos,1.4,0x1a0808,.6,8);K.flatRing(foe.pos.clone().setY(.1),0x8a0a0a,1.8,.3,.6)});
 K.lamp(0xc8140c,(e)=>e.t<1.9&&[K.chest(me).lerp(K.chest(foe),.6),e.t<.35?0:e.t<.55?(e.t-.35)*5:e.t<1.3?1.0:Math.max(0,1.0-(e.t-1.3)*1.8)],1.3);return .62};
// Sorganeil (anime: the paralysis spell; golden rings of light wrap the target, which can't move while Frieren looks
// at it): she fixes the enemy with her eyes and points her staff; three golden rings spin up round it at angles and lock
// it rigid in place, then break
MV.sorganeil=(K,me,foe)=>{S3.tj.body(K,me,[[.25,{lean:.08,twist:-.15,crouch:.05,lL:-.18,lR:.12}],[1.3,{lean:.1,twist:-.18,crouch:.06,lL:-.2,lR:.14}],[1.6,{}]]);const o0=me.o,T=K.T;swing(K,me,[[0,{aR:-1.2,aRf:-.4,look:.05}],[.25,AIM],[1.3,AIM],[1.5,REST]],{hold:.05,rate:18});staffAim(K,me,.1,1.3);
 const rs=[];for(let i=0;i<3;i++){const r=new T.Mesh(new T.TorusGeometry(.62,.03,4,28),K.BM(0xffe070,.95));r.castShadow=false;rs.push(r)}
 K.at(.35,()=>{if(me.o!==o0)return;beam(K,tipOf(K,me),K.chest(foe),.015,0xffe070,.15,0xfff4c0)});
 K.at(.42,()=>{rs.forEach((r,i)=>K.add(r,(e)=>{r.position.copy(K.chest(foe));r.rotation.set(Math.PI/2+(i-1)*.35+Math.sin(e.t*2+i)*.08,0,e.t*(i%2?1:-1)*1.2);r.position.y+=(i-1)*.32;const s=e.t<.18?1.8-ease(e.t/.18)*.8:1;r.scale.setScalar(s);r.material.opacity=.95*(e.t>1.0?Math.max(0,1-(e.t-1.0)/.15):1);return e.t<1.15}));
  K.pose(foe,{aR:.15,aL:.15,aRz:.2,aLz:-.2,lean:-.05,crouch:.05},1.05);K.impact(.05,1);K.add(K.group(),(e)=>{foe.vel.set(0,0,0);foe.o.rotation.z=Math.sin(e.t*40)*.01;if(e.t>=1.05)foe.o.rotation.z=0;return e.t<1.05})});
 K.lamp(0xffe070,(e)=>e.t<1.6&&[K.chest(foe),e.t<.42?0:e.t<1.35?.6:Math.max(0,.6-(e.t-1.35)*3)],.8);return .42};
// Flower Field Spell (anime: the magic to make flowers bloom, Himmel's favourite; blue moon-weed fills a field): she
// kneels and touches the staff to the ground, and a field of little blue flowers ripples out round her, petals lifting
MV.flowers=(K,me)=>{const o0=me.o;swing(K,me,[[0,{crouch:.45,lean:.35,aR:-.9,aRz:-.55,aRf:-.2,aL:-.4,look:-.2}],[1.2,{crouch:.45,lean:.35,aR:-.9,aRz:-.55}],[1.4,REST]],{hold:.05,rate:14});
 const fl=K.group();const P=[0x7aa8ff,0x9ab8ff,0xa8c8ff,0xe8f0ff,0x6a98f0];const N=60,items=[];for(let i=0;i<N;i++){const a=Math.random()*Math.PI*2,r=.25+Math.sqrt(Math.random())*1.5;const g=K.group(K.box(.02,.14,.02,0x4a8a3a,0,.07,0),K.box(.08,.04,.08,P[i%5],0,.15,0),K.box(.035,.045,.035,0xf8f0a0,0,.17,0));g.position.set(Math.cos(a)*r,.05,Math.sin(a)*r);g.rotation.y=Math.random()*3;g.scale.setScalar(.01);fl.add(g);items.push([g,r])}
 K.at(.3,()=>K.add(fl,(e)=>{fl.position.copy(me.pos).setY(0);for(const [g,r] of items){const k=clamp01((e.t-r*.35)/.25);const f=e.t>1.6?Math.max(.01,1-(e.t-1.6)/.4):1;g.scale.setScalar(Math.max(.01,ease(k)*1.2*f));g.rotation.z=Math.sin(e.t*3+r*4)*.15}return e.t<2.0}));
 for(let i=0;i<14;i++)K.at(.5+i*.06,()=>{const p=me.pos.clone().add(K.V((Math.random()-.5)*2.4,.2,(Math.random()-.5)*2.4));const s=fxBox(K,.05,.012,.05,P[i%5],.95);s.position.copy(p);K.add(s,(e)=>{s.position.y+=.012;s.position.x+=Math.sin(e.t*4+i)*.006;s.rotation.y+=.1;s.material.opacity=.95*(1-e.t/.9);return e.t<.9})});
 K.at(.6,()=>heal(K,K.chest(me),10));return 0};
// Mimic (anime: Frieren can never resist a treasure chest, and the mimic always gets her: she ends up stuck in it head
// first, legs kicking): a red treasure chest appears; she kneels and peers in, it snaps shut over her top half, her legs
// kick; then a blast of magic bursts it off her and the mimic, all teeth, flies into the enemy
MV.mimic=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+1.9;const cp=me.pos.clone().addScaledVector(f,.78).setY(0);
 const ch=K.group(),lid=K.group(),R=0xa82a1e;ch.add(K.box(.7,.4,.5,R,0,.2,0),K.box(.72,.05,.52,GOLD,0,.05,0),K.box(.72,.05,.52,GOLD,0,.38,0),K.box(.06,.4,.52,GOLD,-.33,.2,0),K.box(.06,.4,.52,GOLD,.33,.2,0));
 lid.add(K.box(.7,.2,.5,R,0,.1,-.25),K.box(.72,.04,.52,GOLD,0,.2,-.25));for(let i=0;i<6;i++){const t=K.cone(.035,.1,0xf4f0e0,-.25+i*.1,-.02,-.02,4);t.rotation.x=Math.PI;lid.add(t);const t2=K.cone(.035,.1,0xf4f0e0,-.25+i*.1+.05,.42,.24,4);ch.add(t2)}
 lid.position.set(0,.4,.25);ch.add(lid);ch.position.copy(cp);ch.rotation.y=Math.atan2(-f.x,-f.z);
 // the chest sits open before her; as she peers in it leaps up and swallows her to the knees, lid snapping shut, and
 // wobbles while her legs kick underneath
 K.at(.05,()=>{K.add(ch,(e)=>{if(me.o!==o0)return false;const s=Math.min(1,e.t/.15)*1.3;const j=clamp01((e.t-.5)/.12);
   ch.position.copy(cp).lerp(me.pos,ease(j));ch.position.y=Math.sin(j*Math.PI)*.5+j*.42;ch.scale.set(s,s*(1+j*.55),s);
   lid.rotation.x=e.t<.5?-ease(clamp01((e.t-.15)/.2))*1.3:-1.3+ease(j)*1.3+(e.t>.62?Math.sin(e.t*30)*.05:0);
   ch.rotation.z=e.t>.62?Math.sin(e.t*22)*.06:0;return e.t<1.15})});
 swing(K,me,[[0,{}],[.3,{crouch:.3,lean:.3,look:-.2}],[.5,{crouch:.35,lean:.6,aR:-.8,aL:-.8,look:-.4}],[.6,{crouch:0,lean:0,aR:-.2,aL:-.2,aRz:-.3,aLz:.3,look:0}],[1.1,{aR:-.2,aL:-.2,aRz:-.3,aLz:.3}],[1.2,{crouch:.1,lean:-.2,aR:-1.4,aL:-1.4,aRf:-.3}],[1.45,REST]],{hold:.05,rate:24});
 K.at(.58,()=>K.add(K.group(),(e)=>{if(me.o!==o0){return false}me.b.head.visible=e.t>=.57;return e.t<.57}));
 K.at(.62,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.pose.lL=Math.sin(e.t*20)*.6-.3;me.pose.lR=-Math.sin(e.t*20)*.6-.3;if(e.t>=.5){me.pose.lL=me.pose.lR=0;return false}return true}));
 K.at(1.15,()=>{const p=me.pos.clone().add(K.V(0,.9,0));K.ring(p,MAG,.9,.2,.6);zap(K,p,.5,4,MAG2);const m=ch.clone(true);m.position.copy(p);m.scale.setScalar(1.3);fly(K,m,p,K.chest(foe),.25,.8,()=>{m.parent&&m.parent.remove(m)});K.add(K.group(),(e)=>{m.rotation.x+=.4;return e.t<.25})});
 K.at(1.4,()=>{K.impact(.1,1.8);K.knock(foe,.8,.3);K.ring(K.chest(foe),0xffffff,1.1,.25,.6);for(let i=0;i<8;i++){const s=K.box(.12,.08,.06,i%2?0xa82a1e:GOLD);s.castShadow=false;s.position.copy(K.chest(foe));const v=K.V((Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4);K.add(s,(e,dt)=>{v.y-=9.8*dt;s.position.addScaledVector(v,dt);s.rotation.x+=.3;return e.t<.8&&s.position.y>-.1})}});return 1.4};
// Unleashed Mana (anime: before Aura's scale Frieren lifts the limit she has held for a thousand years; her mana
// erupts round her as one vast pale-blue aura, a towering wall of light whose edges stream upward like wind-blown
// flame, so huge it fills the sky over the battlefield): she lowers her staff and opens her eyes; the aura bursts up
// round her in one continuous shape, its edge rippling and streaming upward, wisps of light racing up through it, and
// its weight presses the enemy down
MV.mana_suppress=(K,me,foe)=>{S3.tj.body(K,me,[[.3,{crouch:.06,lean:-.05}],[1.6,{crouch:.06,lean:-.05}],[1.85,{}]]);const o0=me.o,T=K.T;swing(K,me,[[0,{look:-.15,aR:-.3,aL:-.2}],[.3,{look:.1,aR:-.4,aL:-.4,aLz:-.4,aRz:.3}],[1.6,{look:.1}],[1.8,REST]],{hold:.05,rate:10});
 // one aura shell: a lathe outline wide at the base, tapering into a tall flickering crown; vertices ripple upward
 const shell=(R,H,col,op)=>{const pts=[];for(let i=0;i<=14;i++){const t=i/14;pts.push(new T.Vector2(Math.max(.02,R*Math.pow(Math.sin(Math.PI*Math.min(1,t*1.15+.08)),.7)*(1-t*.55)),t*H))}
  const geo=new T.LatheGeometry(pts,24),m=new T.Mesh(geo,K.BM(col,op));m.material.side=T.DoubleSide;m.material.depthWrite=false;m.castShadow=false;const base=geo.attributes.position.array.slice();m.userData.base=base;return m};
 const ripple=(m,t,amp)=>{const p=m.geometry.attributes.position,a=p.array,b=m.userData.base;for(let i=0;i<a.length;i+=3){const x=b[i],y=b[i+1],z=b[i+2],ang=Math.atan2(z,x),w=1+amp*(Math.sin(ang*5+t*7-y*2)*.5+Math.sin(ang*3-t*5+y*3)*.5)*Math.min(1,y*.6);a[i]=x*w;a[i+2]=z*w;a[i+1]=y*(1+amp*.25*Math.sin(ang*4+t*9))}p.needsUpdate=true};
 const g=K.group(),o1=shell(1.5,5.2,0x8ac0f0,.2),o2=shell(1.05,4.2,0xbfe0ff,.26),o3=shell(.55,3.0,0xf4fbff,.4);g.add(o1,o2,o3);g.position.copy(me.pos);g.scale.setScalar(.01);
 K.at(.3,()=>K.add(g,(e)=>{if(me.o!==o0)return false;g.position.copy(me.pos);const k=e.t<.35?ease(e.t/.35):1,f=e.t>1.3?Math.max(0,1-(e.t-1.3)/.4):1;g.scale.set(k,k*(1+Math.sin(e.t*3)*.03),k);
  ripple(o1,e.t,.18);ripple(o2,e.t+1,.14);if(e.t%.1<.02)ripple(o3,e.t+2,.1);o1.material.opacity=.2*f;o2.material.opacity=.26*f;o3.material.opacity=.4*f;o1.rotation.y=e.t*.3;o2.rotation.y=-e.t*.4;return e.t<1.7}));
 // streaks of light racing up through the aura
 K.at(.4,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(e.t<1.1&&Math.random()<.7){const a=Math.random()*Math.PI*2,r=.3+Math.random()*1.0;const s=fxBox(K,.05,.5+Math.random()*.4,.05,Math.random()<.5?0xffffff:0xbfe0ff,.85);
  s.position.copy(me.pos).add(K.V(Math.cos(a)*r,.2,Math.sin(a)*r));K.add(s,(e2,dt)=>{s.position.y+=dt*6;s.material.opacity=.85*(1-e2.t/.6);return e2.t<.6})}return e.t<1.2}));
 K.at(.5,()=>{for(let i=0;i<3;i++)K.at(i*.18,()=>{const r=new T.Mesh(new T.RingGeometry(.9,1.05,40),K.BM(0xdff0ff,.6));r.rotation.x=-Math.PI/2;r.castShadow=false;r.position.copy(me.pos).setY(.1);K.add(r,(e)=>{r.position.copy(me.pos).setY(.1);r.scale.setScalar(1+e.t*5);r.material.opacity=.6*(1-e.t/.8);return e.t<.8})});K.dust(me.pos,8,.35,0xc8d8e8,1)});
 K.at(.85,()=>{K.impact(.06,1.2);K.knock(foe,.3,0);K.pose(foe,{crouch:.35,lean:.3,look:-.25},.9)});
 K.lamp(0xbfe0ff,(e)=>e.t<2.0&&[me.pos.clone().add(K.V(0,1.8,0)),e.t<.3?0:e.t<1.5?.8:Math.max(0,.8-(e.t-1.5)*1.6)],1.1);return .85};
// Thousand Years of Magic (anime: on Aura's Scale of Obedience Frieren's thousand years of hidden mana outweighs the
// demon's five hundred; the scale crashes down on her side): the silver scale appears between them, the enemy's mana a
// small light on one pan, Frieren's a vast pale glow on the other; the beam tips hard her way and the enemy is forced
// to its knees
MV.thousand_years=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),T=K.T;swing(K,me,[[0,{look:.1,aR:-.3,aL:-.3}],[1.6,{look:.1}],[1.8,REST]],{hold:.05,rate:10});
 const mid=me.pos.clone().lerp(foe.pos,.5).add(K.V(0,0,0)),sc=K.group(),arm=K.group(),SV=0xdfe4ec;sc.add(K.box(.08,2.2,.08,SV,0,1.1,0),K.box(.5,.08,.5,SV,0,.04,0),K.ball(.12,SV,0,2.25,0,1));arm.position.y=2.15;sc.add(arm);arm.add(K.box(2.2,.07,.07,SV,0,0,0));
 const pans=[];for(const s of [-1,1]){const p=K.group();for(const q of [-1,1]){const c=K.box(.02,.7,.02,SV,q*.18,-.35,0);c.rotation.z=-q*.25;p.add(c)}p.add(K.cyl(.32,.22,.06,SV,0,-.72,0,12));p.position.x=s*1.05;arm.add(p);pans.push(p)}
 sc.position.copy(mid);{const d=K.s.camBase.clone().setY(0).normalize();const r=K.V(f.z,0,-f.x);sc.rotation.y=Math.atan2(f.x,f.z)+Math.PI/2}
 const small=K.glow(.14,0xd8a0ff,.9),big=K.glow(.5,0xdff0ff,.75);small.castShadow=big.castShadow=false;
 K.at(.1,()=>{K.add(sc,(e)=>{const s=e.t<.2?ease(e.t/.2):1;sc.scale.setScalar(s);const tip=e.t<.6?Math.sin(e.t*8)*.08:lerp(0,.55,ease(clamp01((e.t-.6)/.25)));
   // which pan is Frieren's: the one nearer her
   sc.updateMatrixWorld(true);const pF=pans[0].getWorldPosition(K.V()).distanceTo(me.pos)<pans[1].getWorldPosition(K.V()).distanceTo(me.pos)?0:1;arm.rotation.z=pF===0?tip:-tip;pans.forEach(p=>p.rotation.z=-arm.rotation.z);
   const a=pans[pF].localToWorld(K.V(0,-.5,0)),b=pans[1-pF].localToWorld(K.V(0,-.55,0));big.position.copy(a);small.position.copy(b);big.scale.setScalar(Math.min(1,e.t/.3)*(1+Math.sin(e.t*5)*.06));
   const f2=e.t>1.4?Math.max(0,1-(e.t-1.4)/.3):1;sc.traverse(m=>{if(m.isMesh&&m!==big&&m!==small){m.material=m.material.userData.own?m.material:Object.assign(m.material.clone(),{transparent:true});m.material.userData.own=1;m.material.opacity=f2}});big.material.opacity=.75*f2;small.material.opacity=.9*f2;return e.t<1.7&&me.o===o0});K.add(big,(e)=>e.t<1.7);K.add(small,(e)=>e.t<1.7)});
 K.at(.95,()=>{K.impact(.1,1.8);K.knock(foe,.3,-.3);K.pose(foe,{crouch:.6,lean:.5,look:-.4,aR:-.3,aL:-.3},.9);K.flatRing(foe.pos.clone().setY(.1),0xdff0ff,1.2,.3,.6)});
 K.lamp(0xdff0ff,(e)=>e.t<1.9&&[mid.clone().add(K.V(0,1.5,0)),e.t<.2?0:e.t<1.4?.7:Math.max(0,.7-(e.t-1.4)*1.6)],1);return .95};
// Grimoire (anime: Frieren collects grimoires of ordinary spells; she reads with the book held open in both hands): a
// dark book opens in her hands, pages riffle, and lines of glowing runes lift off the pages and flow into her staff's orb
MV.grimoire=(K,me)=>{S3.tj.body(K,me,[[.18,{lean:.12,crouch:.04}],[1.2,{lean:.12,crouch:.04}],[1.5,{}]]);const o0=me.o;const st=me.b.staff;
 if(st)K.add(K.group(),(e)=>{if(me.o!==o0){st.scale.setScalar(1);st.visible=true;return false}const k=e.t<.15?1-e.t/.15:e.t>1.2?clamp01((e.t-1.2)/.15):0;st.scale.setScalar(Math.max(.01,k));st.visible=k>.02;
  if((e.t<.15||e.t>1.2)&&Math.random()<.5){me.o.updateMatrixWorld(true);const p=K.hand(me,'aR');const s=fxBox(K,.04,.04,.04,MAG,.9);s.position.copy(p).add(K.V((Math.random()-.5)*.3,Math.random()*.6,(Math.random()-.5)*.3));K.add(s,(e2)=>{s.position.y+=.01;s.material.opacity=.9*(1-e2.t/.4);return e2.t<.4})}
  if(e.t>=1.35){st.scale.setScalar(1);st.visible=true;return false}return true});swing(K,me,[[0,{aR:-.4,aRf:-.4}],[.18,{aR:-1.0,aRz:-.35,aRf:-1.1,aL:-1.0,aLz:.35,aLf:-1.1,look:-.3}],[1.2,{aR:-1.0,aRz:-.35,aRf:-1.1,aL:-1.0,aLz:.35,aLf:-1.1,look:-.3}],[1.4,REST]],{hold:.05,rate:16});
 const bk=K.group(),L=K.group(),R=K.group();L.add(K.box(.22,.3,.02,0x2a3040,-.11,0,0),K.box(.2,.28,.02,0xf2ecd8,-.1,0,.015));R.add(K.box(.22,.3,.02,0x2a3040,.11,0,0),K.box(.2,.28,.02,0xf2ecd8,.1,0,.015));bk.add(L,R);const pg=K.box(.19,.27,.01,0xf8f4e8,.1,0,.03);const PG=K.group(pg);bk.add(PG);
 K.at(.18,()=>K.add(bk,(e)=>{if(me.o!==o0)return false;bk.position.copy(K.hand(me,'aR').lerp(K.hand(me,'aL'),.5)).add(K.V(0,.08,0));bk.lookAt(K.head(me).add(K.V(0,.3,0)));const o=Math.min(1,e.t/.2);L.rotation.y=-(1-o)*1.4;R.rotation.y=(1-o)*1.4;PG.rotation.y=-(e.t*9%Math.PI);bk.position.addScaledVector(K.V(Math.sin(me.o.rotation.y),0,Math.cos(me.o.rotation.y)),.14);bk.scale.setScalar(1.7*(e.t>1.0?Math.max(.01,1-(e.t-1.0)/.12):1));return e.t<1.12}));
 for(let i=0;i<18;i++)K.at(.35+i*.04,()=>{if(me.o!==o0)return;const a=bk.position.clone(),b=()=>tipOf(K,me);const s=fxBox(K,.06,.02,.02,i%2?MAG2:0xffe8a0,1);s.position.copy(a);const to=K.chest(me);K.add(s,(e)=>{const k=clamp01(e.t/.4);s.position.copy(a).add(K.V(Math.sin(i+e.t*6)*.15,k*.5,Math.cos(i+e.t*6)*.15));s.material.opacity=1-k;s.rotation.z+=.3;return k<1})});
 return 0};
// Fern (anime: Frieren's apprentice; her Zoltraak comes so fast and in such numbers it can't be seen): Fern steps in
// beside Frieren, levels her staff and fires a rapid stream of beams, two bursts, that hammer the enemy
MV.fern=(K,me,foe)=>{const f=fwd(K,me),spot=me.pos.clone().add(K.V(.95,0,0)).addScaledVector(f,.2),ent=spot.clone().addScaledVector(f,-2.6).add(K.V(.6,0,0));const n=spawn(K,'fern',ent,K.toward(me));enterRun(K,n,ent,spot,0,.34);
 K.at(.36,()=>{face(n,foe.pos);n.rate=20;n.pose={aR:-1.5,aRz:-.05,aRf:0,aL:-1.2,aLz:.5,aLf:-.5}});K.at(.36,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.b.staff.rotation.x=Math.min(1,e.t/.1)*Math.PI;return e.t<1.0}));
 for(const t0 of [.5,.82])for(let i=0;i<5;i++)K.at(t0+i*.04,()=>{if(!n.o.parent)return;n.o.updateMatrixWorld(true);const a=n.b.staff.userData.head.getWorldPosition(K.V()),b=K.chest(foe).add(K.V((Math.random()-.5)*.35,(Math.random()-.5)*.45,0));beam(K,a,b,.035,0xc8a0f0,.14)});
 K.at(.56,()=>{K.impact(.05,1.3);K.knock(foe,.25,0);spray(K,K.chest(foe),0xffffff,1)});K.at(.88,()=>{K.impact(.07,1.5);K.knock(foe,.5,0);K.ring(K.chest(foe),0xc8a0f0,1,.2,.6)});
 K.at(1.15,()=>{n.rate=14;n.pose=Object.assign({},REST)});S3.ex(K,n,me,1.25,'fly',{pre:'bow',h:4.5,dist:6,d:1.3,tilt:.15,pose:{lean:.1,aR:.1,aL:.1},lift:false});return .56};
// Stark (anime: the warrior who is scared of everything and strong anyway; his Lightning Strike is a leaping overhead
// chop of his axe that splits the ground): he runs in, leaps high with the axe over his head and brings it down on the
// enemy, the ground cracking under the blow
MV.stark=(K,me,foe)=>{const f=fwd(K,me),hit=spotBy(K,me,foe,1.15,.1),ent=me.pos.clone().add(K.V(1.4,0,0)).addScaledVector(f,-1.5);const n=spawn(K,'stark',ent,K.toward(me));n.rate=24;
 K.at(0,()=>K.add(K.group(),(e)=>{const k=clamp01(e.t/.55);const p=ent.clone().lerp(hit,ease(k));p.y=Math.sin(clamp01((e.t-.15)/.45)*Math.PI)*1.3;n.o.position.copy(p);face(n,foe.pos);if(e.t<.15)legs(n.b,e.t,1);else legs(n.b,0,0);return e.t<.6}));
 K.at(.15,()=>{axeTo(K,n,0);n.pose={aR:-3.0,aRz:-.3,aRf:-.6,aL:-3.0,aLz:.3,aLf:-.6,crouch:.1,lean:-.2,lL:-1.0,lR:.3}});K.at(.5,()=>{n.rate=40;n.pose={aR:-1.0,aRz:-.1,aRf:-.1,aL:-1.0,aLz:.1,aLf:-.1,crouch:.4,lean:.5}});
 K.at(.6,()=>{K.impact(.12,2.2);K.knock(foe,1.0,.3);K.ring(K.chest(foe),0xffe0a0,1.2,.25,.6);K.dust(foe.pos,10,.35,0xa09080,1);const c=foe.pos.clone().setY(.07);for(let i=0;i<5;i++){const a=i/5*Math.PI*2,l=fxBox(K,.05,.012,.9,0x2a2a2a,.85);l.position.copy(c).add(K.V(Math.cos(a)*.45,0,Math.sin(a)*.45));l.rotation.y=-a+Math.PI/2;K.add(l,(e)=>{l.material.opacity=.85*(e.t>.8?Math.max(0,1-(e.t-.8)/.3):1);return e.t<1.1})}});
 K.at(1.0,()=>{n.rate=14;n.pose=Object.assign({},REST);axeTo(K,n,Math.PI,.2)});S3.ex(K,n,me,1.1,'run',{speed:7});return .6};
// Eisen (anime: the dwarf warrior of the hero party, horned helmet, great beard, the immovable shield of the party):
// he stumps in, plants himself in front of Frieren with the axe up to take the blow, then swings it round in a huge
// horizontal cleave
MV.eisen=(K,me,foe)=>{const f=fwd(K,me),spot=me.pos.clone().addScaledVector(f,.8).add(K.V(.3,0,0)),ent=spot.clone().addScaledVector(f,-3.0);const n=spawn(K,'eisen',ent,K.toward(me));n.rate=16;enterRun(K,n,ent,spot,0,.42);
 K.at(.44,()=>{face(n,foe.pos);axeTo(K,n,0);n.pose={aR:-1.6,aRz:-.6,aRf:-.6,aL:-1.3,aLz:.6,aLf:-.8,crouch:.25}});
 K.at(.5,()=>{const sh=K.glow(.7,0xffe0a0,.3);sh.castShadow=false;sh.scale.set(1,1,.4);K.add(sh,(e)=>{sh.position.copy(n.o.position).add(K.V(0,.7,0)).addScaledVector(f,.3);sh.material.opacity=.3*(1-e.t/.5);return e.t<.5});K.impact(.04,.8)});
 const hit=spotBy(K,me,foe,.95,.15);K.at(.78,()=>{n.rate=20;n.pose={aR:-1.4,aRz:1.3,aRf:-.3,twist:.9,crouch:.3,lean:.1};const a=n.o.position.clone();K.add(K.group(),(e)=>{n.o.position.lerpVectors(a,hit,ease(clamp01(e.t/.15)));legs(n.b,e.t,1);return e.t<.15})});
 K.at(.95,()=>{n.rate=34;n.pose={aR:-1.4,aRz:-1.2,aRf:-.2,twist:-.9,crouch:.3,lean:.2}});trail(K,{o:n.o,b:n.b,pos:n.o.position,pose:n.pose},.95,1.08,{kind:'calm',r:.08,at:.9});
 K.at(1.05,()=>{K.impact(.12,2.2);K.knock(foe,1.2,.25);K.ring(K.chest(foe),0xffffff,1.2,.25,.6)});
 K.at(1.4,()=>{n.rate=14;n.pose=Object.assign({},REST);axeTo(K,n,Math.PI,.2)});S3.ex(K,n,me,1.5,'walk',{speed:2.8,bob:.05,dust:true,rate:8});return 1.05};
// Heiter (anime: the hero party's priest, a heavy drinker who still never misses a holy spell): he ambles in, glass
// of wine in hand, takes a sip, then lifts his free hand and a soft golden light comes down over Frieren, lifting dark
// motes of harm off her
MV.heiter=(K,me)=>{const f=fwd(K,me),spot=me.pos.clone().add(K.V(1.4,0,0)).addScaledVector(f,-.2),ent=spot.clone().addScaledVector(f,-2.6).add(K.V(.6,0,0));const n=spawn(K,'heiter',ent,K.toward(me));n.rate=12;enterRun(K,n,ent,spot,0,.45);
 K.at(.47,()=>{const cb=K.s.camBase.clone().setY(0).normalize();face(n,n.o.position.clone().add(cb).addScaledVector(K.V(me.pos.x-n.o.position.x,0,me.pos.z-n.o.position.z).normalize(),.5));n.rate=14;n.pose={aL:-1.2,aLz:.35,aLf:-1.9,look:.25,lean:-.08}});
 // the sip: the glass leaves his hand's grip, rises to his lips and tips up, then goes back to his hand
 K.at(.52,()=>{const gl=n.b.glass;if(!gl)return;const w=gl.clone(true);gl.visible=false;K.add(w,(e)=>{if(!n.o.parent)return false;n.o.updateMatrixWorld(true);const hd=n.b.head.localToWorld(K.V(0,.08,.2)),hn=n.b.aLf.localToWorld(K.V(0,-.42,.06));
  const k=e.t<.1?ease(e.t/.1):e.t>.3?1-ease(clamp01((e.t-.3)/.08)):1;w.position.lerpVectors(hn,hd,k);w.rotation.set(0,n.o.rotation.y,0);w.rotateX(k*1.1);if(e.t>=.38){gl.visible=true;return false}return true})});K.at(.92,()=>{face(n,me.pos);n.pose={aL:-.6,aLf:-1.2,aR:-2.2,aRz:-.3,aRf:-.3,look:0}});
 K.at(.97,()=>{const c=K.T,col=K.group();const m=new c.Mesh(new c.CylinderGeometry(.55,.75,3,14,1,true),K.BM(0xfff0b0,.25));m.material.side=c.DoubleSide;m.material.depthWrite=false;m.castShadow=false;m.position.y=1.5;col.add(m);col.position.copy(me.pos);K.add(col,(e)=>{m.material.opacity=.25*(e.t<.15?e.t/.15:Math.max(0,1-(e.t-.5)/.3));return e.t<.8});
  heal(K,K.chest(me),12,0xffe8a0);for(let i=0;i<6;i++){const d=fxBox(K,.06,.06,.06,0x3a2a3a,.9);d.position.copy(K.chest(me)).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.5,(Math.random()-.5)*.3));K.add(d,(e)=>{d.position.y+=.02;d.material.opacity=.9*(1-e.t/.5);return e.t<.5})}});
 K.at(1.4,()=>{n.pose=Object.assign({},REST)});S3.ex(K,n,me,1.5,'walk',{pre:'sip',speed:2.4,tick:(n,t)=>{n.o.rotation.z=Math.sin(t*5)*.12}});return 0};
// Sein (anime: the priest from the village, a goatee and a low ponytail, who carries his spellbook in his chest pocket
// and heals with goddess magic): he walks up, draws the book from his chest, and a ring of golden light settles over
// Frieren; the light then runs out to her friends' side as well
MV.sein=(K,me)=>{const f=fwd(K,me),spot=me.pos.clone().add(K.V(1.4,0,0)).addScaledVector(f,-.1),ent=spot.clone().addScaledVector(f,-2.6).add(K.V(.6,0,0));const n=spawn(K,'sein',ent,K.toward(me));n.rate=16;enterRun(K,n,ent,spot,0,.4);
 K.at(.42,()=>{face(n,me.pos);n.pose={aR:-1.1,aRz:-.3,aRf:-1.2,aL:-.9,aLz:.3,aLf:-1.0,look:-.1}});
 const bk=K.group(K.box(.2,.26,.05,0x2a4a3a,0,0,0),K.box(.18,.24,.052,0xf2ecd8,0,0,.002));K.at(.45,()=>K.add(bk,(e)=>{if(!n.o.parent)return false;bk.position.copy(K.hand(nf(n),'aR').lerp(K.hand(nf(n),'aL'),.5));bk.lookAt(K.head(nf(n)));return e.t<.9}));
 K.at(.6,()=>{const r=new K.T.Mesh(new K.T.TorusGeometry(.4,.035,4,28),K.BM(0xffe070,.9));r.rotation.x=Math.PI/2;r.castShadow=false;K.add(r,(e)=>{r.position.copy(me.pos).add(K.V(0,1.9-Math.min(1,e.t/.3)*.15,0));r.rotation.z=e.t*2;r.material.opacity=.9*(e.t>.6?Math.max(0,1-(e.t-.6)/.3):1);return e.t<.9});heal(K,K.chest(me),12,0xffe8a0);K.flatRing(me.pos.clone().setY(.1),0xffe070,1.2,.35,.5)});
 K.at(1.2,()=>{n.pose=Object.assign({},REST)});S3.ex(K,n,me,1.3,'walk',{pre:'cig',speed:3.2});return 0};
// Himmel's Memory (anime: everywhere they go there is a statue of the hero Himmel; Frieren sets a wreath of flowers on
// its head): a statue of Himmel, green with weathering, rises beside her; a crown of little blue flowers settles on its
// head, petals drift, and a gentle light heals and guards her
MV.himmel=(K,me)=>{const f=fwd(K,me),p=me.pos.clone().add(K.V(1.5,0,0)).addScaledVector(f,-.3).setY(0);const n=spawn(K,'himmel',p.clone(),K.toward(me));
 n.o.traverse(m=>{if(m.isMesh){m.material=K.M(0x6a9a86)}});n.o.add(K.box(.6,.3,.6,0x8a8a84,0,-.05,0));n.o.position.y=-2.2;n.pose={aR:-.4,aRz:-.3,aRf:-1.4,aL:-.4,aLz:.3,aLf:-1.4,look:.05};{const d=K.s.camBase.clone().setY(0).normalize().addScaledVector(f,.4);n.o.rotation.y=Math.atan2(d.x,d.z)}
 {const T=K.T,ho=new T.Mesh(new T.CircleGeometry(.5,12),K.BM(0x2a2622,.9));ho.rotation.x=-Math.PI/2;ho.position.copy(p).setY(.075);ho.castShadow=false;K.add(ho,(e)=>{const a=e.t<.15?e.t/.15:e.t<.45?1:e.t<1.6?Math.max(0,1-(e.t-.45)/.2):e.t<1.75?(e.t-1.6)/.15:e.t<2?1:Math.max(0,1-(e.t-2)/.2);ho.scale.setScalar(Math.max(.01,a));return e.t<2.2})}
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.position.y=e.t<.4?-2.2+ease(e.t/.4)*2.45:e.t>1.6?.25-ease(clamp01((e.t-1.6)/.35))*2.5:.25;if(e.t>=1.95){n.o.parent.remove(n.o);return false}if(e.t<.4&&Math.random()<.4)K.dust(p,1,.25,0xa09888,.6);return true});
 const cr=K.group();for(let i=0;i<10;i++){const a=i/10*Math.PI*2;cr.add(K.box(.06,.04,.06,i%2?0x7aa8ff:0xe8f0ff,Math.cos(a)*.15,0,Math.sin(a)*.15))}
 K.at(.55,()=>K.add(cr,(e)=>{if(!n.o.parent)return false;n.o.updateMatrixWorld(true);const h=n.b.head.localToWorld(K.V(0,.36,0));cr.position.copy(h).add(K.V(0,Math.max(0,.6-e.t*1.5),0));return e.t<1.35}));
 K.at(.8,()=>{heal(K,K.chest(me),12,0xbfe0ff);K.aura(me,.8,1.0,0xbfe0ff,0xffffff);for(let i=0;i<10;i++){const s=fxBox(K,.05,.012,.05,i%2?0x7aa8ff:0xe8f0ff,.95);s.position.copy(p).add(K.V((Math.random()-.5)*1.2,1.8+Math.random()*.5,(Math.random()-.5)*1.2));K.add(s,(e)=>{s.position.y-=.008;s.position.x+=Math.sin(e.t*3+i)*.006;s.rotation.y+=.1;s.material.opacity=.95*(1-e.t/1.0);return e.t<1.0})}});return 0};
// Himmel's Replica Sword (anime: the hero Himmel fought the Demon King with a replica sword, because the real one
// would not let him draw it): Himmel appears as a pale memory beside Frieren, draws the replica sword and dashes in
// with one clean heroic slash, then fades away
MV.replica_sword=(K,me,foe)=>{const f=fwd(K,me),st=me.pos.clone().add(K.V(.9,0,0)),hit=spotBy(K,me,foe,1.0,.15);const n=spawn(K,'himmel',st.clone(),K.toward(me));ghostly(K,n);n.b.sword.visible=true;n.b.blade=n.b.sword;n.b.bladeLen=.93;n.rate=20;
 n.o.traverse(m=>{if(m.isMesh)m.material.opacity=0});K.add(K.group(),(e)=>{if(!n.o.parent)return false;const o=e.t<.25?e.t/.25*.65:e.t>1.1?Math.max(0,.65-(e.t-1.1)/.3*.65):.65;n.o.traverse(m=>{if(m.isMesh)m.material.opacity=o});if(e.t>=1.4){n.o.parent.remove(n.o);return false}return true});
 K.at(.1,()=>{face(n,foe.pos);S3.sword.cut(K,n,[[0,{h:[.12,-.05,.55],d:[0,.25,1]}],[.2,{h:[.42,.6,0],d:[.3,.7,-.65],twist:.4,crouch:.15,aL:-.8,aLz:.4,ease:'io'}],[.36,{h:[.43,.62,-.02],d:[.3,.68,-.67]}],[.5,{h:[.35,.45,.4],d:[.3,1,.15],ease:'in'}],[.56,{h:[-.05,.05,.95],d:[-.55,-.35,.8],twist:-.6,crouch:.3,lean:.4,aL:-.3,ease:'snap'}],[.66,{h:[-.42,-.3,.45],d:[-.6,-.65,.3],twist:-.7,ease:'out'}],[1.2,{h:[-.4,-.32,.45],d:[-.6,-.66,.3]}]],{grip:n.b.sword,friend:true,blend:.05,release:false})});
 K.at(.45,()=>{const a=n.o.position.clone();K.add(K.group(),(e)=>{n.o.position.lerpVectors(a,hit,ease(clamp01(e.t/.15)));legs(n.b,e.t,1);return e.t<.15})});
 trail(K,{o:n.o,b:n.b,pos:n.o.position,pose:n.pose},.55,.68,{kind:'calm',r:.08,at:.95});
 K.at(.66,()=>{K.impact(.1,2);K.knock(foe,.9,.2);K.ring(K.chest(foe),0xbfe0ff,1.2,.25,.6);spray(K,K.chest(foe),0xffffff,1)});return .66};
// Methode: Restraint Magic (anime: the First-Class mage's binding spell, glowing cyan ribbons that wind round the target
// and pin it): Methode steps up beside Frieren and sweeps her hand; cyan bands of light whip out, coil round the enemy
// and draw tight
MV.methode=(K,me,foe)=>{const f=fwd(K,me),spot=me.pos.clone().add(K.V(1.0,0,0)).addScaledVector(f,.1),ent=spot.clone().addScaledVector(f,-2.6).add(K.V(.6,0,0));const n=spawn(K,'methode',ent,K.toward(me));enterRun(K,n,ent,spot,0,.36);
 K.at(.38,()=>{face(n,foe.pos);n.rate=22;n.pose={aR:-1.4,aRz:.6,aRf:-.3}});K.at(.5,()=>{n.pose={aR:-1.4,aRz:-.7,aRf:-.1,twist:-.3}});
 K.at(.52,()=>{const a=K.hand(nf(n),'aR'),c=K.chest(foe),ce=c.clone().addScaledVector(c.clone().sub(a).setY(0).normalize(),-.36);for(let j=0;j<3;j++){const pts=[];for(let i=0;i<=10;i++){const k=i/10,p=a.clone().lerp(ce,k);p.y+=Math.sin(k*Math.PI)*(.3+j*.2);pts.push(p)}for(let i=0;i<14;i++){const aa=i/14*Math.PI*4+j*2,p=c.clone().add(K.V(Math.cos(aa)*.38,-.5+i*.07+j*.05,Math.sin(aa)*.38));pts.push(p)}
  K.at(j*.05,()=>stroke(K,pts,{kind:'calm',r:.04,seg:60},.3,1.0))}});
 K.at(.8,()=>{K.impact(.05,1);K.pose(foe,{aR:.1,aL:.1,aRz:.15,aLz:-.15,crouch:.05},.8);K.add(K.group(),(e)=>{foe.vel.set(0,0,0);return e.t<.8})});
 K.lamp(0x3aa8ff,(e)=>e.t<1.5&&[K.chest(foe),e.t<.55?0:e.t<1.2?.6:Math.max(0,.6-(e.t-1.2)*2)],.8);
 K.at(1.3,()=>{n.rate=14;n.pose=Object.assign({},REST)});S3.ex(K,n,me,1.4,'fly',{pre:'nod',h:4.5,dist:6,d:1.4,tilt:.1,pose:{lean:.05,aR:.15,aL:.15},lift:false});return .8};
// Übel: Reelseiden (anime: the cutting spell that slices anything she can imagine cutting, its path impossible to
// trace; she pictures scissors): Übel saunters in, raises two fingers like scissors and snips; thin white cuts flash
// open across the air and through the enemy's guard, no blade to be seen
MV.ubel=(K,me,foe)=>{const f=fwd(K,me),spot=me.pos.clone().add(K.V(1.0,0,0)).addScaledVector(f,.4),ent=spot.clone().addScaledVector(f,-2.6).add(K.V(.6,0,0));const n=spawn(K,'ubel',ent,K.toward(me));enterRun(K,n,ent,spot,0,.36);
 K.at(.38,()=>{face(n,foe.pos);n.rate=24;n.pose={aR:-1.5,aRz:-.1,aRf:-.2,look:.05}});
 for(let i=0;i<3;i++)K.at(.5+i*.08,()=>{n.pose.aRz=i%2?.15:-.25;const c=K.chest(foe).add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.5,0));const L=2.0,s=fxBox(K,.05,.05,L,0xf4fbff,1);s.position.copy(c);s.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);
  K.add(s,(e)=>{s.scale.set(1,1,e.t<.05?e.t/.05:1);s.material.opacity=1-e.t/.25;return e.t<.25});K.impact(.04,1);K.knock(foe,.15,0)});
 K.at(.68,()=>{K.impact(.08,1.5);K.knock(foe,.5,0);const c=K.chest(foe);for(let i=0;i<10;i++){const s=fxBox(K,.1,.1,.02,0xbfe4ff,.8);s.position.copy(c);const v=K.V((Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3);K.add(s,(e,dt)=>{v.y-=6*dt;s.position.addScaledVector(v,dt);s.rotation.x+=.3;s.material.opacity=.8*(1-e.t/.5);return e.t<.5})}});
 K.at(1.0,()=>{n.rate=14;n.pose=Object.assign({},REST)});S3.ex(K,n,me,1.1,'walk',{pre:'shrug',speed:3.6});return .5};

Object.assign(S3.meta,{zoltraak:{d:.47,len:1.1},grand_zoltraak:{d:.62,len:1.5},barrier_break:{k:'big',d:.95,len:1.6},def_magic:{d:0,len:1.4},judradjim:{k:'big',d:.85,len:1.6},vollzanbel:{k:'big',d:.62,len:1.9},
 sorganeil:{d:.42,len:1.6},flowers:{d:0,len:2.0},mimic:{d:1.4,len:1.9},mana_suppress:{k:'big',d:.85,len:2.0},thousand_years:{k:'big',d:.95,len:1.9},grimoire:{d:0,len:1.4},fern:{d:.56,len:1.7},stark:{d:.6,len:1.6},
 eisen:{d:1.05,len:2.0},heiter:{d:0,len:2.0},sein:{d:0,len:1.8},himmel:{d:0,len:2.0},replica_sword:{d:.66,len:1.5},methode:{d:.8,len:1.9},ubel:{d:.5,len:1.6}});
// win pose: Frieren stands with the staff upright at her side, the other hand raised in a small, deadpan peace sign
S3.wins=S3.wins||{};S3.wins.frieren=(K,me)=>{K.pose(me,{aR:-.2,aRz:-.1,aRf:-.6,aL:-.9,aLz:.55,aLf:-1.5,look:.05})};
S3.fr={strand,frBuild,vcircle,beam,staffAim,tipOf,ghostly,person,REST};
})();
