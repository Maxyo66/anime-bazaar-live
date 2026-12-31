// Ryuko Matoi on the pixel stage (Kill la Kill): the Scissor Blade, Senketsu and his forms, the Mankanshoku family,
// Satsuki and Nudist Beach, one staged move per card, each checked against its card's anime frame.
// Look (anime): messy black hair to the jaw with one red streak in her left bangs, blue eyes; Senketsu as a sailor
// uniform - a dark navy cropped sailor top with a red-striped collar and a red neckerchief, Senketsu's yellow eye on
// her left shoulder, a black pleated skirt, a red Seki Tekko glove with a pin on her left hand. Kamui Senketsu: a navy
// band over the chest with red lines, the eye and the collar points high on the shoulders, red braces down to a short
// skirt, black thigh boots. The Scissor Blade: one red half of a giant pair of scissors, the red finger loop as its
// handle. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.dn||!S3.sai||!S3.tj||!S3.fr||!S3.dk||!S3.lev||!S3.jw||!S3.ovl||!S3.ed||!S3.ich)return;const F=S3.figs,MV=S3.moves;
const {clamp01,ease,kiBall,lerp}=S3.fx;const {swing,spray,spawn,bye,face,fxBox}=S3.tj;const {fwd,zap}=S3.ed;const {strand,beam}=S3.fr;
const {streaks,punchKeys,REST,windCone}=S3.dk;const {enter}=S3.lev;const {after,moveTo,sparkle,healGlow,person,cap,puff}=S3.sai;const {glowBox,slash}=S3.jw;const {mist}=S3.ovl;const {smear}=S3.ich;
const {stride,runTo,grind}=S3.dn;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const beside=(K,me,foe,d)=>S3.dn.beside(K,me,foe,d);
const sideOf=(K,me)=>{const f=fwd(K,me);return K.V(f.z,0,-f.x)};
const SK=0xf8e0d0,SK2=0xe8c4b0,HB=0x16161e,HB2=0x262838,RS=0xd8283a,NV=0x1e2032,NV2=0x2a2e48,RED=0xd8283a,RED2=0xa81c2a,YEL=0xf2c43a,BLK=0x141418,WHITE=0xffffff,
 BLD=0xc8101e,BLD2=0x8a0a14,LF=0x3cff6a,JW=0xf4f4f8,JB=0x3a7ae8,GOLD=0xf0c040;
const hold=(K,me,d)=>{me.flags.hold=Math.max(me.flags.hold||0,K.now()+d)};
const leave=(K,n,me,t0,d=.7)=>{K.at(t0,()=>{if(!n.o.parent)return;n.pose={...REST};const a=n.o.position.clone().setY(0),b=a.clone().add(a.clone().sub(me.pos).setY(0).normalize().multiplyScalar(3.2));bye(K,n,a,b,0,d)})};
const own=(K,c,op=1)=>{const m=new K.T.MeshToonMaterial({color:c,gradientMap:S3._st().grad,transparent:true,opacity:op});return m};

// ---------- the Scissor Blade ----------
// the grip sits in the fist; the red finger loop rides behind the fist as a hand guard; the blade runs down -y with its
// cutting edge along +z: a broad red flat with a dark spine, a pale edge bevel, the pivot hole near the base and a long
// clipped point - one half of a pair of scissors
function scissor(K,o={}){const col=o.col||RED,col2=o.col2||RED2,edge=o.edge||0xf4b0b8,L=o.len||1.05,W=o.w||.16;const g=K.group();g.position.y=-.36;
 g.add(K.box(.06,.2,.06,BLK,0,.04,0));const loop=new K.T.Mesh(new K.T.TorusGeometry(.1,.028,5,14),K.M(col));loop.position.set(0,.2,-.03);loop.rotation.y=Math.PI/2;loop.scale.set(1,1.25,1);g.add(loop);
 const bl=K.group();bl.position.y=-.08;g.add(bl);
 bl.add(K.box(.05,.12,W*1.1,col2,0,-.02,0),K.cyl(.035,.035,.065,0x2a2a30,0,-.04,0,8).rotateZ(Math.PI/2));
 bl.add(K.box(.032,L,W*.6,col,0,-L/2-.06,-W*.12),K.box(.034,L-.04,W*.3,col2,0,-L/2-.05,-W*.38),K.box(.036,L-.08,.05,edge,0,-L/2-.04,W*.26));
 {const t=K.box(.031,.26,W*.6,col,0,-L-.13,-W*.02);t.rotation.x=-.5;bl.add(t);const t2=K.box(.033,.2,.045,edge,0,-L-.12,W*.14);t2.rotation.x=-.25;bl.add(t2)}
 g.userData={blade:bl,len:L+.2,hilt:.3,hiltR:.12};return g}
// pose stance per form: the blade held low and forward in her right hand, the gloved left hand loose
// the grip: blade direction from vertical = aR+aRf+sw (0 down, -pi/2 forward, -pi up), and a real wrist keeps sw within
// about -1.6..-.1 (the blade leaves the fist forward of the forearm, never hanging back along it like a cane)
const STANCE={ryuko:{aR:-.35,aRz:.14,aRf:-.5,aL:-.1,aLz:-.12,aLf:-.3,sw:-.6},ryuko_kamui:{aR:-.45,aRz:.18,aRf:-.45,aL:-.15,aLz:-.18,aLf:-.4,sw:-.5,crouch:.04}};
function ryIdle(f,t,dt){const b=f.b,p=f.pose;if(!b.grip)return;const tg=STANCE[f.fig]||STANCE.ryuko;const k=1-Math.exp(-(f.prate||12)*dt);b.grip.rotation.x+=((p.sw??tg.sw)-b.grip.rotation.x)*k;b.grip.rotation.z+=((p.swz??0)-b.grip.rotation.z)*k;b.grip.rotation.y-=b.grip.rotation.y*k;
 if(b.eyeP)b.eyeP.scale.y=(t%4.2)<.12?.2:1;
 const fr=p.aR==null&&p.aRf==null&&p.aL==null&&p.aLf==null;if(!fr)return;
 for(const a of ['aR','aL']){b[a].rotation.x+=(tg[a]-b[a].rotation.x)*k;b[a].rotation.z+=(tg[a+'z']-b[a].rotation.z)*k;b[a+'f'].rotation.x+=(tg[a+'f']-b[a+'f'].rotation.x)*k}}
const tipOf=(K,me,at=1)=>{me.o.updateMatrixWorld(true);const bl=me.b.blade;return bl?bl.localToWorld(K.V(0,-(me.b.bladeLen||1)*at,0)):K.hand(me,'aR')};

// ---------- Ryuko ----------
function ryHair(K,b){const H=K.group(cap(K,HB,1.05,.27));
 // messy bangs falling over the brow in points, the red streak on her left (model -x)
 for(let i=0;i<9;i++){const x=-.14+i*.035,red=i<2;H.add(strand(K,red?RS:(i%2?HB:HB2),[[x,.34,.1],[x*1.3,.26,.16],[x*1.4+(i%2?.02:-.02),.16,.155]],.045,.02))}
 for(const sd of [-1,1])H.add(strand(K,sd<0?RS:HB,[[sd*.14,.28,.07],[sd*.17,.12,.09],[sd*.16,-.02,.07]],.05,.025),strand(K,HB2,[[sd*.15,.27,-.02],[sd*.19,.1,-.03],[sd*.2,-.04,-.02]],.055,.025));
 // the back: jagged locks out to the jaw, flicking outward at the ends
 for(let i=0;i<10;i++){const a=-1.6+i/9*3.2;H.add(strand(K,i%2?HB:HB2,[[Math.sin(a)*.15,.32,-Math.cos(a)*.1],[Math.sin(a)*.19,.16,-Math.cos(a)*.16],[Math.sin(a)*.25,.0,-Math.cos(a)*.17]],.06,.02))}
 for(let i=0;i<5;i++){const x=-.1+i*.05;H.add(strand(K,HB,[[x,.4,-.02],[x*1.5,.45,-.1],[x*2,.4,-.2]],.05,.02))}
 b.hair=H;b.head.add(H)}
function ryBody(K,o){const {g,b}=person(K,{top:o.top,pants:o.leg||SK,sleeve:o.sleeve||o.top,cuff:o.cuff||o.sleeve||o.top,hand:SK,skin:SK,shoe:o.shoe||0x2a2228,hip:.77,legH:.72,neck:.62,eye:0x3a5ac8,eh:.045,brow:HB,browTilt:.16,mouth:0xb86a6a,mw:.05,bw:.34});
 // the skirt: pleats round the hips, a red stripe at the hem
 const sk=K.group();sk.position.y=.08;b.body.add(sk);for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const p=K.box(.12,.22,.03,o.skirt||BLK,Math.sin(a)*.17,-.1,Math.cos(a)*.13);p.rotation.y=a;p.rotation.x=.14*Math.cos(a);sk.add(p);
  const s=K.box(.122,.025,.032,o.skirtLine||RED,Math.sin(a)*.172,-.2,Math.cos(a)*.132);s.rotation.y=a;s.rotation.x=.14*Math.cos(a);sk.add(s)}b.skirt=sk;
 // the red Seki Tekko glove on the left hand, its pin a silver ring at the wrist
 b.aLf.add(K.box(.13,.12,.14,RED,0,-.33,0));b.pin=K.group(K.box(.04,.04,.03,0xd8dce4,0,0,0),new K.T.Mesh(new K.T.TorusGeometry(.03,.01,4,10),K.M(0xd8dce4)));b.pin.position.set(0,-.28,.08);b.aLf.add(b.pin);
 ryHair(K,b);b.grip=scissor(K);b.aRf.add(b.grip);b.blade=b.grip.userData.blade;b.bladeLen=b.grip.userData.len;b.grip.rotation.x=-.6;return {g,b}}
