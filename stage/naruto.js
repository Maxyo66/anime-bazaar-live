// Naruto Uzumaki on the pixel stage: his figure and forms (Sage Mode, Nine-Tails Chakra Mode, Baryon Mode), the
// friends who come in for their cards (shadow clones, Gamabunta, Fukasaku & Shima, Sakura, Kakashi, Sasuke, Hinata,
// Minato), Kurama, and one staged move per card. Every move is its own animation.
// Look (naruto.fandom.com appearance notes, Shippuden): spiky blond hair, blue eyes, three whisker marks on each cheek,
// black forehead protector with a metal plate, orange track suit with black across the shoulders and a high orange
// collar, white zip, a red swirl on the back, orange trousers, dark blue sandals.
// Sage Mode: orange pigment round the eyes, yellow toad eyes with bar pupils, the red Sage cloak with black flames at the
// hem. Nine-Tails Chakra Mode: the whole body a flickering gold cloak of chakra with black seal markings (magatama round
// the collar, swirl on the belly, lines down the limbs), hair standing up in two horns. Baryon Mode: clothes darken to
// orange-red, hair tufts like fox ears, black pigment round red slit eyes, a cloak with a black swirl and orange-red
// chakra tails. Rasengan = a ball of spinning blue chakra held in the palm. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj)return;const F=S3.figs,MV=S3.moves,human=S3.human;
const {side,summon,legs,spike,ADD,lerp,clamp01,ease}=S3.fx;
const {corpsLimbs,swing,trail,ribbon,flameBody,spray,embers,dash,spotBy,hold,bolt,enterRun,face,bye,spawn,legsWalk,fxBox}=S3.tj;
const SKIN=0xf4c79a,OR=0xf07a1e,ORD=0xc85a14,BLK=0x1a1a22,BLOND=0xf6d040,BLONDD=0xe0b02a,EYE=0x2a6ad8,SAND=0x2a3050,
 RED=0xc8281e,PLATE=0xb8bcc8,CHAKRA=0x5ab8ff,CHAKRA2=0xc8ecff,GOLD=0xffc83a,GOLDD=0xf08a1a,SMOKE=0xf2f2f4;

// ---------- the shared shinobi body (knees + elbows, pose keys like the Corps figures) ----------
function shinobi(K,o){const {g,b}=human(K,{hip:o.hip||.76,leg:o.pants,shoe:o.shoe||SAND,lw:.13,ld:.15,lx:.1,arm:o.sleeve||o.top,aw:.13,al:.5,sx:.28,sy:.56,neck:o.neck||.68,hand:o.skin||SKIN});
 corpsLimbs(K,b,{legH:o.legH||.72,lw:.13,ld:.15,pants:o.pants,wrap:o.wrap||o.pants,wrapLine:o.wrapLine,tabi:o.shoe||SAND,strap:o.shoe||SAND,arm:o.sleeve||o.top,cuff:o.cuff||o.sleeve||o.top,skin:o.skin||SKIN});
 b.aLf.userData.len=b.aRf.userData.len=.36;return {g,b}}
// a face on b.head: skin block, eyes (white + iris), brows, mouth; returns nothing
function faceOn(K,b,o){const S=o.skin||SKIN;b.head.add(K.box(.28,.29,.26,S,0,.15,0));
 for(const x of [-.065,.065]){b.head.add(K.box(.065,.045,.02,o.white||0xffffff,x,.165,.135),K.box(.032,.04,.022,o.eye||EYE,x+(x<0?.012:-.012),.163,.138),K.box(.075,.014,.02,o.brow||0x5a3a1a,x,.205,.135))}
 b.head.add(K.box(o.grin?.09:.06,.02,.02,o.mouth||0x8a3a2a,0,.07,.135),K.box(.03,.035,.02,0xe0a880,0,.115,.14))}
function headband(K,b,y=.27,col=BLK){b.head.add(K.box(.3,.06,.28,col,0,y,0),K.box(.16,.065,.02,PLATE,0,y,.148));
 const lf=new K.T.Mesh(new K.T.TorusGeometry(.017,.0045,4,14,Math.PI*1.6),K.M(0x4a4e5a));lf.position.set(-.006,y,.164);lf.rotation.z=.6;lf.castShadow=false;const tip=K.box(.006,.022,.006,0x4a4e5a,.014,y+.018,.164);tip.rotation.z=-.7;tip.castShadow=false;b.head.add(lf,tip);
 for(const [x,r] of [[.06,.4],[.02,.15]]){const t=K.box(.045,.19,.025,col,x,y-.08,-.15);t.rotation.z=r;b.head.add(t)}}

// Structured skin and cloth profiles. Closed, matte surfaces stay attached to existing pose sockets.
// Visible shell weighted to hidden bones, with authored animation sockets as the driver.
// Every cross-section is sampled on one connected indexed skin. No exposed joint spheres.
function anatomySkin(K,parent,drivers,rows,label,mark){
 const T=K.T,N=32,xyz=[],ind=[],rgb=[],joints=[],weights=[],bone=[];
 let restBind=0;for(let i=0;i<drivers.length+1;i++){const q=new T.Bone();q.name=label+'/'+i;bone.push(q);if(i){q.position.copy(drivers[i-1].position);bone[i-1].add(q);restBind+=q.position.y;}}
 // Dense interpolated shape rows suppress ring-edge bands in a deep compression.
 const samples=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<3;i++){const a=rows[j],b=rows[j+1],t=i/3;
  samples.push(a.map((x,k)=>k===5?(t<.5?x:b[k]):x+(b[k]-x)*t));}samples.push(rows[rows.length-1]);
 const dark=new T.Color(),h=new T.Color(),yBand=new T.Vector3();
 for(const [y,rx,rz,z,x,palette,w1,w2] of samples)for(let i=0;i<N;i++){
  const a=i/N*Math.PI*2,c=Math.cos(a),s=Math.sin(a),fit=1+.043*Math.cos(2*a+.3)+.021*Math.sin(3*a);
  const color=dark.setHex(palette);if(mark){const band=mark(y);if(band)color.lerp(h.setHex(0xcab59a),band);}const v=.86+.12*Math.pow(Math.max(.02,c),.55)-.035*s+.014*Math.sin(a*2-y*4);
  
   const limb=label.endsWith('/arm')||label.endsWith('/leg'),front=Math.max(0,c),wave=Math.sin(21*y+2.2*c)*.55+Math.sin(12*y-4*s)*.45;
   const fold=limb?wave*Math.max(.15,(front+.19)*.61)*Math.sin(Math.PI*Math.min(1,Math.max(0,(-y-.006)/.81)))**.55:0;
   const column=limb?(.70+.28*front+.14*Math.max(0,c*.74-s*.43))*(1+.15*fold):v;
   const relief=1+.096*fold;xyz.push(x+rx*s*fit*relief,y,z+rz*c*fit*relief);rgb.push(color.r*column,color.g*column,color.b*column);
  const j0=Math.max(0,1-w1),j1=Math.max(0,w1*(1-w2)),j2=drivers.length>1?Math.max(0,w1*w2):0;
  joints.push(0,1,drivers.length>1?2:0,0);weights.push(j0,j1+j2*(drivers.length>1?0:1),j2,0);
 }
 // Skin profiles are listed proximal to distal, top to bottom.
 for(let j=0;j<samples.length-1;j++)for(let i=0;i<N;i++){
  const a=j*N+i,n=j*N+(i+1)%N;ind.push(a,a+N,n,a+N,n+N,n);
 }
 for(let i=1;i<N-1;i++){const off=(samples.length-1)*N;ind.push(0,i,i+1,off,off+i+1,off+i);}
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 g.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));g.setIndex(ind);g.computeVertexNormals();
 const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});mat.userData.own=1;
 const m=new T.SkinnedMesh(g,mat);m.name=label;m.userData.rigSkin=true;m.userData.figPart=true;m.userData.adaptive=true;m.castShadow=true;m.receiveShadow=false;m.frustumCulled=false;
 parent.add(m);m.add(bone[0]);parent.updateWorldMatrix(true,true);m.bind(new T.Skeleton(bone));
 const old=m.updateMatrixWorld;const a0=g.attributes.position,w0=g.attributes.skinWeight,axis=new T.Vector3(0,1,0),q0=new T.Quaternion();let last=-1;
 m.updateMatrixWorld=function(force){
  for(let i=1;i<bone.length;i++){const source=drivers[i-1];bone[i].position.copy(source.position);bone[i].quaternion.copy(source.quaternion);bone[i].scale.copy(source.scale);}
  // Preserve muscle volume at highly flexed elbows/knees. Splay compensation is strongest at blend center.
  const Q=bone[1].quaternion,t=Math.min(.63,(1-Math.abs(Q.w))*1.45);
  if(Math.abs(t-last)>.013){last=t;
   for(let i=0;i<samples.length;i++){const [y,rx,rz,z,x]=samples[i],w=drivers.length>1&&samples[i][7]>.12?0:Math.sin(Math.PI*samples[i][6])**2*t;
    for(let j=0;j<N;j++){const k=i*N+j,idx=k*3;a0.setXYZ(k,x+(xyz[idx]-x)*(1+w*.66),xyz[idx+1],z+(xyz[idx+2]-z)*(1+w));}}
   a0.needsUpdate=true;
  }
  return old.call(this,force);
 };
 return m;
}
function anatomyRig(K,b,s){
 const R=(y,x,z,d=0,off=0,c=s.top,w=0,ankle=0)=>[y,x,z,d,off,c,w,ankle];
 const remove=(root,accept)=>{for(const m of root.children)if(m.isMesh&&accept(m)){m.visible=false;m.userData.rigHidden=true;}};
 const color=(o)=>o.material?.userData?.abKey??o.material?.color?.getHex();
 const armPal=new Set([s.top,s.skin,s.yoke,s.fore,0x141418,s.pants].filter(x=>x!=null));
 for(const k of ['L','R']){
  const sg=k==='L'?-1:1,arm=b['a'+k],elbow=b['a'+k+'f'],thigh=b['l'+k],knee=b['l'+k+'k'],foot=b['l'+k+'ft'];
  if(!arm||!elbow||!thigh||!knee||!foot)continue;
  if(s.armRemove){remove(arm,s.armRemove);remove(elbow,s.armRemove);}else{remove(arm,()=>true);remove(elbow,()=>true);}
  const d=-elbow.position.y,L=elbow.userData.len||.36,A=s.arm,half=.065*s.armB,front=s.fore||s.top,shoulder=s.yoke||s.top;
  // Hand is continuous with the wrist. Slight forward bias makes a palm and the thumb saddle.
  const foreFrac=s.bare?.57:.36, yAt=-(d+L*foreFrac),palm=-(d+L*.92);
  const skin=anatomySkin(K,arm,[elbow],[
   R(.078,A*.26,A*.34,-.010,-sg*A*.49,shoulder),R(.044,A*.72,A*.74,-.002,-sg*A*.28,shoulder),R(-.018,A*1.04,A*.98,.004,-sg*A*.07,shoulder),
   R(-d*.26,A*.98,A*.93,.005,0,s.top),R(-d*.57,A*.88,A*.83,.002,0,s.top),R(-d*.81,A*.73,A*.75,.005,0,s.top,.17),
   R(-d,A*.68,A*.70,.011,0,front,.5),R(-d-.060,A*.74,A*.78,.011,0,front,.87),R(-d-L*.27,A*.82,A*.82,.010,-sg*.002,front,1),
   R(yAt+.020,A*.72,A*.77,.006,-sg*.004,front,1),R(yAt-.003,A*.66,A*.72,.005,0,s.bare?s.skin:front,1),
   R(-d-L*.67,A*.54,A*.57,.004,0,s.bare?s.skin:front,1),R(-d-L*.77,A*.48,A*.52,.009,-sg*.003,s.skin,1),
   R(palm,A*.63,A*.68,.023,-sg*.008,s.skin,1),R(-d-L*1.015,A*.66,A*.58,.030,-sg*.014,s.skin,1),
   R(-d-L*1.10,A*.47,A*.44,.029,-sg*.012,s.skin,1),R(-d-L*1.14,A*.09,A*.11,.022,-sg*.006,s.skin,1)
  ],k+'/arm');
  if(s.jacket){const gp=skin.geometry.attributes.position, ix=skin.geometry.index.array,I=[];for(let i=0;i<ix.length;i+=3)if(gp.getY(ix[i])<-d-L*.730&&gp.getY(ix[i+1])<-d-L*.730&&gp.getY(ix[i+2])<-d-L*.730)I.push(ix[i],ix[i+1],ix[i+2]);skin.geometry.setIndex(I);}
  // Preserve costume cuff/prop meshes outside the legacy forearm surfaces. Sleeve always tracks its elbow socket.
  if(s.legRemove){remove(thigh,s.legRemove);remove(knee,s.legRemove);remove(foot,s.legRemove);}else{remove(thigh,()=>true);remove(knee,()=>true);remove(foot,()=>true);}
  const B=s.leg,j=-knee.position.y,J=-foot.position.y,F=j+J,boot=s.boot,C=s.legSkin||s.pants,hem=s.hem||s.pants;
  // A skinned surface's unposed vertex bounds are not physical collision geometry.
  // Keep it in an equivalent mirrored root socket so the legacy rigid leg-floor pass still
  // sees the actual posed sandal and ankle, never the leg shell's unposed vertices.
  const legVisual=thigh.parent?K.group():thigh;
  if(legVisual!==thigh){
   legVisual.name=k+'/skinned-cloth-socket';legVisual.position.copy(thigh.position);legVisual.quaternion.copy(thigh.quaternion);legVisual.scale.copy(thigh.scale);thigh.parent.add(legVisual);
   const old=legVisual.updateMatrixWorld;legVisual.updateMatrixWorld=function(force){this.position.copy(thigh.position);this.quaternion.copy(thigh.quaternion);this.scale.copy(thigh.scale);return old.call(this,force);};
  }
  anatomySkin(K,legVisual,[knee,foot],[
   R(.088,B*.54,B*.70,-.025,sg*.004,s.pants),R(.024,B*0.919,B*0.977,-.011,sg*.003,s.pants),R(-j*.22,B*1.081,B*1.029,.007,sg*.003,s.pants),
   R(-j*.49,B*1.032,B*0.966,.007,sg*.003,s.pants),R(-j*.73,B*0.921,B*0.888,.012,0,s.pants,.12),R(-j*.88,B*0.816,B*0.763,.016,0,hem,.30),
   R(-j*.98,B*0.763,B*0.742,.018,0,hem,.49),R(-j-.057,B*0.710,B*0.774,.001,0,C,.84),R(-j-J*.34,B*0.829,B*0.918,-.018,0,C,1),
   R(-j-J*.59,B*0.694,B*0.806,-.014,0,s.shinBoot?boot:C,1),R(-F+.081,B*0.491,B*0.632,-.004,0,s.shinBoot?boot:C,1,.20),
   R(-F+.031,B*0.469,B*0.709,.012,0,s.shinBoot?boot:C,1,.68),R(-F-.006,B*0.654,B*1.243,.052,0,boot,1,1),
   R(-F-.029,B*0.698,B*1.395,.071,0,boot,1,1),R(-F-.044,B*0.578,B*1.319,.067,0,boot,1,1)
  ],k+'/leg',s.thighWrap&&k==='R'?y=>Math.max(0,1-Math.max(0,Math.min(Math.abs(y+.104),Math.abs(y+.240))-.013)/.009):null);
 }
 // The top of the neck rides under the real jaw, while the bottom sits in the torso/collar.
 if(b.neck&&b.head?.parent===b.body){b.neck.visible=false;b.neck.userData.rigHidden=true;const h=b.head.position.y,a=s.neck;
  b.neck=anatomySkin(K,b.body,[b.head],[
    R(h+.033,a*.80,a*.79,-.009,0,s.neckSkin,1),R(h+.006,a*.92,a*.85,-.009,0,s.neckSkin,.91),
    R(h-.037,a*.87,a*.82,-.011,0,s.neckSkin,.56),R(h-.081,a*.90,a*.86,-.009,0,s.neckSkin,.21),
    R(h-.127,a*1.20,a*1.07,-.003,0,s.neckSkin,0),R(h-.180,a*.73,a*.82,-.002,0,s.neckSkin,0)
  ],'neck');
 }
}
function rosterLoft(K,parent,rows,col,sides=24){
 const T=K.T,verts=[],idx=[],colors=[],c=new T.Color(col);
 for(const [y,rx,rz,z=0,x=0] of rows)for(let i=0;i<sides;i++){
  const a=i*Math.PI*2/sides,q=Math.cos(a),u=Math.sin(a),v=.86+.11*Math.max(0,q)-.045*u;
  verts.push(x+rx*u,y,z+rz*q);colors.push(c.r*v,c.g*v,c.b*v);
 }
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<sides;i++){
  const a=j*sides+i,n=j*sides+(i+1)%sides;idx.push(a,n,n+sides,a,n+sides,a+sides);
 }
 for(let q=1;q<sides-1;q++){const z=(rows.length-1)*sides;idx.push(0,q+1,q,z,z+q,z+q+1);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(idx);g.computeVertexNormals();
 const m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});m.userData.own=true;const mesh=new T.Mesh(g,m);mesh.castShadow=true;mesh.userData.figPart=true;parent.add(mesh);return mesh;
}

 // Shape and hand-painted broad values, not thin texture or a per-frame lighting change.
 function artShades(K,m,fn){const T=K.T,g=m.geometry,a=g.attributes.position,old=g.attributes.color,v=[],c=new T.Color();g.computeVertexNormals();
  for(let i=0;i<a.count;i++){const n=g.attributes.normal, f=fn(a.getX(i),a.getY(i),a.getZ(i),n.getX(i),n.getY(i),n.getZ(i));
   if(typeof f==='number'){v.push((old?old.getX(i):1)*f,(old?old.getY(i):1)*f,(old?old.getZ(i):1)*f);}
   else {c.setHex(f[0]).multiplyScalar(f[1]);v.push(c.r,c.g,c.b);}
  }g.setAttribute('color',new T.Float32BufferAttribute(v,3));return m;
 }
 function hairBlade(K,head,path,col,w,h){
  const T=K.T,n=14,N=18, V=[],C=[],I=[],tint=new T.Color(col),curve=new T.CatmullRomCurve3(path.map(p=>K.V(...p)));
  const frame=curve.computeFrenetFrames(N,false);
  for(let j=0;j<=N;j++){
   const q=j/N, center=curve.getPointAt(q),axis=frame.normals[j],bin=frame.binormals[j],s=(1-q)**.70*(.72+.43*Math.sin(Math.PI*q)**.7)+.014;
   for(let i=0;i<n;i++){const a=i/n*Math.PI*2, ca=Math.cos(a),sa=Math.sin(a);const v=center.clone().addScaledVector(axis,ca*w*s).addScaledVector(bin,sa*h*s);
    const lit=.61+.37*Math.max(0,.31+v.z*4)+.15*(ca*.6+sa*.4)+.23*Math.sin(Math.PI*q*.91);
    V.push(v.x,v.y,v.z);C.push(tint.r*lit,tint.g*lit,tint.b*lit);
    if(j<N){const k=j*n+i,l=j*n+(i+1)%n;I.push(k,l,l+n,k,l+n,k+n);}
   }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
  const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});mat.userData.own=true;
  const m=new T.Mesh(g,mat);m.castShadow=true;m.userData.figPart=true;head.add(m);return m;
 }
 function artEar(K,b,side,skin,shadow,large=1){
   const T=K.T,outer=K.ball(.055,skin,side*.130,.139,-.005,2);outer.scale.set(.42*large,1*large,.65);outer.rotation.z=-side*.19;outer.castShadow=false;
   const edge=K.ball(.026,shadow,side*.147,.143,.013,1);edge.scale.set(.25*large,.91*large,.42);edge.castShadow=false;
   const lobe=K.ball(.018,skin,side*.146,.107,.014,1);lobe.scale.set(.52,.77,.44);lobe.castShadow=false;
   b.head.add(outer,edge,lobe);
 }
 

 // Separate pieces with backs and observable edge thickness, kept on the bones that carry the garment.
 function wearPill(K,owner,n,co,edge,form){
  const T=K.T,V=[],CI=[],I=[],sides=32,ink=new T.Color();
  for(let j=0;j<form.length;j++){const [y,w,h,z,off]=form[j];for(let i=0;i<sides;i++){
   const a=i/sides*Math.PI*2,x=Math.sin(a),f=Math.cos(a),q=Math.sign(x)*Math.abs(x)**.73,r=Math.sign(f)*Math.abs(f)**.73;
   const c=ink.setHex(j===0||j===form.length-1?edge:co).multiplyScalar(.83+.20*Math.max(0,r)+.086*(j/form.length)-.072*q);
   V.push((off||0)+q*w,y,(z||0)+r*h);CI.push(c.r,c.g,c.b);
   if(j<form.length-1){const k=j*sides+i,l=j*sides+(i+1)%sides;I.push(k,l,l+sides,k,l+sides,k+sides);}
  }}
  for(let i=1;i<sides-1;i++){const n=(form.length-1)*sides;I.push(0,i+1,i,n,n+i,n+i+1);}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(V,3));geo.setAttribute('color',new T.Float32BufferAttribute(CI,3));geo.setIndex(I);geo.computeVertexNormals();
  const m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});m.userData.own=true;const mesh=new T.Mesh(geo,m);
  mesh.name=n;mesh.userData.figPart=true;mesh.castShadow=false;owner.add(mesh);return mesh;
 }
 function sewnStrap(K,parent,n,col,dark,path,w=.018,depth=.008){
   const T=K.T,V=[],C=[],I=[],c=new T.Color(),curve=new T.CatmullRomCurve3(path.map(q=>K.V(...q))), count=22;
   for(let i=0;i<=count;i++){
    const t=i/count,pt=curve.getPointAt(t),tangent=curve.getTangentAt(t),axis=K.V(-tangent.y,tangent.x,0);
    if(axis.lengthSq()<.01)axis.set(1,0,0);axis.normalize();
    for(let side=0;side<4;side++){const a=(side===0||side===3?-1:1)*w*(.84+.16*Math.sin(Math.PI*t)),z=side>1?-depth:depth;
      const r=c.setHex(side<2?col:dark).multiplyScalar(.85+.16*t+.08*(side===1));
      const pp=pt.clone().addScaledVector(axis,a);V.push(pp.x,pp.y,pp.z+z);C.push(r.r,r.g,r.b);
      if(i<count){const k=i*4+side,l=i*4+(side+1)%4;I.push(k,k+4,l,l,k+4,l+4);}
    }
   }
   I.push(0,1,2,0,2,3,count*4,count*4+2,count*4+1,count*4,count*4+3,count*4+2);
   const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute(V,3));h.setAttribute('color',new T.Float32BufferAttribute(C,3));h.setIndex(I);
   const mt=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});mt.userData.own=true;const mesh=new T.Mesh(h,mt);mesh.name=n;mesh.userData.figPart=true;mesh.castShadow=false;parent.add(mesh);return mesh;
 }
 function shinobiSandal(K,foot,skin,cloth,sole,t=1){
   const z=.083*t;
   wearPill(K,foot,'outsole',sole,sole,[[-.047,.050*t,.109*t,z],[-.041,.066*t,.121*t,z],[-.028,.069*t,.125*t,z],[-.023,.065*t,.116*t,z]]);
   // Forefoot/instep opening: a molded connected toe bed and a thick separate strap, not five toe spheres.
   wearPill(K,foot,'exposed-forefoot',skin,skin,[[-.028,.059*t,.050*t,.156*t],[-.019,.062*t,.056*t,.151*t],[-.012,.057*t,.055*t,.157*t],[-.004,.049*t,.047*t,.159*t]]);
   const n=wearPill(K,foot,'instep-leather',cloth,sole,[[-.030,.063*t,.055*t,.083*t],[-.015,.058*t,.068*t,.077*t],[.017,.054*t,.063*t,.057*t],[.030,.045*t,.055*t,.040*t]]);
   for(const sd of [-1,1])sewnStrap(K,foot,'ankle-sandal-strap',cloth,sole,[[sd*.042,.076,.003],[sd*.055,.045,.043],[sd*.050,-.008,.088],[sd*.044,-.022,.109]],.010*t,.006);
   return n;
 }
 
