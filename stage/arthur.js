// Arthur Boyle (Fire Force), Shinra's sparring rival: the self-styled Knight King of Company 8. His ground is the yard of
// Company 8's church headquarters on a clear day.
// Look (the cards): golden hair parted over the brow with one sprig tied up on top, blue eyes, Company 8 bunker gear
// in black with the grey inner suit and holed grey collar, black gloves. Excalibur: a chunky metal hilt Vulcan built; Arthur's plasma pours out of it as a
// long crackling white-blue blade. The more he believes he is a knight, the stronger it gets.
// No text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.shn||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fr||!S3.dn||!S3.jw)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;const {REST}=S3.dk;const {cap,healGlow}=S3.sai;const {glowBox,slash,burnAt}=S3.jw;const {runTo}=S3.dn;const {blast,body}=S3.shn;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
const SK=0xf4dcc4,HAIR=0xf0c848,HAIR2=0xe2b63e,JK=0x1a1a22,JK2=0x262630,SHIRT=0xf2f2f0,GREY=0x8a8d96,GREY2=0x6a6d76,PL=0x9ae0ff,PL2=0xe8f8ff;

F.arthur={height:1.8,build:K=>{const {g,b}=body(K,{top:JK,pants:JK,sleeve:JK,cuff:JK,skin:SK,eye:0x3a9ae8,eh:.04,browTilt:-.12,mouth:0xb07060,bw:.37,bd:.23,shoe:0x1a1a1a});
 // Fully 3D, built like Shinra: Company 8 bunker gear (the same lofted coat, trousers, boots and pale blue reflective
 // bands as Shinra) in Arthur's black, with the grey inner suit showing down the front, the tall grey collar with its
 // round holes, the hood lying behind the neck, black gloves; a smooth face and golden hair parted over the brow,
 // falling past the ears, gathered into one sprig standing up on top (as on his card)
 S3.shn.bunkerLoft(K,b);
 const RE={0x30343e:JK,0x272b36:0x14141a,0x3d4552:GREY2,0x1a1a1e:0x111114,0x141418:0x101012};
 for(const p of [b.body,b.aL,b.aR,b.aLf,b.aRf,b.lL,b.lR,b.lLk,b.lRk,b.lLft,b.lRft])p.traverse(m=>{if(m.isMesh&&m.material&&m.material.color){const c=RE[m.material.color.getHex()];if(c!==undefined){m.material=m.material.clone();m.material.color.setHex(c)}}});
 const B=b.body;B.children.filter(m=>m.isMesh&&m.material.color&&m.material.color.getHex()===GREY2).forEach(m=>B.remove(m));
 // grey inner suit down the open front, with two rows of buttons; the coat edges either side
 B.add(K.loft([[.06,.08,.03,.135],[.3,.092,.03,.142],[.5,.095,.03,.14],[.58,.08,.03,.125]],GREY,12,.6));
 
 for(const sd of [-1,1])B.add(K.tube([[sd*.1,.05,.14],[sd*.115,.3,.145],[sd*.12,.5,.14],[sd*.135,.6,.11]],.034,.034,JK,6,20));
 // tall grey collar ringed with round holes
 const C=K.loft([[.6,.13,.11,-.005],[.67,.115,.1,-.005],[.76,.1,.09,0],[.8,.1,.09,0]],GREY,20,.8);B.add(C);
 for(let k=0;k<7;k++){const a=-1.2+k*.4;B.add(K.ell(.02,.022,.008,0x82858e,Math.sin(a)*.1,k%2?.725:.685,Math.cos(a)*.09+.004))}
 // the hood, bunched behind the neck and shoulders
 B.add(K.loft([[.56,.2,.07,-.13],[.66,.19,.08,-.14],[.74,.15,.07,-.15],[.79,.08,.04,-.15]],JK,16,.7));
 // face: smooth skin, blue eyes looking hard, a small frown
 const H=b.head;H.children.slice().filter(m=>m.isMesh).forEach(m=>H.remove(m));
 H.add(K.loft([[.334,.057,.063,-.017],[.308,.102,.095,-.013],[.271,.122,.113,-.007],[.216,.130,.128,-.004],[.164,.130,.129,0],[.117,.124,.122,.007],[.075,.105,.108,.02],[.035,.075,.089,.028],[.013,.048,.065,.035],[.001,.034,.041,.034]],SK,20,.85));
 for(const sd of [-1,1]){H.add(K.ell(.036,.032,.012,0xffffff,sd*.054,.165,.117),K.ell(.027,.03,.012,0x3a8ad0,sd*.05,.163,.125));
  const br=K.tube([[sd*.022,.205,.128],[sd*.05,.212,.126],[sd*.08,.204,.118]],.016,.014,0xc8a050,5);H.add(br)}
 H.add(K.ell(.012,.022,.012,0xe8c8ae,0,.13,.135),K.tube([[-.024,.07,.115],[0,.076,.118],[.024,.07,.115]],.012,.012,0xc08a78,5));
 // hair: a full cap, the parting over the brow, long sides past the ears, and the sprig on top
 const HR=K.group();
 HR.add(K.loft([[.2,.14,.14,-.012],[.27,.135,.132,-.012],[.32,.112,.11,-.016],[.355,.07,.072,-.02],[.37,0,0,-.02]],HAIR,20,.9));
 HR.add(K.loft([[.06,.1,.08,-.06],[.14,.138,.12,-.04],[.21,.142,.138,-.02]],HAIR2,20,.9,false));
 for(const sd of [-1,1]){for(let k=0;k<4;k++){const x=sd*(.015+k*.022);HR.add(K.tube([[x*.4,.35,.08],[x*1.6+sd*.02,.3,.125],[x*1.8+sd*.035,.22,.125],[sd*(.115+k*.008),.12-k*.012,.09-k*.02]],.034-k*.003,.018,HAIR,7))}
  HR.add(K.tube([[sd*.12,.27,.0],[sd*.145,.18,.02],[sd*.14,.06,.02]],.035,.012,HAIR,7))}
 const SP=K.group();SP.position.set(0,.35,-.02);HR.add(SP);SP.add(K.ell(.035,.02,.035,HAIR2,0,0,0));
 SP.add(K.tube([[0,0,0],[0,.08,-.02],[.03,.15,.0],[.07,.17,.05],[.09,.14,.08]],.03,.006,HAIR,8));
 b.hair=HR;H.add(HR);g.userData.b=b;return g}};

