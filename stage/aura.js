// Aura the Guillotine on the pixel stage (Frieren: Beyond Journey's End), Frieren's story rival, her headless
// soldiers and her ground: the fields outside Graf Granat, where her undying army marches on the town.
// Look (anime): a demon of the Seven Sages of Destruction; long pink hair in two thick braids, dark curled horns,
// violet eyes, a dark violet-black dress with gold trim and a short cape; she carries the Scale of Obedience, a
// silver balance with two hanging pans, held up by its top ring. Her soldiers are knights in dark grey plate with no
// heads: the people she has weighed and taken. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.nar||!S3.ed||!S3.fr)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {legs,spike,lerp,clamp01,ease}=S3.fx;const {swing,trail,spray,spotBy,fxBox,spawn,enterRun,bye,face}=S3.tj;const {shinobi,faceOn}=S3.nar;const {fwd}=S3.ed;
const SKIN=0xf6e0d4,PINK=0xf0a0c0,PINKD=0xd8809e,HORN=0x3a2a3a,DRESS=0x3a2448,DRESSD=0x24182e,GOLD=0xc8a040,SV=0xdfe4ec,ARM=0x5a5e68,ARMD=0x3e424a,SOUL=0xb070ff;
const REST={aR:0,aRz:0,aRf:0,aL:0,aLz:0,aLf:0,twist:0,lean:0,crouch:0,look:0,lL:0,lR:0};

// ---------- the Scale of Obedience ----------
// a silver balance: top ring, a post, the beam, two pans on three chains each. userData.arm tilts the beam;
// userData.pans are the pans (kept level).
function scale(K,s=1){const g=K.group(),arm=K.group();g.add(new K.T.Mesh(new K.T.TorusGeometry(.06,.018,4,10),K.M(SV)));g.children[0].position.y=.04;g.add(K.box(.035,.09,.035,SV,0,-.04,0),K.ball(.045,GOLD,0,-.1,0,1),K.cone(.03,.07,GOLD,0,-.16,0,6));g.children[3].rotation.x=Math.PI;
 arm.position.y=-.1;g.add(arm);arm.add(K.box(.8,.035,.035,SV,0,0,0));const pans=[];for(const x of [-1,1]){arm.add(K.ball(.03,GOLD,x*.4,0,0,1));const p=K.group();p.position.x=x*.4;for(let i=0;i<3;i++){const a=i/3*Math.PI*2,c=K.box(.012,.34,.012,SV,Math.cos(a)*.06,-.17,Math.sin(a)*.06);c.rotation.set(Math.sin(a)*.17,0,-Math.cos(a)*.17);p.add(c)}
  p.add(K.cyl(.13,.09,.035,SV,0,-.35,0,10));arm.add(p);pans.push(p)}g.userData.arm=arm;g.userData.pans=pans;g.scale.setScalar(s);return g}
const tilt=(sc,a)=>{sc.userData.arm.rotation.z=a;sc.userData.pans.forEach(p=>p.rotation.z=-a)};

