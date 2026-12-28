// Nobody sinks into anybody else (TOUCH-1225). the owner 12-24: "keep working until zero clipping happens. I dont want to see any
// shoulders clipping through people".
// stage/walk.js takes people round each other; it only knows where a body is, not what its arms, shoulders, legs, hair or
// coat are doing. This runs last in every step with the real shape of every part (the outlines of stage/clip.js): when any
// part of one character is inside any part of another, one of them is moved just far enough that they touch and no more.
// So a punch lands on the chest instead of in it, a bite closes on the shoulder, and two friends stand shoulder to shoulder.
// Who moves: a friend or Stand (not the fighter they are next to), and of the two fighters the one who came over to strike.
// It is display only: taken off before the next step (S3.touchUndo), so moves, damage and timing never see it. A held weapon
// may still cut the enemy, that is what it is for; it may not go through a friend. S3.touchOff=true turns it off.
// Checker: tools/clip/walk_check.cjs.
(function(){'use strict';const S3=window.STAGE3D,T=window.THREE;if(!S3||!T||!S3.clip)return;const {DIR,shape,solid,shown,rig,actors}=S3.clip,N=DIR.length,D=new Float64Array(DIR.flat());
const TOL=.003,p=new T.Vector3(),q=new T.Quaternion(),z=new T.Vector3(),M3=new T.Matrix3(),M4=new T.Matrix4();
// points spread over a part (the same spread the checker uses), in the part's own frame
const PTS=new WeakMap(); // (a sheet without thickness, a wing or a cape, can only be met by its own points: finer there)
function pts(s,sc){let c=PTS.get(s);if(c)return c;const h=s.h,sheet=Math.min(...h)<.012,st=Math.max(.035*Math.min(sc,1.6),s.r/(sheet?30:12)),L=[],ax=[0,1,2].map(a=>{const n=h[a]<.012?0:Math.max(1,Math.min(sheet?30:12,Math.ceil(h[a]/st)));return n?Array.from({length:2*n+1},(_,i)=>(i-n)/n*.99):[0]});
 for(const u of ax[0])for(const v of ax[1])for(const w of ax[2]){if(ax[0].length>3&&ax[1].length>3&&ax[2].length>3&&Math.max(Math.abs(u),Math.abs(v),Math.abs(w))<.5&&(u||v||w))continue; // deep inside a big part: the outside gets there first
  const l=[h[0]*u,h[1]*v,h[2]*w];let f=1;for(let k=0;k<N;k++){const g=l[0]*D[k*3]+l[1]*D[k*3+1]+l[2]*D[k*3+2],m=s.c[0]*D[k*3]+s.c[1]*D[k*3+1]+s.c[2]*D[k*3+2],a=g>0?s.hi[k]-m:m-s.lo[k],b=Math.abs(g);if(b>1e-9&&a/b<f)f=Math.max(0,a/b)}
  L.push(s.c[0]+l[0]*f,s.c[1]+l[1]*f,s.c[2]+l[2]*f)}
 PTS.set(s,c=new Float64Array(L));return c}
// somebody carried on another one's back is a character of their own, not a part of the carrier
// a shield, a bat, a hammer or a wooden sword hits like a fist: it stops on the surface; only an edge or a point goes in
const blunt=S3.touchBlunt=e=>{if(e.blunt==null){e.blunt=e.name==='shield'||e.name==='club';for(let q=e.m;q&&!e.blunt;q=q.parent){if(q.userData.blunt)e.blunt=true;if(q===e.held)break}}return e.blunt};
const rides=(m,o)=>{for(let q=m;q&&q!==o;q=q.parent)if(q.userData.b&&q.userData.b.body)return true;return false};
// see-through parts count too, unless hardly there (a Stand coming out of its own user is let go until it is solid)
const op=m=>{const M=Array.isArray(m.material)?m.material[0]:m.material;return M&&M.transparent?M.opacity:1},there=m=>{const M=Array.isArray(m.material)?m.material[0]:m.material;return solid(m)||M&&M.visible!==false&&M.blending!==T.AdditiveBlending&&m.userData.exM&&M.opacity>.3};
function body(A){const o=A.o,sc=Math.max(1,(A.h||1.8)/1.8);o.updateMatrixWorld(true);const L=[];let x=0,y=0,w=0,n=0;
 for(const e of rig(A,true)){if(e.nest==null)e.nest=rides(e.m,o);if(e.nest||!shown(e.m,o)||!there(e.m))continue;e.m.matrixWorld.decompose(p,q,z);const s=shape(e.m,[z.x,Math.abs(z.y),Math.abs(z.z)]);if(s.r<.05*sc)continue;
  const R=M3.setFromMatrix4(M4.makeRotationFromQuaternion(q)).elements.slice(),c=s.c;const P={e,s,R,j:e.reg==='arm'||e.reg==='weapon'?'a'+e.side:e.reg==='leg'?'l'+e.side:e.reg==='head'?'head':'body',wp:e.reg==='weapon'&&!blunt(e),x:p.x,y:p.y,z:p.z,r:s.r,cx:p.x+R[0]*c[0]+R[3]*c[1]+R[6]*c[2],cy:p.y+R[1]*c[0]+R[4]*c[1]+R[7]*c[2],cz:p.z+R[2]*c[0]+R[5]*c[1]+R[8]*c[2]};L.push(P);if(!P.wp){x+=P.cx;y+=P.cy;w+=P.cz;n++}}
 if(!n)return null;x/=n;y/=n;w/=n;let r=0;for(const P of L){r=Math.max(r,Math.hypot(P.cx-x,P.cy-y,P.cz-w)+P.r);P.sc=sc}return {A,o,L,x,y,z:w,r,dx:0,dy:0,dz:0,sc}}
// every point of X's parts inside a part of Y and the other way round: C gets, for each, the 13 slab distances and which way
// the point moves when X moves (sg)
const apart=(x,y,z,r)=>x*x+y*y+z*z>r*r;
function meet(X,Y,C,arms){C.length=0;const ox=X.dx-Y.dx,oy=X.dy-Y.dy,oz=X.dz-Y.dz;if(Math.hypot(X.x-Y.x+ox,X.y-Y.y+oy,X.z-Y.z+oz)>X.r+Y.r)return 0;let mx=0;
 for(const P of X.L){if(apart(P.cx+ox-Y.x,P.cy+oy-Y.y,P.cz+oz-Y.z,P.r+Y.r))continue;for(const Q of Y.L){if((P.wp||Q.wp)&&(!arms||P.wp&&Q.wp))continue;if(apart(P.cx+ox-Q.cx,P.cy+oy-Q.cy,P.cz+oz-Q.cz,P.r+Q.r))continue;
   mx=Math.max(mx,into(P,Q,ox,oy,oz,1,C),into(Q,P,-ox,-oy,-oz,-1,C))}}return mx}
// The points of a part sit in a small tree of boxes (tree() below), so whole patches that are nowhere near are skipped at once.
function into(P,Q,ox,oy,oz,sg,C){const R=P.R,S=Q.R,s=Q.s,lo=s.lo,hi=s.hi,bx=P.x+ox-Q.x,by=P.y+oy-Q.y,bz=P.z+oz-Q.z;
 // straight from P's frame into Q's
 const o0=S[0]*bx+S[1]*by+S[2]*bz,o1=S[3]*bx+S[4]*by+S[5]*bz,o2=S[6]*bx+S[7]*by+S[8]*bz;
 const a0=S[0]*R[0]+S[1]*R[1]+S[2]*R[2],a1=S[0]*R[3]+S[1]*R[4]+S[2]*R[5],a2=S[0]*R[6]+S[1]*R[7]+S[2]*R[8],b0=S[3]*R[0]+S[4]*R[1]+S[5]*R[2],b1=S[3]*R[3]+S[4]*R[4]+S[5]*R[5],b2=S[3]*R[6]+S[4]*R[7]+S[5]*R[8],c0=S[6]*R[0]+S[7]*R[1]+S[8]*R[2],c1=S[6]*R[3]+S[7]*R[4]+S[8]*R[5],c2=S[6]*R[6]+S[7]*R[7]+S[8]*R[8];
 {const c=P.s.c,r=P.r-TOL,l0=o0+a0*c[0]+a1*c[1]+a2*c[2],l1=o1+b0*c[0]+b1*c[1]+b2*c[2],l2=o2+c0*c[0]+c1*c[1]+c2*c[2];for(let k=0;k<N;k++){const g=l0*D[k*3]+l1*D[k*3+1]+l2*D[k*3+2];if(g+r<=lo[k]||g-r>=hi[k])return 0}}
 const a=P.pts||(P.pts=pts(P.s,P.sc)),tr=a.tr||(a.tr=tree(a));let mx=0;for(let n=0;n<tr.length;){const u=tr[n],v=tr[n+1],w=tr[n+2],r=tr[n+3]-TOL,l0=o0+a0*u+a1*v+a2*w,l1=o1+b0*u+b1*v+b2*w,l2=o2+c0*u+c1*v+c2*w;let far=false;
  for(let k=0;k<N;k++){const g=l0*D[k*3]+l1*D[k*3+1]+l2*D[k*3+2];if(g+r<=lo[k]||g-r>=hi[k]){far=true;break}}
  if(far){n=tr[n+6];continue}n+=7;const e1=tr[n-2];if(e1<0)continue;
  for(let i=tr[n-3];i<e1;i+=3){const u=a[i],v=a[i+1],w=a[i+2],l0=o0+a0*u+a1*v+a2*w,l1=o1+b0*u+b1*v+b2*w,l2=o2+c0*u+c1*v+c2*w;let d=1e9;
   for(let k=0;k<N;k++){const g=l0*D[k*3]+l1*D[k*3+1]+l2*D[k*3+2],e=Math.min(g-lo[k],hi[k]-g);if(e<d){d=e;if(d<=TOL)break}}if(d<=TOL)continue;if(d>mx)mx=d;C.push(l0,l1,l2,Q,sg,d)}}return mx}
// flat tree over a point list (which it re-orders): [centre x, y, z, radius, first, last (-1 = has branches), where to go on when skipped]
function tree(a){const out=[],pt=[];for(let i=0;i<a.length;i+=3)pt.push([a[i],a[i+1],a[i+2]]);const go=(f,t)=>{const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(let i=f;i<t;i++)for(let c=0;c<3;c++){lo[c]=Math.min(lo[c],pt[i][c]);hi[c]=Math.max(hi[c],pt[i][c])}
  const m=lo.map((v,c)=>(v+hi[c])/2);let r=0;for(let i=f;i<t;i++)r=Math.max(r,Math.hypot(pt[i][0]-m[0],pt[i][1]-m[1],pt[i][2]-m[2]));const n=out.length;out.push(m[0],m[1],m[2],r+1e-9,f*3,t*3,0);
  if(t-f>12){out[n+5]=-1;let ax=0;for(let c=1;c<3;c++)if(hi[c]-lo[c]>hi[ax]-lo[ax])ax=c;const w=pt.slice(f,t).sort((x,y)=>x[ax]-y[ax]);for(let i=0;i<w.length;i++)pt[f+i]=w[i];const h=(f+t)>>1;go(f,h);go(h,t)}out[n+6]=out.length};
 if(pt.length)go(0,pt.length);pt.forEach((q,i)=>{a[i*3]=q[0];a[i*3+1]=q[1];a[i*3+2]=q[2]});return new Float64Array(out)}
// how far X has to go in direction u (world) to bring all those points out
// (hundreds of points deep in a giant: a spread of them is enough, the caller looks at all of them again afterwards)
function out(C,ux,uy,uz){let t=0;const st=6*Math.ceil(C.length/1500);for(let i=0;i<C.length;i+=st){const Q=C[i+3],S=Q.R,s=Q.s,sg=C[i+4],a=sg*(S[0]*ux+S[1]*uy+S[2]*uz),b=sg*(S[3]*ux+S[4]*uy+S[5]*uz),c=sg*(S[6]*ux+S[7]*uy+S[8]*uz);let m=1e9;
  for(let k=0;k<N;k++){const e=a*D[k*3]+b*D[k*3+1]+c*D[k*3+2];if(Math.abs(e)<1e-4)continue;const g=C[i]*D[k*3]+C[i+1]*D[k*3+1]+C[i+2]*D[k*3+2],w=e>0?(s.hi[k]-g)/e:(s.lo[k]-g)/e;if(w<m)m=w}if(m>t)t=m}return t}
// ---------- a limb stops where it touches ----------
// the pose wants an arm, a leg or the chest to go into somebody: it goes as far as there is room, starting from where it was
// shown a moment ago (which was clear), so a fist stops on the surface and stays there instead of the body being thrown back
const JO=[['aL',['aL','aLf']],['aR',['aR','aRf']],['lL',['lL','lLk']],['lR',['lR','lRk']],['head',['head']],['body',['body']]];
function place(P,B){P.e.m.matrixWorld.decompose(p,q,z);const R=M3.setFromMatrix4(M4.makeRotationFromQuaternion(q)).elements,c=P.s.c;for(let i=0;i<9;i++)P.R[i]=R[i];P.x=p.x;P.y=p.y;P.z=p.z;P.cx=p.x+R[0]*c[0]+R[3]*c[1]+R[6]*c[2];P.cy=p.y+R[1]*c[0]+R[4]*c[1]+R[7]*c[2];P.cz=p.z+R[2]*c[0]+R[5]*c[1]+R[8]*c[2]}
const TMP=[];
function limbDepth(B,Ps,L,foe,yes){let mx=0;for(const Y of L){if(Y===B)continue;const ox=B.dx-Y.dx,oy=B.dy-Y.dy,oz=B.dz-Y.dz,arms=!foe(B,Y);for(const P of Ps){if(apart(P.cx+ox-Y.x,P.cy+oy-Y.y,P.cz+oz-Y.z,P.r+Y.r))continue;for(const Q of Y.L){if((P.wp||Q.wp)&&(!arms||P.wp&&Q.wp))continue;if(apart(P.cx+ox-Q.cx,P.cy+oy-Q.cy,P.cz+oz-Q.cz,P.r+Q.r))continue;TMP.length=0;mx=Math.max(mx,into(P,Q,ox,oy,oz,1,TMP));if(yes&&mx>.005)return mx;mx=Math.max(mx,into(Q,P,-ox,-oy,-oz,-1,TMP));if(yes&&mx>.005)return mx}}}return mx}
// ... and never into the own body instead: how much deeper than the pose itself wanted an arm would sit in the own chest, head or lap
function own(B,k,Ps){if(k[0]!=='a')return 0;let mx=0;for(const P of Ps){if(P.wp||B.A.b[k+'f']&&!P.e.fore)continue;for(const Q of B.L){if(Q.j===k||Q.wp||Q.e.cloth||apart(P.cx-Q.cx,P.cy-Q.cy,P.cz-Q.cz,P.r+Q.r))continue;TMP.length=0;mx=Math.max(mx,into(P,Q,0,0,0,1,TMP),into(Q,P,0,0,0,-1,TMP))}}return mx}
function limbs(B,L,foe){const b=B.A.b,mem=B.m.q||(B.m.q={});if(B.m.seen<3)return false;let any=false;
 for(const [k,js] of JO){const J=js.map(n=>b[n]).filter(Boolean);if(!J.length||!mem[k])continue;const all=k==='body'?B.L.filter(P=>P.j[0]!=='l'):B.L.filter(P=>P.j===k);if(!all.length)continue;let d1=limbDepth(B,all,L,foe);if(d1<=.005)continue;
  const want=J.map(o=>o.quaternion.clone()),was=mem[k];if(want.every((w,i)=>was[i]&&w.angleTo(was[i])<.004)||want.some((w,i)=>!was[i]))continue;const o0=Math.max(.015,own(B,k,all));
  const set=(t,yes)=>{J.forEach((o,i)=>{keep(o);o.quaternion.copy(was[i]).slerp(want[i],t)});J[0].updateMatrixWorld(true);for(const P of all)place(P);const u=own(B,k,all)-o0;return Math.max(u,yes&&u>.005?u:limbDepth(B,all,L,foe,yes))};
  let lo=0,d0=set(0),best=0,bd=d0;if(d0<=.005){let hi=1;for(let i=0;i<5;i++){const m=(lo+hi)/2;if(set(m,true)<=.005)lo=m;else hi=m}set(lo)}else{for(const t of [.33,.66])if((d0=set(t))<bd-.004){bd=d0;best=t}if(d1<bd+.004)best=1;set(best)}any=true}
 return any}
// a rider's legs and arms rest on the carrier: whichever of them is touched gives way a little (always counted from the
// pose itself, or it would add up and spin the leg round)
const GIVE=[];for(const x of [0,-.15,.15,-.3,.3,-.5])for(const w of [0,.15,.3,.45,.65,.85,1.05,-.15])if(x||w)GIVE.push([x,w]);GIVE.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b));
function give(B,L,foe){const b=B.A.b,mem=B.m.g||(B.m.g={});for(const [k,js] of JO){if(k==='body'||k==='head'||!b[k])continue;const all=B.L.filter(P=>P.j===k),o=b[k],r=o.rotation,r0=B.ride&&KEPT.has(o)?KEPT.get(o).r:r.clone(),x0=r0.x,z0=r0.z,sg=k[1]==='L'?-1:1;if(!all.length)continue;const o0=Math.max(.015,own(B,k,all));const set=g=>{keep(o);r.set(x0+g[0],r0.y,z0+g[1]*sg);o.updateMatrixWorld(true);for(const P of all)place(P);return Math.max(own(B,k,all)-o0,limbDepth(B,all,L,foe))};
  const was=mem[k];let d=was?set(was):limbDepth(B,all,L,foe);if(d<=.005){if(was){const e=[was[0]*.9,was[1]*.9];if(Math.hypot(...e)<.02)e[0]=e[1]=0;if(set(e)<=.005)mem[k]=e[0]||e[1]?e:null;else set(was)}continue}
  let best=was||[0,0],bd=d;/* the way out closest to where the limb already is: no jumping from one side to the other */for(const g of was?GIVE.slice().sort((a,b)=>Math.hypot(a[0]-was[0],a[1]-was[1])+.3*Math.hypot(...a)-Math.hypot(b[0]-was[0],b[1]-was[1])-.3*Math.hypot(...b)):GIVE){const e=set(g);if(e<bd-.003){bd=e;best=g;if(e<=.005)break}}set(best);mem[k]=best[0]||best[1]?best:null}}
