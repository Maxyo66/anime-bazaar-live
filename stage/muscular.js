// Muscular on the pixel stage (My Hero Academia), Deku's story rival, and his ground: the cliff ledge by Kota's
// secret hideout above the Forest Training Camp, at night, with the forest below on fire.
// Look (anime): a huge villain of the Vanguard Action Squad; short spiky blond hair, a scarred face, a prosthetic
// left eye (a silver ball with a red pupil), a dark red sleeveless top, black trousers and boots. His quirk, Muscle
// Augmentation, grows bundles of raw red-pink muscle fibre out over his arms and body. No text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.nar||!S3.ed||!S3.fr||!S3.dk)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {legs,spike,lerp,clamp01,ease}=S3.fx;const {swing,spray,spotBy,fxBox,embers}=S3.tj;const {shinobi,faceOn}=S3.nar;const {fwd}=S3.ed;const {strand}=S3.fr;const {dashTo,windCone,streaks,punchKeys,REST}=S3.dk;
const SK=0xd8a07a,TOP=0x7a2420,PANT=0x24242a,HAIR=0xe8d080,MUS=0xc84a5a,MUS2=0xe87a88,MUS3=0x9a2a3a;

// muscle fibre bundles: striped cords wrapped round a limb; userData.grow(k) swells them
function fibres(K,len,r,n=7){const g=K.group();for(let i=0;i<n;i++){const a=i/n*Math.PI*2,c=K.cyl(r*.35,r*.3,len,[MUS,MUS2,MUS3][i%3],Math.cos(a)*r*.8,-len/2,Math.sin(a)*r*.8,6);c.rotation.z=Math.cos(a)*.08;g.add(c)}g.userData.grow=k=>g.scale.set(1+k*.9,1+k*.12,1+k*.9);return g}
F.muscular={height:2.05,build:K=>{const {g,b}=shinobi(K,{top:TOP,pants:PANT,sleeve:SK,cuff:SK,shoe:0x1a1a1e,skin:SK,hip:.92,legH:.9,neck:.8});
 const TOP2=0x5e1a18,SK2=0xc08a66;
 // a huge, top-heavy brawler (the owner: he must LOOK muscular): a massive barrel chest and slab pecs under the tight red
 // tank top, a narrower waist (V taper), traps rising almost to his ears, round shoulders the size of his head, and
 // arms as thick as other people's legs, corded with fibre even at rest
 b.body.add(K.box(.52,.32,.38,TOP,0,.17,0),K.box(.58,.07,.4,0x1a1a1e,0,.05,0),K.box(.1,.06,.02,0x8a8a90,0,.05,.21));
 b.body.add(K.box(.76,.42,.42,TOP,0,.5,0),K.box(.44,.14,.3,SK,0,.74,-.02));
 for(const s of [-1,1]){b.body.add(K.box(.33,.17,.06,TOP2,s*.17,.55,.2),K.box(.31,.15,.06,TOP,s*.17,.585,.215));
  // traps: sloped slabs from the neck to the shoulder
  const t=K.box(.24,.12,.26,SK,s*.2,.76,-.03);t.rotation.z=-s*.38;b.body.add(t);
  // lats flaring out under the arms
  const l=K.box(.1,.3,.3,TOP,s*.36,.42,-.02);l.rotation.z=s*.22;b.body.add(l);
  // abs: three rows of blocks pressing through the tight top
  for(let r=0;r<3;r++)b.body.add(K.box(.11,.075,.05,TOP2,s*.065,.42-r*.09,.205))}
 b.body.add(K.box(.2,.2,.2,SK,0,.84,0));
 // the arms move out to his wide shoulders and fill out: deltoid caps, biceps, triceps, a forearm like a log, big fists
 for(const [a,f,s] of [[b.aL,b.aLf,-1],[b.aR,b.aRf,1]]){a.position.set(s*.47,.66,0);
  const d=K.ball(.16,SK,0,-.03,0,1);d.scale.set(1.1,1,1.05);a.add(d);const bi=K.ball(.12,SK,0,-.17,.05,1);bi.scale.set(1,1.3,1);a.add(bi);a.add(K.box(.19,.28,.18,SK2,0,-.15,-.035));
  f.add(K.box(.19,.22,.19,SK,0,-.13,0),K.box(.2,.15,.2,SK2,0,-.32,0))}
 // tree-trunk thighs and a wide stance
 for(const [l,s] of [[b.lL,-1],[b.lR,1]]){l.position.x=s*.17;l.add(K.box(.27,.34,.28,PANT,0,-.17,0))}
 // fibre bundles over the bare arms (more grows when he powers up)
 b.fib=[];for(const [a,l,r] of [[b.aL,.36,.13],[b.aR,.36,.13],[b.aLf,.3,.12],[b.aRf,.3,.12]]){const f=fibres(K,l,r,7);f.position.y=-.02;a.add(f);b.fib.push(f)}
 {const f=fibres(K,.62,.2,9);f.rotation.z=Math.PI/2;f.position.set(0,.6,-.08);b.body.add(f);f.visible=false;b.torsoFib=f}
 faceOn(K,b,{skin:SK,eye:0x6a4a2a,brow:0xb89a50,mouth:0x6a2a1a,grin:true});
 // heavy jaw and brow, a scar across the face, the prosthetic left eye (silver ball, red pupil)
 b.head.add(K.box(.3,.08,.27,SK,0,.03,.005),K.box(.29,.035,.05,SK2,0,.235,.115));
 b.head.add(K.ball(.04,0xd8dce4,-.065,.165,.14,1),K.box(.018,.018,.01,0xd8201a,-.065,.165,.178),K.box(.09,.015,.01,0x8a5a4a,-.06,.25,.152),K.box(.012,.12,.01,0x8a5a4a,.08,.16,.147));
 for(const x of [-.045,-.015,.015,.045])b.head.add(K.box(.022,.02,.012,0xf4f0e8,x,.07,.15));
 b.hair=K.group((()=>{const c=K.ball(.19,HAIR,0,.29,-.01,1);c.scale.set(1.02,.5,.98);return c})());for(let i=0;i<14;i++){const a=i/14*Math.PI*2;b.hair.add(spike(K,i%2?HAIR:0xd0b868,[Math.cos(a)*.12,.33,Math.sin(a)*.11,Math.cos(a)*.6,1,Math.sin(a)*.6,.11,.045]))}b.head.add(b.hair);
 g.userData.b=b;return g}};
