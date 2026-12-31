// Nui Harime, Ryuko's story rival (Kill la Kill), and her ground: Honnoji Academy at night during the Naturals Election.
// Look (anime): small and doll-like, long pale-blonde hair in two huge drill curls, an enormous pink bow on top of her
// head, a purple flower patch over her left eye, a pink-and-white frilled lolita dress with puffed sleeves and a lace
// petticoat, white socks, pink shoes; a frilled pink parasol in one hand, the purple half of the Scissor Blade in the
// other. Always smiling, eyes closed. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.ry||!S3.sai||!S3.tj||!S3.dk||!S3.jw||!S3.ed||!S3.ich||!S3.dn)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;const {REST,streaks}=S3.dk;const {person,cap,sparkle,moveTo}=S3.sai;const {glowBox}=S3.jw;const {smear}=S3.ich;
const {scissor}=S3.ry;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const SK=0xfaeae2,BL=0xf6e6a8,BL2=0xe8d088,PK=0xf4b0c8,PK2=0xe890b0,LACE=0xfaf6f8,PU=0x9a3ad8,PU2=0x6a2aa0,PUE=0xe0b0ff,LF=0xff3a6a,WHITE=0xffffff;
const hold=(K,me,d)=>{me.flags.hold=Math.max(me.flags.hold||0,K.now()+d)};
const sideOf=(K,me)=>{const f=fwd(K,me);return K.V(f.z,0,-f.x)};
// a drill curl: a tapering spiral of hair, built from short tapered locks wound round a vertical axis
function drill(K,col,col2,len=1.0){const g=K.group();const N=14;let prev=null;for(let i=0;i<=N;i++){const u=i/N,a=u*Math.PI*6,r=.11*(1-u*.55);const p=[Math.cos(a)*r,-u*len,Math.sin(a)*r];if(prev)g.add(strand(K,i%2?col:col2,[prev,[(prev[0]+p[0])/2,(prev[1]+p[1])/2-.01,(prev[2]+p[2])/2],p],.075*(1-u*.5),.06*(1-u*.5)));prev=p}
 g.add(strand(K,col,[[0,0,0],[0,-len*.5,0],[0,-len*.95,0]],.07,.03));return g}
// her parasol: a shallow cone of pink with a scalloped white lace edge and a dark tip, on a slim shaft
function parasol(K){const g=K.group();g.position.y=-.36;const sh=K.group();g.add(sh);sh.add(K.box(.065,1.3,.065,0xb86a8a,0,.5,0),K.box(.05,.08,.05,PK2,0,-.12,0),K.box(.045,.05,.045,PK2,0,.1,0));const top=K.group();top.position.y=1.17;sh.add(top);
 const c=new K.T.Mesh(new K.T.ConeGeometry(.6,.26,12,1,true),K.M(PK));c.material=c.material.clone();c.material.side=K.T.DoubleSide;top.add(c);
 for(let i=0;i<12;i++){const a=(i+.5)/12*Math.PI*2;const l=K.box(.16,.08,.04,LACE,Math.sin(a)*.6,-.15,Math.cos(a)*.6);l.rotation.y=a;top.add(l);const r=K.box(.045,.27,.03,PK2,Math.sin(a-.26)*.32,0,Math.cos(a-.26)*.32);r.rotation.set(Math.cos(a-.26)*1.1,0,-Math.sin(a-.26)*1.1);top.add(r)}
 top.add(K.cone(.025,.12,PK2,0,.19,0,6),K.box(.14,.06,.08,PK2,.22,.02,0));g.userData.top=top;return g}

// ---------- Nui ----------
const STN={aR:-.4,aRz:.12,aRf:-.6,aL:-.75,aLz:-.2,aLf:-.9,sw:-.7};
function nuiIdle(f,t,dt){const b=f.b,p=f.pose;if(!b.grip)return;const k=1-Math.exp(-(f.prate||12)*dt);b.grip.rotation.x+=((p.sw??STN.sw)-b.grip.rotation.x)*k;b.grip.rotation.z-=b.grip.rotation.z*k;b.grip.rotation.y-=b.grip.rotation.y*k;if(b.para)b.para.userData.pw+=((p.pw??0)-b.para.userData.pw)*k;
 if(b.drills)b.drills.forEach((d,i)=>{d.userData.sway=Math.sin(t*2+i)*.05});const fr=p.aR==null&&p.aRf==null&&p.aL==null&&p.aLf==null;if(!fr)return;
 for(const a of ['aR','aL']){b[a].rotation.x+=(STN[a]-b[a].rotation.x)*k;b[a].rotation.z+=(STN[a+'z']-b[a].rotation.z)*k;b[a+'f'].rotation.x+=(STN[a+'f']-b[a+'f'].rotation.x)*k}}
