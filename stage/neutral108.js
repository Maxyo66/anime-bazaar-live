// #108 Neutral build payoffs on the pixel stage (the owner 12-12: neutral item builds; every new item needs its own animation).
// One animation per new Large neutral, built from the show's own design, played by whichever hero uses it. Loaded after
// neutral.js; held weapons are put away for the move like the other neutral items.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.fx||!S3.tj||!S3.dk||!S3.sai)return;const MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox}=S3.tj;const {REST}=S3.dk;const {healGlow}=S3.sai;
const hold=(K,me,d)=>{me.flags.hold=K.now()+d;me._nHold=d};
const egg=(K,r,c,x,y,z,sx=1,sy=1,sz=1)=>{const m=K.ball(r,c,x,y,z,1);m.scale.set(sx,sy,sz);m.receiveShadow=false;return m};
const glow=(m,c,o=1)=>{const T=window.THREE;m.material=new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o>=1});m.material.userData.own=true;m.castShadow=false;return m};
const dirTo=(me,foe)=>foe.pos.clone().sub(me.pos).setY(0).normalize();const sideOf=d=>d.clone().set(d.z,0,-d.x);
function inHand(K,me,obj,dur,arm='aR',at=0){const f=me.b&&me.b[arm+'f'];K.at(at,()=>{if(!f)return;obj.position.set(0,-((f.userData&&f.userData.len)||.35)-.02,0);f.add(obj);if(S3.kit&&!obj.userData.kSize){obj.userData.kSize=1;const q=new K.T.Box3(),z=new K.T.Vector3();obj.updateMatrixWorld(true);obj.traverse(m=>{if(m.isMesh){if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();q.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld))}});q.getSize(z);const L=Math.max(z.x,z.y,z.z);if(L>0&&L<.46)obj.scale.multiplyScalar(Math.min(2.6,.46/L))}});K.at(at+dur,()=>{if(obj.parent)obj.parent.remove(obj);obj.traverse(x=>{if(x.geometry)x.geometry.dispose()})});return obj}
function prop(K,obj,dur,fn){K.add(obj,(e)=>{if(fn)fn(e,obj);return e.t<dur});return obj}
function fade(obj,o){obj.traverse(m=>{if(m.isMesh&&m.material&&!Array.isArray(m.material)){if(!m.userData.nm){m.material=m.material.clone();m.material.userData.own=true;m.material.transparent=true;m.userData.nm=1;m.userData.o0=m.material.opacity}m.material.opacity=m.userData.o0*o;m.material.depthWrite=o>.95;m.material.transparent=!(o>=.999&&m.userData.o0>=1)}})}
function burst(K,p,col,n=8,sp=2.2,life=.45,sz=.06){for(let i=0;i<n;i++){const s=fxBox(K,sz,sz,sz*2.2,col,.95);s.position.copy(p);const v=new K.T.Vector3(Math.random()-.5,Math.random()*.9,Math.random()-.5).normalize().multiplyScalar(sp*(.6+Math.random()*.6));s.lookAt(p.clone().add(v));K.add(s,(e)=>{s.position.addScaledVector(v,e.dt);v.y-=6*e.dt;s.material.opacity=.95*(1-e.t/life);return e.t<life})}}
function camAxes(K){const cm=S3._st&&S3._st().cam;if(!cm)return [K.V(1,0,0),K.V(0,0,1)];return [K.V().setFromMatrixColumn(cm.matrixWorld,0).setY(0).normalize(),K.V().setFromMatrixColumn(cm.matrixWorld,2).setY(0).normalize()]}
function disc(K,r0,r1,col,op,seg=40){const m=new K.T.Mesh(new K.T.RingGeometry(r0,r1,seg),K.BM(col,op));m.material.side=K.T.DoubleSide;m.material.depthWrite=false;m.castShadow=false;return m}
const HELD=['grip','grip2','gripR','gripL','dR','dL','para','gun','gR','gL','shield','staff','cane','scythe','book','weapon','sword','excal'];
const stow=(K,me,d)=>{const b=me.b;if(!b)return;const hid=[];for(const k of HELD){const o=b[k];if(o&&o.isObject3D&&o.visible&&!hid.includes(o)){o.visible=false;hid.push(o)}}if(hid.length)K.at(d,()=>{for(const o of hid)if(me.b===b)o.visible=true})};

// Gate of Babylon (Fate/Zero): Gilgamesh's treasury. Golden ripples open in the air behind the hero, each one pushing
// out the point of a different treasure (sword, spear, axe, halberd); they launch point-first at the enemy one after
// another and burst on impact in golden sparks
const BAB_W=[ // [blade length, blade width, guard width, blade colour, kind]
 [.9,.07,.26,0xd8dde8,'sword'],[1.1,.05,.12,0xc8ccd8,'spear'],[.7,.2,.1,0xb8bcc8,'axe'],[1.0,.09,.3,0xe8d070,'sword'],[1.05,.06,.18,0xd0d4e0,'halberd'],[.85,.08,.22,0xf0e0a0,'sword']];
