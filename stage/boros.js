// Boros, Dominator of the Universe (One-Punch Man), Saitama's story boss, and the ground: A-City in ruins under the
// Dark Matter Thieves' ship.
// Look (anime, wiki): a one-eyed alien a head taller than Saitama, light-blue skin crazed with dark-blue crack-shaped
// markings, a huge spiky mane of pink-red hair, pointed ears hung with earrings. Sealed in armour: spiked shoulder and
// forearm pieces, curved boots, a red orb on the chest, white harem trousers and a magenta sash with silver-lined blades.
// With the armour gone (Meteoric Burst): navy-blue skin with glowing light-blue markings, spiky plates, a second eye
// in the chest, the hair grown down his back, the eye gone white, the whole body wrapped in white energy. He fires
// energy blasts from the chest eye, and the Collapsing Star Roaring Cannon - a planet-destroying beam - from his mouth.
// No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.nar||!S3.sai)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {lerp,clamp01,ease,spike,beam,kiBall}=S3.fx;const {swing,spray,fxBox}=S3.tj;const {shinobi}=S3.nar;const {fwd}=S3.ed;const {strand}=S3.fr;const {windCone,streaks,REST}=S3.dk;const {sparkle,healGlow}=S3.sai;
const SKB=0x9ad0ec,SKB2=0x7ab4d8,MARK=0x2a4a8a,NAVY=0x24305e,NAVY2=0x1a2448,GLOW=0x9adcff,HAIR=0xe8506a,HAIR2=0xf27a92,ARM=0xeef0f4,ARM2=0xc8ccd8,GOLD=0xd8b040,PANT=0xf2f0ea,SASH=0xc0287a,ORB=0xd82a3a,WHITE=0xffffff;

