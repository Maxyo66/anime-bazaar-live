// Sung Jinwoo on the pixel stage (Solo Leveling): his figure, his shadow army (Igris, Iron, Tank, Tusk, Beru, Kaisel,
// Bellion and the rank-and-file soldiers), the System's blue windows, and one staged move per card, each checked
// against its card's anime frame.
// Look (anime, season 1 finale): slim, pale, messy black hair hanging over his brow and the back of his neck; a long
// black hooded coat worn open over a dark shirt, black trousers and boots. When his power is up his eyes burn blue.
// His shadows are pitch black with blue light seething from the eyes and the seams of their armour (Bellion and Tank
// burn violet); they rise out of pools of shadow at his feet and sink back into them. The System appears as floating
// blue holographic windows. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.nar||!S3.ed||!S3.fr||!S3.dk||!S3.lev||!S3.sai||!S3.zk)return;const F=S3.figs,MV=S3.moves;
const {lerp,clamp01,ease,spike,kiBall}=S3.fx;const {swing,spray,spawn,enterRun,bye,face,fxBox,legsWalk,dash}=S3.tj;const {shinobi}=S3.nar;const {fwd}=S3.ed;const {strand}=S3.fr;
const {windCone,streaks,punchKeys,REST}=S3.dk;const {FR}=S3.lev;const {after,ghostMesh,moveTo,sparkle,healGlow,cap}=S3.sai;const {surfOf,shell,fur,flush}=S3.zk;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const sideOf=(K,me)=>{const f=fwd(K,me);return K.V(f.z,0,-f.x)};
const SK=0xf2ddd0,SK2=0xdcc2b2,HAIR=0x15151c,HAIR2=0x23263a,COAT=0x1e1e27,COAT2=0x32323e,SHIRT=0x4a5066,PANT=0x23232c,BOOT=0x111115,WHITE=0xffffff;
const SH=0x14141c,SH2=0x23232f,SH3=0x30304a,BLU=0x4aa8ff,BLU2=0xa8e0ff,VIO=0x9a5aff,VIO2=0xd0b0ff;
let SEED=11;const rnd=()=>{SEED=(SEED*16807)%2147483647;return SEED/2147483647};

// ---------- Sung Jinwoo ----------
// messy black hair: a cap over the crown, bangs falling over the brow in uneven points, locks over the ears and a
// ragged fringe down the back of the neck (the whole scalp covered)
function jwHair(K,b){const H=K.group(cap(K,HAIR,1.02,.27));
 for(let i=0;i<7;i++){const x=-.13+i*.043;H.add(spike(K,i%2?HAIR:HAIR2,[x,.3,.11,x*.6,-1,.38,.15+((i*37)%5)*.012,.045]))}
 for(const sd of [-1,1]){H.add(spike(K,HAIR,[sd*.14,.27,.03,sd*.35,-1,.1,.17,.05]),spike(K,HAIR2,[sd*.15,.25,-.06,sd*.3,-1,-.2,.17,.05]))}
 for(let i=0;i<6;i++){const x=-.12+i*.048;H.add(spike(K,i%2?HAIR2:HAIR,[x,.25,-.13,x*.5,-1,-.45,.18,.05]))}
 for(let i=0;i<9;i++){const a=i/9*Math.PI*2;H.add(spike(K,i%2?HAIR:HAIR2,[Math.sin(a)*.1,.38,Math.cos(a)*.09-.02,Math.sin(a)*.9,.55,Math.cos(a)*.7-.3,.13,.05]))}
 b.hair=H;b.head.add(H)}
// a lean, quiet face: narrow eyes under straight dark brows; b.eyeG = the blue glow laid over the eyes when his power is up
function jwFace(K,b){b.head.add(K.box(.27,.28,.25,SK,0,.15,0),K.box(.2,.06,.22,SK,0,.03,.01));
 for(const sd of [-1,1]){const x=sd*.062;b.head.add(K.box(.062,.032,.02,WHITE,x,.165,.128),K.box(.03,.03,.022,0x2a2c3a,x-sd*.008,.165,.132),K.box(.07,.012,.02,0x3a3a44,x,.183,.13));
  const br=K.box(.078,.016,.02,HAIR,x,.207,.128);br.rotation.z=-sd*.1;b.head.add(br);b.head.add(K.box(.02,.06,.03,SK2,sd*.137,.15,0))}
 b.head.add(K.box(.026,.04,.02,SK2,0,.12,.135),K.box(.05,.012,.02,0x9a6a62,0,.075,.13));
 b.eyeG=K.group();for(const sd of [-1,1]){const e=new K.T.Mesh(new K.T.BoxGeometry(.075,.036,.012),K.BM(BLU2));e.position.set(sd*.062,.166,.14);e.castShadow=false;const h=new K.T.Mesh(new K.T.BoxGeometry(.11,.05,.01),K.BM(BLU,.5));h.position.set(sd*.07,.168,.145);h.castShadow=false;b.eyeG.add(e,h)}
 b.eyeG.visible=false;b.head.add(b.eyeG)}
// the long black coat, open down the front over the dark shirt; the hood lies bunched behind his neck; the skirts are
// hinged panels (back and both front edges) that hang straight and fly out behind him when he moves
function jwBuild(K){const {g,b}=shinobi(K,{top:SHIRT,pants:PANT,sleeve:COAT,cuff:COAT2,shoe:BOOT,skin:SK,wrap:PANT,wrapLine:PANT,hip:.8,legH:.76,neck:.68});
 b.body.add(K.box(.32,.5,.19,SHIRT,0,.31,0),K.box(.1,.03,.02,0x3a3c48,0,.55,.1));
 b.body.add(K.box(.38,.52,.03,COAT,0,.32,-.112),K.box(.035,.52,.22,COAT,-.19,.32,0),K.box(.035,.52,.22,COAT,.19,.32,0));
 for(const sd of [-1,1]){b.body.add(K.box(.1,.52,.03,COAT,sd*.14,.32,.112));const lp=K.box(.05,.22,.035,COAT2,sd*.115,.5,.122);lp.rotation.z=sd*.25;b.body.add(lp)}
 b.body.add(K.box(.39,.05,.24,COAT2,0,.585,0),K.box(.3,.1,.1,COAT,0,.63,-.13),K.box(.26,.06,.08,COAT2,0,.67,-.16),K.box(.36,.05,.235,0x101014,0,.08,0));
 for(const a of [b.aL,b.aR])a.add(K.box(.165,.12,.175,COAT,0,-.01,0));for(const f of [b.aLf,b.aRf])f.add(K.box(.14,.06,.15,COAT2,0,-.24,0));
 b.tails=[];for(const [x,z,w,ry] of [[0,-.115,.38,0],[-.13,.115,.12,0],[.13,.115,.12,0],[-.19,0,.03,0],[.19,0,.03,0]]){const t=K.group();t.position.set(x,.08,z);b.body.add(t);let par=t;const segs=[];
  for(let i=0;i<2;i++){const s=K.group();if(i)s.position.y=-.21;par.add(s);s.add(K.box(w>.05?w:.035,.22,w>.05?.025:.22,i?COAT2:COAT,0,-.105,0));segs.push(s);par=s}b.tails.push([segs,z])}
 jwFace(K,b);jwHair(K,b);
 b.dR=K.group();b.dR.position.y=-.36;b.aRf.add(b.dR);b.dL=K.group();b.dL.position.y=-.36;b.aLf.add(b.dL);b.dg={};g.userData.b=b;return {g,b}}
// daggers, built along -y from the fist; pose keys sw / swl turn them in the grip (-1.35 = blade forward, the
// ordinary grip; 2.8 = reverse grip, blade back along the forearm)
function dagger(K,type){const g=K.group();const D={
 kasaka:()=>{g.add(K.box(.04,.12,.045,0xb83a1a,0,.0,0),K.box(.05,.04,.05,0xe0a040,0,.07,0),K.box(.05,.03,.16,0xd06a20,0,-.075,0));let y=-.09,z=0;for(let i=0;i<4;i++){const s=K.box(.02,.1,.06-i*.01,i===3?0xffffff:0xd8dce6,0,y-.05,z);s.rotation.x=-.12*i;g.add(s);y-=.095;z+=.012*i}
  g.add(K.box(.022,.28,.012,0x9a2a1a,0,-.23,-.03))},
 kk:()=>{g.add(K.box(.04,.11,.045,0x2a2420,0,0,0),K.box(.045,.03,.12,0x4a4a52,0,-.07,0),K.box(.018,.28,.05,0x3a3c46,0,-.22,0),K.box(.02,.27,.012,0xb8c0d0,0,-.22,.028),K.cone(.026,.07,0x3a3c46,0,-.39,0,4).rotateX(Math.PI))},
 dkd:()=>{g.add(K.box(.04,.12,.045,0x1a1a20,0,0,0),K.box(.05,.035,.16,0x8a7040,0,-.075,0),K.box(.02,.42,.06,0x14161e,0,-.3,0));const e=new K.T.Mesh(new K.T.BoxGeometry(.024,.42,.02),K.BM(0x6ac0ff));e.position.set(0,-.3,.036);e.castShadow=false;g.add(e);
  const tp=K.cone(.03,.09,0x14161e,0,-.55,0,4);tp.rotation.x=Math.PI;g.add(tp)},
 kamish:()=>{g.add(K.box(.04,.12,.045,0x3a2a4a,0,0,0),K.box(.05,.04,.18,0xc8c0d8,0,-.075,0));let y=-.1,z=0;for(let i=0;i<4;i++){const s=K.box(.022,.12,.065-i*.008,0xe4e0f0,0,y-.06,z);s.rotation.x=.1*i;g.add(s);y-=.115;z-=.012*i}
  const e=new K.T.Mesh(new K.T.BoxGeometry(.024,.42,.016),K.BM(0xc09aff));e.position.set(0,-.33,.04);e.castShadow=false;g.add(e)},
 red:()=>{g.add(K.box(.04,.12,.045,0x2a1a1a,0,0,0),K.box(.05,.03,.12,0x5a1a1a,0,-.07,0),K.box(.02,.3,.055,0xb0141e,0,-.23,0),K.box(.022,.29,.012,0xff5a5a,0,-.23,.03),K.cone(.028,.07,0xb0141e,0,-.41,0,4).rotateX(Math.PI))}};
 (D[type]||D.kk)();g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
function setDag(K,me,R,L){const b=me.b;if(!b.dR)return;for(const [grp,ty,sd] of [[b.dR,R,'R'],[b.dL,L,'L']]){for(const c of grp.children)c.visible=false;if(!ty)continue;const k=ty+sd;if(!b.dg[k]){b.dg[k]=dagger(K,ty);b.dg[k].scale.setScalar(1.45);grp.add(b.dg[k])}b.dg[k].visible=true}}
const eyes=(me,on)=>{if(me.b.eyeG)me.b.eyeG.visible=on};
// the coat skirts hang straight in the world and stream out behind him as he moves; daggers turn in the grip
function jwIdle(f,t,dt){const b=f.b,p=f.pose;const k=1-Math.exp(-(f.prate||12)*dt);
 if(b.dR){b.dR.rotation.x+=((p.sw??-1.35)-b.dR.rotation.x)*k;b.dL.rotation.x+=((p.swl??-1.35)-b.dL.rotation.x)*k;b.dR.rotation.z+=((p.swz??0)-b.dR.rotation.z)*k;b.dL.rotation.z+=((p.swlz??0)-b.dL.rotation.z)*k}
 if(!b.tails)return;const sp=Math.min(1.2,Math.hypot(f.vel.x,f.vel.z)/3+Math.abs(f.vel.y)*.15+(f.flags.wind||0));const ln=b.body?b.body.rotation.x:0;const kk=1-Math.exp(-8*dt);
 for(const [segs,z] of b.tails){const back=z<0;segs.forEach((s,i)=>{const tg=(back?1:.45)*(sp*(i?.35:.7))+Math.max(0,ln)*(i?0:.9)+Math.sin(t*(1.6+i*.6)+z*9)*.03*(1+sp*4);s.rotation.x+=(tg-s.rotation.x)*kk})}}
F.jinwoo={height:1.8,idle:jwIdle,build:K=>jwBuild(K).g};

// ---------- the shadows ----------
// a seam of shadow light: a thin glowing line between two points on a part (basic material, no shadow)
function seam(K,par,col,a,c,w=.03){const A=K.V(...a),C=K.V(...c);const m=new K.T.Mesh(new K.T.BoxGeometry(w,w,A.distanceTo(C)+.01),K.BM(col));m.position.copy(A).lerp(C,.5);m.castShadow=false;
 const q=new K.T.Object3D();q.position.copy(m.position);q.lookAt(C);m.quaternion.copy(q.quaternion);par.add(m);return m}
const glowBox=(K,w,h,d,col,x,y,z,o=1)=>{if(w>=.25&&w===h&&h===d&&o<1){const c=S3.kit.cloud(w,col,o);c.position.set(x,y,z);return c}const m=new K.T.Mesh(new K.T.BoxGeometry(w,h,d),K.BM(col,o));m.position.set(x,y,z);m.castShadow=false;return m};
// a pool of shadow on the ground: a black disc with a violet-blue rim, opening and closing; smoke curls off it
function pool(K,p,r=.8,dur=1.5,col=0x6a6aff){const T=K.T,g=K.group();const d=new T.Mesh(new T.CircleGeometry(1,22),K.BM(0x05050a,.94));d.rotation.x=-Math.PI/2;d.castShadow=false;
 const rim=new T.Mesh(new T.RingGeometry(.84,1,22),K.BM(col,.75));rim.rotation.x=-Math.PI/2;rim.position.y=.006;rim.castShadow=false;g.add(d,rim);g.position.copy(p).setY(.04);g.scale.setScalar(.01);
 K.add(g,(e)=>{const k=e.t<.25?ease(e.t/.25):e.t>dur-.3?Math.max(0,(dur-e.t)/.3):1;g.scale.setScalar(Math.max(.01,r*k));rim.material.opacity=.55+.25*Math.sin(e.t*9);
  if(k>.5&&Math.random()<.35){const s=fxBox(K,.07,.14,.07,Math.random()<.5?0x2a2440:0x4a3a8a,.7);const a=Math.random()*6.28;s.position.copy(p).add(K.V(Math.cos(a)*r*.8,.05,Math.sin(a)*r*.8));K.add(s,(e2,dt)=>{s.position.y+=dt*.9;s.rotation.y+=dt*3;s.material.opacity=.7*(1-e2.t/.6);return e2.t<.6})}return e.t<dur});return g}
// a shadow rises out of a pool (and later sinks back into it and is gone)
function rise(K,n,d=.5){const y0=-(n.h||1.8)*1.05;n.o.position.y=y0;K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/d);n.o.position.y=y0*(1-ease(k));return k<1})}
function sink(K,n,t0,d=.5){K.at(t0,()=>{if(!n.o.parent)return;const y1=-(n.h||1.8)*1.05,a=n.o.position.y;n.pose={...(n.rest||REST)};K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/d);n.o.position.y=lerp(a,y1,k*k);if(k>=1)n.o.parent.remove(n.o);return k<1})})}
// summon one shadow: pool opens, the shadow rises facing tgt, does its act, sinks
function shadowAt(K,fig,p,tgt,len,r=.8,col){pool(K,p,r,len,col);const n=spawn(K,fig,p,1);n.o.rotation.y=Math.atan2(tgt.x-p.x,tgt.z-p.z);rise(K,n);sink(K,n,len-.55);return n}

