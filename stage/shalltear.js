// Shalltear Bloodfallen in her Bloody Valkyrie war-gear, Ainz's story boss (Overlord), and the ground: the rocky
// clearing at the forest's edge where Ainz fought her (anime ep. 12-13).
// Look (wiki: "Shalltear Bloodfallen's Armor"; the card art): crimson full plate that looks drenched in blood, sculpted
// in layered fins; the chest and shoulders shaped like wings; a swan-shaped helm with great pale feathered plumes sweeping
// back from both sides; red eyes burning in the visor; silver hair falling from under the helm. Her weapon is the Spuit
// Lance: a long dark navy lance with a jagged, finned head set with two violet gems that fill with the blood it drinks.
// She also calls Einherjar, a white double of herself made of light. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.ovl||!S3.jw||!S3.tj||!S3.dk||!S3.sai)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {lerp,clamp01,ease,spike}=S3.fx;const {swing,spray,spawn,face,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;const {REST,streaks,windCone}=S3.dk;const {after,ghostMesh,moveTo,sparkle,healGlow}=S3.sai;
const {FR}=S3.lev;const {glowBox,tongueG}=S3.jw;const {mcircle,showCircle,flatC,mist,clutch}=S3.ovl;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const sideOf=(K,me)=>{const f=fwd(K,me);return K.V(f.z,0,-f.x)};
const A=0xb0182a,A2=0x861020,A3=0x46080f,AH=0xd8303e,PL=0xece4f4,PL2=0xc8bcd8,SV=0xe8e6f0,LN=0x2a3050,LN2=0x4a5aa0,GEM=0xc85ae0,BLD=0xc0101e,BLD2=0xff4a5a;

