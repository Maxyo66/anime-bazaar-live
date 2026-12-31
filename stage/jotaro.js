// Jotaro Kujo on the pixel stage (JoJo's Bizarre Adventure: Stardust Crusaders): Jotaro, Star Platinum, and one staged
// move per card for his own cards; his friends and their Stands live in crusaders.js.
// Look (anime): very tall (195 cm), green eyes, a black cap that runs straight into his hair at the back, a gold plate
// with a pin on its front; a long black gakuran to the knees with a high collar and a gold chain hanging from the left
// side of the collar, a grey shirt, two belts, black trousers. Star Platinum: a huge muscular Stand with purple skin,
// long wild black hair, a red scarf, a headband, gold-and-white shoulder pads, wrist guards and a loincloth; it bursts
// out of Jotaro, floats in front of him and punches faster than the eye. No text, no full-screen flashes; time stop is a
// soft grey-violet wash.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fr||!S3.dn||!S3.jw)return;const F=S3.figs,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,spawn,face,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;
const {streaks,punchKeys,REST}=S3.dk;const {after,sparkle,person,cap,ghostMesh}=S3.sai;const {glowBox}=S3.jw;const {runTo}=S3.dn;
const SK=0xf0d4bc,SK2=0xd8b496,GAK=0x1c2030,GAK2=0x2a3046,SHIRT=0x3c4a4a,HAT=0x1a1a22,GOLD=0xe0b840,BLK=0x16161c,WHITE=0xffffff;
const SPS=0x8a6ec0,SPS2=0x6e54a4,SPH=0x15151c,SCARF=0xc8283a,SPG=0xe8c050,SPW=0xf0ece4,SPEYE=0x4ad8c8;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
const sideOf=(K,me)=>{const f=fwd(K,me);return K.V(f.z,0,-f.x)};
// one hand buried in his coat pocket, the other loose: his resting stance
const POCKET={aR:.2,aRz:.15,aRf:-.55,lean:-.03,look:.05};

// ---------- Jotaro ----------
// the gakuran's long skirt: panels hinged at the waist (each hangs from its own pivot, so a flare swings it OUT from the
// waist like cloth, never round its own middle), open at the front
function coatTails(K,b,col,col2,len=.62,open=.55){const sk=K.group();sk.position.y=.06;b.body.add(sk);const H=[];
 const panel=(x,z,ry,w,c,base)=>{const piv=K.group();piv.position.set(x,0,z);piv.rotation.y=ry;sk.add(piv);const h=K.group();h.rotation.x=base;piv.add(h);h.add(K.box(w,len,.03,c,0,-len/2,0));h.userData.base=base;H.push(h)};
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;if(Math.cos(a)>Math.cos(open))continue;panel(Math.sin(a)*.19,Math.cos(a)*.135,a,.12,i%2?col:col2,-.06)}
 for(const sd of [-1,1])panel(sd*.15,.12,sd*.5,.09,col,-.04);sk.userData.h=H;b.tails=sk;return sk}
function jotaroBuild(K){const SKJ=0xeac2a2;const {g,b}=person(K,{top:GAK,pants:GAK,sleeve:GAK,cuff:GAK2,hand:SKJ,skin:SKJ,shoe:0x3a2a22,hip:.92,legH:.88,neck:.74,eye:0x2e8a6e,eh:.024,brow:BLK,browTilt:-.24,mouth:0x8a5a4a,mw:.055,nose:0xd4a888,bw:.44,bd:.25});
 // the coat: broad square shoulders, open down the front over a dark shirt
 b.body.add(K.box(.46,.52,.26,GAK,0,.3,0),K.box(.15,.44,.012,SHIRT,0,.3,.131));for(const sd of [-1,1])b.body.add(K.box(.08,.5,.03,GAK2,sd*.1,.3,.136),K.box(.13,.1,.28,GAK,sd*.2,.52,0));
 // the tall stiff stand-up collar: back and sides rise up round the neck to the jaw, open in a V at the front
 b.body.add(K.box(.3,.22,.05,GAK,0,.66,-.12));for(const sd of [-1,1]){const c=K.box(.05,.2,.22,GAK2,sd*.15,.65,-.01);c.rotation.y=sd*.12;b.body.add(c);const f=K.box(.08,.18,.05,GAK,sd*.1,.64,.11);f.rotation.y=-sd*.5;b.body.add(f)}
 // the gold chain hangs from the collar on his LEFT side, drooping across the chest
 const ch=K.group();b.body.add(ch);for(let i=0;i<10;i++){const u=i/9;const m=K.box(.03,.03,.02,GOLD,.13-u*.03,.6-u*.38,.15+Math.sin(u*Math.PI)*.02);m.castShadow=false;ch.add(m)}ch.add(K.box(.045,.045,.025,GOLD,.1,.21,.155));
 // two belts slung at the waist, one level, one slanting, a plain buckle
 b.body.add(K.box(.47,.045,.27,0x2a2a30,0,.07,0));{const bl=K.box(.48,.045,.275,0x3a3a42,0,.025,0);bl.rotation.z=.12;b.body.add(bl);b.body.add(K.box(.06,.055,.02,0xd8d8e0,.06,.035,.145))}
 coatTails(K,b,GAK,GAK2,.7,.5);
 for(const f of [b.aLf,b.aRf])if(f)f.add(K.box(.15,.07,.16,GAK2,0,-.28,0));
 // the face: heavy straight brows pulled low, narrow eyes in the shadow of the peak, a square jaw
 b.head.add(K.box(.285,.035,.012,0xb08a70,0,.245,.137),K.box(.2,.03,.02,SKJ,0,.02,.12));for(const sd of [-1,1]){const br=K.box(.1,.026,.022,BLK,sd*.07,.198,.14);br.rotation.z=sd*.22;b.head.add(br);b.head.add(K.box(.02,.1,.012,0xd4a888,sd*.13,.06,.12))}
 // the cap: a tall dark crown with a short peak, the gold plate and the hand pin on the front; at the back it doesn't
 // end - it tears into his black hair, which juts out behind in big jagged points
 const H=K.group();const cr=K.cyl(.17,.158,.16,HAT,0,.355,-.005,10);cr.scale.z=.96;H.add(cr,K.box(.33,.02,.3,HAT,0,.278,0));
 {const pk=K.box(.28,.03,.1,HAT,0,.275,.17);pk.rotation.x=.18;H.add(pk)}H.add(K.box(.13,.07,.02,GOLD,0,.36,.162),K.box(.045,.05,.015,0xd8d8e0,-.075,.355,.16),K.box(.03,.035,.016,GOLD,.075,.36,.158));
 for(let i=0;i<11;i++){const a=-1.5+i/10*3.0,r=.15;const y0=.3+(i%2)*.05;H.add(strand(K,i%2?BLK:HAT,[[Math.sin(a)*r,y0,-Math.cos(a)*r*.9],[Math.sin(a)*.22,y0-.04,-Math.cos(a)*.24],[Math.sin(a)*.27,y0-.1+(i%3)*.03,-Math.cos(a)*.32]],.065,.01))}
 for(const sd of [-1,1]){H.add(strand(K,BLK,[[sd*.15,.27,.02],[sd*.17,.18,.03],[sd*.16,.1,.05]],.045,.012),strand(K,HAT,[[sd*.15,.26,-.08],[sd*.2,.16,-.12],[sd*.24,.08,-.16]],.05,.01))}
 b.hair=H;b.head.add(H);g.userData.b=b;return g}