// a shadow knight body: black armour over a shinobi frame, helm with a glowing eye slit, glowing seams
function shadowBody(K,o={}){const A=o.a||SH,A2=o.a2||SH2,L=o.line||BLU;const {g,b}=shinobi(K,{top:A2,pants:A2,sleeve:A,cuff:A,shoe:A,skin:A2,wrap:A2,wrapLine:A,hip:o.hip||.8,legH:o.legH||.76,neck:o.neck||.68});
 b.body.add(K.box(.38,.3,.25,A,0,.44,0),K.box(.34,.26,.21,A2,0,.17,0),K.box(.4,.06,.26,A,0,.04,0));for(const sd of [-1,1])b.body.add(K.box(.12,.22,.03,A,sd*.08,-.08,.13));
 seam(K,b.body,L,[0,.58,.128],[0,.32,.128],.04);seam(K,b.body,L,[-.15,.48,.128],[.15,.48,.128],.04);for(const sd of [-1,1])seam(K,b.body,L,[sd*.2,.58,.0],[sd*.2,.3,.0],.035);
 for(const a of [b.aL,b.aR]){a.add(K.box(.22,.1,.23,A,0,.02,0),K.box(.2,.06,.21,A2,0,-.06,0))}for(const f of [b.aLf,b.aRf]){f.add(K.box(.14,.16,.15,A,0,-.12,0));f.add(glowBox(K,.03,.12,.03,L,0,-.12,.08))}
 for(const k of [b.lLk,b.lRk])if(k){k.add(K.box(.17,.24,.19,A,0,-.2,.012));k.add(glowBox(K,.03,.16,.03,L,0,-.2,.11))}
 const hm=K.group();hm.add(K.box(.29,.3,.29,A,0,.16,0),K.box(.31,.06,.31,A2,0,.04,0),K.box(.05,.08,.31,A2,0,.33,0),K.box(.25,.18,.02,A2,0,.15,.152));hm.add(glowBox(K,.22,.05,.02,o.eye||BLU2,0,.19,.162),glowBox(K,.3,.08,.012,o.eye||BLU,0,.19,.168,.4));b.head.add(hm);b.helm=hm;
 g.userData.b=b;return {g,b}}
// a plain longsword, along -y from the fist, edge leading (width along z)
function longsword(K,L=1.05,blade=0x3a3c48,edge=0x9aa4b8,hilt=0x2a2a30,guard=0x4a4a56){const s=K.group();s.add(K.box(.04,.2,.045,hilt,0,.04,0),K.box(.06,.05,.06,guard,0,.16,0),K.box(.06,.05,.32,guard,0,-.08,0),K.box(.04,L,.12,blade,0,-.1-L/2,0),K.box(.042,L-.04,.02,edge,0,-.1-L/2,.065));
 const tp=K.cone(.06,.16,blade,0,-.1-L-.07,0,4);tp.rotation.x=Math.PI;tp.scale.x=.5;s.add(tp);s.traverse(m=>{if(m.isMesh)m.castShadow=false});return s}

// Igris (built here so Igris the Bloodred and Shadow Igris share one body): a tall knight in full plate - a closed
// helm with a slit visor and a long horsehair plume streaming from its crest down his back, layered pauldrons, a
// plated skirt, a long cape, a longsword. Living: blood-red armour, eyes burning white-red. Shadow: black armour,
// the plume and cape a dark crimson, white-blue light seething from the visor and seams
function igrisBuild(K,shadow){const A=shadow?0x15151d:0xa8141e,A2=shadow?0x22222e:0x7c0e16,A3=shadow?0x0c0c12:0x3e060a,PL=shadow?0x7a1420:0xd42030,PL2=shadow?0x5a0e18:0xa8141e,EY=shadow?BLU2:0xffe8d0,LN=shadow?BLU:0xff4a3a;
 const {g,b}=shinobi(K,{top:A2,pants:A2,sleeve:A,cuff:A,shoe:A,skin:A2,wrap:A2,wrapLine:A3,hip:.8,legH:.76,neck:.7});
 // cuirass: a ridged breastplate, a stack of lames over the belly, the plated skirt (tassets) hanging over the thighs
 b.body.add(K.box(.42,.32,.27,A,0,.44,0),K.box(.05,.3,.02,A3,0,.44,.142),K.box(.44,.04,.28,A3,0,.6,0));for(let i=0;i<3;i++)b.body.add(K.box(.36-i*.02,.07,.23-i*.01+.01,i%2?A:A2,0,.25-i*.075,0));
 b.body.add(K.box(.4,.06,.26,A3,0,.05,0));for(const [x,z,ry] of [[-.11,.12,0],[.11,.12,0],[-.2,0,1.57],[.2,0,1.57],[0,-.13,0]]){const t=K.box(.16,.24,.03,A,x,-.09,z);t.rotation.set(z>0?-.12:z<0?.12:0,ry,x&&!z?Math.sign(x)*.12:0);b.body.add(t);const t2=K.box(.17,.03,.035,A3,x,-.2,z*1.06);t2.rotation.y=ry;b.body.add(t2)}
 // pauldrons in three overlapping lames, couters at the elbow, gauntlets
 for(const [a,sd] of [[b.aL,-1],[b.aR,1]]){for(let i=0;i<3;i++){const p=K.box(.27-i*.025,.07,.28-i*.02,i%2?A2:A,sd*.02,.06-i*.065,0);p.rotation.z=sd*(.25+i*.06);a.add(p)}a.add(K.box(.16,.2,.17,A,0,-.2,0))}
 for(const f of [b.aLf,b.aRf]){f.add(K.box(.15,.07,.16,A3,0,-.01,0),K.box(.14,.2,.15,A,0,-.14,0),K.box(.13,.12,.14,A2,0,-.32,0))}
 for(const k of [b.lLk,b.lRk])if(k){k.add(K.box(.18,.07,.2,A3,0,-.02,.02),K.box(.17,.27,.19,A,0,-.2,.012),K.box(.17,.07,.22,A2,0,-.37,.05))}
 for(const l of [b.lL,b.lR])l.add(K.box(.19,.3,.21,A,0,-.17,0));
 // the helm: rounded crown, a slit visor with the eyes glowing through, cheek plates, a crest ridge
 const hm=K.group();hm.add(K.box(.3,.31,.3,A,0,.16,0),K.box(.32,.07,.32,A2,0,.03,0),K.box(.26,.2,.02,A2,0,.15,.155),K.box(.06,.12,.33,A3,0,.31,0),K.box(.04,.16,.02,A3,0,.09,.167));
 hm.add(glowBox(K,.19,.03,.02,EY,0,.19,.167),glowBox(K,.26,.05,.012,EY,0,.19,.172,.35));for(const sd of [-1,1]){const c=K.box(.03,.2,.22,A2,sd*.16,.1,.03);c.rotation.y=sd*.12;hm.add(c)}b.head.add(hm);b.helm=hm;
 // the plume: long locks fanned from the crest, swept back and down to the small of his back (they sway in the idle)
 b.plume=K.group();b.plume.position.set(0,.36,-.04);hm.add(b.plume);for(let i=0;i<6;i++){const x=(i-2.5)*.03,c=i%2?PL:PL2;b.plume.add(strand(K,c,[[x,0,.08],[x*1.4,.06,-.08],[x*2,-.06,-.26],[x*2.4,-.3,-.34],[x*2.6,-.6,-.36],[x*2.8,-.9,-.34]],.04,.025))}
 // the cape: from the shoulders to the calves, three hinged panels
 b.body.add(K.box(.44,.04,.06,A3,0,.6,-.15));b.cape=K.group();b.cape.position.set(0,.6,-.17);b.body.add(b.cape);b.capeS=[];let par=b.cape;
 for(let i=0;i<3;i++){const s=K.group();if(i)s.position.y=-.36;par.add(s);s.add(K.box(.46+i*.06,.37,.025,i===2?PL2:PL,0,-.18,0));b.capeS.push(s);par=s}
 if(shadow){seam(K,b.body,LN,[0,.58,.145],[0,.3,.145]);for(const sd of [-1,1])seam(K,b.body,LN,[sd*.05,.56,.142],[sd*.18,.34,.142]);for(const f of [b.aLf,b.aRf])f.add(glowBox(K,.03,.16,.03,LN,0,-.14,.08));for(const k of [b.lLk,b.lRk])if(k)k.add(glowBox(K,.03,.2,.03,LN,0,-.2,.11))}
 b.grip=K.group();b.grip.position.y=-.36;b.aRf.add(b.grip);b.sword=longsword(K,1.1,shadow?0x1a1c26:0x5a5e6c,shadow?0x6ab8ff:0xd8dce8,A3,shadow?0x2a2a36:0x6a0c12);b.grip.add(b.sword);
 g.scale.setScalar(1.12);g.userData.b=b;return {g,b}}
// plume and cape sway; the sword turns in the grip (pose key sw; -.45 = point down and forward, at rest)
// at rest he holds the sword in a low guard: right arm a little forward, elbow bent, the blade angled forward and down
// in front of him (point well off the floor), the left arm loose; a move's own pose takes over the arm while it runs
const IG_REST={aR:-.32,aRz:.06,aRf:-.6,sw:-1.0};
function igIdle(f,t,dt){const b=f.b,p=f.pose||{};const k=1-Math.exp(-(f.prate||12)*dt);if(b.grip){const gx=p.sw??p.gx??(p.aR==null?IG_REST.sw:-.45);b.grip.rotation.x+=(gx-b.grip.rotation.x)*k;b.grip.rotation.z+=((p.swz??0)-b.grip.rotation.z)*k}
 if(f.flags&&b.aR&&b.aRf){const ka=1-Math.exp(-8*dt);for(const [key,o] of [['aR',b.aR],['aRf',b.aRf]]){const ax=key==='aR'?'x':'x';if(p[key]!=null||p.aR!=null){f['_ig'+key]=o.rotation[ax];continue}const cur=f['_ig'+key]??o.rotation[ax];f['_ig'+key]=cur+(IG_REST[key]-cur)*ka;o.rotation[ax]=f['_ig'+key]}
  if(p.aRz==null){const cz=f._igz??b.aR.rotation.z;f._igz=cz+(IG_REST.aRz-cz)*ka;b.aR.rotation.z=f._igz}else f._igz=b.aR.rotation.z}
 const sp=Math.min(1.2,Math.hypot((f.vel||{x:0}).x||0,(f.vel||{z:0}).z||0)/3+((f.flags||{}).wind||0));const ln=b.body?b.body.rotation.x:0,kk=1-Math.exp(-7*dt);
 if(b.capeS)b.capeS.forEach((s,i)=>{const tg=[.05+sp*.5+Math.max(0,ln)*.9,.04+sp*.3,.03+sp*.25][i]+Math.sin(t*(1.5+i*.5)+i)*.025*(1+sp*4);s.rotation.x+=(tg-s.rotation.x)*kk});
 if(b.plume){b.plume.rotation.x+=((-.1-sp*.5+Math.sin(t*1.9)*.05)-b.plume.rotation.x)*kk;b.plume.rotation.z=Math.sin(t*1.3)*.05}}
F.sigris={height:2.0,idle:igIdle,rest:{aR:-.32,aRz:.06,aRf:-.6},build:K=>igrisBuild(K,true).g};
// the rank and file: shadow knights and spearmen (the drill's soldiers, the army that answers "Arise")
F.ssoldier={height:1.85,build:K=>{const {g,b}=shadowBody(K);b.grip=K.group();b.grip.position.y=-.36;b.aRf.add(b.grip);b.grip.add(longsword(K,.8,0x1a1c26,0x5aa8ff));b.grip.rotation.x=-.4;return g}};
F.sspear={height:1.85,build:K=>{const {g,b}=shadowBody(K,{line:0x6a9aff});b.helm.add(spike(K,SH2,[0,.33,0,0,1,-.3,.16,.05]));b.grip=K.group();b.grip.position.y=-.36;b.aRf.add(b.grip);
 const sp=K.group(K.box(.04,1.9,.04,0x2a2a34,0,.4,0),K.cone(.05,.22,0x3a3c48,0,1.45,0,4));/* held upright, point up, butt clear of the floor */sp.traverse(m=>{if(m.isMesh)m.castShadow=false});b.grip.add(sp);b.grip.rotation.x=.1;return g}};
// Iron (the S-rank tank Kim Chul, raised): a hulking armoured brute half a head over Jinwoo's shadows, a helm with
// a jutting jaw guard, massive pauldrons, and a tower shield on his left arm
F.siron={height:2.35,build:K=>{const {g,b}=shadowBody(K,{line:0x5ab0ff});b.body.add(K.box(.52,.38,.32,SH,0,.44,0),K.box(.46,.3,.28,SH2,0,.16,0));
 for(const a of [b.aL,b.aR]){a.add(K.box(.3,.16,.32,SH,0,.04,0),K.box(.26,.06,.28,SH3,0,-.05,0));a.add(spike(K,SH2,[0,.12,0,0,1,0,.14,.05]))}for(const f of [b.aLf,b.aRf])f.add(K.box(.18,.22,.19,SH,0,-.14,0));
 b.helm.add(K.box(.31,.1,.12,SH2,0,.04,.12),K.box(.33,.05,.33,SH3,0,.24,0));
 b.shield=K.group();b.shield.position.set(-.05,-.2,.0);b.aLf.add(b.shield);const sh=K.group();sh.position.set(0,0,.14);b.shield.add(sh);
 sh.add(K.box(.62,.95,.07,SH2,0,0,0),K.box(.66,.05,.08,SH3,0,.46,0),K.box(.66,.05,.08,SH3,0,-.46,0),K.box(.05,.95,.08,SH3,-.31,0,0),K.box(.05,.95,.08,SH3,.31,0,0),K.box(.16,.16,.06,SH3,0,.05,.05));
 sh.add(glowBox(K,.04,.8,.02,BLU,0,0,.042),glowBox(K,.5,.04,.02,BLU,0,.05,.042));g.scale.setScalar(1.22);return g}};