// Senketsu's eye: yellow with a red ring and a dark slit, blinking now and then (idle)
function senEye(K,b,parent,x,y,z,s=1){const e=K.group();e.position.set(x,y,z);e.scale.setScalar(s);parent.add(e);e.add(K.box(.09,.06,.012,YEL,0,0,0),K.box(.05,.05,.014,RED,0,0,.002),K.box(.014,.04,.016,BLK,0,0,.004));b.eyeP=e;return e}
function rgSculpt(K,parent,color,x,y,z,rx,ry,rz){
 const m=new K.T.Mesh(new K.T.SphereGeometry(1,14,9),K.M(color));m.position.set(x,y,z);m.scale.set(rx,ry,rz);parent.add(m);return m;
}
function rgPleats(K){
 const g=new K.T.BufferGeometry(),P=[],I=[],N=32;
 for(const [y,x,z,depth] of [[-.226,.224,.164,.020],[-.184,.213,.158,.019],[-.062,.188,.142,.015],[.046,.165,.128,.005],[.078,.144,.111,0]])for(let j=0;j<N;j++){
  const a=j/N*2*Math.PI,b=j%4===0?-1:j%4===2?1:0;P.push(Math.cos(a)*(x+b*depth),y,Math.sin(a)*(z+b*depth));
 }
 for(let v=0;v<4;v++)for(let j=0;j<N;j++){const a=v*N+j,b=v*N+(j+1)%N;I.push(a,a+N,b,b,a+N,b+N);}
 g.setAttribute('position',new K.T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
 g.addGroup(0,N*6,1);g.addGroup(N*6,N*18,0);return new K.T.Mesh(g,[K.M(0x242a3c),K.M(0x653345)]);
}
F.ryuko={height:1.66,idle:ryIdle,build:K=>{
 const {g,b}=ryBody(K,{top:NV,sleeve:NV,cuff:RED});
 b.skirt.visible=false;const skirt=rgPleats(K);ryFormBake(K,skirt);b.body.add(skirt);
 // Broad stitched sailor collar, swept neckerchief and a readable living eye.
 b.body.add(K.box(.3,.08,.012,SK,0,.1,.116),K.box(.3,.08,.012,SK,0,.1,-.116),
  K.box(.375,.22,.023,0x30374d,0,.438,-.124),K.box(.382,.035,.016,0x9a2c43,0,.343,-.139));
 for(const s of [-1,1]){
  const c=K.box(.076,.237,.023,0x313a52,s*.077,.435,.124);c.rotation.z=s*.43;b.body.add(c);
  const seam=K.box(.022,.221,.016,0x85364b,s*.103,.447,.138);seam.rotation.z=s*.43;b.body.add(seam);
 }
 rgSculpt(K,b.body,0x9f283b,0,.359,.145,.054,.042,.030);
 for(const [x,y,len,z,ang,col] of [[-.024,.277,.142,.154,.31,0xb63546],[.032,.286,.120,.149,-.33,0x8d293c]]){
  const p=K.box(.050,len,.025,col,x,y,z);p.rotation.z=ang;b.body.add(p);
 }
 senEye(K,b,b.body,-.126,.477,.141,.74);
 // Replace dense strands with broad angular locks. Only base Ryuko changes;
 // signature transform models continue to share their original hair meshes.
 b.hair.visible=false;const H=K.group(cap(K,HB,1.065,.27));b.head.add(H);
 const hair=[
  [HB2,[[-.126,.34,.08],[-.143,.25,.145],[-.161,.095,.102]],.060,.028],
  [RS,[[-.105,.345,.11],[-.126,.267,.164],[-.150,.157,.163]],.057,.027],
  [0x242635,[[-.031,.38,.115],[-.048,.265,.16],[-.057,.190,.172]],.080,.030],
  [HB,[[.04,.38,.13],[.044,.264,.177],[.032,.192,.172]],.078,.030],
  [HB2,[[.114,.34,.09],[.128,.272,.164],[.143,.148,.158]],.067,.025],
  [HB,[[-.137,.255,-.026],[-.176,.135,.042],[-.191,.002,.054]],.071,.032],
  [HB,[[.137,.275,-.031],[.172,.142,.055],[.189,.014,.059]],.071,.031],
  [HB2,[[-.080,.34,-.093],[-.131,.162,-.133],[-.207,.044,-.158]],.089,.032],
  [HB,[[.061,.355,-.110],[.087,.169,-.186],[.133,.039,-.228]],.093,.034],
  [HB2,[[.121,.302,-.085],[.160,.145,-.132],[.216,.082,-.178]],.073,.031],
  [HB,[[.01,.399,-.034],[.055,.403,-.115],[.132,.381,-.196]],.072,.027]];
 for(const [c,pts,wide,tip] of hair)H.add(strand(K,c,pts,wide,tip));
 b.hair=H;ryFormBake(K,b.head);for(const m of b.body.children)if(m.isMesh&&!m.material.vertexColors)ryFormBake(K,m);ryFormBake(K,b.eyeP);return g;
}};

function ryFormBake(K,o){o.updateMatrixWorld(true);const n=K.V(),normal=new K.T.Matrix3(),dir=K.V(-.40,.77,.51);o.traverse(m=>{if(!m.isMesh||!m.geometry.attributes.normal)return;const g=m.geometry,nm=g.attributes.normal,raw=Array.isArray(m.material)?m.material:[m.material],slots=new Uint8Array(nm.count),colors=[];if(raw.length>1&&g.index)for(const r of g.groups)for(let i=r.start;i<r.start+r.count;i++)slots[g.index.getX(i)]=r.materialIndex;normal.getNormalMatrix(m.matrixWorld);for(let i=0;i<nm.count;i++){n.fromBufferAttribute(nm,i).applyNormalMatrix(normal);const v=.89+.13*n.dot(dir),c=raw[slots[i]].color;colors.push(c.r*v,c.g*v,c.b*v);}g.clearGroups();g.setAttribute('color',new K.T.Float32BufferAttribute(colors,3));m.material=new K.T.MeshBasicMaterial({vertexColors:true});m.material.userData.own=true;});}
function rsPanel(K,pts,c,thick=.024){
 const shape=new K.T.Shape();pts.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();
 const g=new K.T.ExtrudeGeometry(shape,{depth:thick,steps:1,bevelEnabled:false});
 return new K.T.Mesh(g,K.M(c));
}
function rsSail(K,b,sd,scale,red=false){
 const C=red?0xa32736:0x273041,edge=red?0xf1ad48:0xbe384b,deep=red?0x732932:0x1a2435;
 const g=K.group(),points=[[0,0],[.16,.025],[.28,.069],[.38,.228],[.48,.525],[.389,.441],[.307,.302],[.216,.172],[.11,.071]];
 const inset=[[.070,.034],[.205,.061],[.277,.104],[.353,.235],[.414,.414],[.341,.302],[.277,.217],[.202,.133],[.113,.074]];
 const liner=[[.102,.054],[.22,.080],[.27,.119],[.335,.248],[.368,.321],[.298,.225],[.238,.159],[.159,.102]];
 const m=rsPanel(K,points,C,.056),p=rsPanel(K,inset,edge,.016),q=rsPanel(K,liner,deep,.010);p.position.z=.057;q.position.z=.075;g.add(m,p,q);
 g.position.set(sd*.12,.50,.045);g.scale.set(sd*scale,scale,scale);g.rotation.y=sd*(red?.12:.22);
 b.body.add(g);return g;
}
function rsEye(K,b,g,x,y,z,size,red=false,open=true){
 const p=K.group();p.position.set(x,y,z);p.scale.setScalar(size);
 const outer=rsPanel(K,[[-.065,0],[-.037,.042],[.004,.052],[.064,.023],[.047,-.021],[-.001,-.038],[-.049,-.028]],red?0xf1a147:0xda4b46,.012);
 const inner=rsPanel(K,[[-.048,.005],[-.029,.033],[.011,.034],[.048,.019],[.028,-.014],[-.011,-.027],[-.037,-.019]],0xf1c854,.01);inner.position.z=.013;
 const slit=K.box(.024,.051,.019,0x282332,-.008,.008,.023);p.add(outer,inner,slit);g.add(p);if(open)b.eyeP=p;
}
function rsBootPiping(K,b,c){
 for(const k of ['lLk','lRk']){
  if(!b[k])continue;
  const collar=K.box(.146,.062,.153,c,0,-.022,.004);b[k].add(collar);
  const piping=K.box(.033,.257,.026,c,0,-.155,.079);piping.rotation.z=k==='lLk'?-.06:.06;b[k].add(piping);
 }
}
// Kamui Senketsu: bare midriff and arms; the navy chest band with red lines, the collar points rising off the shoulders
// with the eye on her left, red braces down to the skirt, black thigh boots with red tops
function kamuiParts(K,b,o={}){const C=o.c||NV,C2=o.c2||RED,E=o.e||YEL;
 b.body.add(K.box(.37,.15,.24,C,0,.44,0),K.box(.38,.06,.245,C2,0,.36,0),K.box(.2,.05,.012,C2,0,.47,.126));
 for(const sd of [-1,1]){const p=K.box(.1,.2,.12,C,sd*.2,.58,.02);p.rotation.z=-sd*.55;b.body.add(p);const p2=K.box(.06,.16,.03,C2,sd*.22,.6,.07);p2.rotation.z=-sd*.55;b.body.add(p2);
  const br=K.box(.05,.3,.012,C2,sd*.07,.22,.118);br.rotation.z=sd*.08;b.body.add(br);const bk=K.box(.05,.3,.012,C2,sd*.07,.22,-.118);b.body.add(bk)}
 b.body.add(K.box(.37,.075,.235,C,0,.1,0));
 if(!o.noEye)senEye(K,b,b.body,-.12,.47,.126,1.15)}
F.ryuko_kamui={height:1.68,idle:ryIdle,build:K=>{
 const {g,b}=ryBody(K,{top:NV,sleeve:SK,cuff:SK,leg:BLK,shoe:RED2,skirt:NV,skirtLine:RED});kamuiParts(K,b,{noEye:true});
 const left=rsSail(K,b,-1,.64),right=rsSail(K,b,1,.60);rsEye(K,b,left,.286,.241,.188,1.38);
 rsBootPiping(K,b,0xa53548);
 return g;
}};
// Junketsu worn by Ryuko (the card: Ryuko in Junketsu on the rubble): white with blue piping, the tall winged
// shoulder fins with red eyes, white boots
function junketsuParts(K,b){b.body.add(K.box(.37,.16,.24,JW,0,.44,0),K.box(.38,.02,.245,JB,0,.37,0),K.box(.37,.05,.235,JW,0,.1,0));
 for(const sd of [-1,1]){const f=K.group();f.position.set(sd*.2,.56,-.02);f.rotation.z=-sd*.25;b.body.add(f);f.add(K.box(.16,.42,.1,JW,sd*.04,.2,0),K.box(.03,.4,.104,JB,sd*.1,.2,0));const t=K.cone(.08,.22,JW,sd*.04,.5,0,4);f.add(t);f.add(K.box(.06,.04,.012,0xd8283a,sd*.02,.12,.056),K.box(.05,.035,.012,0x3a7ae8,sd*.02,.2,.056));
  const br=K.box(.03,.3,.012,JB,sd*.07,.22,.118);b.body.add(br)}}
F.ryuko_junketsu={height:1.7,idle:ryIdle,build:K=>{const {g,b}=ryBody(K,{top:SK,sleeve:JW,cuff:JB,leg:JW,shoe:0xd8dce4,skirt:JW,skirtLine:JB});junketsuParts(K,b);g.userData.b=b;return g}};
// Senketsu Kisaragi: larger crimson collar sails, rising flame hair, and
// four continuous golden streamers instead of segmented cloth blocks.
F.ryuko_kisaragi={height:1.7,idle:(f,t,dt)=>{ryIdle(f,t,dt);const w=f.b.wings;if(w)w.forEach((s,i)=>{
 s.rotation.x=.32+Math.sin(t*5+i)*.14;s.rotation.z=(i%2?-1:1)*(.42+Math.sin(t*3+i)*.09);
})},build:K=>{
 const {g,b}=ryBody(K,{top:RED2,sleeve:RED2,cuff:GOLD,leg:RED2,shoe:RED2,skirt:RED2,skirtLine:GOLD});
 kamuiParts(K,b,{c:0xc73e32,c2:0x982737,e:GOLD,noEye:true});
 rsBootPiping(K,b,0xbf5b40);
 const left=rsSail(K,b,-1,1.23,true),right=rsSail(K,b,1,1.23,true);rsEye(K,b,left,.229,.171,.100,.93,true);rsEye(K,b,right,.229,.171,.100,.88,true,false);
 b.hair.visible=false;const flames=K.group(cap(K,0xcf5d37,1.06,.27));
 for(const [x,y,z,tip,offset,w,c] of [
  [-.127,.294,-.029,.385,-.174,.066,0xf2a648],[-.116,.306,.039,.357,-.208,.067,0xf0a746],
  [-.078,.366,-.018,.536,-.114,.073,0xe97842],[-.040,.391,-.037,.583,-.050,.086,0xdf6343],
  [.003,.390,-.024,.631,.051,.096,0xeb7948],[.063,.359,-.045,.561,.144,.079,0xcd4a3a],[.114,.337,.009,.454,.191,.076,0xe88245],
  [.120,.287,.056,.323,.199,.061,0xefad4a],[-.036,.312,.122,.255,-.047,.055,0xf3ad4c],
  [.038,.321,.118,.242,.023,.064,0xe9a547]
 ])flames.add(strand(K,c,[[x,y,z],[lerp(x,offset,.48),lerp(y,tip,.60),z-.024],[offset,tip,z-.06]],w,.031));
 b.head.add(flames);b.hair=flames;
 b.wings=[];
 for(let i=0;i<4;i++){
  const s=i%2?-1:1,upper=i<2,wind=K.group(),a=upper?1:.77;
  const shape=[[0,0],[.15,.016],[.28,.09],[.24,.023],[.44,.12],[.41,.052],[.63,.17],[.61,.097],[.78,.22],[.71,.077],[.60,-.052],[.47,-.102],[.48,-.047],[.27,-.110],[.30,-.041],[.10,-.081]];
  const glow=rsPanel(K,shape,upper?0xe9b643:0xd99b3e,.023),stripe=rsPanel(K,[[.08,-.024],[.39,.005],[.63,.073],[.70,.106],[.58,.018],[.24,-.053]],0xf6cf69,.012);
  stripe.position.z=.027;wind.add(glow,stripe);wind.position.set(s*.15,upper?.225:.10,-.135);wind.scale.set(s*a,a,a);wind.rotation.y=s*(upper?.51:.66);
  b.body.add(wind);b.wings.push(wind);
 }
ryFormBake(K,b.head);ryFormBake(K,left);ryFormBake(K,right);b.wings.forEach(w=>ryFormBake(K,w));for(const o of b.body.children)if(o.isMesh)ryFormBake(K,o); return g;
}};

// ---------- forms ----------
const baseOf=me=>me.ryBase||'ryuko';
function formTo(K,me,fig){if(me.fig===fig)return false;K.setFig(me,fig);return true}
// the change into Kamui: red ribbons of cloth spiral up round her and it is done (lasting once she has done it)
function ribbons(K,me,col=RED,n=4,d=.5){const o0=me.o;for(let i=0;i<n;i++){const r=fxBox(K,.06,.06,.5,i%2?col:NV2,.9);r.castShadow=false;K.add(r,(e)=>{if(me.o!==o0)return false;const k=e.t/d,a=i/n*6.28+k*9;r.position.copy(me.pos).add(K.V(Math.cos(a)*(.5-k*.25),.1+k*1.5,Math.sin(a)*(.5-k*.25)));r.rotation.y=-a;r.material.opacity=.9*(1-k);return k<1})}}
function toKamui(K,me){if(me.fig!=='ryuko')return false;me.ryBase='ryuko_kamui';ribbons(K,me);K.setFig(me,'ryuko_kamui');K.ring(K.chest(me),RED,.7,.25,.6);for(let i=0;i<8;i++)spray(K,K.chest(me),i%2?BLD:RED,.8);return true}
function tempForm(K,me,fig){formTo(K,me,fig);const tok={};me.ryTok=tok;return ()=>{if(me.ryTok!==tok)return false;me.ryTok=null;formTo(K,me,baseOf(me));return true}}
// blood out of the wrist when she pulls the glove's pin: a short arc of drops toward her chest
function pinBlood(K,me,n=10){me.o.updateMatrixWorld(true);const p=me.b.aLf.localToWorld(K.V(0,-.28,.08));const c=K.chest(me);for(let i=0;i<n;i++){const d=fxBox(K,.05,.05,.05,i%3?BLD:BLD2,.95);d.castShadow=false;const v=c.clone().sub(p).multiplyScalar(1.6).add(K.V((Math.random()-.5)*.6,1.4+Math.random()*.6,(Math.random()-.5)*.6));
 d.position.copy(p);K.add(d,(e,dt)=>{v.y-=6*dt;d.position.addScaledVector(v,dt);return e.t<.5&&d.position.y>.03})}}
const hitCut=(K,foe,f,col=RED,big=1)=>{const p=K.chest(foe);K.impact(.08*big,1.6*big);K.knock(foe,.6*big,.12*big);streaks(K,p,f,5,col,1);for(let i=0;i<4;i++)spray(K,p,i%2?col:WHITE,.7)};

// ---------- moves ----------
// Scissor Blade (the card: Ryuko thrusting the red blade out over the crowd; the classic cut is an X): she dashes in
// low, cuts down from the right shoulder across, rolls the wrist and cuts back up from the left - the two red smears
// cross in an X on the enemy - then hops back with the blade levelled at it
MV.scissor_blade=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,.95);hold(K,me,1.6);runTo(K,me,sp,.02,.24,1.45);
 {const SW=S3.sword,C=SW.CUTS;SW.cut(K,me,SW.chain(C.kesa(-.02,.98),C.rise(.36,.95)))}
 smear(K,me,.28,.42,0xff4a5a,.16,.85,.25);smear(K,me,.58,.74,0xff4a5a,.16,.85,.25);
 K.at(.36,()=>{if(me.o===o0)hitCut(K,foe,f)});K.at(.7,()=>{if(me.o!==o0)return;hitCut(K,foe,f,RED,1.2);const p=K.chest(foe);for(const s of [1,-1]){const l=slash(K,p,f,s*.8,0xff3a4a,1.6,.35,.08)}});
 K.at(1.05,()=>{if(me.o===o0)K.hop(me,me.home.clone(),0,.3,.35)});return .36};

// Mystery Croquettes (the card: a mountain of croquettes on a plate at the Mankanshoku table): she pulls a croquette
// from a paper bag and wolfs it down - two bites - then a second one whole, cheeks puffed, warmth spreading
MV.croquettes=(K,me)=>{S3.tj.body(K,me,[[.25,{lean:-.05}],[.45,{lean:.12,crouch:.05}],[.8,{lean:.05}],[1.1,{}]]);const o0=me.o;hold(K,me,1.7);const cq=K.group(K.box(.13,.08,.09,0xc88a3a,0,0,0),K.box(.11,.06,.1,0xe0a84a,0,.01,0),K.box(.06,.03,.05,0xf0c060,.02,.045,.01));cq.traverse(m=>{if(m.isMesh)m.castShadow=false});cq.scale.setScalar(2);
 swing(K,me,[[0,{aL:-.6,aLz:-.2,aLf:-1.0,look:.1}],[.25,{aL:-.8,aLz:-.3,aLf:-1.9,look:.05}],[.45,{aL:-.6,aLz:-.3,aLf:-1.6,look:.1}],[.6,{aL:-.85,aLz:-.3,aLf:-2.0,look:0}],[.85,{aL:-.5,aLf:-1.2,look:.1}],[1.05,{aL:-.9,aLz:-.3,aLf:-2.05,look:-.05,lean:-.05}],[1.45,STANCE.ryuko]],{hold:.05,rate:26});
 K.add(cq,(e)=>{if(me.o!==o0)return false;me.o.updateMatrixWorld(true);cq.position.copy(me.b.aLf.localToWorld(K.V(0,-.42,.06)));const bites=(e.t>.3)+(e.t>.65);cq.scale.setScalar(2*(bites===0?1:bites===1?.7:.4));if(e.t>1.1)cq.visible=false;return e.t<1.3});
 for(const t of [.3,.65,1.1])K.at(t,()=>{if(me.o!==o0)return;const h=K.head(me);for(let i=0;i<3;i++)puff(K,h.clone().add(K.V(0,-.08,0)),0xe0a84a,.05)});healGlow(K,me,0xffc870,.9,.8);return .9};