F.jotaro={height:1.95,build:jotaroBuild};

// ---------- Star Platinum ----------
function spBuild(K){const {g,b}=person(K,{top:SPS,pants:SPS2,sleeve:SPS,cuff:SPG,hand:SPS,skin:SPS,shoe:SPS2,hip:1.0,legH:.95,neck:.8,eye:SPEYE,eh:.035,brow:SPH,browTilt:-.16,mouth:0x5a3a6a,mw:.07,bw:.46,bd:.27});
 // heavy chest and abs, the belt and loincloth, gold-and-white shoulder pads, wrist guards, a red scarf
 b.body.add(K.box(.5,.32,.29,SPS,0,.42,0),K.box(.2,.14,.02,SPS2,-.11,.46,.146),K.box(.2,.14,.02,SPS2,.11,.46,.146));for(let i=0;i<3;i++)for(const sd of [-1,1])b.body.add(K.box(.09,.07,.02,SPS2,sd*.05,.27-i*.08,.136));
 b.body.add(K.box(.46,.07,.29,0x3a2a4a,0,.06,0),K.box(.08,.08,.02,SPG,0,.06,.15));const lc=K.box(.2,.4,.02,0xd8d0c8,0,-.16,.15);b.body.add(lc);b.cloth=lc;
 for(const [a,sd] of [[b.aL,-1],[b.aR,1]])if(a){a.add(K.box(.22,.1,.24,SPG,0,.01,0),K.box(.2,.05,.22,SPW,0,.075,0));}
 for(const f of [b.aLf,b.aRf])if(f){f.add(K.box(.155,.08,.165,SPG,0,-.26,0),K.box(.16,.025,.17,SPW,0,-.21,0))}
 for(const k of ['lLk','lRk'])if(b[k])b[k].add(K.box(.17,.08,.19,SPG,0,-.06,0));
 const sc=K.group(K.box(.34,.08,.3,SCARF,0,.62,0),K.box(.1,.32,.04,SCARF,-.13,.5,-.14),K.box(.1,.26,.04,0xa81e2e,-.05,.46,-.15));b.body.add(sc);b.scarf=sc;
 // long wild black hair streaming back, a headband with a gold stud
 const H=K.group(cap(K,SPH,1.06,.28));H.add(K.box(.31,.045,.28,0xd8d0c8,0,.25,0),K.box(.05,.05,.02,SPG,0,.25,.145));
 for(let i=0;i<8;i++){const x=-.13+i*.037;H.add(strand(K,SPH,[[x,.33,.1],[x*1.3,.31,.16],[x*1.5,.24,.17]],.035,.015))}
 for(let i=0;i<13;i++){const a=-1.7+i/12*3.4;H.add(strand(K,i%2?SPH:0x22222c,[[Math.sin(a)*.16,.3,-Math.cos(a)*.1],[Math.sin(a)*.22,.26,-Math.cos(a)*.24],[Math.sin(a)*.25,.12,-Math.cos(a)*.38],[Math.sin(a)*.24,-.05,-Math.cos(a)*.46]],.06,.02))}
 b.hair=H;b.head.add(H);b.head.add(K.box(.2,.02,.01,0x5a3a7a,0,.105,.137));g.userData.b=b;return g}
