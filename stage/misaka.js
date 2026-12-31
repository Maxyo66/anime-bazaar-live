// Mikoto Misaka on the pixel stage (A Certain Scientific Railgun): the Railgun, the friends and Sisters who fight beside
// her, and one staged move per card, each checked against its card's anime frame.
// Look (anime): short light-brown hair to the jaw with a small flower hairpin on her left, brown eyes; the Tokiwadai
// summer uniform - a short-sleeved white blouse with the school badge, a beige sweater vest, a grey pleated skirt, white
// socks and brown loafers. Her electricity is pale blue-white and crackles out of her bangs and along her arms; the
// railgun itself is a coin flicked off her thumb that leaves a bright orange streak. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.dn||!S3.sai||!S3.tj||!S3.fr||!S3.dk||!S3.lev||!S3.jw||!S3.ovl||!S3.ed)return;const F=S3.figs,MV=S3.moves;
const {clamp01,ease,kiBall,spike}=S3.fx;const {swing,spray,spawn,bye,face,fxBox,bolt}=S3.tj;const {fwd,zap}=S3.ed;const {strand,beam}=S3.fr;
const {windCone,streaks,punchKeys,REST}=S3.dk;const {FR,enter}=S3.lev;const {after,moveTo,sparkle,healGlow,person,cap,puff}=S3.sai;const {glowBox}=S3.jw;const {mist,camYaw}=S3.ovl;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const SK=0xf8e2d2,HB=0xb07848,HB2=0x9a6438,BLS=0xf4f4f0,VEST=0xd8c49a,SKT=0x6a6a74,EL=0x9adcff,EL2=0x4ab0ff,RG=0xff8a3a,WHITE=0xffffff;
const beside=(K,me,foe,d)=>S3.dn.beside(K,me,foe,d);
const sideOf=(K,me)=>{const f=fwd(K,me);return K.V(f.z,0,-f.x)};

// ---------- shared ----------
// a Tokiwadai-style schoolgirl body: blouse, vest, pleated skirt (trousers take the sock/leg colour)
function tokiwadai(K,o){const {g,b}=person(K,{top:o.top||BLS,pants:o.leg||SK,sleeve:o.top||BLS,cuff:o.cuff||BLS,hand:o.skin||SK,skin:o.skin||SK,shoe:o.shoe||0x6a4026,hip:o.hip||.74,legH:o.legH||.7,neck:o.neck||.62,eye:o.eye||0x8a5a2a,eh:.045,brow:o.brow||HB2,mouth:0xc87070,mw:.05,bw:.34});
 b.body.add(K.box(.36,.36,.24,o.vest||VEST,0,.26,0),K.box(.12,.06,.02,BLS,0,.47,.128),K.box(.035,.035,.012,0xd8b84a,.1,.4,.128));
 const sk=K.group();sk.position.y=.08;b.body.add(sk);for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const p=K.box(.12,.26,.03,i%2?(o.skirt||SKT):(o.skirt2||0x5a5a64),Math.sin(a)*.17,-.11,Math.cos(a)*.13);p.rotation.y=a;p.rotation.x=.12*Math.cos(a);sk.add(p)}b.skirt=sk;
 const H=b.legH||o.legH||.7;for(const k of ['lLk','lRk'])if(b[k])b[k].add(K.box(.15,H*.2,.17,0xf4f4f0,0,-H*.4,0));return {g,b}}
// a coin, chunky enough to read
const coin=K=>{const c=K.cyl(.13,.13,.035,0xf0c858,0,0,0,10);c.castShadow=false;return c};
// a crackle of pale blue electricity running over a fighter for dur seconds
function crackle(K,me,dur=.6,col=EL,r=.6){const o0=me.o;K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.5)zap(K,me.pos.clone().add(K.V(0,.4+Math.random()*1.0,0)),r*.7,1,Math.random()<.5?col:WHITE,.12);return e.t<dur})}
const bangs=(K,me)=>{me.o.updateMatrixWorld(true);return me.b.head.localToWorld(K.V(0,.3,.12))};
// a forked bolt that flickers for life seconds
function strike(K,a,b,col=EL,w=.08,life=.25,forks=2){S3.kit.bolt(K,a,b,Math.max(.22,life*1.25),{w:w*1.5,col:col===WHITE?0xc8ecff:col,core:0xffffff,forks:Math.min(5,forks+1),jag:.2})}
const shocked=(K,foe,d=.5)=>{const c=K.chest(foe);zap(K,c,.6,6,EL,.16);K.ring(c,EL,.5,.2,.6);K.pose(foe,{lean:-.15,look:-.2},d)};
const leave=(K,n,me,t0,d=.7)=>{K.at(t0,()=>{if(!n.o.parent)return;n.pose={...REST};const a=n.o.position.clone().setY(0),b=a.clone().add(a.clone().sub(me.pos).setY(0).normalize().multiplyScalar(3.2));bye(K,n,a,b,0,d)})};
const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
// the railgun streak: an orange core and a pale sheath, sparks peeling off along it, a shock ring at the muzzle
function railShot(K,a,b,r=.07,life=.35){beam(K,a,b,r,RG,life,0xfff0c8);const f=b.clone().sub(a).normalize();for(let i=0;i<8;i++){const p=a.clone().lerp(b,Math.random());for(let j=0;j<2;j++)spray(K,p,j?0xffc080:EL,.4)}
 const rg=new K.T.Mesh(new K.T.TorusGeometry(.22,.03,4,16),K.BM(0xffd0a0,.8));rg.castShadow=false;rg.position.copy(a);rg.lookAt(b);K.add(rg,(e)=>{rg.scale.setScalar(1+e.t*6);rg.material.opacity=.8*(1-e.t/.25);return e.t<.25})}


