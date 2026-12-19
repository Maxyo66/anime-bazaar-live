// Victor's monsters on the pixel stage (Undead Unluck): the UMA Beasts and Billy. Both fight in Victor's 1865
// Washington night street.
// UMA Beasts = UMA Autumn (the owner 12-11): the giant pink insectoid UMA of the Autumn quest (see the build below).
// Billy (anime): tall, long dark-brown hair swept back to the shoulders, green-tinted sunglasses, stubble, a black suit
// jacket over an open white shirt and a loose red tie, a big black revolver in each hand. Unfair Revolvers: both guns
// levelled, alternating shots. Unfair Gambit: arms folded, and his Unfair turns the world over: a pane of light in
// front of him flips end over end. Ricochet Shot: one bullet that bounces off the street and the air itself, glancing
// round in bright lines until it finds the enemy. No text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.dn||!S3.jw||!S3.fr)return;const F=S3.figs,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox}=S3.tj;const {fwd}=S3.ed;const {REST}=S3.dk;const {person,cap}=S3.sai;const {glowBox}=S3.jw;const {runTo}=S3.dn;const {strand}=S3.fr;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};

// ---------------- UMA Beasts = UMA Autumn ----------------
// UMA Autumn (anime ep 9-11, the card art): a GIANT insectoid UMA, many times a man's height. A huge egg-shaped pink
// skull of plates, ringed with round knob eyes (six) that it can shut under bone; no lips, one wide flat grin of
// square teeth that opens on a pink tongue. A thick segmented neck from a ribbed, muscle-striped thorax; a great
// banded abdomen behind; six bony insect legs with knobbed joints planting it; two enormous bony pincer arms held
// up and out like a mantis, curved horns rising off the shoulders. Exoskeleton tough enough to shrug off Andy.
const PK=0xe29aa6,PK2=0xc27c8a,PK3=0xf2c0c6,PKD=0x8e4c5c,TOOTH=0xf2ecde,GUM=0x4a1420,TNG=0xe8788c,EYEW=0xf4eef0,PUP=0x9a1828;
const {surfOf,shell,flush}=S3.zk;
// a limb segment along -y: knobbed ends, waisted middle, faceted
function seg(K,acc,len,r0,r1,col,rows=6,n=9){shell(K,acc,col,surfOf(K,[[0,.02],[r0*.8,-.03*len],[r0*1.08,-.12*len],[(r0+r1)*.42,-.5*len],[r1*1.12,-.86*len],[r1*.85,-.97*len],[0,-len-.02]],1,1),rows,n,.006*len)}
// a static bone from A to B (in par's space): a group at A whose -y points at B
function boneAB(K,par,A,B,r0,r1,col){const g=K.group();g.position.copy(A);const d=B.clone().sub(A),L=d.length();g.quaternion.setFromUnitVectors(K.V(0,-1,0),d.normalize());par.add(g);const acc=new Map();seg(K,acc,L,r0,r1,col);flush(K,acc,g);return g}
// a curved horn / claw: tapering faceted segments bending as they go
function horn(K,par,len,r,bend,col,n=4){let p=par;for(let i=0;i<n;i++){const s=K.group();s.position.y=i?-len/n:0;s.rotation.x=i?bend:0;p.add(s);const acc=new Map();const r0=r*(1-i/n),r1=r*(1-(i+1)/n)+.01;
  shell(K,acc,col,surfOf(K,[[0,.01],[r0,-.02],[(r0+r1)/2*1.05,-len/n*.5],[r1,-len/n],[0,-len/n-.01]],1,1),3,7);flush(K,acc,s);p=s}return p}
