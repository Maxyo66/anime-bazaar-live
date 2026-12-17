// Sword handling for every blade user on the pixel stage: the swing is driven by where the HANDS go, not by turning the
// shoulder with the sword stuck to the fist. Each key places the sword hand on a smooth path round the chest and says
// which way the blade points; the elbow and shoulder are solved from that (two-bone IK with a natural elbow direction)
// and the wrist turns the grip so the blade points where asked. A second hand can join on the handle below the first.
// Principles followed (kendo/iaido suburi, kesa-giri; animation: anticipation, kinetic chain, drag, follow-through):
//  - wind-up: hands rise close to the head with the elbows bent and the blade cocked back (never past ~45 deg behind),
//  - the hips/torso turn first, then the hands, and the blade LAGS behind the hands until the wrists snap it through,
//  - at contact the arms reach full extension and the blade is in line with the arms, the cut path is an ellipse,
//  - then follow-through past the target, a settle, and back to guard.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3)return;
let T=null;const V=(x,y,z)=>new T.Vector3(x,y,z);
const EZ={lin:k=>k,io:k=>k*k*(3-2*k),in:k=>k*k*k,out:k=>1-(1-k)*(1-k)*(1-k),snap:k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2};
// Catmull-Rom through four points (uniform), for hand paths and blade directions
function cr(a,b,c,d,u,out){const u2=u*u,u3=u2*u;for(const k of ['x','y','z'])out[k]=.5*((2*b[k])+(-a[k]+c[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u2+(-a[k]+3*b[k]-3*c[k]+d[k])*u3);return out}
// the rig of one arm: shoulder pivot (in the body's frame), upper arm and forearm lengths, hand offset
function rig(b,side){const a=b[side],f=b[side+'f'];if(!a||!f)return null;const L1=f.position.length()||.29;const g=side==='aR'?b.grip:b.grip2;const L2=g?Math.abs(g.position.y)||.36:.36;return {a,f,g,S:a.position.clone(),L1,L2}}
const _m=()=>new T.Matrix4(),_q=()=>new T.Quaternion();
// solve one arm: hand H and blade direction D in the body frame, elbow pole P; returns rotations without applying
function solve(R,H,D,P,out,E){const {S,L1,L2}=R;const v=H.clone().sub(S);let r=v.length();const rm=L1+L2-.003;if(r>rm){v.multiplyScalar(rm/r);r=rm}if(r<.22){// a hand can't sit inside its own shoulder: keep it a forearm's fold away, along the way the arm already points
  if(R.ph)v.copy(R.ph);v.setLength(.22);r=.22}
 let h=v.clone().divideScalar(r);
 // with the hand tucked right in at the shoulder the reach direction is unstable (a few cm of hand motion swings it round):
 // it turns at most .3 rad a frame there, so the folded arm doesn't whip about
 if(R.ph){const mx=.3+.6*Math.max(0,Math.min(1,(r-.3)/.3)),an=Math.acos(Math.max(-1,Math.min(1,R.ph.dot(h))));if(an>mx){let ax=new T.Vector3().crossVectors(R.ph,h);if(ax.lengthSq()<1e-8)ax=V(0,0,1);ax.normalize();h=R.ph.clone().applyAxisAngle(ax,mx)}}R.ph=h.clone();const e=Math.PI-Math.acos(Math.max(-1,Math.min(1,(L1*L1+L2*L2-r*r)/(2*L1*L2))));const al=Math.acos(Math.max(-1,Math.min(1,(L1*L1+r*r-L2*L2)/(2*L1*r))));
 let w=P.clone().sub(h.clone().multiplyScalar(P.dot(h)));if(w.lengthSq()<1e-6)w=V(0,0,1).sub(h.clone().multiplyScalar(h.z));w.normalize();
 // the elbow plane turns smoothly: when the hand passes close to the pole line the plane would flip half a turn in one frame
 // (the whole arm spun ~180 deg mid-swing); it may turn at most .3 rad a frame toward where the pole wants it
 if(R.pw){const q0=R.pw.clone().sub(h.clone().multiplyScalar(R.pw.dot(h)));if(q0.lengthSq()>1e-6){q0.normalize();const an=Math.acos(Math.max(-1,Math.min(1,q0.dot(w))));if(an>.3){let ax=new T.Vector3().crossVectors(q0,w);if(ax.lengthSq()<1e-8)ax=h.clone();ax.normalize();w=q0.applyAxisAngle(ax,.3)}}}R.pw=w.clone();
 const u=h.clone().multiplyScalar(Math.cos(al)).add(w.clone().multiplyScalar(Math.sin(al)));const Y=u.clone().negate();const Z=h.clone().multiplyScalar(Math.sin(al)).sub(w.clone().multiplyScalar(Math.cos(al)));// in the elbow plane, square to the upper arm (the old form flipped sign once the hand tucked in past 90 deg and spun the arm half a turn)
 if(Z.lengthSq()<1e-8)Z.set(0,0,1);Z.normalize();const X=new T.Vector3().crossVectors(Y,Z).normalize();Z.crossVectors(X,Y);
 const qa=_q().setFromRotationMatrix(_m().makeBasis(X,Y,Z));out.qa=qa;out.ef=-e;
 out.er=0;if(D){let qf=qa.clone().multiply(_q().setFromAxisAngle(V(1,0,0),-e)).invert();let d=D.clone().normalize().applyQuaternion(qf);
  // a real wrist: the forearm rolls (pronation/supination, within a quarter turn) so the blade lies in the plane the
  // fist closes in; the wrist then only flexes the hilt through the palm instead of bending sideways out of the hand
  if(R.roll){let r=Math.atan2(d.x,d.z);if(r>Math.PI/2)r-=Math.PI;else if(r<-Math.PI/2)r+=Math.PI;r=Math.max(-1.45,Math.min(1.45,r));
   // the forearm rolls smoothly: at the half-turn wrap the roll jumped from one end to the other in a frame; it now turns at most .35 rad a frame
   if(R.erp!=null)r=R.erp+Math.max(-.35,Math.min(.35,r-R.erp));R.erp=r;out.er=r;
   qf=qa.clone().multiply(_q().setFromAxisAngle(V(1,0,0),-e)).multiply(_q().setFromAxisAngle(V(0,1,0),r)).invert();d=D.clone().normalize().applyQuaternion(qf)}
  // the grip turn that takes the blade from straight down the forearm to d by the shortest way (no gimbal flips)
  // the edge leads: the blade's cutting edge (grip-local +z unless the weapon says otherwise) turns to face the way the
  // blade is moving; with no motion it keeps the shortest turn
  let qg=null;if(E){const e=E.clone().applyQuaternion(qf);e.sub(d.clone().multiplyScalar(e.dot(d)));if(e.lengthSq()>1e-6){e.normalize();const el=R.edge||V(0,0,1),a=V(0,-1,0),c=el.clone().sub(a.clone().multiplyScalar(el.dot(a))).normalize(),bb=new T.Vector3().crossVectors(a,c),B=new T.Vector3().crossVectors(d,e);
   const M1=_m().makeBasis(a,bb,c),M2=_m().makeBasis(d,B,e);qg=_q().setFromRotationMatrix(M2.multiply(M1.transpose()))}}
  out.qg=qg||_q().setFromUnitVectors(V(0,-1,0),d);const eg=new T.Euler().setFromQuaternion(out.qg,'XYZ');out.sw=eg.x;out.swz=eg.z;out.swy=eg.y}return out}
// keeps a held blade out of its holder: head = sphere over the neck, torso = box under the shoulders (body frame)
function clearBlade(b,C,H,D){const L=(b.bladeLen||1)*(b.blade?b.blade.scale.y:1),hR=b.grip&&b.grip.userData.hiltR||0,hL=b.grip&&b.grip.userData.hilt||.33,bW=(b.grip&&b.grip.userData.bw||0)*(b.blade?b.blade.scale.z:1),hc=b.head?b.head.position.clone().add(V(0,.15,0)):null,hr=.25,y0=C.y-.58,y1=C.y+.04,tx=.21,tz=.15;
 const inT=p=>p.y>y0&&p.y<y1&&Math.abs(p.x)<tx&&Math.abs(p.z)<tz;
 // the hand first: out of the torso the short way (forward or to the side)
 if(inT(H)){const fx=tx-Math.abs(H.x),fz=tz-Math.abs(H.z);if(fz<fx)H.z=(H.z<0?-1:1)*(tz+.01);else H.x=(H.x<0?-1:1)*(tx+.01)}
 // and out of the head: the hand and hilt stay beside the head, never inside it (push out sideways and forward)
 if(hc){const d=H.clone().sub(hc);d.y*=.35;const dl=d.length(),need=hr+.05;if(dl<need){if(dl<1e-4)d.set(1,0,0);d.normalize();H.addScaledVector(d,need-dl)}}
 for(let it=0;it<6;it++){const push=V(0,0,0);let hit=false;
  const NS=Math.max(10,Math.ceil(L/.08));for(let i=-3;i<=NS;i++){if(i===0)continue;const sL=i>0?L*i/NS:hL*i/3,p=H.clone().addScaledVector(D,sL);
   const rr=i<0?hr+hR:hr+bW;if(hc){const d=p.clone().sub(hc),dl=d.length();if(dl<rr){hit=true;if(dl<1e-4)d.set(0,1,0);push.addScaledVector(d.normalize(),(rr-dl+.02)/sL)}}
   if(inT(p)){hit=true;const fx=tx-Math.abs(p.x),fz=tz-Math.abs(p.z);const d=fz<fx?V(0,0,p.z<0?-1:1):V(p.x<0?-1:1,0,0);push.addScaledVector(d,(Math.min(fx,fz)+.02)/sL)}}
  if(!hit)break;D.addScaledVector(push,1.2).normalize()}}
// unwrap an angle next to the previous one so the grip never spins the long way round
const near=(a,p)=>p==null?a:a+Math.round((p-a)/(2*Math.PI))*2*Math.PI;

// cut(K,me,keys,o): keys = [[t,{h:[x,y,z], d:[x,y,z], two:0..1, pole:[x,y,z], ease:'io'|'in'|'out'|'snap'|'lin', ...body}]]
//  h: sword-hand target relative to the chest centre in units of arm reach (x = toward the sword side, y up, z forward)
//  d: blade direction in the body frame (it is normalised), two: weight of the other hand on the handle,
//  body keys (twist, lean, crouch, look, lL, lR) go to the pose with the same timing.
// o: {hand:'aR'|'aL', release:true, rate, grip:obj, hold}
function cut(K,me,keys,o={}){if(!T)T=K.T;const b=me.b,o0=me.o;const side=o.hand||'aR',other=side==='aR'?'aL':'aR',sx=side==='aR'?1:-1;
 const R1=rig(b,side),R2=rig(b,other);if(!R1)return;if(o.grip)R1.g=o.grip;if(o.grip===false)R1.g=null;if(R1.g&&R1.g.userData&&R1.g.userData.edge)R1.edge=R1.g.userData.edge;
 const C=R1.S.clone().add(R2?R2.S:R1.S.clone().setX(-R1.S.x)).multiplyScalar(.5);C.y=R1.S.y;const reach=R1.L1+R1.L2;
 const P=keys.map(([t,k])=>({t,h:C.clone().add(V(k.h[0]*sx,k.h[1],k.h[2]).multiplyScalar(reach)),d:V((k.d||[0,-1,1])[0]*sx,(k.d||[0,-1,1])[1],(k.d||[0,-1,1])[2]).normalize(),two:k.two??(o.two??0),
  pole:k.pole?V(k.pole[0]*sx,k.pole[1],k.pole[2]):null,ease:k.ease||'io',body:Object.fromEntries(Object.entries(k).filter(([n])=>!['h','d','two','pole','ease'].includes(n)))}));
 const bodyNames=new Set();P.forEach(p=>Object.keys(p.body).forEach(n=>bodyNames.add(n)));const T1=P[P.length-1].t,hold=o.hold??.08;
 const H=V(0,0,0),D=V(0,0,0),S1={},S2={};let last=null,used2=false,Dp=null,Ed=null;
 const poleFor=(hh,two)=>{// elbows: hanging down and a little out when the hand is low; out and forward when it is high
  const hy=(hh.y-C.y)/reach;return V(sx*(.45-.2*two),-1+Math.max(0,hy)*1.2,-.25+Math.max(0,hy)*.9).normalize()};
 const start=Math.max(0,P[0].t-(o.blend??.12));let begun=false,bl0=null;
 // the character's own way of moving the sword (see STYLE): blade weight (how far the blade drags behind the hands and
 // whips past at the stop), a lunge step on each committed cut, and the free hand balancing the swing
 const fig=String(me.fig||o.fig||'');const st=Object.assign({},STYLE[fig]||STYLE[fig.split('_')[0]]||STYLE._,o.style||{});R1.roll=!!st.wrist;
 const kD=900-740*st.w,cD=2*.55*Math.sqrt(kD),kH=1500-1150*st.w,cH=2*.72*Math.sqrt(kH);
 const Ds=V(0,0,0),Dv=V(0,0,0),Hs=V(0,0,0),Hv=V(0,0,0);let tp=-1,offApplied=0;
 const snaps=P.filter(p=>p.ease==='snap').map(p=>p.t);const useOff=st.off&&!keys.some(([,k])=>k[other]!=null)&&!(o.two>0);
 if(useOff){bodyNames.add(other);bodyNames.add(other+'z');bodyNames.add(other+'f')}
 const stepAt=t=>{let v=0;for(const ts of snaps){const a=ts-.13,r=ts+.12,e=r+st.back;if(t>a&&t<e){const u=t<ts?(t-a)/(ts-a):t<r?1:1-(t-r)/(e-r);v=Math.max(v,u*u*(3-2*u))}}return v*st.step};
 if(snaps.length&&st.step>0){bodyNames.add('lL');bodyNames.add('lR')}
 K.add(K.group(),(e)=>{if(me.o!==o0)return false;const t=e.t;if(t<start)return true;
  // first frame in control: begin from wherever the hand and blade are right now, so nothing snaps
  me.cutLock=me.cutLock||{};me.cutLock[side]=o0;if(P.some(q=>q.two>.01))me.cutLock[other]=o0;
  if(!begun){begun=true;bl0={a:R1.a.quaternion.clone(),f:R1.f.rotation.x,fy:R1.f.rotation.y,g:R1.g?R1.g.quaternion.clone():null,t:t};me.o.updateMatrixWorld(true);const bq=b.body.getWorldQuaternion(_q()).invert();const hw=R1.g?R1.g.getWorldPosition(V(0,0,0)):R1.f.localToWorld(V(0,-R1.L2,0));
   const hl=b.body.worldToLocal(hw.clone());const dw=R1.g?V(0,-1,0).transformDirection(R1.g.matrixWorld):V(0,-1,1).normalize();if(start<P[0].t)P.unshift({t:start,h:hl,d:dw.applyQuaternion(bq).normalize(),two:0,pole:null,ease:'io',body:{}})}
  let i=0;while(i<P.length-2&&t>P[i+1].t)i++;const A=P[Math.max(0,i-1)],B=P[i],Cc=P[Math.min(P.length-1,i+1)],Dd=P[Math.min(P.length-1,i+2)];
  const k=Cc.t>B.t?Math.max(0,Math.min(1,(t-B.t)/(Cc.t-B.t))):1;const u=(EZ[Cc.ease]||EZ.io)(k);
  cr(A.h,B.h,Cc.h,Dd.h,u,H);cr(A.d,B.d,Cc.d,Dd.d,u,D);if(D.lengthSq()<1e-6)D.copy(Cc.d);D.normalize();const two=B.two+(Cc.two-B.two)*u;
  {const dt=tp<0?0:Math.min(.05,t-tp);tp=t;if(dt===0){Ds.copy(D);Hs.copy(H)}else{
   Dv.addScaledVector(D.clone().sub(Ds).multiplyScalar(kD).addScaledVector(Dv,-cD),dt);Ds.addScaledVector(Dv,dt);
   Hv.addScaledVector(H.clone().sub(Hs).multiplyScalar(kH).addScaledVector(Hv,-cH),dt);Hs.addScaledVector(Hv,dt)}
   if(o.raw!==true){D.copy(Ds).normalize();H.copy(Hs)}}
  // the lunge: the front foot steps in on each snap and the body slides back during the recovery
  if(snaps.length&&st.step>0){const v=stepAt(t),dv=v-offApplied;offApplied=v;me.o.updateMatrixWorld(true);const fw=V(0,0,1).transformDirection(me.o.matrixWorld).setY(0).normalize();
   const P0=me.pos&&me.flags?me.pos:me.o.position;P0.addScaledVector(fw,dv);if(me.flags)me.flags.hold=Math.max(me.flags.hold||0,K.now()+.15);
   const sv=st.step>0?v/st.step:0;if(B.body.lL==null&&Cc.body.lL==null){me.pose.lL=-.55*sv;me.pose.lR=.4*sv}}
  // the free hand balances the blade: thrown back and out as the sword crosses the body, tucked when it rises
  if(useOff&&two<.01){const hx=(H.x-C.x)/reach*sx,hy=(H.y-C.y)/reach;me.pose[other]=-.3-.35*Math.max(0,hy)+.55*Math.max(0,-hx)-.25*Math.max(0,hx);me.pose[other+'z']=-sx*(.12+.3*Math.max(0,-hx)+.15*Math.max(0,hy));me.pose[other+'f']=-.55-.35*Math.max(0,hy)}
  // never through himself: if the blade (hand to tip) would pass inside the head or the torso, turn it away from them
  // and keep the hand outside the torso, so a wind-up goes round the head and a cut crosses in front of the body
  clearBlade(b,C,H,D);
  const pole=(B.pole&&Cc.pole)?B.pole.clone().lerp(Cc.pole,u).normalize():poleFor(H,two);
  // body keys follow the pose (the torso lags a touch behind, which reads as the hips leading)
  for(const n of bodyNames){const va=B.body[n]??Cc.body[n],vb=Cc.body[n]??B.body[n];if(va!=null)me.pose[n]=va+(vb-va)*u}
  const mv=Dp?D.clone().sub(Dp):null;if(mv&&mv.lengthSq()>4e-6)Ed=mv.normalize();Dp=D.clone();solve(R1,H,D,pole,S1,Ed);R1.a.quaternion.copy(S1.qa);R1.f.rotation.set(S1.ef,S1.er||0,0);const sw=near(S1.sw,last&&last.sw),swz=S1.swz;last={sw};
  if(R1.g)R1.g.quaternion.copy(S1.qg);if(o.friend)me.pose.gx=sw;
  // the shoulder, elbow and wrist blend from the arm's own pose into the solved one over the first .12 s (the hand already
  // starts where it was, but the elbow could sit differently and the whole arm jumped in the first frame of a cut)
  if(bl0&&t-bl0.t<.12){const s0=(t-bl0.t)/.12,ss=s0*s0*(3-2*s0);R1.a.quaternion.copy(bl0.a.clone().slerp(S1.qa,ss));R1.f.rotation.set(bl0.f+(S1.ef-bl0.f)*ss,bl0.fy+((S1.er||0)-bl0.fy)*ss,0);if(R1.g&&bl0.g)R1.g.quaternion.copy(bl0.g.clone().slerp(S1.qg,ss))}
  // write the pose too, so the idle and the engine pick up from exactly here when the cut ends
  const eu=new T.Euler().setFromQuaternion(S1.qa,'XYZ');me.pose[side]=eu.x;me.pose[side+'y']=eu.y;me.pose[side+'z']=eu.z;me.pose[side+'f']=S1.ef;me.pose[side==='aR'?'sw':'sw2']=sw;me.pose[side==='aR'?'swz':'swz2']=swz;
  if(R2&&two>.01){used2=true;const H2=H.clone().addScaledVector(D,-.17).add(V(-sx*.015,0,0));solve(R2,H2,null,V(-sx*(.25),-1+Math.max(0,(H.y-C.y)/reach)*1.2,-.2).normalize(),S2);
   const r0=bl0?Math.min(1,(t-bl0.t)/.12):1,tw=Math.min(1,two)*r0*r0*(3-2*r0);const q=R2.a.quaternion.clone().slerp(S2.qa,tw);R2.a.quaternion.copy(q);R2.f.rotation.x+=Math.max(-.3,Math.min(.3,(S2.ef-R2.f.rotation.x)*tw));
   const e2=new T.Euler().setFromQuaternion(q,'XYZ');me.pose[other]=e2.x;me.pose[other+'y']=e2.y;me.pose[other+'z']=e2.z;me.pose[other+'f']=R2.f.rotation.x}
  if(t>=T1+hold){if(me.cutLock){if(me.cutLock[side]===o0)delete me.cutLock[side];if(me.cutLock[other]===o0)delete me.cutLock[other]}if(o.release!==false){for(const n of bodyNames)delete me.pose[n];for(const n of [side,side+'y',side+'z',side+'f'].concat(used2?[other,other+'y',other+'z',other+'f']:[]))delete me.pose[n];if(side==='aR'){delete me.pose.sw;delete me.pose.swz}else{delete me.pose.sw2;delete me.pose.swz2}}
   return false}return true})}

// the tip of the blade in the world (for trails and hit points)
function tip(K,me,at=1){me.o.updateMatrixWorld(true);const bl=me.b.blade;return bl?bl.localToWorld(new K.T.Vector3(0,-(me.b.bladeLen||1)*at,0)):K.hand(me,'aR')}

// ready-made cuts, each a list of keys starting at t0 (seconds) with the given speed scale; body turns included.
// guard: the blade held out in front at chest height, point at the enemy's throat (chudan)
const GUARD={h:[.12,-.05,.55],d:[0,.25,1],two:0};
function at(t0,s,ks){return ks.map(([t,k])=>[t0+t*s,k])}
const CUTS={
 // shomen (straight down the centre): both hands lift the blade up over the head, cocked back 45 deg, the wrists snap it
 // down the centre line, arms extended at the enemy's head height, a small step in; then up to guard
 men:(t0=0,s=1,o={})=>at(t0,s,[[0,{...GUARD,two:o.two??1}],[.22,{h:[.03,.62,.12],d:[0,.75,-.65],two:o.two??1,lean:-.08,crouch:0,ease:'io'}],[.3,{h:[.03,.6,.3],d:[0,1,.15],two:o.two??1,lean:.05,ease:'in'}],
  [.36,{h:[.03,.12,.98],d:[0,-.05,1],two:o.two??1,lean:.22,crouch:.1,lL:-.35,lR:.25,ease:'snap'}],[.44,{h:[.03,-.05,.92],d:[0,-.45,1],two:o.two??1,lean:.25,crouch:.14,ease:'out'}],[.75,{...GUARD,two:o.two??1,lean:.05,crouch:.04,lL:0,lR:0}]]),
 // kesa (diagonal down from the sword-side shoulder across to the far hip): the hips wind back, the hands rise to beside
 // the head on the sword side with the blade laid back over the shoulder, then the hips turn through and the blade cuts
 // down across, finishing low on the far side
 kesa:(t0=0,s=1,o={})=>at(t0,s,[[0,{...GUARD,two:o.two??0}],[.22,{h:[.5,.55,.02],d:[.25,.55,-.8],two:o.two??0,twist:.55,lean:-.05,ease:'io'}],[.31,{h:[.38,.42,.35],d:[.3,.95,.1],two:o.two??0,twist:.25,ease:'in'}],
  [.38,{h:[0,.05,.95],d:[-.55,-.35,.8],two:o.two??0,twist:-.35,lean:.25,crouch:.12,lL:-.3,lR:.3,ease:'snap'}],[.48,{h:[-.42,-.32,.45],d:[-.6,-.65,.3],two:o.two??0,twist:-.6,lean:.28,crouch:.15,ease:'out'}],[.8,{...GUARD,two:o.two??0,twist:0,lean:.04,crouch:.03,lL:0,lR:0}]]),
 // gyaku-kesa (rising diagonal from the far hip up past the sword-side shoulder)
 rise:(t0=0,s=1,o={})=>at(t0,s,[[0,{...GUARD,two:o.two??0}],[.2,{h:[-.38,-.3,.3],d:[-.5,-.75,-.3],two:o.two??0,twist:-.55,crouch:.15,lean:.15,ease:'io'}],[.28,{h:[-.15,-.2,.62],d:[-.4,-.7,.6],two:o.two??0,twist:-.3,ease:'in'}],
  [.35,{h:[.25,.35,.9],d:[.45,.75,.5],two:o.two??0,twist:.35,lean:-.05,crouch:.05,ease:'snap'}],[.45,{h:[.45,.7,.3],d:[.3,1,-.25],two:o.two??0,twist:.5,lean:-.1,ease:'out'}],[.78,{...GUARD,two:o.two??0,twist:0,lean:.03,crouch:0}]]),
 // yoko (flat from the sword side across at neck height): the blade drawn back flat past the sword-side hip, the torso
 // coiled, then it sweeps round in front at full reach and out past the far shoulder
 yoko:(t0=0,s=1,o={})=>at(t0,s,[[0,{...GUARD,two:o.two??0}],[.22,{h:[.58,.25,-.15],d:[.45,.1,-.9],two:o.two??0,twist:.75,crouch:.12,ease:'io'}],[.3,{h:[.55,.32,.35],d:[.95,.05,.35],two:o.two??0,twist:.45,ease:'in'}],
  [.37,{h:[0,.32,.98],d:[-.35,0,1],two:o.two??0,twist:-.2,lean:.15,crouch:.1,lL:-.3,lR:.3,ease:'snap'}],[.47,{h:[-.55,.32,.35],d:[-1,0,-.15],two:o.two??0,twist:-.7,lean:.12,crouch:.1,ease:'out'}],[.8,{...GUARD,two:o.two??0,twist:0,lean:.03,crouch:0,lL:0,lR:0}]]),
 // tsuki (thrust): the hands draw back to the hip with the point level, then drive straight out at chest height
 tsuki:(t0=0,s=1,o={})=>at(t0,s,[[0,{...GUARD,two:o.two??0}],[.2,{h:[.3,-.25,.05],d:[0,0,1],two:o.two??0,twist:.4,crouch:.15,ease:'io'}],[.3,{h:[.05,.1,.95],d:[0,0,1],two:o.two??0,twist:-.15,lean:.3,crouch:.12,lL:-.5,lR:.4,ease:'snap'}],
  [.42,{h:[.05,.1,.9],d:[0,-.05,1],two:o.two??0,lean:.28,ease:'out'}],[.72,{...GUARD,two:o.two??0,twist:0,lean:.03,crouch:0,lL:0,lR:0}]])};

// chain cuts: the strike and follow-through of one flow straight into the wind-up of the next
const chain=(...lists)=>lists.reduce((a,l,i)=>i===0?l.slice(0,5):a.concat(l.slice(1,i===lists.length-1?l.length:5)),[]);
// per-character handling. w: blade weight 0 (light, the blade follows the wrist at once) .. 1 (a slab like Zangetsu:
// the blade drags behind on the wind-up and over-swings at the stop); step: metres the front foot lunges on each snap;
// back: seconds to slide back; off: the free hand counter-balances one-handed cuts
const STYLE={_:{w:.3,step:.12,back:.35,off:true},
 ichigo:{w:.9,step:.2,back:.45,off:true},ichigo_bankai:{w:.15,step:.28,back:.3,off:true},ichigo_mugetsu:{w:.25,step:.1,back:.6,off:false},
 kenpachi:{w:.75,step:.25,back:.5,off:true},ikkaku:{w:.6,step:.2,back:.45,off:false},ginjo:{w:.45,step:.22,back:.35,off:true},
 tanjiro:{w:.35,step:.18,back:.35,off:true},rengoku:{w:.5,step:.3,back:.5,off:true},giyu:{w:.25,step:.1,back:.3,off:true},kanao:{w:.1,step:.06,back:.2,off:true},
 ryuko:{w:.6,step:.22,back:.4,off:true},nui:{w:.4,step:.1,back:.3,off:true},satsuki:{w:.2,step:.15,back:.4,off:false},
 momon:{w:.85,step:.25,back:.45,off:false},himmel:{w:.35,step:.2,back:.4,off:true},igris:{w:.55,step:.2,back:.45,off:true},sigris:{w:.55,step:.2,back:.45,off:true}};
// a punch thrown by the rig: guard, the fist chambered by the ribs as the shoulders turn away, then driven in a straight
// line to the target with the elbow behind it (full extension, a touch of overshoot), settle, and back to guard
function punch(K,me,pk){const {t0,w,st,g,arm,tail}=pk,h=t0+w,F=[0,0,1];
 const keys=[[t0,{h:[.3,.12,.35],d:F}],[t0+w*.72,{h:[.36+g*.04,-.4,-.06-g*.06],d:F,ease:'io'}],[h,{h:[.06,-.02,1.02],d:F,ease:'in'}],[h+.07,{h:[.05,-.01,1.06],d:F,ease:'out'}],[h+st,{h:[.1,0,.95],d:F}]];
 if(tail)keys.push([h+st+.28,{h:[.3,.12,.35],d:F}],[h+st+.46,{h:[.36,-.6,.04],d:[0,-1,0]}]);
 cut(K,me,keys,{hand:arm,grip:false,blend:.06,hold:.02,raw:true,style:{w:0,step:0,back:.3,off:false}})}
// the same cut swung the other way round (a backhand): every hand/blade key mirrored across the body
const mirror=ks=>ks.map(([t,k])=>{const o={...k};if(o.h)o.h=[-o.h[0],o.h[1],o.h[2]];if(o.d)o.d=[-o.d[0],o.d[1],o.d[2]];if(o.twist)o.twist=-o.twist;return [t,o]});
// a chain hanging off a pommel: cg's links run along its local +y from the pommel; every frame it swings toward the
// ground (with a little lag, so it sways after a swing) and leans off the grip's side, so it never pokes stiffly
// back into the holder or hangs down through his own fist
function hangTarget(cg,out){const TT=window.THREE,Qp=new TT.Quaternion();cg.parent.updateMatrixWorld(true);cg.parent.getWorldQuaternion(Qp);
 const up=new TT.Vector3(0,1,0).applyQuaternion(Qp),sx=new TT.Vector3(1,0,0).applyQuaternion(Qp);return out.set(0,-1,0).addScaledVector(up,.7*Math.max(0,up.y)).addScaledVector(sx,.6*Math.max(0,up.y)).normalize()}
function hangSet(cg,tg){const TT=window.THREE,Qp=new TT.Quaternion(),Q=new TT.Quaternion().setFromUnitVectors(new TT.Vector3(0,1,0),tg);cg.parent.getWorldQuaternion(Qp);Qp.invert().multiply(Q);
 cg.quaternion.slerp(Qp,cg.userData.hung?.35:1);cg.userData.hung=1;cg.updateMatrixWorld(true)}
// a hanging piece that would reach the floor lies along it instead (tip just above the ground)
function hangFloor(cg,D,len){len*=1.1;const y=cg.getWorldPosition(new window.THREE.Vector3()).y;if(y+D.y*len>=.07||y<.08)return;const ny=Math.max(-1,(.07-y)/len),hz=Math.hypot(D.x,D.z),k=Math.sqrt(Math.max(0,1-ny*ny));if(hz>1e-3)D.set(D.x/hz*k,ny,D.z/hz*k);else D.set(k,ny,0)}
function hang(cg){let fr=-1;const tg=new window.THREE.Vector3();cg.userData.hang=1;
 // length of the hanging piece (for the body check the engine does each frame, see hangStep)
 {const bx=new window.THREE.Box3();cg.traverse(m=>{if(m.isMesh){m.geometry.computeBoundingBox();bx.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrix))}});cg.userData.len=Math.max(.1,bx.max.y)}
 const upd=(r)=>{const f=r&&r.info?r.info.render.frame:0;if(f===fr||!cg.parent)return;fr=f;if(cg.userData.ob)hangBody(cg.userData.ob,cg);else{hangTarget(cg,tg);hangFloor(cg,tg,cg.userData.len||.3);hangSet(cg,tg)}};
 cg.traverse(m=>{if(m.isMesh)m.onBeforeRender=upd});return cg}