// ---------- Boros ----------
// markings: thin crack lines laid on a part's surface (a jagged chain of short boxes); glow = basic material
function cracks(K,par,col,pts,w=.018,glow=false){for(let i=0;i<pts.length-1;i++){const a=K.V(...pts[i]),c=K.V(...pts[i+1]);const m=K.box(w,w,a.distanceTo(c)+.01,col);if(glow){m.material=K.BM(col,1);m.castShadow=false}m.position.copy(a).lerp(c,.5);m.lookAt(c);par.add(m)}}
function boBuild(K,burst){const SK=burst?NAVY:SKB,SK2=burst?NAVY2:SKB2,MK=burst?GLOW:MARK;
 const {g,b}=shinobi(K,{top:SK,pants:PANT,sleeve:SK,cuff:SK,shoe:burst?NAVY2:ARM,skin:SK,wrap:burst?NAVY2:ARM,wrapLine:burst?NAVY2:GOLD,hip:.78,legH:.74,neck:.66});
 // a broad, heavy torso: pecs, abdominal blocks, wide lats
 b.body.add(K.box(.44,.56,.26,SK,0,.32,0),K.box(.5,.2,.27,SK,0,.52,0));for(const sd of [-1,1])b.body.add(K.box(.2,.12,.03,SK2,sd*.11,.48,.14));for(let r=0;r<3;r++)for(const sd of [-1,1])b.body.add(K.box(.09,.07,.02,SK2,sd*.05,.32-r*.085,.135));
 for(const sd of [-1,1]){cracks(K,b.body,MK,[[sd*.05,.6,.142],[sd*.12,.5,.142],[sd*.09,.42,.142],[sd*.18,.3,.142],[sd*.15,.16,.142]],.02,burst);cracks(K,b.body,MK,[[sd*.22,.55,.07],[sd*.235,.4,0],[sd*.225,.2,.05]],.02,burst)}
 // baggy white trousers, the magenta sash
 for(const l of [b.lL,b.lR])l.add(K.box(.22,.36,.24,PANT,0,-.2,0));b.body.add(K.box(.48,.13,.29,burst?0x3a3a52:SASH,0,.06,0));
 if(!burst){for(const sd of [-1,1]){const bl=K.box(.07,.34,.02,0x8a5ab8,sd*.08,-.16,.15);bl.rotation.z=sd*.12;b.body.add(bl,K.box(.03,.32,.024,0xd8dce8,sd*.08+sd*.035,-.16,.15))}}
 for(const a of [b.aL,b.aR])a.add(K.box(.19,.32,.2,SK,0,-.14,0));for(const f of [b.aLf,b.aRf])f.add(K.box(.16,.26,.17,SK,0,-.13,0));
 for(const [a,sd] of [[b.aL,-1],[b.aR,1]])cracks(K,a,MK,[[sd*.02,-.02,.105],[sd*.04,-.15,.105],[0,-.28,.105]],.018,burst);
 if(!burst){
  // the armour: big spiked pauldrons with gold trim, spiked forearm guards, curved boots, the red orb on a harness
  for(const a of [b.aL,b.aR]){a.add(K.box(.26,.13,.26,ARM,0,0,0),K.box(.27,.055,.27,GOLD,0,-.065,0));for(const [x,z] of [[0,0],[.07,.07],[-.07,.07],[.07,-.07],[-.07,-.07]])a.add(spike(K,ARM2,[x,.06,z,x*4,1,z*4,.13,.04]))}
  for(const f of [b.aLf,b.aRf]){f.add(K.box(.19,.2,.2,ARM,0,-.15,0),K.box(.2,.055,.21,GOLD,0,-.055,0));for(const sd of [-1,1])f.add(spike(K,ARM2,[sd*.09,-.14,0,sd,.4,0,.14,.035]))}
  for(const k of [b.lLk,b.lRk])if(k){k.add(K.box(.18,.26,.2,ARM,0,-.26,.01),K.box(.19,.055,.21,GOLD,0,-.13,.01));const t=K.cone(.06,.16,GOLD,0,-.35,.18,4);t.rotation.x=1.9;k.add(t)}
  for(const sd of [-1,1]){const st=K.box(.05,.5,.02,0x2a2a36,sd*.1,.38,.142);st.rotation.z=sd*.45;b.body.add(st)}b.orb=K.ball(.065,ORB,0,.45,.15,1);b.body.add(b.orb,K.cyl(.08,.08,.02,GOLD,0,.45,.14,10).rotateX(Math.PI/2))}
 else{
  // spiky dark plates over the shoulders and forearms, a ridge of spines down the back, the eye in the chest
  for(const a of [b.aL,b.aR]){a.add(K.box(.22,.14,.22,NAVY2,0,.03,0));for(let i=0;i<4;i++)a.add(spike(K,NAVY2,[(i-1.5)*.05,.08,-.05,(i-1.5)*.4,1,-.5,.16,.04]))}
  for(const f of [b.aLf,b.aRf])for(let i=0;i<3;i++)f.add(spike(K,NAVY2,[0,-.06-i*.07,-.08,0,.3,-1,.12,.03]));
  for(let i=0;i<5;i++)b.body.add(spike(K,NAVY2,[0,.6-i*.11,-.13,0,.4,-1,.13,.04]));
  b.body.add(K.box(.12,.07,.02,0xf4e070,0,.42,.137),K.box(.04,.06,.02,0x1a1a20,0,.42,.145));
  // the white energy round him (flickers in the idle)
  const au=new K.T.Mesh(new K.T.IcosahedronGeometry(1,1),K.BM(0xf4eaff,.16));au.material.depthWrite=false;au.castShadow=false;au.scale.set(.62,1.15,.55);au.position.y=1.0;g.add(au);b.aura=au}
 // head: one big eye; nose ridge; a wide mouth (opens for the cannon); pointed ears with earrings; the spiky mane
 b.head.add(K.box(.28,.29,.26,SK,0,.15,0));const ew=burst?0xf8f8f8:WHITE;b.head.add(K.box(.15,.08,.02,ew,0,.175,.135),K.box(.055,.07,.022,burst?0x141418:0x2a7ad8,0,.175,.139),K.box(.17,.02,.024,SK2,0,.222,.138));
 if(!burst)b.head.add(K.box(.02,.03,.024,0x101820,0,.175,.144));cracks(K,b.head,MK,[[-.1,.27,.135],[-.07,.22,.135],[-.11,.14,.135],[-.08,.05,.135]],.016,burst);cracks(K,b.head,MK,[[.1,.27,.135],[.07,.22,.135],[.11,.14,.135],[.08,.05,.135]],.016,burst);
 b.jaw=K.group();b.jaw.position.set(0,.075,.13);b.head.add(b.jaw);b.mouth=K.box(.13,.02,.02,0x3a0a14,0,0,.008);b.jaw.add(b.mouth);if(burst)for(let i=0;i<5;i++)b.jaw.add(K.box(.016,.02,.012,WHITE,-.05+i*.025,.012,.018));
 for(const sd of [-1,1]){const e=K.cone(.04,.14,SK,sd*.17,.2,0,4);e.rotation.z=-sd*1.25;b.head.add(e,K.cyl(.02,.02,.04,GOLD,sd*.16,.11,0,6),K.cyl(.02,.02,.04,GOLD,sd*.17,.06,0,6))}
 const H=K.group();for(let i=0;i<18;i++){const a=i/18*Math.PI*2,y=.3+Math.sin(i*2.3)*.03;H.add(spike(K,i%2?HAIR:HAIR2,[Math.cos(a)*.13,y,Math.sin(a)*.12-.02,Math.cos(a)*.9,.8,Math.sin(a)*.9-.2,.3+(i%3)*.06,.07]))}
 for(let i=0;i<6;i++)H.add(spike(K,HAIR,[-.12+i*.048,.3,.1,(-.12+i*.048)*2,-.6,1,.16,.045]));H.add(K.ball(.17,HAIR,0,.3,-.02,1).translateY(0));
 if(burst)for(let i=0;i<9;i++){const x=-.16+i*.04;H.add(strand(K,i%2?HAIR:HAIR2,[[x,.3,-.12],[x*1.3,.05,-.26],[x*1.4,-.3,-.3],[x*1.3,-.6,-.28]],.06,.02))}
 b.hair=H;b.head.add(H);g.scale.setScalar(1.28);g.userData.b=b;return g}