// ---------- Shalltear ----------
// the Spuit Lance, along grip +z (upright when the forearm is level): a dark navy shaft, a pale guard, the long jagged
// head with fins down both edges and two violet gems (b.gems) that redden as it drinks
function spuit(K){const g=K.group();g.add(K.cyl(.032,.032,1.3,LN,0,0,.1,6).rotateX(Math.PI/2),K.cyl(.05,.04,.1,LN2,0,0,-.58,6).rotateX(Math.PI/2));for(const z of [-.2,.3])g.add(K.cyl(.042,.042,.05,LN2,0,0,z,6).rotateX(Math.PI/2));
 g.add(K.box(.2,.05,.06,SV,0,0,.74),K.box(.06,.2,.06,SV,0,0,.74));const hd=K.group();hd.position.z=.8;g.add(hd);hd.add(K.box(.05,.14,1.0,LN,0,0,.5),K.box(.03,.04,1.0,LN2,0,.08,.5),K.cone(.07,.36,LN,0,0,1.15,4).rotateX(Math.PI/2));
 for(let i=0;i<5;i++)for(const sd of [-1,1]){const f2=K.box(.03,.12,.07,i%2?LN2:LN,0,sd*(.1+i*.004),.12+i*.17);f2.rotation.x=sd*.5;hd.add(f2)}
 g.gems=[];for(const z of [.28,.62]){const gm=K.glow(.055,GEM,.95);gm.position.set(0,0,z);gm.scale.set(.8,1.4,1.6);hd.add(gm);g.gems.push(gm);hd.add(K.box(.07,.18,.03,SV,0,0,z-.12),K.box(.07,.18,.03,SV,0,0,z+.12))}
 g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
function plume(K,sd){const w=K.group();for(let i=0;i<7;i++){const f=K.group();f.rotation.x=.3+i*.085;f.position.y=-i*.012;w.add(f);const L=.95-i*.08;f.add(K.box(.025,.06,L,i%2?PL:PL2,0,0,-L/2));f.add(K.box(.02,.03,L*.8,i%2?PL2:PL,0,-.035,-L*.42))}return w}
function shalBuild(K){const {g,b}=S3.nar.shinobi(K,{top:A2,pants:A2,sleeve:A,cuff:A,shoe:A,skin:A2,wrap:A2,wrapLine:A3,hip:.74,legH:.7,neck:.62});
 // cuirass: the breastplate sculpted as folded wings - layered chevron fins sweeping out from the centre ridge
 b.body.add(K.box(.36,.32,.24,A,0,.42,0),K.box(.04,.3,.02,AH,0,.42,.13),K.box(.3,.2,.2,A2,0,.18,0));for(let i=0;i<4;i++)for(const sd of [-1,1]){const p=K.box(.16,.05,.03,i%2?A:AH,sd*.09,.52-i*.08,.125+(i%2)*.004);p.rotation.z=-sd*(.35+i*.05);b.body.add(p)}
 for(let i=0;i<3;i++)b.body.add(K.box(.32-i*.02,.05,.21,i%2?A2:A,0,.24-i*.06,0));
 // the plated skirt: overlapping fins hanging over the thighs
 for(let i=0;i<7;i++){const a=-1.4+i/6*2.8;const t=K.box(.1,.3,.025,i%2?A:A2,Math.sin(a)*.17,-.08,Math.cos(a)*.13);t.rotation.set(Math.cos(a)>0?-.15:.15,a,0);b.body.add(t)}
 // pauldrons: swept-up wing shapes in three layers
 for(const [a,sd] of [[b.aL,-1],[b.aR,1]]){for(let i=0;i<3;i++){const p=K.box(.27-i*.03,.065,.27-i*.02,i%2?A:AH,sd*(.02+i*.02),.07-i*.06,0);p.rotation.z=sd*(.3+i*.08);a.add(p)}const fin=K.box(.04,.26,.12,AH,sd*.1,.16,-.08);fin.rotation.set(.5,0,sd*.35);a.add(fin);a.add(K.box(.15,.2,.16,A,0,-.18,0))}
 for(const f of [b.aLf,b.aRf]){f.add(K.box(.13,.22,.14,A,0,-.12,0),K.box(.03,.22,.09,AH,0,-.1,-.08),K.box(.12,.11,.13,A2,0,-.31,0));for(let i=0;i<3;i++)f.add(K.box(.02,.08,.02,A3,-.04+i*.04,-.4,.04))}
 for(const k of [b.lLk,b.lRk])if(k){k.add(K.box(.15,.06,.17,AH,0,-.02,.02),K.box(.15,.26,.16,A,0,-.18,.01),K.box(.03,.24,.08,AH,0,-.16,.09));const sp=K.box(.03,.1,.1,A2,0,-.02,.11);sp.rotation.x=.6;k.add(sp)}
 for(const l of [b.lL,b.lR])l.add(K.box(.17,.28,.18,A,0,-.15,0));
 // the helm: a rounded crown drawing forward into a swan's-head beak over a dark visor with red eyes; the great pale
 // feather plumes sweep back from both sides; silver hair falls from under it at the back
 const hm=K.group();b.head.add(hm);hm.add(K.box(.27,.27,.29,A,0,.16,-.01),K.box(.29,.06,.3,A2,0,.03,0),K.box(.22,.07,.02,0x14040a,0,.17,.142),glowBox(K,.06,.022,.01,0xff4a3a,-.05,.17,.155),glowBox(K,.06,.022,.01,0xff4a3a,.05,.17,.155));
 hm.add(K.box(.06,.08,.12,AH,0,.31,.1),K.box(.05,.05,.12,AH,0,.27,.2),K.box(.04,.04,.08,A,0,.2,.24),K.box(.05,.22,.3,A2,0,.32,-.05));for(const sd of [-1,1])hm.add(K.box(.03,.16,.2,A2,sd*.14,.08,.05).rotateY(sd*.15));
 for(const sd of [-1,1]){const w=plume(K,sd);w.position.set(sd*.15,.2,-.02);w.rotation.set(0,-sd*.35,-sd*.12);hm.add(w);b[sd<0?'plL':'plR']=w}
 for(let i=0;i<5;i++){const x=-.1+i*.05;b.head.add(strand(K,i%2?SV:0xd8d6e4,[[x,.06,-.14],[x*1.2,-.12,-.17],[x*1.3,-.4,-.16],[x*1.3,-.62,-.12]],.035,.018))}
 b.grip=K.group();b.grip.position.y=-.36;b.aRf.add(b.grip);b.lance=spuit(K);b.grip.add(b.lance);b.gems=b.lance.gems;g.userData.b=b;return {g,b}}
// at rest she holds the lance upright at her side (forearm level, shaft vertical); plumes stir
const SH_REST={aR:-.25,aRz:.15,aRf:-1.3,gx:0};
function shalIdle(f,t,dt){const b=f.b,p=f.pose||{};const k=1-Math.exp(-(f.prate||12)*dt);if(b.grip){const gx=p.gx??(p.aR==null?SH_REST.gx:0);b.grip.rotation.x+=(gx-b.grip.rotation.x)*k}
 if(f.flags&&b.aR&&b.aRf){const ka=1-Math.exp(-8*dt);for(const [key,o] of [['aR',b.aR],['aRf',b.aRf]]){if(p.aR!=null){f['_sh'+key]=o.rotation.x;continue}const cur=f['_sh'+key]??o.rotation.x;f['_sh'+key]=cur+(SH_REST[key]-cur)*ka;o.rotation.x=f['_sh'+key]}
  if(p.aRz==null){const cz=f._shz??b.aR.rotation.z;f._shz=cz+(SH_REST.aRz-cz)*ka;b.aR.rotation.z=f._shz}else f._shz=b.aR.rotation.z}
 if(b.plL){const sp=Math.min(1,Math.hypot((f.vel||{x:0}).x||0,(f.vel||{z:0}).z||0)/3);b.plL.rotation.x=-sp*.3+Math.sin(t*1.6)*.04;b.plR.rotation.x=-sp*.3+Math.sin(t*1.6+.5)*.04}}
F.shalltear={height:1.62,idle:shalIdle,build:K=>shalBuild(K).g};
// Einherjar: the same figure made of white light
F.einherjar={height:1.62,build:K=>{const {g}=shalBuild(K);g.traverse(m=>{if(m.isMesh){const lum=m.material.color?m.material.color.getHSL({h:0,s:0,l:0}).l:.5;m.material=K.BM(lum>.5?0xffffff:0xe8e4ff,.82);m.castShadow=false}});return g}};
const gemsFill=(me,k)=>{if(me.b.gems)me.b.gems.forEach(g=>{g.material.color.setHex(k>.5?BLD2:GEM);g.scale.set(.8+k*.3,1.4+k*.4,1.6+k*.4)})};
const tipOf=(K,me)=>{me.o.updateMatrixWorld(true);return me.b.lance.localToWorld(K.V(0,0,2.0))};

// ---------- the ground: the clearing where Ainz fought her ----------
// a wide plain of grey-blue rock split by cracks and scattered with boulders, the trees of the great forest standing in
// a dark wall behind (real scale: ten to fourteen metres), hills beyond under a violet dusk; scorched craters and glassy
// scars left by the spells of the fight, dead trees on the edge, dry grass in the gaps; motes drift in the still air
G.valkfield=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x3a3452);K.sun(0xe8dcff,.9,[-6,9,3]);K.hemi(0xa8a0d0,0x3a3434,.7);
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0x4a4a50));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);K.world(K.box(34,.3,34,0x5a5a62,-3,-.15,0));
 // the rock bed: slabs of grey and blue-grey stone, each its own shade, with dark cracks between
 const SL=[];for(let i=0;i<26;i++)for(let j=0;j<26;j++){const x=-16+i*1.25+r()*.3,z=-16+j*1.25+r()*.3;const c=[0x6a6a74,0x62626c,0x72727c,0x5a5c68,0x6e6c76,0x66687a][Math.floor(r()*6)];SL.push([1.05+r()*.25,.04+r()*.03,1.05+r()*.25,c,x,.02,z])}K.scatter(SL);

 // boulders: faceted, off the fight line
 const rock=(x,z,s,c)=>{const m=new T.Mesh(new T.IcosahedronGeometry(s,0),K.M(c));m.position.set(x,s*.45,z);m.scale.set(1+r()*.4,.7+r()*.3,1+r()*.4);m.rotation.set(r()*3,r()*3,r()*3);m.castShadow=true;m.receiveShadow=false;K.world(m)};
 for(const [x,z,s] of [[-5.2,-4.6,.8],[-6.6,4.2,1.0],[3.8,-5.8,.7],[-8.6,-.6,1.3],[-3,6.8,.6],[5.8,5.8,.8],[1.5,-8,1.0],[7,-3.8,.5],[-2.2,-6.4,.5]])rock(x,z,s,[0x6a6a74,0x5e5e68,0x76747e][Math.floor(r()*3)]);
 for(let i=0;i<30;i++){const a=r()*6.28,d=4+r()*10;const x=Math.cos(a)*d-2,z=Math.sin(a)*d;if(Math.abs(z)<2.2&&Math.abs(x)<4)continue;rock(x,z,.15+r()*.25,0x6a6a72)}
 // craters and scars from the fight
 for(const [x,z,rr] of [[-5.5,-3.2,1.4],[3.2,4.2,1.0],[-9,2.6,1.7]]){const c=new T.Mesh(new T.CircleGeometry(rr,11),K.M(0x46444e));c.rotation.x=-Math.PI/2;c.position.set(x,.075,z);K.world(c);const c2=new T.Mesh(new T.CircleGeometry(rr*.55,9),K.M(0x34323a));c2.rotation.x=-Math.PI/2;c2.position.set(x+.1,.08,z-.05);K.world(c2);for(let i=0;i<7;i++){const a=i/7*6.28+r();rock(x+Math.cos(a)*rr*1.05,z+Math.sin(a)*rr*1.05,.12+r()*.18,0x6a6872)}}
 {const g=new T.Mesh(new T.CircleGeometry(1.3,16),K.BM(0x8a7ab8,.22));g.rotation.x=-Math.PI/2;g.position.set(3.4,.08,-3.6);g.castShadow=false;K.world(g)}
 // dry grass in tufts
 const GR=[];for(let i=0;i<90;i++){const x=-15+r()*30,z=-15+r()*30;if(Math.abs(z)<2&&Math.abs(x)<3.5)continue;for(let k=0;k<3;k++)GR.push([.04,.18+r()*.14,.04,[0x7a8058,0x8a8a60,0x6a7050][k],x+(r()-.5)*.15,.12,z+(r()-.5)*.15])}K.scatter(GR);
 // the forest wall at the back (-x and -z), trunks and layered crowns, ten to fourteen metres tall
 const tree=(x,z,h)=>{const g=K.group();g.position.set(x,0,z);g.userData.tag='tree';g.userData.h=h;g.add(K.cyl(.22,.32,h*.4,0x3a2a22,0,h*.2,0,6));for(let i=0;i<3;i++){const c=K.cone(h*(.22-i*.05),h*.34,[0x1e3a2a,0x24442e,0x2a4a32][i],0,h*(.38+i*.18),0,7);c.userData.r=h*(.22-i*.05);g.add(c)}K.world(g)};
 for(let i=0;i<20;i++){tree(-11.5-r()*4,-16+i*1.7+r(),10+r()*4)}for(let i=0;i<16;i++){tree(-10+i*1.7+r(),-11-r()*4,10+r()*4)}for(let i=0;i<10;i++){tree(-12+r()*3,-12+r()*3,9+r()*3)}
 // dead trees at the forest's edge
 for(const [x,z] of [[-9.2,-4],[-6,-8.6],[2,-9.4],[-9.6,3.5]]){const g=K.group();g.position.set(x,0,z);g.userData.tag='tree';g.userData.h=4.5;g.userData.dead=1;K.world(g);g.add(K.box(.3,4.5,.3,0x4a3a30,0,2.25,0));for(const [y,ry,rz,l] of [[3,0,.7,1.4],[3.8,2,-.6,1.2],[2.4,4,.8,1.0]]){const br=K.box(.14,l,.14,0x4a3a30,0,y,0);br.rotation.set(0,ry,rz);br.position.x=Math.sin(rz)*l*.4;g.add(br)}}
 // hills beyond
 for(const [x,z,s,c] of [[-34,-20,14,0x4a4864],[-26,-36,18,0x524e6a],[-44,4,12,0x46445e],[-8,-42,16,0x4e4a66]]){const m=new T.Mesh(new T.ConeGeometry(s,s*.6,7),K.M(c));m.position.set(x,s*.28,z);K.world(m)}
 // motes in the still air
 const fg=K.group(),DU=[];for(let i=0;i<36;i++){const m=new T.Mesh(new T.BoxGeometry(.04,.04,.04),K.BM(0xe8dcff,.5));m.castShadow=false;fg.add(m);DU.push([m,-12+r()*16,r()*6,-10+r()*20,r()*6])}
 K.ambient(fg,(t)=>{for(const [m,x,y,z,q] of DU){m.position.set(x+Math.sin(t*.2+q)*.5,.5+((y+t*.1)%6),z+Math.cos(t*.17+q)*.5);m.material.opacity=.2+.25*Math.sin(t+q)}})};