// fighters: hanging pieces on the held weapon also drape round the holder's own torso and head instead of through them
function hangStep(f){const b=f.b,g=b&&b.grip;if(!g||!b.body)return;let L=g.userData.hangs;if(!L){L=g.userData.hangs=[];g.traverse(o=>{if(o.userData&&o.userData.hang)L.push(o)})}for(const cg of L)cg.userData.ob=b}
function hangBody(b,cg){const TT=window.THREE;b.body.updateMatrixWorld(true);const qb=b.body.getWorldQuaternion(new TT.Quaternion()),qbi=qb.clone().invert();
 const hc=b.head?b.head.position.clone().add(new TT.Vector3(0,.15,0)):null,sy=b.aR?b.aR.position.y:.56,y0=sy-.62,y1=sy+.06,tx=.23,tz=.18,hr=.24;
 {const tg=hangTarget(cg,new TT.Vector3());const P=b.body.worldToLocal(cg.getWorldPosition(new TT.Vector3()));const D=tg.clone().applyQuaternion(qbi);const len=cg.userData.len||.3;
  for(let it=0;it<8;it++){const push=new TT.Vector3();let hit=false;
   for(let i=1;i<=6;i++){const sL=len*i/6,p=P.clone().addScaledVector(D,sL);
    if(hc){const d=p.clone().sub(hc),dl=d.length();if(dl<hr){hit=true;push.addScaledVector(dl<1e-4?new TT.Vector3(0,0,1):d.normalize(),(hr-dl+.02)/sL)}}
    if(p.y>y0&&p.y<y1&&Math.abs(p.x)<tx&&Math.abs(p.z)<tz){hit=true;const fx=tx-Math.abs(p.x),fz=tz-Math.abs(p.z);push.add(fz<fx?new TT.Vector3(0,0,(p.z<0?-1:1)*(fz+.02)/sL):new TT.Vector3((p.x<0?-1:1)*(fx+.02)/sL,0,0))}}
   if(!hit)break;D.addScaledVector(push,1.2).normalize()}
  cg.userData.hung=0;D.applyQuaternion(qb);hangFloor(cg,D,len);hangSet(cg,D)}}
