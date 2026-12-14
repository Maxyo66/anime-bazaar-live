// Maomao on the pixel stage (The Apothecary Diaries): the apothecary of the rear palace, the friends who fight beside
// her, and one staged move per card, each checked against its card's anime frame.
// Look (anime): small and slight; dark green hair with a straight fringe, two long locks falling in front of the
// shoulders and the rest tied up at the back of the head with a small blue ribbon; blue-grey eyes, freckles across the
// nose; a pale green cross-collared top with wide sleeves over a darker green-grey skirt; her left forearm wrapped in
// bandages from the poisons she tests on it. She is no fighter: everything she does is medicine and poison - powders,
// brews, tastings, skewers - and the people of the palace who step in for her. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.fr||!S3.dk||!S3.lev||!S3.jw||!S3.ovl)return;const F=S3.figs,MV=S3.moves;
const {clamp01,ease,kiBall}=S3.fx;const {swing,spray,spawn,bye,face,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;
const {windCone,streaks,punchKeys,REST}=S3.dk;const {FR,enter}=S3.lev;const {after,moveTo,sparkle,healGlow,person,cap,puff}=S3.sai;const {glowBox,burnAt}=S3.jw;const {mist,clutch,camYaw}=S3.ovl;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const SK=0xf6e2d2,HA=0x2a4440,HA2=0x355450,TOP=0x9ccc98,TOP2=0xc8e8c0,SKT=0x4e7468,SASH=0x2e4a44,BAND=0xf0eee6,RIB=0x5a8ad8,WHITE=0xffffff,
 PSN=0x9a4ac8,PSN2=0xc88aff,GRN=0x7ad87a,WOOD=0x8a5a32,WOOD2=0x6a4226;

// ---------- shared body parts ----------
// a cross-collared robe over the person base: collar band crossing left over right, wide bell sleeves hanging under the
// forearms, a sash, and a flared skirt (the trousers take the skirt colour so the legs read as its folds)
function hanfu(K,b,o){b.body.add(K.box(o.bw||.37,.5,o.bd||.23,o.top,0,.31,0),K.box(.38,.08,.24,o.sash,0,.12,0));
 const c1=K.box(.07,.36,.02,o.collar,-.05,.42,.118);c1.rotation.z=-.5;const c2=K.box(.07,.3,.02,o.collar,.06,.45,.12);c2.rotation.z=.5;b.body.add(c1,c2);
 const sk=K.group();sk.position.y=.08;b.body.add(sk);sk.add(K.box(.42,.36,.28,o.skirt,0,-.18,0),K.box(.46,.04,.31,o.skirt2||o.skirt,0,-.34,0));b.skirt=sk;
 for(const f of [b.aLf,b.aRf]){const s=K.box(.18,.26,.22,o.sleeve,0,-.14,-.04);f.add(s);f.add(K.box(.185,.03,.225,o.collar,0,-.27,-.04))}}
// hand props are drawn life-size but shown 1.7x so they read at the stage's pixel size
const held=(K,me,p,arm='aR',off=K.V(0,0,0),t0=0,dur=1,turn=true)=>{const o0=me.o;p.visible=false;p.scale.multiplyScalar(1.7);off=off.clone().multiplyScalar(1.7);K.at(t0,()=>{p.visible=true;K.add(p,(e)=>{if(me.o!==o0||!me.b)return false;const h=K.hand(me,arm);p.position.copy(h).add(off);if(turn)p.rotation.y=me.o.rotation.y;return e.t<dur})})};
function vial(K,col){const g=K.group(K.box(.08,.12,.08,0xd8e8e8,0,0,0),K.box(.06,.09,.06,col,0,-.01,0),K.box(.035,.05,.035,0xd8e8e8,0,.08,0),K.box(.04,.03,.04,WOOD,0,.115,0));g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
function bowl(K,col){const g=K.group(K.cyl(.14,.09,.09,0xe8e4dc,0,0,0,10),K.cyl(.125,.125,.012,col,0,.04,0,10));g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
function cloud(K,p,col,n=7,r=.5,life=1.0){mist(K,p,n,col,r,life)}
const poisonOn=(K,foe,col=PSN)=>{const c=K.chest(foe);cloud(K,c,col,6,.45,.9);for(let i=0;i<6;i++)K.at(i*.1,()=>sparkle(K,c,i%2?col:PSN2,2,.4,.5));K.pose(foe,{lean:.25,look:.3,crouch:.1},.5)};
// thrown props fly big, a touch slower, with a bright fading trail so they read mid-air at stage size
function throwArc(K,o,from,to,dur,arc,onHit,spin=0,tc=0xfff4d8){o.scale.multiplyScalar(2.2);dur=Math.max(dur,.32);o.position.copy(from);K.add(o,(e)=>{if(e.t<dur){const tr=glowBox(K,.09,.09,.09,tc,0,0,0,.8);tr.position.copy(o.position);K.add(tr,(e2)=>{tr.material.opacity=.8*(1-e2.t/.22);tr.scale.setScalar(1-e2.t*2.5);return e2.t<.22})}const k=Math.min(1,e.t/dur);const p=from.clone().lerp(to,k);p.y+=Math.sin(k*Math.PI)*arc;const nx=from.clone().lerp(to,Math.min(1,k+.05));nx.y+=Math.sin(Math.min(1,k+.05)*Math.PI)*arc;o.position.copy(p);if(spin)o.rotation.x+=spin;else o.lookAt(nx);if(k>=1){onHit&&onHit();return false}return true})}
// a spot right beside the hero AS SEEN ON SCREEN: along the camera's right/left axis (same depth, so neither hides the
// other), on the side away from the enemy so the friend never stands between them
function beside(K,me,foe,d=1.0){const Y=(S3.view&&S3.view.yaw!=null)?S3.view.yaw:Math.PI/4;const r=K.V(Math.cos(Y),0,-Math.sin(Y));
 // square to the fight line (level with the hero, never behind), on the screen-right side, a step toward the enemy
 const f=foe?foe.pos.clone().sub(me.pos).setY(0):K.V(0,0,1);if(f.lengthSq()<.01)f.set(0,0,1);f.normalize();const s=K.V(f.z,0,-f.x);if(s.dot(r)<0)s.negate();return me.pos.clone().addScaledVector(s,d*1.2).addScaledVector(f,.15).setY(0)}
const leave=(K,n,me,t0,d=.7)=>{K.at(t0,()=>{if(!n.o.parent)return;n.pose={...REST};const a=n.o.position.clone().setY(0),b=a.clone().add(a.clone().sub(me.pos).setY(0).normalize().multiplyScalar(3.2));bye(K,n,a,b,0,d)})};

// ---------- Maomao ----------
function mmBuild(K){const {g,b}=person(K,{top:TOP,pants:SKT,sleeve:TOP,cuff:TOP2,hand:SK,skin:SK,shoe:0x3a2a22,hip:.72,legH:.68,neck:.6,eye:0x4a6a9a,eh:.045,brow:HA,mouth:0xb87070,mw:.05,bw:.34});
 hanfu(K,b,{top:TOP,sash:SASH,collar:TOP2,skirt:SKT,skirt2:0x3e6458,sleeve:TOP,bw:.34});
 // the bandaged left forearm, showing under the sleeve
 b.aLf.add(K.box(.125,.16,.135,BAND,0,-.24,0));for(let i=0;i<3;i++)b.aLf.add(K.box(.128,.012,.138,0xd8d4c8,0,-.18-i*.05,0));
 for(const sd of [-1,1])for(let i=0;i<3;i++)b.head.add(K.box(.012,.012,.012,0xb88a6a,sd*(.03+i*.02),.125+(i%2)*.012,.142));
 // hair: the crown, a blunt fringe, two long locks down the front, the back gathered up into a knot with a blue ribbon
 const H=K.group(cap(K,HA,1.03,.27));for(let i=0;i<9;i++){const x=-.13+i*.0325;H.add(strand(K,i%2?HA:HA2,[[x,.34,.1],[x*1.15,.28,.15],[x*1.18,.2,.152]],.035,.025))}
 for(const sd of [-1,1]){H.add(strand(K,HA,[[sd*.135,.28,.07],[sd*.155,.12,.09],[sd*.15,-.1,.1],[sd*.14,-.3,.09]],.045,.03));H.add(K.box(.04,.03,.04,RIB,sd*.15,-.06,.1))}
 for(let i=0;i<9;i++){const a=-1.6+i/8*3.2;H.add(strand(K,i%2?HA:HA2,[[Math.sin(a)*.15,.3,-Math.cos(a)*.1],[Math.sin(a)*.17,.15,-Math.cos(a)*.15],[Math.sin(a)*.12,.05,-Math.cos(a)*.15]],.05,.035))}
 H.add(K.ball(.085,HA,0,.36,-.15,1),K.box(.16,.045,.05,RIB,0,.4,-.12));const r1=K.box(.1,.09,.02,RIB,-.08,.44,-.1);r1.rotation.z=.5;const r2=K.box(.1,.09,.02,RIB,.08,.44,-.1);r2.rotation.z=-.5;H.add(r1,r2);
 b.hair=H;b.head.add(H);g.userData.b=b;return g}
F.maomao={height:1.55,build:mmBuild};
const mmHold=(K,me,d)=>{me.flags.hold=K.now()+d};

// Maomao's Medicine Chest (the card: chibi Maomao with the wooden chest on her back, bursting with excitement): she swings
// the chest down off her back, its drawers fly open, and she works through it: a vial of poison flung at the enemy
// (it bursts in a purple cloud), a remedy for herself, and two more vials tossed back into her kit, glowing
MV.medicine_chest=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);mmHold(K,me,2.8);const chest=K.group();const C=K.group();chest.add(C);C.add(K.box(.5,.6,.36,WOOD,0,.3,0),K.box(.52,.04,.38,WOOD2,0,.6,0));
 const dr=[];for(let i=0;i<3;i++)for(let j=0;j<2;j++){const d=K.group(K.box(.21,.15,.3,0xa86a3a,0,0,0),K.box(.05,.02,.02,0xd8b060,0,0,.155));d.position.set(-.12+j*.24,.12+i*.17,0);C.add(d);dr.push(d)}
 chest.traverse(m=>{if(m.isMesh)m.castShadow=false});const at=me.pos.clone().addScaledVector(f,.55).add(K.V(.35,0,0));chest.position.copy(at);chest.rotation.y=me.o.rotation.y;chest.scale.setScalar(.01);
 K.add(chest,(e)=>{if(me.o!==o0)return false;chest.scale.setScalar(Math.max(.01,e.t<.3?ease(e.t/.3):e.t>2.4?Math.max(.01,1-(e.t-2.4)/.3):1));dr.forEach((d,i)=>d.position.z=e.t>.4&&e.t<2.3?Math.min(.14,(e.t-.4-i*.04)*.8):Math.max(0,d.position.z-.02));return e.t<2.7});
 swing(K,me,[[0,REST],[.25,{aR:-.6,aRz:.3,aRf:-.8,aL:-.6,aLz:-.3,aLf:-.8,crouch:.25,lean:.3}],[.7,{aR:-1.2,aRz:.2,aRf:-.6,crouch:.15,lean:.25}],[.95,{aR:-2.4,aRz:.3,aRf:-.4,lean:-.1,crouch:0,twist:.3}],[1.1,{aR:-1.3,aRz:-.1,aRf:-.1,lean:.2,twist:-.3},'out'],
  [1.5,{aR:-.5,aRz:-.4,aRf:-2.0,aL:-.45,aLz:.4,aLf:-1.2,look:-.25,twist:0,lean:0}],[2.0,{aR:-.5,aRz:-.4,aRf:-2.1,look:-.3}],[2.2,{aR:-1.0,aRz:.2,aRf:-.6,crouch:.2,lean:.25}],[2.6,REST]],{hold:.05,rate:26});
 const v1=vial(K,PSN);held(K,me,v1,'aR',K.V(0,.05,0),.7,.4);K.at(1.1,()=>{if(me.o!==o0)return;v1.visible=false;const v=vial(K,PSN);throwArc(K,v,K.hand(me,'aR'),K.chest(foe),.35,.5,()=>{if(v.parent)v.parent.remove(v);K.impact(.08,1.6);for(let i=0;i<6;i++)spray(K,K.chest(foe),i%2?0xe8f4f4:PSN2,.5);poisonOn(K,foe)},.4)});
 const v2=vial(K,GRN);held(K,me,v2,'aR',K.V(0,.05,0),1.3,.75);K.at(1.6,()=>{if(me.o!==o0)return;healGlow(K,me,GRN,0,.7,.3);sparkle(K,K.head(me),GRN,4,.2,.5)});
 for(let i=0;i<2;i++)K.at(2.25+i*.08,()=>{if(me.o!==o0)return;sparkle(K,at.clone().add(K.V(0,.6,0)),i?PSN2:GRN,3,.2,.5)});return 1.45};

// Poison Tasting (the card: Maomao holding a morsel up on chopsticks, sniffing it): she lifts a cup, sniffs it, sips -
// a shiver runs through her and her face lights up in delight (it is poisoned, she says, and it is wonderful); she
// sets it down and the same poison seeps toward the enemy
MV.poison_tasting=(K,me,foe)=>{const o0=me.o;mmHold(K,me,1.9);const cup=K.group(K.cyl(.06,.045,.08,0xf4f0e8,0,0,0,8),K.cyl(.055,.055,.01,0xc8a060,0,.035,0,8));cup.traverse(m=>{if(m.isMesh)m.castShadow=false});
 swing(K,me,[[0,REST],[.3,{aR:-.5,aRz:-.5,aRf:-1.9,look:.15}],[.7,{aR:-.5,aRz:-.5,aRf:-1.95,look:.05}],[.95,{aR:-.5,aRz:-.45,aRf:-2.15,look:-.2}],[1.15,{aR:-.5,aRz:-.35,aRf:-1.1,look:.05,crouch:.06}],[1.7,REST]],{hold:.05,rate:24});
 held(K,me,cup,'aR',K.V(0,.03,0),.1,1.4);K.at(1.0,()=>{if(me.o!==o0)return;K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.o.position.x+=Math.sin(e.t*70)*.006;return e.t<.35});sparkle(K,K.head(me),PSN2,5,.25,.5);sparkle(K,K.head(me).add(K.V(0,.1,0)),0xffd0e0,3,.2,.5)});
 K.at(1.3,()=>{if(me.o!==o0)return;const a=K.hand(me,'aR'),b2=K.chest(foe);for(let i=0;i<6;i++){const s=fxBox(K,.11,.11,.11,i%2?PSN:PSN2,.95);K.add(s,(e)=>{const k=clamp01((e.t-i*.05)/.45);s.position.lerpVectors(a,b2,k);s.position.y+=Math.sin(k*Math.PI)*.4;return e.t<.45+i*.05})}});
 K.at(1.75,()=>poisonOn(K,foe));return 1.75};

