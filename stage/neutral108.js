// #108 Neutral build payoffs on the pixel stage (Max 12-12: neutral item builds; every new item needs its own animation).
// One animation per new Large neutral, built from the show's own design, played by whichever hero uses it. Loaded after
// neutral.js; held weapons are put away for the move like the other neutral items.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.fx||!S3.tj||!S3.dk||!S3.sai)return;const MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox}=S3.tj;const {REST}=S3.dk;const {healGlow}=S3.sai;
const hold=(K,me,d)=>{me.flags.hold=K.now()+d;me._nHold=d};
const egg=(K,r,c,x,y,z,sx=1,sy=1,sz=1)=>{const m=K.ball(r,c,x,y,z,1);m.scale.set(sx,sy,sz);m.receiveShadow=false;return m};
const glow=(m,c,o=1)=>{const T=window.THREE;m.material=new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o>=1});m.material.userData.own=true;m.castShadow=false;return m};
const dirTo=(me,foe)=>foe.pos.clone().sub(me.pos).setY(0).normalize();const sideOf=d=>d.clone().set(d.z,0,-d.x);
function inHand(K,me,obj,dur,arm='aR',at=0){const f=me.b&&me.b[arm+'f'];K.at(at,()=>{if(!f)return;obj.position.set(0,-((f.userData&&f.userData.len)||.35)-.02,0);f.add(obj)});K.at(at+dur,()=>{if(obj.parent)obj.parent.remove(obj);obj.traverse(x=>{if(x.geometry)x.geometry.dispose()})});return obj}
function prop(K,obj,dur,fn){K.add(obj,(e)=>{if(fn)fn(e,obj);return e.t<dur});return obj}
function fade(obj,o){obj.traverse(m=>{if(m.isMesh&&m.material&&!Array.isArray(m.material)){if(!m.userData.nm){m.material=m.material.clone();m.material.userData.own=true;m.material.transparent=true;m.userData.nm=1;m.userData.o0=m.material.opacity}m.material.opacity=m.userData.o0*o;m.material.depthWrite=o>.95;m.material.transparent=!(o>=.999&&m.userData.o0>=1)}})}
function burst(K,p,col,n=8,sp=2.2,life=.45,sz=.06){for(let i=0;i<n;i++){const s=fxBox(K,sz,sz,sz*2.2,col,.95);s.position.copy(p);const v=new K.T.Vector3(Math.random()-.5,Math.random()*.9,Math.random()-.5).normalize().multiplyScalar(sp*(.6+Math.random()*.6));s.lookAt(p.clone().add(v));K.add(s,(e)=>{s.position.addScaledVector(v,e.dt);v.y-=6*e.dt;s.material.opacity=.95*(1-e.t/life);return e.t<life})}}
function camAxes(K){const cm=S3._st&&S3._st().cam;if(!cm)return [K.V(1,0,0),K.V(0,0,1)];return [K.V().setFromMatrixColumn(cm.matrixWorld,0).setY(0).normalize(),K.V().setFromMatrixColumn(cm.matrixWorld,2).setY(0).normalize()]}
function disc(K,r0,r1,col,op,seg=40){const m=new K.T.Mesh(new K.T.RingGeometry(r0,r1,seg),K.BM(col,op));m.material.side=K.T.DoubleSide;m.material.depthWrite=false;m.castShadow=false;return m}
const HELD=['grip','grip2','gripR','gripL','dR','dL','para','gun','gR','gL','shield','staff','cane','scythe','book','weapon','sword','excal'];
const stow=(K,me,d)=>{const b=me.b;if(!b)return;const hid=[];for(const k of HELD){const o=b[k];if(o&&o.isObject3D&&o.visible&&!hid.includes(o)){o.visible=false;hid.push(o)}}if(hid.length)K.at(d,()=>{for(const o of hid)if(me.b===b)o.visible=true})};

