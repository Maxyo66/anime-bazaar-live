// Akaza, Upper Moon Three, on the pixel stage (Tanjiro's story rival): his figure, the Mugen Train dawn clearing, and
// his four cards.
// Look (wiki: short pink hair, pale skin, dark blue line markings over his whole body (face, arms, torso, legs, feet),
// yellow eyes): a short open magenta vest with dark trim, loose cream pants to mid-calf with a navy sash, barefoot.
// He fights bare-handed in the Soryu style; Destructive Death techniques throw shockwaves, drawn here as pale blue-white
// rings. Technique Development: Compass Needle = a snowflake-shaped compass with twelve points spreading under his feet.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx)return;const F=S3.figs,G=S3.grounds,MV=S3.moves,human=S3.human;
const {ADD,lerp,clamp01,ease}=S3.fx;
const SKIN=0xf3e6e2,LINE=0x2a3ab8,HAIR=0xf07aa8,HAIR2=0xd8588a,VEST=0xb8347a,TRIM=0x4a1640,PANT=0xe8e0d0,SASH=0x2a2c58,WAVE=0xd8f0ff,COMP=0x8ad8ff;
const fxBox=(K,w,h,d,c,o=1)=>S3.kit.bit(K,w,h,d,c,o);

// ---------- figure ----------
function akazaBuild(K){const {g,b}=human(K,{hip:.8,leg:PANT,shoe:SKIN,lw:.14,ld:.16,lx:.1,arm:SKIN,aw:.13,al:.54,sx:.3,sy:.6,neck:.72,hand:SKIN});
 // legs with knees: loose pants to mid-calf, bare striped shins, bare feet with the lines across the toes
 const H=.76;b.legH=H;for(const [l,k] of [[b.lL,'lLk'],[b.lR,'lRk']]){l.clear();l.add(K.box(.19,H/2+.03,.21,PANT,0,-H/4,0));
  const sh=K.group();sh.position.y=-H/2;sh.add(K.box(.2,H*.18,.22,PANT,0,-H*.08,0),K.box(.12,H*.3,.13,SKIN,0,-H*.33,0));sh.add(K.box(.135,.07,.145,LINE,0,-H*.3,0));
  const ft=K.group();ft.position.y=-H/2;ft.add(K.box(.13,.06,.24,SKIN,0,0,.04),K.box(.14,.02,.02,LINE,0,.01,.12),K.box(.14,.02,.02,LINE,0,.01,.06));sh.add(ft);l.add(sh);b[k]=sh;b[k.replace('k','ft')]=ft}
 // bare arms with elbows, dark blue bands on each arm (one bold band per segment: thin close-set bands broke into
 // flickering speckle at stage size, the owner 12-13), fists
 for(const [a,k] of [[b.aL,'aLf'],[b.aR,'aRf']]){a.clear();a.add(K.box(.14,.3,.15,SKIN,0,-.15,0),K.box(.155,.07,.165,LINE,0,-.17,0));const fo=K.group();fo.position.y=-.29;
  fo.add(K.box(.12,.26,.13,SKIN,0,-.13,0),K.box(.135,.07,.145,LINE,0,-.13,0),K.box(.13,.13,.14,SKIN,0,-.33,0),K.box(.14,.07,.15,LINE,0,-.29,0));fo.userData.len=.37;a.add(fo);b[k]=fo}
 // torso: lean muscle with the line markings running across the chest and down the abs, open magenta vest, navy sash
 b.body.add(K.box(.38,.56,.22,SKIN,0,.34,0),K.box(.16,.1,.03,0xe8d6d2,-.09,.5,.115),K.box(.16,.1,.03,0xe8d6d2,.09,.5,.116),K.box(.14,.1,.14,SKIN,0,.66,0));
 for(const [x,y,w,rz] of [[0,.56,.3,0],[-.1,.38,.14,.5],[.1,.38,.14,-.5],[0,.2,.2,0]])
  {const l=K.box(w,.065,.02,LINE,x,y,.12);l.rotation.z=rz;b.body.add(l)}
 b.body.add(K.box(.42,.56,.06,VEST,0,.35,-.13),K.box(.09,.54,.27,VEST,-.19,.36,0),K.box(.09,.54,.27,VEST,.19,.36,0),K.box(.045,.54,.03,TRIM,-.145,.36,.135),K.box(.045,.54,.03,TRIM,.145,.36,.135),
  K.box(.44,.04,.29,TRIM,0,.09,0),K.box(.41,.1,.25,SASH,0,.04,0),K.box(.08,.18,.03,SASH,.1,-.06,.13));
 // head: pale face with the line markings (around the eyes, down the cheeks, across the forehead), yellow eyes with
 // dark rims, a thin mouth; short spiky pink hair
 b.head.add(K.box(.27,.28,.26,SKIN,0,.15,0),K.box(.065,.04,.02,0xf2d84a,-.065,.17,.135),K.box(.065,.04,.02,0xf2d84a,.065,.17,.135),K.box(.025,.03,.02,0x2a3a8a,-.065,.17,.142),K.box(.025,.03,.02,0x2a3a8a,.065,.17,.142),
  K.box(.07,.015,.02,LINE,-.065,.195,.137),K.box(.07,.015,.02,LINE,.065,.195,.137),K.box(.015,.09,.02,LINE,-.1,.12,.136),K.box(.015,.09,.02,LINE,.1,.12,.136),K.box(.015,.08,.02,LINE,-.04,.12,.136),K.box(.015,.08,.02,LINE,.04,.12,.136),
  K.box(.18,.015,.02,LINE,0,.24,.136),K.box(.07,.015,.02,0x8a4a5a,0,.07,.136),K.box(.02,.04,.02,0xd8c4c0,0,.115,.14));
 b.hair=K.group(K.box(.29,.08,.28,HAIR,0,.31,-.005),K.box(.29,.2,.07,HAIR,0,.2,-.12),K.box(.05,.16,.18,HAIR,-.145,.22,-.03),K.box(.05,.16,.18,HAIR,.145,.22,-.03));
 for(const h of [[-.1,.34,.06,-.5,.9,.3,.14,.05],[0,.35,.06,0,1,.25,.15,.05],[.1,.34,.06,.5,.9,.3,.14,.05],[-.14,.28,-.06,-1,.5,-.3,.13,.05],[.14,.28,-.06,1,.5,-.3,.13,.05],[-.06,.3,-.14,-.3,.5,-1,.14,.05],[.06,.3,-.14,.3,.5,-1,.14,.05],
  [-.08,.3,.13,-.4,-.5,.8,.12,.04],[.05,.31,.14,.2,-.6,.8,.12,.04]])b.hair.add(S3.fx.spike(K,(h[0]*7|0)%2?HAIR2:HAIR,h));
 b.head.add(b.hair);return g}