// Poisoned Soup (the card: Maomao with a pufferfish beside her, blissfully numb): she sips puffer-fish soup from a bowl,
// her lips tingle (a twitch of numbness she clearly enjoys), and then she flings the rest of the bowl over the enemy;
// a puffer puffs up in the splash
MV.pufferfish=(K,me,foe)=>{const o0=me.o;mmHold(K,me,1.8);const bw=bowl(K,0xe8d8a8);
 swing(K,me,[[0,REST],[.3,{aR:-.5,aRz:-.45,aRf:-1.9,aL:-.45,aLz:.45,aLf:-1.75,look:-.1}],[.8,{aR:-.5,aRz:-.45,aRf:-2.05,aL:-.45,aLz:.45,aLf:-1.85,look:-.25}],[1.0,{aR:-1.0,aRz:.4,aRf:-.6,aL:-.3,twist:.4,look:0}],[1.15,{aR:-1.6,aRz:-.2,aRf:-.1,twist:-.35,lean:.2},'out'],[1.6,REST]],{hold:.05,rate:26});
 held(K,me,bw,'aR',K.V(0,.04,0),.15,1.0);K.at(.7,()=>{if(me.o!==o0)return;K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.o.position.x+=Math.sin(e.t*80)*.005;return e.t<.25});sparkle(K,K.head(me),0xc8d0ff,4,.2,.4)});
 K.at(1.15,()=>{if(me.o!==o0)return;const a=K.hand(me,'aR'),c=K.chest(foe);const tb=bowl(K,0xd8b860);throwArc(K,tb,a,c,.45,.7,()=>{if(tb.parent)tb.parent.remove(tb);K.impact(.06,1.3);for(let i=0;i<8;i++)spray(K,c,i%2?0xe8c870:0xf4ecd0,.6)},.35,0xf0d890);for(let i=0;i<12;i++){const s=fxBox(K,.11,.11,.11,i%2?0xe0b850:0xf4e4b0,.95);K.add(s,(e)=>{const k=clamp01((e.t-i*.025)/.45);s.position.lerpVectors(a,c.clone().add(K.V((i%3-1)*.15,(i%2)*.15,0)),k);s.position.y+=Math.sin(k*Math.PI)*.7;s.visible=k>0;return e.t<.45+i*.025})}
  const pf=K.group(K.box(.2,.16,.22,0xd8d0b0,0,0,0),K.box(.14,.12,.04,0xc8c0a0,0,0,-.13));for(let i=0;i<10;i++){const sp=K.cone(.02,.06,0x8a8270,0,0,0,4);const a=i/10*6.28;sp.position.set(Math.cos(a)*.11,Math.sin(a)*.09,0);sp.rotation.z=a-Math.PI/2;pf.add(sp)}pf.add(K.box(.03,.03,.02,0x101010,.06,.03,.11),K.box(.03,.03,.02,0x101010,-.06,.03,.11));
  pf.traverse(m=>{if(m.isMesh)m.castShadow=false});pf.position.copy(c).add(K.V(0,.5,0));pf.scale.setScalar(.4);K.add(pf,(e)=>{pf.scale.setScalar(.4+Math.min(1,e.t/.25)*.9);pf.position.y=c.y+.5+Math.sin(e.t*6)*.05;pf.rotation.y+=.05;return e.t<.8})});
 K.at(1.45,()=>{K.impact(.05,1);poisonOn(K,foe)});return 1.45};