F.starplat={height:2.05,build:spBuild};

// ---------- shared Stand helpers ----------
// a Stand rises out of its user: it fades in through the user's body and slides to its spot (o.at: in front, toward the
// foe, offset a little to the screen side so both read), floating, facing the target; n.float keeps it bobbing
// STANDCHAIN-1220 (the owner 12-20: "a lot of jotaros attacks spawn more than one star platinum at once if we could find a way
// to keep it out instead of spawning two and have it chain the animations"). A user has one Stand of each kind: when a
// move calls its Stand while the last one is still out (or lingering after its move), that same Stand glides to the new
// spot and plays the new move, instead of a second one coming out. After a move sends it back it lingers a moment, so
// moves in a row chain on one Stand; only when no move takes it over does it slide home into its user.
// It never passes through its user (TOUCH-1225): it fades in beside their shoulder, a little behind, and glides round them.
const SIDE_R=.8;
function round(a,b,c,k,out){const ax=a.x-c.x,az=a.z-c.z,bx=b.x-c.x,bz=b.z-c.z,dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz,u=l?clamp01(-(ax*dx+az*dz)/l):0;out.lerpVectors(a,b,k);
 if(Math.hypot(ax+dx*u,az+dz*u)>=Math.min(SIDE_R,Math.hypot(ax,az),Math.hypot(bx,bz))-.01)return out;
 const a0=Math.atan2(ax,az);let d=Math.atan2(bx,bz)-a0;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;const r=Math.max(SIDE_R*.9,Math.hypot(ax,az)*(1-k)+Math.hypot(bx,bz)*k),w=a0+d*k;out.x=c.x+Math.sin(w)*r;out.z=c.z+Math.cos(w)*r;return out}
// the spot at the user's shoulder on the side of point p
function shoulder(K,base,f,p){const sx=f.z,sz=-f.x,s=(p.x-base.x)*sx+(p.z-base.z)*sz<0?-1:1;return base.clone().add(K.V(sx*s-f.x*.45,0,sz*s-f.z*.45).normalize().multiplyScalar(SIDE_R))}
function standOut(K,user,fig,foe,o={}){const f=o.f||fwd(K,user),sd=K.V(f.z,0,-f.x),Y=(S3.view&&S3.view.yaw!=null)?S3.view.yaw:Math.PI/4,r=K.V(Math.cos(Y),0,-Math.sin(Y));if(sd.dot(r)<0)sd.negate();
 const key='stand_'+fig,live=user[key],keep=live&&live.o&&live.o.parent&&!live.home;
 const base=(user.pos||user.o.position).clone(),to=o.to||base.clone().addScaledVector(f,o.fwd??.75).addScaledVector(sd,o.side??.35),from=keep?live.o.position.clone():shoulder(K,base,f,to);
 let n;if(keep){n=live;n.gone=false;n.pinned=false;n.noFace=false;n.pose={...REST}}else{n=spawn(K,fig,from.clone(),1);n.o.userData.noSep=1;n.o.userData.stand=1;(S3.standUser||(S3.standUser=new WeakMap())).set(n.o,user);n.full=true;S3.ex.fadeTo(n,1);n.o.rotation.y=Math.atan2(f.x,f.z);user[key]=n}
 n.rate=o.rate||26;n.float=o.y??.18;const tok=n.tok=(n.tok||0)+1,y0=from.y;const d=keep?Math.max(o.d||.28,.25):(o.d||.28);
 K.add(K.group(),(e)=>{if(!n.o.parent||n.tok!==tok)return false;const k=ease(clamp01(e.t/d));if(!n.pinned){round(from,to,base,k,n.o.position);n.o.position.y=y0+(n.float-y0)*k+Math.sin(e.t*2.4)*.035*k}if(!keep)S3.ex.fadeTo(n,1-Math.min(1,e.t/d)*.92);if(foe&&!n.noFace)face(n,K.chest(foe));return !n.gone});
 const H=n.b&&n.b.hair;if(!keep&&H&&o.wind!==false)K.add(K.group(),(e)=>{if(!n.o.parent)return false;H.rotation.x=Math.sin(e.t*5)*.05-.04;return true});return n}
// ...and goes back to its user: glides home to their shoulder and fades out there
function standIn(K,n,user,t0,d=.3,linger=.75){const tok=n.tok;K.at(t0,()=>{if(!n.o.parent||n.tok!==tok)return;n.pose={...REST};
 // lingers where it is for a moment (a following move takes it over from here), then glides home and fades
 K.at(linger,()=>{if(!n.o.parent||n.tok!==tok)return;n.gone=true;n.home=true;const a=n.o.position.clone(),h=(user.pos||user.o.position).clone(),to=shoulder(K,h,user.pos?fwd(K,user):K.V(Math.sin(user.o.rotation.y),0,Math.cos(user.o.rotation.y)),a).setY(.1);K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(n.tok!==tok){n.home=false;return false}const k=ease(clamp01(e.t/d));round(a,to,h,k,n.o.position);S3.ex.fadeTo(n,.08+k*.92);if(k>=1){n.o.parent.remove(n.o);return false}return true})})})}
