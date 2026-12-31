// CLIP-1223: nobody's sword, arms or legs go through their own body or clothes (the owner 12-23: "A lot of the characters sword go
// through themselves on their attacks or their clothing doesn't fit right").
// Runs last in every step, on both fighters and on every friend, clone or Stand a move brings in, using the real shape of
// each part (not a guess from the character's height):
//  1. drape: coats, robes, skirts and capes hang from the waist and lie over the legs. They used to be stiff boxes stuck
//     to the chest, so a leaning body swung its coat back and the legs came straight out through the front.
//  2. arms: a forearm that sinks into the chest or head turns its elbow out (the hand stays where the move put it); if the
//     hand itself is inside, the arm swings out just far enough.
//  3. held things: a sword, staff, gun or shield that would cut through its holder turns about the hand until it clears.
// Turns are for show only: they are taken off again before the next step, so moves and springs never see them.
// Checked by tools/clip (README there). S3.clipOff=true switches it all off (before/after comparisons).
(function(){'use strict';const S3=window.STAGE3D,T=window.THREE;if(!S3||!T)return;
const DIR=[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,-1,0],[1,0,1],[1,0,-1],[0,1,1],[0,1,-1],[1,1,1],[1,1,-1],[1,-1,1],[-1,1,1]].map(d=>{const l=Math.hypot(...d);return d.map(v=>v/l)});
const HELD=/^(grip|grip2|gripR|gripL|dR|dL|para|gun|gR|gL|shield|staff|cane|scythe|excal|blade|sword|spear|axe|scissor|knife|lance|bow|hammer|hammerGrip)$/;
const WORN=/skirt|flap|coat|cape|hem|robe|cloak|haori|kimono|apron|poncho/i;
const NOTCLOTH=/tail|wing|ribbon|sheath|scab|obi|belt|hair|^w[LR]$|back$|aura|halo|cloud|center|tower|^a\d|pipe|gear|box/i;
const shapes=new WeakMap();
// a mesh's own outline: how far it reaches along 13 directions, in its local frame times its scale (metres)
// (many parts share one geometry at different sizes, and a big body breathes: the last sizes seen are all kept, .3 % apart)
function shape(m,sc){const g=m.geometry;let l=shapes.get(g),s;if(!l)shapes.set(g,l=[]);const near=(a,b)=>Math.abs(a-b)<=.002+.003*Math.abs(b);
 for(let i=0;i<l.length;i++){s=l[i];if(near(s.sc[0],sc[0])&&near(s.sc[1],sc[1])&&near(s.sc[2],sc[2])){if(i){l[i]=l[i-1];l[i-1]=s}return s}}
 const p=g.attributes.position,lo=DIR.map(()=>1e9),hi=DIR.map(()=>-1e9),st=Math.max(1,Math.floor(p.count/600));
 for(let i=0;i<p.count;i+=st){const x=p.getX(i)*sc[0],y=p.getY(i)*sc[1],z=p.getZ(i)*sc[2];for(let k=0;k<13;k++){const D=DIR[k],v=x*D[0]+y*D[1]+z*D[2];if(v<lo[k])lo[k]=v;if(v>hi[k])hi[k]=v}}
 const c=[0,1,2].map(a=>(lo[a]+hi[a])/2),h=[0,1,2].map(a=>(hi[a]-lo[a])/2);s={sc,lo,hi,c,h,r:Math.hypot(...h)};l.unshift(s);if(l.length>40)l.pop();return s}
const _s=new T.Vector3(),_q=new T.Quaternion(),_p=new T.Vector3(),_v=new T.Vector3();
// world pose without scale + shape (a figure built mirrored, like Kaido, has a negative x scale: its outline is mirrored too)
function piece(m){m.matrixWorld.decompose(_p,_q,_s);const sc=[_s.x,Math.abs(_s.y),Math.abs(_s.z)],s=shape(m,sc);const q=_q.clone(),p=_p.clone();const c=new T.Vector3(...s.c).applyQuaternion(q).add(p);return {m,s,p,q,qi:q.clone().invert(),c,r:s.r}}
const far=(P,w)=>{const c=P.c,x=w.x-c.x,y=w.y-c.y,z=w.z-c.z;return x*x+y*y+z*z>P.r*P.r};
// depth of a world point inside a piece (negative = outside)
function depth(P,w){if(far(P,w))return -1;const l=_v.copy(w).sub(P.p).applyQuaternion(P.qi);let d=1e9;const s=P.s;for(let k=0;k<13;k++){const D=DIR[k],v=l.x*D[0]+l.y*D[1]+l.z*D[2];const e=Math.min(v-s.lo[k],s.hi[k]-v);if(e<d){d=e;if(d<0)return d}}return d}
// points spread through a piece: along its long side every step, and at the middle and near both edges of its wide side
function points(P,step){const h=P.s.h,o=[0,1,2].sort((a,b)=>h[b]-h[a]),n=Math.max(1,Math.ceil(h[o[0]]*2/step)),out=[];const wide=h[o[1]]>.045?[-.6,0,.6]:[0],deep=h[o[2]]>.06?[-.6,0,.6]:[0];
 for(let i=0;i<=n;i++)for(const u of wide)for(const w of deep){const l=[0,0,0];l[o[0]]=P.s.c[o[0]]+h[o[0]]*(-1+2*i/n)*.97;l[o[1]]=P.s.c[o[1]]+h[o[1]]*u;l[o[2]]=P.s.c[o[2]]+h[o[2]]*w;const v=new T.Vector3(l[0],l[1],l[2]).applyQuaternion(P.q).add(P.p);v.l=l;out.push(v)}return out}
const shown=(m,top)=>{for(let q=m;q;q=q.parent){if(!q.visible)return false;if(q===top)break}return true};
const solid=m=>{const M=Array.isArray(m.material)?m.material[0]:m.material;return M&&!(M.transparent&&M.opacity<.85)&&M.visible!==false&&!(M.blending===T.AdditiveBlending)};
// which part of the character a mesh belongs to
function classify(A){const b=A.b,o=A.o,name=new Map();for(const k in b)if(b[k]&&b[k].isObject3D&&!name.has(b[k]))name.set(b[k],k);
 const arms=new Map([[b.aL,'L'],[b.aR,'R']]),hipY=b.lL?b.lL.position.y:(A.h||1.8)*.5;const out=[];
 o.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||m.userData.cover||!m.geometry||!m.geometry.attributes.position)return;let reg=null,side=null,held=null,fore=false,worn=false,anc=[];
  for(let q=m;q&&q!==o;q=q.parent)anc.push(q);
  for(const q of anc){const n=name.get(q);if(n&&WORN.test(n))worn=true;if(q.name==='fist')held='fist';if(q===b.aLf||q===b.aRf)fore=true;if(arms.has(q)){reg='arm';side=arms.get(q);break}
   if(q===b.lL||q===b.lR||n==='lLk'||n==='lRk'){reg='leg';side=q===b.lL||n==='lLk'?'L':'R';if(q===b.lL||q===b.lR)break}else if(q===b.head){reg='head';break}else if(q===b.body){reg='torso';break}}
  if(!reg)reg='torso';
  if(reg==='arm'&&held!=='fist'){// held: a named prop on the arm, or a loose group on the forearm that reaches well past the hand
   for(const q of anc){if(arms.has(q)||q===b.aLf||q===b.aRf)break;const n=name.get(q);if(n&&HELD.test(n))held=q}
   if(!held&&b.aLf)for(const q of anc){const pr=q.parent;if((pr===b.aLf||pr===b.aRf)&&!q.userData.costume&&!name.has(q)||q.userData.held){const bx=new T.Box3().setFromObject(q),z=bx.getSize(new T.Vector3());if(q.userData.held===1||!q.isMesh&&Math.max(z.x,z.y,z.z)>.42)held=q;break}}}
  if(held==='fist')return;out.push({m,held,reg:held?'weapon':reg,side,fore,worn,name:name.get(anc.find(q=>name.has(q)))||''})});return out}