// Excalibur: the hilt, with a plasma blade that can switch on and off, and grow
function excalibur(K){const g=K.group(K.box(.08,.08,.3,0x6a6a72,0,0,.02),K.box(.09,.09,.06,0x3a3a42,0,0,-.13),K.box(.22,.06,.08,0x8a8a92,0,0,.19),K.box(.1,.1,.06,0x3a3a42,0,0,.24));
 const bl=K.group();bl.position.z=.27;const core=glowBox(K,.1,.05,1,PL2,0,0,.5,.95),glow=glowBox(K,.22,.12,1.04,PL,0,0,.5,.55);bl.add(glow,core);bl.scale.set(1,1,.01);bl.visible=false;g.add(bl);g.userData.blade=bl;g.userData.edge=K.V(1,0,0);g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
// switch the blade on (it shoots out) or off; L = length in metres
function blade(K,ex,on,L=1.2){const bl=ex.userData.blade;if(!bl)return;const s0=bl.scale.z;bl.visible=true;K.add(K.group(),(e)=>{if(!bl.parent)return false;const k=ease(clamp01(e.t/.15));bl.scale.z=Math.max(.01,on?s0+(L-s0)*k:s0*(1-k));bl.children[0].material.opacity=.45+Math.random()*.2;
 if(on&&Math.random()<.35){ex.updateMatrixWorld(true);const p=bl.localToWorld(K.V(0,0,Math.random()));const s=glowBox(K,.03,.12,.03,PL2,0,0,0,.95);s.position.copy(p);s.rotation.set(Math.random()*3,Math.random()*3,0);K.add(s,(e2)=>{s.material.opacity=.95*(1-e2.t/.12);return e2.t<.12})}if(!on&&k>=1){bl.visible=false;return false}return on?e.t<4:true})}
// plasma sparks/arcs bursting at a point
function sparks(K,p,n=8){for(let i=0;i<n;i++){const a=K.V((Math.random()-.5),(Math.random()-.2),(Math.random()-.5)).normalize();let q=p.clone();for(let j=0;j<3;j++){const q2=q.clone().addScaledVector(a,.25).add(K.V((Math.random()-.5)*.15,(Math.random()-.5)*.15,(Math.random()-.5)*.15));const d=q2.clone().sub(q);const s=glowBox(K,.035,.035,d.length(),i%2?PL:PL2,0,0,0,.95);s.position.copy(q).addScaledVector(d,.5);s.lookAt(q2);K.add(s,(e)=>{s.material.opacity=.95*(1-e.t/.2);return e.t<.2});q=q2}}}
S3.art={excalibur,blade,sparks};
const armEx=(K,me)=>{let ex=me.b.excal;if(!ex){ex=excalibur(K);me.b.aRf.add(ex);ex.position.set(0,-.42,0);ex.rotation.x=Math.PI/2;me.b.excal=ex}return ex};

// Excalibur · Plasma Burst (the card: Arthur levelling Excalibur, its blade blazing blue on a sunny rooftop): he draws,
// the plasma blade springs out, he raises it high and it swells to twice its length, crackling - then he charges and
// brings it down in one huge cut that bursts into white-blue plasma
MV.arthur_plasma=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,2.4);const ex=armEx(K,me);
 K.at(.1,()=>{if(me.o===o0)blade(K,ex,true,1.2)});K.at(.7,()=>{if(me.o===o0)blade(K,ex,true,2.4)});
 runTo(K,me,spotBy(K,me,foe,1.7),1.05,.22,2.0);
 S3.sword.cut(K,me,[[.1,{h:[.35,-.1,.5],d:[0,.3,1]}],[.55,{h:[.15,.85,-.05],d:[-.05,1,-.15],two:1,ease:'io',lean:-.2,look:-.2}],[1.0,{h:[.12,.88,-.12],d:[0,.9,-.4],two:1,lean:-.22}],[1.3,{h:[.05,.25,.95],d:[0,-.2,1],two:1,ease:'snap',lean:.35,crouch:.25}],[1.42,{h:[0,-.4,.65],d:[0,-.95,.3],two:1,ease:'out',lean:.35,crouch:.3}],[2.0,{h:[.35,-.1,.5],d:[0,.2,1]}]],{grip:ex,style:{w:1.0}});
 K.lamp(0x6ac8ff,(e)=>e.t<2.3&&[K.chest(me).add(K.V(0,1,0)),e.t<.6?0:e.t<1.3?(e.t-.6)*.6:Math.max(0,.42-(e.t-1.3)*.5)],.5);
 K.at(1.32,()=>{const p=K.chest(foe);K.impact(.26,4.2);K.knock(foe,2.4,.6,.6);slash(K,p,f,0,PL2,2.2,.45,.12);blast(K,p,1.6,{col:PL,ring:PL,smoke:0x4a5a6a});sparks(K,p,14);K.scorch(foe.pos.clone().setY(.03),1.2)});
 K.at(2.1,()=>{if(me.o===o0)blade(K,ex,true,1.2)});K.hop(me,home,2.0,.35,.4);return 1.32};