F.nui={height:1.52,idle:nuiIdle,build:K=>{const {g,b}=person(K,{top:PK,pants:LACE,sleeve:PK,cuff:LACE,hand:SK,skin:SK,shoe:PK2,hip:.68,legH:.62,neck:.6,eye:0x1a1a22,eh:.012,white:0x1a1a22,brow:BL2,mouth:0xd86a7a,mw:.05,bw:.32});
 // closed smiling eyes: two dark arcs; the purple flower patch over her left eye
 b.head.add(K.box(.18,.06,.012,SK,0,.165,.137));for(const sd of [-1,1]){const l=K.box(.06,.014,.02,0x2a1a22,sd*.065,.17,.142);l.rotation.z=sd*.25;b.head.add(l)}
 b.head.add(K.box(.09,.09,.02,PU,-.07,.165,.148));for(let i=0;i<5;i++){const a=i/5*6.28;b.head.add(K.box(.04,.04,.022,PU2,-.07+Math.cos(a)*.045,.165+Math.sin(a)*.045,.15))}
 // the dress: a frilled white collar, a bow at the throat, puffed sleeves, a bell skirt in layers with lace hems
 b.body.add(K.box(.36,.08,.25,LACE,0,.52,0),K.box(.12,.08,.03,PK2,0,.45,.13),K.box(.3,.07,.012,LACE,0,.3,.116));for(const a of [b.aL,b.aR])a.add(K.box(.2,.18,.2,PK,0,-.04,0),K.box(.17,.07,.17,LACE,0,-.14,0));
 for(const [y,r,h,c] of [[.0,.32,.3,PK],[-.18,.4,.18,LACE],[-.04,.36,.09,PK2]]){const sk=new K.T.Mesh(new K.T.CylinderGeometry(.19,r,h,12,1,true),K.M(c));sk.material=sk.material.clone();sk.material.side=K.T.DoubleSide;sk.position.y=y;b.body.add(sk)}
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const fr=K.box(.17,.07,.03,LACE,Math.sin(a)*.41,-.28,Math.cos(a)*.41);fr.rotation.y=a;b.body.add(fr)}
 // hair: a pale-blonde cap with soft bangs, long locks down the back, the two huge drill curls, the giant pink bow
 const H=K.group(cap(K,BL,1.06,.27));for(let i=0;i<8;i++){const x=-.13+i*.037;H.add(strand(K,i%2?BL:BL2,[[x,.34,.1],[x*1.2,.27,.15],[x*1.3,.19,.152]],.04,.025))}
 for(let i=0;i<9;i++){const a=-1.3+i/8*2.6;H.add(strand(K,i%2?BL:BL2,[[Math.sin(a)*.15,.3,-Math.cos(a)*.1],[Math.sin(a)*.18,.0,-Math.cos(a)*.16],[Math.sin(a)*.16,-.45,-Math.cos(a)*.17]],.06,.035))}
 b.drills=[];for(const sd of [-1,1]){const d=drill(K,BL,BL2,.9);d.position.set(sd*.24,.26,-.04);H.add(d);b.drills.push(d);H.add(K.box(.08,.06,.08,PK2,sd*.2,.27,-.04))}
 const bow=K.group();bow.position.set(0,.42,-.02);H.add(bow);for(const sd of [-1,1]){const l=K.group();l.rotation.z=-sd*.35;bow.add(l);l.add(K.box(.32,.2,.08,PK,sd*.18,.06,0),K.box(.19,.09,.085,LACE,sd*.2,.06,0));const t=K.box(.08,.3,.05,PK2,sd*.08,-.14,-.08);t.rotation.z=sd*.3;bow.add(t)}bow.add(K.box(.1,.1,.1,PK2,0,.04,0));
 b.hair=H;b.head.add(H);
 b.grip=scissor(K,{col:PU,col2:PU2,edge:PUE,len:.92,w:.15});b.aRf.add(b.grip);b.blade=b.grip.userData.blade;b.bladeLen=b.grip.userData.len;b.grip.rotation.x=.4;
 b.para=parasol(K);b.aLf.add(b.para);steady(K,b);g.userData.b=b;return g}};