// White Face Powder (the card: Maomao whispering to a pale consort about her lead face powder): she tips a little of the
// white powder into her palm and blows it at the enemy; the chalky cloud settles over its face and its skin greys
MV.face_powder=(K,me,foe)=>{S3.tj.body(K,me,[[.3,{lean:.06,twist:.1}],[.75,{lean:.15,twist:-.15,lL:-.15,lR:.12}],[1.15,{lean:.1,lL:-.12,lR:.1}],[1.5,{}]],{own:true});const o0=me.o,f=fwd(K,me);mmHold(K,me,1.6);const pot=K.group(K.cyl(.06,.06,.05,0xe8e4f0,0,0,0,8),K.cyl(.062,.062,.012,0xc8a8d8,0,.03,0,8));pot.traverse(m=>{if(m.isMesh)m.castShadow=false});
 swing(K,me,[[0,REST],[.3,{aL:-.45,aLz:.35,aLf:-1.15,aR:-.45,aRz:-.4,aRf:-1.15,look:.2}],[.6,{aL:-.55,aLz:.1,aLf:-1.75,aR:-.3,aRf:-.3,look:0}],[.75,{aL:-.9,aLz:.05,aLf:-.8,lean:.25,look:.1},'out'],[1.4,REST]],{hold:.05,rate:24});
 held(K,me,pot,'aR',K.V(0,.03,0),.2,.4);K.at(.75,()=>{if(me.o!==o0)return;const a=K.hand(me,'aL').add(K.V(0,.05,0));for(let i=0;i<14;i++){const s=fxBox(K,.1,.1,.1,0xf4f2ee,.75);const tg=K.head(foe).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.4,(Math.random()-.5)*.5));
  K.add(s,(e)=>{const k=clamp01((e.t-i*.02)/.45);s.position.lerpVectors(a,tg,k);s.scale.setScalar(.6+k*2.4);s.material.opacity=.75*(1-Math.max(0,(e.t-.5)/.5));return e.t<1.0})}});
 K.at(1.15,()=>{K.pose(foe,{lean:.3,look:.35,crouch:.08},.5);cloud(K,K.head(foe),0xe8e4f0,5,.35,.9);sparkle(K,K.head(foe),PSN2,4,.3,.6)});return 1.15};

// Herbal Salve (the card: a wooden bowl of dark salve, a pestle working it): she grinds herbs in a mortar, scoops the dark
// paste and smears it along her bandaged left arm; it soaks in green and she flexes her fingers
MV.herbal_salve=(K,me)=>{const o0=me.o;mmHold(K,me,1.9);const mo=K.group(K.cyl(.13,.1,.12,0x8a6a4a,0,0,0,10),K.cyl(.115,.115,.012,0x4a2a1a,0,.055,0,10));mo.scale.setScalar(1.6);const ps=K.box(.04,.04,.24,0x6a4a32);mo.traverse(m=>{if(m.isMesh)m.castShadow=false});ps.castShadow=false;
 swing(K,me,[[0,REST],[.25,{aL:-.45,aLz:.45,aLf:-1.15,aR:-.5,aRz:-.2,aRf:-1.15,look:.3,crouch:.08}],[.9,{aL:-.45,aLz:.45,aLf:-1.15,aR:-.5,aRz:-.2,aRf:-1.15,look:.3}],[1.1,{aL:-.6,aLz:-.3,aLf:-.95,aR:-.55,aRz:-.6,aRf:-1.0,look:.25}],[1.45,{aL:-.6,aLz:-.3,aLf:-.95,aR:-.55,aRz:-.45,aRf:-.8,look:.25}],[1.8,REST]],{hold:.05,rate:24});
 held(K,me,mo,'aL',K.V(0,.04,0),.2,.85);K.at(.25,()=>{ps.visible=true;K.add(ps,(e)=>{if(me.o!==o0)return false;const h=K.hand(me,'aR');ps.position.copy(h);ps.rotation.set(-.6,me.o.rotation.y,0);if(e.t<.65){const a=e.t*14;ps.position.add(K.V(Math.cos(a)*.03,0,Math.sin(a)*.03))}return e.t<.7})});
 K.at(1.1,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.5){const p=me.b.aLf.localToWorld(K.V(0,-.15-Math.random()*.15,.07));const s=fxBox(K,.05,.05,.05,Math.random()<.5?0x3a2a1a:GRN,.9);s.position.copy(p);K.add(s,(e2)=>{s.material.opacity=.9*(1-e2.t/.4);return e2.t<.4})}return e.t<.45}));
 healGlow(K,me,GRN,1.2,.6,.3);return .6};

// Flour Dust Explosion (the card: Maomao holding a little flame on a twig, Jinshi's men watching): she shakes a sack of
// flour out into the air around the enemy until it hangs in a white cloud, steps well back and flicks the burning twig
// into it - the whole cloud goes up at once in a rolling ball of fire
MV.dust_explosion=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);mmHold(K,me,2.1);const sack=K.group(K.box(.24,.28,.18,0xe8dcc0,0,0,0),K.box(.14,.06,.12,0xd8ccb0,0,.16,0));sack.traverse(m=>{if(m.isMesh)m.castShadow=false});
 swing(K,me,[[0,REST],[.25,{aR:-1.3,aRz:-.1,aRf:-.6,aL:-1.3,aLz:.1,aLf:-.6,lean:.1}],[.45,{aR:-1.9,aRz:-.1,aRf:-.3,aL:-1.9,aLz:.1,aLf:-.3,lean:-.05}],[.65,{aR:-1.2,aRz:-.1,aRf:-.6,aL:-1.2,aLz:.1,aLf:-.6,lean:.15}],[.85,{aR:-1.9,aL:-1.9,lean:-.05}],
  [1.15,{aR:-.6,aRz:.3,aRf:-1.6,aL:-.3,lean:0,look:.1}],[1.35,{aR:-1.7,aRz:-.05,aRf:-.2,lean:.2,twist:-.2},'out'],[1.9,REST]],{hold:.05,rate:24});
 held(K,me,sack,'aR',K.V(0,-.05,0),.1,.95);const tw=K.group(K.box(.02,.02,.22,0x6a4a2a,0,0,0));tw.traverse(m=>{if(m.isMesh)m.castShadow=false});const fl=glowBox(K,.06,.08,.06,0xffa040,0,0,.13);tw.add(fl);held(K,me,tw,'aR',K.V(0,.02,0),1.05,.32);
 const c=K.chest(foe).add(K.V(0,-.1,0));for(let i=0;i<4;i++)K.at(.45+i*.2,()=>{if(me.o!==o0)return;const a=K.hand(me,'aR');for(let j=0;j<6;j++){const s=fxBox(K,.14,.14,.14,0xf4f0e4,.5);const tg=c.clone().add(K.V((Math.random()-.5)*1.4,(Math.random()-.5)*1.0,(Math.random()-.5)*1.4));K.add(s,(e)=>{const k=clamp01(e.t/.4);s.position.lerpVectors(a,tg,k);s.scale.setScalar(1+k*2);s.material.opacity=.5*(e.t<1.0?1:Math.max(0,1-(e.t-1.0)/.2));return e.t<1.2})}});
 K.at(1.35,()=>{if(me.o!==o0)return;tw.visible=false;const t=K.group(K.box(.05,.05,.3,0x6a4a2a),glowBox(K,.1,.12,.1,0xffa040,0,0,.17));throwArc(K,t,K.hand(me,'aR'),c,.32,.35,null,.4,0xffb060)});
 K.at(1.6,()=>{const fb=kiBall(K,.6,0xff7a1a,0xfff0a0);fb.position.copy(c);K.add(fb,(e)=>{fb.scale.setScalar(.6+e.t*5);fb.traverse(m=>{if(m.material)m.material.opacity=Math.max(0,.9-e.t*2)});return e.t<.45});K.impact(.16,3);K.knock(foe,1.6,.5,.4);
  burnAt(K,foe.pos.clone().setY(.05),.8,1.1);K.lamp(0xff8a3a,(e)=>e.t<.9&&[c,Math.max(0,.55-e.t*.6)],.55);for(let i=0;i<7;i++){const s=fxBox(K,.25,.25,.25,0x2a2624,.7);s.position.copy(c).add(K.V((Math.random()-.5)*.8,(Math.random()-.5)*.6,(Math.random()-.5)*.8));const v=K.V((Math.random()-.5)*.6,.6+Math.random()*.5,(Math.random()-.5)*.6);K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);s.scale.setScalar(1+e.t*2.2);s.material.opacity=.7*(1-e.t/1.1);return e.t<1.1})}});return 1.6};