function babWeapon(K,w){const [L,W,G,C,k]=w,g=K.group();const hilt=K.box(.035,.035,.28,0x5a3a20,0,0,-.14);const gd=K.box(G,.05,.05,0xe8c050,0,0,.0);g.add(hilt,gd,K.ball(.04,0xe8c050,0,0,-.3,1));
 if(k==='spear'||k==='halberd'){g.add(K.cyl(.025,.025,L,0x6a4a2a,0,0,L*.5));g.children[g.children.length-1].rotation.x=Math.PI/2;const tip=K.cone(.06,.3,C,0,0,L+.12,4);tip.rotation.x=Math.PI/2;g.add(tip);if(k==='halberd')g.add(K.box(.02,.26,.2,C,0,.1,L-.05))}
 else if(k==='axe'){g.add(K.cyl(.03,.03,L,0x6a4a2a,0,0,L*.5));g.children[g.children.length-1].rotation.x=Math.PI/2;g.add(K.box(.02,.34,.24,C,0,.12,L-.08));const tip=K.cone(.03,.12,C,0,0,L+.05,4);tip.rotation.x=Math.PI/2;g.add(tip)}
 else{g.add(K.box(W*.3,W,L,C,0,0,L*.5+.03),K.box(W*.12,W*.4,L*.95,0xfff6d8,0,W*.2,L*.5+.03));const tip=K.cone(W*.5,.16,C,0,0,L+.1,4);tip.rotation.x=Math.PI/2;tip.rotation.z=Math.PI/4;g.add(tip)}
 return g}
MV.gate_babylon=(K,me,foe)=>{hold(K,me,2.2);const d=dirTo(me,foe),sd=sideOf(d),n=Math.max(3,Math.min(6,(me._casts||4)));K.pose(me,{aR:-1.6,aRz:.5,aRf:-.1,aL:-.2,aLz:-.3,look:.1,lean:-.05},2.2);
 const T=K.chest(foe);let hit=0;const [cr,cf]=camAxes(K);
 for(let i=0;i<n;i++){const a=(i-(n-1)/2)*.55,P=me.pos.clone().addScaledVector(cf,-1.1).addScaledVector(cr,a*1.8).setY(2.3+Math.abs(Math.sin(i*1.7))*.8);
  const rip=disc(K,.16,.5,0xffd24a,0);const rin=disc(K,.36,.42,0xfff0a0,0);const rc=disc(K,.0,.16,0xfff6c8,0,24);rip.add(rc);rip.add(rin);rip.position.copy(P);rip.lookAt(T);const t0=.08+i*.1;
  K.add(rip,(e)=>{const o=clamp01((e.t-t0)/.15)*(1-clamp01((e.t-t0-1.25)/.25));rip.material.opacity=.45*o;rin.material.opacity=.9*o;rc.material.opacity=.25*o;rin.scale.setScalar(1+.12*Math.sin(e.t*18+i));rip.rotation.z+=e.dt*2;return e.t<t0+1.55});
  const w=babWeapon(K,BAB_W[i%BAB_W.length]);w.scale.setScalar(1.6);w.position.copy(P);w.lookAt(T);const fire=.55+i*.13,fl=.22,dir=T.clone().sub(P);
  K.add(w,(e)=>{if(e.t<t0+.1){w.visible=false;return true}w.visible=true;if(e.t<fire){const k=ease(clamp01((e.t-t0-.1)/.3));w.position.copy(P).addScaledVector(dir.clone().normalize(),-.9+k*.9);return true}
   const k=clamp01((e.t-fire)/fl);w.position.copy(P).addScaledVector(dir,k);if(k>=1){if(!w.userData.hit){w.userData.hit=1;K.impact(.05,1.2);burst(K,T,0xffd84a,9,2.4,.4,.05);K.ring(T,0xfff0a0,.3,.05,.15);if(i===0)K.knock(foe,.25,.05)}return false}return true});
  if(i===0)hit=fire+fl}
 K.at(2.0,()=>K.pose(me,REST,.3));return hit};