function misakaLoft(K,rows,col,N=18){
 const P=[],I=[];
 for(const [y,rx,rz,cz=0] of rows)for(let j=0;j<N;j++){const a=j/N*2*Math.PI;P.push(rx*Math.cos(a),y,cz+rz*Math.sin(a));}
 for(let i=0;i<rows.length-1;i++)for(let j=0;j<N;j++){const a=i*N+j,b=i*N+(j+1)%N;I.push(a,a+N,b,b,a+N,b+N);}
 const g=new K.T.BufferGeometry();g.setAttribute('position',new K.T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return new K.T.Mesh(g,K.M(col));
}
function misakaOval(K,c,x,y,z,rx,ry,rz){const o=new K.T.Mesh(new K.T.SphereGeometry(1,12,8),K.M(c));o.position.set(x,y,z);o.scale.set(rx,ry,rz);return o;}
// Drape the same sewn skirt from the pelvis, not the leaning jacket.
// Each cross-section follows the thigh surfaces at that height; fold channels
// retain clearance as the lead leg shifts, instead of crossing the cloth.
function misakaDrape(K,b,color){
 const T=K.T,N=48,L=12,low=-.259,high=.084,idx=[],trig=Array.from({length:N},(_,j)=>[Math.cos(j/N*2*Math.PI),Math.sin(j/N*2*Math.PI)]);
 const geom=new T.BufferGeometry(),p=new T.Float32BufferAttribute(new Float32Array((L+1)*N*3),3);
 p.setUsage(T.DynamicDrawUsage);geom.setAttribute('position',p);
 for(let i=0;i<L;i++)for(let j=0;j<N;j++){const a=i*N+j,c=i*N+(j+1)%N;idx.push(a,a+N,c,c,a+N,c+N);}
 geom.setIndex(idx);
 const sk=b.skirt=new T.Mesh(geom,K.M(color));sk.frustumCulled=false;
 const pelvis=b.lL.parent;pelvis.add(sk);sk.position.copy(b.body.position);
 const thighs=[b.lL,b.lR,b.lLk,b.lRk].map(g=>g.children.find(m=>m.isMesh));
 const vertices=thighs.map(m=>Array.from({length:m.geometry.attributes.position.count},()=>new T.Vector3()));
 const mat=new T.Matrix4(),rel=new T.Matrix4(),slices=Array.from({length:L+1},()=>[]);
 const sample=(a,c,y,o)=>{
  if(y<Math.min(a.y,c.y)||y>Math.max(a.y,c.y)||Math.abs(c.y-a.y)<1e-6)return;
  const u=(y-a.y)/(c.y-a.y);o.push(a.x+(c.x-a.x)*u,a.z+(c.z-a.z)*u);
 };
 function drape(){
  mat.copy(sk.matrixWorld).invert();
  for(let k=0;k<thighs.length;k++){
   const m=thighs[k],v=vertices[k],q=m.geometry.attributes.position;
   rel.multiplyMatrices(mat,m.matrixWorld);for(let j=0;j<v.length;j++)v[j].fromBufferAttribute(q,j).applyMatrix4(rel);
  }
  for(let i=0;i<=L;i++){
   const u=i/L,y=low+(high-low)*u,o=slices[i];o.length=0;
   for(let k=0;k<thighs.length;k++){
    const v=vertices[k],ids=thighs[k].geometry.index.array,band=(high-low)/L*1.08,planes=[y-band,y,y+band];
    for(const q of v)if(Math.abs(q.y-y)<=band)o.push(q.x,q.z);
    for(let j=0;j<ids.length;j+=3){
     const a=v[ids[j]],c=v[ids[j+1]],d=v[ids[j+2]];
     for(const z of planes){sample(a,c,z,o);sample(c,d,z,o);sample(d,a,z,o);}
    }
   }
   let xa=-.128,xb=.128,za=-.093,zb=.093;
   for(let j=0;j<o.length;j+=2){xa=Math.min(xa,o[j]);xb=Math.max(xb,o[j]);za=Math.min(za,o[j+1]);zb=Math.max(zb,o[j+1]);}
   const cx=(xa+xb)*.5,cz=(za+zb)*.5,rx=Math.max(.144+.052*(1-u),(xb-xa)*.5+.014),rz=Math.max(.111+.033*(1-u),(zb-za)*.5+.014);
   let f=1;
   for(let j=0;j<o.length;j+=2)f=Math.max(f,Math.hypot((o[j]-cx)/rx,(o[j+1]-cz)/rz)*1.055);
   for(let j=0;j<N;j++){
    const [x,z]=trig[j],fold=(1-u)**.85*(j%4===0?0:j%4===1?.008:.012);
    p.setXYZ(i*N+j,cx+x*(rx*f+fold),y,cz+z*(rz*f+fold));
   }
  }
  p.needsUpdate=true;geom.computeVertexNormals();
 }
 const original=pelvis.updateMatrixWorld,off=sk.position.y-b.lL.position.y;
 let signature='';
 pelvis.updateMatrixWorld=function(force){
  const y=(b.lL.position.y+b.lR.position.y)*.5+off;
  if(sk.position.y!==y)sk.position.y=y;
  original.call(this,force);
  const now=[...b.lL.position.toArray(),...b.lR.position.toArray(),...b.lL.quaternion.toArray(),...b.lR.quaternion.toArray(),b.lLk.rotation.x,b.lRk.rotation.x].join(',');
  if(now!==signature){signature=now;drape();}
 };
 b.misakaDrape={refresh:drape,thighs,low,high,L,N};
}

function misakaUniform(K,b,dark=false){
 const C=dark?0x15151b:0xd2bfa9,U=dark?0x111117:0xeee8dd,P=dark?0x141419:0xdbb8a0,S=dark?0x181820:0x676673,A=dark?0x121218:0x765443,SO=dark?0x15151a:0xd8d5d0;
 for(const x of [...b.body.children])if(x.isMesh||x===b.skirt)b.body.remove(x);
 b.body.add(misakaLoft(K,[[.025,.140,.098],[.062,.155,.107],[.104,.157,.110],[.178,.147,.106],[.235,.140,.103],[.301,.146,.110],[.381,.161,.119],[.432,.171,.114],[.472,.165,.103],[.498,.151,.093],[.524,.101,.077],[.535,.061,.060],[.539,0,0]],C,24));
 const inner=K.group();
 for(const side of [-1,1]){
  const lap=K.box(.070,.103,.028,U,side*.041,.496,.103);lap.rotation.z=side*.32;inner.add(lap);if(!dark){const v=K.box(.025,.124,.018,0x9c7f70,side*.061,.477,.114);v.rotation.z=side*.40;inner.add(v);}
 }
 if(!dark){const badge=K.box(.045,.047,.020,0xa69265,-.104,.408,.114);inner.add(badge);}
 b.body.add(inner);
 for(const [arm,fore,key,sg] of [[b.aL,b.aLf,'aLf',-1],[b.aR,b.aRf,'aRf',1]]){
  arm.remove(fore);arm.clear();arm.position.x=sg*.183;arm.position.y=.458;
  arm.add(misakaLoft(K,[[-.294,.044,.044],[-.219,.047,.049],[-.159,.052,.058],[-.051,.057,.058],[.024,.047,.048],[.037,0,0]],P),
   misakaLoft(K,[[-.133,.050,.053],[-.120,.054,.057],[-.099,.058,.062],[-.058,.061,.064],[-.018,.057,.063],[.014,.048,.054],[.035,.029,.036],[.040,0,0]],U));
  fore.clear();fore.position.y=-.29;fore.add(misakaLoft(K,[[-.277,.033,.035],[-.210,.036,.038],[-.106,.044,.045],[-.022,.047,.048],[.012,.034,.035]],P));arm.add(fore);
  const hand=K.group(misakaLoft(K,[[-.099,.017,.022],[-.081,.039,.035],[-.039,.040,.039],[.006,.031,.032],[.025,.013,.016]],P));
  hand.position.y=-.262;fore.add(hand);
  const thumb=K.group(misakaOval(K,P,0,-.025,.013,.022,.040,.024));
  thumb.position.set(-sg*.027,-.025,.024);thumb.rotation.z=-sg*.35;hand.add(thumb);
  const pad=K.group();pad.position.set(-sg*.004,-.041,.041);thumb.add(pad);
  fore.userData.len=.35;b[key+'Hand']=hand;if(sg>0){b.misakaThumb=thumb;b.misakaContact=pad;}
 }
 for(const [leg,k,ft] of [[b.lL,b.lLk,b.lLft],[b.lR,b.lRk,b.lRft]]){
  if(!k||!ft)continue;
  leg.remove(k);leg.clear();leg.add(misakaLoft(K,[[-.374,.052,.053],[-.322,.054,.057],[-.248,.063,.069],[-.126,.073,.073],[-.011,.076,.078],[.063,.059,.065],[.072,0,0]],P));leg.add(k);k.position.y=-.35;
  k.remove(ft);k.clear();k.add(misakaLoft(K,[[-.329,.043,.046],[-.294,.047,.048],[-.214,.053,.053],[-.129,.062,.064],[-.046,.061,.059],[.016,.041,.046]],P),
    misakaLoft(K,[[-.339,.047,.050],[-.310,.054,.057],[-.268,.051,.054],[-.210,.056,.058],[-.153,.059,.062],[-.135,.059,.061]],SO));k.add(ft);ft.position.y=-.35;ft.clear();
  ft.add(misakaLoft(K,[[-.04,0,0,.039],[-.038,.062,.100,.036],[-.015,.066,.099,.040],[.030,.059,.088,.029],[.048,.044,.067,.018],[.058,0,0]],A));
 }
 misakaDrape(K,b,S);
}
// Skin neck and head share the same matte color ramp. The throat deforms
// between a fixed collar attachment and a socket sunk into the head.
function misakaSkin(K,dark){
 return new K.T.MeshLambertMaterial({color:dark?0x111119:0xdebaaa,emissive:dark?0x070710:0xa16351,emissiveIntensity:dark?.22:.48});
}
function misakaNeck(K,b,dark,mat){
 const T=K.T,R=24,L=16,lo=.477,hi=.670,cz=-.016,X=[],I=[],G=new T.BufferGeometry(),a=new T.Float32BufferAttribute(new Float32Array((L+1)*R*3),3);
 for(let i=0;i<L;i++)for(let j=0;j<R;j++){const p=i*R+j,q=i*R+(j+1)%R;I.push(p,p+R,q,q,p+R,q+R);}
 for(let j=0;j<R;j++)X.push([Math.cos(j/R*2*Math.PI),Math.sin(j/R*2*Math.PI)]);
 G.setAttribute('position',a);G.setIndex(I);a.setUsage(T.DynamicDrawUsage);
 b.noNeck=true;b.neck=new T.Mesh(G,mat);b.neck.frustumCulled=false;b.body.add(b.neck);
 const p=new T.Vector3(),c=new T.Vector3(),base=new T.Vector3(0,lo,cz),top=new T.Vector3(),turn=new T.Quaternion(),pivot=b.head.position.y;
 let last='';
 function link(){
  const now=b.head.matrix.elements.join(',');
  if(now===last)return;last=now;
  top.set(0,hi-pivot,cz).applyMatrix4(b.head.matrix);
  for(let i=0;i<=L;i++){
   const t=i/L;
   // One straight centreline between clavicle and jaw socket. The widening
   // just above the clavicle fades out before the visible cervical column.
   const flare=Math.exp(-t*t*19),tail=t*t*t*t;
   const rx=.052+.024*flare+.002*tail,rz=.052+.015*flare+.002*tail;
   const bend=t*t*(3-2*t);turn.identity().slerp(b.head.quaternion,bend);
   c.copy(base).lerp(top,t);
   for(let j=0;j<R;j++){
    const [ca,sa]=X[j];
    p.set(ca*rx,0,sa*rz).applyQuaternion(turn).add(c);
    a.setXYZ(i*R+j,p.x,p.y,p.z);
   }
  }
  a.needsUpdate=true;G.computeVertexNormals();
 }
 const old=b.body.updateMatrixWorld;
 b.body.updateMatrixWorld=function(force){old.call(this,force);link();};
 b.head.updateMatrix();link();
}

function misakaFace(K,b,dark){
 const T=K.T,mat=misakaSkin(K,dark);
 for(const x of [...b.head.children])if(x.isMesh)b.head.remove(x);
 const rows=[[-.007,.001,.002,-.012],[.006,.047,.044,.001],[.021,.069,.068,.005],[.041,.094,.085,.008],[.067,.108,.105,.008],[.099,.122,.117,.006],[.131,.133,.123,.003],[.165,.134,.127,.001],[.193,.136,.129,0],[.223,.136,.126,-.003],[.257,.128,.116,-.005],[.285,.108,.096,-.009],[.311,.080,.073,-.009],[.329,.031,.030,-.010],[.335,0,0,-.010]];
 const g=(d,s)=>Math.exp(-(d*d)/(s*s));
 function plane(y){let k=0;while(k<rows.length-2&&y>rows[k+1][0])k++;const a=rows[k],q=rows[k+1],t=clamp01((y-a[0])/(q[0]-a[0]));return [a[1]+(q[1]-a[1])*t,a[2]+(q[2]-a[2])*t,a[3]+(q[3]-a[3])*t];}
 function sculpt(x,y,c,base){
  const f=Math.max(0,c)**4,abs=Math.abs(x);
  return base+f*(.030*g(x,.022)*g(y-.115,.020)+.012*g(x,.018)*g(y-.140,.045)+.010*g(abs-.073,.042)*g(y-.115,.030)-.009*g(abs-.059,.033)*g(y-.164,.020)+.007*g(x,.062)*g(y-.066,.022));
 }
 const surf=(x,y)=>{const [rx,rz,off]=plane(y),c=Math.sqrt(Math.max(0,1-(x/Math.max(.001,rx))**2));return sculpt(x,y,c,off+rz*c**.70);};
 const P=[],I=[],N=64,L=46;
 for(let i=0;i<=L;i++){
  const y=-.007+i/L*.342,[rx,rz,off]=plane(y);
  for(let j=0;j<N;j++){const u=j/N*2*Math.PI,c=Math.sin(u),x=rx*Math.cos(u);P.push(x,y,sculpt(x,y,c,off+rz*Math.sign(c)*Math.abs(c)**(c>0?.70:1)));}
 }
 for(let i=0;i<L;i++)for(let j=0;j<N;j++){const a=i*N+j,q=i*N+(j+1)%N;I.push(a,a+N,q,q,a+N,q+N);}
 function mesh(p,ix,m){const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(p,3));gg.setIndex(ix);gg.computeVertexNormals();b.head.add(new T.Mesh(gg,m));}
 mesh(P,I,mat);misakaNeck(K,b,dark,mat);
 const matte=(color)=>new T.MeshLambertMaterial({color,emissive:color,emissiveIntensity:.28});
 const con=(color,xy,lift=.002)=>{const p=[],ix=[],m=matte(color);
  for(let i=0;i<xy.length;i++)for(const [x,y] of xy[i])p.push(x,y,surf(x,y)+lift);
  for(let i=0;i<xy.length-1;i++){const a=i*2,q=a+2;ix.push(a,q,a+1,a+1,q,q+1);}
  m.side=T.DoubleSide;mesh(p,ix,m);
 };
 const dot=(color,x,y,rx,ry,z)=>{
  const p=[x,y,surf(x,y)+z],ix=[];
  for(let j=0;j<=24;j++){const a=j/24*Math.PI*2,xx=x+rx*Math.cos(a),yy=y+ry*Math.sin(a);p.push(xx,yy,surf(xx,yy)+z);if(j<24)ix.push(0,j+1,j+2);}
  mesh(p,ix,matte(color));
 };
 if(dark){for(const s of [-1,1])dot(0xd8e8f5,s*.057,.158,.024,.008,.007);return;}
 for(const side of [-1,1]){
  const eye=[],lid=[],brow=[];
  for(let i=0;i<=20;i++){
   const u=i/20,x=side*(.027+u*.072),w=Math.sin(Math.PI*u)**.72,y=.159+.010*u,top=y+.0155*w;
   eye.push([[x,y-.010*w],[x,top]]);
   lid.push([[x,top-.0015],[x,top+.0024+.0025*u]]);
   const by=.195+.008*Math.sin(u*Math.PI*.95)-.006*u;brow.push([[x,by],[x,by+.007*(1-u*.75)]]);
  }
  con(0xece1dd,eye,.002);con(0x462822,lid,.004);
  dot(0x483020,side*.059,.164,.014,.013,.004);dot(0x835035,side*.059,.163,.011,.010,.005);
  dot(0x291b1a,side*.059,.164,.006,.009,.006);dot(0xece0d1,side*.059-.004,.170,.004,.003,.007);
  con(0x62392b,brow,.003);
  const ear=misakaOval(K,0xdab19e,side*.132,.125,.017,.018,.032,.025);ear.material=mat;ear.rotation.z=-side*.13;b.head.add(ear);
  const fold=misakaOval(K,0xb98172,side*.143,.124,.029,.008,.016,.012);fold.material=matte(0xb98172);b.head.add(fold);
 }
 const lips=[];
 for(let j=0;j<=14;j++){const t=j/14,x=(t-.5)*.044,y=.066-.0018*Math.sin(t*Math.PI);lips.push([[x,y],[x,y+.0028*Math.sin(t*Math.PI)]]);}
 con(0x92534b,lips,.002);
}

// Bob cut as a continuous scalp shell with a carved hairline, plus broad
// tapering curved locks. Lambert response is limited to these hair meshes.
function misakaHair(K,dark){
 const T=K.T,P=[],I=[],W=64,L=16,H=K.group(),mat=(c)=>new T.MeshLambertMaterial({color:c,emissive:dark?0x020204:0x2b130c,emissiveIntensity:.33});
 const base=mat(dark?0x11111b:0x703923),lock=mat(dark?0x12131c:0x783e28),alt=mat(dark?0x10111a:0x693323),edge=mat(dark?0x161724:0x81442d);
 const shape=(p,i,m)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(i);g.computeVertexNormals();const mesh=new T.Mesh(g,m);mesh.castShadow=true;return mesh;};
 for(let i=0;i<=L;i++)for(let j=0;j<W;j++){
  const a=2*Math.PI*j/W,c=Math.cos(a),s=Math.sin(a),u=i/L;
  const front=Math.max(0,c)**2.9, fringe=.224+.021*Math.sin(a*2.4)+.009*Math.sin(a*11);
  const nape=.035+.015*s+.010*Math.sin(a*13),hem=nape+(fringe-nape)*front;
  const v=.009+u*(.86+(.42*(1-front))),r=Math.sin(v*Math.PI*.5);
  const ridge=(1-front)*.008*Math.sin(a*12)*(u**3);
  P.push((.168*r+ridge)*s+.014*(1-u),.401-(.401-hem)*u**1.77, -.021+(.176*r+ridge)*c);
 }
 for(let i=0;i<L;i++)for(let j=0;j<W;j++){const p=i*W+j,q=i*W+(j+1)%W;I.push(p,p+W,q,q,p+W,q+W);}
 const shell=shape(P,I,base);shell.material.side=T.DoubleSide;H.add(shell);
 // Wide flattened almond cross sections form a single gently bowed sweep
 // per carved lock; de-emphasized seams read at 1x arena camera.
 function ribbon(points,w,d,m,toward){
  const c=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v))),face=new T.Vector3(...toward).normalize(),p=[],ix=[],N=12,R=13;
  for(let j=0;j<=R;j++){
   const t=j/R,a=c.getPoint(t),tangent=c.getTangent(t),x=tangent.clone().cross(face).normalize(),z=x.clone().cross(tangent).normalize();
   const f=(.23+1.0*Math.sin(Math.PI*t))*(1-t**3),radius=Math.max(.001,w*f);
   for(let k=0;k<N;k++){
    const u=2*Math.PI*k/N,q=a.clone().addScaledVector(x,radius*Math.cos(u)).addScaledVector(z,Math.max(.001,d*f)*Math.sin(u));p.push(q.x,q.y,q.z);
   }
  }
  for(let j=0;j<R;j++)for(let k=0;k<N;k++){const a=j*N+k,b=j*N+(k+1)%N;ix.push(a,b,a+N,b,b+N,a+N);}
  const mesh=shape(p,ix,m);mesh.material.side=T.DoubleSide;H.add(mesh);
 }
 if(dark){
  for(let j=0;j<12;j++){
   const a=j*Math.PI/6,x=Math.sin(a),z=Math.cos(a),h=.45+(j%4)*.038;
   ribbon([[.09*x,.32,.08*z],[.155*x,.369,.153*z],[.23*x,.405,.18*z],[.29*x,h,.27*z]],.058,.031,j%3===0?edge:lock,[x,0,z]);
  }
  for(let j=0;j<5;j++) {
   const x=(j-2)*.045;
   ribbon([[x*.64,.364,.107],[x,.309,.154],[x*1.27-.014,.209+Math.abs(j-2)*.012,.174]],.028,.013,alt,[0,0,1]);
  }
 }else{
  const roots=[
   [[.092,.355,.087],[.048,.315,.147],[-.032,.259,.175],[-.105,.213,.135]],
   [[.073,.373,.065],[.013,.335,.145],[-.064,.281,.173],[-.127,.231,.14]],
   [[.049,.381,.062],[-.015,.356,.131],[-.094,.311,.148],[-.143,.253,.112]],
   [[.115,.335,.073],[.125,.277,.113],[.102,.225,.137],[.061,.198,.145]]
  ];
  for(let j=0;j<roots.length;j++)ribbon(roots[j],j===0?.040:.033,.012,j===2?alt:lock,[0,0,1]);
  for(const side of [-1,1])for(let j=0;j<3;j++){
   const z=.087-j*.055;
   ribbon([[side*.105,.336,z*.65-.010],[side*(.160+j*.004),.216,z-.018],[side*(.158+j*.007),.098,z],[side*(.147+j*.009),.019+j*.009,z+.018]],.029,.014,j===1?alt:lock,[side,0,0]);
  }
  const clip=K.group();clip.position.set(.134,.254,.117);clip.rotation.set(.03,.45,.55);
  for(const y of [-.008,.008]){const bar=misakaOval(K,0xd8aa70,0,y,0,.024,.0034,.004);clip.add(bar);}H.add(clip);
 }
 return H;
}