function autumnBuild(K){const g=K.group(),b={};const acc=new Map();
 b.body=K.group();b.body.position.y=1.6;g.add(b.body);
 // thorax: a ribbed barrel, muscle striations darker in the grooves between the rib plates
 const th=surfOf(K,[[0,-.75],[.5,-.68],[.78,-.42],[.88,-.05],[.84,.3],[.66,.58],[.34,.74],[0,.78]],1.3,1.05);
 shell(K,acc,(u,a)=>Math.cos(a)>.2?(Math.floor(u*9+Math.sin(a*3)*.4)%2?PK:PK2):(Math.floor(a*5)%2?PKD:PK2),th,10,16,.02);flush(K,acc,b.body);
 for(let i=0;i<5;i++){const r=K.cyl(.9-i*.07,.92-i*.07,.08,PK3,0,-.45+i*.24,.06,14);r.scale.z=.88;r.rotation.x=.08;b.body.add(r)}
 // abdomen: a huge banded egg trailing behind and down
 const ab=K.group();ab.position.set(0,-.05,-.75);ab.rotation.x=-1.85;b.body.add(ab);
 shell(K,acc,(u)=>Math.floor(u*8)%2?PK:PK2,surfOf(K,[[0,0],[.7,-.15],[1.0,-.6],[1.05,-1.2],[.9,-1.8],[.55,-2.25],[0,-2.4]],1.05,.92),12,16,.03);flush(K,acc,ab);
 for(let i=1;i<7;i++){const r=K.cyl(1.0,1.0,.06,PK3,0,-.3*i,0,16);const s=Math.sin(Math.min(1,i/7)*Math.PI)*.12+.9;r.scale.set(s*(1.05-i*.05),1,s*(.95-i*.05));ab.add(r)}
 // six insect legs off the thorax sides: femur up and out to a knobbed knee, tibia down to a hooked foot
 b.legs=[];for(const sd of [-1,1])for(const [z,k] of [[.45,1.1],[-.15,1.25],[-.75,1.05]]){const H=K.V(sd*.62,.1,z),Kn=K.V(sd*1.85,.75*k,z*1.6+.15),F=K.V(sd*2.55,-1.6,z*2.2+.2);
  const lg=K.group();b.body.add(lg);boneAB(K,lg,H,Kn,.36,.28,PK);boneAB(K,lg,Kn,F,.27,.12,PK2);lg.add(K.ball(.33,PK3,Kn.x,Kn.y,Kn.z,0));const c=K.cone(.1,.32,PK3,F.x,F.y+.1,F.z,5);c.rotation.x=Math.PI;lg.add(c);b.legs.push(lg)}
 // horns: two great curved horns off the shoulders, rising up and back
 for(const sd of [-1,1]){const hg=K.group();hg.position.set(sd*.72,.55,-.1);hg.rotation.set(-2.6,0,sd*-.55);b.body.add(hg);horn(K,hg,1.5,.2,-.22,PK3,5)}
 // neck: ringed segments from the top of the thorax to the skull (placed every frame by the idle so it can stretch)
 b.neck=[];for(let i=0;i<5;i++){const n=K.cyl(.5-i*.02,.54-i*.02,.3,i%2?PK:PK2,0,0,0,10);n.add(K.cyl(.57-i*.02,.57-i*.02,.06,PK3,0,.12,0,10));b.body.add(n);b.neck.push(n)}
 b.neckBase=K.V(0,.6,.35);b.neckDir=K.V(0,.78,.62).normalize();b.neckL=1.55;
 // the head: the egg skull above the grin, a separate lipless jaw below it
 b.head=K.group();b.head.scale.setScalar(1.55);b.body.add(b.head);
 const sk=surfOf(K,[[0,0],[.5,.02],[.6,.25],[.62,.55],[.56,.9],[.42,1.18],[.22,1.36],[0,1.42]],1,.86,p=>{if(p.z>.4)p.z=.4+(p.z-.4)*.3});
 shell(K,acc,(u,a)=>{const x=Math.sin(a),pan=Math.floor(u*5)+Math.floor((x+1)*2.2);return pan%3===0?PK3:PK},sk,10,16);flush(K,acc,b.head);
 // plate seams and the cross on the brow (raised strips, off the surface)
 b.head.add(K.box(.025,.55,.03,PKD,0,.85,.47),K.box(.3,.025,.03,PKD,0,1.0,.46),K.box(.7,.025,.03,PKD,0,.55,.465),K.box(.025,.3,.03,PKD,-.28,.72,.455),K.box(.025,.3,.03,PKD,.28,.72,.455));
 // six round knob eyes ringing the face, each with a bone lid that can close over it
 b.lids=[];for(const [x,y,z] of [[-.36,1.05,.37],[.36,1.05,.37],[-.48,.72,.38],[.48,.72,.38],[-.45,.38,.4],[.45,.38,.4]]){const e=K.group();e.position.set(x,y,z);e.rotation.y=x*.9;b.head.add(e);
  const rim=K.cyl(.13,.14,.1,PK3,0,0,0,10);rim.rotation.x=Math.PI/2;e.add(rim);const ball=K.cyl(.09,.09,.04,EYEW,0,0,.05,10);ball.rotation.x=Math.PI/2;e.add(ball,K.box(.045,.045,.02,PUP,0,0,.075));
  const lid=K.group();lid.position.z=.02;e.add(lid);const lc=K.cyl(.135,.135,.06,PK2,0,0,.06,10);lc.rotation.x=Math.PI/2;lid.add(lc);lid.scale.setScalar(.01);b.lids.push(lid)}
 // the upper teeth: one wide flat row along the bottom of the skull, the gum dark behind
 b.head.add(K.box(.86,.1,.36,GUM,0,.0,.2));for(let i=0;i<9;i++)b.head.add(K.box(.1,.16,.08,TOOTH,-.44+i*.11,-.05,.4-Math.abs(i-4)*.012));
 b.jaw=K.group();b.jaw.position.set(0,-.02,-.25);b.head.add(b.jaw);
 shell(K,acc,PK,surfOf(K,[[0,-.36],[.42,-.32],[.56,-.2],[.58,-.06],[0,-.04]],1,.95,p=>{p.z+=.22;if(p.z>.62)p.z=.62}),4,14);flush(K,acc,b.jaw);
 b.jaw.add(K.box(.84,.08,.45,GUM,0,-.05,.32),K.box(.6,.06,.4,TNG,0,-.02,.3));for(let i=0;i<9;i++)b.jaw.add(K.box(.1,.15,.08,TOOTH,-.44+i*.11,.04,.62-Math.abs(i-4)*.012));
 // the pincer arms: shoulder knob, long bony upper arm, forearm with an elbow spike, a pincer of two curved claws
 for(const [sd,k] of [[-1,'L'],[1,'R']]){const a=K.group();a.position.set(sd*.95,.42,.35);b.body.add(a);a.add(K.ball(.36,PK3,0,0,0,1));seg(K,acc,1.7,.3,.24,PK);flush(K,acc,a);
  const f=K.group();f.position.y=-1.7;a.add(f);f.add(K.ball(.28,PK3,0,0,0,0));seg(K,acc,1.6,.25,.17,PK2);flush(K,acc,f);
  const sp=K.group();sp.position.set(0,.05,-.18);sp.rotation.x=-2.5;f.add(sp);horn(K,sp,.6,.12,-.25,PK3,3);
  const pin=K.group();pin.position.y=-1.6;f.add(pin);const c1=K.group();c1.position.z=.1;c1.rotation.x=-.25;pin.add(c1);horn(K,c1,.95,.16,.22,PK3,4);
  const c2=K.group();c2.position.z=-.1;pin.add(c2);horn(K,c2,.8,.13,-.25,PK,4);b['pin'+k]=c2;
  b['a'+k]=a;b['a'+k+'f']=f;f.userData.len=2.3;a.userData.len=1.7}
 g.scale.setScalar(1.9);g.traverse(m=>{if(m.isMesh)m.castShadow=true});g.userData.b=b;return g}