function rosterFace(K,b,c){
 const rows=c.rows||[[-.008,.015,.02,-.002],[.014,.060,.064,.012],[.045,.097,.101,.011],[.075,.116,.123,.009],[.113,.129,.128,.005],[.159,.135,.132,.003],[.207,.136,.124,-.002],[.244,.126,.114,-.008],[.28,.108,.099,-.015],[.319,.062,.061,-.018],[.331,.009,.009,-.013]];
 const head=b.head,fac=rosterLoft(K,head,rows,c.skin,48);
 const bell=(u,w)=>Math.exp(-(u*u)/(w*w)),my0=c.my||.070,ny0=c.ny||.108,eyes=c.ey||.166,mid=rows.at(-1)[0]*.5;
 const strong=0.9;
 const model=(x,y,z)=>{const m=Math.max(0,z)/(.075+Math.max(0,z));
  return z+m**2*strong*(.053*bell(x,.022)*bell(y-ny0,.021)+.032*bell(x,.018)*bell(y-ny0-.045,.038)+.017*bell(Math.abs(x)-.084,.037)*bell(y-eyes+.033,.059)
   -.019*bell(Math.abs(x)-.059,.037)*bell(y-eyes,.023)+.017*bell(Math.abs(x)-.051,.063)*bell(y-eyes-.034,.021)
   +.016*bell(x,.074)*bell(y-my0+.043,.023)+.010*bell(x,.049)*bell(y-my0,.011));};
 const pos=fac.geometry.attributes.position;
 for(let i=0;i<pos.count;i++)pos.setZ(i,model(pos.getX(i),pos.getY(i),pos.getZ(i)));
 pos.needsUpdate=true;fac.geometry.computeVertexNormals();
  artShades(K,fac,(x,y,z,nx,ny,nz)=>{
   const underEye=bell(Math.abs(x)-.065,.053)*bell(y-eyes+.018,.035), below=bell(y-.047,.045),sides=Math.min(1,Math.abs(x)/.152);
   const edge=below*.20+underEye*.12+sides*.13+.13*Math.max(0,-nz)-.075*Math.max(0,ny)+.027*nx;
   return [c.skin,Math.max(.61,1.07-edge)];
  });
 const h=head.position.y;b.neck=rosterLoft(K,b.body,[[h-.165,.069,.057,-.022],[h-.112,.058,.051,-.017],[h-.056,.054,.053,-.012],[h+.018,.066,.058,-.008]],c.skin,18);
 const surf=(x,y)=>{let i=0;while(i<rows.length-2&&y>rows[i+1][0])i++;const a=rows[i],b=rows[i+1],t=Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0]))),k=i=>a[i]+(b[i]-a[i])*t;return model(x,y,k(3)+k(2)*Math.sqrt(Math.max(.015,1-(x/k(1))**2)));};
 const patch=(points,color,pad=.003,track=true)=>{
  const T=K.T,g=new T.BufferGeometry(),p=[],ind=[],ring=[];
  for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.015));for(let j=0;j<n;j++)ring.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n]);}
  const cx=points.reduce((v,p)=>v+p[0],0)/points.length,cy=points.reduce((v,p)=>v+p[1],0)/points.length;
  const z=(x,y)=>track?surf(x,y)+pad:pad;
  p.push(cx,cy,z(cx,cy));const n=ring.length;ring.forEach(([x,y],i)=>{p.push(x,y,z(x,y));ind.push(0,i+1,((i+1)%n)+1);});
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ind);g.computeVertexNormals();
  const m=new T.MeshBasicMaterial({color,side:T.DoubleSide});m.userData.own=true;const o=new T.Mesh(g,m);o.userData.figPart=true;head.add(o);return o;
 };
 const oval=(x,y,rx,ry,color,pad)=>patch(Array.from({length:12},(_,i)=>[x+rx*Math.cos(i*Math.PI/6),y+ry*Math.sin(i*Math.PI/6)]),color,pad);
 const ink=c.ink||0x392526,ey=c.ey||.166,eyw=c.eyw||.036,eyh=c.eyh||.022;
 for(const sd of [-1,1]){
  const x=sd*.056, e=(u,v)=>[x+sd*u,ey+v],eyeb=[e(-eyw,-.002),e(-eyw*.43,eyh*.72),e(eyw*.37,eyh),e(eyw,eyh*.25),e(eyw*.50,-eyh*.60),e(-eyw*.44,-eyh*.57)];
  if(c.mark)oval(x,ey+.005,.047,.033,c.mark,.002);
  patch(eyeb,c.edge||0x673e38,.005);patch(eyeb.map(([a,b])=>[x+(a-x)*.85,ey+(b-ey)*.80]),c.white||0xe4d7cc,.008);
  if(c.rings){oval(x,ey,.022,.019,0x6f5596,.010);oval(x,ey,.017,.014,c.eye,.012);oval(x,ey,.011,.009,0x715695,.013);}
  else oval(x,ey,c.round?.017:.014,c.round?.020:.017,c.eye||0x4c7db6,.011);
  oval(x,ey,c.bar?.014:.007,c.bar?.005:.010,ink,.013);
  if(c.round)oval(x-.003,ey+.007,.006,.006,0xf2dfc9,.014);
  const by=ey+.021,y=ey+.033+(c.browRise??.006);
  patch([[x-sd*.035,by],[x+sd*.04,y],[x+sd*.037,y+.009],[x-sd*.036,by+.006]],c.brow||ink,.006);
 }
 const ny=c.ny||.108;
 for(const q of [-1,1])patch([[q*.014,ny-.010],[q*.027,ny-.007],[q*.024,ny-.015],[q*.014,ny-.016]],0xae7868,.004);
 const my=c.my||.070,mw=c.mw||.040;
 if(c.smile){
  patch([[-mw,my+.012],[-mw*.42,my+.005],[mw*.45,my+.008],[mw,my+.018],[mw*.68,my-.007],[mw*.15,my-.018],[-mw*.57,my-.015]],ink,c.lipPad||.006);
  patch([[-mw*.79,my+.007],[-mw*.36,my+.002],[mw*.40,my+.005],[mw*.79,my+.013],[mw*.51,my+.001],[mw*.10,my-.007],[-mw*.50,my-.007]],0xffefe1,(c.lipPad||.006)+.003);
 }else patch([[-mw,my-.005],[-mw*.50,my+.003],[mw*.38,my+.006],[mw,my+.001],[mw*.43,my-.004],[-mw*.39,my-.006]],c.lip||ink,c.lipPad||.006);
 b.rosterMouth=K.V(0,my,surf(0,my)+(c.lipPad||.006)+.005);
 // The deployed Cero resolver recognizes the legacy lip shape and its lookup coordinates.
 // Keep that lookup metadata on a non-rendering anchor, but resolve at the fitted lip.
 const lipAnchor=new K.T.Object3D();lipAnchor.name='naruto-cero-mouth-anchor';
 lipAnchor.geometry=new K.T.BoxGeometry(.06,.02,.02);lipAnchor.position.set(0,.07,.135);
 lipAnchor.matrixAutoUpdate=false;lipAnchor.matrix.makeTranslation(b.rosterMouth.x,b.rosterMouth.y,b.rosterMouth.z-.012);
 lipAnchor.matrixWorldNeedsUpdate=true;head.add(lipAnchor);
 return {patch,oval,head,surf};
}
function rosterMatte(K,root,mapping){
 const T=K.T,tints=new Map();
 root.traverse(o=>{
  if(!o.isMesh||!o.material||Array.isArray(o.material)||o.material.userData?.own)return;
  const m=o.material,c=m.color?.getHex();if(!(c in mapping))return;
  if(!tints.has(c)){const n=new T.MeshBasicMaterial({color:mapping[c],transparent:m.transparent,opacity:m.opacity,depthWrite:m.depthWrite,side:m.side});n.userData.own=true;tints.set(c,n);}
  // each figure should own the new meshes' materials even when spawn and teardown overlap
  o.material=tints.get(c).clone();o.receiveShadow=false;
 });
 tints.forEach(m=>m.dispose());
}

// ---------- Naruto and his forms ----------
const NHAIR=[[-.12,.33,.05,-.7,.6,.6,.2,.06],[0,.36,.1,0,.6,.9,.2,.06],[.12,.33,.05,.7,.6,.6,.2,.06],[-.13,.36,-.08,-.8,.8,-.2,.22,.065],[0,.4,-.05,0,1,-.3,.24,.07],[.13,.36,-.08,.8,.8,-.2,.22,.065],
 [-.08,.3,-.13,-.4,.4,-1,.22,.06],[.08,.3,-.13,.4,.4,-1,.22,.06],[-.15,.26,.0,-1,.2,.1,.17,.055],[.15,.26,.0,1,.2,.1,.17,.055],[-.06,.39,.05,-.3,1,.4,.2,.06],[.06,.39,.05,.3,1,.4,.2,.06]];

// A sewn Y-shaped shell: one indexed fabric surface from the torso into both sleeves.
// Existing shoulder/elbow pose sockets drive the fabric; all attachment and hit anchors are unchanged.
function narutoJacket(K,b,suit,dark){
 const T=K.T,N=48,Y=[-.078,-.040,-.008,.033,.065,.091,.119,.149,.181,.220,.258,.292,.328,.363,.398,.433,.457,.481,.505,.529,.553,.577,.597,.618,.637,.648],
 cuts=[{a:9,b:15,j0:15,j1:21,sg:1,key:'R'},{a:33,b:39,j0:15,j1:21,sg:-1,key:'L'}],
 body=[
 [-.080,.104,.073,-.015],[-.040,.145,.096,-.010],[.025,.157,.104,-.010],
 [.105,.158,.111,-.008],[.174,.159,.116,-.007],[.251,.154,.114,-.004],[.318,.157,.119,-.007],
 [.392,.169,.126,-.010],[.447,.187,.124,-.013],[.500,.212,.123,-.014],[.551,.224,.121,-.017],
 [.576,.203,.111,-.016],[.599,.162,.103,-.013],[.624,.120,.089,-.012],[.649,.094,.080,-.010]
 ],verts=[],indices=[],rgb=[],drives=[],inks={orange:new T.Color(suit),navy:new T.Color(dark)},ink=new T.Color();
 function linear(y){let i=0;while(i<body.length-2&&body[i+1][0]<y)i++;const a=body[i],bb=body[i+1],t=Math.max(0,Math.min(1,(y-a[0])/(bb[0]-a[0])));return [a[1]+(bb[1]-a[1])*t,a[2]+(bb[2]-a[2])*t,a[3]+(bb[3]-a[3])*t]}
 function trunk(y,a){
  const [r,d,z]=linear(y),s=Math.sin(a),c=Math.cos(a),front=Math.max(0,c);const fit=Math.sin(Math.PI*Math.max(0,Math.min(1,(y+.075)/.711)));
  const diag=Math.exp(-((y-(.155+.091*Math.abs(s)))**2)/.007);
  const fold=(.009*Math.cos(y*48+s*2.5)*diag+.006*Math.sin(s*9.5+y*11)*Math.exp(-((y-.306)**2)/.027))*front*fit;
  return K.V((r+.005*Math.cos(a*3+y*12)*fit)*s,y,z+d*c+fold);
 }
 function push(pt,c,mix,drv){const i=verts.length/3;verts.push(pt.x,pt.y,pt.z);ink.copy(inks.orange).lerp(inks.navy,mix).multiplyScalar(c);rgb.push(ink.r,ink.g,ink.b);if(drv)drives.push([i,drv]);return i;}
 for(let j=0;j<Y.length;j++){const y=Y[j];for(let i=0;i<N;i++){
  const a=i/N*Math.PI*2,p=trunk(y,a),f=Math.cos(a),side=Math.sin(a);
  const cutoff=.432-.014*Math.abs(side),yoke=Math.max(0,Math.min(1,(y-cutoff+.009)/.020)),seam=y>.067&&f>.80?.80*Math.max(0,Math.min(1,(.034-Math.abs(p.x))/.029)):0,nav=Math.max(yoke,seam);
  const l=.79+.19*Math.max(0,f)+.10*Math.max(0,-side)-.09*Math.max(0,side)+.066*Math.cos(y*35+side*3)*Math.exp(-((y-.224)**2)/.042);
  push(p,l,nav,null);
 }}
 for(let j=0;j<Y.length-1;j++)for(let i=0;i<N;i++){
  if(cuts.some(h=>j>=h.j0&&j<h.j1&&i>=h.a&&i<h.b))continue;
  const u=j*N+i,v=j*N+(i+1)%N;indices.push(u,v,v+N,u,v+N,u+N);
 }
 for(const h of cuts){
  const boundary=[];for(let i=h.a;i<=h.b;i++)boundary.push([h.j1,i]);
  for(let j=h.j1-1;j>=h.j0;j--)boundary.push([j,h.b]);
  for(let i=h.b-1;i>=h.a;i--)boundary.push([h.j0,i]);
  for(let j=h.j0+1;j<h.j1;j++)boundary.push([j,h.a]);
  const arm=b['a'+h.key],fore=b['a'+h.key+'f'],el=-fore.position.y,L=fore.userData.len||.36, previous=boundary.map(([j,i])=>j*N+i),rings=[
   {y:-el*.08,r:.085,z:.093,t:.35,w:0},{y:-el*.26,r:.084,z:.094,t:.63,w:0},{y:-el*.48,r:.086,z:.085,t:.88,w:0},
   {y:-el*.65,r:.084,z:.080,t:1,w:.08},{y:-el*.82,r:.075,z:.077,t:1,w:.19},
   {y:-el*.96,r:.069,z:.071,t:1,w:.40},{y:-el-.028,r:.070,z:.073,t:1,w:.67},
   {y:-el-.062,r:.075,z:.081,t:1,w:.87},{y:-el-L*.29,r:.075,z:.080,t:1,w:1},
   {y:-el-L*.43,r:.070,z:.071,t:1,w:1},{y:-el-L*.59,r:.060,z:.069,t:1,w:1},
   {y:-el-L*.70,r:.053,z:.064,t:1,w:1},{y:-el-L*.765,r:.052,z:.058,t:1,w:1}
  ];
  let prev=previous;
  for(let j=0;j<rings.length;j++){
   const q=rings[j],cur=[];
   for(const [row,col] of boundary){
    const seed=trunk(Y[row],col/N*Math.PI*2),u=2*(row-h.j0)/(h.j1-h.j0)-1,v=-h.sg*(2*(col-h.a)/(h.b-h.a)-1),len=Math.hypot(u,v)||1,
          x=h.sg*u/len,z=v/len,fold=1+.049*Math.sin(q.y*43+x*2.1)*Math.exp(-((q.y+el)**2)/.014);
    const A=K.V(q.r*x*fold,q.y,q.z*z*fold+.006),E=A.clone().add(K.V(0,el,0));
    cur.push(push(seed,.78+.23*Math.max(0,z)+.09*Math.max(0,-h.sg*x)-.082*Math.max(0,h.sg*x)+.028*Math.cos(q.y*28+x*1.4),1,{seed,arm,fore,A,E,w:q.w,t:q.t}));
   }
   for(let i=0;i<cur.length;i++){const n=(i+1)%cur.length;indices.push(prev[i],prev[n],cur[n],prev[i],cur[n],cur[i]);}
   prev=cur;
  }
 }
 const G=new T.BufferGeometry(),P=new T.Float32BufferAttribute(verts,3);
 P.setUsage(T.DynamicDrawUsage);
 G.setAttribute('position',P);G.setAttribute('color',new T.Float32BufferAttribute(rgb,3));G.setIndex(indices);G.computeVertexNormals();
 const M=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});M.userData.own=true;
 const mesh=new T.Mesh(G,M);mesh.name='naruto-one-sewn-shell';mesh.castShadow=true;mesh.receiveShadow=false;mesh.frustumCulled=false;mesh.userData.figPart=true;mesh.userData.rigSkin=true;b.body.add(mesh);
 const vA=K.V(),vB=K.V(),inv=new T.Matrix4(),ma=new Map(), old=mesh.updateMatrixWorld;
 // Sample the four socket transforms once per draw and use the same positions at the armpit edges.
 mesh.updateMatrixWorld=function(force){
   inv.copy(b.body.matrixWorld).invert();
   for(const g of [b.aL,b.aR,b.aLf,b.aRf]){g.updateWorldMatrix(true,false);if(!ma.has(g))ma.set(g,new T.Matrix4());ma.get(g).multiplyMatrices(inv,g.matrixWorld);}
   for(const [i,q] of drives){vA.copy(q.A).applyMatrix4(ma.get(q.arm));vB.copy(q.E).applyMatrix4(ma.get(q.fore));
     vA.lerp(vB,q.w).lerp(q.seed,1-q.t);P.setXYZ(i,vA.x,vA.y,vA.z);}
   P.needsUpdate=true;return old.call(this,force);
 };
 const zip=[],zipInd=[],zipRGB=[];
 for(let j=0;j<=36;j++){
  const y=.077+j/36*.55,pt=trunk(y,0),v=.198+.030*Math.sin(j/36*Math.PI);
  for(const k of [-2,-1,1,2]){zip.push(k*.0069,y,pt.z+.006);const l=Math.abs(k)===2?.062:v;zipRGB.push(l,l*.90,l*.87);}
  if(j<36)for(let k=0;k<3;k++){const i=j*4+k;zipInd.push(i,i+1,i+5,i,i+5,i+4);}
 }
 const zg=new T.BufferGeometry();zg.setAttribute('position',new T.Float32BufferAttribute(zip,3));zg.setAttribute('color',new T.Float32BufferAttribute(zipRGB,3));zg.setIndex(zipInd);
 const zm=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});zm.userData.own=true;
 const zipMesh=new T.Mesh(zg,zm);zipMesh.name='sewn zipper tape and teeth';zipMesh.userData.figPart=true;b.body.add(zipMesh);
 const at=trunk(.566,0),pull=wearPill(K,b.body,'zipper slider',0x948375,0x695b55,[[.546,.008,.005,at.z+.011],[.554,.013,.008,at.z+.013],[.582,.011,.007,at.z+.013],[.587,.007,.005,at.z+.010]]);
 return {mesh,surface:trunk};
}