// his guard whenever no move holds his arms: fists up, left a little ahead
function akazaIdle(f,t,dt){const b=f.b,p=f.pose;if(p.aR!=null||p.aL!=null||p.aRf!=null||p.aLf!=null)return;const k=Math.min(1,dt*10);
 const tg={aR:-.55,aRz:-.15,aRf:-1.7,aL:-.9,aLz:.15,aLf:-1.35};for(const a of ['aR','aL']){b[a].rotation.x+=(tg[a]-b[a].rotation.x)*k;b[a].rotation.z+=(tg[a+'z']-b[a].rotation.z)*k;b[a+'f'].rotation.x+=(tg[a+'f']-b[a+'f'].rotation.x)*k}}
F.akaza={height:1.76,idle:akazaIdle,build:K=>akazaBuild(K)};

// ---------- ground: the clearing beside the derailed Mugen Train, just before dawn ----------
G.mugen=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x1b2344);K.sun(0xffd0b8,.95,[-5,6,-6]);K.hemi(0x9aa6d8,0x4a4a3a,.85);
 const far=new T.Mesh(new T.PlaneGeometry(90,90),K.M(0x1e2a22));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);
 // the clearing: a grassy slab with worn dirt in the middle where they fight, tufts, stones
 K.world(...K.sheet(44,.6,44,0x3a5a3a,-4,-.3,-4));
 // the ground the derailed cars ploughed up: one long torn scar of earth, widest where they fight, with turf thrown to its sides
 {const c=[];for(let i=0;i<74;i++){const u=i/73,z=-9+u*18,w=1.1+Math.sin(u*Math.PI)*1.5;c.push([w*(.8+r()*.5),.012,.9+r()*.5,[0x5e4e3c,0x66553f,0x54452f,0x6a5946][i%4],-.5+Math.sin(u*5)*.7+(r()-.5)*w*.6,.02+(i%4)*.002,z,(r()-.5)*.7])}
  for(let i=0;i<44;i++){const u=r(),z=-9+u*18,s=i%2?1:-1,w=1.1+Math.sin(u*Math.PI)*1.5;c.push([.25+r()*.4,.1+r()*.14,.2+r()*.3,i%3?0x4c3e2c:0x3e6238,-.5+Math.sin(u*5)*.7+s*(w+.35+r()*.5),.05,z,r()*3,(r()-.5)*.5,(r()-.5)*.5])}K.scatter(c)}
 {const tf=[];for(let i=0;i<420;i++){const x=(r()-.5)*22,z=(r()-.5)*22;if(Math.abs(x)<2.9&&Math.abs(z)<9)continue;tf.push([.06+r()*.06,.08+r()*.12,.06,r()<.5?0x3a6a3a:0x4a7a40,x,.05,z])}
  for(let i=0;i<30;i++){const x=(r()-.5)*5,z=(r()-.5)*9;if(Math.hypot(x,Math.abs(z)-2.5)<1.2)continue;tf.push([.1+r()*.12,.05,.08+r()*.1,r()<.5?0x6a6a70:0x5a5048,x,.06,z])}K.scatter(tf)}
 for(const [x,z,s] of [[-3.4,-1.6,.5],[3.5,2.2,.4],[-3.2,4.6,.35],[3.3,-4.4,.55]]){const st=K.ball(s,0x5a5a66,x,s*.4,z,0);st.scale.y=.6;K.world(st)}
 // cedar forest round the clearing: dark trunks, tiered dark-green foliage
 const cedar=(x,z,h)=>{K.world(K.box(.22,h*.4,.22,0x3a2a22,x,h*.2,z));for(let i=0;i<4;i++){const c=K.cone(.9-i*.18,h*.32,i%2?0x1e3a2c:0x234434,x,h*.36+i*h*.17,z,6);K.world(c)}};
 for(let i=0;i<22;i++){const a=i/22*Math.PI*2,R=6.2+r()*1.2;const x=Math.cos(a)*R*.75,z=Math.sin(a)*R*1.15;if(z<-5&&x<-1)continue;if(x+z>1.5)continue;cedar(x,z,2.6+r()*1.6)}
 for(let i=0;i<14;i++){const x=(r()-.5)*24,z=-12-r()*6;cedar(x,z,3.5+r()*2)}
 // the derailed Mugen Train on the far left: the black locomotive on its side, cars tipped and jack-knifed, bent rails
 const car=(x,z,ry,rz,len,loco)=>{const g=K.group();g.add(K.box(1.3,1.3,len,loco?0x18181c:0x1e2a24,0,.65,0),K.box(1.34,.12,len+.02,0x5a1a1a,0,.2,0),K.box(1.36,.14,len+.04,0x101014,0,1.34,0));
  if(!loco)for(let i=0;i<4;i++){const w=new T.Mesh(new T.BoxGeometry(1.36,.3,.4),K.BM(0xffd890));w.position.set(0,.85,-len/2+.6+i*(len-1.2)/3);g.add(w)}
  else{g.add(K.cyl(.55,.55,len*.6,0x18181c,0,.9,.2,10),K.cyl(.22,.26,.6,0x18181c,0,1.6,len*.3,8),K.box(1.2,.3,.4,0xc8a03a,0,.4,len/2));g.children[3].rotation.x=Math.PI/2}
  for(const s of [-1,1])for(const zz of [-len/3,len/3])g.add(K.cyl(.22,.22,.1,0x2a2a2e,s*.62,.05,zz,8));g.children.slice(-4).forEach(c=>c.rotation.z=Math.PI/2);
  g.position.set(x,0,z);g.rotation.set(0,ry,rz);K.world(g)};
 car(-6.2,-6.6,.5,1.35,4,true);car(-5,-2.2,-.25,.35,3.6);car(-6.6,1.8,.3,1.2,3.6);
 for(let i=0;i<6;i++){const rl=K.box(.08,.08,1.4,0x6a6a72,-4.6+i*.12,.06,-4.8+i*1.3);rl.rotation.y=.2+i*.08;rl.rotation.z=.2;K.world(rl)}
 // dawn: dark sky over the trees with a pink-orange glow low on the horizon, distant ridges, last stars
 for(const [y,c] of [[7,0x1b2344],[3.2,0x4a4a7a],[1.6,0x9a6a82],[.6,0xe0907a]]){const p=new T.Mesh(new T.PlaneGeometry(80,y<2?1.3:3.4),K.BM(c));p.position.set(0,y,-22);K.world(p)}
 for(let i=0;i<7;i++){const m=K.cone(4+r()*3,3+r()*2,0x14182c,-24+i*8,.9,-20.5,4);K.world(m)}
 for(let i=0;i<28;i++){const s=new T.Mesh(new T.BoxGeometry(.06,.06,.06),K.BM(0xffffff,.5+r()*.5));s.position.set((r()-.5)*40,6+r()*8,-21);K.world(s)}
 // ambient: smoke curling up from the wrecked locomotive, a few embers drifting
 const sm=K.group();const puffs=[];for(let i=0;i<10;i++){const p=new T.Mesh(new T.IcosahedronGeometry(.4,0),K.BM(0x4a4a56,.45));p.castShadow=false;sm.add(p);puffs.push({p,o:i/10})}
 K.ambient(sm,(t)=>{for(const q of puffs){const k=(t*.12+q.o)%1;q.p.position.set(-6+Math.sin(k*5+q.o*9)*.4+k*1.2,1.4+k*5,-6.8+k*.8);q.p.scale.setScalar(.5+k*1.6);q.p.material.opacity=.45*(1-k)}});
 const em=K.group();const ems=[];for(let i=0;i<8;i++){const e=new T.Mesh(new T.BoxGeometry(.05,.05,.05),K.BM(0xffa040));em.add(e);ems.push(i/8)}
 K.ambient(em,(t)=>{em.children.forEach((e,i)=>{const k=(t*.2+ems[i])%1;e.position.set(-5.6+Math.sin(i*3+t)*.8,1+k*3.5,-6+Math.cos(i*2)*.8);e.visible=k<.85})})};