// ---------- Aura ----------
F.aura={height:1.62,build:K=>{const {g,b}=shinobi(K,{top:DRESS,pants:DRESSD,sleeve:DRESS,cuff:DRESS,shoe:0x1c1418,skin:SKIN,hip:.72,legH:.68,neck:.64});
 b.body.add(K.box(.34,.48,.21,DRESS,0,.31,0),K.box(.36,.04,.225,GOLD,0,.1,0),K.box(.1,.3,.012,GOLD,0,.36,.112));
 {const sk=K.cyl(.19,.27,.26,DRESSD,0,-.01,0,10),hm=K.cyl(.275,.275,.025,GOLD,0,-.13,0,10);sk.scale.z=hm.scale.z=.72;b.body.add(sk,hm)}
 // short cape, high collar, a gold choker
 b.body.add(K.box(.44,.62,.035,DRESSD,0,.22,-.135));{const cl=K.cyl(.13,.16,.1,DRESSD,0,.63,0,10),ct=K.cyl(.165,.165,.02,GOLD,0,.58,0,10);cl.scale.z=ct.scale.z=.85;b.body.add(cl,ct)}
 faceOn(K,b,{skin:SKIN,eye:0x8a3ac0,brow:PINKD,mouth:0xb86a7a});
 // hair (anime: long pink hair, wispy bangs, two thick braids falling over the shoulders to the waist, the rest loose
 // down her back): a fitted cap, tapered strands for the bangs and back, the braids as plaited beads
 const {strand}=S3.fr;b.hair=K.group((()=>{const c=K.ball(.2,PINK,0,.31,-.005,1);c.scale.set(1,.5,.95);return c})(),(()=>{const c=K.ball(.19,PINK,0,.21,-.04,1);c.scale.set(1,.78,.86);return c})());
 // (no speckle, the owner 12-13: a stage pixel is ~3.4 cm, so every lock stays at least ~1.5 pixels wide to its tip, locks
 // side by side share one colour, and the braids are solid ropes: the old chain of small alternating-colour beads
 // broke into flickering pink and dark dots at fight size)
 for(const [x,y,l,dx] of [[-.12,.33,.13,-.03],[-.08,.345,.11,-.01],[-.035,.35,.1,.02],[.01,.35,.11,.03],[.055,.345,.1,.03],[.1,.335,.12,.02],[.13,.32,.14,.0]])b.hair.add(strand(K,PINK,[[x,y,.125],[x+dx*.5,y-l*.55,.15],[x+dx,y-l,.148]],.045,.028));
 {const back=K.ball(.21,PINK,0,-.1,-.17,1);back.scale.set(.95,2.1,.42);b.hair.add(back)}
 for(let i=0;i<5;i++){const x=-.12+i*.06;b.hair.add(strand(K,PINK,[[x,.3,-.15],[x*1.15,.05,-.19],[x*1.3,-.25,-.2],[x*1.35,-.5,-.17]],.055,.03))}
 for(const sd of [-1,1]){const P=[[sd*.15,.18,.02],[sd*.2,-.02,.1],[sd*.2,-.3,.13],[sd*.18,-.62,.12]];
  // the braid: one tapered rope, with the plaits as broad same-colour swells along it (shading alone shows them)
  b.hair.add(strand(K,PINK,P,.06,.045,8));
  for(let i=0;i<5;i++){const k=(i+.5)/5,seg=Math.min(2,Math.floor(k*3)),u=k*3-seg,A=P[seg],B=P[seg+1];const bd=K.ball(lerp(.068,.052,k),PINK,lerp(A[0],B[0],u),lerp(A[1],B[1],u),lerp(A[2],B[2],u),2);bd.scale.set(1,1.45,.95);b.hair.add(bd)}
  b.hair.add(K.box(.07,.05,.07,GOLD,sd*.18,-.66,.12));b.hair.add(strand(K,PINK,[[sd*.18,-.68,.12],[sd*.185,-.76,.13],[sd*.19,-.82,.13]],.045,.025))}
 // curled ram horns: tapered and curving up, back and round
 for(const sd of [-1,1]){b.head.add(strand(K,HORN,[[sd*.1,.33,.0],[sd*.15,.41,-.02],[sd*.22,.43,-.08],[sd*.265,.37,-.14],[sd*.255,.28,-.16],[sd*.21,.25,-.11]],.045,.014,8));b.head.add(strand(K,0x5a4458,[[sd*.15,.415,-.015],[sd*.2,.44,-.06]],.03,.02,6))}
 b.head.add(b.hair);
 // the scale, hanging from her left hand by its top ring
 // she carries the scale hanging from her fist by its top ring, so it always hangs straight down whatever her arm does
 const sc=scale(K,1);sc.position.set(0,-.42,.02);b.aLf.add(sc);b.scale=sc;
 // CLIP-1219 (the owner 12-19: "auras scale clips through herself"): the beam used to turn with her forearm, so when she lifted
 // it before her (or let it hang at her side) one pan swung through her chest or legs. The scale now hangs from her hand
 // upright with its beam always crosswise to the line from her body to her hand, so both pans stay out beside her.
 {const T=K.T,hp=new T.Vector3(),gp=new T.Vector3(),pq=new T.Quaternion(),wq=new T.Quaternion(),Y=new T.Vector3(0,1,0),own=sc.updateMatrixWorld.bind(sc);
  sc.updateMatrixWorld=function(force){const P=sc.parent;if(P){hp.copy(sc.position).applyMatrix4(P.matrixWorld);gp.setFromMatrixPosition(g.matrixWorld);const dx=hp.x-gp.x,dz=hp.z-gp.z;
    const yaw=dx*dx+dz*dz>.0025?Math.atan2(dx,dz):g.rotation.y+Math.PI/2;P.matrixWorld.decompose(hp,pq,gp);wq.setFromAxisAngle(Y,yaw);sc.quaternion.copy(pq.invert()).multiply(wq);sc.matrixWorldNeedsUpdate=true;force=true}
   return own(force)}}
 {const q=new K.T.Quaternion(),q2=new K.T.Quaternion(),up=sc.updateMatrixWorld.bind(sc);sc.updateMatrixWorld=function(f){if(this.parent){this.parent.getWorldQuaternion(q);g.getWorldQuaternion(q2);this.quaternion.copy(q.invert().multiply(q2))}up(f)}}g.userData.b=b;return g}};