// Distance-based stance for Naruto's own rig. A foot's ground point is fixed during stance;
// knee flexion happens on recovery, and the rear leg extends before toe-off.
function narutoFoot(f,b,key,z,lift,profilePitch,weight,relative=false,clearance=.004){
 const hip=b['l'+key],knee=b['l'+key+'k'],ankle=b['l'+key+'ft'];if(!hip||!knee||!ankle)return;
 const A=-knee.position.y,B=-ankle.position.y;if(A<.08||B<.08)return;
 const support=ankle.userData.narutoSupport||(ankle.userData.narutoSupport=(()=>{
   const points=[];ankle.traverse(n=>{if(!n.isMesh||!n.visible||!n.geometry)return;const p=n.geometry.attributes.position;if(!p)return;
     n.updateMatrix();const M=n.matrix.elements;
     for(let j=0;j<p.count;j++){
      const x=p.getX(j),y=p.getY(j),z=p.getZ(j);points.push([M[1]*x+M[5]*y+M[9]*z+M[13],M[2]*x+M[6]*y+M[10]*z+M[14]]);
     }
   });return points;
 })());
 const sy=Math.abs(f.o.scale.y||1),sz=Math.abs(f.o.scale.z||1);
 const co=Math.cos(profilePitch),sn=Math.sin(profilePitch);let min=-.053*co-.085*Math.max(0,sn);
 for(const [a,b] of support)min=Math.min(min,a*co-b*sn);
 const targetY=-min*sy+clearance+lift+(relative?f.o.position.y:0);
 let D=Math.max(.12,(f.o.position.y-targetY)/sy+hip.position.y),X=-z/sz;
 const max=A+B-.005,len=Math.hypot(X,D);
 if(len>max){const sc=max/len;X*=sc;D*=sc;}
 const q=Math.acos(Math.max(-1,Math.min(1,(D*D+X*X-A*A-B*B)/(2*A*B))));
 const th=Math.atan2(X,D)-Math.atan2(B*Math.sin(q),A+B*Math.cos(q));
 hip.rotation.x+=(th-hip.rotation.x)*weight;knee.rotation.x+=(q-knee.rotation.x)*weight;
 hip.rotation.z*=1-weight*.80;
 ankle.rotation.x+=(-th-q+profilePitch-ankle.rotation.x)*weight;
}
// Final Naruto-specific fallback for held poses outside keyed locomotion. Check actual
// rendered sandals, not costume boxes. This translates only the visual root, never motion.
function narutoSoleFloor(f,b){
 if(!f.o.visible||f.flags.sinkOK||f.flags.gone||f.flags.fin||f.o.rotation.x||f.o.rotation.z||
    f.pos.y>.05||!b.lLft||!b.lRft)return;
 f.o.updateMatrixWorld(true);
 let lo=Infinity;
 for(const a of [b.lLft,b.lRft])a.traverseVisible(m=>{
   const p=m.isMesh&&m.geometry?.attributes.position;
   if(!p||m.material?.visible===false)return;
   const M=m.matrixWorld.elements;
   for(let j=0;j<p.count;j++)lo=Math.min(lo,M[1]*p.getX(j)+M[5]*p.getY(j)+M[9]*p.getZ(j)+M[13]);
 });
 if(lo<.001)f.o.position.y+=.001-lo;
}
function narutoShoes(f,b,t,dt){
 if(!dt||f.flags.gone||f.flags.fin||f.flags.flip||f.won||!f.pos||!b.lLft||!b.lRft)return;
 const s=b.runS||(b.runS={x:f.pos.x,z:f.pos.z,distance:0,w:0,lastTurn:f.o.rotation.y});
 const yaw=f.o.rotation.y,dx=f.pos.x-s.x,dz=f.pos.z-s.z,v=dx*Math.sin(yaw)+dz*Math.cos(yaw),m=Math.hypot(dx,dz);
 s.x=f.pos.x;s.z=f.pos.z;
 const special=b.rasenStride;
 if(special){
   const a=t-special.start;
   if(a>1.92||a<-.01||f.o!==special.o){b.rasenStride=null;return;}
   const total=Math.max(.01,special.distance),gone=Math.max(0,Math.min(total,(f.pos.x-special.x)*special.dx+(f.pos.z-special.z)*special.dz)),remain=total-gone;
   if(a<.688){
     // Both soles stay on the floor as the hips load. Do not estimate foot clearance
     // from a shin or from the undeformed trousers while the knees bend.
     const w=ease(clamp01(a/.10));
     narutoFoot(f,b,special.lead,.105,0,0,w);
     narutoFoot(f,b,special.lead==='L'?'R':'L',-.12,0,0,w);
   }else if(a<=1.22){
     const p=Math.max(0,Math.min(1,gone/total)),w=ease(clamp01((1.22-a)/.04));
     const inFlight=gone>.27&&remain>.29,land=remain<.28&&a>.79,
       rearLocked=gone<.31&&a<=.83,
       rearZ=rearLocked?-.12-gone:-.40+.26*ease(clamp01((p-.25)/.75)),
       leadZ=land?.10+remain:.12+.18*ease(clamp01((p-.11)/.77)),
       rearLift=rearLocked?0:(.065+.095*Math.sin(Math.PI*clamp01((p-.02)/.97)))*(1-ease(clamp01((a-1.04)/.12))),
       leadLift=land?0:.16*Math.sin(Math.PI*.91*clamp01((p-.002)/.998));
     const stretch=Math.max(rearLocked?Math.abs(rearZ):0,land?leadZ:0);
     const reachDown=Math.sqrt(Math.max(.10,(b.legH-.014)**2-stretch*stretch));
     const align=Math.max(0,Math.min(.125,(f.o.position.y+b.lL.position.y-.060)-reachDown))*w;
     b.body.position.y-=align;b.lL.position.y-=align;b.lR.position.y-=align;
     const aL=special.lead==='L'?'L':'R',aR=aL==='L'?'R':'L';
     narutoFoot(f,b,aL,leadZ,leadLift,land?-.012:-.13*ease(clamp01((a-.69)/.04))-.22*p,w,inFlight,inFlight?.015:.004);
     narutoFoot(f,b,aR,rearZ,rearLift,rearLocked?.05*ease(clamp01((a-.69)/.04))+.12*clamp01(gone/.31):.19*(1-ease(clamp01((a-1.04)/.12))),w,inFlight,inFlight?.015:.004);
   }else if(a>=1.22&&a<1.92){
     const h=f.hop,phase=h?clamp01(h.t/h.d):0,launch=ease(clamp01((a-1.22)/.09)),out=ease(clamp01((1.92-a)/.17));
     if(h||a<1.33||special.returned){
       if(h)special.returned=true;
       const flight=h&&phase>.07,shape=Math.sin(phase*Math.PI),front=special.lead,trail=front==='L'?'R':'L';
       const recover=h?phase:special.returned?1:0,extend=ease(clamp01((recover-.78)/.22));
       const frontZ=.12+.07*shape,rearZ=-.26-.10*shape+.18*extend;
       if(!h&&special.returned&&a>=1.57){
         const L=b['l'+front],A=-b['l'+front+'k'].position.y,B=-b['l'+front+'ft'].position.y;
         const z=Math.max(Math.abs(frontZ),Math.abs(rearZ))/(Math.abs(f.o.scale.z)||1);
         const maxDown=Math.sqrt(Math.max(.08,(A+B-.016)**2-z*z));
         const need=Math.max(0,(f.o.position.y-.055)/(Math.abs(f.o.scale.y)||1)+L.position.y-maxDown);
         const lower=Math.min(.11,need)*out;
         b.body.position.y-=lower;b.lL.position.y-=lower;b.lR.position.y-=lower;
       }
       narutoFoot(f,b,front,frontZ,.07*shape,.04,launch*out,flight);
       narutoFoot(f,b,trail,rearZ,.17*shape,.16-.11*extend,launch*out,flight);
       if(!flight&&special.returned&&a>=1.57){
         // Knees absorb the hop. Chest stacks over the hips rather than carrying
         // the forward drive through the landing and idle handoff.
         const q=ease(clamp01((a-1.57)/.045));
         b.body.rotation.x+=(Math.max(-.03,Math.min(.04,b.body.rotation.x))-b.body.rotation.x)*q;
         b.body.rotation.z*=1-q*.85;
       }
     }
   }
   return;
 }
 const authored=f.pose&&(f.pose.lL!=null||f.pose.lR!=null||f.pose.lLk!=null||f.pose.lRk!=null||f.pose.crouch!=null);
 const instantaneous=m/Math.max(.011,dt),free=!authored&&!f.hop&&f.pos.y<.025&&!(f.flags.hold>t)&&!(f.busy>t)&&m<.35;
 if(!free){s.w=0;s.distance=0;s.quiet=.20;s.lastSpeed=0;return;}
 const stepped=m>.004&&Math.abs(v)>.49*m;
 if(stepped){s.quiet=0;s.lastSpeed=Math.min(5.2,instantaneous*(s.lastSpeed?.70:.85)+(s.lastSpeed||0)*.30);s.sign=v>=0?1:-1;}
 else s.quiet=(s.quiet||0)+dt;
 // At 2x the stage often uses two physics ticks per displayed frame. Keep the last
 // planted pose through a zero-motion substep; stop only if movement actually stops.
 const moving=stepped||((s.quiet||0)<.071&&s.lastSpeed>.35),speed=moving?(s.lastSpeed||instantaneous):0;
 s.w+=(moving?Math.min(1,speed/.85)-s.w:-s.w)*Math.min(1,dt*16);
 if(s.w<.004){s.distance=0;return;}
 const stride=.92*clamp01((f.h||1.72)/1.78),d=clamp01(speed/4),stance=.50,sign=s.sign||1;
 if(Math.abs(yaw-s.lastTurn)>1.2&&s.w<.85)s.distance=0;
 s.lastTurn=yaw;if(stepped)s.distance+=Math.max(0,Math.abs(v));
 const phi=(s.distance/stride)%1;
 const compress=(.028+.045*d+.017*Math.cos(4*Math.PI*phi))*s.w;
 b.body.position.y-=compress;b.lL.position.y-=compress;b.lR.position.y-=compress;
 for(const [k,off] of [['L',0],['R',.5]]){
  const u=(phi+off)%1,during=u<stance,span=stride*stance,start=span*.55,end=start-span;
  const swing=clamp01((u-stance)/(1-stance)),amount=during?start-u*stride:end+span*ease(swing);
  const lift=during?0:(.10+.13*d)*Math.sin(Math.PI*swing)**1.35;
  const toe=during?-.035+.180*ease(clamp01((u/stance-.79)/.21)):.145*(1-swing)-.07*swing;
  narutoFoot(f,b,k,amount*sign,lift,toe*sign,s.w,false);
  if(s.debug)s.debug[k]={phase:u,stance:during,amount:amount*sign,lift};
 }
 if(b.body)b.body.rotation.x+=(.105+.22*d-b.body.rotation.x)*s.w*.79;
}