// cloth: a part hung on the body (or straight on the figure) that covers the legs
function markCloth(A,L){const b=A.b;if(!b.lL)return;A.o.updateMatrixWorld(true);const inv=new T.Matrix4().copy(A.o.matrixWorld).invert(),hip=b.lL.getWorldPosition(new T.Vector3()).applyMatrix4(inv).y;const sc=(A.h||1.8)/1.8;
 for(const e of L){if(e.reg!=='torso')continue;const bx=new T.Box3().setFromObject(e.m);const lo=_v.copy(bx.min).applyMatrix4(inv).y,z=bx.getSize(new T.Vector3());const r=e.m.rotation;
  e.cloth=lo<hip-.14*sc&&z.y>.16*sc&&Math.max(z.x,z.z)>.1*sc&&!NOTCLOTH.test(e.name)&&z.z<Math.max(1.3*z.x,.3*sc)&&Math.abs(r.x)<.6&&Math.abs(r.z)<.6&&e.m.geometry.attributes.position.count<700&&!e.m.userData.noDrape}}
const count=o=>{let n=1;for(const c of o.children)n+=count(c);return n};
function rig(A,now){const o=A.o;const prev=o.userData.__clip;if(prev){// sort the parts again only when something was added or taken away (looked at every 8th step)
  if(++prev.n%8&&!now)return prev.L;const c=count(o);if(c===prev.c&&prev.n<400)return prev.L}const L=classify(A);if(prev)for(const e of L){const p=prev.by.get(e.m);if(p){e.cloth=p.cloth;e.tL=p.tL;e.tR=p.tR}}else{markCloth(A,L);if(A.b.aLf)built(A,L)}o.userData.__clip={n:0,c:count(o),L,by:new Map(L.map(e=>[e.m,e]))};return L}
// how deep each forearm sits in each body part when the character stands straight with arms down: wide sleeves and big fists
// are built touching the body, and that is left alone
function built(A,L){const b=A.b,o=A.o,S=[];for(const k of ['body','head','aL','aR','aLf','aRf','lL','lR','lLk','lRk'])if(b[k]){S.push([b[k],b[k].rotation.clone()]);b[k].rotation.set(0,0,0)}o.updateMatrixWorld(true);
 const ob=L.filter(e=>(e.reg==='head'||e.reg==='leg'||e.reg==='torso'&&!e.cloth)&&shown(e.m,o)).map(e=>Object.assign(piece(e.m),{e}));for(const e of L)if(e.reg==='arm'&&e.fore&&shown(e.m,o)){const P=piece(e.m);for(const p of points(P,.09))for(const Q of ob){const d=depth(Q,p);if(d>0){const k='t'+e.side;if(!(Q.e[k]>d))Q.e[k]=d}}}
 for(const [q,r] of S)q.rotation.copy(r);o.updateMatrixWorld(true)}
// every character on the stage right now: the two fighters and any friend, clone, Stand or creature a move brought in
function actors(s){const out=[];for(const k of ['a','b']){const f=s.f&&s.f[k];if(f&&f.o&&f.b)out.push({o:f.o,b:f.b,h:f.h,fig:f.fig,key:k})}const a=s.f.a.o,b=s.f.b.o;
 const look=(o,d)=>{const u=o.userData;if(u&&u.b&&u.b.body&&o!==a&&o!==b){out.push({o,b:u.b,h:u.h||(S3.figs[u.figName]||{}).height||1.8,fig:u.figName||'?',key:'help'});return}if(d<3)for(const c of o.children)if(!c.isMesh)look(c,d+1)};
 for(const R of [s.scene,s.fxRoot])for(const o of R.children)if(o!==s.world&&o!==s.fxRoot&&o!==s.decals&&!o.isMesh&&!o.isLight)look(o,0);return out}

const _w1=new T.Vector3(),_w2=new T.Vector3();
// which way out of a piece is shortest for a point inside it: [depth, world direction]
const _n=new T.Vector3();
function exit(P,w){if(far(P,w))return null;const l=_v.copy(w).sub(P.p).applyQuaternion(P.qi),s=P.s;let d=1e9,k0=0,sg=1;for(let k=0;k<13;k++){const D=DIR[k],v=l.x*D[0]+l.y*D[1]+l.z*D[2],a=v-s.lo[k],b=s.hi[k]-v;if(a<0||b<0)return null;if(a<d){d=a;k0=k;sg=-1}if(b<d){d=b;k0=k;sg=1}}
 return [d,_n.set(DIR[k0][0]*sg,DIR[k0][1]*sg,DIR[k0][2]*sg).applyQuaternion(P.q).clone()]}
// ---------- undo ----------
const UN=[];
function keep(o){for(const u of UN)if(u.o===o)return u;const u={o,p:o.position.clone(),r:o.rotation.clone(),q0:o.quaternion.clone(),q:null,p1:null};UN.push(u);return u}
// angles and quaternion both go back to the very same numbers (setting one normally recomputes the other, and the floor and
// blade guards in sword.js only take their own turn off again when the numbers match exactly)
function put(u){const r=u.o.rotation,q=u.o.quaternion;r._x=u.r._x;r._y=u.r._y;r._z=u.r._z;r._order=u.r._order;q._x=u.q0._x;q._y=u.q0._y;q._z=u.q0._z;q._w=u.q0._w}
S3.clipUndo=()=>{for(let i=UN.length-1;i>=0;i--){const u=UN[i];if(u.q&&u.o.quaternion.equals(u.q))put(u);if(u.p1&&u.o.position.equals(u.p1))u.o.position.copy(u.p)}UN.length=0};
// turn an object about a world point by a world rotation
const _pq=new T.Quaternion(),_wq=new T.Quaternion(),_wp=new T.Vector3(),_m=new T.Matrix4();
function turn(o,H,R){const u=keep(o);o.getWorldPosition(_wp);_wp.sub(H).applyQuaternion(R).add(H);o.parent.matrixWorld.decompose(_p,_pq,_s);_wq.copy(_pq).invert().multiply(R).multiply(_pq);if(_s.x<0){_wq.y*=-1;_wq.z*=-1}o.quaternion.premultiply(_wq);
 if(_wp.distanceToSquared(H)>1e-8||o.position.lengthSq()>0){_m.copy(o.parent.matrixWorld).invert();const np=_wp.applyMatrix4(_m);if(np.distanceToSquared(o.position)>1e-8)o.position.copy(np)}
 u.q=o.quaternion.clone();u.p1=o.position.clone();o.updateMatrixWorld(true)}
// the smallest turn about H that takes a set of points out of a set of pieces, starting from last step's turn (in the
// body's frame, easing off a little each step, so the thing swings clear smoothly and stays on the side it chose)
function solve(pts,H,obs,R0,tol,floor){const R=R0.clone(),q=new T.Quaternion(),w=new T.Vector3(),r=new T.Vector3(),x=new T.Vector3();let best=null,bd=1e9;
 for(let it=0;it<14;it++){let mx=0,fix=null;for(const p of pts){r.copy(p).sub(H).applyQuaternion(R);w.copy(r).add(H);const L=r.length();if(L<.05)continue;
   for(const P of obs){const e=exit(P,w);if(!e)continue;const d=e[0]-(P.tol||tol);if(d<=0)continue;x.crossVectors(r,e[1]);const s=x.length();if(s<.2*L){if(d>mx&&!fix){mx=d;fix=null}continue}if(d>mx||!fix){mx=Math.max(mx,d);fix=x.clone().divideScalar(s).multiplyScalar(Math.min(.5,(d+.012)/s))}}
   if(floor!=null&&w.y<floor&&w.y<p.y+.001){const d=floor-w.y;x.set(0,1,0);x.crossVectors(r,x);const s=x.length();if(s>.1*L&&d>mx){mx=d;fix=x.clone().divideScalar(s).multiplyScalar(Math.min(.4,(d+.005)/s))}}}
  if(mx<bd-1e-4){bd=mx;best=R.clone()}if(!fix)break;const a=fix.length();q.setFromAxisAngle(fix.divideScalar(a),a);R.premultiply(q)}
 return [best||R,bd]}