S3.groundFor=Object.assign(S3.groundFor||{},{'Shalltear':'valkfield'});

// ---------- moves ----------
// Spuit Lance (the card: the lance's design sheet - dark navy, finned, two violet gems): she levels the lance and lunges,
// driving the head through the enemy; the gems on the head fill red as blood runs back along the shaft into her, and she
// rips it free
MV.ainz_spuit=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,1.55);me.flags.hold=K.now()+1.7;
 swing(K,me,[[0,{...SH_REST}],[.25,{aR:-1.4,aRz:.05,aRf:-.6,gx:1.57,twist:.4,crouch:.2,lean:-.05,lL:-.3,lR:.4}],[.45,{aR:-1.57,aRz:0,aRf:0,gx:1.57,twist:-.15,crouch:.25,lean:.25,lL:-.6,lR:.5},'out'],[.95,{aR:-1.5,aRf:-.05,gx:1.57,lean:.2,crouch:.2}],[1.1,{aR:-1.2,aRf:-.6,gx:1.3,twist:.3,lean:-.05,crouch:.1}],[1.45,{...SH_REST}]],{hold:.05,rate:30});
 moveTo(K,me,sp,.3,.16,1.4);K.at(.32,()=>{if(me.o===o0)K.dust(me.pos,3,.2,0x6a6a72,.6)});K.at(.3,()=>{for(let i=0;i<3;i++)K.at(i*.05,()=>me.o===o0&&after(K,me,.25,.4,.1))});
 K.at(.46,()=>{if(me.o!==o0)return;const p=K.chest(foe);K.impact(.12,2.2);K.knock(foe,.3,.05);for(let i=0;i<8;i++)spray(K,p,i%2?BLD:BLD2,.8);streaks(K,p,f,5,0xff8a8a,1)});
 K.at(.5,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;gemsFill(me,clamp01(e.t/.4));if(Math.random()<.8){const a=K.chest(foe),b2=K.chest(me);const s=fxBox(K,.05,.05,.12,Math.random()<.5?BLD:BLD2,.9);s.position.copy(a);K.add(s,(e2)=>{s.position.lerpVectors(a,b2,clamp01(e2.t/.25));s.lookAt(b2);return e2.t<.25})}return e.t<.55}));
 K.at(1.1,()=>{if(me.o!==o0)return;K.knock(foe,1.4,.3);for(let i=0;i<6;i++)spray(K,K.chest(foe),BLD,.9);healGlow(K,me,BLD2,0,.5,.3)});K.hop(me,me.home,1.25,.35,.4);K.at(1.6,()=>{if(me.o===o0)gemsFill(me,0)});return .46};

