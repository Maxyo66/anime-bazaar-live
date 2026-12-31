// OOMF-1221 batch 3: Edward, Shinra, Sung Jinwoo, Denji, Garou, Shigaraki, Muzan. Each move keeps its choreography,
// timing and hit (S3.oomf.wrap); these add the layers its anime shows.
(function(){'use strict';const S3=window.STAGE3D;if(!S3||!S3.oomf)return;const O=S3.oomf,{wrap,burst,bolt,skid,stomp,spark,chargeIn,speedLines,shock,debris,dark,sprite,few}=O;const {clamp01,ease}=S3.fx;
const fwdOf=(K,me)=>K.other(me).pos.clone().sub(me.pos).setY(0).normalize();
function plough(K,a,b,n,f,col=0x6e6252,dt=.02){for(let i=0;i<n;i++)K.at(i*dt,()=>{const p=a.clone().lerp(b,i/n).setY(.05);K.dust(p,few(K,2),.13,0xbcae94,.5);if(i%2)debris(K,p,few(K,2),col,.7,f)})}
function flames(K,p,S=1,col=0xff7a1a,n=8){for(let i=0;i<few(K,n);i++){const s=sprite(K,i%3?col:0xffe070,.45*S,.85);const q=p.clone().add(K.V((Math.random()-.5)*.5*S,0,(Math.random()-.5)*.5*S));const life=.3+Math.random()*.25,up=(1.5+Math.random()*2)*S;
 K.add(s,(e)=>{const k=clamp01(e.t/life);s.position.copy(q).add(K.V(0,up*e.t,0));s.scale.setScalar(.45*S*(1.2-k));s.material.opacity=.85*(1-k);return k<1})}}
// alchemy's blue-white reaction light: short crackling arcs over a spot
function alchemyArcs(K,p,r,n=6){for(let i=0;i<few(K,n);i++)K.at(i*.03,()=>{const a=Math.random()*6.28,b=a+(Math.random()-.5)*2;bolt(K,p.clone().add(K.V(Math.cos(a)*r,.05,Math.sin(a)*r)),p.clone().add(K.V(Math.cos(b)*r*.4,.1+Math.random()*.3,Math.sin(b)*r*.4)),0x8ad8ff,{dur:.1,w:.016,branches:1,jag:.25})})}
// ---------- Edward (Fullmetal Alchemist) ----------
// Alchemic Cannon: blue alchemy light crackles over the street as it swells; the shot blasts a cone of smoke and fire
// from the muzzle, the cannon kicks, and the ball lands like a shell: crater, rock, dust
wrap('alch_cannon',(K,me,foe)=>{K.at(.36,()=>alchemyArcs(K,me.pos.clone(),1.1,8));
 K.at(1.36,()=>{const f=fwdOf(K,me),m=me.pos.clone().add(K.V(0,1.6,0)).addScaledVector(f,1);burst(K,m,0xffa040,{size:1.1,dir:f,core:0xfff0c0,ground:false,lines:false,hs:.08,shake:2.6,lamp:.5});for(let i=0;i<few(K,6);i++)K.at(i*.03,()=>dark(K,m.clone().addScaledVector(f,.3+i*.2),0x8a8480,1.2,.9,.3))});
 K.at(1.62,()=>{const p=foe.pos.clone().setY(.6);burst(K,p,0xffb050,{size:1.8,core:0xfff0c0,hs:.14,shake:3.4,lines:false,glow:.7,smokeCol:0x5a5048})})});
// Statue of Leto: each stone fist lands with a hit-stop, a ring of rock and dust bursting out from under it
wrap('spikes',(K,me,foe)=>{K.at(.45,()=>alchemyArcs(K,foe.pos.clone(),1.4,8));for(const t of [1.13,1.5])K.at(t,()=>{const p=foe.pos.clone().setY(.5);burst(K,p,0xd8ccb4,{size:1.6,core:0xffffff,hs:.12,shake:3.2,lines:false,glow:.3,lamp:0,smokeCol:0x8a8070})})});
// ---------- Shinra (Fire Force) ----------
// Devil's Footprints: his soles roar like rocket jets (fire and heat light pouring off them), he blasts off leaving
// scorched prints, and the flying kick lands in a fiery burst
wrap('devils_footprints',(K,me,foe,o,r,live)=>{K.add(K.group(),(e)=>{if(!live())return false;if(e.t<.65){me.o.updateMatrixWorld(true);for(const L of ['lL','lR']){const b=me.b[L];if(!b)continue;const p=b.localToWorld(K.V(0,-(b.userData.len||.4),0));if(Math.random()<.7)flames(K,p,.6,0xff6a1a,1)}}return e.t<.65});
 K.at(.1,()=>{if(live()){stomp(K,me,1.2);K.scorch(me.pos.clone(),.35,0x1a1210,.6,4)}});
 K.at(.62,()=>{const c=K.chest(foe),f=fwdOf(K,me);burst(K,c,0xff6a1a,{size:1.4,dir:f,core:0xffe080,hs:.12,shake:2.8,glow:.8,lamp:.6,smokeCol:0x2a1c18});flames(K,c,1.4,0xff6a1a,10)})});
// Rapid Full Throttle: rings of fire spin up his leg as it winds back, the kick throws a wheel of fire, and the hit
// erupts in flame
wrap('full_throttle',(K,me,foe,o,r,live)=>{chargeIn(K,()=>live()&&K.hand(me,'aR'),0xff8a1a,.9,{n:12,r:1.2,core:0xffe080,feet:me});
 K.at(1.1,()=>{if(live()){stomp(K,me,1.1);skid(K,me,.15,.2)}});
 K.at(1.17,()=>{const c=K.chest(foe),f=fwdOf(K,me);burst(K,c,0xff6a1a,{size:1.6,dir:f,core:0xffe080,hs:.14,shake:3,glow:.8,lamp:.6,smokeCol:0x2a1c18});flames(K,c,1.6,0xff6a1a,12);K.knock(foe,.8,.3)})});
// ---------- Sung Jinwoo (Solo Leveling): Kamish's Wrath ----------
// violet mana gathers on the fang daggers, he blurs in, and the crossed slashes rip out with violet light and a roar
// of shadow smoke
// the owner 12-21: "kamishs wrath the dragon looks blocky". The ghost dragon was built from glowing boxes; rebuild it from
// smooth shapes (rounded skull and snout, curved horns, a crest of spines, fangs, a neck that rises from behind him)
// in a spectral shader: see-through in the middle, bright violet-white at the silhouette, light streaming along it.
// Same group, same jaw hinge, so jinwoo.js still grows it, opens the jaw and lunges it with the slashes.
const {smoothDragon}=O;
wrap('kamish',(K,me,foe,o,r,live)=>{const V=0x9a5aff;
 {let dh=null;K.s.fxRoot.children.forEach(g=>{if(g.jaw&&g.isGroup)dh=g});if(dh){const tick=smoothDragon(K,dh);K.add(K.group(),(e)=>{tick(e.t);return !!dh.parent})}}chargeIn(K,()=>live()&&K.chest(me),V,.7,{n:16,r:1.6,core:0xe8d8ff,feet:me});
 K.at(.75,()=>{if(live())speedLines(K,K.chest(me),0xd8c8ff,1,10)});
 K.at(.9,()=>{const c=K.chest(foe),f=fwdOf(K,me);burst(K,c,V,{size:1.7,dir:f,core:0xf0e0ff,hs:.15,shake:3.2,smokeCol:0x1a1028});for(let i=0;i<few(K,6);i++)K.at(.04*i,()=>dark(K,c.clone().add(K.V((Math.random()-.5)*1.2,(Math.random()-.4)*.8,(Math.random()-.5)*1.2)),0x1a1028,1.5,.9,.4))})});
// ---------- Denji (Chainsaw Man) ----------
// the cross-cut lands with the saws biting: a hit-stop, sparks screaming off the chains and blood in sheets
wrap('chainsaw_man',(K,me,foe)=>{K.at(.5,()=>{const c=K.chest(foe),f=fwdOf(K,me);K.impact(.12,2.8);shock(K,c,0xffe0c0,2.2,.2,.7);speedLines(K,c,0xffffff,1,12);
 for(let i=0;i<few(K,24);i++)K.at(i*.012,()=>spark(K,c.clone().add(K.V((Math.random()-.5)*.6,(Math.random()-.3)*.6,(Math.random()-.5)*.6)),K.V((Math.random()-.5)*7,1+Math.random()*5,(Math.random()-.5)*7),i%3?0xffc060:0xffffff,.35,.2));
 for(let i=0;i<few(K,14);i++){const s=K.box(.06,.06,.06,0xa8101a);s.material=K.BM(0xa8101a,1);s.castShadow=false;s.position.copy(c);const v=K.V((Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4).addScaledVector(f,2);K.add(s,(e,dt)=>{v.y-=12*(dt||.016);s.position.addScaledVector(v,dt||.016);if(s.position.y<.16){s.position.y=.16;v.set(0,0,0)}return e.t<.9})}
 debris(K,foe.pos.clone().setY(.05),few(K,4),0x6e6252,.8,f);K.dust(foe.pos.clone(),few(K,6),.16,0xbcae94,1.2)})});
// ---------- Garou (One Punch Man): Cosmic Fear ----------
// the starry punch lands with a frozen frame and a burst of violet and white star-sparks, the ground cratered under it
wrap('garou_cosmic',(K,me,foe)=>{K.at(1.2,()=>speedLines(K,K.chest(me),0xe0d0ff,1.2,12));
 K.at(1.35,()=>{const c=K.chest(foe),f=fwdOf(K,me);burst(K,c,0x8a5aff,{size:2,dir:f,core:0xffffff,hs:.2,shake:3.8,smokeCol:0x140c24});
  for(let i=0;i<few(K,30);i++){const d=K.V(Math.random()-.5,Math.random()-.3,Math.random()-.5).normalize();const s=sprite(K,i%3?0xffffff:0xc8a8ff,.12,1);s.position.copy(c);const v=d.multiplyScalar(3+Math.random()*4);K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt||.016);v.multiplyScalar(.95);s.material.opacity=Math.max(0,1-e.t/.9)*(.6+.4*Math.sin(e.t*30+i));return e.t<.9})}})});