// the parasol and the drills are steadied in the world, so they never swing through her: the parasol's shaft rises from
// her fist up and out over her left shoulder (pw tips it forward toward the enemy as a shield); the drills hang
// straight down from her head under their own weight and shorten rather than touch the ground
function steady(K,b){const T=K.T,qp=new T.Quaternion(),qb=new T.Quaternion(),qe=new T.Quaternion(),E=new T.Euler(),v=new T.Vector3();
 const P=b.para;P.userData.pw=0;const upP=P.updateMatrixWorld.bind(P);P.updateMatrixWorld=function(f){if(this.parent){const w=Math.min(1,Math.max(0,this.userData.pw/1.45));this.parent.getWorldQuaternion(qp);b.body.getWorldQuaternion(qb);
  E.set(-.28*(1-w)+this.userData.pw,0,.62*(1-w));qe.setFromEuler(E);this.quaternion.copy(qp.invert().multiply(qb.multiply(qe)))}upP(f)};
 for(const d of b.drills){d.userData.sway=0;const up=d.updateMatrixWorld.bind(d);d.updateMatrixWorld=function(f){if(this.parent){this.parent.getWorldQuaternion(qp);E.set(0,0,this.userData.sway);qe.setFromEuler(E);this.quaternion.copy(qp.invert().multiply(qe));
  v.copy(this.position).applyMatrix4(this.parent.matrixWorld);this.scale.y=Math.max(.35,Math.min(1,(v.y-.12)/.9))}up(f)}}}

const cutAt=(K,foe,f,col=PU,big=1)=>{const p=K.chest(foe);K.impact(.08*big,1.5*big);K.knock(foe,.5*big,.1*big);streaks(K,p,f,5,col,1);for(let i=0;i<4;i++)spray(K,p,i%2?col:PUE,.7)};
// a purple crescent that flies (her flurry): a curved blade of light with a pale core, spinning edge-on
function crescent(K,a,b,col,tilt,life=.3){const g=K.group();const T=K.T;const m=new T.Mesh(new T.TorusGeometry(.42,.06,4,14,Math.PI*.9),K.BM(col,.95)),c=new T.Mesh(new T.TorusGeometry(.42,.025,4,14,Math.PI*.9),K.BM(WHITE,1));g.add(m,c);g.traverse(o=>{if(o.isMesh)o.castShadow=false});
 g.position.copy(a);g.lookAt(b);g.rotateZ(tilt);K.add(g,(e)=>{const k=clamp01(e.t/life);g.position.lerpVectors(a,b,k);g.scale.setScalar(.8+k*.5);if(Math.random()<.8){const s=fxBox(K,.06,.06,.06,col,.8);s.position.copy(g.position);K.add(s,(x)=>{s.material.opacity=.8*(1-x.t/.2);return x.t<.2})}return k<1});return g}

// Decapitation Snip (the card: Nui smiling, eye closed, the purple blade raised beside her face): she skips across to
// the enemy - two light hops, parasol held up - swings the purple blade flat at neck height in one huge snip, a purple
// smear ringing its throat, and twirls away home on her toes
MV.nui_cut=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,.9);hold(K,me,2.0);
 const mid=me.pos.clone().lerp(sp,.5);moveTo(K,me,mid,.05,.22,1.8,.35);moveTo(K,me,sp,.3,.22,1.8,.3);
 swing(K,me,[[0,{aL:-2.6,aLz:-.2,aLf:-.4,pw:.2,lL:.3,lR:-.3}],[.3,{aL:-2.6,aLz:-.2,aLf:-.4,lL:-.3,lR:.3}],[.55,{aL:-2.5,aLz:-.3,aLf:-.4,lL:0,lR:0}],[1.0,{aL:-2.5,aLz:-.3,aLf:-.4}],[1.6,STN]],{hold:.05,rate:32});
 // the purple blade held up beside her face as she skips in (the card), then one flat cut through the neck
 {const SW=S3.sword;SW.cut(K,me,[[0,{h:[.35,.45,.3],d:[.1,1,.15]}]].concat(SW.CUTS.yoko(.3,1).slice(1)),{blend:.1})}
 smear(K,me,.56,.76,0xc070ff,.2,.85,.3);
 K.at(.66,()=>{if(me.o!==o0)return;cutAt(K,foe,f,PU,1.6);const p=K.head(foe).add(K.V(0,-.1,0));const r=new K.T.Mesh(new K.T.TorusGeometry(.28,.035,4,18),K.BM(0xd090ff,.9));r.castShadow=false;r.rotation.x=Math.PI/2;r.position.copy(p);K.add(r,(e)=>{r.scale.setScalar(1+e.t*2);r.material.opacity=.9*(1-e.t/.35);return e.t<.35});K.pose(foe,{look:-.45,lean:-.3},.5)});
 K.at(1.05,()=>{if(me.o!==o0)return;const a=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=ease(clamp01(e.t/.45));me.pos.lerpVectors(a,me.home,k);me.pos.y=Math.sin(k*Math.PI)*.25;me.o.rotation.y+=.35*(1-k);return k<1})});return .66};