// engine-wide guard for pose-driven blades (moves that key sw/aR instead of cut()): after the pose is applied each frame,
// if the held blade would run through its holder's own head or torso, it is turned about the hand (the shortest way)
// until it clears; the hand itself is left where the pose put it
const _bg={};
// the turn is display-only: next frame the grip goes back to where the pose left it (unless something else moved it since),
// so idle hooks and swings never inherit the correction
function bladeUnguard(f){const b=f.b;if(!b)return;for(const g of [b.grip,b.gripL,b.grip2,b.excal]){if(!g||!g.userData.gq)continue;if(g.quaternion.equals(g.userData.gq))g.quaternion.copy(g.userData.pq);g.userData.gq=null}}
// every held blade: the main grip (b.bladeLen) and an off-hand one (b.gripL/b.grip2 with b.bladeLenL)
function bladeGuard(f){const b=f.b;if(!b||!b.body||!b.head||f.flags&&f.flags.fin||!f.o.visible)return;
 if(b.grip&&b.bladeLen){const bl=b.grip.userData.blade||b.blade;guardOne(f,b.grip,(b.grip.userData.len||b.bladeLen)*(bl?bl.scale.y:1),!!(f.cutLock&&f.cutLock.aR),bl)}
 const gl=b.gripL||b.grip2;if(gl&&gl!==b.grip&&b.bladeLenL)guardOne(f,gl,b.bladeLenL,!!(f.cutLock&&f.cutLock.aL),null);
 // Arthur's Excalibur: its plasma blade runs along the hilt group's +z, and only counts while it is lit
 const ex=b.excal;if(ex&&ex.userData.blade&&ex.userData.blade.visible&&ex.userData.blade.scale.z>.3)guardOne(f,ex,1.3*ex.userData.blade.scale.z,!!(f.cutLock&&f.cutLock.aR),null,_bg.ax||(_bg.ax=new window.THREE.Vector3(0,0,1)))}