const ID=new T.Quaternion(),AX=[];for(const x of [-1,0,1])for(const y of [-1,0,1])for(const z of [-1,0,1])if(x||y||z)AX.push(new T.Vector3(x,y,z).normalize());
const ang=q=>2*Math.acos(Math.min(1,Math.abs(q.w)));
function remember(o,k,R,bq,bqi){o.userData[k]=ang(R)>.004?bqi.clone().multiply(R).multiply(bq):null}
// last step's turn in this step's world, and the turn to use now: it eases back only as far as stays clear, and never jumps
function recall(o,k,bq,bqi,ease){const c=o.userData[k];return c?bq.clone().multiply(ease?c.clone().slerp(ID,ease):c).multiply(bqi):new T.Quaternion()}
function next(o,k,pts,H,obs,tol,floor,cap,bq,bqi){const was=recall(o,k,bq,bqi,0);let R=recall(o,k,bq,bqi,.14);if(ang(was)<.004||!clearOf(pts,H,obs,R,tol,floor)){let r=solve(pts,H,obs,was,tol,floor);R=r[0];
  // stuck between two parts (a blade between the legs): look further round for a clear way, then walk there
  if(cap>=1&&r[1]>.02&&(o.userData[k+'n']=(o.userData[k+'n']||0)+1)%3===1){const q=new T.Quaternion(),few=pts.length>40?pts.filter((p,i)=>i%Math.ceil(pts.length/40)===0):pts;let bs=r[1]-.012,bq_=null;for(const a of [.35,.7])for(const d of AX){q.setFromAxisAngle(d,a).multiply(was);if(ang(q)>cap)continue;let w=0;for(const p of few){const v=_w1.copy(p).sub(H).applyQuaternion(q).add(H);if(floor!=null&&v.y<floor)w=Math.max(w,floor-v.y);for(const P of obs){const e=depth(P,v)-(P.tol||tol);if(e>w)w=e}if(w>=bs)break}if(w<bs){bs=w;bq_=q.clone()}}
   if(bq_){r=solve(pts,H,obs,bq_,tol,floor);R=r[0]}}}
 if(ang(R)>cap)R.slerp(ID,1-cap/ang(R));const d=was.angleTo(R);if(d>.4)R=was.clone().slerp(R,.4/d);if(d>.02)o.userData[k+'k']=null;return R}
function clearOf(pts,H,obs,R,tol,floor){for(const p of pts){const w=_w1.copy(p).sub(H).applyQuaternion(R).add(H);if(floor!=null&&w.y<floor&&w.y<p.y-.001)return false;for(const P of obs)if(depth(P,w)>(P.tol||tol))return false}return true}
// has anything moved (more than about 6 mm, seen from the chest) since this was last worked out? A standing pose is solved once
// and then kept, which is also what keeps it still
function same(o,k,ps,b0,bqi){const a=[];for(const P of ps){_v.copy(P.c).sub(b0).applyQuaternion(bqi);a.push(_v.x,_v.y,_v.z);_wq.copy(bqi).multiply(P.q);const g=(_wq.w<0?-1:1)*.3;a.push(_wq.x*g,_wq.y*g,_wq.z*g)}const u=o.userData[k];if(u&&u.length===a.length){let i=0;while(i<a.length&&Math.abs(a[i]-u[i])<.006)i++;if(i===a.length)return true}o.userData[k]=a;return false}
const HANDLEN=(b,k)=>{const f=b[k+'f']||b[k];return f.localToWorld(new T.Vector3(0,-(f.userData.len||(b[k+'f']?.36:.68)),0))};
// characters built on another plan (spiders, giant hands, a toad): their parts overlap on purpose
const ODD=/^(umabeast|umaautumn|handdemon|hollow|cart|gamabunta|mbeast|melz|chimant|cocytus|beast|ptitan|ftitan|panda|muscular)/;
function held(A,L,by){const b=A.b,o=A.o,W=new Map();for(const e of L)if(e.reg==='weapon'&&shown(e.m,o)&&solid(e.m)){if(!W.has(e.held))W.set(e.held,[]);W.get(e.held).push(e)}if(!W.size)return;const sc=Math.max(1,(A.h||1.8)/1.8);
 b.body.updateMatrixWorld(true);const bq=b.body.getWorldQuaternion(new T.Quaternion()),bqi=bq.clone().invert(),b0=b.body.getWorldPosition(new T.Vector3());
 for(const [g,es] of W){if(!g.parent)continue;const side='a'+es[0].side,oth=side==='aR'?'aL':'aR',H=HANDLEN(b,side);let pc=es.map(e=>piece(e.m));if(pc.length>3){const m=Math.max(...pc.map(P=>P.r));pc=pc.filter(P=>P.r>m*.2)}
  const still=es[0].name!=='shield'&&same(g,'__cwk',pc.concat(by.all.filter(P=>P.e.reg!=='torso'&&P.r>.1*sc)),b0,bqi);if(still){const c=g.userData.__cw;if(c)turn(g,H,bq.clone().multiply(c).multiply(bqi));continue}
  // pieces near enough to matter: the weapon can turn any way about the hand
  let reach=0;const pts=[];for(const P of pc)for(const p of points(P,Math.max(.045*sc,P.r/14))){const l=p.distanceTo(H);if(l<.2*sc)continue;reach=Math.max(reach,l);pts.push(p)}
  const OH=b[oth]?HANDLEN(b,oth):null;const obs=[];for(const P of by.all){if(P.e.reg==='arm'&&P.e.side===es[0].side&&P.e.fore&&P.r<.3*sc&&P.c.distanceTo(H)<.12*sc)continue;if(P.e.cloth&&Math.min(P.s.h[0],P.s.h[2])<.07*sc)continue;if(P.e.reg==='arm'&&P.e.side!==es[0].side&&OH&&P.c.distanceTo(OH)<.2*sc&&OH.distanceTo(H)<.35*sc)continue;if(P.c.distanceTo(H)<reach+P.r){P.tol=0;/* the hand itself is in it: no turn can clear that */const i=depth(P,H);P.tol=i>-.5&&i>.01*sc?i+.02*sc:0;obs.push(P)}}
  // a shield strapped to the arm keeps its angle and is moved off the body instead, a hand's width or so
  if(es[0].name==='shield'){const d=pc[0].c.clone().sub(b.body.getWorldPosition(new T.Vector3())).setY(0);if(d.lengthSq()<1e-4)continue;d.normalize();const was=g.userData.__cm||0,ob=obs.filter(P=>P.e.reg!=='arm'||P.e.side===es[0].side&&!P.e.fore),w=new T.Vector3();let off=0;for(;off<.34*sc;off+=.03*sc){let in_=false;for(const p of pts){w.copy(p).addScaledVector(d,off);for(const P of ob)if(depth(P,w)>.012){in_=true;break}if(in_)break}if(!in_)break}
   off=off>was?Math.min(off,was+.15*sc):Math.max(off,was-.02*sc);g.userData.__cm=off;if(off>.004){const u=keep(g);_m.copy(g.parent.matrixWorld).invert();g.position.copy(g.getWorldPosition(w).addScaledVector(d,off).applyMatrix4(_m));u.p1=g.position.clone();g.updateMatrixWorld(true)}continue}
  const R0=recall(g,'__cw',bq,bqi,.14);if(!obs.length&&ang(R0)<.01){g.userData.__cw=null;continue}
  // a light touch is left as the move posed it
  if(!g.userData.__cw){let w=0;for(const p of pts)for(const P of obs){const d=depth(P,p)-(P.tol||0);if(d>w)w=d}if(w<.035*sc)continue}
  const R=next(g,'__cw',pts,H,obs,.004,.03,1,bq,bqi);if(ang(R)>.004)turn(g,H,R);remember(g,'__cw',R,bq,bqi);}}