// rest: pincers held up and out like a mantis, a slow heave; neck stretch (f.neckOut), lids (f.lid), pincer (f.pin)
let UPV=null;
function autumnIdle(f,t,dt){if(!UPV)UPV=new f.pos.constructor(0,1,0);const b=f.b,p=f.pose;if(!b.aR)return;const k=1-Math.exp(-8*dt),br=Math.sin(t*1.3)*.04;
 // arms rest via def.rest (AREST): the pose springs ease toward it, so an idle-side ease here would only fight them and leave the arms hanging into the floor
 f.nk=(f.nk||0)+(((f.neckOut)||0)-(f.nk||0))*k;f.ld=(f.ld||0)+(((f.lid)||0)-(f.ld||0))*k;f.pn=(f.pn||0)+(((f.pin)??.35)-(f.pn||0))*Math.min(1,k*2);
 const L=b.neckL+f.nk*2.6,d=b.neckDir.clone();d.z+=f.nk*.9;d.y-=f.nk*.55;d.normalize();
 b.neck.forEach((n,i)=>{const u=(i+.5)/b.neck.length;n.position.copy(b.neckBase).addScaledVector(d,L*u);n.quaternion.setFromUnitVectors(UPV,d);n.scale.y=1+f.nk*1.4});
 b.head.position.copy(b.neckBase).addScaledVector(d,L);
 for(const l of b.lids)l.scale.setScalar(Math.max(.01,f.ld));
 b.pinR.rotation.x=-.25+f.pn*.9*-1;b.pinL.rotation.x=-.25+f.pn*.9*-1;
 if(b.jaw)b.jaw.rotation.x+=((p.jaw??0)-b.jaw.rotation.x)*k;
 // the six legs stay planted when the thorax leans or drops: they counter the lean and the crouch
 const ln=b.body.rotation.x,cr=Math.max(0,(f.pose&&f.pose.crouch)||0);b.legs.forEach((l,i)=>{l.rotation.x=-ln+Math.sin(t*1.3+i)*.012;l.position.y=cr+.18})}