// ---------- Misaka ----------
F.misaka={height:1.61,build:K=>{const {g,b}=tokiwadai(K,{});misakaUniform(K,b);
 misakaFace(K,b,false);const H=misakaHair(K,false);b.hair=H;b.head.add(H);g.userData.b=b;return g}};

// Level 6 Shift (Railgun T, the card): her whole body turns into a pitch-black silhouette - hair flared out in wild
// spikes, faint pale eyes - with a small yellow-green halo over her head and huge white jagged wings of lightning
// pouring off her back
const L6=0x0c0c10,L6b=0x18181e;
F.misaka_l6={height:1.61,build:K=>{const {g,b}=tokiwadai(K,{top:L6,vest:L6b,skirt:L6,skirt2:L6b,leg:L6,skin:L6,shoe:L6,cuff:L6,eye:0xe8f6ff,brow:L6,hip:.74,legH:.7,neck:.62});misakaUniform(K,b,true);
 misakaFace(K,b,true);
 const H=misakaHair(K,true);
 b.hair=H;b.head.add(H);g.userData.b=b;return g}};

function misakaPort(K,me,f){if(!me.b.misakaContact)return K.hand(me,'aR').addScaledVector(f,.1);me.o.updateMatrixWorld(true);return me.b.misakaContact.getWorldPosition(K.V());}
function railReady(K,me,foe,release,from,arc=.53){
 const actor=me.o,b=me.b,start=K.now(),T=K.T;
 if(!b.misakaContact)return;
 const c=K.cyl(.060,.060,.023,0xd7bf67,0,0,0,14);c.castShadow=false;c.userData.misakaCoin=true;c.visible=false;
 const mix=(a,b,t)=>a+(b-a)*t,soft=(t)=>{t=clamp01(t);return t*t*(3-2*t);};
 const endFlip=release-.21,arm=b.aR,el=b.aRf,down=K.V(0,-1,0),palm=b.aRfHand;
 let toss=null;
 const ang=(a,v)=>new T.Quaternion().setFromUnitVectors(a,v);
 const reach=(t)=>{
  me.o.updateMatrixWorld(true);
  const eye=K.chest(foe),joint=arm.getWorldPosition(K.V()),dir=b.body.worldToLocal(eye.clone()).sub(b.body.worldToLocal(joint.clone())).normalize();
  const r=.579,pole=K.V(.12,-.94,-.28),firstLen=.29,secondLen=.31,along=(firstLen*firstLen-secondLen*secondLen+r*r)/(2*r);
  const bend=pole.addScaledVector(dir,-pole.dot(dir)).normalize();
  const first=dir.clone().multiplyScalar(along).addScaledVector(bend,Math.sqrt(Math.max(0,firstLen*firstLen-along*along)));
  const second=dir.clone().multiplyScalar(r).sub(first),upQ=ang(down,first.normalize()),foreQ=ang(down,second.normalize().applyQuaternion(upQ.clone().invert()));
  const w=soft((t-(release-.28))/.225)*(1-soft((t-release-.065)/.19));
  arm.quaternion.slerp(upQ,w);el.quaternion.slerp(foreQ,w);
  const flick=soft((t-release+.035)/.090)*(1-soft((t-release-.083)/.16));
  palm.rotation.x=.22*w-.39*flick;b.misakaThumb.rotation.z=-.35-.54*flick;
 };
 K.add(c,e=>{
  const t=K.now()-start;if(me.o!==actor)return false;
  reach(t);
  const socket=misakaPort(K,me,fwd(K,me));
  if(t>=from&&!toss)toss=socket.clone();
  if(toss&&t<release){
   c.visible=true;
   const u=clamp01((t-from)/(endFlip-from));c.position.copy(toss).lerp(socket,soft(u));c.position.y+=Math.sin(u*Math.PI)*arc;
   if(u<1)c.rotation.set(u*16,.20,u*5);else c.rotation.set(Math.PI/2-.13,.12,0);
   actor.userData.misakaRail={time:t,phase:u<1?'flip':'loaded',coin:c.position.toArray(),contact:socket.toArray()};
  }else c.visible=false;
  if(t>=release+.38){palm.rotation.x=0;b.misakaThumb.rotation.z=-.35;return false;}
  return true;
 });
}
// Railgun (the card: Misaka's fist thrust out, a coin on her thumb, lightning running up her arm): she flips a coin up,
// it spins and drops onto her thumb as she thrusts the arm out straight; blue electricity runs down the arm, and she
// flicks it - an orange streak tears across the stage into the enemy
MV.railgun=(K,me,foe,o={})=>{const o0=me.o,f=fwd(K,me),big=!!(o&&o.big);hold(K,me,1.6);railReady(K,me,foe,.95,.18,.62);
 swing(K,me,[[0,REST],[.2,{aR:-1.11,aRz:-.28,aRf:-1.46,look:-.16,crouch:.038,lL:-.18,lR:.12,aL:-.27,aLf:-.32}],[.55,{aR:-1.13,aRz:-.19,aRf:-1.12,look:-.24,crouch:.084,lL:-.29,lR:.22,aL:-.38,aLf:-.68}],[.75,{aR:-1.57,aRz:.05,aRf:0,twist:-.3,lean:.05,lL:-.25,lR:.25,look:0,aL:-.2,aLz:.3},'out'],[1.02,{aR:-1.68,aRz:.09,aRf:-.10,twist:-.26,lean:-.15,crouch:.075,lL:-.28,lR:.25}],[1.24,{aR:-.98,aRz:.05,aRf:-.28,twist:-.12,lean:.04,crouch:.045}],[1.5,REST]],{hold:.05,rate:30});
 K.at(.6,()=>crackle(K,me,.6,EL,.5));K.at(.6,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.7){me.o.updateMatrixWorld(true);const p=me.b.aRf.localToWorld(K.V(0,-Math.random()*.3,0));zap(K,p,.25,1,Math.random()<.5?EL:WHITE,.1)}return e.t<.4}));
 K.at(.95,()=>{if(me.o!==o0)return;const a=misakaPort(K,me,f),b2=K.chest(foe).addScaledVector(f,big?8:.8);o0.userData.misakaMuzzle=a.toArray();railShot(K,a,b2,big?.34:.13,big?.7:.4);if(big){K.ring(K.chest(me).addScaledVector(f,.5),0xffa040,1.6,.35,.7);K.ring(K.chest(foe),0xffd0a0,2.2,.4,.6)}K.impact(.14,2.6);K.knock(foe,1.8,.4,.4);K.lamp(0xff9a4a,(e)=>e.t<.6&&[K.chest(foe),Math.max(0,.5-e.t*.8)],.5);
  for(let i=0;i<5;i++)spray(K,K.chest(foe),i%2?0xffc080:WHITE,.6);me.vel.addScaledVector(f,-1.2)});return .95};

// Arcade Coin (the card: a coin held up to the camera between her fingers): she digs a game-centre coin out of her
// pocket and flips it, catches it, flips it again higher - little sparks jumping off it each time - ready to fire
MV.arcade_coin=(K,me)=>{S3.tj.body(K,me,[[.2,{lean:-.05,twist:.15,crouch:.05}],[.4,{lean:.12,twist:-.2,lL:-.15,lR:.12}],[1.2,{lean:.05}],[1.5,{}]]);const o0=me.o;hold(K,me,1.6);const c=coin(K);
 swing(K,me,[[0,REST],[.2,{aR:-.3,aRz:.2,aRf:-.4,look:.2}],[.4,{aR:-.6,aRz:-.3,aRf:-1.1,look:-.15}],[1.2,{aR:-.6,aRz:-.3,aRf:-1.1,look:-.2}],[1.5,REST]],{hold:.05,rate:26});
 K.at(.4,()=>{if(me.o!==o0)return;K.add(c,(e)=>{if(me.o!==o0)return false;const h=K.hand(me,'aR').add(K.V(0,.05,0));const ph=e.t<.4?e.t/.4:e.t<.95?(e.t-.4)/.55:1,hgt=e.t<.4?.5:1.0;c.position.copy(h);if(ph<1)c.position.y+=Math.sin(ph*Math.PI)*hgt;c.rotation.x+=ph<1?.5:0;
  if(ph<1&&Math.random()<.3)zap(K,c.position.clone(),.15,1,EL,.08);return e.t<1.1})});K.at(.8,()=>{if(me.o===o0)sparkle(K,K.hand(me,'aR'),0xffe08a,3,.15,.4)});return .6};

// Electro Bolt (the card: Misaka glaring, lightning flaring out of her hair): her bangs crackle and a single forked bolt
// snaps out of her forehead into the enemy
MV.electro_bolt=(K,me,foe)=>{const o0=me.o;hold(K,me,1.0);swing(K,me,[[0,REST],[.2,{look:.2,lean:.08,aR:-.2,aRz:.3,aL:-.2,aLz:-.3}],[.35,{look:-.05,lean:.12}],[.8,REST]],{hold:.05,rate:28});
 K.at(.12,()=>{if(me.o===o0)zap(K,bangs(K,me),.3,4,EL,.12)});K.at(.35,()=>{if(me.o!==o0)return;strike(K,bangs(K,me),K.chest(foe),EL,.11,.22,2);K.impact(.06,1.4);shocked(K,foe,.3);K.knock(foe,.4,.1)});return .35};

// One Billion Volts (the card: Misaka in profile, lightning pouring off her in walls): she spreads her arms, the air
// around her fills with crackling sheets of lightning, then she sweeps her hand down and a huge forked bolt drops out
// of the sky onto the enemy, splitting into a crown of branches as it hits
MV.billion_volts=(K,me,foe)=>{S3.tj.body(K,me,[[.3,{crouch:.075,lean:-.05,lL:-.15,lR:.15}],[1.3,{crouch:.085,lean:.1,lL:-.22,lR:.2}],[1.7,{lean:.05}],[2.0,{}]],{own:true});const o0=me.o;hold(K,me,2.0);
 swing(K,me,[[0,REST],[.35,{aR:-.5,aRz:1.0,aRf:-.2,aL:-.5,aLz:-1.0,aLf:-.2,look:-.2,lean:-.08}],[1.0,{aR:-.6,aRz:1.1,aRf:-.2,aL:-.6,aLz:-1.1,aLf:-.2,look:-.25,lean:-.1}],[1.15,{aR:-2.8,aRz:.2,aRf:-.1,aL:-.4,aLz:-.6,look:-.3}],[1.3,{aR:-1.2,aRz:-.1,aRf:-.1,lean:.15,look:0},'out'],[1.8,REST]],{hold:.05,rate:26});
 K.at(.3,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;return e.t<.95}));
 K.lamp(0x8ac8ff,(e)=>e.t<2&&[K.chest(me),e.t<.3?0:e.t<1.2?Math.min(.4,(e.t-.3)*.6):Math.max(0,.4-(e.t-1.2)*.5)],.45);
 K.at(1.3,()=>{if(me.o!==o0)return;const tp=K.chest(foe),sky=tp.clone().add(K.V(-.4,5,0));strike(K,sky,foe.pos.clone().setY(.1),EL,.28,.45,6);strike(K,sky,tp,WHITE,.14,.35,3);K.impact(.2,3.2);K.knock(foe,1.4,.6,.6);shocked(K,foe,.6);K.flatRing(foe.pos.clone().setY(.08),EL,1.8,.4,.7);K.scorch(foe.pos.clone().setY(.03),1.0);
  K.lamp(0xc8e8ff,(e)=>e.t<.6&&[tp,Math.max(0,.6-e.t)],.6)});return 1.3};

