// Macht of Unbreakable Gold (Frieren: Beyond Journey's End, the Golden Land arc) and Linie, the demon under him in
// the game. Macht fights in the Golden City of Weise, every street, house and citizen turned to gold by his curse;
// Linie in the fields before Graf Granat, where she fought Stark.
// Macht (official colour art): very tall; long crimson-pink hair; two long pale khaki horns curving out from his
// temples and sweeping up and back like an ibex's; tired blue eyes; a dark green shirt buttoned high at the neck that
// falls to his knees, gold bands and fringe on his right arm; dark red gloves; a huge deep-blue coat with gold trim
// thrown over his left shoulder. He forges a golden greatsword out of his coat and can harden the coat into an
// unbreakable shield. Diagolze, the spell that turns everything into gold: gold creeps over whatever it reaches and
// stays; he shapes gold into needles, spears and clouds of lethal debris.
// Linie (anime): a small demon girl; pale pink hair in two low puffy twin tails; small white curved horns; a white
// frilled blouse with big puffed sleeves, a brown dress with a laced bodice and white petticoat frills, striped
// stockings. Erfassen: she copies the movements of warriors she has seen - Eisen's axe technique, a spear lunge
// (the card: the spear driven out from her open hand, rings of light glinting along it), a long-hafted axe swung
// from a leap over the rooftops. No text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fr||!S3.dn||!S3.jw||!S3.ich||!S3.sword)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;const {person,cap,healGlow,sparkle,after}=S3.sai;
const {glowBox}=S3.jw;const {smear}=S3.ich;const {runTo}=S3.dn;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
let SEED=7;const rnd=()=>{SEED=(SEED*16807)%2147483647;return SEED/2147483647};
const GOLD=0xe2ae3e,GOLD2=0xf6d470,GOLDD=0xa87a22;

// ---------------- gold ----------------
// a gold material that can be revealed from below up to a height (local y of the baked mesh), with a bright creeping
// edge and a glint band that can run over it
function goldMat(K,col=GOLD){const T=K.T,U={uH:{value:99},uG:{value:-99}};const m=new T.MeshLambertMaterial({color:col,emissive:0x3a2606,flatShading:true});m.userData.own=true;m.userData.U=U;
 m.onBeforeCompile=sh=>{sh.uniforms.uH=U.uH;sh.uniforms.uG=U.uG;
  sh.vertexShader='varying float vLY;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLY=position.y;');
  sh.fragmentShader='uniform float uH;uniform float uG;varying float vLY;\n'+sh.fragmentShader.replace('void main() {','void main() {\nif(vLY>uH)discard;')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(.55,.42,.16)*smoothstep(.14,0.,abs(vLY-uG))+vec3(.7,.55,.22)*smoothstep(.06,0.,uH-vLY);')};
 m.customProgramCacheKey=()=>'goldclip';return m}
// bake every visible solid mesh under o into one geometry in o's own space (one draw call), for a gold copy of it
function bakeLocal(K,o,skip){o.updateMatrixWorld(true);const T=K.T,inv=new T.Matrix4().copy(o.matrixWorld).invert(),M=new T.Matrix4(),arr=[];let n=0;
 o.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||(skip&&skip(m)))return;let v=m,vis=true;while(v&&v!==o){if(!v.visible)vis=false;v=v.parent}if(!vis||m.material.transparent)return;
  const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();M.multiplyMatrices(inv,m.matrixWorld);g.applyMatrix4(M);arr.push(g);n+=g.attributes.position.count});
 const P=new Float32Array(n*3);let i=0;for(const g of arr){P.set(g.attributes.position.array,i*3);i+=g.attributes.position.count;g.dispose()}
 const G2=new T.BufferGeometry();G2.setAttribute('position',new T.BufferAttribute(P,3));G2.computeVertexNormals();G2.computeBoundingBox();return G2}
// turn a whole fighter to gold: the gold climbs from the feet to the crown, holds (the real body hidden inside so it
// can't move), then cracks and flakes away from the top down
function goldStatue(K,foe,t0,up,holdT,down=.45){const o0=foe.o;let m=null,U=null,lo=0,hi=1,hidden=[];
 K.at(t0,()=>{if(foe.o!==o0)return;const G2=bakeLocal(K,foe.o);lo=G2.boundingBox.min.y;hi=G2.boundingBox.max.y+.02;const mat=goldMat(K);U=mat.userData.U;U.uH.value=lo;m=new K.T.Mesh(G2,mat);m.castShadow=true;m.scale.set(1.025,1.004,1.025);foe.o.add(m);
  K.flag(foe,'hold',up+holdT+down+.1);
  K.add(K.group(),(e)=>{if(foe.o!==o0||!m.parent){if(m.parent)m.parent.remove(m);for(const c of hidden)c.visible=true;return false}const t=e.t;
   if(t<up){U.uH.value=lo+(hi-lo)*ease(t/up);if(Math.random()<.5)sparkle(K,foe.o.localToWorld(K.V((Math.random()-.5)*.4,U.uH.value,(Math.random()-.5)*.3)),GOLD2,1,.2,.4)}
   else if(t<up+holdT){U.uH.value=99;if(!hidden.length){for(const c of foe.o.children)if(c!==m&&c.visible){c.visible=false;hidden.push(c)}}U.uG.value=lo+((t-up)*1.6%1.4)*(hi-lo)/1.0-(hi-lo)*.2}
   else{if(hidden.length){for(const c of hidden)c.visible=true;hidden=[]}const k=clamp01((t-up-holdT)/down);U.uH.value=hi-(hi-lo+.05)*k;U.uG.value=-99;
    if(Math.random()<.9){const p=foe.o.localToWorld(K.V((Math.random()-.5)*.45,Math.max(lo,U.uH.value),(Math.random()-.5)*.35));flake(K,p)}}
   if(t>=up+holdT+down){foe.o.remove(m);return false}return true})});}
// one gold limb (an arm): the gold creeps from the hand up to the shoulder, stays, then breaks off
function goldLimb(K,foe,part,t0,up,holdT){const o0=foe.o;K.at(t0,()=>{if(foe.o!==o0||!part)return;const G2=bakeLocal(K,part);const lo=G2.boundingBox.min.y,hi=G2.boundingBox.max.y+.02;const mat=goldMat(K),U=mat.userData.U;
 // the arm hangs down its own -y: reveal from the hand (lowest local y) upward
 U.uH.value=lo;const m=new K.T.Mesh(G2,mat);m.scale.set(1.1,1.0,1.1);part.add(m);K.flag(foe,'hold',up+holdT+.5);
 K.add(K.group(),(e)=>{if(foe.o!==o0){if(m.parent)m.parent.remove(m);return false}const t=e.t;if(t<up)U.uH.value=lo+(hi-lo)*ease(t/up);else{U.uH.value=99;U.uG.value=lo+((t-up)*2%1.3)*(hi-lo)}
  if(t>=up+holdT){part.updateMatrixWorld(true);for(let i=0;i<10;i++)flake(K,part.localToWorld(K.V((Math.random()-.5)*.12,lo+Math.random()*(hi-lo),(Math.random()-.5)*.12)));part.remove(m);return false}return true})})}