// an arm folded deep into the chest, head or lap (more than the elbow alone can clear): the hand comes forward just far enough
// and the elbow bends to follow. Hands that work together (cupped, clasped, on one hilt) move together, so they stay together.
const FWD=[[0,0,1],[.6,0,.8],[0,.5,.86],[0,-.45,.9]],SW=[0,.35,-.35,.7,-.7,1.1,-1.1];
function reach(A,L,by){const b=A.b,o=A.o,sc=Math.max(1,(A.h||1.8)/1.8),done=new Set(),bq=b.body.getWorldQuaternion(new T.Quaternion()),bqi=bq.clone().invert(),b0=b.body.getWorldPosition(new T.Vector3());
 const loc=v=>_v.copy(v).sub(b0).applyQuaternion(bqi),M=[];
 for(const k of ['aL','aR']){const a=b[k],f=b[k+'f'];if(!a||!f||a.parent!==b.body||f.parent!==a||!shown(a,o))continue;const sd=k[1];const es=L.filter(e=>e.reg==='arm'&&e.fore&&e.side===sd&&shown(e.m,o)&&solid(e.m)),mine=es.map(e=>piece(e.m)).filter(P=>P.r>=.045*sc);if(!mine.length)continue;
  const S=a.getWorldPosition(new T.Vector3()),E=f.getWorldPosition(new T.Vector3()),H=HANDLEN(b,k),pts=[];for(const P of mine)for(const p of points(P,.075*sc))pts.push(p);
  const obs=by.all.filter(P=>P.r>.1*sc&&(P.e.reg==='head'||P.e.reg==='leg'||P.e.reg==='torso'&&!P.e.cloth)).map(P=>({P,tol:Math.max((P.e.reg==='leg'?.03:.022)*sc,(P.e['t'+sd]||0)+.02*sc)}));
  M.push({k,a,f,S,E,H,pts,obs,mine,Lu:E.distanceTo(S),Lf:H.distanceTo(E),sx:Math.sign(loc(S).x)})}
 if(!M.length)return done;const joined=M.length===2&&M[0].H.distanceTo(M[1].H)<.2*sc;
 const deep=(m,f)=>{let d=0;for(const p of m.pts){const w=f?f(p):p;for(const {P,tol} of m.obs){const e=depth(P,w)-tol;if(e>d)d=e}}return d};
 // arm m with its hand moved by off (world) and its elbow turned by sw round the new shoulder-hand line
 const place=(m,off,sw)=>{const H1=m.H.clone().add(off),d=H1.clone().sub(m.S);const l=Math.max(Math.abs(m.Lu-m.Lf)+.02,Math.min((m.Lu+m.Lf)*.985,d.length()));d.normalize();H1.copy(m.S).addScaledVector(d,l);
  const u=m.E.clone().sub(m.S);u.addScaledVector(d,-u.dot(d));if(u.length()<.01)u.set(0,-1,0).addScaledVector(d,d.y);u.normalize().applyAxisAngle(d,sw);const al=(m.Lu*m.Lu-m.Lf*m.Lf+l*l)/(2*l),E1=m.S.clone().addScaledVector(d,al).addScaledVector(u,Math.sqrt(Math.max(0,m.Lu*m.Lu-al*al)));
  const e0=m.E.clone().sub(m.S).normalize(),Ra=new T.Quaternion().setFromUnitVectors(e0,E1.clone().sub(m.S).normalize()),h0=m.H.clone().sub(m.E).normalize().applyQuaternion(Ra),Rf=new T.Quaternion().setFromUnitVectors(h0,H1.clone().sub(E1).normalize()),W=Rf.clone().multiply(Ra);const el=loc(E1);
  return {E1,Ra,Rf,W,bad:el.z<-.13*sc&&el.x*m.sx<.3*sc,at:p=>_w1.copy(p).sub(m.E).applyQuaternion(W).add(E1)}};
 const G=joined?[M]:M.map(m=>[m]);
 for(const g of G){// a hand that is already clear of the body off to its own side (arms spread for a Final Flash) hardly moves: only its elbow gives way
  const max=(joined?.36:g[0].obs.some(({P})=>depth(P,g[0].H)>0)||loc(g[0].H).x*g[0].sx<.06*sc?.42:.09)*sc;const was=g[0].a.userData.__cr,need=Math.max(...g.map(m=>deep(m)));if(!was&&need<.045*sc)continue;
  const still=same(g[0].a,'__crk',g.flatMap(m=>m.mine).concat(by.all.filter(P=>P.e.reg==='head'||P.e.reg==='leg')),b0,bqi)&&was&&was.end;let r=was;
  if(!still){const w0=was||{off:[0,0,0],sw:g.map(()=>0)},off=new T.Vector3();let best=null,bs=1e9;const tryAt=v=>{off.set(v[0],v[1],v[2]).applyQuaternion(bq);let d=0;const sw=[];g.forEach((m,i)=>{let bd=1e9,b_=0;for(const s of SW){const q=place(m,off,s);if(q.bad)continue;const e=deep(m,q.at)+.012*Math.abs(s-w0.sw[i]);if(e<bd-.004){bd=e;b_=s}if(bd<.006)break}sw.push(b_);d=Math.max(d,bd)});const c=Math.max(0,d-.012)+.12*Math.hypot(...v);if(c<bs){bs=c;best={off:v,sw}}return d};
   // last step's answer, eased back a little, is used again while it still clears (steady, and cheap)
   const fits=k=>{off.set(...w0.off).multiplyScalar(k).applyQuaternion(bq);return g.every((m,i)=>{const q=place(m,off,w0.sw[i]);return !q.bad&&deep(m,q.at)<.018})};
   let ok=false;if(was&&need>=.01)for(const k of [.9,1])if(!ok&&fits(k)){ok=true;best={off:w0.off.map(v=>v*k),sw:w0.sw}}if(!ok)ok=need<.01||tryAt([0,0,0])<.014;for(let n=1;n<=8&&!ok;n++){const l=max*n/8;for(const [x,y,z] of FWD){if(joined&&(x||y>0))continue;if(tryAt([x*l*g[0].sx,y*l,z*l])<.014)ok=true}}
   if(need<.01||!best)best={off:[0,0,0],sw:g.map(()=>0)};
   // ease there: the hand moves at most a hand's width per step out, slower back
   const dv=best.off.map((v,i)=>v-w0.off[i]),dl=Math.hypot(...dv),out=Math.hypot(...best.off)>Math.hypot(...w0.off),lim=(out?.07:.03)*sc,kk=dl>lim?lim/dl:1;let end=kk===1;r={off:w0.off.map((v,i)=>v+dv[i]*kk),sw:best.sw.map((s,i)=>{const d=s-w0.sw[i];if(Math.abs(d)>.4){end=false;return w0.sw[i]+Math.sign(d)*.4}return s}),end};
   if(need<.01&&Math.hypot(...r.off)<.004&&r.sw.every(s=>Math.abs(s)<.02)){for(const m of g)m.a.userData.__cr=null;continue}}
  for(const m of g)m.a.userData.__cr=null;g[0].a.userData.__cr=r;const off=new T.Vector3(...r.off).applyQuaternion(bq);
  // an energy ball held in the hand (or between both) goes with it
  if(off.length()>.01&&FX){const mid=new T.Vector3();for(const m of g)mid.addScaledVector(m.H,1/g.length);const rr=(joined?.42:.26)*sc;for(const c of FX.children){if(!c.visible||c.position.distanceTo(mid)>rr)continue;const u=keep(c);c.position.add(off);u.p1=c.position.clone();c.updateMatrixWorld(true)}}
  g.forEach((m,i)=>{const q=place(m,off,r.sw[i]);const ws=[...new Set(L.filter(e=>e.reg==='weapon'&&e.side===m.k[1]).map(e=>e.held))];turn(m.a,m.S,q.Ra);turn(m.f,q.E1,q.Rf);const h2=HANDLEN(b,m.k),Wi=q.W.clone().invert();for(const w of ws)if(w.parent)turn(w,h2,Wi);m.a.userData.__cs=0;m.a.userData.__ca=null;m.a.userData.__cak=null;done.add(m.k);by.moved(m.k)})}
 return done}