// Oleander Skewers (the card: a knife stripping a branch): she strips an oleander branch with her knife into three sharp
// skewers, pink blossoms falling, then throws them one after another, point-first, into the enemy
MV.oleander=(K,me,foe)=>{const o0=me.o;mmHold(K,me,1.9);const br=K.group(K.box(.025,.025,.42,0x5a6a3a,0,0,0));for(let i=0;i<3;i++)br.add(K.box(.07,.04,.06,0xf0a0c0,(i-1)*.03,.03,-.1+i*.1));br.traverse(m=>{if(m.isMesh)m.castShadow=false});
 swing(K,me,[[0,REST],[.25,{aL:-.45,aLz:.4,aLf:-1.15,aR:-.5,aRz:-.4,aRf:-1.1,look:.3}],[.75,{aL:-.45,aLz:.4,aLf:-1.15,aR:-.5,aRz:-.2,aRf:-.95,look:.3}],[.9,{aR:-2.2,aRz:.2,aRf:-.6,aL:-.4,look:0,twist:.25}],[1.0,{aR:-1.4,aRz:-.1,aRf:-.1,twist:-.25,lean:.15},'out'],
  [1.12,{aR:-2.2,aRz:.2,aRf:-.6,twist:.2}],[1.22,{aR:-1.4,aRz:-.1,aRf:-.1,twist:-.25,lean:.15},'out'],[1.34,{aR:-2.2,aRz:.2,aRf:-.6,twist:.2}],[1.44,{aR:-1.4,aRz:-.1,aRf:-.1,twist:-.25,lean:.15},'out'],[1.8,REST]],{hold:.05,rate:30});
 held(K,me,br,'aL',K.V(0,.02,0),.2,.65);K.at(.3,()=>{for(let i=0;i<4;i++)K.at(i*.1,()=>{if(me.o!==o0)return;const p=K.hand(me,'aL');for(let j=0;j<2;j++){const s=fxBox(K,.05,.02,.05,0xf4a8c8,.95);s.position.copy(p);K.add(s,(e,dt)=>{s.position.y-=dt*.6;s.position.x+=Math.sin(e.t*8+j)*.01;s.rotation.y+=.1;return s.position.y>.06})}})});
 for(let i=0;i<3;i++)K.at(.98+i*.22,()=>{if(me.o!==o0)return;const sk=K.group(K.box(.045,.045,.42,0x6a7a42,0,0,0),K.cone(.035,.1,0xd8d0b0,0,0,.25,4).rotateX(Math.PI/2));sk.traverse(m=>{if(m.isMesh)m.castShadow=false});const tg=K.chest(foe).add(K.V((i-1)*.1,(1-i)*.08,0));
  throwArc(K,sk,K.hand(me,'aR'),tg,.2,.06,()=>{K.impact(.05,1.2);spray(K,tg,PSN2,.5);K.knock(foe,.25,.05);K.at(.3,()=>{if(sk.parent)sk.parent.remove(sk)})});K.add(K.group(),(e)=>{if(!sk.parent)return false;return e.t<.6})});
 K.at(1.6,()=>poisonOn(K,foe,0xd06aa8));return 1.0};

// Apothecary Kit (the card: Maomao before the apothecary's wall of drawers, holding a sliver into a flame that burns
// pink): the drawer cabinet stands up behind her; she holds a sliver into a small flame and it burns pink, then violet -
// she nods, satisfied, and her toxins are ready
MV.apothecary_kit=(K,me)=>{S3.tj.body(K,me,[[.3,{lean:.15,crouch:.08}],[1.4,{lean:.15,crouch:.08}],[1.7,{}]]);const o0=me.o,f=fwd(K,me);mmHold(K,me,2.0);const cab=K.group();cab.add(K.box(1.3,1.5,.4,0x8a6034,0,.75,0));for(let i=0;i<4;i++)for(let j=0;j<5;j++)cab.add(K.box(.22,.3,.02,0xa87440,-.52+j*.26,.22+i*.35,.21),K.box(.05,.03,.02,0xd8b060,-.52+j*.26,.22+i*.35,.225));
 cab.traverse(m=>{if(m.isMesh)m.castShadow=false});const at=me.pos.clone().addScaledVector(f,-.7).add(K.V(-.3,0,0));cab.position.copy(at);cab.rotation.y=me.o.rotation.y;cab.scale.set(1,.01,1);
 K.add(cab,(e)=>{if(me.o!==o0)return false;cab.scale.y=Math.max(.01,e.t<.3?ease(e.t/.3):e.t>1.6?Math.max(.01,1-(e.t-1.6)/.3):1);return e.t<1.95});
 swing(K,me,[[0,REST],[.3,{aR:-.6,aRz:-.3,aRf:-1.0,aL:-.45,aLz:.3,aLf:-1.2,look:.2}],[1.4,{aR:-.6,aRz:-.3,aRf:-1.05,aL:-.45,aLz:.3,aLf:-1.2,look:.22}],[1.55,{look:.4}],[1.85,REST]],{hold:.05,rate:24});
 const st=K.group(K.box(.015,.015,.2,0xd8c8a0,0,0,0));st.traverse(m=>{if(m.isMesh)m.castShadow=false});held(K,me,st,'aR',K.V(0,.02,0),.3,1.2);
 K.at(.55,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.7){const p=K.hand(me,'aR').addScaledVector(fwd(K,me),.12);const col=e.t<.4?0xff8ad0:e.t<.7?0xd07aff:0xa86aff;const s=glowBox(K,.05,.09,.05,col);s.position.copy(p).add(K.V((Math.random()-.5)*.04,0,(Math.random()-.5)*.04));K.add(s,(e2)=>{s.position.y+=.012;s.material.opacity=.95*(1-e2.t/.3);return e2.t<.3})}return e.t<.9}));
 K.lamp(0xd07aff,(e)=>e.t<1.6&&[K.hand(me,'aR'),e.t<.55?0:Math.min(.25,(e.t-.55)*.6)*(e.t>1.4?Math.max(0,1-(e.t-1.4)*5):1)],.3);healGlow(K,me,GRN,1.3,.5,.25);return .6};

// Grilled Snake (the card: a girl of the north biting into a snake roasted on a skewer): Maomao holds a snake on a skewer
// over a little fire, turns it, then takes a big bite, beaming; she flicks the bitter gall at the enemy
MV.snake_wine=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);mmHold(K,me,2.0);const fpos=me.pos.clone().addScaledVector(f,.45).add(K.V(.15,0,0));K.at(.1,()=>burnAt(K,fpos.clone().setY(.03),.35,1.2));
 const sn=K.group(K.box(.015,.015,.4,0x6a4a2a,0,0,0));for(let i=0;i<7;i++){const s=K.box(.05,.05,.06,i%2?0x8a6a3a:0x6a4a2a,Math.sin(i*1.4)*.04,0,-.12+i*.045);sn.add(s)}sn.traverse(m=>{if(m.isMesh)m.castShadow=false});
 swing(K,me,[[0,REST],[.3,{aR:-.9,aRz:-.1,aRf:-.5,crouch:.25,lean:.35,look:.3}],[1.0,{aR:-.9,aRz:-.1,aRf:-.5,crouch:.25,lean:.35,look:.3}],[1.25,{aR:-.5,aRz:-.5,aRf:-1.95,crouch:0,lean:0,look:0}],[1.45,{aR:-.5,aRz:-.5,aRf:-2.05,look:-.05}],[1.6,{aL:-1.4,aLz:.0,aLf:-.1,aR:-.5,aRz:-.4,aRf:-1.2}],[1.9,REST]],{hold:.05,rate:24});
 held(K,me,sn,'aR',K.V(0,.02,0),.2,1.45);K.at(.3,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;sn.rotation.z=e.t*6;return e.t<.8}));K.at(1.4,()=>{if(me.o!==o0)return;sparkle(K,K.head(me),0xffd080,4,.2,.4);sn.scale.z=.6});
 K.at(1.6,()=>{if(me.o!==o0)return;const s=fxBox(K,.06,.06,.06,0x4a8a3a,.95);throwArc(K,s,K.hand(me,'aL'),K.chest(foe),.25,.3,()=>{if(s.parent)s.parent.remove(s);poisonOn(K,foe,0x6aa84a)})});healGlow(K,me,0xffc080,1.4,.5,.25);return 1.85};

// Caterpillar Fungus (the card: a lacquered box held out, a cordyceps glittering inside): she opens a small gold-trimmed
// box; the golden fungus inside glows, and a slow drift of golden spores floats off it and settles on the enemy
MV.cordyceps=(K,me,foe)=>{S3.tj.body(K,me,[[.3,{lean:.12,crouch:.06}],[1.6,{lean:.12,crouch:.06}],[1.9,{}]]);const o0=me.o;mmHold(K,me,2.0);const bx=K.group();const base=K.group(K.box(.24,.08,.18,0x6a1a1a,0,0,0),K.box(.2,.02,.14,0x8a1a2a,0,.04,0));for(let i=0;i<3;i++){const c=K.box(.02,.02,.1,0xe8b84a,-.05+i*.05,.06,0);c.rotation.y=i-.5;base.add(c)}
 const lid=K.group(K.box(.25,.03,.19,0xc8a040,0,.015,.095));lid.position.set(0,.04,-.095);bx.add(base,lid);bx.traverse(m=>{if(m.isMesh)m.castShadow=false});
 swing(K,me,[[0,REST],[.3,{aR:-.55,aRz:-.4,aRf:-1.05,aL:-.55,aLz:.4,aLf:-1.05,look:.25}],[1.6,{aR:-.55,aRz:-.4,aRf:-1.05,aL:-.55,aLz:.4,aLf:-1.05,look:.25}],[1.9,REST]],{hold:.05,rate:22});
 K.at(.2,()=>{K.add(bx,(e)=>{if(me.o!==o0)return false;bx.position.copy(K.hand(me,'aR').lerp(K.hand(me,'aL'),.5)).add(K.V(0,.04,0));bx.rotation.y=me.o.rotation.y;lid.rotation.x=-Math.min(1.9,Math.max(0,(e.t-.3)*4));return e.t<1.5})});
 K.at(.6,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.5){const a=bx.position.clone().add(K.V(0,.06,0)),b2=K.head(foe);const s=glowBox(K,.07,.07,.07,Math.random()<.5?0xffd860:0xfff0a0);s.position.copy(a);K.add(s,(e2)=>{const k=clamp01(e2.t/.9);s.position.lerpVectors(a,b2,ease(k));s.position.y+=Math.sin(k*Math.PI)*.5+Math.sin(e2.t*6)*.03;s.material.opacity=.95*(1-Math.max(0,k-.8)*5);return k<1})}return e.t<.9}));
 K.lamp(0xffd060,(e)=>e.t<1.6&&[bx.position,e.t<.6?0:Math.min(.2,(e.t-.6)*.5)],.25);K.at(1.6,()=>poisonOn(K,foe,0xc8a040));return 1.6};