// Purple Blade Flurry (the card: the purple blade slashing past in a blur): she pirouettes on one toe and each turn
// flings a purple crescent off the blade at the enemy - three of them, one after another
MV.nui_slash=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.5);
 swing(K,me,[[0,{aR:-1.4,aRz:1.2,aRf:-.1,sw:-.4,lR:-.4,aL:-2.5,aLz:-.3,aLf:-.4}],[.15,{twist:2.1,aR:-1.45,aRz:1.3,lR:-.5}],[.3,{twist:4.2}],[.45,{twist:6.28,aR:-1.45,aRz:-.8}],[.7,{twist:6.28,aR:-1.2,aRz:-.6,lR:0}],[.75,{twist:0}],[1.2,STN]],{hold:.05,rate:40});
 for(let i=0;i<3;i++)K.at(.15+i*.15,()=>{if(me.o!==o0)return;const a=me.pos.clone().add(K.V(0,1.0,0)).addScaledVector(f,.5),b=K.chest(foe).add(K.V(0,(1-i)*.2,0));crescent(K,a,b,PU,(i-1)*.7,.25);K.at(.25,()=>cutAt(K,foe,f,PU,.8))});return .4};

// Parasol Guard (the card: Nui behind her open parasol, laughing): she swings the parasol down in front of her and spins
// it; a pink shimmer spreads over its face and anything thrown at her glances off it in sparks
MV.nui_parasol=(K,me)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.8);
 swing(K,me,[[0,STN],[.25,{aL:-1.4,aLz:.2,aLf:-.2,pw:1.45,aR:-.3,aRz:.3,aRf:-.6,look:.1}],[1.4,{aL:-1.4,aLz:.2,aLf:-.2,pw:1.45,look:.1}],[1.7,STN]],{hold:.05,rate:26});
 K.at(.25,()=>{if(me.o!==o0||!me.b.para)return;const top=me.b.para.userData.top;const sh=glowBox(K,1.3,1.3,.04,0xffc0e0,0,0,0,.0);sh.castShadow=false;
  K.add(sh,(e)=>{if(me.o!==o0)return false;top.rotation.y+=.25;me.o.updateMatrixWorld(true);top.getWorldPosition(sh.position);sh.lookAt(sh.position.clone().add(f));sh.material.opacity=.3*Math.min(1,e.t*4,(1.3-e.t)*3);if(Math.random()<.25)sparkle(K,sh.position.clone().addScaledVector(f,.1).add(K.V((Math.random()-.5),(Math.random()-.5),0)),0xffd0e8,1,.2,.3);return e.t<1.3})});return .4};

// Life Fiber Threads (the card: red threads whipping from Nui's wrist): she flicks her wrist out and glowing red life
// fibres shoot from her sleeve, lash round the enemy's arms and chest, and she draws them tight - it can't move
MV.nui_threads=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.9);
 swing(K,me,[[0,STN],[.2,{aR:-1.5,aRz:.1,aRf:-.1,sw:-.6,look:.1}],[.9,{aR:-1.5,aRz:.1,aRf:-.1,sw:-.6}],[1.1,{aR:-.9,aRz:.4,aRf:-1.4,sw:-.6,lean:-.1}],[1.6,STN]],{hold:.05,rate:28});
 const TH=[];K.at(.25,()=>{if(me.o!==o0)return;for(let i=0;i<5;i++){const m=new K.T.Mesh(new K.T.BoxGeometry(.025,.025,1),K.BM(i%2?LF:0xff8aa8,.95));m.castShadow=false;TH.push(m);const off=K.V(Math.cos(i*1.3)*.25,(i-2)*.12,Math.sin(i*1.3)*.25);
  K.add(m,(e)=>{if(me.o!==o0)return false;me.o.updateMatrixWorld(true);const a=me.b.aRf.localToWorld(K.V(0,-.3,0)),c=K.chest(foe).add(off);const k=clamp01(e.t/.18);const b=a.clone().lerp(c,k);if(e.t>.85)b.lerp(a,.0);m.position.copy(a).lerp(b,.5);m.scale.z=Math.max(.01,a.distanceTo(b));m.lookAt(b);m.material.opacity=e.t>1.2?.95*(1-(e.t-1.2)/.2):.95;return e.t<1.4})}});
 K.at(.45,()=>{const c=K.chest(foe);for(let i=0;i<3;i++){const r=new K.T.Mesh(new K.T.TorusGeometry(.38,.02,4,16),K.BM(LF,.9));r.castShadow=false;r.rotation.x=Math.PI/2+(i-1)*.3;r.position.copy(c).add(K.V(0,(i-1)*.2,0));K.add(r,(e)=>{r.position.copy(K.chest(foe)).add(K.V(0,(i-1)*.2,0));r.scale.setScalar(1-Math.min(.06,e.t*.12));r.material.opacity=e.t>.95?.9*(1-(e.t-.95)/.2):.9;return e.t<1.15})}
  K.pose(foe,{aR:.2,aRz:.1,aL:.2,aLz:-.1,crouch:.05,look:.15},1.0);K.flag(foe,'hold',1.0);foe.vel.set(0,0,0)});
 K.at(1.05,()=>{K.impact(.05,1);K.knock(foe,-.4,0)});return .45};

