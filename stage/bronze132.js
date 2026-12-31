// #132 stay-Bronze cards on the stage (the owner 12-31: "build all five", each with its own animation). Every move shows the real
// object from its show doing what it does there. Loaded after neutral108.js; the hero's own weapon is put away meanwhile.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.fx||!S3.tj||!S3.dk||!S3.kit)return;const MV=S3.moves,X=S3.kit;
const {clamp01,ease}=S3.fx,{swing}=S3.tj,{REST}=S3.dk;
const hold=(K,me,d)=>{me.flags.hold=K.now()+d;me._nHold=d};
const dirTo=(me,foe)=>foe.pos.clone().sub(me.pos).setY(0).normalize(),sideOf=d=>d.clone().set(d.z,0,-d.x),rr=(a,b)=>a+(b-a)*Math.random();
// a prop in the palm, riding the forearm; own size (s), own angle
function inHand(K,me,obj,dur,{arm='aR',at=0,s=1,rot,off}={}){const f=me.b&&me.b[arm+'f'];K.at(at,()=>{if(!f)return;const o=off||[0,0,0];obj.position.set(o[0],-((f.userData&&f.userData.len)||.35)-.02+o[1],o[2]);if(rot)obj.rotation.set(...rot);obj.scale.setScalar(s);f.add(obj)});
 K.at(at+dur,()=>{if(obj.parent)obj.parent.remove(obj);obj.traverse(x=>{if(x.geometry)x.geometry.dispose()})});return obj}
function step(K,me,foe,d,back,dur,quick=.16){const o0=me.o,a=me.pos.clone(),to=S3.tj.spotBy(K,me,foe,d);K.add(K.group(),e=>{if(me.o!==o0)return false;const k=clamp01(e.t/quick),bk=clamp01((e.t-back)/.3);me.pos.lerpVectors(a,to,ease(k)).lerp(a,ease(bk));me.vel.set(0,0,0);return e.t<dur})}
const lathe=(K,pts,c,seg=20)=>{const T=K.T,m=new T.Mesh(new T.LatheGeometry(pts.map(([x,y])=>new T.Vector2(x,y)),seg),K.M(c));m.castShadow=true;return m};
// loose grains: one instanced cloud of tiny crystals. L = [{p,v,t0,s}]; they fly, fall and rest on the ground, then melt away
function grains(K,L,dur,col,g=7){const T=K.T,im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:col,transparent:true,opacity:1}),L.length);im.material.userData.own=true;im.frustumCulled=false;im.castShadow=false;im.renderOrder=4;
 const M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),S=K.V();K.add(im,e=>{const dt=e.dt||.016;L.forEach((q,i)=>{const on=e.t>=q.t0;if(on){if(q.p.y>.03){q.v.y-=g*dt;q.p.addScaledVector(q.v,dt);if(q.p.y<=.03)q.p.y=.03}}E.set(i+e.t*6*(q.p.y>.03),i*2.1,i*.7);Q.setFromEuler(E);S.setScalar(on?q.s:0);M.compose(q.p,Q,S);im.setMatrixAt(i,M)});im.instanceMatrix.needsUpdate=true;im.material.opacity=1-clamp01((e.t-dur+.35)/.35);return e.t<dur});return im}

// Core Drill (Gurren Lagann): the little golden drill Simon wears on a cord, the key to Lagann. The hero lifts it up, turns it
// like an ignition key and it spins: green Spiral Power winds up round them, coil over coil
function coreDrill(K){const g=K.group(),GO=0xf0b020,ST=0x7d90a4,DK=0x3a2c14,spin=K.group();
 spin.add(lathe(K,[[0,.4],[.012,.385],[.12,.06],[.125,.03],[0,.03]],GO,24)); // cone, point along +y
 {const P=[],n=90;for(let i=0;i<=n;i++){const u=i/n,a=u*Math.PI*2*4.2,r=.124*(1-u)+.004;P.push(K.V(Math.cos(a)*r,.055+u*.33,Math.sin(a)*r))}const m=new K.T.Mesh(new K.T.TubeGeometry(new K.T.CatmullRomCurve3(P),120,.0085,5),K.M(DK));spin.add(m)} // the thread cut round it
 g.add(spin,lathe(K,[[0,.04],[.135,.04],[.14,.02],[.14,-.07],[.12,-.09],[0,-.09]],ST,16));
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;g.add(K.box(.03,.09,.02,0x5c6e82,Math.cos(a)*.138,-.025,Math.sin(a)*.138))}
 g.add(K.box(.09,.09,.05,ST,0,-.13,0),K.box(.17,.035,.05,0x5c6e82,0,-.18,0),K.box(.045,.07,.05,ST,-.065,-.215,0),K.box(.045,.07,.05,ST,.065,-.215,0));
 {const P=[];for(let i=0;i<=14;i++){const u=i/14;P.push(K.V(.05+.16*Math.sin(u*2.4),-.17-.42*u,.05*Math.sin(u*5)))}g.add(new K.T.Mesh(new K.T.TubeGeometry(new K.T.CatmullRomCurve3(P),20,.009,5),K.M(0x5a4634)))} // its cord
 g.userData.spin=spin;return g}