// Senketsu (the card: Ryuko in Kamui Senketsu, braced): she grabs the pin of her glove and yanks it - blood sprays out
// of her wrist, Senketsu drinks it, the uniform bursts into red ribbons that wrap her and close into Kamui; she lands
// in a crouch, then rises, blade swung out to her side. Later uses: Senketsu's eye flares and steam vents off her.
MV.senketsu=(K,me)=>{const o0=me.o;hold(K,me,2.4);
 if(me.fig==='ryuko'){swing(K,me,[[0,{aL:-1.3,aLz:.2,aLf:-.6,aR:-.9,aRz:-.7,aRf:-1.2,sw:-.3,look:.1}],[.3,{aL:-1.4,aLz:.3,aLf:-.4,aR:-.9,aRz:-.6,aRf:-.9,sw:-.4,look:.05}],[.45,{aL:-1.5,aLz:.2,aLf:-.5,aR:-.4,aRz:.5,aRf:-.6,sw:-.3,lean:-.1,look:-.15},'out'],
   [.75,{aL:-1.0,aLz:-.9,aLf:-.2,aR:-1.0,aRz:.9,aRf:-.2,sw:-.4,lean:-.14,look:-.3,crouch:0}],[1.12,{crouch:.3,lean:.15,aR:-.3,aRz:.4,aRf:-.4,aL:.1,aLz:-.5,look:.1}]],{hold:.5,rate:26});
  K.at(1.16,()=>{if(me.fig!=='ryuko_kamui')return;swing(K,me,[[0,{crouch:.35,lean:.2,aR:-.3,aRz:.4,aRf:-.4,aL:.1,aLz:-.5}],[.4,{aR:-1.4,aRz:1.0,aRf:-.1,sw:-.45,aL:-.2,aLz:-.4,crouch:.05,look:-.05},'out'],[.85,STANCE.ryuko_kamui]],{hold:.05,rate:26})});
  // the pin: drawn out of the glove by her right hand on a short chain, glinting, then tossed aside
  K.at(.36,()=>{if(me.o!==o0||!me.b.pin)return;me.o.updateMatrixWorld(true);const pn=K.group(K.box(.05,.05,.04,0xd8dce4,0,0,0),new K.T.Mesh(new K.T.TorusGeometry(.04,.012,4,10),K.M(0xe8ecf4)));pn.traverse(m=>{if(m.isMesh)m.castShadow=false});me.b.pin.visible=false;
   const ch=new K.T.Mesh(new K.T.BoxGeometry(.015,.015,1),K.M(0xc8ccd4));ch.castShadow=false;pn.position.copy(me.b.pin.getWorldPosition(K.V()));ch.visible=false;ch.position.copy(pn.position);K.add(ch,(x)=>x.t<.5&&me.o===o0);
   K.add(pn,(e)=>{if(me.o!==o0)return false;me.o.updateMatrixWorld(true);const a=me.b.aLf.localToWorld(K.V(0,-.28,.08)),h=K.hand(me,'aR');if(e.t<.5){pn.position.copy(h);pn.rotation.z+=.2}else{pn.position.y-=.05;pn.rotation.x+=.3}
    if(e.t<.5){ch.visible=true;ch.position.copy(a).lerp(pn.position,.5);ch.scale.z=Math.max(.01,a.distanceTo(pn.position));ch.lookAt(pn.position)}return e.t<.8&&pn.position.y>.05});sparkle(K,K.hand(me,'aR'),0xffffff,3,.15,.25)});
  // the blood: a spray out of the wrist, then a stream arcing up onto Senketsu's eye, which flares wide as he drinks
  K.at(.45,()=>{if(me.o!==o0)return;pinBlood(K,me,26);K.impact(.05,1.2);
   K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.85){me.o.updateMatrixWorld(true);const p=me.b.aLf.localToWorld(K.V(0,-.28,.08)),c=me.b.eyeP?me.b.eyeP.getWorldPosition(K.V()):K.chest(me);
    const d=fxBox(K,.07,.07,.07,Math.random()<.6?BLD:BLD2,.95);d.castShadow=false;d.position.copy(p);K.add(d,(x)=>{const k=clamp01(x.t/.2);d.position.lerpVectors(p,c,k);d.position.y+=Math.sin(k*Math.PI)*.3;return k<1})}
    if(me.b.eyeP)me.b.eyeP.scale.setScalar(.9*(1.6+Math.sin(e.t*30)*.15));return e.t<.4||(me.b.eyeP&&me.b.eyeP.scale.setScalar(.9),false)})});
  // the change: broad red-and-navy strips of cloth burst off the uniform and wind tightly round her from feet to head,
  // a soft red glow rising inside them; steam bursts off as they close into Kamui
  K.at(.62,()=>{if(me.o!==o0)return;K.lamp(0xff3a4a,(e)=>e.t<1.1&&[K.chest(me),e.t<.4?e.t:Math.max(0,.4-(e.t-.6)*.8)],.6);
   const col=glowBox(K,.9,2.2,.9,0xff6a7a,0,0,0,0);col.castShadow=false;col.material.depthWrite=false;col.position.copy(me.pos).setY(1.1);K.add(col,(e)=>{col.material.opacity=.22*Math.min(1,e.t*4,(.6-e.t)*5);col.scale.set(1-e.t*.6,1,1-e.t*.6);return e.t<.6});
   for(let i=0;i<14;i++){const r=fxBox(K,.24,.46,.03,i%3===2?NV2:i%2?RED:RED2,.95);r.castShadow=false;const a0=i/14*6.28,h0=.15+(i%7)*.24;r.position.copy(me.pos).setY(h0);
    K.add(r,(e)=>{if(e.t>.6)return false;const k=clamp01(e.t/.5),a=a0+k*7,rad=.95-k*.68;r.position.copy(me.pos).add(K.V(Math.cos(a)*rad,h0+(1-k)*.4*(i%2?1:-1)*.5,Math.sin(a)*rad));r.rotation.set(0,-a,.5);r.material.opacity=.95*(e.t>.5?1-(e.t-.5)/.1:1);return true})}});
  K.at(1.12,()=>{if(me.fig!=='ryuko')return;me.ryBase='ryuko_kamui';K.setFig(me,'ryuko_kamui');K.impact(.06,1.4);K.ring(K.chest(me),RED,1.0,.3,.7);K.flatRing(me.pos.clone().setY(.05),RED,1.5,.35,.6);K.dust(me.pos,5,.3,0x6a5a5a,.8);
   for(let i=0;i<10;i++)puff(K,me.pos.clone().add(K.V((Math.random()-.5)*.7,.3+Math.random()*1.3,(Math.random()-.5)*.7)),0xf4ecec,.14);
   if(me.b.eyeP){const e0=me.b.eyeP;K.add(K.group(),(e)=>{e0.scale.setScalar(1.15*(1+Math.max(0,.4-e.t)));return e.t<.4})}});return 1.12}
 swing(K,me,[[0,{aR:-.4,aRz:.6,aRf:-.4,aL:-.4,aLz:-.6,aLf:-.4,crouch:.1,look:-.1}],[.35,{aR:-.3,aRz:.9,aRf:-.2,aL:-.3,aLz:-.9,aLf:-.2,crouch:.18,lean:-.08,look:-.25}],[.9,STANCE.ryuko_kamui]],{hold:.05,rate:24});
 K.at(.2,()=>{if(me.o!==o0||!me.b.eyeP)return;const e=me.b.eyeP;K.add(K.group(),(x)=>{if(me.o!==o0)return false;e.scale.setScalar(1.15*(1+Math.sin(x.t*20)*.15));return x.t<.6})});
 K.at(.3,()=>{if(me.o!==o0)return;for(let i=0;i<8;i++)puff(K,K.chest(me).add(K.V((Math.random()-.5)*.4,(Math.random()-.2)*.4,0)),0xf0e8e8,.1);K.aura(me,.6,.25,RED,0xffd0d8)});return .4};

// Blood Feeding (the card: Senketsu's fanged maw full of blood): she pulls the pin and holds the wrist up; a long red
// stream arcs onto Senketsu, whose eye goes wide as a fanged mouth opens across the collar and gulps it, the uniform
// pulsing red with each swallow
MV.blood_feed=(K,me)=>{toKamui(K,me);const o0=me.o;hold(K,me,1.8);
 swing(K,me,[[0,{aL:-1.1,aLz:.3,aLf:-.9,aR:-.7,aRz:-.5,aRf:-1.0,sw:-.5,look:.1}],[.25,{aL:-1.2,aLz:.4,aLf:-.6,aR:-.3,aRz:.2,aRf:-.5,sw:-.5,look:.15},'out'],[1.2,{aL:-1.2,aLz:.4,aLf:-.6,look:.15,lean:-.05}],[1.55,STANCE.ryuko_kamui]],{hold:.05,rate:26});
 let maw=null;K.at(.3,()=>{if(me.o!==o0)return;me.o.updateMatrixWorld(true);maw=K.group();maw.position.set(-.06,.5,.13);me.b.body.add(maw);maw.add(K.box(.22,.1,.02,0x2a0608,0,0,0));
  for(let i=0;i<5;i++){const t=K.cone(.022,.07,WHITE,-.08+i*.04,.05,.01,4);t.rotation.x=Math.PI;maw.add(t);maw.add(K.cone(.02,.06,WHITE,-.07+i*.04,-.045,.01,4))}maw.scale.set(1,.2,1);
  K.add(K.group(),(e)=>{if(me.o!==o0)return false;maw.scale.y=e.t<.15?.2+e.t/.15*.8:e.t<.9?.8+Math.sin(e.t*16)*.25:Math.max(.05,1-(e.t-.9)*5);if(e.t<.85&&Math.random()<.8){const p=me.b.aLf.localToWorld(K.V(0,-.28,.08)),c=maw.localToWorld(K.V(0,0,.02));
   const d=fxBox(K,.06,.06,.06,Math.random()<.6?BLD:BLD2,.95);d.castShadow=false;d.position.copy(p);K.add(d,(x)=>{const k=clamp01(x.t/.18);d.position.lerpVectors(p,c,k);d.position.y+=Math.sin(k*Math.PI)*.25;return k<1})}
   if(me.b.eyeP)me.b.eyeP.scale.setScalar(1.15*(e.t<.9?1.35:1));return e.t<1.15||(maw.parent&&maw.parent.remove(maw),false)})});
 K.at(.5,()=>{if(me.o!==o0)return;K.lamp(0xff2a3a,(e)=>e.t<1&&[K.chest(me),.3*Math.abs(Math.sin(e.t*8))],.4)});K.at(1.2,()=>{if(me.o!==o0)return;K.aura(me,.5,.25,BLD,0xff8a9a)});return .5};

// Senketsu Shippu (the card: Ryuko streaking through the air, jet vents spread off her back): the back of Senketsu
// splits into two swept red-and-navy vents; they roar alight and she launches in a long arc, banks over and dives on
// the enemy blade first, slashes past it, and the vents carry her back round home before folding away
MV.shippu=(K,me,foe)=>{toKamui(K,me);const o0=me.o,f=fwd(K,me),sd=sideOf(K,me);hold(K,me,2.1);me.o.updateMatrixWorld(true);
 const W=[];for(const s of [-1,1]){const w=K.group();w.position.set(s*.12,.5,-.13);w.rotation.set(-.4,0,s*.9);me.b.body.add(w);w.add(K.box(.12,.62,.1,NV,0,-.3,0),K.box(.05,.6,.104,RED,s*.04,-.3,0),K.box(.14,.1,.14,NV2,0,-.62,0));const fl=glowBox(K,.1,.4,.1,0xffb060,0,-.86,0,.9);fl.material.opacity=0;w.add(fl);w.userData.fl=fl;w.scale.setScalar(.01);W.push(w)}
 K.add(K.group(),(e)=>{if(me.o!==o0){W.forEach(w=>w.parent&&w.parent.remove(w));return false}const k=e.t<.25?ease(e.t/.25):e.t>1.85?Math.max(.01,1-(e.t-1.85)/.2):1;W.forEach((w,i)=>{w.scale.setScalar(k);w.userData.fl.material.opacity=e.t>.3&&e.t<1.8?.6+Math.random()*.35:0;w.userData.fl.scale.y=.8+Math.random()*.6;
  if(e.t>.3&&e.t<1.8&&Math.random()<.4){me.o.updateMatrixWorld(true);puff(K,w.localToWorld(K.V(0,-1.0,0)),0xf0d0c0,.08)}});if(e.t>=2.05){W.forEach(w=>w.parent&&w.parent.remove(w));return false}return true});
 const hi=foe.pos.clone().addScaledVector(f,-2.4).addScaledVector(sd,1.4).setY(0),past=foe.pos.clone().addScaledVector(f,1.4);
 K.at(.3,()=>{if(me.o!==o0)return;K.dust(me.pos,5,.3,0x8a8070,.8);K.flatRing(me.pos.clone().setY(.05),0xffd0a0,1,.25,.5)});moveTo(K,me,hi,.3,.45,2.0,1.6);moveTo(K,me,past,.78,.28,2.0,.7);moveTo(K,me,me.home.clone(),1.4,.45,2.0,1.0);
 swing(K,me,[[0,{crouch:.25,lean:.25}],[.3,{lean:.7,crouch:0,lL:.5,lR:.3,aL:.4,aLz:-.3,aR:.7,aRz:.2,aRf:.1,sw:.6},'out'],[.75,{lean:1.0,lL:.6,lR:.5}],[.92,{lean:.6}],[1.4,{lean:.5,aR:.7,aRz:.2,aRf:.1,sw:.6,lL:.5,lR:.3}],[1.9,STANCE.ryuko_kamui]],{hold:.05,rate:26});
 {const SW=S3.sword;SW.cut(K,me,SW.CUTS.yoko(.55,1).slice(1,5).concat([[1.2,{h:[.2,-.2,.3],d:[.3,-.3,-.9]}]]),{blend:.15})}
 smear(K,me,.8,.95,0xff4a5a,.18,.85,.3);K.at(.9,()=>{if(me.o===o0)hitCut(K,foe,f,RED,1.3)});return .9};