// Evangelion Unit-01 (Neon Genesis Evangelion): the towering purple-and-green Eva rises behind the hero, umbilical cable
// trailing from its back, eyes lit; it draws the Progressive Knife from its shoulder pylon and drives it down at the
// enemy (a giant, like the show: it dwarfs the fighters)
function eva(K){const P=0x6a3ab8,G=0x8ae04a,DK=0x2a2040,O=0xff8a2a,g=K.group(),S=2.2;
 const box=(w,h,d,c,x,y,z)=>K.box(w*S,h*S,d*S,c,x*S,y*S,z*S);
 for(const s of [-1,1]){g.add(box(.13,.5,.15,P,s*.11,.28,0),box(.11,.42,.13,P,s*.11,.72,0),box(.14,.05,.2,G,s*.11,.04,.03))}
 g.add(box(.36,.22,.2,P,0,1.05,0),box(.3,.32,.22,P,0,1.33,0),box(.22,.1,.035,G,0,1.22,.1025),box(.06,.3,.02,DK,0,1.35,.115));
 const pyl=[];for(const s of [-1,1]){const p=box(.2,.3,.28,P,s*.29,1.54,0);p.rotation.z=s*-.25;g.add(p);pyl.push(p);g.add(box(.04,.18,.02,G,s*.3,1.5,.12))}
 // A single skinned, layered cervical boot; its base seats inside the thorax and the top inside the helmet.
 const hd=K.group();hd.position.set(0,1.72*S,0);
 const T=K.T,rings=[
  [3.219,.201,.157,-.019,0,0x493471],[3.296,.207,.157,-.022,0,0x5b4185],
  [3.365,.151,.120,-.023,.08,0x4c3671],[3.424,.120,.104,-.028,.19,0x34274d],
  [3.473,.128,.106,-.028,.32,0x483062],[3.513,.111,.096,-.027,.43,0x3a2856],
  [3.581,.100,.090,-.022,.67,0x43305b],[3.730,.081,.079,-.010,1,0x332542]
 ];
 const ns=12,np=new Float32Array(rings.length*ns*3),nc=new Float32Array(np.length),ni=[],ng=new T.BufferGeometry(),nv=K.V(),nw=K.V();
 const pa=new T.BufferAttribute(np,3).setUsage(T.DynamicDrawUsage);
 for(let k=0;k<rings.length;k++){
  const shade=new T.Color(rings[k][5]);
  for(let i=0;i<ns;i++){
   const j=k*ns+i;
   shade.toArray(nc,j*3);
   if(k<rings.length-1){const n=k*ns+(i+1)%ns;ni.push(j,n,j+ns,n,n+ns,j+ns);}
  }
 }
 const tipRing=(rings.length-1)*ns;
 for(let i=1;i<ns-1;i++)ni.push(0,i+1,i,tipRing,tipRing+i,tipRing+i+1);
 ng.setIndex(ni);ng.setAttribute('position',pa);ng.setAttribute('color',new T.BufferAttribute(nc,3));
 const nm=K.M(0xffffff).clone();nm.vertexColors=true;nm.side=T.DoubleSide;nm.userData.own=true;
 const neck=new T.Mesh(ng,nm);neck.userData.evaCervical=true;neck.receiveShadow=false;neck.frustumCulled=false;
 const syncNeck=()=>{
  for(let k=0;k<rings.length;k++){
   const [y,rx,rz,z,w]=rings[k];
   for(let i=0;i<ns;i++){
    const a=2*Math.PI*(i+.5)/ns;
    nv.set(rx*Math.cos(a),y,z+rz*Math.sin(a));
    nw.copy(nv).sub(hd.position).applyQuaternion(hd.quaternion).add(hd.position);
    nv.lerp(nw,w);pa.setXYZ(k*ns+i,nv.x,nv.y,nv.z);
   }
  }
  pa.needsUpdate=true;ng.computeVertexNormals();
 };
 syncNeck();g.add(neck,hd);
 hd.add(K.box(.16*S,.18*S,.18*S,P,0,0,0),K.box(.11*S,.07*S,.16*S,P,0,-.1*S,.07*S),K.box(.12*S,.03*S,.12*S,G,0,-.135*S,.08*S),K.box(.17*S,.04*S,.05*S,G,0,.02*S,-.07*S));const horn=K.cone(.025*S,.3*S,0xe8e0f0,0,.2*S,.1*S,4);horn.rotation.x=-.7;hd.add(horn);for(const s of [-1,1])hd.add(K.box(.02*S,.12*S,.12*S,G,s*.085*S,-.02*S,.02*S));
 const eyes=[];for(const s of [-1,1]){const e=glow(egg(K,.025*S,0xe8ff80,s*.05*S,.02*S,.1*S,1,.7,.5),0xe8ff80);hd.add(e);eyes.push(e)}
 const arms={};for(const s of [-1,1]){const sh=K.group();sh.position.set(s*.27*S,1.42*S,0);const up=K.box(.1*S,.36*S,.11*S,P,0,-.18*S,0),fo=K.group();fo.position.set(0,-.36*S,0);fo.add(K.box(.09*S,.34*S,.1*S,P,0,-.17*S,0),K.box(.1*S,.08*S,.11*S,G,0,-.34*S,0));sh.add(up,fo);g.add(sh);arms[s]=[sh,fo]}
 const knife=K.group(K.box(.05*S,.05*S,.18*S,DK,0,0,0),K.box(.02*S,.07*S,.36*S,0xc8ccd4,0,0,.26*S),glow(K.box(.022*S,.02*S,.36*S,O,0,-.035*S,.26*S),O,.9));knife.position.set(0,-.36*S,.03*S);knife.scale.setScalar(1.6);arms[1][1].add(knife);arms[-1][1].add(knife.clone());
 g.userData={arms,eyes,hd,syncNeck};
 // EVA is an attack prop, not flagged as a regular fighter. Give its model the same local surface policy:
 // keep diffuse directional shading, outline, and floor casting, but don't sample the tiny shadow map on armor.
 g.traverse(m=>{if(m.isMesh){m.receiveShadow=false;m.castShadow=!m.material.transparent}});
 return g}