function arms(A,L,by){const done=reach(A,L,by);const b=A.b,o=A.o,sc=Math.max(1,(A.h||1.8)/1.8);const bq=b.body.getWorldQuaternion(new T.Quaternion()),bqi=bq.clone().invert(),b0=b.body.getWorldPosition(new T.Vector3());
 for(const k of ['aL','aR']){const a=b[k],f=b[k+'f'];if(!a||!f||done.has(k)||a.parent!==b.body||!shown(a,o))continue;const es=L.filter(e=>e.reg==='arm'&&e.fore&&'a'+e.side===k&&shown(e.m,o)&&solid(e.m));if(!es.length)continue;
  const S=a.getWorldPosition(new T.Vector3()),g=[...new Set(L.filter(e=>e.reg==='weapon'&&'a'+e.side===k).map(e=>e.held))];
  const spin=R=>{turn(a,S,R);const Ri=R.clone().invert(),h2=HANDLEN(b,k);for(const w of g)if(w.parent)turn(w,h2,Ri)};// what the hand holds keeps pointing where the move aimed it
  const mine=es.map(e=>piece(e.m)).filter(P=>P.r>=.045*sc);if(!mine.length)continue;
  if(same(a,'__cak',mine.concat(by.all.filter(P=>P.r>.1*sc&&P.e.reg!=='torso'&&!(P.e.reg==='arm'&&(!P.e.fore||P.e.side===es[0].side)))),b0,bqi)){const cs=a.userData.__cs,ca=a.userData.__ca;if(cs)spin(new T.Quaternion().setFromAxisAngle(HANDLEN(b,k).sub(S).normalize(),cs));if(ca)spin(bq.clone().multiply(ca).multiply(bqi));if(cs||ca)by.moved(k);continue}
  const pts=[];let reach=0;for(const P of mine){for(const p of points(P,.075*sc)){pts.push(p);reach=Math.max(reach,p.distanceTo(S))}}
  const ok='a'+(k==='aL'?'R':'L'),OH=b[ok]?HANDLEN(b,ok):null,H0=HANDLEN(b,k),apart=OH&&OH.distanceTo(H0)>.2*sc;
  const near=by.all.filter(P=>P.r>.1*sc&&P.c.distanceTo(S)<reach+P.r&&(P.e.reg==='head'||P.e.reg==='leg'||P.e.reg==='torso'&&!P.e.cloth||apart&&P.e.reg==='arm'&&P.e.fore&&P.e.side!==es[0].side)),obs=near.filter(P=>P.e.reg!=='arm');if(!near.length)continue;for(const P of near)P.tol=Math.max((P.e.reg==='leg'?.03:.022)*sc,(P.e['t'+es[0].side]||0)+.02*sc);
  const E=f.getWorldPosition(new T.Vector3()),H=HANDLEN(b,k),ax=H.clone().sub(S),al=ax.length();ax.normalize();
  const worst=R=>{let d=0;for(const p of pts){const w=_w1.copy(p).sub(S).applyQuaternion(R).add(S);for(const P of near){const e=depth(P,w);if(e-P.tol>d)d=e-P.tol}}return d};
  const s0=a.userData.__cs||0,q=new T.Quaternion();let sw=s0*.86,d0=worst(q.setFromAxisAngle(ax,sw));if(d0>.004&&s0){sw=s0;d0=worst(q.setFromAxisAngle(ax,sw))}
  // 1. the elbow turns round the line from shoulder to hand; the hand does not move
  const off=E.clone().sub(S);off.addScaledVector(ax,-off.dot(ax));
  // never round behind the back: an arm that reaches across the body (a wound-up Kamehameha) goes across the front of it
  const loc=v=>_v.copy(v).sub(b0).applyQuaternion(bqi),sx=Math.sign(loc(S).x),cross=loc(H).x*sx<.06*sc,behind=r=>{_v.copy(E).sub(S).applyQuaternion(r).add(S).sub(b0).applyQuaternion(bqi);return _v.z<(cross?.04:-.13)*sc&&_v.x*sx<.3*sc};
  if(behind(q.setFromAxisAngle(ax,sw))){sw*=.6;d0=worst(q.setFromAxisAngle(ax,sw))}
  if(d0>.004&&al>.12&&off.length()>.03*sc){let bs=sw,bd=d0;out:for(const st of [.12,.25,.4,.6,.85,1.1,1.4])for(const sg of [1,-1]){const s=s0+st*sg;if(Math.abs(s)>1.5)continue;q.setFromAxisAngle(ax,s);if(behind(q))continue;const d=worst(q);if(d<bd-.006){bd=d;bs=s;if(d<=.004)break out}}sw=bs;d0=bd}
  if(Math.abs(sw-(a.userData.__cs||0))>.45)sw=(a.userData.__cs||0)+Math.sign(sw-(a.userData.__cs||0))*.45,a.userData.__cak=null;a.userData.__cs=Math.abs(sw)>.01?sw:0;
  if(a.userData.__cs){spin(new T.Quaternion().setFromAxisAngle(ax,a.userData.__cs));pts.forEach(p=>p.sub(S).applyQuaternion(q.setFromAxisAngle(ax,a.userData.__cs)).add(S))}
  // 2. still inside (the hand itself is in the chest): swing the arm out
  // (never when both hands are together: cupped for a Kamehameha, clasped, or on one hilt, they stay together; an arm that
  // reaches across the body only makes way for the head)
  if(OH&&!apart)d0=0;const R0=recall(a,'__ca',bq,bqi,.14);if(d0<=.004&&ang(R0)<.01){a.userData.__ca=null;by.moved(k);continue}const R=OH&&!apart?R0:next(a,'__ca',pts,S,cross?obs.filter(P=>P.e.reg==='head'):obs,.022*sc,null,.9,bq,bqi);if(ang(R)>.004)spin(R);remember(a,'__ca',R,bq,bqi);by.moved(k)}}