F.umabeast={height:10.5,back:1.7,idle:autumnIdle,build:K=>autumnBuild(K)};

const AREST={aR:-.95,aRz:.75,aRf:-1.35,aL:-.95,aLz:-.75,aLf:-1.35,lean:0,look:0,twist:0,jaw:0,crouch:0};
const AK=o=>({...AREST,...o});F.umabeast.rest=AREST;
// the giant's own step: it shuffles its whole bulk forward (no run, no hop) and back again before it settles
function stepTo(K,me,to,t0,d){const a=me.pos.clone();K.add(K.group(),(e)=>{const u=ease(clamp01(e.t/d));me.pos.x=a.x+(to.x-a.x)*u;me.pos.z=a.z+(to.z-a.z)*u;me.vel.set(0,0,0);return e.t<d},t0)}
const bigDust=(K,at,n=6)=>{for(let i=0;i<n;i++)K.dust(at.clone().add(K.V((Math.random()-.5)*1.6,0,(Math.random()-.5)*1.6)),1,.4)};
// UMA Claws: it lurches forward a stride; the right pincer rears high over its head, opens, and stabs down on the
// enemy, snapping shut; then the left pincer swings round flat in a sweep that throws them sideways
MV.uma_claw=(K,me,foe)=>{const o0=me.o;hold(K,me,2.4);const home=me.pos.clone();const f=fwd(K,me);
 stepTo(K,me,home.clone().addScaledVector(f,1.0),.05,.45);
 swing(K,me,[[0,AREST],[.35,AK({aR:-2.6,aRz:.85,aRf:-1.0,look:-.15})],[.52,AK({aR:-2.7,aRz:.8,aRf:-1.2,look:-.2,lean:-.06})],[.66,AK({aR:-1.4,aRz:.3,aRf:-.8,lean:.14,look:.15}),'snap'],[.9,AK({aR:-1.4,aRz:.3,aRf:-.8,lean:.12,aL:-1.6,aLz:-1.5,aLf:-.6,twist:.3})],
  [1.12,AK({aR:-.95,aRz:.75,aRf:-1.3,aL:-1.25,aLz:.35,aLf:-.2,twist:-.35,lean:.1}),'snap'],[1.6,AK({twist:0,lean:0})],[2.0,AREST]],{rate:12});
 K.at(.35,()=>{if(me.o===o0)me.pin=1});K.at(.64,()=>{if(me.o===o0)me.pin=0});K.at(.86,()=>{if(me.o===o0){me.pin=1}});K.at(1.1,()=>{if(me.o===o0)me.pin=.35});
 K.at(.66,()=>{if(me.o!==o0)return;const c=K.chest(foe);K.impact(.16,3);K.pose(foe,{crouch:.2,lean:.35},.5);spray(K,c,0x9a1020,1.4);bigDust(K,foe.pos.clone().setY(0),4)});
 K.at(1.12,()=>{if(me.o!==o0)return;const c=K.chest(foe);K.impact(.14,2.6);K.knock(foe,1.1,.35,.5);spray(K,c,0x9a1020,1.2)});
 K.at(1.55,()=>{if(me.o===o0)stepTo(K,me,home,0,.6)});
 [.25,.45,1.6,1.9].forEach(t=>K.at(t,()=>{if(me.o===o0){bigDust(K,me.pos.clone().setY(0).addScaledVector(f,.6),2);K.impact(.03,.6)}}));
 return .66};
// UMA Carapace: it drops low and folds both pincer arms up in front of its skull like a shield; bone lids slide shut
// over all six eyes and the rib plates of its thorax clench; then it opens again
MV.uma_hide=(K,me,foe)=>{const o0=me.o;hold(K,me,2.4);
 // the skull draws back down onto the shoulders (neck retracted) so the folded arms stand well in front of it, never through it
 const g={aR:-1.55,aRz:-.25,aRf:-1.5,aL:-1.55,aLz:.25,aLf:-1.5,crouch:.12,look:.1,lean:.0};
 swing(K,me,[[0,AREST],[.35,AK(g)],[1.7,AK(g)],[2.15,AREST]],{rate:10});
 K.at(.15,()=>{if(me.o===o0){me.lid=1;me.pin=0;me.neckOut=-.42}});K.at(1.75,()=>{if(me.o===o0){me.lid=0;me.pin=.35;me.neckOut=0}});
 K.at(.42,()=>{if(me.o!==o0)return;K.impact(.08,1.4);K.flatRing(me.pos.clone().setY(.08),PK3,2.6,.35,.5);bigDust(K,me.pos.clone().setY(0),5)});
 return .42};