// Apothecary's Notes (the card: a tall stack of bound notebooks on a desk): she opens one of her notebooks, writes fast
// with a brush, and the notes she makes glow and drift down onto her vials and brews, which brighten
MV.poison_notes=(K,me)=>{S3.tj.body(K,me,[[.3,{lean:.15,crouch:.05}],[1.4,{lean:.15,crouch:.05}],[1.7,{}]]);const o0=me.o;mmHold(K,me,1.9);const bk=K.group(K.box(.26,.03,.2,0x4a4a52,0,0,0),K.box(.24,.035,.18,0xf4f0e4,0,.02,0));bk.traverse(m=>{if(m.isMesh)m.castShadow=false});bk.scale.setScalar(1.6);
 const br=K.group(K.box(.012,.012,.16,0x3a2a1a,0,0,0),K.box(.02,.02,.04,0x101010,0,0,.09));br.traverse(m=>{if(m.isMesh)m.castShadow=false});
 swing(K,me,[[0,REST],[.3,{aL:-.45,aLz:.35,aLf:-1.15,aR:-.5,aRz:-.35,aRf:-1.2,look:.35}],[1.4,{aL:-.45,aLz:.35,aLf:-1.15,aR:-.5,aRz:-.35,aRf:-1.2,look:.35}],[1.8,REST]],{hold:.05,rate:22});
 held(K,me,bk,'aL',K.V(0,.03,0),.25,1.25);K.at(.25,()=>{K.add(br,(e)=>{if(me.o!==o0)return false;const h=K.hand(me,'aR');br.position.copy(h).add(K.V(Math.sin(e.t*22)*.03,.03,0));br.rotation.set(-.8,me.o.rotation.y,0);return e.t<1.2})});
 K.at(.5,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.4){const a=K.hand(me,'aL').add(K.V(0,.06,0));const s=fxBox(K,.06,.015,.04,Math.random()<.5?GRN:PSN2,.9);s.position.copy(a);const v=K.V((Math.random()-.5)*.5,.4,(Math.random()-.5)*.5);K.add(s,(e2,dt)=>{s.position.addScaledVector(v,dt);s.rotation.y+=.1;s.material.opacity=.9*(1-e2.t/.6);return e2.t<.6})}return e.t<.9}));
 healGlow(K,me,PSN2,1.0,.5,.2);return .6};

// ---------- friends ----------
// Consort Gyokuyou: coral-red hair in a tall looped updo with gold pins, green eyes, a red and gold robe; she cradles
// the infant princess Lingli wrapped in white
F.gyokuyou={height:1.68,build:K=>{const H=0xe8806a,H2=0xd06a58;const {g,b}=person(K,{top:0xb8202a,pants:0xa01822,sleeve:0xb8202a,cuff:0xe8b84a,hand:0xf8e2d2,skin:0xf8e2d2,shoe:0x4a1a1a,hip:.78,legH:.74,neck:.64,eye:0x3a8a6a,brow:H2,mouth:0xc86a6a});
 hanfu(K,b,{top:0xb8202a,sash:0xe8b84a,collar:0xe8b84a,skirt:0xa01822,skirt2:0xe8b84a,sleeve:0xc8303a});const HR=K.group(cap(K,H,1.04,.27));
 for(let i=0;i<7;i++){const x=-.12+i*.04;HR.add(strand(K,i%2?H:H2,[[x,.33,.1],[x*1.2,.28,.15],[x*1.3,.22,.155]],.035,.025))}for(const sd of [-1,1]){HR.add(K.ball(.1,H,sd*.12,.42,-.04,1),K.box(.05,.05,.05,0xe8c050,sd*.17,.48,.0));HR.add(strand(K,H2,[[sd*.15,.25,.02],[sd*.17,.08,.04],[sd*.16,-.1,.03]],.045,.03))}
 HR.add(K.ball(.12,H,0,.48,-.08,1),K.box(.2,.03,.03,0xe8c050,0,.5,.06),K.box(.04,.08,.04,0x2aa88a,0,.52,.08));b.hair=HR;b.head.add(HR);
 const baby=K.group(K.box(.26,.16,.18,0xf4f4ee,0,0,0),K.box(.1,.1,.1,0xf6dcc6,.1,.06,.02));baby.position.set(0,.26,.2);b.body.add(baby);b.baby=baby;return g}};
// Consort Gyokuyou (the card: Gyokuyou holding the swaddled princess): she glides in with the baby in her arms, smiles
// down at Maomao, and a warm red-gold glow washes over her; the grey of every ailment lifts off her and is gone
MV.gyokuyou=(K,me,foe)=>{const spot=beside(K,me,foe,1.05),ent=beside(K,me,foe,3.2);const n=enter(K,'gyokuyou',ent,spot,0,.6,18);n.pose={aR:-.9,aRz:-.6,aRf:-1.3,aL:-.9,aLz:.6,aLf:-1.3};
 K.at(.6,()=>{face(n,K.chest(me));n.pose={aR:-.9,aRz:-.6,aRf:-1.3,aL:-.9,aLz:.6,aLf:-1.3,look:.15}});K.at(.8,()=>{for(let i=0;i<8;i++){const s=fxBox(K,.06,.06,.06,0x8a8a92,.8);s.position.copy(me.pos).add(K.V((Math.random()-.5)*.5,.3+Math.random()*1.0,(Math.random()-.5)*.5));K.add(s,(e)=>{s.position.y+=.015;s.material.opacity=.8*(1-e.t/.7);return e.t<.7})}});
 healGlow(K,me,0xffb070,.85,.8,.35);K.at(.85,()=>sparkle(K,K.chest(me),0xffd080,8,.5,.7));S3.ex(K,n,me,1.75,'walk',{pre:'bow',speed:2.6});return .9};

// Xiaolan: the chatty maid - brown hair in two looped braids with pink ribbons, a green maid's robe
F.xiaolan={height:1.52,build:K=>{const H=0x8a5a3a,H2=0x7a4a2e;const {g,b}=person(K,{top:0x7aa86a,pants:0x5a7a4a,sleeve:0x7aa86a,cuff:0xd8e8c0,hand:0xf8e2d2,skin:0xf8e2d2,shoe:0x3a2a22,hip:.7,legH:.66,neck:.58,eye:0x8a5a2a,eh:.05,brow:H2,mouth:0xc87070,mw:.05});
 hanfu(K,b,{top:0x7aa86a,sash:0xe89ab0,collar:0xd8e8c0,skirt:0x5a7a4a,sleeve:0x7aa86a,bw:.33});const HR=K.group(cap(K,H,1.03,.27));for(let i=0;i<8;i++){const x=-.13+i*.037;HR.add(strand(K,i%2?H:H2,[[x,.34,.1],[x*1.15,.28,.15],[x*1.2,.22,.152]],.035,.025))}
 for(const sd of [-1,1]){HR.add(K.ball(.07,H,sd*.16,.12,-.04,1),K.ball(.06,H2,sd*.17,.02,-.02,1),K.box(.05,.04,.04,0xe86a9a,sd*.17,.2,-.02))}for(let i=0;i<7;i++){const a=-1.4+i/6*2.8;HR.add(strand(K,H,[[Math.sin(a)*.15,.3,-Math.cos(a)*.1],[Math.sin(a)*.17,.15,-Math.cos(a)*.15],[Math.sin(a)*.14,.05,-Math.cos(a)*.14]],.05,.035))}
 b.hair=HR;b.head.add(HR);return g}};
// Xiaolan (the card: Xiaolan bright-eyed, full of gossip): she trots in with a basket of steamed buns on her arm, presses
// a bun into Maomao's hands, chattering, and bounces off again
MV.xiaolan=(K,me,foe)=>{S3.tj.body(K,me,[[.5,{lean:.06,twist:.15}],[1.0,{lean:.04}],[1.3,{}]]);const o0=me.o,spot=beside(K,me,foe,.95),ent=beside(K,me,foe,3.2);const n=enter(K,'xiaolan',ent,spot,0,.5,20);n.full=true;
 const bk=K.group(K.cyl(.16,.12,.14,0xc8a060,0,0,0,10),K.cyl(.13,.13,.02,0xf4f0e8,0,.06,0,10));for(let i=0;i<3;i++)bk.add(K.ball(.05,0xf8f4ec,-.06+i*.06,.08,0,1));bk.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.add(bk,(e)=>{if(!n.o.parent)return false;n.o.updateMatrixWorld(true);bk.position.copy(n.b.aLf.localToWorld(K.V(0,-.2,.1)));return e.t<1.7});
 K.at(.5,()=>{face(n,K.chest(me));n.pose={aL:-.6,aLz:.5,aLf:-1.5,aR:-1.3,aRz:-.3,aRf:-.4,look:.15,lean:.1}});K.at(.55,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.position.y=Math.abs(Math.sin(e.t*12))*.05;return e.t<.8}));
 K.at(.7,()=>{if(me.o!==o0)return;K.pose(me,{aR:-.5,aRz:-.4,aRf:-1.1,aL:-.5,aLz:.4,aLf:-1.1},1.0);const bun=K.ball(.07,0xf8f4ec,0,0,0,1);bun.castShadow=false;held(K,me,bun,'aR',K.V(-.04,.05,0),0,1.0);sparkle(K,K.chest(me),0xffe0a0,5,.3,.5)});
 healGlow(K,me,0xffe0a0,.8,.5,.2);S3.ex(K,n,me,1.5,'run',{pre:'wave',speed:6,lean:.2});return .8};