// swell the fibres over dur, hold, then ease back
function swell(K,me,t0,k,d,hold,torso){const o0=me.o;K.at(t0,()=>K.add(K.group(),(e)=>{if(me.o!==o0||!me.b.fib)return false;const v=e.t<d?ease(e.t/d)*k:e.t<d+hold?k:k*(1-ease(clamp01((e.t-d-hold)/.3)));me.b.fib.forEach(f=>f.userData.grow(v));if(torso&&me.b.torsoFib){me.b.torsoFib.visible=v>.05;me.b.torsoFib.userData.grow(v)}return e.t<d+hold+.3}))}

// ---------- the ledge above the Forest Training Camp, at night ----------
// a rocky ledge by Kota's hideout: grey stone, boulders, a cave mouth in the cliff behind, a few pines clinging on;
// beyond the edge the forest below burns, blue fire and orange, smoke rolling up into a dark blue night with a moon
G.forestcamp=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x0e1628);K.sun(0xb8c4f0,.75,[-3,7,-4]);K.hemi(0x7080b0,0x3a3a40,.95);
 const far=new T.Mesh(new T.PlaneGeometry(90,90),K.M(0x14201a));far.rotation.x=-Math.PI/2;far.position.y=-2.4;K.world(far);
 K.world(K.box(9,2.6,13.6,0x4a4a52,0,-1.3,0));K.world(K.box(8.8,.04,13.4,0x6a6a70,0,.02,0));
 // flat stones and cracks across the ledge
 {const c=[];for(let i=0;i<90;i++)c.push([.3+r()*.6,.03,.3+r()*.5,[0x5e5e66,0x74747a,0x66666e,0x7e7a76][i%4],(r()-.5)*8.4,.045,(r()-.5)*13]);K.scatter(c)}
 for(let i=0;i<10;i++){const l=K.box(.07,.012,.6+r()*.8,0x44444c,(r()-.5)*7,.06,(r()-.5)*12);l.rotation.y=r()*3;K.world(l)}
 // boulders
 for(const [x,z,s] of [[-3.6,-2.5,.6],[-3.2,3.4,.8],[3.6,4.8,.5],[-2.6,-5.6,.7],[2.9,-5.2,.55],[-3.8,.6,.45]]){const b=K.ball(s,[0x6a6a72,0x5a5a62][Math.floor(r()*2)],x,s*.5,z,0);b.scale.set(1.2,.8,1);b.rotation.y=r()*3;K.world(b)}
 // more on the ledge: pebbles, tough grass in the cracks, a fallen pine log, a snapped dead tree, rubble from the fight
 {const c=[];for(let i=0;i<60;i++){const q=.06+r()*.08;c.push([q,q*.7,q,[0x7a7a82,0x5a5a62,0x8a8680][i%3],(r()-.5)*8.2,.06+q*.35,(r()-.5)*12.8])}K.scatter(c)}
 for(let i=0;i<34;i++){const x=(r()<.5?-1:1)*(2.6+r()*1.6),z=(r()-.5)*12.6;for(let j=0;j<3;j++){const c=K.cone(.035,.16+r()*.1,[0x3a4a2a,0x4a5a30,0x2e3e24][j],x+(r()-.5)*.1,.13,z+(r()-.5)*.1,4);c.rotation.z=(r()-.5)*.6;K.world(c)}}
 {const lg=K.cyl(.13,.15,2.2,0x4a3424,2.9,.2,1.6,7);lg.rotation.set(0,.5,Math.PI/2);K.world(lg);const e=K.cyl(.11,.11,.02,0x8a6a48,0,0,0,7);e.rotation.z=Math.PI/2;e.position.set(2.9+Math.cos(.5)*1.11,.2,1.6-Math.sin(.5)*1.11);e.rotation.y=.5;K.world(e);
  for(const [dx,a] of [[-.5,.8],[.3,-.6],[.7,.9]]){const b=K.cyl(.03,.04,.32,0x3a2a1c,2.9+Math.cos(.5)*dx,.36,1.6-Math.sin(.5)*dx,5);b.rotation.set(a,0,.3);K.world(b)}}
 {K.world(K.cyl(.09,.12,1.5,0x3a3028,3.7,.75,-1.6,6));const br=K.cyl(.04,.06,.7,0x3a3028,3.85,1.25,-1.6,5);br.rotation.z=-.8;K.world(br);const br2=K.cyl(.03,.05,.5,0x3a3028,3.55,1.05,-1.5,5);br2.rotation.z=.9;K.world(br2)}
 for(let i=0;i<7;i++){const b=K.box(.18+r()*.15,.12+r()*.1,.16+r()*.15,[0x6a6a72,0x55555d][i%2],-2.8+r()*.8,.1,3.4+r()*1.2);b.rotation.set(r(),r()*3,r());K.world(b)}
 // timber frame round the hideout cave mouth
 for(const x of [-2.12,-.28])K.world(K.box(.12,1.5,.14,0x5a4028,x,.75,-6.5));K.world(K.box(2.0,.12,.16,0x5a4028,-1.2,1.44,-6.48));
 // the cliff wall behind with the cave mouth of Kota's hideout
 {const c=K.box(9,4.5,1.4,0x50505a,-.3,2.2,-7.4);c.userData.tag='cliff';K.world(c)}K.world(K.box(1.8,1.4,.2,0x0a0a10,-1.2,.7,-6.62));K.world(K.box(2.2,.3,.3,0x60606a,-1.2,1.5,-6.6));
 for(let i=0;i<8;i++){const b=K.box(.9+r(),.6+r()*.8,.5,[0x5a5a64,0x484852][i%2],-4+i*1.1,3.6+r()*.8,-6.9);b.rotation.z=(r()-.5)*.4;K.world(b)}
 // pines clinging to the ledge
 const pine=(x,y,z,s)=>{K.world(K.cyl(.06*s,.08*s,.6*s,0x3a2a1e,x,y+.3*s,z,5));for(let i=0;i<3;i++)K.world(K.cone((.5-i*.12)*s,.8*s,[0x1a3a2a,0x224a32,0x1a3426][i],x,y+(.8+i*.45)*s,z,7))};
 for(const [x,z,s] of [[-3.8,-4.2,1],[-4,2,1.1],[3.9,-3.4,.9],[-3.5,5.8,.9]])pine(x,0,z,s);
 // the forest below, beyond the edge, burning: dark pines with blue and orange flames among them
 // each fire is a crowd of thin bent flame tongues (white-yellow root, orange body, red tip; or Dabi's blue fire:
 // white-cyan root, bright blue body, navy tip), each flickering on its own, wrapped round a charred pine
 const tgeo=(bend,lobes,seed,blue)=>{const P=[];for(let k=0;k<=10;k++){const t=k/10,rr=.13*Math.pow(Math.sin(Math.PI*Math.min(1,t*1.6+.02)*.5),.8)*Math.pow(1-t,.9)+.002;P.push(new T.Vector2(rr,t))}const g=new T.LatheGeometry(P,7);
  const pos=g.attributes.position,col=new Float32Array(pos.count*3),c=new T.Color(),S=(blue?[[0,0xe8fcff],[.22,0x8ad8ff],[.5,0x2a7aff],[.78,0x1a40c8],[1,0x101a6a]]:[[0,0xfff4c0],[.22,0xffc040],[.5,0xff7418],[.78,0xe0400e],[1,0x9a1806]]).map(([t,h])=>[t,new T.Color(h)]);
  for(let v=0;v<pos.count;v++){const y=pos.getY(v),a=Math.atan2(pos.getZ(v),pos.getX(v)),w=1+.35*Math.sin(a*lobes+seed+y*9);pos.setX(v,pos.getX(v)*w+bend*y*y);pos.setZ(v,pos.getZ(v)*w+Math.sin(seed)*.12*y*y);
   let i=0;while(i<S.length-2&&y>S[i+1][0])i++;c.copy(S[i][1]).lerp(S[i+1][1],Math.min(1,(y-S[i][0])/(S[i+1][0]-S[i][0])));col.set([c.r,c.g,c.b],v*3)}g.setAttribute('color',new T.BufferAttribute(col,3));return g};
 const TGS=[false,true].map(bl=>[tgeo(.05,3,0,bl),tgeo(-.12,2,1.7,bl),tgeo(.16,3,3.1,bl),tgeo(-.05,4,4.4,bl),tgeo(.1,2,5.2,bl)]);const FMAT=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.9,depthWrite:false});FMAT.userData.own=true;
 const flames=[];const tongues=(x,y,z,s,blue,n=7)=>{for(let i=0;i<n;i++){const m=new T.Mesh(TGS[blue?1:0][i%5],FMAT);m.castShadow=false;const rr=i===0?0:(.2+r()*.45)*s,an=r()*6.28,h=(i===0?2.4:1.0+r()*1.3)*s*(1-rr/(1.4*s)*.5);m.position.set(x+Math.cos(an)*rr,y,z+Math.sin(an)*rr);m.rotation.y=r()*6.28;flames.push([m,r()*6,h,(1.5+r())*s])}};
 // a burnt pine inside the fire: just the blackened trunk and a few bare branch stubs (no foliage left to poke through the flame)
 const charred=(x,y,z,s)=>{K.world(K.cyl(.05*s,.09*s,1.3*s,0x1a1410,x,y+.65*s,z,5))};
 for(let i=0;i<40;i++){const x=-5.4-r()*9,z=-12+r()*24,s=(.8+r()*.8)*1.4;const burn=r()<.42;if(!burn){pine(x,-2.4,z,s);continue}charred(x,-2.4,z,s);
  const blue=r()<.4;tongues(x,-2.4+.1*s,z,s*.9,blue)}
 // a few flames licking up over the ledge edge, and the lip of the drop lit from below
 for(const [z,b] of [[-4.6,0],[1.2,1],[5.2,0]])tongues(-4.75,-1.4,z,.8,b,5);
 K.world(K.box(.06,.05,13.2,0x6a4030,-4.43,.03,0));
 for(let i=0;i<20;i++){const x=5.5+r()*8,z=-12+r()*24;pine(x,-2.4,z,1+r()*.8)}
 // stars and a moon
 {const st=new T.InstancedMesh(new T.BoxGeometry(.08,.08,.08),K.BM(0xffffff,.9),90),o=new T.Object3D();for(let i=0;i<90;i++){o.position.set((r()-.5)*70,8+r()*14,-24-r()*4);o.updateMatrix();st.setMatrixAt(i,o.matrix)}K.world(st)}
 K.world(K.ball(1.6,0xf0f0e0,-12,15,-26,1));
 for(const [y,c] of [[12,0x0e1628],[6,0x1a2440],[2.5,0x3a2a3a]]){const p=new T.Mesh(new T.PlaneGeometry(90,y<3?3:6),K.BM(c));p.position.set(0,y,-28);K.world(p)}
 // ambient: the fires flicker, smoke rolls up, embers drift across the ledge
 {const fg=K.group();flames.forEach(([f])=>fg.add(f));K.ambient(fg,(t)=>{for(const [m,ph,h,w] of flames){const f=1+Math.sin(t*11+ph)*.14+Math.sin(t*17+ph*2.3)*.08;m.scale.set(w*(1-.12*(f-1)),h*f,w*(1-.12*(f-1)));m.rotation.z=Math.sin(t*4+ph)*.12;m.rotation.x=Math.cos(t*3.3+ph)*.08;m.rotation.y+=.01}})}
 {const sm=K.group(),S=[];for(let i=0;i<12;i++){const m=new T.Mesh(new T.IcosahedronGeometry(1,1),K.BM(0x2a2a34,.35));m.castShadow=false;m.material.depthWrite=false;sm.add(m);S.push([m,6+r()*7,-10+r()*20,r()])}
  K.ambient(sm,(t)=>{for(const [m,x0,z,q] of S){const x=-x0;const k=(t*.08+q)%1;m.position.set(x,-1+k*9,z);m.scale.setScalar(.8+k*2.2);m.material.opacity=.35*(1-k)}})}
 {const eg=K.group(),E=[];for(let i=0;i<20;i++){const m=new T.Mesh(new T.BoxGeometry(.05,.05,.05),K.BM(i%3?0xff8a2a:0x6ab0ff,.9));m.castShadow=false;eg.add(m);E.push([m,r()*20,r()*6,r()])}
  K.ambient(eg,(t)=>{for(const [m,o,y,q] of E){const k=(t*.1+q)%1;m.position.set(-5+k*10,.3+y*.5+Math.sin(t*2+o)*.3,-6+o*.6);m.material.opacity=.9*Math.sin(k*Math.PI)}})}};