// ---------- last of all: whatever is still inside (TOUCH-1225) ----------
// the steps above know tidy cases (an elbow that turns, two hands that come forward). A forearm or hand that is still more than
// a finger deep in the own chest, head, lap or other arm is brought to the surface here: shoulder and elbow turn together, as
// little as possible, from where they were a step ago.
const _ra=new T.Quaternion(),_rf=new T.Quaternion(),_ax=new T.Vector3();
// w=true: the same for what the hand holds, arm and all, when turning it in the fist was not enough
function settle(A,L,by,w,again=''){const KEY=(w?'__sw':'__st')+again,b=A.b,o=A.o,sc=Math.max(1,(A.h||1.8)/1.8),bq=b.body.getWorldQuaternion(new T.Quaternion()),bqi=bq.clone().invert(),b0=b.body.getWorldPosition(new T.Vector3());
 for(const k of ['aL','aR']){const a=b[k],f=b[k+'f'];if(!a||!a.parent||!shown(a,o))continue;const sd=k[1];let mine=w?L.filter(e=>e.reg==='weapon'&&e.side===sd&&shown(e.m,o)&&solid(e.m)).map(e=>Object.assign(piece(e.m),{e})):by.all.filter(P=>P.e.reg==='arm'&&P.e.side===sd&&(!f||P.e.fore));if(!mine.length)continue;if(w&&mine.length>3){const m=Math.max(...mine.map(P=>P.r));mine=mine.filter(P=>P.r>m*.1)}
  const S=a.getWorldPosition(new T.Vector3()),H=HANDLEN(b,k),E=f?f.getWorldPosition(new T.Vector3()):H.clone(),rch=Math.max(...mine.map(P=>P.c.distanceTo(S)+P.r))+.1*sc,near=by.all.filter(P=>(P.e.reg==='arm'?P.e.side!==sd&&(!f||P.e.fore)||w&&f&&P.e.side===sd&&!P.e.fore:P.e.reg==='leg'||P.r>.1*sc&&(!P.e.cloth||Math.min(P.s.h[0],P.s.h[2])>.07*sc))&&P.c.distanceTo(S)<rch+P.r).map(P=>({P,own:w&&P.e.reg==='arm'&&P.e.side===sd,tol:P.e.reg==='arm'?.012*sc:Math.max(.012*sc,(P.e['t'+sd]||0)+.008*sc)}));
  let was=a.userData[KEY];if(!near.length&&!was)continue;
  const oh=w&&b[sd==='L'?'aR':'aL']?HANDLEN(b,sd==='L'?'aR':'aL'):null;let pts=[];for(const P of mine)for(const p of points(P,w?Math.max(.05*sc,P.r/12):.06*sc)){if(w&&(p.distanceTo(H)<.1*sc||oh&&p.distanceTo(oh)<.17*sc))continue;pts.push(p)}if(!f&&!w){const l=.35*H.distanceTo(S);pts=pts.filter(p=>p.distanceTo(S)>l)} // (a one-piece arm: its root sits in the shoulder)
  if(!pts.length)continue;const hinge=f?_ax.setFromMatrixColumn(a.matrixWorld,0).normalize().clone():null,bend=f?E.clone().sub(S).angleTo(H.clone().sub(E)):0;
  const pose=v=>{const l=Math.hypot(v[0],v[1],v[2]);_ra.identity();if(l>1e-5)_ra.setFromAxisAngle(_ax.set(v[0]/l,v[1]/l,v[2]/l).applyQuaternion(bq),l);if(f)_rf.setFromAxisAngle(hinge,v[3])};
  const at=p=>{const w=_w1.copy(p);if(f)w.sub(E).applyQuaternion(_rf).add(E);return w.sub(S).applyQuaternion(_ra).add(S)};
  const deep=v=>{pose(v);let mx=0,sm_=0;for(const p of pts){const w=at(p);let m=0,h=null;for(const {P,tol,own} of near){/* its own upper arm turns along at the shoulder: only the elbow counts there */const d=depth(P,own?h||(h=_w2.copy(p).sub(E).applyQuaternion(_rf).add(E)):w)-tol;if(d>m)m=d}sm_+=m;if(m>mx)mx=m}return [mx,sm_/pts.length]};
  const zero=[0,0,0,0];let v=was?was.map(x=>x*.88):zero;if(Math.hypot(...v)<.01)v=zero;let d=deep(v);if(!was&&d[0]<(w?.022:.016)*sc)continue;
  if(d[0]>.004*sc&&was){v=was;d=deep(v)}
  if(d[0]>.004*sc){const h=H.clone(),cost=(v,d)=>Math.max(0,d[0]-.003*sc)+.5*d[1]+.012*Math.hypot(...v)*sc+.05*(at(h),_w1.distanceTo(H))+(was?.03*Math.hypot(v[0]-was[0],v[1]-was[1],v[2]-was[2],v[3]-was[3])*sc:0)/* no twitching between two ways out */;let c=cost(v,d);
   for(const st of [.3,.15,.07,.03])for(let r=0;r<3;r++){let b_=null;for(let i=0;i<(f?4:3);i++)for(const g of [st,-st]){const u=v.slice();u[i]+=g;if(Math.hypot(u[0],u[1],u[2])>1||Math.abs(u[3])>1.2||u[3]>bend)continue;const e=deep(u),q=cost(u,e);if(q<c-1e-4){c=q;b_=u;d=e}}if(!b_)break;v=b_}
   // stuck (folded arms, a hand behind the hip): try from an arm that is out to the side, forward or up
   if(d[0]>.03*sc&&(a.userData[KEY+'n']=(a.userData[KEY+'n']||0)+1)%4===1){const sx=Math.sign(_v.copy(S).sub(b0).applyQuaternion(bqi).x)||1;for(const sd_ of [[0,0,.5*sx,0],[-.5,0,0,0],[0,.5*sx,0,0],[0,-.5*sx,0,0],[-.4,0,.4*sx,-.3],[.4,0,.4*sx,0]]){let u=sd_,e=deep(u),q=cost(u,e);for(const st of [.2,.08])for(let r=0;r<2;r++){let b_=null;for(let i=0;i<(f?4:3);i++)for(const g of [st,-st]){const y=u.slice();y[i]+=g;if(Math.hypot(y[0],y[1],y[2])>1||Math.abs(y[3])>1.2||y[3]>bend)continue;const z=deep(y),j=cost(y,z);if(j<q-1e-4){q=j;b_=y;e=z}}if(!b_)break;u=b_}if(q<c-.004){c=q;v=u;d=e}}}}
  // no faster than an arm moves
  const w0=was||zero,dl=Math.hypot(...v.map((x,i)=>x-w0[i])),at_=l=>dl>l?v.map((x,i)=>w0[i]+(x-w0[i])*l/dl):v;let vl=at_(.3);if(vl!==v&&deep(vl)[0]>.03*sc)vl=at_(.8);v=vl; // (faster only when the move itself throws the arm in)
  if(Math.hypot(...v)<.01){a.userData[KEY]=null;continue}a.userData[KEY]=v;pose(v);const Ra=_ra.clone(),Rf=_rf.clone(),ws=w?[]:[...new Set(L.filter(e=>e.reg==='weapon'&&e.side===sd).map(e=>e.held))];
  if(f)turn(f,E,Rf);turn(a,S,Ra);const h2=HANDLEN(b,k),Wi=Ra.clone().multiply(Rf).invert();for(const w of ws)if(w.parent)turn(w,h2,Wi);by.moved(k)}}
// ---------- drape ----------
const sm=(a,b,x)=>{const k=Math.max(0,Math.min(1,(x-a)/(b-a)));return k*k*(3-2*k)},mix=(a,b,k)=>a+(b-a)*k;
// cut a mesh's triangles along planes so stiff boxes can bend (attributes carried along); y and x levels in the figure's frame
function slice(g,M,ys,xs,zs){const G=g.index?g.toNonIndexed():g,at=Object.keys(G.attributes).filter(n=>['position','normal','uv','color'].includes(n)),sz=at.map(n=>G.attributes[n].itemSize),n=G.attributes.position.count;let tri=[];const v=new T.Vector3();
 const gr=G.groups,mat=i=>{for(const q of gr)if(i>=q.start&&i<q.start+q.count)return q.materialIndex||0;return 0};
 for(let i=0;i<n;i+=3){const t=[];t.g=gr.length?mat(i):0;for(let j=0;j<3;j++){v.fromBufferAttribute(G.attributes.position,i+j).applyMatrix4(M);t.push({y:v.y,x:v.x,z:v.z,a:at.map((nm,q)=>{const A=G.attributes[nm],o=[];for(let c=0;c<sz[q];c++)o.push(A.array[(i+j)*sz[q]+c]);return o})})}tri.push(t)}
 const L=(p,q,k)=>({y:mix(p.y,q.y,k),x:mix(p.x,q.x,k),z:mix(p.z,q.z,k),a:p.a.map((u,i)=>u.map((z,c)=>mix(z,q.a[i][c],k)))});
 for(const [ax,ls] of [['y',ys],['x',xs],['z',zs]])for(const l of ls){const out=[];for(const t of tri){const s=t.map(p=>Math.abs(p[ax]-l)<.004?0:p[ax]-l);/* the same rounding for every triangle on an edge, or pinholes open */if(Math.min(...s)>=0||Math.max(...s)<=0){out.push(t);continue}
   const up=[],dn=[];for(let j=0;j<3;j++){const p=t[j],q=t[(j+1)%3],a=s[j],b=s[(j+1)%3];if(a>=0)up.push(p);if(a<=0)dn.push(p);if(a>0&&b<0||a<0&&b>0){const m=L(p,q,a/(a-b));up.push(m);dn.push(m)}}
   for(const P of [up,dn])for(let j=1;j<P.length-1;j++){const u=[P[0],P[j],P[j+1]];u.g=t.g;out.push(u)}}tri=out;if(tri.length>2500)break}
 if(gr.length)tri.sort((a,b)=>a.g-b.g);
 const R=new T.BufferGeometry();at.forEach((nm,q)=>{const A=new Float32Array(tri.length*3*sz[q]);let o=0;for(const t of tri)for(const p of t)for(const c of p.a[q])A[o++]=c;R.setAttribute(nm,new T.BufferAttribute(A,sz[q]))});if(G!==g)G.dispose();const W=weld(R);if(gr.length)for(let i=0,j;i<tri.length;i=j){for(j=i;j<tri.length&&tri[j].g===tri[i].g;)j++;W.addGroup(i*3,(j-i)*3,tri[i].g)}return W}
// share equal corners between triangles: a quarter of the points to move each step
function weld(g){const at=Object.keys(g.attributes),n=g.attributes.position.count,seen=new Map(),ix=[],keep=[];for(let i=0;i<n;i++){let k='';for(const a of at){const A=g.attributes[a];for(let c=0;c<A.itemSize;c++)k+=Math.round(A.array[i*A.itemSize+c]*2e3)+','}let j=seen.get(k);if(j==null){j=keep.length;seen.set(k,j);keep.push(i)}ix.push(j)}
 const R=new T.BufferGeometry();for(const a of at){const A=g.attributes[a],z=A.itemSize,O=new Float32Array(keep.length*z);keep.forEach((i,j)=>{for(let c=0;c<z;c++)O[j*z+c]=A.array[i*z+c]});R.setAttribute(a,new T.BufferAttribute(O,z))}R.setIndex(ix);g.dispose();return R}