// Life Fiber Override (story, once at 35%: Nui snips your largest item): she darts in on her toes, pinches a single
// glowing thread out of the enemy, pulls it taut and snips it with the purple blade - the thread whips loose and the
// item it held falls apart in a burst of pieces; she skips back with a giggle
// Honnoji crowds have arms (hanging at their sides, one instanced mesh per crowd) so they can cheer: crowd(...) records
// each student's part meshes so S3.nui.cheer can make them jump and throw their arms up.
function crowdArms(K,parts,list,shX,shY,L,col){const T=K.T,g=new T.BoxGeometry(.09,L,.09,1,5,1);g.translate(0,-L/2,0);const ps=g.attributes.position,cs=[],c1=new T.Color(col),c2=new T.Color(0xf0d4c0);for(let i=0;i<ps.count;i++){const c=ps.getY(i)<-L*.79?c2:c1;cs.push(c.r,c.g,c.b)}g.setAttribute('color',new T.Float32BufferAttribute(cs,3));
 const mt=K.M(0xffffff).clone();mt.vertexColors=true;const arms=new T.InstancedMesh(g,mt,list.length*2);
 const o=new T.Object3D();list.forEach((q,i)=>{for(const sd of [-1,1]){o.position.set(q.p.x,q.p.y,q.p.z);o.rotation.set(0,q.yaw,0);o.translateX(sd*shX);o.translateY(shY);o.rotation.set(0,q.yaw,sd*.08,'YXZ');o.updateMatrix();arms.setMatrixAt(i*2+(sd>0?1:0),o.matrix)}});
 arms.castShadow=false;arms.receiveShadow=true;arms.userData.crowd={parts,list,shX,shY};return arms}
// the crowd erupts: starting from 'at' and rippling outward (each student starts a little later the further they are),
// they bounce on their toes and fling both arms up in a V, pumping them, for as long as the scene lasts
function cheer(K,arms,at,spread=.07){const T=K.T,C=arms.userData.crowd;if(!C)return;const M=new T.Matrix4(),P=new T.Vector3(),Q=new T.Quaternion(),S=new T.Vector3(),o=new T.Object3D();
 // every student's current spot (a student who stumbled back stays where they ended up)
 const st=C.list.map((q,i)=>{C.parts[0][0].getMatrixAt(i,M);M.decompose(P,Q,S);const foot=P.clone();foot.y-=C.parts[0][1];return{foot,yaw:q.yaw,dl:at?Math.hypot(foot.x-at.x,foot.z-at.z)*spread+Math.random()*.25:Math.random()*.4,ph:Math.random()*6.28,sp:6+Math.random()*2.5,amp:.08+Math.random()*.08}});
 K.add(K.group(),(e)=>{st.forEach((q,i)=>{const t=e.t-q.dl;const env=t<=0?0:Math.min(1,t/.35);const hop=env*Math.max(0,Math.sin(t*q.sp+q.ph))*q.amp;
   C.parts.forEach(([im,dy])=>{o.position.set(q.foot.x,q.foot.y+dy+hop,q.foot.z);o.rotation.set(0,q.yaw,0);o.updateMatrix();im.setMatrixAt(i,o.matrix)});
   const a=env*(2.55+Math.sin(t*q.sp*1.3+q.ph)*.25);
   for(const sd of [-1,1]){o.position.set(q.foot.x,q.foot.y+hop,q.foot.z);o.rotation.set(0,q.yaw,0);o.translateX(sd*C.shX);o.translateY(C.shY);o.rotation.set(0,q.yaw,sd*(.08+a),'YXZ');o.updateMatrix();arms.setMatrixAt(i*2+(sd>0?1:0),o.matrix)}});
  for(const [im] of C.parts)im.instanceMatrix.needsUpdate=true;arms.instanceMatrix.needsUpdate=true;return e.t<14})}