MV.core_drill=(K,me,foe)=>{hold(K,me,1.9);const dr=coreDrill(K);inHand(K,me,dr,1.75,{s:1.55,rot:[Math.PI*.98,0,0],off:[0,-.06,0]});
 swing(K,me,[[0,REST],[.28,{aR:-1.25,aRz:-.12,aRf:-1.0,aL:-.25,aLz:-.25,aLf:-.4,look:-.12,crouch:.12}],[.5,{aR:-1.3,aRz:-.12,aRf:-1.05,look:-.1,crouch:.2,twist:-.1}],[.78,{aR:-2.75,aRz:.18,aRf:-.12,aL:-.35,aLz:-.5,aLf:-.9,look:.25,crouch:.05,lean:-.08,twist:.12},'snap'],[1.6,{aR:-2.7,aRz:.18,aRf:-.14,look:.22}],[1.85,REST]],{rate:24});
 let w=0;K.add(K.group(),e=>{const v=e.t<.35?0:e.t<.5?6:Math.min(38,14+(e.t-.5)*60);w+=v*(e.dt||.016);dr.userData.spin.rotation.y=-w;return e.t<1.75});
 K.at(.78,()=>{K.impact(.05,1.1);K.dust(me.pos.clone().setY(0),5,.4,0x9a8a7a,.6)});return 0};

// Anti-Sensei Knife (Assassination Classroom): the soft green rubber knife every student of class 3-E carries. A quick dash in,
// three short strikes the way Karasuma drills them, the last a reverse-grip stab. Rubber: the blade wobbles after each one
function rubberKnife(K){const T=K.T,g=K.group(),G=0x2f9c78,G2=0x49c79a,D=0x1c5c4a;
 const sh=new T.Shape();sh.moveTo(-.034,0);sh.lineTo(-.036,.36);sh.quadraticCurveTo(-.03,.47,0,.53);sh.quadraticCurveTo(.03,.47,.036,.36);sh.lineTo(.034,0);
 const bl=K.group(),m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:true,bevelThickness:.007,bevelSize:.007,bevelSegments:1,curveSegments:8}),K.M(G2));m.position.z=-.006;m.castShadow=true;bl.add(m,K.box(.016,.36,.032,G,0,.2,0));bl.position.y=.03;
 g.add(bl,K.box(.15,.03,.05,D,0,.015,0),K.box(.045,.2,.038,G,0,-.1,0));for(let i=0;i<4;i++)g.add(K.box(.05,.012,.044,D,0,-.04-i*.042,0));g.add(K.box(.055,.03,.045,D,0,-.21,0));g.userData.bl=bl;return g}
MV.sensei_knife=(K,me,foe)=>{hold(K,me,1.45);step(K,me,foe,1.3,1.02,1.4,.2);const kn=rubberKnife(K);inHand(K,me,kn,1.35,{s:1.75,rot:[Math.PI/2+.25,0,0]});const HIT=[.3,.5,.78];
 swing(K,me,[[0,REST],[.16,{aR:-.5,aRz:.75,aRf:-1.2,aL:-1.0,aLz:.1,aLf:-1.3,crouch:.35,lean:.25,twist:-.55}],[.3,{aR:-1.45,aRz:-.45,aRf:-.12,aL:-.7,aLf:-1.5,crouch:.3,lean:.3,twist:.5},'snap'],[.39,{aR:-1.35,aRz:-.85,aRf:-.9,twist:.75}],[.5,{aR:-1.5,aRz:.55,aRf:-.1,crouch:.22,lean:.25,twist:-.45},'snap'],[.63,{aR:-2.45,aRz:.15,aRf:-1.0,twist:-.3,lean:-.05,crouch:.1}],[.78,{aR:-1.25,aRz:-.05,aRf:-.1,twist:.35,lean:.42,crouch:.32},'snap'],[1.05,{aR:-1.2,aRz:0,aRf:-.2,twist:.2,lean:.25}],[1.3,REST]],{rate:32});
 K.at(.56,()=>{kn.rotation.x=-Math.PI/2+.5}); // flips it round in the hand for the stab
 let last=-9;K.add(K.group(),e=>{for(const h of HIT)if(e.t>=h&&h>last)last=h;const q=e.t-last;kn.userData.bl.rotation.x=q<.4?Math.sin(q*48)*.42*Math.exp(-q*9):0;return e.t<1.35});
 HIT.forEach((t,i)=>K.at(t,()=>{K.impact(i===2?.09:.03,i===2?1.8:.8);K.knock(foe,i===2?.4:.1,i===2?.05:0)}));return .3};

