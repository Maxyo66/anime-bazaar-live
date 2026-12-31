// Scar on the pixel stage (Fullmetal Alchemist: Brotherhood), Edward's story rival, and his ground: an East City
// street in the rain, where he waits for Ed after Laboratory Five.
// Look (Brotherhood): a tall, powerfully built Ishvalan, dark brown skin, short white hair swept back, red eyes, the
// X-shaped scar across his forehead, round dark glasses he takes off to fight; a mustard open jacket over a black
// vest, the right sleeve gone so his right arm shows his brother's blue alchemic tattoo from shoulder to wrist, loose
// grey trousers, black boots. Alchemy: only the first two steps, understanding and deconstruction: whatever his right
// hand touches comes apart, with a crackle of alchemic lightning. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.nar||!S3.ed)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {legs,spike,lerp,clamp01,ease}=S3.fx;const {swing,spray,spotBy,bolt,fxBox}=S3.tj;const {shinobi,faceOn}=S3.nar;const {zap,fwd}=S3.ed;
const SK=0x7a4a2e,MUS=0xc8a040,MUSD=0x9a7a28,VEST=0x1c1c22,PANT=0x6a6a6e,HAIR=0xeceae4,TAT=0x2a4ab0,RED=0xd8201a,ALC=0x6ab8ff;

// ---------- Scar ----------
F.scar={height:1.92,build:K=>{const {g,b}=shinobi(K,{top:VEST,pants:PANT,sleeve:SK,cuff:SK,shoe:0x1a1a1e,skin:SK,hip:.84,legH:.82,neck:.74});
 b.body.add(K.box(.42,.54,.25,VEST,0,.33,0),K.box(.44,.05,.27,0x3a3a3e,0,.07,0));
 // the open mustard jacket: back, sides, two open fronts, a turned-up collar
 b.body.add(K.box(.46,.66,.04,MUS,0,.28,-.145),K.box(.04,.64,.27,MUS,-.235,.29,0),K.box(.04,.64,.27,MUS,.235,.29,0),K.box(.1,.6,.03,MUS,-.17,.3,.14),K.box(.1,.6,.03,MUS,.17,.3,.14),K.box(.34,.12,.29,MUSD,0,.64,0));
 // left arm in its sleeve; the right arm bare with the tattoo bands and lines
 b.aL.add(K.box(.18,.36,.19,MUS,0,-.16,0));b.aLf.add(K.box(.165,.26,.175,MUS,0,-.12,0),K.box(.17,.04,.18,MUSD,0,-.25,0));
 for(let i=0;i<3;i++)b.aR.add(K.box(.142,.02,.152,TAT,0,-.08-i*.1,0));b.aR.add(K.box(.02,.34,.152,TAT,0,-.18,0));
 for(let i=0;i<3;i++)b.aRf.add(K.box(.132,.02,.142,TAT,0,-.06-i*.1,0));b.aRf.add(K.box(.134,.3,.02,TAT,0,-.16,.0));
 faceOn(K,b,{skin:SK,eye:RED,white:0xf0e0d8,brow:0xd8d4cc,mouth:0x4a2a1a});
 {const x1=K.box(.16,.025,.012,0xb8866a,0,.25,.137),x2=K.box(.16,.025,.012,0xb8866a,0,.25,.138);x1.rotation.z=.6;x2.rotation.z=-.6;b.head.add(x1,x2)}
 b.hair=K.group(K.box(.3,.09,.29,HAIR,0,.32,-.01),K.box(.3,.17,.07,HAIR,0,.23,-.135),K.box(.05,.1,.22,HAIR,-.155,.26,-.02),K.box(.05,.1,.22,HAIR,.155,.26,-.02));
 for(let i=0;i<5;i++){const x=-.1+i*.05;b.hair.add(spike(K,HAIR,[x,.34,.08,x*.5,.5,-1,.18,.05]))}b.head.add(b.hair);
 b.glasses=K.group(K.box(.09,.06,.02,0x101014,-.065,.165,.142),K.box(.09,.06,.02,0x101014,.065,.165,.142),K.box(.05,.015,.02,0x101014,0,.175,.142));b.head.add(b.glasses);b.glasses.visible=false;
 g.userData.b=b;return g}};