S3.nui=Object.assign(S3.nui||{},{cheer});
S3.hooks=S3.hooks||{};S3.hooks.snip=(K,me,foe)=>{if(!me||!me.b||!foe)return;const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,.8);hold(K,me,2.0);moveTo(K,me,sp,.0,.25,1.9,.25);
 swing(K,me,[[0,{lean:.2}],[.3,{aL:-1.5,aLz:.2,aLf:-.2,pw:.3,lean:.05}],[.55,{aL:-1.2,aLz:.6,aLf:-.4,lean:-.1}],[.8,{aL:-1.2,aLz:.6,aLf:-.4}],[.95,{aL:-1.2,aLz:.6,aLf:-.4}],[1.5,STN]],{hold:.05,rate:30});
 // she twirls the half-scissor once round her fingers like a baton, then flicks a backhand cut across
 {const SW=S3.sword,hh=[.45,0,.3];SW.cut(K,me,[[.5,{h:[.3,.1,.5],d:[.3,.3,.9]}],[.56,{h:hh,d:[0,0,1]}],[.61,{h:hh,d:[0,-1,.05],ease:'lin'}],[.66,{h:hh,d:[0,0,-1],ease:'lin'}],[.71,{h:hh,d:[0,1,-.05],ease:'lin'}],[.76,{h:[.3,.1,.45],d:[.1,.3,1],ease:'lin'}],[.83,{h:[-.35,.2,.5],d:[-.9,0,.2],twist:-.4}],[.88,{h:[.45,.2,.85],d:[.85,0,.5],twist:.4,lean:.15,ease:'snap'}],[.95,{h:[.6,.15,.3],d:[.8,0,-.5],ease:'out'}],[1.3,{h:[.3,-.1,.4],d:[.2,-.3,.95],twist:0,lean:0}]],{blend:.06})}
 let end=null;K.at(.35,()=>{if(me.o!==o0)return;end=K.chest(foe);const th=new K.T.Mesh(new K.T.BoxGeometry(.04,.04,1),K.BM(LF,.95));th.castShadow=false;
  K.add(th,(e)=>{if(me.o!==o0)return false;me.o.updateMatrixWorld(true);if(e.t<.5)end.copy(K.hand(me,'aL'));const s=K.chest(foe);th.position.copy(s).lerp(end,.5);th.scale.z=Math.max(.01,s.distanceTo(end));th.lookAt(end);return e.t<.52})});
 K.at(.88,()=>{if(me.o!==o0||!end)return;const m=K.chest(foe);K.impact(.12,2.0);K.knock(foe,.6,.1);K.ring(m,LF,.6,.2,.8);for(let i=0;i<10;i++){const p=fxBox(K,.08,.08,.08,i%3?0xc8c0b0:LF,.95);p.castShadow=false;p.position.copy(m);const v=K.V((Math.random()-.5)*3,Math.random()*2.5,(Math.random()-.5)*3);K.add(p,(e,dt)=>{v.y-=6*dt;p.position.addScaledVector(v,dt);p.rotation.x+=.3;return e.t<.6&&p.position.y>.05})}});
 K.at(1.1,()=>{if(me.o===o0)K.hop(me,me.home.clone(),0,.35,.4)})};
MV.nui_snip=(K,me,foe)=>{S3.hooks.snip(K,me,foe);return .88};

// win: she twirls the parasol over her shoulder, hand over her mouth, giggling, rocking on her heels
S3.wins=S3.wins||{};S3.wins.nui=(K,me)=>{const o0=me.o;K.pose(me,{aL:-2.4,aLz:-.2,aLf:-.6,aR:-1.0,aRz:-.4,aRf:-2.1,sw:1.0,look:-.1});K.add(K.group(),(e)=>{if(me.o!==o0||!me.b)return false;if(me.b.para)me.b.para.userData.top.rotation.y+=.12;me.b.head.rotation.z=Math.sin(e.t*9)*.06;me.o.rotation.x=Math.sin(e.t*3)*.04;return e.t<3||(me.o.rotation.x=0,false)})};