function guardOne(f,g,L,locked,blade,ax){const b=f.b;if(!g.visible||!g.parent)return;
 const TT=window.THREE;if(!_bg.v){_bg.v=new TT.Vector3();_bg.h=new TT.Vector3();_bg.d=new TT.Vector3();_bg.q=new TT.Quaternion();_bg.qb=new TT.Quaternion();_bg.qg=new TT.Quaternion();_bg.qp=new TT.Quaternion()}
 f.o.updateMatrixWorld(true);const H=b.body.worldToLocal(g.getWorldPosition(_bg.h));
 b.body.getWorldQuaternion(_bg.qb);const qbw=()=>_bg.qb.clone();g.getWorldQuaternion(_bg.qg);const D0=(ax?_bg.d.copy(ax):_bg.d.set(0,-1,0)).applyQuaternion(_bg.qg).applyQuaternion(_bg.qb.clone().invert()).normalize();
 const hc=b.head.position.clone();hc.y+=.15;const sy=b.aR?b.aR.position.y:.56;const y0=sy-.58,y1=sy+.04,tx=.2,tz=.14,hr=.22;const hl=g.userData.hilt||.25;
 const inHead=H.distanceTo(hc)<hr;const tOK=!(H.y>y0&&H.y<y1&&Math.abs(H.x)<tx&&Math.abs(H.z)<tz),hR=g.userData.hiltR||0;
 const D=D0.clone();let moved=false;
 if(!locked&&!inHead)for(let it=0;it<8;it++){const push=new TT.Vector3();let hit=false;
  const NS=Math.max(10,Math.ceil(L/.08));for(let i=-3;i<=NS;i++){if(!i)continue;const sL=i>0?L*i/NS:hl*i/3,p=H.clone().addScaledVector(D,sL);
   const rr=i<0?hr+hR:hr+(g.userData.bw||0)*(blade?blade.scale.z:1),d=p.clone().sub(hc),dl=d.length();if(dl<rr){hit=true;if(dl<1e-4)d.set(0,1,0);push.addScaledVector(d.normalize(),(rr-dl+.03)/sL)}
   if(tOK&&p.y>y0&&p.y<y1&&Math.abs(p.x)<tx&&Math.abs(p.z)<tz){hit=true;const fx=tx-Math.abs(p.x),fz=tz-Math.abs(p.z);push.add(fz<fx?new TT.Vector3(0,0,(p.z<0?-1:1)*(fz+.03)/sL):new TT.Vector3((p.x<0?-1:1)*(fx+.03)/sL,0,0))}}
  if(!hit)break;moved=true;D.addScaledVector(push,1.2).normalize()}
 // and never into the floor: the tip lifts (about the hand, keeping its heading) to stay just above the ground
 {const Hw=g.getWorldPosition(new TT.Vector3()),Dw=D.clone().applyQuaternion(qbw()),minY=.2;
  if(Hw.y>.03&&Hw.y+Dw.y*L<minY){const ny=Math.min(.5,(minY-Hw.y)/L),hz=Math.hypot(Dw.x,Dw.z),k=Math.sqrt(Math.max(0,1-ny*ny));if(hz>1e-3){Dw.set(Dw.x/hz*k,ny,Dw.z/hz*k)}else Dw.set(0,ny,k);D.copy(Dw.applyQuaternion(qbw().invert()));moved=true}}
 if(!moved)return;
 // body-space turn D0 -> D, applied to the grip's world rotation, then back into the grip's parent frame
 const dq=_bg.q.setFromUnitVectors(D0,D);const qb=_bg.qb;const dw=qb.clone().multiply(dq).multiply(qb.clone().invert());
 const nw=dw.multiply(_bg.qg);g.parent.getWorldQuaternion(_bg.qp);const pq=g.quaternion.clone();g.quaternion.copy(_bg.qp.invert().multiply(nw));g.userData.pq=pq;g.userData.gq=g.quaternion.clone();g.updateMatrixWorld(true)}