// ---------- East City in the rain ----------
// a canal quay (UNIQUE-1231; it was built on the same plan as the rainy Tokyo street): open water with an arched stone
// footbridge on the left, brick house fronts square across the back, twin-lantern lamps, a notice pillar, a handcart, rain
G.eastcity=K=>{const T=K.T,r=K.rnd;K.floor(.05);K.bg(0x3a4250);K.sun(0xd8e0f0,.7,[-4,7,-3]);K.hemi(0x9aa8c0,0x3a3a40,.95);
 // a canal quay: open water and a stone footbridge on the left, the brick street front standing square across the back
 const far=new T.Mesh(new T.PlaneGeometry(120,120),K.M(0x4a4c52));far.rotation.x=-Math.PI/2;far.position.y=-2.2;far.receiveShadow=true;K.world(far);
 K.world(K.box(22,2,31,0x5a5c62,7.4,-1,7.5));
 // cobbles laid across the quay in running bond, a smoother carriageway of long setts through the middle
 {const c=[];for(let j=0,z=-6.3;z<8.5;z+=.31,j++)for(let x=-2.9;x<9;x+=.42){const w=x+(j%2)*.21,road=w>.9&&w<3.2;c.push([road?.4:.36,.045+r()*.008,road?.28:.26,(road?[0x86868c,0x7c7c84,0x8e8e92]:[0x74747a,0x686870,0x7e7c84,0x62626a])[Math.floor(r()*(road?3:4))],w,.025,z])}
  // the quay's edge: big pale coping stones, and the wet wall going down to the water in courses
  for(let z=-7.4;z<20;z+=1.15){c.push([.62,.2,1.1,[0xa4a4a2,0x989896,0x9c9a94][Math.floor(r()*3)],-3.3,.02,z+.55]);for(let y=0;y<4;y++)c.push([.1,.36,1.06,[0x5e6066,0x54565e,0x666468][Math.floor(r()*3)],-3.62,-.28-y*.4,z+.55+(y%2)*.4])}
  // the pavement in front of the houses
  for(let x=-3;x<16;x+=.8)c.push([.78,.1,.95,Math.round(x/.8)%2?0x8e8e90:0x969694,x+.4,.09,-6.78]);c.push([19,.13,.14,0x6a6a6e,6.4,.075,-6.24]);K.scatter(c)}
 {const w=new T.Mesh(new T.PlaneGeometry(7,60),K.M(0x2f4a60));w.rotation.x=-Math.PI/2;w.position.set(-7.1,-1.5,8);K.world(w)}
 // iron railing along the water, open where the bridge lands
 for(let z=-7;z<16;z+=.55){if(z>-5.3&&z<-2.5)continue;K.world(K.box(.05,.8,.05,0x24262c,-3.3,.5,z))}K.world(K.box(.07,.07,1.7,0x24262c,-3.3,.9,-6.2),K.box(.07,.07,18.4,0x24262c,-3.3,.9,6.75),K.box(.05,.05,18.4,0x24262c,-3.3,.35,6.75));
 // the footbridge: a shallow stone arch with solid parapets and ball-topped end piers
 {const n=11,hy=u=>Math.sin(u*Math.PI)*.75;for(let i=0;i<n;i++){const u=(i+.5)/n,x=-3.4-u*7,y=hy(u),a=Math.atan2(hy(u+.04)-hy(u-.04),-.56);const s=K.box(.7,.26,2.2,i%2?0x8c8a88:0x949290,x,y-.05,-3.9);s.rotation.z=a+Math.PI;K.world(s);for(const sd of [-1,1]){const p=K.box(.7,.62,.2,0x7c7a7a,x,y+.36,-3.9+sd*1.1),q=K.box(.72,.1,.3,0xa09e9a,x,y+.7,-3.9+sd*1.1);p.rotation.z=q.rotation.z=a+Math.PI;K.world(p,q)}}
  for(const sd of [-1,1])K.world(K.box(.42,1.15,.42,0x8c8a88,-3.2,.55,-3.9+sd*1.12),K.box(.52,.1,.52,0xa09e9a,-3.2,1.15,-3.9+sd*1.12),K.ell(.19,.19,.19,0x949290,-3.2,1.36,-3.9+sd*1.12,14));}
 // brick houses: walls with courses, cornices, framed windows with some panes lit, a shopfront awning
 const bld=(x,z,w,d,h,c,ry=0,tag)=>{const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;if(tag)g.userData.tag=tag;g.add(K.box(w,h,d,c,0,h/2,0),K.box(w+.16,.22,d+.16,0x5a3a2a,0,h,0),K.box(w+.06,.24,d+.06,0x8a7a6a,0,.12,0));
  for(let fl=0;fl<Math.floor((h-.8)/1.5);fl++)for(let i=0;i<Math.floor(w/1.1);i++){const wx=-w/2+.6+i*1.1,wy=1.35+fl*1.5;g.add(K.box(.56,.92,.03,0x23262e,wx,wy,d/2+.012),K.box(.7,.08,.08,0xa09282,wx,wy-.5,d/2+.03),K.box(.7,.1,.06,0xa09282,wx,wy+.52,d/2+.025));if(r()<.4)g.add(K.box(.46,.82,.02,0xe8c070,wx,wy,d/2+.03),K.box(.03,.82,.02,0x3a2a22,wx,wy,d/2+.045))}
  for(let i=0;i<Math.floor(h/.3);i++)g.add(K.box(w+.012,.016,d+.012,0x6a3a2a,0,.3+i*.3,0));K.world(g);return g};
 bld(.7,-8.5,5,2.2,6.4,0x8e5640,0,'endbld');bld(-2.9,-8.5,2,2.2,5,0x9a6046);bld(5.4,-8.5,4.2,2.2,5.6,0x84503c);bld(10,-8.5,4.6,2.2,7,0xa0603e);for(const [z,h] of [[-6,5],[-1,6.4],[4.4,4.8],[9.6,6]])bld(-12.2,z,4.9,2.4,h,[0x7c4a3a,0x8a5642,0x744638,0x86503e][Math.round(h)%4],Math.PI/2);
 K.world(K.box(.95,1.9,.08,0x2e4a3c,-1.25,1.05,-7.36),K.box(.95,1.9,.08,0x4a2e24,4,1.05,-7.36));{const aw=K.box(2.6,.08,1.1,0x7a2a2e,6.2,2.3,-6.9);aw.rotation.x=.42;K.world(aw);for(let i=0;i<5;i++){const s=K.box(.26,.085,1.12,0xd8cdb8,5.16+i*.52,2.302,-6.9);s.rotation.x=.42;K.world(s)}}
 // cast-iron street lamps with two lanterns on a crossbar
 const glows=[];for(const [x,z] of [[-2.7,-6.05],[-2.7,.2],[-2.7,6.4],[4.7,-6.05]]){const g=K.group();g.position.set(x,0,z);K.world(g);g.add(K.cyl(.14,.2,.4,0x1e2026,0,.2,0,8),K.cyl(.05,.08,2.6,0x1e2026,0,1.6,0,8),K.box(1.1,.06,.06,0x1e2026,0,2.72,0),K.ell(.08,.12,.08,0x1e2026,0,2.95,0,10));
  for(const s of [-.5,.5]){g.add(K.cyl(.14,.09,.32,0xffd890,s,2.44,0,6),K.cone(.18,.16,0x1e2026,s,2.68,0,6));const gl=S3.kit.mesh(new S3.kit.T.SphereGeometry(.3,24,16),S3.kit.bubble(0xffd890,.18));gl.castShadow=false;gl.position.set(x+s,2.44,z);glows.push(gl)}}
 // a round advertising pillar pasted with notices, a handcart with sacks under a cloth, a mooring post with its rope
 {const g=K.group();g.position.set(2.7,0,-5.5);K.world(g);g.add(K.cyl(.5,.54,.3,0x3a4a44,0,.15,0,16),K.cyl(.44,.44,2.1,0xb8b0a0,0,1.3,0,16),K.cyl(.6,.5,.2,0x3a4a44,0,2.42,0,16),K.cone(.5,.42,0x4a5e56,0,2.72,0,16));for(const [a,y,w,h,c] of [[.5,1.6,.4,.56,0xd8cba4],[1.35,1.45,.46,.7,0x8a3a34],[-.35,1.3,.42,.6,0x46607a],[.75,.85,.44,.42,0xc8b070],[2.1,1.2,.4,.6,0xd8d2c0]]){const p=K.box(w,h,.03,c,Math.sin(a)*.44,y,Math.cos(a)*.44);p.rotation.y=a;g.add(p)}}
 {const g=K.group();g.position.set(-2.1,0,-5);g.rotation.y=-.5;K.world(g);g.add(K.box(1.5,.1,.85,0x6a4a30,0,.55,0),K.box(1.5,.22,.06,0x5a3e28,0,.7,.42),K.box(1.5,.22,.06,0x5a3e28,0,.7,-.42),K.box(.9,.05,.05,0x5a3e28,1.15,.55,.32),K.box(.9,.05,.05,0x5a3e28,1.15,.55,-.32),K.box(.06,.5,.06,0x5a3e28,-.6,.27,0));
  for(const s of [-1,1]){const w=new T.Mesh(new T.TorusGeometry(.38,.045,6,20),K.M(0x3a2c22));w.position.set(.1,.42,s*.5);w.castShadow=true;g.add(w);for(let k=0;k<3;k++){const sp=K.box(.7,.04,.03,0x4a3828,.1,.42,s*.5);sp.rotation.z=k*1.05;g.add(sp)}}for(const [x,z] of [[-.4,0],[.1,.1],[.45,-.1]])g.add(K.ell(.32,.24,.3,0x9a8a6a,x,.8,z,12))}
 K.world(K.cyl(.13,.17,.55,0x2a2c32,-2.75,.3,3.4,10),K.cyl(.2,.2,.08,0x2a2c32,-2.75,.58,3.4,10));
 const pud=[[-1.6,-3.2,.6],[2.6,1.9,.75],[3.9,-2.6,.55],[-1.7,3.2,.5],[.6,-5.4,.45]];for(const [x,z,s] of pud){const p=new T.Mesh(new T.CircleGeometry(s,20),K.M(0x4a5a72));p.rotation.x=-Math.PI/2;p.scale.y=.7;p.position.set(x,.062,z);K.world(p)}
 // rain on the slant, rings opening in the puddles and out on the canal, the lanterns breathing
 {const rain=K.group(),g=new T.BoxGeometry(.015,.6,.015),mt=K.BM(0xc8d4e8,.32),o=new T.Object3D();for(let c=0;c<3;c++){const m=new T.InstancedMesh(g,mt,120);for(let i=0;i<120;i++){o.position.set((r()-.5)*18,r()*7,(r()-.5)*18);o.rotation.z=.2;o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.userData.c=c;rain.add(m)}
  K.ambient(rain,t=>{for(const m of rain.children){const y=((m.userData.c*7-t*11)%21+21)%21-7;m.position.set(y*-.2,y,0)}})}
 {const rg=K.group(),R=[],spots=pud.concat([[-5,-.4,1.2],[-6,2.6,1.4],[-4.8,4.6,1]]);for(let i=0;i<14;i++){const m=new T.Mesh(new T.RingGeometry(.07,.1,16),K.BM(0xd8e4f4,.5));m.rotation.x=-Math.PI/2;m.castShadow=false;rg.add(m);R.push({m,o:i/14,p:spots[i%spots.length]})}
  K.ambient(rg,t=>{for(const q of R){const v=t*.8+q.o,k=v%1,n=Math.floor(v),[x,z,s]=q.p,a=n*2.4+q.o*9,d=((n*.37+q.o)%1)*.6*s;q.m.position.set(x+Math.cos(a)*d,x<-3.5?-1.44:.07,z+Math.sin(a)*d*.7);q.m.scale.setScalar(.5+k*2.4);q.m.material.opacity=.5*(1-k)}})}
 {const lg=K.group();glows.forEach(g=>lg.add(g));K.ambient(lg,t=>{glows.forEach((g,i)=>{g.material.opacity=.16+Math.sin(t*1.3+i)*.03})})}
 K.fog(0x3a4250,40,85)};

// ---------- three fights that had no place of their own (UNIQUE-1231) ----------
// They were borrowing another fight's stage: the Saibamen stood on Namek, the Marine Captain on Onigashima's roof and the
// Lab 5 guardians in the tunnels under Central. Each now has the place it belongs to.
const glowBox=(...a)=>S3.jw.glowBox(...a);
// the wasteland where the Saibamen fight: dry olive steppe under a hard blue sky, banded rock stacks, the bed of six
// holes they were planted in, a man-sized crater, dry grass
G.wasteland=K=>{const T=K.T,r=K.rnd;K.floor(.05);K.bg(0x86bfe8);K.sun(0xfff4e0,.85,[-5,10,3]);K.hemi(0xb8d0ec,0x6a6048,.62);
 K.world(...K.sheet(70,.6,70,0x9a9464,-4,-.27,-4));
 {const c=[];for(let i=0;i<170;i++)c.push([1+r()*2.4,.012,.6+r()*1.4,[0x948e5e,0x9e986a,0x8e8658,0xa09664][i%4],-3+(r()-.5)*28,.034+(i%4)*.002,-3+(r()-.5)*28,r()*3]);
  for(let i=0;i<150;i++){const x=-3+(r()-.5)*24,z=-3+(r()-.5)*24;if(Math.abs(x)<1.2&&Math.abs(z)<4.6)continue;const s=.1+r()*.26;c.push([s*1.4,s*.7,s,[0x8e6c48,0x9c7850,0x7c5e40][i%3],x,.03+s*.25,z,r()*3])}K.scatter(c)}
 // banded stacks: each a pile of worn slabs, wide and narrow in turn, dark and pale beds of rock
 const stack=(x,z,R,h,sd)=>{const g=K.group();g.position.set(x,0,z);K.world(g);let y=-.1,k=0;while(y<h){const t=.34+((k*37+sd*13)%10)*.045,w=R*(1-.38*Math.min(1,y/h)+(k%2?.07:-.05)),m=K.cyl(w*.93,w,t+.04,[0x9a6c46,0xc09468,0x86583a,0xb0825a][(k+sd)%4],((k*5+sd)%3-1)*.06*R,y+t/2,((k*7+sd)%3-1)*.06*R,11);m.rotation.y=k*.7+sd;g.add(m);y+=t;k++}
  for(let i=0;i<9;i++){const a=i*.7+sd,b=K.ball(.16+((i*7+sd)%5)*.07,[0x9a6c46,0xb0825a][i%2],Math.cos(a)*R*1.18,.06,Math.sin(a)*R*1.18,1);b.scale.y=.7;g.add(b)}};
 stack(-5.6,-1.3,1.25,2.3,1);stack(-3.9,-5.2,1.5,3.6,2);stack(1.6,-7.6,1.2,2.6,3);stack(-8.6,2.6,1.7,3,4);stack(5.6,-6.6,1,1.5,5);stack(-9.5,-6.5,2.2,5,6);stack(-1.4,-11,2,5,7);
 // a natural arch between two stacks at the back
 {const a=K.tube([[-7.6,0,-3.4],[-7.4,1.5,-3.7],[-6.6,2.3,-4.4],[-5.6,2.2,-5.2],[-5,1.2,-5.7]],.55,.42,0xa87a50,9);K.world(a)}
 // the planting bed: six neat holes, turned soil heaped behind each, a split green seed husk beside three of them
 for(let i=0;i<6;i++){const x=2.5+(i%3)*.85,z=-4.7+Math.floor(i/3)*.95,h=K.cyl(.22,.22,.02,0x33241a,x,.046,z,16);h.castShadow=false;K.world(h);for(let k=0;k<7;k++){const a=k*.9,m=K.ell(.11,.08,.1,k%2?0x7a5638:0x8a6444,x+Math.cos(a)*.27,.05,z+Math.sin(a)*.27,8);K.world(m)}if(i%2===0)for(const s of [-1,1]){const q=K.ell(.05,.12,.07,0x5e8a3a,x+.34+s*.05,.08,z+.2,10);q.rotation.z=s*1.1;K.world(q)}}
 // the crater a fighter was left lying in: a dark bowl, its rim of tilted plates, thrown stones
 {const X=-3.1,Z=1.5,h=K.cyl(1,1,.02,0x6e5036,X,.044,Z,28),h2=K.cyl(.66,.66,.022,0x5a402c,X+.05,.048,Z,24);h.castShadow=h2.castShadow=false;K.world(h,h2);for(let i=0;i<17;i++){const a=i/17*6.283,p=K.box(.46+r()*.2,.1,.34+r()*.12,[0x9a7650,0xa88258,0x8a6846][i%3],X+Math.cos(a)*1.08,.1,Z+Math.sin(a)*1.08);p.rotation.order='YXZ';p.rotation.set(0,-a,.42+r()*.2);K.world(p)}}
 // dry grass in clumps
 for(let i=0;i<64;i++){const x=-3+(r()-.5)*17,z=-3+(r()-.5)*17;if(Math.abs(x)<1.5&&Math.abs(z)<4.8||Math.hypot(x+3.1,z-1.5)<1.5)continue;for(let k=0;k<5;k++){const b=K.cone(.035,.3+r()*.22,[0x9aa04a,0x7c9040,0x6a8a3c][k%3],x+(r()-.5)*.22,.17,z+(r()-.5)*.22,4);b.rotation.z=(k-2)*.2;K.world(b)}}
 // dust drifting low over the flats
 {const g=K.group(),D=[];for(let i=0;i<7;i++){const m=K.ell(1,.3,.7,0xffffff,0,0,0,14);m.material=K.BM(0xd8b888,.12);m.material.transparent=true;m.material.depthWrite=false;m.castShadow=m.receiveShadow=false;g.add(m);D.push([m,i/7,-9+i*1.5])}
  K.ambient(g,t=>{for(const [m,q,z] of D){const k=(t*.035+q)%1;m.position.set(-12+k*22,.35,z);m.scale.set(1.4+k,.5,1);m.material.opacity=.13*Math.sin(k*Math.PI)}})}
 K.fog(0xa8cce4,44,100)};
// a Marine base at night: the pale stone parade ground with a compass set in it, white barracks with blue roofs and a
// lookout tower, the harbour wall with its cannon, a warship lying alongside with her lanterns lit
G.marinebase=K=>{const T=K.T,r=K.rnd;K.floor(.05);K.bg(0x101a30);K.sun(0xd4d8ec,.62,[-3,10,5]);K.hemi(0x8088a4,0x2a2c38,.62);
 const sea=new T.Mesh(new T.PlaneGeometry(140,140),K.M(0x1c3a5c));sea.rotation.x=-Math.PI/2;sea.position.y=-1.5;sea.receiveShadow=true;K.world(sea);
 // the parade ground stops at the harbour wall (z=-6)
 K.world(K.box(40,2,34,0x86847e,-8,-.98,11.05));
 {const c=[];for(let ix=0;ix<18;ix++)for(let iz=0;iz<15;iz++)c.push([.94,.02,.94,[0xa8a69e,0x9c9a94,0xb2b0a6][(ix*5+iz*3)%3],-8.5+ix,.03,-5+iz]);
  for(let x=-10;x<14;x+=1.2)c.push([1.14,.3,.7,Math.round(x/1.2)%2?0xdcdee0:0xd0d3d6,x,.13,-5.7]);for(let x=-10;x<14;x+=1.1)for(let y=0;y<3;y++)c.push([1.04,.4,.08,[0x7c828c,0x868c96,0x727882][Math.floor(r()*3)],x+(y%2)*.5,-.35-y*.44,-6]);K.scatter(c)}
 // the compass: a navy ring and eight points let into the paving
 {const flat=(geo,c,y)=>{const m=new T.Mesh(geo,K.M(c));m.rotation.x=-Math.PI/2;m.position.set(-1.2,y,-.4);m.castShadow=false;m.receiveShadow=true;K.world(m)};flat(new T.RingGeometry(2.3,2.5,48),0x24406e,.046);flat(new T.RingGeometry(1.0,1.1,40),0x24406e,.046);
  const pt=(L,w,off,c,y)=>{const sh=new T.Shape();for(let i=0;i<4;i++){const a=i*Math.PI/2+off;const p=(q,R)=>[Math.cos(q)*R,Math.sin(q)*R];if(i===0)sh.moveTo(...p(a,L));else sh.lineTo(...p(a,L));sh.lineTo(...p(a+Math.PI/4,w))}sh.closePath();flat(new T.ShapeGeometry(sh),c,y)};pt(1.7,.42,Math.PI/4,0x7c94b8,.05);pt(2.2,.42,0,0x24406e,.054)}
 // barracks along the left: white plaster, navy band, lit round-headed windows, hipped blue roofs
 const hall=(x,z,w,d,h)=>{const g=K.group();g.position.set(x,0,z);K.world(g);g.add(K.box(d,h,w,0xe6e8ea,0,h/2,0),K.box(d+.08,.36,w+.08,0x24406e,0,.18,0),K.box(d+.3,.16,w+.3,0xc8ccd2,0,h,0));const rf=new T.Mesh(new T.CylinderGeometry(.5,1,1,4,1),K.M(0x2c5a94));rf.rotation.y=Math.PI/4;const rg=K.group(rf);rg.scale.set((d+.4)*.71,1,(w+.4)*.71);rg.position.y=h+.58;rf.castShadow=true;g.add(rg);
  for(let i=0;i<Math.floor(w/1.25);i++){const q=-w/2+.75+i*1.25;g.add(K.box(.05,.95,.62,0xb8bec8,d/2+.02,1.25,q),glowBox(K,.05,.74,.42,i%3===1?0x3a4a68:0xffdc94,d/2+.04,1.2,q,1));const cp=K.cyl(.31,.31,.06,0xb8bec8,d/2+.02,1.72,q,16);cp.rotation.z=Math.PI/2;g.add(cp)}};
 hall(-6.4,1.4,6.2,2.4,2.5);hall(-6.8,-4,3.4,2.2,1.9);
 // the lookout tower with its slow searchlight
 let beam;{const g=K.group();g.position.set(-3.9,0,-4.2);K.world(g);g.add(K.cyl(.62,.8,2.5,0xe6e8ea,0,1.25,0,18),K.cyl(.84,.86,.36,0x24406e,0,.18,0,18),K.cyl(.92,.7,.24,0xc8ccd2,0,2.6,0,18),K.box(.42,.9,.06,0x4a3626,.1,.5,.79));for(let i=0;i<10;i++){const a=i*.628;g.add(K.box(.05,.4,.05,0x24406e,Math.cos(a)*.82,2.92,Math.sin(a)*.82))}g.add(K.cone(.95,.7,0x2c5a94,0,3.85,0,18));for(let i=0;i<4;i++)g.add(K.box(.07,.8,.07,0xc8ccd2,Math.cos(i*1.571+.78)*.6,3.1,Math.sin(i*1.571+.78)*.6));g.add(glowBox(K,.34,.3,.34,0xfff4d0,0,3.05,0,1));
  const geo=new T.CylinderGeometry(1.5,.16,13,20,1,true);geo.translate(0,6.5,0);geo.rotateX(Math.PI/2);beam=new T.Mesh(geo,K.BM(0xfff0c8,.07));beam.material.side=T.DoubleSide;beam.material.depthWrite=false;beam.castShadow=false;beam.position.set(-3.9,3.05,-4.2);const bg=K.group();bg.add(beam);K.ambient(bg,t=>{beam.rotation.y=Math.PI*.95+Math.sin(t*.22)*.7})}
 // cannon on the harbour wall, each with its pile of shot
 for(const x of [-1.5,1.3,4.1]){const g=K.group();g.position.set(x,.28,-5.2);K.world(g);g.add(K.box(.62,.16,1.05,0x5a4030,0,.2,.05),K.box(.12,.34,.9,0x6a4a36,-.27,.38,.05),K.box(.12,.34,.9,0x6a4a36,.27,.38,.05));const b=K.cyl(.13,.2,1.5,0x2c3038,0,.62,-.2,14);b.rotation.x=-Math.PI/2+.08;g.add(b,K.ell(.09,.09,.09,0x2c3038,0,.58,.62,10));for(const [wx,wz] of [[-.36,-.3],[.36,-.3],[-.36,.4],[.36,.4]]){const w=K.cyl(.15,.15,.08,0x3a2c22,wx,.13,wz,12);w.rotation.z=Math.PI/2;g.add(w)}
  for(const [a,y,q] of [[0,0,0],[.2,0,0],[.1,0,.17],[.1,.16,.06]])K.world(K.ell(.1,.1,.1,0x24272e,x+.75+a,.38+y,-5.3+q,12))}
 // the warship alongside: a long pale hull with two rows of lit ports, rail, three masts with furled sails, stern lanterns
 {const g=K.group();g.position.set(1.4,-1.5,-9.4);K.world(g);const H=[[-7.2,1.2],[-5,2],[-2,2.3],[2,2.3],[5,2.2],[7,1.9]];for(let i=0;i<H.length-1;i++){const [x0,a]=H[i],[x1,b]=H[i+1],w=x1-x0;g.add(K.box(w+.02,1.9,(a+b)/2,0xd4d8dc,(x0+x1)/2,.95,0),K.box(w+.04,.24,(a+b)/2+.06,0x24406e,(x0+x1)/2,1.5,0),K.box(w+.04,.14,(a+b)/2+.12,0x8a6a48,(x0+x1)/2,1.95,0))}
  for(let i=0;i<11;i++)g.add(glowBox(K,.3,.26,.05,i%4===2?0x2a3448:0xffc870,-4.8+i*1.05,1.08,1.19,1),K.box(.06,.34,.06,0x8a6a48,-4.9+i*1.05,2.18,1.05));g.add(K.box(11,.06,.06,0x8a6a48,.4,2.36,1.05));
  for(const [x,h] of [[-3.6,6],[.3,7],[4.2,5.6]]){g.add(K.cyl(.09,.14,h,0x7a5a3c,x,1.9+h/2,0,9));for(const y of [3.4,4.9]){const y0=K.cyl(.05,.05,3.1,0x7a5a3c,x,y,.05,7);y0.rotation.z=Math.PI/2;g.add(y0);for(let k=0;k<6;k++)g.add(K.ell(.27,.15,.17,0xeef0ee,x-1.25+k*.5,y-.14,.1,9))}}
  g.add(K.box(1.7,.9,1.7,0xe6e8ea,6,2.4,0),K.box(1.9,.12,1.9,0x2c5a94,6,2.9,0),glowBox(K,.22,.3,.22,0xffd890,6.9,3.2,.6,1),glowBox(K,.22,.3,.22,0xffd890,6.9,3.2,-.6,1))}
 // a flagstaff, stores waiting to be loaded, rope coils
 {const g=K.group();g.position.set(-4.3,0,-1.3);K.world(g);g.add(K.box(.8,.24,.8,0xc8ccd2,0,.12,0),K.cyl(.05,.07,4.6,0xe6e8ea,0,2.4,0,9),K.ell(.1,.1,.1,0xd8b04a,0,4.75,0,10));for(const [x,y,z] of [[.1,0,1.5],[.65,0,1.75],[.3,.5,1.6]])g.add(K.box(.5,.48,.5,0x9a7448,x,.26+y,z),K.box(.52,.06,.52,0x6e5030,x,.42+y,z))}
 for(const [x,z] of [[3.6,-3.9],[-.3,-4.7]])for(let k=0;k<3;k++){const t=new T.Mesh(new T.TorusGeometry(.26-k*.03,.05,7,20),K.M(k%2?0xb89a68:0xa88a5a));t.rotation.x=Math.PI/2;t.position.set(x,.09+k*.08,z);t.castShadow=true;K.world(t)}
 // moonlight broken on the swell
 {const g=K.group(),W=[];for(let i=0;i<22;i++){const m=K.box(.7+r()*1.1,.012,.06,0xffffff,0,0,0);m.material=K.BM(0x9cc0e8,.4);m.material.transparent=true;m.castShadow=false;g.add(m);W.push([m,-9+r()*22,-7-r()*9,r()*6])}K.ambient(g,t=>{for(const [m,x,z,q] of W){m.position.set(x+Math.sin(t*.3+q)*.3,-1.47,z);m.material.opacity=.22+.18*Math.sin(t*.7+q)}})}
 K.fog(0x101a30,42,90)};
// Laboratory 5: the shut-down laboratory by the prison. A bare concrete hall with a great circle in red paint on its
// floor, glass tanks of red water along the wall, barred cells, empty suits of armour on their stands, hanging lamps
G.lab5=K=>{const T=K.T,r=K.rnd;K.floor(.05);K.bg(0x0c1012);K.sun(0xe0ecdc,.75,[-3,10,5]);K.hemi(0x8a9a92,0x201c1c,.8);
 K.world(...K.sheet(46,.3,46,0x23282a,-4,-.17,-4));
 {const c=[];for(let ix=0;ix<11;ix++)for(let iz=0;iz<11;iz++)c.push([1.46,.03,1.46,[0x727a78,0x68706e,0x7a8280,0x6c7472][(ix*3+iz*5)%4],-6+ix*1.5,.015,-6+iz*1.5]);
  for(let i=0;i<26;i++){const x=-6+r()*13,z=-6+r()*13;c.push([.3+r()*.7,.006,.2+r()*.5,0x59605e,x,.033,z,r()*3])}K.scatter(c)}
 // the circle: two rings, a five-sided figure inside, small rings at its corners
 {const P=0x9a2420,ring=(x,z,a,b)=>{const m=new T.Mesh(new T.RingGeometry(a,b,56),K.M(P));m.rotation.x=-Math.PI/2;m.position.set(x,.043,z);m.castShadow=false;m.receiveShadow=true;K.world(m)},X=-1,Z=-1,R=3.1,V=[];ring(X,Z,3.5,3.6);ring(X,Z,3.12,3.2);for(let i=0;i<5;i++){const a=i*1.2566+.4;V.push([X+Math.cos(a)*R,Z+Math.sin(a)*R])}
  const line=(p,q)=>{const m=K.box(Math.hypot(q[0]-p[0],q[1]-p[1]),.008,.075,P,(p[0]+q[0])/2,.043,(p[1]+q[1])/2);m.rotation.y=-Math.atan2(q[1]-p[1],q[0]-p[0]);m.castShadow=false;K.world(m)};for(let i=0;i<5;i++){line(V[i],V[(i+1)%5]);line(V[i],V[(i+2)%5]);const a=i*1.2566+.4;ring(X+Math.cos(a)*3.36,Z+Math.sin(a)*3.36,.1,.42*.6)}}
 // the two back walls: poured concrete with form lines and tie holes, a dark green dado, pipes along them
 for(const back of [0,1]){const g=K.group();g.position.set(back?-1:-6.2,0,back?-6.2:-1);g.rotation.y=back?0:Math.PI/2;K.world(g);g.add(K.box(14,4.6,.4,0x868e8a,0,2.3,-.2),K.box(14,1,.04,0x3c5248,0,.5,.02),K.box(14,.06,.06,0x2c3a34,0,1.02,.03));for(let y=1.7;y<4.6;y+=.8)g.add(K.box(14,.025,.02,0x6c7470,0,y,.01));for(let i=0;i<12;i++)for(const y of [1.35,2.1,2.9])g.add(K.box(.07,.07,.02,0x565e5a,-6.4+i*1.16,y,.012));
  for(const [y,q,c] of [[2.62,.1,0x7a4632],[2.9,.07,0x5a6462]]){const p=K.cyl(q,q,14,c,0,y,.2,10);p.rotation.z=Math.PI/2;g.add(p)}for(let i=0;i<5;i++)g.add(K.box(.1,.6,.3,0x3a4040,-6+i*3,2.74,.14))}
 // glass tanks of red water down the left wall, lit from under, feeding a pipe
 const tanks=[];for(const z of [-3.1,-1.2,.7]){const g=K.group();g.position.set(-5.2,0,z);K.world(g);g.add(K.cyl(.56,.62,.4,0x3a4244,0,.2,0,20),K.cyl(.56,.56,.26,0x3a4244,0,2.1,0,20),K.cyl(.12,.12,.6,0x7a4632,0,2.5,0,10));const w=K.cyl(.44,.44,1.56,0xb01c20,0,1.18,0,22);w.material=K.BM(0xc02428,.85);w.material.transparent=true;w.castShadow=false;g.add(w);for(let k=0;k<4;k++)g.add(K.box(.06,1.6,.06,0x5a6466,Math.cos(k*1.571+.78)*.52,1.18,Math.sin(k*1.571+.78)*.52));tanks.push([w,g.position.z]);
  const gl=new T.Mesh(new T.CircleGeometry(1.1,24),K.BM(0xd03030,.12));gl.rotation.x=-Math.PI/2;gl.position.set(-4.7,.05,z);gl.material.depthWrite=false;gl.castShadow=false;K.world(gl)}
 // the cells: three barred openings in the far wall, one door wrenched off and lying in front
 for(let i=0;i<3;i++){const x=.2+i*1.9;K.world(K.box(1.4,2.1,.06,0x0a0c0e,x,1.05,-6.17),K.box(1.6,.14,.2,0x4a5452,x,2.16,-6.1));if(i!==1)for(let k=0;k<7;k++)K.world(K.cyl(.035,.035,2.1,0x7a8684,x-.6+k*.2,1.05,-6.05,7));K.world(K.box(.12,2.2,.2,0x4a5452,x-.76,1.1,-6.1),K.box(.12,2.2,.2,0x4a5452,x+.76,1.1,-6.1))}
 {const g=K.group();g.position.set(2.5,.1,-4.6);g.rotation.y=.5;K.world(g);for(let k=0;k<7;k++){const b=K.cyl(.035,.035,1.9,0x7a8684,-.6+k*.2,0,0,7);b.rotation.x=Math.PI/2+(k===3?.12:0);g.add(b)}g.add(K.box(1.36,.07,.08,0x5a6664,0,0,-.95),K.box(1.36,.07,.08,0x5a6664,0,0,.95),K.box(1.36,.07,.08,0x5a6664,0,0,0))}
 // empty suits of armour on their stands, one of them fallen to pieces
 const suit=(x,z,ry,c)=>{const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;K.world(g);const D=0x3c4448;g.add(K.cyl(.36,.4,.1,0x3a2c22,0,.05,0,14),K.cyl(.17,.21,.78,c,-.18,.5,0,12),K.cyl(.17,.21,.78,c,.18,.5,0,12),K.cyl(.36,.3,.34,D,0,.98,0,14),K.ell(.42,.42,.3,c,0,1.4,0,16),K.ell(.2,.17,.2,D,-.46,1.6,0,12),K.ell(.2,.17,.2,D,.46,1.6,0,12),K.cyl(.1,.12,.72,c,-.5,1.18,0,10),K.cyl(.1,.12,.72,c,.5,1.18,0,10),K.ell(.19,.25,.2,c,0,1.96,0,14),K.box(.28,.05,.06,0x0a0c0e,0,1.98,.18),K.cone(.05,.3,D,0,2.3,0,8))};
 suit(-2.7,-5.4,.15,0x7c868c);suit(-1.3,-5.4,-.1,0x6a5c50);suit(-5.3,2.8,1.5,0x7c868c);
 {const g=K.group();g.position.set(-3.7,0,-3.9);K.world(g);const c=0x72787e,a=K.ell(.4,.3,.42,c,0,.2,0,14),h=K.ell(.19,.2,.25,c,.7,.17,.3,12),l=K.cyl(.15,.19,.75,c,-.5,.16,.45,12),m=K.cyl(.1,.12,.7,c,.3,.1,.75,10);l.rotation.set(0,.5,1.571);m.rotation.set(1.571,0,.7);g.add(a,h,l,m)}
 // a bench of glassware, papers across the floor
 {const g=K.group();g.position.set(4.7,0,-4.9);K.world(g);g.add(K.box(2,.08,.8,0x5c4634,0,.86,0));for(const [x,z] of [[-.9,-.3],[.9,-.3],[-.9,.3],[.9,.3]])g.add(K.box(.08,.84,.08,0x4a382a,x,.42,z));for(const [x,q,h,c] of [[-.7,.12,.3,0xb02830],[-.35,.09,.42,0x7aa8a0],[.05,.14,.22,0xb02830],[.5,.08,.36,0xc8b070]])g.add(K.cyl(q*.5,q,h,c,x,.9+h/2,0,12))}
 {const c=[];for(let i=0;i<20;i++){const x=-4.5+r()*9,z=-5+r()*7;if(Math.abs(x)<1)continue;c.push([.2,.008,.28,i%4?0xd0ccb8:0xb8b49c,x,.05,z,r()*3])}K.scatter(c)}
 // enamel lamps on long flexes, swaying a little; the red water breathing
 {const g=K.group(),L=[];for(const [x,z] of [[-3.3,-2.2],[1.4,-4],[-3.6,3.4]]){const l=K.group();l.position.set(x,5,z);const s=K.cone(.4,.26,0x3c5a4c,0,-1.35,0,18),b=glowBox(K,.17,.14,.17,0xf4ffe0,0,-1.5,0,1);l.add(K.box(.035,1.3,.035,0x14181a,0,-.6,0),s,b);g.add(l);L.push(l);const p=new T.Mesh(new T.CircleGeometry(1.3,28),K.BM(0xe8ffe0,.07));p.rotation.x=-Math.PI/2;p.position.set(x,.047,z);p.material.depthWrite=false;p.castShadow=false;K.world(p)}
  K.ambient(g,t=>{L.forEach((l,i)=>{l.rotation.z=Math.sin(t*.8+i*2)*.05});for(const [w,q] of tanks)w.material.opacity=.8+.1*Math.sin(t*.9+q)})}
 K.fog(0x0c1012,34,80)};
if(S3.LOOK)Object.assign(S3.LOOK,{wasteland:{grade:{tint:[1.01,1.01,.97],sat:1.05,con:1.05,lift:[.02,.01,0]},cloud:.26},marinebase:{grade:{tint:[.97,.99,1.06],sat:1.04,con:1.05,lift:[.01,.02,.05]},cloud:0},lab5:{grade:{tint:[.98,1.02,.98],sat:.98,con:1.06,lift:[.02,.02,.02]},cloud:0}});
if(S3.LOOK3)Object.assign(S3.LOOK3,{marinebase:{moon:1}});
if(S3.ARENA_SND)Object.assign(S3.ARENA_SND,{wasteland:'sand open wind',marinebase:'stone open night',lab5:'stone hall drone'});

// ---------- moves ----------
// Deconstruction (Brotherhood: Scar grabs his target with his right hand, the tattoo lights and with a crackle of
// alchemy whatever he holds bursts apart): he closes in two strides, clamps his right hand on the enemy, the tattoo
// burns red, lightning crawls over the enemy, and its guard bursts into fragments
MV.scar_deconstruct=(K,me,foe)=>{me.flags.hold=K.now()+1.0;const o0=me.o,f=fwd(K,me);const a0=K.V();const sp=spotBy(K,me,foe,.62);K.flag(me,'touch',1.2);
 K.at(.05,()=>{a0.copy(me.pos);K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.pos.lerpVectors(a0,sp,ease(clamp01(e.t/.3)));me.vel.set(0,0,0);return e.t<.3})});
 swing(K,me,[[0,{lean:.3,crouch:.15,aR:.5,aRf:-.4,aL:-.6,aLf:-.8,twist:.3}],[.3,{lean:.3,crouch:.15,aR:.5,twist:.3}],[.42,{lean:.25,crouch:.1,aR:-1.6,aRz:-.1,aRf:-.15,aL:-.3,twist:-.3,look:.05}],[1.0,{aR:-1.6,aRf:-.15}],[1.2,{}]],{hold:.05,rate:26});
 const glow=[];K.at(.36,()=>{if(me.o!==o0)return;S3.reach(me,'aR',()=>{if(!foe.b||!foe.b.head)return null;foe.o.updateMatrixWorld(true);return foe.b.head.localToWorld(K.V(0,.12,.08))},.66)});K.at(.42,()=>{if(me.o!==o0)return;me.b.aR.traverse(m=>{if(m.isMesh&&m.material.color&&m.material.color.getHex()===TAT){glow.push([m,m.material]);m.material=K.BM(RED,1)}})});
 K.at(1.05,()=>{for(const [m,mt] of glow)m.material=mt});
 for(let i=0;i<8;i++)K.at(.45+i*.06,()=>{const c=K.chest(foe);const a=c.clone().add(K.V((Math.random()-.5)*.6,(Math.random()-.3)*.9,(Math.random()-.5)*.4)),b=c.clone().add(K.V((Math.random()-.5)*.6,(Math.random()-.3)*.9,(Math.random()-.5)*.4));const g=bolt(K,a,b,i%2?ALC:0xff5a4a,4,.04);K.add(g,(e)=>{g.visible=Math.sin(e.t*80)>-.2;return e.t<.12})});
 K.at(.6,()=>{K.impact(.14,2.2);K.knock(foe,1.0,.2);const c=K.chest(foe);for(let i=0;i<16;i++){const s=fxBox(K,.08+Math.random()*.06,.08,.04,i%3?0x9a948a:0xbfe4ff,.95);s.position.copy(c);const v=K.V((Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4);
   K.add(s,(e,dt)=>{v.y-=8*dt;s.position.addScaledVector(v,dt);s.rotation.x+=.3;s.rotation.z+=.2;s.material.opacity=.95*(1-e.t/.6);return e.t<.6})}K.ring(c,0xff5a4a,1.2,.25,.6)});
 K.lamp(RED,(e)=>e.t<1.2&&[K.chest(foe),e.t<.42?0:e.t<.9?.8:Math.max(0,.8-(e.t-.9)*2.6)],.45);return .6};