// Beru, the Ant King (the card: slender, armoured, black and blue, long blade-like wings spread): a tall thin
// insectoid knight - segmented black carapace, an ant's head with a crest, mandibles and long antennae, glowing violet
// compound eyes, hooked claws for hands, and four long translucent wings in a V behind him
F.beru={height:2.1,build:K=>{const C=0x16161f,C2=0x262634,C3=0x34344a,GL=0x5ab0ff;const {g,b}=shinobi(K,{top:C,pants:C,sleeve:C2,cuff:C,shoe:C,skin:C,wrap:C2,wrapLine:C3,hip:.92,legH:.88,neck:.66});
 // carapace: a deep chest shield in overlapping plates over a wasp-thin waist, the segmented abdomen plates below
 b.body.add(K.box(.34,.22,.22,C,0,.5,.0),K.box(.28,.12,.24,C2,0,.56,.012),K.box(.12,.12,.13,C2,0,.3,0),K.box(.1,.08,.11,C3,0,.22,0),K.box(.22,.1,.16,C,0,.12,0),K.box(.26,.06,.18,C2,0,.04,0));
 for(const sd of [-1,1]){const pl=K.box(.14,.16,.03,C2,sd*.08,.46,.12);pl.rotation.y=sd*.25;b.body.add(pl);seam(K,b.body,GL,[sd*.02,.6,.128],[sd*.13,.38,.115],.03)}
 seam(K,b.body,GL,[0,.6,.128],[0,.38,.12],.03);seam(K,b.body,GL,[0,.3,.07],[0,.1,.085],.03);
 // shoulders: swept plates ending in a backward spike; forearm blades; three hooked claws
 for(const [a,sd] of [[b.aL,-1],[b.aR,1]]){const sp=K.box(.22,.07,.24,C2,sd*.02,.06,0);sp.rotation.z=sd*.3;a.add(sp,K.box(.16,.3,.17,C,0,-.16,0));a.add(spike(K,C3,[sd*.06,.1,-.05,sd*.4,.5,-1,.24,.05]));a.add(glowBox(K,.025,.2,.025,GL,0,-.16,.09))}
 for(const f of [b.aLf,b.aRf]){f.add(K.box(.12,.24,.13,C2,0,-.13,0),glowBox(K,.025,.2,.025,GL,0,-.13,.07));const bl=K.cone(.04,.36,C3,0,-.05,-.1,4);bl.rotation.x=-2.6;bl.scale.x=.4;f.add(bl);
  for(let i=0;i<3;i++){const c=K.cone(.028,.24,C3,(i-1)*.045,-.46,.03,4);c.rotation.x=Math.PI+.45;f.add(c)}}
 for(const k of [b.lLk,b.lRk])if(k){k.add(K.box(.14,.32,.16,C2,0,-.22,.01),glowBox(K,.025,.22,.025,GL,0,-.22,.1));k.add(spike(K,C3,[0,-.04,.09,0,.6,1,.14,.04]))}
 for(const l of [b.lL,b.lR])l.add(K.box(.16,.36,.18,C,0,-.18,0));
 // the head: a long ant's skull with a swept crest, faceted compound eyes, mandibles, long jointed antennae
 const hd=K.group();hd.add(K.box(.2,.2,.28,C,0,.15,.03),K.box(.16,.1,.16,C2,0,.07,.18),K.box(.05,.1,.36,C3,0,.27,-.04));const cr=K.box(.04,.06,.24,C3,0,.3,-.26);cr.rotation.x=-.5;hd.add(cr);
 for(const sd of [-1,1]){hd.add(glowBox(K,.07,.08,.1,0xc8a8ff,sd*.095,.18,.12),glowBox(K,.1,.11,.08,0x8a5aff,sd*.1,.18,.12,.35));const md=K.box(.035,.035,.16,C3,sd*.05,.03,.27);md.rotation.y=-sd*.45;hd.add(md);const md2=K.box(.03,.03,.08,C3,sd*.012,.03,.34);md2.rotation.y=sd*.7;hd.add(md2);
  hd.add(strand(K,C3,[[sd*.05,.25,.12],[sd*.1,.4,.18],[sd*.2,.5,.1],[sd*.3,.53,-.06],[sd*.36,.5,-.2]],.02,.012))}
 b.head.add(hd);
 // four long dragonfly wings rooted between the shoulder blades, raised in a V; pale blue film with a bright leading
 // vein and a darker cross vein
 b.wings=[];for(const [sd,up] of [[-1,1],[1,1],[-1,0],[1,0]]){const w=K.group();w.position.set(sd*.07,.52-(1-up)*.1,-.13);b.body.add(w);const T=K.T,sh=new T.Shape();const L=up?1.35:1.1;sh.moveTo(0,0);sh.bezierCurveTo(.3,.16,L*.7,.32,L,.26);sh.bezierCurveTo(L*.8,.08,L*.4,-.08,0,0);
  const m=new T.Mesh(new T.ShapeGeometry(sh,8),K.BM(up?0x9ad8ff:0x6ab0ff,.5));m.material.side=T.DoubleSide;m.castShadow=false;w.add(m);
  const v=glowBox(K,.022,.022,L*.95,0xe0f4ff,0,0,0,.9);v.position.set(L*.48,.2,.01);v.rotation.y=Math.PI/2;v.rotation.x=-.2;w.add(v);const v2=glowBox(K,.015,.015,L*.6,0x4a88d8,0,0,0,.8);v2.position.set(L*.5,.08,.012);v2.rotation.y=Math.PI/2;w.add(v2);
  w.rotation.set(0,sd*.35,sd*(up?.8:.35));w.scale.x=sd>0?1:-1;w.userData.ry=sd*.35;w.userData.rz=sd*(up?.8:.35);b.wings.push(w)}g.userData.b=b;return g}};
// Tusk (the high orc shaman Kargalgan, raised; the card: the orc in a blaze of fire): a big, stooped orc - broad
// shoulders under a shaggy fur mantle, a heavy jaw with two tusks jutting up, a ridge of coarse hair down the crown and
// a braided topknot, a necklace of fangs, beaded cords and a long loincloth over a wide belt, bound forearms - and his
// shaman's staff: a gnarled shaft held upright in his right fist (the shaft runs through the fist, across the
// forearm), topped by a horned skull cradling a glowing stone, feathers and charms hanging from it
F.stusk={height:2.2,build:K=>{const D=SH,D2=SH2,D3=SH3,V=0xa070ff;const {g,b}=shinobi(K,{top:D,pants:D2,sleeve:D,cuff:D,shoe:D,skin:D,wrap:D2,wrapLine:D3,hip:.82,legH:.76,neck:.6});
 b.body.add(K.box(.52,.42,.32,D,0,.36,.02),K.box(.46,.18,.3,D2,0,.1,0),K.box(.5,.07,.34,0x2a2030,0,.04,0));b.body.rotation.x=.16;
 for(const sd of [-1,1])b.body.add(K.box(.2,.1,.03,D2,sd*.1,.46,.175),glowBox(K,.03,.22,.02,V,sd*.15,.3,.182,.9));
 // loincloth: a front and a back flap, beaded cords at the belt
 for(const z of [.17,-.17]){const fl=K.box(.26,.42,.03,0x2a1e2e,0,-.18,z);b.body.add(fl);b.body.add(K.box(.27,.04,.035,0x4a3a2a,0,-.36,z))}for(let i=0;i<5;i++)b.body.add(K.box(.025,.12+((i*3)%4)*.03,.025,i%2?0xd8d0c0:0x8a5a3a,-.2+i*.1,-.02,.18));
 // fur mantle round the shoulders, a fang necklace
 const acc=new Map();const ms=surfOf(K,[[.18,.66],[.36,.6],[.34,.5],[0,.47]],1,.9);fur(K,acc,ms,{u0:0,u1:.6,rows:3,per:14,len:.16,col:(u,a)=>rnd()<.5?0x2a2430:0x3a3242,back:K.V(0,-1,0)});flush(K,acc,b.body);
 for(let i=0;i<9;i++){const an=(i-4)*.26;const t=K.cone(.025,.08,0xe8e0d0,Math.sin(an)*.2,.5-Math.abs(i-4)*.02,.17+Math.cos(an)*.01,4);t.rotation.x=Math.PI;b.body.add(t)}
 for(const a of [b.aL,b.aR])a.add(K.box(.21,.33,.22,D,0,-.14,0));for(const f of [b.aLf,b.aRf]){f.add(K.box(.18,.24,.19,D,0,-.14,0),glowBox(K,.03,.18,.03,V,0,-.14,.1));for(let i=0;i<3;i++)f.add(K.box(.19,.025,.2,0x3a2e26,0,-.06-i*.06,0))}
 // the head: heavy brow, small glowing eyes, broad flat nose, the jaw with upturned tusks, pointed ears, hair crest + topknot
 const hd=K.group();hd.add(K.box(.34,.28,.3,D,0,.16,.03),K.box(.36,.07,.1,D2,0,.24,.15),K.box(.3,.14,.18,D2,0,.04,.16),K.box(.1,.07,.06,D3,0,.13,.2));
 for(const sd of [-1,1]){hd.add(glowBox(K,.07,.03,.02,0xd8b8ff,sd*.08,.19,.196),glowBox(K,.11,.06,.01,V,sd*.08,.19,.2,.4));hd.add(spike(K,0xece4d4,[sd*.1,.06,.25,sd*.25,1,.25,.13,.035]));const e=K.box(.06,.14,.03,D,sd*.19,.19,0);e.rotation.z=-sd*.7;hd.add(e)}
 for(let i=0;i<6;i++)hd.add(spike(K,i%2?D2:0x2a2a3a,[0,.3,.12-i*.06,0,1,-.2*i,.15,.045]));hd.add(strand(K,0x2a2a3a,[[0,.34,-.18],[0,.42,-.26],[0,.36,-.36],[0,.2,-.4]],.05,.025));b.head.add(hd);
 // the staff: built along +z of the fist (perpendicular to the forearm) so it stands upright when the forearm is held level
 b.grip=K.group();b.grip.position.set(0,-.36,0);b.aRf.add(b.grip);const st=K.group();b.grip.add(st);
 for(let i=0;i<5;i++){const sg=K.box(.06,.06,.4,0x3a2c22,(i%2?.012:-.012),0,-.45+i*.38);sg.rotation.y=(i%2?.05:-.05);st.add(sg)}for(const z of [.0,.08])st.add(K.box(.075,.075,.035,0x6a4a2a,0,0,z));
 const sk=K.group();sk.position.z=1.5;st.add(sk);sk.add(K.box(.16,.14,.16,0xd8d0c0,0,0,.02),K.box(.12,.06,.08,0xc8c0b0,0,-.06,.1));for(const sd of [-1,1]){sk.add(K.box(.04,.04,.02,0x1a1418,sd*.04,.02,.11));const h=spike(K,0xc8c0b0,[sd*.08,.04,.06,sd*.8,.2,.6,.2,.035]);sk.add(h)}
 b.orb=glowBox(K,.11,.11,.11,0xff9a4a,0,0,.17);b.orb.rotation.set(.6,.6,0);sk.add(b.orb,glowBox(K,.2,.2,.2,0xff7a2a,0,0,.17,.25));
 for(const [x,c] of [[-.07,0xb83a2a],[.07,0x2a6aa8]])st.add(K.box(.03,.16,.012,c,x,-.1,1.32));st.add(K.box(.02,.12,.02,0xe8e0d0,0,-.12,1.36));
 st.traverse(m=>{if(m.isMesh)m.castShadow=false});
 g.scale.setScalar(1.08);g.userData.b=b;return g}};
// his resting hold: forearm level in front of him, the staff upright in his fist
const TUSK_REST={aR:-.25,aRz:.15,aRf:-1.3,gx:0};
// Bellion, Grand Marshal of the shadow army (the card: a towering knight wreathed in violet): taller than any of
// them, black plate with violet light in every seam, a helm swept back into two long horns, a tattered cape, and a
// sword whose blade comes apart into a chain of segments that lash out like a whip
F.bellion={height:2.9,build:K=>{const {g,b}=shadowBody(K,{line:VIO,eye:0xe0c8ff});b.body.add(K.box(.44,.34,.29,SH,0,.45,0));seam(K,b.body,VIO,[-.16,.56,.15],[.16,.32,.15]);seam(K,b.body,VIO,[.16,.56,.15],[-.16,.32,.15]);
 for(const sd of [-1,1])b.helm.add(strand(K,SH2,[[sd*.12,.28,-.02],[sd*.2,.38,-.14],[sd*.24,.46,-.32],[sd*.22,.5,-.52]],.05,.015));
 for(const a of [b.aL,b.aR]){for(let i=0;i<3;i++)a.add(K.box(.26-i*.03,.07,.27-i*.02,i%2?SH2:SH,0,.06-i*.06,0));a.add(glowBox(K,.2,.02,.02,VIO,0,.02,.14))}
 b.body.add(K.box(.46,.04,.06,SH3,0,.6,-.15));const cp=K.group();cp.position.set(0,.6,-.17);b.body.add(cp);for(let i=0;i<5;i++){const s=K.box(.1,.9+((i*7)%3)*.15,.025,i%2?SH2:SH,-.2+i*.1,-.5,0);s.rotation.z=(i-2)*.04;cp.add(s)}b.capeS=[cp];
 b.grip=K.group();b.grip.position.y=-.36;b.aRf.add(b.grip);b.grip.add(K.box(.045,.22,.05,SH3,0,.05,0),K.box(.07,.06,.34,SH2,0,-.08,0));b.segs=[];let par=b.grip;
 for(let i=0;i<9;i++){const s=K.group();s.position.y=i?-.13:-.12;par.add(s);s.add(K.box(.03,.12,.085-i*.004,SH2,0,-.065,0),glowBox(K,.032,.1,.016,VIO,0,-.065,.045));b.segs.push(s);par=s}
 b.grip.traverse(m=>{if(m.isMesh)m.castShadow=false});b.grip.rotation.x=-.5;g.scale.setScalar(1.5);return g}};
// Tank (the ice bear, raised; the card: a huge bear of shadow with violet fire running over its fur): a faceted
// body on four thick legs, shaggy fur in layered clumps, a heavy head with a jaw that drops for the roar, violet eyes
F.stank={height:1.7,build:K=>{const g=K.group(),b={};const acc=new Map(),FURA=0x14141c,FURB=0x1e1c2a,FURV=0x6a3ab8;rnd();
 b.body=K.group();b.body.position.y=1.0;g.add(b.body);const bs=K.group();bs.rotation.x=Math.PI/2;bs.position.z=-1.0;b.body.add(bs);
 const surf=surfOf(K,[[0,0],[.34,.08],[.5,.35],[.56,.8],[.6,1.25],[.55,1.6],[.42,1.85],[0,2.0]],.88,1,(p,u)=>{p.z-=Math.sin(u*Math.PI)*.06;if(u>.55)p.z-=(u-.55)*.25});
 shell(K,acc,FURA,surf,10,12,.03);fur(K,acc,surf,{u0:.08,u1:.96,rows:8,per:13,len:.26,col:(u,a)=>Math.cos(a)>.2&&rnd()<.45?FURV:(rnd()<.5?FURA:FURB),back:K.V(0,-1,0)});flush(K,acc,bs);
 // the head: a broad skull, the muzzle, a dropping jaw, small round ears, eyes and fangs
 b.head=K.group();b.head.position.set(0,.18,.95);b.body.add(b.head);const hs=K.group();hs.rotation.x=Math.PI/2;b.head.add(hs);
 const hsf=surfOf(K,[[0,-.05],[.3,.05],[.32,.3],[.24,.5],[.15,.62],[0,.66]],1,.85);shell(K,acc,FURB,hsf,6,10,.015);fur(K,acc,hsf,{u0:.05,u1:.35,rows:2,per:10,len:.16,col:FURA,back:K.V(0,-1,0)});flush(K,acc,hs);
 for(const sd of [-1,1]){b.head.add(K.box(.12,.12,.06,FURA,sd*.2,.26,.06),glowBox(K,.07,.035,.03,0xc89aff,sd*.12,.1,.42));b.head.add(spike(K,0xe8e4f0,[sd*.07,-.13,.6,0,-1,.1,.08,.025]))}
 b.jaw=K.group();b.jaw.position.set(0,-.12,.15);b.head.add(b.jaw);b.jaw.add(K.box(.3,.08,.46,FURB,0,-.04,.22));for(const sd of [-1,1])b.jaw.add(spike(K,0xe8e4f0,[sd*.07,0,.4,0,1,0,.07,.02]));b.jaw.add(K.box(.22,.02,.36,0x5a2a4a,0,.005,.2));
 // four thick legs with paws and claws (b.legs swings them when it runs)
 b.legs=[];for(const [x,z] of [[-.3,.55],[.3,.55],[-.3,-.75],[.3,-.75]]){const l=K.group();l.position.set(x,-.15,z);b.body.add(l);const ls=surfOf(K,[[0,-.85],[.16,-.8],[.17,-.4],[.2,-.05],[.22,.2],[0,.32]],1,1.1);shell(K,acc,FURA,ls,5,8,.01);fur(K,acc,ls,{u0:.3,u1:.9,rows:3,per:8,len:.2,col:(u,a)=>rnd()<.5?FURA:FURB});flush(K,acc,l);
  l.add(K.box(.3,.1,.36,FURB,0,-.84,.06));for(let i=0;i<4;i++)l.add(spike(K,0xd8d4e0,[(i-1.5)*.06,-.86,.24,0,-.3,1,.09,.02]));b.legs.push(l)}
 g.traverse(m=>{if(m.isMesh)m.castShadow=true});g.scale.setScalar(1.05);g.userData.b=b;return g}};