// ---------- moves ----------
// Haymaker (anime: Muscular's fibres burst out over his arm until it is twice its size, and he swings it in a huge
// wide hook): his right arm swells with fibre, he winds it far back and hooks it round into the enemy
MV.musc_punch=(K,me,foe)=>{const sp=spotBy(K,me,foe,1.0);dashTo(K,me,sp,.2,.2,1.3);swell(K,me,0,.9,.25,.6,false);
 const G0={aR:-.7,aRz:.1,aRf:-1.5,aL:-.9,aLz:.15,aLf:-1.5,twist:.1,lean:.1,crouch:.12,lL:-.15,lR:.1,look:0};
 swing(K,me,[[0,G0],[.3,{aR:-.3,aRz:1.1,aRf:-1.3,aL:-1.3,aLz:.15,aLf:-1.4,twist:1.15,crouch:.3,lean:-.05,lL:-.35,lR:.25,look:-.1}],[.42,{aR:-.55,aRz:1.25,aRf:-1.2,twist:1.25,crouch:.32}],
  [.5,{aR:-1.5,aRz:-.4,aRf:-.4,aL:-.3,aLz:.3,aLf:-1.0,twist:-.95,lean:.35,crouch:.18,lL:-.55,lR:.45,look:0},'in'],[.58,{aRz:-.58,twist:-1.12,lean:.42},'out'],[.85,{aR:-1.25,aRz:-.4,twist:-.75,lean:.28}],[1.08,G0],[1.25,REST]],{hold:.05,rate:36});
 K.at(.5,()=>{const p=K.chest(foe);K.impact(.12,2.2);K.knock(foe,1.2,.3);K.ring(p,0xffffff,1.2,.25,.6);spray(K,p,0xffffff,1);K.dust(foe.pos,8,.3,0x6a6a70,.9)});return .5};