// The loadout adapter sets this visual-only flag after the real right-neighbor charge resolves.
// Stock Cable and Unit-01 attacks retain their own clocks. A live Unit-01 is reused if present.
const EVA_ON_STAGE=new WeakMap(),CABLE_ON_STAGE=new WeakMap();
function cableEvaStage(K,me,foe){
 const prior=me.flags.hold||0;hold(K,me,1.4);me.flags.hold=Math.max(prior,me.flags.hold);stow(K,me,1.4);
 const d=dirTo(me,foe),sd=sideOf(d),base=me.pos.clone().addScaledVector(d,-.93).addScaledVector(sd,1.15).setY(0);
 const viewYaw=S3.view?.yaw??Math.PI/4;
 const scene=K.group(),standby=eva(K);scene.userData.comboKind='cableEva';scene.add(standby);
 standby.rotation.y=viewYaw+(me.key==='a'?.82:-.82);standby.position.copy(base).setY(-4.3);
 standby.userData.evaStandby=true;const link={scene,standby,taken:false};CABLE_ON_STAGE.set(me,link);
 for(const side of [-1,1])standby.userData.arms[side][1].children.at(-1).visible=false;
 const lead=K.group();scene.add(lead);
 // One continuous tube, using reusable dynamic vertices, and one travelling connector.
 const T=K.T,N=32,R=8,verts=new Float32Array((N+1)*R*3),inds=[];
 for(let i=0;i<N;i++)for(let j=0;j<R;j++){
  const a=i*R+j,b=i*R+(j+1)%R;inds.push(a,b,a+R,b,b+R,a+R);
 }
 const tg=new T.BufferGeometry(),tp=new T.BufferAttribute(verts,3);tp.setUsage(T.DynamicDrawUsage);
 tg.setAttribute('position',tp);tg.setIndex(inds);tg.userData.own=true;
 const shell=new T.Mesh(tg,new T.MeshBasicMaterial({color:0x424958,side:T.DoubleSide}));shell.material.userData.own=true;
 shell.castShadow=false;shell.frustumCulled=false;lead.add(shell);
 const tip=K.group(
  K.box(.205,.205,.23,0x3a404e,0,0,-.071),K.box(.22,.22,.052,0x81868c,0,0,-.148),
  K.box(.133,.138,.072,0xc9793b,0,0,.066)
 );lead.add(tip);
 const line=K.group();scene.add(line);
 const flashers=[.11,.15,.11].map(s=>glow(K.ball(s,0xb8edba,0,0,0,1),0xb8edba,.72));
 const chest=glow(K.box(.41,.178,.029,0xc3fb9e,0,0,0),0xc3fb9e,.28);
 const visor=glow(K.box(.25,.077,.026,0xd9ffb8,0,0,0),0xd9ffb8,.46);
 line.add(chest,visor,...flashers);
 const pt0=K.V(),pt1=K.V(),pt2=K.V(),pt3=K.V(),pA=K.V(),pB=K.V(),v=K.V(),port=K.V(),normal=K.V(),binormal=K.V(),upA=K.V(0,1,0),north=K.V(0,0,1);
 const curve=new K.T.CatmullRomCurve3([pt0,pt1,pt2,pt3]);
 const follow=(m,h,x,y,z)=>{h.localToWorld(m.position.set(x,y,z));h.getWorldQuaternion(m.quaternion);};
 K.add(scene,e=>{
  const t=e.t;if(t>=1.3){if(link.reserved&&!link.taken&&t<1.58&&me.next?.id==='eva01'){lead.visible=line.visible=false;scene.userData.cableTrace=null;return true}if(CABLE_ON_STAGE.get(me)===link)CABLE_ON_STAGE.delete(me);return false;}
  const live=EVA_ON_STAGE.get(me),active=live?.parent?live:null,E=active||standby;if(link.taken&&!active)return false;
  if(!link.taken)standby.visible=!active;
  const entry=ease(clamp01(t/.31)),out=ease(clamp01((t-1.07)/.23)),up=ease(clamp01((t-.60)/.17))*(1-out);
  if(!link.taken){standby.position.copy(base).setY(-4.2*(1-entry)-1.2*(link.reserved?0:out));
  standby.userData.hd.rotation.x=.16-.26*up;standby.userData.syncNeck();
  for(const k of [-1,1]){
   const [arm,fore]=standby.userData.arms[k];arm.rotation.x=-.10-.19*up;arm.rotation.z=k*(.12+.11*up);fore.rotation.x=-.14-.23*up;
  }
  }
  // Back port at the original built-scale upper thorax (body extends to Z=-.242).
  E.updateMatrixWorld(true);
  if(E.userData.umbilicalSide==null){
   const cam=S3._st?.()?.cam;E.userData.umbilicalSide=cam?Math.sign(E.worldToLocal(cam.position.clone()).x)||1:(me.key==='a'?-1:1);
  }
  const near=E.userData.umbilicalSide;
  E.localToWorld(port.set(.234*near,3.01,-.348));
  E.localToWorld(pt0.set(1.85*near,.035,-1.48));pt0.y=.065;
  E.localToWorld(pt1.set(1.55*near,.14,-1.22));pt1.y=Math.max(.11,pt1.y);
  E.localToWorld(pt2.set(.238*near,2.99,-.86));pt2.y=Math.max(.24,pt2.y);
  pt3.copy(port);
  const reveal=ease(clamp01((t-.12)/.36)),retract=ease(clamp01((t-1.04)/.26));
  const reach=reveal*(1-retract),alpha=1-ease(clamp01((t-1.21)/.09)),latch=t>=.48&&t<=1.04;
  lead.visible=entry>.27&&reach>.009&&alpha>.015;
  if(lead.visible){
   curve.getPoint(reach,tip.position);curve.getTangent(reach,v);
   tip.quaternion.setFromUnitVectors(north,v);
   tip.scale.setScalar(.4+.6*ease(clamp01(reach/.13)));
   const end=Math.max(0,reach-.023);
   for(let i=0;i<=N;i++){
    const u=end*i/N;curve.getPoint(u,pA);curve.getTangent(u,v);
    normal.crossVectors(v,upA).normalize();binormal.crossVectors(v,normal).normalize();
    const rad=.063*alpha*(.56+.44*ease(clamp01(i/5)));
    for(let j=0;j<R;j++){
     const a=j/R*2*Math.PI,k=(i*R+j)*3;
     pB.copy(pA).addScaledVector(normal,rad*Math.cos(a)).addScaledVector(binormal,rad*Math.sin(a));
     verts[k]=pB.x;verts[k+1]=Math.max(.015,pB.y);verts[k+2]=pB.z;
    }
   }
   tp.needsUpdate=true;
  }
  const power=ease(clamp01((t-.59)/.24))*(1-.52*ease(clamp01((t-.91)/.29)))*(1-ease(clamp01((t-1.20)/.10)));
  follow(chest,E,0,2.70,.275);follow(visor,E.userData.hd,0,.047,.244);
  chest.visible=power>.02;chest.material.opacity=power*.81;
  visor.visible=power>.22;visor.material.opacity=power*.78;
  flashers.forEach((m,j)=>{
   const p=(t-.47-j*.045)/.20;
   m.visible=p>=0&&p<=1&&latch;if(!m.visible)return;
   curve.getPoint(p,m.position);m.material.opacity=.78*Math.sin(Math.PI*(.16+p*.79));
  });
  if(out>0&&!active&&!link.taken&&!link.reserved)fade(standby,1-out);
  scene.userData.cableTrace={t,reach,latch,power,active:!!active,evaCount:active?1:+standby.visible,
   gap:tip.position.distanceTo(port),forward:cableSideMarker(me.key)};
  return true;
 });
 return 0;
}
const cableSideMarker=key=>key==='a'?1:-1;
const originalStageUse=S3.use;
S3.use=(key,id,o,...rest)=>{
 if(id!=='eva01'||o?.comboKind!=='evaPowered')return originalStageUse(key,id,o,...rest);
 const me=S3._st?.()?.f[key],pending=me&&CABLE_ON_STAGE.get(me);
 const cue=originalStageUse(key,id,o,...rest);
 if(pending?.scene.parent&&!pending.taken&&me.next?.id==='eva01')pending.reserved=true;
 return cue;
};
const stockCable=S3.sai.legacyUmbilicalCable;
MV.umbilical=(K,me,foe,o,...rest)=>o?.comboKind==='cableEva'?cableEvaStage(K,me,foe):stockCable(K,me,foe,o,...rest);