// UMA Autumn's Maw: its neck uncoils and the skull drives forward over the street, the jaws gaping on the pink tongue;
// they slam shut round the enemy and hold them fast (the item Freeze), then the neck draws the skull back
MV.uma_rule=(K,me,foe)=>{const o0=me.o;hold(K,me,2.8);const f=fwd(K,me);
 swing(K,me,[[0,AREST],[.3,AK({look:-.35,lean:-.12,jaw:.25})],[.6,AK({look:.25,lean:.12,jaw:1.0})],[.82,AK({look:.35,lean:.15,jaw:.05}),'snap'],[1.7,AK({look:.3,lean:.12,jaw:.05})],[2.1,AK({look:0,lean:0,jaw:0})]],{rate:10});
 K.at(.3,()=>{if(me.o===o0)me.neckOut=0});K.at(.45,()=>{if(me.o===o0)me.neckOut=1});K.at(1.75,()=>{if(me.o===o0)me.neckOut=0});
 K.at(.82,()=>{if(me.o!==o0)return;K.impact(.16,3);K.flag(foe,'hold',1.1);K.pose(foe,{aR:-.2,aRz:.25,aL:-.2,aLz:-.25,crouch:.1,look:.15},1.0);spray(K,K.chest(foe),0x9a1020,1.2)});
 return .82};