// Lightning Spear (the card: Misaka's arm flung out straight, a spear of lightning leaving her fingers): she snaps her
// arm out flat and a straight thick lance of lightning shoots from her fingertips through the enemy; it locks up rigid
// with static
MV.lightning_spear=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.3);
 swing(K,me,[[0,REST],[.25,{aL:-.6,aLz:-.8,aLf:-1.3,twist:.45,look:.1}],[.42,{aL:-1.57,aLz:-.1,aLf:0,twist:-.4,lean:.08},'out'],[.9,{aL:-1.57,aLz:-.1,aLf:0,twist:-.4}],[1.2,REST]],{hold:.05,rate:32});
 K.at(.42,()=>{if(me.o!==o0)return;const a=K.hand(me,'aL'),b2=K.chest(foe).addScaledVector(f,.5);
  const tip=K.cone(.22,.7,WHITE,0,0,0,4);tip.castShadow=false;tip.material=K.BM(0xe8f6ff,.9);tip.position.copy(K.chest(foe));tip.lookAt(b2);tip.rotateX(Math.PI/2);K.add(tip,(e)=>{tip.material.opacity=.9*(1-e.t/.3);return e.t<.3});
  K.impact(.1,2);K.knock(foe,.6,.1);K.flag(foe,'hold',.7);foe.vel.set(0,0,0);K.pose(foe,{lean:-.2,look:-.3,aR:-.3,aRz:.6,aL:-.3,aLz:-.6},.7);crackle(K,foe,.7,EL,.6)});return .42};

// Iron Sand Sword (the card: Misaka leaping at Accelerator, a long black blade of iron sand swinging from her hand):
// she sweeps a hand over the ground and black iron sand streams up into her fist, forming a long buzzing blade that
// whips out in a long arc through the enemy - then the sand collapses into a dark wall in front of her
MV.iron_sand=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.9);S3.dn.runTo&&S3.dn.runTo(K,me,spotBy(K,me,foe,2.1),.05,.25,1.7);K.at(1.4,()=>{if(me.o===o0)K.hop(me,me.home.clone(),0,.3,.35)});const seg=[];const N=16;const blade=K.group();for(let i=0;i<N;i++){const s=K.box(.05,.05,.2,0x121218,0,0,0);s.castShadow=false;blade.add(s);seg.push(s)}blade.visible=false;
 swing(K,me,[[0,REST],[.3,{aR:-.3,aRz:.3,aRf:-.2,crouch:.095,lean:.33,look:.3}],[.65,{aR:-2.5,aRz:.6,aRf:-.3,crouch:.05,lean:-.05,twist:.4}],[.85,{aR:-1.2,aRz:-.7,aRf:-.1,twist:-.5,lean:.2,crouch:.12},'out'],[1.3,{aR:-.8,aRz:-.4,aRf:-.4,twist:-.2}],[1.7,REST]],{hold:.05,rate:28});
 K.at(.2,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(Math.random()<.8){const a=me.pos.clone().addScaledVector(f,.4).add(K.V((Math.random()-.5)*.8,.05,(Math.random()-.5)*.8));const s=fxBox(K,.05,.05,.05,0x1a1a20,.95);s.position.copy(a);K.add(s,(e2)=>{s.position.lerp(K.hand(me,'aR'),.25);return e2.t<.3})}return e.t<.4}));
 K.at(.45,()=>{blade.visible=true;K.add(blade,(e)=>{if(me.o!==o0)return false;me.o.updateMatrixWorld(true);const h=K.hand(me,'aR');const fa=me.b.aRf;const dir=fa.localToWorld(K.V(0,-1,0)).sub(fa.localToWorld(K.V(0,0,0))).normalize();
  const tf=K.chest(foe).sub(h);const reach=tf.length()+.7;const w=clamp01(1-Math.abs(e.t-.4)/.22);dir.lerp(tf.normalize(),w*.85).normalize();
  const LL=Math.max(3.2,reach),L=e.t<.3?LL*e.t/.3:e.t>1.0?Math.max(.05,LL*(1-(e.t-1.0)/.2)):LL;let p=h.clone();for(let i=0;i<N;i++){const u=(i+1)/N;const q=h.clone().addScaledVector(dir,L*u);q.y+=Math.sin(u*Math.PI)*.1*Math.sin(e.t*30);const s=seg[i];s.position.copy(p).lerp(q,.5);s.scale.z=Math.max(.01,p.distanceTo(q)/.2);s.lookAt(q);p=q}
  for(let j=0;j<2;j++)if(Math.random()<.6){const q=seg[Math.floor(Math.random()*N)].position.clone();const g2=fxBox(K,.05,.05,.05,0x2a2a30,.9);g2.position.copy(q).add(K.V((Math.random()-.5)*.15,(Math.random()-.5)*.15,(Math.random()-.5)*.15));K.add(g2,(e2)=>{g2.position.y-=.01;g2.material.opacity=.9*(1-e2.t/.25);return e2.t<.25})}return e.t<1.2})});
 K.at(.85,()=>{if(me.o!==o0)return;const p=K.chest(foe);K.impact(.12,2.2);K.knock(foe,1.4,.3,.3);S3.jw.slash(K,p,f,-.5,0x3a3a44,1.8,.25,.08);for(let i=0;i<6;i++)spray(K,p,i%2?0x1a1a20:0x8a8a92,.6)});
 K.at(1.3,()=>{if(me.o!==o0)return;const w=K.group();for(let i=0;i<5;i++)for(let j=0;j<4;j++){const s=K.box(.24,.24,.08,j%2?0x1a1a20:0x2a2a30,(i-2)*.24,.12+j*.24,0);s.castShadow=false;w.add(s)}w.position.copy(me.pos).addScaledVector(f,.55);w.rotation.y=me.o.rotation.y;w.scale.set(1,.01,1);
  K.add(w,(e)=>{w.scale.y=Math.max(.01,e.t<.2?ease(e.t/.2):e.t>.8?Math.max(.01,1-(e.t-.8)/.3):1);return e.t<1.1})});return .85};

// Electromaster Hacking (the card: Misaka alone before a wall of glowing monitors): she lays her palm on the air and a
// wall of pale blue panels lights up around her, their grids flickering as current runs through them; out at the
// enemy, the same blue grid snaps shut around it and drags at its limbs
MV.hacking=(K,me,foe)=>{S3.tj.body(K,me,[[.3,{lean:.08,twist:-.2,lL:-.12,lR:.1}],[1.6,{lean:.08,twist:-.2,lL:-.12,lR:.1}],[1.9,{}]]);const o0=me.o,f=fwd(K,me),sd=sideOf(K,me);hold(K,me,2.0);
 swing(K,me,[[0,REST],[.3,{aR:-1.4,aRz:-.1,aRf:-.3,look:.1}],[1.6,{aR:-1.4,aRz:-.1,aRf:-.3,look:.15}],[1.9,REST]],{hold:.05,rate:22});
 const scr=K.group();for(let i=0;i<3;i++)for(let j=0;j<2;j++){const p=K.group();const fr=K.box(.6,.4,.03,0x2a4a6a,0,0,0);const gl=glowBox(K,.54,.34,.02,0x6ac8ff,0,0,.02,.55);p.add(fr,gl);for(let k=0;k<3;k++)p.add(glowBox(K,.4,.02,.025,0xd8f4ff,0,-.1+k*.1,.03,.7));p.position.set((i-1)*.66,.9+j*.46,0);p.rotation.y=(1-i)*.35;scr.add(p)}
 scr.traverse(m=>{if(m.isMesh)m.castShadow=false});scr.position.copy(me.pos).addScaledVector(f,.8);scr.rotation.y=me.o.rotation.y+Math.PI;scr.scale.set(1,.01,1);
 K.at(.3,()=>K.add(scr,(e)=>{if(me.o!==o0)return false;scr.scale.y=Math.max(.01,e.t<.25?ease(e.t/.25):e.t>1.3?Math.max(.01,1-(e.t-1.3)/.25):1);scr.children.forEach((p,i)=>{p.children[1].material.opacity=.4+Math.sin(e.t*12+i*1.7)*.15});if(Math.random()<.3)zap(K,K.hand(me,'aR'),.25,1,EL,.08);return e.t<1.6}));
 K.at(.9,()=>{const cg=K.group();for(let i=0;i<4;i++){const r=new K.T.Mesh(new K.T.TorusGeometry(.55,.025,4,20),K.BM(0x6ac8ff,.8));r.rotation.x=Math.PI/2;r.position.y=.3+i*.4;r.castShadow=false;cg.add(r)}for(let i=0;i<6;i++){const a=i/6*6.28;cg.add(glowBox(K,.03,1.6,.03,0x9adcff,Math.cos(a)*.55,.9,Math.sin(a)*.55,.7))}
  cg.position.copy(foe.pos);cg.scale.setScalar(.01);K.add(cg,(e)=>{cg.scale.setScalar(Math.max(.01,e.t<.2?ease(e.t/.2):e.t>.9?Math.max(.01,1-(e.t-.9)/.2):1));cg.rotation.y+=.03;return e.t<1.1});K.pose(foe,{lean:.15,crouch:.12,look:.2},.9);K.flag(foe,'hold',.6);crackle(K,foe,.6)});return .95};

// Magnetic Wall Run (the card: Misaka sprinting along a wall in a dark lab, sparks at her feet): a steel container wall
// stands up beside her, she leaps sideways onto it and runs along it, stuck by magnetism, sparks spitting from her
// shoes, then flips off and lands back at her spot, quicker than before
MV.wall_run=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=sideOf(K,me);hold(K,me,1.9);const home=me.pos.clone();const wx=K.V(-1,0,0);
 const wall=K.box(.2,2.2,3.0,0x8a4a3a,0,1.1,0);wall.castShadow=false;const wg=K.group(wall);for(let i=0;i<8;i++)wg.add(K.box(.21,2.1,.05,0x6a3a2a,0,1.1,-1.4+i*.4));wg.position.copy(home).addScaledVector(wx,1.3).addScaledVector(f,.8);wg.rotation.y=me.o.rotation.y;wg.scale.set(1,.01,1);
 K.add(wg,(e)=>{if(me.o!==o0)return false;wg.scale.y=Math.max(.01,e.t<.2?ease(e.t/.2):e.t>1.6?Math.max(.01,1-(e.t-1.6)/.25):1);return e.t<1.85});
 K.at(.25,()=>{if(me.o!==o0)return;const tz=-1.2*(Math.sign(Math.cos(me.o.rotation.y))||1);const a=home.clone(),run0=wg.position.clone().addScaledVector(wx,-.12).addScaledVector(f,-1.1),run1=wg.position.clone().addScaledVector(wx,-.12).addScaledVector(f,1.2);
  K.add(K.group(),(e)=>{if(me.o!==o0)return false;let p;if(e.t<.2){p=a.clone().lerp(run0,e.t/.2);p.y=.8*Math.sin(e.t/.2*Math.PI/2);me.o.rotation.z=tz*e.t/.2}else if(e.t<.9){const k=(e.t-.2)/.7;p=run0.clone().lerp(run1,k);p.y=.8;me.o.rotation.z=tz;if(Math.random()<.7){const ft=p.clone().addScaledVector(wx,.2);zap(K,ft.add(K.V(0,.1,0)),.2,1,Math.random()<.5?EL:0xffe0a0,.08)}}
   else{const k=clamp01((e.t-.9)/.35);p=run1.clone().lerp(home,ease(k));p.y=.8*(1-k)+Math.sin(k*Math.PI)*.5;me.o.rotation.z=tz*(1-k)}me.pos.copy(p);me.vel.set(0,0,0);me.o.position.copy(p);if(e.t>=1.25){me.o.rotation.z=0;me.pos.copy(home);return false}return true});
  swing(K,me,[[0,{aR:-.6,aL:.4,lL:-.6,lR:.4}],[.15,{aR:.4,aL:-.6,lL:.4,lR:-.6}],[.3,{aR:-.6,aL:.4,lL:-.6,lR:.4}],[.45,{aR:.4,aL:-.6,lL:.4,lR:-.6}],[.6,{aR:-.6,aL:.4,lL:-.6,lR:.4}],[.75,{aR:.4,aL:-.6,lL:.4,lR:-.6}],[1.0,REST]],{hold:.05,rate:30})});
 K.at(1.5,()=>{if(me.o===o0){me.o.rotation.z=0;after(K,me,.3,.4,.3)}});return .6};