// ---------- headless soldier ----------
// plate armour, a neck gorget with nothing above it, a long sword; the empty neck shows dark inside
F.headless={height:1.8,build:K=>{const {g,b}=shinobi(K,{top:ARM,pants:ARMD,sleeve:ARM,cuff:ARMD,shoe:ARMD,skin:ARMD,hip:.82,legH:.8,neck:.72});
 b.body.add(K.box(.44,.56,.28,ARM,0,.31,0),K.box(.46,.04,.3,ARMD,0,.06,0),K.box(.4,.22,.3,ARMD,0,-.05,0),K.box(.06,.5,.012,0x7a7e88,0,.33,.143));
 for(const a of [b.aL,b.aR])a.add(K.box(.2,.14,.22,0x7a7e88,0,-.02,0));
 b.head.visible=false;b.body.add(K.cyl(.12,.14,.08,ARMD,0,.64,0,8),K.cyl(.085,.085,.012,0x0c0a10,0,.685,0,8));
 b.body.add(K.box(.48,.7,.03,0x4a2a34,0,.12,-.16));
 const sw=K.group(K.box(.07,1.0,.025,0xc8ccd4,0,-.66,0),K.box(.26,.05,.07,ARMD,0,-.15,0),K.box(.05,.16,.05,0x2a2220,0,-.06,0));/* in the hand, pointing ahead (it used to start at the elbow and run down through the forearm) */sw.position.set(0,-.27,.02);sw.rotation.x=-1.1;b.aRf.add(sw);b.sword=sw;g.userData.b=b;return g}};