// Gate of Babylon (Fate/Zero): Gilgamesh's treasury. Golden ripples open in the air behind the hero, each one pushing
// out the point of a different treasure (sword, spear, axe, halberd); they launch point-first at the enemy one after
// another and burst on impact in golden sparks
const BAB_W=[ // [blade length, blade width, guard width, blade colour, kind]
 [.9,.07,.26,0xd8dde8,'sword'],[1.1,.05,.12,0xc8ccd8,'spear'],[.7,.2,.1,0xb8bcc8,'axe'],[1.0,.09,.3,0xe8d070,'sword'],[1.05,.06,.18,0xd0d4e0,'halberd'],[.85,.08,.22,0xf0e0a0,'sword']];
function babWeapon(K,w){const [L,W,G,C,k]=w,g=K.group();const hilt=K.box(.035,.035,.28,0x5a3a20,0,0,-.14);const gd=K.box(G,.05,.05,0xe8c050,0,0,.0);g.add(hilt,gd,K.ball(.04,0xe8c050,0,0,-.3,1));
 if(k==='spear'||k==='halberd'){g.add(K.cyl(.025,.025,L,0x6a4a2a,0,0,L*.5));g.children[g.children.length-1].rotation.x=Math.PI/2;const tip=K.cone(.06,.3,C,0,0,L+.12,4);tip.rotation.x=Math.PI/2;g.add(tip);if(k==='halberd')g.add(K.box(.02,.26,.2,C,0,.1,L-.05))}
 else if(k==='axe'){g.add(K.cyl(.03,.03,L,0x6a4a2a,0,0,L*.5));g.children[g.children.length-1].rotation.x=Math.PI/2;g.add(K.box(.02,.34,.24,C,0,.12,L-.08));const tip=K.cone(.03,.12,C,0,0,L+.05,4);tip.rotation.x=Math.PI/2;g.add(tip)}
 else{g.add(K.box(W*.3,W,L,C,0,0,L*.5+.03),K.box(W*.12,W*.4,L*.95,0xfff6d8,0,W*.2,L*.5+.03));const tip=K.cone(W*.5,.16,C,0,0,L+.1,4);tip.rotation.x=Math.PI/2;tip.rotation.z=Math.PI/4;g.add(tip)}
 return g}
MV.gate_babylon=(K,me,foe)=>{hold(K,me,2.2);const d=dirTo(me,foe),sd=sideOf(d),n=Math.max(3,Math.min(6,(me._casts||4)));K.pose(me,{aR:-1.6,aRz:.5,aRf:-.1,aL:-.2,aLz:-.3,look:.1,lean:-.05},2.2);
 const T=K.chest(foe);let hit=0;const [cr,cf]=camAxes(K);
 for(let i=0;i<n;i++){const a=(i-(n-1)/2)*.55,P=me.pos.clone().addScaledVector(cf,-1.1).addScaledVector(cr,a*1.8).setY(2.3+Math.abs(Math.sin(i*1.7))*.8);
  const rip=disc(K,.16,.5,0xffd24a,0);const rin=disc(K,.36,.42,0xfff0a0,0);const rc=disc(K,.0,.16,0xfff6c8,0,24);rip.add(rc);rip.add(rin);rip.position.copy(P);rip.lookAt(T);const t0=.08+i*.1;
  K.add(rip,(e)=>{const o=clamp01((e.t-t0)/.15)*(1-clamp01((e.t-t0-1.25)/.25));rip.material.opacity=.45*o;rin.material.opacity=.9*o;rc.material.opacity=.25*o;rin.scale.setScalar(1+.12*Math.sin(e.t*18+i));rip.rotation.z+=e.dt*2;return e.t<t0+1.55});
  const w=babWeapon(K,BAB_W[i%BAB_W.length]);w.scale.setScalar(1.6);w.position.copy(P);w.lookAt(T);const fire=.55+i*.13,fl=.22,dir=T.clone().sub(P);
  K.add(w,(e)=>{if(e.t<t0+.1){w.visible=false;return true}w.visible=true;if(e.t<fire){const k=ease(clamp01((e.t-t0-.1)/.3));w.position.copy(P).addScaledVector(dir.clone().normalize(),-.9+k*.9);return true}
   const k=clamp01((e.t-fire)/fl);w.position.copy(P).addScaledVector(dir,k);if(k>=1){if(!w.userData.hit){w.userData.hit=1;K.impact(.05,1.2);burst(K,T,0xffd84a,9,2.4,.4,.05);K.ring(T,0xfff0a0,.3,.05,.15);if(i===0)K.knock(foe,.25,.05)}return false}return true});
  if(i===0)hit=fire+fl}
 K.at(2.0,()=>K.pose(me,REST,.3));return hit};