// Powered Unit-01: a presentation-only variation of the real EVA card's 1.23s strike.
function evaPoweredStage(K,me,foe){
 const d=dirTo(me,foe),sd=sideOf(d),pending=CABLE_ON_STAGE.get(me),live=EVA_ON_STAGE.get(me);
 const take=!!pending?.scene.parent&&!live?.parent&&pending.standby.parent===pending.scene;
 const E=take?pending.standby:eva(K),base=me.pos.clone().addScaledVector(d,-.9).addScaledVector(sd,1.7).setY(0);
 const yaw=Math.atan2(d.x,d.z),origin=take?E.position.clone():base.clone().setY(-4.2),angle=take?E.rotation.y:yaw;
 const turn=Math.atan2(Math.sin(yaw-angle),Math.cos(yaw-angle)),T=K.T;
 if(take){pending.taken=true;pending.standby.removeFromParent();fade(E,1);}
 E.userData.evaStandby=false;E.userData.evaPowered=true;E.userData.handoff=take;
 E.position.copy(origin);E.rotation.y=angle;EVA_ON_STAGE.set(me,E);
 for(const side of [-1,1])E.userData.arms[side][1].children.at(-1).visible=false;
 hold(K,me,2.8);K.pose(me,{aR:-.4,aRz:.3,aL:-.4,aLz:-.3,look:.25,crouch:.1},2.8);
 const HD=E.userData.hd;
 const pose0={x:HD.rotation.x,y:HD.rotation.y,arms:[-1,1].map(k=>{
  const [a,f]=E.userData.arms[k];return [a.rotation.x,a.rotation.z,f.rotation.x];
 })};
 const charge=glow(K.ball(.105,0xc7ff9b,0,-.055,.236,1),0xc7ff9b,0);
 charge.visible=false;HD.add(charge);
 const aim=K.V(),target=K.V(),from=K.V();
 prop(K,E,2.75,e=>{
  const t=e.t;
  const enter=ease(clamp01(t/(take?.44:.49)));
  const incoming=ease(clamp01((t-.65)/.41)),hit=ease(clamp01((t-1.23)/.10)),recover=ease(clamp01((t-1.52)/.55));
  const dx=foe.pos.x-E.position.x,dz=foe.pos.z-E.position.z;
  E.position.copy(origin).lerp(base,enter);
  E.rotation.y=angle+turn*enter;
  for(const side of [-1,1]){
   const [arm,fore]=E.userData.arms[side],p=pose0.arms[side===-1?0:1],blend=take?enter:1;
   arm.rotation.x=p[0]+(-.13-.38*incoming+.25*hit+.22*recover-p[0])*blend;
   arm.rotation.z=p[1]+(side*(.20+.18*incoming-.19*recover)-p[1])*blend;
   fore.rotation.x=p[2]+(-.16-.43*incoming+.28*recover-p[2])*blend;
  }
  E.rotation.x=.095*incoming-.13*hit+.035*recover;
  HD.rotation.x=pose0.x+(.16+.30*incoming-.12*hit-.28*recover-pose0.x)*(take?enter:1);
  HD.rotation.y=Math.atan2(Math.sin(Math.atan2(dx,dz)-E.rotation.y),Math.cos(Math.atan2(dx,dz)-E.rotation.y))*.22*incoming;E.userData.syncNeck();
  const carried=.22*ease(clamp01(t/.23))*(1-ease(clamp01((t-.80)/.42)));
  const seed=(carried+ease(clamp01((t-.63)/.60)))*(1-ease(clamp01((t-1.245)/.22)));
  charge.visible=seed>.02;charge.scale.setScalar(.31+seed*.80);charge.material.opacity=.68*seed;
  const iris=ease(clamp01(t/.22));
  for(const eye of E.userData.eyes)eye.material.color.setHSL(.195+.035*iris,.90,.60+.02*iris+.23*seed);
  if(t>2.35)fade(E,1-clamp01((t-2.35)/.35));
 });
 K.at(.15,()=>{if(!take)K.flatRing(base.clone().setY(.05),0xb0a090,1.6,.25,.5)});
 K.at(1.23,()=>{
  if(!E.parent)return;
  const b=K.group();b.userData.evaPoweredBeam=true;
  const ray=(r,c,a)=>glow(new T.Mesh(new T.CylinderGeometry(r*.65,r,1,14),K.BM(c,a)),c,a);
  const fringe=ray(.30,0x8defac,.34),inner=ray(.17,0xd9ffa4,.86),core=ray(.085,0xfffee1,.97);
  const tip=glow(K.ball(.245,0xe5ffd6,0,0,0,1),0xe5ffd6,.86);
  const source=glow(K.ball(.165,0xeaffc1,0,0,0,1),0xeaffc1,.86);
  fringe.renderOrder=1;inner.renderOrder=2;core.renderOrder=3;b.add(fringe,inner,core,tip,source);
  const axes=K.V(0,1,0),q=new T.Quaternion();
  K.add(b,(e)=>{
   if(!E.parent||e.t>=.30)return false;
   E.updateMatrixWorld(true);HD.localToWorld(from.set(0,-.056,.249));
   target.copy(K.chest(foe));aim.copy(target).sub(from);
   const L=aim.length();if(L<.02)return true;
   q.setFromUnitVectors(axes,aim.multiplyScalar(1/L));
   const f=1-ease(clamp01((e.t-.08)/.22)),on=ease(clamp01(e.t/.06)),width=(.39+.61*on)*f;
   for(const [m,o] of [[fringe,.34],[inner,.86],[core,.97]]){
    m.quaternion.copy(q);m.position.copy(from).lerp(target,.50);m.scale.set(width,L,width);m.material.opacity=o*f;
   }
   tip.position.copy(target);tip.scale.setScalar((.36+.69*on)*f);tip.material.opacity=.86*f;
   source.position.copy(from);source.scale.setScalar(width);source.material.opacity=.86*f;
   b.userData.beamTrace={from:from.toArray(),to:target.toArray(),length:L,handoff:take};
   return true;
  });
  const contact=K.chest(foe);K.impact(.30,3.2);burst(K,contact,0xc8fb86,10,2.6,.45,.06);
  K.ring(contact,0xd9ffaa,.5,.08,.2);K.knock(foe,.5,.15);
 });
 K.at(2.5,()=>K.pose(me,REST,.3));return 1.23;
}