// a faint coloured glow round a Stand (its spirit energy)
function standGlow(K,n,col,dur){const g=S3.kit.mesh(new S3.kit.T.SphereGeometry(1,32,20),S3.kit.bubble(col,.12));g.castShadow=false;g.material.depthWrite=false;g.scale.set(.55,(n.h||2)*.56,.4);
 g.position.copy(n.o.position);K.add(g,(e)=>{if(!n.o.parent)return false;g.position.copy(n.o.position).add(K.V(0,(n.h||2)*.5,0));g.material.opacity=.1+Math.sin(e.t*6)*.03;return e.t<dur})}
// the rush: real arms alternate as fast as they can go, and round them a blur of afterimage fists - a forearm and a big
// fist each, shooting out and back at its own phase - pound the target; little shock rings pop on it
function rush(K,n,foe,t0,dur,o={}){const col=o.ghost||o.skin||0xb89ae8,fist=o.ghost||o.fist||0xc8b0f4,cuff=o.cuff||SPG,N=o.n||10,rate=o.rate||9,op=o.op||.72,reach=o.reach||1.6;const arms=[];
 for(let i=0;i<N;i++){const g=K.group();const fa=K.box(.13,.13,1,col);fa.material=K.BM(col,op);fa.position.z=.5;const fs=K.box(.26,.26,.26,fist);fs.material=K.M(fist);fs.material.transparent=true;fs.add(K.box(.27,.08,.1,o.knuck||0x6a4a9a,0,.06,.1),K.box(.1,.1,.1,o.knuck||0x6a4a9a,.13,-.04,.02));fs.position.z=1.02;const cf=K.box(.15,.06,.15,cuff);cf.material=K.BM(cuff,op);cf.position.z=.82;g.add(fa,fs,cf);g.traverse(m=>{if(m.isMesh)m.castShadow=false});g.visible=false;arms.push([g,fa,fs,cf,(i*.6180339)%1,(Math.random()-.5)*.5,(Math.random()-.5)*.55])}
 K.at(t0,()=>{if(!n.o.parent)return;const A=K.group();arms.forEach(a=>A.add(a[0]));K.add(A,(e)=>{if(!n.o.parent||!foe)return false;n.o.updateMatrixWorld(true);const sh=n.o.localToWorld(K.V(0,(n.h||2)*.72,.15)),tg=K.chest(foe);const fw=tg.clone().sub(sh);const L=Math.min(reach+.3,fw.length());fw.normalize();const s=K.V(fw.z,0,-fw.x).normalize();
   const live=e.t<dur;arms.forEach(([g,fa,fs,cf,ph,dx,dy],i)=>{const p=(e.t*rate+ph)%1,x=Math.sin(p*Math.PI);g.visible=live;const st=sh.clone().addScaledVector(s,(i%2?.28:-.28)+dx*.5).add(K.V(0,dy*.3,0));const en=tg.clone().addScaledVector(s,dx*2.0).add(K.V(0,dy*1.6,0)).addScaledVector(fw,-.42-.25*Math.max(0,1-Math.abs(dx)*2-Math.abs(dy)));const ln=Math.max(.05,st.distanceTo(en)*(.25+x*.75));
    g.position.copy(st);g.lookAt(en);fa.scale.z=ln*.9;fa.position.z=ln*.45;cf.position.z=ln*.82;fs.position.z=ln;const o2=op*(.5+.5*x);fa.material.opacity=o2*.45;cf.material.opacity=o2*.7;fs.material.opacity=x>.25?.95:.5;fs.visible=live&&x>.12});
   // the real arms pump in counter-time
   const ph=Math.floor(e.t*rate*2)%2;if(live)n.pose={...n.pose,aR:ph?-1.57:-1.1,aRz:ph?-.1:.25,aRf:ph?0:-1.2,aL:ph?-1.1:-1.57,aLz:ph?-.25:.1,aLf:ph?-1.2:0,twist:ph?-.25:.25,lean:.15};
   return live})});
 // impacts all through the rush, the target rocked back a little each time
 const k=Math.floor(dur*(o.hits||14));for(let i=0;i<k;i++)K.at(t0+.05+i*dur/k,()=>{if(!n.o.parent)return;const p=K.chest(foe).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.6,(Math.random()-.5)*.4));K.ring(p,o.ring||0xf4eaff,.28,.12,.75);if(i%3===0){K.impact(.015,.7);spray(K,p,o.spark||0xe8dcff,.4)}K.knock(foe,.08,0);K.pose(foe,{lean:-.2,look:-.25},.15)})}