// Blood Pool (the card: a dark red orb hanging in the air, ribbons of blood streaming from it): she lifts her free hand;
// blood rises from the ground round her in ribbons and gathers into a dark red orb over her palm that swells and pulses,
// then bursts into a crimson shell round her and soaks into the armour
MV.shalltear_blood=(K,me)=>{const o0=me.o;me.flags.hold=K.now()+1.8;
 swing(K,me,[[0,{...SH_REST}],[.3,{aL:-1.9,aLz:-.3,aLf:-.4,look:-.15}],[1.0,{aL:-1.9,aLz:-.3,aLf:-.4}],[1.25,{aL:-.6,aLz:-.1,aLf:-1.2,look:0}],[1.6,{aL:0,aLz:0,aLf:0}]],{hold:.05,rate:18});
 const orb=K.glow(.12,0x8a0a18,.95);orb.add(K.glow(.2,BLD,.35));const op=()=>K.hand(me,'aL',.05).add(K.V(0,.3,0));
 K.at(.3,()=>{orb.position.copy(op());orb.scale.setScalar(.01);K.add(orb,(e)=>{if(me.o!==o0)return false;orb.position.copy(op());orb.scale.setScalar(Math.min(1.4,.2+e.t*1.4)*(1+Math.sin(e.t*12)*.06));return e.t<.95})});
 for(let i=0;i<5;i++)K.at(.25+i*.1,()=>{if(me.o!==o0)return;const a=i/5*6.28;const st=me.pos.clone().add(K.V(Math.cos(a)*1.3,.05,Math.sin(a)*1.3));const N=12,g=K.group(),segs=[];for(let j=0;j<N;j++){const s=fxBox(K,.06,.06,1,j%2?BLD:0x8a0a18,.92);g.add(s);segs.push(s)}
  K.add(g,(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.5);const P=[];for(let j=0;j<=N;j++){const u=clamp01(k*1.4-j/N*.5);const c=op();const p=st.clone().lerp(c,u);p.y+=Math.sin(u*Math.PI)*.5;p.x+=Math.cos(a+u*3)*.3*Math.sin(u*Math.PI);p.z+=Math.sin(a+u*3)*.3*Math.sin(u*Math.PI);P.push(p)}
   segs.forEach((s,j)=>{const A2=P[j],B=P[j+1];s.position.copy(A2).lerp(B,.5);s.scale.z=Math.max(.01,A2.distanceTo(B));s.lookAt(B);s.material.opacity=.92*(e.t<.55?1:Math.max(0,1-(e.t-.55)/.15))});return e.t<.7})});
 K.at(1.2,()=>{if(me.o!==o0)return;K.ring(op(),BLD2,.7,.25,.7);for(let i=0;i<8;i++)spray(K,op(),BLD,.7);K.aura(me,.6,.4,0xc0101e,0xff8a8a);healGlow(K,me,BLD2,0,.5,.35)});
 K.lamp(0xc0101e,(e)=>e.t<1.7&&[K.chest(me),e.t<.5?e.t/.5*.3:e.t<1.3?.3:Math.max(0,.3-(e.t-1.3)*.8)],.35);return .6};