MV.eva01=(K,me,foe,o)=>{if(o?.comboKind==='evaPowered')return evaPoweredStage(K,me,foe);hold(K,me,2.8);const d=dirTo(me,foe),sd=sideOf(d);const E=eva(K);EVA_ON_STAGE.set(me,E);const P0=me.pos.clone().addScaledVector(d,-.9).addScaledVector(sd,1.7).setY(0);
 E.rotation.y=Math.atan2(d.x,d.z);K.pose(me,{aR:-.4,aRz:.3,aL:-.4,aLz:-.3,look:.25,crouch:.1},2.8);const [sh,fo]=E.userData.arms[1];
 const P1=foe.pos.clone().addScaledVector(d,-1.45).addScaledVector(sd,1.0).setY(0);
 prop(K,E,2.75,(e)=>{const k=ease(clamp01(e.t/.5));E.position.copy(P0).setY(-4.2*(1-k));const lit=.6+.4*Math.sin(e.t*14);for(const y of E.userData.eyes)y.material.color.setHSL(.2,1,.55+.2*lit);
  const a=clamp01((e.t-.6)/.35),b=clamp01((e.t-1.05)/.18),c=clamp01((e.t-1.5)/.4);sh.rotation.x=-2.7*ease(a)+2.1*ease(b)+.6*ease(c);fo.rotation.x=-.9*ease(a)+.9*ease(b);const L=ease(clamp01((e.t-.85)/.35))*(1-ease(c));E.position.lerp(P1.clone().setY(E.position.y),L);E.userData.hd.rotation.x=.25*ease(b);E.userData.syncNeck();E.rotation.x=.18*ease(b)*(1-ease(c));const[sh2,fo2]=E.userData.arms[-1];sh2.rotation.x=sh.rotation.x*.6;fo2.rotation.x=fo.rotation.x;
  if(e.t>2.35)fade(E,1-clamp01((e.t-2.35)/.35))});
 K.at(.15,()=>K.flatRing(P0.clone().setY(.05),0xb0a090,1.6,.25,.5));K.at(1.23,()=>{const T=K.chest(foe);K.impact(.3,3.2);burst(K,T,0xff9a3a,10,2.6,.45,.06);spray(K,T,0x9a1020,1.1);K.ring(T,0xffc080,.5,.08,.2);K.knock(foe,.5,.15)});K.at(2.5,()=>K.pose(me,REST,.3));return 1.23};