function chain(o,top){const M=new T.Matrix4();for(let q=o;q&&q!==top;q=q.parent){q.updateMatrix();M.premultiply(q.matrix)}return M}
function clothInit(A,L){const b=A.b,o=A.o,D={list:[],key:''};if(!b.lL||!b.lR||b.lL.parent!==o||b.lR.parent!==o||b.body.parent!==o)return D;
 const hy=b.hipY0!=null?b.hipY0:b.lL.position.y,by=b.body.userData.y0!=null?b.body.userData.y0:b.body.position.y;D.hy=hy;D.by=by;D.hx=Math.abs(b.lL.position.x);
 const bx=new T.Box3();for(const e of L)if(e.reg==='leg'&&e.side==='L'){const m=e.m,M=chain(m,b.lL);if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();bx.union(m.geometry.boundingBox.clone().applyMatrix4(M))}
 D.len=bx.isEmpty()?hy:Math.max(.1,-bx.min.y);D.A=b.lLk?Math.abs(b.lLk.position.y):D.len*.5;D.lz=Math.max(.04,Math.min(.2,bx.isEmpty()?.1:Math.min(bx.max.z,-bx.min.z)));D.lx=bx.isEmpty()?.08:Math.max(.04,(bx.max.x-bx.min.x)/2);
 const T0=new T.Matrix4().makeTranslation(b.body.position.x,by,b.body.position.z);
 for(const e of L)if(e.cloth){const m=e.m;let par=null;for(let q=m;q&&q!==o;q=q.parent)if(q===b.body)par=b.body;const top=par||o;if(m.isSkinnedMesh)continue;
  const M=chain(m,top);if(par)M.premultiply(T0);const s=[-.17,-.11,-.05,.05,.12,.2,.3];for(let y=.4;y<D.len+.1;y+=.1)s.push(y);s.push(D.A-.05,D.A+.05);
  const g=slice(m.geometry,M,s.map(y=>hy-y),[-D.hx-D.lx,-D.hx,-.05,.05,D.hx,D.hx+D.lx],[-.055,.055].map(z=>z+b.lL.position.z));m.geometry.dispose();m.geometry=g;m.frustumCulled=false;g.computeBoundingBox();g.computeBoundingSphere();
  // only the points from the waist down ever move
  const low=[],zr=[],pa=g.attributes.position,E=M.elements;let ex=.06,ez=.06;for(let i=0;i<pa.count;i++){const X=pa.getX(i),Y=pa.getY(i),Z=pa.getZ(i),h=E[1]*X+E[5]*Y+E[9]*Z+E[13];if(h>=hy+.22)continue;low.push(i*3);zr.push(E[2]*X+E[6]*Y+E[10]*Z+E[14]);if(h<hy+.05){ex=Math.max(ex,Math.abs(E[0]*X+E[4]*Y+E[8]*Z+E[12]));ez=Math.max(ez,Math.abs(E[2]*X+E[6]*Y+E[10]*Z+E[14]-b.lL.position.z))}}
  D.list.push({m,low,zr,ex,ez,par,top,p0:g.attributes.position.array.slice(),n0:g.attributes.normal?g.attributes.normal.array.slice():null})}
 return D}
const _d=new T.Vector3(),_e=new T.Vector3();
function legLine(D,b,k){const l=b[k],kn=b[k+'k'],d=_d.set(0,-1,0).applyEuler(l.rotation);const r={x:l.position.x,y:l.position.y,z:l.position.z,p1:Math.atan2(d.z,-d.y),s1:Math.asin(Math.max(-1,Math.min(1,d.x)))};
 const e=_e.set(0,-1,0);if(kn)e.applyEuler(kn.rotation);e.applyEuler(l.rotation);
 const z=l.userData.bent;if(z){/* Bulma's smooth legs bend without a knee joint: [foot up, foot forward, knee forward] */const h=D.len/2;d.set(0,z[0]/2-h,z[1]/2+z[2]);e.set(0,z[0]/2-h,z[1]/2-z[2]);r.p1=Math.atan2(d.z,-d.y);d.normalize();e.normalize()}
 const K=[d.y*D.A,d.z*D.A];r.p2=Math.atan2(e.z,-e.y);const B=D.len-D.A,an=[K[0]+e.y*B,K[1]+e.z*B];
 // front of the cloth: over a leg that comes forward, straight down past the knee if the shin folds back
 r.f1=Math.max(0,r.p1);r.f2=Math.max(0,r.p2);
 // back of the cloth: pushed back by a trailing thigh or a heel kicked up behind
 r.b1=Math.min(0,r.p1);const kb=[-Math.cos(r.b1)*D.A,Math.sin(r.b1)*D.A];const dz=an[1]-kb[1],dy=kb[0]-an[0];r.b2=dz<0?Math.max(-1.25,r.b1-.9,Math.min(0,Math.atan2(dz,Math.max(.02,dy)))):0;
 // the leg's own faces, for the last push: where thigh and shin start (y, z from the hip), which way they run, how long they are
 const n1=Math.hypot(d.y,d.z)||1,n2=Math.hypot(e.y,e.z)||1;r.T=[[0,0,d.y/n1,d.z/n1,D.A],[K[0],K[1],e.y/n2,e.z/n2,B]];return r}
// push a cloth point (y, z from the hip) that is in front of (sg 1) or behind (sg -1) a leg out through that leg's face
const C1=[0,0],C2=[0,0];
function clear(D,r,y,z,sg,out){let Y=y,Z=z;for(const [ky,kz,uy,uz,len] of r.T){const ny=uz*sg,nz=-uy*sg,dy=Y-ky,dz=Z-kz,al=dy*uy+dz*uz;if(al<-.05||al>len+.03)continue;const need=D.lz+.02-(dy*ny+dz*nz);if(need<=0||need>2*D.lz+.1)continue;const m=need*sm(-.05,.02,al);Y+=ny*m;Z+=nz*m}out[0]=Y-y;out[1]=Z-z}
function drapePt(D,r,s,z,wf,out){const k0=sm(0,.12,s),a1=mix(r.b1,r.f1,wf),a2=mix(r.b2,r.f2,wf),A=D.A;const an=mix(a1,a2,sm(A-.07,A+.07,s))*k0;let y,zz;if(s<=A){y=-Math.cos(a1)*s;zz=Math.sin(a1)*s}else{y=-Math.cos(a1)*A-Math.cos(a2)*(s-A);zz=Math.sin(a1)*A+Math.sin(a2)*(s-A)}
 out[0]=y+Math.sin(an)*z;out[1]=zz+Math.cos(an)*z;out[2]=an}