// Sisters Network (the card: a crowd of Sisters, goggles on, the original among them): five Sisters in goggles step out
// of nowhere in a ring round the enemy, raise a hand together and each snaps a small bolt into it, then they're gone
F.sister={height:1.61,build:K=>{const {g,b}=tokiwadai(K,{});const H=K.group(cap(K,HB,1.04,.27));for(let i=0;i<9;i++){const x=-.13+i*.0325;H.add(strand(K,i%2?HB:HB2,[[x,.34,.1],[x*1.2,.28,.15],[x*1.25,.2,.153]],.04,.025))}
 for(let i=0;i<9;i++){const a=-1.5+i/8*3.0;H.add(strand(K,i%2?HB:HB2,[[Math.sin(a)*.15,.3,-Math.cos(a)*.1],[Math.sin(a)*.17,.14,-Math.cos(a)*.15],[Math.sin(a)*.15,.02,-Math.cos(a)*.14]],.055,.04))}
 const gg=K.group(K.box(.3,.04,.3,0x2a2a2e,0,.33,0),K.box(.22,.09,.08,0x3a3a40,0,.36,.12),glowBox(K,.08,.05,.02,0x6aff8a,-.05,.36,.165,.8),glowBox(K,.08,.05,.02,0x6aff8a,.05,.36,.165,.8));H.add(gg);b.gog=gg;b.hair=H;b.head.add(H);
 b.gun=K.group(K.box(.06,.12,.06,0x2a2a2e,0,0,0),K.box(.05,.06,.42,0x3a3a40,0,.04,.2),K.box(.04,.04,.1,0x2a2a2e,0,.08,.42));b.gun.position.y=-.36;b.gun.rotation.x=-1.5;b.aRf.add(b.gun);b.gun.visible=false;g.userData.b=b;return g}};
MV.sisters=(K,me,foe)=>{const f=fwd(K,me),sd=sideOf(K,me);const ns=[];for(let i=0;i<5;i++){const a=.3+i/5*Math.PI*2;const p=foe.pos.clone().addScaledVector(f,-Math.cos(a)*1.3).addScaledVector(sd,Math.sin(a)*1.3);const out=p.clone().sub(foe.pos).setY(0).normalize(),p0=p.clone().addScaledVector(out,3.2);const n=spawn(K,'sister',p0,1);n.o.rotation.y=Math.atan2(foe.pos.x-p.x,foe.pos.z-p.z);ns.push(n);n.full=true;
  // each Sister runs in from her own side of the ring, and at the end runs back out the way she came
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.42);n.o.position.lerpVectors(p0,p,ease(k));const w=Math.sin(e.t*20)*(1-k)*.7;n.pose.lL=w;n.pose.lR=-w;return k<1});S3.ex(K,n,me,1.45+i*.05,'run',{dir:out,speed:9,dist:5});K.at(.05*i,()=>zap(K,p.clone().add(K.V(0,.8,0)),.4,3,EL,.12))}
 K.at(.45,()=>ns.forEach(n=>n.pose={aR:-1.57,aRz:0,aRf:0}));ns.forEach((n,i)=>K.at(.65+i*.1,()=>{if(!n.o.parent)return;n.o.updateMatrixWorld(true);const a=n.b.aRf.localToWorld(K.V(0,-.38,0));strike(K,a,K.chest(foe),EL,.05,.15,1);K.impact(.03,.8);K.knock(foe,.1,0)}));
 K.at(1.2,()=>shocked(K,foe,.4));return .65};

// Misaka 10032 (the card: a Sister in a park, military goggles up on her forehead): Sister 10032 walks in, pulls her
// goggles down, raises her rifle and fires a short burst into the enemy, then lowers it and walks off
MV.misaka_10032=(K,me,foe)=>{const f=fwd(K,me),ent=beside(K,me,foe,3.4),spot=beside(K,me,foe,1.3);const n=enter(K,'sister',ent,spot,0,.55,20);n.full=true;n.b.gun.visible=true;n.b.gog.position.y=.02;
 K.at(.55,()=>{face(n,K.chest(foe));n.pose={aR:-1.57,aRz:-.15,aRf:0,aL:-1.4,aLz:.5,aLf:-.4,lean:.05}});K.at(.6,()=>{n.b.gog.position.y=-.14});
 for(let i=0;i<4;i++)K.at(.9+i*.09,()=>{if(!n.o.parent)return;n.o.updateMatrixWorld(true);const m=n.b.gun.localToWorld(K.V(0,.04,.5));const fl=glowBox(K,.08,.08,.08,0xffe0a0);fl.position.copy(m);K.add(fl,(e)=>{fl.material.opacity=.9*(1-e.t/.06);return e.t<.06});
  const tg=K.chest(foe).add(K.V((Math.random()-.5)*.2,(Math.random()-.5)*.2,0));const tr=fxBox(K,.05,.05,.45,0xffe8a0,.95);tr.position.copy(m);tr.lookAt(tg);K.add(tr,(e)=>{tr.position.lerpVectors(m,tg,clamp01(e.t/.06));return e.t<.06});K.at(.06,()=>{K.impact(.03,.9);spray(K,tg,0xd8d8d8,.4);K.knock(foe,.15,0)})});
 K.at(1.5,()=>{n.pose={aR:-.3,aRz:.1,aRf:-.6,aL:-.3}});S3.ex(K,n,me,1.7,'walk',{pre:'nod',speed:3.6,legs:.6});return .97};

// Sisters' Goggles (the card: a row of Sisters, their goggles glowing green): Misaka pulls a pair of the Sisters' military
// goggles down over her eyes; the lenses glow green and a green grid of light washes over her and settles as a shield
MV.sisters_goggles=(K,me)=>{S3.tj.body(K,me,[[.25,{lean:-.08,crouch:.04}],[.5,{lean:-.05}],[.9,{}]]);const o0=me.o;hold(K,me,1.4);const gg=K.group(K.box(.3,.05,.31,0x2a2a2e,0,0,0),K.box(.23,.1,.09,0x3a3a40,0,.02,.12),glowBox(K,.08,.05,.02,0x6aff8a,-.05,.02,.17,.85),glowBox(K,.08,.05,.02,0x6aff8a,.05,.02,.17,.85));gg.traverse(m=>{if(m.isMesh)m.castShadow=false});
 swing(K,me,[[0,REST],[.25,{aR:-2.6,aRz:-.3,aRf:-.9,aL:-2.6,aLz:.3,aLf:-.9}],[.5,{aR:-2.3,aRz:-.4,aRf:-1.3,aL:-2.3,aLz:.4,aLf:-1.3}],[.75,REST]],{hold:.05,rate:24});
 K.at(.2,()=>{if(me.o!==o0)return;me.b.head.add(gg);gg.position.set(0,.42,0);K.add(K.group(),(e)=>{if(me.o!==o0||!gg.parent)return false;gg.position.y=.42-Math.min(1,e.t/.3)*.26;return e.t<.3});K.at(2.6,()=>{if(gg.parent)gg.parent.remove(gg)})});
 K.at(.55,()=>{if(me.o!==o0)return;const c=K.chest(me);for(let i=0;i<4;i++){const r=new K.T.Mesh(new K.T.TorusGeometry(.5,.02,4,18),K.BM(0x6aff8a,.7));r.castShadow=false;r.rotation.x=Math.PI/2;r.position.copy(me.pos).add(K.V(0,1.6,0));K.add(r,(e)=>{r.position.y=me.pos.y+1.6-clamp01((e.t-i*.08)/.5)*1.55;r.material.opacity=.7*(1-clamp01((e.t-i*.08)/.5));return e.t<.6+i*.08})}K.aura(me,.6,.25,0x6aff8a,0xc8ffd8)});return .55};

// Gekota Strap (the card: the Gekota frog mascot on a green lanyard): she pulls out her Gekota strap and swings it; a big
// round green Gekota pops up in front of her like a balloon, takes the hit with a squash, and shrinks back onto the strap
MV.gekota=(K,me)=>{const X=S3.kit,o0=me.o;X.view(K,me,0,1.9);hold(K,me,1.9);S3.tj.body(K,me,[[.25,{twist:.1}],[.45,{lean:-.05}],[1.5,{lean:-.05}],[1.85,{}]]);
 // the phone strap: Gekota hanging from a green and yellow lanyard. A round green frog, big eyes on top of his head, a
 // curled black moustache, a dark waistcoat with a red bow and gold buttons
 const G=0x5cc83a,W=0x2a1412,M=(w,h,d,c,x,y,z,p=1)=>{const m=X.mesh(X.lump(w,h,d,p),K.M(c));m.position.set(x,y,z);return m};
 const fr=K.group(M(.5,.38,.4,G,0,0,0,.9),M(.4,.44,.34,W,0,-.36,0,.85),M(.2,.14,.12,G,-.14,-.6,.05),M(.2,.14,.12,G,.14,-.6,.05),M(.13,.2,.13,W,-.23,-.3,.03),M(.13,.2,.13,W,.23,-.3,.03),M(.11,.11,.11,G,-.27,-.42,.06),M(.11,.11,.11,G,.27,-.42,.06));
 for(const s of [-1,1]){fr.add(M(.19,.19,.19,G,s*.15,.19,.03),M(.13,.13,.06,0xffffff,s*.15,.2,.115),M(.07,.08,.04,0x101014,s*.14,.2,.145));const mo=K.tube([[0,-.02,.205],[s*.07,-.045,.2],[s*.14,-.02,.185],[s*.17,.03,.17]],.03,.018,0x101014);fr.add(mo);const bw=K.cone(.06,.1,0xd8202c,s*.055,-.19,.175,4);bw.rotation.z=s*Math.PI/2;fr.add(bw)}
 for(let i=0;i<3;i++)fr.add(M(.035,.035,.03,0xf0c040,0,-.29-i*.08,.172));fr.add(M(.11,.03,.03,0x8a2a2a,0,-.09,.195));
 const ring=new K.T.Mesh(new K.T.TorusGeometry(.05,.014,8,16),K.M(0xd8dde4));ring.position.y=.3;const piv=K.group();fr.position.y=-.86;piv.add(fr);ring.position.y=-.55;const lan=K.group();for(const [x,c] of [[-.034,0x3aa82a],[0,0xf4e04a],[.034,0x3aa82a]]){const q=K.box(.034,.46,.016,c,x,-.25,0);lan.add(q)}const clip=K.box(.1,.08,.05,0xd8dde4,0,-.5,0);piv.add(lan,clip,ring);piv.traverse(m=>{if(m.isMesh)m.castShadow=false});
 swing(K,me,[[0,REST],[.25,{aR:-1.0,aRz:-.3,aRf:-.6}],[.45,{aR:-2.35,aRz:.25,aRf:-.15}],[1.5,{aR:-2.35,aRz:.25,aRf:-.15}],[1.85,REST]],{hold:.05,rate:26});
 K.at(.32,()=>K.add(piv,(e)=>{if(me.o!==o0)return false;piv.position.copy(K.hand(me,'aR',.05)).addScaledVector(X.toCam(),.12);piv.rotation.set(0,X.yaw()+.15*Math.sin(e.t*3),Math.sin(e.t*6.5)*.42*Math.exp(-e.t*1.1));piv.scale.setScalar(1.12*(e.t<.2?Math.max(.01,ease(e.t/.2)):e.t>1.2?Math.max(.01,1-(e.t-1.2)/.18):1));return e.t<1.38}));
 K.at(.8,()=>{if(me.o===o0)sparkle(K,piv.position.clone().add(K.V(0,-.7,0)),0xd8ffa8,8,.5,.6)});return .6};

// Last Order: a tiny Sister - the same light-brown hair with a big cowlick sticking up, a light blue camisole dress under
// an oversized white shirt worn open
F.lastorder={height:1.25,build:K=>{const {g,b}=person(K,{top:0x8ad0f0,pants:SK,sleeve:BLS,cuff:BLS,hand:SK,skin:SK,shoe:0x8a6a4a,hip:.56,legH:.52,neck:.48,eye:0x8a5a2a,eh:.055,brow:HB2,mouth:0xc87070,mw:.05});
 b.body.add(K.box(.36,.5,.23,0x8ad0f0,0,.28,0),K.box(.38,.1,.24,BLS,0,.52,0));for(const sd of [-1,1])b.body.add(K.box(.07,.55,.24,BLS,sd*.17,.26,0));const sk=K.box(.4,.18,.28,0x8ad0f0,0,-.05,0);b.body.add(sk);
 const H=K.group(cap(K,HB,1.04,.27));for(let i=0;i<9;i++){const x=-.13+i*.0325;H.add(strand(K,i%2?HB:HB2,[[x,.34,.1],[x*1.2,.28,.15],[x*1.25,.2,.153]],.04,.025))}for(let i=0;i<9;i++){const a=-1.5+i/8*3.0;H.add(strand(K,HB,[[Math.sin(a)*.15,.3,-Math.cos(a)*.1],[Math.sin(a)*.17,.12,-Math.cos(a)*.15],[Math.sin(a)*.15,0,-Math.cos(a)*.14]],.055,.04))}
 H.add(strand(K,HB,[[-.02,.4,.0],[.0,.52,.04],[.06,.58,.06],[.1,.55,.06]],.035,.015));b.hair=H;b.head.add(H);for(const sd of [-1,1])b.head.add(K.box(.04,.02,.012,0xf0a0a0,sd*.08,.12,.14));g.userData.b=b;return g}};