function flake(K,p){const s=fxBox(K,.05+Math.random()*.05,.012,.05+Math.random()*.04,Math.random()<.5?GOLD:GOLD2,1);s.castShadow=false;s.position.copy(p);const v=K.V((Math.random()-.5)*1.2,.4+Math.random()*.8,(Math.random()-.5)*1.2),sp=Math.random()*12;
 K.add(s,(e,dt)=>{v.y-=6*dt;s.position.addScaledVector(v,dt);if(s.position.y<.02){s.position.y=.02;v.set(0,0,0)}s.rotation.x+=sp*dt;s.rotation.z+=sp*.7*dt;s.material.opacity=1-clamp01((e.t-.7)/.4);return e.t<1.1})}
// a glow of gold light gathering in a gloved palm
function palmGlow(K,me,t0,t1,side='aR'){const o0=me.o;K.at(t0,()=>{const g=glowBox(K,.06,.06,.06,GOLD2,0,0,0,.9);g.castShadow=false;g.rotation.set(.7,0,.7);g.position.copy(K.hand(me,side));
 K.add(g,(e)=>{if(me.o!==o0)return false;g.position.copy(K.hand(me,side));const k=Math.min(1,e.t/.25)*(1-clamp01((e.t-(t1-t0))/.2));g.scale.setScalar(.5+k*.9+Math.sin(e.t*20)*.06);g.rotation.y+=.1;g.material.opacity=.85*k;
  if(Math.random()<.4)sparkle(K,g.position,GOLD2,1,.25,.4);return e.t<t1-t0+.2});K.lamp(0xf0c060,(e)=>e.t<t1-t0&&[K.hand(me,side),.3*Math.min(1,e.t/.3)],.35)})}

// ---------------- Macht ----------------
const MSK=0xf6e2d6,MH=0xd2485e,MH2=0xb63450,MHL=0xe8708a,HORN=0xd9cb94,HORN2=0xa8985e,MGR=0x1f4a3e,MGR2=0x173a30,MBL=0x1c2c5e,MBL2=0x2a3e7a,MGL=0x5a1e26;
function goldSword(K){const g=K.group();g.position.y=-.32;const s=K.group();s.position.y=-.01;g.add(s);
 // a long two-handed hilt wrapped dark, a broad gold cross-guard with curled ends, a wide gold blade with a raised ridge
 s.add(K.box(.05,.34,.05,0x3a2410,0,.1,0),K.box(.075,.06,.075,GOLD,0,.29,0));for(let i=0;i<5;i++)s.add(K.box(.056,.02,.056,GOLDD,0,-.03+i*.065,0));
 s.add(K.box(.34,.05,.08,GOLD,0,-.08,0));for(const sd of [-1,1]){const c=K.box(.05,.1,.07,GOLD,sd*.18,-.05,0);c.rotation.z=sd*.5;s.add(c)}
 const bl=K.group();bl.position.y=-.1;s.add(bl);const L=1.25;const bm=K.group();bl.add(bm);
 bm.add(K.box(.2,L-.12,.04,GOLD,0,-(L-.12)/2,0),K.box(.045,L-.14,.06,GOLD2,0,-(L-.14)/2,0));const tip=K.box(.14,.14,.038,GOLD,0,-L+.07,0);tip.rotation.z=Math.PI/4;bm.add(tip);
 s.rotation.y=Math.PI/2;g.visible=false;g.userData={s,blade:bl,grow:bm,len:L};return g}
function machtBuild(K){const {g,b}=person(K,{top:MGR,pants:0x24262c,sleeve:MGR,cuff:MGR2,hand:MGL,skin:MSK,shoe:0x2a1e18,hip:.98,legH:.93,neck:.78,eye:0x4a7ab8,eh:.03,brow:MH2,browTilt:-.06,mouth:0xb87a6a,mw:.05,bw:.36,bd:.22});
 // the long dark-green shirt, buttoned up to a high collar, falling in hinged skirts to his knees; a dark sash
 b.body.add(K.box(.3,.1,.25,MGR,0,.6,-.005),K.box(.24,.08,.24,MGR2,0,.66,0));for(let i=0;i<5;i++)b.body.add(K.box(.03,.03,.012,GOLD,.0,.55-i*.1,.116));
 b.body.add(K.box(.38,.07,.24,0x2a2418,0,.12,0));
 for(const [sd,z] of [[-1,1],[1,1],[0,-1]]){const pv=K.group();pv.position.set(sd*.09,.08,z*.09);b.body.add(pv);pv.add(K.box(sd?.18:.37,.66,.03,MGR,0,-.33,z*.028),K.box(sd?.18:.37,.03,.034,GOLDD,0,-.64,z*.028))}
 for(const a of [b.aL,b.aR])a.add(K.box(.17,.3,.19,MGR,0,-.14,0));for(const f of [b.aLf,b.aRf])f.add(K.box(.16,.16,.18,MGR,0,-.12,0));
 // gold bands and fringe round his right upper arm and forearm
 for(const y of [-.08,-.22])b.aR.add(K.box(.185,.035,.205,GOLD,0,y,0));for(let i=0;i<6;i++)b.aR.add(K.box(.02,.08,.02,GOLD2,-.08+i*.032,-.27,.1));b.aRf.add(K.box(.17,.03,.19,GOLD,0,-.2,0));
 // the coat over his left shoulder: a broad deep-blue drape down his back and left side, gold-trimmed, swaying
 const C=K.group();C.position.set(-.12,.66,-.02);b.body.add(C);b.coat=C;C.add(K.box(.2,.08,.28,MBL,0,0,0));
 const back=K.group();back.position.set(.06,0,-.13);C.add(back);back.add(K.box(.5,1.25,.03,MBL,0,-.6,0),K.box(.5,.035,.034,GOLD,0,-1.22,0),K.box(.035,1.25,.034,GOLD,.24,-.6,0));b.coatBack=back;
 const side=K.group();side.position.set(-.11,0,.02);C.add(side);side.add(K.box(.03,1.1,.3,MBL2,0,-.53,0),K.box(.034,.035,.3,GOLD,0,-1.07,0),K.box(.034,1.1,.035,GOLD,0,-.53,.15));b.coatSide=side;
 // hair: crimson, a full crown over the scalp, a fringe parted over the brow, long locks down past his shoulders
 const H=K.group(cap(K,MH,1.0,.3));for(const [x,dx] of [[-.11,-.02],[-.06,-.02],[.0,.02],[.06,.03],[.11,.02]])H.add(strand(K,x>0?MH:MHL,[[x,.36,.12],[x+dx*.6,.27,.145],[x+dx,.2,.142]],.035,.01));
 for(let i=0;i<9;i++){const x=-.14+i*.035,e=-.32-((i*5)%4)*.06;H.add(strand(K,i%2?MH:MH2,[[x*.9,.34,-.1],[x*1.1,.15,-.17],[x*1.3,-.1,-.19],[x*1.4,e,-.16]],.045,.006))}
 for(const sd of [-1,1])for(let j=0;j<2;j++)H.add(strand(K,j?MH2:MH,[[sd*.145,.3,.04-j*.06],[sd*.17,.1,.0-j*.06],[sd*.2,-.15,.02-j*.05],[sd*.22,-.3-j*.08,.03-j*.04]],.04,.006));
 b.head.add(H);b.hair=H;b.head.add(K.box(.07,.012,.02,0xc89a94,-.065,.142,.136),K.box(.07,.012,.02,0xc89a94,.065,.142,.136));
 // horns: from the temples out and up, sweeping back, tapering, with a darker underside
 for(const sd of [-1,1]){b.head.add(strand(K,HORN,[[sd*.13,.27,.03],[sd*.25,.31,.01],[sd*.36,.38,-.03],[sd*.42,.5,-.09],[sd*.42,.63,-.17],[sd*.37,.72,-.25]],.058,.012,8));b.head.add(strand(K,HORN2,[[sd*.14,.26,.02],[sd*.25,.29,.0],[sd*.35,.35,-.03]],.052,.035,6))}
 b.grip=goldSword(K);b.aRf.add(b.grip);b.blade=b.grip.userData.blade;b.bladeLen=b.grip.userData.len;g.userData.b=b;return g}