// Muscle Augmentation Barrage (anime: against Deku he hammers blow after blow with fibre-swollen fists, each one
// enough to crush a boulder): fibres swell over both arms and he drives in: a left, a right, and both fists
// slammed down together
MV.musc_barrage=(K,me,foe)=>{const sp=spotBy(K,me,foe,1.0);dashTo(K,me,sp,.1,.18,1.6);swell(K,me,0,1.1,.2,1.0,false);
 swing(K,me,[...punchKeys(0,{arm:'L',wind:.28,settle:.1,tail:false}),...punchKeys(.38,{wind:.1,settle:.12,tail:false}).slice(1),
  [.78,{aR:-3.0,aL:-3.0,aRz:.1,aLz:-.1,aRf:-.5,aLf:-.5,lean:-.25,crouch:.05,twist:0,lL:-.2,lR:.2,look:.15}],[.92,{aR:-1.0,aL:-1.0,aRz:0,aLz:0,aRf:0,aLf:0,lean:.6,crouch:.38,look:-.1},'in'],[.98,{lean:.66,crouch:.42},'out'],[1.25,{lean:.4,crouch:.3}],[1.45,REST]],{hold:.05,rate:38});
 K.at(.28,()=>{K.impact(.06,1.4);K.knock(foe,.25,0);spray(K,K.chest(foe),0xffffff,1)});K.at(.48,()=>{K.impact(.07,1.5);K.knock(foe,.25,0);spray(K,K.chest(foe),0xffffff,1)});
 K.at(.92,()=>{const c=foe.pos.clone().setY(.07);K.impact(.16,2.6);K.knock(foe,.8,-.2);K.ring(K.chest(foe),0xffffff,1.3,.25,.6);K.flatRing(c,0xd8c8b0,1.6,.3,.6);K.dust(foe.pos,14,.4,0x6a6a70,1.2);
  for(let i=0;i<8;i++){const s=K.box(.12+Math.random()*.1,.08,.1,[0x6a6a72,0x5a5a62][i%2]);s.castShadow=false;s.position.copy(c).add(K.V((Math.random()-.5)*.6,.1,(Math.random()-.5)*.6));const v=K.V((Math.random()-.5)*3,2.5+Math.random()*2,(Math.random()-.5)*3);K.add(s,(e,dt)=>{v.y-=9.8*dt;s.position.addScaledVector(v,dt);s.rotation.x+=dt*6;return e.t<.9&&s.position.y>-.1})}});return .92};