// Evangelion Unit-01 (Neon Genesis Evangelion): the towering purple-and-green Eva rises behind the hero, umbilical cable
// trailing from its back, eyes lit; it draws the Progressive Knife from its shoulder pylon and drives it down at the
// enemy (a giant, like the show: it dwarfs the fighters)
function eva(K){const P=0x6a3ab8,G=0x8ae04a,DK=0x2a2040,O=0xff8a2a,g=K.group(),S=2.2;
 const box=(w,h,d,c,x,y,z)=>K.box(w*S,h*S,d*S,c,x*S,y*S,z*S);
 for(const s of [-1,1]){g.add(box(.13,.5,.15,P,s*.11,.28,0),box(.11,.42,.13,P,s*.11,.72,0),box(.14,.05,.2,G,s*.11,.04,.03))}
 g.add(box(.36,.22,.2,P,0,1.05,0),box(.3,.32,.22,P,0,1.33,0),box(.22,.1,.23,G,0,1.22,.005),box(.06,.3,.02,DK,0,1.35,.115));
 const pyl=[];for(const s of [-1,1]){const p=box(.2,.3,.28,P,s*.29,1.54,0);p.rotation.z=s*-.25;g.add(p);pyl.push(p);g.add(box(.04,.18,.02,G,s*.3,1.5,.12))}
 const neck=box(.08,.1,.08,DK,0,1.6,0);g.add(neck);const hd=K.group();hd.position.set(0,1.72*S,0);g.add(hd);
 hd.add(K.box(.16*S,.18*S,.18*S,P,0,0,0),K.box(.11*S,.07*S,.16*S,P,0,-.1*S,.07*S),K.box(.12*S,.03*S,.12*S,G,0,-.135*S,.08*S),K.box(.17*S,.04*S,.05*S,G,0,.02*S,-.07*S));const horn=K.cone(.025*S,.3*S,0xe8e0f0,0,.2*S,.1*S,4);horn.rotation.x=-.7;hd.add(horn);for(const s of [-1,1])hd.add(K.box(.02*S,.12*S,.12*S,G,s*.085*S,-.02*S,.02*S));
 const eyes=[];for(const s of [-1,1]){const e=glow(egg(K,.025*S,0xe8ff80,s*.05*S,.02*S,.1*S,1,.7,.5),0xe8ff80);hd.add(e);eyes.push(e)}
 const arms={};for(const s of [-1,1]){const sh=K.group();sh.position.set(s*.27*S,1.42*S,0);const up=K.box(.1*S,.36*S,.11*S,P,0,-.18*S,0),fo=K.group();fo.position.set(0,-.36*S,0);fo.add(K.box(.09*S,.34*S,.1*S,P,0,-.17*S,0),K.box(.1*S,.08*S,.11*S,G,0,-.34*S,0));sh.add(up,fo);g.add(sh);arms[s]=[sh,fo]}
 const knife=K.group(K.box(.05*S,.05*S,.18*S,DK,0,0,0),K.box(.02*S,.07*S,.36*S,0xc8ccd4,0,0,.26*S),glow(K.box(.022*S,.02*S,.36*S,O,0,-.035*S,.26*S),O,.9));knife.position.set(0,-.36*S,.03*S);knife.scale.setScalar(1.6);arms[1][1].add(knife);arms[-1][1].add(knife.clone());
 g.userData={arms,eyes,hd};g.traverse(m=>{if(m.isMesh)m.castShadow=true});return g}