const MST={aR:-.08,aRz:.08,aRf:-.25,aL:-.05,aLz:-.08,aLf:-.15,sw:-.2};
function machtIdle(f,t,dt){const b=f.b,p=f.pose;const k=1-Math.exp(-(f.prate||10)*dt);
 if(b.coatBack){b.coatBack.rotation.x=-.04-Math.sin(t*1.3)*.025+(p.coatX||0);b.coatSide.rotation.z=-.05-Math.sin(t*1.1+1)*.03+(p.coatZ||0)}
 if(b.grip&&!(f.cutLock&&f.cutLock.aR)){b.grip.rotation.x+=((p.sw??MST.sw)-b.grip.rotation.x)*k;b.grip.rotation.z+=((p.swz??0)-b.grip.rotation.z)*k;b.grip.rotation.y+=((p.swy??0)-b.grip.rotation.y)*k;b.aRf.rotation.y-=b.aRf.rotation.y*k}
 if(p.aR!=null||p.aRf!=null||p.aL!=null||p.aLf!=null)return;for(const a of ['aR','aL']){b[a].rotation.x+=(MST[a]-b[a].rotation.x)*k;b[a].rotation.z+=(MST[a+'z']-b[a].rotation.z)*k;b[a+'f'].rotation.x+=(MST[a+'f']-b[a+'f'].rotation.x)*k}}
F.macht={height:1.98,idle:machtIdle,build:K=>machtBuild(K)};
S3.sword.STYLE.macht={w:.75,step:.24,back:.45,off:false,wrist:true};

// Gold Conversion (the card: Macht lifting a gloved hand, gold light gathering in it): the light gathers in his palm,
// he turns the hand toward the enemy and their sword arm turns to gold from the fingers up; a gold sheen runs over
// his coat
MV.macht_gold=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);
 swing(K,me,[[0,{}],[.25,{aR:-1.05,aRz:-.25,aRf:-1.25,look:.05,lean:-.03},'io'],[.6,{aR:-1.1,aRz:-.2,aRf:-1.3}],[.8,{aR:-1.35,aRz:.05,aRf:-.25,twist:-.15,look:.02},'out'],[1.3,{aR:-1.3,aRz:.05,aRf:-.3}],[1.6,{aR:MST.aR,aRz:MST.aRz,aRf:MST.aRf,twist:0,look:0,lean:0}]],{rate:10});
 palmGlow(K,me,.15,.85);
 K.at(.8,()=>{if(me.o!==o0)return;const a=K.hand(me,'aR'),c=K.chest(foe);for(let i=0;i<6;i++){const s=fxBox(K,.04,.04,.12,GOLD2,.9);s.castShadow=false;s.position.copy(a);const k0=i*.04;
  K.add(s,(e)=>{const k=clamp01((e.t-k0)/.22);s.position.lerpVectors(a,c,k);s.lookAt(c);s.material.opacity=.9*(1-clamp01((e.t-k0-.22)/.1));return e.t<k0+.34})}});
 goldLimb(K,foe,foe.b&&foe.b.aR,1.0,.45,1.2);K.at(1.0,()=>K.pose(foe,{aR:-.15,aRz:.05,look:-.1},1.6));
 K.at(.9,()=>healGlow(K,me,GOLD2,0,.9,.3));return 1.0};

// Diagolze (the card: Macht turning his face away, gold motes drifting): he lifts his hand and opens it; gold runs out
// across the ground from his feet to the enemy, square by square, and climbs them from the feet to the crown - a
// gold statue - then cracks and flakes away
MV.diagolze=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,3.4);
 swing(K,me,[[0,{}],[.3,{aR:-.9,aRz:-.15,aRf:-.6,look:.08,lean:-.04},'io'],[.55,{aR:-1.25,aRz:.15,aRf:-.15,look:-.04,twist:-.1},'out'],[2.6,{aR:-1.2,aRz:.12,aRf:-.18}],[3.3,{aR:MST.aR,aRz:MST.aRz,aRf:MST.aRf,look:0,lean:0,twist:0}]],{rate:8});
 palmGlow(K,me,.25,.75);
 // the gold path across the ground: tiles flipping to gold one after another
 K.at(.55,()=>{const a=me.pos.clone(),b=foe.pos.clone(),n=Math.max(4,Math.round(a.distanceTo(b)/.3));const side=K.V(-f.z,0,f.x);
  for(let i=0;i<n;i++)for(const s of [-1,0,1]){if(s&&Math.random()<.4)continue;const k=(i+.5)/n;const p=a.clone().lerp(b,k).addScaledVector(side,s*.3+(Math.random()-.5)*.08);p.y=.012+Math.random()*.004;
   const tile=fxBox(K,.28,.012,.28,Math.random()<.5?GOLD:GOLD2,1);tile.castShadow=false;tile.position.copy(p);tile.rotation.y=Math.atan2(f.x,f.z);tile.scale.setScalar(.01);const t0=k*.4;
   K.add(tile,(e)=>{const u=e.t-t0;tile.scale.setScalar(u<0?.01:Math.min(1,u/.08));tile.material.opacity=1-clamp01((e.t-2.4)/.4);return e.t<2.8})}});
 K.lamp(0xf0c060,(e)=>e.t<2.6&&[K.chest(foe),.25*Math.min(1,e.t/.6)],.3);
 goldStatue(K,foe,.95,.8,1.3);K.at(.5,()=>{K.flag(foe,'hold',3);K.pose(foe,{aR:-.5,aRz:.2,aL:-.45,aLz:-.2,lean:-.08,look:.1},1.6)});
 K.at(3.05,()=>{K.knock(foe,.25,.05,0);K.pose(foe,{crouch:.25,lean:.25},.6)});return .95};