// Kaisel, the sky wyvern (the card: a black wyvern, wings spread wide against the sunset, pale cyan membranes): a
// lean faceted body, a long neck and a horned head, two great bat wings (b.wL / b.wR flap), clawed hind legs, a long
// tail ending in a blade. Jinwoo rides on the base of its neck
F.kaisel={height:1.6,build:K=>{const g=K.group(),b={},T=K.T;const acc=new Map();b.body=K.group();b.body.position.y=1.3;g.add(b.body);
 const bs=K.group();bs.rotation.x=Math.PI/2;bs.position.z=-.9;b.body.add(bs);shell(K,acc,SH,surfOf(K,[[0,0],[.2,.1],[.36,.5],[.42,.95],[.36,1.4],[.22,1.75],[0,1.9]],.85,1),9,10,.02);flush(K,acc,bs);
 for(let i=0;i<6;i++)b.body.add(spike(K,SH3,[0,.38-i*.02,.6-i*.28,0,1,-.4,.16,.05]));
 // neck: a chain of segments rising forward to the head
 let par=b.body,np=[0,.15,.75];b.neck=[];for(let i=0;i<4;i++){const s=K.group();s.position.set(...np);par.add(s);s.add(K.box(.26-i*.03,.24-i*.02,.3,i%2?SH2:SH,0,0,.12));s.rotation.x=-.25;b.neck.push(s);par=s;np=[0,.02,.26]}
 const hd=K.group();hd.position.set(0,.02,.3);par.add(hd);hd.rotation.x=.75;b.head=hd;hd.add(K.box(.28,.22,.34,SH,0,0,.05),K.box(.2,.12,.34,SH2,0,-.04,.32),K.box(.18,.06,.3,SH3,0,-.12,.3));
 for(const sd of [-1,1]){hd.add(strand(K,SH3,[[sd*.09,.1,-.05],[sd*.14,.16,-.25],[sd*.16,.18,-.45]],.045,.012),glowBox(K,.07,.035,.04,BLU2,sd*.11,.05,.16));for(let i=0;i<3;i++)hd.add(spike(K,0xe0e4f0,[sd*.07,-.1,.22+i*.08,0,-1,0,.06,.018]))}
 // wings: a membrane on finger bones; the wing group pivots at the shoulder (rotation.z = flap)
 const wing=sd=>{const w=K.group();w.position.set(sd*.3,.2,.35);b.body.add(w);const s=new T.Shape();const P=[[0,0],[1.1,.55],[2.3,.75],[3.0,.25],[2.4,-.15],[2.2,-.55],[1.6,-.4],[1.3,-.85],[.8,-.6],[.4,-.75],[0,-.35]];P.forEach(([x,y],i)=>s[i?'lineTo':'moveTo'](x,y));
  const m=new T.Mesh(new T.ShapeGeometry(s),K.M(0x7ad0e4));m.material=m.material.clone();m.material.side=T.DoubleSide;m.material.userData.own=true;m.rotation.x=-Math.PI/2;m.castShadow=true;const holder=K.group(m);holder.scale.x=sd;w.add(holder);
  for(const [x,y] of [[1.1,.55],[2.3,.75],[3.0,.25],[2.2,-.55],[1.3,-.85],[.4,-.75]]){const L=Math.hypot(x,y);const bone=K.box(.06,.06,L,SH,0,0,0);bone.position.set(sd*x/2,.01,-y/2);bone.rotation.y=Math.atan2(sd*x,-y);w.add(bone)}
  return w};b.wL=wing(-1);b.wR=wing(1);
 // hind legs and the tail
 b.legs=[];for(const sd of [-1,1]){const l=K.group();l.position.set(sd*.25,-.2,-.45);b.body.add(l);l.add(K.box(.16,.5,.2,SH,0,-.25,0),K.box(.12,.45,.14,SH2,0,-.7,.08),K.box(.2,.06,.28,SH,0,-.95,.14));for(let i=0;i<3;i++)l.add(spike(K,0xd8d8e0,[(i-1)*.06,-.97,.3,0,-.2,1,.08,.02]));b.legs.push(l)}
 par=b.body;let tp=[0,.0,-1.0];for(let i=0;i<6;i++){const s=K.group();s.position.set(...tp);par.add(s);s.add(K.box(.2-i*.025,.18-i*.02,.4,i%2?SH2:SH,0,0,-.2));s.rotation.x=.08;par=s;tp=[0,0,-.4]}
 const tb=K.cone(.14,.4,SH3,0,0,-.55,4);tb.rotation.x=-Math.PI/2;tb.scale.x=.3;par.add(tb);g.userData.b=b;return g}};

// ---------- fx helpers ----------
// a floating System window: dark translucent navy panel framed in glowing blue, a header bar, rows of bars with a
// check box each (no lettering); it opens by unfolding top to bottom
function sysWin(K,w,h,rows,col=BLU){const g=K.group();g.add(glowBox(K,w,h,.012,0x0a1a3c,0,0,0,.78));
 for(const [x,y,ww,hh] of [[0,h/2,w+.05,.03],[0,-h/2,w+.05,.03],[-w/2,0,.03,h],[w/2,0,.03,h]])g.add(glowBox(K,ww,hh,.02,col,x,y,.006,.95));
 for(const sd of [-1,1])g.add(glowBox(K,.08,.08,.022,BLU2,sd*w/2,h/2,.008,.95));g.add(glowBox(K,w*.45,.04,.014,BLU2,0,h/2-.09,.008,.9));
 g.rows=[];for(let i=0;i<rows;i++){const y=h/2-.2-i*(h-.3)/Math.max(1,rows);const bar=glowBox(K,w*.5,.035,.014,0x4a78b8,-w*.12,y,.008,.85),box=glowBox(K,.06,.06,.014,0x4a78b8,w/2-.12,y,.008,.85);g.add(bar,box);g.rows.push([bar,box])}return g}
function openWin(K,win,at,dur,pos,look){win.position.copy(at);win.lookAt(look);win.scale.set(1,.01,1);K.add(win,(e)=>{const k=e.t<.18?e.t/.18:e.t>dur-.18?Math.max(.01,(dur-e.t)/.18):1;win.scale.set(1,Math.max(.01,k),1);if(pos)win.position.copy(pos());win.position.y+=Math.sin(e.t*3)*.01;return e.t<dur});return win}
// one flame tongue geometry (the same flame as the burning city): white-yellow root, orange body, red tip
function tongueG(K,bend,lobes,seed){const T=K.T,P=[];for(let k=0;k<=10;k++){const t=k/10,rr=.13*Math.pow(Math.sin(Math.PI*Math.min(1,t*1.6+.02)*.5),.8)*Math.pow(1-t,.9)+.002;P.push(new T.Vector2(rr,t))}const g=new T.LatheGeometry(P,7);
 const pos=g.attributes.position,col=new Float32Array(pos.count*3),c=new T.Color(),S=[[0,0xfff4c0],[.22,0xffc040],[.5,0xff7418],[.78,0xe0400e],[1,0x9a1806]].map(([t,h])=>[t,new T.Color(h)]);
 for(let v=0;v<pos.count;v++){const y=pos.getY(v),a=Math.atan2(pos.getZ(v),pos.getX(v)),w=1+.35*Math.sin(a*lobes+seed+y*9);pos.setX(v,pos.getX(v)*w+bend*y*y);pos.setZ(v,pos.getZ(v)*w+Math.sin(seed)*.12*y*y);
  let i=0;while(i<S.length-2&&y>S[i+1][0])i++;c.copy(S[i][1]).lerp(S[i+1][1],Math.min(1,(y-S[i][0])/(S[i+1][0]-S[i][0])));col.set([c.r,c.g,c.b],v*3)}g.setAttribute('color',new T.BufferAttribute(col,3));return g}
// a short-lived fire on the ground at p: one continuous flame body that dies down after life seconds
function burnAt(K,p,s,life){const kit=S3.kit;kit.flame(K,p.clone().setY(.02),s*1.9,s*1.75,life,{});kit.halo(K,p.clone().setY(s*.5),s*1.7,life,0xff8a30,{o:.4})}
// a ghostly dragon's head of violet light (Kamish), jaws that open
function dragonHead(K,col=0x8a5aff,lit=0xd8c4ff){const g=K.group();const B=(par,w,h,d,x,y,z,rx=0,ry=0,c=col,o=.5)=>{const m=glowBox(K,w,h,d,c,x,y,z,o);m.rotation.set(rx,ry,0);par.add(m);return m};
 // skull, a long tapering snout, heavy brow ridges over slit eyes, nostrils
 B(g,.78,.52,.7,0,0,0);B(g,.6,.34,.5,0,.02,.55,.06);B(g,.48,.28,.42,0,.0,.95,.1);B(g,.36,.22,.26,0,-.03,1.26,.14);B(g,.42,.14,.5,0,.28,.15,-.2,0,lit,.45);
 for(const sd of [-1,1]){B(g,.2,.12,.42,sd*.26,.22,.3,-.3,sd*.25,lit,.6);B(g,.16,.05,.05,sd*.25,.14,.5,0,sd*.3,0xffffff,.95);B(g,.06,.05,.06,sd*.1,.08,1.4,0,0,0xffffff,.8);
  // horns: two long ones swept back from the crown, a smaller pair from the cheeks
  let h=K.group();h.position.set(sd*.24,.3,-.25);h.rotation.set(.55,sd*.3,sd*.2);g.add(h);for(let i=0;i<4;i++){B(h,.14-i*.03,.14-i*.03,.35,0,0,-.18-i*.32,0,0,lit,.6)}
  h=K.group();h.position.set(sd*.38,-.08,-.1);h.rotation.set(.2,sd*.6,0);g.add(h);for(let i=0;i<3;i++)B(h,.09-i*.02,.09-i*.02,.25,0,0,-.12-i*.22,0,0,col,.55);
  for(let i=0;i<5;i++)B(g,.05,.16,.05,sd*(.24-i*.025),-.2,.45+i*.2,0,0,0xf4eeff,.9)}
 for(let i=0;i<4;i++)B(g,.06,.22-i*.03,.16,0,.36-i*.04,-.2-i*.25,-.4,0,lit,.6);B(g,.6,.55,1.3,0,-.2,-.9,-.35);
 // the lower jaw, hinged at the back of the skull, its own fangs
 const jaw=K.group();jaw.position.set(0,-.24,.1);g.add(jaw);B(jaw,.5,.14,.6,0,-.04,.32);B(jaw,.4,.12,.55,0,-.04,.85,.05);for(const sd of [-1,1])for(let i=0;i<4;i++)B(jaw,.05,.15,.05,sd*.17,.08,.3+i*.22,0,0,0xf4eeff,.9);
 B(jaw,.36,.03,.9,0,.04,.6,0,0,0x3a1a5a,.7);g.jaw=jaw;return g}
// a slash of light at p: a thin crescent streak across the target at angle a (seen from the camera's side)
function slash(K,p,dir,a,col,L=1.4,life=.28,w=.07){const s=K.group(),kit=S3.kit;
 // FXKIT-1223: a lens-shaped cut (thin at both ends, white edge) that opens from one end to the other
 const mk=(c,o,ww)=>{const T=K.T,h=new T.Shape();h.moveTo(-.5,0);h.quadraticCurveTo(0,ww,.5,0);h.quadraticCurveTo(0,-ww*.55,-.5,0);const m=new T.Mesh(new T.ShapeGeometry(h,10),K.BM(c,o));m.material.transparent=true;m.material.depthWrite=false;m.material.side=T.DoubleSide;m.castShadow=false;m.renderOrder=4;m.rotation.y=-Math.PI/2;return m};
 const sd=K.V(dir.z,0,-dir.x).normalize(),d=sd.multiplyScalar(Math.cos(a)).add(K.V(0,Math.sin(a),0)).normalize();const X=d.clone(),Z=kit.toCam();Z.addScaledVector(X,-Z.dot(X)).normalize();const Y=K.V().crossVectors(Z,X);s.quaternion.setFromRotationMatrix(new K.T.Matrix4().makeBasis(X,Y,Z));
 const lum=new K.T.Color(col),halo=mk(col,.55,w*3.6/L),m=mk(col,.95,w*2.2/L),c=mk(lum.clone().lerp(new K.T.Color(0xffffff),.85).getHex(),1,w*1.05/L);for(const q of [halo,m,c]){q.rotation.y=0;s.add(q)}s.position.copy(p);s.scale.set(.01,L,1);
 K.add(s,(e)=>{const k=e.t/life,g=Math.min(1,e.t/.07);s.scale.set(L*1.25*g+.001,L*1.25*(1-k*.75),1);s.position.copy(p).addScaledVector(X,-(1-g)*L*.6);halo.material.opacity=.55*(1-k);m.material.opacity=.95*(1-k*k);c.material.opacity=1-k*k;return k<1});return s}

// ---------- Jinwoo's own moves ----------
const J0={...REST,sw:-1.35,swl:-1.35};
const endDag=(K,me,o0,t)=>K.at(t,()=>{if(me.o===o0)setDag(K,me,null,null)});
const eyesFor=(K,me,o0,t)=>{eyes(me,true);K.at(t,()=>{if(me.o===o0)eyes(me,false)})};
// Dagger Rush (the card: Jinwoo early on, grey hood, bandaged forearm, a red dagger thrust at the camera): he drops low
// and sprints straight in, the red dagger held out front, and drives three quick stabs into the enemy before ripping
// it out with a rising cut
MV.dagger_rush=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,.72);me.flags.hold=K.now()+1.4;setDag(K,me,'red',null);endDag(K,me,o0,1.35);
 dash(K,me,me.pos.clone(),sp,.08,.34);legsWalk(K,me,.08,.34);
 swing(K,me,[[0,J0],[.08,{crouch:.3,lean:.55,aR:-1.3,aRz:.1,aRf:-.5,sw:-1.4,aL:.5,aLz:-.2,aLf:-.6,look:-.1}],[.42,{crouch:.25,lean:.45,aR:-.9,aRf:-1.4,sw:-1.3,twist:.3}],
  [.5,{aR:-1.55,aRf:-.05,sw:-1.5,twist:-.3,lean:.5},'in'],[.56,{aR:-.9,aRf:-1.4,twist:.25}],[.62,{aR:-1.6,aRf:-.1,twist:-.35,aRz:.15},'in'],[.68,{aR:-1.0,aRf:-1.4,twist:.25}],[.74,{aR:-1.55,aRf:-.05,aRz:-.12,twist:-.35},'in'],
  [.82,{aR:-.4,aRz:.3,aRf:-.6,sw:-1.0,twist:.3,crouch:.35,lean:.3}],[.92,{aR:-2.5,aRz:-.2,aRf:-.4,sw:-1.6,twist:-.2,crouch:.05,lean:-.1},'in'],[1.25,J0]],{hold:.05,rate:40});
 for(const t of [.5,.62,.74])K.at(t,()=>{if(me.o!==o0)return;K.impact(.03,.7);const p=K.chest(foe).addScaledVector(f,-.25).add(K.V(0,(Math.random()-.5)*.25,0));for(let i=0;i<3;i++)spray(K,p,i%2?0xc81a28:0xff6a6a,.6);K.ring(p,0xff4a4a,.25,.12,.6)});
 K.at(.92,()=>{if(me.o!==o0)return;K.impact(.08,1.6);slash(K,K.chest(foe).addScaledVector(f,-.2),f,1.25,0xff3a4a,1.3,.3);K.knock(foe,1.2,.6)});return .5};
// Kasaka's Venom Fang (the card: the curved fang-dagger, red-gold hilt, serrated pale blade; anime: the dagger made from
// the giant snake Kasaka's fang, its venom paralysing): he flips it into a reverse grip, ducks under the enemy and
// rips upward in one slash; green venom spatters from the wound and the enemy locks up, twitching
MV.kasaka_fang=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,.62);me.flags.hold=K.now()+1.3;setDag(K,me,'kasaka',null);endDag(K,me,o0,1.25);
 dash(K,me,me.pos.clone(),sp,.15,.25);
 swing(K,me,[[0,J0],[.12,{crouch:.18,aR:-.6,aRz:.4,aRf:-1.2,sw:2.8,aL:-.4,aLz:-.3,aLf:-.8,twist:.4}],[.38,{crouch:.5,lean:.7,twist:.55,aR:-.1,aRz:.5,aRf:-.3,sw:2.8,aL:-.9,aLz:-.2,aLf:-.4,lL:-.6,lR:.4,look:.1}],
  [.55,{crouch:.1,lean:-.15,twist:-.5,aR:-2.7,aRz:-.3,aRf:-.3,sw:2.6,aL:.3,aLz:-.3,aLf:-.5,lL:-.2,lR:.2,look:-.2},'in'],[.85,{crouch:.15,lean:-.05,twist:-.3,aR:-2.2,aRf:-.6}],[1.15,J0]],{hold:.05,rate:36});
 K.at(.55,()=>{if(me.o!==o0)return;K.impact(.07,1.5);const c=K.chest(foe).addScaledVector(f,-.2);slash(K,c,f,1.35,0xffa040,1.5,.3,.08);K.knock(foe,.6,.3);
  for(let i=0;i<10;i++){const d=fxBox(K,.06,.08,.06,i%3?0x8ad83a:0x4aa82a,.95);d.position.copy(c).add(K.V((Math.random()-.5)*.4,(Math.random()-.2)*.5,(Math.random()-.5)*.3));const v=K.V((Math.random()-.5)*2,1+Math.random()*1.5,(Math.random()-.5)*2);K.add(d,(e,dt)=>{v.y-=9.8*dt;d.position.addScaledVector(v,dt);return e.t<.8&&d.position.y>.03})}
  K.add(K.group(),(e)=>{if(Math.random()<.5){const p=K.chest(foe).add(K.V((Math.random()-.5)*.5,(Math.random()-.3)*1.0,(Math.random()-.5)*.4));const z=fxBox(K,.03,.16,.03,Math.random()<.5?0xb8ff5a:0xf0ffa0,.9);z.position.copy(p);z.rotation.z=Math.random()*3;K.add(z,(e2)=>{z.material.opacity=.9*(1-e2.t/.15);return e2.t<.15})}
   foe.o.rotation.z=Math.sin(e.t*40)*.03;if(e.t>=1.0){foe.o.rotation.z=0;return false}return true});K.pose(foe,{crouch:.1,aR:-.3,aRz:.4,aL:-.3,aLz:-.4,lean:-.1},1.0)});return .55};
