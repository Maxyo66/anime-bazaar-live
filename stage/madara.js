// Madara Uchiha on the pixel stage (Naruto's story boss, the mindscape echo of the Fourth Shinobi World War): his figure,
// the war battlefield, and his cards.
// Look (wiki, Fourth War): very long, spiky black hair down his back with bangs over the right side of his face, pale
// skin, Rinnegan eyes (pale lavender with rings), deep red segmented armour over a dark navy high-collared outfit, dark
// sandals, his great round war fan (gunbai) on his back.
// Perfect Susanoo = a giant armoured warrior of blue chakra with a long-nosed tengu face, built up rib by rib round him;
// Majestic Destroyer Flame = one vast wave of fire breathed out over the field; Limbo: Border Jail = his Rinnegan's
// invisible shadows, drawn as dark violet silhouettes; Tengai Shinsei = a meteor called down from the sky.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.nar)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {lerp,clamp01,ease}=S3.fx;const {swing,flameBody,embers,spray,hold,spotBy,fxBox}=S3.tj;const {shinobi,faceOn}=S3.nar;
const SKIN=0xf0dcc8,NAVY=0x1e2234,ARM=0x8a1a1e,ARMD=0x5a1014,HAIR=0x14141c,RIN=0xc8b8e8,SUS=0x3a6aff,SUS2=0x9ac0ff;

// ---------- Madara ----------
function madaraBuild(K){const {g,b}=shinobi(K,{top:NAVY,pants:NAVY,sleeve:NAVY,cuff:NAVY,shoe:0x2a2a30,skin:SKIN,hip:.84,legH:.8,neck:.74});
 // armour: chest plates, a skirt of plates over the hips, shoulder guards, thigh guards
 b.body.add(K.box(.38,.52,.23,NAVY,0,.32,0),K.box(.4,.3,.25,ARM,0,.4,0),K.box(.26,.1,.26,NAVY,0,.66,0));
 for(let i=0;i<3;i++)b.body.add(K.box(.42,.012,.26,ARMD,0,.3+i*.09,0));
 for(const s of [-1,1]){b.body.add(K.box(.2,.32,.06,ARM,s*.12,-.05,.13),K.box(.2,.32,.06,ARM,s*.12,-.05,-.13));for(let i=0;i<3;i++)b.body.add(K.box(.21,.012,.07,ARMD,s*.12,-.13+i*.09,.13))}
 for(const a of [b.aL,b.aR]){const sg=K.box(.22,.26,.22,ARM,0,-.08,0);sg.rotation.z=a===b.aL?-.15:.15;a.add(sg,K.box(.225,.012,.225,ARMD,0,-.02,0),K.box(.225,.012,.225,ARMD,0,-.12,0))}
 // the war fan on his back: a big round ivory face with a dark red rim on a long handle
 {const f=K.group(K.cyl(.34,.34,.04,0xe8e0cc,0,0,0,12),K.cyl(.36,.36,.03,ARMD,0,0,-.005,12),K.box(.05,.8,.05,0x3a2a1a,0,-.55,0));f.children[0].rotation.x=f.children[1].rotation.x=Math.PI/2;f.position.set(-.1,.55,-.2);f.rotation.z=.35;b.body.add(f)}
 faceOn(K,b,{skin:SKIN,eye:0x7a5ab0,white:RIN,brow:0x14141c,mouth:0x7a4a4a});
 for(const x of [-.065,.065])b.head.add(K.box(.04,.008,.024,0x5a4a8a,x,.165,.141),K.box(.008,.04,.024,0x5a4a8a,x,.165,.142));
 // hair: a thick black mass falling to his waist, spiky at the ends, bangs over his right eye
 b.hair=K.group(K.box(.32,.12,.3,HAIR,0,.33,-.01),K.box(.34,.32,.1,HAIR,0,.18,-.14),K.box(.07,.3,.2,HAIR,-.17,.15,.0),K.box(.07,.3,.2,HAIR,.17,.15,.0),K.box(.14,.2,.04,HAIR,.07,.21,.145));
 for(let i=0;i<9;i++){const x=-.2+i*.05,len=.7+Math.sin(i*1.7)*.15;b.hair.add(S3.fx.spike(K,HAIR,[x,.1,-.17,x*.6,-1,-.25,len,.08]))}
 for(let i=0;i<6;i++){const x=-.15+i*.06;b.hair.add(S3.fx.spike(K,HAIR,[x,.38,-.05,x*2,.5,-.6,.24,.07]))}
 b.head.add(b.hair);return g}