// ---------- helpers ----------
// a shockwave: a pale ring (Destructive Death), facing along dir, growing as it flies
function wave(K,r,col=WAVE,o=.9){const m=S3.kit.mesh(S3.kit.quad(false),S3.kit.mat('ring',[col],{a:.7,o}));m.scale.set(r*3.1,r*3.1,1);m.material.side=2;const g=K.group(m);g.userData.m=m;return g}
function shoot(K,me,foe,from,dur,r,onHit){const w=wave(K,r);const to=K.chest(foe);w.position.copy(from);w.lookAt(to);let hit=false;
 K.add(w,(e)=>{const k=clamp01(e.t/dur);w.position.lerpVectors(from,to.clone().add(to.clone().sub(from).normalize().multiplyScalar(1.2)),k);w.scale.setScalar(.6+k*1.1);w.userData.m.material.opacity=.9*(k<.85?1:(1-k)/.15);
  if(k>.72&&!hit){hit=true;onHit&&onHit()}return k<1});return w}
// the snowflake compass: twelve spokes with branching tips and dots, a ring, spreading under his feet
function compass(K,me,R=1.5,dur=1.4,col=COMP){const g=K.group();const spokes=[];
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2,s=K.group();s.rotation.y=a;const L=R*(i%3===0?1:.78);s.add(fxBox(K,.05,.02,L,col,.85));s.children[0].position.z=L/2;
  for(const sd of [-1,1]){const br=fxBox(K,.04,.02,L*.28,col,.8);br.position.set(sd*.07,0,L*.72);br.rotation.y=sd*.7;s.add(br)}s.add(fxBox(K,.09,.025,.09,0xffffff,.95));s.children[3].position.z=L+.05;g.add(s);spokes.push(s)}
 const ring=new K.T.Mesh(new K.T.TorusGeometry(R*.55,.025,4,32),K.BM(col,.7));ring.rotation.x=Math.PI/2;g.add(ring);
 g.position.copy(me.pos).setY(.09);g.scale.setScalar(.01);
 K.add(g,(e)=>{const k=e.t<.35?ease(e.t/.35):e.t<dur-.3?1:Math.max(.01,1-(e.t-(dur-.3))/.3);g.scale.setScalar(Math.max(.01,k));g.position.copy(me.pos).setY(.09);g.rotation.y=e.t*.4;return e.t<dur});return g}