// Golden Blade (the card: Macht forging a sword of gold from his coat): his right hand takes hold of the coat at his
// left shoulder and draws out a hilt; gold runs down from it into a broad greatsword; he strides in and brings it down
// two-handed from over his right shoulder, follows through low, and the blade melts back into the coat as he goes home
MV.macht_blade=(K,me,foe)=>{const o0=me.o,b=me.b,f=fwd(K,me);hold(K,me,2.4);const sw=b.grip,gm=sw.userData.grow;
 K.at(.0,()=>{if(me.o!==o0)return;gm.scale.y=.01;sw.visible=true});
 S3.sword.cut(K,me,[[0,{h:[-.35,.5,.2],d:[.1,-.3,.95],look:.05}],[.5,{h:[-.3,.52,.22],d:[.05,-.4,.9],coatZ:-.15}],[.8,{h:[.25,.1,.45],d:[.2,.9,.4],two:.6,ease:'io'}],
  [1.0,{h:[.32,.72,.05],d:[.25,.6,-.75],two:1,twist:.35,lean:-.08,ease:'io'}],[1.25,{h:[.3,.75,.02],d:[.25,.55,-.8],two:1}],
  [1.36,{h:[.1,.35,.6],d:[-.1,.8,.55],two:1,ease:'in'}],[1.46,{h:[-.05,-.05,.85],d:[-.25,-.55,.8],two:1,twist:-.4,lean:.38,crouch:.22,ease:'snap'}],[1.6,{h:[-.3,-.35,.55],d:[-.45,-.85,.25],two:1,twist:-.5,lean:.32,ease:'out'}],
  [2.0,{h:[-.28,-.32,.5],d:[-.4,-.85,.3],two:1,twist:-.4,lean:.25}],[2.4,{h:[.15,-.3,.3],d:[.1,-.8,.6],two:0,twist:0,lean:0,crouch:0,look:0,coatZ:0}]],{blend:.1});
 // the gold flowing from the coat down into the blade
 K.at(.35,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=ease(clamp01(e.t/.5));gm.scale.y=Math.max(.01,k);
  if(Math.random()<.8){const s=fxBox(K,.05,.05,.05,Math.random()<.5?GOLD:GOLD2,.95);s.castShadow=false;me.o.updateMatrixWorld(true);s.position.copy(b.coat.localToWorld(K.V(0,-.1-Math.random()*.4,.05)));const to=b.blade.localToWorld(K.V(0,-k*b.bladeLen,0));const fr=s.position.clone();
   K.add(s,(e2)=>{s.position.lerpVectors(fr,to,ease(clamp01(e2.t/.2)));s.material.opacity=.95*(1-clamp01((e2.t-.2)/.1));return e2.t<.3})}return e.t<.5}));
 K.at(.85,()=>{if(me.o!==o0)return;const to=spotBy(K,me,foe,1.75);runTo(K,me,to,0,.4,1.9)});
 smear(K,me,1.36,1.6,GOLD2,.16,.9,.28);
 K.at(1.46,()=>{K.impact(.12,3);K.knock(foe,.5,.08,0);const p=K.chest(foe);for(let i=0;i<8;i++)flake(K,p.clone().add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.5,0)));K.dust(foe.pos,5,.18)});
 // the blade melts back into the coat
 K.at(2.05,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=1-clamp01(e.t/.35);gm.scale.y=Math.max(.01,k);if(Math.random()<.6)sparkle(K,b.blade.localToWorld(K.V(0,-k*b.bladeLen,0)),GOLD2,1,.15,.35);if(k<=0)sw.visible=false;return k>0}));
 return 1.46};

// Golden City (the card: the golden city of Weise glowing on its plateau): he throws his coat open with his left arm;
// gold city walls - crenellated ramparts and a gate tower - rise from the ground in an arc between him and the enemy,
// hold, glinting, and sink back down
MV.golden_city=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,2.4);
 swing(K,me,[[0,{}],[.3,{aL:-1.0,aLz:-.9,aLf:-.2,coatZ:-.5,coatX:.3,look:.05,lean:-.03},'out'],[1.8,{aL:-.95,aLz:-.85,aLf:-.2,coatZ:-.45,coatX:.25}],[2.3,{aL:MST.aL,aLz:MST.aLz,aLf:MST.aLf,coatZ:0,coatX:0,look:0,lean:0}]],{rate:9});
 K.at(.3,()=>{if(me.o!==o0)return;const c=me.pos.clone().addScaledVector(f,1.25);const W=K.group();W.position.copy(c);W.position.y=-3;W.rotation.y=Math.atan2(f.x,f.z);K.add(W,()=>!!W.parent);
  const mat=goldMat(K,GOLD),mat2=goldMat(K,GOLDD);const box=(w,h,d,x,y,z,m=mat)=>{const s=new K.T.Mesh(new K.T.BoxGeometry(w,h,d),m);s.position.set(x,y,z);s.castShadow=true;W.add(s);return s};
  for(let i=-2;i<=2;i++){if(i===0)continue;const x=i*.7,z=-Math.abs(i)*.22;box(.68,1.3,.3,x,.65,z);for(let j=0;j<3;j++)box(.14,.18,.32,x-.24+j*.24,1.39,z);box(.1,.35,.02,x,.85,z+.16,mat2)}
  box(.62,1.9,.5,0,.95,.05);box(.7,.1,.58,0,1.92,.05,mat2);for(let j=0;j<3;j++)box(.14,.2,.5,-.22+j*.22,2.07,.05);box(.3,.7,.04,0,.35,.31,mat2);
  const U=mat.userData.U,U2=mat2.userData.U;
  K.add(K.group(),(e)=>{const t=e.t;W.position.y=t<.45?-3+3*ease(t/.45):t<1.55?0:-3*ease(clamp01((t-1.55)/.45));U.uG.value=U2.uG.value=((t*1.4)%1.6)*3-.4;
   if(t<.45&&Math.random()<.7)K.dust(c.clone().addScaledVector(side,(Math.random()-.5)*3),1,.16,0xc8a860);if(t>=2.0){W.parent&&W.parent.remove(W);return false}return true});
  K.lamp(0xf0c060,(e)=>e.t<1.9&&[c.clone().add(K.V(0,1.2,0)),.25*Math.min(1,e.t/.4)*(1-clamp01((e.t-1.5)/.4))],.3)});
 K.at(.45,()=>healGlow(K,me,GOLD2,0,1.2,.3));return .45};