// Close Combat (Brotherhood: an Ishvalan warrior monk; he fights hand to hand, fast straight punches and heavy kicks
// even without his alchemy): he steps in with a left jab, a right cross, then a spinning back kick to the chest
MV.scar_strike=(K,me,foe)=>{me.flags.hold=K.now()+1.0;const o0=me.o;const a0=K.V();const sp=spotBy(K,me,foe,.95);
 K.at(.02,()=>{a0.copy(me.pos);K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.pos.lerpVectors(a0,sp,ease(clamp01(e.t/.2)));me.vel.set(0,0,0);return e.t<.2})});
 swing(K,me,[[0,{aL:-1.2,aLf:-1.4,aR:-1.0,aRf:-1.6,crouch:.15,lean:.1}],[.2,{aL:-1.2,aLf:-1.4,aR:-1.0,aRf:-1.6,crouch:.15}],[.28,{aL:-1.6,aLf:0,aLz:-.1,twist:-.4,lean:.25}],[.38,{aL:-1.2,aLf:-1.4,twist:0}],[.46,{aR:-1.6,aRf:0,aRz:-.1,twist:.5,lean:.3}],[.56,{aR:-1.0,aRf:-1.6,twist:0,lean:.1}],
  [.66,{twist:-1.6,lean:-.3,lR:-1.5,crouch:.05}],[.76,{twist:-2.6,lean:-.45,lR:-1.6}],[.95,{twist:0,lean:0,lR:0,aR:-.3,aRf:-.3,aL:-.3,aLf:-.3}],[1.1,{}]],{hold:.05,rate:34});
 K.at(.28,()=>{K.impact(.04,1);K.knock(foe,.15,0);spray(K,K.chest(foe),0xffffff,1)});K.at(.46,()=>{K.impact(.06,1.3);K.knock(foe,.25,0);spray(K,K.chest(foe),0xffffff,1)});
 K.at(.76,()=>{K.impact(.1,2);K.knock(foe,1.1,.25);K.ring(K.chest(foe),0xffffff,1.1,.25,.6)});return .76};