// ---------- the fields outside Graf Granat ----------
// a broad autumn meadow on the hill before the town: the walled town with its towers and red roofs behind, a dirt
// road, low stone walls, yellowing trees, fallen helmets and broken swords from the headless army's march, a pale sky
G.granat=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0xa8b8c4);K.sun(0xfff0d8,.8,[-4,7,-3]);K.hemi(0xc8d4e0,0x4a5a32,.7);
 const far=new T.Mesh(new T.PlaneGeometry(90,90),K.M(0x5a6a38));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);
 K.world(K.box(9,.6,13.6,0x5a4a3a,0,-.3,0));K.world(K.box(8.8,.04,13.4,0x66763a,0,.02,0));
 // grass patches in mixed greens and dry yellow, a worn dirt road down the middle
 {const c=[];for(let i=0;i<120;i++){const x=(r()-.5)*8.4,z=(r()-.5)*13;if(Math.abs(x)<.9)continue;c.push([.3+r()*.5,.03,.3+r()*.5,[0x5e6e34,0x6e7a3a,0x8a8240,0x56662e][Math.floor(r()*4)],x,.04+r()*.004,z])}K.scatter(c)}
 K.world(K.box(1.6,.03,13.4,0x86765a,0,.035,0));{const c=[];for(let i=0;i<40;i++)c.push([.1+r()*.12,.04,.08+r()*.1,[0x7a6a52,0x8a7a62][i%2],(r()-.5)*1.4,.05,(r()-.5)*13]);K.scatter(c)}
 // tufts
 {const c=[];for(let i=0;i<90;i++){const x=(r()-.5)*8.4,z=(r()-.5)*13;if(Math.abs(x)<1)continue;c.push([.05,.12+r()*.1,.05,[0x5a6a2a,0x8a8a3a,0xb0a04a][i%3],x,.1,z])}K.scatter(c)}
 // low stone field walls
 for(const [x,z,w,ry] of [[-3.4,-3.8,3.2,.1],[3.5,3.6,2.8,-.15],[-3.6,4.2,2.2,.3]]){const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;for(let i=0;i<Math.floor(w/.32);i++)for(let j=0;j<2;j++)g.add(K.box(.3,.18,.26,[0x8a8478,0x9a9488,0x7a766c][(i+j)%3],-w/2+i*.32+(j?.16:0),.1+j*.18,0));K.world(g)}
 // autumn trees: trunks with clumpy crowns in yellow and orange
 for(const [x,z,s] of [[-3.8,-1.2,1],[3.9,-2.4,1.15],[-3.9,2.0,.9],[3.8,1.0,.85],[-2.9,-6.2,1.1],[3.2,-6.0,1]]){K.world(K.cyl(.08*s,.11*s,1.2*s,0x5a3e2a,x,.6*s,z,6));
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;K.world(K.ball((.36+r()*.12)*s,[0xd8a02a,0xc8781e,0xe0b848,0xb86a1a][i%4],x+Math.cos(a)*.3*s,1.35*s+(i%2)*.18*s,z+Math.sin(a)*.3*s,1))}K.world(K.ball(.4*s,0xd89a2a,x,1.65*s,z,1))}
 // the remains of the march: dented helmets and broken swords stuck in the earth
 for(const [x,z,ry] of [[-2.2,-2.2,.4],[2.4,2.0,1.2],[-1.6,5.2,2],[2.1,-4.6,.9],[-2.6,3.0,2.6]]){K.world(K.box(.18,.14,.2,0x5a5e68,x,.1,z));const s=K.box(.05,.5,.02,0xa8acb4,x+.3,.25,z+.1);s.rotation.z=.25;s.rotation.y=ry;K.world(s);K.world(K.box(.18,.04,.05,0x3e424a,x+.36,.48,z+.1))}
 // Graf Granat behind: a curtain wall with towers and gates, red and slate roofs, the count's keep
 {const tw=(x,z,h)=>{K.world(K.cyl(.7,.75,h,0xc8bca8,x,h/2,z,10));K.world(K.cone(.85,1.1,0x9a3a2a,x,h+.55,z,10))};
  K.world(K.box(20,2.4,.8,0xbcb09c,0,1.2,-12));for(let i=0;i<26;i++)K.world(K.box(.4,.3,.82,0xbcb09c,-10+i*.8,2.55,-12));tw(-7,-11.6,3.6);tw(-2.4,-11.6,3.2);tw(2.4,-11.6,3.2);tw(7,-11.6,3.6);K.world(K.box(1.6,1.8,.1,0x4a3a2a,0,.9,-11.55));
  for(let i=0;i<10;i++){const x=-9+i*2+r()*.6,w=1.2+r()*.6,h=1.8+r()*1.4;K.world(K.box(w,h,1.2,[0xe0d6c4,0xd0c4ae][i%2],x,2.4+h/2-.6,-13.4));const rf=K.cone(w*.8,.9,[0xa83a2a,0x5a6a7a,0x9a4a2a][i%3],x,2.4+h-.15,-13.4,4);rf.rotation.y=Math.PI/4;K.world(rf)}
  K.world(K.box(2.2,5,2,0xd8ccb8,1,2.5,-15.5));K.world(K.cone(1.6,1.8,0x5a6a7a,1,5.9,-15.5,4))}
 // hills and a pale autumn sky
 for(let i=0;i<7;i++){const x=-24+i*8+r()*3;K.world(K.ball(5+r()*3,0x6a7a4a,x,-2,-20-r()*4,1))}
 for(const [y,c] of [[9,0xa8b8c8],[5,0xc4ced6],[2,0xd8dcd8]]){const p=new T.Mesh(new T.PlaneGeometry(90,y<3?2:4),K.BM(c));p.position.set(0,y,-24);K.world(p)}
 // wildflowers in the grass, hay bales, a wooden fence by the road, a broken cart
 {const c=[];for(let i=0;i<110;i++){const x=(r()-.5)*8.2,z=(r()-.5)*12.8;if(Math.abs(x)<1)continue;c.push([.05,.05,.05,[0xe8e0f0,0xf0d040,0xc8a0e0,0xf4f4f0,0xe07a4a][i%5],x,.13,z])}K.scatter(c)}
 for(const [x,z,ry] of [[-3.3,-.6,.3],[3.4,-4.6,1.1],[3.6,5.6,.5]]){const h=K.cyl(.32,.32,.5,0xd8b860,x,.31,z,10);h.rotation.z=Math.PI/2;h.rotation.y=ry;K.world(h);const h2=K.cyl(.325,.325,.04,0xb89848,x,.31,z,10);h2.rotation.z=Math.PI/2;h2.rotation.y=ry;K.world(h2)}
 for(let z=-6.2;z<6.4;z+=1.1){K.world(K.box(.07,.5,.07,0x6a4a2a,-2.3,.3,z));if(z<5.8){K.world(K.box(.04,.06,1.1,0x7a5a3a,-2.3,.42,z+.55));K.world(K.box(.04,.06,1.1,0x7a5a3a,-2.3,.24,z+.55))}}
 {const cg=K.group();cg.position.set(3.0,0,-1.6);cg.rotation.y=.6;cg.add(K.box(1.2,.08,.7,0x7a5a3a,0,.42,0),K.box(1.2,.24,.05,0x6a4a2a,0,.56,.33),K.box(1.2,.24,.05,0x6a4a2a,0,.56,-.33));
  const w=K.cyl(.28,.28,.06,0x5a3a22,.4,.28,.38,10);w.rotation.x=Math.PI/2;cg.add(w);const w2=K.cyl(.28,.28,.06,0x5a3a22,-.6,.12,-.2,10);w2.rotation.z=Math.PI/2.4;cg.add(w2);cg.rotation.z=.12;K.world(cg)}
 // banners on the town towers: red with a gold band
 for(const x of [-7,-2.4,2.4,7]){K.world(K.box(.04,1.0,.04,0x3a2a1a,x,4.6,-11.2));K.world(K.box(.5,.7,.03,0xa82a2a,x+.27,4.7,-11.2));K.world(K.box(.5,.08,.035,0xd8b040,x+.27,4.5,-11.2))}
 // Aura's undying army on the far side of the field: rank on rank of headless knights in dark plate, swords and
 // tattered capes, standing in silence (instanced, one draw call per part)
 {const pos=[];for(let row=0;row<3;row++)for(let i=0;i<12;i++){const x=-4.4+i*.8+(row%2)*.4+(r()-.5)*.2,z=-6.9-row*.8+(r()-.5)*.2;pos.push([x,z,(r()-.5)*.3])}
  const parts=[[.4,.55,.26,ARM,0,1.25,0],[.42,.2,.28,ARMD,0,.92,0],[.13,.75,.15,ARMD,-.1,.42,0],[.13,.75,.15,ARMD,.1,.42,0],[.13,.5,.14,ARM,-.27,1.22,0],[.13,.5,.14,ARM,.27,1.22,0],[.22,.06,.2,ARMD,0,1.56,0],[.44,.75,.03,0x4a2a34,0,1.05,-.15],[.06,1.0,.025,0xa8acb4,.3,1.05,.2],[.2,.05,.06,ARMD,.3,.58,.2]];
  const o=new K.T.Object3D();for(const [w,h,d,c,px,py,pz] of parts){const m=new K.T.InstancedMesh(new K.T.BoxGeometry(w,h,d),K.M(c),pos.length);m.castShadow=true;m.receiveShadow=true;
   pos.forEach(([x,z,ry],i)=>{o.position.set(x,0,z);o.rotation.set(0,ry,0);o.updateMatrix();const lm=new K.T.Matrix4().makeTranslation(px,py,pz);m.setMatrixAt(i,o.matrix.clone().multiply(lm))});K.world(m)}}
 // beyond the field's edge: a line of autumn woods and rolling farmland down the slope
 for(let i=0;i<14;i++){const x=-5.6-r()*2.6,z=-6.5+i*1.0+(r()-.5)*.5,sz=.8+r()*.5;K.world(K.cyl(.08*sz,.11*sz,1.2*sz,0x5a3e2a,x,-.3+.6*sz,z,6));for(let j=0;j<3;j++)K.world(K.ball((.38+r()*.15)*sz,[0xd8a02a,0xc8781e,0xb86a1a,0x8a8a3a][(i+j)%4],x+(r()-.5)*.4,-.3+(1.3+j*.18)*sz,z+(r()-.5)*.4,1))}
 for(let i=0;i<6;i++)K.world(K.box(2.4,.03,1.6,[0xa89a4a,0x7a8a3a,0xb8a050][i%3],-10+(i%2)*2.6,-.28,-5+i*2));
 // a low mist creeping round the army's feet
 const mist=K.group();{for(let i=0;i<8;i++){const m=S3.kit.mesh(new S3.kit.T.SphereGeometry(1,32,20),S3.kit.bubble(0xd8dce4,.16));m.material.depthWrite=false;m.castShadow=false;m.scale.set(1.6,.3,.9);m.position.set(-4+i*1.2,.25,-7.6+(r()-.5));mist.add(m)}
  K.ambient(mist,(t)=>{mist.children.forEach((m,i)=>{m.position.x=((-4+i*1.2+t*.15)%10+10)%10-5;m.material.opacity=.13+Math.sin(t*.7+i)*.04})})}
 // ambient: grass and leaves drifting on the wind, clouds sliding by
 {const lv=K.group();const L=[];for(let i=0;i<24;i++){const m=new T.Mesh(new T.BoxGeometry(.06,.012,.05),K.BM([0xd8a02a,0xc8781e,0xe0b848][i%3],.95));m.castShadow=false;lv.add(m);L.push([m,r()*20,r()*6,r()])}
  K.ambient(lv,(t)=>{for(const [m,o,y,q] of L){const k=((t*.12+q)%1);m.position.set(-6+k*12,.2+y*.4+Math.sin(t*2+o)*.3-k*.6,-6+o*.6);m.rotation.set(t*3+o,t*2,0)}})}
 {const cl=K.group();for(let i=0;i<5;i++){const c=K.group();for(let j=0;j<4;j++)c.add(K.ball(1+r()*.6,0xf4f4f2,j*1.2,r()*.4,0,1));c.position.set(-20+i*9,9+r()*2,-21);cl.add(c)}K.ambient(cl,(t)=>{cl.children.forEach((c,i)=>{c.position.x=((-20+i*9+t*.4)%45+45)%45-22})})}};