function boIdle(f,t,dt){const b=f.b;if(b.aura){const s=1+Math.sin(t*17)*.03+Math.sin(t*5.3)*.03;b.aura.scale.set(.62*s,1.15*(1+Math.sin(t*11)*.04),.55*s);b.aura.material.opacity=.13+Math.sin(t*9)*.04}
 if(b.jaw)b.jaw.scale.y+=((f.pose.jaw||1)-b.jaw.scale.y)*(1-Math.exp(-12*dt))}
F.boros={height:2.3,idle:boIdle,build:K=>boBuild(K,false)};F.boros_burst={height:2.3,idle:boIdle,build:K=>boBuild(K,true)};

// ---------- the ground: A-City in ruins ----------
// After the Dark Matter Thieves' first barrage, A-City was flattened: cracked roads, the stumps of tower blocks with
// their windows blown out, twisted rebar, overturned cars, fires and smoke; and the Dark Matter ship - a vast dark
// hull bristling with spires and hanging gantries - fills the sky over it. Hazy, dusty grey-violet light.
G.acity=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x9a98a8);K.sun(0xfff0dc,.75,[-4,8,-3]);K.hemi(0xc0c0d4,0x4a4440,.55);
 const far=new T.Mesh(new T.PlaneGeometry(140,140),K.M(0x5a5652));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);
 K.world(...K.sheet(60,.3,60,0x74706a,-4,-.11,-4));
 // the road surface: asphalt slabs, faded lane marks, cracks, rubble and glass
 {const c=[];for(let i=0;i<230;i++){const x=(r()-.5)*22,z=(r()-.5)*22;if(Math.abs(x)<1&&Math.abs(z)<5.8)continue;c.push([.4+r()*1.1,.015,.4+r()*1.1,[0x5e5a56,0x6a6660,0x55524e,0x7a746c][i%4],x,.045,z])}
  for(let i=0;i<24;i++)c.push([.12,.012,.6,0xd8d4c0,1.6,.045,-14+i*1.2]);
  for(let i=0;i<120;i++){const x=(r()-.5)*20,z=(r()-.5)*20;if(Math.abs(x)<.9&&Math.abs(z)<5.6)continue;c.push([.04+r()*.05,.012,.5+r()*.9,0x2e2a28,x,.046,z])}
  for(let i=0;i<150;i++){const x=(r()-.5)*20,z=(r()-.5)*20;if(Math.abs(x)<1.1&&Math.abs(z)<6)continue;const s=i%5?.1+r()*.25:.4+r()*.5;c.push([s*1.2,s*.7,s,[0x8a867e,0x9a968c,0x6a665e,0xb0a898][i%4],x,.06+s*.3,z])}K.scatter(c)}
 // craters from the ship's bombardment
 for(const [x,z,s] of [[-3.3,-2.4,1.1],[3.1,-4.4,.9],[-2.8,3.6,.9],[3.4,2.4,.8],[-3.6,6,.8]]){const c=new T.Mesh(new T.CylinderGeometry(.6*s,.42*s,.05,10),K.M(0x3a3632));c.position.set(x,.045,z);c.receiveShadow=true;K.world(c);
  for(let i=0;i<5;i++){const rk=K.box(.22*s+r()*.2,.14*s+r()*.12,.22*s+r()*.18,i%2?0x8a867e:0x6a665e,x+(r()-.5)*1.5*s,.1,z+(r()-.5)*1.5*s);rk.rotation.set(r(),r()*3,r());K.world(rk)}}
 // ruined tower blocks at real size next to the fighters (a storey is 3 m, a window 1.1 x 1.3 m): broken-off concrete
 // stumps, jagged tops with rebar, rubble heaped at their feet; the windows of every block go in one instanced batch
 const WIN=[],BLD=[];const block=(x,z,w,d,h)=>{BLD.push([x,z,w,d,h]);const col=[0xb8b4ac,0xa8a49c,0xc4c0b6,0x9a968e][Math.floor(r()*4)];K.world(K.box(w,h,d,col,x,h/2,z));const fl=Math.floor(h/3);
  for(let f=0;f<fl;f++){const y=1.6+f*3;for(let i=0;i<Math.floor((d-1)/1.9);i++)if(r()<.85)WIN.push([.08,1.3,1.1,r()<.15?0x6a5a3a:0x2e3038,x+w/2+.03,y,z-d/2+1.2+i*1.9]);
   for(let i=0;i<Math.floor((w-1)/1.9);i++)if(r()<.85)WIN.push([1.1,1.3,.08,r()<.15?0x6a5a3a:0x2e3038,x-w/2+1.2+i*1.9,y,z+d/2+.03])}
  for(let i=0;i<4;i++){const j=K.box(w*(.2+r()*.3),1.2+r()*2.4,d*(.3+r()*.5),col,x+(r()-.5)*w*.5,h+.4,z+(r()-.5)*d*.4);j.rotation.set((r()-.5)*.4,0,(r()-.5)*.5);K.world(j)}
  for(let i=0;i<6;i++){const rb=K.box(.12,1.4+r()*1.6,.12,0x6a4a3a,x+(r()-.5)*w*.8,h+.8,z+(r()-.5)*d*.6);rb.rotation.set((r()-.5)*.8,0,(r()-.5)*.8);K.world(rb)}
  for(let i=0;i<7;i++){const s2=.5+r()*1.1,rb=K.box(s2*1.4,s2,s2*1.2,col,x+w/2+.4+r()*1.6,s2*.35,z+(r()-.5)*d);rb.rotation.set(r()*.6,r()*3,r()*.6);K.world(rb)}};
 for(let i=0;i<4;i++)block(-11-r()*2,-14+i*7.5,6+r()*3,6+r()*2,12+r()*15);
 for(let i=0;i<3;i++)block(-2+i*8,-15-r()*2,6+r()*3,5+r()*2,10+r()*14);
 for(let i=0;i<4;i++)block(-22-r()*3,-24+i*10,8+r()*3,8+r()*3,20+r()*20);
 K.scatter(WIN);
 // a city bus thrown on its side and torn open, two burnt-out car shells (frames only), a bent street lamp, a fallen traffic light, all full size
 const busHalf=(x,z,ry,rx,L,front)=>{const g=K.group();g.position.set(x,1.2,z);g.rotation.set(0,ry,0);const b=K.group();b.rotation.x=Math.PI/2+rx;g.add(b);K.world(g);const C=0xc85a34,W=0xe4dccc;
  // lying on its side: the roof faces the street, the undersides and wheels face the ruins
  b.add(K.box(L,2.5,.12,W,0,0,-1.2),K.box(L,2.5,.12,W,0,0,1.2),K.box(L,.12,2.5,W,0,1.25,0),K.box(L,.14,2.5,0x2a2a2e,0,-1.25,0),K.box(L+.02,.5,2.54,C,0,-.7,0),K.box(L*.6,.16,1.3,0xb8b4aa,0,1.36,0));
  for(let i=0;i<Math.floor(L/1.05);i++)for(const s of [-1,1])b.add(K.box(.86,.8,.04,0x20262e,-L/2+.6+i*1.05,.42,s*1.27));if(front)b.add(K.box(.05,1.1,2.1,0x20262e,L/2+.03,.35,0),K.box(.05,.3,1.4,0xf0c040,L/2+.03,1.05,0));
  for(const s of [-1,1]){const w=K.cyl(.48,.48,.3,0x17171a,front?L/2-1.1:-L/2+1.1,-1.3,s*1.02,14);w.rotation.x=Math.PI/2;b.add(w)}
  for(let i=0;i<7;i++){const t=K.box(.5+r()*.5,.05,.3+r()*.4,i%2?W:C,(front?-1:1)*(L/2+.1),-1+i*.35,(r()-.5)*2.2);t.rotation.set(r(),r()*2,r());b.add(t)}};
 busHalf(-6.1,2.2,1.25,.12,4.4,true);busHalf(-5.7,-4.6,1.75,-.16,3.6,false);
 const shell=(x,z,ry)=>{const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;K.world(g);const D=0x2c2624,O=0x6a3e2a;g.add(K.box(3.9,.16,1.6,D,0,.3,0),K.box(1.1,.34,1.55,O,1.4,.5,0),K.box(.9,.4,1.55,D,-1.5,.52,0),K.box(1.7,.06,1.3,O,-.2,1.24,0));for(const [px,rz] of [[.75,-.6],[-1,.5]])for(const s of [-1,1]){const p=K.box(.08,.8,.08,D,px,.86,s*.68);p.rotation.z=-rz;g.add(p)}for(const [a,c] of [[-1.3,-.7],[1.3,-.7],[-1.3,.7],[1.3,.7]]){const w=new T.Mesh(new T.TorusGeometry(.24,.05,6,14),K.M(0x4a4642));w.position.set(a,.24,c);g.add(w)}};
 shell(5.4,-1.8,.9);shell(-8.6,-9.4,.3);
 {const lp=K.group(K.box(.2,6,.2,0x5a5e66,0,3,0),K.box(1.8,.16,.16,0x5a5e66,.8,6,0),K.box(.5,.16,.3,0xe8e4c0,1.6,5.9,0));lp.position.set(-5.4,0,-1.6);lp.rotation.z=.3;K.world(lp)}
 {const tl=K.group(K.box(.18,5,.18,0x3a3e46,0,2.5,0),K.box(.45,1.3,.4,0x2a2a2e,0,5,.2),K.box(.28,.28,.05,0xd83a2a,0,5.4,.42),K.box(.28,.28,.05,0x3a3a2a,0,5,.42),K.box(.28,.28,.05,0x2a3a2a,0,4.6,.42));tl.position.set(-4.4,.2,3.2);tl.rotation.set(0,.5,1.45);K.world(tl)}
 // fires among the rubble: each fire is a cluster of continuous flame shapes (a lathed teardrop with licking tongues,
 // fuel fires: squat and heavy, yellow only at the very root, deep red above and black with soot at the tips) on a pile of
 // charred debris, with a warm glow on the road under it, embers drifting up and dark smoke rolling off the top
 // one flame tongue: a thin lathed taper, bent to one side and pinched into a ragged edge, white-yellow at the root,
 // orange through the body, deep red at the tip; a fire is a crowd of these at different heights, each flickering on
 // its own, plus loose licks that break off the top and burn out as they rise
 const tgeo=(bend,lobes,seed)=>{const P=[];for(let k=0;k<=10;k++){const t=k/10,rr=.2*Math.pow(Math.sin(Math.PI*Math.min(1,t*2.6+.05)*.5),.7)*Math.pow(1-t,1.35)+.002;P.push(new T.Vector2(rr,t))}const g=new T.LatheGeometry(P,7);
  const pos=g.attributes.position,col=new Float32Array(pos.count*3),c=new T.Color(),S=[[0,0xffd860],[.14,0xff8a20],[.38,0xd8420e],[.66,0x7a1a0a],[1,0x1e0e0c]].map(([t,h])=>[t,new T.Color(h)]);
  for(let v=0;v<pos.count;v++){const y=pos.getY(v),a=Math.atan2(pos.getZ(v),pos.getX(v)),w=1+.35*Math.sin(a*lobes+seed+y*9);pos.setX(v,pos.getX(v)*w+bend*y*y);pos.setZ(v,pos.getZ(v)*w+Math.sin(seed)*.12*y*y);
   let i=0;while(i<S.length-2&&y>S[i+1][0])i++;c.copy(S[i][1]).lerp(S[i+1][1],Math.min(1,(y-S[i][0])/(S[i+1][0]-S[i][0])));col.set([c.r,c.g,c.b],v*3)}g.setAttribute('color',new T.BufferAttribute(col,3));return g};
 const TG=[tgeo(.05,3,0),tgeo(-.12,2,1.7),tgeo(.16,3,3.1),tgeo(-.05,4,4.4),tgeo(.1,2,5.2)];const FMAT=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.9,depthWrite:false});FMAT.userData.own=true;
 const fg=K.group(),FL=[],LK=[],EM=[],SMK=[];const puffG=new T.IcosahedronGeometry(1,0);
 const FIRES=K.s.fires=[];
 const fire=(x,y,z,s,wall)=>{const rec={x,y,z,s,wall,ms:[]};FIRES.push(rec);const n0=fg.children.length;if(!wall){for(let i=0;i<6;i++){const d=K.box((.3+r()*.4)*s,(.12+r()*.15)*s,(.3+r()*.4)*s,i%2?0x1e1a18:0x2e2824,x+(r()-.5)*.9*s,.08*s,z+(r()-.5)*.9*s);d.rotation.set(r()*.5,r()*3,r()*.5);K.world(d)}
   const gl=new T.Mesh(new T.CircleGeometry(.9*s,16),K.BM(0xff8a3a,.12));gl.material.depthWrite=false;gl.rotation.x=-Math.PI/2;gl.position.set(x,.07,z);gl.castShadow=false;K.world(gl);rec.gl=gl}
  const n=wall?6:11;for(let i=0;i<n;i++){const m=new T.Mesh(TG[i%5],FMAT);m.castShadow=false;const rr=i===0?0:(wall?.25:.2+r()*.42)*s,an=r()*6.28,h=(i===0?1.5:.55+r()*.8)*s*(wall?.8:1)*(1-rr/(1.2*s)*.5);
   m.position.set(x+(wall?0:Math.cos(an)*rr),y,z+Math.sin(an)*rr);m.rotation.y=r()*6.28;fg.add(m);FL.push([m,r()*6,h*1.15,(1.4+r())*s])}
  for(let i=0;i<3;i++){const m=new T.Mesh(TG[(i+2)%5],FMAT);m.castShadow=false;fg.add(m);LK.push([m,x,y,z,s,i/3])}
  for(let i=0;i<5;i++){const e=new T.Mesh(new T.BoxGeometry(.05,.05,.05),K.BM(i%2?0xffc050:0xff7a2a,.95));e.castShadow=false;fg.add(e);EM.push([e,x,y,z,s,r()])}
  for(let i=0;i<6;i++){const m=new T.Mesh(puffG,K.BM(i%2?0x24201e:0x36302c,.75));m.castShadow=false;fg.add(m);SMK.push([m,x,y+1.2*s,z,s,i/6])}rec.ms=fg.children.slice(n0)};
 // a burning car wreck, burning rubble heaps, and flames licking out of two shattered windows high on the towers
 for(const [x,z,s] of [[-5.2,-3,1.2],[-4.6,2.6,1.0],[4.6,-3.8,.9],[-8,-8,1.4],[2,-11,1.3],[-6.4,-5.4,1.1]])fire(x,0,z,s,false);
 for(const i of [0,2]){const [bx,bz,bw,bd,bh]=BLD[i];const x=bx+bw/2+.15,y=1.6+Math.floor(Math.floor(bh/3)/2)*3-.6,z=bz+(i?-.8:.8);fire(x,y,z,1.1,true);K.world(K.box(.06,1.4,1.3,0x140e0c,x-.1,y+.6,z),K.box(.05,3.2,1.6,0x24201e,x-.12,y+2.9,z))}
 K.ambient(fg,(t)=>{for(const [m,ph,h,w] of FL){const f=1+Math.sin(t*11+ph)*.14+Math.sin(t*17+ph*2.3)*.08;m.scale.set(w*(1-.12*(f-1)),h*f,w*(1-.12*(f-1)));m.rotation.z=Math.sin(t*4+ph)*.12;m.rotation.x=Math.cos(t*3.3+ph)*.08;m.rotation.y+=.01}
  for(const [m,x,y,z,s,q] of LK){const k=(t*1.4+q)%1;m.position.set(x+Math.sin(q*20)*.15*s,y+(.9+k*1.1)*s,z+Math.cos(q*20)*.15*s);const sc=(1-k)*.55*s;m.scale.set(sc*1.2,sc*1.3,sc*1.2);m.rotation.z=Math.sin(t*5+q*9)*.2}
  for(const [e,x,y,z,s,q] of EM){const k=(t*.45+q)%1;e.position.set(x+Math.sin(t*2+q*9)*.4*s,y+.6*s+k*3.2*s,z+Math.cos(t*1.7+q*7)*.4*s);e.material.opacity=.95*(1-k)}
  for(const [m,x,y,z,s,q] of SMK){const k=(t*.12+q)%1;m.position.set(x-k*1.4,y+k*4.5*s,z-k*1.0+Math.sin(q*9+t*.3)*.3);m.scale.setScalar((.25+k*.95)*s);m.rotation.set(q*5,t*.2+q*3,0);m.material.opacity=.75*Math.min(1,k*5)*(1-k)}});
 {const sm=K.group(),P=[];const src=K.s.smokeCols=[[-10,-6],[-4,-14],[-12,1],[4,-15],[-9,-10]];for(let i=0;i<40;i++){const m=new T.Mesh(puffG,K.BM(i%2?0x4a4644:0x5e5a56,.5));m.castShadow=false;m.rotation.set(i,i*2,0);sm.add(m);P.push([m,src[i%5],i/40])}
  K.ambient(sm,(t)=>{for(const [m,sp,q] of P){const [x,z]=sp;if(sp.out){if(sp.out<1){sp.out=Math.min(1,sp.out+.012)}const w=sp.out;m.position.x+=sp.f.x*.35;m.position.z+=sp.f.z*.35;m.position.y+=.02;m.material.opacity*=.94;m.visible=w<1;continue}const k=(t*.06+q)%1;m.position.set(x+k*2,1.5+k*10,z+Math.sin(q*20)*.3);m.scale.setScalar(.6+k*2.6);m.material.opacity=.5*Math.sin(k*Math.PI)}})}
 // the Dark Matter ship: a vast dark hull hanging over the city at the back, ribbed, spired, gantries hanging down,
 // rows of violet lights along its flanks
 {const sh=K.group();sh.position.set(-16,20,-30);sh.rotation.y=.5;const H1=0x3a3648,H2=0x2a2636,H3=0x4a4458;
  sh.add(K.box(34,4,16,H1,0,0,0),K.box(26,3,12,H2,0,3,0),K.box(18,2.5,8,H3,0,5.5,0),K.box(30,2,13,H2,0,-3,0));
  for(let i=0;i<9;i++){const s=K.cone(.8,6+r()*6,H3,-14+i*3.5,8+r()*2,(r()-.5)*5,5);sh.add(s)}for(let i=0;i<8;i++)sh.add(K.box(.8,4+r()*6,.8,H2,-13+i*3.6,-6-r()*2,(r()-.5)*8));
  for(let i=0;i<14;i++){const l=K.box(.7,.35,.1,0xb88aff);l.material=K.BM(0xc0a0ff,1);l.position.set(-15+i*2.2,0,8.06);sh.add(l)}
  for(let i=0;i<10;i++)sh.add(K.box(3.4,.3,16.4,H3,-15+i*3.4,1.6,0));K.world(sh)}
 // haze over the distance
 for(const [y,c] of [[18,0xa8a6b8],[9,0xb4b2c0],[3.5,0xc4c0c4]]){const p=new T.Mesh(new T.PlaneGeometry(160,y<4?5:8),K.BM(c));p.position.set(0,y,-44);K.world(p)}};