// Last Order (the card: Last Order's round face, very pleased with herself): she runs in, flings her arms round Misaka's
// waist and hugs her; a soft blue network of light from all the Sisters spreads round the two of them
MV.last_order=(K,me,foe)=>{S3.tj.body(K,me,[[.47,{lean:.04,twist:.2,lL:.08}],[1.0,{twist:.15}],[1.3,{}]]);const o0=me.o,f=fwd(K,me),ent=beside(K,me,foe,3.0),spot=beside(K,me,foe,.95);const n=enter(K,'lastorder',ent,spot,0,.45,24);n.full=true;
 K.at(.47,()=>{face(n,K.chest(me));n.pose={aR:-1.2,aRz:.2,aRf:-.3,aL:-2.6,aLz:-.3,aLf:-.2,lean:.1,look:-.1}});K.at(.5,()=>{if(me.o===o0)K.pose(me,{look:.2,aL:-.4,aLz:-.3},1.0)});K.at(.75,()=>{if(n.o.parent)n.pose={aR:-1.2,aRz:.2,aRf:-.3,aL:-2.3,aLz:-.5,aLf:-.4,lean:.05,crouch:.08}});
 K.at(.6,()=>{if(me.o!==o0)return;for(let i=0;i<10;i++){const a=i/10*6.28;const p=me.pos.clone().add(K.V(Math.cos(a)*.8,.9,Math.sin(a)*.8));K.at(i*.03,()=>{const q=me.pos.clone().add(K.V(Math.cos(a+.63)*.8,.9,Math.sin(a+.63)*.8));strike(K,p,q,0x9ad8ff,.03,.3,0)})}K.aura(me,.6,.25,0x9ad8ff,0xe8f6ff)});
 S3.ex(K,n,me,1.5,'run',{pre:'wave',speed:6,lean:.15,tick:(n,t)=>{n.o.position.y=Math.abs(Math.sin(t*9))*.18}});return .6};

// Kuroko Shirai: twin tails of reddish-brown hair tied with ribbons, the Tokiwadai uniform with a green Judgment armband;
// her metal darts strapped to her thigh
F.kuroko={height:1.52,build:K=>{const H=0xc87a6a,H2=0xb06a5a;const {g,b}=tokiwadai(K,{brow:H2,eye:0x8a5a3a,hip:.7,legH:.66,neck:.58});b.aL.add(K.box(.16,.08,.17,0x3a9a4a,0,-.12,0),K.box(.06,.04,.01,WHITE,0,-.12,.086));
 const HR=K.group(cap(K,H,1.03,.27));for(let i=0;i<8;i++){const x=-.13+i*.037;HR.add(strand(K,i%2?H:H2,[[x,.34,.1],[x*1.2,.28,.15],[x*1.3,.2,.152]],.035,.025))}for(const sd of [-1,1]){HR.add(K.box(.05,.05,.05,0xf0a0b8,sd*.17,.3,-.06),strand(K,i2c(H,sd),[[sd*.18,.3,-.06],[sd*.24,.2,-.08],[sd*.26,0,-.08],[sd*.24,-.25,-.06]],.055,.03))}
 for(let i=0;i<7;i++){const a=-1.2+i/6*2.4;HR.add(strand(K,H,[[Math.sin(a)*.15,.3,-Math.cos(a)*.1],[Math.sin(a)*.16,.15,-Math.cos(a)*.14],[Math.sin(a)*.14,.05,-Math.cos(a)*.13]],.05,.035))}b.hair=HR;b.head.add(HR);return g}};
function i2c(c,sd){return c}
// Kuroko (the card: Kuroko beaming): she blinks in beside the enemy out of nowhere, drives a flying kick into it, blinks
// away before it can turn, and appears at Misaka's side to give her a push - "go"
MV.kuroko=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=sideOf(K,me),spot=foe.pos.clone().addScaledVector(f,-.7).addScaledVector(sd,.35),side=beside(K,me,foe,1.05);const n=spawn(K,'kuroko',spot,1);n.full=true;n.rate=40;n.o.scale.setScalar(.01);
 const blink=(p)=>{K.ring(p.clone().add(K.V(0,.8,0)),0xf0b0c8,.4,.15,.7);for(let i=0;i<4;i++)sparkle(K,p.clone().add(K.V(0,.8,0)),0xffd0e0,1,.3,.3)};
 K.at(.1,()=>{n.o.scale.setScalar(1);blink(spot);face(n,K.chest(foe));n.pose={lR:-1.6,lean:-.35,aR:-.4,aRz:.5,aL:-.4,aLz:-.5,crouch:.05}});K.at(.25,()=>{const p=K.chest(foe);K.impact(.1,1.8);K.knock(foe,1.1,.3,.2);streaks(K,p,f,5,0xe8e8e8,1);K.ring(p,0xf4f4f4,.5,.2,.6)});
 K.at(.55,()=>{if(!n.o.parent)return;blink(n.o.position.clone());n.o.position.copy(side);blink(side);face(n,K.chest(me));n.pose={aR:-1.4,aRz:-.3,aRf:-.3,lR:0,lean:.1,crouch:0}});
 K.at(.75,()=>{if(me.o!==o0)return;K.aura(me,.5,.25,0xf0b0c8,0xffe0ea)});K.at(1.25,()=>{if(!n.o.parent)return;blink(n.o.position.clone());n.o.parent.remove(n.o)});return .25};

// Kazari Uiharu: short dark hair crowned with a big wreath of flowers, the Sakugawa sailor uniform, a Judgment armband;
// her laptop
F.uiharu={height:1.5,build:K=>{const H=0x2a2a3a;const {g,b}=tokiwadai(K,{top:0xf4f4f0,vest:0xf4f4f0,skirt:0x2a2a4a,skirt2:0x22223e,brow:H,eye:0x6a4a3a,hip:.7,legH:.66,neck:.58});b.body.add(K.box(.38,.12,.26,0x2a2a4a,0,.5,0),K.box(.08,.08,.02,0xd8303a,0,.4,.13));b.aL.add(K.box(.16,.08,.17,0x3a9a4a,0,-.12,0));
 const HR=K.group(cap(K,H,1.03,.27));for(let i=0;i<8;i++){const x=-.13+i*.037;HR.add(strand(K,H,[[x,.34,.1],[x*1.2,.28,.15],[x*1.3,.2,.152]],.035,.025))}for(let i=0;i<9;i++){const a=-1.5+i/8*3;HR.add(strand(K,H,[[Math.sin(a)*.15,.3,-Math.cos(a)*.1],[Math.sin(a)*.16,.12,-Math.cos(a)*.14],[Math.sin(a)*.14,.04,-Math.cos(a)*.13]],.05,.035))}
 for(let i=0;i<10;i++){const a=i/10*6.28;HR.add(K.box(.07,.06,.07,[0xf8a0c0,0xf8e080,0xf4f4f4,0xa0d8f8][i%4],Math.sin(a)*.17,.4,Math.cos(a)*.15))}b.hair=HR;b.head.add(HR);return g}};
// Kazari Uiharu (the card: Uiharu's flower crown and big smile): she kneels beside Misaka with her laptop open, types in
// a blur, and a blue barrier of hexagon panels boots up in front of Misaka while current hums into her
MV.uiharu=(K,me,foe)=>{const X=S3.kit,o0=me.o,R=K.V(1,0,0).applyAxisAngle(K.V(0,1,0),X.yaw()),C=K.V(0,0,1).applyAxisAngle(K.V(0,1,0),X.yaw()),spot=me.pos.clone().addScaledVector(R,1.7).addScaledVector(C,-.2),ent=spot.clone().addScaledVector(R,2.4);const n=enter(K,'uiharu',ent,spot,0,.42,20);n.full=true;
 // her desk at the branch office: she types flat out while three screens over her show the search closing in: a street
 // map with the enemy's dot, running code, and then the lock-on
 const A=X.yaw()+(me.key==='a'?.5:-.5),AC=K.V(Math.sin(A),0,Math.cos(A)),AR=K.V(Math.cos(A),0,-Math.sin(A));K.at(.42,()=>{n.o.rotation.y=A+Math.PI;n.pose={crouch:.42,aR:-1.05,aRz:-.15,aRf:-.6,aL:-1.05,aLz:.15,aLf:-.6,look:.2,lL:-.5,lR:-.5}});
 const kb=K.group(K.box(.72,.05,.28,0xdadce2,0,0,0),K.box(.66,.02,.22,0x4a4e5a,0,.03,0)),dk=K.group(K.box(1.0,.05,.42,0x8a6a4a,0,0,0),K.box(.05,.62,.36,0x6a5038,-.46,-.33,0),K.box(.05,.62,.36,0x6a5038,.46,-.33,0));for(let r=0;r<3;r++)for(let i=0;i<9;i++)kb.add(K.box(.05,.02,.045,0xf4f4f8,-.28+i*.07,.045,-.07+r*.07));kb.position.set(0,.05,.0);const desk=K.group(dk,kb);desk.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.42,()=>{desk.position.copy(spot).addScaledVector(AC,-.5).setY(.66);desk.rotation.y=A+Math.PI;K.add(desk,e=>{desk.scale.setScalar(e.t<.14?Math.max(.01,e.t/.14):e.t>1.35?Math.max(.01,1-(e.t-1.35)/.15):1);return e.t<1.5})});
 K.at(.5,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.b.aRf.rotation.x=-.6+Math.sin(e.t*44)*.2;n.b.aLf.rotation.x=-.6+Math.cos(e.t*39)*.2;return e.t<1.2}));
 const T=K.T,scr=(w,h,fn)=>{const cv=document.createElement('canvas');cv.width=220;cv.height=Math.round(220*h/w);const c=cv.getContext('2d'),t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;const m=new T.MeshBasicMaterial({map:t});m.userData.own=true;m.addEventListener('dispose',()=>t.dispose());const p=X.mesh(new T.PlaneGeometry(w,h),m),g=K.group(K.box(w+.06,h+.06,.04,0x22252e,0,0,-.025),p);g.traverse(q=>{if(q.isMesh)q.castShadow=false});g.userData.tick=k=>{fn(c,cv.width,cv.height,k);t.needsUpdate=true};return g};
 const L=[[scr(.72,.5,(c,W,H,t)=>{c.fillStyle='#06141c';c.fillRect(0,0,W,H);c.fillStyle='#4af0a0';for(let i=0;i<13;i++){const j=i+Math.floor(t*22);c.fillRect(8+(j*7%3)*12,6+i*11,30+(j*53)%120,5)}}),-.86,.02,.35],[scr(.98,.66,(c,W,H,t)=>{c.fillStyle='#071c30';c.fillRect(0,0,W,H);c.strokeStyle='#2a7ab8';c.lineWidth=3;for(let i=0;i<8;i++){c.beginPath();c.moveTo(i*32-8,0);c.lineTo(i*32+14,H);c.stroke();c.beginPath();c.moveTo(0,i*22+4);c.lineTo(W,i*22-6);c.stroke()}const lock=t>.42,r=lock?16+3*Math.sin(t*24):16+70*(1-t/.42);c.fillStyle='#ff3a3a';c.beginPath();c.arc(142,62,7,0,7);c.fill();c.strokeStyle=lock?'#ff3a3a':'#ffe060';c.lineWidth=5;c.strokeRect(142-r,62-r,r*2,r*2);if(lock){c.fillStyle='rgba(255,40,40,.9)';c.fillRect(0,H-24,W,24)}}),0,.12,0],[scr(.72,.5,(c,W,H,t)=>{c.fillStyle='#0a1226';c.fillRect(0,0,W,H);for(let i=0;i<12;i++){c.fillStyle=i%3?'#4ab8ff':'#ffd04a';const h=(.3+.6*Math.abs(Math.sin(t*5+i*1.7)))*H*.85;c.fillRect(8+i*17,H-h-6,12,h)}}),.86,.02,-.35]];
 L.forEach(([g,x,y,ry],i)=>K.at(.5+i*.07,()=>{g.position.copy(spot).addScaledVector(AR,x).addScaledVector(AC,-1.05+(x?.16:0)).setY(1.42+y);g.rotation.y=A+ry;let q=-1;K.add(g,e=>{const k=e.t<.14?Math.max(.02,e.t/.14):e.t>1.3?Math.max(.02,1-(e.t-1.3)/.12):1;g.scale.set(1,k,1);const s=Math.floor(e.t*20);if(s!==q){q=s;g.userData.tick(e.t)}return e.t<1.42})}));
 K.at(.95,()=>{if(me.o===o0)X.halo(K,()=>spot.clone().addScaledVector(AC,-1.15).setY(1.45),1.1,.7,0x4ab8ff,{o:.45})});
 K.at(1.78,()=>{n.pose={}});S3.ex(K,n,me,1.95,'run',{dir:R,speed:7,dist:6.5});return .8};