const DIRS=[];for(let i=0;i<16;i++)DIRS.push([Math.sin(i*Math.PI/8),0,Math.cos(i*Math.PI/8)]);DIRS.push([0,1,0]);
let UN=[],W=null;const C=[];
const KEPT=new Map();function keep(o){if(!KEPT.has(o))KEPT.set(o,{r:o.rotation.clone(),q:o.quaternion.clone()})}
S3.touchUndo=()=>{for(const [o,u] of KEPT){const r=o.rotation,q=o.quaternion;r._x=u.r._x;r._y=u.r._y;r._z=u.r._z;r._order=u.r._order;q._x=u.q._x;q._y=u.q._y;q._z=u.q._z;q._w=u.q._w}KEPT.clear();for(let i=UN.length-1;i>=0;i--){const u=UN[i];u.o.position.x-=u.x;u.o.position.y-=u.y;u.o.position.z-=u.z}UN.length=0};
// ---------- making room ahead of time ----------
// what the step below works out arrives the moment two people meet, which can be a visible jerk. stage/touch_ease.js holds,
// per move, how far each one ends up being moved (written by tools/clip/ease_bake.cjs from the moves themselves), smoothed
// out: they take that room a fifth of a second early and at walking pace, and the step only settles the last centimetres.
// S3.touchEase[id][who] = [first time in 1/20 s, side, up, forward, side, up, forward...] in cm, seen along the way from the
// one who plays the card to the enemy; who = '@me', '@foe' or the figure's name and number, like 'yuji#0'
S3.touchEase=S3.touchEase||{};let RUNS=[];
S3.touchRun=(s,me,foe,id)=>{const x=foe.home.x-me.home.x,z=foe.home.z-me.home.z,l=Math.hypot(x,z)||1,r={s,id,t0:s.t,key:me.key,fx:x/l,fz:z/l,n:{}};RUNS=RUNS.filter(q=>q.s===s&&s.t-q.t0<8);RUNS.push(r);
 if(W&&W.s===s)for(const o of s.fxRoot.children){const m=W.m.get(o);if(m&&o.userData.stand&&S3.standUser&&S3.standUser.get(o)===me){const g=o.userData.figName;m.kept=1;m.run=r;m.slot=g+'#'+(r.n[g]=(r.n[g]||0)+1,r.n[g]-1)}}};