// Senketsu Senjin (the card: spikes of navy and red bursting out all over her): she clenches, and long spikes tear out
// of Senketsu all over - shoulders, back, arms, hips - a bristling shell; she charges shoulder first and rams the enemy
// with it, then the spikes slide back in
MV.senjin=(K,me,foe)=>{toKamui(K,me);const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,.8);hold(K,me,2.0);me.o.updateMatrixWorld(true);const S=[];
 const add=(par,x,y,z,rx,rz,l)=>{const s=K.group();s.position.set(x,y,z);s.rotation.set(rx,0,rz);par.add(s);s.add(K.cone(.06,l,S.length%2?RED:NV,0,l/2,0,4),K.cone(.035,l*.6,S.length%2?NV2:RED2,0,l*.75,0,4));s.scale.setScalar(.01);S.push(s)};
 for(let i=0;i<8;i++){const a=i/8*6.28;add(me.b.body,Math.sin(a)*.18,.32+(i%2)*.18,Math.cos(a)*.13,Math.cos(a)*1.2,-Math.sin(a)*1.2,.42)}for(const s of [-1,1]){add(me.b.body,s*.22,.62,0,0,-s*.6,.5);add(me.b.body,s*.16,.04,-.1,-.8,-s*.6,.35)}
 for(const a of [me.b.aL,me.b.aR,me.b.aLf,me.b.aRf])add(a,0,-.15,-.06,-1.3,0,.3);
 K.add(K.group(),(e)=>{if(me.o!==o0){S.forEach(s=>s.parent&&s.parent.remove(s));return false}const k=e.t<.2?ease(e.t/.2):e.t>1.6?Math.max(.01,1-(e.t-1.6)/.25):1;S.forEach((s,i)=>s.scale.setScalar(k*(1+Math.sin(e.t*12+i)*.03)));if(e.t>=1.85){S.forEach(s=>s.parent&&s.parent.remove(s));return false}return true});
 swing(K,me,[[0,{crouch:.2,aR:-.6,aRz:.4,aRf:-1.4,aL:-.6,aLz:-.4,aLf:-1.4,look:.15}],[.2,{crouch:.3,aR:-.3,aRz:1.0,aRf:-.4,aL:-.3,aLz:-1.0,aLf:-.4,look:-.15,lean:-.1},'out'],[.55,{crouch:.15,lean:.45,twist:.6,aR:.3,aRz:.3,aL:-.6,aLz:-.5}],[.95,{lean:.3,twist:.7}],[1.5,STANCE.ryuko_kamui]],{hold:.05,rate:26});
 K.at(.2,()=>{if(me.o!==o0)return;K.ring(K.chest(me),RED,.9,.25,.6);K.impact(.05,1.1)});runTo(K,me,sp,.6,.28,1.9);
 K.at(.88,()=>{if(me.o!==o0)return;const p=K.chest(foe);K.impact(.12,2.2);K.knock(foe,1.4,.3,.2);streaks(K,p,f,6,RED,1);for(let i=0;i<6;i++)spray(K,p,i%2?RED:WHITE,.8);K.ring(p,0xffd0d8,.7,.2,.6)});
 K.at(1.25,()=>{if(me.o===o0)K.hop(me,me.home.clone(),0,.32,.35)});return .88};

// Rampaging Senketsu (the card: a towering red-and-navy beast with a jagged white grin): Senketsu takes her over -
// the cloth balloons up and out into a hunched beast three times her height, one huge yellow eye, a maw of white
// fangs; it roars, lunges and smashes the enemy twice with its claws, then shreds away and drops her, panting
MV.rampage=(K,me,foe)=>{toKamui(K,me);const o0=me.o,f=fwd(K,me);hold(K,me,3.0);const g=K.group(),body=K.group();g.add(body);body.position.y=.2;
 const B=(w,h,d,c,x,y,z,rx=0,ry=0,rz=0,par=body)=>{const m=K.box(w,h,d,c,x,y,z);if(w>.3||h>.3)m.geometry=S3.kit.lump(w*1.12,h*1.12,d*1.12,.72);m.rotation.set(rx,ry,rz);par.add(m);return m};
 B(1.5,1.5,1.1,NV,0,1.3,0,.35);B(1.2,.6,1.0,NV2,0,.55,-.1,.2);B(1.52,.12,1.12,RED,0,1.0,.06,.35);B(1.52,.12,1.12,RED,0,1.6,-.15,.35);for(let i=0;i<7;i++){const s=K.cone(.17,1.2-Math.abs(i-3)*.14,i%2?RED:NV,-.6+i*.2,2.05-Math.abs(i-3)*.1,-.55,5);s.rotation.set(-.75,0,(3-i)*.16);body.add(s)}for(const q of [-1,1]){const s=K.cone(.2,1.1,RED,q*.95,1.95,-.1,5);s.rotation.z=-q*.75;body.add(s)}
 const head=K.group();head.position.set(0,1.9,.55);body.add(head);B(1.1,.6,.8,NV,0,.15,.1,0,0,0,head);const eye=K.group(B(.36,.28,.04,YEL,-.2,.3,.52,0,0,0,head));head.add(B(.2,.22,.05,RED,-.2,.3,.53,0,0,0,head),B(.05,.2,.06,BLK,-.2,.3,.54,0,0,0,head));
 const jaw=K.group();jaw.position.set(0,-.1,.1);head.add(jaw);B(1.0,.25,.8,NV2,0,-.15,0,0,0,0,jaw);B(.9,.05,.6,0x2a0608,0,0,.1,0,0,0,jaw);
 for(let i=0;i<9;i++){const x=-.4+i*.1;const t=K.cone(.05,.2,WHITE,x,-.0,.5,4);t.rotation.x=Math.PI;head.add(t);jaw.add(K.cone(.05,.18,WHITE,x+.05,.08,.42,4))}
 const arms=[];for(const s of [-1,1]){const a=K.group();a.position.set(s*.85,1.6,.2);body.add(a);B(.4,1.1,.4,NV,0,-.5,0,0,0,0,a);B(.42,.12,.42,RED,0,-.3,0,0,0,0,a);const fa=K.group();fa.position.y=-1.0;a.add(fa);B(.36,.9,.36,NV2,0,-.4,0,0,0,0,fa);for(let k=0;k<4;k++){const c=K.cone(.075,.55,WHITE,-.17+k*.115,-1.02,.12,5);c.rotation.x=Math.PI-.35;fa.add(c)}arms.push([a,fa])}
 g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=false}});g.position.copy(me.pos);const yF=Math.atan2(f.x,f.z),yC=S3.kit.yaw(),dY=((yC-yF+9.4248)%6.2832)-3.1416;g.rotation.y=yF;g.scale.setScalar(.05);let gone=false;
 K.at(.15,()=>{if(me.o!==o0)return;ribbons(K,me,RED,6,.4);K.add(g,(e)=>{if(me.o!==o0&&!gone){gone=true}const t=e.t;const grow=t<.45?ease(t/.45):t>2.25?Math.max(.02,1-(t-2.25)/.3):1;g.scale.setScalar(grow*1.45);g.rotation.y=yF+dY*(t<.95?.72:t<1.2?.72-.3*(t-.95)/.25:.42);
  const lunge=t>.9&&t<2.1?Math.sin(clamp01((t-.9)/.4)*Math.PI/2):t>=2.1?Math.max(0,1-(t-2.1)/.3):0;g.position.copy(me.home).addScaledVector(f,lunge*1.3);body.rotation.x=.15+(t>.45&&t<.9?-.25:0)+lunge*.25;
  jaw.rotation.x=t>.45&&t<.95?.7+Math.sin(t*40)*.06:.1;arms.forEach(([a,fa],i)=>{const ph=i?1.55:1.15;const k=t>ph&&t<ph+.35?Math.sin((t-ph)/.35*Math.PI):0;a.rotation.x=-.4-k*2.2;fa.rotation.x=-.3-k*.6;a.rotation.z=(i?-1:1)*.25});
  body.position.y=.2+Math.sin(t*9)*.04;if(t>2.2&&Math.random()<.6)spray(K,g.position.clone().add(K.V(0,1+Math.random()*2*grow,0)),Math.random()<.5?RED:NV,.6);return t<2.55})});
 K.at(.2,()=>{if(me.o===o0)me.o.visible=false});K.at(2.5,()=>{if(me.o!==o0)return;me.o.visible=true;K.pose(me,{crouch:.35,lean:.45,aR:.1,aL:.2,aLz:-.3,look:.25},.9)});K.at(2.8,()=>{if(me.o===o0)me.o.visible=true});
 K.at(.55,()=>{if(me.o!==o0)return;K.impact(.12,1.6);K.ring(me.pos.clone().add(K.V(0,2.2,0)),RED,1.6,.35,.5);K.lamp(0xff2a3a,(e)=>e.t<.6&&[me.pos.clone().add(K.V(0,2,0)),Math.max(0,.4-e.t*.6)],.7)});
 for(const [t,k] of [[1.3,1],[1.72,1.5]])K.at(t,()=>{if(me.o!==o0)return;const p=K.chest(foe);K.impact(.12,2.4*k);K.knock(foe,.9*k,.3,.2);for(let i=0;i<6;i++)spray(K,p,i%2?RED:WHITE,.9);K.dust(foe.pos,4,.35,0x6a6070,.8);streaks(K,p,f,6,RED,1)});return 1.3};

// Decapitation Mode (the card: the blade thrown open into a colossal red cleaver): she flicks the handle and the blade
// swings open at a right angle and grows to three times its length; she spins once and sweeps it flat through the
// enemy at neck height, the huge smear trailing; then it folds shut again
// the blade flicks open only as the sweep comes round to the neck and folds shut straight after, so the giant blade is
// never lying across the enemy before or after the cut (the owner 12-13: clipping)
MV.decapitation=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,2.05);hold(K,me,2.0);runTo(K,me,sp,.02,.22,1.8);const bl=me.b.blade;
 K.add(K.group(),(e)=>{if(me.o!==o0||!bl)return false;const t=e.t,k=t<.68?0:t<.76?ease((t-.68)/.08):t>.84?Math.max(0,1-(t-.84)/.14):1;bl.scale.set(1+k*.6,1+k*2.4,1+k*1.2);return t<1.7||(bl.scale.set(1,1,1),false)});
 K.at(.3,()=>{if(me.o!==o0)return;sparkle(K,K.hand(me,'aR'),0xffd0d8,4,.2,.3);K.ring(K.hand(me,'aR'),RED,.4,.2,.7)});
 {const SW=S3.sword;SW.cut(K,me,SW.CUTS.yoko(.25,1.38,{two:1}))}
 smear(K,me,.64,.86,0xff3a4a,.3,.9,.35);smear(K,me,.66,.86,0xffc0c8,.12,.6,.25);
 K.at(.76,()=>{if(me.o!==o0)return;const p=K.head(foe);K.impact(.16,2.8);K.knock(foe,1.5,.3,.3);for(let i=0;i<8;i++)spray(K,p,i%2?RED:WHITE,1);streaks(K,p,f,8,RED,1.2);K.pose(foe,{look:-.4,lean:-.4},.5)});
 K.at(1.3,()=>{if(me.o===o0)K.hop(me,me.home.clone(),0,.3,.35)});return .76};

// Twin Scissor Blades (the card: both halves of the scissors standing in a burning field): she summons the second half
// into her left hand and crosses both blades wide; she darts in and closes them on the enemy like a pair of scissors -
// a scissor snip with both - then spins and cuts out again with both at once
MV.twin_scissors=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,.9);hold(K,me,1.9);me.o.updateMatrixWorld(true);const b2=scissor(K,{col:0xb81e30});b2.rotation.x=-.6;me.b.aLf.add(b2);b2.scale.setScalar(.01);
 K.add(K.group(),(e)=>{if(me.o!==o0){b2.parent&&b2.parent.remove(b2);return false}b2.scale.setScalar(e.t<.2?Math.max(.01,ease(e.t/.2)):e.t>1.55?Math.max(.01,1-(e.t-1.55)/.15):1);if(me.pose.sw2==null)b2.rotation.x=-.6;if(e.t>=1.7){b2.parent&&b2.parent.remove(b2);return false}return true});
 K.at(.05,()=>{if(me.o===o0)sparkle(K,K.hand(me,'aL'),0xff8a9a,4,.2,.3)});runTo(K,me,sp,.3,.22,1.7);
 {const SW=S3.sword,TW=[[0,{h:[.2,-.05,.5],d:[.15,.25,1]}],[.28,{h:[.62,.3,.12],d:[.85,.15,-.5]}],[.5,{h:[.66,.33,.02],d:[.8,.2,-.6],lean:.3}],[.64,{h:[-.02,.33,.95],d:[-.55,0,1],lean:.25,ease:'snap'}],
  [.8,{h:[.6,.3,.15],d:[.9,.1,-.3],crouch:.15}],[1.0,{h:[-.02,.33,.95],d:[-.55,0,1],crouch:.1,ease:'snap'}],[1.15,{h:[-.08,.3,.85],d:[-.7,-.1,.8]}],[1.5,{h:[.2,-.05,.5],d:[.15,.25,1]}]];
  SW.cut(K,me,TW);SW.cut(K,me,TW.map(([t,k])=>[t,{h:k.h,d:k.d,ease:k.ease}]),{hand:'aL',grip:b2});
  swing(K,me,[[0,{twist:0}],[.7,{twist:0}],[.86,{twist:3.14}],[.98,{twist:6.28}],[1.0,{twist:0}],[1.1,{twist:0}]],{hold:.05,rate:60})}
 smear(K,me,.54,.68,0xff4a5a,.16,.85,.25);K.at(.64,()=>{if(me.o!==o0)return;hitCut(K,foe,f,RED,1.1);K.ring(K.chest(foe),0xffd0d8,.5,.2,.7)});
 K.at(1.0,()=>{if(me.o!==o0)return;hitCut(K,foe,f,RED,1.2);K.ring(K.chest(foe).setY(1.0),RED,1.1,.25,.6)});K.at(1.25,()=>{if(me.o===o0)K.hop(me,me.home.clone(),0,.3,.35)});return .64};