F.madara={height:1.86,build:K=>madaraBuild(K)};

// ---------- the Fourth Shinobi World War battlefield ----------
// a dusty, broken plain at dusk: cracked earth, craters, half-buried boulders, upturned slabs, kunai and shuriken stuck in
// the ground, rock pinnacles and mesas behind, smoke rising far off under a red-orange sky
G.war=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x3a2430);K.sun(0xffe4d0,.95,[-5,6,-5]);K.hemi(0xc0b4b8,0x5a4e44,.85);
 const far=new T.Mesh(new T.PlaneGeometry(90,90),K.M(0x5e544c));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);
 K.world(K.box(9,.6,13.6,0x7e7064,0,-.3,0));K.world(K.box(5.4,.04,9.4,0x8e7e6c,0,.02,0));
 // cracks: dark jagged lines across the ground
 for(let i=0;i<22;i++){let x=(r()-.5)*8,z=(r()-.5)*12,a=r()*6.3;for(let j=0;j<4;j++){const l=.4+r()*.5,c=K.box(.05,.012,l,0x4a3a2c,x,.045,z);c.rotation.y=a;K.world(c);x+=Math.sin(a)*l;z+=Math.cos(a)*l;a+=(r()-.5)*1.2}}
 // craters: dark rings of thrown-up earth
 for(const [x,z,s] of [[-3.2,-3.5,1.1],[3.0,3.8,.9],[-2.8,4.6,.7],[3.4,-1.0,.6]]){const cr=new T.Mesh(new T.CircleGeometry(s,12),K.M(0x5a4636));cr.rotation.x=-Math.PI/2;cr.position.set(x,.05,z);K.world(cr);
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2,b=K.box(.3+r()*.2,.18+r()*.15,.25,0x7a6048,x+Math.cos(a)*s,.08,z+Math.sin(a)*s);b.rotation.y=a;b.rotation.z=(r()-.5)*.5;K.world(b)}}
 {const tf=[];for(let i=0;i<70;i++){const x=(r()-.5)*8.6,z=(r()-.5)*13;if(Math.abs(x)<2.1&&Math.abs(z)<4)continue;tf.push([.1+r()*.2,.06+r()*.12,.1+r()*.2,r()<.5?0x6a5a4a:0x7a6a58,x,.06,z])}K.scatter(tf)}
 for(const [x,z,s] of [[-3.6,-.8,.55],[3.6,1.2,.45],[-3.3,2.4,.4],[2.9,-4.8,.6],[-1.5,-6,.5]]){const st=K.ball(s,0x6a5a50,x,s*.35,z,0);st.scale.y=.7;K.world(st)}
 // upturned slabs of earth
 for(const [x,z,ry] of [[-3.8,3.6,.4],[3.7,-3,-.6],[-4.2,-5,1]]){const sl=K.box(1.1,.15,.8,0x7a6048,x,.3,z);sl.rotation.set(.5,ry,.2);K.world(sl)}
 // kunai and shuriken stuck in the ground
 for(let i=0;i<10;i++){const x=(r()-.5)*7,z=(r()-.5)*11;if(Math.abs(x)<1.5&&Math.abs(z)<3.6)continue;const k=K.group(K.cone(.04,.2,0x4a4e5a,0,.08,0,4),K.box(.03,.12,.03,0xb8b0a0,0,.24,0));k.position.set(x,0,z);k.rotation.set((r()-.5)*.6,r()*3,(r()-.5)*.6);K.world(k)}
 // rock pinnacles and mesas round the edge and behind
 const spire=(x,z,h,w)=>{const s=K.cyl(w*.6,w,h,0x8a6a54,x,h/2,z,6);K.world(s);K.world(K.cyl(w*.65,w*.6,h*.12,0x6a5040,x,h*.95,z,6))};
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2,R=6.5+r()*1.5;const x=Math.cos(a)*R*.75,z=Math.sin(a)*R*1.1;if(x+z>1.5)continue;spire(x,z,1.5+r()*2.5,.5+r()*.5)}
 for(let i=0;i<8;i++){const x=-20+i*6+r()*2,z=-16-r()*4,w=2+r()*2,h=2+r()*3;K.world(K.box(w*2,h,w,0x7a5a4c,x,h/2,z));K.world(K.box(w*2.1,.3,w*1.05,0x5a4034,x,h,z))}
 // dusk sky: bands of deep plum to red-orange at the horizon
 for(const [y,c] of [[8,0x3a2430],[4,0x7a3a3a],[2,0xc8603a],[.8,0xf0a060]]){const p=new T.Mesh(new T.PlaneGeometry(90,y<2?1.4:3.6),K.BM(c));p.position.set(0,y,-22);K.world(p)}
 // ambient: columns of smoke rising far off, dust drifting over the field
 const sm=K.group();const puffs=[];for(const [cx,cz] of [[-8,-14],[6,-15],[12,-12]])for(let i=0;i<6;i++){const p=new T.Mesh(new T.IcosahedronGeometry(.6,0),K.BM(0x4a3a3a,.5));p.castShadow=false;sm.add(p);puffs.push({p,o:i/6,cx,cz})}
 K.ambient(sm,(t)=>{for(const q of puffs){const k=(t*.08+q.o)%1;q.p.position.set(q.cx+Math.sin(k*4+q.o*9)*.5+k*2,1+k*7,q.cz);q.p.scale.setScalar(.6+k*2);q.p.material.opacity=.5*(1-k)}});
 const du=K.group();const ds=[];for(let i=0;i<10;i++){const d=new T.Mesh(new T.BoxGeometry(.06,.06,.06),K.BM(0xc8a888,.6));du.add(d);ds.push(i/10)}
 K.ambient(du,(t)=>{du.children.forEach((d,i)=>{const k=(t*.1+ds[i])%1;d.position.set(-5+k*10,.3+Math.sin(t+i)*.2+i*.08,-7+i*.5);d.visible=k>.05&&k<.95})})};