// Knight Killer (the card: the System shop - "Would you like to purchase [Knight Killer]?"): the shop window opens
// in front of him, the dagger glowing in its slot; he buys it - the slot flashes, the dagger flies out of the window
// into his hand - and he goes straight through the enemy in one piercing thrust, stopping on the far side
MV.knight_killer=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=sideOf(K,me),a=me.pos.clone(),past=foe.pos.clone().addScaledVector(f,1.1);me.flags.hold=K.now()+2.0;
 const wp=()=>K.head(me).addScaledVector(f,.75).addScaledVector(sd,.35).add(K.V(0,-.15,0));const win=sysWin(K,.9,.62,2);const icon=dagger(K,'kk');icon.scale.setScalar(.9);icon.rotation.z=.8;icon.position.set(-.18,.0,.03);win.add(icon);
 K.at(.05,()=>openWin(K,win,wp(),.95,null,K.head(me)));K.pose(me,{look:.05,aR:-.9,aRz:-.15,aRf:-.6,lean:.02},.8);
 K.at(.55,()=>{if(win.rows[1]){win.rows[1][0].material.color.set(BLU2);win.rows[1][1].material.color.set(0xffffff)}sparkle(K,wp(),BLU2,6,.3,.4)});
 K.at(.72,()=>{if(me.o!==o0)return;icon.visible=false;const d=dagger(K,'kk');const s=wp();d.position.copy(s);K.add(d,(e)=>{const k=clamp01(e.t/.18);d.position.lerpVectors(s,K.hand(me,'aR'),k);d.rotation.z+=.4;return k<1});K.at(.18,()=>{if(me.o===o0)setDag(K,me,'kk',null)})});
 swing(K,me,[[.8,{...J0,look:.05}],[1.0,{crouch:.38,lean:.45,twist:.5,aR:-.4,aRz:.3,aRf:-1.5,sw:-1.4,aL:-.6,aLz:-.3,aLf:-.6,lL:-.5,lR:.4}],[1.15,{crouch:.25,lean:.6,twist:-.3,aR:-1.6,aRz:0,aRf:0,sw:-1.57,aL:.4,aLz:-.2,aLf:-.3,lL:-.7,lR:.5},'in'],[1.55,{crouch:.2,lean:.4}],[1.85,J0]],{hold:.05,rate:34});
 K.at(1.12,()=>{if(me.o!==o0)return;const b=me.pos.clone();K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.12);me.pos.lerpVectors(b,past,k);me.vel.set(0,0,0);return k<1});
  const line=glowBox(K,.05,.05,1,BLU2,0,0,0,.9);const c=K.chest(foe);line.position.copy(b.clone().lerp(past,.5)).setY(c.y);line.lookAt(past.clone().setY(c.y));line.scale.z=b.distanceTo(past);K.add(line,(e)=>{line.material.opacity=.9*(1-e.t/.4);line.scale.x=line.scale.y=1-e.t/.4;return e.t<.4})});
 K.at(1.2,()=>{if(me.o!==o0)return;K.impact(.12,2.2);K.knock(foe,-.4,.4);const c=K.chest(foe);K.ring(c,BLU2,.7,.25,.8);for(let i=0;i<6;i++)spray(K,c,i%2?0xc81a28:0xd8e8ff,1);streaks(K,c,f,6,BLU2,1.2)});
 endDag(K,me,o0,1.9);K.hop(me,me.home,1.6,.4,.6);return 1.2};
// Demon King's Daggers (the card: Jinwoo in his long black coat, flying in with a dagger in each hand, their edges
// burning blue): eyes ablaze, he springs high off the ground at the enemy, turns over once in the air with both blades
// out, and lands in a pair of crossing cuts that leave two blue arcs hanging in the air
MV.demon_king_daggers=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),a=me.pos.clone(),sp=spotBy(K,me,foe,.75);me.flags.hold=K.now()+1.6;setDag(K,me,'dkd','dkd');endDag(K,me,o0,1.55);eyesFor(K,me,o0,1.55);
 swing(K,me,[[0,J0],[.12,{crouch:.4,lean:.3,aR:.4,aRz:.3,aRf:-.8,aL:.4,aLz:-.3,aLf:-.8,lL:-.5,lR:-.3}],[.3,{crouch:0,lean:.2,aR:-2.6,aRz:.5,aRf:-.4,sw:-1.6,aL:-2.6,aLz:-.5,aLf:-.4,swl:-1.6,lL:-1.2,lR:-.8}],
  [.62,{lean:.3,aR:-2.9,aRz:.6,aRf:-.6,aL:-2.9,aLz:-.6,aLf:-.6,lL:-.7,lR:-.4}],[.76,{crouch:.35,lean:.55,aR:-.7,aRz:-.9,aRf:-.1,sw:-1.5,aL:-.7,aLz:.9,aLf:-.1,swl:-1.5,lL:-.6,lR:.45},'in'],
  [.95,{crouch:.3,lean:.45,twist:-.4,aR:-1.4,aRz:.9,aRf:-.1,aL:-1.4,aLz:-.9,aLf:-.1},'in'],[1.3,{crouch:.2,lean:.2}],[1.5,J0]],{hold:.05,rate:34});
 K.at(.28,()=>{if(me.o!==o0)return;K.dust(a,4,.2,0x6a6a72,.5);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.46);me.pos.lerpVectors(a,sp,ease(k));me.pos.y=Math.sin(k*Math.PI)*1.6;me.vel.set(0,0,0);
  me.flags.flip=1;me.o.rotation.x=(k<.15||k>.9?0:Math.sin((k-.15)/.75*Math.PI)*Math.PI*.95)*K.toward(me);if(Math.random()<.6)after(K,me,.15,.22,.3);if(k>=1){me.flags.flip=0;me.o.rotation.x=0}return k<1})});
 for(const [t,ang] of [[.78,-.75],[.96,.75]])K.at(t,()=>{if(me.o!==o0)return;K.impact(.07,1.6);slash(K,K.chest(foe).addScaledVector(f,-.15),f,ang,0x5ab8ff,1.8,.5,.09);for(let i=0;i<4;i++)spray(K,K.chest(foe),0xbfe4ff,.8);K.knock(foe,t>.9?1.4:.4,.2)});
 return .78};
// Mutilation (the card: blue cuts criss-crossing the screen; anime: he says the skill's name and carves into Beru):
// planted in front of the enemy, a dagger in each hand, he slashes so fast the blades vanish - a dozen blue cuts lace
// across the enemy at every angle, then one last cross
MV.mutilation=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,.68);moveTo(K,me,sp,.0,.16,1.6);setDag(K,me,'kk','kk');endDag(K,me,o0,1.5);eyesFor(K,me,o0,1.5);
 const keys=[[0,J0],[.16,{crouch:.25,lean:.25,aR:-1.0,aRz:.5,aRf:-1.2,aL:-1.0,aLz:-.5,aLf:-1.2}]];const A=[[-2.2,.7,-.6,-.6],[-.6,-.8,-2.2,.7],[-1.9,-.6,-.9,.5],[-.8,.7,-1.9,-.7],[-2.4,.2,-.5,0],[-.5,-.3,-2.4,.2]];
 for(let i=0;i<12;i++){const [r,rz,l,lz]=A[i%6];keys.push([.2+i*.05,{aR:r,aRz:rz,aRf:-.2,aL:l,aLz:lz,aLf:-.2,twist:(i%2?.3:-.3),lean:.3,crouch:.25}])}
 keys.push([.9,{aR:-2.6,aRz:.6,aRf:-.3,aL:-2.6,aLz:-.6,aLf:-.3,lean:0,crouch:.15}],[1.02,{aR:-.6,aRz:-.8,aRf:-.1,aL:-.6,aLz:.8,aLf:-.1,lean:.45,crouch:.3},'in'],[1.4,J0]);swing(K,me,keys,{hold:.05,rate:50});
 for(let i=0;i<12;i++)K.at(.22+i*.05,()=>{if(me.o!==o0)return;const c=K.chest(foe).addScaledVector(f,-.2).add(K.V(0,(Math.random()-.5)*.6,0));slash(K,c,f,(i*1.37)%3.14,i%2?0x6ac0ff:0xa8e0ff,1.0+Math.random()*.4,.22,.05);if(i%3===0){K.impact(.02,.6);spray(K,c,0xc81a28,.6)}});
 K.at(.55,()=>{if(me.o===o0)K.knock(foe,.2,0)});K.at(1.02,()=>{if(me.o!==o0)return;K.impact(.1,2);const c=K.chest(foe).addScaledVector(f,-.2);slash(K,c,f,.8,0x5ab8ff,1.9,.45,.09);slash(K,c,f,-.8,0x5ab8ff,1.9,.45,.09);K.knock(foe,1.6,.4)});return .55};
// Kamish's Wrath (the card: the dragon Kamish roaring in violet light; the twin daggers forged from its fang): he
// draws the two pale fang-daggers and the dragon's roar rises behind him as a ghost of violet light, jaws opening wide;
// he crosses the blades and rushes in with two crushing slashes, the dragon's head lunging with him
MV.kamish=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sp=spotBy(K,me,foe,.8);me.flags.hold=K.now()+1.9;setDag(K,me,'kamish','kamish');endDag(K,me,o0,1.8);eyesFor(K,me,o0,1.8);
 const dh=dragonHead(K);dh.scale.setScalar(.01);const hp=()=>me.pos.clone().addScaledVector(f,-.6).add(K.V(0,2.6,0));dh.position.copy(hp());
 K.add(dh,(e)=>{const k=e.t<.35?ease(e.t/.35):e.t>1.45?Math.max(.01,1-(e.t-1.45)/.3):1;dh.scale.setScalar(Math.max(.01,1.2*k));dh.position.copy(hp()).addScaledVector(f,e.t>.75&&e.t<1.2?(e.t-.75)*1.4:e.t>=1.2?.63:0);dh.lookAt(dh.position.clone().addScaledVector(f,1).add(K.V(0,-.35,0)));
  dh.jaw.rotation.x=e.t<.4?0:e.t<.75?(e.t-.4)/.35*.75:.75+Math.sin(e.t*30)*.04;return e.t<1.75});
 K.lamp(0x9a6aff,(e)=>e.t<1.8&&[hp(),e.t<.3?e.t:e.t<1.4?.35:.35-(e.t-1.4)],.4);
 swing(K,me,[[0,J0],[.3,{crouch:.2,aR:-1.3,aRz:-.7,aRf:-.6,sw:-1.3,aL:-1.3,aLz:.7,aLf:-.6,swl:-1.3,lean:.1,look:-.05}],[.7,{crouch:.32,lean:.35,aR:-1.2,aRz:-.9,aRf:-.5,aL:-1.2,aLz:.9,aLf:-.5}],
  [.9,{crouch:.3,lean:.5,twist:-.5,aR:-1.0,aRz:1.0,aRf:-.1,aL:-2.2,aLz:.3,aLf:-.4},'in'],[1.1,{crouch:.3,lean:.5,twist:.5,aL:-1.0,aLz:-1.0,aLf:-.1,aR:-2.2,aRz:-.3,aRf:-.4},'in'],[1.6,J0]],{hold:.05,rate:34});
 moveTo(K,me,sp,.7,.2,1.6);
 for(const [t,an] of [[.9,-.5],[1.1,.5]])K.at(t,()=>{if(me.o!==o0)return;K.impact(.1,2.2);const c=K.chest(foe).addScaledVector(f,-.15);slash(K,c,f,an,0xb08aff,2.2,.45,.1);slash(K,c,f,an+.15,0xe8dcff,1.6,.35,.05);K.ring(c,0xc8a8ff,.9,.25,.6);K.knock(foe,t>1?2:.5,.3)});return .9};
// Stealth (the card: a misty blur where Jinwoo was): he lowers himself, and his whole body thins into grey-blue mist
// and is gone; a faint shimmer slips sideways across the ground; a moment later he's simply standing there again
MV.stealth=(K,me)=>{const o0=me.o,f=fwd(K,me),sd=sideOf(K,me),a=me.pos.clone(),b=a.clone().addScaledVector(sd,.7).addScaledVector(f,-.2);me.flags.hold=K.now()+1.7;K.pose(me,{crouch:.18,lean:.15,aR:-.2,aRz:.2,aRf:-.5,aL:-.2,aLz:-.2,aLf:-.5,look:.05},.5);
 K.at(.35,()=>{if(me.o!==o0)return;const g=ghostMesh(K,me.o,.95,.35);K.add(g,(e)=>{g.material.opacity=.95*(1-e.t/.45);g.scale.y=me.o.scale.y*(1+e.t*.15);g.position.y+=.004;return e.t<.45});me.o.visible=false;
  for(let i=0;i<18;i++){const s=fxBox(K,.12,.12,.12,i%2?0xb8c8d8:0x8a9ab0,.55);s.position.copy(a).add(K.V((Math.random()-.5)*.6,.1+Math.random()*1.6,(Math.random()-.5)*.6));const v=K.V((Math.random()-.5)*.6,.3+Math.random()*.5,(Math.random()-.5)*.6);
   K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.scale.setScalar(1+e.t*2.5);s.material.opacity=.55*(1-e.t/.9);return e.t<.9})}});
 K.at(.55,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.7);me.pos.lerpVectors(a,b,ease(k));me.vel.set(0,0,0);if(Math.random()<.4){const s=fxBox(K,.3,.02,.3,0xc8d8e8,.18);s.position.copy(me.pos).setY(.05);K.add(s,(e2)=>{s.material.opacity=.18*(1-e2.t/.3);return e2.t<.3})}return k<1}));
 K.at(1.3,()=>{if(me.o!==o0)return;me.o.visible=true;K.dust(me.pos,3,.15,0x9aa8b8,.4);const g=ghostMesh(K,me.o,.5,.6);K.add(g,(e)=>{g.material.opacity=.5*(1-e.t/.25);return e.t<.25})});
 K.at(1.7,()=>{me.o.visible=true});K.hop(me,me.home,1.4,.3,.3);return 0};