const STANCE={crouch:.2,lLz:-.38,lRz:.38,twist:.35,aL:-1.45,aLz:.1,aLf:-.25,aR:-.25,aRz:-.15,aRf:-1.75,look:-.05};

// ---------- moves ----------
// Technique Development: Compass Needle (wiki/vsbattles: a snowflake-shaped compass numbered round its points appears
// beneath him; he reads his opponent's fighting spirit): he drops into the Soryu stance - wide, low, left fist out, right
// fist at the hip - and the snowflake compass spreads under his feet; the needle points flare toward the enemy.
MV.akaza_compass=(K,me,foe)=>{K.pose(me,STANCE,1.5);compass(K,me,1.6,1.6);K.lamp(COMP,(e)=>e.t<1.6&&[me.pos.clone().add(K.V(0,.4,0)),e.t<.4?e.t/.4*.6:Math.max(0,.6-(e.t-.4)*.5)],1.4);
 for(let i=0;i<10;i++)K.at(.2+i*.1,()=>{const s=fxBox(K,.05,.12,.05,COMP,.8);const p=me.pos.clone().add(K.V((Math.random()-.5)*.9,.1,(Math.random()-.5)*.9));s.position.copy(p);K.add(s,(e)=>{s.position.y+=.03;s.material.opacity=.8*(1-e.t/.5);return e.t<.5})});
 K.at(.6,()=>{const tw=K.toward(me);for(let i=0;i<3;i++){const m=fxBox(K,.1,.03,.5,0xffffff,.9);K.add(m,(e)=>{m.position.copy(me.pos).add(K.V((i-1)*.25,.11,tw*(1.7+e.t*1.2)));m.material.opacity=.9*(1-e.t/.5);return e.t<.5})}});return 0};