// Chaliapin Steak Don (Food Wars!): Soma's donburi: a bowl of rice under seared steak slices and a heap of sweet
// minced onion. The hero eats from it; a warm golden glow of healing and the overflow hardens into a shield
MV.chaliapin=(K,me,foe)=>{hold(K,me,1.9);const [cr,cf]=camAxes(K);const bw=K.group();
 bw.add(K.cyl(.17,.11,.15,0x1a1a20,0,.075,0,18),K.cyl(.175,.175,.02,0x8a2020,0,.15,0,18),K.cyl(.16,.16,.03,0xf4f0e4,0,.165,0,18));
 for(let i=0;i<5;i++){const s=K.box(.11,.022,.05,0x7a3a1e,-.08+i*.04,.19,.02-i*.01);s.rotation.y=.5;s.rotation.z=.15;s.add(K.box(.11,.006,.05,0xb0603a,0,.012,0));bw.add(s)}
 for(let i=0;i<9;i++)bw.add(egg(K,.022,0xd8c080,-.05+Math.random()*.1,.215,-.03+Math.random()*.08,1,.5,1));
 bw.add(K.box(.008,.008,.34,0x8a5a2a,.08,.26,-.05),K.box(.008,.008,.34,0x8a5a2a,.1,.26,-.03));bw.children.slice(-2).forEach(c=>{c.rotation.x=.9;c.rotation.y=-.4});
 const P=me.pos.clone().addScaledVector(cr,.95).addScaledVector(cf,.35).setY(.95);prop(K,bw,1.8,(e,o)=>{o.position.copy(P);o.scale.setScalar(Math.max(.01,2.2*ease(clamp01(e.t/.2))));fade(o,1-clamp01((e.t-1.5)/.3))});
 for(let i=0;i<5;i++)K.at(.1+i*.15,()=>{const s=egg(K,.06,0xffffff,P.x+(Math.random()-.5)*.2,P.y+.5,P.z);s.material=K.BM(0xffffff,.45);s.material.depthWrite=false;K.add(s,(e)=>{s.position.y+=e.dt*.6;s.scale.setScalar(1+e.t*2.2);s.material.opacity=.45*(1-e.t/.8);return e.t<.8})});
 K.at(.35,()=>K.pose(me,{aR:-1.35,aRz:-.3,aRf:-2.1,aL:-.9,aLz:.2,aLf:-1.2,look:-.1},1.2));K.at(1.0,()=>{healGlow(K,me,0xffd890,0,.8,.5);const sh=S3.kit.mesh(new S3.kit.T.SphereGeometry(.85,32,20),S3.kit.bubble(0xffe0a0,0));sh.material.depthWrite=false;K.add(sh,(e)=>{sh.position.copy(me.pos).setY(.9);sh.scale.set(1,1.25,1);sh.material.opacity=.3*Math.sin(clamp01(e.t/.7)*Math.PI);return e.t<.7})});
 K.at(1.6,()=>K.pose(me,REST,.3));return 0};

// The Seven Dragon Balls (Dragon Ball): seven orange crystal spheres, each with its own number of red stars (one to
// seven), rise and circle the hero, glowing brighter as they gather, and a golden barrier forms around them
MV.dragon_balls=(K,me,foe)=>{hold(K,me,1.9);K.pose(me,{aR:-.6,aRz:.6,aRf:-.3,aL:-.6,aLz:-.6,aLf:-.3,look:.15},1.9);const g=K.group(),balls=[];
 for(let i=0;i<7;i++){const b=glow(egg(K,.2,0xffa020,0,0,0),0xffa020,.95);const n=i+1;for(let j=0;j<n;j++){const a=j/n*Math.PI*2,r=n>1?.085:0;const st=glow(K.cone(.034,.03,0xe02010,Math.cos(a)*r,Math.sin(a)*r,.19,5),0xe02010);st.rotation.x=Math.PI/2;b.add(st)}
  b.add(glow(egg(K,.07,0xfff0c0,-.06,.08,.14,1,1,.4),0xfff0c0,.8));g.add(b);balls.push(b)}
 prop(K,g,1.85,(e)=>{g.position.copy(me.pos);balls.forEach((b,i)=>{const a=i/7*Math.PI*2+e.t*2.2,k=ease(clamp01((e.t-i*.06)/.4));b.position.set(Math.sin(a)*1.15,.35+k*1.0+Math.sin(e.t*4+i)*.06,Math.cos(a)*.85);b.quaternion.copy(S3._st().cam.quaternion);b.scale.setScalar(Math.max(.01,k*1.3))});fade(g,1-clamp01((e.t-1.55)/.3))});
 K.at(.9,()=>{const sh=S3.kit.mesh(new S3.kit.T.SphereGeometry(1.0,32,20),S3.kit.bubble(0xffc040,0));sh.material.depthWrite=false;K.add(sh,(e)=>{sh.position.copy(me.pos).setY(.95);sh.scale.set(1,1.15,1);sh.material.opacity=.32*Math.sin(clamp01(e.t/.8)*Math.PI);return e.t<.8});K.flatRing(me.pos.clone().setY(.05),0xffd060,1.3,.15,.5)});
 K.at(1.7,()=>K.pose(me,REST,.3));return 0};

// Purgatory Armor (Fairy Tail): Erza's requip in a flash of light into the black, spiked armor of purgatory, and its
// huge spiked club; one crushing overhead blow, the strength of the armor (its Shield) going into the hit
MV.purgatory_armor=(K,me,foe)=>{hold(K,me,2.0);const d=dirTo(me,foe);const BK=0x4a4656,SP=0xc8c4d4,g=K.group();
 for(const s of [-1,1]){const pd=K.box(.32,.1,.26,BK,s*.24,1.32,0);pd.rotation.z=s*-.3;g.add(pd);for(let i=0;i<3;i++){const c=K.cone(.035,.24,SP,s*(.26+i*.06),1.42,(-.08+i*.08),4);c.rotation.z=s*-.7;g.add(c)}}
 g.add(K.box(.36,.34,.26,BK,0,1.08,0),K.box(.38,.06,.28,0x4a4050,0,.92,0));for(let i=0;i<4;i++){const c=K.cone(.03,.16,SP,-.12+i*.08,1.15,.14,4);c.rotation.x=Math.PI/2;g.add(c)}
 const T=K.chest(foe);
 K.at(0,()=>{const fl=new K.T.Mesh(new K.T.SphereGeometry(.7,16,12),K.BM(0xffffff,0));fl.material.depthWrite=false;K.add(fl,(e)=>{fl.position.copy(me.pos).setY(1);fl.scale.setScalar(1+e.t*1.5);fl.material.opacity=.7*(1-e.t/.3);return e.t<.3})});
 prop(K,g,1.95,(e)=>{g.position.copy(me.pos);g.rotation.y=me.o.rotation.y;fade(g,clamp01((e.t-.1)/.12)*(1-clamp01((e.t-1.65)/.3)))});
 const club=K.group(K.cyl(.035,.035,.55,0x3a3040,0,0,.27),K.cyl(.16,.11,.75,BK,0,0,.9));club.children[0].rotation.x=club.children[1].rotation.x=Math.PI/2;for(let i=0;i<18;i++){const a=(i%6)/6*Math.PI*2+(Math.floor(i/6)%2)*.5,z=.62+Math.floor(i/6)*.25;const c=K.cone(.05,.2,SP,Math.cos(a)*.2,Math.sin(a)*.2,z,4);c.rotation.z=a-Math.PI/2;club.add(c)}
 club.scale.setScalar(1.2);inHand(K,me,club,1.5,'aR',.2);
 swing(K,me,[[0,REST],[.2,{aR:-.3,aRz:.2}],[.5,{aR:-2.9,aRz:.3,aRf:-.3,aL:-2.5,aLz:-.2,lean:-.2,crouch:.1}],[.75,{aR:-.7,aRz:-.1,aRf:-.1,aL:-.8,lean:.45,crouch:.4},'snap'],[1.5,REST]],{rate:24});
 K.at(.75,()=>{K.impact(.22,2.8);burst(K,T,0xc0b8d0,10,2.6,.45,.07);spray(K,T,0x9a1020,.9);K.flatRing(foe.pos.clone().setY(.05),0xb0a090,1.4,.2,.45);K.knock(foe,.5,.1)});return .75};