S3.groundFor=Object.assign(S3.groundFor||{},{'Boros':'acity'});

// ---------- moves ----------
const isBurst=me=>me.fig==='boros_burst';
const chestEye=(K,me)=>{me.o.updateMatrixWorld(true);return me.b.body.localToWorld(K.V(0,.42,.2))};
const mouthOf=(K,me)=>{me.o.updateMatrixWorld(true);return me.b.head.localToWorld(K.V(0,.07,.2))};
// Energy Blast (the card: a blue-white blast tearing across the frame): he squares up, the eye in his chest (the orb on
// his armour) flares, and two blasts of blue energy shoot from it at the enemy one after the other
MV.boros_blast=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+1.2;swing(K,me,[[0,REST],[.25,{lean:-.18,look:.05,aR:-.4,aRz:.6,aRf:-.5,aL:-.4,aLz:-.6,aLf:-.5,crouch:.08}],[.95,{lean:-.2,aR:-.4,aRz:.6,aL:-.4,aLz:-.6}],[1.2,REST]],{hold:.05,rate:24});
 K.lamp(0x6ab8ff,(e)=>e.t<1.2&&[chestEye(K,me),e.t<.2?0:.4*(1-Math.max(0,e.t-.8)/.4)],.45);
 for(const [t0,dy] of [[.3,.1],[.55,-.1]])K.at(t0,()=>{if(me.o!==o0)return;const p=chestEye(K,me),to=K.chest(foe).add(K.V(0,dy,0));const bl=kiBall(K,.16,0x5aa8ff,0xffffff);bl.position.copy(p);K.ring(p,0x9ad0ff,.5,.15,.5);
  K.add(bl,(e)=>{const k=clamp01(e.t/.15);bl.position.lerpVectors(p,to,k);if(Math.random()<.8){const s=fxBox(K,.08,.08,.3,0x9ad0ff,.7);s.position.copy(bl.position);s.lookAt(to);K.add(s,(e2)=>{s.material.opacity=.7*(1-e2.t/.2);return e2.t<.2})}
   if(k>=1){K.impact(.06,1.6);K.knock(foe,.9,.2);K.ring(to,0x9ad0ff,.9,.25,.5);for(let i=0;i<4;i++)spray(K,to,0xd8f0ff,1);return false}return true})});return .45};