function naruBuild(K,o={}){const suit=o.suit||0xe77b29,dark=o.dark||0x262936,hair=o.hair||0xe9b93e,skin=o.skin||0xefbf94,base=o.suit==null;
 const {g,b}=shinobi(K,{top:suit,pants:suit,sleeve:dark,cuff:dark,shoe:o.shoe||SAND,skin,hip:.808,legH:.768});
 // The actual Shippuden track jacket uses a black upper yoke, stand collar, cuff and waistband.
 if(!base){const jacket=rosterLoft(K,b.body,[[-.077,.105,.071,-.014],[-.052,.149,.099,-.016],[-.012,.163,.106,-.016],[.029,.158,.102,-.009],[.066,.164,.105,-.005],[.118,.166,.109],[.174,.156,.114],[.235,.151,.120],[.286,.153,.119],[.339,.164,.122],[.389,.172,.124],[.456,.183,.119],[.510,.197,.121,-.007],[.551,.205,.114,-.010],[.594,.155,.097,-.015],[.619,.089,.078,-.014]],suit,48);
 const jp=jacket.geometry.attributes.position;
 for(let i=0;i<jp.count;i++){const x=jp.getX(i),y=jp.getY(i),z=jp.getZ(i),F=Math.max(0,z/.12),p=Math.abs(x),D=.014*Math.sin(y*61+x*15)*Math.exp(-((y-.169)**2)/.020)*(Math.min(1,p/.065))+.009*Math.cos(x*41+y*15)*Math.exp(-((y-.323)**2)/.030);jp.setZ(i,z+F*D);}
 artShades(K,jacket,(x,y,z,nx,ny,nz)=>{
  const p=Math.abs(x),upper=y>.437-.055*Math.min(1,p/.16),band=false,open=z>0&&p<.033&&y>.026;
  const tone=(y>.08&&!upper&&z>0&&p>.036)?Math.sin(y*55+x*14)*.092+.047*Math.cos(x*37+y*15):0;
  return [upper||band||open?dark:suit,.72+.25*Math.max(0,nz)+.16*Math.max(0,ny)-.15*Math.max(0,nx)+tone];
 });
 }else{narutoJacket(K,b,suit,dark);}
 const collar=rosterLoft(K,b.body,[[.567,.095,.080,-.007],[.593,.107,.084,-.008],[.621,.114,.094,-.008],[.648,.108,.092,-.008],[.678,.105,.090,-.010]],dark,44);
 artShades(K,collar,(x,y,z,nx,ny,nz)=>.75+.24*Math.max(0,nz)+.12*Math.max(0,ny)+.11*Math.cos(Math.atan2(x,z)*16));
 if(!base){
 // Alternate chakra suits retain their own fitted zipper treatment.
 const zip=K.T;const za=[],zi=[],zc=[];const path=K.V;
 for(let j=0;j<=28;j++){const y=.065+j*.0183,z=.127-.022*Math.max(0,(y-.53)/.14);for(const sd of [-1,1]){za.push(sd*.0058,y,z);const l=.135+.037*(j/28);zc.push(l,l*.97,l*.91);}
   if(j<28){const n=j*2;zi.push(n,n+1,n+3,n,n+3,n+2);}}
 const geo=new zip.BufferGeometry();geo.setAttribute('position',new zip.Float32BufferAttribute(za,3));geo.setAttribute('color',new zip.Float32BufferAttribute(zc,3));geo.setIndex(zi);
 const zm=new zip.MeshBasicMaterial({vertexColors:true,side:zip.DoubleSide});zm.userData.own=true;const rib=new zip.Mesh(geo,zm);rib.userData.figPart=true;b.body.add(rib);
 const tab=K.box(.023,.037,.012,0x7c7778,.012,.541,.140);tab.rotation.z=.21;tab.castShadow=false;b.body.add(tab);
 }
 const sw=K.cyl(.07,.07,.014,o.swirl||0xa64933,0,.354,-.124,18);sw.rotation.x=Math.PI/2;const swirl=new K.T.Mesh(new K.T.TorusGeometry(.032,.008,5,18,Math.PI*1.72),K.M(suit));swirl.position.set(0,.354,-.135);swirl.rotation.z=-.45;b.body.add(sw,swirl);
 if(!base)for(const a of [b.aL,b.aR]){const sd=a===b.aL?-1:1;rosterLoft(K,b.body,[[.445,.022,.052,-.004,sd*.203],[.489,.049,.073,-.009,sd*.211],[.525,.066,.088,-.013,sd*.209],[.555,.063,.087,-.015,sd*.194],[.586,.046,.071,-.016,sd*.164],[.607,.029,.053,-.018,sd*.132]],dark,24);rosterLoft(K,a,[[-.122,.073,.079],[-.079,.087,.088],[-.036,.092,.093],[.015,.074,.080],[.056,.047,.049]],dark);}
 const face=rosterFace(K,b,{skin,eye:o.eye||EYE,white:o.white||0xeee1d1,brow:0x956931,ink:0x3d2624,bar:o.sage,mark:o.sage?0xdd7521:o.baryon?0x231d27:null,smile:false,eyh:.019,mw:.041,ny:.109,lip:0x694333});
 for(const sd of [-1,1])for(let i=0;i<3;i++){const y=.127-i*.022;face.patch([[sd*.062,y+.004],[sd*.119,y+.012+i*.002],[sd*.120,y+.005+i*.002],[sd*.066,y-.003]],o.whisk||0x5b3b2a,.006);}
 for(const sd of [-1,1])artEar(K,b,sd,skin,0xba7955,.94);
 if(!o.noBand){
  const cloth=rosterLoft(K,b.head,[[.228,.136,.118,-.005],[.237,.148,.125,-.005],[.280,.147,.121,-.008],[.292,.133,.110,-.009]],0x151923,44);
  artShades(K,cloth,(x,y,z,nx,ny,nz)=>.72+.26*Math.max(0,nz)+.12*Math.max(0,-nx));
  const G=K.T, v=[],ix=[],N=18;
  for(let j=0;j<=4;j++)for(let i=0;i<=N;i++){const u=2*i/N-1,t=j/4, x=.102*u*(.94+.06*Math.sin(Math.PI*t)),y=.242+.046*t-.006*u*u, z=.127-.021*u*u;v.push(x,y,z);
   if(j<4&&i<N){const n=j*(N+1)+i;ix.push(n,n+1,n+N+2,n,n+N+2,n+N+1)}}
  const geo=new G.BufferGeometry();geo.setAttribute('position',new G.Float32BufferAttribute(v,3));geo.setIndex(ix);geo.computeVertexNormals();
  const M=new G.MeshBasicMaterial({vertexColors:true,side:G.DoubleSide});M.userData.own=true; const plate=new G.Mesh(geo,M);plate.castShadow=false;
  artShades(K,plate,(x,y)=>[Math.abs(x)>.084?0x88858d:y>.272?0xcdc9c7:0xb5b2b3,.9+.12*(x/.102)]);b.head.add(plate);
  // An engraved Leaf spiral, not a plate suspended like eyewear.
  const q=[],spir=.014;for(let i=0;i<=18;i++){const t=i/18,a=.4+t*4.7,r=spir*(.25+.75*t);q.push([Math.cos(a)*r,.264+Math.sin(a)*r,.131]);}
  q.push([.021,.274,.130]);hairBlade(K,b.head,q,0x393941,.0027,.0024).castShadow=false;
  for(const sd of [-1,1])for(const y of [.252,.274]){const r=K.ball(.0048,0x5a5d68,sd*.079,y,.116,1);r.scale.z=.40;r.castShadow=false;b.head.add(r);}
  for(const sd of [-1,1])hairBlade(K,b.head,[[sd*.061,.252,-.112],[sd*.089,.205,-.143],[sd*.105,.127,-.163],[sd*.128,.071,-.188]],0x252734,.023,.012);
 }
 b.hair=K.group();
 const cap=rosterLoft(K,b.hair,[[.210,.094,.037,-.101],[.256,.146,.087,-.062],[.297,.142,.123,-.026],[.352,.135,.120,-.014],[.389,.057,.070,-.022],[.407,.014,.035,-.025]],hair,36);
 artShades(K,cap,(x,y,z,nx,ny,nz)=>.69+.25*Math.max(0,nz)+.21*Math.max(0,ny)-.12*x);
 const hi=new K.T.Color(hair).lerp(new K.T.Color(0xffdb83),.30).getHex(),lo=new K.T.Color(hair).lerp(new K.T.Color(0xad6f20),.36).getHex();
 const spikes=o.spikes||NHAIR;
 for(let i=0;i<spikes.length;i++){
   const [x,y,z,vx,vy,vz,l,r]=spikes[i],d=K.V(vx,vy,vz).normalize(),C=K.V(x*.85,y-.038,z*.84), tip=C.clone().addScaledVector(d,l*(i>11?.84:.70));
   const M=C.clone().lerp(tip,.49);M.x+=.016*Math.sin(i*2.8);M.z+=.012*Math.sin(i*1.9);M.y-=.012;
   hairBlade(K,b.hair,[C.toArray(),M.toArray(),tip.toArray()],i%5===0?lo:i%3===0?hi:hair,r*.88,r*.64);
 }
 for(const sd of [-1,1])for(let i=0;i<3;i++){const x=sd*(.069+i*.022);hairBlade(K,b.hair,[[x,.336+i*.012,.083],[x+sd*.025,.304-i*.005,.107],[x+sd*.049,.231+i*.019,.114]],i===1?lo:hi,.026,.015);}
 if(o.horns)for(const sd of [-1,1])hairBlade(K,b.hair,[[sd*.10,.35,.00],[sd*.137,.454,-.006],[sd*.18,.580,-.015]],hi,.053,.032);

 // Separate elastic waist hem (not an invented metal belt) and the jacket tape sewn above it.
 const hem=wearPill(K,b.body,'zip-jacket hem',dark,0x20212a,[[.005,.153,.110,-.008],[.014,.171,.117,-.006],[.053,.174,.118,-.006],[.075,.163,.115,-.006],[.080,.154,.110,-.007]]);
 if(!base){const seam=sewnStrap(K,b.body,'zipper tape',base?0x3d3a44:dark,dark,[[0,.092,.128],[0,.216,.134],[0,.382,.131],[0,.511,.129],[0,.605,.105]],.011,.004);
 }
 for(const sd of [-1,1]){
   sewnStrap(K,b.body,'pocket welt',base?0xb96a3c:suit,dark,[[sd*.139,.173,.058],[sd*.116,.207,.085],[sd*.094,.243,.108]],.013,.004);
   const cuff=b[sd<0?'aLf':'aRf'];
   wearPill(K,cuff,'knit sleeve cuff',dark,0x24232b,[[-.290,.043,.048,.002],[-.271,.052,.055,.001],[-.229,.054,.056,0],[-.216,.050,.052,-.002]]).userData.rigKeep=true;
 }
 if(!o.noGear&&base){
  // The thigh wraps ride the thigh joint. The shaped pouch has its own closing flap over the straps.
  const thigh=b.lR;
  wearPill(K,thigh,'thigh-wrap-upper',0xbd9d7d,0xa78c73,[[-.167,.086,.088,-.004],[-.157,.103,.101,.007],[-.124,.104,.102,.006],[-.116,.093,.092,.004]]).userData.rigKeep=true;
  wearPill(K,thigh,'thigh-wrap-lower',0xbea382,0xae9377,[[-.268,.083,.093,.006],[-.257,.098,.106,.008],[-.227,.101,.105,.007],[-.218,.089,.093,.005]]).userData.rigKeep=true;
  const pocket=K.group();pocket.position.set(.094,-.191,.011);pocket.rotation.y=.68;thigh.add(pocket);
  wearPill(K,pocket,'tool-holster body',0x2b2831,0x1d1b22,[[-.102,.039,.025,.002],[-.088,.051,.038,.006],[.019,.050,.042,.008],[.060,.048,.039,.010],[.066,.037,.032,.012]]);
  wearPill(K,pocket,'tool-holster overlap',0x48404a,0x352e38,[[.011,.040,.030,.045],[.019,.050,.032,.043],[.047,.049,.027,.041],[.063,.042,.023,.037]]);
  sewnStrap(K,pocket,'holster clasp',0x776961,0x37323c,[[0,.039,.075],[0,.024,.078],[0,-.005,.070]],.009,.004);
  const back=K.group();back.position.set(.015,.099,-.143);back.rotation.y=Math.PI;b.body.add(back);
  wearPill(K,back,'rear tool-pouch',0xa37147,0x734b38,[[-.066,.052,.021,.009],[-.055,.069,.031,.015],[.036,.073,.036,.016],[.061,.057,.027,.010]]);
  wearPill(K,back,'rear pouch flap',0xb68557,0x956443,[[.008,.050,.011,.047],[.018,.070,.015,.047],[.047,.072,.017,.048],[.062,.059,.012,.043]]);
  sewnStrap(K,back,'rear keeper loop',0x936449,0x694937,[[0,.058,.060],[0,.019,.065],[0,-.027,.058]],.016,.007);
 }
 b.head.add(b.hair);rosterMatte(K,g,{[suit]:suit,[dark]:dark,[hair]:hair,[ORD]:0xb75e28,[0xf4f4f4]:0xe6c6a9,[0x8a8e98]:0x957c69,[0xe8e4da]:0xcab59a});
 b.skinIdle=(f,t,dt)=>{if(f.pose.look==null)b.head.rotation.z=Math.sin(t*2.05)*.024;
  if(f.pose.crouch==null&&f.pose.lean==null)b.body.rotation.z=Math.sin(t*2.05+.7)*.010;narutoShoes(f,b,t,dt);
   narutoSoleFloor(f,b);
 };anatomyRig(K,b,{skin,neckSkin:skin,top:dark,fore:dark,yoke:dark,arm:.077,armB:1,pants:suit,hem:suit,boot:o.shoe||SAND,leg:.091,neck:.056,thighWrap:false,jacket:base,
  armRemove:n=>!n.userData.rigKeep,
  legRemove:n=>!n.userData.rigKeep});
 if(base)for(const side of ['L','R'])shinobiSandal(K,b['l'+side+'ft'],skin,0x2c2a35,0x282430,.89);
 g.userData.b=b;return {g,b}}
F.naruto={height:1.72,build:K=>naruBuild(K).g};
// Sage Mode: the red cloak with black flames at the hem, orange pigment round toad eyes
F.naruto_sage={height:1.72,build:K=>{const {g,b}=naruBuild(K,{eye:0xe9be32,white:0xeed05d,sage:true});
 // Shippuden Sage cloak: a curved open front, crimson lining, dark hem tongues.
 const T=K.T,V=[],CI=[],I=[],mid=new T.Color();const N=44,H=36;
 for(let j=0;j<=H;j++){const a=j/H,y=-.15+a*.73,rad=.219+.020*Math.sin(a*Math.PI),d=.154+.035*Math.sin(a*Math.PI);
  for(let i=0;i<=N;i++){const u=i/N,c=.88+(2*Math.PI-1.76)*u,flame=.075+.081*Math.abs(Math.sin(u*33.5))**4;
    const px=(rad+.009*Math.sin(c*5+y*5))*Math.sin(c),pz=-.021+d*Math.cos(c);
    const col=mid.setHex(a<flame?0x25202a:i<2||i>N-2?0x8b2a32:0xb53942).multiplyScalar(.77+.27*Math.max(0,Math.cos(c+.3))+.10*Math.sin(c*3+y*2));
    V.push(px,y,pz);CI.push(col.r,col.g,col.b);if(j<H&&i<N){const n=j*(N+1)+i;I.push(n,n+1,n+N+2,n,n+N+2,n+N+1);}
  }}
 const coatG=new T.BufferGeometry();coatG.setAttribute('position',new T.Float32BufferAttribute(V,3));coatG.setAttribute('color',new T.Float32BufferAttribute(CI,3));coatG.setIndex(I);coatG.computeVertexNormals();
 const m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});m.userData.own=true;
 const coat=new T.Mesh(coatG,m);coat.castShadow=true;b.body.add(coat);
 for(const a of [b.aL,b.aR]){const sleeve=rosterLoft(K,a,[[-.220,.085,.091],[-.197,.102,.100],[-.116,.093,.098],[-.055,.097,.104],[.030,.086,.090],[.054,.053,.065]],0xb53942,28);artShades(K,sleeve,(x,y,z,nx,ny,nz)=>.78+.26*Math.max(0,nz)+.12*Math.max(0,ny));}
 return g}};
// Nine-Tails Chakra Mode: everything in flickering gold with the black seal markings; an outer flame of chakra
F.naruto_kcm={height:1.74,idle:(f,t)=>{const a=f.b.cloak;if(a)a.userData.flick(t)},build:K=>{const {g,b}=naruBuild(K,{suit:GOLD,dark:GOLDD,hair:0xffe070,skin:0xffd860,eye:0xf08a1a,whisk:BLK,swirl:BLK,noBand:true,horns:true,shoe:GOLDD});
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2,m=K.box(.05,.05,.02,BLK,Math.cos(a)*.13,.6+Math.sin(a)*.02,.0);m.position.z=Math.sin(a)*.12+(Math.sin(a)>0?.005:-.005);m.position.y=.6;b.body.add(m)}
 {const r=K.cyl(.08,.08,.02,BLK,0,.3,.122,10);r.rotation.x=Math.PI/2;b.body.add(r);const c=K.cyl(.045,.045,.02,GOLD,0,.3,.13,8);c.rotation.x=Math.PI/2;b.body.add(c)}
 for(const k of ['lLk','lRk'])b[k].add(K.box(.02,.3,.17,BLK,0,-.2,0));for(const k of ['aLf','aRf'])b[k].add(K.box(.135,.03,.145,BLK,0,-.08,0));
 b.cloak=flameBody(K,.5,2.1,[0xf0a020,0xffcc40,0xfff0a0]);b.cloak.children.forEach(m=>{m.material.opacity*=.32;m.material.depthWrite=false});b.cloak.position.y=-.1;g.add(b.cloak);return g}};
// Baryon Mode: darker orange-red clothes, fox-ear tufts, black pigment and red eyes, cloak with chakra tails
F.naruto_baryon={height:1.74,idle:(f,t)=>{const T=f.b.tails;if(T)T.forEach((x,i)=>{x.rotation.x=-1.0+Math.sin(t*3+i)*.18;x.rotation.z=x.userData.z+Math.sin(t*2.3+i*1.7)*.15})},build:K=>{
 const {g,b}=naruBuild(K,{suit:0xb8401e,dark:0x5a1a10,eye:0xd8201a,baryon:true,swirl:BLK,noBand:true,spikes:NHAIR.concat([[-.13,.38,0,-.4,1,0,.3,.08],[.13,.38,0,.4,1,0,.3,.08]])});
 b.body.add(K.box(.44,.7,.05,0xa8361a,0,.25,-.16));{const sw=K.cyl(.09,.09,.02,BLK,0,.4,-.19,10);sw.rotation.x=Math.PI/2;b.body.add(sw)}
 b.tails=[];for(let i=0;i<4;i++){const t=K.group();t.position.set(-.15+i*.1,.1,-.18);t.userData.z=(i-1.5)*.35;rosterLoft(K,t,[[0,.055,.045],[.16,.091,.069,-.01],[.30,.103,.071,-.05],[.51,.073,.052,-.112],[.72,.051,.04,-.177],[.886,.006,.006,-.247]],0xd8501a,14);rosterLoft(K,t,[[.15,.028,.025,-.080],[.35,.034,.022,-.119],[.55,.022,.017,-.167],[.76,.006,.006,-.210]],0x37212a,12);b.body.add(t);b.tails.push(t)}return g}};
// Naruko (Sexy Jutsu): a blonde girl with long pigtails, wrapped up to the shoulders in clouds of smoke
F.naruko={height:1.66,build:K=>{const {g,b}=shinobi(K,{top:SKIN,pants:SKIN,sleeve:SKIN,cuff:SKIN,shoe:SKIN});b.body.add(K.box(.3,.5,.2,SKIN,0,.3,0));faceOn(K,b,{brow:0xc89a28,eye:EYE,mouth:0xd85a6a});
 for(const s of [-1,1])for(let i=0;i<3;i++)b.head.add(K.box(.06,.01,.012,0x8a5a3a,s*.085,.13-i*.025,.136));
 b.hair=K.group(K.box(.31,.12,.29,BLOND,0,.33,-.01),K.box(.31,.22,.06,BLOND,0,.22,-.14));for(const s of [-1,1]){const p=K.box(.1,.7,.1,BLOND,s*.2,-.05,-.08);p.rotation.z=s*.12;b.hair.add(p,K.box(.06,.05,.06,0xc8282e,s*.17,.3,-.06))}b.head.add(b.hair);
 b.cloud=K.group();for(let i=0;i<14;i++){const c=K.glow(.2+Math.random()*.12,SMOKE,.98);c.position.set((Math.random()-.5)*.55,.15+Math.random()*1.15,(Math.random()-.5)*.4);c.castShadow=false;b.cloud.add(c)}g.add(b.cloud);return g}};

// ---------- friends ----------
// Sakura Haruno (Shippuden): short pink hair, forehead protector as a headband, red sleeveless top, pink skirt over
// dark shorts, black gloves, dark boots
F.sakura={height:1.62,build:K=>{const {g,b}=shinobi(K,{top:0xc8282e,pants:0x2a2a34,sleeve:SKIN,cuff:SKIN,shoe:0x2a2a34});b.body.add(K.box(.32,.48,.2,0xc8282e,0,.32,0),K.box(.36,.2,.24,0xe89ab8,0,.0,0),K.box(.2,.06,.21,0xf4f4f4,0,.55,.0));
 for(const k of ['aLf','aRf'])b[k].add(K.box(.125,.13,.135,BLK,0,-.3,0));faceOn(K,b,{eye:0x3aa060,brow:0xd86a9a,mouth:0xb85a5a});
 b.hair=K.group(K.box(.31,.14,.29,0xf29ac0,0,.32,-.01),K.box(.33,.3,.08,0xf29ac0,0,.17,-.12),K.box(.06,.26,.27,0xf29ac0,-.16,.18,0),K.box(.06,.26,.27,0xf29ac0,.16,.18,0));b.head.add(b.hair);headband(K,b,.3,0xb8323a);return g}};
// Kakashi Hatake: tall and slouched; silver hair spiking up and swept to his left; the forehead protector tilted down
// over his left (Sharingan) eye, one sleepy dark eye showing; a navy mask over his nose and mouth; the green Leaf flak
// vest (high collar, two scroll pockets a side, red swirls on the shoulders) over a navy long-sleeved suit; black
// fingerless gloves with metal back plates; a kunai pouch on his right thigh; white wrappings round the shins
F.kakashi={height:1.8,build:K=>{const N=0x2a3050,V=0x5a6a3a,V2=0x4a5a30,V3=0x3e4c28,HR=0xd8dce0,HR2=0xb8bcc4;const {g,b}=shinobi(K,{top:N,pants:N,sleeve:N,cuff:N,shoe:N,hip:.8,legH:.76,neck:.72});
 // the flak vest: body, high collar, shoulder pads, zip, scroll pockets, red swirl patches on the shoulders
 b.body.add(K.box(.37,.5,.23,V,0,.32,0),K.box(.3,.11,.255,V,0,.63,-.005),K.box(.1,.1,.012,V2,0,.63,.13),K.box(.035,.42,.012,V3,0,.34,.117));
 for(const sd of [-1,1]){b.body.add(K.box(.12,.07,.25,V,sd*.2,.585,0));for(const y of [.4,.26])b.body.add(K.box(.1,.12,.035,V2,sd*.1,y,.125));b.body.add(K.box(.055,.055,.012,0xb8302a,sd*.13,.52,-.118))}
 {const bt=K.box(.4,.07,.26,V3,0,.08,0);bt.userData.lipOK=1;b.body.add(bt)}
 for(const a of [b.aL,b.aR])a.add(K.box(.155,.08,.165,V,0,-.02,0));b.aL.add(K.box(.012,.05,.05,0xb8302a,-.08,-.08,0));b.aR.add(K.box(.012,.05,.05,0xb8302a,.08,-.08,0));
 // gloves with metal back plates
 for(const f of [b.aLf,b.aRf])f.add(K.box(.122,.13,.132,0x24242c,0,-.33,0),K.box(.08,.07,.012,0xa8b0bc,0,-.33,.07));
 // kunai pouch on his right thigh
 b.lR.add(K.box(.07,.11,.1,0x3a4060,.1,-.2,0),K.box(.072,.025,.102,0x2a3050,.1,-.15,0));
 // head: face, the mask up over the nose (a ridge where the nose is), one visible eye under a grey brow
 b.head.add(K.box(.28,.29,.26,SKIN,0,.15,0),K.box(.3,.15,.28,N,0,.085,0),K.box(.05,.05,.03,0x2a3050,0,.13,.15),K.box(.31,.07,.29,N,0,.0,-.005),
  K.box(.06,.026,.02,0xffffff,-.065,.178,.135),K.box(.03,.024,.022,0x1a1a22,-.06,.176,.138),K.box(.07,.012,.02,HR2,-.065,.21,.135));
 // forehead protector tilted over the left eye, its cloth tails knotted at the back
 {const hb=K.group(K.box(.3,.07,.28,N,0,0,0),K.box(.16,.075,.02,PLATE,.03,0,.148),K.box(.04,.04,.022,0x6a6e78,.03,0,.152));hb.position.set(0,.215,0);hb.rotation.z=.22;b.head.add(hb);
  for(const [x,r] of [[-.05,-.35],[.0,-.1]]){const t=K.box(.045,.2,.022,N,x,.12,-.15);t.rotation.z=r;b.head.add(t)}}
 // hair: a silver mass leaning to his left, eleven spikes fanning up and over to that side
 b.hair=K.group(K.box(.3,.12,.28,HR,0,.32,-.01),K.box(.29,.2,.08,HR,0,.24,-.12));
 for(const h of [[0.1,.36,0,0.9,.8,0,.26,.075],[0.04,.38,-.04,0.6,1,-.2,.32,.085],[-0.04,.38,-.02,0.4,1,0,.3,.08],[-0.11,.36,0,0.15,1,0,.28,.075],[-0.0,.34,.08,0.6,.8,.5,.24,.065],[0.06,.33,-.12,0.4,.6,-1,.24,.065],
  [0.13,.3,-.05,1.0,.4,-.2,.24,.065],[-0.08,.32,-.11,0.1,.6,-1,.22,.06],[0.14,.33,.05,1.0,.5,.4,.2,.055],[-0.13,.3,.05,-0.3,.9,.4,.18,.05],[-0.02,.36,.1,0.3,.7,.8,.2,.055]])b.hair.add(spike(K,HR,h));
 b.head.add(b.hair);return g}};