// Knight King Delusion (story, every 8 s): Arthur thrusts Excalibur at the sky and believes even harder - a ghostly
// crown and cape of his knightly fantasy shimmer round him and the plasma blade grows longer and brighter
MV.knight_king=(K,me)=>{const o0=me.o;hold(K,me,1.6);const ex=armEx(K,me);K.at(.05,()=>{if(me.o===o0)blade(K,ex,true,1.8)});
 swing(K,me,[[0,REST],[.3,{aR:-2.9,aRz:-.15,aRf:-.1,look:-.3,lean:-.1}],[1.2,{aR:-2.9,aRz:-.15,aRf:-.1,look:-.3,lean:-.1}],[1.5,REST]],{hold:.05,rate:20});
 K.at(.35,()=>{if(me.o!==o0)return;me.o.updateMatrixWorld(true);const cr=K.group();for(let i=0;i<5;i++){const a=i/5*6.28;cr.add(K.box(.08,.14,.08,0xffe070,Math.cos(a)*.17,.08,Math.sin(a)*.17))}cr.add(K.cyl(.18,.18,.06,0xffe070,0,0,0,10));cr.traverse(m=>{if(m.isMesh){m.material=K.BM(0xffe070,.7);m.castShadow=false}});me.b.head.add(cr);cr.position.set(0,.4,0);
  const cape=K.box(.5,1.1,.03,0xc83a4a,0,-.15,-.2);cape.material=K.BM(0xc83a4a,.55);cape.castShadow=false;me.b.body.add(cape);cape.position.set(0,.2,-.17);
  K.add(K.group(),(e)=>{const k=Math.min(1,e.t/.3,(1.2-e.t)/.3);cr.traverse(m=>{if(m.isMesh)m.material.opacity=.7*k});cape.material.opacity=.55*k;cape.rotation.x=.15+Math.sin(e.t*8)*.08;if(e.t>=1.2){cr.parent&&cr.parent.remove(cr);cape.parent&&cape.parent.remove(cape);return false}return true});K.aura(me,.6,.3,0xf0d060,0xfff4c8)});
 K.at(1.4,()=>{if(me.o===o0)blade(K,ex,true,1.2)});return .5};