// Blood Frenzy (the card: her true vampire face - the lamprey mouth, the long red tongue, red flame-like blood): blood
// boils off the armour in a red haze and she flies at the enemy in a frenzy - four lance thrusts too fast to follow,
// red afterimages behind each - and ends it with a wild backhand sweep of the shaft
MV.shalltear_frenzy=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=sideOf(K,me),sp=spotBy(K,me,foe,1.4);me.flags.hold=K.now()+1.9;
 K.aura(me,1.6,.35,0xc0101e,0xff4a5a);K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.7){const s=fxBox(K,.07,.2,.07,Math.random()<.5?BLD:0x6a0612,.75);s.position.copy(me.pos).add(K.V((Math.random()-.5)*.8,.2+Math.random()*1.5,(Math.random()-.5)*.8));K.add(s,(e2)=>{s.position.y+=.03;s.material.opacity=.75*(1-e2.t/.4);return e2.t<.4})}return e.t<1.6});
 const keys=[[0,{...SH_REST}],[.2,{aR:-1.3,aRf:-.7,gx:1.4,crouch:.25,lean:.15,twist:.3}]];for(let i=0;i<4;i++){const t=.4+i*.13;keys.push([t,{aR:-1.57+(i%2?.2:-.15),aRz:(i%2?.15:-.1),aRf:0,gx:1.57,twist:-.2,lean:.25,crouch:.22},'out'],[t+.07,{aR:-1.3,aRf:-.6,gx:1.4,twist:.25,lean:.15,crouch:.2}])}
 keys.push([1.0,{aR:-1.1,aRz:1.1,aRf:-.3,gx:1.2,twist:.7,lean:.1}],[1.12,{aR:-1.2,aRz:-.7,aRf:-.2,gx:1.4,twist:-.6,lean:.2},'out'],[1.6,{...SH_REST}]);swing(K,me,keys,{hold:.05,rate:40});
 moveTo(K,me,sp,.2,.16,1.4);K.at(.2,()=>{if(me.o===o0)K.dust(me.pos,3,.2,0x6a6a72,.6)});
 for(let i=0;i<4;i++)K.at(.42+i*.13,()=>{if(me.o!==o0)return;after(K,me,.25,.45,.6);const p=K.chest(foe).add(K.V(0,(Math.random()-.5)*.3,0)).addScaledVector(sd,(Math.random()-.5)*.3);K.impact(.04,1.1);for(let j=0;j<4;j++)spray(K,p,j%2?BLD:BLD2,.7);K.knock(foe,.25,.05)});
 K.at(1.12,()=>{if(me.o!==o0)return;const p=K.chest(foe);K.impact(.14,2.4);K.knock(foe,2.0,.5,.5);S3.jw.slash(K,p,f,.2,0xff4a5a,1.6,.28,.07);for(let i=0;i<8;i++)spray(K,p,i%2?BLD:0xffffff,.9)});
 K.hop(me,me.home,1.35,.4,.45);return .42};