// Collapsing Star Roaring Cannon (the card: the beam swallowing everything, the planet beneath): he gathers every bit
// of energy in his body - it streams in from all round him to his head - throws his head back with his jaws wide, and
// then brings it down and roars the whole of it out of his mouth as one enormous beam
MV.boros_cannon=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+2.6;
 swing(K,me,[[0,REST],[.35,{crouch:.22,lean:-.1,look:-.35,aR:-.3,aRz:.9,aRf:-.6,aL:-.3,aLz:-.9,aLf:-.6,jaw:3}],[1.25,{crouch:.28,lean:-.25,look:-.55,aR:-.2,aRz:1.1,aRf:-.4,aL:-.2,aLz:-1.1,aLf:-.4,jaw:5}],
  [1.42,{crouch:.2,lean:.25,look:.2,aR:-.4,aRz:.7,aL:-.4,aLz:-.7,jaw:6,lL:-.3,lR:.25},'in'],[2.2,{crouch:.2,lean:.22,look:.18,jaw:6}],[2.5,{...REST,jaw:1}]],{hold:.05,rate:22});
 K.at(.2,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;for(let j=0;j<2;j++){const a=Math.random()*6.28,r=1.2+Math.random()*1.2,p=me.pos.clone().add(K.V(Math.cos(a)*r,.2+Math.random()*2.4,Math.sin(a)*r));const s=fxBox(K,.06,.06,.3,Math.random()<.5?0xffe8a0:0x9ad0ff,.85);s.position.copy(p);
   K.add(s,(e2)=>{const to=mouthOf(K,me),k=clamp01(e2.t/.35);s.position.lerpVectors(p,to,k*k);s.lookAt(to);s.material.opacity=.85*(1-k*.6);return k<1})}return e.t<1.15}));
 let orb=null;K.at(.4,()=>{orb=kiBall(K,.1,0x8ac8ff,0xfff4d0);K.add(orb,(e)=>{if(me.o!==o0)return false;orb.position.copy(mouthOf(K,me));orb.scale.setScalar(.5+Math.min(2.4,e.t*2.4)+Math.sin(e.t*30)*.1);return e.t<1.0})});
 K.lamp(0xbfe0ff,(e)=>e.t<2.6&&[mouthOf(K,me),e.t<.4?0:e.t<1.4?(e.t-.4)*.45:e.t<2.1?.5:Math.max(0,.5-(e.t-2.1)*1.2)],.6);
 K.at(1.42,()=>{if(me.o!==o0)return;const p=mouthOf(K,me),to=K.chest(foe).addScaledVector(f,3),L=p.distanceTo(to)+3,bm=beam(K,.5,0x6ab8ff,0xfff2c8);bm.position.copy(p);bm.lookAt(to);K.impact(.12,2.8);
  K.add(bm,(e)=>{if(me.o!==o0)return false;bm.position.copy(mouthOf(K,me));bm.setLen(Math.min(L,e.t*30));bm.setR(e.t<.6?1+Math.sin(e.t*31)*.08:Math.max(.01,1-(e.t-.6)/.25));if(Math.random()<.6)streaks(K,bm.position.clone().lerp(to,Math.random()),f,2,0xfff4d0,1);return e.t<.85});
  K.at(.06,()=>{K.knock(foe,3.4,.8,3);K.scorch&&K.scorch(foe.pos.clone().setY(.03),1.4);for(let i=0;i<10;i++)K.at(i*.04,()=>K.dust(me.pos.clone().addScaledVector(f,1+i*.6),2,.3,0x8a8680,1))})});return 1.49};