// Senketsu Kisaragi (the card: Ryuko ablaze in red and gold): she takes in every loose thread round her - red-gold
// fibres stream into her from all sides - and Senketsu becomes Kisaragi, cloth streamers spreading like wings; she rises
// into the air, the Scissor Blade swelling, and brings it down in one enormous cut, a wall of red-gold light splitting
// the ground; she lands, and the form falls away
MV.kisaragi=(K,me,foe)=>{let o0=me.o;const f=fwd(K,me);hold(K,me,3.3);
 for(let i=0;i<24;i++)K.at(.05+i*.03,()=>{if(me.o!==o0)return;const a=Math.random()*6.28,p=me.pos.clone().add(K.V(Math.cos(a)*3,.3+Math.random()*2.5,Math.sin(a)*3));const s=fxBox(K,.04,.04,.6,i%2?GOLD:RED,.9);s.castShadow=false;s.position.copy(p);const c=me.pos.clone().add(K.V(0,1,0));s.lookAt(c);K.add(s,(e)=>{const k=ease(clamp01(e.t/.4));s.position.lerpVectors(p,c,k);return k<1})});
 let back=null;K.at(.85,()=>{if(me.o!==o0)return;back=tempForm(K,me,'ryuko_kisaragi');o0=me.o;K.ring(K.chest(me),GOLD,1.2,.35,.7);K.lamp(0xff8a3a,(e)=>e.t<2.2&&[K.chest(me),e.t<.3?e.t*1.5:Math.max(0,.45-(e.t-1.2)*.4)],.8)});
 const up=me.home.clone().addScaledVector(f,1.0);K.at(1.0,()=>{if(me.o!==o0)return;const a=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=e.t<.5?ease(e.t/.5):e.t<.85?1:Math.max(0,1-(e.t-.85)/.18);me.pos.lerpVectors(a,up,Math.min(1,e.t/.5));me.pos.y=k*1.8;return e.t<1.05})});
 K.at(.87,()=>K.add(K.group(),(e)=>{const bl=me.b.blade;if(me.o!==o0||!bl)return false;const t=e.t+.87;const k=t<1.4?0:t<1.7?ease((t-1.4)/.3):t>2.05?Math.max(0,1-(t-2.05)/.3):1;bl.scale.set(1+k,1+k*2.6,1+k*1.4);return t<2.5||(bl.scale.set(1,1,1),false)}));
 K.at(.86,()=>{if(me.o!==o0)return;S3.sword.cut(K,me,[[0,{h:[.62,.3,.25],d:[.8,.4,.4],look:-.2}],[.5,{h:[.05,.72,.05],d:[0,.6,-.8],two:1,lean:-.15,look:-.3}],[.85,{h:[.05,.76,-.06],d:[0,.15,-1],two:1,lean:-.28,look:-.2}],
  [.95,{h:[.05,.62,.35],d:[0,1,.3],two:1,lean:.05,ease:'in'}],[1.02,{h:[.05,.16,1],d:[0,-.1,1],two:1,lean:.45,crouch:.22,look:.1,ease:'snap'}],[1.2,{h:[.05,.02,.95],d:[0,-.2,1],two:1,lean:.45,crouch:.3,ease:'out'}],
  [1.7,{h:[.12,-.05,.55],d:[0,.1,1],two:0,lean:.3,crouch:.3}],[2.2,{h:[.12,-.1,.5],d:[0,0,1],two:0,lean:0,crouch:.04}]],{blend:0})});
 smear(K,me,1.72,1.9,0xffb040,.35,.9,.4);
 K.at(1.95,()=>{if(me.o!==o0)return;const p=foe.pos.clone();K.impact(.2,3.4);K.knock(foe,2.0,.5,.4);const c=S3.kit.shaft(.7,5.6,0xffc860,.9);c.castShadow=false;c.position.copy(p).setY(2.5);K.add(c,(e)=>{c.scale.set(1+e.t*2,1,1+e.t*2);c.material.opacity=.8*(1-e.t/.6);return e.t<.6});
  for(let i=0;i<5;i++){const cr=K.box(.25,.06,1.2,0x2a1a10,0,.04,0);cr.castShadow=false;cr.position.copy(p).addScaledVector(f,(i-2)*.7).setY(.04);cr.rotation.y=Math.atan2(f.x,f.z)+(Math.random()-.5)*.3;K.add(cr,(e)=>e.t<1.2)}
  for(let i=0;i<12;i++)spray(K,K.chest(foe),i%3?GOLD:RED,1.2);K.flatRing(p.clone().setY(.05),0xffc860,2.2,.4,.6);K.dust(p,6,.45,0x8a7060,.9)});
 K.at(3.0,()=>{if(back&&back()){o0=me.o;mist(K,me.pos.clone().add(K.V(0,.8,0)),5,0xd84a3a,.3,.5)}});healGlow(K,me,0xffd070,2.2,.8);return 1.95};

// Life Fiber Rend (the card: one glowing thread drawn out of a uniform): she closes in and hooks the glowing life fibre
// that holds the enemy's power - a bright green thread pulled out of its chest, stretched taut - and snips it with the
// Scissor Blade; it whips loose and unravels into a burst of threads
MV.fiber_rend=(K,me,foe)=>{const X=S3.kit,o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,.85),R=K.V(1,0,0).applyAxisAngle(K.V(0,1,0),X.yaw()),sp2=sp.clone().addScaledVector(f,-.95).addScaledVector(R,-.35);hold(K,me,2.1);runTo(K,me,sp,.02,.25,1.95);let cut=false;const GR=[0x0a8a28,0x2cff5a,0xf0fff0];
 swing(K,me,[[0,{lean:.25}],[.3,{aL:-1.5,aLz:.1,aLf:-.2,lean:.15}],[.5,{aL:-1.2,aLz:.6,aLf:-.4,lean:-.1,twist:.3}],[.95,{aL:-1.1,aLz:.9,aLf:-.4,lean:-.15}],[1.08,{aL:-1.1,aLz:.9,aLf:-.4,lean:.15}],[1.6,{lean:0,twist:0}]],{hold:.05,rate:28});
 {const SW=S3.sword;SW.cut(K,me,[[.62,{...SW.GUARD}],[.8,{h:[.45,-.45,-.15],d:[.35,-.7,-.6],twist:.6,crouch:.4,lean:.3,ease:'io'}],[1.0,{h:[.3,-.3,.6],d:[.2,-.6,.75],ease:'in'}],[1.07,{h:[.05,.45,.85],d:[-.1,.95,.3],twist:-.4,crouch:0,lean:-.15,ease:'snap'}],[1.18,{h:[-.05,.8,.35],d:[-.2,.9,-.35],twist:-.55,lean:-.2,ease:'out'}],[1.5,{h:[.32,.55,0],d:[.05,.3,-.95],twist:0,lean:0}],[1.85,{...SW.GUARD,crouch:0}]],{blend:.1})}
 // she gets hold of the bright green life fiber and backs away with it, so the one glowing thread is drawn right out of
 // the enemy, taut and humming across the gap for all to see
 K.at(.44,()=>{if(me.o===o0)S3.hopTo(me,sp2,.2,.12)});
 const root=()=>K.chest(foe).addScaledVector(f,-.12),pull=()=>K.hand(me,'aL');
 K.at(.4,()=>{if(me.o!==o0)return;X.glint(K,root,.45,.3,GR,{n:6});const line=(a,b,t,w)=>[0,.25,.5,.75,1].map((u,i)=>a.clone().lerp(b,u).add(K.V(0,Math.sin(t*34+i*2)*w*Math.sin(u*Math.PI),0)));
  const m=X.strip(K,line(root(),pull(),0,.02),.1,'rfire',GR,{seg:30,speed:2.2,up:false}),c=X.strip(K,line(root(),pull(),0,.02),.03,'rfire',[0xd0ffd8,0xffffff,0xffffff],{seg:30,speed:2.2,up:false});for(const q of [m,c]){q.span(0,1);q.renderOrder=6;K.add(q,e=>{if(me.o!==o0||cut)return false;me.o.updateMatrixWorld(true);q.relay(line(root(),pull(),e.t,.05));return e.t<1})}
  X.halo(K,()=>root(),.7,.75,0x3aff6a,{o:.9});X.halo(K,()=>root().lerp(pull(),.5),.9,.7,0x3aff6a,{o:.5})});
 // the upward cut goes through the middle of it; both ends whip back and it goes out in green sparks
 K.at(1.05,()=>{if(me.o!==o0)return;cut=true;const s=root(),h=pull(),m=s.clone().lerp(h,.5);K.impact(.12,2.2);K.knock(foe,.7,.15);X.glint(K,()=>m,.8,.3,GR,{n:8});
  for(const [a,q] of [[s,1],[h,-1]]){const st=X.strip(K,[m,m.clone().lerp(a,.5),a],.09,'rfire',GR,{seg:24,speed:3,up:false});st.span(0,1);st.renderOrder=6;K.add(st,e=>{const k=e.t/.5,b=m.clone().lerp(a,Math.min(.92,k*1.3)).add(K.V(0,.55*Math.sin(k*3)*q+.25,0));st.relay([b,b.clone().lerp(a,.5).add(K.V(0,Math.sin(e.t*26)*.28,0)),a]);st.material.opacity=1-X.ss(.6,1,k);return k<1})}
  for(let i=0;i<20;i++){const p=fxBox(K,.03,.03,.3,i%2?LF:0xd8ffe0,.95);p.castShadow=false;p.position.copy(m);const v=K.V((Math.random()-.5)*4,Math.random()*2.6,(Math.random()-.5)*4);p.lookAt(m.clone().add(v));K.add(p,(e,dt)=>{p.position.addScaledVector(v,dt);v.y-=3*dt;p.rotation.z+=.3;p.material.opacity=.95*(1-e.t/.7);return e.t<.7})}
  K.pose(foe,{crouch:.25,lean:.3,look:.3},.6)});K.at(1.35,()=>{if(me.o===o0)K.hop(me,me.home.clone(),0,.3,.35)});return 1.05};

// ---------- friends ----------
const sailor=(K,o)=>{const {g,b}=person(K,{top:o.top||0xf4f4f0,pants:o.leg||SK,sleeve:o.top||0xf4f4f0,cuff:o.cuff||0x2a3a7a,hand:SK,skin:SK,shoe:o.shoe||0x5a3a2a,hip:o.hip||.72,legH:o.legH||.68,neck:o.neck||.6,eye:o.eye||0x6a4a2a,eh:.05,brow:o.brow||0x6a4a2a,mouth:0xc87070,mw:.06,bw:.34});
 b.body.add(K.box(.36,.2,.02,o.collar||0x2a3a7a,0,.45,-.124),K.box(.12,.1,.03,o.scarf||0x4a8ad8,0,.4,.13),K.box(.05,.12,.02,o.scarf||0x4a8ad8,0,.3,.13));for(const sd of [-1,1]){const c=K.box(.05,.2,.02,o.collar||0x2a3a7a,sd*.08,.44,.124);c.rotation.z=sd*.45;b.body.add(c)}
 const sk=K.group();sk.position.y=.08;b.body.add(sk);for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const p=K.box(.12,.26,.03,o.skirt||0x2a3a6a,Math.sin(a)*.17,-.11,Math.cos(a)*.13);p.rotation.y=a;p.rotation.x=.12*Math.cos(a);sk.add(p)}
 if(o.sock)for(const k of ['lLk','lRk'])if(b[k])b[k].add(K.box(.15,(o.legH||.68)*.3,.17,o.sock,0,-(o.legH||.68)*.36,0));return {g,b}};
// Mako: a short brown bob cut straight across the brow, big eyes, the plain white Honnoji sailor uniform
function makoHair(K,b){const H=0x7a4a2a,H2=0x8a5a32;const HR=K.group(cap(K,H,1.06,.27));for(let i=0;i<9;i++){const x=-.14+i*.035;HR.add(K.box(.036,.1,.03,i%2?H:H2,x,.27,.142))}
 for(let i=0;i<11;i++){const a=-1.7+i/10*3.4;HR.add(strand(K,i%2?H:H2,[[Math.sin(a)*.16,.32,-Math.cos(a)*.1+.02],[Math.sin(a)*.19,.15,-Math.cos(a)*.15+.02],[Math.sin(a)*.19,.03,-Math.cos(a)*.15+.02]],.06,.05))}b.hair=HR;b.head.add(HR)}
F.mako={height:1.5,build:K=>{const {g,b}=sailor(K,{sock:WHITE,eye:0x8a6a2a});makoHair(K,b);return g}};
// Mako, Fight Club president (the card): the two-star uniform - a cropped white top with a huge pale-blue scarf, a
// black-and-red spiked collar standing up behind her, a black skirt, gold knuckle-dusters
F.mako2={height:1.52,build:K=>{const {g,b}=sailor(K,{sock:0x1a1a1e,skirt:0x1a1a1e,collar:0x1a1a1e,scarf:0x8ad0f8,eye:0x8a6a2a});makoHair(K,b);b.body.add(K.box(.3,.08,.012,SK,0,.1,.116),K.box(.3,.16,.05,0x8ad0f8,0,.4,.14));
 for(const sd of [-1,1]){const s=K.group();s.position.set(sd*.14,.56,-.1);s.rotation.z=-sd*.4;b.body.add(s);s.add(K.box(.12,.4,.06,0x1a1a1e,0,.2,0),K.box(.04,.36,.065,RED,sd*.04,.2,0),K.cone(.06,.16,0x1a1a1e,0,.46,0,4))}
 for(const f of [b.aLf,b.aRf])f.add(K.box(.15,.06,.16,GOLD,0,-.36,.02),K.box(.04,.04,.04,0xf8e080,0,-.36,.1));return g}};
// Barazo Mankanshoku: big and broad, slicked black hair, thick brows and a moustache; the back-alley doctor's
// white coat over a vest, dark trousers
F.barazo={height:1.82,build:K=>{const {g,b}=person(K,{top:0xf4f4f0,pants:0x3a3a42,sleeve:0xf4f4f0,cuff:0xe4e4e0,hand:SK2,skin:SK2,shoe:0x2a2a2e,hip:.82,legH:.78,neck:.66,eye:0x2a2a2a,eh:.035,brow:0x141418,browTilt:-.1,mouth:0x7a4a3a,mw:.08,bw:.4,bd:.26});
 b.body.add(K.box(.2,.3,.012,0x6a8aa8,0,.34,.136),K.box(.42,.5,.012,0xf4f4f0,0,.06,.136));b.head.add(K.box(.14,.03,.025,0x141418,0,.095,.142),K.box(.2,.02,.02,0x5a3a2a,0,.04,.136));
 const H=K.group(cap(K,0x141418,1.05,.27));for(let i=0;i<7;i++){const x=-.13+i*.043;H.add(strand(K,0x1e1e26,[[x,.36,.1],[x,.4,-.05],[x,.32,-.18]],.05,.03))}b.hair=H;b.head.add(H);return g}};