// Einherjar (the card: a white double of Shalltear made of light beside the real one): she draws a line in the air and a
// white figure of light steps out of her - her exact double, lance and plumes and all - which charges the enemy and
// strikes it twice, then comes apart into motes
MV.shalltear_einherjar=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+1.0;
 swing(K,me,[[0,{...SH_REST}],[.25,{aL:-1.4,aLz:-.8,aLf:-.2,look:.05}],[.5,{aL:-1.3,aLz:.4,aLf:-.2},'out'],[.9,{aL:0,aLz:0,aLf:0}]],{hold:.05,rate:24});
 const at=FR(K,me,1.0,.3);const n=spawn(K,'einherjar',at,1);n.rate=30;n.full=true;n.o.rotation.y=Math.atan2(foe.pos.x-at.x,foe.pos.z-at.z);n.o.scale.set(1,.01,1);
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.scale.set(1,Math.max(.01,ease(clamp01((e.t-.3)/.3))),1);return e.t<.65});K.at(.3,()=>{sparkle(K,at.clone().setY(1),0xffffff,10,.5,.6);K.ring(at.clone().setY(1),0xe8e4ff,.8,.3,.6)});
 n.pose={aR:-.25,aRz:.15,aRf:-1.3,gx:0};const sp=spotBy(K,me,foe,1.5,.25);
 K.at(.7,()=>{n.pose={aR:-1.4,aRf:-.6,gx:1.57,crouch:.2,twist:.3,lean:.1};const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.25);n.o.position.lerpVectors(a,sp,ease(k));if(Math.random()<.6)sparkle(K,n.o.position.clone().setY(1),0xffffff,1,.4,.3);return k<1})});
 K.at(.98,()=>{n.pose={aR:-1.57,aRf:0,gx:1.57,twist:-.2,lean:.25,crouch:.25}});K.at(1.0,()=>{const p=K.chest(foe);K.impact(.1,1.8);K.knock(foe,.6,.1);for(let i=0;i<6;i++)spray(K,p,0xffffff,.8);K.ring(p,0xe8e4ff,.6,.2,.7)});
 K.at(1.2,()=>{n.pose={aR:-1.0,aRz:1.0,aRf:-.3,gx:1.2,twist:.6}});K.at(1.32,()=>{n.pose={aR:-1.2,aRz:-.7,aRf:-.2,gx:1.4,twist:-.6,lean:.2}});
 K.at(1.36,()=>{const p=K.chest(foe);K.impact(.12,2);K.knock(foe,1.6,.4,.4);S3.jw.slash(K,p,f,-.2,0xffffff,1.5,.26,.07);for(let i=0;i<6;i++)spray(K,p,0xe8e4ff,.9)});
 K.at(1.9,()=>{if(!n.o.parent)return;const c=n.o.position.clone();for(let i=0;i<14;i++)sparkle(K,c.clone().add(K.V(0,.2+Math.random()*1.4,0)),0xffffff,1,.6,.6);K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.scale.set(1+e.t,Math.max(.01,1-e.t*3),1+e.t);if(e.t>.33)n.o.parent.remove(n.o);return e.t<.34})});return 1.0};