MV.eva01=(K,me,foe)=>{hold(K,me,2.8);const d=dirTo(me,foe),sd=sideOf(d);const E=eva(K),P0=me.pos.clone().addScaledVector(d,-.9).addScaledVector(sd,1.7).setY(0);
 const cable=new K.T.Mesh(new K.T.TubeGeometry(new K.T.CatmullRomCurve3([K.V(.1,3.0,-.35),K.V(1.2,2.0,-1.0),K.V(2.6,.3,-1.8),K.V(4.2,0,-2.6)]),20,.06,6),new K.T.MeshLambertMaterial({color:0x2a2a30}));E.add(cable);
 E.rotation.y=Math.atan2(d.x,d.z);K.pose(me,{aR:-.4,aRz:.3,aL:-.4,aLz:-.3,look:.25,crouch:.1},2.8);const [sh,fo]=E.userData.arms[1];
 const P1=foe.pos.clone().addScaledVector(d,-1.45).addScaledVector(sd,1.0).setY(0);
 prop(K,E,2.75,(e)=>{const k=ease(clamp01(e.t/.5));E.position.copy(P0).setY(-4.2*(1-k));const lit=.6+.4*Math.sin(e.t*14);for(const y of E.userData.eyes)y.material.color.setHSL(.2,1,.55+.2*lit);
  const a=clamp01((e.t-.6)/.35),b=clamp01((e.t-1.05)/.18),c=clamp01((e.t-1.5)/.4);sh.rotation.x=-2.7*ease(a)+2.1*ease(b)+.6*ease(c);fo.rotation.x=-.9*ease(a)+.9*ease(b);const L=ease(clamp01((e.t-.85)/.35))*(1-ease(c));E.position.lerp(P1.clone().setY(E.position.y),L);E.userData.hd.rotation.x=.25*ease(b);E.rotation.x=.18*ease(b)*(1-ease(c));const[sh2,fo2]=E.userData.arms[-1];sh2.rotation.x=sh.rotation.x*.6;fo2.rotation.x=fo.rotation.x;
  if(e.t>2.35)fade(E,1-clamp01((e.t-2.35)/.35))});
 K.at(.15,()=>K.flatRing(P0.clone().setY(.05),0xb0a090,1.6,.25,.5));K.at(1.23,()=>{const T=K.chest(foe);K.impact(.3,3.2);burst(K,T,0xff9a3a,10,2.6,.45,.06);spray(K,T,0x9a1020,1.1);K.ring(T,0xffc080,.5,.08,.2);K.knock(foe,.5,.15)});K.at(2.5,()=>K.pose(me,REST,.3));return 1.23};