// Sasuke Uchiha (Shippuden): spiky black hair swept back, an open white shirt, purple rope belt, dark trousers, a
// sword on his back
F.sasuke={height:1.76,build:K=>{const N=0x22263a;const {g,b}=shinobi(K,{top:0xeeeef0,pants:N,sleeve:0xeeeef0,cuff:0xeeeef0,shoe:N,hip:.78});
 b.body.add(K.box(.36,.5,.22,0xeeeef0,0,.32,0),K.box(.1,.34,.02,SKIN,0,.42,.115),K.box(.38,.08,.25,0x6a4ab0,0,.06,0),K.box(.38,.26,.24,N,0,-.06,0));
 {const sw=K.box(.05,.8,.05,0x3a3a5a,.05,.3,-.15);sw.rotation.z=.6;b.body.add(sw)}faceOn(K,b,{eye:0x1a1a1a,brow:0x1a1a22,mouth:0x8a4a3a});
 b.hair=K.group(K.box(.3,.12,.28,0x1a1c2a,0,.32,-.01),K.box(.3,.22,.07,0x1a1c2a,0,.2,-.135),K.box(.05,.22,.12,0x1a1c2a,-.15,.18,.08),K.box(.05,.22,.12,0x1a1c2a,.15,.18,.08));
 for(const h of [[-.08,.33,-.1,-.4,.5,-1,.28,.08],[.08,.33,-.1,.4,.5,-1,.28,.08],[0,.38,-.08,0,.7,-1,.3,.09],[0,.28,-.15,0,.1,-1,.26,.08]])b.hair.add(spike(K,0x1a1c2a,h));b.head.add(b.hair);return g}};
// Hinata Hyuga (Shippuden): long dark indigo hair, pale lavender eyes, lavender-and-cream jacket, navy trousers
F.hinata={height:1.62,build:K=>{const L=0xc8b8e0,N=0x2a2c50;const {g,b}=shinobi(K,{top:L,pants:N,sleeve:L,cuff:0xe8e0f0,shoe:N});
 b.body.add(K.box(.36,.52,.22,L,0,.31,0),K.box(.38,.12,.24,0xe8e0f0,0,.6,0),K.box(.03,.4,.02,0x8a7ab0,0,.34,.115));faceOn(K,b,{eye:0xe8e4f4,brow:0x2a2a50,mouth:0xb86a7a});
 b.hair=K.group(K.box(.31,.12,.29,0x2a2a5a,0,.32,-.01),K.box(.32,.7,.08,0x2a2a5a,0,-.06,-.13),K.box(.06,.3,.1,0x2a2a5a,-.16,.14,.08),K.box(.06,.3,.1,0x2a2a5a,.16,.14,.08),K.box(.26,.06,.04,0x2a2a5a,0,.28,.13));b.head.add(b.hair);
 b.body.add(K.box(.23,.06,.235,N,0,.66,0),K.box(.12,.065,.02,PLATE,0,.66,.122));return g}};
// Minato Namikaze: blond spiky hair with long bangs framing his face, white haori with red flames at the hem, green
// flak vest over navy
F.minato={height:1.8,build:K=>{const N=0x2a3050;const {g,b}=shinobi(K,{top:N,pants:N,sleeve:0xf4f4f4,cuff:N,shoe:N,hip:.8,legH:.76,neck:.72});
 b.body.add(K.box(.37,.5,.23,0x5a6a3a,0,.32,0),K.box(.43,.7,.05,0xf4f4f4,0,.24,-.15),K.box(.1,.7,.28,0xf4f4f4,-.18,.25,0),K.box(.1,.7,.28,0xf4f4f4,.18,.25,0));
 for(let i=0;i<7;i++)b.body.add(K.cone(.04,.14,0xd8301e,-.18+i*.06,-.08,-.18,4));for(const s of [-1,1])for(let i=0;i<3;i++)b.body.add(K.cone(.035,.13,0xd8301e,s*.19,-.08,-.08+i*.08,4));
 faceOn(K,b,{eye:EYE,brow:0xc89a28,mouth:0x8a4a3a});headband(K,b,.27);
 b.hair=K.group(K.box(.3,.1,.28,BLOND,0,.34,-.01),K.box(.3,.22,.06,BLOND,0,.22,-.135),K.box(.05,.26,.06,BLOND,-.15,.08,.1),K.box(.05,.26,.06,BLOND,.15,.08,.1));
 for(const h of NHAIR.slice(0,9))b.hair.add(spike(K,BLOND,h));b.head.add(b.hair);return g}};
// Gamabunta, Chief Toad: a huge red-brown toad with a pale belly, dark markings round his eyes and a scar across the
// left one, a dark blue short coat over his shoulders, a pipe in his mouth and a short sword (dosu) at his side
F.gamabunta={height:4,build:K=>{const g=K.group(),b={};const BR=0xa84a2a,BE=0xe0b080;b.body=K.group();g.add(b.body);
 const blob=(r,sx,sy,sz,c,x,y,z)=>{const m=K.ball(r,c,x,y,z,1);m.scale.set(sx,sy,sz);b.body.add(m);return m};
 blob(1,1.25,.95,1.1,BR,0,1.5,0);blob(.8,1.1,.8,.6,BE,0,1.35,.55);blob(.75,1.25,.7,1,BR,0,2.4,.45);blob(.55,1.4,.35,.9,BE,0,2.05,.95);
 for(const s of [-1,1]){blob(.28,1,1,1,BR,s*.55,2.95,.55);b.body.add(K.box(.22,.2,.05,0xf2e8c0,s*.55,3.0,.82),K.box(.06,.16,.06,BLK,s*.55,3.0,.85),K.box(.36,.06,.05,0x3a1a2a,s*.55,3.18,.8))}
 {const sc=K.box(.08,.6,.06,0x5a2a1a,.55,3.0,.88);sc.rotation.z=.5;b.body.add(sc)}b.body.add(K.box(1.6,.06,.05,0x3a1a1a,0,2.08,1.32));
 b.body.add(K.box(2.2,1.15,.12,0x2a3a6a,0,2.15,-.8),K.box(2.22,.12,.14,0x1a2448,0,1.62,-.8));
 for(const s of [-1,1]){const d=K.group(K.box(.16,1.05,.62,0x2a3a6a,0,0,0),K.box(.18,.1,.64,0x1a2448,0,-.5,0),K.box(.17,.5,.12,0xd8c890,0,.15,0));d.position.set(s*1.12,2.15,-.42);d.rotation.y=s*.5;d.rotation.z=-s*.12;b.body.add(d)}
 {const p=K.group(K.cyl(.04,.04,.9,0x5a3a1a,0,0,0,6),K.cyl(.1,.08,.18,0x3a2a1a,0,.42,0,6));p.position.set(.45,2.12,1.45);p.rotation.set(1.2,0,-.6);b.body.add(p);b.pipe=p}
 for(const s of [-1,1]){const L=K.group();L.position.set(s*1.0,.9,.7);L.add(K.box(.36,1.0,.36,BR,0,-.4,0),K.box(.6,.12,.7,BR,0,-.86,.2));b.body.add(L);b[s<0?'aL':'aR']=L;
  const H=K.group(K.box(.7,.6,1.4,BR,0,0,0),K.box(.7,.14,.9,BR,0,-.45,.6));H.position.set(s*1.15,.5,-.5);b.body.add(H)}
 b.blade=K.group(K.box(.16,.3,.18,0x2a1a10,0,0,0),K.box(.1,1.6,.04,0xd8dce8,0,-.95,0));b.blade.position.set(0,-.9,.3);b.blade.rotation.x=-1.4;b.aR.add(b.blade);
 g.userData.b=b;return g}};
// Fukasaku & Shima, the Two Great Sage Toads: small, Fukasaku grey-green with white brows and a short dark cape, Shima
// lilac-grey with full lips
const smallToad=(K,col,ex)=>{const g=K.group(),b={};b.body=K.group();g.add(b.body);const m=K.ball(.18,col,0,.18,0,1);m.scale.set(1.1,.9,1);b.body.add(m,K.ball(.11,col,0,.36,.06,1));
 for(const s of [-1,1])b.body.add(K.box(.05,.05,.03,0x1a1a1a,s*.06,.4,.16),K.box(.04,.12,.04,col,s*.12,.06,.12));b.body.add(K.box(.3,.22,.03,0x3a3a44,0,.2,-.17));if(ex)ex(K,b);g.userData.b=b;return g};
F.fukasaku={height:.45,build:K=>smallToad(K,0x7a8a6a,(K,b)=>{b.body.add(K.box(.12,.04,.04,0xf4f4f4,-.05,.46,.13),K.box(.12,.04,.04,0xf4f4f4,.05,.46,.13),K.box(.06,.08,.04,0xf4f4f4,0,.27,.17))})};
F.shima={height:.42,build:K=>smallToad(K,0x9a8aa8,(K,b)=>{b.body.add(K.box(.1,.04,.04,0xd86a8a,0,.31,.17),K.box(.08,.03,.03,0x4a3a5a,0,.48,.05))})};

S3.nar={shinobi,faceOn,headband,naruBuild};

// ---------- effect helpers ----------
// a shadow-clone puff: a burst of white smoke balls that swell and thin out
function poof(K,p,s=1,col=SMOKE){for(let i=0;i<9;i++){const c=K.glow(.16*s,col,.95);c.castShadow=false;const v=K.V((Math.random()-.5)*1.6,Math.random()*1.2,(Math.random()-.5)*1.6).multiplyScalar(s);c.position.copy(p).add(K.V(0,.4*s+Math.random()*.6*s,0));
 K.add(c,(e,dt)=>{c.position.addScaledVector(v,dt);v.multiplyScalar(.9);c.scale.setScalar(1+e.t*3.5);c.material.opacity=.95*(1-e.t/.55);return e.t<.55})}}
// the Rasengan: a ball of spinning blue chakra (pale core, translucent shell, three spinning rings of chakra)
function rasen(K,r=.26,col=CHAKRA,core=CHAKRA2){const g=K.group();const sh=K.glow(r,col,.6),c=K.glow(r*.55,core,1);sh.castShadow=c.castShadow=false;g.add(sh,c);const rings=[];
 for(let i=0;i<3;i++){const t=new K.T.Mesh(new K.T.TorusGeometry(r*.9,r*.09,4,16),K.BM(i?col:0xffffff,.85));t.rotation.set(i*1.1,i*.7,0);g.add(t);rings.push(t)}
 g.userData.spin=(t)=>{rings.forEach((x,i)=>{x.rotation.x+=.35+i*.1;x.rotation.y+=.27-i*.05});sh.scale.setScalar(1+Math.sin(t*30)*.05)};return g}
// the two-handed Seal of Confrontation for clones: both hands together in front of his chest
const SIGN={aR:-1.15,aRz:-.5,aRf:-1.35,aL:-1.15,aLz:.5,aLf:-1.35,look:-.05};
function clone(K,me,pos,t0,life,act){let n=null;K.at(t0,()=>{poof(K,pos,.9);n=spawn(K,me.fig&&F[me.fig]?me.fig:'naruto',pos,K.toward(me));n.o.rotation.y=me.o.rotation.y;if(act)act(n)});
 K.at(t0+life,()=>{if(n&&n.o.parent){poof(K,n.o.position.clone(),.9);n.o.parent.remove(n.o)}});return ()=>n}
// drawn 1.6x so a thrown kunai reads at the stage's low resolution
function kunai(K){const g=K.group(K.cone(.07,.34,0x4a4e5a,0,0,0,4),K.box(.035,.14,.035,0xd8d0b0,0,-.2,0),K.cyl(.04,.04,.02,0x3a3e4a,0,-.3,0,8));g.children[2].rotation.x=Math.PI/2;g.children.forEach(m=>m.castShadow=false);g.scale.setScalar(1.6);return g}
// a flight point-first from a to b along an arc (Max: throws must read, never snap)
function fly(K,o,a,b,dur,arcH,onHit){o.position.copy(a);K.add(o,(e)=>{const k=Math.min(1,e.t/dur),p=a.clone().lerp(b,k);p.y+=Math.sin(k*Math.PI)*arcH;const nx=a.clone().lerp(b,Math.min(1,k+.02));nx.y+=Math.sin(Math.min(1,k+.02)*Math.PI)*arcH;
  o.position.copy(p);if(nx.distanceTo(p)>1e-4)o.quaternion.setFromUnitVectors(K.V(0,1,0),nx.sub(p).normalize());if(k>=1&&!o.userData.hit){o.userData.hit=1;if(onHit)onHit()}return e.t<dur+.25})}
// Kurama's head made of chakra (one layered silhouette like the fire bodies): orange fur, long ears, red slit eyes,
// black marks round the eyes, a muzzle that opens
function kuramaHead(K){const T=K.T,g=K.group(),geo=new T.IcosahedronGeometry(1,1),P={};const LAY=[[1,0xd8501a,.6],[.8,0xf08a1a,.92],[.5,0xffb040,1]];
 const blob=(par,sx,sy,sz,x,y,z)=>{const b=K.group();b.position.set(x,y,z);for(const [k,c,o] of LAY){const m=new T.Mesh(geo,K.BM(c,o));m.scale.set(sx*k,sy*k,sz*(k*.5+.5));m.castShadow=false;b.add(m)}par.add(b);return b};
 blob(g,.8,.65,.7,0,0,0);blob(g,.42,.3,.55,0,-.12,.55);P.jaw=K.group();P.jaw.position.set(0,-.3,.3);g.add(P.jaw);blob(P.jaw,.36,.12,.45,0,-.05,.3);
 for(const s of [-1,1]){const e=K.cone(.24,.9,0xf08a1a,s*.5,.75,-.1,4);e.material=K.BM(0xf08a1a,.92);e.rotation.z=-s*.35;g.add(e);
  g.add(fxBox(K,.26,.1,.04,BLK,1),fxBox(K,.2,.07,.04,0xd8201a,1),fxBox(K,.04,.08,.045,BLK,1));const n=g.children.length;g.children[n-3].position.set(s*.32,.2,.62);g.children[n-3].rotation.z=s*.35;g.children[n-2].position.set(s*.32,.2,.64);g.children[n-2].rotation.z=s*.35;g.children[n-1].position.set(s*.32,.2,.665);
  for(let i=0;i<2;i++){const f=K.cone(.04,.14,0xffffff,s*.18,-.2,.85-i*.1,4);f.material=K.BM(0xffffff,1);f.rotation.x=Math.PI;g.add(f)}}
 g.userData.P=P;g.userData.open=k=>{P.jaw.rotation.x=k*.55};return g}
// nine tails of chakra fanning out behind a point
function nineTails(K,s=1){const g=K.group();const T=[];for(let i=0;i<9;i++){const t=K.group();const c=K.cone(.22*s,2.2*s,0xf08a1a,0,1.1*s,0,5);c.material=K.BM(0xf08a1a,.85);c.castShadow=false;const c2=K.cone(.12*s,1.8*s,0xffb040,0,.95*s,.02,5);c2.material=K.BM(0xffb040,.95);c2.castShadow=false;t.add(c,c2);t.rotation.z=(i-4)*.32;t.rotation.x=-.5;g.add(t);T.push(t)}
 g.userData.wave=t=>T.forEach((x,i)=>{x.rotation.x=-.5+Math.sin(t*3+i)*.15;x.rotation.z=(i-4)*.32+Math.sin(t*2+i*1.3)*.08});return g}
// a yaw between 'toward the foe' and 'toward the camera', so a big creature's face reads (the hero has his back to us)
function showYaw(K,me){const foe=K.other(me),d=foe.pos.clone().sub(me.pos).setY(0).normalize(),cb=K.s.camBase.clone().setY(0).normalize();d.addScaledVector(cb,.9);return Math.atan2(d.x,d.z)}
function setForm(K,me,fig){if(me.fig===fig)return false;K.setFig?K.setFig(me,fig):S3.setFig(me.key,fig);return true}

// ---------- moves ----------
// Shadow Clone Jutsu (wiki: the clone seal, index and middle fingers of both hands crossed; each clone is solid and
// vanishes in a puff when hit): he makes the seal, two clones pop out of smoke at his sides, rush the enemy and hit it
// with the Uzumaki combo (one kicks it up from below, the other drops on it from above), then burst into smoke
MV.shadow_clone=(K,me,foe)=>{S3.tj.body(K,me,[[.1,{crouch:.18,lean:.1,lL:-.15,lR:.15}],[.4,{crouch:.18,lean:.1,lL:-.15,lR:.15}],[.65,{}]]);const tw=K.toward(me);swing(K,me,[[0,SIGN],[.4,SIGN],[.55,{aR:-.3,aRz:0,aRf:-.4,aL:-.3,aLz:0,aLf:-.4,look:0}]],{hold:.05,rate:20});
 // the clone throw: two clones grab a third by the arms, swing it back, then hurl it fist-first at the enemy
 const dir=foe.pos.clone().sub(me.pos).setY(0).normalize(),perp=K.V(dir.z,0,-dir.x),base=me.pos.clone().addScaledVector(dir,.95),yaw=Math.atan2(dir.x,dir.z);
 for(const s of [1,-1]){const st=base.clone().addScaledVector(perp,s*.42);clone(K,me,st,.28,.6,(n)=>{S3.supportCompanionOnDraw?.(K,n.o,"naruto-clone-holder",()=>true);n.o.rotation.y=yaw;n.rate=24;n.pose={aR:-2.4,aL:-2.4,aRz:s*.3,aLz:s*.3,lean:-.15,crouch:.15};
  K.at(.14,()=>{n.pose.aR=n.pose.aL=-1.0;n.pose.lean=.3;n.pose.crouch=.05});K.at(.32,()=>{n.pose.aR=n.pose.aL=-.3;n.pose.lean=0;n.pose.crouch=0})})}
 const hold=base.clone().addScaledVector(dir,-.35).add(K.V(0,.25,0)),end=foe.pos.clone().addScaledVector(dir,-1.55).add(K.V(0,.85,0));
 clone(K,me,hold.clone(),.3,.42,(n)=>{n.o.rotation.y=yaw;n.pose={aR:-3.0,aL:-3.0,lL:-.3,lR:.2};n.rate=30;
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;
   if(e.t<.12){n.o.rotation.x=-.5*tw;n.o.position.copy(hold)}                                   // swung back, tipped up
   else{const k=Math.min(1,(e.t-.12)/.22);const p=hold.clone().lerp(end,k);p.y+=Math.sin(k*Math.PI)*.35;n.o.position.copy(p);n.o.rotation.x=lerp(-.5,Math.PI/2,Math.min(1,k*2))*tw;
    if(k>=1)n.pose.aR=-2.2}
   return e.t<.6})});
 K.at(.63,()=>{K.impact(.08,1.5);K.knock(foe,1.0,.2);K.ring(K.chest(foe),0xffffff,1.2,.25,.5)});return .63};