// ---------------- Billy ----------------
const BH=0x4a2e1e,BH2=0x6a4630,BSK=0xe6c2a0,JK=0x16161c,SH=0xf0f0ea,TIE=0xc01c28;
function revolver(K){const g=K.group();g.position.set(0,-.34,.02);g.add(K.box(.05,.1,.07,0x2a1e18,0,.05,-.02),K.box(.06,.07,.08,0x1a1a1e,0,-.04,0),K.box(.035,.26,.04,0x1a1a1e,0,-.2,.02),K.box(.03,.04,.03,0x2a2a30,0,.0,.05),K.box(.012,.03,.02,0x1a1a1e,0,-.31,.04));g.userData.muzzle=K.V(0,-.34,.02);return g}
function billyBuild(K){const {g,b}=person(K,{top:SH,pants:JK,sleeve:SH,cuff:SH,hand:BSK,skin:BSK,shoe:0x1a1410,hip:.94,legH:.88,neck:.72,eye:0x1a1a1a,brow:BH,mouth:0x8a5040,bw:.38,bd:.23,browTilt:-.12});
 // the open white shirt and the loose red tie between the jacket's lapels
 b.body.add(K.box(.16,.36,.02,SH,0,.38,.126),K.box(.05,.3,.02,TIE,.01,.33,.138),K.box(.08,.05,.02,TIE,.01,.5,.139),K.box(.06,.14,.02,BSK,0,.52,.127));
 // the face, from the anime: a long strong jaw with stubble along it and on the chin, a straight nose, heavy dark brows,
 // a thin smirk; rectangular green-tinted sunglasses in a thin gold frame with a gold bar across the top and gold
 // arms back to the ears. Every face part sits at least 1 cm proud of the head box (face plane z=.13)
 const H=b.head,ST=0xc8a088,ST2=0xb89078;
 H.add(K.box(.22,.055,.02,ST,0,.042,.142),K.box(.12,.03,.02,ST2,0,.024,.152));
 for(const sd of [-1,1]){const j=K.box(.02,.1,.11,ST,sd*.146,.07,.06);H.add(j);const e=K.box(.024,.065,.045,0xd8b090,sd*.148,.15,.0);H.add(e)}
 H.add(K.box(.05,.012,.02,ST2,0,.098,.142));
 const mo=K.box(.075,.013,.02,0x8a4a3a,.008,.074,.152);mo.rotation.z=.12;H.add(mo);
 H.add(K.box(.034,.06,.03,0xdcb294,0,.122,.15),K.box(.044,.012,.02,0xb88a70,0,.094,.158));
 for(const sd of [-1,1]){const br=K.box(.085,.022,.024,0x3a1c12,sd*.064,.218,.15);br.rotation.z=sd*-.14;H.add(br)}
 const GD=0xd8b050,LN=0x1e3a26;
 for(const sd of [-1,1]){H.add(K.box(.09,.052,.012,LN,sd*.062,.17,.152));H.add(K.box(.09,.008,.016,GD,sd*.062,.142,.156),K.box(.008,.056,.016,GD,sd*.11,.17,.156));
  H.add(K.box(.008,.012,.15,GD,sd*.148,.194,.075))}
 H.add(K.box(.25,.014,.018,GD,0,.199,.158),K.box(.03,.01,.016,GD,0,.176,.156));
 // the hair: reddish-brown, slicked straight back off the forehead from a high hairline, falling in heavy waves to the
 // nape, sideburns down to the jaw, and two loose locks dropping over the right of the brow
 const HR=0x5a2a1c,HR2=0x7a3a26,HR3=0x3e1c14;
 const sc=K.ball(.17,HR,0,.25,-.05,1);sc.scale.set(.97,.66,1.0);H.add(sc);const bk=K.ball(.16,HR3,0,.16,-.07,1);bk.scale.set(.98,.95,.82);H.add(bk);
 for(let i=0;i<9;i++){const x=(i-4)*.034,w=Math.sin(i*1.7)*.02;H.add(strand(K,i%3===0?HR2:(i%3===1?HR:HR3),[[x,.3,.085],[x*1.05,.33,.0],[x*1.1+w,.3,-.12],[x*1.2-w,.2,-.17],[x*1.25+w,.08,-.17],[x*1.3,-.02,-.14]],.032,.012,6))}
 for(const sd of [-1,1]){H.add(K.box(.026,.085,.05,HR3,sd*.146,.205,.05));H.add(K.box(.022,.06,.03,HR3,sd*.147,.14,.07));
  H.add(strand(K,HR,[[sd*.14,.27,.05],[sd*.16,.22,-.05],[sd*.165,.12,-.12],[sd*.15,.02,-.13]],.03,.014,5))}
 H.add(strand(K,HR2,[[.05,.31,.1],[.07,.29,.15],[.085,.255,.158],[.088,.226,.157]],.014,.006,4),strand(K,HR,[[.08,.31,.09],[.1,.28,.15],[.112,.245,.156],[.11,.22,.156]],.012,.005,4));
 // the anime design: the black jacket is not worn but thrown over his shoulders like a cape - the shoulders capped
 // by it, the back panel hanging to the hips, the open fronts falling either side of the shirt and the empty sleeves
 // hanging down behind his arms; under it a white shirt with the sleeves rolled to the forearm
 {const sh=.27;b.body.add(K.box(.44,.62,.04,JK,0,.25,-.15),K.box(.46,.06,.3,JK,0,.585,-.01));
  for(const sd of [-1,1]){b.body.add(K.box(.1,.08,.29,JK,sd*sh,.565,-.005),K.box(.09,.5,.03,JK,sd*.17,.3,.15));const sl=K.box(.09,.5,.09,0x1c1c24,sd*(sh+.04),.22,-.12);sl.rotation.z=sd*.08;b.body.add(sl);b.body.add(K.box(.09,.05,.09,0x24242c,sd*(sh+.06),-.04,-.12))}}
 // the rolled sleeves: a turned-back white cuff above the bare forearm
 for(const f of [b.aRf,b.aLf])if(f){f.traverse(m=>{if(m.isMesh&&m.material&&m.material.color&&m.material.color.getHex()===SH)m.material=K.M(BSK)});f.add(K.box(.13,.06,.13,0xe4e4de,0,-.02,0))}
 // the brown belt with its gold buckle and the two gun holsters riding his thighs
 b.body.add(K.box(.4,.05,.27,0x4a2e1a,0,.0,0),K.box(.06,.04,.02,0xd8b050,0,.0,.14));
 for(const l of [b.lL,b.lR])if(l){const sd=Math.sign(l.position.x)||1;l.add(K.box(.05,.2,.11,0x4a3020,sd*.105,-.16,0),K.box(.03,.06,.12,0x3a2414,sd*.105,-.03,0))}
 // the Union's gold V pin on his left collar
 for(const sd of [-1,1]){const v=K.box(.012,.05,.012,GD,-.09+sd*.012,.54,.146);v.rotation.z=sd*.35;b.body.add(v)}
 b.gR=revolver(K);b.aRf.add(b.gR);b.gL=revolver(K);b.aLf.add(b.gL);
 g.scale.setScalar(1.06);g.userData.b=b;return g}