// Mataro: a small boy with spiky brown hair, his sunglasses pushed up on his head, a white vest and shorts
F.mataro={height:1.18,build:K=>{const {g,b}=person(K,{top:0xf4f4f0,pants:0x7a5a3a,sleeve:SK,cuff:SK,hand:SK,skin:SK,shoe:0x3a2a2a,hip:.56,legH:.52,neck:.5,eye:0x6a4a2a,eh:.05,brow:0x6a4a2a,mouth:0xa86060,mw:.06,bw:.3});
 const H=K.group(cap(K,0x7a4a2a,1.06,.27));for(let i=0;i<10;i++){const a=i/10*6.28;H.add(strand(K,0x8a5a32,[[Math.sin(a)*.12,.34,Math.cos(a)*.1],[Math.sin(a)*.2,.42,Math.cos(a)*.16]],.06,.015))}
 H.add(K.box(.26,.05,.04,0x1a1a1e,0,.33,.12),K.box(.08,.05,.03,0x2a2a32,-.06,.33,.14),K.box(.08,.05,.03,0x2a2a32,.06,.33,.14));b.hair=H;b.head.add(H);return g}};
// Guts: the Mankanshoku pug - a squat grey-blue body, a flat wrinkled snout, huge round bulging eyes, stubby legs
function gutsShadeBake(K,o){o.updateMatrixWorld(true);const n=K.V(),normal=new K.T.Matrix3(),dir=K.V(-.40,.77,.51);o.traverse(m=>{if(!m.isMesh||!m.geometry.attributes.normal)return;const g=m.geometry,nm=g.attributes.normal,raw=Array.isArray(m.material)?m.material:[m.material],slots=new Uint8Array(nm.count),colors=[];if(raw.length>1&&g.index)for(const r of g.groups)for(let i=r.start;i<r.start+r.count;i++)slots[g.index.getX(i)]=r.materialIndex;normal.getNormalMatrix(m.matrixWorld);for(let i=0;i<nm.count;i++){n.fromBufferAttribute(nm,i).applyNormalMatrix(normal);const v=.89+.13*n.dot(dir),c=raw[slots[i]].color;colors.push(c.r*v,c.g*v,c.b*v);}g.clearGroups();g.setAttribute('color',new K.T.Float32BufferAttribute(colors,3));m.material=new K.T.MeshBasicMaterial({vertexColors:true});m.material.userData.own=true;});}
function gutsSculpt(K,parent,color,x,y,z,rx,ry,rz){
 const m=new K.T.Mesh(new K.T.SphereGeometry(1,14,9),K.M(color));m.position.set(x,y,z);m.scale.set(rx,ry,rz);parent.add(m);return m;
}
// Contiguous sculpted hoodie and pug muzzle; paw pivots are inside the coat.
function pugLoft(K,rows,axis,colors,band,N=24){
 const P=[],I=[],G=new K.T.BufferGeometry();
 for(const [h,x,y,center=0,offset=0] of rows)for(let j=0;j<N;j++){
  const a=j/N*2*Math.PI,c=Math.cos(a)*x+offset,v=Math.sin(a)*y+center;
  if(axis==='z')P.push(c,v,h);else P.push(c,h,-v);
 }
 for(let i=0;i<rows.length-1;i++){const first=I.length;
  for(let j=0;j<N;j++){const a=i*N+j,b=i*N+(j+1)%N;I.push(a,b,a+N,b,b+N,a+N);}
  if(colors.length>1)G.addGroup(first,I.length-first,band(i));
 }
 G.setAttribute('position',new K.T.Float32BufferAttribute(P,3));G.setIndex(I);G.computeVertexNormals();
 return new K.T.Mesh(G,colors.length>1?colors.map(c=>K.M(c)):K.M(colors[0]));
}
F.guts={height:.42,build:K=>{
 const g=K.group(),b={},fur=0xa0978f,hood=0x7898bc,hem=0x7d92aa,crease=0x7b929e,mask=0x77717b;
 const body=b.body=K.group();body.position.y=.166;g.add(body);
 // Single coat mesh. Broad ribbing at the hem, curved back over the haunches,
 // narrower waist and the lifted shoulders all run along the same surface.
 body.add(pugLoft(K,[[-.239,0,0,.040],[-.229,.077,.069,.041],[-.212,.112,.088,.037],[-.194,.137,.098,.035],[-.183,.145,.103,.032],[-.115,.159,.127,.020],[-.046,.160,.133,.024],[.046,.149,.133,.021],[.123,.161,.139,.036],[.170,.151,.114,.056],[.205,.113,.091,.067],[.23,.03,.035,.067],[.234,0,0,.067]],'z',[hood,hem],i=>i>=1&&i<=3?1:0));
 // Front paws hinge inside the shoulder; rear pivots hide inside the haunch.
 b.paws=[];
 for(const [x,z,front] of [[-.093,.136,1],[.093,.136,1],[-.105,-.144,0],[.105,-.144,0]]){
  const leg=K.group();leg.position.set(x,.147,z);g.add(leg);
  const A=front?.061:.073;
  leg.add(pugLoft(K,[[-.147,0,0,-.017],[-.143,.052,.061,-.015],[-.120,.060,.074,-.020],[-.088,.043,.054,-.008],[-.060,.043,.049,.001],[-.047,.047,.054,.004],[-.022,A,.059,front?0:.023],[.036,A,.057,.005],[.073,.031,.036],[.077,0,0]],'y',[fur,hood,0x858083,hem],i=>i<2?2:i<5?0:i<7?3:1,16));
  b.paws.push(leg);
 }
 const head=b.head=K.group();head.position.set(0,.118,.172);body.add(head);
 // Hood, brow, cheeks and short muzzle are bands in the same shaped shell.
 head.add(pugLoft(K,[[-.09,0,0,.018],[-.073,.076,.085,.022],[-.035,.132,.119,.027],[.014,.155,.132,.026],[.044,.155,.127,.023],[.057,.150,.115,.023],[.073,.137,.104,.021],[.081,.132,.100,.018],[.102,.113,.085,.007],[.124,.079,.065,-.014],[.147,.066,.046,-.021],[.166,.038,.024,-.017],[.168,0,0,-.018]],'z',[hood,hem,fur,mask],i=>i<4?0:i<7?1:i<9?2:3,28));
 // Wrinkles hug the brow under the hood. Soft values keep the tiny face stable.
 for(const [x,sg] of [[-.036,-1],[.036,1]]){
  const r=gutsSculpt(K,head,0x696974,x,.066,.109,.045,.013,.015);r.rotation.z=sg*.24;
 }
 gutsSculpt(K,head,0x5c5c69,0,-.005,.164,.039,.023,.018);
 gutsSculpt(K,head,0x66646e,0,-.052,.147,.053,.011,.014);
 gutsSculpt(K,head,0xb47d92,.016,-.069,.151,.033,.038,.016).rotation.z=.27;
 for(const x of [-.068,.068]){
  gutsSculpt(K,head,0xcac7bf,x,.036,.105,.041,.040,.041);
  gutsSculpt(K,head,0x50515a,x*.90,.032,.136,.025,.026,.015);
 }
 // Roll the tail into a continuous taper instead of an attached sphere.
 b.tail=K.group();b.tail.position.set(.009,.089,-.213);body.add(b.tail);
 const tailPath=new K.T.CatmullRomCurve3([[0,0,0],[.018,.033,-.043],[.046,.089,-.052],[.092,.107,-.057],[.126,.075,-.049],[.115,.040,-.047],[.087,.039,-.047],[.072,.056,-.049]].map(p=>K.V(...p)));
 const tx=new K.T.TubeGeometry(tailPath,22,.022,8,false),aa=tx.attributes.position;
 for(let i=0;i<=22;i++){const u=i/22,o=tailPath.getPointAt(u),m=1-.68*u*u;for(let j=0;j<=8;j++){const k=i*9+j,v=K.V().fromBufferAttribute(aa,k).sub(o).multiplyScalar(m).add(o);aa.setXYZ(k,v.x,v.y,v.z);}}
 tx.computeVertexNormals();b.tail.add(new K.T.Mesh(tx,K.M(fur)));
 // A shallow broad pocket opening in the blue-grey fabric, on each side.
 for(const f of [-1,1]){const pocket=gutsSculpt(K,body,0x7998b7,f*.144,-.038,.024,.017,.032,.082);pocket.rotation.x=.20;
 const seam=gutsSculpt(K,body,0x788da8,f*.136,.026,.152,.025,.069,.018);seam.rotation.x=-.55;}
 g.userData.b=b;gutsShadeBake(K,g);return g;
}};
// Satsuki Kiryuin in Junketsu: tall, long straight black hair to the waist, heavy brows; white with blue piping, the
// tall winged shoulder fins; Bakuzan - a long katana with a black hilt
F.satsuki={height:1.78,build:K=>{const {g,b}=person(K,{top:SK,pants:JW,sleeve:JW,cuff:JB,hand:SK,skin:SK,shoe:0xd8dce4,hip:.86,legH:.82,neck:.64,eye:0x3a4ab8,eh:.04,brow:0x141418,browTilt:-.08,mouth:0xb86a6a,mw:.05,bw:.34});junketsuParts(K,b);
 const sk=K.group();sk.position.y=.08;b.body.add(sk);for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const p=K.box(.12,.2,.03,JW,Math.sin(a)*.17,-.09,Math.cos(a)*.13);p.rotation.y=a;sk.add(p)}
 const H=K.group(cap(K,0x141418,1.05,.27));for(let i=0;i<5;i++){const x=-.12+i*.06;H.add(strand(K,0x1e1e28,[[x,.34,.1],[x*1.2,.25,.15],[x*1.3,.15,.15]],.05,.03))}
 for(let i=0;i<9;i++){const a=-1.7+i/8*3.4;H.add(strand(K,i%2?0x141418:0x1e1e28,[[Math.sin(a)*.15,.32,-Math.cos(a)*.1],[Math.sin(a)*.2,.0,-Math.cos(a)*.18],[Math.sin(a)*.18,-.5,-Math.cos(a)*.2],[Math.sin(a)*.14,-.9,-Math.cos(a)*.18]],.06,.04))}b.hair=H;b.head.add(H);
 const kz=K.group();kz.position.y=-.36;kz.add(K.box(.05,.22,.05,BLK,0,.05,0),K.box(.12,.025,.08,GOLD,0,-.07,0));const bl=K.group();bl.position.y=-.08;kz.add(bl);bl.add(K.box(.025,1.0,.06,0xe8ecf4,0,-.5,0),K.box(.027,.96,.015,WHITE,0,-.5,.025));b.grip=kz;b.blade=bl;b.bladeLen=1;b.aRf.add(kz);kz.rotation.x=-1.0;return g}};
// Aikuro Mikisugi: tall, untidy blue-grey hair, a white shirt hanging open, navy trousers; his pump shotgun
F.aikuro={height:1.86,build:K=>{const {g,b}=person(K,{top:0xf4f4f0,pants:0x2a2e48,sleeve:0xf4f4f0,cuff:0xe4e4e8,hand:SK,skin:SK,shoe:0x2a2a2e,hip:.88,legH:.84,neck:.66,eye:0x5a7aa8,eh:.035,brow:0x5a6a80,mouth:0xa86a6a,mw:.06,bw:.36});
 b.shirt=K.group();b.body.add(b.shirt);b.shirt.add(K.box(.37,.5,.235,0xf4f4f0,0,.31,0));b.body.add(K.box(.1,.42,.012,SK,0,.32,.106));
 const H=K.group(cap(K,0x6a7a90,1.05,.27));for(let i=0;i<9;i++){const a=-1.2+i/8*2.4;H.add(strand(K,i%2?0x6a7a90:0x7a8aa4,[[Math.sin(a)*.14,.34,Math.cos(a)*.1],[Math.sin(a)*.2,.3,Math.cos(a)*.16],[Math.sin(a)*.24,.18,Math.cos(a)*.14]],.06,.02))}
 for(let i=0;i<7;i++){const a=2.2+i/6*1.9;H.add(strand(K,0x6a7a90,[[Math.sin(a)*.15,.3,Math.cos(a)*.1],[Math.sin(a)*.2,.1,Math.cos(a)*.16]],.06,.02))}b.hair=H;b.head.add(H);
 const gun=K.group(K.box(.06,.08,.7,0x2a2a30,0,0,.2),K.box(.04,.04,.5,0x4a4a52,0,.05,.35),K.box(.07,.14,.22,0x5a3a2a,0,-.06,-.2));gun.position.set(0,-.36,.0);gun.rotation.x=Math.PI/2;b.gun=gun;b.aRf.add(gun);gun.visible=false;return g}};
// Tsumugu Kinagase: big and hard, dark spiky hair with red ends, green camouflage paint under the eyes, an olive
// combat vest; his chunky white seam-ripper gun
F.tsumugu={height:1.84,build:K=>{const {g,b}=person(K,{top:0x4a5a3a,pants:0x3a3a2e,sleeve:SK2,cuff:SK2,hand:SK2,skin:SK2,shoe:0x2a2a22,hip:.86,legH:.82,neck:.66,eye:0x3a2a1a,eh:.035,brow:0x141418,browTilt:-.18,mouth:0x6a3a2a,mw:.07,bw:.4});
 for(const s of [-1,1])b.head.add(K.box(.07,.02,.012,0x3a7a3a,s*.065,.12,.137));b.body.add(K.box(.12,.1,.05,0x3a4a2e,-.1,.3,.13),K.box(.12,.1,.05,0x3a4a2e,.1,.3,.13));
 const H=K.group(cap(K,0x141418,1.04,.27));for(let i=0;i<9;i++){const a=i/9*6.28;H.add(strand(K,0x1e1e22,[[Math.sin(a)*.1,.34,Math.cos(a)*.08],[Math.sin(a)*.18,.44,Math.cos(a)*.14]],.06,.03),strand(K,0x8a2a2a,[[Math.sin(a)*.18,.44,Math.cos(a)*.14],[Math.sin(a)*.22,.5,Math.cos(a)*.17]],.03,.012))}b.hair=H;b.head.add(H);
 const gun=K.group(K.box(.14,.18,.62,0xe8e8e4,0,0,.18),K.box(.08,.08,.3,0xc8ccd0,0,.02,.6),K.box(.06,.16,.08,0x3a3a3e,0,-.14,.02),K.box(.15,.04,.5,0x8a8e94,0,.1,.18));gun.position.set(0,-.16,0);gun.rotation.x=Math.PI/2;b.gun=gun;b.aRf.add(gun);return g}};