// ---------- Shigaraki (My Hero Academia): Decay ----------
// the ground he touches crumbles: as the decay races out, slabs burst into grey dust and grit, and when it reaches the
// enemy the whole patch under them collapses in a cloud
// the owner 12-21: "the decay lines from shigaraki on the ground just look like a bunch of stars or plus signs". The cracks
// were ten straight bars fanned out from each point. Now each crack is a jagged ribbon that wanders and forks as it
// races across the ground (dark split, pale crumbling lip), the front runs from his fingers to the enemy and bursts into a
// web under them; the slabs still heave up and crumble to dust. Same swing, timing and hit as shigaraki.js.
function crackWeb(K,p,ang,len,o={}){const T=K.T,sp=o.speed||7,w0=o.w||.07,t0=o.t0||0,life=o.life||1.6,meshes=[];
 const walk=(st,a,L,w,depth,delay)=>{const pts=[st.clone()];let c=st.clone();const n=Math.max(3,Math.ceil(L/.13));
  for(let i=1;i<=n;i++){a+=(Math.random()-.5)*(o.jag??.8);c=c.clone().add(K.V(Math.cos(a)*.13,0,Math.sin(a)*.13));pts.push(c);
   if(depth<2&&i<n-2&&Math.random()<(o.fork??.16))walk(c,a+(Math.random()<.5?-1:1)*(.5+Math.random()*.6),L*(.35+Math.random()*.25),w*.6,depth+1,delay+i*.13/sp)}
  for(const [col,ww,y] of [[0x9a9286,2.4,.021+depth*.002],[0x16110e,1,.026+depth*.002]]){const pos=[],idx=[];
   pts.forEach((q,i)=>{const nx=pts[Math.min(i+1,pts.length-1)],pv=pts[Math.max(i-1,0)],d=nx.clone().sub(pv).normalize(),nrm=K.V(-d.z,0,d.x),hw=w*ww*(1-i/pts.length*.75)/2;
    pos.push(q.x+nrm.x*hw,y,q.z+nrm.z*hw,q.x-nrm.x*hw,y,q.z-nrm.z*hw);if(i)idx.push(i*2-2,i*2-1,i*2,i*2-1,i*2+1,i*2)});
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.setDrawRange(0,0);
   const m=new T.Mesh(g,new T.MeshBasicMaterial({color:col,transparent:true,opacity:col===0x16110e?.95:.7,depthWrite:false,side:T.DoubleSide}));m.renderOrder=2;meshes.push(m);
   K.at(t0,()=>K.add(m,(e)=>{const k=clamp01((e.t-delay)*sp/L);g.setDrawRange(0,Math.floor(k*(pts.length-1))*6);if(e.t>life)m.material.opacity*=.9;if(e.t>life+.5){g.dispose();return false}return true}))}};
 walk(p.clone().setY(0),ang,len,w0,0,0);return meshes}