// ---------- moves ----------
// Perfect Susanoo (wiki: the Susanoo grows from ribs to skeleton to an armoured warrior; Madara's is blue, with a
// long-nosed tengu face, and wields swords): blue chakra ribs curl up round him, then the armoured giant forms over
// them, its long-nosed face and great sword raised; it stands guard, then fades
function susanoo(K){const T=K.T,g=K.group(),P={};const mat=(o)=>{const m=K.BM(SUS,o);m.depthWrite=false;return m};
 P.ribs=K.group();for(let i=0;i<6;i++){const r=new T.Mesh(new T.TorusGeometry(.55,.06,4,14,Math.PI*1.3),mat(.7));r.rotation.set(Math.PI/2,0,-Math.PI*.65);r.position.y=.6+i*.18;r.scale.setScalar(1-i*.05);P.ribs.add(r)}g.add(P.ribs);
 P.body=K.group();const bx=(w,h,d,x,y,z,o=.45)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(o));m.position.set(x,y,z);P.body.add(m);return m};
 bx(1.6,1.6,1.0,0,1.9,0);bx(1.9,.4,1.2,0,2.7,0,.5);bx(.9,.8,.8,0,3.2,.05,.5);bx(.12,.12,.6,0,3.15,.65,.7);bx(.2,.5,.12,0,3.7,.25,.6);
 for(const s of [-1,1]){bx(.5,1.3,.5,s*1.15,2.0,.1);bx(.7,.5,.7,s*1.0,2.75,0,.5);bx(.14,.06,.02,s*.18,3.25,.46,.95).material.color.setHex(0xffffff)}
 P.sword=K.group();const sb=new T.Mesh(new T.BoxGeometry(.18,2.6,.06),mat(.75));sb.position.y=1.3;P.sword.add(sb);P.sword.position.set(1.15,1.4,.4);P.sword.rotation.x=-.4;P.body.add(P.sword);g.add(P.body);
 g.userData.P=P;return g}