// Rasengan (wiki: spinning chakra gathered in the palm, made with a clone's help early on; it drills into the target
// and spins it away): a clone pops up at his side and its hands churn the chakra above his open right palm into a
// spinning blue ball; the clone vanishes, he runs in and drives the ball into the enemy, which spirals away
// A Rasengan is rotating compressed chakra, not a filled sphere. Broad tapered paths
// in different spin planes leave negative space and keep the silhouette at pixel scale.
function stormRasengan(K){
 const T=K.T,g=K.group(),layers=[];
 // Fresnel skin makes a circular containment boundary without obscuring the interior rotation.
 const skin=new T.ShaderMaterial({
  vertexShader:'varying vec3 n0; varying vec3 v0; void main(){vec4 q=modelViewMatrix*vec4(position,1.); n0=normalize(normalMatrix*normal); v0=-q.xyz;gl_Position=projectionMatrix*q;}',
  fragmentShader:'varying vec3 n0; varying vec3 v0; void main(){float x=clamp(dot(normalize(n0),normalize(v0)),0.,1.); float f=pow(1.-x,2.3);vec3 c=mix(vec3(.16,.59,.99),vec3(.66,.92,1.),f);gl_FragColor=vec4(c,.07+.43*f);}',
  transparent:true,depthWrite:false,side:T.FrontSide});skin.userData.own=true;
 const shell=new T.Mesh(new T.SphereGeometry(.275,28,18),skin);shell.renderOrder=3;g.add(shell);
 // The bright body occupies the interior from any angle, with lower opacity near its far edge.
 const inner=new T.ShaderMaterial({uniforms:{clock:{value:0},opacity0:{value:1}},
 vertexShader:'varying vec3 l0; varying vec3 v0; varying vec3 n0;void main(){vec4 q=modelViewMatrix*vec4(position,1.);l0=position/.217;v0=-q.xyz;n0=normalize(normalMatrix*normal);gl_Position=projectionMatrix*q;}',
 fragmentShader:'varying vec3 l0;varying vec3 v0;varying vec3 n0;uniform float clock;uniform float opacity0;void main(){float rim=clamp(dot(normalize(n0),normalize(v0)),0.,1.);float a=atan(l0.y+0.0003,l0.x+0.0005);float rip=.5+.5*cos(3.*a+l0.z*8.0-clock*23.0);vec3 cold=vec3(.24,.66,.97),hot=vec3(.70,.90,.99);vec3 c=mix(cold,hot,.18+.55*rim+.23*rip);gl_FragColor=vec4(c,opacity0*(.38+.29*sqrt(rim)+.045*rip));}',
 transparent:true,depthWrite:false,side:T.FrontSide});inner.userData.own=true;
 const core=new T.Mesh(new T.SphereGeometry(.219,24,16),inner);core.castShadow=false;core.renderOrder=1;g.add(core);
 for(let i=0;i<8;i++){
  const ring=K.group();const r=i<4?.266:i<6?.190:.098,edge=i<4?.023:i<6?.020:.027;
  const rotor=new T.Group();rotor.rotation.set(i*.81,i*.53,i*.79);ring.add(rotor);
  const pts=[],span=i<4?Math.PI*1.51:Math.PI*1.30;
  for(let j=0;j<=24;j++){const u=j/24,a=(u-.48)*span;pts.push(K.V(Math.cos(a)*r,Math.sin(a)*r*(.87+.13*Math.sin(u*Math.PI)),(u-.5)*.17*(i<6?1:.46)));}
  const cr=new T.CatmullRomCurve3(pts),geom=new T.TubeGeometry(cr,24,edge,7,false),p=geom.attributes.position,tmp=K.V();
  for(let j=0;j<=24;j++){const c=cr.getPointAt(j/24),s=.10+.90*Math.sin(Math.PI*(j/24))**.66;
   for(let k=0;k<8;k++){const n=j*8+k;tmp.fromBufferAttribute(p,n).sub(c).multiplyScalar(s).add(c);p.setXYZ(n,tmp.x,tmp.y,tmp.z);}}
  geom.computeVertexNormals();
  const mat=K.BM([0x30a8ff,0x6bceff,0xe3fbff,0x42baff,0x73efff,0x529fe8,0xf4ffff,0xb4f6ff][i],1);
  const mesh=new T.Mesh(geom,mat);mesh.castShadow=false;rotor.add(mesh);g.add(ring);layers.push(ring);
 }
 g.userData.rasenganOpenVortex=true;
 g.userData.spin=(t,opacity)=>{inner.uniforms.clock.value=t;inner.uniforms.opacity0.value=opacity;layers.forEach((o,i)=>{const w=[34,-30,42,-27,53,-48,76,-65][i];o.rotation.set(t*(i<4?9:-14)+.4*i,Math.sin(t*8+i)*.43+w*t*.22,w*t);});};
 return g;
}
function stormWake(K,at,dir){
 const T=K.T,g=K.group();
 for(let i=0;i<3;i++){
  const pts=[];for(let j=0;j<=28;j++){const u=j/28,a=3.8*u+i/3*Math.PI*2,r=.18+.48*u;pts.push(K.V(Math.cos(a)*r,Math.sin(a)*r,u*.97));}
  const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),28,.023-i*.004,6,false),K.BM(i===0?0xf3fbff:i===1?0x57c8ff:0x288bf4,.95));
  m.castShadow=false;g.add(m);
 }
 g.position.copy(at);g.lookAt(at.clone().add(dir));g.userData.rasenganContactWake=true;
 K.add(g,e=>{const t=Math.min(1,e.t/.34);g.position.copy(at).addScaledVector(dir,t*.86);g.rotateZ(e.dt*12);g.scale.set(.76+t*.72,.76+t*.72,.88+t*.70);g.children.forEach(m=>m.material.opacity=.95*(1-t));return t<1});
}
MV.rasengan=(K,me,foe)=>{const home=me.pos.clone(),spot=spotBy(K,me,foe,.95),tw=K.toward(me);me.flags.hold=K.now()+1.4;const o0=me.o;
 const delta=spot.clone().sub(home).setY(0),distance=delta.length();delta.normalize();if(distance>.04)me.b.rasenStride={start:K.now(),o:o0,x:home.x,z:home.z,dx:delta.x,dz:delta.z,distance,lead:'L',returned:false};
 swing(K,me,[[0,{aR:-1.3,aRz:-.35,aRf:-.6,aL:-.5,aLz:.2,crouch:.1,twist:-.25}],[.51,{aR:-1.17,aRz:-.36,aRf:-.83,aL:-.77,aLf:-1.16,crouch:.18,twist:-.29,lL:-.17,lR:.15}],[.719,{aR:-1.21,aRz:-.38,aRf:-1.32,aL:-.79,aLf:-1.23,crouch:.41,lean:.11,twist:-.57,lL:-.36,lR:.25,lLk:.71,lRk:.59}],[.80,{aR:-1.4,aRz:-.08,aRf:-.62,crouch:.16,lean:.60,twist:.22,lL:-.44,lR:.27}],[.934,{aR:-1.66,aRz:-.02,aRf:-.03,crouch:.24,lean:.46,twist:.55,aL:.53,lL:-.39,lR:.23,lLk:.41}],[1.05,{aR:-1.51,aRf:-.16,lean:.24}],[1.2,{aR:-.6,lean:0,crouch:0}]],{hold:.05});
 const st=side(K,me,.6,.35);clone(K,me,st,.02,.72,(n)=>{S3.supportCompanionOnDraw?.(K,n.o,"rasengan-clone-helper",()=>true);n.o.rotation.y+=tw>0?-1.4:1.4;K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.pose.aR=-1.2+Math.sin(e.t*22)*.35;n.pose.aRz=-.5;n.pose.aL=-1.2+Math.cos(e.t*22)*.35;n.pose.aLz=.5;n.rate=40;return e.t<.7})});
 const ball=stormRasengan(K);K.add(ball,e=>{if(me.o!==o0||!foe.o?.parent)return false;const t=e.t,gain=ease(clamp01((t-.055)/.5)),tail=1-ease(clamp01((t-1.015)/.145));ball.userData.spin(t,tail);const palm=K.hand(me,'aR',.09),to=K.chest(foe),forward=to.clone().sub(palm).normalize();ball.position.copy(palm).addScaledVector(forward,.084+gain*.072);ball.lookAt(ball.position.clone().add(forward));const rise=Math.max(.035,(.21+.83*gain)*tail);ball.scale.set(rise,rise,rise*(t>.74?1.16:1));return t<1.16});
 K.lamp(CHAKRA,(e)=>e.t<1.2&&[K.hand(me,'aR'),e.t<.6?e.t/.6*.5:e.t<1?.7:Math.max(0,.7-(e.t-1)*3)],1.2);
 dash(K,me,home,spot,.74,.2);K.at(.95,()=>{K.impact(.12,2);K.knock(foe,1.8,.6,7);const impact=K.chest(foe),dir=impact.clone().sub(K.hand(me,'aR',.09)).normalize();stormWake(K,impact,dir);for(let i=0;i<4;i++)spray(K,impact,i%2?CHAKRA:CHAKRA2,.70)});K.at(1.14,()=>hold(K,me,{crouch:.30,lean:.22,lLk:.47,lRk:.51},.12));K.hop(me,home,1.25);K.at(1.61,()=>hold(K,me,{crouch:.19,lean:.025},.12));return .95};
// Ichiraku Ramen: a big bowl of miso ramen (noodles, chashu, a naruto fishcake swirl, green onion); he slurps it down
// with his chopsticks, steam curling up, then pats his full belly
MV.ramen=(K,me)=>{S3.tj.body(K,me,[[.3,{lean:.15,crouch:.06}],[1.4,{lean:.15,crouch:.06}],[1.7,{}]]);const o0=me.o;const bowl=K.group(K.cyl(.17,.11,.12,0xf4f0e6,0,0,0,10),K.cyl(.175,.175,.02,0xc8281e,0,.055,0,10),K.cyl(.155,.155,.02,0xe8b84a,0,.05,0,10),K.box(.08,.02,.06,0xc87a5a,.05,.065,.03),K.cyl(.035,.035,.025,0xfff0f4,-.05,.065,.02,8),K.box(.05,.015,.05,0x5ab84a,-.02,.066,-.06));
 bowl.children.forEach(m=>m.castShadow=false);bowl.scale.setScalar(1.6);const sticks=K.group(K.box(.012,.3,.012,0xd8b878,-.01,-.12,0),K.box(.012,.3,.012,0xd8b878,.01,-.12,0));
 K.add(bowl,(e)=>{if(me.o!==o0)return false;bowl.position.copy(K.hand(me,'aL',.05)).add(K.V(0,.06,0));return e.t<1.5});K.add(sticks,(e)=>{if(me.o!==o0)return false;sticks.position.copy(K.hand(me,'aR',.05));sticks.rotation.x=-.8*K.toward(me);return e.t<1.3});
 swing(K,me,[[0,{aL:-1.25,aLz:.25,aLf:-1.3,aR:-1.1,aRz:-.3,aRf:-1.5,look:-.25}],[.3,{aR:-1.1,aRf:-1.5,look:-.25}],[.42,{aR:-1.35,aRf:-2.0,look:-.05}],[.55,{aR:-1.1,aRf:-1.5,look:-.25}],[.67,{aR:-1.35,aRf:-2.0,look:-.05}],[.8,{aR:-1.1,aRf:-1.5,look:-.25}],[.92,{aR:-1.35,aRf:-2.0,look:-.05}],
  [1.3,{aL:-1.4,aLz:.2,aLf:-1.6,aR:-.6,aRz:-.4,aRf:-1.0,look:-.05}],[1.6,{aL:-.5,aLz:.4,aLf:-1.2,aR:-.5,aRz:-.5,aRf:-1.2,look:.2,lean:-.1}]],{hold:.1,rate:22});
 for(let i=0;i<10;i++)K.at(i*.13,()=>{if(me.o!==o0)return;const p=fxBox(K,.06,.06,.06,0xffffff,.6);p.position.copy(K.hand(me,'aL')).add(K.V((Math.random()-.5)*.15,.15,(Math.random()-.5)*.15));K.add(p,(e)=>{p.position.y+=.01;p.position.x+=Math.sin(e.t*8)*.004;p.scale.setScalar(1+e.t*2);p.material.opacity=.6*(1-e.t/.6);return e.t<.6})});
 K.at(1.4,()=>{for(let i=0;i<8;i++){const sp=fxBox(K,.04,.04,.04,0xfff0a0,1);const a=i/8*Math.PI*2;sp.position.copy(K.chest(me)).add(K.V(Math.cos(a)*.35,0,Math.sin(a)*.35));K.add(sp,(e)=>{sp.position.y+=.01;return e.t<.5})}});return 0};
// Sage Mode (wiki: he must stay perfectly still to gather natural energy; the pigment round his eyes turns orange and
// his eyes become toad-like): he stands rooted, fist pressed to palm, eyes shut; motes of natural energy drift in from
// the ground and the air and sink into him; then the orange pigment blooms and his eyes open gold
MV.sage_mode=(K,me)=>{const o0=me.o,first=me.fig!=='naruto_sage';const T=first?1.0:.45;
 swing(K,me,[[0,{aR:-1.2,aRz:-.45,aRf:-1.5,aL:-1.2,aLz:.45,aLf:-1.4,crouch:.12,lLz:-.2,lRz:.2,look:-.12}],[T,{aR:-1.2,aRz:-.45,aRf:-1.5,aL:-1.2,aLz:.45,aLf:-1.4,crouch:.12,lLz:-.2,lRz:.2,look:-.12}],[T+.25,{aR:-.3,aRz:-.2,aRf:-.4,aL:-.3,aLz:.2,aLf:-.4,crouch:.05,lLz:-.15,lRz:.15,look:.05}]],{hold:.1,rate:16});
 for(let i=0;i<(first?22:10);i++)K.at(i*(T/24),()=>{const m=fxBox(K,.05,.05,.05,i%3?0xf8e8a0:0xb8e8a0,.85);const st=me.pos.clone().add(K.V((Math.random()-.5)*3,Math.random()*2.4,(Math.random()-.5)*3));K.add(m,(e)=>{if(me.o!==o0&&first)return false;m.position.lerpVectors(st,K.chest(me),ease(Math.min(1,e.t/.5)));return e.t<.5})});
 K.at(T,()=>{if(first)setForm(K,me,'naruto_sage');K.flatRing(me.pos.clone().setY(.15),0xf0a030,1.8,.5,.55);K.ring(K.head(me),0xf8b040,.8,.3,.5)});return 0};
// Kunai: three kunai thrown one after another from well back, each flying point-first on a readable arc and biting in
MV.kunai=(K,me,foe)=>{const tw=K.toward(me);swing(K,me,[[0,{aR:-2.2,aRz:.3,aRf:-1.4,twist:.5,aL:-.8,aLz:-.2}],[.12,{aR:-1.3,aRz:-.2,aRf:-.1,twist:-.3}],[.22,{aR:-2.2,aRz:.3,aRf:-1.4,twist:.5}],[.32,{aR:-1.3,aRz:-.2,aRf:-.1,twist:-.3}],[.42,{aR:-2.2,aRz:.3,aRf:-1.4,twist:.5}],[.52,{aR:-1.3,aRz:-.2,aRf:-.1,twist:-.3}],[.75,{aR:-.4,aRz:0,aRf:-.3,twist:0}]],{hold:.05});
 for(let i=0;i<3;i++)K.at(.12+i*.2,()=>{const k=kunai(K);const a=K.hand(me,'aR'),b=K.chest(foe).add(K.V((i-1)*.15,(i-1)*.12,tw*-.05));fly(K,k,a,b,.32,.25,()=>{K.impact(.03,.8);K.knock(foe,.2,0);k.userData.stuck=1});
  K.add(K.group(),(e)=>{if(e.t>.34&&k.parent){k.position.copy(b);}return e.t<1})});return .44};
// Nine-Tails Chakra: Kurama's chakra boils out round him, the fox's head rises over his shoulder with a roar, and a huge
// clawed paw of orange chakra rakes the enemy; the same chakra knits Naruto's wounds
MV.kurama=(K,me,foe)=>{const tw=K.toward(me),o0=me.o;K.aura(me,1.6,1.5,0xf08a1a,0xffd090);hold(K,me,{crouch:.22,lean:.2,aR:-.4,aRz:.5,aRf:-.6,aL:-.4,aLz:-.5,aLf:-.6,look:.15},1.4);
 const hd=kuramaHead(K);const tails=nineTails(K,.7);const base=()=>me.pos.clone().add(K.V(.0,1.9,-tw*.6));hd.position.copy(base());tails.position.copy(me.pos).add(K.V(0,.9,-tw*.5));tails.rotation.y=tw>0?Math.PI:0;
 K.add(hd,(e)=>{const k=Math.min(1,e.t/.35);hd.position.copy(base());hd.rotation.y=showYaw(K,me);hd.scale.setScalar(.2+ease(k)*1.0);hd.userData.open(e.t>.35&&e.t<.85?Math.sin((e.t-.35)/.5*Math.PI):0);if(e.t>1.3)hd.scale.multiplyScalar(Math.max(.01,1-(e.t-1.3)/.3));return e.t<1.6});
 K.add(tails,(e)=>{tails.userData.wave(e.t);tails.scale.setScalar(Math.min(1,e.t/.3)*(e.t>1.3?Math.max(.01,1-(e.t-1.3)/.3):1));return e.t<1.6});
 K.lamp(0xf08a1a,(e)=>e.t<1.6&&[K.chest(me).add(K.V(0,1,0)),e.t<.3?e.t/.3:e.t<1.2?1:Math.max(0,1-(e.t-1.2)/.4)],1.3);
 K.at(.75,()=>{const c=K.chest(foe).add(K.V(0,.4,0));for(let j=0;j<3;j++){const pts=[];for(let i=0;i<=12;i++){const u=i/12,a=-1.0+u*2.0;pts.push(c.clone().add(K.V(Math.sin(a)*(1.0+j*.22)-.2+j*.1,Math.cos(a)*(1.0+j*.22)*.8-.6+j*.12-u*.5,-tw*.35)))}
   S3.tj.stroke(K,pts,{kind:'fire',r:.09,seg:20},.12,.45)}});
 K.at(.85,()=>{K.impact(.12,2);K.knock(foe,1.4,.4);embers(K,K.chest(foe),12)});return .85};
// Multiple Shadow Clone Jutsu: the seal, then smoke all over the field and a crowd of clones; they charge in from every
// side and pile onto the enemy in one heap, then the whole pile goes up in smoke
MV.clone_squad=(K,me,foe)=>{S3.tj.body(K,me,[[.5,{crouch:.15,lean:.1}],[.7,{lean:-.15,lL:-.12,lR:.12}],[1.1,{lean:-.05}],[1.4,{}]]);swing(K,me,[[0,SIGN],[.5,SIGN],[.7,{aR:-2.6,aRz:.2,aRf:-.3,aL:-.3,aLz:0,aLf:-.3,look:.1}],[1.1,{aR:-.4,aRz:0,aRf:-.3,look:0}]],{hold:.05,rate:20});
 const fc=foe.pos.clone();const N=8;for(let i=0;i<N;i++){const a=i/N*Math.PI*2+.3,st=fc.clone().add(K.V(Math.cos(a)*2.6,0,Math.sin(a)*2.6*.9));st.x=Math.max(-3.4,Math.min(3.4,st.x));
  clone(K,me,st,.3+i*.03,.95-i*.02,(n)=>{let planting=true;S3.supportCompanionOnDraw?.(K,n.o,"naruto-clone-squad",()=>planting);n.o.rotation.y=Math.atan2(fc.x-st.x,fc.z-st.z);const tgt=fc.clone().add(K.V(Math.cos(a)*.45,0,Math.sin(a)*.45));
   K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=Math.min(1,Math.max(0,e.t-.15)/.35);n.o.position.lerpVectors(st,tgt,ease(k));n.o.position.y=Math.sin(k*Math.PI)*(.6+i%3*.3);planting=k===0||k>=1;const pre=clamp01((e.t-.04)/.11),land=clamp01((e.t-.49)/.17);n.pose.crouch=e.t<.15?.29*pre:e.t>.49?.30*(1-land):.08;n.pose.lean=e.t<.48?.28:.12;n.pose.lLk=e.t<.15?.47*pre:e.t>.49?.55*(1-land):.39;n.pose.lRk=n.pose.lLk*.85;n.pose.lL=-.27*Math.sin(k*Math.PI);n.pose.lR=.16*Math.sin(k*Math.PI);n.pose.aR=-2.2;n.pose.aL=-2.0;return e.t<.8})})}
 K.at(.85,()=>{K.impact(.1,1.8);K.knock(foe,.4,.8);for(let i=0;i<4;i++)poof(K,fc.clone().add(K.V((Math.random()-.5),0,(Math.random()-.5))),1.2)});return .85};