// Ruiko Saten: long straight black hair with a white flower clip, the Sakugawa sailor uniform; a metal baseball bat
F.saten={height:1.6,build:K=>{const H=0x1e1e26,H2=0x2a2a34;const {g,b}=tokiwadai(K,{top:0xf4f4f0,vest:0xf4f4f0,skirt:0x2a2a4a,skirt2:0x22223e,brow:H,eye:0x3a5a4a});b.body.add(K.box(.38,.12,.26,0x2a2a4a,0,.5,0),K.box(.08,.08,.02,0xd8303a,0,.4,.13));
 const HR=K.group(cap(K,H,1.03,.27));for(let i=0;i<8;i++){const x=-.13+i*.037;HR.add(strand(K,i%2?H:H2,[[x,.34,.1],[x*1.2,.28,.15],[x*1.3,.2,.152]],.035,.025))}for(const sd of [-1,1])HR.add(strand(K,H,[[sd*.14,.26,.05],[sd*.16,.05,.07],[sd*.16,-.25,.06],[sd*.15,-.45,.05]],.045,.025));
 for(let i=0;i<10;i++){const a=-1.5+i/9*3;HR.add(strand(K,i%2?H:H2,[[Math.sin(a)*.15,.3,-Math.cos(a)*.1],[Math.sin(a)*.18,.1,-Math.cos(a)*.16],[Math.sin(a)*.17,-.3,-Math.cos(a)*.18],[Math.sin(a)*.15,-.6,-Math.cos(a)*.16]],.05,.03))}
 for(let i=0;i<5;i++){const a=i/5*6.28;HR.add(K.box(.04,.04,.02,WHITE,.12+Math.cos(a)*.04,.28+Math.sin(a)*.04,.13))}b.hair=HR;b.head.add(HR);
 b.grip=K.group();b.grip.position.y=-.36;b.aRf.add(b.grip);b.grip.add(K.cyl(.025,.045,.8,0xc8ccd4,0,0,.4,8).rotateX(Math.PI/2));b.grip.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}};
// Ruiko Saten (the card: Saten looking up, wide-eyed): she runs up with her metal bat, tosses a baseball up and swings
// for the fences - the ball cracks into the enemy - and she skips out of reach as it turns on her
MV.saten=(K,me,foe)=>{const f=fwd(K,me),ent=beside(K,me,foe,3.4),spot=beside(K,me,foe,1.3);const n=enter(K,'saten',ent,spot,0,.5,22);n.full=true;
 K.at(.5,()=>{face(n,K.chest(foe));n.pose={aR:-.6,aRz:.9,aRf:-1.2,gx:.6,aL:-1.0,aLz:-.2,aLf:-.6,twist:.6,crouch:.12}});const ball=K.box(.15,.15,.15,0xf8f8f4);ball.castShadow=false;
 K.at(.55,()=>{const a=n.o.position.clone().addScaledVector(fwd(K,me),.4).setY(1.1);ball.position.copy(a);K.add(ball,(e)=>{ball.position.y=a.y+Math.sin(Math.min(1,e.t/.35)*Math.PI)*.5;return e.t<.35})});
 K.at(.8,()=>{n.pose={aR:-1.4,aRz:-.7,aRf:-.1,gx:-.2,aL:-1.3,aLz:.4,aLf:-.3,twist:-.6,crouch:.15,lean:.15}});K.at(.88,()=>{const a=ball.position.clone(),tg=K.chest(foe);const b2=K.box(.15,.15,.15,0xf8f8f4);b2.castShadow=false;K.add(K.group(),(e)=>{if(!b2.parent)return false;const t=fxBox(K,.1,.1,.1,0xf4f4f0,.7);t.position.copy(b2.position);K.add(t,(e2)=>{t.material.opacity=.7*(1-e2.t/.2);return e2.t<.2});return true});K.fly(b2,a,tg,.2,.1,()=>{K.impact(.1,1.8);K.knock(foe,1.2,.3,.2);K.ring(tg,0xf4f4f4,.45,.2,.6);streaks(K,tg,f,4,0xe8e8e8,1)})});
 K.at(1.15,()=>{if(!n.o.parent)return;const a=n.o.position.clone(),b2=a.clone().add(K.V(.6,0,0)).addScaledVector(f,-.5);K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.25);n.o.position.lerpVectors(a,b2,k);n.o.position.y=Math.sin(k*Math.PI)*.3;return k<1});K.aura(me,.4,.2,0xd8e8ff,0xffffff)});S3.ex(K,n,me,1.5,'run',{pre:'wave',speed:7});return .88};

// Misaki Shokuhou: long golden hair, star-shaped sparkles in her eyes, the Tokiwadai uniform with white lace gloves and
// knee socks, her shoulder bag, and the TV remote she aims her power through
F.shokuhou={height:1.66,build:K=>{const H=0xf4d870,H2=0xe8c050;const {g,b}=tokiwadai(K,{brow:H2,eye:0xf0c040,hip:.78,legH:.74,neck:.64});for(const f of [b.aLf,b.aRf])f.add(K.box(.135,.16,.145,WHITE,0,-.3,0));b.body.add(K.box(.08,.08,.02,0xd8303a,0,.46,.13));
 for(const sd of [-1,1])b.head.add(glowBox(K,.03,.03,.02,0xffffff,sd*.065,.17,.146,.95));const HR=K.group(cap(K,H,1.04,.27));for(let i=0;i<8;i++){const x=-.13+i*.037;HR.add(strand(K,i%2?H:H2,[[x,.34,.1],[x*1.3,.26,.15],[x*1.5,.15,.15]],.035,.025))}
 for(const sd of [-1,1])HR.add(strand(K,H,[[sd*.14,.26,.06],[sd*.17,.05,.08],[sd*.18,-.3,.07],[sd*.17,-.6,.05]],.05,.03));for(let i=0;i<11;i++){const a=-1.5+i/10*3;HR.add(strand(K,i%2?H:H2,[[Math.sin(a)*.15,.3,-Math.cos(a)*.1],[Math.sin(a)*.19,.1,-Math.cos(a)*.17],[Math.sin(a)*.2,-.4,-Math.cos(a)*.2],[Math.sin(a)*.18,-.85,-Math.cos(a)*.17]],.055,.03))}
 b.hair=HR;b.head.add(HR);b.grip=K.group();b.grip.position.y=-.38;b.aRf.add(b.grip);b.grip.add(K.box(.05,.03,.16,0x2a2a2e,0,0,.06),K.box(.02,.015,.02,0xd83a3a,0,.02,.12));return g}};
// Misaki Shokuhou: Mental Out (the card: Shokuhou's star-bright eyes and sly smile): she strolls up, flicks her hair,
// points her remote at the enemy and clicks; a golden star pulses out of it, the enemy's eyes go blank and it stands
// frozen, a ring of little stars circling its head
MV.shokuhou=(K,me,foe)=>{const f=fwd(K,me),ent=beside(K,me,foe,3.4),spot=beside(K,me,foe,1.3);const n=enter(K,'shokuhou',ent,spot,0,.6,18);n.full=true;
 K.at(.6,()=>{face(n,K.chest(foe));n.pose={aR:-1.57,aRz:-.05,aRf:0,gx:0,aL:-.4,aLz:-.5,aLf:-1.3,look:.05,twist:-.2}});
 K.at(.85,()=>{n.o.updateMatrixWorld(true);const a=n.b.grip.localToWorld(K.V(0,0,.15)),tg=K.head(foe);const st=K.group();for(let i=0;i<5;i++){const a2=i/5*6.28;const p=K.cone(.06,.2,0xffd860,Math.cos(a2)*.1,Math.sin(a2)*.1,0,4);p.rotation.z=a2-Math.PI/2;st.add(p)}st.add(K.box(.12,.12,.04,0xfff0a0));st.traverse(m=>{if(m.isMesh){m.castShadow=false;m.material=K.BM(m.material.color.getHex(),.95)}});
  K.fly(st,a,tg,.25,0,()=>{if(st.parent)st.parent.remove(st);K.ring(tg,0xffd860,.5,.25,.7);K.flag(foe,'hold',1.0);foe.vel.set(0,0,0);K.pose(foe,{aR:-.1,aL:-.1,look:.1,lean:0},1.0);});K.add(st,()=>!!st.parent)});
 S3.ex(K,n,me,1.9,'walk',{pre:'point',speed:2.9});return 1.1};

// Harumi Kiyama: long tousled light-brown hair, tired heavy-lidded eyes, a white blouse and loose dark tie; Multi Skill
// lets her use many abilities at once. The card: Kiyama thrusting her open hand at the camera
F.kiyama={height:1.68,build:K=>{const H=0xa8845a,H2=0x8a6a44;const {g,b}=person(K,{top:BLS,pants:0x3a3a44,sleeve:BLS,cuff:BLS,hand:SK,skin:SK,shoe:0x2a2a2e,hip:.8,legH:.76,neck:.64,eye:0x8a3a3a,eh:.025,brow:H2,browTilt:.1,mouth:0xa86a6a,mw:.05});
 b.body.add(K.box(.04,.3,.022,0x2a2a30,.02,.43,.118));b.head.add(K.box(.07,.015,.012,0x6a4a4a,-.065,.15,.142),K.box(.07,.015,.012,0x6a4a4a,.065,.15,.142));const HR=K.group(cap(K,H,1.04,.27));
 for(let i=0;i<8;i++){const x=-.13+i*.037;HR.add(strand(K,i%2?H:H2,[[x,.34,.1],[x*1.3+.02,.24,.16],[x*1.5,.1,.16]],.04,.02))}for(let i=0;i<11;i++){const a=-1.6+i/10*3.2;HR.add(strand(K,i%2?H:H2,[[Math.sin(a)*.15,.3,-Math.cos(a)*.1],[Math.sin(a)*.2,.05,-Math.cos(a)*.15],[Math.sin(a)*.22,-.3,-Math.cos(a)*.16],[Math.sin(a)*.2,-.55,-Math.cos(a)*.14]],.06,.03))}b.hair=HR;b.head.add(HR);return g}};
// Harumi Kiyama: Multi Skill (the card): she raises her open hand and fires three different powers in a row - a burst of
// flame, a blade of wind, and a crackle of frost that clings to the enemy and slows it
MV.kiyama=(K,me,foe)=>{const f=fwd(K,me),ent=beside(K,me,foe,3.4),spot=beside(K,me,foe,1.3);const n=enter(K,'kiyama',ent,spot,0,.55,20);n.full=true;
 K.at(.55,()=>{face(n,K.chest(foe));n.pose={aR:-1.57,aRz:-.05,aRf:0,look:.05}});const hand=()=>{n.o.updateMatrixWorld(true);return n.b.aRf.localToWorld(K.V(0,-.42,0))};
 K.at(.75,()=>{const fb=kiBall(K,.3,0xff7a1a,0xfff0a0);const a=hand(),tg=K.chest(foe);K.fly(fb,a,tg,.2,0,()=>{K.impact(.06,1.2);S3.jw.burnAt(K,foe.pos.clone().setY(.03),.4,.8);K.knock(foe,.3,.05)})});
 K.at(1.0,()=>{const a=hand(),tg=K.chest(foe);windCone(K,a,tg.clone().sub(a).normalize(),5,0xe8f4f4,2.4,.2,.9);S3.jw.slash(K,tg,f,.3,0xd8f0f0,1.4,.2,.05);K.at(.12,()=>{K.impact(.06,1.2);K.knock(foe,.4,.05)})});
 K.at(1.25,()=>{const a=hand(),tg=K.chest(foe);for(let i=0;i<8;i++){const s=fxBox(K,.1,.1,.1,i%2?0xc8ecff:WHITE,.95);const q=tg.clone().add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.6,(Math.random()-.5)*.4));K.add(s,(e)=>{s.position.lerpVectors(a,q,clamp01(e.t/.2));return e.t<.2})}
  K.at(.2,()=>{K.impact(.06,1.2);for(let i=0;i<6;i++){const c=K.cone(.1,.4,0xd8f0ff,0,0,0,4);c.castShadow=false;c.position.copy(foe.pos).add(K.V((Math.random()-.5)*.6,.1+Math.random()*.9,(Math.random()-.5)*.6));c.rotation.set(Math.random()*3,0,Math.random()*3);K.add(c,(e)=>e.t<.9)}K.pose(foe,{crouch:.1,lean:.1},.8)})});
 K.at(1.6,()=>{n.pose={...REST}});S3.ex(K,n,me,1.7,'walk',{pre:'nod',speed:2.7});return .95};