// Pursuit (Brotherhood: the hunter of State Alchemists, walking steadily after his target): Scar draws off his dark
// glasses, his red eyes catch the light, and he advances on the enemy with slow, heavy strides
MV.scar_pressure=(K,me,foe)=>{me.flags.hold=K.now()+1.4;const o0=me.o,f=fwd(K,me);
 K.at(0,()=>{if(me.b.glasses)me.b.glasses.visible=true});
 swing(K,me,[[0,{aR:-1.9,aRz:-.4,aRf:-1.6,look:-.1}],[.3,{aR:-2.1,aRz:-.3,aRf:-1.8,look:.05}],[.45,{aR:-.9,aRz:.2,aRf:-1.0,look:.05}],[.6,{aR:-.2,aRf:-.3,look:.05}],[1.4,{look:.05}],[1.5,{}]],{hold:.05,rate:18});
 K.at(.32,()=>{if(me.o!==o0||!me.b.glasses)return;me.b.glasses.visible=false;const g=K.group(K.box(.09,.06,.02,0x101014,-.065,0,0),K.box(.09,.06,.02,0x101014,.065,0,0),K.box(.05,.015,.02,0x101014,0,.01,0));g.position.copy(K.hand(me,'aR'));K.add(g,(e)=>{g.position.copy(K.hand(me,'aR'));return e.t<.25})});
 K.at(.4,()=>{for(const x of [-.065,.065]){const gl=K.glow(.05,RED,.9);gl.castShadow=false;K.add(gl,(e)=>{if(me.o!==o0)return false;me.b.head.updateMatrixWorld(true);gl.position.copy(me.b.head.localToWorld(K.V(x,.165,.17)));gl.scale.setScalar(1+Math.sin(e.t*8)*.2);gl.material.opacity=.9*(e.t>.8?Math.max(0,1-(e.t-.8)/.3):1);return e.t<1.1})}});
 const a0=K.V();K.at(.6,()=>{a0.copy(me.pos);const to=a0.clone().addScaledVector(f,.9);S3.tj.legsWalk(K,me,0,.7);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.7);me.pos.lerpVectors(a0,to,k);me.vel.set(0,0,0);
   if(Math.floor(e.t*3)!==Math.floor((e.t-.016)*3)){K.impact(.01,.4);K.flatRing(me.pos.clone().setY(.1),0x8a2a2a,.6,.25,.4)}return e.t<.7})});
 K.lamp(0x8a1a1a,(e)=>e.t<1.5&&[K.chest(me),e.t<.4?0:e.t<1.2?.5:Math.max(0,.5-(e.t-1.2)*2)],.8);return 0};