// Lakan: the eccentric strategist - messy dark hair tied back, a monocle, stubble, a dark robe; he reads people as
// shogi pieces. The card: Lakan grinning, fingers spread
F.lakan={height:1.8,build:K=>{const H=0x22242c,H2=0x30323a;const {g,b}=person(K,{top:0x22283a,pants:0x1e2230,sleeve:0x22283a,cuff:0x3a405a,hand:0xe8c8a8,skin:0xe8c8a8,shoe:0x14141a,hip:.84,legH:.8,neck:.68,eye:0x3a3a4a,eh:.025,brow:H,mouth:0x8a5a4a,mw:.08});
 hanfu(K,b,{top:0x22283a,sash:0x3a405a,collar:0x5a607a,skirt:0x1e2230,sleeve:0x2a3044});b.head.add(K.box(.2,.025,.02,0x5a4a3a,0,.06,.139));const mon=new K.T.Mesh(new K.T.TorusGeometry(.04,.008,4,10),K.M(0xd8c060));mon.position.set(-.065,.165,.145);b.head.add(mon);
 const HR=K.group(cap(K,H,1.03,.28));for(let i=0;i<8;i++){const x=-.13+i*.037;HR.add(strand(K,i%2?H:H2,[[x,.35,.1],[x*1.4,.27,.15],[x*1.6,.18,.15]],.035,.02))}for(let i=0;i<6;i++){const x=-.1+i*.04;HR.add(strand(K,i%2?H:H2,[[x,.3,-.13],[x*.5,.2,-.2],[x*.2,.0,-.22],[0,-.3,-.2]],.04,.02))}b.hair=HR;b.head.add(HR);return g}};
// Lakan (the card): he strolls up, monocle glinting; a shogi board unfolds flat on the ground under the enemy, he plays a
// single piece onto it with a snap - and the enemy is caught, slowed in place, a grid of pale lines around its feet
MV.lakan=(K,me,foe)=>{const f=fwd(K,me),spot=beside(K,me,foe,1.15),ent=beside(K,me,foe,3.3);const n=enter(K,'lakan',ent,spot,0,.6,16);n.full=true;
 K.at(.6,()=>{face(n,K.chest(foe));n.pose={aR:-.7,aRz:.3,aRf:-1.6,look:.1,lean:-.05}});const bd=K.group();bd.add(K.box(1.6,.04,1.6,0xc89a5a,0,0,0));for(let i=0;i<10;i++){bd.add(K.box(1.58,.045,.012,0x4a2a10,0,0,-.72+i*.16),K.box(.012,.045,1.58,0x4a2a10,-.72+i*.16,0,0))}bd.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.7,()=>{bd.position.copy(foe.pos).setY(.04);bd.rotation.y=me.o.rotation.y;bd.scale.set(.01,1,.01);K.add(bd,(e)=>{const k=e.t<.3?ease(e.t/.3):e.t>1.4?Math.max(.01,1-(e.t-1.4)/.3):1;bd.scale.set(Math.max(.01,k),1,Math.max(.01,k));return e.t<1.75})});
 K.at(1.0,()=>{n.pose={aR:-1.5,aRz:-.1,aRf:-.3,look:.2,lean:.15}});K.at(1.15,()=>{const pc=K.group(K.box(.18,.06,.2,0xe8c88a,0,0,0),K.cone(.1,.08,0xe8c88a,0,.06,.04,4));pc.traverse(m=>{if(m.isMesh)m.castShadow=false});const a=foe.pos.clone().addScaledVector(f,-.4).add(K.V(0,1.2,0)),b2=foe.pos.clone().addScaledVector(f,-.4).setY(.1);
  pc.rotation.y=me.o.rotation.y;K.fly(pc,a,b2,.15,0,()=>{K.impact(.08,1.4);K.flatRing(b2,0xe8d8b0,.6,.25,.7);K.flag(foe,'hold',.8);foe.vel.set(0,0,0);K.pose(foe,{crouch:.15,lean:.1},.6);K.ring(K.chest(foe),0xa8c0e8,.6,.3,.6);K.at(.6,()=>{if(pc.parent)pc.parent.remove(pc)})})});
 S3.ex(K,n,me,1.9,'walk',{pre:'point',speed:3.0});return 1.3};

// Jinshi: the "eunuch" of breathtaking beauty - long violet-black hair half tied up with a silver ornament, pale skin,
// violet eyes, a white-and-pale-blue robe; light seems to sparkle round him
F.jinshi={height:1.84,build:K=>{const H=0x4a2a5a,H2=0x5a3a6a;const {g,b}=person(K,{top:0xe8eef8,pants:0xc8d4e8,sleeve:0xe8eef8,cuff:0x9ab0d8,hand:0xf8e6da,skin:0xf8e6da,shoe:0x2a2a3a,hip:.86,legH:.82,neck:.68,eye:0x8a5ab0,eh:.03,brow:H,mouth:0xc87a7a,mw:.05});
 hanfu(K,b,{top:0xe8eef8,sash:0x6a7ab8,collar:0x9ab0d8,skirt:0xc8d4e8,skirt2:0x9ab0d8,sleeve:0xe0e8f6});const HR=K.group(cap(K,H,1.03,.27));
 for(let i=0;i<7;i++){const x=-.12+i*.04;HR.add(strand(K,i%2?H:H2,[[x,.34,.1],[x*1.4,.25,.15],[x*1.6,.12,.15]],.035,.02))}for(const sd of [-1,1])HR.add(strand(K,H,[[sd*.14,.25,.06],[sd*.17,.05,.08],[sd*.17,-.25,.06],[sd*.15,-.5,.05]],.045,.025));
 for(let i=0;i<9;i++){const a=-1.4+i/8*2.8;HR.add(strand(K,i%2?H:H2,[[Math.sin(a)*.15,.3,-Math.cos(a)*.1],[Math.sin(a)*.18,.1,-Math.cos(a)*.16],[Math.sin(a)*.17,-.3,-Math.cos(a)*.18],[Math.sin(a)*.14,-.7,-Math.cos(a)*.16]],.05,.03))}
 HR.add(K.ball(.07,H,0,.4,-.1,1),K.box(.16,.03,.04,0xd8dce8,0,.43,-.08),K.box(.04,.08,.04,0x8a6ab8,0,.46,-.05));b.hair=HR;b.head.add(HR);return g}};
// Jinshi (the card: Jinshi's radiant smile): he steps in front of Maomao and spreads his wide sleeve across her; light
// glitters round him and a pale shimmering screen stands between her and the enemy; her poisons quicken
MV.jinshi=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.6,-.8),spot=me.pos.clone().addScaledVector(f,.8).add(K.V(.35,0,0));const n=enter(K,'jinshi',ent,spot,0,.55,18);n.full=true;
 K.at(.55,()=>{face(n,K.chest(foe));n.pose={aL:-1.4,aLz:.7,aLf:-.2,aR:-.3,aRz:.2,look:0}});K.at(.6,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(Math.random()<.5)sparkle(K,K.V(n.o.position.x,1.2+Math.random()*.6,n.o.position.z),Math.random()<.5?0xffffff:0xe8d8ff,1,.4,.5);return e.t<1.1}));
 K.at(.75,()=>{const sc=K.group();for(let i=0;i<5;i++){const p=glowBox(K,.36,1.5,.05,0xa898ff,(i-2)*.37,.75,0,.45);sc.add(p)}sc.position.copy(me.pos).addScaledVector(f,.45);sc.rotation.y=me.o.rotation.y;sc.scale.set(.01,1,1);K.add(sc,(e)=>{sc.scale.x=Math.max(.01,e.t<.25?ease(e.t/.25):e.t>.9?Math.max(.01,1-(e.t-.9)/.25):1);sc.children.forEach((p,i)=>p.material.opacity=.42+Math.sin(e.t*8+i)*.08);return e.t<1.15})});
 healGlow(K,me,0xe8d8ff,.8,.4,.2);S3.ex(K,n,me,1.75,'walk',{pre:'nod',speed:3.2});return .8};

// Gaoshun: Jinshi's steady aide - a black cap, long dark side locks, a calm square face, a navy robe with a red collar
F.gaoshun={height:1.84,build:K=>{const H=0x1a1a22;const {g,b}=person(K,{top:0x2a3050,pants:0x22283e,sleeve:0x2a3050,cuff:0x8a2a2a,hand:0xe8c8a8,skin:0xe8c8a8,shoe:0x14141a,hip:.86,legH:.82,neck:.68,eye:0x2a2a3a,eh:.03,brow:H,browTilt:-.05,mouth:0x8a5a4a,mw:.07});
 hanfu(K,b,{top:0x2a3050,sash:0x1a1e30,collar:0x8a2a2a,skirt:0x22283e,sleeve:0x2a3050});const HR=K.group(cap(K,H,1.02,.27));for(const sd of [-1,1])HR.add(strand(K,H,[[sd*.14,.22,.05],[sd*.16,.05,.07],[sd*.15,-.15,.07]],.04,.025));
 HR.add(K.box(.3,.16,.3,0x1a1e2e,0,.38,-.01),K.box(.32,.03,.32,0x2a2e42,0,.31,-.01));b.hair=HR;b.head.add(HR);return g}};
