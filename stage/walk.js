// Going round people instead of through them (WALK-1224). the owner 12-24: "on all skills characters are quite literally
// walking through others on their entrance or exit. That is considered clipping".
// Moves send a fighter or a friend from A to B in a straight line and know nothing about who stands in between. After the
// moves have placed everybody each step, whoever is on their way past somebody else (and level with them, not leaping
// over) is shifted sideways just enough to pass at body distance, and turned into the bend. The shift grows as they get
// near and is gone once they are past, so everyone still starts, arrives, strikes and leaves at the same spot and the same
// time. It is display only: undone before the next step (S3.walkUndo), so the moves never see it. The effects that travel
// with a person (a glow, a trail, dust at the feet) are shifted along.
// Left alone: finishers, moves that really hold somebody (K.flag(f,'touch',dur), a friend: o.userData.touch=K.now()+dur),
// afterimages and spirits (userData.ghost), friends who stand close on purpose
// (userData.noSep) once they are there, a Stand coming out of its own user and a rider on their mount
// (S3.standUser.set(figure, whom they belong to)). S3.walkOff=true turns it off. Checker: tools/clip/walk_check.cjs.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3)return;
// the way out for a friend standing at p who wants to leave in direction d: turned aside just enough that the first few
// metres don't run through anybody (a friend who has just struck the enemy used to leave straight through them)
S3.clearWay=(self,p,d)=>{const s=S3._st&&S3._st();if(!s||S3.walkOff)return d;const h=self&&self.userData.h||1.8,O=people(s).filter(X=>X.o!==self&&!(X.stand&&X.o.position.distanceTo(p)<.3)&&Math.abs(X.y-p.y)<1.4);
 const free=a=>{const x=Math.sin(a),z=Math.cos(a);return O.every(X=>{const ex=(X.f?X.f.pos.x:X.o.position.x)-p.x,ez=(X.f?X.f.pos.z:X.o.position.z)-p.z,k=ex*x+ez*z,R=.36*(h+X.h)/1.8;return k<=0||k>3.5+R||Math.abs(ex*z-ez*x)>R})};
 // never turned to run at the enemy instead; when nothing near is free they go straight and walkStep takes them round
 const F=s.f.b&&s.f.b.pos,fx=F?F.x-p.x:0,fz=F?F.z-p.z:0,fl=Math.hypot(fx,fz)||1,at=a=>(Math.sin(a)*fx+Math.cos(a)*fz)/fl;
 const a0=Math.atan2(d.x,d.z),t0=Math.max(.35,at(a0));for(let i=0;i<=6;i++)for(const g of !i?[1]:at(a0+i*.175)<=at(a0-i*.175)?[1,-1]:[-1,1])if(free(a0+g*i*.175)&&(!i||at(a0+g*i*.175)<=t0)){if(!i)return d;const L=Math.hypot(d.x,d.z),a=a0+g*i*.175;d.x=Math.sin(a)*L;d.z=Math.cos(a)*L;return d}return d};