function slabsAt(K,p,R,n,t0,avoid=[]){const {fxBox}=S3.tj;K.at(t0,()=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,r=.4+Math.random()*(R-.4),w=.25+Math.random()*.3;const s=fxBox(K,w,.1,w*.8,[0x6a645c,0x7a746a,0x5a554e][i%3],1);s.castShadow=false;s.position.copy(p).add(K.V(Math.cos(a)*r,0,Math.sin(a)*r)).setY(.05);if(avoid.some(f=>Math.hypot(s.position.x-f.pos.x,s.position.z-f.pos.z)<.5)){s.parent&&s.parent.remove(s);continue}const d0=r/R*.3,up=.3+Math.random()*1.0,spn=Math.random()*2;
  K.add(s,(e)=>{const t=e.t-d0;if(t<0)return true;const k=ease(clamp01(t/.5));s.position.y=.05+up*k;s.rotation.set(spn*k*.6,spn*k,spn*k*.4);const c=clamp01((t-.55)/.4);s.scale.setScalar(Math.max(.01,1-c));if(c>0&&Math.random()<.3)dark(K,s.position.clone(),0xb0a898,.5,.6,.3);return t<.95})}})}
if(S3.tj&&S3.tj.swing&&S3.dk){const {swing}=S3.tj,{REST}=S3.dk;
if(S3.oomfOn&&S3.oomfOn.has('decay'))S3.moves.decay=(K,me,foe)=>{const o0=me.o,live=()=>me.o===o0;me.flags.hold=K.now()+1.7;
 swing(K,me,[[0,REST],[.25,{crouch:.55,lean:.55,aR:-.9,aRz:.1,aRf:-.2,look:.3,aL:-.3,aLz:-.2}],[1.2,{crouch:.55,lean:.55,aR:-.9,aRz:.1,aRf:-.2,look:.25,aL:-.3,aLz:-.2}],[1.5,REST]],{hold:.05,rate:16});
 K.at(.35,()=>{if(!live())return;const h=K.hand(me,'aR').setY(0),c=foe.pos.clone().setY(0),d=c.clone().sub(h),L=d.length(),a=Math.atan2(d.z,d.x);
  K.impact(.04,1);for(let i=0;i<5;i++)crackWeb(K,h,a+Math.PI*.4+i/5*Math.PI*1.2,.5+Math.random()*.5,{w:.05,speed:4});
  // the front: two main splits racing to the enemy, forking as they go
  for(const j of [-.12,.12])crackWeb(K,h,a+j,L+.3,{w:.09,speed:L/.5,jag:.55,fork:.22,life:1.6});
  slabsAt(K,h,1.0,5,0,[me,foe]);for(let i=1;i<=4;i++)slabsAt(K,h.clone().lerp(c,i/5),.7,3,i*.1,[me,foe]);
  for(let i=0;i<10;i++)K.at(i*.05,()=>{const q=h.clone().lerp(c,i/10).add(K.V((Math.random()-.5)*.6,0,(Math.random()-.5)*.6));debris(K,q.setY(.05),few(K,1),0x8a8478,.5,null);dark(K,q.clone().setY(.35),0xb0a898,1.2,.9,.5)})});
 K.at(.85,()=>{const c=foe.pos.clone().setY(0);K.knock(foe,.1,.25,0);K.impact(.12,2.6);K.flag(foe,'hold',.6);
  for(let i=0;i<8;i++)crackWeb(K,c,i/8*6.283+Math.random()*.5,1.3+Math.random()*1.1,{w:.08,speed:6,fork:.25});slabsAt(K,c,2.0,10,0,[me,foe]);
  const p=foe.pos.clone().setY(.3);for(let i=0;i<few(K,10);i++)K.at(i*.03,()=>dark(K,p.clone().add(K.V((Math.random()-.5)*2,Math.random()*.6,(Math.random()-.5)*2)),0xb0a898,2.2,1.3,.5));debris(K,p.clone().setY(.05),few(K,8),0x8a8478,1.2,null);
  // the enemy's own surface flakes away where the decay reaches them
  for(let i=0;i<few(K,14);i++)K.at(i*.03,()=>{const q=K.chest(foe).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.9,(Math.random()-.5)*.4));spark(K,q,K.V((Math.random()-.5)*1.2,.6+Math.random(),(Math.random()-.5)*1.2),i%2?0x8a8278:0xc8c0b4,.7,.06,-2)})});
 return .85}}
// ---------- Muzan (Demon Slayer): blood whips ----------
// each whip cracks through with a hit-stop, a spray of dark blood and a split in the air
wrap('blood_whip',(K,me,foe)=>{for(let i=0;i<5;i++)K.at(.48+i*.07,()=>{const c=K.chest(foe).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.5,0)),f=fwdOf(K,me);K.impact(.03,1.2+i*.2);shock(K,c,0xff5050,1.2,.14,.6);for(let j=0;j<few(K,6);j++)spark(K,c.clone(),f.clone().multiplyScalar(3+Math.random()*3).add(K.V((Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3)),j%2?0x8a0a14:0xd01a2a,.4,.15,6)})});
})();