// Gaoshun (the card: Gaoshun, calm and watchful): he steps between Maomao and the enemy, takes the next blow on his
// raised forearm without a flicker, then drives a short hard palm strike into its chest
MV.gaoshun=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.6,-.8),spot=spotBy(K,me,foe,.85,.3);const n=enter(K,'gaoshun',ent,spot,0,.5,22);n.full=true;
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={aL:-1.6,aLz:-.4,aLf:-1.4,aR:-.6,aRz:.2,aRf:-1.2,crouch:.12,lean:.05}});K.at(.65,()=>{n.o.updateMatrixWorld(true);const p=n.b.aLf.localToWorld(K.V(0,-.15,.1));K.ring(p,0x9ab0e8,.4,.2,.6);K.impact(.06,1.2);K.aura(me,.5,.25,0x9ab0e8,0xd8e4ff)});
 K.at(.85,()=>{n.rate=34;n.pose={};swing(K,n,punchKeys(0,{wind:.25,big:.8,settle:.3,tail:false}),{hold:.3,rate:34})});K.at(1.1,()=>{const p=K.chest(foe);K.impact(.1,1.8);K.knock(foe,1.2,.3,.2);streaks(K,p,f,5,0xe8e8e8,1);K.ring(p,0xe8e8e8,.45,.2,.6)});
 S3.ex(K,n,me,1.6,'walk',{pre:'bowDeep',speed:3.6,legs:.7});return 1.1};

// Uncle Luomen: Maomao's gentle adoptive father - white hair tied back, kind wrinkled face, a pale grey robe, a slight stoop
F.luomen={height:1.66,build:K=>{const H=0xe8e8e4,H2=0xc8c8c4;const {g,b}=person(K,{top:0xd8d8d0,pants:0x8a8a88,sleeve:0xd8d8d0,cuff:0x8a8a88,hand:0xe8cbb4,skin:0xe8cbb4,shoe:0x3a3a3a,hip:.8,legH:.76,neck:.64,eye:0x5a5a5a,eh:.025,brow:H,mouth:0x9a6a5a,mw:.05});
 hanfu(K,b,{top:0xd8d8d0,sash:0x5a5a5e,collar:0x6a6a70,skirt:0x8a8a88,sleeve:0xd0d0c8});for(const y of [.2,.1])b.head.add(K.box(.12,.008,.013,0xc8a890,-.04,y,.141),K.box(.12,.008,.013,0xc8a890,.06,y,.141));
 const HR=K.group(cap(K,H,1.03,.27));for(let i=0;i<6;i++){const x=-.1+i*.04;HR.add(strand(K,i%2?H:H2,[[x,.35,.08],[x,.36,-.05],[x*.6,.28,-.16]],.04,.02))}for(const sd of [-1,1])HR.add(strand(K,H,[[sd*.15,.25,.04],[sd*.17,.05,.06],[sd*.16,-.2,.05]],.04,.02));HR.add(strand(K,H2,[[0,.3,-.16],[0,.15,-.22],[0,-.2,-.2]],.06,.03));b.hair=HR;b.head.add(HR);return g}};
// Uncle Luomen (the card: Luomen's kind, tired face): he shuffles up, takes Maomao's wrist to feel her pulse, nods, and
// presses a small paper packet of medicine into her hand; a soft green warmth spreads through her
MV.luomen=(K,me,foe)=>{S3.tj.body(K,me,[[.7,{lean:.05,twist:-.15}],[1.15,{}]]);const o0=me.o,f=fwd(K,me),spot=beside(K,me,foe,.7),ent=beside(K,me,foe,3.0);const n=enter(K,'luomen',ent,spot,0,.7,16);n.full=true;
 K.at(.7,()=>{face(n,K.chest(me));n.pose={aR:-1.1,aRz:-.3,aRf:-.9,aL:-1.0,aLz:.3,aLf:-1.1,lean:.15,look:.2}});K.at(.75,()=>{if(me.o===o0)K.pose(me,{aR:-1.0,aRz:.3,aRf:-.6,look:.1},.9)});
 K.at(1.15,()=>{if(me.o!==o0)return;const pk=K.box(.08,.02,.08,0xf4ecd8);pk.castShadow=false;held(K,me,pk,'aR',K.V(0,.03,0),0,.6);healGlow(K,me,GRN,0,.7,.3);sparkle(K,K.chest(me),0xc8f0c0,6,.4,.6)});S3.ex(K,n,me,1.8,'walk',{pre:'bow',speed:1.9,bob:.04,rate:7,legs:.5});return 1.2};

// Imperial Court Poison (the card: a hand dropping something into a goblet of red wine): she dips a silver hairpin into a
// goblet - it comes out tarnished black, poison - and she flings the goblet's red wine across the enemy
MV.imperial_poison=(K,me,foe)=>{const o0=me.o;mmHold(K,me,1.9);const gb=K.group(K.cyl(.06,.035,.08,0xd8dce4,0,0,0,8),K.cyl(.01,.01,.06,0xd8dce4,0,-.07,0,6),K.cyl(.04,.04,.01,0xd8dce4,0,-.1,0,8),K.cyl(.052,.052,.01,0xa81a2a,0,.035,0,8));gb.traverse(m=>{if(m.isMesh)m.castShadow=false});
 const pin=K.group(K.box(.012,.012,.2,0xe8ecf4,0,0,0),K.box(.03,.03,.03,0xe8ecf4,0,0,-.1));pin.traverse(m=>{if(m.isMesh)m.castShadow=false});
 swing(K,me,[[0,REST],[.3,{aL:-.45,aLz:.4,aLf:-1.15,aR:-.55,aRz:-.35,aRf:-1.15,look:.3}],[.85,{aR:-.55,aRz:-.3,aRf:-1.4,look:.2}],[1.15,{aL:-.8,aLz:.6,aLf:-.4,twist:.3}],[1.3,{aL:-1.6,aLz:-.1,aLf:-.1,twist:-.3,lean:.15},'out'],[1.8,REST]],{hold:.05,rate:26});
 held(K,me,gb,'aL',K.V(0,.05,0),.2,1.1);K.at(.2,()=>{K.add(pin,(e)=>{if(me.o!==o0)return false;pin.position.copy(K.hand(me,'aR')).add(K.V(0,.02,0));pin.rotation.set(e.t<.4?-1.3:-.3,me.o.rotation.y,0);if(e.t>.45)pin.traverse(m=>{if(m.material)m.material.color.setHex(0x2a2a2e)});return e.t<.85})});
 K.at(.7,()=>{if(me.o===o0)sparkle(K,K.hand(me,'aR'),0x2a2a2e,3,.1,.4)});K.at(1.3,()=>{if(me.o!==o0)return;const a=K.hand(me,'aL'),c=K.chest(foe);for(let i=0;i<12;i++){const s=fxBox(K,.11,.11,.11,i%2?0xa81a2a:0xf04050,.95);K.add(s,(e)=>{const k=clamp01(e.t/.38);s.position.lerpVectors(a,c.clone().add(K.V((i%4-1.5)*.1,(i%3-1)*.12,0)),k);s.position.y+=Math.sin(k*Math.PI)*.35;return e.t<.38})}});
 K.at(1.58,()=>{K.impact(.1,1.8);K.knock(foe,.6,.1);for(let i=0;i<6;i++)spray(K,K.chest(foe),i%2?0xa81a2a:0xd8303a,.6);poisonOn(K,foe,0xa81a3a)});return 1.58};

// Lihaku: the big good-natured soldier - short dark hair under a headband, a broad build, a blue soldier's robe and belt
F.lihaku={height:1.88,build:K=>{const H=0x2a2220;const {g,b}=person(K,{top:0x2a3e7a,pants:0x22305e,sleeve:0x2a3e7a,cuff:0x1a2a50,hand:0xe8c0a0,skin:0xe8c0a0,shoe:0x2a1e18,hip:.88,legH:.84,neck:.7,eye:0x4a3a2a,brow:H,mouth:0x9a5a4a,mw:.08,bw:.42,bd:.26});
 hanfu(K,b,{top:0x2a3e7a,sash:0x5a3a22,collar:0x1a2a50,skirt:0x22305e,sleeve:0x2a3e7a,bw:.42,bd:.26});const HR=K.group(cap(K,H,1.02,.27));for(let i=0;i<7;i++){const x=-.12+i*.04;HR.add(strand(K,H,[[x,.35,.08],[x*1.2,.32,.14],[x*1.3,.28,.15]],.04,.025))}
 HR.add(K.box(.31,.04,.3,0xe8a060,0,.27,0));b.hair=HR;b.head.add(HR);return g}};
// Lihaku (the card: Lihaku grinning, hands on his hips): he strides in rolling his shoulders, then charges the enemy and
// hurls a huge looping haymaker that lifts it off its feet
MV.lihaku=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.6,-.8),spot=spotBy(K,me,foe,1.0,.3);const n=enter(K,'lihaku',ent,spot,0,.55,22);n.full=true;
 K.at(.55,()=>{face(n,K.chest(foe));n.pose={aR:-.2,aRz:.9,aRf:-1.6,aL:-.2,aLz:-.9,aLf:-1.6,lean:-.05}});K.at(.8,()=>{n.rate=34;n.pose={};swing(K,n,punchKeys(0,{wind:.35,big:1.6,settle:.35,tail:false}),{hold:.3,rate:34})});
 K.at(1.15,()=>{const p=K.chest(foe);K.impact(.14,2.6);K.knock(foe,1.8,.9,.5);windCone(K,p.clone().addScaledVector(f,-.3),f,6,0xf4f4f4,3.5,.25,1.5);streaks(K,p,f,8,0xe8e8e8,1.4);K.ring(p,0xf4f4f4,.8,.25,.6)});S3.ex(K,n,me,1.7,'run',{pre:'flex',speed:7.5});return 1.15};