function ahead(s,A,m,out){let r=m.run,k=m.slot;if(A.on){const c=W.m.get(A.on);r=c&&c.now;k='@rider'}else if(A.f){r=null;for(let i=RUNS.length-1;i>=0;i--)if(RUNS[i].s===s&&S3.touchEase[RUNS[i].id]&&S3.touchEase[RUNS[i].id][RUNS[i].key===A.key?'@me':'@foe']||S3.touchLog){r=RUNS[i];break}k=r&&(r.key===A.key?'@me':'@foe')}
 else if(!r){for(let i=RUNS.length-1;i>=0&&!r;i--)if(RUNS[i].s===s)r=RUNS[i];if(r){const g=A.fig;m.run=r;k=m.slot=g+'#'+(r.n[g]=(r.n[g]||0)+1,r.n[g]-1)}}
 m.now=r;m.nk=k;out[0]=out[1]=out[2]=0;const E=r&&S3.touchEase[r.id],a=E&&E[k];if(!a)return false;const u=(s.t-r.t0)*20-a[0],i=Math.floor(u),n=(a.length-1)/3,g=u-i;if(i<-1||i>=n)return true;
 const at=(j,c)=>j<0||j>=n?0:a[1+j*3+c]/100,v=c=>at(i,c)*(1-g)+at(i+1,c)*g,w=A.f||A.on||m.kept?Math.min(1,Math.max(0,s.t-r.t0)/.2):1,sd=v(0)*w,y=v(1)*w,f=v(2)*w; // whoever was there already sets off from where they stood
 out[0]=sd*r.fz+f*r.fx;out[1]=y;out[2]=-sd*r.fx+f*r.fz;return true}