// Muscle Fiber Armor (anime: at full power his fibres cover him entirely, a red armour of muscle over his whole
// body): he roars, and fibres burst out and wrap his arms and chest until he is armoured in red muscle, then they hold
MV.musc_fiber=(K,me)=>{swell(K,me,.15,1.3,.4,.9,true);swing(K,me,[[0,{crouch:.3,aR:-.6,aRz:-.5,aRf:-1.5,aL:-.6,aLz:.5,aLf:-1.5,look:-.2}],[.45,{crouch:.35,aR:-.4,aRz:.9,aRf:-1.2,aL:-.4,aLz:-.9,aLf:-1.2,look:.25,lean:-.15}],[1.3,{crouch:.35,aR:-.4,aRz:.9,aRf:-1.2,aL:-.4,aLz:-.9,aLf:-1.2}],[1.6,REST]],{hold:.05,rate:18});
 K.at(.4,()=>{K.impact(.06,1.2);K.flatRing(me.pos.clone().setY(.1),MUS2,1.4,.3,.5);K.dust(me.pos,10,.35,0x6a6a70,1);for(let i=0;i<10;i++)spray(K,K.chest(me),MUS,1)});
 K.lamp(0xc83a4a,(e)=>e.t<1.7&&[K.chest(me),e.t<.3?0:e.t<1.3?.4:Math.max(0,.4-(e.t-1.3)*1.4)],.5);return 0};