// Shalltear's Recovery: she plants the lance and lets her head fall back; threads of blood spiral in to her from all
// round the field, sinking into the armour, and the dents in it smooth out
MV.shalltear_recovery=(K,me)=>{const o0=me.o;me.flags.hold=K.now()+1.7;
 swing(K,me,[[0,{...SH_REST}],[.3,{aR:-.3,aRz:.2,aRf:-1.2,gx:0,aL:-.5,aLz:-.9,aLf:-.2,look:-.35,lean:-.1}],[1.25,{aR:-.3,aRz:.2,aRf:-1.2,gx:0,aL:-.5,aLz:-.9,aLf:-.2,look:-.35,lean:-.1}],[1.55,{...SH_REST}]],{hold:.05,rate:16});
 K.at(.2,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;for(let j=0;j<2;j++){const a=Math.random()*6.28,r0=1.8+Math.random();const s=fxBox(K,.05,.05,.16,Math.random()<.5?BLD:0x8a0a18,.9);const c=K.chest(me);
  K.add(s,(e2)=>{if(me.o!==o0)return false;const k=clamp01(e2.t/.5),aa=a+k*3,rr=r0*(1-k);s.position.set(c.x+Math.cos(aa)*rr,c.y-.8+k*.8+Math.sin(k*Math.PI)*.6,c.z+Math.sin(aa)*rr);s.lookAt(c);return k<1})}return e.t<1.0}));
 healGlow(K,me,BLD2,.4,1.0,.3);K.lamp(0xc0101e,(e)=>e.t<1.6&&[K.chest(me),e.t<.4?e.t/.4*.25:e.t<1.2?.25:Math.max(0,.25-(e.t-1.2)*.6)],.3);return .5};