// Sexy Jutsu (Naruto's prank transformation): the seal, a big puff of smoke, and in his place a giggling blonde girl with
// long pigtails wrapped to the shoulders in clouds of smoke; she blows a kiss, hearts float over and the enemy reels;
// another puff and he's back, grinning
MV.sexy_jutsu=(K,me,foe)=>{S3.tj.body(K,me,[[.1,{crouch:.15,lean:.1}],[.35,{lean:-.1,twist:.2}],[.95,{lean:-.1,twist:.15}],[1.3,{}]]);const o0=me.o;swing(K,me,[[0,SIGN],[.3,SIGN]],{hold:.02});
 K.at(.3,()=>{poof(K,me.pos.clone(),1.3,0xffd8e8);if(me.o!==o0)return;me.o.visible=false;const n=spawn(K,'naruko',me.pos.clone(),K.toward(me));n.o.rotation.y=me.o.rotation.y;n.pose.aR=-2.4;n.pose.aRz=-.6;n.pose.aRf=-1.6;n.pose.aL=-.5;n.pose.aLz=.4;
  K.add(K.group(),(e)=>{n.b.cloud.children.forEach((c,i)=>{c.position.x+=Math.sin(e.t*3+i)*.002;c.scale.setScalar(1+Math.sin(e.t*4+i)*.06)});n.b.body.rotation.z=Math.sin(e.t*5)*.06;if(e.t>.35)n.pose.aR=-1.4;return e.t<1.05});
  K.at(1.05,()=>{poof(K,me.pos.clone(),1.1,0xffd8e8);n.o.parent&&n.o.parent.remove(n.o);if(me.o===o0)me.o.visible=true;K.pose(me,{aR:-2.6,aRf:-.2,look:.15},.5)})});
 K.at(.6,()=>{for(let i=0;i<6;i++){const h=K.group(fxBox(K,.08,.08,.04,0xff5a8a,1),fxBox(K,.08,.08,.04,0xff5a8a,1),fxBox(K,.08,.08,.04,0xff5a8a,1));h.children[0].position.set(-.04,.03,0);h.children[1].position.set(.04,.03,0);h.children[2].rotation.z=Math.PI/4;h.children[2].position.y=-.02;
  fly(K,h,K.head(me).add(K.V(0,-.1,0)),K.head(foe).add(K.V((Math.random()-.5)*.6,(Math.random()-.2)*.4,0)),.5+i*.05,.3,null)}});
 K.at(.95,()=>{K.knock(foe,.9,.2);K.pose(foe,{lean:-.4,look:.4},.5);const d=fxBox(K,.03,.12,.03,0xc8101a,1);const hp=K.head(foe).add(K.V(0,-.08,-K.toward(foe)*-.0));d.position.copy(hp);K.add(d,(e)=>{d.position.copy(K.head(foe).add(K.V(0,-.1-e.t*.2,K.toward(foe)*.14)));return e.t<.6})});return .95};
// Summoning: Gamabunta (wiki: the Chief Toad, a giant who carries a dosu short sword and smokes a pipe): Naruto slaps
// his palm to the ground, the seal spreads, a mountain of smoke and Gamabunta is there beside him, pipe smoking; the
// toad draws his sword and cuts across the enemy in one great sweep, then vanishes in smoke
MV.gamabunta=(K,me,foe)=>{const tw=K.toward(me);swing(K,me,[[0,{crouch:.35,lean:.5,aR:-.5,aRz:.1,aRf:-.3,aL:-.2}],[.4,{crouch:.35,lean:.5,aR:-.5}],[.6,{crouch:0,lean:0,aR:-.3,aRf:-.3}]],{hold:.05});
 K.at(.2,()=>{K.flatRing(me.pos.clone().setY(.14),0x1a1a22,1.4,.4,.8);for(let i=0;i<8;i++){const l=fxBox(K,.04,.012,.5,0x1a1a22,.9);const a=i/8*Math.PI*2;l.position.copy(me.pos).add(K.V(Math.cos(a)*.6,.14,Math.sin(a)*.6));l.rotation.y=-a+Math.PI/2;K.add(l,(e)=>e.t<.6)}});
 const spot=side(K,me,2.0,-.8);let n;K.at(.4,()=>{poof(K,spot,3.4);n=spawn(K,'gamabunta',spot,tw);n.o.scale.setScalar(.01);n.rate=10;
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.o.scale.setScalar(Math.min(.75,.01+e.t/.25*.75));if(e.t>.4&&e.t<1.1&&Math.random()<.2){const p=n.b.pipe.getWorldPosition(K.V());const sm=fxBox(K,.15,.15,.15,0xd8d8dc,.6);sm.position.copy(p);K.add(sm,(e2)=>{sm.position.y+=.012;sm.scale.setScalar(1+e2.t*3);sm.material.opacity=.6*(1-e2.t/.8);return e2.t<.8})}
   if(e.t>.3){const d=foe.pos.clone().sub(spot).setY(0).normalize().addScaledVector(K.s.camBase.clone().setY(0).normalize(),.8);n.o.rotation.y=Math.atan2(d.x,d.z)}return e.t<1.4});
  K.at(.3,()=>{n.pose.aR=-2.6;n.pose.aRz=.6});K.at(.6,()=>{n.rate=26;n.pose.aR=-1.4;n.pose.aRz=-1.2})});
 K.at(.95,()=>{const c=foe.pos.clone().add(K.V(0,1.2,0));const pts=S3.tj.arc(K,me,c,1.6,1.4,-1.4,'h',20);S3.tj.stroke(K,pts,{kind:'calm',r:.09,seg:30},.12,.45)});
 K.at(1.02,()=>{K.impact(.14,2.4);K.knock(foe,1.6,.5)});K.at(1.75,()=>{if(n&&n.o.parent){poof(K,spot,3);n.o.parent.remove(n.o)}});return 1.02};
// Rasenshuriken (wiki: wind-natured Rasengan with four great blades; in Sage Mode he can throw it; on contact it bursts
// into a sphere of countless microscopic wind blades and the backlash hurts his own arm): he holds it high over his
// head, the white blades shrieking round a blue core, hurls it; it flies flat and fast, then bursts into a dome of
// white wind needles round the enemy
function shuriken(K){const g=rasen(K,.18,0x8ad8ff,0xffffff);const bl=K.group();for(let i=0;i<4;i++){const b=fxBox(K,.62,.04,.14,0xf4fbff,.85);b.position.x=.38;const w=K.group(b);w.rotation.y=i*Math.PI/2;bl.add(w)}
 const r=new K.T.Mesh(new K.T.TorusGeometry(.62,.03,3,24),K.BM(0xd8f0ff,.6));r.rotation.x=Math.PI/2;bl.add(r);g.add(bl);g.userData.bl=bl;return g}
MV.rasenshuriken=(K,me,foe)=>{const o0=me.o;const sh=shuriken(K);
 swing(K,me,[[0,{aR:-2.95,aRz:.05,aRf:-.1,aL:-.6,aLz:-.3,look:.15}],[.7,{aR:-3.0,aRf:-.1,twist:.4,lean:-.1}],[.82,{aR:-1.3,aRz:-.3,aRf:0,twist:-.4,lean:.2,crouch:.12}],[1.1,{aR:-.9,twist:-.2,lean:.1}],[1.4,{aR:-.5,aRf:-.8,aL:-1.2,aLz:.5,aLf:-1.3,lean:.1}]],{hold:.1});
 K.add(sh,(e)=>{if(me.o!==o0&&e.t<.8)return false;if(e.t<.8){sh.userData.spin(e.t);sh.userData.bl.rotation.y+=.6;sh.position.copy(K.hand(me,'aR',.4));sh.scale.setScalar(Math.min(1.7,.3+e.t/.4*1.4))}return e.t<.8});
 K.lamp(0x8ad8ff,(e)=>e.t<1.6&&[e.t<.8?K.hand(me,'aR'):K.chest(foe),e.t<.4?e.t/.4*.6:e.t<1.5?.8:0],1.2);
 K.at(.8,()=>{const s2=shuriken(K);const a=K.hand(me,'aR',.4),b=K.chest(foe);s2.position.copy(a);s2.scale.setScalar(1.8);K.add(s2,(e)=>{const k=Math.min(1,e.t/.22);s2.position.lerpVectors(a,b,k);s2.userData.spin(e.t);s2.userData.bl.rotation.y+=.6;return k<1})});
 K.at(1.02,()=>{const c=K.chest(foe);const dome=K.glow(1,0xe8f6ff,.45);dome.castShadow=false;dome.position.copy(c);const nd=K.group();for(let i=0;i<40;i++){const n=fxBox(K,.02,.02,.7,0xffffff,.9);const d=K.V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();n.position.copy(d.clone().multiplyScalar(.6));n.lookAt(d.clone().multiplyScalar(2));nd.add(n)}nd.position.copy(c);
  K.add(dome,(e)=>{const k=Math.min(1,e.t/.18);dome.scale.setScalar(.3+k*2.3);dome.material.opacity=.45*(e.t<.45?1:Math.max(0,1-(e.t-.45)/.25));return e.t<.7});K.add(nd,(e)=>{nd.rotation.y+=.3;nd.rotation.x+=.17;nd.scale.setScalar(.4+Math.min(1,e.t/.18)*2.3);nd.children.forEach(m=>m.material.opacity=.9*(e.t<.45?1:Math.max(0,1-(e.t-.45)/.25)));return e.t<.7});
  K.impact(.16,2.4);K.knock(foe,1.4,.3)});
 K.at(1.15,()=>{for(let i=0;i<6;i++){const s=fxBox(K,.04,.04,.04,0xffffff,1);s.position.copy(K.hand(me,'aR')).add(K.V((Math.random()-.5)*.2,(Math.random()-.5)*.3,0));K.add(s,(e)=>{s.position.y+=.01;return e.t<.3})}});return 1.02};
// Baryon Mode (wiki: Naruto and Kurama fused; clothes darken to orange-red, fox-ear tufts, chakra tails; every touch
// burns away the enemy's life force): orange-red chakra erupts and he changes; he's simply gone and then in front of the
// enemy, one punch with a burst of orange-and-black chakra; then the mode fades and he's back where he was
MV.baryon=(K,me,foe)=>{const home=me.pos.clone(),spot=spotBy(K,me,foe,.9),prev=me.fig,o0=me.o;me.flags.hold=K.now()+1.8;
 K.aura(me,.8,1.5,0xd8501a,0xffb070);hold(K,me,{crouch:.25,aR:.3,aRz:.6,aL:.3,aLz:-.6,lean:-.1,look:.2},.5);K.lamp(0xe0601a,(e)=>e.t<1.8&&[K.chest(me),e.t<.3?e.t/.3:e.t<1.2?1:Math.max(0,1-(e.t-1.2)/.5)],1.3);
 K.at(.35,()=>{setForm(K,me,'naruto_baryon');K.flatRing(me.pos.clone().setY(.15),0xd8501a,2,.4,.6)});
 K.at(.40,()=>hold(K,me,{crouch:.39,lean:.36,look:-.2,aR:-.42,aRf:-1.6,aL:.39,aLf:-.82,lL:-.42,lR:.23,lLk:.65,lRk:.41},.11));
 K.at(.5,()=>{hold(K,me,{crouch:.10,lean:.53,lL:-.35,lR:.29,lLk:.23,lRk:.21,aR:.38,aL:.4,aRf:-.77,aLf:-.85},.12);S3.hopTo(me,spot,.12,.1);for(let i=0;i<6;i++)spray(K,K.chest(me),0xd8501a,1)});// a blazing burst across the gap (travels, never a jump cut)
 swing(K,me,[[.62,{crouch:.2,lean:.3,twist:.6,aR:-.6,aRz:.4,aRf:-1.6,aL:-1.0,aLz:-.3,aLf:-1.2}],[.72,{crouch:.18,lean:.35,twist:-.4,aR:-1.55,aRz:-.15,aRf:0}],[1.0,{twist:-.3,aR:-1.5,aRf:0}],[1.2,{crouch:0,lean:0,twist:0,aR:-.4,aRf:-.4,aL:-.4}]],{hold:.05,rate:45});
 K.at(.72,()=>{K.impact(.18,3);K.knock(foe,2.4,.8);const c=K.chest(foe);K.ring(c,0xd8501a,2.2,.35,.7);K.ring(c,0x1a1a22,1.6,.3,.6);embers(K,c,14)});
 K.at(1.01,()=>hold(K,me,{crouch:.31,lean:.20,aR:-.69,aL:-.84,aRf:-.6,aLf:-.68,lL:-.19,lLk:.52,lRk:.42},.12));
 K.at(1.1,()=>{S3.hopTo(me,home,.28,.35);hold(K,me,{crouch:.08,lean:-.28,aR:-.7,aL:-.66,aRf:-1.03,aLf:-1.0,lL:-.37,lR:.19,lLk:.45,lRk:.40},.27);});
 K.at(1.37,()=>hold(K,me,{crouch:.29,lean:.20,aL:-.75,aR:-.72,aLf:-.9,aRf:-.9,lLk:.5,lRk:.48},.18));K.at(1.7,()=>{if(me.fig==='naruto_baryon'){K.aura(me,.5,1.2,0xd8501a,0xffb070);setForm(K,me,prev&&prev!=='naruto_baryon'?prev:'naruto')}});return .72};
// Sage Art: Frog Kumite (wiki: the frog taijutsu; natural energy extends his reach so blows land even before his fists
// do): he closes in and throws a straight punch, a spinning kick and a rising palm, each one striking the enemy a
// hand's breadth before it touches, with a ring of natural energy at each blow
MV.frog_kumite=(K,me,foe)=>{const home=me.pos.clone(),spot=spotBy(K,me,foe,1.35);me.flags.hold=K.now()+1.3;dash(K,me,home,spot,0,.18);const o0=me.o,rf=me.face;
 swing(K,me,[[0,{crouch:.15,twist:.5,aR:-.6,aRf:-1.6,aL:-1.2,aLf:-1.3}],[.2,{crouch:.15,twist:.5,aR:-.6,aRf:-1.6}],[.28,{crouch:.12,twist:-.4,lean:.2,aR:-1.55,aRf:0,aRz:-.1}],[.42,{twist:0,lean:0,aR:-.4,aRf:-.6,lR:-1.5,lRk:.2}],[.58,{lR:-1.6,lRk:.1}],[.66,{lR:0,lRk:0,crouch:.25,aL:-.3,aLf:-.4}],[.78,{crouch:.05,aL:-2.8,aLz:.1,aLf:-.1,lean:-.1}],[1.0,{aL:-.5,aLf:-.5,lean:0}]],{hold:.05,rate:40});
 K.at(.44,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=Math.min(1,e.t/.24);me.o.rotation.y=rf+k*k*(3-2*k)*Math.PI*2;if(k>=1){me.o.rotation.y=rf;return false}return true}));
 for(const [t,up] of [[.28,.1],[.56,.3],[.8,1.6]])K.at(t,()=>{const c=K.chest(foe);K.ring(c,0xf8c040,1.3,.25,.7);K.ring(c,0xffffff,.8,.2,.6);K.impact(.06,1.3);K.knock(foe,.4,up)});K.at(1.06,()=>hold(K,me,{crouch:.28,lean:.16,lLk:.48,lRk:.50},.12));K.hop(me,home,1.15);K.at(1.51,()=>hold(K,me,{crouch:.30,lean:.24,lLk:.47,lRk:.43},.14));return .28};
// Super Big Ball Rasengan (Sage Mode): with a clone he whips up a Rasengan as big as himself, hoists it overhead with both
// hands, leaps and drives it down onto the enemy, which is crushed into a crater under a dome of spinning chakra
MV.sbb_rasengan=(K,me,foe)=>{const home=me.pos.clone(),spot=spotBy(K,me,foe,1.3),o0=me.o;me.flags.hold=K.now()+1.8;const ball=rasen(K,.75);
 swing(K,me,[[0,{aR:-2.9,aRz:-.1,aRf:-.3,aL:-2.9,aLz:.1,aLf:-.3,crouch:.15}],[.72,{aR:-2.95,aL:-2.95,crouch:.33,lL:-.19,lR:.14,lLk:.60,lRk:.55}],[.83,{crouch:.065,lean:-.12,lL:-.31,lR:.2,lLk:.32,lRk:.26}],[1.05,{aR:-1.6,aL:-1.6,aRf:0,aLf:0,lean:.4,crouch:.35,lLk:.52,lRk:.49}],[1.4,{aR:-.6,aL:-.6,lean:0,crouch:0}]],{hold:.05});
 clone(K,me,side(K,me,.7,.2),.02,.7,(n)=>{K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.rate=40;n.pose.aR=-2.4+Math.sin(e.t*20)*.4;n.pose.aL=-2.4+Math.cos(e.t*20)*.4;return e.t<.7})});
 K.add(ball,(e)=>{if(me.o!==o0)return false;ball.userData.spin(e.t);const top=K.hand(me,'aR').lerp(K.hand(me,'aL'),.5);top.y+=e.t<.85?.55:.40;ball.position.copy(top);ball.scale.setScalar(e.t<.7?.1+e.t/.7*.9:e.t<1.08?1:Math.max(.01,1-(e.t-1.08)*4));return e.t<1.35});
 K.lamp(CHAKRA,(e)=>e.t<1.5&&[me.pos.clone().add(K.V(0,2.2,0)),e.t<.7?e.t/.7*.7:e.t<1.2?1:Math.max(0,1-(e.t-1.2)*3)],1.4);
 K.at(.8,()=>{me.vel.y=4.4;K.add(K.group(),(e)=>{const k=ease(Math.min(1,e.t/.3));me.pos.x=lerp(home.x,spot.x,k);me.pos.z=lerp(home.z,spot.z,k);return e.t<.3})});
 K.at(1.08,()=>{K.impact(.18,3);K.knock(foe,1.2,-1);const p=foe.pos.clone();K.scorch(p,1.3,0x3a3a46,.6,7);K.flatRing(p.clone().setY(.15),CHAKRA,2.6,.5,.7);const d=K.glow(1,CHAKRA2,.5);d.castShadow=false;d.position.copy(p);d.scale.set(1,.5,1);
  K.add(d,(e)=>{const k=e.t/.5;d.scale.set(.5+k*1.4,.3+k*.6,.5+k*1.4);d.material.opacity=.5*(1-k);return e.t<.5});K.dust(p,10,.3)});K.at(1.41,()=>{if(me.o===o0)hold(K,me,{crouch:.31,lean:.19,aL:-.6,aR:-.66,lLk:.46,lRk:.48},.12);});
 K.hop(me,home,1.5);K.at(1.87,()=>{if(me.o===o0)hold(K,me,{crouch:.30,lean:.20,lLk:.48,lRk:.48},.16);});return 1.08};
// Fukasaku & Shima (wiki: the Two Great Sage Toads ride on Naruto's shoulders; their Frog Call is a paralysing song):
// two puffs and the elders are on his shoulders; they puff out their throats and sing, rings of sound roll across, and
// the enemy freezes, swaying
MV.sage_toads=(K,me,foe)=>{const o0=me.o;const ts=[];hold(K,me,{look:.05,aR:-.3,aRz:-.2,aL:-.3,aLz:.2},1.6);
 for(const [fig,x] of [['fukasaku',-.2],['shima',.2]])K.at(.1,()=>{if(me.o!==o0)return;const n=spawn(K,fig,me.pos.clone(),K.toward(me));const sh=me.b.aL&&me.b.aR?(x<0?me.b.aL:me.b.aR):null;poof(K,K.head(me),.5);ts.push(n);
  K.add(K.group(),(e)=>{if(!n.o.parent||me.o!==o0){n.o.parent&&n.o.parent.remove(n.o);return false}me.o.updateMatrixWorld(true);const p=me.b.body.localToWorld(K.V(x*1.25,.66,-.02));n.o.position.copy(p);n.o.rotation.y=me.o.rotation.y;
   const sing=e.t>.4&&e.t<1.2;n.b.body.scale.set(1,1,1+(sing?Math.abs(Math.sin(e.t*14))*.25:0));if(e.t>1.5){poof(K,p,.5);n.o.parent.remove(n.o);return false}return true})});
 for(let i=0;i<5;i++)K.at(.45+i*.15,()=>{const r=new K.T.Mesh(new K.T.TorusGeometry(.25,.035,4,20),K.BM(i%2?0xf8e8a0:0xffffff,.8));r.castShadow=false;const a=K.head(me),b=K.chest(foe);r.position.copy(a);r.lookAt(b);
  K.add(r,(e)=>{const k=Math.min(1,e.t/.4);r.position.lerpVectors(a,b,k);r.scale.setScalar(1+k*2.5);r.material.opacity=.8*(1-k*.6);return k<1})});
 K.at(.85,()=>{K.knock(foe,.3,0);K.add(K.group(),(e)=>{foe.o.rotation.z=Math.sin(e.t*10)*.06*(1-e.t/.8);if(e.t>=.8)foe.o.rotation.z=0;return e.t<.8})});return .85};