// ---------- moves ----------
const soulOf=(K,f)=>K.chest(f).add(K.V(0,.1,0));
// Scale of Obedience (anime: Aura lifts the scale; a soul of light leaves each side and the pans weigh their mana;
// whoever has less becomes her puppet): she raises the scale before her; a violet flame of mana drifts out of her
// chest and one out of the enemy's into the pans; the beam teeters, and the enemy stiffens and drags, Slowed
MV.aura_scale=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);swing(K,me,[[0,{aL:-1.6,aLz:.2,aLf:-.6,look:.1}],[.3,{aL:-2.0,aLz:.1,aLf:-.4,aR:-.5,aRz:-.3,look:.15}],[1.4,{aL:-2.0,aLf:-.4,aR:-.5}],[1.6,REST]],{hold:.05,rate:16});
 const sc=me.b.scale;K.at(.35,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;sc.scale.setScalar(1+Math.min(1,e.t/.3)*.6-(e.t>1.0?Math.min(1,(e.t-1.0)/.25)*.6:0));tilt(sc,e.t<1.0?Math.sin(e.t*7)*.25*(1-e.t):0);return e.t<1.3}));
 const soul=(from,toPan,col)=>{const s=K.glow(.15,col,.9);s.castShadow=false;s.position.copy(from());const a=from();K.add(s,(e)=>{if(me.o!==o0)return false;sc.updateMatrixWorld(true);const b=sc.userData.pans[toPan].localToWorld(K.V(0,-.3,0));const k=ease(clamp01(e.t/.45));s.position.lerpVectors(a,b,k);s.position.y+=Math.sin(k*Math.PI)*.4;s.scale.setScalar(1+Math.sin(e.t*12)*.15);s.material.opacity=.9*(e.t>.9?Math.max(0,1-(e.t-.9)/.2):1);return e.t<1.1});return s};
 K.at(.45,()=>{if(me.o!==o0)return;soul(()=>soulOf(K,me),0,SOUL);soul(()=>soulOf(K,foe),1,0xdff0ff)});
 K.at(1.0,()=>{K.impact(.05,1);K.pose(foe,{crouch:.25,lean:.2,look:-.25,aR:.1,aL:.1},.9);K.add(K.group(),(e)=>{foe.vel.set(0,0,0);return e.t<.9});
  for(let i=0;i<3;i++){const r=new K.T.Mesh(new K.T.TorusGeometry(.45,.025,4,24),K.BM(SOUL,.8));r.rotation.x=Math.PI/2;r.castShadow=false;r.position.copy(foe.pos).setY(1.4);K.add(r,(e)=>{r.position.copy(foe.pos).setY(1.6-e.t*1.6-i*.1);r.material.opacity=.8*(1-e.t/.7);return e.t<.7})}});
 K.lamp(SOUL,(e)=>e.t<1.7&&[K.chest(me).lerp(K.chest(foe),.5),e.t<.4?0:e.t<1.3?.6:Math.max(0,.6-(e.t-1.3)*2)],.8);return 1.0};