const REACH=1.25,cl=(x,a,b)=>x<a?a:x>b?b:x,wrap=a=>((a%(2*Math.PI))+3*Math.PI)%(2*Math.PI)-Math.PI;
S3.standUser=S3.standUser||new WeakMap();
let UN=[],PASS=[],W=null,V=null;
S3.walkUndo=()=>{for(let i=UN.length-1;i>=0;i--){const u=UN[i];u.p.x-=u.x;u.p.z-=u.z;if(u.f){u.f.pos.x-=u.x;u.f.pos.z-=u.z}if(u.r){u.o.rotation.y-=u.r}}UN.length=0};
function put(o,f,x,z,r){o.position.x+=x;o.position.z+=z;if(f){f.pos.x+=x;f.pos.z+=z}if(r)o.rotation.y+=r;UN.push({o,p:o.position,f,x,z,r})}
const ownStand=(A,B)=>A.user&&(A.user===B.f||A.user.o===B.o);
// a blade drawn past the enemy passes at the blade's distance, not brushing shoulders (S3.reachPass in stage/reach.js)
const arm=(A,B)=>{const P=S3.reachPass;return P&&B.f&&(!A.f||A.f!==B.f)?(A.f?A.f.mvT>0&&P[A.f.mvId]:P['+'+A.o.userData.figName])||0:0};
// everybody on stage: both fighters, then friends, summons and Stands in the order they came in
function people(s){const L=[];for(const k of ['a','b']){const f=s.f[k];if(f&&f.o&&f.o.visible&&!f.flags.gone&&!f.flags.fin&&!f.won)L.push({o:f.o,b:f.b,h:f.h||1.8,f,key:k,y:f.pos.y,touch:f.flags.touch>s.t})}
 for(const R of [s.fxRoot,s.scene])for(const o of R.children){const u=o.userData;if(!u||!u.b||!(u.fighter||u.figName||u.b.head)||!o.visible||o===s.f.a.o||o===s.f.b.o||Math.abs(o.scale.x)<.3||u.ghost)continue;L.push({o,b:u.b,h:(u.h||1.8),f:null,touch:u.touch>s.t,user:S3.standUser?S3.standUser.get(o):null,stand:!!u.stand,near:!!u.noSep&&!u.stand,y:o.position.y})}return L}