S3.hooks=S3.hooks||{};S3.hooks.knight_king=(K,me,foe)=>{if(me&&me.b)MV.knight_king(K,me,foe)};
S3.wins=S3.wins||{};S3.wins.arthur=(K,me)=>{const ex=armEx(K,me);blade(K,ex,true,1.6);K.pose(me,{aR:-2.9,aRz:-.15,aRf:-.1,aL:-.3,aLz:.4,look:-.25,lean:-.08,twist:.2})};

// ---------- ground: the yard of Company 8's church headquarters, a clear day ----------
// a paved yard with painted lines and worn patches; the old brick church with its tall spire and cross, arched windows,
// big front doors; the garage with Matchbox parked inside; a fence with trees; Tokyo roofs beyond and the great
// Amaterasu tower far off
G.company8=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x8ac4ec);K.sun(0xfff4e0,.85,[4,12,-6]);K.hemi(0xcfe6ff,0x6a6058,.62);
 const far=new T.Mesh(new T.PlaneGeometry(140,140),K.M(0x6e6a62));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);K.world(K.box(28,.3,32,0x7a766e,-4,-.15,0));
 {const c=[];for(let i=0;i<420;i++){const x=-14+r()*22,z=-15+r()*30,s=.15+r()*.35;c.push([s,.02,s,[0x7e7a72,0x76726a,0x86827a,0x6e6a64][Math.floor(r()*4)],x,.012,z])}for(let z=-12;z<12;z+=3)c.push([.12,.015,2,0xe8e4d8,2.6,.014,z]);c.push([10,.015,.12,0xe8e4d8,-2,.014,-9],[10,.015,.12,0xe8e4d8,-2,.014,9]);K.scatter(c)}
 // the church: brick nave, buttresses, arched windows with coloured glass, a big arched door, a tall spire with a cross
 {const g=K.group();g.position.set(-10.2,0,1);K.world(g);const BR=0x9a5a44,ST=0xd8ccb8;g.add(K.box(4,9,10,BR,0,4.5,0),K.box(4.3,.4,10.3,ST,0,9.2,0));const roof=K.cone(7.2,3.4,0x4a4a54,0,11,0,4);roof.scale.set(.42,1,1);roof.rotation.y=Math.PI/4;g.add(roof);
  for(let i=0;i<4;i++){const z=-3.6+i*2.4;g.add(K.box(.3,8.6,.5,ST,2.1,4.3,z+1.2>4.9?4.9:z+1.2));g.add(K.box(.06,3.0,1.1,0x2a3a5a,2.02,5.0,z),K.cyl(.55,.55,.07,0x2a3a5a,2.02,6.5,z,10).rotateZ(Math.PI/2));for(let k=0;k<3;k++)g.add(glowBox(K,.03,.8,.3,[0xd85a4a,0x4a8ad8,0xe8c050][k],2.07,4.2+k*.9,z+(k-1)*.3,.5))}
  const tw=K.group();tw.position.set(0,0,-6.4);g.add(tw);tw.add(K.box(3.4,15,3.4,BR,0,7.5,0),K.box(3.7,.4,3.7,ST,0,15.2,0),K.box(.06,2.2,1.4,0x1a1a1e,1.72,12.5,0),K.cyl(.7,.7,.07,0x1a1a1e,1.72,13.6,0,10).rotateZ(Math.PI/2));const sp=K.cone(2.6,7,0x4a4a54,0,18.8,0,4);sp.rotation.y=Math.PI/4;tw.add(sp);tw.add(K.box(.25,2.2,.25,0xe8e4d8,0,23.3,0),K.box(1.2,.25,.25,0xe8e4d8,0,23.7,0));
  g.add(K.box(.1,3.4,2.2,0x5a3a24,2.02,1.7,2.6),K.cyl(1.1,1.1,.1,0x5a3a24,2.02,3.4,2.6,12).rotateZ(Math.PI/2),K.box(1.2,.3,3.2,ST,2.6,.15,2.6),K.box(.8,.3,2.8,ST,3.2,.05,2.6))}
 // the garage beside it with Matchbox inside
 {const g=K.group();g.position.set(-10.7,0,-11);K.world(g);g.add(K.box(5,5,6,0xb8b0a0,0,2.5,0),K.box(5.3,.3,6.3,0x6a6a6a,0,5.15,0),K.box(.1,4.2,4.6,0x2a2a2c,2.52,2.1,0),K.box(.12,.6,4.8,0x9a9488,2.5,4.5,0));const mb=S3.shn.matchboxBuild(K);mb.position.set(6.2,0,.6);mb.rotation.y=Math.PI/2;mb.scale.setScalar(.92);g.add(mb);mb.userData.lamps.forEach(l=>l.visible=false)}
 // fence along the far side, trees, a training corner (tyres, a dummy), a hydrant
 for(let z=-14;z<=14;z+=2){K.world(K.box(.08,1.8,.08,0x5a5a62,-15,.9,z));if(z<14)K.world(K.box(.03,1.6,2,0x8a8a92,-15,.9,z+1))}
 for(const [x,z] of [[-15.5,7],[-16,11],[-7,13.5],[-2,-14]]){const t=K.group();t.position.set(x,0,z);K.world(t);t.add(K.cyl(.18,.25,3,0x5a4030,0,1.5,0,7));for(let i=0;i<5;i++){const s=K.box(1.6,1.2,1.6,i%2?0x4a8a3a:0x3a7a32,(r()-.5)*1.2,3.3+r()*1.2,(r()-.5)*1.2);s.rotation.y=r()*3;t.add(s)}}
 for(const [x,z] of [[-6,10.5],[-5.4,10.8],[-6.3,11.4]]){const ty=K.cyl(.45,.45,.25,0x1a1a1a,x,.13,z,10);K.world(ty)}{const d=K.group();d.position.set(-7.5,0,-7);K.world(d);d.add(K.cyl(.06,.06,1,0x6a4a2a,0,.5,0,6),K.box(.5,.7,.3,0xc8a878,0,1.3,0),K.box(.28,.28,.28,0xc8a878,0,1.82,0),K.box(.9,.12,.12,0xc8a878,0,1.45,0))}
 K.world(K.cyl(.14,.16,.7,0xc83030,-9,.35,-6,8));
 /* the yard's working kit: a flagpole, hose reels on a rack, hose drying on a line, a bench, a water tank and an open drain grate; a low brick boundary wall with railings on the street side, a gate, and the street with a parked car and a phone box beyond */
 {const fp=K.group();fp.position.set(-7.2,0,6.2);K.world(fp);fp.add(K.cyl(.07,.09,8,0xd8d8dc,0,4,0,8),K.box(.6,.3,.6,0x8a8a8a,0,.15,0));const fl=K.box(.02,.9,1.4,0xc83a2a,0,7.4,.72);fl.castShadow=false;fp.add(fl);K.ambient(null,(t)=>{fl.rotation.y=Math.sin(t*2.1)*.18;fl.updateMatrix();fl.updateMatrixWorld(true)})}
 {const rk=K.group();rk.position.set(-7.6,0,-4.6);K.world(rk);rk.add(K.box(.1,1.6,2.6,0x5a5a62,0,.8,0),K.box(.6,.08,2.6,0x5a5a62,.2,1.6,0));for(const z of [-.8,0,.8]){const h=K.cyl(.42,.42,.24,0xc8a040,.32,1.0,z,12);h.rotation.x=Math.PI/2;rk.add(h,K.cyl(.12,.12,.26,0x3a3a3a,.32,1.0,z,8).rotateX(Math.PI/2))}}
 {for(const x of [-7.9,-3.9])K.world(K.box(.06,2.2,.06,0x5a5a62,x,1.1,-14.2));K.world(K.box(4.06,.03,.03,0x3a3a3a,-5.9,2.15,-14.2));for(let i=0;i<5;i++){const h=K.box(.18,1.3,.05,0xc8a040,-7.4+i*.75,1.5,-14.18);h.castShadow=false;K.world(h)}}
 {const b=K.group();b.position.set(-6.8,0,9.6);K.world(b);b.add(K.box(.5,.08,1.8,0x8a6a44,0,.48,0),K.box(.08,.5,1.8,0x8a6a44,-.22,.78,0));for(const z of [-.75,.75])b.add(K.box(.4,.45,.08,0x3a3a40,0,.22,z))}
 {const wt=K.group();wt.position.set(-8.4,0,12.4);K.world(wt);wt.add(K.cyl(1.1,1.1,2.4,0x8aa0aa,0,2.2,0,12),K.cyl(1.15,1.15,.12,0x6a7a84,0,3.45,0,12));for(const [x,z] of [[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])wt.add(K.box(.12,1,.12,0x5a5a62,x,.5,z))}
 K.world(K.box(.6,.012,1.4,0x3a3a40,1.2,.03,-10.4));
 {const c=[];for(let z=-22;z<14;z+=.5)for(let y=0;y<4;y++)c.push([.42,.2,.48,[0x9a5a44,0x8a4e3a,0xa8644c][(Math.floor(z*2)+y)%3],7.4,.11+y*.21,z+(y%2)*.25]);K.scatter(c);K.world(K.box(.56,.08,36,0xd8ccb8,7.4,.88,-4));
  for(let z=-22;z<14;z+=.36){if(z>-3.6&&z<-1.2)continue;K.world(K.box(.04,.7,.04,0x2a2a30,7.4,1.27,z))}K.world(K.box(.05,.05,36,0x2a2a30,7.4,1.6,-4));
  for(const z of [-3.7,-1.1])K.world(K.box(.4,1.9,.4,0xd8ccb8,7.4,.95,z));
  const pv=[];for(let x=7.8;x<10.6;x+=.5)for(let z=-24;z<14;z+=.5)pv.push([.48,.06,.48,(Math.floor(x*2)+Math.floor(z*2))%2?0xa8a49a:0x9c988e,x,.03,z]);K.scatter(pv);K.world(K.box(.18,.16,38,0x8a8680,10.7,.08,-5));K.world(K.box(8,.04,40,0x3a3a40,14.8,.02,-5));
  const car=K.group();car.position.set(11.8,0,-9);K.world(car);car.add(K.box(1.7,.7,4.2,0x2a4a7a,0,.55,0),K.box(1.5,.55,2.2,0x2a4a7a,0,1.15,-.2),K.box(1.52,.44,2.0,0x9ab4c8,0,1.15,-.2));for(const [x,z] of [[-.8,-1.3],[.8,-1.3],[-.8,1.3],[.8,1.3]]){const w=K.cyl(.34,.34,.22,0x1a1a1a,x,.34,z,10);w.rotation.z=Math.PI/2;car.add(w)}
  const pb=K.group();pb.position.set(9.6,0,-17);K.world(pb);pb.add(K.box(.9,2.3,.9,0x3a8a4a,0,1.15,0),K.box(.86,1.6,.86,0x9ab4c8,0,1.25,0),K.box(.96,.18,.96,0x2a6a3a,0,2.38,0))}
 // Tokyo beyond: low buildings with red and grey roofs, and the Amaterasu tower on the horizon
 {const c=[];for(let i=0;i<26;i++){const x=-20-r()*14,z=-30+r()*60,w=3+r()*4,h=4+r()*9;c.push([w,h,w,[0xd8d0c4,0xc8c0b4,0xe0d8cc,0xb8b4ac][Math.floor(r()*4)],x,h/2,z],[w+.3,.4,w+.3,r()<.5?0xb84a3a:0x5a5a62,x,h+.2,z]);for(let k=0;k<4;k++)c.push([.1,.7,.6,0x5a7a9a,x+w/2+.05,1.6+r()*(h-2.5),z+(r()-.5)*(w-.8)])}K.scatter(c)}
 {const t=K.group();t.position.set(-60,0,-22);K.world(t);t.add(K.cyl(1.6,3.2,70,0xe8e4dc,0,35,0,10),K.cyl(5,5,1.6,0xd8d4cc,0,50,0,16),K.cyl(3.6,3.6,1.2,0xd8d4cc,0,62,0,16),K.cone(1.6,10,0xe8e4dc,0,75,0,8));t.add(glowBox(K,.6,8,.6,0xfff0c0,0,58,3.2,.6))}
 // a few clouds
 for(let i=0;i<6;i++){const cl=K.group();cl.position.set(-40-r()*30,30+r()*12,-40+r()*80);for(let k=0;k<4;k++){const b=K.box(4+r()*4,1.4,3+r()*3,0xffffff,(k-1.5)*3,r(),r()*2);b.material=K.BM(0xffffff,.85);b.castShadow=false;cl.add(b)}K.world(cl)}K.fog(0x9ac4e0,40,100)};