// Destructive Death: Air Type - Disorder (wiki/vsbattles: rapid forward punches send a barrage of big shockwaves; it
// overpowered Rengoku's Flame Tiger): from his stance he pistons both fists into the air in a blur and ring after ring
// of shockwaves flies across the clearing into the enemy.
MV.akaza_disorder=(K,me,foe)=>{K.pose(me,{...STANCE,aR:-1.5,aRf:-.1},1.1);
 for(let i=0;i<8;i++)K.at(.12+i*.1,()=>{const R=i%2===0;K.pose(me,R?{aR:-1.55,aRf:0,aL:-.6,aLf:-1.6,twist:-.25}:{aL:-1.55,aLf:0,aR:-.6,aRf:-1.6,twist:.35},.1);
  const from=K.hand(me,R?'aR':'aL').add(K.V(0,0,K.toward(me)*.15));shoot(K,me,foe,from,.38,.32+(i%3)*.06,()=>{if(i%2===0){K.impact(.05,1.2);K.knock(foe,.6,.15)}if(i===7)K.dust(foe.pos,4,.2)})});
 K.at(.94,()=>K.pose(me,STANCE,.3));return .45};
// Destructive Death: Annihilation Type (vsbattles: he crouches with his arms at his sides, then lunges and releases two
// circular shockwaves from his palms; it went straight through Rengoku's Ninth Form): the compass flares under him, he
// sinks low with his arms drawn back to his sides, the air trembling, then he bursts across the clearing and drives
// both palms into the enemy - two huge rings blast out through them.
MV.akaza_annihilation=(K,me,foe)=>{const home=me.pos.clone(),spot=foe.pos.clone().add(K.V(0,0,-K.toward(me)*1.05));me.flags.hold=K.now()+2.2;
 K.pose(me,{crouch:.32,lean:.25,lLz:-.42,lRz:.42,aL:.55,aLz:.25,aLf:-.4,aR:.55,aRz:-.25,aRf:-.4,look:-.15},1);compass(K,me,1.9,1.4,0xb8e8ff);
 K.lamp(0xb8e8ff,(e)=>e.t<2&&[me.pos.clone().add(K.V(0,.8,0)),e.t<.95?e.t/.95*.8:Math.max(0,.8-(e.t-.95)*.8)],2);
 for(let i=0;i<8;i++)K.at(i*.11,()=>K.impact(0,.2+i*.05));
 K.at(.95,()=>{K.add(K.group(),(e)=>{const k=ease(Math.min(1,e.t/.15));me.pos.lerpVectors(home,spot,k);me.vel.set(0,0,0);return e.t<.15});K.pose(me,{crouch:.16,lean:.3,lLz:-.3,lRz:.3,aL:-1.5,aLz:-.15,aLf:0,aR:-1.5,aRz:.15,aRf:0},.8)});
 K.at(1.1,()=>{const c=K.chest(foe);K.impact(.3,3.4);K.knock(foe,4,1.4,2);for(let j=0;j<2;j++){const w=wave(K,.4,j?0xffffff:WAVE,.95);w.position.copy(c);w.lookAt(c.clone().add(K.V(0,0,K.toward(me))));
   K.add(w,(e)=>{w.scale.setScalar(1+e.t*(5+j*3));w.position.copy(c).add(K.V(0,0,K.toward(me)*e.t*(2+j)));w.userData.m.material.opacity=.95*(1-e.t/.55);return e.t<.55})}
  K.flatRing(foe.pos.clone().setY(.15),0xd8f0ff,3.2,.5,.6);K.dust(foe.pos,12,.3)});
 K.at(1.7,()=>K.add(K.group(),(e)=>{me.pos.lerpVectors(spot,home,ease(Math.min(1,e.t/.5)));me.vel.set(0,0,0);return e.t<.5}));return 1.1};