// arms never push what they carry into the floor (arm blades, a hanging sword, a fist) when the body crouches or bows:
// the shoulder swings the arm forward just enough to lift its lowest point clear; display-only, undone next frame
const _lg={};
function armLowest(f,a){const TT=window.THREE,v=_lg.v||(_lg.v=new TT.Vector3());let lo=1e9;a.updateMatrixWorld(true);const b=f.b,skip=[];if(b.bladeLen&&b.grip)skip.push(b.grip);if(b.bladeLenL&&(b.gripL||b.grip2))skip.push(b.gripL||b.grip2);
 a.traverse(m=>{if(!m.isMesh||!m.visible||!m.geometry)return;for(let q=m;q&&q!==a;q=q.parent){if(!q.visible||skip.includes(q))return}const pa=m.geometry.attributes.position;if(!pa)return;const st=Math.max(1,Math.ceil(pa.count/300));
  for(let j=0;j<pa.count;j+=st){v.fromBufferAttribute(pa,j).applyMatrix4(m.matrixWorld);if(v.y<lo)lo=v.y}});return lo}
function armGround(f){const b=f.b;if(!b||!f.o.visible||f.flags&&(f.flags.fin||f.flags.sinkOK||f.flags.gone))return;if(f.o.rotation.x||f.o.rotation.z)return;f.o.updateMatrixWorld(true);
 for(const sd of ['aR','aL']){const a=b[sd];if(!a)continue;const r0=a.rotation.x,pv=a.userData.grS||0;let lo=armLowest(f,a),need=0;
  if(lo<=.02){let it=0;
   // swing whichever way actually lifts the low point (forward for a hanging fist or arm blade, back for a blade
   // that trails behind); once lifted it keeps the way it already went, so the arm never flips from one side to the other
   let dir=-1;{a.rotation.x-=.12;const l1=armLowest(f,a);a.rotation.x+=.24;const l2=armLowest(f,a);a.rotation.x-=.12;dir=pv?Math.sign(pv):l1>=l2?-1:1;if(Math.max(l1,l2)<=lo)it=99}
   while(lo<.02&&it<6){a.rotation.x+=.12*dir;const l=armLowest(f,a);if(l<=lo){a.rotation.x-=.12*dir;break}lo=l;it++}need=a.rotation.x-r0}
  // the lift itself eases: quick on (.3 rad a frame) so nothing sinks in, slow off (.06) so the arm settles back down
  const sv=need?(Math.abs(need-pv)<=.3?need:pv+Math.sign(need-pv)*.3):(Math.abs(pv)<=.06?0:pv-Math.sign(pv)*.06);a.userData.grS=sv;a.rotation.x=r0+sv;
  if(sv){a.userData.gr0=r0;a.userData.gr1=a.rotation.x}}}