// Bloody Valkyrie (story, once at half health: she heals and her weapons sharpen): blood erupts round her in a red column,
// the plumes flare wide, the lance's gems blaze red, and a ring of blood washes out over the ground
S3.hooks=S3.hooks||{};S3.hooks.bloody_valkyrie=(K,me)=>{if(!me||!me.b)return;const o0=me.o;K.pose(me,{aR:-2.2,aRz:.2,aRf:-.4,gx:-.6,look:-.3,lean:-.1},1.2);gemsFill(me,1);
 K.aura(me,1.4,.5,0xc0101e,0xff6a7a);K.flatRing(me.pos.clone().setY(.08),BLD,3.2,.6,.6);for(let i=0;i<14;i++)K.at(i*.04,()=>{if(me.o!==o0)return;const s=fxBox(K,.08,.4,.08,i%2?BLD:BLD2,.85);s.position.copy(me.pos).add(K.V((Math.random()-.5)*.8,.1,(Math.random()-.5)*.8));K.add(s,(e)=>{s.position.y+=.08;s.material.opacity=.85*(1-e.t/.5);return e.t<.5})});
 K.lamp(0xc0101e,(e)=>e.t<1.6&&[K.chest(me),e.t<.3?e.t/.3*.45:Math.max(0,.45-(e.t-.3)*.35)],.5);K.at(1.6,()=>{if(me.o===o0)gemsFill(me,0)})};
MV.bloody_valkyrie=(K,me)=>{S3.hooks.bloody_valkyrie(K,me);return .3};

// win: she raises the lance high over her head, plumes flared, and laughs with her head thrown back
S3.wins=S3.wins||{};S3.wins.shalltear=(K,me)=>{K.pose(me,{aR:-2.9,aRz:.15,aRf:-.2,gx:-.3,aL:-.6,aLz:-.7,aLf:-.4,look:-.4,lean:-.12});gemsFill(me,1);
 K.add(K.group(),(e)=>{if(!me.b||!me.b.plL)return false;me.b.plL.rotation.y=.35+.35*Math.min(1,e.t*3);me.b.plR.rotation.y=-.35-.35*Math.min(1,e.t*3);if(me.b.head)me.b.head.rotation.z=Math.sin(e.t*14)*.03;return e.t<3})};

S3.meta=Object.assign(S3.meta||{},{ainz_spuit:{d:.46,len:1.7},shalltear_blood:{d:.6,len:1.8,k:'quick'},shalltear_frenzy:{d:.42,len:1.9,k:'big'},shalltear_einherjar:{d:1.0,len:2.3,k:'big'},shalltear_recovery:{d:.5,len:1.7,k:'quick'},bloody_valkyrie:{d:.3,len:1.6}});
})();