MV.susanoo=(K,me,foe)=>{const tw=K.toward(me),o0=me.o;const su=susanoo(K);su.position.copy(me.pos);su.rotation.y=tw>0?0:Math.PI;
 hold(K,me,{aR:-.6,aRz:-.3,aRf:-.8,aL:-.3,aLz:.2,look:.1,crouch:.05},1.6);
 const P=su.userData.P;P.body.scale.setScalar(.01);P.ribs.children.forEach(r=>r.scale.setScalar(.01));
 K.add(su,(e)=>{su.position.copy(me.pos);P.ribs.children.forEach((r,i)=>{const k=clamp01((e.t-i*.06)/.2);r.scale.setScalar(Math.max(.01,k*(1-i*.05)))});
  const k=clamp01((e.t-.45)/.35);P.body.scale.setScalar(Math.max(.01,ease(k)));P.sword.rotation.x=-.4-Math.sin(clamp01((e.t-.8)/.4)*Math.PI)*.8;
  const f=e.t>1.6?Math.max(0,1-(e.t-1.6)/.4):1;su.traverse(m=>{if(m.isMesh){if(m.userData.o0==null)m.userData.o0=m.material.opacity;m.material.opacity=m.userData.o0*f}});return e.t<2});
 K.lamp(SUS,(e)=>e.t<2&&[me.pos.clone().add(K.V(0,2,0)),e.t<.5?e.t/.5*.7:e.t<1.6?.8:Math.max(0,.8-(e.t-1.6)*2)],1.3);return 0};
// Majestic Destroyer Flame (wiki: a fire technique that blows out a vast wall of flame covering a huge area): hand sign
// at his mouth, a deep breath, and one enormous wave of fire rolls out from his lips across the whole field
MV.madara_fire=(K,me,foe)=>{const tw=K.toward(me),o0=me.o;swing(K,me,[[0,{aR:-1.3,aRz:-.4,aRf:-1.8,aL:-1.2,aLz:.4,aLf:-1.7,look:.2,lean:-.12}],[.4,{aR:-1.3,aRz:-.4,aRf:-1.8,look:.25,lean:-.15}],[.5,{look:-.05,lean:.2,crouch:.1}],[1.4,{look:-.05,lean:.2,crouch:.1,aR:-1.25,aRf:-1.75}]],{hold:.1});
 // one rolling torrent of fire: billows pour from his mouth, swell as they travel and merge into one mass; each billow is
 // a dark-red skin round an orange body round a yellow core, with tongues licking up and smoke rolling off the top
 const T=K.T,geo=new T.IcosahedronGeometry(1,1),cg=new T.ConeGeometry(1,1,5);cg.translate(0,.5,0);const LAY=[[1,0xb8280e,.55],[.78,0xff6a14,.85],[.5,0xffc838,.95],[.28,0xfff0a0,1]];
 const billow=(org,dir,side)=>{const g=K.group(),ms=[];for(const [k,c,o] of LAY){const m=new T.Mesh(geo,K.BM(c,o));m.castShadow=false;m.material.depthWrite=k<.6;m.scale.setScalar(k);g.add(m);ms.push(m)}
  for(let i=0;i<3;i++){const t=new T.Mesh(cg,K.BM(i?0xff8a1a:0xffb030,.9));t.castShadow=false;t.position.set((Math.random()-.5)*.9,.55,(Math.random()-.5)*.9);t.rotation.z=(Math.random()-.5)*.5;g.add(t);ms.push(t)}
  g.position.copy(org);g.scale.setScalar(.05);const v=dir.clone().multiplyScalar(6.5+Math.random()*1.2);v.x+=side;const ph=Math.random()*6;const len=1.15;
  K.add(g,(e,dt)=>{g.position.addScaledVector(v,dt);v.multiplyScalar(Math.pow(.35,dt));if(g.position.y>.7)g.position.y-=dt*1.6;
   const k=Math.min(1,e.t/len),r=.25+k*1.35;g.scale.set(r*(1+Math.sin(e.t*19+ph)*.08),r*(.9+Math.sin(e.t*23+ph)*.1),r*(1+Math.cos(e.t*17+ph)*.08));g.rotation.y+=dt*2;
   ms.slice(4).forEach((t,i)=>{t.scale.set(.18,.55+Math.abs(Math.sin(e.t*14+i*2+ph))*.6,.18)});
   const f=e.t>len-.35?Math.max(0,(len-e.t)/.35):1;ms[0].material.opacity=.55*f;ms[1].material.opacity=.85*f;ms[2].material.opacity=.95*f*f;ms[3].material.opacity=f*f*f;ms.slice(4).forEach(t=>t.material.opacity=.9*f*f);
   if(e.t>.3&&Math.random()<dt*5){const sm=new T.Mesh(geo,K.BM(0x3a2a26,.5));sm.castShadow=false;sm.material.depthWrite=false;sm.position.copy(g.position).add(K.V(0,r*.8,0));sm.scale.setScalar(r*.45);K.add(sm,(e2,dt2)=>{sm.position.y+=dt2*1.4;sm.scale.multiplyScalar(1+dt2*.8);sm.material.opacity=.5*(1-e2.t/.9);return e2.t<.9})}
   return e.t<len})};
 K.at(.5,()=>{if(me.o!==o0)return;const st=K.add(K.group(),(e)=>{if(me.o!==o0)return false;const mouth=K.head(me).add(K.V(0,-.12,0)),dir=K.chest(foe).sub(mouth);dir.y=0;dir.normalize();mouth.addScaledVector(dir,.22);
   if(e.t<.75&&Math.random()<.75){billow(mouth,dir.clone().add(K.V(0,-.08,0)),(Math.random()-.5)*1.6)}if(Math.random()<.5)embers(K,mouth.clone().addScaledVector(dir,1+Math.random()*3).add(K.V(0,Math.random(),0)),1);return e.t<.8})});
 K.lamp(0xff7a2a,(e)=>e.t<2.2&&[me.pos.clone().lerp(foe.pos,.6).add(K.V(0,1.2,0)),e.t<.5?0:e.t<.8?(e.t-.5)/.3*1.1:e.t<1.6?1.1:Math.max(0,1.1-(e.t-1.6)/.5*1.1)],1.8);
 K.at(.85,()=>{K.impact(.1,2);K.knock(foe,1.4,.3);K.scorch(foe.pos,1.5,0x2a1a10,.55,8)});return .85};