// legs without knees (big rigid-legged figures): a stride or kick-back never sinks the toe into the floor; the swing
// eases toward upright until the leg's lowest point clears (display-only like the arms)
function legGround(f){const b=f.b;if(!b||!f.o.visible||f.flags&&(f.flags.fin||f.flags.sinkOK||f.flags.gone)||f.o.rotation.x||f.o.rotation.z||f.pos&&f.pos.y>.05)return;
 for(const sd of ['lL','lR']){const L=b[sd];if(!L)continue;let lo=armLowest(f,L);if(lo>.0)continue;const r0=L.rotation.x;let it=0;
  if(b.lLk){let sg;{L.rotation.x-=.06;const l1=armLowest(f,L);L.rotation.x+=.12;const l2=armLowest(f,L);L.rotation.x-=.06;sg=l1>=l2?1:-1}while(lo<0&&it<10){L.rotation.x-=.06*sg;const l=armLowest(f,L);if(l<=lo){L.rotation.x+=.06*sg;break}lo=l;it++}}
  else while(lo<0&&it<8&&Math.abs(L.rotation.x)>.02){L.rotation.x*=.8;lo=armLowest(f,L);it++}
  if(L.rotation.x!==r0){L.userData.gr0=r0;L.userData.gr1=L.rotation.x}}}
function armUnground(f){const b=f.b;if(!b)return;for(const sd of ['aR','aL','lL','lR']){const a=b[sd];if(!a||a.userData.gr1==null)continue;if(a.rotation.x===a.userData.gr1)a.rotation.x=a.userData.gr0;a.userData.gr1=null}}
// ---------- hands that HOLD what they carry (Max 12-12: "the sword looks attached to the hand, not held") ----------
// Every grip group that carries a long object (sword, dagger, staff, scythe...) gets a fist built round the handle:
// four curled fingers wrapped round the hilt axis, the palm on the wrist side, the thumb laid over the fingers. The fist
// lives in the grip's own frame, so it turns with the weapon at the wrist; the old block hand on the forearm is hidden
// while the weapon is out and comes back when the weapon is put away.
const GRIPS=['grip','grip2','gripR','gripL','dR','dL'];
function longAxis(g){const bx=new T.Box3(),m=new T.Matrix4(),inv=new T.Matrix4();g.updateMatrixWorld(true);inv.copy(g.matrixWorld).invert();let any=false;
 g.traverse(o=>{if(!o.isMesh||!o.geometry)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();m.multiplyMatrices(inv,o.matrixWorld);const b=o.geometry.boundingBox.clone().applyMatrix4(m);bx.union(b);any=true});
 if(!any)return null;const c=bx.getCenter(V(0,0,0)),sz=bx.getSize(V(0,0,0));if(Math.max(sz.x,sz.y,sz.z)<.28)return null;g.userData._bx=bx;
 // the handle runs from the hand toward the far end of the weapon: the axis is the direction of the box's longest side,
 // signed toward its centre
 const ax=sz.x>=sz.y&&sz.x>=sz.z?V(1,0,0):sz.y>=sz.z?V(0,1,0):V(0,0,1);if(c.dot(ax)<0)ax.negate();
 // the handle's thickness where the hand is: the thickest piece whose centre lies within 10 cm of the hand, measured
 // across the handle
 let hr=0;g.traverse(o=>{if(!o.isMesh||!o.geometry)return;m.multiplyMatrices(inv,o.matrixWorld);const b=o.geometry.boundingBox.clone().applyMatrix4(m);const cc=b.getCenter(V(0,0,0));const along=Math.abs(cc.dot(ax));const off=cc.clone().addScaledVector(ax,-cc.dot(ax)).length();if(along>.1||off>.04)return;
  const s2=b.getSize(V(0,0,0));const w=Math.max(ax.x?0:s2.x,ax.y?0:s2.y,ax.z?0:s2.z)/2;if(w<.06)hr=Math.max(hr,w)});ax.userData=hr;g.userData.hr=hr;return ax}