// time stop: a dome of slowed light spreads out of the user across the stage; inside it every colour sinks toward a
// pale grey-violet, the target hangs in a grey shell, motes in the air stop dead; then the dome shrinks back and time
// runs on (soft opacity ramps only, never a flash)
function timeStop(K,user,foe,t0,dur,o={}){const T=K.T,col=o.col||0xb0a8d0;K.at(t0,()=>{const c=K.chest(user);const sp=S3.kit.mesh(new S3.kit.T.SphereGeometry(1,32,20),S3.kit.bubble(col,.0));sp.material.side=T.DoubleSide;sp.material.depthWrite=false;sp.castShadow=false;sp.position.copy(c);sp.renderOrder=6;
  K.add(sp,(e)=>{const g=e.t<.6?ease(e.t/.6):e.t>dur-.4?Math.max(.01,1-ease((e.t-dur+.4)/.4)):1;sp.scale.setScalar(Math.max(.01,g*16));sp.material.opacity=e.t<.6?.3*(1-e.t/.6)+.05:e.t>dur-.4?.05+.25*clamp01((e.t-dur+.4)/.4)*(1-clamp01((e.t-dur+.2)/.2)):.05;return e.t<dur});
  K.lamp(o.lamp||0x8a86a8,(e)=>e.t<dur&&[c.clone().add(K.V(0,3,0)),e.t<.5?e.t/.5*.7:e.t<dur-.4?.7:Math.max(0,.7-(e.t-dur+.4)/.4*.7)],.4);
  if(foe&&foe.o){const gh=ghostMesh(K,foe.o,.5,0);gh.material=K.BM(o.shell||0xc4c2d4,.5);gh.material.depthWrite=false;gh.renderOrder=5;gh.scale.setScalar(1.02);K.at(.35,()=>K.add(gh,(e)=>{gh.material.opacity=e.t<dur-.7?.45:Math.max(0,.45-(e.t-dur+.7)*2);return e.t<(o.shellEnd||dur-.4)}));
   K.at(.35,()=>{K.flag(foe,'hold',dur-.5);foe.vel.set(0,0,0)})}
  for(let i=0;i<30;i++){const s=fxBox(K,.06,.06,.06,0xe8e4f4,.8);s.position.copy(c).add(K.V((Math.random()-.5)*7,(Math.random()-.4)*3,(Math.random()-.5)*7));if(s.position.y<.1)s.position.y=.1+Math.random();const v=K.V((Math.random()-.5)*.6,-.2,(Math.random()-.5)*.6);
   K.add(s,(e,dt)=>{const run=e.t<.4||e.t>dur-.4;if(run)s.position.addScaledVector(v,dt);s.material.opacity=e.t<.4?.8*e.t/.4:e.t>dur-.3?Math.max(0,.8*(1-(e.t-dur+.3)/.3)):.8;return e.t<dur})}})}

// ---------- Jotaro's moves ----------
// Star Finger (the card: Star Platinum's index and middle fingers shooting out like a spear): Jotaro stays well back;
// Star Platinum rises out of him, draws its right hand back with two fingers straight, then jabs - the two fingers shoot
// out metres long and stab the enemy, and snap back
MV.star_finger=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.6);swing(K,me,[[0,REST],[.2,{...POCKET,aL:-.2,aLz:-.15,look:.05}],[1.35,{...POCKET}],[1.55,REST]],{hold:.05,rate:20});
 const n=standOut(K,me,'starplat',foe,{fwd:.7,side:.3});K.at(.3,()=>{n.pose={aR:-1.0,aRz:.4,aRf:-1.7,aL:-.5,aLz:-.3,aLf:-.8,twist:.55,lean:-.05,look:.05}});
 K.at(.55,()=>{n.pose={aR:-1.57,aRz:-.05,aRf:0,aL:-.4,aLz:-.3,aLf:-1.0,twist:-.35,lean:.12}});
 // the fingers: two purple rods with knuckle joints and fingertips, growing out of the fist along the arm's line
 const fg=K.group();for(const dx of [-.035,.035]){const r=K.box(.07,.07,1,SPS);r.position.set(dx,0,.5);const t=K.box(.075,.075,.07,0xd8c8f0);t.position.set(dx,0,1);fg.add(r,t);r.userData.f=1;t.userData.t=1}fg.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.6,()=>{if(!n.o.parent)return;K.add(fg,(e)=>{if(!n.o.parent)return false;n.o.updateMatrixWorld(true);const h=n.b.aRf.localToWorld(K.V(0,-.4,0)),tg=K.chest(foe);const L=h.distanceTo(tg)+.15;const k=e.t<.12?ease(e.t/.12):e.t<.4?1:Math.max(.02,1-ease((e.t-.4)/.15));fg.position.copy(h);fg.lookAt(tg);
  fg.children.forEach(m=>{if(m.userData.f){m.scale.z=Math.max(.02,L*k);m.position.z=L*k/2}else m.position.z=L*k});return e.t<.56})});
 K.at(.72,()=>{const p=K.chest(foe);K.impact(.08,1.6);K.knock(foe,.9,.15);K.ring(p,0xe8dcff,.45,.18,.8);for(let i=0;i<5;i++)spray(K,p,i%2?0xc8b0f0:WHITE,.5);K.pose(foe,{lean:-.25,look:-.2},.35)});standIn(K,n,me,1.2);return .72};

// Jotaro's Cap (the card: Jotaro tugging the peak of his cap down): he lowers his head and pulls the peak down over his
// eyes with two fingers - "yare yare" - and Star Platinum's arms flicker up crossed in front of him as a guard
MV.jotaro_cap=(K,me,foe)=>{S3.tj.body(K,me,[[.25,{lean:.05,crouch:.04,twist:.15}],[.6,{lean:.08,twist:.1}],[1.0,{}]]);const o0=me.o;hold(K,me,1.5);swing(K,me,[[0,REST],[.25,{aR:-2.1,aRz:-.4,aRf:-2.35,look:.35,lean:.04}],[.55,{aR:-2.0,aRz:-.4,aRf:-2.45,look:.42}],[1.1,{aR:-2.0,aRz:-.4,aRf:-2.45,look:.38,...{aL:.2,aLz:-.15,aLf:-.55}}],[1.4,REST]],{hold:.05,rate:22});
 const n=standOut(K,me,'starplat',foe,{fwd:.55,side:.05,y:.1,d:.22});K.at(.4,()=>{n.pose={aR:-1.4,aRz:-.75,aRf:-1.55,aL:-1.4,aLz:.75,aLf:-1.55,lean:.05,look:.1}});standGlow(K,n,0xb8a0ff,1.1);
 K.at(.55,()=>{if(me.o!==o0)return;K.aura(me,.6,.3,0x9a8ad8,0xe8e0ff);K.ring(K.chest(me).addScaledVector(fwd(K,me),.7),0xd8ccff,.7,.3,.6)});standIn(K,n,me,1.05,.25);return .55};