// Gold Curse (the card: gold light bursting from his raised gloved hand): he draws his hand back by his chest, the
// light swells, and he throws it open: a volley of gold needles flies point-first into the enemy, gold crusting where
// they strike, then a cloud of glittering gold debris hangs round them, dragging at their movements
MV.macht_curse=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,2.0);
 swing(K,me,[[0,{}],[.3,{aR:-.75,aRz:-.55,aRf:-1.55,twist:.25,look:.05},'io'],[.6,{aR:-.8,aRz:-.5,aRf:-1.6,twist:.3}],[.72,{aR:-1.4,aRz:.1,aRf:-.12,twist:-.2,lean:.12},'snap'],[1.4,{aR:-1.35,aRz:.1,aRf:-.15,twist:-.15,lean:.08}],[1.9,{aR:MST.aR,aRz:MST.aRz,aRf:MST.aRf,twist:0,lean:0,look:0}]],{rate:11});
 palmGlow(K,me,.2,.72);
 K.at(.72,()=>{if(me.o!==o0)return;const a=K.hand(me,'aR');const c=K.chest(foe);for(let i=0;i<14;i++){const n=glowBox(K,.06,.06,.55,i%2?GOLD:GOLD2,0,0,0,1);n.castShadow=false;const k0=i*.035;
   const fr=a.clone().add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.3,(Math.random()-.5)*.3)),to=c.clone().add(K.V((Math.random()-.5)*.35,(Math.random()-.4)*.7,(Math.random()-.5)*.3));const mid=fr.clone().lerp(to,.5).add(K.V(0,.15+Math.random()*.2,0));n.position.copy(fr);n.visible=false;
   K.add(n,(e)=>{const u=clamp01((e.t-k0)/.22);n.visible=e.t>=k0;const p=fr.clone().lerp(mid,u).lerp(mid.clone().lerp(to,u),u);const q=fr.clone().lerp(mid,Math.min(1,u+.05)).lerp(mid.clone().lerp(to,Math.min(1,u+.05)),Math.min(1,u+.05));n.position.copy(p);if(u<1)n.lookAt(q);if(u<1&&u>0&&Math.random()<.6){const tr=fxBox(K,.03,.03,.25,GOLD2,.6);tr.castShadow=false;tr.position.copy(p);tr.quaternion.copy(n.quaternion);K.add(tr,(e3)=>{tr.material.opacity=.6*(1-e3.t/.15);return e3.t<.15})}
    if(u>=1&&!n.userData.hit){n.userData.hit=1;const cr=fxBox(K,.09,.09,.04,GOLD,1);cr.castShadow=false;cr.position.copy(to);cr.lookAt(fr);K.add(cr,(e2)=>{cr.material.opacity=1-clamp01((e2.t-1.2)/.3);return e2.t<1.5})}
    n.material.opacity=u<1?1:1-clamp01((e.t-k0-.22)/.08);return e.t<k0+.3})}});
 K.at(.95,()=>{K.impact(.08,1.8);K.knock(foe,.25,.03);const c=K.chest(foe);const motes=[];for(let i=0;i<34;i++){const m=fxBox(K,.065,.065,.065,i%3?GOLD:GOLD2,.9);m.castShadow=false;const a=Math.random()*6.28,r=.35+Math.random()*.4,y=-.6+Math.random()*1.3;m.position.copy(c).add(K.V(Math.cos(a)*r,y,Math.sin(a)*r));motes.push([m,a,r,y]);
   K.add(m,(e)=>{const d=motes.find(x=>x[0]===m);d[1]+=.03;const cc=K.chest(foe);m.position.set(cc.x+Math.cos(d[1])*d[2],cc.y+d[3]+Math.sin(e.t*3+d[1])*.05,cc.z+Math.sin(d[1])*d[2]);m.rotation.x+=.1;m.material.opacity=.9*(1-clamp01((e.t-1.6)/.4));return e.t<2})}
  K.pose(foe,{crouch:.15,lean:.12,aR:-.4,aL:-.4},1.2)});return .95};

// ---------------- Linie ----------------
const LSK=0xf8e6e0,LH=0xf2c8cc,LH2=0xe0aab2,LWH=0xf4f2f4,LBR=0x7a4a2e,LBR2=0x5e3822,LST=0xc8a088;
function linieWeapons(K){const g=K.group();g.position.y=-.33;
 // the spear: a long pale shaft, a ringed collar, two curved side hooks and a long leaf head
 const sp=K.group();g.add(sp);sp.add(K.box(.055,1.85,.055,0xd8c8a0,0,-.25,0),K.box(.065,.08,.065,0xd8dce4,0,-1.16,0),K.box(.06,.06,.06,0xd8dce4,0,.68,0));
 for(const sd of [-1,1]){const h=K.box(.025,.16,.04,0xd8dce4,sd*.07,-1.2,0);h.rotation.z=sd*.7;sp.add(h)}const hd=K.group();hd.position.y=-1.2;sp.add(hd);hd.add(K.box(.12,.44,.035,0xf0f4fa,0,-.24,0),K.box(.03,.44,.05,0xc8d0dc,0,-.24,0));const pt=K.box(.09,.09,.034,0xf0f4fa,0,-.48,0);pt.rotation.z=Math.PI/4;hd.add(pt);
 // the long-hafted axe: dark haft, a broad crescent blade with a back spike, a top spike
 const ax=K.group();g.add(ax);ax.add(K.box(.045,1.7,.045,0x4a3a2a,0,-.3,0),K.box(.06,.06,.06,0x8a8e96,0,.56,0));const head=K.group();head.position.y=-1.05;ax.add(head);
 head.add(K.box(.06,.26,.07,0x8a8e96,0,0,0),K.box(.03,.42,.26,0xc8ccd4,0,-.02,.17),K.box(.03,.3,.06,0xe8ecf4,0,-.02,.31),K.box(.03,.12,.14,0x8a8e96,0,0,-.1),K.box(.04,.2,.04,0xc8ccd4,0,-.22,0));
 sp.visible=ax.visible=false;g.userData={sp,ax,spHead:hd,axHead:head,edge:K.V(0,0,1)};return g}