// a giant ghostly hand of blue light (Ruler's Authority): palm, four two-jointed fingers and a thumb, translucent with
// a brighter rim on every part; g.curl(k) closes the fingers (0 open .. 1 fist). Built palm facing +z, fingers up +y
function ghostHand(K,col=0x5aaaff,rim=0xbfe6ff){const g=K.group();const P=(par,w,h,d,x,y,z,o=.36)=>{const m=glowBox(K,w,h,d,col,x,y,z,o);par.add(m);const r=glowBox(K,w+.03,h+.03,d*.4,rim,x,y,z-d*.35,.28);par.add(r);return m};
 P(g,.78,.82,.22,0,.0,0);P(g,.7,.3,.24,0,-.5,-.02);const F=[];
 for(let i=0;i<4;i++){const x=-.29+i*.195,L=[.36,.42,.4,.3][i];const k1=K.group();k1.position.set(x,.41,0);g.add(k1);P(k1,.16,L,.17,0,L/2,0);const k2=K.group();k2.position.y=L;k1.add(k2);P(k2,.14,L*.8,.15,0,L*.4,0);
  const tip=glowBox(K,.1,.1,.1,0xe8f6ff,0,L*.8,.0,.6);k2.add(tip);F.push([k1,k2])}
 const t1=K.group();t1.position.set(.42,-.2,.05);t1.rotation.z=-.7;g.add(t1);P(t1,.17,.36,.18,0,.18,0);const t2=K.group();t2.position.y=.36;t1.add(t2);P(t2,.15,.3,.16,0,.15,0);
 g.curl=k=>{for(const [a,b] of F){a.rotation.x=k*1.25;b.rotation.x=k*1.4}t1.rotation.x=k*.9;t2.rotation.x=k*.9;t1.rotation.z=-.7+k*.5};g.curl(0);return g}
// Ruler's Authority (the card: his open hand thrust at the camera, blue force crackling round it; anime: an unseen
// force he wields with his hand, drawn as a vast ghostly blue hand): eyes burning, he throws out his right hand; a giant
// hand of blue light forms over it and sweeps across to the enemy, wraps its fingers round it and hauls it up off the
// ground; he closes his fist and the ghost hand slams the enemy down into the floor and fades
MV.rulers_authority=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+1.9;eyesFor(K,me,o0,1.8);
 swing(K,me,[[0,J0],[.2,{aR:-1.55,aRz:.05,aRf:0,crouch:.12,lean:.1,twist:-.2,aL:-.3,aLz:-.2,aLf:-.4,lL:-.3,lR:.25}],[.55,{aR:-1.6,aRz:.05,aRf:-.05}],[.75,{aR:-1.5,aRf:-.35,lean:.05}],[1.0,{aR:-1.9,aRz:.05,aRf:-.5,lean:-.08,twist:-.25}],
  [1.22,{aR:-.6,aRz:.15,aRf:-.6,crouch:.28,lean:.38,twist:-.2},'in'],[1.65,J0]],{hold:.05,rate:24});
 const H=ghostHand(K);H.scale.setScalar(.01);const S=1.25;let base=null;const sd=sideOf(K,me),Y=sd.clone().negate(),X=K.V().crossVectors(Y,f),Q=new K.T.Quaternion().setFromRotationMatrix(new K.T.Matrix4().makeBasis(X,Y,f));
 const at=c=>c.clone().addScaledVector(f,-.62).addScaledVector(sd,.5).add(K.V(0,-.1,0)),orient=()=>H.quaternion.copy(Q);
 K.add(H,(e)=>{if(me.o!==o0)return false;const t=e.t,c=K.chest(foe);
  if(t<.25){H.visible=false;return true}H.visible=true;
  if(t<.55){const k=ease((t-.25)/.3),hp=K.hand(me,'aR',.2).addScaledVector(f,.3);H.position.copy(hp).lerp(at(c).addScaledVector(f,-.25),k);H.scale.setScalar(Math.max(.01,S*(.25+.75*k)));orient();H.curl(.1)}
  else if(t<.78){const k=ease((t-.55)/.23);H.position.copy(at(c)).addScaledVector(f,-.25*(1-k));orient();H.curl(.1+.8*k);H.scale.setScalar(S)}
  else if(t<1.22){if(!base)base=foe.pos.clone();const k=t<1.0?ease((t-.78)/.22):1-ease(clamp01((t-1.0)/.16));const lift=t<1.0?1.4*k:1.4*k;foe.pos.copy(base);foe.pos.y=lift+(t<1.0?Math.sin(t*28)*.03:0);foe.o.position.y=foe.pos.y;foe.vel.set(0,0,0);
   H.position.copy(at(K.chest(foe)));H.curl(.9+Math.sin(t*30)*.03);orient()}
  else{const k=clamp01((t-1.22)/.4);H.position.copy(at(K.chest(foe))).add(K.V(0,-.2*k,0)).addScaledVector(f,-.3*k);orient();H.curl(.9-.7*k);H.traverse(m=>{if(m.material){m.material.opacity=(m.userData.o0??(m.userData.o0=m.material.opacity))*(1-k)}})}
  if(t>.3&&Math.random()<.35){const s=fxBox(K,.05,.05,.05,Math.random()<.5?BLU2:0xffffff,.9);s.position.copy(H.position).add(K.V((Math.random()-.5)*1.2,(Math.random()-.2)*1.4,(Math.random()-.5)*.6));K.add(s,(e2,dt)=>{s.position.y+=dt*.5;s.material.opacity=.9*(1-e2.t/.4);return e2.t<.4})}return t<1.62});
 K.at(.78,()=>{K.pose(foe,{crouch:0,lean:-.2,aR:-.3,aRz:.25,aRf:-.4,aL:-.3,aLz:-.25,aLf:-.4,lL:-.4,lR:.3},.6)});K.lamp(BLU,(e)=>e.t<1.5&&[K.chest(foe),e.t<.3?0:.35],.35);
 K.at(1.2,()=>{K.impact(.14,2.6);K.flatRing(foe.pos.clone().setY(.06),BLU2,1.6,.4,.7);K.dust(foe.pos,10,.3,0x6a6a72,1.2);K.scorch&&K.scorch(foe.pos.clone().setY(.03),.9);for(let i=0;i<6;i++){const r=K.box(.1,.08,.1,0x4a4a54);r.position.copy(foe.pos).add(K.V((Math.random()-.5)*.6,.08,(Math.random()-.5)*.6));const v=K.V((Math.random()-.5)*3,2+Math.random()*2,(Math.random()-.5)*3);K.add(r,(e,dt)=>{v.y-=9.8*dt;r.position.addScaledVector(v,dt);r.rotation.x+=dt*7;return e.t<1&&r.position.y>-.1})}});return 1.2};
// Dragon's Fear (the card: Jinwoo roaring, jaws wide, a shockwave ringing out round him; the rune of the dragon
// Kamish): he plants his feet, drops his arms back, thrusts his head forward and roars - violet-white rings of force
// burst off him one after another, the ground shudders, and the enemy cowers frozen in fear
MV.dragons_fear=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+1.6;eyesFor(K,me,o0,1.5);
 swing(K,me,[[0,J0],[.3,{crouch:.22,lean:-.2,look:-.3,aR:.3,aRz:.4,aRf:-.6,aL:.3,aLz:-.4,aLf:-.6,lL:-.3,lR:.25}],[.45,{crouch:.28,lean:.35,look:.3,aR:.55,aRz:.5,aRf:-.4,aL:.55,aLz:-.5,aLf:-.4},'in'],[1.2,{crouch:.28,lean:.32,look:.25}],[1.5,J0]],{hold:.05,rate:30});
 if(!me.b.roar){const m=K.box(.08,.06,.02,0x3a1418,0,.075,.13);m.visible=false;me.b.head.add(m);me.b.roar=m}K.at(.42,()=>{if(me.o===o0)me.b.roar.visible=true});K.at(1.3,()=>{if(me.b.roar)me.b.roar.visible=false});
 for(let i=0;i<5;i++)K.at(.45+i*.13,()=>{if(me.o!==o0)return;const h=K.head(me).addScaledVector(f,.15);K.ring(h,i%2?0xe0d0ff:0xa078ff,.8+i*.55,.35,.65);K.flatRing(me.pos.clone().setY(.06),0xc8b0ff,1.2+i*.7,.4,.55);K.impact(.02,1.2)});
 K.at(.47,()=>{if(me.o!==o0)return;windCone(K,K.head(me).addScaledVector(f,.2),f,6,0xd8c8ff,5,.3,2.2);K.knock(foe,.5,0);K.dust(me.pos,8,.25,0x6a6a72,1.2)});
 K.at(.6,()=>{K.pose(foe,{crouch:.3,lean:-.3,look:-.2,aR:-1.6,aRz:-.4,aRf:-1.8,aL:-1.6,aLz:.4,aLf:-1.8},1.0);K.add(K.group(),(e)=>{foe.o.rotation.z=Math.sin(e.t*45)*.025;if(e.t>1){foe.o.rotation.z=0;return false}return true})});return .5};
// The System (the card: the blue STATUS window - level, HP and MP bars, stats): a status window blinks open in front of
// him; he reads it and taps it, the HP bar fills from the left, light-blue motes rise round him as he recovers, and the
// window folds shut
MV.jinwoo_system=(K,me)=>{S3.tj.body(K,me,[[.25,{lean:.03}],[.7,{lean:.08,twist:-.12,lL:-.08}],[1.1,{}]]);const o0=me.o,f=fwd(K,me),sd=sideOf(K,me);me.flags.hold=K.now()+2.1;const win=sysWin(K,1.0,.8,3);const wp=K.head(me).addScaledVector(f,.7).addScaledVector(sd,.25).add(K.V(0,-.1,0));
 const hp=glowBox(K,.01,.05,.016,0x5aff9a,-.42,.13,.012,.95);hp.geometry.translate(.5,0,0);win.add(hp);openWin(K,win,wp,1.8,null,K.head(me));
 swing(K,me,[[0,J0],[.25,{look:.05,aR:-.3,aRz:-.1,aRf:-.3,aL:-.2,aLz:-.1}],[.7,{aR:-1.2,aRz:-.3,aRf:-.5,look:.05,lean:.05}],[.8,{aR:-1.35,aRz:-.3,aRf:-.3}],[1.1,{aR:-.3,aRz:-.1,aRf:-.4}],[1.9,J0]],{hold:.05,rate:24});
 K.at(.8,()=>{sparkle(K,wp,BLU2,5,.25,.4);K.add(K.group(),(e)=>{hp.scale.x=Math.max(.01,ease(clamp01(e.t/.7))*70);return e.t<.8})});healGlow(K,me,0x9ad8ff,.85,1.0,.3);return 0};
// Daily Quest (the card: the Quest Info window - Preparations to Become Powerful: push-ups, sit-ups, squats, running):
// the quest window hangs beside him and he works through it - deep squats, each one ticking a line off the list - then
// the window closes and his body is the stronger for it
MV.daily_quest=(K,me)=>{const o0=me.o,f=fwd(K,me),sd=sideOf(K,me);me.flags.hold=K.now()+2.7;const win=sysWin(K,.85,1.05,4);const wp=me.pos.clone().addScaledVector(sd,.95).addScaledVector(f,.35).add(K.V(0,1.35,0));openWin(K,win,wp,2.5,null,K.head(me));
 const keys=[[0,J0]];for(let i=0;i<4;i++){const t=.25+i*.45;keys.push([t,{crouch:.02,aR:-.2,aRz:-.05,aRf:-.4,aL:-.2,aLz:.05,aLf:-.4,lean:0}],[t+.22,{crouch:.55,lean:.25,aR:-1.5,aRz:-.1,aRf:-.1,aL:-1.5,aLz:.1,aLf:-.1,lL:-.25,lR:-.25}])}keys.push([2.1,{...J0}],[2.5,J0]);swing(K,me,keys,{hold:.05,rate:22});
 for(let i=0;i<4;i++)K.at(.7+i*.45,()=>{const r=win.rows[i];if(!r)return;r[0].material.color.set(BLU2);r[1].material.color.set(0x7affb0);sparkle(K,win.position.clone(),BLU2,2,.3,.3)});
 K.at(2.3,()=>{if(me.o!==o0)return;K.aura(me,.6,.9,0x8ac8ff,0xffffff);K.flatRing(me.pos.clone().setY(.06),BLU2,1.1,.4,.6)});return 0};
// Arise (the card: Jinwoo, purple shadow streaming up round him): eyes blazing, he lifts his hand and gives the word;
// black-violet smoke boils up from the ground, pools of shadow open all round him, and his soldiers rise out of them
// one after another - knights and spearmen, eyes lighting blue - and go down on one knee to their king
MV.arise=(K,me,foe)=>{S3.tj.body(K,me,[[.3,{crouch:.12,lean:.05}],[.6,{lean:-.15,lL:-.1,lR:.1}],[1.2,{lean:-.12}],[1.6,{}]]);const o0=me.o,f=fwd(K,me),sd=sideOf(K,me);me.flags.hold=K.now()+3.0;eyesFor(K,me,o0,2.9);
 swing(K,me,[[0,J0],[.3,{aR:-1.0,aRz:-.3,aRf:-1.4,look:-.05,lean:-.05}],[.6,{aR:-2.0,aRz:-.4,aRf:-.6,look:-.15,lean:-.1},'in'],[1.0,{aR:-1.3,aRz:.4,aRf:-.2,look:.05,lean:0}],[2.6,{aR:-1.2,aRz:.4,aRf:-.2}],[2.9,J0]],{hold:.05,rate:22});
 K.lamp(VIO,(e)=>e.t<2.9&&[K.chest(me),e.t<.4?e.t*.8:e.t<2.4?.32:Math.max(0,.32-(e.t-2.4))],.4);K.at(.6,()=>{K.flatRing(me.pos.clone().setY(.06),VIO2,3.2,.6,.6);K.impact(.04,1.4)});
 const spots=[[1.0,-.7],[1.9,-.1],[.3,-1.4],[1.5,-1.4],[2.6,-.8]];spots.forEach(([x,z],i)=>K.at(.65+i*.12,()=>{if(me.o!==o0)return;const p=me.pos.clone().add(K.V(x,0,0)).addScaledVector(f,z);const n=shadowAt(K,i%2?'sspear':'ssoldier',p,p.clone().addScaledVector(f,1),2.25-i*.12,.6);n.full=true;n.rate=10;
  K.at(.75,()=>{if(n.o.parent)n.pose={crouch:.42,lean:.35,look:.2,aR:-.4,aRz:.5,aRf:-1.1,gx:.2,aL:-.3,aLz:-.2,aLf:-.6,lL:-.9,lR:.3}})}));
 K.at(.7,()=>{if(me.o!==o0)return;K.aura(me,1.8,1.0,VIO,0xd8c8ff)});return 0};
// Shadow Extraction (the card: black shadow peeling up off a fallen monster's body, lines of blue light in it): he
// holds his hand out over the enemy's shadow on the ground; a black copy of the enemy tears itself up out of it, smoke
// pouring off, blue eyes opening - and the new shadow steps to his side, bows, and sinks into his own shadow
MV.extraction=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=sideOf(K,me);me.flags.hold=K.now()+2.5;eyesFor(K,me,o0,2.3);
 swing(K,me,[[0,J0],[.3,{aR:-1.25,aRz:.1,aRf:-.25,look:.25,lean:.15,crouch:.1}],[1.3,{aR:-1.4,aRz:.1,aRf:-.3,look:.15}],[1.6,{aR:-.9,aRz:.4,aRf:-.4,look:0,lean:0,crouch:0}],[2.3,J0]],{hold:.05,rate:22});
 const at=me.pos.clone().lerp(foe.pos,.5),side=me.pos.clone().addScaledVector(sd,1.0).addScaledVector(f,.3);let gh=null;
 K.at(.3,()=>pool(K,at,.85,1.2,0x5a7aff));
 K.at(.45,()=>{if(me.o!==o0)return;foe.o.updateMatrixWorld(true);gh=ghostMesh(K,foe.o,.92,0);const C=gh.geometry.attributes.color;for(let i=0;i<C.count;i++){const v=.05+Math.random()*.05;C.setXYZ(i,v,v,v*1.5)}C.needsUpdate=true;
  const ey=glowBox(K,.3,.05,.06,BLU2,0,(foe.h||1.8)*.9/(gh.scale.y||1),.18);gh.add(ey);ey.visible=false;gh.position.copy(at).setY(-(foe.h||1.8));gh.rotation.y=Math.atan2(f.x,f.z)+Math.PI;
  K.add(gh,(e)=>{const t=e.t;if(t<.7){gh.position.y=-(foe.h||1.8)*(1-ease(t/.7))}else if(t<1.2){ey.visible=true;const k=(t-.7)/.5;gh.position.copy(at.clone().lerp(side,ease(k)));gh.rotation.y=Math.atan2(f.x,f.z)}
   else{const k=clamp01((t-1.3)/.5);gh.position.copy(side);gh.position.y=-(foe.h||1.8)*k*k}
   if(Math.random()<.6){const s=fxBox(K,.08,.18,.08,Math.random()<.5?0x241a3a:0x4a4a9a,.7);s.position.copy(gh.position).add(K.V((Math.random()-.5)*.8,Math.max(.05,gh.position.y+(foe.h||1.8)*Math.random()),(Math.random()-.5)*.8));K.add(s,(e2,dt)=>{s.position.y+=dt;s.material.opacity=.7*(1-e2.t/.5);return e2.t<.5})}return t<1.85});
  K.at(1.25,()=>pool(K,side,.75,.9,0x5a7aff))});return 0};