const AH=[0,0,0];
S3.touchStep=(s,dt)=>{if(S3.touchOff)return;if(!W||W.s!==s)W={s,m:new WeakMap(),pair:new Map(),n:0};
 const all=actors(s).filter(A=>{if(!A.b||!A.b.body||!A.o.visible||Math.abs(A.o.scale.x)<.05||A.o.userData.ghost)return false;A.on=null;for(let q=A.o.parent;q&&q!==s.fxRoot&&q!==s.scene;q=q.parent)A.on=q;const f=A.key==='help'?null:s.f[A.key];A.f=f;A.at=A.on?A.on.position:A.o.position;return true});if(all.length<2)return;
 // a few parts a step from the start of the fight, so the first contact with a giant has nothing left to prepare
 if(!W.todo)W.todo=all.filter(A=>A.f).flatMap(A=>rig(A,true).map(e=>({e,sc:Math.max(1,(A.h||1.8)/1.8)})));for(let i=0;i<4&&W.todo.length;i++){const {e,sc}=W.todo.pop();if(!e.m.parent)continue;e.m.matrixWorld.decompose(p,q,z);const a=pts(shape(e.m,[z.x,Math.abs(z.y),Math.abs(z.z)]),sc);a.tr=a.tr||tree(a)}
 // only those near somebody
 const near=new Set();for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){const a=all[i],b=all[j],d=a.on===b.o||b.on===a.o?0:Math.hypot(a.at.x-b.at.x,a.at.z-b.at.z);if(d<(a.h+b.h)*.75+.5){near.add(a);near.add(b)}}
 for(const A of all.sort((a,b)=>!!a.on-!!b.on)){let m=W.m.get(A.o);if(!m)W.m.set(A.o,m={i:++W.n,x:0,y:0,z:0,px:0,py:0,pz:0,q:null,seen:0});const on=ahead(s,A,m,AH);A.p=[AH[0],AH[1],AH[2]];if(on&&(AH[0]||AH[1]||AH[2]||m.px||m.pz||m.py))near.add(A)}
 for(const A of all){const m=W.m.get(A.o);if(m&&!near.has(A)){m.x=m.y=m.z=m.px=m.py=m.pz=0;m.q=null;m.seen=0}}if(!near.size)return;const L=[];
 const ease=Math.exp(-Math.max(0,dt)*9);for(const A of near){const B=body(A);if(!B)continue;let m=W.m.get(A.o);if(!m)W.m.set(A.o,m={i:++W.n,x:0,y:0,z:0,px:0,py:0,pz:0,q:null,seen:0});m.seen++;B.near=true;B.m=m;if(A.p&&!A.on){B.dx=A.p[0]+(m.x-m.px)*ease;B.dy=A.p[1]+(m.y-m.py)*ease;B.dz=A.p[2]+(m.z-m.pz)*ease;[m.px,m.py,m.pz]=A.p}L.push(B)}
 for(const B of L)if(B.A.on){const c=L.find(Z=>Z.o===B.A.on),m=B.m,p0=B.A.p||[0,0,0];B.dx=(c?c.dx:0)+p0[0]+(m.x-m.px)*ease;B.dy=(c?c.dy:0)+p0[1]+(m.y-m.py)*ease;B.dz=(c?c.dz:0)+p0[2]+(m.z-m.pz)*ease;[m.px,m.py,m.pz]=p0}
 // on a mount: wherever the mount had to go, the rider goes too, and only the lift out of the saddle is their own
 for(const B of L){const m=B.m,c=!B.A.on&&L.find(Z=>Z.o.userData.mount===B.o);if(!c){m.sad=0;continue}m.sad=Math.min(1,(m.sad||0)+Math.max(0,dt)/.12);const w=m.sad;B.on=c;m.px=m.py=m.pz=0;B.dx+=(c.dx-B.dx)*w;B.dz+=(c.dz-B.dz)*w;B.dy+=(c.dy+Math.max(0,m.lift||0)*Math.exp(-Math.max(0,dt)*1.5)-B.dy)*w}
 const user=o=>S3.standUser&&S3.standUser.get(o),belongs=(X,Y)=>{const u=user(X.o);return !!u&&(u===Y.o||u.o===Y.o)};
 const foe=(X,Y)=>X.A.f&&Y.A.f||X.A.key==='b'||Y.A.key==='b';
 for(const B of L)B.ride=!!B.A.on||L.some(Y=>Y.o.userData.mount===B.o);
 for(const B of L){if(B.ride)give(B,L,foe);limbs(B,L,foe)}
 const went=new Map(); // never pushed back and forth between, say, a giant's two legs: once a way out is chosen it stays roughly that way
 for(let it=0;it<14;it++){if(it===1||it===2)for(const B of L){if(B.ride)give(B,L,foe);limbs(B,L,foe)}let hit=false;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){let X=L[i],Y=L[j];const id=X.m.i<Y.m.i?X.m.i+'_'+Y.m.i:Y.m.i+'_'+X.m.i;
   const foes=foe(X,Y);if(meet(X,Y,C,!foes)<=.005)continue;const ride=X.A.on===Y.o?1:Y.A.on===X.o?-1:0; hit=true; // rider and carrier: the rider shifts in the seat
   // who gives way: 1 = X moves, 0 = Y moves
   const flip=X.m.i>Y.m.i,mt=X.o.userData.mount===Y.o?-1:Y.o.userData.mount===X.o?1:0; // on a mount: only the rider moves, and only up
   let k=ride?(ride>0?1:0):mt?(mt>0?1:0):W.pair.get(id);if(k!=null&&!ride&&!mt&&flip)k=1-k;if(k==null){const a=X.A.f,b=Y.A.f;if(a&&b){const g=f=>Math.hypot(f.pos.x-f.home.x,f.pos.z-f.home.z)+f.pos.y;k=g(a)>=g(b)?1:0}else if(a)k=0;else if(b)k=1;else k=belongs(X,Y)?1:belongs(Y,X)?0:.5;W.pair.set(id,flip?1-k:k)}
   let vx=X.x+X.dx-Y.x-Y.dx,vz=X.z+X.dz-Y.z-Y.dz;const vl=Math.hypot(vx,vz)||1;vx/=vl;vz/=vl;const px=X.dx-Y.dx,pz=X.dz-Y.dz,pl=Math.hypot(px,pz),air=ride||(k?X:Y).o.position.y>.35;
   for(let r=0;r<4;r++){let best=1e9,bu=null,bt=0;for(const u of DIRS){if(mt?!u[1]:u[1]&&!air)continue;if(!ride&&went.has(id)){const w=went.get(id);if(u[0]*w[0]+u[1]*w[1]+u[2]*w[2]<-.1)continue}const v=u[1]&&k<1?-1:1;const t=out(C,u[0],u[1]*v,u[2]);const c=u[1]?1.6:1.7-.7*(u[0]*vx+u[2]*vz)-(pl>.01?.25*(u[0]*px+u[2]*pz)/pl:0);if((t+.01)*c<best){best=(t+.01)*c;bu=[u[0],u[1]*v,u[2]];bt=t}}
    if(!bu)break;if(!went.has(id))went.set(id,bu);else if(it>2){const w=went.get(id),a=w[0]+bu[0],h=w[1]+bu[1],c=w[2]+bu[2],l=Math.hypot(a,h,c)||1;went.set(id,[a/l,h/l,c/l])}bt+=.007+(it>3&&!ride?(it>8?.03:.012):0);if(ride&&bt>.12)bt=.12;for(const [B,q] of [[X,k],[Y,k-1]])if(q)for(const Z of L)if(Z===B||!ride&&(Z.A.on===B.o||B.A.on===Z.o||B.A.on&&B.A.on===Z.A.on)||!mt&&(Z.o.userData.mount===B.o||B.o.userData.mount===Z.o)){Z.dx+=bu[0]*bt*q;Z.dy+=bu[1]*bt*q;Z.dz+=bu[2]*bt*q}if(meet(X,Y,C,!foes)<=.005)break}}
  if(!hit)break}
 // the rider last of all, against the one carrying them
 for(const B of L)if(B.ride){give(B,L,foe);const Y=B.A.on&&L.find(Z=>Z.o===B.A.on);if(Y)for(let r=0;r<10&&meet(B,Y,C,true)>.005;r++){let bt=1e9,bu=null;const v=[B.x+B.dx-Y.x-Y.dx,B.z+B.dz-Y.z-Y.dz],l=Math.hypot(...v)||1;for(const u of DIRS){const t=out(C,u[0],u[1],u[2])*(u[1]?1:1.5-.5*(u[0]*v[0]+u[2]*v[1])/l);if(t<bt){bt=t;bu=u}}bt=Math.min(.12,out(C,bu[0],bu[1],bu[2])+.004);B.dx+=bu[0]*bt;B.dy+=bu[1]*bt;B.dz+=bu[2]*bt;give(B,L,foe)}
  if(Y&&meet(B,Y,C,true)>.005){limbs(Y,L,foe);give(B,L,foe)}if(Y&&(Object.values(Y.m.g||{}).some(Boolean)||meet(B,Y,C,true)>.005)){give(Y,[B],foe);give(B,L,foe)}} // no room left in the seat: the carrier's own arm stops at their leg
 // slid off and stuck (a giant shoved the two apart): back into the seat, a little higher if that is what it takes
 for(const B of L){const Y=B.A.on?L.find(Z=>Z.o===B.A.on):L.find(Z=>Z.o.userData.mount===B.o);if(!Y)continue;const bad=()=>{let m=0;for(const Z of L)if(Z!==B)m=Math.max(m,meet(B,Z,C,!foe(B,Z)));return m};let d=bad();if(B.A.on&&Math.hypot(B.dx-Y.dx,B.dy-Y.dy,B.dz-Y.dz)>.29)d=9;if(d<=.015)continue;
  const g0=B.m.g,at=[B.dx,B.dy,B.dz];let best=null;const seat=(x,y,z,g)=>{B.dx=x;B.dy=y;B.dz=z;B.m.g={...g};give(B,L,foe);return bad()};
  for(const h of [0,.04,.08,.13,.18,.24]){const e=seat(Y.dx,Y.dy+h,Y.dz,{});if(e<d-.003){d=e;best=[Y.dx,Y.dy+h,Y.dz,{...B.m.g}];if(e<=.005)break}}
  if(best)seat(...best);else seat(...at,g0)}
 for(const B of L){const b=B.A.b,Q=B.m.q||(B.m.q={});for(const [k,js] of JO)Q[k]=js.map(n=>b[n]).filter(Boolean).map(o=>o.quaternion.clone())}
 for(const B of L)B.m.lift=B.on?B.dy-B.on.dy:0;
 for(const B of L){const c=B.A.on&&L.find(Z=>Z.o===B.A.on);if(c){B.dx-=c.dx;B.dy-=c.dy;B.dz-=c.dz;const l=Math.hypot(B.dx,B.dy,B.dz);if(l>.3){B.dx*=.3/l;B.dy*=.3/l;B.dz*=.3/l}}else if(B.A.on)continue;const m=B.m,l=Math.hypot(B.dx,B.dy,B.dz);if(l<.0015){m.x=m.y=m.z=0;continue}m.x=B.dx;m.y=B.dy;m.z=B.dz;const v=p.set(m.x,m.y,m.z);if(c)v.applyQuaternion(B.o.parent.getWorldQuaternion(q).invert());B.o.position.add(v);B.o.updateMatrixWorld(true);UN.push({o:B.o,x:v.x,y:v.y,z:v.z})}
 // a beaten carrier lying still: the rider was moved, so the two of them settle on the ground again
 for(const B of L){const f=B.A.f;if(!f||!f.flags.fin||!(f._rt>.3)||!L.some(Z=>Z.A.on===B.o)){if(B.m.fall)B.m.fall=0;continue}let y=1e9;const v=p;for(const P of L)if(P===B||P.A.on===B.o)for(const X of P.L){if(P===B&&X.j[0]==='a')continue;const a=X.pts||(X.pts=pts(X.s,X.sc));X.e.m.matrixWorld.decompose(v,q,z);const x=v.y,R=M4.makeRotationFromQuaternion(q).elements;for(let i=0;i<a.length;i+=3)y=Math.min(y,x+R[1]*a[i]+R[5]*a[i+1]+R[9]*a[i+2])}
  B.m.fall=Math.max(0,Math.min(.4,y-.01,(B.m.fall||0)+.02));if(B.m.fall>.01){B.o.position.y-=B.m.fall;B.o.updateMatrixWorld(true);UN.push({o:B.o,x:0,y:-B.m.fall,z:0})}}
 if(S3.touchLog)for(const B of L)if(B.m.now)S3.touchLog(B.m.now,B.m.nk,s.t-B.m.now.t0,B.m,B.o);
 if(S3.touchDebug)S3.touchDebug(L,s,meet,foe,body);
 if(W.pair.size>400)W.pair.clear()};
})();