// ORA ORA Rush (the card: Star Platinum's fists everywhere at once): Jotaro walks up to arm's reach of his Stand;
// Star Platinum surges forward and unloads a storm of fists, then a last straight right sends the enemy reeling
MV.ora_rush=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,2.0);runTo(K,me,spotBy(K,me,foe,2.3),0,.3,1.8);K.hop(me,home,1.7,.3,.3);
 swing(K,me,[[0,REST],[.35,{...POCKET,look:-.05}],[1.6,{...POCKET}],[1.8,REST]],{hold:.05,rate:22});
 const n=standOut(K,me,'starplat',foe,{to:null,fwd:1.1,side:.25,d:.2});K.at(.32,()=>{n.pinned=true});K.at(.32,()=>{if(!n.o.parent)return;const p=foe.pos.clone().addScaledVector(f,-1.35);const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=ease(clamp01(e.t/.12));n.o.position.lerpVectors(a,p,k);n.o.position.y=.15+Math.sin(e.t*3)*.03;return e.t<1.3})});
 rush(K,n,foe,.42,.85,{n:8,rate:8.5,hits:12});K.at(1.32,()=>{n.pose={aR:-1.57,aRz:.05,aRf:0,aL:-.6,aLz:-.3,aLf:-1.3,twist:-.5,lean:.22}});
 K.at(1.36,()=>{const p=K.chest(foe);K.impact(.12,2.2);K.knock(foe,1.8,.4,.3);K.ring(p,0xf4eaff,.7,.25,.8);streaks(K,p,f,6,0xe8dcff,1.2);for(let i=0;i<6;i++)spray(K,p,i%2?0xc8b0f0:WHITE,.7)});standIn(K,n,me,1.6,.25);return .5};

// Star Platinum (the card: the Stand's face and fist filling the frame): Star Platinum rears up behind Jotaro to its
// full height, cocks its right fist all the way back past its ear, and throws one enormous straight punch that warps
// the air round its arm and launches the enemy
MV.star_platinum=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.8);swing(K,me,[[0,REST],[.3,{...POCKET,look:-.1}],[1.5,{...POCKET}],[1.7,REST]],{hold:.05,rate:20});
 const n=standOut(K,me,'starplat',foe,{fwd:.4,side:.3,y:.35,d:.35});standGlow(K,n,0xa890ff,1.5);
 K.at(.35,()=>{n.pose={aR:-.9,aRz:.75,aRf:-2.3,aL:-1.2,aLz:-.2,aLf:-.6,twist:.8,lean:-.12,look:-.05}});
 K.at(.8,()=>{n.pose={aR:-1.57,aRz:-.05,aRf:0,aL:-.4,aLz:-.4,aLf:-1.1,twist:-.6,lean:.25,look:0};const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.pinned=true;n.o.position.copy(a).addScaledVector(f,Math.sin(Math.min(1,e.t/.25)*Math.PI/2)*.6);n.o.position.y=.35;return e.t<.5})});
 K.at(.9,()=>{if(!n.o.parent)return;n.o.updateMatrixWorld(true);const h=n.b.aRf.localToWorld(K.V(0,-.4,0)),p=K.chest(foe);for(let i=0;i<4;i++){const r=new K.T.Mesh(new K.T.TorusGeometry(.3+i*.08,.03,4,18),K.BM(0xe8e0ff,.6));r.castShadow=false;r.position.copy(h).lerp(p,i/4);r.lookAt(p);K.add(r,(e)=>{r.scale.setScalar(1+e.t*3);r.material.opacity=.6*(1-e.t/.25);return e.t<.25})}
  K.impact(.16,3);K.knock(foe,2.4,.7,.4);K.ring(p,WHITE,.9,.3,.8);streaks(K,p,f,8,0xe8dcff,1.6);for(let i=0;i<8;i++)spray(K,p,i%2?0xc8b0f0:WHITE,.8);K.dust(foe.pos.clone().setY(.1),4,.25,0x8a8070,.8)});standIn(K,n,me,1.4,.3);return .9};