function handOf(arm,skip){let best=null,by=1e9;const inv=new T.Matrix4().copy(arm.matrixWorld).invert(),m=new T.Matrix4();
 arm.traverse(o=>{if(!o.isMesh||!o.geometry||!o.visible)return;let p=o;while(p&&p!==arm){if(skip.has(p))return;p=p.parent}if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const sz=o.geometry.boundingBox.getSize(V(0,0,0));if(Math.max(sz.x,sz.y,sz.z)>.22)return;
  m.multiplyMatrices(inv,o.matrixWorld);const y=V(0,0,0).applyMatrix4(m).y;if(y<by){by=y;best=o}});return best}
function buildFist(K,col,ax,r0,sc){const g=new T.Group();g.name='fist';const M=new T.MeshToonMaterial({color:col});M.userData.own=true;const Md=new T.MeshToonMaterial({color:new T.Color(col).multiplyScalar(.72)});Md.userData.own=true;
 // a frame with z along the handle and y toward the wrist (the palm side)
 const z=ax.clone().normalize(),yy=Math.abs(z.y)>.9?V(1,0,0):V(0,1,0);const x=V(0,0,0).crossVectors(yy,z).normalize(),y=V(0,0,0).crossVectors(z,x).normalize();const F=new T.Group();F.matrixAutoUpdate=false;F.matrix.makeBasis(x,y,z);g.add(F);
 const r=r0+.012*sc,tb=.0135*sc;for(let i=0;i<4;i++){const ring=new T.Mesh(new T.TorusGeometry(r,tb*(i===3?.85:1),5,10,Math.PI*1.55),i%2?Md:M);ring.rotation.z=Math.PI/2+Math.PI*.225;ring.position.z=(-.018+i*.025)*sc;F.add(ring);
  const tip=new T.Mesh(new T.SphereGeometry(tb*1.05,6,4),M);const a=Math.PI/2+Math.PI*.225+Math.PI*1.55;tip.position.set(Math.cos(a)*r,Math.sin(a)*r,ring.position.z);F.add(tip)}
 // the palm and the back of the hand: a rounded block on the wrist side of the handle, the knuckle ridge along it
 const palm=new T.Mesh(new T.BoxGeometry(.062*sc,.03*sc,.095*sc),M);palm.position.set(0,r+tb*.6,.02*sc);F.add(palm);
 const kn=new T.Mesh(new T.CylinderGeometry(.016*sc,.016*sc,.1*sc,6),Md);kn.rotation.x=Math.PI/2;kn.position.set(.03*sc,r*.55,.02*sc);F.add(kn);
 // the thumb: from the palm's root round the side and over the first two fingers
 const th=new T.Mesh(new T.CylinderGeometry(.013*sc,.015*sc,.07*sc,6),M);th.position.set(-r*.85,r*.25,.005*sc);th.rotation.set(Math.PI/2,0,.5);F.add(th);
 g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=false}});return g}
function fistStep(f){const b=f.b;if(!b||!b.aR||!f.o.visible)return;if(!T)T=window.THREE;const K=null;
 if(!b._fists)b._fists=[];if(!b._fistScan||(b._fistScan++%45===0)){b._fistScan=b._fistScan||1;f.o.updateMatrixWorld(true);
  for(const k of GRIPS){const g=b[k];if(!g||!g.isObject3D||g.userData.fisted)continue;const arm=g.parent;if(!arm)continue;const ax=longAxis(g);if(!ax)continue;
   const skip=new Set(GRIPS.map(n=>b[n]).filter(Boolean));const hand=handOf(arm,skip);if(!hand)continue;const col=hand.material&&hand.material.color?hand.material.color.getHex():0xe8c8a8;
   hand.geometry.computeBoundingBox();const hs=hand.geometry.boundingBox.getSize(V(0,0,0));const sc=Math.max(.7,Math.min(1.4,Math.min(hs.x,hs.z)/.1));
   const fist=buildFist(K,col,ax,Math.max(g.userData.hiltR||0,g.userData.hr||0,.018),sc);g.add(fist);g.userData.fisted=1;const E={g,fist,hand};
   // the support hand for two-handed holds: a second fist further down the handle (toward the pommel), shown whenever
   // the other hand comes onto the handle
   const oa=arm===b.aRf||arm===b.aR?(b.aLf||b.aL):arm===b.aLf||arm===b.aL?(b.aRf||b.aR):null;
   if(oa&&(k==='grip'||k==='gripL')){const oh=handOf(oa,skip);if(oh){const c2=oh.material&&oh.material.color?oh.material.color.getHex():col;const f2=buildFist(K,c2,ax,Math.max(g.userData.hiltR||0,g.userData.hr||0,.018),sc);f2.position.copy(ax).multiplyScalar(-.115*sc);f2.visible=false;g.add(f2);E.f2=f2;E.oh=oh}}
   b._fists.push(E)}}
 // the block hand shows only when nothing is in the fist
 for(const F of b._fists){if(F.f2)F.f2.visible=false;let on=F.g.visible&&!!F.g.parent;if(on){let p=F.g.parent;while(p&&p!==f.o){if(!p.visible){on=false;break}p=p.parent}}if(on){let wv=false;F.g.traverse(o=>{if(o.isMesh&&o.visible&&o.parent!==F.fist&&!isFist(o,F.fist))wv=true});on=wv}
  F.hand.visible=!on;F.fist.visible=on;
  if(F.f2){let two=false;if(on){const p=F.f2.getWorldPosition(V(0,0,0)),q=F.oh.getWorldPosition(V(0,0,0));const d=p.distanceTo(q);two=F.two?d<.2:d<.14}F.two=two;F.f2.visible=two;F.oh.visible=!two}}}