// Chaliapin Steak Don (Food Wars!): Soma's donburi: a bowl of rice under seared steak slices and a heap of sweet
// minced onion. The hero eats from it; a warm golden glow of healing and the overflow hardens into a shield
MV.chaliapin=(K,me,foe)=>{hold(K,me,1.9);const [cr,cf]=camAxes(K);const bw=K.group();
 bw.add(K.cyl(.17,.11,.15,0x1a1a20,0,.075,0,18),K.cyl(.175,.175,.02,0x8a2020,0,.15,0,18),K.cyl(.16,.16,.03,0xf4f0e4,0,.165,0,18));
 for(let i=0;i<5;i++){const s=K.box(.11,.022,.05,0x7a3a1e,-.08+i*.04,.19,.02-i*.01);s.rotation.y=.5;s.rotation.z=.15;s.add(K.box(.11,.006,.05,0xb0603a,0,.012,0));bw.add(s)}
 for(let i=0;i<9;i++)bw.add(egg(K,.022,0xd8c080,-.05+Math.random()*.1,.215,-.03+Math.random()*.08,1,.5,1));
 bw.add(K.box(.008,.008,.34,0x8a5a2a,.08,.26,-.05),K.box(.008,.008,.34,0x8a5a2a,.1,.26,-.03));bw.children.slice(-2).forEach(c=>{c.rotation.x=.9;c.rotation.y=-.4});
 const P=me.pos.clone().addScaledVector(cr,.95).addScaledVector(cf,.35).setY(.95);prop(K,bw,1.8,(e,o)=>{o.position.copy(P);o.scale.setScalar(Math.max(.01,2.2*ease(clamp01(e.t/.2))));fade(o,1-clamp01((e.t-1.5)/.3))});
 for(let i=0;i<5;i++)K.at(.1+i*.15,()=>{const s=egg(K,.06,0xffffff,P.x+(Math.random()-.5)*.2,P.y+.5,P.z);s.material=K.BM(0xffffff,.45);s.material.depthWrite=false;K.add(s,(e)=>{s.position.y+=e.dt*.6;s.scale.setScalar(1+e.t*2.2);s.material.opacity=.45*(1-e.t/.8);return e.t<.8})});
 K.at(.35,()=>K.pose(me,{aR:-1.35,aRz:-.3,aRf:-2.1,aL:-.9,aLz:.2,aLf:-1.2,look:-.1},1.2));K.at(1.0,()=>{healGlow(K,me,0xffd890,0,.8,.5);const sh=new K.T.Mesh(new K.T.SphereGeometry(.85,20,14),K.BM(0xffe0a0,0));sh.material.depthWrite=false;K.add(sh,(e)=>{sh.position.copy(me.pos).setY(.9);sh.scale.set(1,1.25,1);sh.material.opacity=.3*Math.sin(clamp01(e.t/.7)*Math.PI);return e.t<.7})});
 K.at(1.6,()=>K.pose(me,REST,.3));return 0};

// The Seven Dragon Balls (Dragon Ball): seven orange crystal spheres, each with its own number of red stars (one to
// seven), rise and circle the hero, glowing brighter as they gather, and a golden barrier forms around them
MV.dragon_balls=(K,me,foe)=>{hold(K,me,1.9);K.pose(me,{aR:-.6,aRz:.6,aRf:-.3,aL:-.6,aLz:-.6,aLf:-.3,look:.15},1.9);const g=K.group(),balls=[];
 for(let i=0;i<7;i++){const b=glow(egg(K,.2,0xffa020,0,0,0),0xffa020,.95);const n=i+1;for(let j=0;j<n;j++){const a=j/n*Math.PI*2,r=n>1?.085:0;const st=glow(K.cone(.034,.03,0xe02010,Math.cos(a)*r,Math.sin(a)*r,.19,5),0xe02010);st.rotation.x=Math.PI/2;b.add(st)}
  b.add(glow(egg(K,.07,0xfff0c0,-.06,.08,.14,1,1,.4),0xfff0c0,.8));g.add(b);balls.push(b)}
 prop(K,g,1.85,(e)=>{g.position.copy(me.pos);balls.forEach((b,i)=>{const a=i/7*Math.PI*2+e.t*2.2,k=ease(clamp01((e.t-i*.06)/.4));b.position.set(Math.sin(a)*1.15,.35+k*1.0+Math.sin(e.t*4+i)*.06,Math.cos(a)*.85);b.lookAt(g.position.clone().add(K.V(0,4,0)));b.scale.setScalar(Math.max(.01,k))});fade(g,1-clamp01((e.t-1.55)/.3))});
 K.at(.9,()=>{const sh=new K.T.Mesh(new K.T.SphereGeometry(1.0,24,16),K.BM(0xffc040,0));sh.material.depthWrite=false;K.add(sh,(e)=>{sh.position.copy(me.pos).setY(.95);sh.scale.set(1,1.15,1);sh.material.opacity=.32*Math.sin(clamp01(e.t/.8)*Math.PI);return e.t<.8});K.flatRing(me.pos.clone().setY(.05),0xffd060,1.3,.15,.5)});
 K.at(1.7,()=>K.pose(me,REST,.3));return 0};