F.billy={height:1.95,build:K=>billyBuild(K)};
function shoot(K,me,gun,to,big){const mz=gun.localToWorld(gun.userData.muzzle.clone());const fl=glowBox(K,.1,.1,.1,0xffd070,mz.x,mz.y,mz.z,.85);fl.castShadow=false;K.add(fl,(e)=>{fl.material.opacity=.85*(1-e.t/.07);return e.t<.07});
 for(let j=0;j<3;j++){const s=fxBox(K,.1,.1,.1,0xc8c8cc,.6);s.castShadow=false;s.position.copy(mz);K.add(s,(e)=>{s.position.y+=.006;s.scale.setScalar(1+e.t*2);s.material.opacity=.6*(1-e.t/.6);return e.t<.6})}
 const bl=glowBox(K,big?.12:.09,big?.12:.09,big?.12:.09,0xffe8a0,mz.x,mz.y,mz.z,1);bl.castShadow=false;K.add(bl,(e)=>{const u=clamp01(e.t/.12);bl.position.lerpVectors(mz,to,u);const tr=fxBox(K,.06,.06,.06,0xffd890,.7);tr.castShadow=false;tr.position.copy(bl.position);K.add(tr,(e2)=>{tr.material.opacity=.7*(1-e2.t/.15);return e2.t<.15});return u<1})}
// Unfair Revolvers: both revolvers come up level at the enemy and he fires them in turn, the guns kicking up
MV.billy_guns=(K,me,foe)=>{const o0=me.o;hold(K,me,1.9);
 const up={aR:-1.55,aRz:-.12,aRf:-.05,aL:-1.55,aLz:.12,aLf:-.05,lean:-.04,look:0};
 swing(K,me,[[0,REST],[.25,up],[.38,{...up,aR:-1.85}],[.46,up],[.54,{...up,aL:-1.85}],[.62,up],[.7,{...up,aR:-1.85}],[.78,up],[.86,{...up,aL:-1.85}],[.94,up],[1.4,up],[1.7,REST]],{rate:30});
 [[.35,'gR'],[.51,'gL'],[.67,'gR'],[.83,'gL']].forEach(([t,g],i)=>K.at(t,()=>{if(me.o!==o0)return;const to=K.chest(foe).add(K.V(0,(Math.random()-.5)*.3,(Math.random()-.5)*.2));shoot(K,me,me.b[g],to);
  K.at(.12,()=>{if(i===0||i===2){K.impact(.05,1.4);K.knock(foe,.12,.02)}spray(K,to,0x9a1020,1)})}));
 return .47};
// Unfair Gambit: he folds his arms; a pane of pale light stands up in front of him and flips over end to end - his
// Unfair turning what comes at him the other way - then settles and fades
MV.billy_reverse=(K,me,foe)=>{const o0=me.o;hold(K,me,2.2);const f=fwd(K,me);
 swing(K,me,[[0,REST],[.3,{aR:-.9,aRz:-.75,aRf:-1.5,aL:-.85,aLz:.75,aLf:-1.5,look:-.05,lean:-.05}],[1.8,{aR:-.9,aRz:-.75,aRf:-1.5,aL:-.85,aLz:.75,aLf:-1.5,look:-.05}],[2.1,REST]],{rate:12});
 K.at(.4,()=>{if(me.o!==o0)return;const c=me.pos.clone().addScaledVector(f,.75).add(K.V(0,1.05,0));const P=new K.T.Mesh(new K.T.BoxGeometry(1.3,1.9,.04),K.BM(0xffe8b0,.35));P.material.userData.own=true;P.castShadow=false;P.position.copy(c);P.rotation.y=Math.atan2(f.x,f.z);
  const E=new K.T.Mesh(new K.T.BoxGeometry(1.36,1.96,.02),K.BM(0xffc860,.6));E.material.userData.own=true;E.scale.set(1,1,.5);P.add(E);E.position.z=-.03;
  K.add(P,(e)=>{const t=e.t;const s=ease(clamp01(t/.25));P.scale.set(s,s,1);if(t>.35&&t<.95)P.rotation.x=ease((t-.35)/.6)*Math.PI;P.material.opacity=.35*(1-clamp01((t-1.2)/.3));E.material.opacity=.6*(1-clamp01((t-1.2)/.3));
   if(t>.35&&t<.95&&Math.random()<.5){const s2=glowBox(K,.05,.05,.05,0xffe0a0,0,0,0,.9);s2.castShadow=false;s2.position.copy(c).add(K.V((Math.random()-.5)*1.2,(Math.random()-.5)*1.6,(Math.random()-.5)*.3));K.add(s2,(e2)=>{s2.material.opacity=.9*(1-e2.t/.4);return e2.t<.4})}return t<1.5})});
 return .5};