function linieBuild(K){const {g,b}=person(K,{top:LWH,pants:0xa88a70,sleeve:LWH,cuff:LWH,hand:LSK,skin:LSK,shoe:0x3a2418,hip:.74,legH:.7,neck:.62,eye:0x8a5ab8,eh:.04,brow:LH2,browTilt:.04,mouth:0xc07a7a,mw:.04,bw:.3,bd:.19});
 // the brown dress: a laced bodice over the white blouse, a full skirt flaring over white petticoat frills
 b.body.add(K.box(.31,.3,.2,LBR,0,.2,.0));for(let i=0;i<4;i++)b.body.add(K.box(.08,.012,.012,LWH,0,.1+i*.06,.103));b.body.add(K.box(.2,.06,.04,LWH,0,.55,.1));
 for(const [sd,z] of [[-1,1],[1,1],[0,-1],[-1,-1],[1,-1]]){const pv=K.group();pv.position.set(sd*.08,.06,z*.07);pv.rotation.x=-z*.32;pv.rotation.z=sd*.3;b.body.add(pv);pv.add(K.box(sd?.2:.32,.38,.03,LBR,0,-.19,z*.02),K.box(sd?.22:.34,.08,.035,LWH,0,-.41,z*.018),K.box(sd?.18:.29,.03,.04,LBR2,0,-.36,z*.022))}
 // puffed juliet sleeves
 for(const a of [b.aL,b.aR]){const p=K.ball(.12,LWH,0,-.06,0,1);p.scale.set(1,.95,1);a.add(p);a.add(K.box(.13,.2,.14,LWH,0,-.2,0))}for(const f of [b.aLf,b.aRf])f.add(K.box(.12,.2,.13,LWH,0,-.1,0),K.box(.14,.04,.15,LWH,0,-.22,0));
 for(const l of [b.lLk,b.lRk])if(l)for(let i=0;i<3;i++)l.add(K.box(.137,.07,.157,0x5a3a28,0,-.07-i*.12,0));
 // hair: pale pink, a crown with a side-swept fringe, two low puffy twin tails tied with black ribbons
 const H=K.group(cap(K,LH,1.0,.31));for(const [x,dx] of [[-.1,-.02],[-.05,.0],[.0,.02],[.05,.03],[.1,.02]])H.add(strand(K,x<0?LH2:LH,[[x,.35,.12],[x+dx*.6,.26,.145],[x+dx,.19,.143]],.034,.01));
 for(const sd of [-1,1]){H.add(strand(K,LH,[[sd*.14,.3,.03],[sd*.16,.15,.02],[sd*.15,.05,.06]],.035,.012));H.add(K.box(.07,.05,.05,0x1a1418,sd*.15,.14,-.12));
  const tail=K.group();tail.position.set(sd*.17,.12,-.13);H.add(tail);for(let i=0;i<3;i++){const p=K.ball(.11-i*.012,i%2?LH2:LH,sd*(.04+i*.02),-.07-i*.12,-.04-i*.02,1);p.scale.set(1.05,1.2,1);tail.add(p)}tail.add(strand(K,LH2,[[sd*.08,-.3,-.09],[sd*.1,-.38,-.1],[sd*.09,-.44,-.08]],.05,.01));b['tail'+(sd<0?'L':'R')]=tail}
 b.head.add(H);b.hair=H;
 // small white curved horns
 for(const sd of [-1,1])b.head.add(strand(K,0xf0ece4,[[sd*.09,.34,.04],[sd*.13,.42,.02],[sd*.17,.45,-.03]],.03,.008,6));
 b.grip=linieWeapons(K);b.aRf.add(b.grip);g.userData.b=b;return g}
const LST0={aR:-.05,aRz:.12,aRf:-.3,aL:-.05,aLz:-.12,aLf:-.3};
function linieIdle(f,t,dt){const b=f.b,p=f.pose;const k=1-Math.exp(-(f.prate||12)*dt);if(b.tailL){b.tailL.rotation.x=Math.sin(t*2)*.05;b.tailR.rotation.x=Math.sin(t*2+.6)*.05}
 if(b.grip&&!(f.cutLock&&f.cutLock.aR)){b.grip.rotation.x+=((p.sw??0)-b.grip.rotation.x)*k;b.grip.rotation.z+=((p.swz??0)-b.grip.rotation.z)*k;b.grip.rotation.y+=((p.swy??0)-b.grip.rotation.y)*k;b.aRf.rotation.y-=b.aRf.rotation.y*k}}
F.linie={height:1.5,idle:linieIdle,build:K=>linieBuild(K)};
S3.sword.STYLE.linie={w:.35,step:.2,back:.35,off:true,wrist:true};
// summon a weapon out of the void: a dark ripple at her hand, the weapon sliding out of it
function summon(K,me,kind,t0,t1){const o0=me.o,w=me.b.grip.userData;K.at(t0,()=>{if(me.o!==o0)return;const W=w[kind];W.visible=true;W.scale.setScalar(.05);me.b.blade=kind==='sp'?w.spHead:w.axHead;me.b.bladeLen=.4;w.len=kind==='sp'?1.75:1.45;w.blade=null;
 K.ring(K.hand(me,'aR'),0x6a3a9a,.32,.35,.75);
 K.add(K.group(),(e)=>{if(me.o!==o0)return false;W.scale.setScalar(Math.min(1,.05+e.t/.25));return e.t<.25})});
 K.at(t1,()=>{if(me.o!==o0)return;const W=w[kind];K.add(K.group(),(e)=>{if(me.o!==o0)return false;W.scale.setScalar(Math.max(.01,1-e.t/.25));if(Math.random()<.5)sparkle(K,K.hand(me,'aR'),0xb080e0,1,.3,.3);if(e.t>=.25){W.visible=false;W.scale.setScalar(1);return false}return true})})}
// rings of white light glinting along a spear (the card)
function glint(K,p,t0){K.at(t0,()=>{K.ring(p,0xf4f8ff,.35,.3,.9);K.ring(p,0xf4f8ff,.65,.4,.7);
 const c=fxBox(K,.9,.02,.02,0xffffff,.9),c2=fxBox(K,.02,.9,.02,0xffffff,.9);for(const s of [c,c2]){s.castShadow=false;s.position.copy(p);K.add(s,(e)=>{s.material.opacity=.9*(1-e.t/.2);s.scale.setScalar(1-e.t*2);return e.t<.2})}})}

// Eroberung (the card: Linie lunging, the spear driven out of her open hand, rings of light along it): a spear slides
// out of the void into her hand; she lunges and thrusts, draws back, then drives it out again with her open palm
// behind the butt - two strikes, rings of light glinting at the point on each
MV.linie_copy=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,2.0);summon(K,me,'sp',.0,1.55);
 K.at(.05,()=>{if(me.o!==o0)return;runTo(K,me,spotBy(K,me,foe,1.55),0,.3,1.8)});
 S3.sword.cut(K,me,[[0,{h:[.25,.05,.3],d:[.05,-.2,1],two:.6}],[.3,{h:[.3,.15,.1],d:[0,.05,1],two:1,twist:.4,crouch:.2,ease:'io'}],[.42,{h:[.05,.15,.95],d:[0,0,1],two:.6,twist:-.25,lean:.35,crouch:.28,ease:'snap'}],
  [.6,{h:[.25,.15,.15],d:[0,.05,1],two:1,twist:.45,lean:.05,crouch:.2,ease:'io'}],[.72,{h:[.0,.18,1.05],d:[0,.02,1],two:0,twist:-.35,lean:.42,crouch:.3,aL:-1.45,aLz:.25,aLf:-.05,ease:'snap'}],[1.0,{h:[0,.16,1.0],d:[0,0,1],two:0,lean:.38}],
  [1.6,{h:[.25,-.2,.2],d:[0,-.6,.8],two:0,twist:0,lean:0,crouch:0,aL:LST0.aL,aLz:LST0.aLz,aLf:LST0.aLf}]],{blend:.08});
 const tipW=()=>{const h=me.b.grip.userData.spHead;me.o.updateMatrixWorld(true);return h.localToWorld(K.V(0,-.4,0))};
 K.at(.42,()=>{glint(K,tipW(),0);K.impact(.06,1.4);K.knock(foe,.2,.02);spray(K,K.chest(foe),0x9a1020,1)});
 K.at(.72,()=>{glint(K,tipW(),0);K.impact(.08,1.8);K.knock(foe,.35,.04);spray(K,K.chest(foe),0x9a1020,1)});return .42};