// Purgatory Armor (Fairy Tail): Erza's requip in a flash of light into the black, spiked armor of purgatory, and its
// huge spiked club; one crushing overhead blow, the strength of the armor (its Shield) going into the hit
MV.purgatory_armor=(K,me,foe)=>{hold(K,me,2.0);const d=dirTo(me,foe);const BK=0x4a4656,SP=0xc8c4d4,g=K.group();
 for(const s of [-1,1]){const pd=K.box(.32,.1,.26,BK,s*.24,1.32,0);pd.rotation.z=s*-.3;g.add(pd);for(let i=0;i<3;i++){const c=K.cone(.035,.24,SP,s*(.26+i*.06),1.42,(-.08+i*.08),4);c.rotation.z=s*-.7;g.add(c)}}
 g.add(K.box(.36,.34,.26,BK,0,1.08,0),K.box(.38,.06,.28,0x4a4050,0,.92,0));for(let i=0;i<4;i++){const c=K.cone(.03,.16,SP,-.12+i*.08,1.15,.14,4);c.rotation.x=Math.PI/2;g.add(c)}
 const T=K.chest(foe);
 K.at(0,()=>{const fl=new K.T.Mesh(new K.T.SphereGeometry(.7,16,12),K.BM(0xffffff,0));fl.material.depthWrite=false;K.add(fl,(e)=>{fl.position.copy(me.pos).setY(1);fl.scale.setScalar(1+e.t*1.5);fl.material.opacity=.7*(1-e.t/.3);return e.t<.3})});
 prop(K,g,1.95,(e)=>{g.position.copy(me.pos);g.rotation.y=me.o.rotation.y;fade(g,clamp01((e.t-.1)/.12)*(1-clamp01((e.t-1.65)/.3)))});
 const club=K.group(K.cyl(.035,.035,.55,0x3a3040,0,0,.27),K.cyl(.16,.11,.75,BK,0,0,.9));club.children[0].rotation.x=club.children[1].rotation.x=Math.PI/2;for(let i=0;i<18;i++){const a=(i%6)/6*Math.PI*2+(Math.floor(i/6)%2)*.5,z=.62+Math.floor(i/6)*.25;const c=K.cone(.05,.2,SP,Math.cos(a)*.2,Math.sin(a)*.2,z,4);c.rotation.z=a-Math.PI/2;club.add(c)}
 club.scale.setScalar(1.2);inHand(K,me,club,1.5,'aR',.2);
 swing(K,me,[[0,REST],[.2,{aR:-.3,aRz:.2}],[.5,{aR:-2.9,aRz:.3,aRf:-.3,aL:-2.5,aLz:-.2,lean:-.2,crouch:.1}],[.75,{aR:-.7,aRz:-.1,aRf:-.1,aL:-.8,lean:.45,crouch:.4},'snap'],[1.5,REST]],{rate:24});
 K.at(.75,()=>{K.impact(.22,2.8);burst(K,T,0xc0b8d0,10,2.6,.45,.07);spray(K,T,0x9a1020,.9);K.flatRing(foe.pos.clone().setY(.05),0xb0a090,1.4,.2,.45);K.knock(foe,.5,.1)});return .75};