// Rinnegan: Limbo: Border Jail (wiki: the Rinnegan casts invisible shadows of Madara into the Limbo world that act on
// their own and cannot be seen without a Rinnegan): ripples ring his eyes, then dark violet shadows of Madara appear
// round the enemy, seize it and hold it rigid, and melt away
MV.rinnegan=(K,me,foe)=>{const o0=me.o;hold(K,me,{look:.12,aR:-.2,aL:-.2},1.4);
 K.at(.05,()=>{for(const x of [-.065,.065]){const r=new K.T.Mesh(new K.T.RingGeometry(.03,.045,12),K.BM(0xb89aff,.9));if(me.o!==o0)return;r.position.set(x,.165,.15);me.b.head.add(r);K.add(K.group(),(e)=>{r.scale.setScalar(1+e.t*6);r.material.opacity=.9*(1-e.t/.5);if(e.t>=.5){r.parent&&r.parent.remove(r);return false}return true})}});
 const sh=[];for(let i=0;i<3;i++){const a=(i-1)*1.3+Math.PI,p=foe.pos.clone().add(K.V(Math.sin(a)*.65,0,Math.cos(a)*.65*K.toward(me)*-1));
  K.at(.35+i*.08,()=>{const o=F.madara.build(K);o.traverse(m=>{if(m.isMesh){m.material=K.BM(0x2a1a4a,.001);m.castShadow=false;m.material.depthWrite=false}});o.position.copy(p);o.rotation.y=Math.atan2(foe.pos.x-p.x,foe.pos.z-p.z);const b=o.userData.b;b.aR.rotation.x=b.aL.rotation.x=-1.4;
   K.add(o,(e)=>{const op=.6*(e.t<.2?e.t/.2:e.t>1.1?Math.max(0,1-(e.t-1.1)/.3):1);o.traverse(m=>{if(m.isMesh)m.material.opacity=op});o.position.lerpVectors(p,foe.pos.clone().lerp(p,.6),Math.min(1,e.t/.2));return e.t<1.4})})}
 K.at(.55,()=>{K.impact(.06,1.2);K.pose(foe,{aR:.25,aL:.25,aRz:.3,aLz:-.3,lean:-.05},1.0);const r=new K.T.Mesh(new K.T.TorusGeometry(.5,.04,4,20),K.BM(0x8a6ad8,.7));r.rotation.x=Math.PI/2;r.position.copy(K.chest(foe));K.add(r,(e)=>{r.scale.setScalar(1-e.t*.3);r.material.opacity=.7*(1-e.t/1);return e.t<1})});return .55};