// MID-1214: the middle of the fight view was bare floor (the arena's dressing sits outside the camera); low detail
// from the show here, kept off the line between the fighters
S3.dress('company8',K=>{const T=K.T,r=K.rnd,c=[];
 /* drill gear left out on the yard: a coiled hose with its brass nozzle, an extinguisher, a fire bucket, cones for the
    drill, a wet patch from the hose and a scorch mark from a training burn */
 {const g=K.group();g.position.set(-5.9,0,-2.1);K.world(g);for(const [R,y] of [[.44,.06],[.3,.1]]){const t=new T.Mesh(new T.TorusGeometry(R,.07,6,18),K.M(0xb8342a));t.rotation.x=-Math.PI/2;t.position.y=y;t.castShadow=true;g.add(t)}
  let px=.44,pz=0,a=1.2;for(let k=0;k<5;k++){a-=.35;const nx=px+Math.cos(a)*.3,nz=pz+Math.sin(a)*.3,sg=K.box(.32,.1,.13,0xb8342a,(px+nx)/2,.05,(pz+nz)/2);sg.rotation.y=-a;g.add(sg);px=nx;pz=nz}
  const nzl=K.cyl(.04,.07,.24,0x2a2a2a,px+Math.cos(a)*.12,.06,pz+Math.sin(a)*.12,8);nzl.rotation.order='YXZ';nzl.rotation.y=-a;nzl.rotation.z=Math.PI/2;g.add(nzl)}
 {const g=K.group();g.position.set(-6.7,0,-3.1);K.world(g);g.add(K.cyl(.13,.13,.56,0xc83030,0,.28,0,10),K.cyl(.05,.07,.1,0x1a1a1a,0,.61,0,8),K.box(.22,.04,.05,0x1a1a1a,.08,.66,0))}
 K.world(K.cyl(.17,.13,.32,0xc83030,2.7,.16,1.5,10));K.world(K.cyl(.15,.15,.02,0x6a8ab0,2.7,.31,1.5,10));
 for(let i=0;i<3;i++){const g=K.group();g.position.set(-5.4+i*1.1,0,-5.4);K.world(g);g.add(K.box(.36,.04,.36,0xd8602a,0,.02,0),K.cone(.15,.48,0xe8702a,0,.28,0,10),K.cyl(.1,.11,.07,0xf0f0ea,0,.26,0,10))}
 c.push([1.8,.012,1.2,0x5c5852,-3.1,.02,-7.2,.4],[1.1,.012,.8,0x5c5852,-2.3,.02,-6.4,-.3],[.7,.012,.5,0x56524c,-3.9,.02,-7.9,.9]);
 for(let i=0;i<7;i++){const w=.4+r()*.6;c.push([w,.012,w*.7,[0x3a3632,0x46423c,0x2e2a28][i%3],3.3+(r()-.5)*1.3,.022,-2.0+(r()-.5)*1.1,r()*3])}
 K.scatter(c)});
S3.groundFor=Object.assign(S3.groundFor||{},{'Arthur Boyle':'company8'});

S3.meta=Object.assign(S3.meta||{},{arthur_plasma:{d:1.32,len:2.4,k:'big'},knight_king:{d:.5,len:1.6,k:'quick'}});
// keep excalibur + sparks too: Shinra's Arthur friend card uses them (overwriting S3.art left him with no sword and crashed)
S3.art={excalibur,blade,sparks,armEx};
})();