S3.walkStep=(s,dt)=>{if(S3.walkOff)return false;
 // two draws at the same moment: nobody has moved, show the same thing again
 if(!(dt>1e-4)){if(W&&W.s===s)for(const A of people(s)){const m=W.m.get(A.o);if(m&&(m.ox||m.oz||m.r))put(A.o,A.f,m.ox,m.oz,m.r)}return true}
 if(!W||W.s!==s)W={s,m:new WeakMap(),pair:new Map(),held:new Map(),n:0};if(!V)V=new s.T.Vector3();
 const L=people(s);if(L.length<2)return false;PASS.length=0;
 // where each one's chest is (a runner leans well past their feet) and how fast their feet carry them
 for(const A of L){let m=W.m.get(A.o);if(!m)W.m.set(A.o,m={i:++W.n,vx:0,vz:0,ox:0,oz:0,r:0,n:0});A.m=m;let x=A.o.position.x,z=A.o.position.z,lx=0,lz=0;
  // a move sets a fighter's pos; the figure itself only follows on the next step, so look at pos (not while tumbling)
  if(A.f&&!A.o.rotation.x&&!A.o.rotation.z){lx=A.f.pos.x-x;lz=A.f.pos.z-z;x=A.f.pos.x;z=A.f.pos.z}
  const ex=x-m.rx,ez=z-m.rz,fresh=m.rx==null||s.t-m.t>dt*2.5;m.rx=x;m.rz=z;
  if(A.b&&A.b.body){A.o.updateMatrixWorld(true);A.b.body.localToWorld(V.set(0,.19*A.h,0));x=V.x+lx;z=V.z+lz}
  m.jump=fresh||Math.hypot(ex,ez)>1.4;if(m.jump){m.vx=m.vz=0;m.n=0}else{m.vx=ex/dt;m.vz=ez/dt;m.n++}m.x=x;m.z=z;m.t=s.t;m.v=Math.hypot(m.vx,m.vz);A.tx=A.tz=0;A.k=0}
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const A=L[i],B=L[j];if(ownStand(A,B)||ownStand(B,A))continue;
  const id=A.m.i<B.m.i?A.m.i+'_'+B.m.i:B.m.i+'_'+A.m.i;if(A.touch||B.touch){W.held.set(id,s.t);W.pair.delete(id);continue}
  const bodyR=h=>.31*cl(h/1.8,.6,3),R=Math.max(bodyR(A.h)+bodyR(B.h),.29*Math.min(8,A.h+B.h)/1.8)+arm(A,B)+arm(B,A),S0=R*REACH;let q=W.pair.get(id);
  const dx=B.m.x-A.m.x,dz=B.m.z-A.m.z,d=Math.hypot(dx,dz);if(d>S0*1.6+Math.min(1,Math.max(A.m.v,B.m.v)*dt*2)||A.m.jump&&A.m.n||B.m.jump&&B.m.n){if(q)W.pair.delete(id);continue}
  const lap=Math.min(A.y+A.h*.85,B.y+B.h*.85)-Math.max(A.y,B.y,0),w=cl((lap-.07)/.2,0,1)*(W.held.has(id)?cl((s.t-W.held.get(id))/.3,0,1):1);if(w<=0)continue; // let go of each other: eased apart, not flung
  if(!A.near&&!B.near||A.m.v+B.m.v>.6)PASS.push(A,B,R*.92*w,A.f&&!B.f?0:B.f&&!A.f?1:A.f?(A.m.v>B.m.v?1:0):.5);
  if(!q){W.pair.set(id,q={y:null,dx:0,dz:0,wx:0,wz:0})}
  // who goes round: the faster of the two; about as fast, a friend goes round a fighter and the later one round the earlier
  if(!q.y){if(!!A.f!==!!B.f&&Math.abs(A.m.v-B.m.v)<4)q.y=A.f?B.o:A.o;else if(Math.abs(A.m.v-B.m.v)>.8)q.y=A.m.v>B.m.v?A.o:B.o;else if(A.m.v+B.m.v>.6||d<R*.8)q.y=!A.f&&B.f?A.o:B.o;else continue}
  const M=q.y===A.o?A:B,O=M===A?B:A,sx=O.m.ox,sz=O.m.oz,px=M.m.x-O.m.x-sx,pz=M.m.z-O.m.z-sz,vx=M.m.vx-O.m.vx,vz=M.m.vz-O.m.vz,v=Math.hypot(vx,vz);
  if(v>.4){let ux=vx/v,uz=vz/v;if(q.dx||q.dz){const k=1-Math.exp(-dt*(12+v*5));ux=q.dx+(ux-q.dx)*k;uz=q.dz+(uz-q.dz)*k;const l=Math.hypot(ux,uz);if(l>.05){ux/=l;uz/=l}else{ux=vx/v;uz=vz/v}}q.dx=ux;q.dz=uz}
  if(!q.dx&&!q.dz){continue}
  // sideways of the way they are going; the side they are already on (as shown), else the one with more room, else toward the camera
  let nx=q.dz,nz=-q.dx;const l0=px*nx+pz*nz+(M.m.ox*nx+M.m.oz*nz);
  if((q.wx||q.wz)&&Math.abs(l0)<.12){if(nx*q.wx+nz*q.wz<0){nx=-nx;nz=-nz}}
  else{let sg=Math.sign(l0);if(Math.abs(l0)<.1){let room=0;for(const X of L)if(X!==M&&X!==O){const a=(X.m.x-O.m.x)*nx+(X.m.z-O.m.z)*nz,b=Math.hypot(X.m.x-O.m.x,X.m.z-O.m.z);if(b<R*2.6)room-=Math.sign(a)}
    const Y=S3.view&&S3.view.yaw!=null?S3.view.yaw:Math.PI/4;sg=Math.sign(room)||Math.sign(nx*Math.sin(Y)+nz*Math.cos(Y))||1}if(sg<0){nx=-nx;nz=-nz}}
  q.wx=nx;q.wz=nz;const l=px*nx+pz*nz,a1=px*q.dx+pz*q.dz,a2=(M.m.rx-O.m.rx-sx)*q.dx+(M.m.rz-O.m.rz-sz)*q.dz,a0=a1*a2<=0?0:Math.abs(a1)<Math.abs(a2)?a1:a2, // from the feet to the chest
   go=Math.min(1,v*dt*1.1),a=a0>0?Math.max(0,a0-go):a0,S=S0+go; // at a run or a dash, a step's travel earlier and later
  if(a>=R||a<=-S){if(a>0){q.wx=q.wz=0;q.y=null;q.dx=q.dz=0}continue}
  // closing in: ease out early; past them: only as much as still keeps the bodies apart
  const need=(a<0?R*Math.cos(Math.PI/2*a/S):Math.sqrt(R*R-a*a))-l;if(need>0){M.tx+=nx*need*w;M.tz+=nz*need*w;M.k=Math.max(M.k,v)}}
 for(const A of L){const m=A.m,tl=Math.hypot(A.tx,A.tz),mx=1.3*cl(A.h/1.8,1,3);if(tl>mx){A.tx*=mx/tl;A.tz*=mx/tl}
  const k=m.n<2?1:1-Math.exp(-dt*(16+Math.max(A.k,m.v)*14)),ox=m.ox,oz=m.oz;m.px=ox;m.pz=oz;m.ox+=(A.tx-m.ox)*k;m.oz+=(A.tz-m.oz)*k}
 // the glide above may be a moment late in a quick dash, and with a crowd one step aside can end in the next person: a few
 // rounds of easing apart whoever still meets (a friend makes way for a fighter, two friends or two fighters share it)
 for(let it=0;it<4;it++){let hit=0;for(let i=0;i<PASS.length;i+=4){const A=PASS[i],B=PASS[i+1],R=PASS[i+2],k0=PASS[i+3],a=A.m,b=B.m;let dx=a.x+a.ox-b.x-b.ox,dz=a.z+a.oz-b.z-b.oz,d=Math.hypot(dx,dz);if(d>=R)continue;hit=1;
   if(d<.02){const v=a.v>b.v?a:b,l=v.v||1;dx=v.v?v.vz/l:1;dz=v.v?-v.vx/l:0;d=1}else{dx/=d;dz/=d}const g=(R-Math.min(d,R)+(d===1?R:0))*1.02;a.ox+=dx*g*k0;a.oz+=dz*g*k0;b.ox-=dx*g*(1-k0);b.oz-=dz*g*(1-k0)}if(!hit)break}
 for(const A of L){const m=A.m,ox=m.px,oz=m.pz;
  if(Math.hypot(m.ox,m.oz)<.004){m.ox=m.oz=0;if(!m.r)continue}
  // turned into the bend, when they face the way they go
  let tr=0;if(m.v>.8&&m.n>1){const raw=Math.atan2(m.vx,m.vz);if(Math.abs(wrap(A.o.rotation.y-raw))<.6)tr=cl(wrap(Math.atan2(m.vx+(m.ox-ox)/dt,m.vz+(m.oz-oz)/dt)-raw),-1,1)}
  m.r+=(tr-m.r)*(1-Math.exp(-dt*(10+m.v*2)));if(Math.abs(m.r)<.004)m.r=0;
  // effects that go with them: something new at their body stays where they really are; something moving with them follows
  if(Math.hypot(m.ox,m.oz)>.03){const X=A.o.position.x,Z=A.o.position.z;for(const e of s.FX){const o=e.o;if(!o||o===A.o||o.userData.fighter||!o.position)continue;const near=Math.hypot(o.position.x-X,o.position.z-Z)<.7*Math.max(1,A.h/1.8);if(!near){e.wx=null;continue}
    if(e.t<=dt*1.01&&e.wn==null){e.wn=1;o.position.x+=m.ox;o.position.z+=m.oz;e.wx=null;continue}
    if(e.wx!=null&&m.v>.5&&Math.hypot(X-e.ax-(o.position.x-e.wx),Z-e.az-(o.position.z-e.wz))<.25*m.v*dt+.002){e.wx=o.position.x;e.wz=o.position.z;e.ax=X;e.az=Z;put(o,null,m.ox,m.oz,0)}else{e.wx=o.position.x;e.wz=o.position.z;e.ax=X;e.az=Z}}}
  put(A.o,A.f,m.ox,m.oz,m.r)}
 if(W.pair.size>400)W.pair.clear();if(W.held.size>400)W.held.clear();return true};
})();