// Ground Destruction (Brotherhood: cornered, he slams his right hand into the ground and blows the street apart): he
// drops and drives his palm into the cobbles; cracks race through the street to the enemy and the ground beneath it
// erupts in flying stone
MV.scar_terrain=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);swing(K,me,[[0,{aR:-2.6,aRz:-.1,aRf:-.3,crouch:.1}],[.3,{aR:-2.7,aRf:-.3,crouch:.15,look:-.1}],[.42,{aR:-.7,aRz:-.1,aRf:-.1,crouch:.55,lean:.6,aL:-.3,aLz:.4,look:-.3}],[.95,{crouch:.55,lean:.6,aR:-.7,aRf:-.1}],[1.2,{}]],{hold:.05,rate:28});
 K.at(.42,()=>{const p=me.pos.clone().addScaledVector(f,.55).setY(.07);K.impact(.08,1.4);zap(K,p,.45,6,0xff5a4a);K.dust(p,6,.3,0x8a8a8c,.7);K.flatRing(p,0xff5a4a,.8,.25,.6);
  const b=foe.pos.clone().setY(.07);for(let j=0;j<3;j++){let q=p.clone();const n=7;for(let i=1;i<=n;i++){const t=b.clone().lerp(p,1-i/n).addScaledVector(K.V(f.z,0,-f.x),(j-1)*.3*Math.sin(i/n*Math.PI)+(Math.random()-.5)*.15);const c=fxBox(K,.05,.012,q.distanceTo(t)+.02,0x1a1a1e,.9);c.position.copy(q).lerp(t,.5);c.lookAt(t);const qq=q.clone();K.at(i*.03,()=>K.add(c,(e)=>{c.material.opacity=.9*(e.t>.9?Math.max(0,1-(e.t-.9)/.3):1);return e.t<1.2}));q=t}}});
 K.at(.66,()=>{const c=foe.pos.clone();K.impact(.14,2.4);K.knock(foe,.9,1.0);K.dust(c,14,.4,0x8a8a8c,1.2);K.scorch(c,.9,0x2a2a2e,.6,6);
  for(let i=0;i<16;i++){const s=K.box(.14+Math.random()*.14,.06,.12,[0x7a7a7e,0x6e6e74,0x84828a][i%3]);s.castShadow=false;s.position.copy(c).add(K.V((Math.random()-.5)*.7,.1,(Math.random()-.5)*.7));const v=K.V((Math.random()-.5)*3.5,3+Math.random()*3,(Math.random()-.5)*3.5);
   K.add(s,(e,dt)=>{v.y-=9.8*dt;s.position.addScaledVector(v,dt);s.rotation.x+=dt*6;s.rotation.y+=dt*4;return e.t<1.1&&s.position.y>-.1})}});return .66};

Object.assign(S3.meta,{scar_deconstruct:{d:.6,len:1.4},scar_strike:{d:.76,len:1.3},scar_pressure:{d:0,len:1.6},scar_terrain:{k:'big',d:.66,len:1.5}});
// win pose: he slides his dark glasses back on with his right hand, the left at his side, head lowered
S3.wins=S3.wins||{};S3.wins.scar=(K,me)=>{if(me.b.glasses)me.b.glasses.visible=true;K.pose(me,{aR:-2.0,aRz:-.35,aRf:-1.7,aL:-.1,look:-.15,lean:.03})};
})();