// Mako (the card: Mako, fist clenched, light pouring in behind her): she bursts in beside Ryuko and launches into one of
// her Hallelujah speeches - arms flung wide, then a fist pump, then both hands on her cheeks, then a big thumbs up, a
// shaft of light shining down on her - and Ryuko glows with the warmth of it
MV.mako=(K,me,foe)=>{const o0=me.o,spot=beside(K,me,foe,1.15),ent=beside(K,me,foe,3.4);const n=enter(K,'mako',ent,spot,0,.4,26);n.full=true;
 K.at(.42,()=>{face(n,K.chest(me).lerp(n.o.position.clone().add(K.V(0,1,0)).add(fwd(K,me)),.5));const sh=S3.kit.shaft(1.1,5.4,0xfff0a8,.25);sh.castShadow=false;sh.position.copy(n.o.position).setY(2.5);K.add(sh,(e)=>{if(!n.o.parent)return false;sh.material.opacity=.6*Math.min(1,e.t*4,(1.5-e.t)*3);return e.t<1.5})});
 const P=[[.45,{aR:-1.6,aRz:1.2,aL:-1.6,aLz:-1.2,look:-.25,lean:-.1}],[.75,{aR:-1.3,aRz:.2,aRf:-1.8,aL:.1,aLz:-.2,look:0,lean:.1,crouch:.12}],[1.05,{aR:-.9,aRz:-.4,aRf:-1.8,aL:-.9,aLz:.4,aLf:-1.8,look:.1}],[1.35,{aR:-1.5,aRz:.1,aRf:-.6,aL:.1,look:-.1,lean:.05}]];
 P.forEach(([t,p])=>K.at(t,()=>{if(!n.o.parent)return;n.pose=p;sparkle(K,n.o.position.clone().add(K.V(0,1.4,0)),0xfff0a0,3,.4,.4);n.o.position.y=.12;K.at(.08,()=>{if(n.o.parent)n.o.position.y=0})}));
 healGlow(K,me,0xffe8a0,.8,1.0);K.at(1.1,()=>{if(me.o===o0)K.aura(me,.6,.25,0xfff0b0,0xffffff)});S3.ex(K,n,me,1.75,'run',{pre:'hallelujah',speed:7,tick:(n,t)=>{n.o.position.y=Math.abs(Math.sin(t*10))*.2}});return .9};

// Mako: Fight Club President (the card: Mako in the two-star uniform, gold dusters, rainbow sparkles): she charges in
// fists up and lets loose a flurry - left, right, left, right faster and faster - then a big uppercut with both fists,
// rainbow light bursting off every hit
MV.mako_fight_club=(K,me,foe)=>{const f=fwd(K,me),spot=spotBy(K,me,foe,.85),ent=beside(K,me,foe,2.6);const n=enter(K,'mako2',ent,spot,0,.38,28);n.full=true;n.rate=44;const RB=[0xff6a6a,0xffd06a,0x8aff8a,0x6ac8ff,0xc88aff];
 K.at(.4,()=>{face(n,K.chest(foe));n.pose={aR:-1.2,aRz:.3,aRf:-1.6,aL:-1.2,aLz:-.3,aLf:-1.6,crouch:.15,lean:.15}});
 for(let i=0;i<8;i++){const t=.5+i*.1-i*i*.003,R=i%2===0;K.at(t,()=>{if(!n.o.parent)return;n.pose=R?{aR:-1.55,aRz:-.05,aRf:0,aL:-1.1,aLz:-.3,aLf:-1.7,twist:-.3,lean:.25,crouch:.1}:{aL:-1.55,aLz:.05,aLf:0,aR:-1.1,aRz:.3,aRf:-1.7,twist:.3,lean:.25,crouch:.1};
  const p=K.chest(foe).add(K.V((Math.random()-.5)*.3,(Math.random()-.4)*.3,0));K.impact(.03,.8);K.knock(foe,.1,0);sparkle(K,p,RB[i%5],3,.2,.3);K.ring(p,RB[i%5],.25,.12,.7)})}
 K.at(1.32,()=>{if(n.o.parent)n.pose={aR:-.3,aRz:.2,aRf:-1.8,aL:-.3,aLz:-.2,aLf:-1.8,crouch:.35,lean:.2}});
 K.at(1.45,()=>{if(!n.o.parent)return;n.pose={aR:-2.8,aRz:.2,aRf:-.3,aL:-2.8,aLz:-.2,aLf:-.3,crouch:0,lean:-.1};n.o.position.y=.3;K.at(.15,()=>{if(n.o.parent)n.o.position.y=0});const p=K.chest(foe);K.impact(.12,2.2);K.knock(foe,1.2,.7,.3);for(let i=0;i<10;i++)sparkle(K,p,RB[i%5],1,.5,.5);K.ring(p,0xffffff,.8,.25,.7)});
 S3.ex(K,n,me,1.95,'leap',{h:4.5,dist:8});return .5};

// Barazo (the card: Barazo's face filling the frame, family crammed round him): he barrels in, rolls up a sleeve and
// produces a syringe almost as long as his forearm, jabs it into Ryuko's arm with a grin and pushes the plunger; she
// winces, then glows as it takes
MV.barazo=(K,me,foe)=>{const o0=me.o,spot=beside(K,me,foe,.7),ent=beside(K,me,foe,3.3);const n=enter(K,'barazo',ent,spot,0,.45,24);n.full=true;
 const syr=K.group(K.box(.08,.08,.36,0xe8f0f4,0,0,0),K.box(.05,.05,.2,0x8ad8a8,0,0,0),K.box(.02,.02,.16,0xd8dce4,0,0,.26),K.box(.04,.04,.12,0xc8ccd0,0,0,-.24),K.box(.12,.02,.02,0xc8ccd0,0,0,-.18));syr.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.47,()=>{if(!n.o.parent)return;face(n,K.chest(me));n.pose={aR:-1.2,aRz:.2,aRf:-1.4,look:-.1};n.o.updateMatrixWorld(true);K.add(syr,(e)=>{if(!n.o.parent)return false;n.o.updateMatrixWorld(true);syr.position.copy(n.b.aRf.localToWorld(K.V(0,-.42,.05)));syr.lookAt(K.chest(me).add(K.V(0,.1,0)));return e.t<1.1})});
 K.at(.75,()=>{if(n.o.parent)n.pose={aR:-1.4,aRz:-.1,aRf:-.4,lean:.2,look:.05}});K.at(.85,()=>{if(me.o!==o0)return;K.pose(me,{look:.2,lean:-.08,crouch:.06},.35);sparkle(K,K.chest(me).add(K.V(0,.15,0)),0x8ad8a8,4,.15,.3)});
 healGlow(K,me,0x8ad8a8,.95,.9);K.at(1.6,()=>{syr.parent&&syr.parent.remove(syr)});S3.ex(K,n,me,1.6,'walk',{pre:'bow',speed:3});return .85};

// Mataro (the card: Mataro scheming, sunglasses on his head): he sneaks round behind the enemy on tiptoe, dips a hand
// into it and comes away with its shield - a glowing plate - and legs it, cackling, the loot tucked under his arm
MV.mataro=(K,me,foe)=>{const f=fwd(K,me),sd=sideOf(K,me),ent=beside(K,me,foe,2.8),behind=foe.pos.clone().addScaledVector(f,.6).addScaledVector(sd,.5);const n=spawn(K,'mataro',ent,1);n.full=true;n.rate=30;
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=ease(clamp01(e.t/.7));n.o.position.lerpVectors(ent,behind,k);n.o.position.y=0;const dx=behind.x-ent.x,dz=behind.z-ent.z;n.o.rotation.y=Math.atan2(dx,dz);n.pose={crouch:.25,lean:.3,lL:Math.sin(e.t*16)*.5,lR:-Math.sin(e.t*16)*.5,aR:.3,aL:.3};return k<1});
 let loot=null;K.at(.75,()=>{if(!n.o.parent)return;face(n,K.chest(foe));n.pose={aR:-1.4,aRz:.2,aRf:-.3,lean:.2,crouch:.1}});
 K.at(.9,()=>{if(!n.o.parent)return;K.ring(K.chest(foe),0x8ad8ff,.6,.2,.7);loot=glowBox(K,.3,.36,.06,0x8ad8ff,0,0,0,.85);loot.castShadow=false;n.pose={aR:-.4,aRz:-.2,aRf:-1.4,lean:.1};
  K.add(loot,(e)=>{if(!n.o.parent)return false;n.o.updateMatrixWorld(true);loot.position.copy(n.b.aRf.localToWorld(K.V(0,-.3,.12)));return true})});
 K.at(1.1,()=>{if(!n.o.parent)return;const a=n.o.position.clone(),b=a.clone().add(K.V(3.4,0,0)).addScaledVector(f,-1.5);n.o.position.y=.1;K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.6);n.o.position.lerpVectors(a,b,k);n.o.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);n.pose={lean:.35,lL:Math.sin(e.t*22)*.7,lR:-Math.sin(e.t*22)*.7,aR:-.4,aRz:-.2,aRf:-1.4,look:-.2};if(k>=1){n.o.parent.remove(n.o);loot&&loot.parent&&loot.parent.remove(loot)}return k<1})});return .9};

// Guts (the card: the pug splatted flat): he scrambles in beside Ryuko; the enemy lets fly at her - and Guts bounds up
// into the air right in its path; it smacks into him, he squashes flat as a pancake, eyes bulging, and goes spinning
// away over the rooftops until he's a twinkle in the sky. Ryuko is untouched.
MV.guts=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),spot=me.pos.clone().addScaledVector(f,.75).addScaledVector(sideOf(K,me),.35),ent=beside(K,me,foe,2.4);const n=spawn(K,'guts',ent,1);n.rate=30;
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=ease(clamp01(e.t/.42));n.o.position.lerpVectors(ent,spot,k);n.o.position.y=Math.abs(Math.sin(e.t*22))*.06;n.o.rotation.y=Math.atan2(spot.x-ent.x,spot.z-ent.z);
  const run=Math.sin(e.t*34)*(1-k);n.b.paws.forEach((p,i)=>p.rotation.x=(i===0||i===3?1:-1)*run*.68);n.b.head.rotation.x=.12*Math.sin(e.t*30);n.b.tail.rotation.y=.28*Math.sin(e.t*33);return k<1});
 K.at(.44,()=>{if(n.o.parent)face(n,K.chest(foe))});
 // the enemy's shot: a pale-red wedge of force flying from it toward Ryuko's chest
 const a=K.chest(foe),b=K.chest(me),hitAt=a.clone().lerp(b,.62).setY(1.05);let bolt=null;
 K.at(.4,()=>{bolt=K.group(glowBox(K,.5,.12,.3,0xff8a9a,0,0,0,.9),glowBox(K,.3,.06,.18,0xffffff,0,0,0,.95));bolt.traverse(m=>{if(m.isMesh)m.castShadow=false});bolt.position.copy(a);bolt.lookAt(b);
  K.add(bolt,(e)=>{const k=clamp01(e.t/.4);bolt.position.lerpVectors(a,hitAt,k);if(Math.random()<.7){const s=fxBox(K,.06,.06,.06,0xffb0c0,.8);s.position.copy(bolt.position);K.add(s,(x)=>{s.material.opacity=.8*(1-x.t/.2);return x.t<.2})}return k<1})});
 // the leap: a crouch, then up in an arc to meet it at chest height
 K.at(.5,()=>{if(!n.o.parent)return;const p0=n.o.position.clone().setY(0);K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.3);if(e.t<.08){n.o.scale.set(1.1,.8,1.1);return true}n.o.scale.set(1,1.1,1);const spring=clamp01((e.t-.08)/.22);n.b.paws.forEach((p,i)=>p.rotation.x=(i<2?-.62:.47)*Math.sin(spring*Math.PI));n.b.head.rotation.x=-.22*Math.sin(spring*Math.PI);
  const u=ease(clamp01((e.t-.08)/.22));n.o.position.lerpVectors(p0,hitAt,u);n.o.position.y=hitAt.y*Math.sin(u*Math.PI/2)-.2*u;n.o.rotation.x=-.4*u;return k<1})});
 // the hit: he squashes flat round it, then is blasted away, tumbling, up and out of frame, a twinkle where he vanishes
 K.at(.8,()=>{if(!n.o.parent)return;const p=n.o.position.clone().add(K.V(0,.2,0));K.impact(.08,1.6);K.ring(p,0xffe0e8,.6,.2,.7);for(let i=0;i<6;i++)spray(K,p,i%2?0xffffff:0xffb0c0,.6);
  const st=n.o.position.clone(),dir=f.clone().negate().add(K.V(-.6,0,-.6)).normalize();n.b.head.scale.setScalar(1.25);
  K.add(K.group(),(e,dt)=>{if(!n.o.parent)return false;if(e.t<.12){n.o.scale.set(1.5,.35,1.4);return true}const t=e.t-.12;n.o.scale.set(1,1,1);
   n.o.position.copy(st).addScaledVector(dir,t*3.5).add(K.V(0,t*11,0));n.o.rotation.x-=dt*14;n.o.rotation.z+=dt*9;
   if(t>.75){const tw=n.o.position.clone();n.o.parent.remove(n.o);const g=glowBox(K,.25,.25,.05,0xfff4c8,0,0,0,.9);g.castShadow=false;g.position.copy(tw);K.add(g,(x)=>{g.rotation.z+=.2;g.scale.setScalar(1+Math.sin(x.t*12)*.3);g.material.opacity=.9*(1-x.t/.5);return x.t<.5});return false}return true})});
 healGlow(K,me,0xffe0b0,.9,.5);return .8};

// Satsuki & Bakuzan (the card: Satsuki in Junketsu, Bakuzan drawn, a gold streak cutting past): she strides in beside
// Ryuko, sets her feet and vanishes - a single gold line through the enemy - reappearing past it, Bakuzan already
// swung through; she flicks the blade and the enemy reels, slowed
MV.satsuki=(K,me,foe)=>{const f=fwd(K,me),sd=sideOf(K,me),spot=beside(K,me,foe,1.2),ent=beside(K,me,foe,3.4),past=foe.pos.clone().addScaledVector(f,1.3).addScaledVector(sd,.5);const n=enter(K,'satsuki',ent,spot,0,.5,22);n.full=true;n.rate=36;
 K.at(.52,()=>{if(!n.o.parent)return;face(n,K.chest(foe));n.pose={aL:-.5,aLz:.35,aLf:-.6,crouch:.25,lean:.3,twist:.4,lL:-.4,lR:.4}});
 // iai: her hand on the hilt at her left hip, blade laid back along her side; she draws and cuts flat across, and
 // is already past the enemy at the end of the draw; then a sharp downward flick (chiburi) and a low carry
 S3.sword.cut(K,n,[[.55,{h:[-.3,-.42,.25],d:[-.15,-.25,-1]}],[.82,{h:[-.25,-.35,.4],d:[-.3,-.2,-.9]}],[.86,{h:[.62,.28,.15],d:[.92,-.05,-.3],ease:'snap'}],[1.3,{h:[.5,.25,.45],d:[.6,.22,.75]}],
  [1.5,{h:[.38,-.22,.42],d:[.3,-.7,.6],ease:'snap'}],[1.75,{h:[.32,-.55,.12],d:[0,-.6,.8]}]],{friend:true,blend:.1,release:false});
 K.at(.85,()=>{if(!n.o.parent)return;const a=n.o.position.clone().add(K.V(0,1,0));after({o:n.o}.o?K:K,{o:n.o},.3,.5,.3);n.o.position.copy(past);n.o.rotation.y=Math.atan2(f.x,f.z);n.pose={aL:-.3,aLz:-.4,crouch:.3,lean:.25,twist:-.4,lL:-.5,lR:.5};
  const b=past.clone().add(K.V(0,1,0));const l=glowBox(K,.08,.08,a.distanceTo(b),0xffd060,0,0,0,.95);l.castShadow=false;l.position.copy(a).lerp(b,.5);l.lookAt(b);K.add(l,(e)=>{l.material.opacity=.95*(1-e.t/.4);l.scale.x=l.scale.y=1+e.t*3;return e.t<.4})});
 K.at(.9,()=>{const p=K.chest(foe);K.impact(.12,2);K.knock(foe,.5,.1);for(let i=0;i<5;i++)spray(K,p,i%2?0xffd060:WHITE,.8);K.pose(foe,{crouch:.2,lean:.25},1.2);K.flag(foe,'hold',.5)});
 // she straightens, flicks the blood off Bakuzan with one sharp downward snap and carries it low at her side, point forward
 K.at(1.3,()=>{if(n.o.parent)n.pose={...n.pose,aL:-.1,aLz:-.2,crouch:.08,lean:.05,twist:-.1}});K.at(1.6,()=>{if(n.o.parent)n.pose={...n.pose,aL:0,aLz:-.08,crouch:0,lean:0,twist:0}});S3.ex(K,n,me,1.95,'walk',{speed:2.8});return .9};