// Shadow Exchange (the card: rows of shadow soldiers standing on a dark grid, Jinwoo among them): his soldiers rise
// across the field; he sinks into his own shadow and comes up out of the farthest soldier's in the same instant, the
// soldier standing where he was - then trades back, and his shadows move faster for it
MV.shadow_exchange=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=sideOf(K,me),home=me.pos.clone();me.flags.hold=K.now()+2.5;const far=me.pos.clone().add(K.V(1.8,0,0)).addScaledVector(f,1.3);
 const S=[[1.2,-.4],[2.4,.4],[.9,.9]];const ns=S.map(([x,z],i)=>{const p=me.pos.clone().add(K.V(x,0,0)).addScaledVector(f,z);return [p,shadowAt(K,'ssoldier',p,p.clone().addScaledVector(f,1),2.4,.55)]});
 const swap=shadowAt(K,'ssoldier',far,far.clone().addScaledVector(f,1),2.4,.55);
 const melt=(t0,from,to)=>{K.at(t0,()=>{if(me.o!==o0)return;pool(K,from,.6,.7);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const t=e.t;if(t<.22){me.pos.copy(from);me.pos.y=-1.9*ease(t/.22)}else{const k=clamp01((t-.22)/.22);me.pos.copy(to);me.pos.y=-1.9*(1-ease(k))}me.o.position.y=me.pos.y;me.vel.set(0,0,0);return t<.44})})};
 K.at(.55,()=>{if(swap.o.parent){swap.o.position.copy(home);swap.o.position.y=-1.9;K.at(.2,()=>{if(swap.o.parent)rise(K,swap,.3)})}});melt(.5,home,far);K.at(.72,()=>pool(K,far,.6,.5));
 K.at(1.05,()=>{if(me.o!==o0)return;K.aura(me,.7,.9,BLU,0xffffff);for(const [,n] of ns)if(n.o.parent){streaks(K,n.o.position.clone().add(K.V(0,1,0)),f,3,BLU2,.8)}});
 K.at(1.45,()=>{if(swap.o.parent){swap.o.position.copy(far);swap.o.position.y=-1.9;K.at(.2,()=>{if(swap.o.parent)rise(K,swap,.3)})}});melt(1.4,far,home);K.at(1.62,()=>pool(K,home,.6,.5));return 0};

// ---------- the shadows' moves ----------
// Igris (the card: the black helm, white-blue light seething from the visor): a pool opens beside the enemy, the
// knight rises out of it with the red plume streaming, takes his sword in both hands high over his shoulder and cuts
// down diagonally through the enemy with full follow-through; he straightens, salutes, and sinks away
MV.shadow_igris=(K,me,foe)=>{const f=fwd(K,me),sd=sideOf(K,me),p=foe.pos.clone().addScaledVector(f,-1.25-S3.far(K)).addScaledVector(sd,.55);const n=shadowAt(K,'sigris',p,foe.pos,2.1,.75);n.full=true;n.rate=26;
 // a knight's two-handed cut: the longsword raised to the high guard over the right shoulder (vom Tag), a step, and a
 // heavy diagonal down through the enemy (Zornhau), the follow-through ending low at the left, then back to the plough guard
 K.at(.5,()=>{face(n,foe.pos);S3.sword.cut(K,n,[[0,{h:[.12,-.05,.55],d:[0,.25,1],two:1}],[.15,{h:[.32,.62,.2],d:[.25,.7,-.65],two:1,crouch:.15,twist:.6,lean:-.05,lL:-.35,lR:.25,ease:'io'}],[.32,{h:[.33,.63,.18],d:[.25,.68,-.68],two:1}],[.42,{h:[.25,.5,.4],d:[.25,1,.15],two:1,ease:'in'}],[.47,{h:[-.05,.05,.95],d:[-.5,-.35,.8],two:1,crouch:.3,twist:-.55,lean:.4,lL:-.5,lR:.35,ease:'snap'}],[.56,{h:[-.4,-.3,.45],d:[-.6,-.65,.3],two:1,ease:'out'}],[.85,{h:[-.35,-.28,.45],d:[-.55,-.6,.4],two:1}],[1.0,{h:[.2,-.25,.35],d:[.1,-.3,.95],two:1,crouch:0,twist:0,lean:0,lL:0,lR:0}]],{friend:true,blend:.1,release:false})});
 
 K.at(.97,()=>{K.impact(.1,2.2);const c=K.chest(foe).addScaledVector(f,-.15);slash(K,c,f,-1.0,0x9ad8ff,2.2,.4,.09);for(let i=0;i<6;i++)spray(K,c,i%2?0xd8e8ff:0xc81a28,1);K.knock(foe,1.4,.4)});
 return .97};
// Iron (the card: the huge black helm, eyes glowing): the brute rises right in front of Jinwoo, slams his tower
// shield down into the floor facing the enemy and bellows; a wall of blue force spreads from the shield over Jinwoo
MV.shadow_iron=(K,me,foe)=>{const f=fwd(K,me),p=me.pos.clone().addScaledVector(f,1.0).add(K.V(.15,0,0));const n=shadowAt(K,'siron',p,foe.pos,2.4,.9);n.full=true;n.rate=18;const b=n.b;
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;b.shield.rotation.x=-(b.aL.rotation.x+b.aLf.rotation.x);b.shield.rotation.z=-b.aL.rotation.z;return true});
 K.at(.5,()=>{n.pose={crouch:.1,aL:-1.2,aLz:.2,aLf:-.3,aR:-2.4,aRz:-.3,aRf:-.6,lean:-.15,look:-.1}});
 K.at(.75,()=>{n.pose={crouch:.38,aL:-.55,aLz:.25,aLf:-.55,aR:-.5,aRz:.4,aRf:-1.2,lean:.25,look:.1,lL:-.5,lR:.35}});
 K.at(.85,()=>{K.impact(.08,1.8);K.dust(p.clone().addScaledVector(f,.4),8,.28,0x6a6a72,1);K.flatRing(p.clone().setY(.06),BLU2,1.2,.35,.6);
  const w=glowBox(K,2.0,1.9,.05,BLU,0,0,0,.32);w.position.copy(p).addScaledVector(f,.35).setY(.95);w.lookAt(w.position.clone().addScaledVector(f,1));K.add(w,(e)=>{const k=e.t<.2?e.t/.2:1;w.scale.set(k,k,1);w.material.opacity=.32*(e.t>1?Math.max(0,1-(e.t-1)/.4):1)+Math.sin(e.t*12)*.03;return e.t<1.4});
  K.aura(me,1.1,.9,BLU,0xffffff)});
 K.at(1.6,()=>{n.pose={crouch:0,aL:-.3,aLz:0,aLf:-.4,aR:0,aRz:0,aRf:0,lean:0,look:0}});return 0};
// Tank (the card: the bear of shadow rearing up, roaring, violet fire licking off its fur): it hauls itself up out of a
// wide pool, rears and roars, then charges across the field and smashes the enemy down with one paw; frost-violet
// chains of force cling to the enemy, slowing it, and the bear lopes back into the dark
MV.shadow_tank=(K,me,foe)=>{const f=fwd(K,me),p=FR(K,me,1.5,.2),hit=spotBy(K,me,foe,1.25,.25);const n=shadowAt(K,'stank',p,foe.pos,2.6,1.3,0x9a6aff);const b=n.b;
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;const t=e.t;let rear=0,jaw=0,hd=0;if(t>.55&&t<1.1){const k=Math.sin(clamp01((t-.55)/.55)*Math.PI);rear=-.55*k;jaw=.7*k;hd=-.35*k}
  if(t>1.1&&t<1.5){const k=clamp01((t-1.1)/.3);n.o.position.lerpVectors(p,hit,ease(k));n.o.position.y=0;b.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*18+(i%2?Math.PI:0)+(i>1?1:0))*.7)}
  if(t>1.4&&t<1.7){const k=Math.sin(clamp01((t-1.4)/.3)*Math.PI);rear=-.4*k*(t<1.5?1:-.6);b.legs[0].rotation.x=-1.6*k;jaw=.4*k}
  if(t>1.7&&t<2.05){const k=clamp01((t-1.7)/.3);n.o.position.lerpVectors(hit,p,ease(k));n.o.position.y=0;n.o.rotation.y=Math.atan2(p.x-hit.x,p.z-hit.z);b.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*18+(i%2?Math.PI:0)+(i>1?1:0))*.7)}
  if(t>=2.05&&t<2.1){b.legs.forEach(l=>l.rotation.x=0);face(n,foe.pos)}
  b.body.rotation.x=rear;b.jaw.rotation.x=jaw;b.head.rotation.x=hd;
  return t<2.6});
 K.at(.7,()=>{if(n.o.parent){K.ring(n.o.position.clone().add(K.V(0,1.4,0)).addScaledVector(f,.8),0xc8a8ff,1.1,.3,.5);K.impact(.03,1.2)}});
 K.at(1.55,()=>{K.impact(.12,2.6);K.knock(foe,1.2,.2);K.dust(foe.pos,10,.3,0x6a6a72,1.2);for(let i=0;i<3;i++)K.at(i*.1,()=>K.flatRing(foe.pos.clone().setY(.06),0x9ab8ff,.7+i*.3,.4,.6));K.pose(foe,{crouch:.25,lean:.15},.9)});return 1.55};
// Tusk (the card: the high orc shaman in a blaze of fire): the hunched orc rises leaning on his staff, lifts it high
// and the stone on top kindles; a fireball swells over him, he hurls it, and it bursts over the enemy leaving it
// standing in fire
MV.shadow_tusk=(K,me,foe)=>{const f=fwd(K,me),p=FR(K,me,2.3,.3);const n=shadowAt(K,'stusk',p,foe.pos,2.4,.8);n.full=true;n.rate=14;n.rest=TUSK_REST;let ball=null;
 n.pose={...TUSK_REST};const top=()=>{n.o.updateMatrixWorld(true);return n.b.grip.localToWorld(K.V(0,0,1.67))};
 K.at(.45,()=>{n.pose={aR:-2.45,aRz:-.15,aRf:-.35,gx:1.2,aL:-.7,aLz:.35,aLf:-1.0,lean:-.12,look:-.25,crouch:.05}});
 K.at(.6,()=>{if(!n.o.parent)return;ball=kiBall(K,.16,0xff7a1a,0xfff0a0);ball.position.copy(top());K.add(ball,(e)=>{if(!n.o.parent)return false;if(e.t<.65){ball.position.copy(top()).add(K.V(0,.15+e.t*.35,0));ball.scale.setScalar(1+e.t*3.5+Math.sin(e.t*25)*.15);
   if(Math.random()<.8){const s=fxBox(K,.08,.18,.08,Math.random()<.5?0xffb040:0xff5a1a,.9);s.position.copy(ball.position).add(K.V((Math.random()-.5)*.8,(Math.random()-.5)*.8,(Math.random()-.5)*.8));K.add(s,(e2,dt)=>{s.position.y+=dt;s.material.opacity=.9*(1-e2.t/.3);return e2.t<.3})}return true}return false})});
 K.lamp(0xff8a3a,(e)=>e.t<2.0&&n.o.parent&&[top(),e.t<.6?0:e.t<1.3?.45:Math.max(0,.45-(e.t-1.3))],.45);
 K.at(1.18,()=>{n.pose={aR:-1.45,aRz:-.05,aRf:-.1,gx:.75,aL:-.3,aLz:.35,aLf:-.6,lean:.35,look:.1,crouch:.12,lL:-.35,lR:.25}});K.at(1.75,()=>{n.pose={...TUSK_REST}});
 K.at(1.28,()=>{if(!n.o.parent)return;const a=top().add(K.V(0,.4,0)),c=K.chest(foe);const fb=kiBall(K,.16,0xff7a1a,0xfff0a0);fb.scale.setScalar(3.2);fb.position.copy(a);
  K.add(fb,(e)=>{const k=clamp01(e.t/.3);fb.position.lerpVectors(a,c,k);fb.position.y+=Math.sin(k*Math.PI)*.8;if(Math.random()<.9){const s=fxBox(K,.12,.12,.12,Math.random()<.5?0xffa030:0x8a2a10,.8);s.position.copy(fb.position);K.add(s,(e2)=>{s.scale.setScalar(1+e2.t*3);s.material.opacity=.8*(1-e2.t/.4);return e2.t<.4})}
   if(k>=1){K.impact(.12,2.4);K.knock(foe,1.0,.4);K.ring(c,0xffb040,1.4,.3,.6);burnAt(K,foe.pos.clone(),1.0,1.2);for(let i=0;i<8;i++)spray(K,c,i%2?0xffd070:0xff5a1a,1.2);return false}return true})});return 1.58};