// Hero's Axe Technique (Eisen's technique, copied): the long axe comes out of the void; she plants her front foot and
// swings it round in one wide, flat, heavy arc at waist height, hips leading, the blade dragging behind and then
// whipping through the enemy's middle, and follows through past them
MV.linie_axe=(K,me,foe)=>{const o0=me.o;hold(K,me,2.1);summon(K,me,'ax',.0,1.75);
 K.at(.05,()=>{if(me.o!==o0)return;runTo(K,me,spotBy(K,me,foe,1.35),0,.3,1.9)});
 S3.sword.cut(K,me,[[0,{h:[.3,-.1,.25],d:[.1,-.5,.85],two:.5}],[.35,{h:[.55,.25,-.2],d:[.75,.25,-.6],two:1,twist:.75,crouch:.25,lean:-.05,ease:'io'}],[.55,{h:[.6,.25,-.25],d:[.8,.2,-.55],two:1,twist:.8}],
  [.68,{h:[.5,.15,.45],d:[.95,.05,.3],two:1,twist:.35,ease:'in'}],[.76,{h:[0,.12,.95],d:[0,0,1],two:1,twist:-.25,lean:.25,crouch:.3,ease:'snap'}],[.88,{h:[-.55,.12,.55],d:[-.9,0,.4],two:1,twist:-.7,lean:.25,ease:'out'}],
  [1.25,{h:[-.5,.05,.5],d:[-.85,-.2,.4],two:1,twist:-.6,lean:.2}],[1.75,{h:[.3,-.1,.25],d:[.1,-.5,.85],two:0,twist:0,lean:0,crouch:0}]],{blend:.08});
 smear(K,me,.66,.9,0xe8ecf4,.18,.95,.25);
 K.at(.76,()=>{K.impact(.12,2.6);K.knock(foe,.55,.05,0);const p=K.chest(foe);p.y-=.2;for(let i=0;i<6;i++)spray(K,p,0x9a1020,1);K.pose(foe,{crouch:.3,lean:.4,aR:-.4,aL:-.4},.6)});return .76};

// Mimicked Footwork (the card: Linie leaping over the rooftops, the long axe swung up overhead): she reads the
// enemy, two quick copied side-steps with after-images, then a high leap with the axe raised overhead, landing light
// back in her spot, ready
MV.linie_step=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),side=K.V(-f.z,0,f.x);hold(K,me,2.0);const home=me.pos.clone();summon(K,me,'ax',.75,1.8);
 swing(K,me,[[0,{}],[.15,{look:.1,crouch:.15,lean:.05}],[.3,{crouch:.25,lean:.12,lL:-.3,lR:.3}],[.5,{crouch:.25,lean:.12,lL:.3,lR:-.3}],[.75,{crouch:.35,aR:-2.6,aRz:.1,aRf:-.4,aL:-2.5,aLz:-.1,aLf:-.4,sw:-.5,lean:-.1}],
  [1.0,{crouch:0,aR:-2.9,aRz:.05,aRf:-.3,aL:-2.85,aLz:-.05,aLf:-.3,sw:-.6,lL:-.6,lR:.4,lean:-.15}],[1.45,{crouch:.3,aR:-1.2,aRf:-.4,aL:-1.1,aLf:-.4,sw:.1,lL:0,lR:0,lean:.1}],[1.9,{crouch:0,aR:LST0.aR,aRz:LST0.aRz,aRf:LST0.aRf,aL:LST0.aL,aLz:LST0.aLz,aLf:LST0.aLf,sw:0,lean:0,look:0}]],{rate:14});
 for(const [t,s] of [[.22,1],[.42,-1]])K.at(t,()=>{if(me.o!==o0)return;after(K,me,.35,.45,.3);const to=me.pos.clone().addScaledVector(side,s*.5);const a=me.pos.clone();K.dust(me.pos,2,.12);
  K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.pos.lerpVectors(a,to,ease(clamp01(e.t/.12)));return e.t<.12})});
 K.at(.8,()=>{if(me.o!==o0)return;const a=me.pos.clone();K.dust(me.pos,4,.16);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.6);me.pos.lerpVectors(a,home,ease(k));me.pos.y=Math.sin(k*Math.PI)*1.5;me.o.position.y=me.pos.y;me.vel.set(0,0,0);if(k>=1){me.pos.y=0;K.dust(me.pos,3,.14)}return k<1})});
 K.at(.9,()=>healGlow(K,me,0xc8a8ff,0,.8,.25));return .5};

// ---------------- wins ----------------
// Macht: unhurried, he turns his gloved palm up and watches gold glint in it
S3.wins.macht=(K,me)=>{K.pose(me,{aR:-.95,aRz:-.2,aRf:-1.2,look:-.2,lean:-.02,aL:-.05,aLz:-.08,aLf:-.15});palmGlow(K,me,.4,3.5)};
// Linie: she takes out an apple and bites it
S3.wins.linie=(K,me)=>{const o0=me.o;K.pose(me,{aR:-1.25,aRz:-.3,aRf:-1.75,look:.05,aL:-.15,aLz:-.1,aLf:-.6});const ap=K.group(K.ball(.06,0xc8282e,0,0,0,1),K.box(.012,.04,.012,0x4a3018,0,.06,0),K.box(.04,.01,.025,0x3a8a3a,.02,.07,0));ap.position.copy(K.hand(me,'aR'));
 K.add(ap,(e)=>{if(me.o!==o0)return false;me.o.updateMatrixWorld(true);ap.position.copy(me.b.aRf.localToWorld(K.V(0,-.4,.07)));return e.t<6})};