// Gakuran Coat (the card: Jotaro's long coat swinging open): he takes the coat by the collar and swirls it round his
// shoulders; the long skirt flares out wide, settles, and a dark shield closes round him with a low menacing rumble
MV.gakuran=(K,me)=>{const o0=me.o;hold(K,me,1.6);swing(K,me,[[0,REST],[.25,{aR:-2.5,aRz:-.6,aRf:-1.8,aL:-.4,aLz:.2,twist:.6,look:.1}],[.55,{aR:-1.2,aRz:.6,aRf:-.4,twist:-.5,look:-.05}],[.9,{aR:-.3,aRz:.2,aRf:-.4,twist:0,look:.05}],[1.3,REST]],{hold:.05,rate:22});
 K.at(.2,()=>K.add(K.group(),(e)=>{if(me.o!==o0||!me.b.tails)return false;const H=me.b.tails.userData.h||[];const k=e.t<.45?Math.sin(e.t/.45*Math.PI/2):Math.max(0,1-(e.t-.45)/.55);H.forEach((h,i)=>{h.rotation.x=h.userData.base-k*(.55+.25*Math.sin(i*1.7+e.t*9))});if(e.t>=1){H.forEach(h=>h.rotation.x=h.userData.base);return false}return true}));
 K.at(.6,()=>{if(me.o!==o0)return;K.aura(me,.8,.3,0x3a3a5a,0x9a9ac8);for(let i=0;i<3;i++)K.at(i*.12,()=>K.flatRing(me.pos.clone().setY(.07),0x5a5a8a,1.2+i*.4,.5,.5));K.dust(me.pos.clone().setY(.08),4,.2,0x7a7468,.9)});return .6};

// Full-Power ORA Barrage (the card: Star Platinum mid-barrage, fists blurred into a wall): a longer, heavier rush - Jotaro
// strides in with Star Platinum roaring ahead of him; the fists come faster and faster, the enemy is driven back step by
// step, and a last two-handed hammer of blows sends it flying across the stage
MV.ora_barrage=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,2.8);runTo(K,me,spotBy(K,me,foe,2.4),0,.3,2.6);K.hop(me,home,2.45,.32,.3);
 swing(K,me,[[0,REST],[.3,{aR:-.6,aRz:.15,aRf:-.6,lean:.05,look:-.05}],[1.0,{aR:-1.57,aRz:.0,aRf:0,look:0,lean:.05}],[2.2,{aR:-1.57,aRz:0,aRf:0}],[2.5,REST]],{hold:.05,rate:22});
 const n=standOut(K,me,'starplat',foe,{fwd:1.1,side:.2,d:.2});standGlow(K,n,0xa890ff,2.2);
 K.at(.3,()=>{if(!n.o.parent)return;n.pinned=true;const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;const p=foe.pos.clone().addScaledVector(f,-1.35);n.o.position.lerp(p,e.t<.15?.3:.12);n.o.position.y=.16+Math.sin(e.t*3)*.03;return e.t<1.95})});
 rush(K,n,foe,.4,1.5,{n:12,rate:10,hits:16,reach:1.4});K.at(.5,()=>{if(foe.flags)K.flag(foe,'hold',1.5)});
 K.at(1.92,()=>{n.pose={aR:-1.57,aRz:-.3,aRf:0,aL:-1.57,aLz:.3,aLf:0,lean:.3,twist:0}});
 K.at(1.96,()=>{const p=K.chest(foe);K.impact(.18,3.2);K.knock(foe,3.0,1.0,.6);K.ring(p,WHITE,1.0,.3,.8);streaks(K,p,f,10,0xe8dcff,1.8);for(let i=0;i<10;i++)spray(K,p,i%2?0xc8b0f0:WHITE,.9);K.dust(foe.pos.clone().setY(.1),6,.3,0x8a8070,1)});standIn(K,n,me,2.25,.25);return .6};

// Star Platinum: The World (the card: Star Platinum spreading its arms, time frozen around it): Star Platinum flexes its
// arms out wide; time stops - the grey-violet dome rolls across the stage and the enemy hangs frozen; Jotaro walks up to
// it, Star Platinum hammers it with a silent rush, and as time starts again every blow lands at once and the enemy is
// blown away
MV.star_world=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,3.8);
 swing(K,me,[[0,REST],[.25,{...POCKET,look:-.15}],[3.2,{...POCKET}],[3.5,REST]],{hold:.05,rate:20});
 const n=standOut(K,me,'starplat',foe,{fwd:.4,side:.25,y:.3,d:.3});standGlow(K,n,0xa890ff,3.4);
 K.at(.3,()=>{n.pose={aR:-.3,aRz:1.3,aRf:-.6,aL:-.3,aLz:-1.3,aLf:-.6,lean:-.18,look:-.2}});
 timeStop(K,me,foe,.6,2.6,{col:0xb4acd8,lamp:0x8c88aa});
 // the walk through stopped time: slow, unhurried steps
 K.at(1.0,()=>{if(me.o===o0)runTo(K,me,spotBy(K,me,foe,2.2),0,.7,2.6)});K.at(1.0,()=>{if(!n.o.parent)return;n.pinned=true;const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;const p=foe.pos.clone().addScaledVector(f,-1.35);n.o.position.lerpVectors(a,p,ease(clamp01(e.t/.7)));n.o.position.y=.16;return e.t<2.1})});
 // the silent rush in stopped time: the fists land but the enemy doesn't move; marks pile up on it
 const marks=[];K.at(1.75,()=>{if(!n.o.parent)return;const ph={v:0};K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=Math.floor(e.t*16)%2;n.pose={aR:k?-1.57:-1.1,aRz:k?-.1:.25,aRf:k?0:-1.2,aL:k?-1.1:-1.57,aLz:k?-.25:.1,aLf:k?-1.2:0,twist:k?-.25:.25,lean:.15};
  if(Math.random()<.5&&marks.length<16){const s=fxBox(K,.12,.12,.04,0xe8e0ff,.7);s.position.copy(K.chest(foe)).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.7,(Math.random()-.5)*.3));s.lookAt(K.chest(foe).addScaledVector(f,-3));marks.push(s);K.add(s,(e2)=>e2.t<1.6-e.t)}return e.t<.9})});
 // time resumes: every blow lands at once
 K.at(3.2,()=>{const p=K.chest(foe);marks.forEach(m=>{if(m.parent)m.parent.remove(m)});K.impact(.22,3.6);K.knock(foe,3.2,1.1,.7);for(let i=0;i<5;i++)K.at(i*.03,()=>K.ring(p.clone().add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.6,0)),WHITE,.6,.2,.8));streaks(K,p,f,10,0xe8dcff,1.8);for(let i=0;i<10;i++)spray(K,p,i%2?0xc8b0f0:WHITE,1)});
 K.hop(me,home,3.35,.32,.3);standIn(K,n,me,3.3,.25);return 3.2};