// ---------- ground: Honnoji Academy, the Naturals Election ----------
// the great stone forecourt of the academy at night under searchlights; Honnoji itself towering behind - tier upon tier
// of white walls stepping up a mountain to the tall central tower, rows of lit windows; packed stands of students in
// navy uniforms along the side; red-and-white banners on tall poles; a dark violet sky with searchlights and a round moon
G.honnouji=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x14122a);K.sun(0xe8eaff,.8,[-3,9,-4]);K.hemi(0x7a78a0,0x22202a,.8);
 const far=new T.Mesh(new T.PlaneGeometry(140,140),K.M(0x24222c));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);
 K.world(K.box(26,.3,30,0x3e3c46,-4,-.15,0));
 // paving: big pale stone flags with darker joints, a few cracked and darker slabs
 {const c=[];for(let x=-14;x<=8;x+=1.6)for(let z=-14;z<=14;z+=1.6){const v=r();c.push([1.52,.03,1.52,v<.1?0x44424c:v<.5?0x5a5862:0x64626c,x,.015,z])}K.scatter(c)}
 // the academy: stepped white tiers climbing away behind the forecourt, each with a dark roof band and a row of lit windows
 const ac=K.group();K.world(ac);for(let i=0;i<6;i++){const w=60-i*8,h=6,y=i*6.2,x=-19-i*3;ac.add(K.box(14,h,w,0xe8e6ee,x,y+h/2,-8),K.box(14.2,.8,w+.2,0x2a2838,x,y+h-.2,-8));
  for(let k=0;k<Math.floor(w/2.2);k++){const z=-8-w/2+1.1+k*2.2;ac.add(glowBox(K,.1,1.4,1.0,r()<.75?0xffe8b0:0x9ab0e8,x+7.06,y+2.8,z,.9))}}
 // the tower: a tall pale shaft on the top tier with a crown and a spire, its top floors lit
 ac.add(K.box(8,26,8,0xeceaf2,-39,37+13,-8),K.box(9,1.4,9,0x2a2838,-39,63.7,-8),K.box(6,5,6,0xd8d6e0,-39,67,-8),K.cone(2.6,10,0xd8d6e0,-39,74.5,-8,4));for(let k=0;k<5;k++)ac.add(glowBox(K,.1,1.6,6.4,0xfff0c0,-34.94,44+k*4,-8,.9));
 // the student stands: stepped terraces down the far side, crowded with students in navy (instanced: one draw per part)
 {const SL1=[];const N=520,body=new T.InstancedMesh(new T.BoxGeometry(.42,.6,.28),K.M(0x1e2032),N),head=new T.InstancedMesh(new T.BoxGeometry(.24,.26,.24),K.M(0xf0d4c0),N),hair=new T.InstancedMesh(new T.BoxGeometry(.26,.12,.26),K.M(0x1a1a20),N);const o=new T.Object3D();let n=0;
  for(let row=0;row<8;row++){const x=-8-row*1.1,y=row*.75;K.world(K.box(1.1,.75,34,row%2?0x7a7684:0x6e6a78,x,y+.375-.0,-1));for(let i=0;i<65&&n<N;i++){const z=-17+i*.52+(r()-.5)*.1;if(r()<.12)continue;o.position.set(x,y+.75+.3,z);o.rotation.set(0,Math.PI/2+(r()-.5)*.3,0);o.updateMatrix();body.setMatrixAt(n,o.matrix);SL1.push({p:new T.Vector3(x,y+.75,z),yaw:o.rotation.y});
   o.position.y+=.45;o.updateMatrix();head.setMatrixAt(n,o.matrix);o.position.y+=.14;o.updateMatrix();hair.setMatrixAt(n,o.matrix);n++}}
  for(const m of [body,head,hair]){m.count=n;m.castShadow=false;m.receiveShadow=true;K.world(m)}
  K.world(crowdArms(K,[[body,.3],[head,.75],[hair,.89]],SL1,.25,.54,.5,0x1e2032))}
 // banners: tall poles with long red-and-white cloth, gently swaying
 const B=[];for(const [x,z] of [[-7.2,-9],[-7.2,-4],[-7.2,1],[-7.2,6],[-7.2,11],[1.5,-9.5],[-3,-9.5]]){K.world(K.cyl(.07,.08,7.5,0xc8c4cc,x,3.75,z,8));const fl=K.group();fl.position.set(x,7.1,z);K.world(fl);fl.add(K.box(.04,3.6,1.1,0xc8202a,0,-1.8,.6),K.box(.045,3.6,.25,0xf4f2f0,0,-1.8,.6));B.push(fl)}
 // searchlights: lamp heads on the stands' top with faint beams sweeping the sky
 const SL=[];for(const z of [-14,-4,6]){const g=K.group();g.position.set(-17,6.8,z);K.world(g);g.add(K.box(.8,.8,.8,0x3a3842,0,0,0));const cone=new T.Mesh(new T.ConeGeometry(2.4,22,12,1,true),K.BM(0xf4f0ff,.05));cone.material.depthWrite=false;cone.material.side=T.DoubleSide;cone.castShadow=false;cone.position.y=11;const pv=K.group(cone);g.add(pv);SL.push(pv)}
 // the podium at the head of the forecourt where Satsuki stands, a long stair up to it
 K.world(K.box(6,8,4,0xe0dee8,-18,4,-16));K.world(K.box(6.4,.4,4.4,0x2a2838,-18,8.2,-16));for(let i=0;i<10;i++)K.world(K.box(3,.4,.8,0xd0ced8,-18+(i<0?0:0),.2+i*.8,-13.6+i*-.0));
 K.ambient(K.group(),(t)=>{B.forEach((b,i)=>{b.rotation.y=Math.sin(t*1.3+i)*.15});SL.forEach((s,i)=>{s.rotation.z=Math.sin(t*.4+i*1.7)*.5;s.rotation.x=Math.cos(t*.3+i)*.25})});
 // the forecourt's edge: a low white balustrade along the far side, lamp posts with lit globes, stone planters of
 // clipped shrubs, and a line of students in navy standing behind a rope at the near side
 for(let z=-9;z<=9;z+=.9){K.world(K.box(.16,.55,.16,0xd8d6e0,-6.4,.275,z))}K.world(K.box(.3,.12,18.4,0xe4e2ec,-6.4,.6,0));K.world(K.box(.36,.1,18.4,0xc8c6d0,-6.4,.06,0));
 for(const [x,z] of [[-5.6,-6],[-5.6,6],[4.5,7.6]]){K.world(K.cyl(.07,.09,3.4,0x2a2834,x,1.7,z,8));K.world(K.box(.3,.12,.3,0x2a2834,x,3.42,z));K.world(glowBox(K,.34,.42,.34,0xffe8b8,x,3.7,z,.95))}
 for(const [x,z] of [[-5,-3.6],[-5,3.6],[2.6,-8],[2.6,8]]){K.world(K.box(1.4,.5,.8,0xb8b6c0,x,.25,z));const sh=new T.Mesh(new T.IcosahedronGeometry(.42,0),K.M(0x2e4a34));sh.position.set(x,.75,z);sh.scale.set(1.5,.8,.8);sh.receiveShadow=true;K.world(sh)}
 {const SL2=[];const N=60,body=new T.InstancedMesh(new T.BoxGeometry(.4,.62,.26),K.M(0x1e2032),N),head=new T.InstancedMesh(new T.BoxGeometry(.22,.24,.22),K.M(0xf0d4c0),N),hair=new T.InstancedMesh(new T.BoxGeometry(.24,.1,.24),K.M(0x1a1a20),N),legs=new T.InstancedMesh(new T.BoxGeometry(.3,.56,.2),K.M(0x16161e),N);const o=new T.Object3D();let n=0;
  for(const zs of [-8.6,8.6])for(let i=0;i<28&&n<N;i++){const x=-5.4+i*.36+(r()-.5)*.1,z=zs+(r()-.5)*.4;if(r()<.15)continue;o.position.set(x,.28,z);o.rotation.set(0,(zs<0?0:Math.PI)+(r()-.5)*.6,0);o.updateMatrix();legs.setMatrixAt(n,o.matrix);SL2.push({p:new T.Vector3(x,0,z),yaw:o.rotation.y});o.position.y=.87;o.updateMatrix();body.setMatrixAt(n,o.matrix);o.position.y=1.31;o.updateMatrix();head.setMatrixAt(n,o.matrix);o.position.y=1.46;o.updateMatrix();hair.setMatrixAt(n,o.matrix);n++}
  for(const m of [legs,body,head,hair]){m.count=n;m.castShadow=true;m.receiveShadow=true;K.world(m)}
  {const ar=crowdArms(K,[[legs,.28],[body,.87],[head,1.31],[hair,1.46]],SL2,.25,1.14,.52,0x1e2032);ar.castShadow=true;K.world(ar)}
  for(const zs of [-8.1,8.1]){for(let x=-5.5;x<=4.5;x+=2.5)K.world(K.cyl(.04,.05,.9,0xb8a060,x,.45,zs,6));K.world(K.box(10,.04,.04,0xc8202a,-.5,.82,zs))}}
 // the moon
 K.world(glowBox(K,4,4,.2,0xf4f0e0,-60,34,40,.9));
 /* searchlights from the top of the academy, sweeping the sky behind the banners */
 {const g=K.group(),L=[];for(let i=0;i<4;i++){const m=new T.Mesh(new T.CylinderGeometry(2.2,.3,46,18,1,true),K.BM(0xffe8f0,.07));m.material.side=T.DoubleSide;m.material.depthWrite=false;m.castShadow=false;m.geometry.translate(0,23,0);m.position.set(-34,2,-24+i*14);g.add(m);L.push(m)}K.ambient(g,t=>L.forEach((m,i)=>{m.rotation.z=Math.sin(t*.13+i*1.7)*.35;m.rotation.x=Math.cos(t*.1+i*2.3)*.3}))}};
S3.groundFor=Object.assign(S3.groundFor||{},{'Nui Harime':'honnouji'});
S3.meta=Object.assign(S3.meta||{},{nui_cut:{d:.66,len:2.0,k:'big'},nui_slash:{d:.4,len:1.5},nui_parasol:{d:.4,len:1.8,k:'quick'},nui_threads:{d:.45,len:1.9},nui_snip:{d:.88,len:2.0,k:'big'}});
})();