// ---------------- grounds ----------------
// the Golden City of Weise: a square paved in gold stone, gabled town houses of solid gold on every side (real
// size: three storeys), a gold fountain, gold trees, and citizens caught mid-step, all gold; the great barrier dome
// faint over the far rooftops, a pale sky; glints running over the gold
G.weise=K=>{const T=K.T,r=K.rnd||rnd;K.floor(.05);K.bg(0xb8c8d8);K.sun(0xfff2dc,.72,[-4,10,3]);K.hemi(0xd8e0ec,0x7a6a48,.7);
 const far=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0xb89448));far.rotation.x=-Math.PI/2;far.position.y=-.3;K.world(far);K.world(K.box(34,.3,40,0xc8a458,-4,-.15,0));
 {const c=[];for(let iz=0;iz<22;iz++)for(let ix=0;ix<10;ix++)c.push([1.18,.02,1.18,(ix*7+iz*3)%5<2?0xd4b064:(ix+iz)%2?0xc8a458:0xbe9a4e,-14+ix*1.2,.012,-14+iz*1.2]);K.scatter(c)}
 const GW=[0xd8ac48,0xcca044,0xe0b854],GR=0x9a7024,GWin=0x6a4a18;
 const house=(x,z,w,d,h,ry)=>{const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;K.world(g);const col=GW[Math.floor(r()*3)];g.add(K.box(w,h,d,col,0,h/2,0));
  const roof=K.cyl(d*.62,d*.62,w+.2,GR,0,h+d*.3,0,3);roof.rotation.z=Math.PI/2;roof.rotation.x=Math.PI/2;g.add(roof);
  for(let fl=0;fl<Math.floor(h/3);fl++)for(let i=0;i<Math.floor(w/1.6);i++){const wx=-w/2+.9+i*1.6;g.add(K.box(.7,1.1,.06,GWin,wx,1.6+fl*3,d/2+.02),K.box(.9,.1,.1,GR,wx,1.0+fl*3,d/2+.04))}
  g.add(K.box(1.1,2.1,.06,GWin,w/2-1.2,1.05,d/2+.02),K.box(w+.12,.18,d+.12,GR,0,3,0));if(r()<.6)g.add(K.box(.6,1.4,.6,GR,w/4,h+d*.35,0))};
 for(let i=0;i<6;i++)house(-13,-12+i*7.2,7,6+r()*1.5,8+Math.floor(r()*2)*3,Math.PI/2);for(let i=0;i<4;i++)house(-6+i*7.4,-13.5,7,6,8+Math.floor(r()*2)*3,0);
 // the fountain and gold trees, gold street lamps
 {const g=K.group();g.position.set(-6.5,0,-6.5);K.world(g);g.add(K.cyl(2,2.1,.6,0xd8ac48,0,.3,0,14),K.cyl(1.75,1.75,.02,0xe8c870,0,.61,0,14),K.cyl(.35,.45,1.5,0xcca044,0,1.05,0,10),K.cyl(.85,.85,.18,0xd8ac48,0,1.85,0,12));
  const st=K.group();st.position.y=1.95;st.userData.tag='wstatue';g.add(st);st.add(K.box(.36,.7,.22,0xe0b854,0,.65,0),K.box(.26,.28,.24,0xe0b854,0,1.15,0),K.box(.14,.55,.14,0xe0b854,-.12,.25,0),K.box(.14,.55,.14,0xe0b854,.12,.25,0));const ar=K.box(.1,.5,.1,0xe0b854,.25,1.1,0);ar.rotation.z=-.6;st.add(ar)}
 for(const [x,z] of [[-9.5,-2],[-9.5,4],[-3,-10],[4,-10],[-9.5,10]]){K.world(K.cyl(.14,.2,2.2,0xb88a34,x,1.1,z,6));const cr=K.ball(1.1,0xd8b048,x,2.9,z,0);cr.scale.set(1,.85,1);K.world(cr)}
 for(const [x,z] of [[-8,0],[-8,6],[0,-8.5],[6,-8.5]]){K.world(K.cyl(.07,.1,4.2,GR,x,2.1,z,6));K.world(K.box(.36,.5,.36,0xe8c870,x,4.35,z))}
 // citizens turned to gold mid-step: one merged gold mesh each
 const cit=(x,z,ry,pose)=>{const {g,b}=person(K,{top:0xd8ac48,pants:0xc89e40,hand:0xe0b854,skin:0xe0b854,shoe:0xb88a34,hip:.82,legH:.78,neck:.66,white:0xe0b854,eye:0xb88a34,brow:0xb88a34,mouth:0xc89e40});b.head.add(cap(K,0xd0a444,1,.31));
  for(const k in pose){const v=pose[k];if(k==='aR')b.aR.rotation.x=v;if(k==='aL')b.aL.rotation.x=v;if(k==='lL'&&b.lL)b.lL.rotation.x=v;if(k==='lR'&&b.lR)b.lR.rotation.x=v;if(k==='aRf')b.aRf.rotation.x=v}
  const G2=bakeLocal(K,g);const m=new T.Mesh(G2,K.M(0xdcb04c));m.material.flatShading=true;m.castShadow=true;m.position.set(x,0,z);m.rotation.y=ry;K.world(m)};
 cit(-7.5,-2.8,.6,{aR:-.5,aL:.4,lL:.4,lR:-.35});cit(-4,-8.8,1.9,{aR:-1.4,aRf:-.6});cit(-8.6,2.2,2.5,{aR:.3,aL:-.3,lL:-.3,lR:.3});cit(2.5,-9.2,-.4,{aR:-2.6,aRf:-.4});cit(-9,7.6,1.2,{});
 // the barrier: a faint dome over the far rooftops
 {const d=new T.Mesh(new T.SphereGeometry(48,24,12,0,Math.PI*2,0,Math.PI/2),K.BM(0xf0e0b0,.08));d.position.set(-10,-2,-10);d.material.side=T.BackSide;d.material.depthWrite=false;K.world(d)}
 // glints: small bright motes that wink on and off across the gold walls
 const gl=[];for(let i=0;i<14;i++){const m=K.box(.12,.12,.02,0xfff4c8,0,0,0);m.material=K.BM(0xfff4c8,0);m.castShadow=false;const onX=r()<.5;m.position.set(onX?-9.45:-12+r()*22,1+r()*6,onX?-11+r()*22:-10.45);if(!onX)m.rotation.y=0;else m.rotation.y=Math.PI/2;m.rotation.z=Math.PI/4;gl.push([m,r()*6]);K.ambient(m,()=>{})}
 K.ambient(null,(t)=>{for(const [m,ph] of gl){const k=Math.max(0,Math.sin(t*1.3+ph*3));m.material.opacity=Math.pow(k,8)*.9;m.scale.setScalar(.5+Math.pow(k,8))}})};

S3.mc={bakeLocal,goldMat,goldStatue,goldLimb,flake};
S3.groundFor=Object.assign(S3.groundFor||{},{'Macht':'weise','Linie':'granat'});
S3.meta=Object.assign(S3.meta||{},{macht_gold:{d:1.0,len:1.6},diagolze:{d:.95,len:3.3,k:'big'},macht_blade:{d:1.46,len:2.4,k:'big'},golden_city:{d:.45,len:2.3},macht_curse:{d:.95,len:2.0},
 linie_copy:{d:.42,len:1.7},linie_axe:{d:.76,len:2.0},linie_step:{d:.5,len:1.9,k:'quick'}});
})();