// Stand Shatter (the card: Star Platinum smashing something to pieces): Star Platinum grabs the nearest thing the enemy
// holds - a glassy shard of its power - crushes it in its fist and flings the pieces back in its face
MV.stand_shatter=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.7);swing(K,me,[[0,REST],[.2,{...POCKET,look:-.05}],[1.4,{...POCKET}],[1.6,REST]],{hold:.05,rate:20});
 const n=standOut(K,me,'starplat',foe,{fwd:.9,side:.25,d:.25});const cr=K.group();for(let i=0;i<5;i++){const c=K.cone(.08,.32,0xd8c8ff,(i-2)*.05,0,0,4);c.rotation.z=(i-2)*.25;cr.add(c)}cr.traverse(m=>{if(m.isMesh){m.castShadow=false;m.material=K.BM(0xd8c8ff,.85)}});
 cr.position.copy(K.chest(foe)).addScaledVector(f,-.4);K.add(cr,(e)=>{if(e.t<.5){cr.rotation.y+=.05;return true}if(!n.o.parent)return false;n.o.updateMatrixWorld(true);cr.position.copy(n.b.aRf.localToWorld(K.V(0,-.42,0)));return e.t<.85});
 K.at(.3,()=>{n.pose={aR:-1.57,aRz:-.05,aRf:-.1,aL:-.5,aLz:-.3,aLf:-.9,twist:-.3,lean:.15}});K.at(.6,()=>{n.pose={aR:-1.3,aRz:-.4,aRf:-1.4,aL:-.5,aLz:-.3,aLf:-.9,twist:.25,lean:0}});
 K.at(.85,()=>{if(cr.parent)cr.parent.remove(cr);if(!n.o.parent)return;n.o.updateMatrixWorld(true);const h=n.b.aRf.localToWorld(K.V(0,-.42,0));K.impact(.08,1.4);for(let i=0;i<10;i++){const s=fxBox(K,.08,.08,.08,i%2?0xd8c8ff:0xa890e0,.9);s.position.copy(h);const v=K.chest(foe).sub(h).normalize().multiplyScalar(4+Math.random()*2).add(K.V((Math.random()-.5)*2,(Math.random()-.2)*2,(Math.random()-.5)*2));
  K.add(s,(e,dt)=>{v.y-=6*dt;s.position.addScaledVector(v,dt);s.rotation.x+=.3;return e.t<.4&&s.position.y>.05})}n.pose={aR:-1.57,aRz:.1,aRf:0,aL:-.5,aLz:-.3,aLf:-.9,twist:-.4,lean:.2}});
 K.at(.95,()=>{K.knock(foe,1.0,.2);K.ring(K.chest(foe),0xd8c8ff,.5,.2,.7);K.pose(foe,{look:-.3,lean:-.2},.3)});standIn(K,n,me,1.3,.25);return .95};

// win: Jotaro turns side-on, thrusts his right arm out pointing straight at the camera's corner, and Star Platinum rises
// behind him with its arms folded; then he tugs his cap down
S3.wins=S3.wins||{};S3.wins.jotaro=(K,me)=>{const o0=me.o;K.pose(me,{aR:-1.5,aRz:-.15,aRf:-.05,aL:.15,aLz:-.2,aLf:-.6,twist:-.35,look:.08});K.at(1.6,()=>{if(me.o===o0)K.pose(me,{aR:-2.0,aRz:-.4,aRf:-2.45,twist:0,look:.38})});
 const n=standOut(K,me,'starplat',null,{fwd:-.55,side:-.25,y:.35,d:.5,wind:true});n.noFace=true;n.o.rotation.y=me.o.rotation.y;K.at(.5,()=>{n.pose={aR:-1.4,aRz:-.75,aRf:-1.6,aL:-1.4,aLz:.75,aLf:-1.6,look:-.1,lean:-.05}});standGlow(K,n,0xa890ff,3)};

S3.meta=Object.assign(S3.meta||{},{star_finger:{d:.72,len:1.6},jotaro_cap:{d:.55,len:1.5,k:'quick'},ora_rush:{d:.5,len:2.0},star_platinum:{d:.9,len:1.8},gakuran:{d:.6,len:1.6,k:'quick'},ora_barrage:{d:.6,len:2.8,k:'big'},star_world:{d:3.2,len:3.8,k:'big'},stand_shatter:{d:.95,len:1.7}});
S3.jj={jotaroBuild,coatTails,standOut,standIn,standGlow,rush,timeStop,POCKET,spotBy,sideOf,hold};
})();