// The Clow Book (Cardcaptor Sakura): the red book with the gold sun-and-moon seal floats open; the golden Clow
// magic circle (sun, crescent moon, star rings) turns under the hero and the Clow Cards fly out and strike the enemy
MV.clow_book=(K,me,foe)=>{hold(K,me,2.1);const d=dirTo(me,foe),sd=sideOf(d);const bk=K.group();const R=0xc82838,GD=0xe8c050;
 const cL=K.box(.24,.03,.32,R,-.12,0,0),cR=K.box(.24,.03,.32,R,.12,0,0);bk.scale.setScalar(2.2);cR.add(glow(K.cyl(.06,.06,.012,GD,0,.02,0,16),GD));cL.add(K.box(.22,.012,.3,0xf4ecd8,0,.02,0));bk.add(cL,cR);
 const [cr,cf]=camAxes(K);const P=me.pos.clone().addScaledVector(cr,.8).addScaledVector(cf,.45).setY(1.4);bk.position.copy(P);bk.lookAt(P.clone().add(cf).add(K.V(0,.6,0)));K.pose(me,{aR:-1.2,aRz:.2,aRf:-.4,aL:-1.1,aLz:-.2,aLf:-.4,look:.1},2.1);
 prop(K,bk,2.0,(e)=>{const k=ease(clamp01(e.t/.4));cL.rotation.z=k*.6;cR.rotation.z=-k*.6;bk.position.y=P.y+Math.sin(e.t*3)*.04;fade(bk,clamp01(e.t/.15)*(1-clamp01((e.t-1.7)/.3)))});
 const C=me.pos.clone().setY(.04),mc=K.group();mc.add(disc(K,1.15,1.22,GD,0,64),disc(K,.95,.99,GD,0,64),disc(K,.32,.42,0xffb030,0,32));
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2,r=disc(K,.0,.05,GD,0,6);r.position.set(Math.cos(a)*1.07,Math.sin(a)*1.07,0);mc.add(r)}
 const moon=disc(K,.22,.3,0xfff0c0,0,32);moon.position.set(.6,0,0);mc.add(moon);mc.position.copy(C);mc.rotation.x=-Math.PI/2;
 K.add(mc,(e)=>{const o=clamp01(e.t/.25)*(1-clamp01((e.t-1.7)/.3));mc.traverse(m=>{if(m.material)m.material.opacity=.85*o});mc.rotation.z+=e.dt*.8;return e.t<2.0});
 const T=K.chest(foe);let hit=.9;
 for(let i=0;i<4;i++){const cd=K.group(K.box(.16,.24,.01,0xd04050,0,0,0),K.box(.13,.21,.012,0xf0d890,0,0,0));cd.children[1].add(glow(egg(K,.03,0xffe080,0,0,.01,1,1,.3),0xffe080));cd.scale.setScalar(2.6);
  const t0=.55+i*.12,S=P.clone().add(K.V(0,.1,0)),M=S.clone().addScaledVector(sd,(i-1.5)*.5).add(K.V(0,.5,0));
  K.add(cd,(e)=>{if(e.t<t0){cd.visible=false;return true}cd.visible=true;const k=clamp01((e.t-t0)/.45);const a=S.clone().lerp(M,ease(clamp01(k*2))),b=M.clone().lerp(T,ease(clamp01(k*2-1)));cd.position.copy(k<.5?a:b);cd.rotation.y+=e.dt*14;
   if(k>=1&&!cd.userData.h){cd.userData.h=1;K.impact(.05,1.1);burst(K,T,0xffd870,7,2,.4,.05);K.ring(T,0xffe8b0,.3,.05,.15);if(i===0)K.knock(foe,.25,.05)}return k<1});
  if(i===0)hit=t0+.45}
 K.at(1.9,()=>K.pose(me,REST,.3));return hit};

const IDS=["gate_babylon", "eva01", "chaliapin", "dragon_balls", "purgatory_armor", "clow_book"];
for(const id of IDS){const fn=MV[id];MV[id]=(K,me,foe,...a)=>{me._nHold=0;const r=fn(K,me,foe,...a);stow(K,me,Math.max(.6,me._nHold||1.2));return r}}
S3.neutral108Ids=IDS;
})();