// Tengai Shinsei (wiki: Madara calls down a gigantic meteorite from the sky): he raises one hand; the sky darkens and a
// huge rock, glowing red underneath, falls slowly out of the clouds onto the enemy and crashes in a vast cloud of dust
// and a ring of shattered earth
function rock(K,r){const g=K.group();const m=new K.T.Mesh(new K.T.IcosahedronGeometry(r,1),K.M(0x5a4a44));const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const v=K.V(p.getX(i),p.getY(i),p.getZ(i));v.multiplyScalar(.85+Math.random()*.3);p.setXYZ(i,v.x,v.y,v.z)}m.geometry.computeVertexNormals();
 const h=new K.T.Mesh(new K.T.IcosahedronGeometry(r*.92,1),K.BM(0xff6a2a,.55));h.position.y=-r*.25;h.scale.y=.6;h.castShadow=false;g.add(m,h);return g}
MV.meteor=(K,me,foe)=>{swing(K,me,[[0,{aR:-2.9,aRz:-.1,aRf:-.1,look:.35,lean:-.1}],[1.5,{aR:-2.9,look:.35,lean:-.1}],[1.8,{aR:-.3,look:0,lean:0}]],{hold:.1,rate:16});
 const big=rock(K,1.8);const from=foe.pos.clone().add(K.V(-2,11,-K.toward(me)*3)),to=foe.pos.clone().add(K.V(0,.8,0));big.position.copy(from);
 K.add(big,(e)=>{const k=Math.min(1,e.t/1.55),q=k*k;big.position.lerpVectors(from,to,q);big.rotation.x+=.01;big.rotation.z+=.006;if(k>.2&&Math.random()<.5){const s=fxBox(K,.25,.25,.25,0x6a5a50,.7);s.position.copy(big.position).add(K.V((Math.random()-.5)*2,1.5,(Math.random()-.5)*2));K.add(s,(e2)=>{s.material.opacity=.7*(1-e2.t/.5);s.scale.setScalar(1+e2.t*2);return e2.t<.5})}
  if(k>=1){big.position.y=to.y-(e.t-1.55)*7.5;big.children[1].material.opacity=Math.max(0,.55-(e.t-1.55)*2)}return e.t<1.95});
 K.lamp(0xff6a2a,(e)=>e.t<2.2&&[foe.pos.clone().add(K.V(0,2,0)),e.t<1?e.t*.4:e.t<1.6?.4+(e.t-1)*1:Math.max(0,1-(e.t-1.6)/.5)],1.5);
 K.at(1.55,()=>{K.impact(.25,3.6);K.knock(foe,2.4,1.2);const p=foe.pos.clone();K.scorch(p,2,0x2a2018,.7,9);K.flatRing(p.clone().setY(.15),0xc8a070,3.4,.6,.8);K.dust(p,18,.45,0x8a7058,1.4);
  for(let i=0;i<16;i++){const c=new K.T.Mesh(new K.T.IcosahedronGeometry(.14+Math.random()*.2,0),K.M(i%3?0x5a4a44:0x6a5040));c.castShadow=false;const v=K.V((Math.random()-.5)*6,3+Math.random()*3,(Math.random()-.5)*6);c.position.copy(p).add(K.V(0,.3,0));K.add(c,(e,dt)=>{v.y-=9.8*dt;c.position.addScaledVector(v,dt);c.rotation.x+=dt*5;return e.t<1.2&&c.position.y>-.1})}});return 1.55};
MV.meteor_echo=MV.meteor;
S3.mdRock=rock;
Object.assign(S3.meta,{susanoo:{d:0,len:2},madara_fire:{k:'big',d:.85,len:1.8},rinnegan:{d:.55,len:1.5},meteor:{k:'big',d:1.55,len:2.4},meteor_echo:{k:'big',d:1.55,len:2.4}});
// win pose: Madara stands tall with arms folded loosely, chin raised, looking down on the loser
S3.wins=S3.wins||{};S3.wins.madara=(K,me)=>{K.pose(me,{aR:-.55,aRz:-.4,aRf:-1.6,aL:-.5,aLz:.4,aLf:-1.7,look:.3,lean:-.08})};
})();