// Bloodlust (anime: Muscular loves to fight and kill; he laughs with his head thrown back, grinning, eager): he throws
// his head back laughing, pounds his swollen fists together, and red heat shimmers off him
MV.musc_frenzy=(K,me)=>{swell(K,me,0,.6,.2,.8,false);swing(K,me,[[0,{look:.4,lean:-.2,aR:-.5,aRz:-.4,aL:-.5,aLz:.4}],[.5,{look:.45,lean:-.25,aR:-.6,aL:-.6}],[.65,{look:0,lean:.1,aR:-1.3,aRz:.5,aRf:-1.2,aL:-1.3,aLz:-.5,aLf:-1.2}],[.75,{aR:-1.3,aRz:.3,aL:-1.3,aLz:-.3}],[.85,{aR:-1.3,aRz:.5,aL:-1.3,aLz:-.5}],[1.0,{aR:-1.3,aRz:.3,aL:-1.3,aLz:-.3}],[1.25,REST]],{hold:.05,rate:28});
 for(const t of [.75,1.0])K.at(t,()=>{K.impact(.03,.8);K.ring(K.chest(me).add(fwd(K,me).multiplyScalar(.4)),0xffd0c0,.6,.15,.6)});
 K.at(.1,()=>{K.aura(me,.5,1.0,0xa8202a,0xff6a5a)});return 0};

Object.assign(S3.meta,{musc_punch:{d:.5,len:1.2},musc_barrage:{k:'big',d:.92,len:1.6},musc_fiber:{d:0,len:1.7},musc_frenzy:{d:0,len:1.4}});
// win pose: he throws his head back laughing, both fibre-swollen arms flexed
S3.wins=S3.wins||{};S3.wins.muscular=(K,me)=>{if(me.b.fib)me.b.fib.forEach(f=>f.userData.grow(.8));K.pose(me,{aR:-1.4,aRz:-.9,aRf:-1.8,aL:-1.4,aLz:.9,aLf:-1.8,look:.4,lean:-.15})};
})();