// Meteoric Burst (the card: Boros wreathed in white-violet energy): he hunches, power building until the last of his
// armour cracks and bursts off - and he stands up changed, navy-skinned, hair grown long, the white energy roaring off
// him. Used again once he's changed, it flares that energy up
MV.boros_meteor=(K,me)=>{const o0=me.o;me.flags.hold=K.now()+1.8;const burst=isBurst(me);K.pose(me,{crouch:.3,lean:.35,look:-.1,aR:-.4,aRz:.5,aRf:-1.6,aL:-.4,aLz:-.5,aLf:-1.6},.8);
 K.at(.1,()=>K.add(K.group(),(e)=>{if(Math.random()<.6){const s=fxBox(K,.06,.2,.06,Math.random()<.5?0xf4eaff:0xc8a8ff,.8);s.position.copy(me.pos).add(K.V((Math.random()-.5)*1.2,.1+Math.random()*2.2,(Math.random()-.5)*1.2));K.add(s,(e2)=>{s.position.y+=.03;s.material.opacity=.8*(1-e2.t/.4);return e2.t<.4})}return e.t<1.5}));
 K.lamp(0xe0c8ff,(e)=>e.t<1.8&&[K.chest(me),e.t<.2?0:e.t<1.2?(e.t-.2)*.5:Math.max(0,.5-(e.t-1.2)*.8)],.55);
 K.at(.8,()=>{if(!burst&&me.o===o0){for(let i=0;i<10;i++){const p=K.chest(me).add(K.V((Math.random()-.5)*.8,(Math.random()-.3)*1.2,(Math.random()-.5)*.6));const sh=K.box(.16+Math.random()*.1,.12,.12+Math.random()*.08,i%3?ARM:GOLD);sh.position.copy(p);const v=p.clone().sub(K.chest(me)).setY(0).normalize().multiplyScalar(3+Math.random()*2).add(K.V(0,2+Math.random()*2,0));
   K.add(sh,(e,dt)=>{v.y-=9.8*dt;sh.position.addScaledVector(v,dt);sh.rotation.x+=dt*8;return e.t<1.2&&sh.position.y>-.2})}K.setFig(me,'boros_burst')}
  K.impact(.1,2.4);K.flatRing(me.pos.clone().setY(.06),0xe8d8ff,3,.6,.6);K.ring(K.chest(me),0xffffff,1.6,.3,.5);K.dust(me.pos,10,.35,0x8a8680,1.4);K.aura(me,1.0,1.5,0xf4eaff,0xffffff);
  K.pose(me,{crouch:.05,lean:-.2,look:.25,aR:-.3,aRz:.9,aRf:-.3,aL:-.3,aLz:-.9,aLf:-.3},.9)});return 0};