// Bojji's Rapier (Ranking of Kings): the thin gold-lit sword of the smallest king. He never cuts: he slips in low and touches
// exact points with the tip faster than anyone can follow, and the giant in front of him locks up and cannot move
function rapier(K){const T=K.T,g=K.group(),GO=0xf0b83a;const b=new T.Mesh(new T.CylinderGeometry(.003,.013,.98,8),K.M(0xf4ecd4));b.position.y=.56;b.castShadow=true;const cup=new T.Mesh(new T.SphereGeometry(.085,20,10,0,Math.PI*2,0,Math.PI*.5),K.M(GO));cup.material.side=T.DoubleSide;cup.position.y=.0;cup.scale.set(1,.75,1);
 const rim=new T.Mesh(new T.TorusGeometry(.085,.009,6,24),K.M(0xffd870));rim.rotation.x=Math.PI/2;g.add(b,cup,rim,K.cyl(.018,.018,.16,0x6a4426,0,-.08,0,8),K.ball(.026,GO,0,-.17,0,1));return g}
MV.bojji_sword=(K,me,foe)=>{hold(K,me,1.9);const d=dirTo(me,foe),sd=sideOf(d);step(K,me,foe,1.55,1.35,1.8,.24);const rp=rapier(K);inHand(K,me,rp,1.8,{s:1.35,rot:[Math.PI,0,0],off:[0,-.03,0]});const T0=.42,N=5,GAP=.1;
 const K1=[[0,REST],[.2,{aR:-.95,aRz:.1,aRf:-1.5,aL:.35,aLz:-.5,aLf:-.6,crouch:.5,lean:.1,twist:-.45,look:.1}],[.34,{aR:-1.0,aRz:.1,aRf:-1.55,crouch:.6,lean:.15,twist:-.55}]];
 for(let i=0;i<N;i++){const t=T0+i*GAP;K1.push([t,{aR:-1.5+[.05,-.22,.2,-.32,-.05][i],aRz:[-.05,.12,-.1,.02,0][i],aRf:-.03,aL:.75,aLz:-.45,aLf:-.25,crouch:.5,lean:.38,twist:.4,look:-.05},'snap']);if(i<N-1)K1.push([t+GAP*.5,{aR:-1.35,aRf:-.75,twist:.05,lean:.3}])}
 K1.push([1.2,{aR:-1.5,aRz:0,aRf:-.03,aL:.75,aLz:-.45,crouch:.5,lean:.38,twist:.4}],[1.45,{aR:-.5,aRz:.35,aRf:-.4,aL:-.1,aLz:-.2,aLf:-.2,crouch:.1,lean:0,twist:0}],[1.75,REST]);swing(K,me,K1,{rate:40});
 const PT=[[0,.15],[.24,.3],[-.22,.05],[.14,-.28],[0,.08]];PT.forEach(([x,y],i)=>K.at(T0+i*GAP,()=>{K.impact(i?.02:.05,i===N-1?1.3:.5);if(i===0)K.knock(foe,.12,0)}));
 K.at(T0+N*GAP,()=>K.pose(foe,{lean:-.1,look:.25,aR:-.55,aRz:.55,aRf:-.5,aL:-.55,aLz:-.55,aLf:-.5,crouch:.08},.85));return T0};