// Full-Power Railgun (the card: a huge orange beam tearing across a blue battlefield): she plants her feet wide; one by one
// four glowing rings of current stand up in a line in front of her outstretched arm, like a barrel; the coin goes
// through them all and leaves a massive orange beam that gouges a trench through the ground into the enemy
MV.full_railgun=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,2.4);railReady(K,me,foe,1.5,.27,.39);
 swing(K,me,[[0,REST],[.3,{aR:-1.57,aRz:.05,aRf:0,twist:-.35,lL:-.27,lR:.27,crouch:.095,aL:-.6,aLz:.6,aLf:-1.2}],[1.5,{aR:-1.57,aRz:.05,aRf:0,twist:-.35,lL:-.27,lR:.27,crouch:.10}],[1.6,{aR:-1.6,lean:-.15,crouch:.25},'out'],[2.2,REST]],{hold:.05,rate:28});
 K.at(.3,()=>crackle(K,me,1.2,EL,.6));const rings=[];for(let i=0;i<4;i++)K.at(.45+i*.18,()=>{if(me.o!==o0)return;const r=new K.T.Mesh(new K.T.TorusGeometry(.32+i*.04,.035,4,20),K.BM(i%2?EL:0xffd0a0,.85));r.castShadow=false;const p=K.hand(me,'aR').addScaledVector(f,.45+i*.45);r.position.copy(p);r.lookAt(p.clone().add(f));r.scale.setScalar(.01);rings.push(r);
  K.add(r,(e)=>{if(me.o!==o0)return false;r.scale.setScalar(Math.max(.01,e.t<.15?ease(e.t/.15):e.t>1.3-i*.18?Math.max(.01,1-(e.t-(1.3-i*.18))/.2):1));r.rotation.z+=.1;return e.t<1.5-i*.18})});
 K.lamp(0xff9a4a,(e)=>e.t<2.2&&[K.hand(me,'aR'),e.t<.5?0:e.t<1.5?Math.min(.3,(e.t-.5)*.3):Math.max(0,.6-(e.t-1.5)*.8)],.6);
 K.at(1.5,()=>{if(me.o!==o0)return;const a=misakaPort(K,me,f),b2=K.chest(foe).addScaledVector(f,2.5);o0.userData.misakaMuzzle=a.toArray();railShot(K,a,b2,.34,.65);railShot(K,a,b2,.14,.5);K.impact(.22,3.6);K.knock(foe,2.6,.8,.7);me.vel.addScaledVector(f,-2.2);
  for(let i=0;i<10;i++){const p=me.pos.clone().lerp(foe.pos,i/9);K.at(i*.02,()=>{K.dust(p,2,.25,0x6a6a72,.8);K.scorch(p.clone().setY(.03),.35)})}for(let i=0;i<10;i++)spray(K,K.chest(foe),i%2?0xffc080:WHITE,.8)});return 1.5};

// Overcharged Railgun (the card: Misaka on a city street, lightning everywhere, the orange streak leaving her hand):
// lightning bursts out of her whole body in sheets as she brings the coin up; she fires and the recoil drives her back
// a step; the streak is fatter and ringed with shock waves along its length
MV.overcharge=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.9);railReady(K,me,foe,1,.23,.55);
 swing(K,me,[[0,REST],[.25,{aR:-.9,aRz:-.2,aRf:-1.1,look:-.25,crouch:.1}],[.75,{aR:-.9,aRz:-.2,aRf:-1.0,crouch:.15}],[.95,{aR:-1.57,aRz:.05,aRf:0,twist:-.35,lL:-.3,lR:.3,crouch:.088},'out'],[1.1,{aR:-1.75,lean:-.2,crouch:.18}],[1.7,REST]],{hold:.05,rate:30});
 K.at(.2,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;for(let j=0;j<2;j++){const a=me.pos.clone().add(K.V((Math.random()-.5)*1.2,.2+Math.random()*1.8,(Math.random()-.5)*1.2));strike(K,K.chest(me),a,Math.random()<.5?EL:WHITE,.04,.08,0)}return e.t<.8}));
 K.at(1.0,()=>{if(me.o!==o0)return;const a=misakaPort(K,me,f),b2=K.chest(foe).addScaledVector(f,1.2);o0.userData.misakaMuzzle=a.toArray();railShot(K,a,b2,.2,.5);for(let i=0;i<4;i++){const p=a.clone().lerp(b2,.2+i*.2);K.at(i*.03,()=>{const r=new K.T.Mesh(new K.T.TorusGeometry(.25,.03,4,16),K.BM(0xffd0a0,.8));r.castShadow=false;r.position.copy(p);r.lookAt(b2);K.add(r,(e)=>{r.scale.setScalar(1+e.t*5);r.material.opacity=.8*(1-e.t/.25);return e.t<.25})})}
  K.impact(.18,3);K.knock(foe,2.2,.6,.5);me.vel.addScaledVector(f,-2);K.lamp(0xff9a4a,(e)=>e.t<.7&&[K.chest(foe),Math.max(0,.55-e.t*.8)],.55);for(let i=0;i<8;i++)spray(K,K.chest(foe),i%2?0xffc080:WHITE,.7)});return 1.0};

// Level 6 Shift (the card: a small figure in a cracked crater, a jagged wing of white lightning streaming off her back):
// she rises off the ground with her head bowed, a crackling halo opens above her and a jagged wing of white-blue
// lightning tears out of her back; the ground cracks in rings; she lifts her face and a column of white lightning
// slams down onto the enemy, locking it in place
MV.level6_shift=(K,me,foe)=>{let o0=me.o;const f=fwd(K,me);hold(K,me,3.0);const home=me.pos.clone();
 // the change: a dark burst, and Misaka becomes the black silhouette of the shift; it falls away again at the end
 K.at(.25,()=>{if(me.o!==o0)return;mist(K,me.pos.clone().add(K.V(0,.8,0)),8,0x101014,.7,.8);K.setFig(me,'misaka_l6');o0=me.o;
  swing(K,me,[[0,{look:.5,aR:.1,aRz:.5,aL:.1,aLz:-.5,lean:.1}],[1.35,{look:.4,aR:.1,aRz:.6,aL:.1,aLz:-.6,lean:.1}],[1.55,{look:-.3,aR:-.6,aRz:.9,aL:-.6,aLz:-.9,lean:-.15}],[2.35,{look:-.3,aR:-.6,aRz:.9,aL:-.6,aLz:-.9}],[2.6,REST]],{hold:.05,rate:20})});
 K.at(2.75,()=>{if(me.o!==o0||me.fig!=='misaka_l6')return;K.setFig(me,'misaka');o0=me.o;mist(K,me.pos.clone().add(K.V(0,.8,0)),6,0xe8f6ff,.5,.6)});
 K.add(K.group(),(e)=>{if(me.o!==o0&&e.t>2.8)return false;const k=e.t<.6?ease(e.t/.6):e.t>2.55?Math.max(0,1-(e.t-2.55)/.25):1;me.pos.copy(home);me.pos.y=k*.7+Math.sin(e.t*2)*.04*k;me.vel.set(0,0,0);me.o.position.y=me.pos.y;return e.t<2.85});
 const halo=new K.T.Mesh(new K.T.TorusGeometry(.2,.03,4,20),K.BM(0xd8f070,.95));halo.castShadow=false;halo.rotation.x=Math.PI/2;
 K.at(.5,()=>K.add(halo,(e)=>{if(me.o!==o0)return false;halo.position.copy(K.head(me)).add(K.V(0,.42,0));halo.scale.setScalar(Math.max(.01,e.t<.3?ease(e.t/.3):e.t>2.0?Math.max(.01,1-(e.t-2.0)/.25):1));halo.rotation.z+=.05;return e.t<2.25}));
 // the wings: long jagged streamers of white lightning, solid and crystalline like the card, pouring down and out
 // from between her shoulder blades, branching as they go; a pale blue glow round each
 const wing=K.group();const W=[];for(const sd of [-1,0,1]){const st=K.group();st.rotation.y=sd*.55;wing.add(st);let p=K.V(sd*.05,0,0);const pts=[[.18,-.15,.35],[-.08,-.3,.4],[.15,-.3,.45],[-.1,-.25,.5],[.12,-.2,.55],[-.06,-.15,.5]];
  pts.forEach(([dx,dy,dz],i)=>{const q=p.clone().add(K.V(dx*(sd||1),dy,dz));const w2=.16*(1-i/7);const m=glowBox(K,w2,w2*.6,1,0xf4faff,0,0,0,.95),hl=glowBox(K,w2*1.8,w2*1.2,1.05,0x9adcff,0,0,0,.3);m.position.copy(p).lerp(q,.5);hl.position.copy(m.position);m.scale.z=hl.scale.z=p.distanceTo(q);m.lookAt(q);hl.lookAt(q);st.add(m,hl);
   if(i%2===1){const br=glowBox(K,w2*.6,w2*.4,1,0xf4faff,0,0,0,.95);const e2=q.clone().add(K.V((sd||1)*.35,.15,.1));br.position.copy(q).lerp(e2,.5);br.scale.z=q.distanceTo(e2);br.lookAt(e2);st.add(br)}p=q});W.push(st)}
 wing.traverse(m=>{if(m.isMesh)m.castShadow=false});wing.scale.setScalar(.01);
 K.at(.7,()=>{if(me.o!==o0)return;K.add(wing,(e)=>{if(me.o!==o0)return false;const L=Math.min(1,e.t/.45)*(e.t>1.75?Math.max(0,1-(e.t-1.75)/.3):1);wing.scale.setScalar(Math.max(.01,L*1.25));wing.position.copy(K.chest(me)).addScaledVector(f,-.15).add(K.V(0,.1,0));wing.rotation.y=Math.atan2(-f.x,-f.z);
  W.forEach((st,i)=>{st.rotation.x=Math.sin(e.t*3+i)*.08});if(Math.random()<.3)zap(K,wing.position.clone().add(K.V((Math.random()-.5)*1.5,-Math.random()*1.2,0)).addScaledVector(f,-Math.random()*1.5),.3,1,WHITE,.08);return e.t<2.1})});
 K.at(.7,()=>{if(me.o!==o0)return;for(let i=0;i<3;i++)K.at(i*.2,()=>K.flatRing(home.clone().setY(.07),0xc8e8ff,1.2+i*.6,.5,.6));K.scorch(home.clone().setY(.03),1.2)});
 K.lamp(0xc8e8ff,(e)=>e.t<2.9&&[K.chest(me),e.t<.6?e.t/.6*.25:e.t<1.8?.25:Math.max(0,.6-(e.t-1.8)*.5)],.6);
 K.at(1.85,()=>{if(me.o!==o0)return;const tp=K.chest(foe),sky=tp.clone().add(K.V(0,6,0));beam(K,sky,foe.pos.clone().setY(0),.3,0xbfe6ff,.5,WHITE);strike(K,sky,tp,WHITE,.12,.4,4);K.impact(.22,3.6);K.knock(foe,.5,.1);K.flag(foe,'hold',1.0);foe.vel.set(0,0,0);crackle(K,foe,1.0,EL,.7);
  K.flatRing(foe.pos.clone().setY(.08),0xe8f6ff,2.2,.5,.7);K.scorch(foe.pos.clone().setY(.03),1.2);K.pose(foe,{crouch:.3,lean:.3},1.0)});return 1.85};

// win: she flips a coin up high, catches it on her thumb without looking, and grins with a little spark off her bangs
S3.wins=S3.wins||{};S3.wins.misaka=(K,me)=>{if(me.fig==='misaka_l6')K.setFig(me,'misaka');const o0=me.o;K.pose(me,{aR:-.9,aRz:-.2,aRf:-1.0,aL:-.2,aLz:-.2,look:-.1});const c=coin(K);K.add(c,(e)=>{if(me.o!==o0||!me.b)return false;const h=K.hand(me,'aR').add(K.V(0,.05,0));const ph=e.t%1.4;c.position.copy(h);if(ph<.8)c.position.y+=Math.sin(ph/.8*Math.PI)*1.0;c.rotation.x+=.4;if(ph>.75&&ph<.8)zap(K,bangs(K,me),.2,2,EL,.1);return e.t<3})};

S3.meta=Object.assign(S3.meta||{},{railgun:{d:.95,len:1.6},arcade_coin:{d:.6,len:1.6,k:'quick'},electro_bolt:{d:.35,len:1.0,k:'quick'},billion_volts:{d:1.3,len:2.0,k:'big'},lightning_spear:{d:.42,len:1.3},iron_sand:{d:.85,len:1.9},hacking:{d:.95,len:2.0},wall_run:{d:.6,len:1.9,k:'quick'},
 sisters:{d:.65,len:1.9},misaka_10032:{d:.97,len:2.4},sisters_goggles:{d:.55,len:1.4,k:'quick'},gekota:{d:.6,len:1.6,k:'quick'},last_order:{d:.6,len:2.1},kuroko:{d:.25,len:1.4},uiharu:{d:.8,len:2.25},saten:{d:.88,len:2.1},shokuhou:{d:1.1,len:2.6},kiyama:{d:.95,len:2.4},
 full_railgun:{d:1.5,len:2.4,k:'big'},overcharge:{d:1.0,len:1.9,k:'big'},level6_shift:{d:1.85,len:3.0,k:'big'}});
S3.ms={tokiwadai,coin,crackle,strike,shocked,railShot,EL,EL2};
})();