// Aikuro Mikisugi (the card: Aikuro sweeping his hair back, sparkles everywhere): he saunters in, sweeps a hand back
// through his hair in a burst of sparkles, rips his shirt off and flings it away, then levels his shotgun and blasts the
// enemy; sparkles drift onto Ryuko's blade, charging it
MV.nudist_beach=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),spot=beside(K,me,foe,1.25),ent=beside(K,me,foe,3.4);const n=enter(K,'aikuro',ent,spot,0,.5,22);n.full=true;n.rate=34;
 K.at(.52,()=>{if(!n.o.parent)return;face(n,K.chest(foe).lerp(n.o.position,.3));n.pose={aR:-2.6,aRz:-.3,aRf:-1.6,look:-.2,lean:-.1,twist:.3};sparkle(K,n.o.position.clone().add(K.V(0,1.7,0)),0xffffff,6,.5,.5);sparkle(K,n.o.position.clone().add(K.V(0,1.7,0)),0xfff0a0,4,.6,.5)});
 K.at(.9,()=>{if(!n.o.parent)return;n.pose={aR:-.6,aRz:1.3,aRf:-.3,aL:-.6,aLz:-1.3,aLf:-.3,look:-.15,lean:-.12};n.b.shirt.visible=false;n.o.updateMatrixWorld(true);const sh=K.box(.5,.5,.06,0xf4f4f0,0,0,0);sh.castShadow=false;const p=n.o.position.clone().add(K.V(0,1.25,0)),v=K.V(.6,2.2,-.8);sh.position.copy(p);K.add(sh,(e,dt)=>{v.y-=4*dt;sh.position.addScaledVector(v,dt);sh.rotation.x+=.2;sh.rotation.z+=.15;return e.t<1});for(let i=0;i<10;i++)sparkle(K,n.o.position.clone().add(K.V(0,1.25,0)),i%2?0xffffff:0xfff0a0,1,.6,.5)});
 K.at(1.2,()=>{if(!n.o.parent)return;n.b.gun.visible=true;face(n,K.chest(foe));n.pose={aR:-1.5,aRz:0,aRf:-.05,aL:-1.4,aLz:.5,aLf:-.6,twist:-.3,lean:.05}});
 K.at(1.45,()=>{if(!n.o.parent)return;n.o.updateMatrixWorld(true);const a=n.b.gun.localToWorld(K.V(0,.02,.6)),b=K.chest(foe);for(let i=0;i<7;i++){const s=fxBox(K,.06,.06,.06,0xffd890,.95);s.castShadow=false;const tg=b.clone().add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.5,(Math.random()-.5)*.3));s.position.copy(a);K.add(s,(e)=>{s.position.lerpVectors(a,tg,clamp01(e.t/.12));return e.t<.14})}
  const fl=kiBall(K,.18,0xffa040,0xfff0c0);fl.position.copy(a);K.add(fl,(e)=>{fl.scale.setScalar(1+e.t*4);fl.traverse(m=>{if(m.material)m.material.opacity=Math.max(0,.9-e.t*6)});return e.t<.15});K.at(.12,()=>{K.impact(.1,1.8);K.knock(foe,.8,.15);for(let i=0;i<6;i++)spray(K,b,i%2?0xffd890:WHITE,.8)});n.pose={aR:-1.9,aRz:0,aRf:-.2,aL:-1.6,aLz:.5,aLf:-.6,lean:-.15}});
 K.at(1.6,()=>{if(me.o!==o0)return;const t=tipOf(K,me,.5);for(let i=0;i<5;i++)sparkle(K,t,0xfff0a0,1,.3,.4);K.aura(me,.4,.2,0xffe0a0,0xffffff)});S3.ex(K,n,me,2.0,'leap',{pre:'flex',h:4,dist:7,spin:1});return 1.57};

// Tsumugu Kinagase (the card: Tsumugu sighting down his big white gun): he drops to one knee beside Ryuko, shoulders
// the seam-ripper gun and fires a long thread-cutting dart that punches clean through the enemy, a shock ring where it
// goes in, then racks the gun and stands
MV.tsumugu=(K,me,foe)=>{const f=fwd(K,me),spot=beside(K,me,foe,1.3),ent=beside(K,me,foe,3.4);const n=enter(K,'tsumugu',ent,spot,0,.45,22);n.full=true;n.rate=34;
 K.at(.48,()=>{if(!n.o.parent)return;face(n,K.chest(foe));n.pose={aR:-1.4,aRz:.05,aRf:-.3,aL:-1.3,aLz:.5,aLf:-.7,crouch:.4,lR:-1.2,lL:.6,look:.1,twist:-.15}});
 K.at(.95,()=>{if(!n.o.parent)return;n.o.updateMatrixWorld(true);const a=n.b.gun.localToWorld(K.V(0,.02,.78)),b=K.chest(foe),c=b.clone().add(b.clone().sub(a).normalize().multiplyScalar(2.2));
  const d=K.group(K.box(.06,.06,.5,0xd8dce4,0,0,0),K.cone(.05,.16,0xf4f4f8,0,0,.33,4).rotateX(Math.PI/2),K.box(.14,.14,.04,RED,0,0,-.24));d.traverse(m=>{if(m.isMesh)m.castShadow=false});d.position.copy(a);d.lookAt(b);
  K.add(d,(e)=>{const k=clamp01(e.t/.3);d.position.lerpVectors(a,c,k);if(Math.random()<.9){const s=fxBox(K,.05,.05,.05,0xe8ecf4,.7);s.position.copy(d.position);K.add(s,(x)=>{s.material.opacity=.7*(1-x.t/.25);return x.t<.25})}return k<1});
  n.pose={aR:-1.7,aRz:.05,aRf:-.3,aL:-1.5,aLz:.5,aLf:-.7,crouch:.4,lR:-1.2,lL:.6,lean:-.15}});
 K.at(1.08,()=>{const p=K.chest(foe);K.impact(.12,2);K.knock(foe,.9,.15);K.ring(p,0xe8ecf4,.7,.2,.7);for(let i=0;i<6;i++)spray(K,p,i%2?RED:WHITE,.9);streaks(K,p,fwd(K,me),5,0xe8ecf4,1)});
 K.at(1.35,()=>{if(n.o.parent)n.pose={aR:-.9,aRz:.1,aRf:-1.2,aL:-1.1,aLz:.4,aLf:-.8,crouch:0}});S3.ex(K,n,me,1.85,'leap',{h:3.2,dist:7});return 1.08};

// Junketsu (the card: Ryuko clad in Junketsu, sitting on the rubble): white light wraps her - Junketsu closes over her
// body, the white fins rising off her shoulders - she stands tall behind a shimmering white barrier, sharpened, and
// after a moment it peels away and Senketsu is back
MV.junketsu=(K,me)=>{S3.tj.body(K,me,[[.5,{crouch:.15,lean:.12,twist:-.2,lL:-.2,lR:.18}],[1.6,{crouch:.15,lean:.12,twist:-.2,lL:-.2,lR:.18}],[2.0,{}]]);let o0=me.o;hold(K,me,2.6);let back=null;
 K.at(.1,()=>{if(me.o!==o0)return;ribbons(K,me,JW,6,.45);K.lamp(0xc8d8ff,(e)=>e.t<2.2&&[K.chest(me),e.t<.3?e.t:Math.max(0,.3-(e.t-1.6)*.5)],.5)});
 K.at(.5,()=>{if(me.o!==o0)return;back=tempForm(K,me,'ryuko_junketsu');o0=me.o;K.ring(K.chest(me),JB,.9,.3,.7);
  const sh=S3.kit.mesh(new S3.kit.T.SphereGeometry(1.05,32,20),S3.kit.bubble(0xe8f0ff,.2));sh.material.flatShading=true;sh.material.depthWrite=false;sh.castShadow=false;K.add(sh,(e)=>{if(me.o!==o0&&!back)return false;sh.position.copy(me.pos).add(K.V(0,.85,0));sh.scale.set(.8,1.1,.8);sh.material.opacity=.2*Math.min(1,e.t*4,(1.9-e.t)*3)+Math.sin(e.t*12)*.03;return e.t<1.9})});
 K.at(.55,()=>K.pose(me,{aR:-.3,aRz:.3,aRf:-.4,aL:-.6,aLz:-.2,aLf:-1.4,look:-.15,lean:-.05,sw:-.9},1.6));
 K.at(2.3,()=>{if(back&&back()){ribbons(K,me,RED,4,.4);mist(K,me.pos.clone().add(K.V(0,.8,0)),4,0xe8f0ff,.3,.4)}});return .6};

// Fiber Lost (the card: a pale life-fibre creature bursting apart into black shreds): one of the pale Covers lurches up
// out of the ground beside her - and bursts apart; its black shreds swirl round Ryuko and knit into a woven shell of red
// thread that settles into her, mending her over time
MV.fiber_lost=(K,me,foe)=>{const o0=me.o,p=beside(K,me,foe,1.3);const c=K.group();const W=0xf0ece4,W2=0xd8d0c4;c.add(K.box(.5,.7,.35,W,0,1.0,0),K.box(.4,.4,.35,W2,0,.45,0),K.box(.3,.3,.3,W,0,1.55,.02),K.box(.16,.08,.02,0x2a1a1a,0,1.55,.175));
 for(const s of [-1,1]){const a=K.box(.14,.7,.14,W2,s*.34,.95,.05);a.rotation.z=s*.3;c.add(a)}c.position.copy(p).setY(-1.8);c.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.add(c,(e)=>{c.position.y=e.t<.5?-1.8+ease(e.t/.5)*1.8:0;c.rotation.z=Math.sin(e.t*14)*.06;return e.t<.8});K.at(.05,()=>K.dust(p,5,.3,0x7a6a5a,.8));
 K.at(.8,()=>{if(me.o!==o0)return;const m=p.clone().add(K.V(0,1,0));K.impact(.06,1.2);K.ring(m,W,.7,.2,.7);const S=[];for(let i=0;i<22;i++){const s=fxBox(K,.06,.06,.25,i%3?0x141418:W2,.95);s.castShadow=false;s.position.copy(m);S.push([s,K.V((Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3),Math.random()*6.28])}
  S.forEach(([s,v,a0],i)=>K.add(s,(e,dt)=>{if(e.t<.35){s.position.addScaledVector(v,dt);s.rotation.x+=.3}else{const k=clamp01((e.t-.35)/.6),a=a0+e.t*8,r=.75*(1-k*.6);const tg=me.pos.clone().add(K.V(Math.cos(a)*r,.3+(i%6)*.25,Math.sin(a)*r));s.position.lerp(tg,.18);s.lookAt(me.pos.clone().add(K.V(0,s.position.y-me.pos.y,0)));if(k>.4&&s.material.color.getHex()===0x141418)s.material.color.setHex(RED)}s.material.opacity=e.t>.85?.95*(1-(e.t-.85)/.15):.95;return e.t<1}))});
 K.at(1.7,()=>{if(me.o===o0)K.aura(me,.5,.2,RED,0xffd0d8)});healGlow(K,me,0xff8a9a,1.75,.9);return .8};

// ---------- win ----------
// Ryuko's win: she rests the Scissor Blade across her shoulders behind her neck, both wrists hooked over it, and grins
S3.wins=S3.wins||{};S3.wins.ryuko=(K,me)=>{if(me.fig!=='ryuko'&&me.fig!=='ryuko_kamui')K.setFig(me,baseOf(me));K.pose(me,{aR:-2.6,aRz:.9,aRf:-1.6,sw:-1.3,swz:1.4,aL:-2.5,aLz:-.9,aLf:-1.7,look:-.1,lean:-.05,lR:.15,lL:-.1});
 K.add(K.group(),(e)=>{if(!me.b||!me.b.body)return false;me.b.head.rotation.z=Math.sin(e.t*2)*.06;return e.t<3})};
S3.wins.ryuko_kamui=S3.wins.ryuko_junketsu=S3.wins.ryuko_kisaragi=S3.wins.ryuko;

S3.meta=Object.assign(S3.meta||{},{scissor_blade:{d:.36,len:1.6},croquettes:{d:.9,len:1.6,k:'quick'},senketsu:{d:1.12,len:2.4},blood_feed:{d:.5,len:1.7,k:'quick'},shippu:{d:.9,len:2.1},senjin:{d:.88,len:2.0},
 rampage:{d:1.3,len:3.0,k:'big'},decapitation:{d:.76,len:2.0,k:'big'},twin_scissors:{d:.64,len:1.9},kisaragi:{d:1.95,len:3.3,k:'big'},fiber_rend:{d:1.05,len:2.1},mako:{d:.9,len:2.3,k:'quick'},mako_fight_club:{d:.5,len:2.4},
 barazo:{d:.85,len:2.2,k:'quick'},mataro:{d:.9,len:2.0},guts:{d:.8,len:2.5},satsuki:{d:.9,len:2.6},nudist_beach:{d:1.57,len:2.8},tsumugu:{d:1.08,len:2.5},junketsu:{d:.6,len:2.6},fiber_lost:{d:.8,len:2.0}});
S3.ry={scissor,ryBody,ryHair,kamuiParts,junketsuParts,senEye,toKamui,ribbons,tipOf};
})();