// Rock Lee's Ankle Weights (Naruto): the hidden training weights come off his legs. The hero unbuckles them, holds one up in
// each hand, lets go, and the ground gives way on both sides under two pillars of dust; the hero is light on their feet
function legWeight(K,open){const g=K.group(),C=0xd8d0b8,E=0xb0a68c;if(open){ // hanging open like a strap of six stacked plates
  g.add(K.box(.27,.66,.03,C,0,-.33,0));for(let i=0;i<3;i++)g.add(new K.T.Mesh(X.lump(.24,.17,.09,.35),K.M(i%2?0xe2dac4:C)));for(let i=0;i<3;i++){const m=g.children[1+i];m.position.set(0,-.14-i*.2,.035);m.castShadow=true;g.add(K.box(.18,.1,.015,E,0,-.14-i*.2,.082))}
  g.add(K.ball(.018,0x8a8478,-.11,-.02,.03,1),K.ball(.018,0x8a8478,.11,-.02,.03,1));return g}
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2,m=new K.T.Mesh(X.lump(.095,.27,.05,.35),K.M(i%2?0xe2dac4:C));m.position.set(Math.sin(a)*.115,0,Math.cos(a)*.115);m.rotation.y=a;m.castShadow=true;g.add(m)}
 for(const y of [-.12,.12]){const t=new K.T.Mesh(new K.T.TorusGeometry(.112,.018,6,22),K.M(E));t.rotation.x=Math.PI/2;t.position.y=y;g.add(t)}return g}
MV.leg_weights=(K,me,foe)=>{hold(K,me,2.1);const b=me.b||{},d=dirTo(me,foe),sd=sideOf(d);
 for(const k of ['lL','lR']){const leg=b[k+'k']||b[k];if(!leg)continue;const w=legWeight(K,false);{const kn=!!b[k+'k'];w.position.set(0,kn?-.2:-.55*(me.b.lL.getWorldPosition(K.V()).y-me.pos.y||.8),0);if(!kn)w.scale.setScalar(1.12)}leg.add(w);K.at(.46,()=>{if(w.parent)w.parent.remove(w);w.traverse(x=>{if(x.geometry)x.geometry.dispose()})})}
 swing(K,me,[[0,REST],[.26,{aR:-1.0,aRz:.05,aRf:-.1,aL:-1.0,aLz:-.05,aLf:-.1,crouch:.42,lean:.85,look:-.25}],[.46,{aR:-1.05,aRz:.05,aRf:-.2,aL:-1.05,aLz:-.05,aLf:-.2,crouch:.42,lean:.85,look:-.2}],[.74,{aR:-1.15,aRz:1.05,aRf:-.3,aL:-1.15,aLz:-1.05,aLf:-.3,crouch:0,lean:-.05,look:.1},'snap'],[1.0,{aR:-1.15,aRz:1.05,aRf:-.3,aL:-1.15,aLz:-1.05,aLf:-.3}],[1.12,{aR:-1.05,aRz:1.15,aRf:-.15,aL:-1.05,aLz:-1.15,aLf:-.15}],[1.4,{aR:-1.0,aRz:-.1,aRf:-1.5,aL:-.3,aLz:.35,aLf:-1.9,crouch:.25,lean:.1,twist:-.35,look:0},'snap'],[1.8,{aR:-1.0,aRz:-.1,aRf:-1.5,aL:-.3,aLz:.35,aLf:-1.9,twist:-.35}],[2.05,REST]],{rate:24});
 {const o0=me.o;let a=null;const D=[[1.42,0],[1.5,.85],[1.6,.85],[1.68,-.85],[1.78,-.85],[1.86,0]];K.add(K.group(),e=>{if(me.o!==o0)return false;if(e.t<D[0][0])return true;if(!a)a=me.pos.clone();let i=0;while(i<D.length-2&&e.t>D[i+1][0])i++;const k=ease(clamp01((e.t-D[i][0])/(D[i+1][0]-D[i][0])));me.pos.copy(a).addScaledVector(sd,D[i][1]+(D[i+1][1]-D[i][1])*k);me.vel.set(0,0,0);return e.t<1.88})} // light now: gone left and right before the dust settles
 for(const [arm,s] of [['aR',1],['aL',-1]]){const w=legWeight(K,true);w.scale.setScalar(1.35);let v=0,land=0;K.at(.46,()=>K.add(w,e=>{const t=e.t+.46;if(t<1.04){w.position.copy(K.hand(me,arm)).add(K.V(0,-.02,0));w.rotation.y=X.yaw();w.rotation.z=Math.sin(e.t*7)*.07*s;return true}
   if(!land){v+=22*(e.dt||.016);w.position.y-=v*(e.dt||.016);if(w.position.y<=.42){land=e.t;w.position.y=.3;w.rotation.x=-.5;w.rotation.z=.25*s;const c=w.position.clone().setY(0);if(s>0)K.impact(.12,3.2);}return true}
   w.position.y=.3-.1*clamp01((e.t-land-.5)/.3);w.scale.setScalar(1.35*Math.max(.01,1-clamp01((e.t-land-.65)/.2)));return e.t-land<.85}))}
 return 0};