// Scale of Obedience, weighing (anime: the scale comes down on the side with more mana; the loser's body is no longer
// their own, and Aura commands them, even to cut off their own head): the scale grows great between them; both souls
// settle in the pans and the beam crashes down on Aura's side; the enemy is wrenched to its knees and a violet chain of
// light ties its neck to the pan
MV.aura_weigh=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);swing(K,me,[[0,{aL:-1.6,aLz:.2,aLf:-.6,look:.1}],[.3,{aL:-2.4,aLz:.55,aLf:-.2,aR:-.7,aRz:-.5,look:.2,lean:-.1}],[1.6,{aL:-2.4,aLz:.55,aLf:-.2,aR:-.7,aRz:-.5,look:.2}],[1.85,REST]],{hold:.05,rate:16});
 const mid=me.pos.clone().lerp(foe.pos,.5).add(K.V(0,3.0,0)),big=scale(K,3.2);big.position.copy(mid);{const r=K.V(f.z,0,-f.x);big.rotation.y=Math.atan2(f.x,f.z)+Math.PI/2}
 let side=0;K.at(.2,()=>{big.updateMatrixWorld(true);side=big.userData.pans[0].getWorldPosition(K.V()).distanceTo(me.pos)<big.userData.pans[1].getWorldPosition(K.V()).distanceTo(me.pos)?0:1;
  big.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.transparent=true}});
  K.add(big,(e)=>{const s=e.t<.25?ease(e.t/.25):1;big.scale.setScalar(3.2*s);const tp=e.t<.75?Math.sin(e.t*9)*.12:lerp(0,.6,ease(clamp01((e.t-.75)/.18)));tilt(big,side===0?tp:-tp);const o=e.t>1.35?Math.max(0,1-(e.t-1.35)/.3):1;big.traverse(m=>{if(m.isMesh)m.material.opacity=o});return e.t<1.65})});
 const pans=()=>{big.updateMatrixWorld(true);return [big.userData.pans[side].localToWorld(K.V(0,-.3,0)),big.userData.pans[1-side].localToWorld(K.V(0,-.3,0))]};
 for(const [who,ix,col,r] of [[me,0,SOUL,.2],[foe,1,0xdff0ff,.12]])K.at(.4,()=>{const s=K.glow(r,col,.9);s.castShadow=false;const a=soulOf(K,who);s.position.copy(a);K.add(s,(e)=>{const k=ease(clamp01(e.t/.4));s.position.lerpVectors(a,pans()[ix],k);s.material.opacity=.9*(e.t>1.1?Math.max(0,1-(e.t-1.1)/.3):1);return e.t<1.4})});
 K.at(1.0,()=>{K.impact(.14,2.4);K.knock(foe,.2,-.4);K.pose(foe,{crouch:.75,lean:.55,look:-.5,aR:.2,aL:.2},.9);K.add(K.group(),(e)=>{foe.vel.set(0,0,0);return e.t<.9});K.flatRing(foe.pos.clone().setY(.1),SOUL,1.3,.3,.6);
  const pts=()=>{const a=pans()[1],b=K.head(foe);const q=[];for(let i=0;i<=12;i++){const k=i/12,p=a.clone().lerp(b,k);p.y-=Math.sin(k*Math.PI)*.25;q.push(p)}return q};const ch=K.group();const L=[];for(let i=0;i<12;i++){const l=K.box(.05,.05,.12,SOUL);l.material=K.BM(SOUL,.9);l.castShadow=false;ch.add(l);L.push(l)}
  {const q=pts();L.forEach((l,i)=>{l.position.copy(q[i]).lerp(q[i+1],.5)})}
  K.add(ch,(e)=>{const q=pts();L.forEach((l,i)=>{l.position.copy(q[i]).lerp(q[i+1],.5);l.lookAt(q[i+1]);l.rotation.z=i%2?Math.PI/2:0;l.material.opacity=.9*(e.t>.55?Math.max(0,1-(e.t-.55)/.2):1)});return e.t<.75})});
 K.lamp(SOUL,(e)=>e.t<1.9&&[mid.clone().setY(1.6),e.t<.3?0:e.t<1.4?.9:Math.max(0,.9-(e.t-1.4)*2)],1.2);return 1.0};