const O1=[0,0,0],O2=[0,0,0],_iv=new T.Matrix4(),_ro=new T.Matrix4(),_rq=new T.Matrix4(),_bm=new T.Matrix4(),_mm=new T.Matrix4();
function drape(A,L){const b=A.b,o=A.o;let D=o.userData.__drape;if(!D)D=o.userData.__drape=clothInit(A,L);if(!D.list.length)return;
 // hanging flaps of older coats swing by themselves; the drape does it all now
 if(b.flaps)for(const F of b.flaps)if(D.list.some(c=>{for(let q=c.m;q;q=q.parent)if(q===F.g)return true})){F.g.rotation.x=0;if(F.ax==='z')F.g.rotation.z=0}
 const l=legLine(D,b,'lL'),r=legLine(D,b,'lR');const lf=l.x<=r.x?l:r,rt=lf===l?r:l;const B=b.body,tw=B.rotation.y,dy=(l.y+r.y)/2-D.hy;
 let legs=null;const flat=o.matrixWorld.elements[5]/(o.scale.y||1)>.8,fl=o.matrixWorld.elements[13],sy=o.scale.y||1;
 for(const c of D.list){const m=c.m;if(!m.visible)continue;const M=chain(m,c.top);const key=[lf.f1,lf.f2,lf.b1,lf.b2,lf.s1,rt.f1,rt.f2,rt.b1,rt.b2,rt.s1,dy,B.position.y,B.position.x,B.position.z,B.rotation.x,tw,B.rotation.z,flat?fl:0,M.elements[0],M.elements[6],M.elements[9],M.elements[12],M.elements[13],M.elements[14]];if(c.key){let q=0;while(q<key.length&&Math.abs(key[q]-c.key[q])<.004)q++;if(q===key.length)continue}c.key=key;
  const g=m.geometry,P=g.attributes.position.array,N=g.attributes.normal&&g.attributes.normal.array;
  // (a hinged coat panel may swing away from the legs by itself, never back through them)
  // rest: the figure's frame with the chest straight. body: where the chest really carries it. inv: back into the mesh
  B.updateMatrix();_bm.identity();if(c.par){_bm.copy(B.matrix)}_mm.multiplyMatrices(_bm,M);_iv.copy(_mm).invert();const R=M.elements,Q=_mm.elements,I=_iv.elements,ox=c.par?B.position.x:0,oy=c.par?D.by:0,oz=c.par?B.position.z:0;
  for(let j=0;j<c.low.length;j++){const i=c.low[j],x=c.p0[i],y=c.p0[i+1],z=c.p0[i+2];const rx=R[0]*x+R[4]*y+R[8]*z+R[12]+ox,ry=R[1]*x+R[5]*y+R[9]*z+R[13]+oy,r0=R[2]*x+R[6]*y+R[10]*z+R[14]+oz,z0=c.zr[j]-lf.z,rz=z0>.05?Math.max(r0,z0+lf.z):z0<-.05?Math.min(r0,z0+lf.z):r0;const s=D.hy-ry;
   const k=sm(-.05,.08,s),push=s>-.16;let nx=c.n0?c.n0[i]:0,ny=c.n0?c.n0[i+1]:0,nz=c.n0?c.n0[i+2]:0;if(k<=0&&!push){P[i]=x;P[i+1]=y;P[i+2]=z;if(N){N[i]=nx;N[i+1]=ny;N[i+2]=nz}continue}
   // the waist turn fades out down the cloth, and runs round the hips (wider than deep), so a turned coat still wraps both legs
   const ta=tw*(1-.65*sm(0,.35,s)),ct=Math.cos(ta),st=Math.sin(ta);let wx=rx*ct+rz*st,wz=-rx*st+rz*ct;
   if(Math.abs(ta)>.02&&s>-.05){const e=sm(-.05,.1,s),u=rx/c.ex,v=(rz-lf.z)/c.ez,u1=u*ct+v*st,v1=-u*st+v*ct,f=Math.max(Math.abs(u),Math.abs(v))/Math.max(1e-6,Math.abs(u1),Math.abs(v1));wx=mix(wx,u1*f*c.ex,e);wz=mix(wz,v1*f*c.ez+lf.z,e)}
   const wf=sm(-D.lz,D.lz,wz-lf.z);
   const ss=Math.max(0,s);drapePt(D,lf,ss,wz,wf,O1);drapePt(D,rt,ss,wz,wf,O2);const w=sm(-.05,.05,wx),side=wx<0?Math.min(0,lf.s1):Math.max(0,rt.s1);
   let Y=D.hy+dy+mix(O1[0],O2[0],w)+(s<0?-s:0),Z=mix(O1[1],O2[1],w)+lf.z,X=wx+Math.sin(side)*ss*sm(0,D.hx,Math.abs(wx));const an=mix(O1[2],O2[2],w);
   // cloth that reaches the ground lies on it, spreading outward
   if(flat){const ly=(.025-fl)/sy;if(Y<ly){const e=Math.min(.35,ly-Y);Z+=(wf>.5?1:-1)*e*.5;X+=Math.sign(wx)*e*.3;Y=ly}}
   if(k<1){const bx=Q[0]*x+Q[4]*y+Q[8]*z+Q[12],by=Q[1]*x+Q[5]*y+Q[9]*z+Q[13],bz=Q[2]*x+Q[6]*y+Q[10]*z+Q[14];X=mix(bx,X,k);Y=mix(by,Y,k);Z=mix(bz,Z,k)}
   if(push&&(wf>.62||wf<.38)){const sg=wf>.5?1:-1,ax=Math.abs(wx),gx=1-sm(D.hx+D.lx+.03,D.hx+D.lx+.12,ax),yy=Y-D.hy-dy;clear(D,lf,yy,Z-lf.z,sg,C1);clear(D,rt,yy,Z-lf.z,sg,C2);const w2=sm(-.05,.05,wx),g=gx*sm(-.16,-.06,s);Y+=mix(C1[0],C2[0],w2)*g;Z+=mix(C1[1],C2[1],w2)*g}
   // the sides of the cloth stay outside the legs too (a turned waist drew them in over the hips)
   if(s>-.1&&Math.abs(wx)>D.hx+D.lx*.55){const sg=wx<0?-1:1,lim=D.hx+D.lx+.014+(wx<0?Math.max(0,-Math.sin(lf.s1)):Math.max(0,Math.sin(rt.s1)))*ss,at=X*sg;if(at<lim)X=sg*mix(at,lim,sm(-.1,0,s))}
   P[i]=I[0]*X+I[4]*Y+I[8]*Z+I[12];P[i+1]=I[1]*X+I[5]*Y+I[9]*Z+I[13];P[i+2]=I[2]*X+I[6]*Y+I[10]*Z+I[14];
   if(N){const a=R[0]*nx+R[4]*ny+R[8]*nz,q=R[1]*nx+R[5]*ny+R[9]*nz,d=R[2]*nx+R[6]*ny+R[10]*nz,a2=a*ct+d*st,d2=-a*st+d*ct,ca=Math.cos(an),sa=Math.sin(an),q3=q*ca+d2*sa,d3=-q*sa+d2*ca;let u=I[0]*a2+I[4]*q3+I[8]*d3,v=I[1]*a2+I[5]*q3+I[9]*d3,t=I[2]*a2+I[6]*q3+I[10]*d3;const n=Math.hypot(u,v,t)||1;N[i]=mix(nx,u/n,k);N[i+1]=mix(ny,v/n,k);N[i+2]=mix(nz,t/n,k)}}
  // whatever still lies inside a thigh or shin (a high kick, a wide seat) is laid on its surface
  legs=legs||L.filter(e=>e.reg==='leg'&&shown(e.m,o)).map(e=>piece(e.m)).filter(P=>P.r>.1*Math.max(1,sy));if(legs.length){_iv.copy(m.matrixWorld).invert();for(let j=0;j<c.low.length;j++){const i=c.low[j];_w1.set(P[i],P[i+1],P[i+2]).applyMatrix4(m.matrixWorld);let hit=false;for(let r=0;r<4;r++)for(const Q of legs){const e=exit(Q,_w1);if(e&&e[0]>.002&&e[0]<.24*sy){_w1.addScaledVector(e[1],e[0]+.008);hit=true}}if(hit){_w1.applyMatrix4(_iv);P[i]=_w1.x;P[i+1]=_w1.y;P[i+2]=_w1.z}}}
  g.attributes.position.needsUpdate=true;if(N)g.attributes.normal.needsUpdate=true}}
// ---------- every step ----------
function fit(A,fin){const b=A.b,o=A.o;if(!b||!b.body||!b.aR||!o.visible||ODD.test(A.fig))return;o.updateMatrixWorld(true);const L=rig(A);drape(A,L);if(fin)return;
 const lim=.055*Math.max(1,(A.h||1.8)/1.8),mk=e=>Object.assign(piece(e.m),{e}),by={all:L.filter(e=>e.reg!=='weapon'&&shown(e.m,o)&&solid(e.m)).map(mk).filter(P=>P.r>(P.e.reg==='head'||P.e.reg==='torso'?lim*1.8:lim))};const n=UN.length;
 by.moved=k=>{if(UN.length>n)by.all=by.all.map(P=>P.e.reg==='arm'&&'a'+P.e.side===k?mk(P.e):P)};
 arms(A,L,by);settle(A,L,by);if(L.some(e=>e.reg==='weapon')){held(A,L,by);settle(A,L,by,true);settle(A,L,by,false,'2');settle(A,L,by,true,'2')}}
let FX=null;
S3.clipStep=s=>{if(S3.clipOff)return;FX=s.fxRoot;for(const A of actors(s)){const f=A.key==='help'?null:s.f[A.key];if(f&&f.flags.gone&&!f.flags.fin)continue;try{fit(A,!!(f&&f.flags.fin))}catch(e){if(!A.o.userData.__cwarn){A.o.userData.__cwarn=1;console.warn('stage clip',A.fig,e)}}}};
S3.clip={DIR,drape,piece,depth,exit,points,solid,shown,rig,classify,actors,shape,ODD};
})();