// Salt Splash (Mob Psycho 100): Reigen's exorcism, handfuls of ordinary table salt flung with everything he has. The arm goes
// round like a windmill and white grains shower the whole street, over the enemy and over your own side of the field
MV.salt_splash=(K,me,foe)=>{hold(K,me,1.9);const d=dirTo(me,foe),sd=sideOf(d);const bag=K.group(new K.T.Mesh(X.lump(.2,.28,.13,.55),K.M(0xf2f0ea)),K.box(.15,.1,.01,0x3f78c0,0,0,.068),K.cyl(.05,.07,.06,0xe4e0d6,0,.16,0,8));inHand(K,me,bag,1.7,{arm:'aL',s:1.35,rot:[1.3,0,0],off:[0,-.1,.02]});
 const L=1.15;swing(K,me,[[0,REST],[.2,{aR:-.7,aRz:-.55,aRf:-1.5,aL:-.8,aLz:.15,aLf:-1.2,crouch:.2,lean:.1,twist:.35,look:-.2}],[.38,{aR:-3.0,aRz:.6,aRf:-.5,aL:-.75,aLf:-1.2,twist:-.6,lean:-.25,look:.2}],[.52,{aR:-1.25,aRz:-.35,aRf:-.05,twist:.6,lean:.35,crouch:.3,look:-.05},'snap'],[.68,{aR:-.55,aRz:.95,aRf:-.6,twist:-.65,lean:.1}],[.82,{aR:-1.7,aRz:-.75,aRf:-.05,twist:.65,lean:.2},'snap'],[.98,{aR:-3.0,aRz:.35,aRf:-.6,twist:-.4,lean:-.3,look:.25}],[L,{aR:-1.35,aRz:.1,aRf:0,twist:.4,lean:.48,crouch:.4,look:0},'snap'],[1.5,{aR:-1.3,aRz:.1,aRf:-.05,twist:.35,lean:.4,crouch:.35}],[1.8,REST]],{rate:28});
 [[.55,90,.9,1.6],[.86,90,1.3,1.2],[L+.05,170,.9,2.3]].forEach(([t,n,wide,up],j)=>K.at(t,()=>{const h=K.hand(me),Q=[];for(let i=0;i<n;i++){const s=rr(2.2,7.5);Q.push({p:h.clone().add(K.V(rr(-.06,.06),rr(-.06,.06),rr(-.06,.06))),v:d.clone().multiplyScalar(s).addScaledVector(sd,rr(-1,1)*wide*(1+s*.16)).add(K.V(0,rr(.2,up),0)),t0:rr(0,.09),s:rr(.025,.065)})}grains(K,Q,1.25,0xffffff,6)}));
 K.at(L,()=>K.impact(.04,.9));
 K.at(L+.1,()=>{const Q=[];for(let i=0;i<70;i++){const a=rr(0,6.283),r=rr(.1,.95);Q.push({p:me.pos.clone().add(K.V(Math.cos(a)*r,rr(2.3,3.1),Math.sin(a)*r)),v:K.V(0,rr(-.6,0),0),t0:rr(0,.3),s:rr(.02,.045)})}grains(K,Q,1.1,0xf4faff,4)});return 0};

const IDS=['core_drill','sensei_knife','bojji_sword','leg_weights','salt_splash'],HELD=['grip','grip2','gripR','gripL','dR','dL','para','gun','gR','gL','shield','staff','cane','scythe','book','weapon','sword','excal'];
for(const id of IDS){const fn=MV[id];MV[id]=(K,me,foe,...a)=>{me._nHold=0;const r=fn(K,me,foe,...a),b=me.b,hid=[];if(b){for(const k of HELD){const o=b[k];if(o&&o.isObject3D&&o.visible&&!hid.includes(o)){o.visible=false;hid.push(o)}}if(hid.length)K.at(Math.max(.6,me._nHold||1.2),()=>{for(const o of hid)if(me.b===b)o.visible=true})}return r}}
S3.bronze132Ids=IDS;
})();