// Basen: Gaoshun's son, Jinshi's bodyguard - dark hair tied back, a mole under one eye, a stern face, a violet robe with
// a gold collar; stronger than any man in the palace
F.basen={height:1.84,build:K=>{const H=0x1e1e26;const {g,b}=person(K,{top:0x4a3a7a,pants:0x2e2650,sleeve:0x4a3a7a,cuff:0xc8a050,hand:0xe8c4a4,skin:0xe8c4a4,shoe:0x14141a,hip:.86,legH:.82,neck:.68,eye:0x8a6a2a,eh:.035,brow:H,browTilt:-.18,mouth:0x8a5a4a,mw:.06});
 hanfu(K,b,{top:0x4a3a7a,sash:0x2a2244,collar:0xc8a050,skirt:0x2e2650,sleeve:0x4a3a7a});b.head.add(K.box(.015,.015,.012,0x3a2a22,.08,.13,.142));const HR=K.group(cap(K,H,1.03,.27));for(let i=0;i<8;i++){const x=-.13+i*.037;HR.add(strand(K,H,[[x,.35,.08],[x*1.4,.27,.15],[x*1.6,.15,.15]],.035,.02))}
 HR.add(K.ball(.08,H,0,.36,-.14,1),strand(K,H,[[0,.35,-.18],[0,.15,-.24],[0,-.2,-.22]],.06,.03));b.hair=HR;b.head.add(HR);return g}};
// Basen (the card: Basen startled, then grim): he plants himself in front of Maomao, raises his guard (a bar of shield
// light across his forearms), then lunges, grabs the enemy by the collar and belt from the side, lifts it overhead and
// slams it down
MV.basen=(K,me,foe)=>{const f=fwd(K,me),ent=FR(K,me,2.6,-.8),guard=me.pos.clone().addScaledVector(f,.75).add(K.V(.35,0,0)),spot=spotBy(K,me,foe,.6,.35);const n=enter(K,'basen',ent,guard,0,.5,22);n.full=true;
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={aL:-1.6,aLz:-.5,aLf:-1.3,aR:-1.6,aRz:.5,aRf:-1.3,crouch:.15}});K.at(.6,()=>{K.aura(me,.5,.25,0xc8b0ff,0xe8e0ff);K.ring(n.o.position.clone().add(K.V(0,1.1,0)),0xc8b0ff,.5,.2,.6)});
 K.at(.85,()=>{const a=n.o.position.clone();K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.18);n.o.position.lerpVectors(a,spot,k);return k<1})});
 K.at(1.05,()=>{face(n,K.chest(foe));n.pose={aR:-1.4,aRz:-.3,aRf:-.5,aL:-1.2,aLz:.4,aLf:-.7,crouch:.25,lean:.25};K.flag(foe,'hold',1.2);foe.vel.set(0,0,0)});
 K.at(1.25,()=>{n.pose={aR:-2.9,aRz:-.1,aRf:-.3,aL:-2.9,aLz:.1,aLf:-.3,crouch:0,lean:-.1};K.add(K.group(),(e)=>{const k=clamp01(e.t/.3),k2=clamp01((e.t-.35)/.12);foe.pos.y=k2>0?1.1*(1-k2*k2):Math.sin(k*Math.PI/2)*1.1;foe.vel.set(0,0,0);return e.t<.47})});
 K.at(1.6,()=>{n.pose={aR:-1.0,aRz:-.2,aRf:-.2,aL:-1.0,aLz:.2,aLf:-.2,crouch:.3,lean:.45}});
 K.at(1.72,()=>{K.impact(.16,3);K.knock(foe,1.0,.2,.3);K.dust(foe.pos,6,.3,0xd8d8e0,1.1);K.flatRing(foe.pos.clone().setY(.08),0xe8e8f0,1.4,.35,.6)});S3.ex(K,n,me,2.1,'walk',{pre:'salute',speed:4.4,legs:1,rate:9});return 1.72};

// Consort Lihua: a graceful consort - dark hair in a tall arrangement with pale flowers and gold pins, a violet robe with
// blue sashes. The card: Lihua sitting by the window, recovered from her illness
F.lihua={height:1.7,build:K=>{const H=0x2a2238,H2=0x3a304a;const {g,b}=person(K,{top:0x5a4a9a,pants:0x4a3a7a,sleeve:0x5a4a9a,cuff:0x8ac0d8,hand:0xf8e4d8,skin:0xf8e4d8,shoe:0x2a2238,hip:.8,legH:.76,neck:.66,eye:0x4a3a6a,eh:.03,brow:H,mouth:0xb86a7a,mw:.045});
 hanfu(K,b,{top:0x5a4a9a,sash:0x8ac0d8,collar:0xd8e8f4,skirt:0x4a3a7a,skirt2:0x8ac0d8,sleeve:0x6a5aaa});const HR=K.group(cap(K,H,1.03,.27));for(let i=0;i<7;i++){const x=-.12+i*.04;HR.add(strand(K,i%2?H:H2,[[x,.33,.1],[x*1.3,.26,.15],[x*1.5,.18,.15]],.035,.02))}
 HR.add(K.ball(.13,H,0,.46,-.06,1),K.box(.08,.06,.06,0xf4f0f8,.1,.5,.04),K.box(.06,.05,.05,0xe8e0f0,-.1,.48,.05),K.box(.22,.025,.025,0xe8c050,0,.52,.0));for(const sd of [-1,1])HR.add(strand(K,H,[[sd*.15,.25,.03],[sd*.17,.05,.04],[sd*.16,-.2,.03]],.045,.025));b.hair=HR;b.head.add(HR);return g}};
// Consort Lihua (the card): she walks up and offers Maomao a steaming cup of medicinal tea with both hands, inclining her
// head in thanks; Maomao drinks and the steam curls round her as she heals
MV.consort_lihua=(K,me,foe)=>{S3.tj.body(K,me,[[.6,{lean:.08,crouch:.04}],[1.0,{lean:.06}],[1.3,{}]]);const o0=me.o,f=fwd(K,me),spot=beside(K,me,foe,.75),ent=beside(K,me,foe,3.0);const n=enter(K,'lihua',ent,spot,0,.6,18);n.full=true;
 K.at(.6,()=>{face(n,K.chest(me));n.pose={aR:-1.2,aRz:-.4,aRf:-1.0,aL:-1.2,aLz:.4,aLf:-1.0,look:.25,lean:.1}});const cup=K.group(K.cyl(.06,.045,.08,0xf4f0e8,0,0,0,8),K.cyl(.055,.055,.01,0x8ab070,0,.035,0,8));cup.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.6,()=>{K.add(cup,(e)=>{if(!n.o.parent||me.o!==o0)return false;cup.position.copy(e.t<.4?K.hand(n,'aR').lerp(K.hand(n,'aL'),.5):K.hand(me,'aR')).add(K.V(0,.04,0));if(Math.random()<.3)puff(K,cup.position.clone().add(K.V(0,.06,0)),0xf4f4f0,.05);return e.t<1.1})});
 K.at(1.0,()=>{if(me.o===o0)K.pose(me,{aR:-.5,aRz:-.45,aRf:-2.0,look:-.15},.7)});healGlow(K,me,0xc8f0c0,1.1,.6,.3);S3.ex(K,n,me,1.75,'walk',{pre:'bow',speed:2.5});return 1.1};

// ---------- win ----------
// Maomao's win: she pulls a vial out of her sleeve, holds it up to the light with a delighted, slightly unhinged grin,
// and sniffs it, rocking on her heels
S3.wins=S3.wins||{};S3.wins.maomao=(K,me)=>{K.pose(me,{aR:-2.5,aRz:-.1,aRf:-.6,aL:-.5,aLz:-.3,aLf:-1.2,look:-.3});const v=vial(K,PSN);const o0=me.o;held(K,me,v,'aR',K.V(0,.06,0),.2,2.8);
 K.add(K.group(),(e)=>{if(me.o!==o0||!me.b)return false;me.o.rotation.x=Math.sin(e.t*5)*.03;if(Math.random()<.1)sparkle(K,K.hand(me,'aR'),PSN2,1,.1,.4);return e.t<3})};

S3.meta=Object.assign(S3.meta||{},{medicine_chest:{d:1.45,len:2.8,k:'big'},poison_tasting:{d:1.75,len:1.9},pufferfish:{d:1.45,len:1.8},face_powder:{d:1.15,len:1.6},herbal_salve:{d:.6,len:1.9,k:'quick'},dust_explosion:{d:1.6,len:2.1,k:'big'},oleander:{d:1.0,len:1.9},
 apothecary_kit:{d:.6,len:2.0,k:'quick'},snake_wine:{d:1.85,len:2.0},cordyceps:{d:1.6,len:2.0},poison_notes:{d:.6,len:1.9,k:'quick'},gyokuyou:{d:.9,len:2.45},xiaolan:{d:.8,len:2.1},lakan:{d:1.3,len:2.7},jinshi:{d:.8,len:2.45},gaoshun:{d:1.1,len:2.25},
 luomen:{d:1.2,len:2.6},imperial_poison:{d:1.58,len:1.9},lihaku:{d:1.15,len:2.35},basen:{d:1.72,len:2.8,k:'big'},consort_lihua:{d:1.1,len:2.45}});
S3.mm={beside,hanfu,held,vial,bowl,poisonOn,throwArc,PSN,PSN2,GRN};
})();