// Alien Regeneration (the card: Boros's body re-forming, raw and glowing): his right arm is gone at the shoulder; the
// stump glows, raw flesh pushes out and the arm grows back whole in moments, the energy knitting it together
MV.boros_regen=(K,me)=>{const o0=me.o;me.flags.hold=K.now()+1.7;const a=me.b.aR;if(!a)return 0;K.pose(me,{lean:.1,look:.2,aL:-.4,aLz:-.3,aLf:-1.2,aR:-.3,aRz:.5},1.5);
 K.at(.05,()=>{if(me.o!==o0)return;a.scale.set(.01,.01,.01);me.o.updateMatrixWorld(true);const p=a.localToWorld(K.V(0,0,0));for(let i=0;i<8;i++)spray(K,p,i%2?0xf4d8e8:0xd0e8ff,1)});
 K.at(.4,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.9),q=ease(k);a.scale.set(lerp(.4,1,q),q,lerp(.4,1,q));me.o.updateMatrixWorld(true);if(Math.random()<.7){const p=a.localToWorld(K.V((Math.random()-.5)*.2,-Math.random()*.6*q,.1));const s=fxBox(K,.05,.05,.05,Math.random()<.5?0xffffff:0x9adcff,.9);s.position.copy(p);K.add(s,(e2)=>{s.material.opacity=.9*(1-e2.t/.3);return e2.t<.3})}
   if(k>=1){a.scale.set(1,1,1);return false}return true}));
 K.add(K.group(),(e)=>{if(me.o!==o0){return false}if(e.t>1.6&&a.scale.x<1)a.scale.set(1,1,1);return e.t<1.7});healGlow(K,me,0x9adcff,.4,1.1,.35);return 0};
// story, half health: Meteoric Burst (the armour comes off and he goes all out)
S3.hooks=S3.hooks||{};S3.hooks.boros_burst=(K,me)=>{if(!me)return;MV.boros_meteor(K,me)};
Object.assign(S3.meta,{boros_blast:{d:.45,len:1.2},boros_cannon:{k:'big',d:1.49,len:2.6},boros_meteor:{d:0,len:1.8},boros_regen:{d:0,len:1.7}});
// win: arms flung wide, head back, laughing at the stars
S3.wins=S3.wins||{};S3.wins.boros=(K,me)=>{K.pose(me,{aR:-.3,aRz:1.2,aRf:-.3,aL:-.3,aLz:-1.2,aLf:-.3,look:-.35,lean:-.15,jaw:4})};
})();