// Headless Soldier (anime: Aura's army are the warriors she has weighed, marching with their heads gone; they fight on
// in silence): one headless knight marches up from Aura's side, raises its long sword two-handed and cuts down at the
// enemy, then turns and marches back
MV.aura_soldier=(K,me,foe)=>{const f=fwd(K,me),ent=me.pos.clone().add(K.V(1.2,0,0)).addScaledVector(f,-1.8),hit=spotBy(K,me,foe,1.1,.2);const n=spawn(K,'headless',ent,K.toward(me));n.rate=16;enterRun(K,n,ent,hit,0,.5);
 K.at(.52,()=>{face(n,foe.pos);n.rate=20;n.pose={aR:-2.9,aRz:-.15,aRf:-.4,aL:-2.7,aLz:.3,aLf:-.6,lean:-.15}});
 K.at(.72,()=>{n.rate=40;n.pose={aR:-.9,aRz:-.05,aRf:-.1,aL:-.8,aLz:.2,aLf:-.3,lean:.35,crouch:.2}});trail(K,{o:n.o,b:n.b,pos:n.o.position,pose:n.pose},.72,.82,{kind:'calm',r:.07,at:.95});
 K.at(.8,()=>{K.impact(.08,1.6);K.knock(foe,.6,.1);spray(K,K.chest(foe),0xffffff,1);K.ring(K.chest(foe),0xc0c8d0,1,.2,.6)});
 K.at(1.05,()=>{n.rate=14;n.pose=Object.assign({},REST)});bye(K,n,hit,ent,1.15,.55);return .8};