// Ricochet Shot: one aimed shot from the right gun; the bullet glances off the street, off the air above, off the
// street again, each bounce a spark and a bright line, and the last leg drives into the enemy
MV.billy_shot=(K,me,foe)=>{const o0=me.o;hold(K,me,2.0);const f=fwd(K,me),sd=K.V(f.z,0,-f.x);
 swing(K,me,[[0,REST],[.25,{aR:-1.6,aRz:-.05,aRf:-.05,twist:-.2,look:.02,aL:-.1}],[.42,{aR:-1.6,aRz:-.05,aRf:-.05,twist:-.2}],[.5,{aR:-1.95,aRf:-.1,twist:-.25,lean:-.05}],[.62,{aR:-1.6,twist:-.2}],[1.4,{aR:-1.5,twist:-.1}],[1.8,REST]],{rate:22});
 K.at(.45,()=>{if(me.o!==o0)return;const mz=me.b.gR.localToWorld(me.b.gR.userData.muzzle.clone());const end=K.chest(foe);
  const P=[mz,me.pos.clone().lerp(foe.pos,.3).addScaledVector(sd,1.4).setY(.05),me.pos.clone().lerp(foe.pos,.55).addScaledVector(sd,-1.2).setY(2.4),me.pos.clone().lerp(foe.pos,.8).addScaledVector(sd,.9).setY(.05),end];
  const fl=glowBox(K,.1,.1,.1,0xffd070,mz.x,mz.y,mz.z,.85);fl.castShadow=false;K.add(fl,(e)=>{fl.material.opacity=.85*(1-e.t/.07);return e.t<.07});
  const bl=glowBox(K,.11,.11,.11,0xfff0b0,mz.x,mz.y,mz.z,1);bl.castShadow=false;const seg=.11;let last=-1;
  K.add(bl,(e)=>{const u=e.t/seg,i=Math.min(P.length-2,Math.floor(u)),k=clamp01(u-i);bl.position.lerpVectors(P[i],P[i+1],k);
   if(i!==last){last=i;const a=P[i],b2=P[i+1];const L=new K.T.Mesh(new K.T.BoxGeometry(.05,.05,a.distanceTo(b2)),K.BM(0xffa040,.9));L.material.userData.own=true;L.castShadow=false;L.position.copy(a).lerp(b2,.5);L.lookAt(b2);K.add(L,(e2)=>{L.material.opacity=.9*(1-e2.t/.7);return e2.t<.7});
    if(i>0){K.ring(a,0xffd080,.25,.25,.8);for(let j=0;j<5;j++){const s=fxBox(K,.04,.04,.04,0xffe0a0,.9);s.castShadow=false;s.position.copy(a);const v=K.V((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2);K.add(s,(e2,dt)=>{v.y-=6*dt;s.position.addScaledVector(v,dt);return e2.t<.3})}}}
   if(u>=P.length-1){K.impact(.12,2.6);K.knock(foe,.4,.05);spray(K,end,0x9a1020,1);return false}return true})});
 return .9};
S3.uma={AREST,AK,bigDust,shoot};
S3.wins.umabeast=(K,me)=>{K.pose(me,{aR:-2.5,aRz:.95,aRf:-.9,aL:-2.5,aLz:-.95,aLf:-.9,look:-.3,lean:-.1,jaw:.7})};
S3.wins.billy=(K,me)=>{K.pose(me,{aR:-.9,aRz:-.75,aRf:-1.5,aL:-.85,aLz:.75,aLf:-1.5,look:.08,lean:-.05})};
S3.groundFor=Object.assign(S3.groundFor||{},{'UMA Beasts':'dc1865','Billy':'dc1865'});
S3.meta=Object.assign(S3.meta||{},{uma_claw:{d:.66,len:2.3},uma_hide:{d:.42,len:2.3,k:'quick'},uma_rule:{d:.82,len:2.6,k:'big'},billy_guns:{d:.47,len:1.7},billy_reverse:{d:.5,len:2.1,k:'quick'},billy_shot:{d:.9,len:1.8}});
})();