// Beru (the card: the Ant King, wings spread in a V, blue light running through him): he bursts out of the shadow,
// wings flaring, streaks at the enemy and tears into it - three savage claw slashes, venom spraying - then darts back
// into the dark
MV.beru=(K,me,foe)=>{const f=fwd(K,me),p=FR(K,me,1.3,.3),hit=spotBy(K,me,foe,.85,.2);const n=shadowAt(K,'beru',p,foe.pos,2.6,.75,0x6a8aff);n.full=true;n.rate=20;const b=n.b;
 const sm=x=>x*x*(3-2*x),arc=(a,c,k,h)=>{const q=a.clone().lerp(c,sm(k));q.y=Math.sin(k*Math.PI)*h;return q};let wb=0;
 // wings: folded down at rest, spread before take-off, a fast shimmer in flight that eases off as he lands
 K.add(K.group(),(e,dt0)=>{if(!n.o.parent)return false;const t=e.t,dt=dt0||.016;const fly=(t>.62&&t<1.05)||(t>1.62&&t<2.08);const spread=t<.4?0:t<.62?sm((t-.4)/.22):t<2.15?1:1-sm(clamp01((t-2.15)/.25));
  wb+=dt*(fly?42:14);const amp=fly?.32:.08*spread;b.wings.forEach((w,i)=>{w.rotation.y=w.userData.ry*(.4+.6*spread)+Math.sin(wb+i*.6)*amp;w.rotation.z=w.userData.rz*(.55+.45*spread)});
  if(t>.62&&t<1.05){const k=(t-.62)/.43;n.o.position.copy(arc(p,hit,k,.75))}
  if(t>1.62&&t<2.08){const k=(t-1.62)/.46;n.o.position.copy(arc(hit,p,k,.6));const yaw=Math.atan2(p.x-hit.x,p.z-hit.z),y0=Math.atan2(hit.x-p.x,hit.z-p.z);n.o.rotation.y=y0+(((yaw-y0+Math.PI*3)%(Math.PI*2))-Math.PI)*sm(Math.min(1,k*2.5))}
  if(t>=2.08&&t<2.3){const yaw=Math.atan2(foe.pos.x-n.o.position.x,foe.pos.z-n.o.position.z);let d=((yaw-n.o.rotation.y+Math.PI*3)%(Math.PI*2))-Math.PI;n.o.rotation.y+=d*Math.min(1,dt*10)}return t<2.6});
 // anticipation: he sinks into a crouch, claws drawn back; then the leap
 K.at(.42,()=>{n.pose={crouch:.32,lean:.4,aR:-.7,aRz:.55,aRf:-1.6,aL:-.7,aLz:-.55,aLf:-1.6,lL:-.5,lR:.35,look:.1}});
 K.at(.66,()=>{n.pose={crouch:.05,lean:.3,aR:-1.3,aRz:.4,aRf:-1.2,aL:-1.3,aLz:-.4,aLf:-1.2,lL:-.9,lR:-.4}});
 K.at(1.0,()=>{n.pose={crouch:.22,lean:.3,aR:-1.1,aRz:.5,aRf:-1.4,aL:-1.1,aLz:-.5,aLf:-1.4,lL:-.4,lR:.3}});
 const C=[[1.14,{aR:-2.6,aRz:.4,aRf:-.4,aL:-.9,aLz:-.3,aLf:-1.3,twist:.35,lean:.15},{aR:-.6,aRz:-.7,aRf:-.15,twist:-.35,lean:.45},-.9],[1.32,{aL:-2.6,aLz:-.4,aLf:-.4,aR:-.9,aRz:.3,aRf:-1.3,twist:-.35},{aL:-.6,aLz:.7,aLf:-.15,twist:.35,lean:.45},.9],[1.52,{aR:-2.7,aRz:.2,aRf:-.4,aL:-2.7,aLz:-.2,aLf:-.4,twist:0,lean:-.08},{aR:-.5,aRz:-.3,aRf:-.15,aL:-.5,aLz:.3,aLf:-.15,lean:.55},1.57]];
 for(const [t,up,dn,an] of C){K.at(t-.12,()=>{n.pose={crouch:.2,lL:-.4,lR:.3,...up}});K.at(t,()=>{n.pose={crouch:.3,lL:-.45,lR:.35,...dn};K.impact(.06,1.6);const c=K.chest(foe).addScaledVector(f,-.15);for(let i=0;i<3;i++)slash(K,c.clone().add(K.V(0,(i-1)*.1,0)),f,an+(i-1)*.08,0x8ab8ff,1.3,.3,.05);
  for(let i=0;i<5;i++){const d=fxBox(K,.05,.07,.05,i%2?0xa86aff:0x6a3ab8,.95);d.position.copy(c);const v=K.V((Math.random()-.5)*2,1+Math.random(),(Math.random()-.5)*2);K.add(d,(e,dt)=>{v.y-=9.8*dt;d.position.addScaledVector(v,dt);return e.t<.7&&d.position.y>.03})}K.knock(foe,t>1.5?1.2:.25,.2)})}
 K.at(1.64,()=>{n.pose={crouch:.05,lean:.1,aR:-.9,aRz:.4,aRf:-1.2,aL:-.9,aLz:-.4,aLf:-1.2,lL:-.8,lR:-.5}});K.at(2.06,()=>{n.pose={crouch:.25,lean:.15,aR:-.4,aRz:.3,aRf:-1.0,aL:-.4,aLz:-.3,aLf:-1.0,lL:-.3,lR:.2}});K.at(2.25,()=>{n.pose={...REST}});return 1.14};
// Kaisel (the card: the wyvern, wings spread wide against a burning sky): the wyvern glides down out of the sky, flaring
// its wings to slow into a hover beside Jinwoo; he leaps onto its neck and it beats away low over the battlefield in a
// wide banking circle, then slows and drops him back at his spot before climbing away - and every one of his shadows is
// quicker for it. The flight follows one smooth curve at a smoothly changing speed, the body banks into the turns
MV.kaisel=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone(),T=K.T;me.flags.hold=K.now()+3.4;const n=spawn(K,'kaisel',home.clone().add(K.V(-7,6,0)).addScaledVector(f,-3),1);if(S3.standUser)S3.standUser.set(n.o,me);const b=n.b;
 const mid=home.clone().lerp(foe.pos,.5),R=Math.max(2.4,home.distanceTo(foe.pos)*.5+.9)+Math.max(0,(foe.h||1.8)-2)*1.6,a0=Math.atan2(home.x-mid.x,home.z-mid.z),dir=K.toward(me)>0?1:-1;
 const ring=k=>{const a=a0+(.35+k*1.3)*Math.PI*dir;return mid.clone().add(K.V(Math.sin(a)*R,.5+Math.sin(k*Math.PI)*1.2,Math.cos(a)*R))};
 const hov=home.clone().add(K.V(-1.15,.1,0)).addScaledVector(f,-.1);
 const pts=[home.clone().add(K.V(-7,6,0)).addScaledVector(f,-3),home.clone().add(K.V(-2.8,2.0,0)).addScaledVector(f,-1.3),hov.clone().addScaledVector(f,-.2),hov.clone().addScaledVector(f,.15),ring(.15),ring(.4),ring(.65),ring(.9),hov.clone().addScaledVector(f,-.1).add(K.V(0,.1,0)),hov.clone().add(K.V(0,.2,0)).addScaledVector(f,.25),home.clone().add(K.V(-8,7,0)).addScaledVector(f,3)];
 const knots=[0,.5,.88,1.15,1.45,1.78,2.1,2.38,2.64,3.02,3.6],curve=new T.CatmullRomCurve3(pts,false,'centripetal');
 // time -> curve position: piecewise linear through the knots, then smoothed twice so speed never jumps
 const L=curve.getLengths(400),tot=L[L.length-1],uOf=i=>{let best=0,bd=1e9;for(let j=0;j<=400;j++){const q=curve.getPointAt(j/400),d=q.distanceToSquared(pts[i]);if(d<bd){bd=d;best=j/400}}return best};const ku=pts.map((_,i)=>i===0?0:i===pts.length-1?1:uOf(i));
 const N=Math.ceil(3.6*60),U=new Float32Array(N+1);for(let i=0;i<=N;i++){const t=i/60;let j=0;while(j<knots.length-2&&t>knots[j+1])j++;U[i]=ku[j]+(ku[j+1]-ku[j])*clamp01((t-knots[j])/(knots[j+1]-knots[j]))}
 for(let pass=0;pass<2;pass++){const C=U.slice();for(let i=0;i<=N;i++){let s=0,c=0;for(let j=-9;j<=9;j++){const q=i+j;if(q>=0&&q<=N){s+=C[q];c++}}U[i]=s/c}}
 const uAt=t=>{const x=Math.min(N,Math.max(0,t*60)),i=Math.floor(x),fr=x-i;return U[i]+(U[Math.min(N,i+1)]-U[i])*fr};
 let yaw=Math.atan2(f.x,f.z),roll=0,pitch=0,ph=0;const seat=()=>{n.o.updateMatrixWorld(true);return b.neck[0].localToWorld(K.V(0,.18,.05))};let rideFrom=null;
 K.add(K.group(),(e,dt0)=>{if(!n.o.parent)return false;const t=e.t,dt=dt0||.016;const u=uAt(t),p=curve.getPointAt(Math.min(1,u)),tg=curve.getTangentAt(Math.min(.999,Math.max(.001,u)));n.o.position.copy(p);
  const sp=(uAt(t+.05)-uAt(t))*tot/.05,ty=Math.atan2(tg.x,tg.z);let dy=((ty-yaw+Math.PI*3)%(Math.PI*2))-Math.PI;if(sp<1.2&&t>.7&&t<3.0){const fy=Math.atan2(f.x,f.z);dy=((fy-yaw+Math.PI*3)%(Math.PI*2))-Math.PI}
  const turn=dy*Math.min(1,dt*4);yaw+=turn;n.o.rotation.y=yaw;roll+=((Math.max(-.55,Math.min(.55,-turn/dt*.22)))-roll)*Math.min(1,dt*4);b.body.rotation.z=roll;pitch+=((-tg.y*.5)-pitch)*Math.min(1,dt*4);b.body.rotation.x=pitch;
  const amp=sp<2?.6:sp>5&&Math.abs(tg.y)<.2?.22:.42,fq=sp<2?9:6.5;ph+=dt*fq;b.wL.rotation.z=Math.sin(ph)*amp+.1;b.wR.rotation.z=-Math.sin(ph)*amp-.1;b.neck.forEach((q,i)=>q.rotation.y=Math.sin(t*2.2+i*.7)*.06);
  // the rider: a leap up onto the neck, riding there, a hop back down at the end
  n.o.userData.mount=t>1.12&&t<2.7?me.o:null;
  if(me.o===o0){if(t>.92&&t<1.18){if(!rideFrom)rideFrom=me.pos.clone();const k=(t-.92)/.26,q=seat();me.pos.lerpVectors(rideFrom,q,k*k*(3-2*k));me.pos.y=lerp(rideFrom.y,q.y-.34,k)+Math.sin(k*Math.PI)*.85;me.o.position.copy(me.pos);me.vel.set(0,0,0)}
   else if(t>=1.18&&t<2.7){const q=seat();me.pos.copy(q);me.pos.y-=.34;me.o.position.copy(me.pos);me.vel.set(0,0,0);me.o.rotation.y=yaw}}
  if(t>1.3&&t<2.6&&sp>3&&Math.random()<.5)streaks(K,me.pos.clone().add(K.V(0,1,0)),tg.clone().negate(),1,0xdce8ff,1.2);if(t>3.6){n.o.parent.remove(n.o);return false}return true});
 K.pose(me,{crouch:.35,lean:.25,aR:-.6,aRz:.3,aRf:-.8,aL:-.6,aLz:-.3,aLf:-.8,lL:-.9,lR:-.9},2.9);K.at(1.05,()=>{if(me.o!==o0)return;const sg=Math.sign(me.b.lL.position.x)||-1;K.pose(me,{crouch:0,lean:.12,aR:-.35,aRz:.42,aRf:-.6,aL:-.35,aLz:-.42,aLf:-.6,lL:-.75,lLz:sg*.95,lR:-.75,lRz:-sg*.95,lLk:.9,lRk:.9},1.8)});/* TOUCH-1225: astride the neck, a leg down each side */K.at(.9,()=>K.dust(home,4,.2,0x6a6a72,.6));
 K.at(1.95,()=>{K.dust(foe.pos,6,.3,0x6a6a72,1.2);K.knock(foe,.2,0)});K.at(2.7,()=>{if(me.o!==o0)return;me.o.rotation.y=Math.atan2(f.x,f.z);const a=me.pos.clone();a.y+=.34;K.add(K.group(),(e)=>{if(me.o!==o0||me.flags.gone)return false;const k=clamp01(e.t/.42);me.pos.lerpVectors(a,home,k);me.pos.y=lerp(a.y,0,k*k)+Math.sin(k*Math.PI)*.7;me.o.position.copy(me.pos);me.vel.set(0,0,0);if(k>=1)K.dust(home,4,.2,0x6a6a72,.6);return k<1});/* off the neck, up and over, from where he sat (a plain hop starts on the ground) */K.aura(me,.8,.9,BLU,0xffffff)});return 0};
// Bellion (the card: the Grand Marshal, towering, violet light pouring off his armour): the biggest pool yet opens and
// the Grand Marshal rises out of it; he lifts his sword and the blade comes apart - a long chain of violet-edged
// segments that lashes out across the field like a whip, coils through the enemy, and snaps back together
MV.bellion=(K,me,foe)=>{const f=fwd(K,me),p=FR(K,me,1.7,-.4);const n=shadowAt(K,'bellion',p,foe.pos,2.8,1.25,VIO);n.full=true;n.rate=20;const b=n.b,D=Math.max(2,p.distanceTo(foe.pos)-.4),seg=(D/1.5-.4)/9;
 K.at(.55,()=>{n.pose={aR:-2.8,aRz:-.3,aRf:-.4,gx:-.3,aL:-.4,aLz:.3,aLf:-.5,lean:-.1,look:-.1}});
 K.at(.95,()=>{face(n,foe.pos);n.pose={aR:-1.5,aRz:-.1,aRf:0,gx:0,aL:-.3,aLz:.3,aLf:-.4,lean:.25,twist:-.2,crouch:.15}});
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;const t=e.t;let ext=0;if(t>.9&&t<1.15)ext=ease((t-.9)/.25);else if(t>=1.15&&t<1.55)ext=1;else if(t>=1.55&&t<1.85)ext=1-ease((t-1.55)/.3);
  b.segs.forEach((s,i)=>{s.position.y=i?-(.13+seg*ext):-.12;const q=1+(seg*ext)/.12;for(const c of s.children.slice(0,2)){c.scale.y=q;c.position.y=-.065*q};s.rotation.x=ext*Math.sin(t*16-i*.7)*.22*(t<1.15?1.6:1);s.rotation.z=ext*Math.cos(t*13-i*.6)*.12});return t<2.8});
 for(const [t,an] of [[1.15,-.4],[1.35,.6]])K.at(t,()=>{K.impact(.1,2.2);const c=K.chest(foe).addScaledVector(f,-.15);slash(K,c,f,an,0xb88aff,2.0,.4,.09);K.ring(c,0xd0b8ff,.9,.25,.6);for(let i=0;i<5;i++)spray(K,c,i%2?0xc81a28:0xe0d0ff,1);K.knock(foe,t>1.3?1.8:.4,.3)});
 K.lamp(VIO,(e)=>e.t<2.6&&n.o.parent&&[n.o.position.clone().add(K.V(0,2,0)),e.t<.4?0:.3],.3);K.at(1.95,()=>{n.pose={aR:-.4,aRz:0,aRf:-.3,gx:-.5,aL:-.2,aLz:0,aLf:-.2,lean:0,twist:0,crouch:0}});return 1.15};

// a win: eyes blazing, hands in his coat pockets; his soldiers rise behind him and kneel
S3.wins=S3.wins||{};S3.wins.jinwoo=(K,me)=>{eyes(me,true);setDag(K,me,null,null);K.pose(me,{aR:.15,aRz:.18,aRf:-.55,aL:.15,aLz:-.18,aLf:-.55,look:.08,lean:-.03});const f=fwd(K,me),sd=sideOf(K,me);
 [[-1.1,-.5],[-2.0,.2],[-1.6,-1.3]].forEach(([x,z],i)=>K.at(.3+i*.2,()=>{const p=me.pos.clone().add(K.V(x,0,0)).addScaledVector(f,z);pool(K,p,.6,1.4);const n=spawn(K,i===2?'sigris':'ssoldier',p,1);n.o.rotation.y=Math.atan2(me.pos.x-p.x,me.pos.z-p.z);n.full=true;n.rate=10;rise(K,n);
  K.at(.7,()=>{n.pose={crouch:.42,lean:.35,look:.2,aR:-.4,aRz:.1,aRf:-1.1,gx:-.2,aL:-.3,aLz:-.2,aLf:-.6,lL:-.9,lR:.3}})}))};
Object.assign(S3.meta,{dagger_rush:{d:.5,len:1.4},kasaka_fang:{d:.55,len:1.3},knight_killer:{k:'big',d:1.2,len:2.0},demon_king_daggers:{d:.78,len:1.6},mutilation:{d:.55,len:1.5},kamish:{k:'big',d:.9,len:1.8},
 stealth:{d:0,len:1.6,k:'quick'},rulers_authority:{k:'big',d:1.2,len:1.9},dragons_fear:{d:.5,len:1.6},jinwoo_system:{d:0,len:2.0},daily_quest:{d:0,len:2.6},arise:{k:'big',d:0,len:2.9},extraction:{d:0,len:2.4},shadow_exchange:{d:0,len:2.4},
 shadow_igris:{d:.97,len:2.1},shadow_iron:{d:0,len:2.4},shadow_tank:{k:'big',d:1.55,len:2.6},shadow_tusk:{k:'big',d:1.58,len:2.4},beru:{d:1.14,len:2.6},kaisel:{d:0,len:3.4},bellion:{k:'big',d:1.15,len:2.8}});
S3.jw={jwBuild,igrisBuild,igIdle,shadowBody,longsword,pool,rise,sink,shadowAt,tongueG,burnAt,slash,glowBox,seam,sysWin,openWin,eyes,setDag};
})();