// The Clow Book (Cardcaptor Sakura): the red book with the gold sun-and-moon seal floats open; the golden Clow
// magic circle (sun, crescent moon, star rings) turns under the hero and the Clow Cards fly out and strike the enemy
MV.clow_book=(K,me,foe)=>{hold(K,me,2.1);const d=dirTo(me,foe),sd=sideOf(d);const bk=K.group();const R=0xc82838,GD=0xe8c050;
 const cL=K.box(.24,.03,.32,R,-.12,0,0),cR=K.box(.24,.03,.32,R,.12,0,0);bk.scale.setScalar(2.2);cR.add(glow(K.cyl(.06,.06,.012,GD,0,.02,0,16),GD));cL.add(K.box(.22,.012,.3,0xf4ecd8,0,.02,0));bk.add(cL,cR);
 const [cr,cf]=camAxes(K);const P=me.pos.clone().addScaledVector(cr,.8).addScaledVector(cf,.45).setY(1.4);bk.position.copy(P);bk.lookAt(P.clone().add(cf).add(K.V(0,.6,0)));K.pose(me,{aR:-1.2,aRz:.2,aRf:-.4,aL:-1.1,aLz:-.2,aLf:-.4,look:.1},2.1);
 prop(K,bk,2.0,(e)=>{const k=ease(clamp01(e.t/.4));cL.rotation.z=k*.6;cR.rotation.z=-k*.6;bk.position.y=P.y+Math.sin(e.t*3)*.04;fade(bk,clamp01(e.t/.15)*(1-clamp01((e.t-1.7)/.3)))});
 const C=me.pos.clone().setY(.04),mc=K.group();mc.add(disc(K,1.15,1.22,GD,0,64),disc(K,.95,.99,GD,0,64),disc(K,.32,.42,0xffb030,0,32));
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2,r=disc(K,.0,.05,GD,0,6);r.position.set(Math.cos(a)*1.07,Math.sin(a)*1.07,0);mc.add(r)}
 const moon=disc(K,.22,.3,0xfff0c0,0,32);moon.position.set(.6,0,0);mc.add(moon);mc.position.copy(C);mc.rotation.x=-Math.PI/2;
 K.add(mc,(e)=>{const o=clamp01(e.t/.25)*(1-clamp01((e.t-1.7)/.3));mc.traverse(m=>{if(m.material)m.material.opacity=.85*o});mc.rotation.z+=e.dt*.8;return e.t<2.0});
 const T=K.chest(foe);let hit=.9;
 for(let i=0;i<4;i++){const cd=K.group(K.box(.16,.24,.01,0xd04050,0,0,0),K.box(.13,.21,.012,0xf0d890,0,0,0));cd.children[1].add(glow(egg(K,.03,0xffe080,0,0,.01,1,1,.3),0xffe080));cd.scale.setScalar(2.6);
  const t0=.55+i*.12,S=P.clone().add(K.V(0,.1,0)),M=S.clone().addScaledVector(sd,(i-1.5)*.5).add(K.V(0,.5,0));
  K.add(cd,(e)=>{if(e.t<t0){cd.visible=false;return true}cd.visible=true;const k=clamp01((e.t-t0)/.45);const a=S.clone().lerp(M,ease(clamp01(k*2))),b=M.clone().lerp(T,ease(clamp01(k*2-1)));cd.position.copy(k<.5?a:b);cd.rotation.y+=e.dt*14;
   if(k>=1&&!cd.userData.h){cd.userData.h=1;K.impact(.05,1.1);burst(K,T,0xffd870,7,2,.4,.05);K.ring(T,0xffe8b0,.3,.05,.15);if(i===0)K.knock(foe,.25,.05)}return k<1});
  if(i===0)hit=t0+.45}
 K.at(1.9,()=>K.pose(me,REST,.3));return hit};

const IDS=["gate_babylon", "eva01", "chaliapin", "dragon_balls", "purgatory_armor", "clow_book"];
for(const id of IDS){const fn=MV[id];MV[id]=(K,me,foe,...a)=>{me._nHold=0;const r=fn(K,me,foe,...a);stow(K,me,Math.max(.6,me._nHold||1.2));return r}}
S3.neutral108Ids=IDS;
})();