// Upper Moon Regeneration (the Mugen Train fight: limbs and wounds close in moments): his right arm is shorn off at the
// shoulder and drops, a burst of dark blood, then red flesh knits out of the stump and the arm regrows whole, steaming.
MV.akaza_regen=(K,me)=>{const A=me.b.aR;if(!A)return 0;const o0=me.o;K.pose(me,{lean:.1,look:-.2,aL:-.5,aLz:.3,aLf:-1.2},1.4);
 K.at(.15,()=>{me.o.updateMatrixWorld(true);const p=A.getWorldPosition(K.V());const arm=K.group(K.box(.14,.3,.15,SKIN,0,-.15,0),K.box(.12,.3,.13,SKIN,0,-.42,0),K.box(.13,.13,.14,SKIN,0,-.6,0),K.box(.15,.06,.16,0x8a1a22,0,.01,0));
  arm.position.copy(p);const v=K.V((Math.random()-.5),1.5,-K.toward(me)*.8);K.add(arm,(e,dt)=>{v.y-=9.8*dt;arm.position.addScaledVector(v,dt);arm.rotation.x+=dt*5;if(arm.position.y<.1){arm.position.y=.1;v.set(0,0,0)}return e.t<.9});
  A.visible=false;for(let i=0;i<8;i++){const d=fxBox(K,.05,.05,.05,0x8a1a22,.95);const vv=K.V((Math.random()-.5)*2,Math.random()*2,(Math.random()-.5)*2);d.position.copy(p);K.add(d,(e,dt)=>{vv.y-=9.8*dt;d.position.addScaledVector(vv,dt);return e.t<.4&&d.position.y>.05})}});
 K.at(.55,()=>{if(me.o!==o0)return;A.visible=true;A.scale.set(1,.01,1);const fl=fxBox(K,.18,.2,.18,0xc8283a,.8);
  K.add(fl,(e)=>{if(me.o!==o0){A.scale.set(1,1,1);return false}const k=ease(clamp01(e.t/.5));A.scale.set(1,Math.max(.01,k),1);me.o.updateMatrixWorld(true);fl.position.copy(A.localToWorld(K.V(0,-.3*k,0)));fl.scale.set(1,.5+k*2,1);fl.material.opacity=.8*(1-k);if(e.t>=.5)A.scale.set(1,1,1);return e.t<.5});
  for(let i=0;i<6;i++)K.at(i*.08,()=>{const s=new K.T.Mesh(new K.T.IcosahedronGeometry(.1,0),K.BM(0xf4f0f0,.5));s.position.copy(K.hand(me,'aR'));K.add(s,(e)=>{s.position.y+=.012;s.scale.setScalar(1+e.t*3);s.material.opacity=.5*(1-e.t/.6);return e.t<.6})})});
 K.at(1.1,()=>{const gl=K.glow(.8,0xff5a6a,.001);gl.scale.set(.8,1.3,.8);gl.castShadow=false;K.add(gl,(e)=>{gl.position.copy(K.chest(me));gl.material.opacity=.22*Math.sin(Math.min(1,e.t/.6)*Math.PI);return e.t<.6})});return 0};
Object.assign(S3.meta,{akaza_compass:{d:0,len:1.6},akaza_disorder:{d:.45,len:1.2},akaza_annihilation:{k:'big',d:1.1,len:2.3},akaza_regen:{d:0,len:1.6}});
S3.akz={wave,shoot,compass};
// win pose: Akaza stands tall and holds out an open hand, his offer to become a demon and fight forever
S3.wins=S3.wins||{};
S3.wins.akaza=(K,me)=>{K.pose(me,{aR:-1.45,aRz:-.15,aRf:-.12,aL:0,aLz:.1,aLf:-.2,look:.08})};
})();