// Guillotine Strike (card frame: a headless knight in dark plate swings its sword at Frieren): a bigger, darker
// headless knight with a huge blade rises out of the ground in front of the enemy, lifts the blade high and brings it
// straight down like a guillotine; the ground splits under the blow
MV.aura_guillotine=(K,me,foe)=>{const f=fwd(K,me),at=foe.pos.clone().addScaledVector(f,-1.05).setY(0);const n=spawn(K,'headless',at.clone(),K.toward(me));n.o.scale.multiplyScalar(1.35);n.rate=14;
 n.b.sword.scale.set(1.8,1.6,1.4);n.o.position.y=-2.6;face(n,foe.pos);K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.position.y=e.t<.4?-2.6+ease(e.t/.4)*2.6:0;if(e.t<.4&&Math.random()<.5)K.dust(at,1,.3,0x7a6a52,.6);return e.t<.4});
 K.at(.3,()=>{n.rate=18;n.pose={aR:-3.1,aRz:-.05,aRf:-.3,aL:-3.0,aLz:.1,aLf:-.4,lean:-.25}});
 K.at(.9,()=>{n.rate=46;n.pose={aR:-.6,aRz:0,aRf:0,aL:-.6,aLz:.1,aLf:-.1,lean:.5,crouch:.3}});trail(K,{o:n.o,b:n.b,pos:n.o.position,pose:n.pose},.9,1.0,{kind:'calm',r:.12,at:.95});
 K.at(.98,()=>{K.impact(.16,2.6);K.knock(foe,.9,.2);K.ring(K.chest(foe),0xe0e4ec,1.3,.25,.6);K.dust(foe.pos,12,.35,0x7a6a52,1.1);spray(K,K.chest(foe),0xffffff,1);
  const c=foe.pos.clone().setY(.07),cr=fxBox(K,.08,.012,1.6,0x1a1410,.9);cr.position.copy(c);cr.lookAt(c.clone().add(f));K.add(cr,(e)=>{cr.material.opacity=.9*(e.t>.8?Math.max(0,1-(e.t-.8)/.3):1);return e.t<1.1})});
 K.at(1.3,()=>{n.rate=12;n.pose=Object.assign({},REST)});
 K.at(1.4,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.position.y=-ease(clamp01(e.t/.4))*2.8;if(e.t>=.4){n.o.parent.remove(n.o);return false}return true}));return .98};
// Undying Army (anime: Aura's headless soldiers rise again however often they are cut down, rank on rank of them
// round her): violet light runs over the ground and three headless knights claw up out of the earth behind Aura,
// drawing their swords; her wounds close in violet light and the soldiers raise their blades together
MV.aura_rally=(K,me)=>{const o0=me.o,f=fwd(K,me);swing(K,me,[[0,{aR:-1.8,aRz:-.6,aRf:-.3,look:.15}],[1.4,{aR:-1.8,aRz:-.6,aRf:-.3,look:.15}],[1.6,REST]],{hold:.05,rate:16});
 K.at(.1,()=>K.flatRing(me.pos.clone().setY(.1),SOUL,2.2,.4,.6));
 const R=K.V(f.z,0,-f.x),sp=[[-1.3,-.6],[0,-1.1],[1.3,-.6]];const ns=[];sp.forEach(([s,b],i)=>K.at(.2+i*.12,()=>{const p=me.pos.clone().addScaledVector(R,s).addScaledVector(f,b).setY(0);const n=spawn(K,'headless',p.clone(),K.toward(me));n.o.rotation.y=Math.atan2(f.x,f.z);n.o.position.y=-2.2;n.rate=14;ns.push(n);
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.position.y=e.t<.45?-2.2+ease(e.t/.45)*2.2:e.t>1.35?-ease(clamp01((e.t-1.35)/.35))*2.4:0;if(e.t<.45&&Math.random()<.4)K.dust(p,1,.25,0x6a5a42,.6);if(e.t>=1.7){n.o.parent.remove(n.o);return false}return true});
  K.at(.55,()=>{n.pose={aR:-2.9,aRz:-.1,aRf:-.2,aL:-.4,aLz:.3}});K.at(1.2,()=>{n.pose=Object.assign({},REST)})}));
 K.at(.9,()=>{if(me.o!==o0)return;K.aura(me,.8,1.0,SOUL,0xe8d0ff);for(let i=0;i<12;i++)K.at(i*.05,()=>{const s=fxBox(K,.05,.05,.05,SOUL,.9);s.position.copy(K.chest(me)).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.6,(Math.random()-.5)*.4));K.add(s,(e)=>{s.position.y+=.012;s.material.opacity=.9*(1-e.t/.5);return e.t<.5})})});
 K.lamp(SOUL,(e)=>e.t<1.9&&[me.pos.clone().add(K.V(0,1,0)),e.t<.2?0:e.t<1.4?.5:Math.max(0,.5-(e.t-1.4)*1.6)],1);return 0};

Object.assign(S3.meta,{aura_scale:{d:1.0,len:1.7},aura_weigh:{k:'big',d:1.0,len:1.9},aura_soldier:{d:.8,len:1.7},aura_guillotine:{k:'big',d:.98,len:1.8},aura_rally:{d:0,len:1.9}});
// win pose: Aura holds the scale high in her left hand, her right hand at her mouth in a smug laugh
S3.wins=S3.wins||{};S3.wins.aura=(K,me)=>{K.pose(me,{aL:-2.7,aLz:.1,aLf:-.2,aR:-.9,aRz:-.45,aRf:-1.7,look:.15,lean:-.08})};
S3.au={scale,tilt};
})();