function isFist(o,fist){while(o){if(o===fist)return true;o=o.parent}return false}
S3.fistStep=fistStep;
// held props never rest in the floor (Max 12-12 audit: blades of lying losers and winners' swords poked into the ground):
// when a visible grip's lowest point is under the floor, the grip tips about the hand (display-only, undone next poseStep)
// just far enough to lie on the ground; the tilt grows .15 rad a frame and relaxes slowly once the floor is clear
const _pf={},PROPS=[...GRIPS,'para','gun','gR','gL','shield','staff','cane','scythe'];
function propFloor(f){const b=f.b;if(!b||!f.o.visible||f.flags&&(f.flags.sinkOK||f.flags.gone&&f.o.position.y<-.05))return;const T=window.THREE;if(!_pf.bx){_pf.bx=new T.Box3();_pf.q=new T.Quaternion();_pf.v=new T.Vector3();_pf.ax=[new T.Vector3(1,0,0),new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,0,-1)]}
 for(const k of PROPS){const g=b[k];if(!g||!g.isObject3D||!g.parent)continue;let inArm=false;for(let q=g.parent;q&&q!==f.o;q=q.parent)if(q===b.aR||q===b.aL){inArm=true;break}if(!inArm)continue;let vis=true;for(let q=g;q&&q!==f.o;q=q.parent)if(!q.visible){vis=false;break}if(!vis){g.userData.pfA=0;continue}
  const low=()=>{g.updateMatrixWorld(true);_pf.bx.setFromObject(g);return _pf.bx.isEmpty()?1e9:_pf.bx.min.y};
  const q0=g.quaternion.clone();let A=g.userData.pfA||0,di=g.userData.pfD||0;
  const apply=(d,a)=>{g.quaternion.copy(q0);if(a)g.quaternion.multiply(_pf.q.setFromAxisAngle(_pf.ax[d],a))};
  apply(di,A);let lo=low();
  if(lo<-.02){if(!A){let best=-1e9;for(let d=0;d<4;d++){apply(d,.3);const l=low();if(l>best){best=l;di=d}}}
   const A1=Math.min(1.6,A+.15);apply(di,A1);const l1=low();if(l1>lo){A=A1;lo=l1}else apply(di,A)}
  else if(A&&lo>.04){const A1=Math.max(0,A-.03);apply(di,A1);if(low()>-.02)A=A1;else apply(di,A)}
  g.userData.pfA=A;g.userData.pfD=di;if(A){g.userData.pf0=q0;g.userData.pf1=g.quaternion.clone()}else g.quaternion.copy(q0)}}
function propUnfloor(f){const b=f.b;if(!b)return;for(const k of PROPS){const g=b[k];if(!g||!g.isObject3D||!g.userData.pf1)continue;if(g.quaternion.equals(g.userData.pf1))g.quaternion.copy(g.userData.pf0);g.userData.pf1=null}}
// held props never pass through their holder (Max 12-12: "make sure no skills or characters clip through things or
// eachother"): a staff, gun, scale or any other prop in a hand whose points sink into the holder's own torso or head
// tips about the hand, a little more each frame, the way that clears it soonest; it eases back once clear. Display-only,
// undone before the next poseStep like the floor guard, so the moves' own poses are untouched
const _pb={};
function bodyBox(b){if(b._tb)return b._tb;const T=window.THREE,tb=new T.Box3();for(const m of b.body.children)if(m.isMesh){m.geometry.computeBoundingBox();const bb=m.geometry.boundingBox,sz=bb.getSize(new T.Vector3());if(Math.max(sz.x,sz.y,sz.z)>.2)tb.union(bb.clone().applyMatrix4(m.matrix))}
 if(tb.isEmpty())return b._tb=tb;const c=tb.getCenter(new T.Vector3()),h=tb.getSize(new T.Vector3()).multiplyScalar(.36);return b._tb=new T.Box3(c.clone().sub(h),c.clone().add(h))}
function propPts(g){if(g.userData.pbP)return g.userData.pbP;const T=window.THREE,pts=[],inv=new T.Matrix4().copy(g.matrixWorld).invert(),v=new T.Vector3();g.traverse(m=>{if(!m.isMesh||!m.geometry||!m.geometry.attributes.position)return;const pa=m.geometry.attributes.position,st=Math.max(1,Math.floor(pa.count/12));const M=new T.Matrix4().multiplyMatrices(inv,m.matrixWorld);for(let i=0;i<pa.count;i+=st)pts.push(v.fromBufferAttribute(pa,i).applyMatrix4(M).clone())});
 while(pts.length>48)pts.splice(Math.floor(Math.random()*pts.length),1);return g.userData.pbP=pts}
function propBody(f){const b=f.b;if(!b||!b.body||!b.head||!f.o.visible||f.flags&&f.flags.fin)return;const T=window.THREE;if(!_pb.v){_pb.v=new T.Vector3();_pb.q=new T.Quaternion();_pb.bi=new T.Matrix4();_pb.hi=new T.Matrix4();_pb.ax=[new T.Vector3(1,0,0),new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,0,-1),new T.Vector3(0,1,0),new T.Vector3(0,-1,0)]}
 const TB=bodyBox(b);if(TB.isEmpty())return;
 if(!b._pbL){const T2=window.THREE,L=[];for(const k of PROPS)if(b[k]&&b[k].isObject3D&&!(b.bladeLen&&GRIPS.includes(k)))L.push(b[k]);const skip=new Set(GRIPS.map(n=>b[n]).filter(Boolean));
  // any other object carried in a hand (shields, lances, parasols, tools): a group hung on a forearm that reaches well past the palm
  for(const fa of [b.aRf,b.aLf])if(fa)for(const g of fa.children)if(!g.isMesh&&!skip.has(g)&&!L.includes(g)&&!g.userData.costume){const bx=new T2.Box3().setFromObject(g),sz=bx.getSize(new T2.Vector3());if(Math.max(sz.x,sz.y,sz.z)>.32)L.push(g)}b._pbL=L}
 for(const g of b._pbL){if(!g||!g.isObject3D||!g.parent||g===b.blade)continue;let inArm=false;for(let q=g.parent;q&&q!==f.o;q=q.parent)if(q===b.aR||q===b.aL){inArm=true;break}if(!inArm)continue;let vis=true;for(let q=g;q&&q!==f.o;q=q.parent)if(!q.visible){vis=false;break}if(!vis){g.userData.pbA=0;continue}
  f.o.updateMatrixWorld(true);const P=propPts(g);if(!P.length)continue;
  const hits=()=>{g.updateMatrixWorld(true);_pb.bi.copy(b.body.matrixWorld).invert();_pb.hi.copy(b.head.matrixWorld).invert();let n=0;for(const p of P){const w=_pb.v.copy(p).applyMatrix4(g.matrixWorld);const bl=w.clone().applyMatrix4(_pb.bi);if(TB.containsPoint(bl)){n++;continue}const hl=w.applyMatrix4(_pb.hi);if(Math.abs(hl.x)<.12&&hl.y>.06&&hl.y<.3&&Math.abs(hl.z)<.12)n++}return n};
  const q0=g.quaternion.clone();let A=g.userData.pbA||0,di=g.userData.pbD||0;
  const apply=(d,a)=>{g.quaternion.copy(q0);if(a)g.quaternion.multiply(_pb.q.setFromAxisAngle(_pb.ax[d],a))};
  apply(di,A);let n=hits();
  if(n){if(!A){let best=1e9;for(let d=0;d<6;d++){apply(d,.35);const h=hits();if(h<best){best=h;di=d}}}const A1=Math.min(1.5,A+.18);apply(di,A1);const n1=hits();if(n1<=n){A=A1;n=n1}else apply(di,A)}
  else if(A){const A1=Math.max(0,A-.04);apply(di,A1);if(!hits())A=A1;else apply(di,A)}
  g.userData.pbA=A;g.userData.pbD=di;if(A){g.userData.pb0=q0;g.userData.pb1=g.quaternion.clone()}else g.quaternion.copy(q0)}}
function propUnbody(f){const b=f.b;if(!b||!b._pbL)return;for(const g of b._pbL){if(!g||!g.isObject3D||!g.userData.pb1)continue;if(g.quaternion.equals(g.userData.pb1))g.quaternion.copy(g.userData.pb0);g.userData.pb1=null}}
S3.propBody=propBody;S3.propUnbody=propUnbody;
S3.propFloor=propFloor;S3.propUnfloor=propUnfloor;S3.bladeGuard=bladeGuard;S3.armGround=f=>{armGround(f);legGround(f)};S3.armUnground=armUnground;S3.hangStep=hangStep;S3.bladeUnguard=bladeUnguard;
S3.sword={cut,punch,chain,solve,tip,CUTS,GUARD,at,STYLE,mirror,hang};
})();