// Tailed Beast Bomb (wiki: the tailed beast gathers positive and negative chakra into a black sphere in its mouth,
// swallows or fires it; it explodes in a vast blast): Naruto in Kurama Link Mode: a giant fox of golden chakra forms
// round him on all fours; in its open jaws blue and red specks swirl together into a black ball, which it fires; the
// ball streaks across and bursts into a huge dome of light
MV.tb_bomb=(K,me,foe)=>{const tw=K.toward(me),o0=me.o;hold(K,me,{crouch:.2,aR:-.5,aRz:.4,aL:-.5,aLz:-.4,look:.1},2.0);
 const fox=K.group();const hd=kuramaHead(K);hd.scale.setScalar(1.25);hd.position.set(0,2.6,.9);fox.add(hd);const bdy=flameBody(K,1.3,2.6,[0xf0a020,0xffcc40,0xfff0a0]);bdy.rotation.x=Math.PI/2;bdy.position.set(0,1.6,-1.2);bdy.children.forEach(m=>{m.material.opacity*=.5;m.material.depthWrite=false});fox.add(bdy);const tl=nineTails(K,1);tl.position.set(0,1.4,-2.4);fox.add(tl);
 for(const [x,z] of [[-.8,.8],[.8,.8],[-.8,-1.4],[.8,-1.4]]){const l=K.ball(.35,0xffc840,x,.7,z,1);l.material=K.BM(0xffc840,.55);l.scale.set(1,2,1);l.castShadow=false;fox.add(l)}
 fox.position.copy(me.pos);fox.rotation.y=showYaw(K,me);fox.scale.setScalar(.01);
 K.add(fox,(e)=>{fox.position.copy(me.pos);const k=Math.min(1,e.t/.35);fox.scale.setScalar(e.t<1.6?.01+ease(k)*.99:Math.max(.01,1-(e.t-1.6)/.3));bdy.userData.flick(e.t);tl.userData.wave(e.t);hd.userData.open(e.t>.45&&e.t<1.15?1:Math.max(0,1-(e.t-1.15)*4));return e.t<1.9});
 const ball=K.group(K.glow(.3,0x14101e,1),K.glow(.42,0x5a3a9a,.45));ball.children.forEach(m=>m.castShadow=false);let src=null;
 K.at(.45,()=>{K.add(ball,(e)=>{fox.updateMatrixWorld(true);src=hd.localToWorld(K.V(0,-.2,.9));if(e.t<.6){ball.position.copy(src);ball.scale.setScalar(.2+e.t/.6*.9);for(let q=0;q<2;q++){const s=fxBox(K,.05,.05,.05,q?0x3a8aff:0xff3a3a,1);const st=src.clone().add(K.V((Math.random()-.5)*2,(Math.random()-.5)*1.5,(Math.random()-.5)*2));K.add(s,(e2)=>{s.position.lerpVectors(st,src,Math.min(1,e2.t/.25));return e2.t<.25})}return true}
   const k=Math.min(1,(e.t-.6)/.22),b=K.chest(foe);ball.position.lerpVectors(src,b,k);return k<1})});
 K.lamp(0xffc040,(e)=>e.t<2&&[me.pos.clone().add(K.V(0,2.4,0)),e.t<.35?e.t/.35*.7:e.t<1.27?.8:e.t<1.6?1:Math.max(0,1-(e.t-1.6)/.4)],1.5);
 K.at(1.27,()=>{const c=K.chest(foe);K.impact(.2,3.2);K.knock(foe,2.2,1);const d=K.glow(1,0xfff4d8,.7);d.castShadow=false;d.position.copy(c);const d2=K.glow(1,0xb89aff,.4);d2.castShadow=false;d2.position.copy(c);
  K.add(d,(e)=>{const k=e.t/.6;d.scale.setScalar(.3+Math.min(1,k*2)*2.2);d.material.opacity=.7*(1-k);return e.t<.6});K.add(d2,(e)=>{const k=e.t/.7;d2.scale.setScalar(.4+Math.min(1,k*2)*2.8);d2.material.opacity=.4*(1-k);return e.t<.7});K.scorch(foe.pos,1.6,0x2a2030,.6,8);K.dust(foe.pos,12,.3)});return 1.27};
// Kurama Chakra Cloak (Nine-Tails Chakra Mode): he clenches his fists, golden chakra roars up round him like a flame and
// sets into the cloak with its black seal markings; later uses flare the cloak
MV.kurama_cloak=(K,me)=>{const first=me.fig!=='naruto_kcm';hold(K,me,{crouch:.2,aR:.3,aRz:.7,aRf:-.6,aL:.3,aLz:-.7,aLf:-.6,lean:-.12,look:.2},first?1.1:.6);
 const fb=flameBody(K,.8,2.8,[0xf0a020,0xffcc40,0xfff0a0]);fb.position.copy(me.pos);K.add(fb,(e)=>{fb.userData.flick(e.t);const k=first?e.t/1.0:e.t/.6;fb.scale.setScalar(k<.3?k/.3:Math.max(.01,1-(k-.6)/.4));fb.position.copy(me.pos);return k<1});
 K.lamp(0xffc040,(e)=>e.t<1.2&&[K.chest(me),e.t<.3?e.t/.3:Math.max(0,1-(e.t-.3)/.8)],1.2);if(first)K.at(.45,()=>{setForm(K,me,'naruto_kcm');K.flatRing(me.pos.clone().setY(.15),0xffc040,2.2,.5,.6)});else K.at(.2,()=>K.flatRing(me.pos.clone().setY(.15),0xffc040,1.6,.4,.5));return 0};
// Sakura Haruno: she runs in and kneels at his side, both hands glowing green with the Mystical Palm Technique, and his
// wounds close
MV.sakura=(K,me)=>{const tw=K.toward(me),spot=side(K,me,.75,.15),ent=spot.clone().add(K.V(2.6,0,tw*.4));const n=spawn(K,'sakura',ent,tw);enterRun(K,n,ent,spot,0,.4);
 K.at(.42,()=>{face(n,me.pos);n.pose.aR=-1.3;n.pose.aL=-1.3;n.pose.aRz=-.3;n.pose.aLz=.3;n.pose.crouch=.22;n.pose.lean=.16});const gl=[];
 K.at(.5,()=>{for(const a of ['aL','aR']){const g=K.glow(.12,0x5ae08a,.7);g.castShadow=false;K.add(g,(e)=>{g.position.copy(K.hand({o:n.o,b:n.b,pos:n.o.position},a));g.scale.setScalar(1+Math.sin(e.t*12)*.15);return e.t<.9});gl.push(g)}
  for(let i=0;i<10;i++)K.at(i*.08,()=>{const s=fxBox(K,.05,.05,.05,0x8af0aa,.9);s.position.copy(K.chest(me)).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.6,(Math.random()-.5)*.4));K.add(s,(e)=>{s.position.y+=.012;s.material.opacity=.9*(1-e.t/.5);return e.t<.5})})});
 K.at(1.45,()=>{n.pose.aR=n.pose.aL=0;n.pose.crouch=0;n.pose.lean=0;n.o.position.y=0});S3.ex(K,n,me,1.5,'smoke',{pre:'fist'});return 0};
// Kakashi Hatake: Kamui (wiki: his Mangekyo Sharingan warps space into a vortex that drags the target into another
// dimension): he lands beside Naruto, pushes up his forehead protector to bare the Sharingan, and the air round the
// enemy twists into a dark spiral that wrenches at it
MV.kakashi=(K,me,foe)=>{const tw=K.toward(me),spot=side(K,me,1.0,.4),ent=spot.clone().add(K.V(2.6,0,tw*.4));const n=spawn(K,'kakashi',ent,tw);enterRun(K,n,ent,spot,0,.36);
 K.at(.38,()=>{face(n,foe.pos);n.pose.aR=-2.5;n.pose.aRz=-.4;n.pose.aRf=-1.6;const hb=n.b.head.children.find(c=>c.isGroup);if(hb)K.add(K.group(),(e)=>{hb.position.y=.215+Math.min(1,e.t/.2)*.09;hb.rotation.z=-.22*(1-Math.min(1,e.t/.2));return e.t<.25});
  const eye=fxBox(K,.06,.04,.02,0xd8101a,1);eye.position.set(-.065,.165,.14);n.b.head.add(eye)});
 K.at(.55,()=>{n.pose.aR=-1.5;n.pose.aRz=0;n.pose.aRf=-.2;const c=K.chest(foe);const sw=K.group();for(let i=0;i<3;i++){const pts=[];for(let j=0;j<=30;j++){const u=j/30,a=u*Math.PI*3+i*2.1,r=1.2*(1-u)+.05;pts.push(K.V(Math.cos(a)*r,Math.sin(a)*r,0))}
   const rb=ribbon(K,pts,{kind:'calm',r:.05,seg:40});rb.lay.forEach((m,k)=>m.material.color.setHex(k?0x8a6ab0:0x2a1a3a));rb.grow(0,1);sw.add(rb)}sw.position.copy(c);sw.lookAt(K.chest(me));
  K.add(sw,(e)=>{sw.rotation.z-=.25;sw.scale.setScalar(e.t<.15?e.t/.15:e.t>.55?Math.max(.01,1-(e.t-.55)/.2):1);return e.t<.75});
  K.add(K.group(),(e)=>{foe.o.rotation.z=Math.sin(e.t*30)*.08*(1-e.t/.6);if(e.t>=.6)foe.o.rotation.z=0;return e.t<.6})});
 K.at(.95,()=>{K.impact(.1,1.8);K.knock(foe,.9,.3)});K.at(1.2,()=>{n.pose.aR=0;n.pose.aRf=0});S3.ex(K,n,me,1.3,'smoke',{pre:'salute',col:0xe4e6ea});return .95};
// Sasuke Uchiha: Chidori (wiki: lightning chakra concentrated in the hand, with a sound like a thousand chirping birds,
// driven in with a straight thrust at full speed): he drops into a crouch holding his crackling left hand low at his
// side, sprints with the lightning tearing a line across the ground, and drives it through the enemy
MV.sasuke_chidori=(K,me,foe)=>{const tw=K.toward(me),spot=side(K,me,1.1,.2),ent=spot.clone().add(K.V(2.6,0,tw*.4)),hit=spotBy(K,me,foe,.75,.2);const n=spawn(K,'sasuke',ent,tw);enterRun(K,n,ent,spot,0,.34);
 const hand=()=>K.hand({o:n.o,b:n.b,pos:n.o.position},'aL');
 K.at(.36,()=>{face(n,foe.pos);n.pose.aL=.5;n.pose.aLz=.2;n.pose.aLf=-.6;n.pose.aR=-1.0;n.pose.aRz=-.6;n.pose.aRf=-1.2;n.b.body.rotation.x=.35});
 K.add(K.group(),(e)=>{if(!n.o.parent)return false;if(e.t>.38&&e.t<.95&&Math.random()<.8){const h=hand();const b=bolt(K,h,h.clone().add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.5,(Math.random()-.5)*.6)),0x9ad8ff,4,.04);K.add(b,(e2)=>e2.t<.06)}return e.t<1.0});
 K.lamp(0x8ad0ff,(e)=>e.t<1.1&&n.o.parent&&[hand(),e.t<.4?0:e.t<.95?.8:Math.max(0,.8-(e.t-.95)*5)],1.2);
 K.at(.6,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=Math.min(1,e.t/.2);n.o.position.lerpVectors(spot,hit,ease(k));legs(n.b,e.t,1);if(k>=1){legs(n.b,0,0);n.pose.aL=-1.5;n.pose.aLz=0;n.pose.aLf=0}
  if(Math.random()<.7){const g=fxBox(K,.06,.02,.25,0xc8ecff,.9);g.position.copy(n.o.position).setY(.05);g.rotation.y=n.o.rotation.y;K.add(g,(e2)=>{g.material.opacity=.9*(1-e2.t/.3);return e2.t<.3})}return k<1}));
 K.at(.82,()=>{K.impact(.12,2);K.knock(foe,1.5,.3);const c=K.chest(foe);for(let i=0;i<4;i++){const b=bolt(K,c,c.clone().add(K.V((Math.random()-.5)*1.6,(Math.random()-.5)*1.2,(Math.random()-.5)*1.6)),0x9ad8ff,5,.05);K.add(b,(e)=>e.t<.12)}});
 K.at(1.1,()=>{n.b.body.rotation.x=0;n.pose.aL=0;n.pose.aR=0;n.pose.aRz=0});S3.ex(K,n,me,1.2,'smoke',{pre:'nod'});return .82};
// Hinata Hyuga: Twin Lion Fists (wiki: Gentle Fist chakra shaped into two lion heads round her hands): she activates her
// Byakugan (veins round her eyes), takes the Gentle Fist stance, lion heads of blue-violet chakra roar up round both
// fists, and she drives two palm strikes into the enemy
function lionHead(K){const T=K.T,g=K.group(),geo=new T.IcosahedronGeometry(1,1);for(const [k,c,o] of [[1,0x6a7aff,.55],[.75,0x9aa8ff,.85],[.45,0xe0e6ff,1]]){const m=new T.Mesh(geo,K.BM(c,o));m.scale.set(.38*k,.34*k,.44*k);m.castShadow=false;g.add(m)}
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2,c=K.cone(.06,.22,0x8a9aff,Math.cos(a)*.2,Math.sin(a)*.2,-.06,4);c.material=K.BM(0x8a9aff,.8);c.rotation.z=a-Math.PI/2;c.castShadow=false;g.add(c)}
 for(const s of [-1,1]){const e=fxBox(K,.05,.03,.02,0xffffff,1);e.position.set(s*.08,.06,.25);g.add(e)}return g}
MV.hinata_lions=(K,me,foe)=>{const tw=K.toward(me),spot=spotBy(K,me,foe,1.0,.35),ent=side(K,me,2.8,.2);const n=spawn(K,'hinata',ent,tw);enterRun(K,n,ent,spot,0,.36);const L=[];
 K.at(.38,()=>{face(n,foe.pos);n.pose.aR=-1.3;n.pose.aRf=-.4;n.pose.aL=-.6;n.pose.aLf=-.8;for(const x of [-.1,.1]){const v=fxBox(K,.02,.06,.02,0xd0c8e8,1);v.position.set(x,.15,.14);n.b.head.add(v)}
  for(const a of ['aL','aR']){const lh=lionHead(K);lh.scale.setScalar(.01);L.push(lh);K.add(lh,(e)=>{if(!n.o.parent)return false;lh.position.copy(K.hand({o:n.o,b:n.b,pos:n.o.position},a,.08));lh.rotation.y=n.o.rotation.y;lh.scale.setScalar(Math.min(1,e.t/.2)*(1+Math.sin(e.t*16)*.06));return e.t<.75})}});
 K.at(.62,()=>{n.rate=40;n.pose.aR=-1.55;n.pose.aRf=0;n.pose.aL=-.4});K.at(.72,()=>{K.impact(.06,1.3);K.knock(foe,.5,.2);K.ring(K.chest(foe),0x9aa8ff,1.2,.25,.6)});
 K.at(.82,()=>{n.pose.aL=-1.55;n.pose.aLf=0;n.pose.aR=-.6;n.pose.aRf=-.6});K.at(.92,()=>{K.impact(.08,1.5);K.knock(foe,.9,.3);K.ring(K.chest(foe),0x9aa8ff,1.4,.25,.6)});
 K.at(1.15,()=>{n.pose.aR=n.pose.aL=0;n.pose.aRf=n.pose.aLf=0});S3.ex(K,n,me,1.2,'smoke',{pre:'bow',col:0xf0eef4});return .72};
// Minato Namikaze: Flying Raijin (wiki: he teleports instantly to any kunai marked with his formula, in a yellow flash):
// a three-pronged marked kunai thunks into the ground beside Naruto; a yellow flash and Minato is there, his hand on
// Naruto's shoulder; a warm golden shield closes round Naruto, and with another flash Minato is gone
MV.minato_raijin=(K,me)=>{const tw=K.toward(me),spot=side(K,me,.8,-.05);const k=K.group(K.cone(.05,.28,0x4a4e5a,0,0,0,4),K.cone(.035,.18,0x4a4e5a,-.07,-.05,0,4),K.cone(.035,.18,0x4a4e5a,.07,-.05,0,4),K.box(.035,.16,.035,0xd8d0b0,0,-.2,0));
 k.children[1].rotation.z=.6;k.children[2].rotation.z=-.6;k.children.forEach(m=>m.castShadow=false);fly(K,k,me.pos.clone().add(K.V(3,3,0)),spot.clone().add(K.V(0,.08,0)),.3,.2,()=>K.dust(spot,3,.15));
 let n;K.at(.42,()=>{const fl=K.glow(.6,0xffe040,.8);fl.castShadow=false;fl.position.copy(spot).add(K.V(0,.9,0));K.add(fl,(e)=>{fl.scale.setScalar(1+e.t*3);fl.material.opacity=.8*(1-e.t/.25);return e.t<.25});
  n=spawn(K,'minato',spot.clone(),tw);face(n,me.pos);n.pose.aR=-1.4;n.pose.aRz=-.3});
 K.at(.55,()=>{K.aura(me,.9,1.25,0xffd84a,0xfff4b0);K.flatRing(me.pos.clone().setY(.15),0xffd84a,1.4,.4,.5)});
 K.at(1.25,()=>{if(n&&n.o.parent){const fl=K.glow(.6,0xffe040,.8);fl.castShadow=false;fl.position.copy(n.o.position).add(K.V(0,.9,0));K.add(fl,(e)=>{fl.scale.setScalar(1+e.t*3);fl.material.opacity=.8*(1-e.t/.25);return e.t<.25});n.o.parent.remove(n.o)}});return 0};

const form=fig=>(K,me)=>me.fig!==fig?{k:'big',d:0,len:1.3}:{d:0,len:.8};
Object.assign(S3.meta,{shadow_clone:{d:.63,len:1.3},rasengan:{d:.95,len:1.5},ramen:{d:0,len:1.7},sage_mode:form('naruto_sage'),kunai:{d:.44,len:1.0},kurama:{k:'big',d:.85,len:1.7},clone_squad:{d:.85,len:1.4},
 sexy_jutsu:{d:.95,len:1.4},gamabunta:{k:'big',d:1.02,len:1.9},rasenshuriken:{k:'big',d:1.02,len:1.7},baryon:{k:'big',d:.72,len:1.9},frog_kumite:{d:.28,len:1.3},sbb_rasengan:{k:'big',d:1.08,len:1.8},
 sage_toads:{d:.85,len:1.6},tb_bomb:{k:'big',d:1.27,len:2.1},kurama_cloak:form('naruto_kcm'),sakura:{d:0,len:1.9},kakashi:{d:.95,len:1.6},sasuke_chidori:{d:.82,len:1.6},hinata_lions:{d:.72,len:1.6},minato_raijin:{d:0,len:1.5}});
// win pose: Naruto grins, rubs under his nose with a finger and gives a big thumbs-up
S3.wins=S3.wins||{};S3.wins.naruto=(K,me)=>{const o=me.o;K.pose(me,{crouch:.20,aR:-.68,aRz:-.25,aRf:-1.42,aL:-.63,aLz:.21,aLf:-1.43,look:-.12,lean:.15},.29);
 K.at(.31,()=>{if(me.o===o)K.pose(me,{aR:-1.67,aRz:-.24,aRf:-1.33,aL:-.52,aLz:.18,aLf:-1.42,crouch:.07,look:.09,lean:-.07},.62);});
 K.at(.94,()=>{if(me.o===o)K.pose(me,{aR:-1.46,aRz:-.21,aRf:-1.44,aL:-.88,aLz:.23,aLf:-1.37,look:.13,lean:-.05});});};
})();
